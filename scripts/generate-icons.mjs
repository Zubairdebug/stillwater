import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function createStillwaterPNG(size) {
  const raw = Buffer.alloc(size * (1 + size * 4));
  const bg = [0x4a, 0x6b, 0x5d, 0xff]; // #4A6B5D
  const light = [0xf8, 0xf7, 0xf4]; // #F8F7F4
  const ring = [0xed, 0xf2, 0xef]; // #EDF2EF
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size * 0.34;
  const rMid = size * 0.24;
  const ringW = Math.max(1.8, size * 0.018);

  const blend = (base, over, alpha) => {
    const a = Math.max(0, Math.min(1, alpha));
    return [
      Math.round(base[0] * (1 - a) + over[0] * a),
      Math.round(base[1] * (1 - a) + over[1] * a),
      Math.round(base[2] * (1 - a) + over[2] * a),
      255,
    ];
  };

  for (let y = 0; y < size; y++) {
    const rowOffset = y * (1 + size * 4);
    raw[rowOffset] = 0; // filter none
    for (let x = 0; x < size; x++) {
      let col = bg;
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - cy;
      const dist = Math.hypot(dx, dy);

      // Soft outer ripple
      const dOuter = Math.abs(dist - rOuter);
      if (dOuter < ringW) {
        const cov = 1 - dOuter / ringW;
        col = blend(col, ring, cov * 0.28);
      }

      // Inner ripple
      const dMid = Math.abs(dist - rMid);
      if (dMid < ringW) {
        const cov = 1 - dMid / ringW;
        col = blend(col, ring, cov * 0.48);
      }

      // Calm botanical leaf droplet
      const ny = (y + 0.5 - cy) / (size * 0.23);
      const nx = (x + 0.5 - cx) / (size * 0.13);
      if (ny >= -1 && ny <= 1) {
        // Tapered at top and bottom, slightly wider below middle
        const widthAtY = Math.sin(((ny + 1) / 2) * Math.PI) * (1 + 0.16 * ny);
        const adx = Math.abs(nx);
        if (adx <= widthAtY) {
          const edge = (widthAtY - adx) * (size * 0.13);
          const cov = Math.min(1, edge + 0.5);
          col = blend(col, light, cov * 0.95);

          // Center vein
          if (ny >= -0.62 && ny <= 0.72) {
            const veinDist = Math.abs(dx);
            const veinW = Math.max(1.2, size * 0.011);
            if (veinDist < veinW) {
              col = blend(col, bg, (1 - veinDist / veinW) * 0.9);
            }
          }
        }
      }

      const idx = rowOffset + 1 + x * 4;
      raw[idx] = col[0];
      raw[idx + 1] = col[1];
      raw[idx + 2] = col[2];
      raw[idx + 3] = col[3];
    }
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const outDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(outDir, { recursive: true });
for (const [name, size] of [
  ['pwa-192x192.png', 192],
  ['pwa-512x512.png', 512],
  ['apple-touch-icon.png', 180],
]) {
  fs.writeFileSync(path.join(outDir, name), createStillwaterPNG(size));
  console.log(`Generated public/${name} (${size}x${size})`);
}
