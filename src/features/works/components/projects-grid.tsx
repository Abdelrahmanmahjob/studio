"use client";

import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import type { SyntheticEvent } from "react";
import type { ProjectLocale, ProjectImage } from "../projects.data";
import styles from "./projects-grid.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);
type ProjectCard = ReturnType<typeof import("../projects.data").getProjectCards>[number];

function CoverImage({ image, locale }: { image: ProjectImage; locale: ProjectLocale }) {
  return (
    <Image
      src={image.src}
      alt={image.alt[locale]}
      fill
      sizes="(max-width: 48rem) 100vw, (max-width: 70rem) 50vw, 55vw"
      className={styles.image}
      style={{ objectPosition: image.position ?? "center" }}
    />
  );
}

export default function ProjectsGrid({
  projects,
  locale,
  placeholderLabel,
  openLabel,
}: {
  projects: readonly ProjectCard[];
  locale: ProjectLocale;
  placeholderLabel: string;
  openLabel: string;
}) {
  const scope = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]", scope.current);
        gsap.from(cards, {
          y: 32,
          autoAlpha: 0,
          duration: 0.75,
          stagger: 0.11,
          ease: "power3.out",
          scrollTrigger: { trigger: scope.current, start: "top 82%", once: true },
        });
      });
      return () => media.revert();
    },
    { scope },
  );
  const zoomIn = contextSafe((event: SyntheticEvent<HTMLAnchorElement>) => {
    const image = event.currentTarget.querySelector("img");
    if (image) gsap.to(image, { scale: 1.045, duration: 0.75, ease: "power3.out", overwrite: "auto" });
  });
  const zoomOut = contextSafe((event: SyntheticEvent<HTMLAnchorElement>) => {
    const image = event.currentTarget.querySelector("img");
    if (image) gsap.to(image, { scale: 1, duration: 0.65, ease: "power2.out", overwrite: "auto" });
  });

  return (
    <div ref={scope} className={styles.grid}>
      {projects.map((project) => (
        <article className={styles.card} data-project-card key={project.id}>
          <Link
            className={styles.link}
            href={`/${locale}/works/${project.slug}`}
            aria-label={`${openLabel}: ${project.title}`}
            onPointerEnter={zoomIn}
            onPointerLeave={zoomOut}
            onFocus={zoomIn}
            onBlur={zoomOut}
          >
            <CoverImage image={project.coverImage} locale={locale} />
            <span className={styles.placeholderBadge}>{placeholderLabel}</span>
            <span className={styles.content}>
              <span className={styles.category}>{project.category}</span>
              <span className={styles.title}>{project.title}</span>
              <span className={styles.description}>{project.description}</span>
            </span>
            <span className={styles.open} aria-hidden="true">↗</span>
          </Link>
        </article>
      ))}
    </div>
  );
}
