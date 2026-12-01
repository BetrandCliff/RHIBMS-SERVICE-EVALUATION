import Link from "next/link";
export default function Admin(){
 return <main className="shell admin-shell">
  <div className="page-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1 className="title">Overview</h1><p className="muted">Monitor service quality and feedback across your institution.</p></div><button className="button" type="button">Export report</button></div>
  <div className="metric-grid">
   <article className="metric-card"><span className="metric-label">Total evaluations</span><strong>2,847</strong><small className="trend up">↑ 12.5% this month</small></article>
   <article className="metric-card"><span className="metric-label">Average score</span><strong>4.62<span>/5</span></strong><small className="trend up">↑ 0.18 from last month</small></article>
   <article className="metric-card"><span className="metric-label">Active offices</span><strong>12</strong><small>Across 3 departments</small></article>
   <article className="metric-card"><span className="metric-label">Evaluations today</span><strong>48</strong><small className="trend up">↑ 8 since yesterday</small></article>
  </div>
  <div className="dashboard-grid">
   <section className="card chart-card">
    <div className="card-heading"><div><h2>Evaluation trend</h2><p>Monthly submissions</p></div><span className="period">Last 6 months</span></div>
    <div className="bar-chart" aria-label="Evaluation trend chart">
     {[44,58,52,68,74,86].map((height,index)=><div className="bar-column" key={index}><div className="bar" style={{height:`${height}%`}} /><span>{["Jul","Aug","Sep","Oct","Nov","Dec"][index]}</span></div>)}
    </div>
   </section>
   <section className="card ranking-card">
    <div className="card-heading"><div><h2>Top offices</h2><p>By average score</p></div><Link className="text-link" href="/admin/offices">View all</Link></div>
    <div className="rank-list">
     {[["Admissions Office","4.78","842"],["Student Affairs","4.71","624"],["Library Services","4.65","518"],["Finance Office","4.52","487"]].map((row,index)=><div className="rank-row" key={row[0]}><span className="rank-number">{index+1}</span><div><strong>{row[0]}</strong><small>{row[2]} evaluations</small></div><b>{row[1]}</b></div>)}
    </div>
   </section>
  </div>
  <section className="card quick-actions"><div className="card-heading"><div><h2>Quick actions</h2><p>Common administration tasks</p></div></div><div className="action-grid">
   <Link href="/admin/offices"><span>🏛</span><div><strong>Add or manage offices</strong><small>Configure service locations</small></div><b>→</b></Link>
   <Link href="/admin/workers"><span>◉</span><div><strong>Manage workers</strong><small>Review staff assignments</small></div><b>→</b></Link>
   <Link href="/admin/qr-codes"><span>⌗</span><div><strong>Generate QR codes</strong><small>Create office or worker codes</small></div><b>→</b></Link>
  </div></section>
 </main>
}