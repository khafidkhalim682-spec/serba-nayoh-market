require("dotenv").config();
const express=require("express"),cors=require("cors"),helmet=require("helmet");

const app=express();
app.use(helmet());app.use(cors({origin:process.env.FRONTEND_ORIGIN||true}));app.use(express.json({limit:"1mb"}));
app.get("/health",(req,res)=>res.json({status:"ok"}));
app.get("/api/health",(req,res)=>res.json({status:"ok"}));
app.use("/api/akun",require("./pintu-api/akun"));
app.use("/api/produk",require("./pintu-api/produk"));
app.use("/api/stok",require("./pintu-api/stok"));
app.use("/api/penjualan",require("./pintu-api/penjualan"));
app.use("/api/pemantauan",require("./pintu-api/pemantauan"));
app.use("/api/laporan",require("./pintu-api/laporan"));
app.use("/api/pembelian",require("./pintu-api/pembelian"));
app.use("/api/sinkron/kasir",require("./pintu-api/terima-sinkron-kasir"));
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({pesan:process.env.NODE_ENV==="production"?"Terjadi kesalahan server.":err.message});});

module.exports=app;
