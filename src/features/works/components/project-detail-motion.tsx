"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ProjectDetailMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-project-hero]", { autoAlpha: 0, y: 25, duration: 0.85, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>("[data-project-section]", scope.current).forEach((section) => {
        gsap.from(section, { autoAlpha: 0, y: 30, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 86%", once: true } });
      });
    });
    return () => media.revert();
  }, { scope });
  return <div ref={scope}>{children}</div>;
}
