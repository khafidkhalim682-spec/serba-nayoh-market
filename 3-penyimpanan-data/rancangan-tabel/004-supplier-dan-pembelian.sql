-- FUNGSI      : Tabel supplier, pembelian
-- TERSAMBUNG KE: Dipakai akses-penyimpanan/

CREATE TABLE supplier (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama VARCHAR(200) NOT NULL,
    kontak VARCHAR(150),
    telepon VARCHAR(40),
    email VARCHAR(254),
    alamat TEXT,
    aktif BOOLEAN NOT NULL DEFAULT TRUE,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT supplier_nama_tidak_kosong CHECK (BTRIM(nama) <> '')
);

CREATE INDEX supplier_aktif_nama_idx ON supplier (aktif, nama);

CREATE TABLE pembelian (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    supplier_id UUID REFERENCES supplier(id) ON UPDATE CASCADE ON DELETE SET NULL,
    pengguna_id UUID REFERENCES pengguna(id) ON UPDATE CASCADE ON DELETE SET NULL,
    cabang_id UUID REFERENCES cabang(id) ON UPDATE CASCADE ON DELETE SET NULL,
    total NUMERIC(14, 2) NOT NULL,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT pembelian_total_nonnegatif CHECK (total >= 0)
);

CREATE INDEX pembelian_dibuat_pada_idx ON pembelian (dibuat_pada DESC);
CREATE INDEX pembelian_supplier_dibuat_pada_idx ON pembelian (supplier_id, dibuat_pada DESC);
CREATE INDEX pembelian_pengguna_id_idx ON pembelian (pengguna_id);
CREATE INDEX pembelian_cabang_id_idx ON pembelian (cabang_id);

CREATE TABLE item_pembelian (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pembelian_id UUID NOT NULL REFERENCES pembelian(id) ON UPDATE CASCADE ON DELETE CASCADE,
    produk_id UUID NOT NULL REFERENCES produk(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    jumlah NUMERIC(14, 3) NOT NULL,
    harga_satuan NUMERIC(14, 2) NOT NULL,
    CONSTRAINT item_pembelian_jumlah_positif CHECK (jumlah > 0),
    CONSTRAINT item_pembelian_harga_nonnegatif CHECK (harga_satuan >= 0)
);

CREATE INDEX item_pembelian_pembelian_id_idx ON item_pembelian (pembelian_id);
CREATE INDEX item_pembelian_produk_id_idx ON item_pembelian (produk_id);

