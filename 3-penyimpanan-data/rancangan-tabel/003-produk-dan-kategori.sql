-- FUNGSI      : Tabel produk, kategori, barcode, harga
-- TERSAMBUNG KE: Dipakai akses-penyimpanan/

CREATE TABLE kategori (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama VARCHAR(120) NOT NULL UNIQUE,
    aktif BOOLEAN NOT NULL DEFAULT TRUE,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT kategori_nama_tidak_kosong CHECK (BTRIM(nama) <> '')
);

CREATE TABLE produk (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kategori_id UUID REFERENCES kategori(id) ON UPDATE CASCADE ON DELETE SET NULL,
    nama VARCHAR(200) NOT NULL,
    barcode VARCHAR(100),
    harga NUMERIC(14, 2) NOT NULL,
    harga_beli NUMERIC(14, 2) NOT NULL DEFAULT 0,
    stok_minimum NUMERIC(14, 3) NOT NULL DEFAULT 0,
    aktif BOOLEAN NOT NULL DEFAULT TRUE,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    diperbarui_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT produk_nama_tidak_kosong CHECK (BTRIM(nama) <> ''),
    CONSTRAINT produk_harga_nonnegatif CHECK (harga >= 0),
    CONSTRAINT produk_harga_beli_nonnegatif CHECK (harga_beli >= 0),
    CONSTRAINT produk_stok_minimum_nonnegatif CHECK (stok_minimum >= 0)
);

CREATE UNIQUE INDEX produk_barcode_uidx ON produk (barcode) WHERE barcode IS NOT NULL;
CREATE INDEX produk_kategori_id_idx ON produk (kategori_id);
CREATE INDEX produk_aktif_nama_idx ON produk (aktif, nama);
CREATE INDEX produk_nama_idx ON produk (nama);

