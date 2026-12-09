# Serba Nayoh Market — aplikasi minimarket online + offline

Aplikasi kasir dan pengelolaan minimarket berbasis React PWA, Node.js/Express, PostgreSQL, IndexedDB, dan antrean sinkronisasi.

## Struktur
- `1-tampilan-pengguna/`: layar React, komponen, API client, IndexedDB, service worker.
- `2-server-logika-toko/`: API Express, autentikasi, aturan toko, akses PostgreSQL.
- `3-penyimpanan-data/`: migrasi dan query SQL.
- `4-dokumentasi/`: alur dan catatan pengembangan.

## Menjalankan backend
```bash
cd 2-server-logika-toko
cp .env.example .env
npm install
npm start
```
Isi `DATABASE_URL` dan `JWT_SECRET` pada `.env` sebelum menjalankan. Endpoint pemeriksaan: `GET /health`.

## Deploy demo ke Render
Blueprint di `render.yaml` membuat frontend, API, dan PostgreSQL gratis. Hubungkan repo GitHub ini sebagai Blueprint di Render Dashboard dan pilih `main`. Isi nama, username, dan kata sandi pemilik awal pada variabel `BOOTSTRAP_ADMIN_*`; migrasi database dan pembuatan akun pemilik dijalankan sekali setelah deploy API pertama. Hapus variabel bootstrap dari pengaturan API setelah deploy awal berhasil.

Paket gratis PostgreSQL Render kedaluwarsa setelah 30 hari, dan layanan gratis tidak ditujukan untuk produksi. Jangan simpan data toko atau pelanggan sungguhan pada demo ini.

## Aturan arsitektur
1. Frontend hanya berkomunikasi melalui `penghubung-server/`.
2. Hanya folder `akses-penyimpanan/` yang boleh menjalankan query database.
3. ID transaksi dibuat di klien menggunakan UUID untuk mendukung retry yang aman.
4. Perubahan stok dicatat sebagai pergerakan stok; jangan menimpa saldo stok secara langsung.
5. Jangan menyimpan data pribadi pelanggan atau keuangan asli pada data contoh.

## Status
Migrasi skema, seed, dan view SQL kini telah diisi serta disesuaikan dengan query backend; backend juga menyimpan item dan pembayaran penjualan dalam transaksi yang sama. Database belum dapat dinyatakan siap: skrip migrasi dan integrasi query tetap harus dijalankan serta diverifikasi pada server PostgreSQL target.
