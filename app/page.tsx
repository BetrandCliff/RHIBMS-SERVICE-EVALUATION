import Link from "next/link";
export default function Home(){
 return <main className="shell landing">
   <section className="hero-panel">
    <div className="hero-copy">
      <span className="eyebrow">FEEDBACK THAT DRIVES IMPROVEMENT</span>
      <h1>Better service starts with listening.</h1>
      <p>Collect anonymous, meaningful feedback through secure QR codes at every university office.</p>
      <div className="hero-actions">
       <Link className="button" href="/admin">Open dashboard <span aria-hidden="true">→</span></Link>
       <Link className="button ghost" href="/evaluate/demo-office">Preview survey</Link>
      </div>
    </div>
    <div className="hero-visual" aria-hidden="true">
      <div className="phone-card">
        <div className="phone-top"><span /><span /><span /></div>
        <div className="mini-logo">R</div>
        <strong>How was your experience?</strong>
        <div className="mini-stars">★★★★★</div>
        <div className="mini-line" /><div className="mini-line short" />
        <div className="mini-button">Submit feedback</div>
      </div>
      <div className="float-stat"><strong>4.72</strong><span>Average rating</span></div>
    </div>
   </section>
   <section className="feature-row" aria-label="Platform features">
    <article><span className="feature-number">01</span><div><h3>Office QR codes</h3><p>Students identify the worker who assisted them.</p></div></article>
    <article><span className="feature-number">02</span><div><h3>Worker QR codes</h3><p>Feedback is linked directly to an individual worker.</p></div></article>
    <article><span className="feature-number">03</span><div><h3>Clear analytics</h3><p>Understand trends across offices and service categories.</p></div></article>
   </section>
 </main>
}