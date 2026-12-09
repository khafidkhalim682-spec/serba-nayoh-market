export default function TabelData({kolom=[],baris=[],kunci="id",kosong="Belum ada data."}) {
  if (!baris.length) return <p role="status">{kosong}</p>;
  return <div style={{overflowX:"auto"}}><table><thead><tr>{kolom.map(c=><th key={c.kunci}>{c.label}</th>)}</tr></thead>
    <tbody>{baris.map((item,index)=><tr key={item[kunci] ?? index}>{kolom.map(c=><td key={c.kunci}>{c.render?c.render(item):item[c.kunci] ?? "—"}</td>)}</tr>)}</tbody>
  </table></div>;
}
