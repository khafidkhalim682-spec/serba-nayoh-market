import { permintaanAPI } from "./_api.js";
const URL = "/api/produk";

export const ambilProduk = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return permintaanAPI(`${URL}${query ? `?${query}` : ""}`);
};
export const simpanProduk = (id, data) => permintaanAPI(id ? `${URL}/${encodeURIComponent(id)}` : URL, {method:id ? "PUT":"POST", body:JSON.stringify(data)});
export const hapusProduk = (id) => permintaanAPI(`${URL}/${encodeURIComponent(id)}`, {method:"DELETE"});
