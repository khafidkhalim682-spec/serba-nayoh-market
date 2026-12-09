-- FUNGSI      : Tabel shift kasir
-- TERSAMBUNG KE: Dipakai akses-penyimpanan/

CREATE TABLE shift_kasir (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pengguna_id UUID NOT NULL REFERENCES pengguna(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    cabang_id UUID REFERENCES cabang(id) ON UPDATE CASCADE ON DELETE SET NULL,
    modal_awal NUMERIC(14, 2) NOT NULL DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'berjalan',
    waktu_mulai TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    waktu_selesai TIMESTAMPTZ,
    uang_akhir NUMERIC(14, 2),
    CONSTRAINT shift_kasir_status_valid CHECK (status IN ('berjalan', 'selesai')),
    CONSTRAINT shift_kasir_modal_nonnegatif CHECK (modal_awal >= 0),
    CONSTRAINT shift_kasir_uang_akhir_nonnegatif CHECK (uang_akhir IS NULL OR uang_akhir >= 0),
    CONSTRAINT shift_kasir_waktu_valid CHECK (
        (status = 'berjalan' AND waktu_selesai IS NULL AND uang_akhir IS NULL)
        OR (status = 'selesai' AND waktu_selesai IS NOT NULL AND uang_akhir IS NOT NULL)
    )
);

CREATE UNIQUE INDEX shift_kasir_satu_aktif_per_pengguna_uidx
    ON shift_kasir (pengguna_id)
    WHERE status = 'berjalan';
CREATE INDEX shift_kasir_pengguna_status_idx ON shift_kasir (pengguna_id, status);
CREATE INDEX shift_kasir_waktu_mulai_idx ON shift_kasir (waktu_mulai DESC);
CREATE INDEX shift_kasir_cabang_id_idx ON shift_kasir (cabang_id);

