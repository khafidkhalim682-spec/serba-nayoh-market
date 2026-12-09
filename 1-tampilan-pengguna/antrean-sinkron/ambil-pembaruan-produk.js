import {ambilProduk} from "../penghubung-server/produk.js";
import {simpanBanyak} from "../penyimpanan-offline/skema-data-lokal.js";
export async function ambilPembaruanProduk() {
  const daftar = await ambilProduk({aktif:"true"});
  await simpanBanyak("produk", Array.isArray(daftar) ? daftar : daftar.data || []);
  return daftar;
}
