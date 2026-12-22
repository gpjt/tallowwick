// Make the page. Pictures stay in static/ and are served separately.
//
// Into src/page.html, where it says /*__CODE__*/, go: wwwad-core's page code (the protocol client, the chat box, the
// visitors code, portal links, icons, voice and sound controls), the walking library, and this site's src/*.js in name order.
// There is no bundler and nothing is transformed: the files are joined end to end, so they share one scope, and a
// later file can use what an earlier one defines. The numbers at the front of their names set the order.
import fs from 'node:fs';
import path from 'node:path';
import staticFiles from 'wwwad-core/scripts/static.cjs';
const root = path.dirname(new URL(import.meta.url).pathname);
const parts = fs.readdirSync(path.join(root, 'src')).filter((f) => f.endsWith('.js')).sort();
const shared = (...f) => fs.readFileSync(path.join(root, 'node_modules', ...f), 'utf8');
const client = ['wwwad.js', 'wwwad-chat.js', 'wwwad-visitors.js', 'wwwad-links.js',
  'wwwad-icons.js', 'wwwad-voice.js', 'wwwad-sound.js']
  .map(file => shared('wwwad-core', 'client', file))
  .concat(shared('wwwad-walk', 'wwwad-walk.js')).join('\n');
// The audition and the square use exactly the same score, synthesis and clock.
const concert = ['score','instruments','player'].map(name =>
  fs.readFileSync(path.join(root, 'audition', name+'.js'), 'utf8')).join('\n');
const addresses = staticFiles.source(path.join(root, 'place.json'));
const code = [client, addresses, concert, ...parts.map((f) => fs.readFileSync(path.join(root, 'src', f), 'utf8'))].join('\n');
const page = fs.readFileSync(path.join(root, 'src', 'page.html'), 'utf8');
if (!page.includes('/*__CODE__*/')) throw new Error('src/page.html has lost its /*__CODE__*/ placeholder');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'app.mjs'), code);                 // the script by itself, for `node --check`
fs.writeFileSync(path.join(root, 'dist', 'index.html'), page.replace('/*__CODE__*/', () => code));
console.log(`built dist/index.html from ${parts.length} parts and the shared code, ${(code.length / 1024).toFixed(1)} KB of script`);
