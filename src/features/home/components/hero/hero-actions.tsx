"use client";

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import type { PointerEvent, ReactNode } from "react";
import styles from "./hero.module.css";

const MotionLink = motion.create(Link);
const spring = { stiffness: 220, damping: 18, mass: 0.4 };

type MagneticLinkProps = {
  href: string;
  className: string;
  reducedMotion: boolean;
  children: ReactNode;
};

/** Framer Motion owns these links entirely. GSAP only animates the wrapper around them. */
function MagneticLink({
  href,
  className,
  reducedMotion,
  children,
}: MagneticLinkProps) {
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  const onPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    // Subtract the current offset so the measured center is the resting center (no feedback jitter).
    const cx = rect.left + rect.width / 2 - x.get();
    const cy = rect.top + rect.height / 2 - y.get();
    x.set(Math.max(-8, Math.min(8, (event.clientX - cx) * 0.2)));
    y.set(Math.max(-6, Math.min(6, (event.clientY - cy) * 0.25)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <MotionLink
      className={className}
      href={href}
      style={{ x, y }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </MotionLink>
  );
}

export default function HeroActions() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div className={styles.actions} data-hero-actions>
      <MagneticLink
        className={`${styles.action} ${styles.primaryAction}`}
        href={`/${locale}/works`}
        reducedMotion={reducedMotion}
      >
        {t("exploreWork")}
        <span className={styles.arrow} aria-hidden="true">
          ↗
        </span>
      </MagneticLink>
      <MagneticLink
        className={`${styles.action} ${styles.secondaryAction}`}
        href={`/${locale}/contact`}
        reducedMotion={reducedMotion}
      >
        {t("startProject")}
      </MagneticLink>
    </div>
  );
}
