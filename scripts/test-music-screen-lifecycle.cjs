'use strict';

const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { runInNewContext } = require('node:vm');
const { parseSync } = require('@babel/core');
const {
    createMusicScreenLifecycleGuard
} = require('../src/service/musicScreenLifecycleCore.cjs');

function testMenuCloseRestoresPlayerWhileRouteIsActive() {
    const lifecycle = createMusicScreenLifecycleGuard();
    let playerOpenCount = 0;

    assert.equal(lifecycle.isActive(), true);
    assert.equal(lifecycle.restorePlayerAfterMenuClose(() => {
        playerOpenCount += 1;
    }), true);
    assert.equal(playerOpenCount, 1);
}

function testLeavingClosesResourcesWithoutReopeningPlayer() {
    const lifecycle = createMusicScreenLifecycleGuard();
    const calls = [];

    assert.equal(lifecycle.beginLeaving({
        closeMenu: () => {
            calls.push('menu');
            lifecycle.restorePlayerAfterMenuClose(() => calls.push('reopened'));
        },
        closePlayer: () => calls.push('player'),
        clearLockScreenControls: () => calls.push('lock-screen')
    }), true);

    assert.equal(lifecycle.isActive(), false);
    assert.deepEqual(calls, ['menu', 'player', 'lock-screen']);
}

function testLeavingIsIdempotent() {
    const lifecycle = createMusicScreenLifecycleGuard();
    let cleanupCount = 0;

    assert.equal(lifecycle.beginLeaving({
        closeMenu: () => cleanupCount += 1,
        closePlayer: () => cleanupCount += 1,
        clearLockScreenControls: () => cleanupCount += 1
    }), true);
    assert.equal(lifecycle.beginLeaving({
        closeMenu: () => cleanupCount += 1
    }), false);
    assert.equal(cleanupCount, 3);
}

function testLockScreenCallsFollowTheRouteLifecycle() {
    const source = readFileSync(resolve(__dirname, '../src/components/Music/index.js'), 'utf8');
    const { program } = parseSync(source, {
        configFile: false,
        babelrc: false,
        parserOpts: { plugins: ['jsx'] }
    });
    const component = program.body.find(node => node.type === 'ExportDefaultDeclaration').declaration;
    const { body } = component.body;
    const declarations = body.flatMap(node => node.declarations ?? []);
    const initializer = name => declarations.find(node => node.id.name === name)?.init;
    const beforeRemove = body.find(node =>
        node.expression?.callee?.name === 'useEffect' &&
        node.expression.arguments[0].body.arguments?.[0]?.value === 'beforeRemove'
    )?.expression.arguments[0];

    assert.ok(beforeRemove, 'Music must subscribe to beforeRemove');
    const expression = node => source.slice(node.start, node.end);
    assert.doesNotMatch(
        source.replace(expression(beforeRemove), ''),
        /\.\s*clearLockScreenControls\s*\(/,
        'Only beforeRemove may clear lock-screen controls from JavaScript'
    );

    for (const shouldPlay of [false, true]) {
        const calls = [];
        let released = false;
        let leave;
        const scope = {
            navigation: {
                addListener(event, callback) {
                    assert.equal(event, 'beforeRemove');
                    leave = callback;
                }
            },
            modalizeRef: { current: null },
            menuModalRef: { current: null },
            screenLifecycle: createMusicScreenLifecycleGuard(),
            lockScreenMetadata: {},
            useRef: current => ({ current }),
            player: {
                setActiveForLockScreen() {
                    calls.push('activate');
                },
                clearLockScreenControls() {
                    calls.push(released ? 'clear-after-release' : 'clear');
                    if (released) throw new Error('ERR_USING_RELEASED_SHARED_OBJECT');
                }
            }
        };

        const evaluate = node => runInNewContext(`(${expression(node)})`, scope);
        scope.lockScreenControlsRequested = evaluate(initializer('lockScreenControlsRequested'));
        evaluate(beforeRemove)();
        if (shouldPlay) evaluate(initializer('activateLockScreenControls'))();

        leave();
        calls.push('release');
        released = true;
        leave();

        assert.deepEqual(calls, shouldPlay ? ['activate', 'clear', 'release'] : ['release']);
    }
}

testMenuCloseRestoresPlayerWhileRouteIsActive();
testLeavingClosesResourcesWithoutReopeningPlayer();
testLeavingIsIdempotent();
testLockScreenCallsFollowTheRouteLifecycle();

console.log('Music screen lifecycle regression tests passed.');
