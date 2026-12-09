// FUNGSI      : Kelola akun dan peran
// TERSAMBUNG KE: penghubung-server/akun.js

import { useCallback, useEffect, useState } from "react";
import {
  ambilDaftarPengguna,
  simpanPengguna,
  ubahStatusPengguna,
} from "../penghubung-server/akun.js";
import "./kelola-pengguna.css";

// Pilihan peran mengikuti peran yang digunakan sistem: kasir, manajer, dan pemilik.
const PILIHAN_PERAN = [
  { nilai: "kasir", label: "Kasir" },
  { nilai: "manajer", label: "Manajer" },
  { nilai: "pemilik", label: "Pemilik" },
];

// Nilai awal dipakai kembali setiap kali formulir selesai atau dibatalkan.
const FORM_KOSONG = {
  nama: "",
  username: "",
  kataSandi: "",
  peran: "kasir",
};

export default function KelolaPengguna() {
  // State menyimpan data layar, pencarian, serta status proses API.
  const [pengguna, setPengguna] = useState([]);
  const [pencarian, setPencarian] = useState("");
  const [form, setForm] = useState(FORM_KOSONG);
  const [penggunaDiedit, setPenggunaDiedit] = useState(null);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [gagalMemuat, setGagalMemuat] = useState(false);
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);
  const [statusDiubah, setStatusDiubah] = useState(null);
  const [pesanKesalahan, setPesanKesalahan] = useState("");

  // Fungsi ini digunakan ulang setelah memuat awal dan setiap perubahan akun.
  const muatDaftar = useCallback(async () => {
    setSedangMemuat(true);
    setGagalMemuat(false);
    setPesanKesalahan("");

    try {
      const daftar = await ambilDaftarPengguna();
      setPengguna(daftar);
    } catch (kesalahan) {
      setGagalMemuat(true);
      setPesanKesalahan(kesalahan.message || "Daftar pengguna gagal dimuat.");
    } finally {
      setSedangMemuat(false);
    }
  }, []);

  // Muat akun dari server ketika layar pertama kali dibuka.
  useEffect(() => {
    void muatDaftar();
  }, [muatDaftar]);

  // Menyiapkan formulir dengan data akun saat tombol ubah dipilih.
  function mulaiMengubah(penggunaUntukDiubah) {
    setPenggunaDiedit(penggunaUntukDiubah);
    setForm({
      nama: penggunaUntukDiubah.nama || "",
      username: penggunaUntukDiubah.username || "",
      kataSandi: "",
      peran: penggunaUntukDiubah.peran || "kasir",
    });
    setPesanKesalahan("");
  }

  // Mengosongkan formulir agar dapat dipakai untuk membuat akun baru.
  function batalkanPerubahan() {
    setPenggunaDiedit(null);
    setForm({ ...FORM_KOSONG });
    setPesanKesalahan("");
  }

  // Menyimpan akun baru atau perubahan akun, lalu mengambil data terbaru dari server.
  async function tanganiSimpan(event) {
    event.preventDefault();
    setSedangMenyimpan(true);
    setPesanKesalahan("");

    const dataPengguna = {
      nama: form.nama.trim(),
      username: form.username.trim(),
      peran: form.peran,
    };

    // Kata sandi hanya dikirim saat membuat akun; kata sandi lama tidak pernah ditampilkan.
    if (!penggunaDiedit) {
      dataPengguna.kataSandi = form.kataSandi;
    }

    try {
      await simpanPengguna(penggunaDiedit?.id, dataPengguna);
      batalkanPerubahan();
      await muatDaftar();
    } catch (kesalahan) {
      setPesanKesalahan(kesalahan.message || "Perubahan akun gagal disimpan.");
    } finally {
      setSedangMenyimpan(false);
    }
  }

  // Mengubah status akun tanpa menghapusnya agar riwayat transaksi tetap terjaga.
  async function tanganiPerubahanStatus(penggunaUntukDiubah) {
    const statusBaru = !penggunaUntukDiubah.aktif;
    const pertanyaan = statusBaru
      ? `Aktifkan akun ${penggunaUntukDiubah.nama}?`
      : `Nonaktifkan akun ${penggunaUntukDiubah.nama}?`;

    if (!window.confirm(pertanyaan)) {
      return;
    }

    setStatusDiubah(penggunaUntukDiubah.id);
    setPesanKesalahan("");

    try {
      await ubahStatusPengguna(penggunaUntukDiubah.id, statusBaru);
      await muatDaftar();
    } catch (kesalahan) {
      setPesanKesalahan(kesalahan.message || "Status akun gagal diubah.");
    } finally {
      setStatusDiubah(null);
    }
  }

  // Pencarian tidak membedakan huruf besar dan kecil serta mencocokkan nama, login, dan peran.
  const penggunaTerlihat = pengguna.filter((akun) => {
    const kataKunci = pencarian.trim().toLocaleLowerCase();
    const dataUntukDicari = `${akun.nama} ${akun.username} ${akun.peran}`.toLocaleLowerCase();
    return dataUntukDicari.includes(kataKunci);
  });

  return (
    <main className="kelola-pengguna">
      <header className="kelola-pengguna__header">
        <div>
          <p className="kelola-pengguna__label">PENGATURAN TOKO</p>
          <h1>Kelola pengguna</h1>
          <p className="kelola-pengguna__keterangan">
            Atur akun dan hak akses kasir, manajer, serta pemilik toko.
          </p>
        </div>
        <span className="kelola-pengguna__jumlah">
          {pengguna.length} akun
        </span>
      </header>

      {/* Pesan ini menampilkan kegagalan API agar masalah tidak tersembunyi. */}
      {pesanKesalahan && (
        <div className="kelola-pengguna__peringatan" role="alert">
          <span>{pesanKesalahan}</span>
          <button type="button" onClick={() => setPesanKesalahan("")}>
            Tutup
          </button>
        </div>
      )}

      <div className="kelola-pengguna__isi">
        <section className="kelola-pengguna__kartu" aria-labelledby="judul-daftar">
          <div className="kelola-pengguna__judul-kartu">
            <div>
              <h2 id="judul-daftar">Daftar akun</h2>
              <p>Kelola status dan peran pengguna toko.</p>
            </div>
            <label className="kelola-pengguna__pencarian">
              <span className="kelola-pengguna__sr-only">Cari pengguna</span>
              <input
                type="search"
                value={pencarian}
                onChange={(event) => setPencarian(event.target.value)}
                placeholder="Cari nama, login, atau peran"
              />
            </label>
          </div>

          {/* Tabel memiliki keadaan memuat dan kosong agar hasil selalu jelas bagi pengguna. */}
          {sedangMemuat ? (
            <p className="kelola-pengguna__keadaan">Memuat daftar akun...</p>
          ) : penggunaTerlihat.length === 0 ? (
            <p className="kelola-pengguna__keadaan">
              {gagalMemuat
                ? "Daftar pengguna tidak dapat dimuat."
                : pengguna.length === 0
                  ? "Belum ada akun pengguna."
                  : "Tidak ada pengguna yang cocok dengan pencarian."}
              {gagalMemuat && (
                <button
                  className="kelola-pengguna__tautan"
                  type="button"
                  onClick={() => void muatDaftar()}
                >
                  Coba lagi
                </button>
              )}
            </p>
          ) : (
            <div className="kelola-pengguna__bungkus-tabel">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Nama pengguna</th>
                    <th scope="col">Nama login</th>
                    <th scope="col">Peran</th>
                    <th scope="col">Status</th>
                    <th scope="col">
                      <span className="kelola-pengguna__sr-only">Tindakan</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {penggunaTerlihat.map((akun) => (
                    <tr key={akun.id}>
                      <td data-label="Nama pengguna">{akun.nama}</td>
                      <td data-label="Nama login">{akun.username}</td>
                      <td data-label="Peran">
                        {PILIHAN_PERAN.find((pilihan) => pilihan.nilai === akun.peran)
                          ?.label || akun.peran}
                      </td>
                      <td data-label="Status">
                        <span
                          className={`kelola-pengguna__status ${
                            akun.aktif
                              ? "kelola-pengguna__status--aktif"
                              : "kelola-pengguna__status--nonaktif"
                          }`}
                        >
                          {akun.aktif ? "Aktif" : "Nonaktif"}
                        </span>
                      </td>
                      <td className="kelola-pengguna__tindakan">
                        <button
                          className="kelola-pengguna__tautan"
                          type="button"
                          onClick={() => mulaiMengubah(akun)}
                        >
                          Ubah
                        </button>
                        <button
                          className="kelola-pengguna__tautan"
                          type="button"
                          disabled={statusDiubah === akun.id}
                          onClick={() => void tanganiPerubahanStatus(akun)}
                        >
                          {statusDiubah === akun.id
                            ? "Menyimpan..."
                            : akun.aktif
                              ? "Nonaktifkan"
                              : "Aktifkan"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="kelola-pengguna__kartu" aria-labelledby="judul-form">
          <div className="kelola-pengguna__judul-kartu">
            <div>
              <h2 id="judul-form">
                {penggunaDiedit ? "Ubah akun" : "Tambah akun"}
              </h2>
              <p>
                {penggunaDiedit
                  ? "Perbarui informasi dan peran pengguna."
                  : "Buat akun baru untuk anggota tim toko."}
              </p>
            </div>
          </div>

          {/* Formulir menggunakan validasi browser dasar dan tetap menyerahkan validasi akhir ke server. */}
          <form className="kelola-pengguna__form" onSubmit={tanganiSimpan}>
            <label>
              Nama lengkap
              <input
                type="text"
                autoComplete="name"
                value={form.nama}
                onChange={(event) =>
                  setForm({ ...form, nama: event.target.value })
                }
                placeholder="Contoh: Siti Aminah"
                required
              />
            </label>

            <label>
              Nama login
              <input
                type="text"
                autoComplete="username"
                value={form.username}
                onChange={(event) =>
                  setForm({ ...form, username: event.target.value })
                }
                placeholder="Contoh: siti.kasir"
                required
              />
            </label>

            {!penggunaDiedit && (
              <label>
                Kata sandi awal
                <input
                  type="password"
                  autoComplete="new-password"
                  value={form.kataSandi}
                  onChange={(event) =>
                    setForm({ ...form, kataSandi: event.target.value })
                  }
                  minLength={8}
                  required
                />
                <span className="kelola-pengguna__bantuan">
                  Gunakan minimal 8 karakter. Kata sandi tidak disimpan di layar ini.
                </span>
              </label>
            )}

            <label>
              Peran
              <select
                value={form.peran}
                onChange={(event) =>
                  setForm({ ...form, peran: event.target.value })
                }
              >
                {PILIHAN_PERAN.map((pilihan) => (
                  <option key={pilihan.nilai} value={pilihan.nilai}>
                    {pilihan.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="kelola-pengguna__aksi-form">
              {penggunaDiedit && (
                <button
                  className="kelola-pengguna__tombol kelola-pengguna__tombol--sekunder"
                  type="button"
                  onClick={batalkanPerubahan}
                  disabled={sedangMenyimpan}
                >
                  Batal
                </button>
              )}
              <button
                className="kelola-pengguna__tombol"
                type="submit"
                disabled={sedangMenyimpan}
              >
                {sedangMenyimpan
                  ? "Menyimpan..."
                  : penggunaDiedit
                    ? "Simpan perubahan"
                    : "Tambah pengguna"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
