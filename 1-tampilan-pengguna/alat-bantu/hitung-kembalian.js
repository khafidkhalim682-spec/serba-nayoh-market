// Menghitung uang kembali; nilai uang harus berupa angka rupiah non-negatif.
export function hitungKembalian(total, dibayar) {
  const t = Number(total), d = Number(dibayar);
  if (!Number.isFinite(t) || !Number.isFinite(d) || t < 0 || d < 0) {
    throw new TypeError("Total dan pembayaran harus berupa angka non-negatif.");
  }
  if (d < t) return {cukup:false, kurang:t-d, kembalian:0};
  return {cukup:true, kurang:0, kembalian:d-t};
}
