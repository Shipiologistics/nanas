import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { MarketplaceFooter, MarketplaceHeader } from "../marketplace/MarketplaceShell";
import { PolicyLinks } from "./PolicyLinks";
import styles from "./policies.module.css";

export function policyMetadata(path: string, heading: string, description: string): Metadata {
  const title = heading + " | Nanas Bahamas";
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Nanas" },
    twitter: { title, description },
    robots: { index: false, follow: false },
  };
}

export function PolicyPage({ path, heading, summary, children }: {
  path: string;
  heading: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <div className="mp-shell">
      <MarketplaceHeader />
      <main className={styles.page}>
        <div className={styles.intro}>
          <p className={styles.status}>Nanas Bahamas · Draft for review</p>
          <h1>{heading}</h1>
          <p>{summary}</p>
        </div>
        <div className={styles.body}>
          <aside>
            <PolicyLinks current={path} />
            <div className={styles.name}>
              <span>Business trading name</span>
              <strong>Comprehensive Home Care</strong>
            </div>
          </aside>
          <article className={styles.content}>
            {children}
            <section id="support" className={styles.support}>
              <h2>Contact Comprehensive Home Care</h2>
              <address className={styles.contact}>
                #60 Exuma Street, ENGERLASTON, Nassau-New Providence<br />
                <a href="tel:+12424251164">+1 242 425 1164</a>
              </address>
              <p>
                <Link href="/auth">Sign in</Link> and choose <strong>Safety &amp; support</strong>, then
                {" "}<strong>Open support case</strong>. Include the booking reference if you have one.
                Leave out passwords, card details and visit codes.
              </p>
              <p>In an emergency, contact local emergency services immediately. Nanas cannot dispatch emergency help.</p>
            </section>
          </article>
        </div>
      </main>
      <MarketplaceFooter />
    </div>
  );
}
