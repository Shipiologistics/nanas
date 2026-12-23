import Link from "next/link";
import styles from "./policies.module.css";

const pages = [
  ["/terms-and-conditions", "Terms and conditions"],
  ["/privacy-policy", "Privacy policy"],
  ["/payment-policy", "Payment policy"],
  ["/refund-policy", "Cancellations and refunds"],
  ["/shipping-policy", "Shipping and service delivery"],
] as const;

export function PolicyLinks({ current }: { current?: string }) {
  return (
    <nav aria-label={current ? "Policy pages" : "Policies"} className={current ? styles.index : styles.links}>
      {pages.map(([href, label]) => (
        <Link key={href} href={href} aria-current={current === href ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
