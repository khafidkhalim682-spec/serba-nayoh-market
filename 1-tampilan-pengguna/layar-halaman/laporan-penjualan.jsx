import {useEffect,useState} from "react";
import {ambilRingkasanLaporan} from "../penghubung-server/laporan.js";
import GrafikOmzet from "../potongan-tampilan/grafik-omzet.jsx";
import {formatRupiah} from "../alat-bantu/format-rupiah.js";
export default function LaporanPenjualan(){
 const [data,setData]=useState([]),[dari,setDari]=useState(new Date().toISOString().slice(0,10)),[sampai,setSampai]=useState(new Date().toISOString().slice(0,10)),[error,setError]=useState("");
 async function muat(){try{setData(await ambilRingkasanLaporan({dari,sampai}));}catch(e){setError(e.message);}}
 useEffect(()=>{muat();},[]);
 const total=data.reduce((s,x)=>s+Number(x.omzet||0),0);
 return <main><h1>Laporan penjualan</h1><label>Dari<input type="date" value={dari} onChange={e=>setDari(e.target.value)}/></label><label>Sampai<input type="date" value={sampai} onChange={e=>setSampai(e.target.value)}/></label><button onClick={muat}>Tampilkan</button>
 {error&&<p role="alert">{error}</p>}<h2>Total omzet: {formatRupiah(total)}</h2><GrafikOmzet data={data}/></main>;
}
