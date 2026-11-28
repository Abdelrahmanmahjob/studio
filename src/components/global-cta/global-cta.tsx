"use client";

import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import type { FaqLocale } from "@/features/home/components/faq/faq.data";
import { CTA_ORBIT_IMAGES } from "./global-cta.data";
import styles from "./global-cta.module.css";

gsap.registerPlugin(useGSAP);

const copy = {
  en: {
    eyebrow: "THE NEXT FRAME STARTS WITH YOU",
    heading: "HAVE A STORY TO TELL?",
    description: "Let’s create something unforgettable together.",
    start: "START A PROJECT",
    work: "EXPLORE OUR WORK",
  },
  ar: {
    eyebrow: "الإطار القادم يبدأ منك",
    heading: "لديك حكاية تستحق أن تُروى؟",
    description: "دعنا نصنع معاً تجربة بصرية لا تُنسى.",
    start: "ابدأ مشروعاً",
    work: "اكتشف أعمالنا",
  },
} satisfies Record<FaqLocale, Record<string, string>>;

/* Half-circle path, in degrees: 180 = left, 90 = top, 0 = right. The ends dip below the
   horizontal so cards slide in and out from below the content line. */
const ARC_START = 195;
const ARC_END = -15;
const TILT = 0.4; // how strongly a card leans along the arc (1 = fully tangent)
const LOOP_SECONDS = 56;

export default function GlobalCTA({ locale }: { locale: FaqLocale }) {
  const root = useRef<HTMLElement>(null);
  const text = copy[locale];

  useGSAP(
    () => {
      const section = root.current;
      const stage = section?.querySelector<HTMLElement>("[data-orbit-stage]");
      if (!section || !stage) return;

      const allCards = gsap.utils.toArray<HTMLElement>(
        "[data-orbit-card]",
        section,
      );
      if (allCards.length === 0) return;

      // In RTL the whole orbit mirrors: cards travel right-to-left and lean the other way.
      const mirror = locale === "ar" ? -1 : 1;
      const clamp = gsap.utils.clamp(0, 1);

      const media = gsap.matchMedia();

      /** Shared layout. `animated` moves cards along the arc; otherwise they sit evenly spread. */
      const build = (animated: boolean) => {
        const progress = { value: 0 };
        let radiusX = 0;
        let radiusY = 0;
        let centerY = 0;
        let cards: HTMLElement[] = [];

        const measure = () => {
          radiusX = stage.clientWidth * 0.5;
          radiusY = stage.clientHeight * 0.5;
          centerY = stage.clientHeight * 0.14;
          // Cards hidden by CSS on small screens must not take a slot on the arc.
          cards = allCards.filter(
            (card) => getComputedStyle(card).display !== "none",
          );
        };

        const render = () => {
          const count = cards.length;
          cards.forEach((card, index) => {
            const phase = animated
              ? (progress.value + index / count) % 1
              : (index + 0.5) / count;
            const degrees = ARC_START - phase * (ARC_START - ARC_END);
            const radians = (degrees * Math.PI) / 180;
            const height = Math.sin(radians); // 1 at the top of the arc
            const depth = clamp((height + 0.3) / 1.3);
            const fade = animated
              ? clamp(Math.min(phase, 1 - phase) / 0.1)
              : 0.82;

            gsap.set(card, {
              x: mirror * radiusX * Math.cos(radians),
              y: centerY - radiusY * height,
              rotation: mirror * (90 - degrees) * TILT,
              scale: 0.78 + depth * 0.22,
              autoAlpha: fade,
              zIndex: Math.round(depth * 10),
            });
          });
        };

        measure();
        render();

        const resizeObserver = new ResizeObserver(() => {
          measure();
          render();
        });
        resizeObserver.observe(stage);

        if (!animated) return () => resizeObserver.disconnect();

        const loop = gsap.to(progress, {
          value: 1,
          duration: LOOP_SECONDS,
          ease: "none",
          repeat: -1,
          onUpdate: render,
        });

        // Don't spend frames while the section is offscreen.
        const visibility = new IntersectionObserver(
          ([entry]) => loop.paused(!entry.isIntersecting),
          {
            threshold: 0,
          },
        );
        visibility.observe(section);

        return () => {
          visibility.disconnect();
          resizeObserver.disconnect();
          loop.kill();
        };
      };

      media.add("(prefers-reduced-motion: no-preference)", () => build(true));
      media.add("(prefers-reduced-motion: reduce)", () => build(false));

      return () => media.revert();
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  );

  return (
    <section
      ref={root}
      id="contact"
      className={styles.section}
      data-global-cta
      aria-labelledby="global-cta-heading"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className={styles.orbit} data-orbit-stage aria-hidden="true">
        {CTA_ORBIT_IMAGES.map((image) => (
          <div
            className={`${styles.orbitCard} ${styles[image.shape]}`}
            data-orbit-card
            key={image.src}
          >
            <Image
              src={image.src}
              alt=""
              fill
              sizes="(max-width: 38rem) 32vw, (max-width: 64rem) 24vw, 18vw"
              className={styles.image}
              style={{ objectPosition: image.position }}
            />
          </div>
        ))}
      </div>

      <div className={`site-container ${styles.container}`}>
        <div className={styles.content}>
          <div className={styles.aperture} aria-hidden="true">
            <svg viewBox="0 0 440 440" fill="none">
              <circle cx="220" cy="220" r="183" />
              <circle cx="220" cy="220" r="145" />
              <circle cx="220" cy="220" r="104" />
              <path d="m220 37 37 93 93 37-93 37-37 93-37-93-93-37 93-37 37-93Z" />
              <circle className={styles.core} cx="220" cy="220" r="8" />
            </svg>
          </div>
          <p className={styles.eyebrow}>{text.eyebrow}</p>
          <h2 id="global-cta-heading">{text.heading}</h2>
          <p className={styles.description}>{text.description}</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={`/${locale}/contact`}>
              {text.start}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className={styles.secondary} href={`/${locale}/works`}>
              {text.work}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
