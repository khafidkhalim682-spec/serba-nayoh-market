import {formatRupiah} from "../alat-bantu/format-rupiah.js";
export default function CetakStruk({transaksi,toko="Serba Nayoh Market"}) {
  if (!transaksi) return null;
  return <section className="struk">
    <h2>{toko}</h2><p>{new Date(transaksi.dibuatPada||Date.now()).toLocaleString("id-ID")}</p><p>No: {transaksi.id}</p><hr/>
    {(transaksi.items||[]).map((item,i)=><p key={item.produkId||i}>{item.nama} × {item.jumlah}<br/>{formatRupiah(item.harga*item.jumlah)}</p>)}
    <hr/><strong>Total: {formatRupiah(transaksi.total||0)}</strong>
    <p>Dibayar: {formatRupiah(transaksi.dibayar||0)}</p><p>Kembali: {formatRupiah(transaksi.kembalian||0)}</p>
    <button type="button" onClick={()=>window.print()}>Cetak struk</button>
  </section>;
}
