import Link from "next/link";
export default function Workers(){
 const workers=[
  ["Mary Johnson","MJ","Admissions Office","Admissions Officer","mary.johnson@rhibms.edu"],
  ["John Smith","JS","Finance Office","Finance Clerk","john.smith@rhibms.edu"],
  ["Alice Green","AG","Finance Office","Accounts Officer","alice.green@rhibms.edu"],
  ["Peter Brown","PB","Admissions Office","Student Services Officer","peter.brown@rhibms.edu"]
 ];
 return <main className="shell admin-shell">
  <div className="page-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1 className="title">Workers</h1><p className="muted">Manage staff and individual worker evaluation QR codes.</p></div><button className="button" type="button">+ Add worker</button></div>
  <div className="toolbar"><input className="search-box" aria-label="Search workers" placeholder="Search workers..." /><span className="muted" style={{fontSize:12}}>4 workers</span></div>
  <div className="card table-card"><table className="table"><thead><tr><th>Worker</th><th>Office</th><th>Position</th><th>Status</th><th>QR</th></tr></thead><tbody>
  {workers.map(w=><tr key={w[0]}><td><div className="person-cell"><span className="worker-avatar">{w[1]}</span><div><strong>{w[0]}</strong><small>{w[4]}</small></div></div></td><td>{w[2]}</td><td>{w[3]}</td><td><span className="badge">Active</span></td><td><Link className="text-link" href="/admin/qr-codes">Generate / view</Link></td></tr>)}
  </tbody></table></div>
 </main>
}