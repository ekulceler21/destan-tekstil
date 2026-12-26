import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Klasik betikler de Vite varlıkları gibi içeriklerine özel URL alır.
// Böylece CDN ve tarayıcı, eski katalog veya sepet kodunu kullanmaz.
const outputDir = 'dist';
const scriptDir = join(outputDir, 'betik');
const scriptNames = new Map();

for (const name of readdirSync(scriptDir)) {
  if (!name.endsWith('.js')) continue;
  const content = readFileSync(join(scriptDir, name));
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 12);
  const versionedName = name.replace(/\.js$/, `-${hash}.js`);
  writeFileSync(join(scriptDir, versionedName), content);
  scriptNames.set(`betik/${name}`, `betik/${versionedName}`);
}

for (const name of readdirSync(outputDir)) {
  if (!name.endsWith('.html')) continue;
  const path = join(outputDir, name);
  const html = readFileSync(path, 'utf8');
  const updated = html.replace(/<script\s+src="(betik\/[^"/]+\.js)"/g, (tag, src) => {
    return scriptNames.has(src) ? tag.replace(src, scriptNames.get(src)) : tag;
  });
  writeFileSync(path, updated);
}
