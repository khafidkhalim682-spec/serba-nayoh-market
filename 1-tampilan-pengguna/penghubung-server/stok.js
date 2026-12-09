import { permintaanAPI } from "./_api.js";
const URL = "/api/stok";

export const ambilStok = () => permintaanAPI(URL);
export const ambilPeringatanStok = () => permintaanAPI(`${URL}/menipis`);
