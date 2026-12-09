module.exports=function validasiInput(skema){
 return (req,res,next)=>{
  const sumber={...req.params,...req.query,...req.body};
  const hasil=skema(sumber);
  if(hasil!==true)return res.status(400).json({pesan:typeof hasil==="string"?hasil:"Data masukan tidak valid."});
  next();
 };
};
