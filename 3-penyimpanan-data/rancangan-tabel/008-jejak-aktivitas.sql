-- FUNGSI      : Tabel log aktivitas
-- TERSAMBUNG KE: Dipakai akses-penyimpanan/

CREATE TABLE jejak_aktivitas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pengguna_id UUID REFERENCES pengguna(id) ON UPDATE CASCADE ON DELETE SET NULL,
    aksi VARCHAR(120) NOT NULL,
    detail JSONB NOT NULL DEFAULT '{}'::JSONB,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT jejak_aktivitas_aksi_tidak_kosong CHECK (BTRIM(aksi) <> '')
);

CREATE INDEX jejak_aktivitas_dibuat_pada_idx ON jejak_aktivitas (dibuat_pada DESC);
CREATE INDEX jejak_aktivitas_pengguna_dibuat_pada_idx
    ON jejak_aktivitas (pengguna_id, dibuat_pada DESC);

