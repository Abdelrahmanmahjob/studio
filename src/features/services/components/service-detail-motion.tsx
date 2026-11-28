"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);
export default function ServiceDetailMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-detail-hero]", { autoAlpha: 0, y: 24, duration: 0.8, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>("[data-detail-section]", scope.current).forEach((section) => gsap.from(section, { autoAlpha: 0, y: 28, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 86%", once: true } }));
    });
    return () => mm.revert();
  }, { scope });
  return <div ref={scope}>{children}</div>;
}
