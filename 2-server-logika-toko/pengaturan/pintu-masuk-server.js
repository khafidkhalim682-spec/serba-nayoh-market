require("dotenv").config();
const http=require("http"),{Server}=require("socket.io");
const app=require("../aplikasi"),server=http.createServer(app),io=new Server(server,{cors:{origin:process.env.FRONTEND_ORIGIN||true}});
const siaran=require("../siaran-langsung/siarkan-ke-dasbor");siaran.pasangSocket(io);
const port=Number(process.env.PORT)||4000;server.listen(port,()=>console.log(`Serba Nayoh Market API berjalan di port ${port}`));
module.exports=server;
