import {ambilAntrean,hapusDariAntrean} from "../penyimpanan-offline/transaksi-belum-terkirim.js";
import {permintaanAPI} from "../penghubung-server/_api.js";
export async function kirimTransaksiTertunda() {
  if (!navigator.onLine) return {terkirim:0, tertunda:true};
  const antrean = await ambilAntrean();
  let terkirim = 0;
  for (const item of antrean) {
    try {
      await permintaanAPI("/api/sinkron/kasir", {method:"POST",body:JSON.stringify(item)});
      await hapusDariAntrean(item.id);
      terkirim++;
    } catch (error) {
      // Hentikan saat gagal agar urutan transaksi tetap terjaga.
      return {terkirim, tertunda:true, pesan:error.message};
    }
  }
  return {terkirim, tertunda:false};
}
if (typeof window !== "undefined") window.addEventListener("online", () => { void kirimTransaksiTertunda(); });
