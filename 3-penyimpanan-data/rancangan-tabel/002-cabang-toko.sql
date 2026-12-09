-- FUNGSI      : Tabel cabang
-- TERSAMBUNG KE: Dipakai akses-penyimpanan/

CREATE TABLE cabang (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kode VARCHAR(30) NOT NULL UNIQUE,
    nama VARCHAR(150) NOT NULL,
    alamat TEXT,
    aktif BOOLEAN NOT NULL DEFAULT TRUE,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT cabang_nama_tidak_kosong CHECK (BTRIM(nama) <> '')
);

ALTER TABLE pengguna
    ADD CONSTRAINT pengguna_cabang_id_fkey
    FOREIGN KEY (cabang_id) REFERENCES cabang(id)
    ON UPDATE CASCADE ON DELETE SET NULL;

CREATE INDEX cabang_aktif_nama_idx ON cabang (aktif, nama);

