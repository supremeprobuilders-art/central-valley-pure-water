import type { Metadata } from "next";
import Link from "next/link";

import styles from "./financing.module.css";

const phoneDisplay = "(510) 725-5120";
const phoneHref = "tel:+15107255120";
export const metadata: Metadata = {
  title: "Water System Financing | Central Valley Pure Water",
  description:
    "Review financing availability for a Central Valley Pure Water system after the equipment and installation scope are confirmed. Lender terms control.",
  alternates: { canonical: "/financing" },
};

export default function FinancingPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>Central Valley Pure Water</Link>
        <a href={phoneHref}>{phoneDisplay}</a>
      </header>

      <section className={styles.hero}>
        <p className={styles.kicker}>FINANCING</p>
        <h1>Explore financing.<br /><em>After your system scope is confirmed.</em></h1>
        <p>
          Financing is available after your system and installation scope are confirmed.
          Approval, rates, terms, fees, and payment amounts are controlled by the lender and your application.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href="/financing/apply" target="_blank" rel="noopener noreferrer">
            View financing options
          </a>
          <Link className={styles.secondary} href="/water-check">Check my water first</Link>
        </div>
      </section>

      <section className={styles.split}>
        <div>
          <p className={styles.kicker}>NO GUESSING</p>
          <h2>Personalized options instead of a made-up monthly payment.</h2>
          <p>
            The secure financing application can show options based on the information you provide.
            Your actual approval, rate, term, fees, payment amount, and any credit inquiry depend on the lender and your application.
          </p>
        </div>
        <aside>
          <strong>Complete Home System</strong>
          <span>Final equipment and installation scope confirmed separately</span>
          <ul>
            <li>Whole-home water softener</li>
            <li>Kitchen reverse osmosis system</li>
            <li>Kitchen RO faucet</li>
            <li>Standard installation</li>
          </ul>
          <small>
            Tax, permits, electrical work, trenching, code upgrades, existing-equipment removal,
            major plumbing modifications, and difficult/nonstandard installations are additional when required.
          </small>
        </aside>
      </section>

      <section className={styles.calculator} aria-labelledby="financing-calculator-title">
        <p className={styles.kicker}>SECURE FINANCING LINK</p>
        <h2 id="financing-calculator-title">Check the real options tied to your credit profile.</h2>
        <p>
          Use the secure application instead of relying on an estimated payment.
          Lender approval and terms control the options available to you.
        </p>
        <a className={styles.primary} href="/financing/apply" target="_blank" rel="noopener noreferrer">
          Open the financing application
        </a>
      </section>

      <section className={styles.steps}>
        <article><span>1</span><h3>Check your water</h3><p>See the likely supplier, public monitoring snapshot, and treatment starting point.</p></article>
        <article><span>2</span><h3>Confirm the system scope</h3><p>Review the recommended equipment and installation requirements before financing.</p></article>
        <article><span>3</span><h3>Review financing options</h3><p>Use the secure application and review the lender&apos;s disclosures before accepting an offer.</p></article>
      </section>

      <section className={styles.cta}>
        <h2>Start with your water report.</h2>
        <p>Then compare the recommended treatment path, final installation scope, and financing options with our team.</p>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/water-check">Free water check</Link>
          <a className={styles.secondary} href={phoneHref}>Call {phoneDisplay}</a>
        </div>
      </section>

      <footer className={styles.footer}>
        <Link href="/">Home</Link>
        <Link href="/partners">Partner program</Link>
        <Link href="/water-check">Free water check</Link>
        <a href={phoneHref}>{phoneDisplay}</a>
      </footer>
    </main>
  );
}
