ALTER TABLE produk
    ADD COLUMN satuan VARCHAR(20) NOT NULL DEFAULT 'Pcs',
    ADD COLUMN supplier_id UUID REFERENCES supplier(id) ON UPDATE CASCADE ON DELETE SET NULL,
    ADD COLUMN tanggal_kadaluarsa DATE;

CREATE INDEX produk_supplier_id_idx ON produk (supplier_id);
