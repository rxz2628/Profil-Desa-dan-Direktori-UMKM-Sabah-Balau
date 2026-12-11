// Menyajikan frontend hasil build (folder frontend/dist) dari server backend yang sama,
// supaya website, halaman admin, dan API cukup satu alamat saat deploy (mis. di Railway).
// Saat development (folder dist belum ada) bagian ini tidak aktif; frontend tetap lewat Vite.
const fs = require('fs');
const path = require('path');
const { FRONTEND_DIR } = require('./config');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

// Aturan keamanan untuk halaman web (lebih longgar dari API, karena halaman butuh skrip,
// gaya, gambar, dan peta Google Maps).
const CSP_HALAMAN = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  "connect-src 'self' blob:",
  'frame-src https://maps.google.com https://www.google.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const aktif = () => fs.existsSync(path.join(FRONTEND_DIR, 'index.html'));

function kirim(res, file, method) {
  const ext = path.extname(file).toLowerCase();
  const stat = fs.statSync(file);
  const headers = {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Content-Length': stat.size,
    // File di /assets punya nama ber-hash, aman disimpan lama. index.html selalu dicek ulang.
    'Cache-Control': file.includes(`${path.sep}assets${path.sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache',
  };
  if (ext === '.html') headers['Content-Security-Policy'] = CSP_HALAMAN;
  res.writeHead(200, headers);
  if (method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}

// true bila permintaan sudah dijawab dari folder frontend.
function serveFrontend(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return false;
  if (!aktif()) return false;

  let relatif;
  try {
    relatif = decodeURIComponent(pathname);
  } catch {
    return false;
  }
  const file = path.resolve(FRONTEND_DIR, '.' + relatif);
  // Cegah keluar dari folder frontend (../).
  if (file !== FRONTEND_DIR && !file.startsWith(FRONTEND_DIR + path.sep)) return false;

  try {
    if (fs.statSync(file).isFile()) {
      kirim(res, file, req.method);
      return true;
    }
  } catch {
    // tidak ada file dengan nama itu: lanjut ke index.html
  }

  // Alamat halaman (/, /profil, /umkm/..., /admin, ...) dibuka oleh React lewat index.html.
  // Alamat yang jelas meminta file (ada titik, mis. /gambar.jpg) tetap 404.
  if (path.extname(relatif)) return false;
  kirim(res, path.join(FRONTEND_DIR, 'index.html'), req.method);
  return true;
}

module.exports = { serveFrontend };
