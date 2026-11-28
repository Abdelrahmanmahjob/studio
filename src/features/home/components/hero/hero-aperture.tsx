import styles from "./hero.module.css";

const CENTER = 300;
const RADIUS = 230;
const BLADE_COUNT = 6;

const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [CENTER + r * Math.sin(a), CENTER - r * Math.cos(a)] as const;
};
const fmt = (n: number) => n.toFixed(2);

/**
 * Six 60° wedges that together form a closed disc.
 * Each blade stores its own pivot (its leading rim vertex) in data-pivot;
 * GSAP rotates the blade around that point so the iris opens like a real shutter.
 */
const blades = Array.from({ length: BLADE_COUNT }, (_, index) => {
  const step = 360 / BLADE_COUNT;
  const [x0, y0] = polar(index * step, RADIUS);
  const [x1, y1] = polar((index + 1) * step, RADIUS);
  return {
    index,
    pivot: `${fmt(x0)} ${fmt(y0)}`,
    pivotX: fmt(x0),
    pivotY: fmt(y0),
    d: `M${CENTER} ${CENTER} L${fmt(x0)} ${fmt(y0)} A${RADIUS} ${RADIUS} 0 0 1 ${fmt(x1)} ${fmt(y1)}Z`,
  };
});

export default function HeroAperture() {
  return (
    <div className={styles.apertureLayer} aria-hidden="true">
      <svg
        className={styles.aperture}
        data-hero-aperture
        viewBox="0 0 600 600"
        focusable="false"
      >
        <defs>
          <linearGradient id="hero-blade-light" x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0"
              style={{ stopColor: "var(--color-brand-ivory-highlight)" }}
            />
            <stop
              offset="1"
              style={{ stopColor: "var(--color-brand-ivory-muted)" }}
            />
          </linearGradient>
        </defs>

        <circle
          className={styles.apertureRing}
          data-aperture-ring
          pathLength={1}
          cx="300"
          cy="300"
          r="256"
        />
        <circle
          className={`${styles.apertureRing} ${styles.apertureRingAccent}`}
          data-aperture-ring
          pathLength={1}
          cx="300"
          cy="300"
          r="272"
        />

        {blades.map((blade) => (
          <g key={blade.index} data-aperture-blade data-pivot={blade.pivot}>
            <path
              className={`${styles.blade} ${
                blade.index === 1
                  ? styles.bladeCyan
                  : blade.index === 4
                    ? styles.bladeMagenta
                    : ""
              }`}
              d={blade.d}
              fillOpacity={blade.index % 2 === 0 ? 0.98 : 0.88}
            />
            <circle
              className={styles.rivet}
              cx={blade.pivotX}
              cy={blade.pivotY}
              r="5"
            />
          </g>
        ))}

        <circle
          className={styles.apertureCore}
          data-aperture-core
          cx="300"
          cy="300"
          r="34"
        />
      </svg>
    </div>
  );
}
