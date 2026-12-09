// Menghasilkan data CSV yang dapat dibuka Excel; PDF dapat ditambahkan melalui renderer di lapisan aplikasi.
function eksporCsv(baris,kolom){
 const quote=v=>`"${String(v??"").replaceAll('"','""')}"`;
 return [kolom.map(k=>quote(k.label)).join(","),...baris.map(item=>kolom.map(k=>quote(item[k.kunci])).join(","))].join("\r\n");
}
module.exports={eksporCsv};
