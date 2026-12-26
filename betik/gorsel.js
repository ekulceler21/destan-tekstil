import { readdirSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const sourceDir = 'img';
const outputDir = join('dist', 'img');
const runtimeImages = ['Destan_Tekstil_Logo_Transparan.png', 'logo-navbar.png', 'favicon.png'];

rmSync(outputDir, { recursive: true, force: true });
mkdirSync(outputDir, { recursive: true });

for (const name of runtimeImages) {
    copyFileSync(join(sourceDir, name), join(outputDir, name));
}

// Ürün detayları orijinal çözünürlükte kalır. Kartlar ve galeri küçük
// resimleri ise daha hafif WebP dosyalarından yüklenir.
const products = readdirSync(sourceDir).filter(name => /^cekimi-.+\.(jpg|webp)$/.test(name));
for (const name of products) {
    const source = join(sourceDir, name);
    copyFileSync(source, join(outputDir, name));
    const thumbnail = `kucuk-${parse(name).name}.webp`;
    await sharp(source)
        .rotate()
        .resize({ width: 800, withoutEnlargement: true })
        .webp({ quality: 87 })
        .toFile(join(outputDir, thumbnail));
    console.log(`GÖRSEL ${name} + ${thumbnail}`);
}
