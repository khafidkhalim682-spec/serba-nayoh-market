import { permintaanAPI } from "./_api.js";
const URL = "/api/penjualan";

export const ambilPenjualan = (params = {}) => { const q = new URLSearchParams(params).toString(); return permintaanAPI(`${URL}${q ? `?${q}` : ""}`); };
export const simpanPenjualan = (transaksi) => permintaanAPI(URL, {method:"POST", body:JSON.stringify(transaksi)});
