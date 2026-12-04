const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const { minAppVersion: version } = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
if (typeof version !== 'string' || !/^\d+\.\d+\.\d+$/.test(version)) throw new Error('Invalid minAppVersion');
const expected = encodeURIComponent(version + '+');
const files = ['README.md', 'README.ar.md', 'README.fr.md', 'README.es.md', 'README.tr.md'];
for (const file of files) {
  const content = fs.readFileSync(path.join(root, file), 'utf8');
  const badges = [...content.matchAll(/https:\/\/img\.shields\.io\/badge\/Obsidian-([^-\s)]+)-/g)];
  if (badges.length !== 1 || badges[0][1] !== expected) {
    console.error(`FAIL: ${file} — expected ${version}+`);
    process.exitCode = 1;
  } else console.log(`OK: ${file}`);
}
