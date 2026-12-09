const FORMATTER_RUPIAH = new Intl.NumberFormat("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0});
export function formatRupiah(nilai) {
  if ((typeof nilai!=="number" && typeof nilai!=="string") || (typeof nilai==="string" && nilai.trim()==="")) throw new TypeError("Nilai Rupiah harus berupa angka.");
  const angka=Number(nilai);
  if(!Number.isFinite(angka)) throw new TypeError("Nilai Rupiah harus berupa angka yang valid.");
  return FORMATTER_RUPIAH.format(angka);
}
