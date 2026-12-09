const akses=require("../akses-penyimpanan/baca-tulis-shift");
module.exports=async function tutupShiftKasir(id,uangAkhir){
 if(!id||!Number.isFinite(Number(uangAkhir))||Number(uangAkhir)<0)throw new Error("ID shift dan uang akhir wajib valid.");
 const hasil=await akses.tutup(id,Number(uangAkhir));
 if(!hasil)throw new Error("Shift tidak ditemukan.");
 return hasil;
};
