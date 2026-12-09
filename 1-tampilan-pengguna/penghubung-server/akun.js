// FUNGSI      : Pemanggil API kelompok akun
// TERSAMBUNG KE: Backend: 2-server-logika-toko/pintu-api/akun.js

// Semua operasi akun melewati alamat API ini; antarmuka tidak mengakses penyimpanan secara langsung.
const ALAMAT_API_AKUN = "/api/akun";

// Membaca respons JSON dan menjadikan respons gagal sebagai pesan yang bisa ditampilkan di layar.
async function kirimPermintaanAkun(alamat, pilihan = {}) {
  const respons = await fetch(alamat, {
    ...pilihan,
    headers: {
      Accept: "application/json",
      ...(pilihan.body ? { "Content-Type": "application/json" } : {}),
      ...pilihan.headers,
    },
  });
  const teksRespons = await respons.text();
  let isiRespons = null;

  if (teksRespons) {
    try {
      isiRespons = JSON.parse(teksRespons);
    } catch {
      if (respons.ok) {
        throw new Error("Server mengembalikan respons yang bukan JSON valid.");
      }
      isiRespons = { pesan: teksRespons };
    }
  }

  if (!respons.ok) {
    const pesan =
      isiRespons && (isiRespons.pesan || isiRespons.message);
    throw new Error(pesan || `Permintaan akun gagal (${respons.status}).`);
  }

  return isiRespons;
}

// Mengambil daftar akun; server diharapkan mengembalikan array pengguna dalam JSON.
export async function ambilDaftarPengguna() {
  const daftar = await kirimPermintaanAkun(ALAMAT_API_AKUN);

  if (!Array.isArray(daftar)) {
    throw new Error("Format daftar pengguna dari server tidak sesuai.");
  }

  return daftar;
}

// Membuat akun baru atau memperbarui akun yang sudah ada berdasarkan ID-nya.
export function simpanPengguna(id, dataPengguna) {
  const sedangMengubah = id !== undefined && id !== null;
  const alamat = sedangMengubah
    ? `${ALAMAT_API_AKUN}/${encodeURIComponent(String(id))}`
    : ALAMAT_API_AKUN;

  return kirimPermintaanAkun(alamat, {
    method: sedangMengubah ? "PUT" : "POST",
    body: JSON.stringify(dataPengguna),
  });
}

// Mengaktifkan atau menonaktifkan akun tanpa menghapus catatan pengguna.
export function ubahStatusPengguna(id, aktif) {
  return kirimPermintaanAkun(
    `${ALAMAT_API_AKUN}/${encodeURIComponent(String(id))}/status`,
    {
      method: "PATCH",
      body: JSON.stringify({ aktif }),
    },
  );
}

