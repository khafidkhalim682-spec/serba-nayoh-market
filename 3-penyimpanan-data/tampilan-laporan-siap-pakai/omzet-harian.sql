-- FUNGSI      : VIEW omzet harian
-- TERSAMBUNG KE: aturan-toko/hitung-ringkasan-omzet.js

CREATE OR REPLACE VIEW omzet_harian AS
SELECT
    (dibuat_pada AT TIME ZONE current_setting('TIMEZONE'))::DATE AS tanggal,
    COALESCE(SUM(total), 0)::NUMERIC(14, 2) AS omzet,
    COUNT(*)::BIGINT AS jumlah_transaksi
FROM penjualan
GROUP BY (dibuat_pada AT TIME ZONE current_setting('TIMEZONE'))::DATE;

