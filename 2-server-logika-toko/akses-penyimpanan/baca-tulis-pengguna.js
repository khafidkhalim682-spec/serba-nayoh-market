const db=require("../pengaturan/koneksi-database");
module.exports={
 daftar:async()=> (await db.query("SELECT id,nama,username,peran,aktif FROM pengguna ORDER BY nama")).rows,
 cariUsername:async(username)=> (await db.query("SELECT * FROM pengguna WHERE LOWER(username)=LOWER($1) LIMIT 1",[username])).rows[0]||null,
 buat:async({nama,username,hashKataSandi,peran})=> (await db.query("INSERT INTO pengguna(nama,username,kata_sandi,peran,aktif) VALUES($1,$2,$3,$4,TRUE) RETURNING id,nama,username,peran,aktif",[nama,username,hashKataSandi,peran])).rows[0],
 ubah:async(id,{nama,username,peran})=>(await db.query("UPDATE pengguna SET nama=$1,username=$2,peran=$3 WHERE id=$4 RETURNING id,nama,username,peran,aktif",[nama,username,peran,id])).rows[0],
 status:async(id,aktif)=>(await db.query("UPDATE pengguna SET aktif=$1 WHERE id=$2 RETURNING id,nama,username,peran,aktif",[aktif,id])).rows[0]
};
