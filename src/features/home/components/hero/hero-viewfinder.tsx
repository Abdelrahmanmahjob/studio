"use client";

import { useRef } from "react";
import HeroAperture from "./hero-aperture";
import HeroFallback from "./hero-fallback";
import HeroVideo from "./hero-video";
import ViewfinderOverlay from "./viewfinder-overlay";
import { usePointerDepth } from "./use-pointer-depth";
import styles from "./hero.module.css";

type HeroViewfinderProps = {
  label: string;
  reducedMotion: boolean;
};

export default function HeroViewfinder({
  label,
  reducedMotion,
}: HeroViewfinderProps) {
  const figureRef = useRef<HTMLElement>(null);
  const { onPointerMove, onPointerLeave } = usePointerDepth(
    figureRef,
    !reducedMotion,
  );

  return (
    <figure
      ref={figureRef}
      className={styles.viewfinder}
      data-hero-viewfinder
      aria-label={label}
      aria-describedby="hero-description"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className={styles.mediaReveal} data-hero-media-reveal>
        <div className={styles.mediaParallax}>
          <HeroFallback />
          <HeroVideo reducedMotion={reducedMotion} />
        </div>
        <div className={styles.mediaShade} aria-hidden="true" />
      </div>

      <HeroAperture />
      <ViewfinderOverlay />
    </figure>
  );
}
