const express=require("express"),r=express.Router(),a=require("../akses-penyimpanan/baca-tulis-produk"),auth=require("../penjaga-keamanan/cek-token-login"),role=require("../penjaga-keamanan/cek-peran");
r.use(auth);r.get("/",async(q,s,n)=>{try{s.json(await a.daftar());}catch(e){n(e);}});
r.post("/",role("pemilik","manajer"),async(q,s,n)=>{try{s.status(201).json(await a.buat(q.body));}catch(e){n(e);}});
r.put("/:id",role("pemilik","manajer"),async(q,s,n)=>{try{const x=await a.ubah(q.params.id,q.body);if(!x)return s.status(404).json({pesan:"Produk tidak ditemukan."});s.json(x);}catch(e){n(e);}});
r.delete("/:id",role("pemilik"),async(q,s,n)=>{try{await a.hapus(q.params.id);s.json({berhasil:true});}catch(e){n(e);}});module.exports=r;
