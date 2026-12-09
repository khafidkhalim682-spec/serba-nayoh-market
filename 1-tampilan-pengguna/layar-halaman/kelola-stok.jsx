import {useEffect,useState} from "react";
import {ambilStok,ambilPeringatanStok} from "../penghubung-server/stok.js";
export default function KelolaStok(){
 const [stok,setStok]=useState([]),[peringatan,setPeringatan]=useState([]),[error,setError]=useState("");
 useEffect(()=>{Promise.all([ambilStok(),ambilPeringatanStok()]).then(([a,b])=>{setStok(a);setPeringatan(b);}).catch(e=>setError(e.message));},[]);
 return <main><h1>Kelola stok</h1>{error&&<p role="alert">{error}</p>}<h2>Stok menipis ({peringatan.length})</h2><ul>{peringatan.map(p=><li key={p.id}>{p.nama}: {p.stok} (minimum {p.stok_minimum})</li>)}</ul>
 <table><thead><tr><th>Produk</th><th>Stok saat ini</th><th>Minimum</th></tr></thead><tbody>{stok.map(p=><tr key={p.id}><td>{p.nama}</td><td>{p.stok}</td><td>{p.stok_minimum}</td></tr>)}</tbody></table></main>;
}
