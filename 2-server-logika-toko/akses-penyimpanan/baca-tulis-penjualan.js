const db=require("../pengaturan/koneksi-database");
module.exports={
 daftar:async()=> (await db.query("SELECT * FROM penjualan ORDER BY dibuat_pada DESC LIMIT 500")).rows,
 sudahAda:async(id,client=db)=>(await client.query("SELECT id FROM penjualan WHERE id=$1",[id])).rowCount>0,
 simpan:async(client,t)=>client.query("INSERT INTO penjualan(id,pengguna_id,total,dibayar,kembalian,dibuat_pada) VALUES($1,$2,$3,$4,$5,COALESCE($6,NOW()))",[t.id,t.penggunaId||null,t.total,t.dibayar,t.kembalian,t.dibuatPada||null]),
 simpanItem:async(client,penjualanId,item)=>client.query("INSERT INTO item_penjualan(penjualan_id,produk_id,nama_produk,harga_satuan,jumlah) VALUES($1,$2,$3,$4,$5)",[penjualanId,item.produkId,item.nama,item.harga,item.jumlah]),
 simpanPembayaran:async(client,penjualanId,metode,jumlah)=>client.query("INSERT INTO pembayaran_penjualan(penjualan_id,metode,jumlah) VALUES($1,$2,$3)",[penjualanId,metode,jumlah])
};
