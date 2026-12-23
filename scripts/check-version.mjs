import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readText = (rel) => fs.readFileSync(path.join(rootDir, rel), 'utf8');

const pkg = JSON.parse(readText('package.json'));
const verJson = JSON.parse(readText('www/version.json'));
const swText = readText('www/sw.js');
const htmlText = readText('www/index.html');
const readmeText = readText('README.md');
const changelogText = readText('CHANGELOG.md');

const swMatch = swText.match(/tamagotchi-v([0-9]+\.[0-9]+\.[0-9]+)/);
const htmlMatch = htmlText.match(/const APP_VERSION = '([0-9]+\.[0-9]+\.[0-9]+)'/);
const readmeMatch = readmeText.match(/\(`v([0-9]+\.[0-9]+\.[0-9]+)`\)/);
const changelogMatch = changelogText.match(/## \[([0-9]+\.[0-9]+\.[0-9]+)\]/);

const results = {
  'package.json': pkg.version,
  'www/version.json': verJson.version,
  'www/sw.js': swMatch ? swMatch[1] : null,
  'www/index.html (APP_VERSION)': htmlMatch ? htmlMatch[1] : null,
  'README.md': readmeMatch ? readmeMatch[1] : null,
  'CHANGELOG.md (latest)': changelogMatch ? changelogMatch[1] : null,
};

const target = verJson.version;
let failed = false;

console.log(`Checking version parity against www/version.json (${target}):`);
for (const [file, found] of Object.entries(results)) {
  const ok = found === target;
  if (!ok) failed = true;
  console.log(`  ${ok ? 'OK  ' : 'FAIL'} | ${file.padEnd(30)} | ${found ?? 'NOT FOUND'}`);
}

const staleHtmlRefs = htmlText.match(/v[0-9]+\.[0-9]+\.[0-9]+/g) || [];
const unexpected = [...new Set(staleHtmlRefs)].filter((v) => v !== `v${target}`);
if (unexpected.length > 0) {
  failed = true;
  console.log(`  FAIL | www/index.html (extra refs)    | ${unexpected.join(', ')}`);
}

if (failed) {
  console.error('\nVersion parity check FAILED.');
  process.exit(1);
}
console.log(`\nAll version files match v${target}!`);
