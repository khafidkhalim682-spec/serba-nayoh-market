-- FUNGSI      : Tabel pengguna, peran
-- TERSAMBUNG KE: Dipakai akses-penyimpanan/

CREATE TABLE peran (
    kode VARCHAR(30) PRIMARY KEY,
    nama VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE metode_pembayaran (
    kode VARCHAR(30) PRIMARY KEY,
    nama VARCHAR(80) NOT NULL UNIQUE,
    aktif BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE pengguna (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama VARCHAR(150) NOT NULL,
    username VARCHAR(80) NOT NULL,
    kata_sandi TEXT NOT NULL,
    peran VARCHAR(30) NOT NULL REFERENCES peran(kode) ON UPDATE CASCADE ON DELETE RESTRICT,
    cabang_id UUID,
    aktif BOOLEAN NOT NULL DEFAULT TRUE,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    diperbarui_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT pengguna_nama_tidak_kosong CHECK (BTRIM(nama) <> ''),
    CONSTRAINT pengguna_username_tidak_kosong CHECK (BTRIM(username) <> '')
);

CREATE UNIQUE INDEX pengguna_username_lower_uidx ON pengguna (LOWER(username));
CREATE INDEX pengguna_peran_idx ON pengguna (peran);
CREATE INDEX pengguna_cabang_id_idx ON pengguna (cabang_id);
CREATE INDEX pengguna_nama_idx ON pengguna (nama);

INSERT INTO peran (kode, nama) VALUES
    ('pemilik', 'Pemilik'),
    ('manajer', 'Manajer'),
    ('kasir', 'Kasir')
ON CONFLICT (kode) DO NOTHING;

INSERT INTO metode_pembayaran (kode, nama) VALUES
    ('tunai', 'Tunai'),
    ('kartu', 'Kartu'),
    ('transfer', 'Transfer')
ON CONFLICT (kode) DO NOTHING;

