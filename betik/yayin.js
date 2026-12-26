import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Klasik betikler de Vite varlıkları gibi içeriklerine özel URL alır.
// Böylece CDN ve tarayıcı, eski katalog veya sepet kodunu kullanmaz.
const outputDir = 'dist';
const scriptDir = join(outputDir, 'betik');
const scriptNames = new Map();
const imageDir = join(outputDir, 'img');
const imageHash = createHash('sha256');
for (const name of readdirSync(imageDir).sort()) {
  imageHash.update(name);
  imageHash.update(readFileSync(join(imageDir, name)));
}
const imageVersion = imageHash.digest('hex').slice(0, 12);
const assetDir = join(outputDir, 'assets');
const featuredImages = new Map();
for (const name of readdirSync(assetDir)) {
  const match = name.match(/^(cekimi-.+)-[\w-]{8}\.(?:jpg|webp)$/);
  if (match) featuredImages.set(name, `./img/kucuk-${match[1]}.webp?v=${imageVersion}`);
}

for (const name of readdirSync(scriptDir)) {
  if (!name.endsWith('.js')) continue;
  const original = readFileSync(join(scriptDir, name), 'utf8');
  const content = name === 'site.js'
    ? `window.DESTAN_GORSEL_SURUMU = '${imageVersion}';\n${original}`
    : original;
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 12);
  const versionedName = name.replace(/\.js$/, `-${hash}.js`);
  writeFileSync(join(scriptDir, versionedName), content);
  scriptNames.set(`betik/${name}`, `betik/${versionedName}`);
}

for (const name of readdirSync(outputDir)) {
  if (!name.endsWith('.html')) continue;
  const path = join(outputDir, name);
  const html = readFileSync(path, 'utf8');
  let updated = html.replace(/<script\s+src="(betik\/[^"/]+\.js)"/g, (tag, src) => {
    return scriptNames.has(src) ? tag.replace(src, scriptNames.get(src)) : tag;
  });
  // Ana sayfa kartları ve katalog aynı küçük fotoğrafları kullanır.
  updated = updated.replace(/<img\b[^>]*>/g, tag => {
    const match = tag.match(/src="\.\/assets\/([^"/]+)"/);
    if (!match || !featuredImages.has(match[1])) return tag;
    return tag.replace(match[0], `src="${featuredImages.get(match[1])}"`)
      .replace('loading="lazy"', 'loading="eager"');
  });
  writeFileSync(path, updated);
}

// Vite'nin ana sayfaya kopyaladığı büyük ürün fotoğrafları artık gereksiz.
for (const name of featuredImages.keys()) rmSync(join(assetDir, name));
