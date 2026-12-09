import {useEffect,useState} from "react";
import {ambilPembelian,simpanPembelian} from "../penghubung-server/pembelian.js";
export default function PembelianDariSupplier(){
 const [daftar,setDaftar]=useState([]),[supplierId,setSupplierId]=useState(""),[total,setTotal]=useState(""),[pesan,setPesan]=useState("");
 async function muat(){try{setDaftar(await ambilPembelian());}catch(e){setPesan(e.message);}}
 useEffect(()=>{muat();},[]);
 async function simpan(e){e.preventDefault();try{await simpanPembelian({supplierId:supplierId||null,total:Number(total)});setTotal("");setPesan("Pembelian disimpan.");await muat();}catch(e){setPesan(e.message);}}
 return <main><h1>Pembelian dari supplier</h1>{pesan&&<p role="status">{pesan}</p>}<form onSubmit={simpan}><label>ID supplier<input value={supplierId} onChange={e=>setSupplierId(e.target.value)}/></label><label>Total pembelian<input type="number" min="0" required value={total} onChange={e=>setTotal(e.target.value)}/></label><button>Simpan pembelian</button></form>
 <h2>Riwayat pembelian</h2><ul>{daftar.map(x=><li key={x.id}>{x.id} — {x.total}</li>)}</ul></main>;
}
