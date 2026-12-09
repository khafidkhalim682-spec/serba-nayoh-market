import {useEffect,useState} from "react";
import {ambilAntrean} from "../penyimpanan-offline/transaksi-belum-terkirim.js";
export default function PenandaOnlineOffline() {
  const [online,setOnline]=useState(navigator.onLine);
  const [jumlah,setJumlah]=useState(0);
  useEffect(()=>{
    const perbarui=()=>setOnline(navigator.onLine);
    window.addEventListener("online",perbarui); window.addEventListener("offline",perbarui);
    ambilAntrean().then(items=>setJumlah(items.length)).catch(()=>{});
    const interval=setInterval(()=>ambilAntrean().then(items=>setJumlah(items.length)).catch(()=>{}),5000);
    return ()=>{window.removeEventListener("online",perbarui);window.removeEventListener("offline",perbarui);clearInterval(interval);};
  },[]);
  return <div role="status" aria-live="polite">{online?"Online":"Offline"} · {jumlah} transaksi menunggu sinkronisasi</div>;
}
