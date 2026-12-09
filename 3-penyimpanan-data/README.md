# Database (PostgreSQL)
Persyaratan: PostgreSQL 13 atau lebih baru. Skrip migrasi dijalankan satu kali
sesuai urutan nomor; `002-cabang-toko.sql` menambahkan foreign key ke tabel
`pengguna` yang dibuat pada migrasi `001`.

Dari direktori ini, jalankan tiap file dengan `psql` ke database target:

1. `rancangan-tabel/001-pengguna-dan-peran.sql` sampai
   `rancangan-tabel/008-jejak-aktivitas.sql`, berurutan.
2. `data-awal/peran-dan-metode-bayar.sql`.
3. `tampilan-laporan-siap-pakai/omzet-harian.sql` dan
   `tampilan-laporan-siap-pakai/barang-terlaris.sql`.

Contoh menjalankan satu file:

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f "rancangan-tabel/001-pengguna-dan-peran.sql"
```

Pada PowerShell gunakan `$env:DATABASE_URL` untuk menggantikan
`"$DATABASE_URL"`. Jalankan perintah untuk setiap file dalam urutan di atas.
Migrasi bukan idempoten dan jangan dijalankan ulang pada database yang sudah
memiliki tabel; lakukan pencadangan sebelum menerapkannya ke database berisi
data.

Backend saat ini menulis header transaksi dan item penjualan, pembayaran,
serta pergerakan stok dalam satu transaksi PostgreSQL. `referensi` pada
pergerakan stok sengaja berupa teks karena dapat merujuk ke beberapa jenis
transaksi. Tabel detail pembelian disiapkan untuk alur pembelian yang lebih
lengkap; endpoint pembelian saat ini hanya menyimpan pemasok dan total.
Endpoint kasir belum mengirim cabang atau metode pembayaran, sehingga
`cabang_id` tetap opsional dan pembayaran memakai metode `tunai` secara baku.
Walaupun tabel cabang tersedia, API saat ini belum menerapkan pemisahan stok
atau laporan per cabang.

Skema dan query perlu diuji dengan versi PostgreSQL target sebelum database
dinyatakan siap. Skrip di atas belum diterapkan atau diuji terhadap server
PostgreSQL pada lingkungan pengembangan ini.
