"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale, useTranslations } from "next-intl";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import HeroContent from "./hero-content";
import HeroViewfinder from "./hero-viewfinder";
import { createHeroExit, createHeroIntro } from "./hero.animations";
import styles from "./hero.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  // Boolean so the null -> false flip on first client render doesn't restart the intro.
  const reducedMotion = useReducedMotion() === true;
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const hero = heroRef.current;
      if (!hero) return;

      if (reducedMotion) {
        hero.dataset.intro = "skip"; // final composition, no motion
        return;
      }

      const compact = window.matchMedia("(max-width: 48rem)").matches;
      // Clear the pre-hydration CSS transform/opacity rules before GSAP reads computed styles.
      hero.dataset.intro = "play";
      const timeline = createHeroIntro(hero, { compact });
      if (!timeline) {
        hero.dataset.intro = "skip";
        return;
      }

      if (compact) timeline.timeScale(1.2);
      createHeroExit(hero);
    },
    { scope: heroRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      aria-labelledby="hero-title"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className={styles.heroInner} data-hero-inner>
        <HeroViewfinder
          label={t("viewfinderLabel")}
          reducedMotion={reducedMotion}
        />
        <HeroContent />
      </div>
    </section>
  );
}
