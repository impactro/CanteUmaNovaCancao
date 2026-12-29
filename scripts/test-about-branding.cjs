const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const aboutPath = path.join(root, 'src', 'pages', 'About', 'index.js');
const source = fs.readFileSync(aboutPath, 'utf8');

const actions = source.match(/const actions = \[([\s\S]+?)\n    \];/)[1];
assert.deepEqual([...actions.matchAll(/title: '([^']+)'/g)].map(([, title]) => title), [
  'Assista à história do app',
  'Mentoria em Inteligência Artificial',
  'Libertária em Código',
  'Compartilhe o app',
  'Termos de Uso',
  'Política de Privacidade',
]);
assert.ok(source.includes('https://crania.ia.br/mentoria'));
assert.ok(source.includes('https://www.youtube.com/@Cr%C3%A2nia-IA'));
assert.ok(source.includes('https://www.youtube.com/watch?v=EQTXg0NoKM4'));
assert.match(source, /<Wrapper>\s*<Actions>\s*\{actions\.map\(/);
assert.doesNotMatch(source, /SectionTitle|accessibilityRole="header"/);
assert.match(source, /openExternalLink\(action\.url\)/);
assert.doesNotMatch(source, /https:\/\/www\.icisp\.org\.br/);
assert.doesNotMatch(source, /Visite nossa Igreja/);

console.log('About branding check passed.');
