import {useMemo,useState} from "react";
import {PRODUK_DEMO} from "../data/produk-demo.js";
import {formatRupiah} from "../alat-bantu/format-rupiah.js";
import "./demo-lokal.css";

const KUNCI_DATA = "serba-nayoh-demo-lokal-v1";
const TAB = ["Ringkasan","Kasir","Produk","Transaksi"];

function dataAwal() {
  return {produk:PRODUK_DEMO.map(produk=>({...produk})),transaksi:[]};
}

function bacaData() {
  try {
    const tersimpan=localStorage.getItem(KUNCI_DATA);
    if (!tersimpan) return {data:dataAwal(),kesalahan:""};
    const data=JSON.parse(tersimpan);
    if (!data || !Array.isArray(data.produk) || !Array.isArray(data.transaksi)) {
      throw new Error("Struktur data lokal tidak valid.");
    }
    return {data,kesalahan:""};
  } catch (error) {
    return {data:dataAwal(),kesalahan:`Data lokal tidak dapat dibaca: ${error.message}`};
  }
}

export default function DemoLokal() {
  const [awal]=useState(bacaData);
  const [data,setData]=useState(awal.data);
  const [kesalahan,setKesalahan]=useState(awal.kesalahan);
  const [tab,setTab]=useState("Ringkasan");
  const [cari,setCari]=useState("");
  const [keranjang,setKeranjang]=useState([]);
  const [bayar,setBayar]=useState("");
  const [pesan,setPesan]=useState("");
  const [form,setForm]=useState({nama:"",barcode:"",kategori:"",harga:"",stok:""});

  const totalStok=data.produk.reduce((total,produk)=>total+Number(produk.stok||0),0);
  const totalOmzet=data.transaksi.reduce((total,transaksi)=>total+Number(transaksi.total||0),0);
  const totalKeranjang=keranjang.reduce((total,item)=>total+item.harga*item.jumlah,0);
  const produkTerlihat=useMemo(()=>{
    const kata=cari.trim().toLocaleLowerCase();
    return data.produk.filter(produk=>
      `${produk.nama} ${produk.barcode} ${produk.kategori}`.toLocaleLowerCase().includes(kata)
    );
  },[cari,data.produk]);

  function simpanData(dataBaru) {
    try {
      localStorage.setItem(KUNCI_DATA,JSON.stringify(dataBaru));
      setData(dataBaru);
      setKesalahan("");
      return true;
    } catch (error) {
      setKesalahan(`Perubahan tidak tersimpan di browser: ${error.message}`);
      return false;
    }
  }

  function tambahKeKeranjang(produk) {
    if (kesalahan) return;
    if (produk.stok < 1) {
      setPesan("Stok produk habis.");
      return;
    }
    const ada=keranjang.find(item=>item.id===produk.id);
    if (ada && ada.jumlah>=produk.stok) {
      setPesan("Jumlah di keranjang sudah mencapai stok tersedia.");
      return;
    }
    setPesan("");
    setKeranjang(ada
      ? keranjang.map(item=>item.id===produk.id?{...item,jumlah:item.jumlah+1}:item)
      : [...keranjang,{...produk,jumlah:1}]
    );
  }

  function ubahJumlah(itemId,selisih) {
    const produk=data.produk.find(item=>item.id===itemId);
    const item=keranjang.find(baris=>baris.id===itemId);
    if (!item) return;
    const jumlahBaru=item.jumlah+selisih;
    if (produk && jumlahBaru>produk.stok) {
      setPesan("Jumlah melebihi stok tersedia.");
      return;
    }
    setKeranjang(keranjang.flatMap(baris=>
      baris.id!==itemId?[baris]:jumlahBaru<1?[]:[{...baris,jumlah:jumlahBaru}]
    ));
    setPesan("");
  }

  function selesaikanTransaksi(event) {
    event.preventDefault();
    if (kesalahan) return;
    if (!keranjang.length) {
      setPesan("Keranjang masih kosong.");
      return;
    }
    const jumlahBayar=Number(bayar);
    if (!Number.isFinite(jumlahBayar) || jumlahBayar<totalKeranjang) {
      setPesan("Uang yang diterima belum mencukupi.");
      return;
    }
    const stokKurang=keranjang.find(item=>
      Number(data.produk.find(produk=>produk.id===item.id)?.stok||0)<item.jumlah
    );
    if (stokKurang) {
      setPesan(`Stok ${stokKurang.nama} tidak mencukupi.`);
      return;
    }
    const transaksi={
      id:crypto.randomUUID(),
      dibuatPada:new Date().toISOString(),
      item:keranjang.map(({id,nama,harga,jumlah})=>({id,nama,harga,jumlah})),
      total:totalKeranjang,
      dibayar:jumlahBayar,
      kembalian:jumlahBayar-totalKeranjang,
    };
    const produk=data.produk.map(produk=>{
      const dibeli=keranjang.find(item=>item.id===produk.id);
      return dibeli?{...produk,stok:produk.stok-dibeli.jumlah}:produk;
    });
    if (simpanData({produk,transaksi:[transaksi,...data.transaksi]})) {
      setKeranjang([]);
      setBayar("");
      setPesan("Transaksi tersimpan di browser ini saja.");
    }
  }

  function tambahProduk(event) {
    event.preventDefault();
    if (kesalahan) return;
    const barcode=form.barcode.trim();
    if (data.produk.some(produk=>produk.barcode===barcode)) {
      setPesan("Barcode sudah digunakan.");
      return;
    }
    const produkBaru={
      id:barcode,
      barcode,
      nama:form.nama.trim(),
      kategori:form.kategori.trim()||"Lainnya",
      satuan:"Pcs",
      hargaBeli:0,
      harga:Number(form.harga),
      stok:Number(form.stok),
      stokMinimum:5,
      supplier:"",
      tanggalKadaluarsa:"",
    };
    if (simpanData({...data,produk:[produkBaru,...data.produk]})) {
      setForm({nama:"",barcode:"",kategori:"",harga:"",stok:""});
      setPesan("Produk ditambahkan ke penyimpanan browser ini.");
    }
  }

  function resetDemo() {
    if (!window.confirm("Hapus perubahan lokal dan pulihkan data demo?")) return;
    if (simpanData(dataAwal())) {
      setKeranjang([]);
      setBayar("");
      setCari("");
      setPesan("Data demo dipulihkan.");
      setTab("Ringkasan");
    }
  }

  return (
    <div className="demo-shell">
      <header className="demo-header">
        <div>
          <a className="app-brand" href="/">Serba Nayoh Market</a>
          <span className="demo-label">DEMO LOKAL</span>
        </div>
        <button type="button" className="button-secondary" onClick={resetDemo}>Reset demo</button>
      </header>
      <main className="demo-main">
        <aside className="demo-warning" role="note">
          Mode tanpa database: produk dan transaksi hanya tersimpan di browser/perangkat ini.
          Tidak ada sinkronisasi; jangan gunakan untuk transaksi toko sungguhan.
        </aside>
        {kesalahan&&<div className="demo-error" role="alert">{kesalahan} Gunakan Reset demo untuk memulihkan data.</div>}
        {pesan&&<p className="demo-message" role="status">{pesan}</p>}
        <nav className="demo-tabs" aria-label="Navigasi demo">
          {TAB.map(nama=><button
            type="button"
            className="demo-tab"
            aria-current={tab===nama?"page":undefined}
            key={nama}
            onClick={()=>{setTab(nama);setPesan("");}}
          >{nama}</button>)}
        </nav>

        {tab==="Ringkasan"&&<section className="demo-content">
          <h1>Ringkasan toko</h1>
          <div className="demo-stats">
            <article><span>Jenis produk</span><strong>{data.produk.length}</strong></article>
            <article><span>Total stok</span><strong>{totalStok}</strong></article>
            <article><span>Transaksi lokal</span><strong>{data.transaksi.length}</strong></article>
            <article><span>Omzet demo</span><strong>{formatRupiah(totalOmzet)}</strong></article>
          </div>
          <h2>Produk contoh</h2>
          <div className="demo-table-wrap"><table>
            <thead><tr><th>Produk</th><th>Kategori</th><th>Harga</th><th>Stok</th></tr></thead>
            <tbody>{data.produk.slice(0,5).map(produk=><tr key={produk.id}>
              <td>{produk.nama}</td><td>{produk.kategori}</td><td>{formatRupiah(produk.harga)}</td><td>{produk.stok}</td>
            </tr>)}</tbody>
          </table></div>
        </section>}

        {tab==="Kasir"&&<section className="demo-content">
          <h1>Kasir demo</h1>
          <label className="demo-search">Cari nama atau barcode
            <input value={cari} onChange={event=>setCari(event.target.value)} placeholder="Ketik nama produk/barcode"/>
          </label>
          <div className="demo-catalog">{produkTerlihat.map(produk=><article className="demo-product-card" key={produk.id}>
            <div><strong>{produk.nama}</strong><small>{produk.barcode} · stok {produk.stok}</small></div>
            <strong>{formatRupiah(produk.harga)}</strong>
            <button type="button" disabled={kesalahan||produk.stok<1} onClick={()=>tambahKeKeranjang(produk)}>Tambah</button>
          </article>)}</div>
          <h2>Keranjang</h2>
          {keranjang.length===0?<p>Belum ada produk di keranjang.</p>:<ul className="demo-cart">
            {keranjang.map(item=><li key={item.id}>
              <span>{item.nama} — {formatRupiah(item.harga*item.jumlah)}</span>
              <span className="demo-quantity">
                <button type="button" aria-label={`Kurangi ${item.nama}`} onClick={()=>ubahJumlah(item.id,-1)}>−</button>
                {item.jumlah}
                <button type="button" aria-label={`Tambah ${item.nama}`} onClick={()=>ubahJumlah(item.id,1)}>+</button>
              </span>
            </li>)}
          </ul>}
          <form className="demo-checkout" onSubmit={selesaikanTransaksi}>
            <strong>Total: {formatRupiah(totalKeranjang)}</strong>
            <label>Uang diterima
              <input type="number" min={totalKeranjang} step="1" value={bayar} onChange={event=>setBayar(event.target.value)} required/>
            </label>
            <button type="submit" disabled={kesalahan||!keranjang.length}>Simpan transaksi lokal</button>
          </form>
        </section>}

        {tab==="Produk"&&<section className="demo-content">
          <h1>Produk demo</h1>
          <form className="demo-product-form" onSubmit={tambahProduk}>
            <label>Nama<input required value={form.nama} onChange={event=>setForm({...form,nama:event.target.value})}/></label>
            <label>Barcode<input required value={form.barcode} onChange={event=>setForm({...form,barcode:event.target.value})}/></label>
            <label>Kategori<input value={form.kategori} onChange={event=>setForm({...form,kategori:event.target.value})}/></label>
            <label>Harga jual<input type="number" min="0" required value={form.harga} onChange={event=>setForm({...form,harga:event.target.value})}/></label>
            <label>Stok awal<input type="number" min="0" required value={form.stok} onChange={event=>setForm({...form,stok:event.target.value})}/></label>
            <button type="submit" disabled={Boolean(kesalahan)}>Tambah produk lokal</button>
          </form>
          <div className="demo-table-wrap"><table>
            <thead><tr><th>Nama</th><th>Barcode</th><th>Kategori</th><th>Satuan</th><th>Harga</th><th>Stok</th><th>Kedaluwarsa</th></tr></thead>
            <tbody>{produkTerlihat.map(produk=><tr key={produk.id}>
              <td>{produk.nama}</td><td>{produk.barcode}</td><td>{produk.kategori}</td><td>{produk.satuan}</td>
              <td>{formatRupiah(produk.harga)}</td><td>{produk.stok}</td><td>{produk.tanggalKadaluarsa||"—"}</td>
            </tr>)}</tbody>
          </table></div>
        </section>}

        {tab==="Transaksi"&&<section className="demo-content">
          <h1>Transaksi lokal</h1>
          {data.transaksi.length===0?<p>Belum ada transaksi pada browser ini.</p>:<div className="demo-table-wrap">
            <table><thead><tr><th>Waktu</th><th>Item</th><th>Total</th><th>Dibayar</th><th>Kembalian</th></tr></thead>
              <tbody>{data.transaksi.map(transaksi=><tr key={transaksi.id}>
                <td>{new Date(transaksi.dibuatPada).toLocaleString("id-ID")}</td>
                <td>{transaksi.item.map(item=>`${item.nama} × ${item.jumlah}`).join(", ")}</td>
                <td>{formatRupiah(transaksi.total)}</td><td>{formatRupiah(transaksi.dibayar)}</td><td>{formatRupiah(transaksi.kembalian)}</td>
              </tr>)}</tbody>
            </table>
          </div>}
        </section>}
      </main>
    </div>
  );
}
