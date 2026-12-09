const express=require("express"),r=express.Router(),auth=require("../penjaga-keamanan/cek-token-login"),sinkron=require("../aturan-toko/gabungkan-data-sinkron");
r.post("/",auth,async(q,s,n)=>{try{s.status(201).json(await sinkron(q.body,q.pengguna));}catch(e){n(e);}});module.exports=r;
