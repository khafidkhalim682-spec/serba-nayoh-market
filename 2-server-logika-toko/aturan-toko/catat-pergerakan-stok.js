const db=require("../pengaturan/koneksi-database");
const akses=require("../akses-penyimpanan/baca-tulis-stok");
module.exports=async function catatPergerakanStok(data){
 const jumlah=Number(data.jumlah);
 if(!data.produkId||!Number.isFinite(jumlah)||jumlah===0)throw new Error("Produk dan jumlah pergerakan stok wajib valid.");
 const client=await db.connect();
 try{await client.query("BEGIN");await akses.catat(client,data);await client.query("COMMIT");}
 catch(e){await client.query("ROLLBACK");throw e;}finally{client.release();}
};
