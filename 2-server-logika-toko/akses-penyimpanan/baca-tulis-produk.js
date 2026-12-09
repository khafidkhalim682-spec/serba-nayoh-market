const db=require("../pengaturan/koneksi-database");
module.exports={
 daftar:async()=> (await db.query("SELECT * FROM produk ORDER BY nama")).rows,
 cari:async(id)=> (await db.query("SELECT * FROM produk WHERE id=$1",[id])).rows[0]||null,
 buat:async(p)=> (await db.query("INSERT INTO produk(nama,barcode,harga,harga_beli,stok_minimum,aktif) VALUES($1,$2,$3,$4,$5,TRUE) RETURNING *",[p.nama,p.barcode,p.harga,p.hargaBeli||0,p.stokMinimum||0])).rows[0],
 ubah:async(id,p)=> (await db.query("UPDATE produk SET nama=$1,barcode=$2,harga=$3,harga_beli=$4,stok_minimum=$5 WHERE id=$6 RETURNING *",[p.nama,p.barcode,p.harga,p.hargaBeli||0,p.stokMinimum||0,id])).rows[0],
 hapus:async(id)=>db.query("UPDATE produk SET aktif=FALSE WHERE id=$1",[id])
};
