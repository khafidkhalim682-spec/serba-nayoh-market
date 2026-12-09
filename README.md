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

## Deploy demo ke Vercel tanpa database
1. Impor repo ini ke Vercel sebagai satu proyek dengan root direktori repo (bukan subfolder).
2. Build Vercel menggunakan mode demo lokal dan tidak menjalankan migrasi atau memerlukan variabel database.
3. Produk contoh, perubahan stok, dan transaksi disimpan hanya di browser/perangkat yang digunakan. Data tidak dibagikan atau disinkronkan ke perangkat lain; menghapus data situs akan mereset demo.
4. Mode ini hanya untuk demo. Untuk penggunaan toko sungguhan, aktifkan backend dan PostgreSQL dengan konfigurasi terpisah.

Konfigurasi Render masih tersedia di `render.yaml` sebagai alternatif. Paket gratis ditujukan untuk demo; jangan simpan data toko atau pelanggan sungguhan.

## Aturan arsitektur
1. Frontend hanya berkomunikasi melalui `penghubung-server/`.
2. Hanya folder `akses-penyimpanan/` yang boleh menjalankan query database.
3. ID transaksi dibuat di klien menggunakan UUID untuk mendukung retry yang aman.
4. Perubahan stok dicatat sebagai pergerakan stok; jangan menimpa saldo stok secara langsung.
5. Jangan menyimpan data pribadi pelanggan atau keuangan asli pada data contoh.

## Status
Migrasi skema, seed, dan view SQL kini telah diisi serta disesuaikan dengan query backend; backend juga menyimpan item dan pembayaran penjualan dalam transaksi yang sama. Database belum dapat dinyatakan siap: skrip migrasi dan integrasi query tetap harus dijalankan serta diverifikasi pada server PostgreSQL target.
