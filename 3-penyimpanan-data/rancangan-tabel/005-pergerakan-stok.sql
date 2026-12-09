-- FUNGSI      : Tabel pergerakan_stok (stok dihitung dari sini)
-- TERSAMBUNG KE: Dipakai akses-penyimpanan/

CREATE TABLE pergerakan_stok (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    produk_id UUID NOT NULL REFERENCES produk(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    cabang_id UUID REFERENCES cabang(id) ON UPDATE CASCADE ON DELETE SET NULL,
    jumlah NUMERIC(14, 3) NOT NULL,
    jenis VARCHAR(30) NOT NULL,
    referensi VARCHAR(100),
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT pergerakan_stok_jumlah_tidak_nol CHECK (jumlah <> 0),
    CONSTRAINT pergerakan_stok_jenis_valid CHECK (
        jenis IN ('awal', 'penjualan', 'pembelian', 'penyesuaian', 'retur')
    )
);

CREATE INDEX pergerakan_stok_produk_waktu_idx ON pergerakan_stok (produk_id, dibuat_pada DESC);
CREATE INDEX pergerakan_stok_cabang_produk_idx ON pergerakan_stok (cabang_id, produk_id);
CREATE INDEX pergerakan_stok_referensi_idx ON pergerakan_stok (jenis, referensi)
    WHERE referensi IS NOT NULL;

