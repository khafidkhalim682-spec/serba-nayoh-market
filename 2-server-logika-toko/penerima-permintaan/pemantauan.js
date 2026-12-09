const express=require("express"),r=express.Router(),auth=require("../penjaga-keamanan/cek-token-login");
r.get("/",auth,(q,s)=>s.json({status:"aktif",waktu:new Date().toISOString(),database:process.env.DATABASE_URL?"dikonfigurasi":"belum_dikonfigurasi"}));module.exports=r;
