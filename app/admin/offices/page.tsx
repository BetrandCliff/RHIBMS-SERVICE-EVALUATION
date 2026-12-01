import Link from "next/link";
export default function Offices(){
 return <main className="shell admin-shell">
  <div className="page-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1 className="title">Offices</h1><p className="muted">Manage university offices and their evaluation access.</p></div><button className="button" type="button">+ Add office</button></div>
  <div className="toolbar"><input className="search-box" aria-label="Search offices" placeholder="Search offices..." /><span className="muted" style={{fontSize:12}}>4 offices</span></div>
  <div className="card table-card"><table className="table"><thead><tr><th>Office</th><th>Location</th><th>Department</th><th>Status</th><th>QR codes</th><th></th></tr></thead><tbody>
  <tr><td><strong>Admissions Office</strong></td><td>Main Building, Ground Floor</td><td>Academic Affairs</td><td><span className="badge">Active</span></td><td>1 Office · 3 Worker</td><td><Link className="text-link" href="/admin/qr-codes">View QR</Link></td></tr>
  <tr><td><strong>Finance Office</strong></td><td>Administration Block, 2nd Floor</td><td>Administration</td><td><span className="badge">Active</span></td><td>1 Office · 2 Worker</td><td><Link className="text-link" href="/admin/qr-codes">View QR</Link></td></tr>
  <tr><td><strong>Student Affairs</strong></td><td>Student Center, Level 1</td><td>Student Services</td><td><span className="badge">Active</span></td><td>1 Office · 4 Worker</td><td><Link className="text-link" href="/admin/qr-codes">View QR</Link></td></tr>
  <tr><td><strong>Library Services</strong></td><td>Central Library, Ground Floor</td><td>Academic Support</td><td><span className="badge">Active</span></td><td>1 Office · 5 Worker</td><td><Link className="text-link" href="/admin/qr-codes">View QR</Link></td></tr>
  </tbody></table></div>
 </main>
}