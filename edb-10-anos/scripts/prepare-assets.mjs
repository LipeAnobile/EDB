// Gera os arquivos otimizados de /public/assets a partir de /assets-src.
// Rode: npm run assets  (só precisa rodar de novo se trocar algum arquivo em assets-src)
import sharp from 'sharp';
import fs from 'node:fs';

const SRC = 'assets-src';
const OUT = 'public/media';
fs.mkdirSync(OUT, { recursive: true });

const GREEN = '#33702e';
const CREAM = '#f5edd9';

/** Converte arte sobre fundo branco em máscara (tinta preta + alfa = intensidade). */
async function toInkMask(input, output, width) {
  const img = sharp(input).flatten({ background: '#ffffff' }).resize({ width });
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += info.channels, j += 4) {
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const a = Math.max(0, Math.min(255, Math.round((255 - lum) * 1.25)));
    out[j] = 0; out[j + 1] = 0; out[j + 2] = 0; out[j + 3] = a;
  }
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile(output);
  return output;
}

/** Pinta uma máscara numa cor sólida (para OG / favicon). */
async function tint(maskPath, color, width) {
  const m = sharp(maskPath).resize({ width });
  const meta = await m.clone().metadata();
  const alpha = await m.clone().extractChannel('alpha').toBuffer();
  const h = Math.round((meta.height / meta.width) * width);
  return sharp({ create: { width, height: h, channels: 3, background: color } })
    .joinChannel(await sharp(alpha).resize(width, h).toBuffer())
    .png()
    .toBuffer();
}

const selo = await toInkMask(`${SRC}/selo-claro-que-da.png`, `${OUT}/selo-claro-que-da.png`, 800);
const script = await toInkMask(`${SRC}/edb-10-anos-script.webp`, `${OUT}/edb-10-anos-script.png`, 1400);

await sharp(`${SRC}/10-anos.png`).trim().resize({ width: 1200 }).webp({ quality: 90, alphaQuality: 100 }).toFile(`${OUT}/10-anos.webp`);
await sharp(`${SRC}/10-anos.png`).trim().resize({ width: 1200 }).png({ compressionLevel: 9 }).toFile(`${OUT}/10-anos.png`);

// FOTO DO GRUPO — TEMPORÁRIA: recorte da arte oficial do cartaz.
// Substitua por /public/media/foto-grupo.webp (foto oficial) quando disponível.
// sem a faixa branca do "Encontro de Batuqueiros" embaixo e com o "S" inteiro
const crop = { left: 260, top: 330, width: 1080, height: 896 };
// cobre a ponta do texto manuscrito "edb 10 anos" do cartaz que entra no recorte
const greenBox = (w, h) => ({ create: { width: w, height: h, channels: 3, background: GREEN } });
const patches = [
  { input: greenBox(80, 90), left: 0, top: 475 }, // "edb 10 anos" à esquerda
  { input: greenBox(40, 90), left: 1040, top: 720 }, // "audiovisual" à direita
];
const photoBuf = await sharp(`${SRC}/poster-oficial.webp`).extract(crop).composite(patches).png().toBuffer();
await sharp(photoBuf).webp({ quality: 86 }).toFile(`${OUT}/foto-grupo.webp`);
await sharp(photoBuf).resize({ width: 640 }).webp({ quality: 80 }).toFile(`${OUT}/foto-grupo-640.webp`);

// OG image 1200x630 (WhatsApp)
const photo = await sharp(photoBuf).resize({ height: 600 }).toBuffer();
const photoMeta = await sharp(photo).metadata();
const og = await sharp({ create: { width: 1200, height: 630, channels: 3, background: GREEN } })
  .composite([
    { input: photo, left: 1200 - photoMeta.width - 10, top: 30 },
    { input: await tint(selo, CREAM, 150), left: 60, top: 50 },
    { input: await sharp(`${SRC}/10-anos.png`).trim().resize({ width: 470 }).toBuffer(), left: 60, top: 240 },
    { input: await tint(script, CREAM, 430), left: 70, top: 470 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(`${OUT}/og-image.jpg`);

// Favicons — selo "Claro que dá pra fazer" sobre o verde
for (const size of [32, 180, 192, 512]) {
  const pad = Math.round(size * 0.06);
  const stamp = await tint(selo, CREAM, size - pad * 2);
  const radius = size / 2;
  const circle = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${radius}" cy="${radius}" r="${radius}" fill="${GREEN}"/></svg>`);
  await sharp(size === 180 ? { create: { width: size, height: size, channels: 3, background: GREEN } } : circle)
    .composite([{ input: stamp, left: pad, top: pad }])
    .png()
    .toFile(`${OUT}/favicon-${size}.png`);
}

console.log('ok', og);
