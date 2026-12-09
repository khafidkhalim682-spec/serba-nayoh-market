-- FUNGSI      : Data awal: peran, kategori, metode bayar

INSERT INTO peran (kode, nama) VALUES
    ('pemilik', 'Pemilik'),
    ('manajer', 'Manajer'),
    ('kasir', 'Kasir')
ON CONFLICT (kode) DO UPDATE SET nama = EXCLUDED.nama;

INSERT INTO metode_pembayaran (kode, nama, aktif) VALUES
    ('tunai', 'Tunai', TRUE),
    ('kartu', 'Kartu', TRUE),
    ('transfer', 'Transfer', TRUE)
ON CONFLICT (kode) DO UPDATE SET nama = EXCLUDED.nama, aktif = EXCLUDED.aktif;

INSERT INTO kategori (nama) VALUES
    ('Umum'),
    ('Makanan'),
    ('Minuman'),
    ('Kebutuhan rumah tangga')
ON CONFLICT (nama) DO NOTHING;

