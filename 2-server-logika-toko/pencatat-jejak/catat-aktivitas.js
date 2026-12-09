const db=require("../pengaturan/koneksi-database");
const akses=require("../akses-penyimpanan/baca-tulis-jejak");
module.exports=async function catatAktivitas(pengguna,aksi,detail={}){
 const client=await db.connect();
 try{await akses.catat(client,{penggunaId:pengguna?.id,aksi,detail});}
 finally{client.release();}
};
