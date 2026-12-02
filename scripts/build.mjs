import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { collect } from './files.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
const source = path.join(repo, 'site');
const destination = path.join(repo, 'dist');
const files = collect(source);
// The only deletion target is this repository's generated build directory.
if (path.dirname(destination) !== path.resolve(repo)) throw new Error('Invalid build directory');
fs.rmSync(destination, { recursive: true, force: true });
for (const file of files) {
  const target = path.join(destination, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(source, file), target);
}
fs.writeFileSync(path.join(destination, '_headers'), '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n');
const bytes = files.reduce((sum, file) => sum + fs.statSync(path.join(source, file)).size, 0);
console.log(`Built ${files.length} validated files (${(bytes / 1024 / 1024).toFixed(1)} MiB) to dist/.`);
