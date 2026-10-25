"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import {
  Activity,
  BadgeCheck,
  LockKeyhole,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getSupabase, isSupabaseConfigured } from "../../../lib/supabase";
import { activeAdministratorAccount } from "../../../lib/workspace-session.mjs";
import "./admin-login.css";

async function hasActiveAdminAccess(userId: string) {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Account service is unavailable.");
  const [roles, profile] = await Promise.all([
    supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .is("revoked_at", null),
    supabase
      .from("profiles")
      .select("account_status,deleted_at")
      .eq("id", userId)
      .maybeSingle(),
  ]);
  if (roles.error) throw roles.error;
  if (profile.error) throw profile.error;
  return Boolean(roles.data?.length) && activeAdministratorAccount(profile.data);
}

export default function AdminLogin({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const configured = isSupabaseConfigured();

  useEffect(() => {
    let active = true;
    const supabase = getSupabase();
    if (!supabase) {
      queueMicrotask(() => {
        if (active) setChecking(false);
      });
      return () => {
        active = false;
      };
    }

    async function checkExistingSession() {
      try {
        const { data, error } = await supabase!.auth.getUser();
        if (!active) return;
        if (error || !data.user) {
          setChecking(false);
          return;
        }
        if (await hasActiveAdminAccess(data.user.id)) {
          router.replace(nextPath);
          return;
        }
        if (active) {
          setMessage(
            "The account currently signed in to this browser does not have administrator access. Enter an authorized admin account below.",
          );
          setChecking(false);
        }
      } catch {
        if (active) {
          setMessage("We could not verify the current session. You can still sign in below.");
          setChecking(false);
        }
      }
    }

    void checkExistingSession();
    return () => {
      active = false;
    };
  }, [nextPath, router]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const supabase = getSupabase();

    try {
      if (!supabase) throw new Error("Account service is unavailable. Please try again later.");
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data.user) throw error ?? new Error("Sign-in failed.");
      if (!(await hasActiveAdminAccess(data.user.id))) {
        await supabase.auth.signOut({ scope: "local" });
        throw new Error("This account is not authorized for the Nanas admin panel.");
      }
      router.replace(nextPath);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Administrator sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin-login-shell">
      <section className="admin-login-story" aria-label="Nanas administration">
        <Link href="/" className="admin-login-wordmark" aria-label="Nanas home">
          Nanas<span>.</span>
        </Link>
        <div className="admin-login-story-copy">
          <span className="admin-login-kicker">
            <ShieldCheck aria-hidden="true" /> Restricted operations workspace
          </span>
          <h1>
            Care operations,
            <em>under control.</em>
          </h1>
          <p>
            Review account access, provider verification, safety cases, bookings,
            finance, and audit activity from one protected workspace.
          </p>
          <div className="admin-login-features">
            <article>
              <BadgeCheck aria-hidden="true" />
              <span><b>Verification review</b><small>Manage provider and credential decisions.</small></span>
            </article>
            <article>
              <Users aria-hidden="true" />
              <span><b>Account operations</b><small>Inspect users, roles, and access status.</small></span>
            </article>
            <article>
              <Activity aria-hidden="true" />
              <span><b>Audit visibility</b><small>Trace operational and safety actions.</small></span>
            </article>
          </div>
        </div>
        <small>Authorized Nanas administrators only.</small>
      </section>

      <section className="admin-login-form-side">
        <div className="admin-login-card">
          <div className="admin-login-icon"><LockKeyhole aria-hidden="true" /></div>
          <span className="admin-login-label">Admin portal</span>
          <h2>Administrator sign in</h2>
          <p>Use an existing account with an active administrator role.</p>

          {!configured ? (
            <div className="admin-login-message" role="alert">
              Account service is not configured. Add the Supabase public settings before signing in.
            </div>
          ) : checking ? (
            <div className="admin-login-checking" role="status">
              <i /> Checking this browser for an admin session…
            </div>
          ) : (
            <form onSubmit={submit}>
              <label>
                Admin email
                <input
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="admin@example.com"
                  required
                />
              </label>
              <label>
                Password
                <input
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  minLength={8}
                  required
                />
              </label>
              <button type="submit" disabled={busy}>
                {busy ? "Verifying access…" : "Open admin panel"}
              </button>
            </form>
          )}

          {message && <div className="admin-login-message" role="alert">{message}</div>}
          <div className="admin-login-links">
            <Link href={`/auth?mode=recover&next=${encodeURIComponent(nextPath)}`}>Forgot password?</Link>
            <Link href="/">Return to Nanas</Link>
          </div>
          <footer>
            <ShieldCheck aria-hidden="true" /> Access is checked against the active admin role and account status.
          </footer>
        </div>
      </section>
    </main>
  );
}
