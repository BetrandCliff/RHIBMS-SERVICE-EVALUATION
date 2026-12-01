import {auth} from "@/auth";
import {redirect} from "next/navigation";
import LoginForm from "@/components/LoginForm";

export default async function LoginPage({
  searchParams
}:{
  searchParams:Promise<{callbackUrl?:string|string[]}>;
}){
  const session=await auth();
  if(session?.user) redirect("/admin");

  const params=await searchParams;
  const requestedCallback=Array.isArray(params.callbackUrl)?params.callbackUrl[0]:params.callbackUrl;
  const callbackUrl=requestedCallback?.startsWith("/")&&!requestedCallback.startsWith("//")
    ?requestedCallback
    :"/admin";

  return <main className="shell login-shell">
    <section className="login-card">
      <div className="login-mark" aria-hidden="true">R</div>
      <span className="eyebrow">RHIBMS ADMINISTRATION</span>
      <h1>Welcome back</h1>
      <p className="muted">Sign in to manage service evaluation.</p>
      <LoginForm callbackUrl={callbackUrl}/>
      <p className="login-footnote">Administrator access only. Student evaluations do not require an account.</p>
    </section>
  </main>;
}
