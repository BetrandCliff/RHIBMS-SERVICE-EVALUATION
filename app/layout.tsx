import "./globals.css";
import Link from "next/link";
import {auth} from "@/auth";
import SignOutButton from "@/components/SignOutButton";

export const metadata = {
  title: "RHIBMS | Service Evaluation",
  description: "QR-based university office and worker service evaluation platform"
};

export default async function RootLayout({children}:{children:React.ReactNode}) {
  const session=await auth();
  return <html lang="en"><body>
    <header className="topbar"><div className="inner">
      <Link href="/" className="brand" aria-label="RHIBMS evaluation home">
        <span className="brand-mark" aria-hidden="true">R</span>
        <span><strong>RHIBMS</strong><small>Service Evaluation</small></span>
      </Link>
      <nav className="nav" aria-label="Main navigation">
        {session?.user&&<>
          <Link href="/admin"><span className="nav-dot" />Dashboard</Link>
          <Link href="/admin/offices">Offices</Link>
          <Link href="/admin/workers">Workers</Link>
          <Link href="/admin/qr-codes">QR Codes</Link>
        </>}
      </nav>
      {session?.user?<div className="account-controls"><div className="profile-chip"><span>{session.user.name?.slice(0,2).toUpperCase()??"AU"}</span><div><strong>{session.user.name??"Administrator"}</strong><small>{session.user.role.replace("_"," ").toLowerCase()}</small></div></div><SignOutButton/></div>:<Link className="login-link" href="/login">Administrator sign in</Link>}
    </div></header>
    {children}
  </body></html>;
}