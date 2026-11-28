import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/section-title/section-title";
import type { ABOUT_COPY, getAboutProjects } from "../about.data";
import type { ServiceLocale } from "@/features/services/services.data";
import styles from "./about-page.module.css";

type Copy = (typeof ABOUT_COPY)["en"] | (typeof ABOUT_COPY)["ar"];
type Project = ReturnType<typeof getAboutProjects>[number];

export default function AboutGallery({
  copy,
  locale,
  projects,
}: {
  copy: Copy;
  locale: ServiceLocale;
  projects: Project[];
}) {
  return (
    <section className={styles.gallerySection} aria-labelledby="about-gallery-title">
      <div className={`site-container ${styles.galleryContainer}`}>
        <header className={styles.galleryHeader} data-about-reveal>
          <SectionTitle
            id="about-gallery-title"
            eyebrow={copy.galleryEyebrow}
            heading={copy.galleryHeading}
            description={copy.galleryDescription}
            headingLevel="h2"
            alignment="start"
          />
        </header>
        <div className={styles.galleryGrid}>
          {projects.map((project, index) => (
            <article
              className={`${styles.project} ${styles[`project${index + 1}`]}`}
              data-about-reveal
              key={project.slug}
            >
              <Link
                className={styles.projectLink}
                href={`/${locale}/works/${project.slug}`}
                aria-label={`${copy.galleryOpen}: ${project.title}`}
              >
                <Image
                  src={project.image.src}
                  alt={project.image.alt[locale]}
                  fill
                  sizes="(max-width: 48rem) 100vw, (max-width: 70rem) 50vw, 60vw"
                  className={styles.projectImage}
                  style={{ objectPosition: project.image.position ?? "center" }}
                />
                {project.isDemo && <span className={styles.projectBadge}>{copy.demoLabel}</span>}
                <span className={styles.projectCaption}>
                  <span><small>{project.category}</small><strong>{project.title}</strong></span>
                  <span className={styles.projectArrow} aria-hidden="true">↗</span>
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
