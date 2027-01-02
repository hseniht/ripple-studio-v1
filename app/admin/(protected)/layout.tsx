import { Suspense, type ReactNode } from "react";
import { connection } from "next/server";
import { requireRole } from "@/lib/supabase/auth";
import Link from "next/link";
import { adminLogout } from "./actions";

export default function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminAuthorizationGate>{children}</AdminAuthorizationGate>
    </Suspense>
  );
}

async function AdminAuthorizationGate({
  children,
}: {
  children: ReactNode;
}) {
  await connection();
  await requireRole(["admin"]);
  return (
    <>
      <header className="admin-header">
        <div className="admin-header-inner">
          <span className="admin-header-brand">RIPPLE STUDIO</span>
          <nav className="admin-header-nav" aria-label="Admin navigation">
            <Link href="/admin">Dashboard</Link>
            <form action={adminLogout}>
              <button className="admin-header-logout" type="submit">
                Log out
              </button>
            </form>
          </nav>
        </div>
      </header>
      {children}
    </>
  );
}

function AdminLoading() {
  return (
    <section aria-labelledby="admin-loading-title">
      <p className="eyebrow">Studio team</p>
      <h1 id="admin-loading-title">Preparing your dashboard</h1>
      <p role="status">Verifying admin access...</p>
    </section>
  );
}
