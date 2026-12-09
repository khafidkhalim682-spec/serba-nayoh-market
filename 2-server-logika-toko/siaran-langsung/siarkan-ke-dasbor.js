let io=null;
function pasangSocket(socketServer){io=socketServer;}
function siarkanKeDasbor(event,data){if(io)io.emit(event,data);}
module.exports={pasangSocket,siarkanKeDasbor};
