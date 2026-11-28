"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import styles from "./about-page.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutMotion({ children, locale }: { children: ReactNode; locale: "en" | "ar" }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = scope.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const heroTargets = root.querySelectorAll<HTMLElement>("[data-about-hero-reveal]");

      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(heroTargets, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 });

      gsap.utils.toArray<HTMLElement>("[data-about-reveal]", root).forEach((element) => {
        if (element.closest("[data-about-hero]")) return;
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

      const parallaxImage = root.querySelector<HTMLElement>("[data-about-parallax]");
      if (parallaxImage) {
        gsap.fromTo(
          parallaxImage,
          { yPercent: 3 },
          {
            yPercent: -3,
            ease: "none",
            scrollTrigger: {
              trigger: parallaxImage,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      }
    });

    return () => media.revert();
  }, { scope });

  return <main id="main-content" className={styles.page} ref={scope} dir={locale === "ar" ? "rtl" : "ltr"}>{children}</main>;
}
