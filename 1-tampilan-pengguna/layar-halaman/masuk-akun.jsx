import {useState} from "react";
import {permintaanAPI,simpanToken} from "../penghubung-server/_api.js";
export default function MasukAkun({setPengguna,onBerhasil}) {
  const [username,setUsername]=useState(""); const [kataSandi,setKataSandi]=useState("");
  const [sibuk,setSibuk]=useState(false); const [pesan,setPesan]=useState("");
  async function masuk(e){e.preventDefault();setSibuk(true);setPesan("");try{
    const hasil=await permintaanAPI("/api/akun/masuk",{method:"POST",body:JSON.stringify({username,kataSandi})});
    simpanToken(hasil.token);setPengguna?.(hasil.pengguna);onBerhasil?.(hasil);
  }catch(err){setPesan(err.message);}finally{setSibuk(false);}}
  return <main><form onSubmit={masuk}><h1>Masuk Serba Nayoh Market</h1>
    <label>Nama pengguna<input autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} required/></label>
    <label>Kata sandi<input type="password" autoComplete="current-password" value={kataSandi} onChange={e=>setKataSandi(e.target.value)} required/></label>
    {pesan&&<p role="alert">{pesan}</p>}<button disabled={sibuk}>{sibuk?"Memeriksa...":"Masuk"}</button>
  </form></main>;
}
