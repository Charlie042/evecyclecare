"use client";

import Image from "next/image";
import { FormEvent, useEffect, useId, useRef, useState } from "react";
import styles from "./WaitlistForm.module.css";

export default function WaitlistForm() {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastEmail, setToastEmail] = useState("");
  const [pending, setPending] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function hideToast() {
    setShowToast(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!res.ok || !data?.ok) {
        setError(data?.error ?? "Something went wrong. Please try again.");
        return;
      }

      const trimmed = email.trim();
      setToastEmail(trimmed);
      setShowToast(true);
      setEmail("");

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setShowToast(false);
        timerRef.current = null;
      }, 6000);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
        <label className={styles.srOnly} htmlFor={inputId}>
          Email address
        </label>
        <input
          id={inputId}
          className={styles.email}
          type="email"
          name="email"
          required
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          disabled={pending}
        />
        <button className={styles.submit} type="submit" disabled={pending}>
          Join community
        </button>
        {error ? <p className={styles.error}>{error}</p> : null}
      </form>

      {showToast ? (
        <div
          role="status"
          aria-live="polite"
          className={styles.toast}
        >
          <Image
            src="/images/eve-heart-orange.png"
            alt=""
            width={34}
            height={34}
            className={styles.toastHeart}
          />
          <div className={styles.toastBody}>
            <div className={styles.toastTitle}>You&apos;re in!</div>
            <div className={styles.toastCopy}>
              Welcome to the Eve community. We&apos;ve sent a welcome note to{" "}
              <strong className={styles.toastEmail}>{toastEmail}</strong> with
              what comes next.
            </div>
          </div>
          <button
            type="button"
            className={styles.close}
            aria-label="Close"
            onClick={hideToast}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path
                d="M2 2 L12 12 M12 2 L2 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>
      ) : null}
    </>
  );
}
