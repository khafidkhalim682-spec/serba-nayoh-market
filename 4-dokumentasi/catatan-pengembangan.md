# Catatan pengembangan

## Implementasi pada revisi ini
- Melengkapi modul API frontend untuk produk, stok, penjualan, pembelian, laporan, dan pemantauan.
- Menambahkan penyimpanan offline IndexedDB dan antrean transaksi dengan UUID.
- Menambahkan service worker untuk cache aset aplikasi.
- Menambahkan server Express, middleware JWT/peran, route API, serta lapisan akses PostgreSQL.
- Menambahkan alur kasir dasar, login, komponen barcode, status koneksi, grafik omzet, tabel, dan struk.
- Memperbaiki `format-rupiah.js` yang sebelumnya mengimpor dirinya sendiri dan memiliki deklarasi fungsi ganda.

## Konfigurasi sebelum dijalankan
1. Isi `2-server-logika-toko/.env` berdasarkan `.env.example`.
2. Pastikan `JWT_SECRET` berupa rahasia acak yang kuat; jangan gunakan nilai contoh di produksi.
3. Cocokkan nama tabel/kolom query dengan migrasi SQL yang digunakan.
4. Jalankan `npm install` di folder backend, lalu `npm start`.
5. Jalankan frontend melalui toolchain React/Vite proyek dan daftarkan service worker dari entry point aplikasi.

## Pekerjaan yang masih perlu verifikasi
- Arsip yang diterima memuat file SQL yang isinya baru komentar fungsi, bukan definisi `CREATE TABLE` atau `VIEW`. SQL sengaja tidak diubah karena dinyatakan sudah selesai oleh pemilik proyek; lampirkan versi SQL final agar query backend dapat dicocokkan.
- Skema pembelian, supplier, item penjualan, metode pembayaran, cabang, dan shift perlu dicocokkan dengan skema final.
- Alur UI perlu dihubungkan ke router utama aplikasi (file entry point/router tidak ada di arsip).
- Uji integrasi dengan PostgreSQL nyata, termasuk uji transaksi duplikat, stok tidak negatif, dan sinkronisasi saat koneksi putus.
- Pembuatan PDF belum diaktifkan; ekspor CSV untuk Excel tersedia.
