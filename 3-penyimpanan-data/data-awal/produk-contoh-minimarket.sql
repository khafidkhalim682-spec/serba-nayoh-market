INSERT INTO kategori (nama) VALUES
    ('Makanan & Sembako'),
    ('Minuman'),
    ('Personal Care'),
    ('Home Care'),
    ('Kebutuhan Bayi & Kesehatan')
ON CONFLICT (nama) DO NOTHING;

INSERT INTO supplier (nama)
SELECT daftar.nama
FROM (VALUES
    ('PT Indofood Sukses Makmur'),
    ('PT Tirta Investama (Danone)'),
    ('PT Unilever Indonesia Tbk')
) AS daftar(nama)
WHERE NOT EXISTS (
    SELECT 1 FROM supplier s WHERE s.nama = daftar.nama
);

WITH produk_seed(barcode, nama, kategori, satuan, harga_beli, harga_jual, stok, stok_minimal, supplier, tanggal_kadaluarsa) AS (
    VALUES
        ('899100210112', 'Indomie Goreng 85g', 'Makanan & Sembako', 'Pcs', 2700, 3100, 120, 24, 'PT Indofood Sukses Makmur', DATE '2027-08-15'),
        ('899100210115', 'Indomie Soto Mie 70g', 'Makanan & Sembako', 'Pcs', 2600, 3000, 95, 24, 'PT Indofood Sukses Makmur', DATE '2027-07-20'),
        ('899100210550', 'Chitato Sapi Panggang 68g', 'Makanan & Sembako', 'Pcs', 8500, 10500, 30, 10, 'PT Indofood Sukses Makmur', DATE '2027-05-10'),
        ('899275310110', 'Beras Ramos Setra 5kg', 'Makanan & Sembako', 'Sak', 68000, 74500, 15, 5, 'PT Indofood Sukses Makmur', DATE '2027-12-01'),
        ('899275310220', 'Minyak Goreng Bimoli 2L', 'Makanan & Sembako', 'Pouch', 33000, 36500, 25, 10, 'PT Indofood Sukses Makmur', DATE '2027-11-12'),
        ('899276111121', 'Aqua Air Mineral 600ml', 'Minuman', 'Botol', 2800, 3500, 96, 24, 'PT Tirta Investama (Danone)', DATE '2028-01-15'),
        ('899276111125', 'Aqua Air Mineral 1500ml', 'Minuman', 'Botol', 5200, 6500, 48, 12, 'PT Tirta Investama (Danone)', DATE '2028-01-15'),
        ('899276122101', 'Teh Botol Sosro Kotak 250ml', 'Minuman', 'Kotak', 3100, 4000, 60, 15, 'PT Tirta Investama (Danone)', DATE '2027-06-30'),
        ('899276133105', 'Ultra Milk Full Cream 250ml', 'Minuman', 'Kotak', 5800, 7000, 40, 12, 'PT Tirta Investama (Danone)', DATE '2027-04-18'),
        ('899999900123', 'Lifebuoy Sabun Cair Total 10 450ml', 'Personal Care', 'Pouch', 19500, 23500, 24, 6, 'PT Unilever Indonesia Tbk', DATE '2028-09-01'),
        ('899999900245', 'Pepsodent Pasta Gigi 190g', 'Personal Care', 'Tube', 11000, 13500, 32, 8, 'PT Unilever Indonesia Tbk', DATE '2028-05-20'),
        ('899999900310', 'Clear Sampo Menthol 160ml', 'Personal Care', 'Botol', 18000, 21500, 18, 5, 'PT Unilever Indonesia Tbk', DATE '2028-07-11'),
        ('899886620015', 'Sunlight Jeruk Nipis 650ml', 'Home Care', 'Pouch', 12000, 14500, 35, 10, 'PT Unilever Indonesia Tbk', DATE '2028-10-05'),
        ('899886620088', 'Rinso Anti Noda 770g', 'Home Care', 'Pouch', 19000, 22500, 20, 6, 'PT Unilever Indonesia Tbk', DATE '2028-11-30'),
        ('899775510099', 'Minyak Telon My Baby 90ml', 'Kebutuhan Bayi & Kesehatan', 'Botol', 18500, 22000, 15, 5, 'PT Unilever Indonesia Tbk', DATE '2028-03-14')
),
produk_diimpor AS (
    INSERT INTO produk (
        barcode,
        nama,
        kategori_id,
        satuan,
        harga_beli,
        harga,
        stok_minimum,
        supplier_id,
        tanggal_kadaluarsa,
        aktif
    )
    SELECT
        p.barcode,
        p.nama,
        k.id,
        p.satuan,
        p.harga_beli,
        p.harga_jual,
        p.stok_minimal,
        s.id,
        p.tanggal_kadaluarsa,
        TRUE
    FROM produk_seed p
    JOIN kategori k ON k.nama = p.kategori
    JOIN supplier s ON s.nama = p.supplier
    ON CONFLICT (barcode) WHERE barcode IS NOT NULL
    DO UPDATE SET
        nama = EXCLUDED.nama,
        kategori_id = EXCLUDED.kategori_id,
        satuan = EXCLUDED.satuan,
        harga_beli = EXCLUDED.harga_beli,
        harga = EXCLUDED.harga,
        stok_minimum = EXCLUDED.stok_minimum,
        supplier_id = EXCLUDED.supplier_id,
        tanggal_kadaluarsa = EXCLUDED.tanggal_kadaluarsa,
        aktif = TRUE
    RETURNING id, barcode
)
INSERT INTO pergerakan_stok (produk_id, jumlah, jenis, referensi)
SELECT p.id, seed.stok, 'awal', 'impor-contoh-minimarket'
FROM produk_diimpor p
JOIN produk_seed seed ON seed.barcode = p.barcode
WHERE NOT EXISTS (
    SELECT 1
    FROM pergerakan_stok stok
    WHERE stok.produk_id = p.id
);
