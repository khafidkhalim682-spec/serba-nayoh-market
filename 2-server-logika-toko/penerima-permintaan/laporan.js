const express=require("express"),r=express.Router(),auth=require("../penjaga-keamanan/cek-token-login"),role=require("../penjaga-keamanan/cek-peran"),ringkas=require("../aturan-toko/hitung-ringkasan-omzet");
r.use(auth,role("pemilik","manajer"));r.get("/",async(q,s,n)=>{try{s.json(await ringkas(q.query.dari,q.query.sampai));}catch(e){n(e);}});module.exports=r;
