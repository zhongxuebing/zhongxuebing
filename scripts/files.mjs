import fs from 'node:fs';
import path from 'node:path';

// Follow only files referenced by the website, never the original artwork directory.
export function collect(root) {
  const found = new Set();
  const queue = ['index.html'];
  while (queue.length) {
    const relative = queue.shift();
    if (found.has(relative)) continue;
    const absolute = path.resolve(root, relative);
    if (!absolute.startsWith(path.resolve(root) + path.sep)) throw new Error('Path outside website: ' + relative);
    if (!fs.statSync(absolute).isFile()) throw new Error('Not a file: ' + relative);
    if (fs.statSync(absolute).size > 25 * 1024 * 1024) throw new Error('Asset exceeds Pages limit: ' + relative);
    found.add(relative);
    if (!/\.(html|css|js)$/.test(relative)) continue;
    const content = fs.readFileSync(absolute, 'utf8');
    if (/(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[A-Z0-9]{16}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/.test(content)) {
      throw new Error('Possible credential in ' + relative);
    }
    const references = [
      ...content.matchAll(/(?:src|href|poster)\s*=\s*["']([^"']+)["']/g),
      ...content.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g),
      ...content.matchAll(/["']((?:\.\.\/)?assets\/[^"']+)["']/g)
    ];
    for (const [, reference] of references) {
      if (/^(?:#|[a-z][a-z\d+.-]*:|\/\/)/i.test(reference) || reference.includes('${')) continue;
      const clean = decodeURIComponent(reference.split(/[?#]/)[0]);
      if (!clean) continue;
      queue.push(path.posix.normalize(path.posix.join(path.posix.dirname(relative), clean)));
    }
  }
  return [...found].sort();
}
