import styles from "./hero.module.css";

/** Branded stand-in shown until (or instead of) the showreel. Colors come from global tokens via CSS. */
export default function HeroFallback() {
  return (
    <div className={styles.fallback} aria-hidden="true">
      <div className={styles.fallbackAtmosphere} />
      <svg
        className={styles.fallbackArtwork}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="hero-fallback-lens" cx="50%" cy="48%" r="52%">
            <stop
              offset="0"
              style={{ stopColor: "var(--color-brand-navy-light)" }}
            />
            <stop
              offset="0.72"
              style={{ stopColor: "var(--color-brand-navy-mid)" }}
            />
            <stop
              offset="1"
              style={{ stopColor: "var(--color-brand-navy-deep)" }}
            />
          </radialGradient>
          <linearGradient id="hero-fallback-sheen" x1="0" y1="1" x2="1" y2="0">
            <stop
              offset="0"
              style={{
                stopColor: "var(--color-brand-cyan)",
                stopOpacity: 0.65,
              }}
            />
            <stop
              offset="0.5"
              style={{
                stopColor: "var(--color-brand-ivory-highlight)",
                stopOpacity: 0.04,
              }}
            />
            <stop
              offset="1"
              style={{
                stopColor: "var(--color-brand-magenta)",
                stopOpacity: 0.62,
              }}
            />
          </linearGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#hero-fallback-lens)" />
        <path
          className={styles.fbSplashCyan}
          d="M-80 760 C240 590 310 630 520 900 H-80Z"
        />
        <path
          className={styles.fbSplashMagenta}
          d="M1680 160 C1320 250 1270 120 1110 -40 H1680Z"
        />
        <circle className={styles.fbRingSheen} cx="800" cy="450" r="338" />
        <circle className={styles.fbRingIvory} cx="800" cy="450" r="298" />
        <circle className={styles.fbRingCyan} cx="800" cy="450" r="236" />
        <g className={styles.fbLines}>
          <path d="M800 112 L925 377 L1186 410 L986 583 L1038 824 L800 690 L562 824 L614 583 L414 410 L675 377Z" />
          <circle cx="800" cy="450" r="144" />
        </g>
        <circle className={styles.fbDot} cx="800" cy="450" r="10" />
      </svg>
      <div className={styles.fallbackGrain} />
    </div>
  );
}
