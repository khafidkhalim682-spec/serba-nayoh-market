module.exports=(...peranDiizinkan)=>(req,res,next)=>{
 if(!req.pengguna)return res.status(401).json({pesan:"Autentikasi diperlukan."});
 if(!peranDiizinkan.includes(req.pengguna.peran))return res.status(403).json({pesan:"Anda tidak memiliki izin untuk tindakan ini."});
 next();
};
