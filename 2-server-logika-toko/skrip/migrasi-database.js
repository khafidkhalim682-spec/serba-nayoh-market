const fs = require("node:fs/promises");
const path = require("node:path");
const {Pool} = require("pg");
const bcrypt = require("bcryptjs");

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL wajib diatur untuk menjalankan migrasi.");
}

const admin = {
  nama: process.env.BOOTSTRAP_ADMIN_NAME?.trim(),
  username: process.env.BOOTSTRAP_ADMIN_USERNAME?.trim(),
  kataSandi: process.env.BOOTSTRAP_ADMIN_PASSWORD,
};

const pool = new Pool({connectionString});
const direktoriMigrasi = path.resolve(__dirname, "../../3-penyimpanan-data");
const tabelVersiSkema = "serba_nayoh_migrasi";
const berkasMigrasi = [
  "rancangan-tabel/001-pengguna-dan-peran.sql",
  "rancangan-tabel/002-cabang-toko.sql",
  "rancangan-tabel/003-produk-dan-kategori.sql",
  "rancangan-tabel/004-supplier-dan-pembelian.sql",
  "rancangan-tabel/005-pergerakan-stok.sql",
  "rancangan-tabel/006-penjualan-dan-pembayaran.sql",
  "rancangan-tabel/007-shift-kasir.sql",
  "rancangan-tabel/008-jejak-aktivitas.sql",
  "rancangan-tabel/009-atribut-tambahan-produk.sql",
  "data-awal/peran-dan-metode-bayar.sql",
  "data-awal/produk-contoh-minimarket.sql",
  "tampilan-laporan-siap-pakai/omzet-harian.sql",
  "tampilan-laporan-siap-pakai/barang-terlaris.sql",
];

async function jalankanMigrasi() {
  let client;
  let transaksiDimulai = false;

  try {
    client = await pool.connect();
    await client.query("BEGIN");
    transaksiDimulai = true;
    await client.query(`
      CREATE TABLE IF NOT EXISTS ${tabelVersiSkema} (
        berkas TEXT PRIMARY KEY,
        diterapkan_pada TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    for (const berkas of berkasMigrasi) {
      const sudahDiterapkan = await client.query(
        `SELECT 1 FROM ${tabelVersiSkema} WHERE berkas = $1`,
        [berkas],
      );
      if (sudahDiterapkan.rowCount > 0) continue;

      const sql = await fs.readFile(path.join(direktoriMigrasi, berkas), "utf8");
      await client.query(sql);
      await client.query(
        `INSERT INTO ${tabelVersiSkema} (berkas) VALUES ($1)`,
        [berkas],
      );
      console.log(`Migrasi diterapkan: ${berkas}`);
    }

    const pemilikAda = await client.query(
      "SELECT 1 FROM pengguna WHERE peran = 'pemilik' LIMIT 1",
    );
    if (pemilikAda.rowCount === 0) {
      if (!admin.nama || !admin.username || !admin.kataSandi) {
        throw new Error("BOOTSTRAP_ADMIN_NAME, BOOTSTRAP_ADMIN_USERNAME, dan BOOTSTRAP_ADMIN_PASSWORD wajib diatur untuk membuat akun pemilik pertama.");
      }

      const hashKataSandi = await bcrypt.hash(admin.kataSandi, 12);
      await client.query(
        "INSERT INTO pengguna (nama, username, kata_sandi, peran) VALUES ($1, $2, $3, 'pemilik')",
        [admin.nama, admin.username, hashKataSandi],
      );
      console.log("Akun pemilik awal berhasil dibuat.");
    }

    await client.query("COMMIT");
    transaksiDimulai = false;
  } catch (error) {
    if (client && transaksiDimulai) await client.query("ROLLBACK");
    throw error;
  } finally {
    if (client) client.release();
    await pool.end();
  }
}

jalankanMigrasi().catch((error) => {
  console.error("Migrasi database gagal:", error);
  process.exitCode = 1;
});
