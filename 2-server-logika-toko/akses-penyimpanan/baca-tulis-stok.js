const db=require("../pengaturan/koneksi-database");
module.exports={
 ringkasan:async()=> (await db.query("SELECT p.id,p.nama,p.stok_minimum,COALESCE(SUM(s.jumlah),0) AS stok FROM produk p LEFT JOIN pergerakan_stok s ON s.produk_id=p.id WHERE p.aktif=TRUE GROUP BY p.id ORDER BY p.nama")).rows,
 catat:async(client,{produkId,jumlah,jenis,referensi})=>client.query("INSERT INTO pergerakan_stok(produk_id,jumlah,jenis,referensi,dibuat_pada) VALUES($1,$2,$3,$4,NOW())",[produkId,jumlah,jenis,referensi||null])
};
