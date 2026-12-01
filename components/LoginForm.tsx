"use client";

import {FormEvent,useState} from "react";
import {signIn} from "next-auth/react";

export default function LoginForm({callbackUrl}:{callbackUrl:string}){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const [pending,setPending]=useState(false);

  async function handleSubmit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    setError("");
    setPending(true);
    try{
      const result=await signIn("credentials",{
        email,
        password,
        redirect:false,
        callbackUrl
      });
      if(result?.error){
        setError("The email or password you entered is incorrect.");
        setPending(false);
        return;
      }
      window.location.assign(result?.url??callbackUrl);
    }catch{
      setError("Unable to sign in right now. Please try again.");
      setPending(false);
    }
  }

  return <form className="login-form" onSubmit={handleSubmit}>
    <label htmlFor="email">Email address</label>
    <input id="email" type="email" autoComplete="username" required maxLength={254} value={email} onChange={event=>setEmail(event.target.value)} />
    <label htmlFor="password">Password</label>
    <input id="password" type="password" autoComplete="current-password" required maxLength={128} value={password} onChange={event=>setPassword(event.target.value)} />
    {error&&<p className="form-error" role="alert">{error}</p>}
    <button className="button login-submit" type="submit" disabled={pending}>{pending?"Signing in...":"Sign in"}</button>
  </form>;
}
