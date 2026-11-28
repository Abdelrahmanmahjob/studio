"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function GlobalClosingMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = scope.current;
    if (!root) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const ctaContainer = root.querySelector<HTMLElement>("[data-global-cta] .site-container");
      if (ctaContainer) {
        gsap.from(ctaContainer, {
          autoAlpha: 0,
          y: 26,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-global-cta]", start: "top 86%", once: true },
        });
      }

      const footerTargets = gsap.utils.toArray<HTMLElement>(
        "[data-global-footer] [data-footer-topline], [data-global-footer] [data-footer-signature], [data-global-footer] [data-footer-bottom]",
        root,
      );
      if (footerTargets.length > 0) {
        gsap.from(footerTargets, {
          autoAlpha: 0,
          y: 18,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: "[data-global-footer]", start: "top 90%", once: true },
        });
      }
    });

    return () => motion.revert();
  }, { scope });

  return <div ref={scope}>{children}</div>;
}
