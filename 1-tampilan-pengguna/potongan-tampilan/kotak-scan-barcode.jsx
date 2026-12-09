import {useState} from "react";
export default function KotakScanBarcode({onCari, disabled=false}) {
  const [barcode,setBarcode] = useState("");
  function submit(e) { e.preventDefault(); const value=barcode.trim(); if(value) { onCari?.(value); setBarcode(""); } }
  return <form onSubmit={submit} className="kotak-scan-barcode">
    <label htmlFor="barcode-produk">Barcode produk</label>
    <input id="barcode-produk" autoFocus value={barcode} onChange={e=>setBarcode(e.target.value)} placeholder="Pindai atau ketik barcode" disabled={disabled}/>
    <button disabled={disabled || !barcode.trim()}>Cari</button>
  </form>;
}
