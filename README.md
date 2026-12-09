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

## Deploy demo ke Vercel dan Supabase (tanpa Neon)
1. Buat proyek PostgreSQL di [Supabase](https://supabase.com/dashboard).
2. Impor repo ini ke Vercel sebagai satu proyek dengan root direktori repo (bukan subfolder).
3. Di pengaturan database Supabase, salin URI koneksi **Transaction pooler**. Gunakan URI itu sebagai `DATABASE_URL` di Vercel; jangan masukkan nilai rahasia ke Git atau chat.
4. Sebelum deploy, tambahkan variabel lingkungan `DATABASE_URL`, `JWT_SECRET`, `BOOTSTRAP_ADMIN_NAME`, `BOOTSTRAP_ADMIN_USERNAME`, dan `BOOTSTRAP_ADMIN_PASSWORD` di Vercel untuk Production.
5. `vercel.json` menjalankan migrasi database, memasukkan produk contoh, dan build frontend. Migrasi dilacak sehingga build berikutnya tidak menerapkannya ulang.
6. Setelah deploy pertama berhasil, hapus variabel `BOOTSTRAP_ADMIN_*` dari pengaturan Vercel.

Konfigurasi Render masih tersedia di `render.yaml` sebagai alternatif. Paket gratis ditujukan untuk demo; jangan simpan data toko atau pelanggan sungguhan.

## Aturan arsitektur
1. Frontend hanya berkomunikasi melalui `penghubung-server/`.
2. Hanya folder `akses-penyimpanan/` yang boleh menjalankan query database.
3. ID transaksi dibuat di klien menggunakan UUID untuk mendukung retry yang aman.
4. Perubahan stok dicatat sebagai pergerakan stok; jangan menimpa saldo stok secara langsung.
5. Jangan menyimpan data pribadi pelanggan atau keuangan asli pada data contoh.

## Status
Migrasi skema, seed, dan view SQL kini telah diisi serta disesuaikan dengan query backend; backend juga menyimpan item dan pembayaran penjualan dalam transaksi yang sama. Database belum dapat dinyatakan siap: skrip migrasi dan integrasi query tetap harus dijalankan serta diverifikasi pada server PostgreSQL target.
