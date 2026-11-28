"use client";

import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import type { ServiceLocale } from "../services.data";
import ServiceArtwork from "./service-artwork";
import styles from "./services-list-interactive.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);
type Summary = ReturnType<typeof import("../services.data").getServiceSummaries>[number];

export default function ServicesListInteractive({ locale, services, previewLabel, placeholderLabel }: { locale: ServiceLocale; services: readonly Summary[]; previewLabel: string; placeholderLabel: string }) {
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Summary | null>(null);
  const position = useRef({ x: 0, y: 0 });
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-service-row]", root.current);
      gsap.from(rows, { y: 26, autoAlpha: 0, stagger: 0.1, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 80%", once: true } });
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (!fine || !preview.current) return;
      const xTo = gsap.quickTo(preview.current, "x", { duration: 0.35, ease: "power3.out" });
      const yTo = gsap.quickTo(preview.current, "y", { duration: 0.35, ease: "power3.out" });
      const move = (event: PointerEvent) => { position.current = { x: event.clientX + 28, y: event.clientY + 24 }; xTo(Math.min(position.current.x, window.innerWidth - 330)); yTo(Math.min(position.current.y, window.innerHeight - 270)); };
      root.current?.addEventListener("pointermove", move);
      return () => root.current?.removeEventListener("pointermove", move);
    });
    return () => mm.revert();
  }, { scope: root });

  return <div className={styles.list} ref={root} onPointerLeave={() => setActive(null)}>
    {services.map((service) => <Link key={service.slug} href={`/${locale}/services/${service.slug}`} className={styles.row} data-service-row onPointerEnter={() => setActive(service)} onFocus={() => setActive(service)} onBlur={() => setActive(null)}>
      <span className={styles.index}>{service.index}</span><span className={styles.copy}><span className={styles.title}>{service.title}</span><span className={styles.description}>{service.description}</span></span><span className={styles.arrow} aria-hidden="true">↗</span>
    </Link>)}
    <div ref={preview} className={`${styles.preview} ${active ? styles.previewVisible : ""}`} aria-hidden="true">
      {active && <><ServiceArtwork media={active.media} alt={active.mediaAlt} /><span className={styles.previewLabel}>{active.media.kind === "placeholder" ? placeholderLabel : previewLabel}</span></>}
    </div>
  </div>;
}
