import type { Metadata } from "next";
import { safeWorkspacePath } from "../../../lib/auth-routing.mjs";
import AdminLogin from "./AdminLogin";

export const metadata: Metadata = {
  title: "Admin sign in | Nanas",
  description: "Restricted sign-in for the Nanas administration workspace.",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const requested = safeWorkspacePath(query.next);
  const nextPath = requested?.startsWith("/app/admin/")
    ? requested
    : "/app/admin/overview";
  return <AdminLogin nextPath={nextPath} />;
}
