import { GUEST_COLORS } from './palette';

const W = 1080;
const H = 1920;
const GREEN = '#33702e';
const CREAM = '#f5edd9';
const YELLOW = '#f9af3b';

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Pinta uma arte-máscara (tinta preta + alfa) numa cor. */
function tinted(img: HTMLImageElement, color: string, w: number) {
  const h = Math.round((img.naturalHeight / img.naturalWidth) * w);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d')!;
  x.drawImage(img, 0, 0, w, h);
  x.globalCompositeOperation = 'source-in';
  x.fillStyle = color;
  x.fillRect(0, 0, w, h);
  return c;
}

function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 170;
}

/** Gera a imagem (formato stories, 1080×1920) com as seis cores, nomes e a identidade do evento. */
export async function renderPaletteImage(): Promise<Blob> {
  await Promise.all([
    document.fonts.load('80px Anton'),
    document.fonts.load('600 32px "Montserrat Variable"'),
    document.fonts.load('400 32px "Montserrat Variable"'),
  ]).catch(() => undefined);

  const [lockup, stamp, script] = await Promise.all([
    loadImage('/media/10-anos.png'),
    loadImage('/media/selo-claro-que-da.png'),
    loadImage('/media/edb-10-anos-script.png'),
  ]);

  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d')!;

  x.fillStyle = GREEN;
  x.fillRect(0, 0, W, H);
  // faixas amarelas, como no cartaz oficial
  x.fillStyle = YELLOW;
  x.fillRect(0, 0, W, 18);
  x.fillRect(0, H - 18, W, 18);

  // selo + lockup
  x.drawImage(tinted(stamp, CREAM, 170), 80, 92);
  const lw = 480;
  const lh = (lockup.naturalHeight / lockup.naturalWidth) * lw;
  x.drawImage(lockup, W - 80 - lw, 96, lw, lh);

  const top = 96 + lh + 100;
  x.fillStyle = YELLOW;
  x.font = '600 30px "Montserrat Variable", Montserrat, sans-serif';
  x.letterSpacing = '6px';
  x.fillText('DIRECIONAMENTO DE FIGURINO', 80, top);
  x.letterSpacing = '0px';
  x.fillStyle = CREAM;
  x.font = '96px Anton, Impact, sans-serif';
  x.fillText('PALETA DOS CONVIDADOS', 80, top + 110);

  // seis cores
  const gridTop = top + 160;
  const rowH = 146;
  GUEST_COLORS.forEach((col, i) => {
    const y = gridTop + i * rowH;
    const r = 52;
    x.beginPath();
    x.arc(80 + r, y + rowH / 2, r, 0, Math.PI * 2);
    x.fillStyle = col.hex;
    x.fill();
    if (isLight(col.hex)) {
      x.lineWidth = 2;
      x.strokeStyle = 'rgba(0,0,0,0.15)';
      x.stroke();
    }
    x.fillStyle = CREAM;
    x.font = '64px Anton, Impact, sans-serif';
    x.fillText(col.name.toUpperCase(), 230, y + rowH / 2 - 4);
    x.font = '400 30px "Montserrat Variable", Montserrat, sans-serif';
    x.fillStyle = 'rgba(245,237,217,0.82)';
    x.fillText(`${col.description}  ·  ${col.hex.toUpperCase()}`, 232, y + rowH / 2 + 46);
    if (i < GUEST_COLORS.length - 1) {
      x.fillStyle = 'rgba(245,237,217,0.16)';
      x.fillRect(230, y + rowH - 1, W - 310, 2);
    }
  });

  // orientação
  const noteY = gridTop + GUEST_COLORS.length * rowH + 60;
  x.fillStyle = CREAM;
  x.font = '500 31px "Montserrat Variable", Montserrat, sans-serif';
  wrap(x, 'Tons terrosos e neutros, que harmonizam com o grupo, o cenário e a identidade do projeto de 10 anos do EDB.', 80, noteY, W - 160, 44);
  x.fillStyle = 'rgba(245,237,217,0.7)';
  x.font = 'italic 400 26px "Montserrat Variable", Montserrat, sans-serif';
  wrap(x, 'Sugestão de direcionamento visual — não é uma imposição de figurino.', 80, noteY + 104, W - 160, 38);

  // rodapé
  x.drawImage(tinted(script, CREAM, 360), 70, H - 200);
  x.textAlign = 'right';
  x.fillStyle = YELLOW;
  x.font = '64px Anton, Impact, sans-serif';
  x.fillText('12.12.2026', W - 80, H - 112);
  x.fillStyle = CREAM;
  x.font = '600 24px "Montserrat Variable", Montserrat, sans-serif';
  x.letterSpacing = '4px';
  x.fillText('GRAVAÇÃO AUDIOVISUAL', W - 80, H - 66);

  return new Promise((resolve, reject) =>
    c.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob falhou'))), 'image/png'),
  );
}

function wrap(x: CanvasRenderingContext2D, text: string, left: number, top: number, max: number, lh: number) {
  const words = text.split(' ');
  let line = '';
  let y = top;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (x.measureText(test).width > max && line) {
      x.fillText(line, left, y);
      line = w;
      y += lh;
    } else line = test;
  }
  if (line) x.fillText(line, left, y);
}

export const PALETTE_FILENAME = 'paleta-convidados-edb-10-anos.png';
