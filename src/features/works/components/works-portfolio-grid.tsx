"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectLocale } from "../projects.data";
import styles from "./works-portfolio-grid.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type PortfolioProject = ReturnType<typeof import("../projects.data").getProjectCards>[number];
type Labels = {
  all: string;
  empty: string;
  emptyDescription: string;
  open: string;
  placeholder: string;
  oneProject: string;
  manyProjects: string;
};

function PortfolioCard({
  project,
  locale,
  labels,
  hasInteracted,
  prefersReducedMotion,
}: {
  project: PortfolioProject;
  locale: ProjectLocale;
  labels: Labels;
  hasInteracted: boolean;
  prefersReducedMotion: boolean;
}) {
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mediaQuery = gsap.matchMedia();
    mediaQuery.add("(prefers-reduced-motion: no-preference)", () => {
      if (!mediaRef.current) return;
      gsap.fromTo(
        mediaRef.current,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: mediaRef.current, start: "top 88%", once: true },
        },
      );
    });

    return () => mediaQuery.revert();
  }, { scope: mediaRef });

  const year = project.year ? new Intl.NumberFormat(locale, { useGrouping: false }).format(project.year) : undefined;

  return (
    <motion.article
      className={styles.card}
      layout
      initial={hasInteracted ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      exit={{ opacity: prefersReducedMotion ? 1 : 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.3,
        ease: "easeOut",
        layout: { duration: prefersReducedMotion ? 0 : 0.38, ease: "easeInOut" },
      }}
    >
      <Link
        className={styles.projectLink}
        href={`/${locale}/works/${project.slug}`}
        aria-label={`${labels.open}: ${project.title}`}
      >
        <div className={styles.media} ref={mediaRef}>
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt[locale]}
            fill
            sizes="(max-width: 38rem) 100vw, (max-width: 64rem) 50vw, 33vw"
            className={styles.image}
            style={{ objectPosition: project.coverImage.position ?? "center" }}
          />
          {project.placeholder && <span className={styles.placeholder}>{labels.placeholder}</span>}
          <span className={styles.openMark} aria-hidden="true">↗</span>
        </div>
        <div className={styles.projectInfo}>
          <h2 className={styles.projectTitle}>{project.title}</h2>
          <div className={styles.metadata}>
            <span>{project.category}</span>
            {year && <time dateTime={String(project.year)}>{year}</time>}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function WorksPortfolioGrid({
  projects,
  locale,
  labels,
}: {
  projects: readonly PortfolioProject[];
  locale: ProjectLocale;
  labels: Labels;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    }
    return [...counts].map(([name, count]) => ({ name, count }));
  }, [projects]);
  const numberFormat = useMemo(
    () => new Intl.NumberFormat(locale, { minimumIntegerDigits: 2, useGrouping: false }),
    [locale],
  );

  useEffect(() => {
    const syncFromUrl = () => {
      const requested = new URLSearchParams(window.location.search).get("category");
      setActiveCategory(categories.some(({ name }) => name === requested) ? requested : null);
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [categories]);

  const selectCategory = (category: string | null) => {
    setActiveCategory(category);
    setHasInteracted(true);
    const url = new URL(window.location.href);
    if (category) url.searchParams.set("category", category);
    else url.searchParams.delete("category");
    window.history.pushState(window.history.state, "", url);
  };

  const filteredProjects = activeCategory
    ? projects.filter((project) => project.category === activeCategory)
    : projects;
  const resultCount = numberFormat.format(filteredProjects.length);
  const resultLabel = locale === "ar"
    ? `عرض ${resultCount} من الأعمال`
    : `${resultCount} ${filteredProjects.length === 1 ? labels.oneProject : labels.manyProjects}`;

  return (
    <section className={styles.portfolio} aria-label={locale === "ar" ? "معرض المشاريع" : "Project portfolio"}>
      <nav className={styles.filters} aria-label={locale === "ar" ? "تصفية حسب التصنيف" : "Filter projects by category"}>
        <button
          className={styles.filter}
          type="button"
          aria-pressed={activeCategory === null}
          onClick={() => selectCategory(null)}
        >
          {activeCategory === null && <motion.span className={styles.activeIndicator} layoutId="works-active-filter" transition={{ duration: prefersReducedMotion ? 0 : 0.28 }} aria-hidden="true" />}
          <span>{labels.all}</span><span className={styles.filterCount}>{numberFormat.format(projects.length)}</span>
        </button>
        {categories.map(({ name, count }) => (
          <button
            className={styles.filter}
            type="button"
            aria-pressed={activeCategory === name}
            onClick={() => selectCategory(name)}
            key={name}
          >
            {activeCategory === name && <motion.span className={styles.activeIndicator} layoutId="works-active-filter" transition={{ duration: prefersReducedMotion ? 0 : 0.28 }} aria-hidden="true" />}
            <span>{name}</span><span className={styles.filterCount}>{numberFormat.format(count)}</span>
          </button>
        ))}
      </nav>

      <p className={styles.resultCount} role="status" aria-live="polite">{resultLabel}</p>

      {filteredProjects.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIndex} aria-hidden="true">—</span>
          <div><h2>{labels.empty}</h2><p>{labels.emptyDescription}</p></div>
        </div>
      ) : (
        <div className={styles.grid}>
          <AnimatePresence initial={false} mode="popLayout">
            {filteredProjects.map((project) => (
              <PortfolioCard
                project={project}
                locale={locale}
                labels={labels}
                hasInteracted={hasInteracted && !prefersReducedMotion}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
                key={project.id}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
