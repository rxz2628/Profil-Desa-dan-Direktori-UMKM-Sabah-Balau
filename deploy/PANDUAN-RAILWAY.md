# Deploy ke Railway (gratis, tanpa kartu kredit)

Website, halaman admin, dan API jalan sebagai **1 layanan dengan 1 alamat**, misalnya:

- Website: `https://sabahbalau-production.up.railway.app`
- Admin:   `https://sabahbalau-production.up.railway.app/admin`

Paket Free Railway: $5 pemakaian per bulan, tanpa kartu kredit, 1 volume 0,5 GB untuk
database dan foto. Website "tidur" kalau lama tidak dibuka, jadi kunjungan pertama setelah itu
butuh beberapa detik untuk bangun. Itu normal.

---

## Cara A — lewat GitHub (paling mudah)

### 1. Push kode terbaru

Di Command Prompt laptop:

```
cd /d "C:\Users\ERIC RUSDY HARITS\desa-uji"
git add .
git commit -m "Siap deploy Railway"
git push fork feat/backend-berita-profil
```

### 2. Buat akun dan project

1. Buka https://railway.com → **Login** → **Login with GitHub** (akun `rxz2628`).
2. Klik **New Project → Deploy from GitHub repo**.
3. Izinkan Railway membaca repo, pilih **`profil-desa-dan-direktori-umkm-sabah-balau`** (fork rxz2628).
4. Setelah layanan muncul, buka **Settings → Source → Branch**, pilih **`feat/backend-berita-profil`**.

Railway otomatis membaca `package.json` di folder utama:
- build: frontend di-build (`npm run build`)
- start: data awal diisi sekali, lalu server menyala (`npm start`)

### 3. Tambah volume (tempat simpan database & foto)

Klik layanan → **Settings** (atau klik kanan di kanvas) → **Add Volume** →
Mount path: **`/data`** → **Add**.

Tanpa volume, semua UMKM dan foto upload hilang setiap kali server restart.

### 4. Buat alamat website

Layanan → **Settings → Networking → Generate Domain**.
Catat alamatnya, misalnya `sabahbalau-production.up.railway.app`.

### 5. Isi Variables

Layanan → **Variables → Raw Editor**, tempel ini (ganti password):

```
ADMIN_USERNAME=admin
ADMIN_PASSWORD=ganti-dengan-password-kuat
TRUST_PROXY=1
VITE_API_URL=/api
PUBLIC_URL=https://${{RAILWAY_PUBLIC_DOMAIN}}
CORS_ORIGINS=https://${{RAILWAY_PUBLIC_DOMAIN}}
DB_PATH=/data/umkm.db
STORAGE_DIR=/data/storage
PROFIL_ADMIN_PATH=/data/profil-admin.json
```

Klik **Update Variables**, lalu **Deploy** (Railway akan build ulang, 2–5 menit).

> Password admin: jangan pakai tanda `#`, spasi, atau tanda kutip.

### 6. Cek

- Buka alamat website → Beranda, 3 UMKM, berita tampil.
- Buka `/profil` lalu refresh → tetap tampil (bukan 404).
- Buka `/admin` → login → ganti 1 foto perangkat → Simpan → buka `/profil` di HP: foto ikut berubah.
- `https://ALAMAT/api/health` → `{"data":{"status":"ok"}}`.

Kalau gagal: layanan → **Deployments** → klik deployment terakhir → **View logs**,
salin tulisan error-nya.

---

## Cara B — tanpa GitHub (upload langsung dari laptop)

1. Pasang Railway CLI dan login:
   ```
   npm.cmd install -g @railway/cli
   railway login
   ```
   (Browser terbuka, login dengan GitHub.)
2. Upload folder:
   ```
   cd /d "C:\Users\ERIC RUSDY HARITS\desa-uji"
   railway init
   railway up
   ```
   `railway init` membuat project baru (beri nama `sabahbalau`). File di `.gitignore`
   (termasuk `.env` dan `node_modules`) tidak ikut terkirim.
3. Lanjutkan **langkah 3–6 Cara A** di dashboard Railway (volume, domain, variables).
4. Setiap ada perubahan kode: ulangi `railway up` dari folder `desa-uji`.

---

## Catatan penting

- Data awal (3 UMKM + berita) diisi **otomatis sekali saja** pada start pertama.
  Setelah itu data warga tidak pernah ditimpa, walau server restart atau deploy ulang.
- Backup: admin bisa mengunduh data lewat Railway (Volume → Backups), atau minta bantuan
  untuk membuat skrip backup.
- Jatah gratis $5/bulan. Pemakaian bisa dilihat di **Workspace → Usage**.
