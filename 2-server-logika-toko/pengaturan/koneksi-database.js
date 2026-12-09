const {Pool}=require("pg");
const connectionString=process.env.DATABASE_URL;
if(!connectionString) console.warn("DATABASE_URL belum diatur; endpoint database tidak dapat digunakan.");
const pool=new Pool({connectionString,ssl:process.env.DB_SSL==="true"?{rejectUnauthorized:false}:undefined});
pool.on("error",err=>console.error("Kesalahan koneksi PostgreSQL:",err.message));
module.exports=pool;
