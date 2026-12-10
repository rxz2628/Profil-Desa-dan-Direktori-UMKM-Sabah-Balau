# Panduan Deploy — Website Desa Sabah Balau

Frontend dan backend dipasang di **1 server Linux** (Azure for Students, VM B1s gratis).
Hasil akhirnya satu alamat, misalnya:

- Website: `https://sabahbalau.southeastasia.cloudapp.azure.com`
- Admin:   `https://sabahbalau.southeastasia.cloudapp.azure.com/admin`

Di panduan ini `NAMA-DOMAIN` artinya alamat server kalian (lihat langkah 2).

---

## 0. Sebelum mulai

- Kode terbaru sudah di-push ke GitHub (fork `rxz2628`, branch `feat/backend-berita-profil`).
- Siapkan password admin yang kuat (minimal 12 karakter, campur huruf, angka, simbol).
  Jangan pakai password tes `isi-kata-sandi-pilihanmu`.

## 1. Daftar Azure for Students

1. Buka https://azure.microsoft.com/free/students
2. Klik **Start free**, masuk pakai **email kampus ITERA**.
3. Ikuti verifikasi sampai masuk ke **Azure Portal** (https://portal.azure.com).

## 2. Buat server (Virtual Machine)

Di Azure Portal: **Virtual machines → Create → Azure virtual machine**.

| Isian | Pilih |
|---|---|
| Resource group | Create new → `sabahbalau` |
| Virtual machine name | `sabahbalau` |
| Region | `(Asia Pacific) Southeast Asia` |
| Image | `Ubuntu Server 24.04 LTS - x64 Gen2` |
| Size | **`B1s`** (yang ada tulisan *free services eligible*) |
| Authentication type | **Password** |
| Username | `azureuser` |
| Password | buat password server (beda dengan password admin website) |
| Public inbound ports | Allow selected ports: **HTTP (80), HTTPS (443), SSH (22)** |
| OS disk (tab Disks) | Standard SSD, 64 GiB |

Klik **Review + create → Create**, tunggu sampai selesai, lalu **Go to resource**.

Atur nama domain gratis dari Azure:
**Overview → DNS name → Not configured** → isi DNS name label `sabahbalau` → **Save**.
Alamatnya jadi `sabahbalau.southeastasia.cloudapp.azure.com` (inilah `NAMA-DOMAIN`).
Kalau nama itu sudah dipakai orang, coba `sabahbalau-desa` atau `desasabahbalau`.

## 3. Masuk ke server

Di PowerShell laptop:

```
ssh azureuser@NAMA-DOMAIN
```

Ketik `yes` bila ditanya, lalu masukkan password server. Semua perintah di bawah diketik di sini.

## 4. Pasang Node.js, Nginx, Git, Certbot

```
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs nginx git certbot python3-certbot-nginx
node -v
```

`node -v` harus menampilkan **v22.13 atau lebih baru**. (Swap 2 GB dipasang karena RAM B1s hanya 1 GB.)

## 5. Ambil kode

```
cd ~
git clone -b feat/backend-berita-profil https://github.com/rxz2628/profil-desa-dan-direktori-umkm-sabah-balau.git sabahbalau
```

## 6. Atur backend

```
cd ~/sabahbalau/backend
cp .env.example .env
nano .env
```

Ubah isinya jadi (ganti `NAMA-DOMAIN` dan password):

```
PORT=8000
PUBLIC_URL=https://NAMA-DOMAIN
CORS_ORIGINS=https://NAMA-DOMAIN
ADMIN_USERNAME=admin
ADMIN_PASSWORD=password-admin-yang-kuat
TRUST_PROXY=1
REGISTER_LIMIT_PER_HOUR=5
```

Simpan: **Ctrl+O, Enter, Ctrl+X**. Lalu isi data awal (UMKM asli + berita) **sekali saja**:

```
npm run seed
```

> Jangan jalankan `npm run seed:reset` di server setelah website dipakai —
> perintah itu menghapus semua UMKM, termasuk yang didaftarkan warga.

Jalankan backend sebagai service (otomatis hidup saat server restart):

```
sudo cp ~/sabahbalau/deploy/sabahbalau-backend.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now sabahbalau-backend
curl http://localhost:8000/api/health
```

Hasil yang benar: `{"data":{"status":"ok"}}`.

## 7. Build frontend

```
cd ~/sabahbalau/frontend
npm ci
VITE_API_URL=https://NAMA-DOMAIN/api npm run build
sudo mkdir -p /var/www/sabahbalau
sudo cp -r dist/* /var/www/sabahbalau/
```

## 8. Pasang Nginx

```
sudo cp ~/sabahbalau/deploy/nginx-sabahbalau.conf /etc/nginx/sites-available/sabahbalau
sudo sed -i 's/NAMA-DOMAIN/ganti-dengan-nama-domain/' /etc/nginx/sites-available/sabahbalau
sudo ln -s /etc/nginx/sites-available/sabahbalau /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

`nginx -t` harus bilang `syntax is ok` dan `test is successful`.
Sekarang `http://NAMA-DOMAIN` sudah bisa dibuka.

## 9. Pasang HTTPS (gembok)

```
sudo certbot --nginx -d NAMA-DOMAIN
```

Isi email, setujui syarat (`Y`). Certbot memperbarui sertifikat otomatis.

## 10. Cek akhir

- `https://NAMA-DOMAIN` → Beranda tampil, ada 3 UMKM dan berita.
- `https://NAMA-DOMAIN/profil` → refresh halaman, harus tetap tampil (bukan 404).
- `https://NAMA-DOMAIN/admin` → login dengan password admin yang baru → ganti 1 foto perangkat → Simpan
  → buka `/profil` di HP: fotonya ikut berubah.

---

## Update website setelah ada perubahan kode

```
cd ~/sabahbalau && git pull
sudo systemctl restart sabahbalau-backend
cd frontend && npm ci && VITE_API_URL=https://NAMA-DOMAIN/api npm run build
sudo cp -r dist/* /var/www/sabahbalau/
```

## Backup (minimal seminggu sekali)

Seluruh data ada di `backend/data/` (database) dan `backend/storage/` (foto upload).
Dari PowerShell laptop:

```
scp -r azureuser@NAMA-DOMAIN:~/sabahbalau/backend/data ./backup-data
scp -r azureuser@NAMA-DOMAIN:~/sabahbalau/backend/storage ./backup-storage
```

## Kalau ada masalah

| Gejala | Cek |
|---|---|
| Website putih / error API | `sudo systemctl status sabahbalau-backend` dan `sudo journalctl -u sabahbalau-backend -n 50` |
| Simpan di admin ditolak 403 | `CORS_ORIGINS` di `.env` harus persis `https://NAMA-DOMAIN`, lalu `sudo systemctl restart sabahbalau-backend` |
| Banyak pengunjung kena "Terlalu banyak permintaan" | pastikan `TRUST_PROXY=1` di `.env` |
| Refresh /admin jadi 404 | konfigurasi Nginx belum terpasang (langkah 8) |
| Foto tidak muncul | `PUBLIC_URL` di `.env` harus `https://NAMA-DOMAIN` |
