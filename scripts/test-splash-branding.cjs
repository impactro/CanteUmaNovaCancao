const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const app = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8'));
const entry = fs.readFileSync(path.join(root, 'App.js'), 'utf8');
const musicPage = fs.readFileSync(path.join(root, 'src', 'pages', 'Lyrics', 'index.js'), 'utf8');
const loader = fs.readFileSync(
  path.join(root, 'src', 'components', 'Loading', 'LoaderScreen', 'index.js'),
  'utf8'
);
const style = fs.readFileSync(
  path.join(root, 'src', 'style', 'LoaderScreenStyle.js'),
  'utf8'
);
const assetRelativePath = 'src/assets/loading/abertura.png';
const assetPath = path.join(root, assetRelativePath);
const png = fs.readFileSync(assetPath);

const splashPlugin = app.expo.plugins.find(plugin => Array.isArray(plugin) && plugin[0] === 'expo-splash-screen');
assert.ok(splashPlugin, 'Splash needs an explicit image size for the native Android mask');
const [, splash] = splashPlugin;
assert.equal(splash.image, `./${assetRelativePath}`);
assert.ok(Number.isInteger(splash.imageWidth) && splash.imageWidth > 0);
assert.equal(splash.resizeMode, 'contain');
assert.match(splash.backgroundColor, /^#[0-9a-f]{6}$/i);
assert.equal(app.expo.backgroundColor, '#FFFFFF');
assert.match(loader, /resizeMode="contain"/);
assert.match(loader, /uri: 'splashscreen_logo'/);
assert.match(loader, /onError=\{\(\) => \{\s*SplashScreen\.hide\(\);\s*onFinish\(\)/);
assert.match(loader, /return \(\) => clearTimeout\(timer\)/);
assert.match(entry, /loading \? <LoadingScreen onFinish=\{openCatalog\} \/> : <Router \/>/);
assert.doesNotMatch(musicPage, /OpeningArtwork|LoaderScreen|splashscreen_logo/);
assert.match(loader, /\{ width, height \} = useWindowDimensions\(\)/);
assert.match(style, /flex:\s*1/);
assert.match(style, /backgroundColor:\s*'#[0-9a-f]{6}'/i);

assert.equal(png.toString('ascii', 1, 4), 'PNG');
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
assert.ok(width >= splash.imageWidth, `Splash width is too small: ${width}px.`);
assert.ok(height > 0, 'Splash height must be positive.');
assert.equal(png[25], 6, 'Splash PNG must use RGBA color type with alpha.');

console.log('Splash branding check passed.');
