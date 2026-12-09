import {useEffect,useMemo,useState} from "react";
import KotakScanBarcode from "../potongan-tampilan/kotak-scan-barcode.jsx";
import PenandaOnlineOffline from "../potongan-tampilan/penanda-online-offline.jsx";
import {ambilProduk} from "../penghubung-server/produk.js";
import {antrekanTransaksi} from "../penyimpanan-offline/transaksi-belum-terkirim.js";
import {hitungKembalian} from "../alat-bantu/hitung-kembalian.js";
import {formatRupiah} from "../alat-bantu/format-rupiah.js";
import CetakStruk from "../potongan-tampilan/cetak-struk.jsx";
export default function LayarKasir(){
 const [produk,setProduk]=useState([]),[keranjang,setKeranjang]=useState([]),[bayar,setBayar]=useState(""),[struk,setStruk]=useState(null),[pesan,setPesan]=useState("");
 useEffect(()=>{ambilProduk().then(d=>setProduk(Array.isArray(d)?d:d.data||[])).catch(e=>setPesan(e.message));},[]);
 const total=useMemo(()=>keranjang.reduce((s,p)=>s+p.harga*p.jumlah,0),[keranjang]);
 function tambah(barcode){const p=produk.find(x=>String(x.barcode)===String(barcode)||String(x.id)===String(barcode));if(!p){setPesan("Produk tidak ditemukan.");return;}setKeranjang(old=>{const ada=old.find(x=>x.id===p.id);return ada?old.map(x=>x.id===p.id?{...x,jumlah:x.jumlah+1}:x):[...old,{...p,jumlah:1}];});setPesan("");}
 async function bayarSekarang(){try{const hasil=hitungKembalian(total,bayar);if(!hasil.cukup){setPesan(`Pembayaran kurang ${formatRupiah(hasil.kurang)}.`);return;}const transaksi={id:crypto.randomUUID(),items:keranjang.map(p=>({produkId:p.id,nama:p.nama,harga:Number(p.harga),jumlah:p.jumlah})),total,dibayar:Number(bayar),kembalian:hasil.kembalian,dibuatPada:new Date().toISOString()};await antrekanTransaksi(transaksi);setStruk(transaksi);setKeranjang([]);setBayar("");setPesan("Transaksi disimpan. Akan disinkronkan saat online.");}catch(e){setPesan(e.message);}}
 return <main><header><h1>Kasir</h1><PenandaOnlineOffline/></header><KotakScanBarcode onCari={tambah}/>
 {pesan&&<p role="status">{pesan}</p>}<h2>Keranjang</h2>{keranjang.map(p=><p key={p.id}>{p.nama} × {p.jumlah} — {formatRupiah(p.harga*p.jumlah)} <button onClick={()=>setKeranjang(k=>k.filter(x=>x.id!==p.id))}>Hapus</button></p>)}
 <h3>Total: {formatRupiah(total)}</h3><label>Uang diterima<input type="number" min="0" value={bayar} onChange={e=>setBayar(e.target.value)}/></label><button disabled={!keranjang.length||!bayar} onClick={bayarSekarang}>Simpan transaksi</button>
 {struk&&<CetakStruk transaksi={struk}/>}</main>;
}
