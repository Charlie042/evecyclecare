import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Eve",
  description:
    "How Eve collects and uses your email when you join the waitlist.",
};

export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <Link className={styles.back} href="/">
          ← Back to Eve
        </Link>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.updated}>Last updated: 15 December 2026</p>

        <section className={styles.section}>
          <h2>Who we are</h2>
          <p>
            Eve (&quot;we&quot;, &quot;us&quot;) is a women&apos;s cycle-care
            brand building a topical menstrual cramp relief cream. Contact:{" "}
            <a href="mailto:contact@evecyclecare.com">
              contact@evecyclecare.com
            </a>
            .
          </p>
        </section>

        <section className={styles.section}>
          <h2>What we collect</h2>
          <ul>
            <li>Email address (when you join the waitlist)</li>
            <li>Consent record (when you agreed, and which policy version)</li>
            <li>Technical basics needed to run the site (e.g. security logs)</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Why we use your email</h2>
          <ul>
            <li>To confirm you joined the waitlist</li>
            <li>
              To send launch updates, product news, and exclusive offers you
              opted into
            </li>
            <li>To honour unsubscribe and privacy requests</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Consent</h2>
          <p>
            We only add you to marketing / waitlist update emails when you
            actively tick the consent box. You can withdraw that consent at any
            time using the unsubscribe link in our emails or by contacting us.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Who we share with</h2>
          <p>
            We use service providers to operate the site and send email (for
            example hosting and Zoho CPaaS for transactional mail). They process
            data only to provide those services for us.
          </p>
        </section>

        <section className={styles.section}>
          <h2>How long we keep it</h2>
          <p>
            We keep your email while you remain subscribed. If you unsubscribe,
            we keep a suppression record so we do not email you again by
            mistake. You can ask us to delete your data where the law allows.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Your choices</h2>
          <ul>
            <li>Unsubscribe from emails at any time</li>
            <li>Request access, correction, or deletion of your data</li>
            <li>Contact us about privacy at contact@evecyclecare.com</li>
          </ul>
        </section>

        <p className={styles.note}>
          This page is a practical summary for the Eve waitlist. It is not legal
          advice. For health-related brands in Nigeria, consider a review under
          the Nigeria Data Protection Act / NDPC guidance.
        </p>
      </div>
    </main>
  );
}
