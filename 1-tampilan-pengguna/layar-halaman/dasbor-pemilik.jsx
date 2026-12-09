import {useEffect,useState} from "react";
import {ambilStatusSistem} from "../penghubung-server/pemantauan.js";
import {ambilRingkasanLaporan} from "../penghubung-server/laporan.js";
import {formatRupiah} from "../alat-bantu/format-rupiah.js";
export default function DasborPemilik(){
 const [status,setStatus]=useState(null),[data,setData]=useState([]),[error,setError]=useState("");
 useEffect(()=>{Promise.all([ambilStatusSistem(),ambilRingkasanLaporan()]).then(([s,d])=>{setStatus(s);setData(d);}).catch(e=>setError(e.message));},[]);
 const omzet=data.reduce((s,x)=>s+Number(x.omzet||0),0);
 return <main><h1>Dasbor pemilik</h1>{error&&<p role="alert">{error}</p>}<section><h2>Status sistem</h2><p>{status?.status||"Memuat..."}</p><small>{status?.waktu||""}</small></section><section><h2>Omzet periode berjalan</h2><strong>{formatRupiah(omzet)}</strong></section></main>;
}
