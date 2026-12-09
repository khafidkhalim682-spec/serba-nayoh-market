const akses=require("../akses-penyimpanan/baca-tulis-stok");
module.exports=async function peringatanStokMenipis(){
 const data=await akses.ringkasan();
 return data.filter(p=>Number(p.stok)<=Number(p.stok_minimum));
};
