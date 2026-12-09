const prosesPenjualan=require("./proses-penjualan");
module.exports=async function gabungkanDataSinkron(data,pengguna){
 if(!data||typeof data!=="object"||!data.id)throw new Error("Data sinkronisasi tidak memiliki ID transaksi.");
 return prosesPenjualan(data,pengguna);
};
