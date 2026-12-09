const express=require("express"),router=express.Router(),bcrypt=require("bcryptjs"),jwt=require("jsonwebtoken");
const akses=require("../akses-penyimpanan/baca-tulis-pengguna");
const auth=require("../penjaga-keamanan/cek-token-login"),peran=require("../penjaga-keamanan/cek-peran");
router.post("/masuk",async(req,res,next)=>{try{const {username,kataSandi}=req.body;const p=await akses.cariUsername(username);if(!p||!p.aktif||!await bcrypt.compare(kataSandi||"",p.kata_sandi))return res.status(401).json({pesan:"Nama pengguna atau kata sandi salah."});const pengguna={id:p.id,nama:p.nama,username:p.username,peran:p.peran};res.json({token:jwt.sign(pengguna,process.env.JWT_SECRET,{expiresIn:"12h"}),pengguna});}catch(e){next(e);}});
router.get("/",auth,peran("pemilik","manajer"),async(req,res,next)=>{try{res.json(await akses.daftar());}catch(e){next(e);}});
router.post("/",auth,peran("pemilik"),async(req,res,next)=>{try{const {nama,username,kataSandi,peran:role}=req.body;if(!nama||!username||!kataSandi||!["kasir","manajer","pemilik"].includes(role))return res.status(400).json({pesan:"Nama, username, kata sandi, dan peran wajib diisi."});res.status(201).json(await akses.buat({nama,username,hashKataSandi:await bcrypt.hash(kataSandi,12),peran:role}));}catch(e){next(e);}});
router.put("/:id",auth,peran("pemilik"),async(req,res,next)=>{try{const hasil=await akses.ubah(req.params.id,req.body);if(!hasil)return res.status(404).json({pesan:"Pengguna tidak ditemukan."});res.json(hasil);}catch(e){next(e);}});
router.patch("/:id/status",auth,peran("pemilik"),async(req,res,next)=>{try{const hasil=await akses.status(req.params.id,Boolean(req.body.aktif));if(!hasil)return res.status(404).json({pesan:"Pengguna tidak ditemukan."});res.json(hasil);}catch(e){next(e);}});
module.exports=router;
