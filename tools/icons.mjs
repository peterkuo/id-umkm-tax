// Custom minimalist UMKM threshold-ladder icon for id-umkm-tax (#f5f3ec & #d9a441 on #2f5746).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function inRect(u, v, x1, y1, x2, y2) {
  return u >= x1 && u <= x2 && v >= y1 && v <= y2;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.032;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // 4 rising turnover bars crossing the Rp 500M threshold bar
      const bar1 = inRect(u, v, n * 0.18, n * 0.64, n * 0.29, n * 0.78);
      const bar2 = inRect(u, v, n * 0.34, n * 0.52, n * 0.45, n * 0.78);
      const bar3 = inRect(u, v, n * 0.50, n * 0.38, n * 0.61, n * 0.78);
      const bar4 = inRect(u, v, n * 0.66, n * 0.24, n * 0.77, n * 0.78);
      // Horizontal Rp 500M threshold marker line across bars 1-4
      const dThreshold = distToSegment(u, v, n * 0.14, n * 0.45, n * 0.86, n * 0.45);
      const isThreshold = dThreshold < stroke * 0.75;
      const isBar = bar1 || bar2 || bar3 || bar4;
      const color = isThreshold ? 0xd9a441 : isBar ? 0xf5f3ec : 0x2f5746;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
