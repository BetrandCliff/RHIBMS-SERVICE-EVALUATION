import Link from "next/link";
export default function QRCodes(){
 return <main className="shell admin-shell">
  <div className="page-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1 className="title">QR Codes</h1><p className="muted">Generate and manage public evaluation links.</p></div><button className="button" type="button">+ Generate QR code</button></div>
  <div className="toolbar"><input className="search-box" aria-label="Search QR codes" placeholder="Search QR codes..." /><span className="muted" style={{fontSize:12}}>2 active codes</span></div>
  <div className="qr-grid">
   <article className="card qr-card"><div className="qr-card-head"><div><span className="eyebrow">OFFICE QR</span><h2 style={{margin:"6px 0"}}>Admissions Office</h2></div><span className="badge">Active</span></div><div className="qr-preview"><div className="qr-matrix" /></div><div className="qr-meta"><div><small>Short link</small><strong>/evaluate/demo-office</strong></div><div><small>Created</small><strong>Nov 28, 2026</strong></div></div><div className="qr-actions"><button className="button" type="button">Download PNG</button><Link className="button ghost" href="/evaluate/demo-office">Preview</Link></div></article>
   <article className="card qr-card"><div className="qr-card-head"><div><span className="eyebrow">WORKER QR</span><h2 style={{margin:"6px 0"}}>Mary Johnson</h2></div><span className="badge">Active</span></div><div className="qr-preview"><div className="qr-matrix" /></div><div className="qr-meta"><div><small>Short link</small><strong>/evaluate/demo-worker</strong></div><div><small>Created</small><strong>Nov 28, 2026</strong></div></div><div className="qr-actions"><button className="button" type="button">Download PNG</button><Link className="button ghost" href="/evaluate/demo-worker">Preview</Link></div></article>
  </div>
 </main>
}