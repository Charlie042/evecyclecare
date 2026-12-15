import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { unsubscribeByToken } from "@/lib/subscribers";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Unsubscribe | Eve",
  description: "Manage your Eve waitlist email preferences.",
};

type Props = {
  searchParams: Promise<{ token?: string }>;
};

async function UnsubscribeResult({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <div className={styles.card}>
        <h1 className={styles.title}>Missing link</h1>
        <p className={styles.copy}>
          This unsubscribe link is incomplete. Use the link from your Eve email,
          or write to us at contact@evecyclecare.com.
        </p>
        <Link className={styles.home} href="/">
          Back to Eve
        </Link>
      </div>
    );
  }

  const result = await unsubscribeByToken(token);

  if (!result.ok) {
    return (
      <div className={styles.card}>
        <h1 className={styles.title}>Link not found</h1>
        <p className={styles.copy}>
          We couldn&apos;t match this unsubscribe link. It may already be
          invalid. Email contact@evecyclecare.com and we&apos;ll help.
        </p>
        <Link className={styles.home} href="/">
          Back to Eve
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>You&apos;re unsubscribed</h1>
      <p className={styles.copy}>
        {result.already
          ? "You were already unsubscribed from Eve waitlist emails."
          : "You've been removed from Eve waitlist emails. We're sorry to see you go."}
      </p>
      <Link className={styles.home} href="/">
        Back to Eve
      </Link>
    </div>
  );
}

export default function UnsubscribePage({ searchParams }: Props) {
  return (
    <main className={styles.page}>
      <Suspense
        fallback={
          <div className={styles.card}>
            <h1 className={styles.title}>One moment…</h1>
            <p className={styles.copy}>Updating your preferences.</p>
          </div>
        }
      >
        <UnsubscribeResult searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
