 "use client";
import {useState} from "react";
export default function EvaluationForm({token}:{token:string}){
 const [submitted,setSubmitted]=useState(false);
 const [score,setScore]=useState("");
 const [comment,setComment]=useState("");
 const [professionalism,setProfessionalism]=useState("");
 const [courteous,setCourteous]=useState("");
 const [error,setError]=useState("");
 if(submitted)return <div className="thank-you"><div className="thank-mark">✓</div><h2>Thank you for your feedback</h2><p className="muted">Your response helps us improve university services.</p></div>;
 return <form onSubmit={async e=>{
  e.preventDefault();
  setError("");
  const r=await fetch(`/api/public/evaluation/${token}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({overallScore:Number(score),professionalism:Number(professionalism),courteous:Number(courteous),comment})});
  if(r.ok)setSubmitted(true); else setError("Please complete all required ratings before submitting.");
 }}>
   <div className="progress-track" aria-label="Survey progress"><span /></div>
   {!token.includes("worker")&&<div className="question"><h3><span className="question-number">01</span>Which worker served you?</h3><select required className="select-input" defaultValue=""><option value="" disabled>Select a worker</option><option>Mary Johnson</option><option>John Smith</option><option>Peter Brown</option><option>I do not know</option></select></div>}
   <div className="question"><h3><span className="question-number">{token.includes("worker")?"01":"02"}</span>How would you rate the quality of service?</h3><div className="choice choice-grid">{[[1,"Very poor"],[2,"Poor"],[3,"Average"],[4,"Good"],[5,"Excellent"]].map(([n,label])=><label key={n}><input required type="radio" name="score" value={n} onChange={e=>setScore(e.target.value)}/><strong>{n}</strong><small>{String(label)}</small></label>)}</div></div>
   <div className="question"><h3><span className="question-number">{token.includes("worker")?"02":"03"}</span>How professional was the worker?</h3><div className="choice choice-grid">{[[1,"Very poor"],[2,"Poor"],[3,"Average"],[4,"Good"],[5,"Excellent"]].map(([n,label])=><label key={n}><input required type="radio" name="professionalism" value={n} onChange={e=>setProfessionalism(e.target.value)}/><strong>{n}</strong><small>{String(label)}</small></label>)}</div></div>
   <div className="question"><h3><span className="question-number">{token.includes("worker")?"03":"04"}</span>How courteous was the worker?</h3><div className="choice choice-grid">{[[1,"Very poor"],[2,"Poor"],[3,"Average"],[4,"Good"],[5,"Excellent"]].map(([n,label])=><label key={n}><input required type="radio" name="courteous" value={n} onChange={e=>setCourteous(e.target.value)}/><strong>{n}</strong><small>{String(label)}</small></label>)}</div></div>
   <div className="question"><h3><span className="question-number">{token.includes("worker")?"04":"05"}</span>What could we improve? <span className="muted">(optional)</span></h3><textarea aria-label="Additional feedback" value={comment} onChange={e=>setComment(e.target.value)} rows={4} placeholder="Share additional feedback..." /></div>
   {error&&<div className="form-error" role="alert">{error}</div>}
   <div className="submit-row"><button className="button" type="submit">Submit evaluation <span aria-hidden="true">→</span></button></div>
 </form>
}