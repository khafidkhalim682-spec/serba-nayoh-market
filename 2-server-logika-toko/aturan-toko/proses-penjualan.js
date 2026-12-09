const db=require("../pengaturan/koneksi-database");
const stok=require("../akses-penyimpanan/baca-tulis-stok");
const penjualan=require("../akses-penyimpanan/baca-tulis-penjualan");
module.exports=async function prosesPenjualan(transaksi,pengguna){
 if(!transaksi.id||!Array.isArray(transaksi.items)||!transaksi.items.length)throw new Error("Transaksi harus memiliki UUID dan minimal satu barang.");
 const total=transaksi.items.reduce((sum,i)=>sum+Number(i.harga)*Number(i.jumlah),0);
 const dibayar=Number(transaksi.dibayar);
 if(!Number.isFinite(total)||total<0||!Number.isFinite(dibayar)||dibayar<total)throw new Error("Total atau pembayaran tidak valid.");
 const client=await db.connect();
 try{
  await client.query("BEGIN");
  if(await penjualan.sudahAda(transaksi.id,client)){await client.query("COMMIT");return {duplikat:true,id:transaksi.id};}
  await penjualan.simpan(client,{
   ...transaksi,
   penggunaId:pengguna?.id||null,
   total,
   kembalian:dibayar-total
  });
  for(const item of transaksi.items){
   if(!item.produkId||typeof item.nama!=="string"||!item.nama.trim()||!Number.isFinite(Number(item.harga))||Number(item.harga)<0||!Number.isFinite(Number(item.jumlah))||Number(item.jumlah)<=0)throw new Error("Item transaksi tidak valid.");
   await penjualan.simpanItem(client,transaksi.id,item);
   await stok.catat(client,{produkId:item.produkId,jumlah:-Number(item.jumlah),jenis:"penjualan",referensi:transaksi.id});
  }
  await penjualan.simpanPembayaran(client,transaksi.id,transaksi.metodeBayar||"tunai",total);
  await client.query("COMMIT");
  return {duplikat:false,id:transaksi.id,total};
 }catch(e){await client.query("ROLLBACK");throw e;}finally{client.release();}
};
