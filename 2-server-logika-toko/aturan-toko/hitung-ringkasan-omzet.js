const db=require("../pengaturan/koneksi-database");
module.exports=async function hitungRingkasanOmzet(dari,sampai){
 const hasil=await db.query("SELECT DATE(dibuat_pada) AS tanggal,COALESCE(SUM(total),0) AS omzet,COUNT(*) AS jumlah_transaksi FROM penjualan WHERE dibuat_pada >= COALESCE($1::date,CURRENT_DATE) AND dibuat_pada < COALESCE($2::date,CURRENT_DATE)+INTERVAL '1 day' GROUP BY DATE(dibuat_pada) ORDER BY tanggal",[dari||null,sampai||null]);
 return hasil.rows;
};
