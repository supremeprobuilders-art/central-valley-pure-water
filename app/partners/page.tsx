import type { Metadata } from "next";
import Link from "next/link";

import styles from "./partners.module.css";

const phoneDisplay = "(510) 725-5120";
const phoneHref = "tel:+15107255120";

export const metadata: Metadata = {
  title: "Referral Partner Program | Central Valley Pure Water",
  description:
    "Give Central Valley homeowners a trackable Water Check link and QR code while preserving referral-code continuity through the report path.",
  alternates: { canonical: "/partners" },
};

const partnerTypes = [
  "Realtors & brokerages",
  "Home inspectors",
  "Contractors & plumbers",
  "Property managers",
  "Builders & designers",
  "Past customers",
];

export default function PartnersPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>Central Valley Pure Water</Link>
        <a href={phoneHref}>{phoneDisplay}</a>
      </header>

      <section className={styles.hero}>
        <p className={styles.kicker}>CV PURE WATER PARTNER NETWORK</p>
        <h1>Give clients a useful water check.<br /><em>Keep the referral connected.</em></h1>
        <p className={styles.lede}>
          Your unique link and QR code send the homeowner straight to their free California Water Check.
          They see the likely supplier, public monitoring snapshot, treatment starting point,
          system guidance, and the financing path. We handle everything after the click.
        </p>
        <div className={styles.actions}>
          <Link href="/water-check" className={styles.primary}>See the client Water Check</Link>
          <Link href="/financing" className={styles.secondary}>See the financing page</Link>
        </div>
        <p className={styles.finePrint}>
          Referral codes identify the source for follow-up and reporting. Participation does not guarantee a purchase,
          installation, payment, or other outcome. Applicable employer, brokerage, licensing, and disclosure rules still apply.
        </p>
      </section>

      <section className={styles.how}>
        <div><strong>01</strong><h2>Share your exact link or QR</h2><p>Example: cvpurewater.com/r/yourcode. The referral code is attached for 30 days.</p></div>
        <div><strong>02</strong><h2>Client checks their water</h2><p>No signup is required to see the public-record Water Check and treatment path.</p></div>
        <div><strong>03</strong><h2>Client sees system guidance</h2><p>System information and financing availability are presented before any optional contact request.</p></div>
        <div><strong>04</strong><h2>The referral stays connected</h2><p>Referral-code continuity helps preserve the source through optional follow-up and accepted submissions.</p></div>
      </section>

      <section className={styles.audience}>
        <p className={styles.kicker}>BUILT FOR PEOPLE WHO ALREADY KNOW HOMEOWNERS</p>
        <h2>Useful for the client. Almost no work for the partner.</h2>
        <div className={styles.chips}>
          {partnerTypes.map((type) => <span key={type}>{type}</span>)}
        </div>
      </section>

      <section className={styles.offer}>
        <div>
          <p className={styles.kicker}>WHAT YOUR CLIENT SEES</p>
          <h2>Water report first. System guidance second.</h2>
          <p>
            The Standard Complete Home configuration can include a whole-home water softener, kitchen reverse osmosis,
            an RO faucet, and standard installation. Final equipment and installation scope depend on the property,
            water source, household demand, and site conditions.
          </p>
          <Link href="/water-check" className={styles.primary}>Open the Water Check</Link>
        </div>
        <aside>
          <span>Financing available</span>
          <strong>Clients can review financing after their system scope is confirmed.</strong>
          <p>
            Approval, rates, terms, fees, payment amounts, and credit-inquiry methods are controlled by the lender
            and the homeowner&apos;s application. Central Valley Pure Water does not guarantee a financing outcome.
          </p>
          <Link href="/financing">Open CV Pure Water financing</Link>
        </aside>
      </section>

      <section className={styles.cta}>
        <h2>Your partner link should be sent, not requested.</h2>
        <p>
          Approved partners receive the exact Water Check link and QR code assigned to their referral code.
          Put it in buyer packets, inspection follow-ups, email signatures, texts, and post-closing messages.
          If you are not assigned yet, call us once and we will activate the code.
        </p>
        <div className={styles.actions}>
          <a href={phoneHref} className={styles.primary}>Activate a partner code</a>
          <Link href="/water-check" className={styles.secondary}>Preview the client experience</Link>
        </div>
      </section>

      <footer className={styles.footer}>
        <Link href="/">Home</Link>
        <Link href="/water-check">Free water check</Link>
        <Link href="/financing">Financing</Link>
        <a href={phoneHref}>{phoneDisplay}</a>
      </footer>
    </main>
  );
}
