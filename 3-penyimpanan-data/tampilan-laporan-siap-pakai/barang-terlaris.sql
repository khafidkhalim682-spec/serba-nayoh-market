-- FUNGSI      : VIEW barang terlaris

CREATE OR REPLACE VIEW barang_terlaris AS
SELECT
    item.produk_id,
    produk.nama AS nama_produk,
    SUM(item.jumlah)::NUMERIC(14, 3) AS jumlah_terjual,
    SUM(item.harga_satuan * item.jumlah)::NUMERIC(14, 2) AS omzet
FROM item_penjualan AS item
JOIN produk ON produk.id = item.produk_id
GROUP BY item.produk_id, produk.nama;

