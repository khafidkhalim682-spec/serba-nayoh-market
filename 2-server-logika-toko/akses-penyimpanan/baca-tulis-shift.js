const db=require("../pengaturan/koneksi-database");
module.exports={
 buka:async(p)=> (await db.query("INSERT INTO shift_kasir(pengguna_id,modal_awal,status,waktu_mulai) VALUES($1,$2,'berjalan',NOW()) RETURNING *",[p.penggunaId,p.modalAwal||0])).rows[0],
 tutup:async(id,hasil)=> (await db.query("UPDATE shift_kasir SET status='selesai',waktu_selesai=NOW(),uang_akhir=$2 WHERE id=$1 RETURNING *",[id,hasil])).rows[0],
 aktif:async(id)=> (await db.query("SELECT * FROM shift_kasir WHERE pengguna_id=$1 AND status='berjalan' LIMIT 1",[id])).rows[0]||null
};
