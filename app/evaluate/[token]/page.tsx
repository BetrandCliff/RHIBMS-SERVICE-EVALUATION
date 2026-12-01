import EvaluationForm from "@/components/EvaluationForm";
export default async function Evaluate({params}:{params:Promise<{token:string}>}){
 const {token}=await params;
 const isWorker=token.includes("worker");
 return <main className="shell">
  <div className="evaluation-wrap card">
   <header className="evaluation-header"><span className="eyebrow">RHIBMS SERVICE EVALUATION</span><h1>How was your experience?</h1><p className="muted">{isWorker?"Mary Johnson · Admissions Office":"Admissions Office"}</p></header>
   <EvaluationForm token={token}/>
  </div>
 </main>
}