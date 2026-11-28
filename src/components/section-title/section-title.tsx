"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "next-intl";
import { useRef } from "react";
import styles from "./section-title.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type SectionTitleProps = {
  heading: string;
  eyebrow?: string;
  sectionNumber?: string;
  highlightWords?: readonly string[];
  description?: string;
  headingLevel?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  alignment?: "start" | "center" | "end";
  id?: string;
  className?: string;
};

function normalizeWord(word: string) {
  return word.replace(/[.,!?;:،؛؟…]+$/u, "").toLowerCase();
}

export default function SectionTitle({
  heading,
  eyebrow,
  sectionNumber,
  highlightWords = [],
  description,
  headingLevel = "h2",
  alignment = "start",
  id,
  className,
}: SectionTitleProps) {
  const locale = useLocale();
  const rootRef = useRef<HTMLDivElement>(null);
  const Heading = headingLevel;

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const motionQuery = gsap.matchMedia();
      motionQuery.add("(prefers-reduced-motion: no-preference)", () => {
        const ornament = root.querySelector<SVGSVGElement>(
          "[data-title-aperture]",
        );
        const eyebrowNode = root.querySelector<HTMLElement>(
          "[data-title-eyebrow]",
        );
        const words = root.querySelectorAll<HTMLElement>("[data-title-word]");
        const accentLine = root.querySelector<HTMLElement>("[data-title-rule]");
        const supporting = root.querySelector<HTMLElement>(
          "[data-title-description]",
        );
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 84%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });

        if (eyebrowNode || ornament) {
          timeline.fromTo(
            [ornament, eyebrowNode].filter(Boolean),
            { autoAlpha: 0, y: 10, scale: 0.88 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.08 },
            0,
          );
        }

        timeline.fromTo(
          words,
          { autoAlpha: 0, yPercent: 105 },
          { autoAlpha: 1, yPercent: 0, duration: 0.78, stagger: 0.055 },
          0.12,
        );

        timeline.fromTo(
          accentLine,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.68, ease: "power2.inOut" },
          ">-0.08",
        );

        if (supporting) {
          timeline.fromTo(
            supporting,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.65 },
            ">-0.2",
          );
        }
      });

      return () => motionQuery.revert();
    },
    { scope: rootRef },
  );

  const highlighted = new Set(highlightWords.map(normalizeWord));
  const parts = heading.split(/(\s+)/u);

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className ?? ""}`.trim()}
      data-align={alignment}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      {(eyebrow || sectionNumber) && (
        <div className={styles.eyebrowRow}>
          <svg
            className={styles.aperture}
            data-title-aperture
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="24" cy="24" r="21" />
            <circle cx="24" cy="24" r="13" />
            <path d="M24 8.5 28.4 19.6 39.5 24l-11.1 4.4L24 39.5l-4.4-11.1L8.5 24l11.1-4.4L24 8.5Z" />
            <circle className={styles.apertureCore} cx="24" cy="24" r="3" />
          </svg>
          {sectionNumber && (
            <span
              className={styles.number}
              aria-label={
                locale === "ar"
                  ? `القسم ${sectionNumber}`
                  : `Section ${sectionNumber}`
              }
            >
              {sectionNumber}
            </span>
          )}
          {eyebrow && (
            <span className={styles.eyebrow} data-title-eyebrow>
              {eyebrow}
            </span>
          )}
        </div>
      )}

      <Heading className={styles.heading} id={id}>
        {parts.map((part, index) => {
          if (/^\s+$/u.test(part)) return part;
          const isHighlighted = highlighted.has(normalizeWord(part));

          return (
            <span
              className={styles.wordMask}
              data-title-word
              key={`${index}-${part}`}
            >
              <span className={isHighlighted ? styles.highlight : undefined}>
                {part}
              </span>
            </span>
          );
        })}
      </Heading>

      <span className={styles.accentLine} data-title-rule aria-hidden="true" />

      {description && (
        <p className={styles.description} data-title-description>
          {description}
        </p>
      )}
    </div>
  );
}
