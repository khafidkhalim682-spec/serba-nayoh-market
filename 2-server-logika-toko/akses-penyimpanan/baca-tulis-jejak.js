const db=require("../pengaturan/koneksi-database");
module.exports={catat:async(client,p)=>client.query("INSERT INTO jejak_aktivitas(pengguna_id,aksi,detail,dibuat_pada) VALUES($1,$2,$3,NOW())",[p.penggunaId||null,p.aksi,JSON.stringify(p.detail||{})])};
