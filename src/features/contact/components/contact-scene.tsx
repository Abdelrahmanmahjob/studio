"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import type { ContactLocale } from "../contact.config";
import ContactMapBackground from "./contact-map-background";
import styles from "./contact-page.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ContactScene({
  locale,
  description,
  children,
}: {
  locale: ContactLocale;
  description: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const element = root.current;
    if (!element) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lines = gsap.utils.toArray<SVGPathElement>("[data-map-line]", element);
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: element, start: "top 82%", once: true },
      });

      lines.forEach((line, index) => {
        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        timeline.to(line, { strokeDashoffset: 0, duration: 0.48 }, index < 4 ? 0 : 0.08);
      });

      const vignette = element.querySelector<HTMLElement>("[data-map-vignette]");
      const marker = element.querySelector<SVGGElement>("[data-map-marker]");
      const pulse = element.querySelector<SVGCircleElement>("[data-map-pulse]");
      const heading = element.querySelector<HTMLElement>("[data-contact-heading]");
      const accent = element.querySelector<HTMLElement>("[data-contact-accent]");
      const info = gsap.utils.toArray<HTMLElement>("[data-contact-info]", element);
      const card = element.querySelector<HTMLElement>("[data-contact-card]");
      const formTitle = element.querySelector<HTMLElement>("[data-contact-form-title]");
      const fields = gsap.utils.toArray<HTMLElement>("[data-contact-field], [data-contact-submit]", element);
      const corners = gsap.utils.toArray<HTMLElement>("[data-contact-corner]", element);

      if (vignette) timeline.fromTo(vignette, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.42 }, 0.12);
      if (marker) timeline.fromTo(marker, { autoAlpha: 0, scale: 0.72 }, { autoAlpha: 1, scale: 1, duration: 0.32 }, 0.44);
      if (pulse) timeline.fromTo(pulse, { autoAlpha: 0.55, scale: 0.72 }, { autoAlpha: 0, scale: 1.8, duration: 0.55, ease: "power2.out" }, 0.56);
      if (heading) timeline.fromTo(heading, { yPercent: 110 }, { yPercent: 0, duration: 0.48 }, 0.48);
      if (accent) timeline.fromTo(accent, { scaleX: 0 }, { scaleX: 1, duration: 0.38, ease: "power2.inOut" }, 0.86);
      if (info.length > 0) timeline.fromTo(info, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.1 }, 0.78);
      if (card) timeline.fromTo(card, { autoAlpha: 0, y: 22, scale: 0.99 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5 }, 0.76);
      if (corners.length > 0) {
        timeline.fromTo(corners, {
          autoAlpha: 0,
          x: (index) => {
            const isInlineStart = index === 0 || index === 2;
            const physicalLeft = locale === "en" ? isInlineStart : !isInlineStart;
            return physicalLeft ? -18 : 18;
          },
          y: (index) => index < 2 ? -18 : 18,
        }, { autoAlpha: 1, x: 0, y: 0, duration: 0.38, stagger: 0.04 }, 1.06);
      }
      if (formTitle) timeline.fromTo(formTitle, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.32 }, 1.18);
      if (fields.length > 0) timeline.fromTo(fields, { autoAlpha: 0, y: 9 }, { autoAlpha: 1, y: 0, duration: 0.28, stagger: 0.08 }, 1.36);

      const map = element.querySelector<HTMLElement>("[data-map-background]");
      if (map) {
        gsap.to(map, {
          yPercent: -3,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.7 },
        });
      }
    });

    return () => media.revert();
  }, { scope: root });

  return (
    <main id="main-content" className={styles.page} dir={locale === "ar" ? "rtl" : "ltr"}>
      <section
        className={styles.scene}
        ref={root}
        aria-labelledby="contact-heading"
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <ContactMapBackground description={description} />
        <div className={`site-container ${styles.layout}`}>{children}</div>
      </section>
    </main>
  );
}
