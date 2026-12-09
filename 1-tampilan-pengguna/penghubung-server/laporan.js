import { permintaanAPI } from "./_api.js";
const URL = "/api/laporan";

export const ambilRingkasanLaporan = (params = {}) => { const q = new URLSearchParams(params).toString(); return permintaanAPI(`${URL}${q ? `?${q}` : ""}`); };
