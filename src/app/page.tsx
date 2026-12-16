import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import WaitlistForm from "@/components/WaitlistForm";
import WaitlistSection from "@/components/WaitlistSection";
import styles from "./page.module.css";

/** Easy tweaks — mirrored as CSS custom properties on `.page`. */
const JAR = 340;
const FLOAT = 22;
const PHOTO_OPACITY = 0.55;

const STRIP_REPS = 20;

const SPARKLES: { left: string; top: string; size: number; delay: string }[] = [
  { left: "47%", top: "10%", size: 3, delay: "0s" },
  { left: "53%", top: "15%", size: 2, delay: "1.1s" },
  { left: "44%", top: "22%", size: 2, delay: "2.2s" },
  { left: "56%", top: "27%", size: 3, delay: "0.5s" },
  { left: "49%", top: "33%", size: 2, delay: "3.1s" },
  { left: "42%", top: "40%", size: 3, delay: "1.6s" },
  { left: "58%", top: "44%", size: 2, delay: "2.7s" },
  { left: "50%", top: "50%", size: 3, delay: "0.8s" },
  { left: "45%", top: "56%", size: 2, delay: "3.6s" },
  { left: "55%", top: "61%", size: 2, delay: "1.9s" },
  { left: "38%", top: "79%", size: 2, delay: "0.3s" },
  { left: "62%", top: "80%", size: 3, delay: "2.4s" },
  { left: "48%", top: "82%", size: 2, delay: "1.3s" },
  { left: "56%", top: "78%", size: 2, delay: "3.3s" },
];

export default function Home() {
  // --jar stays in CSS so the ≤920px media query can override it.
  const pageStyle = {
    ["--float" as string]: `-${FLOAT}px`,
    ["--photo-opacity" as string]: String(PHOTO_OPACITY),
  };

  return (
    <div className={styles.page} style={pageStyle}>
      <Image
        className={styles.bgPhoto}
        src="/images/hero-background.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
      />
      <div className={styles.bgOverlay} aria-hidden="true" />

      <div className={styles.strip} aria-label="Pre-launch">
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <div key={copy} style={{ display: "flex" }}>
              {Array.from({ length: STRIP_REPS }, (_, i) => (
                <div key={`${copy}-${i}`} className={styles.trackItem}>
                  <span>Pre-launch</span>
                  <span className={styles.diamond} aria-hidden="true" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <header className={styles.header}>
        <Image
          className={styles.wordmark}
          src="/images/eve-wordmark-cream.png"
          alt="Eve"
          width={76}
          height={36}
          preload
        />
        <span className={styles.tagline}>360 cycle care</span>
      </header>

      <main className={styles.main}>
        <div className={styles.text}>
          <Image
            className={styles.heart}
            src="/images/eve-heart-cream.png"
            alt=""
            width={30}
            height={30}
          />
          <h1 className={styles.headline}>
            Ready for a better way to manage your{" "}
            <span className={styles.headlineAccent}>menstrual cramps?</span>
          </h1>
          <p className={styles.lead}>
            We&apos;re building a topical menstrual cramp relief cream that helps
            ease period cramps, so your cycle doesn&apos;t have to stop your day.
          </p>

          <div className={styles.divider} aria-hidden="true" />

          <p className={styles.ctaCopy}>
            Join our waitlist for launch updates and be among the first to try
            the cream.
          </p>
          <Suspense fallback={<WaitlistForm initialCount={100} />}>
            <WaitlistSection />
          </Suspense>
        </div>

        <div className={styles.scene}>
          <div className={styles.stage}>
            <Image
              className={styles.beam}
              src="/images/glitter-spotlight.png"
              alt=""
              width={480}
              height={853}
              preload
            />
            <div className={styles.dustLayer} aria-hidden="true">
              {SPARKLES.map((s, i) => (
                <span
                  key={i}
                  className={styles.dust}
                  style={{
                    left: s.left,
                    top: s.top,
                    width: s.size,
                    height: s.size,
                    animationDelay: s.delay,
                  }}
                />
              ))}
            </div>
            <div className={styles.jarShadow} aria-hidden="true" />
            <Image
              className={styles.jar}
              src="/images/eve-jar.png"
              alt="Eve menstrual cramp relief topical cream jar"
              width={JAR}
              height={Math.round(JAR * 1.15)}
              priority
            />
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>
          In accordance with ISO 45010:2026 · SDG 3, 5, 8 and 10
          {" · "}
          <Link href="/privacy" className={styles.footerLink}>
            Privacy
          </Link>
        </span>
        <span className={styles.footerBrand}>
          © 2026 Eve{" "}
          <Image
            className={styles.footerHeart}
            src="/images/eve-heart-cream.png"
            alt=""
            width={16}
            height={16}
          />
        </span>
      </footer>
    </div>
  );
}
