import { useState } from "react";
import { createRoot } from "react-dom/client";
import DasborPemilik from "./layar-halaman/dasbor-pemilik.jsx";
import DemoLokal from "./layar-halaman/demo-lokal.jsx";
import LayarKasir from "./layar-halaman/layar-kasir.jsx";
import MasukAkun from "./layar-halaman/masuk-akun.jsx";
import { simpanToken, tokenAkses } from "./penghubung-server/_api.js";
import "./gaya-aplikasi.css";

const KUNCI_PENGGUNA = "snm_pengguna";

function Aplikasi() {
  const [pengguna, setPengguna] = useState(() => {
    if (!tokenAkses()) return null;
    const tersimpan = sessionStorage.getItem(KUNCI_PENGGUNA);
    return tersimpan ? JSON.parse(tersimpan) : null;
  });

  function setelahMasuk(hasil) {
    sessionStorage.setItem(KUNCI_PENGGUNA, JSON.stringify(hasil.pengguna));
    setPengguna(hasil.pengguna);
  }

  function keluar() {
    simpanToken(null);
    sessionStorage.removeItem(KUNCI_PENGGUNA);
    setPengguna(null);
  }

  if (!pengguna) return <MasukAkun onBerhasil={setelahMasuk} />;

  return (
    <>
      <header className="app-header">
        <a className="app-brand" href="/" aria-label="Serba Nayoh Market">
          Serba Nayoh Market
        </a>
        <div className="app-account">
          <span>{pengguna.nama}</span>
          <button type="button" className="button-secondary" onClick={keluar}>
            Keluar
          </button>
        </div>
      </header>
      {pengguna.peran === "kasir" ? <LayarKasir /> : <DasborPemilik />}
    </>
  );
}

const akar = createRoot(document.getElementById("root"));
akar.render(
  import.meta.env.VITE_MODE_DEMO === "true" ? <DemoLokal /> : <Aplikasi />
);
