const fs=require("fs");
const {parse}=require("csv-parse/sync");
const db=require("../pengaturan/koneksi-database");
module.exports=async function imporProdukDariCsv(lokasiFile){
 const isi=fs.readFileSync(lokasiFile,"utf8");
 const baris=parse(isi,{columns:true,skip_empty_lines:true,trim:true});
 if(!baris.length)return {diimpor:0};
 const client=await db.connect();let diimpor=0;
 try{await client.query("BEGIN");for(const p of baris){
  if(!p.nama||!p.barcode||!Number.isFinite(Number(p.harga)))throw new Error("CSV wajib memiliki kolom nama, barcode, harga yang valid.");
  await client.query("INSERT INTO produk(nama,barcode,harga,harga_beli,stok_minimum,aktif) VALUES($1,$2,$3,$4,$5,TRUE) ON CONFLICT(barcode) DO UPDATE SET nama=EXCLUDED.nama,harga=EXCLUDED.harga",[p.nama,p.barcode,Number(p.harga),Number(p.harga_beli||0),Number(p.stok_minimum||0)]);diimpor++;
 }await client.query("COMMIT");return {diimpor};}
 catch(e){await client.query("ROLLBACK");throw e;}finally{client.release();}
};
