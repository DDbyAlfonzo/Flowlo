"use client";

/* FlowLo — reset password, in the v3 sign-in layout (photo + white panel on
   desktop, photo band + card on phone). The page owns the Firebase call. */

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { fontVars } from "./fonts";
import { Icon, LOGO_SRC } from "./icons";
import styles from "./signin.module.css";

type ForgotPasswordScreenV3Props = {
  onSendReset: (email: string) => Promise<void>;
  signInHref?: string;
  backHref?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ForgotPasswordScreenV3({
  onSendReset,
  signInHref = "/login",
  backHref = "/",
}: ForgotPasswordScreenV3Props) {
  const [email, setEmail] = useState("");
  const [emailErr, setEmailErr] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    const bad = !EMAIL_RE.test(email.trim());
    setEmailErr(bad);
    if (bad) return;

    setState("sending");
    try {
      await onSendReset(email.trim());
    } catch {
      // Show "sent" even when the account doesn't exist, so emails aren't leaked.
    }
    setState("sent");
  }

  return (
    <div className={`${styles.root} ${fontVars}`}>
      <div className={styles.wrap}>
        <div className={styles.pic}>
          <img
            src="/images/team-orders.webp"
            alt="Two people review orders together on a laptop"
            fetchPriority="high"
            decoding="async"
          />
          <div className={styles.ptop}>
            <Link className={`${styles.back} ${styles.glass}`} href={signInHref}>
              <Icon name="back" strokeWidth={2} />
              Back
            </Link>
            <Link className={`${styles.mlogo} ${styles.glass}`} href={backHref} aria-label="FlowLo home">
              <img src={LOGO_SRC} alt="" width={65} height={19} />
            </Link>
          </div>
          <div className={styles.hi} aria-hidden="true">
            <p className={styles.hiTitle}>Back in a minute.</p>
            <p>We&apos;ll send you a link to set a new password.</p>
          </div>
        </div>

        <section className={styles.side} aria-labelledby="reset-title">
          <div className={styles.stop}>
            <img src={LOGO_SRC} alt="FlowLo" width={82} height={24} />
            <Link className={styles.inv} href={signInHref}>
              Remembered it? <b>Log in</b>
            </Link>
          </div>

          <div className={styles.box}>
            <h1 className={styles.h2} id="reset-title">
              Reset your password
            </h1>
            <p className={styles.sub}>
              Enter your email and we&apos;ll send you a link to set a new password.
            </p>

            {state === "sent" ? (
              <div className={styles.ok} role="status">
                <strong>Check your inbox.</strong>
                <span>
                  If an account exists for {email || "that email"}, a reset link is on its way.
                </span>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.field}>
                  <label className={styles.lbl} htmlFor="reset-email">
                    Email
                  </label>
                  <input
                    className={styles.inp}
                    id="reset-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@business.co.za"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailErr && EMAIL_RE.test(e.target.value.trim())) setEmailErr(false);
                    }}
                    aria-invalid={emailErr || undefined}
                    aria-describedby={emailErr ? "reset-email-err" : undefined}
                  />
                  {emailErr && (
                    <p className={styles.err} id="reset-email-err">
                      Enter the email you signed up with.
                    </p>
                  )}
                </div>

                <button
                  className={styles.btn}
                  type="submit"
                  disabled={state === "sending"}
                  aria-busy={state === "sending"}
                >
                  {state === "sending" && <span className={styles.spin} aria-hidden="true" />}
                  {state === "sending" ? "Sending…" : "Send reset link"}
                </button>
              </form>
            )}

            <p className={styles.alt}>
              <Link href={signInHref}>Back to log in</Link>
            </p>
          </div>

          <nav className={styles.legal} aria-label="Legal">
            <span>© {new Date().getFullYear()} FlowLo</span>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </section>
      </div>
    </div>
  );
}
