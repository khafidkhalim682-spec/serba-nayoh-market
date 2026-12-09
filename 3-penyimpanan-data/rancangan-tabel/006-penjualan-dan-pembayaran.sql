-- FUNGSI      : Tabel penjualan, item, pembayaran (id UUID dari klien)
-- TERSAMBUNG KE: Dipakai akses-penyimpanan/

CREATE TABLE penjualan (
    id UUID PRIMARY KEY,
    pengguna_id UUID REFERENCES pengguna(id) ON UPDATE CASCADE ON DELETE SET NULL,
    cabang_id UUID REFERENCES cabang(id) ON UPDATE CASCADE ON DELETE SET NULL,
    total NUMERIC(14, 2) NOT NULL,
    dibayar NUMERIC(14, 2) NOT NULL,
    kembalian NUMERIC(14, 2) NOT NULL DEFAULT 0,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT penjualan_total_nonnegatif CHECK (total >= 0),
    CONSTRAINT penjualan_dibayar_cukup CHECK (dibayar >= total),
    CONSTRAINT penjualan_kembalian_nonnegatif CHECK (kembalian >= 0)
);

CREATE INDEX penjualan_dibuat_pada_idx ON penjualan (dibuat_pada DESC);
CREATE INDEX penjualan_pengguna_dibuat_pada_idx ON penjualan (pengguna_id, dibuat_pada DESC);
CREATE INDEX penjualan_cabang_dibuat_pada_idx ON penjualan (cabang_id, dibuat_pada DESC);

CREATE TABLE item_penjualan (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    penjualan_id UUID NOT NULL REFERENCES penjualan(id) ON UPDATE CASCADE ON DELETE CASCADE,
    produk_id UUID NOT NULL REFERENCES produk(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    nama_produk VARCHAR(200) NOT NULL,
    harga_satuan NUMERIC(14, 2) NOT NULL,
    jumlah NUMERIC(14, 3) NOT NULL,
    CONSTRAINT item_penjualan_nama_tidak_kosong CHECK (BTRIM(nama_produk) <> ''),
    CONSTRAINT item_penjualan_harga_nonnegatif CHECK (harga_satuan >= 0),
    CONSTRAINT item_penjualan_jumlah_positif CHECK (jumlah > 0)
);

CREATE INDEX item_penjualan_penjualan_id_idx ON item_penjualan (penjualan_id);
CREATE INDEX item_penjualan_produk_id_idx ON item_penjualan (produk_id);

CREATE TABLE pembayaran_penjualan (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    penjualan_id UUID NOT NULL REFERENCES penjualan(id) ON UPDATE CASCADE ON DELETE CASCADE,
    metode VARCHAR(30) NOT NULL REFERENCES metode_pembayaran(kode) ON UPDATE CASCADE ON DELETE RESTRICT,
    jumlah NUMERIC(14, 2) NOT NULL,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT pembayaran_penjualan_jumlah_nonnegatif CHECK (jumlah >= 0)
);

CREATE INDEX pembayaran_penjualan_penjualan_id_idx ON pembayaran_penjualan (penjualan_id);
CREATE INDEX pembayaran_penjualan_metode_idx ON pembayaran_penjualan (metode);

