const jwt=require("jsonwebtoken");
module.exports=function cekTokenLogin(req,res,next){
 const header=req.headers.authorization||"";
 const token=header.startsWith("Bearer ")?header.slice(7):null;
 if(!token)return res.status(401).json({pesan:"Silakan masuk terlebih dahulu."});
 try{req.pengguna=jwt.verify(token,process.env.JWT_SECRET);next();}
 catch{return res.status(401).json({pesan:"Token tidak valid atau sudah kedaluwarsa."});}
};
