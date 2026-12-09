import { permintaanAPI } from "./_api.js";
const URL = "/api/pembelian";

export const ambilPembelian = () => permintaanAPI(URL);
export const simpanPembelian = (data) => permintaanAPI(URL, {method:"POST", body:JSON.stringify(data)});
