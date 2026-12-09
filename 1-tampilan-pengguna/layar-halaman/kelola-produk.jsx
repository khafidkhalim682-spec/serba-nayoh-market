import {useEffect,useState} from "react";
import {ambilProduk,simpanProduk,hapusProduk} from "../penghubung-server/produk.js";
export default function KelolaProduk(){
 const [items,setItems]=useState([]),[form,setForm]=useState({nama:"",barcode:"",harga:""}),[error,setError]=useState("");
 async function muat(){try{const d=await ambilProduk();setItems(Array.isArray(d)?d:d.data||[]);}catch(e){setError(e.message);}}
 useEffect(()=>{muat();},[]);
 async function simpan(e){e.preventDefault();try{await simpanProduk(null,{...form,harga:Number(form.harga)});setForm({nama:"",barcode:"",harga:""});await muat();}catch(e){setError(e.message);}}
 async function hapus(id){if(!window.confirm("Nonaktifkan produk ini?"))return;try{await hapusProduk(id);await muat();}catch(e){setError(e.message);}}
 return <main><h1>Kelola produk</h1>{error&&<p role="alert">{error}</p>}<form onSubmit={simpan}>
 <label>Nama<input required value={form.nama} onChange={e=>setForm({...form,nama:e.target.value})}/></label>
 <label>Barcode<input required value={form.barcode} onChange={e=>setForm({...form,barcode:e.target.value})}/></label>
 <label>Harga jual<input required type="number" min="0" value={form.harga} onChange={e=>setForm({...form,harga:e.target.value})}/></label>
 <button>Simpan produk</button></form><table><thead><tr><th>Nama</th><th>Barcode</th><th>Harga</th><th>Aksi</th></tr></thead><tbody>
 {items.map(p=><tr key={p.id}><td>{p.nama}</td><td>{p.barcode}</td><td>{p.harga}</td><td><button onClick={()=>hapus(p.id)}>Nonaktifkan</button></td></tr>)}</tbody></table></main>;
}
