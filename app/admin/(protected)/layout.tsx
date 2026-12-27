import { Suspense, type ReactNode } from "react";
import { requireRole } from "@/lib/supabase/auth";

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
  await requireRole(["admin"]);
  return children;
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
