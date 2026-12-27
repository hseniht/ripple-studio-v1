import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getOptionalUserRole } from "@/lib/supabase/auth";
import LoginForm from "./login-form";

export const metadata = {
  title: "Admin sign in | Ripple Studio",
};

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<LoginLoading />}>
      <LoginSessionGate />
    </Suspense>
  );
}

async function LoginSessionGate() {
  const session = await getOptionalUserRole();

  if (session?.role === "admin") {
    redirect("/admin");
  }

  return (
    <LoginPageShell>
      {session ? (
        <p className="admin-form-error" role="alert">
          This account does not have access to the admin area.
        </p>
      ) : (
        <LoginForm />
      )}
    </LoginPageShell>
  );
}

function LoginLoading() {
  return (
    <LoginPageShell>
      <p className="admin-intro" role="status">
        Checking your sign-in status...
      </p>
    </LoginPageShell>
  );
}

function LoginPageShell({ children }: { children: ReactNode }) {
  return (
    <section className="admin-login-page">
      <div className="admin-login-card">
        <Link className="brand admin-brand" href="/" aria-label="Ripple Studio home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name">ripple<span>studio</span></span>
        </Link>
        <p className="eyebrow">Studio team</p>
        <h1>A little space <em>to sign in.</em></h1>
        <p className="admin-intro">The studio dashboard is just around the corner.</p>
        {children}
        <Link className="text-link admin-back-link" href="/">← Back to the studio</Link>
      </div>
      <div className="admin-login-art" role="img" aria-label="Warm morning light falling into a calm yoga studio" />
    </section>
  );
}
