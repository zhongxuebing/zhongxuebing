import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { collect } from './files.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
const source = path.resolve(process.argv[2] || path.join(repo, '..', '钟学兵作品集', 'dist'));
const destination = path.join(repo, 'site');
const files = collect(source);
fs.mkdirSync(destination, { recursive: true });
for (const file of files) {
  const target = path.join(destination, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(source, file), target);
}
console.log(`Synced ${files.length} referenced files to site/. Run npm run build, review git diff, then commit and push.`);
