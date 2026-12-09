const db=require("../pengaturan/koneksi-database");
module.exports={
 daftar:async()=> (await db.query("SELECT * FROM pembelian ORDER BY dibuat_pada DESC LIMIT 500")).rows,
 buat:async(client,p)=>client.query("INSERT INTO pembelian(supplier_id,total,dibuat_pada) VALUES($1,$2,NOW()) RETURNING *",[p.supplierId||null,p.total])
};
