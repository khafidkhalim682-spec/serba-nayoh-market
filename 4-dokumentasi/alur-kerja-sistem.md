# Alur kerja sistem Serba Nayoh Market

## 1. Masuk dan hak akses
1. Pengguna mengirim username dan kata sandi melalui `POST /api/akun/masuk`.
2. Backend memeriksa akun aktif dan hash kata sandi.
3. Server menerbitkan JWT; permintaan berikutnya mengirim `Authorization: Bearer <token>`.
4. Middleware memeriksa token dan peran (`kasir`, `manajer`, `pemilik`).

## 2. Penjualan kasir (termasuk offline)
1. Kasir memindai barcode; frontend mencari produk dari salinan produk lokal/server.
2. Kasir menyusun keranjang dan memasukkan nominal pembayaran.
3. Aplikasi membuat UUID transaksi dan menyimpan transaksi ke IndexedDB (`outbox`).
4. Saat perangkat online, antrean mengirim transaksi ke `POST /api/sinkron/kasir`.
5. Backend memeriksa UUID agar transaksi yang sama tidak diproses dua kali.
6. Dalam satu transaksi database, header penjualan dan pergerakan stok dicatat.
7. Jika server gagal, item tetap berada di antrean lokal untuk dicoba lagi.

## 3. Produk dan stok
- Produk dibaca melalui `GET /api/produk`; perubahan produk memerlukan peran manajer/pemilik.
- Stok dihitung dari akumulasi `pergerakan_stok`, bukan dengan menimpa angka stok.
- Peringatan stok tersedia melalui `GET /api/stok/menipis`.

## 4. Pembelian dan laporan
- Pembelian dicatat oleh endpoint `/api/pembelian`.
- Ringkasan omzet tersedia melalui `/api/laporan?dari=YYYY-MM-DD&sampai=YYYY-MM-DD`.
- Status layanan tersedia di `/health` dan `/api/pemantauan`.

## Diagram ringkas
```mermaid
flowchart TD
 A[Kasir scan barang] --> B[Keranjang dan pembayaran]
 B --> C[UUID transaksi + IndexedDB]
 C --> D{Internet tersedia?}
 D -- Tidak --> E[Antrean lokal]
 E --> D
 D -- Ya --> F[API sinkron kasir]
 F --> G[Validasi token dan UUID]
 G --> H[Proses penjualan]
 H --> I[Penjualan + pergerakan stok]
 I --> J[Hapus antrean lokal]
 J --> K[Dasbor pemilik]
```

## Catatan integrasi penting
Nama tabel dan kolom pada modul akses-penyimpanan harus disamakan dengan migrasi PostgreSQL yang benar-benar dipakai. Berkas SQL pada arsip yang diterima hanya berisi komentar kerangka, sehingga belum dapat diverifikasi terhadap query aplikasi.
