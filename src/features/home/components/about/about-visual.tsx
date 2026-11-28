"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import Image from "next/image";
import styles from "./about-section.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type AboutVisualProps = {
  alt: string;
  caption: string;
};

export default function AboutVisual({ alt, caption }: AboutVisualProps) {
  const figureRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const figure = figureRef.current;
      if (!figure) return;

      const motionQuery = gsap.matchMedia();
      motionQuery.add("(prefers-reduced-motion: no-preference)", () => {
        const shell = figure.querySelector<HTMLElement>("[data-visual-shell]");
        const image = figure.querySelector<HTMLImageElement>(
          "[data-visual-image]",
        );
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: figure,
            start: "top 82%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });

        timeline.fromTo(
          shell,
          { autoAlpha: 0, y: 32, scale: 0.985 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.9 },
        );

        if (image) {
          timeline.fromTo(
            image,
            { autoAlpha: 0.55, scale: 1.04 },
            { autoAlpha: 1, scale: 1, duration: 1.1, ease: "power2.out" },
            "-=0.55",
          );
        }
      });

      return () => motionQuery.revert();
    },
    { scope: figureRef },
  );

  return (
    <figure className={styles.visual} ref={figureRef}>
      <div className={styles.visualShell} data-visual-shell>
        <Image
          className={styles.visualImage}
          data-visual-image
          src="/images/about-us.webp"
          alt={alt}
          width={720}
          height={669}
          sizes="(max-width: 48rem) 100vw, 50vw"
          draggable={false}
        />
      </div>
      <figcaption className={styles.visualCaption}>{caption}</figcaption>
    </figure>
  );
}
