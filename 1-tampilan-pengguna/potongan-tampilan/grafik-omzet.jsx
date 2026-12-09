export default function GrafikOmzet({data=[]}) {
  const nilai=data.map(item=>Number(item.omzet)||0), maksimum=Math.max(...nilai,1);
  return <section aria-label="Grafik omzet"><h2>Omzet</h2>{data.length===0?<p>Belum ada data omzet.</p>:<div style={{display:"flex",alignItems:"end",gap:8,minHeight:180}}>
    {data.map((item,i)=><div key={item.tanggal||i} style={{flex:1,textAlign:"center"}} title={`${item.tanggal}: ${item.omzet}`}>
      <div style={{height:`${Math.max(4,(nilai[i]/maksimum)*140)}px`,background:"#28734b",borderRadius:"4px 4px 0 0"}}/>
      <small>{item.label||item.tanggal}</small>
    </div>)}</div>}</section>;
}
