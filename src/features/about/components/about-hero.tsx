import Image from "next/image";
import type { ABOUT_COPY, getAboutProjects } from "../about.data";
import type { ServiceLocale } from "@/features/services/services.data";
import styles from "./about-page.module.css";

type Copy = (typeof ABOUT_COPY)["en"] | (typeof ABOUT_COPY)["ar"];
type Project = ReturnType<typeof getAboutProjects>[number];

export default function AboutHero({
  copy,
  project,
  locale,
}: {
  copy: Copy;
  project: Project;
  locale: ServiceLocale;
}) {
  return (
    <section
      className={styles.hero}
      aria-labelledby="about-page-title"
      data-about-hero
    >
      <div className={`site-container ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <p className={styles.heroEyebrow} data-about-hero-reveal>
            {copy.heroEyebrow}
          </p>
          <h1
            className={styles.heroHeading}
            id="about-page-title"
            data-about-hero-reveal
          >
            {copy.heroHeading}
          </h1>
          <p className={styles.heroDescription} data-about-hero-reveal>
            {copy.heroDescription}
          </p>
          <span
            className={styles.heroRule}
            aria-hidden="true"
            data-about-hero-reveal
          />
        </div>

        <figure className={styles.heroFigure} data-about-hero-reveal>
          <div className={styles.heroImageFrame} data-about-parallax>
            <Image
              src={"/images/about-us.webp"}
              alt={project.image.alt[locale]}
              fill
              priority
              sizes="(max-width: 48rem) 100vw, 55vw"
              className={styles.heroImage}
              style={{ objectPosition: project.image.position ?? "center" }}
            />
            {project.isDemo && (
              <span className={styles.heroDemoBadge}>{copy.demoLabel}</span>
            )}
            <span className={styles.heroFrameMark} aria-hidden="true" />
            <span className={styles.heroImageIndex} aria-hidden="true">
              {copy.heroImageIndex}
            </span>
          </div>
          <figcaption className={styles.heroCaption}>
            <span>{copy.heroImageCaption}</span>
            <span>{project.category}</span>
          </figcaption>
        </figure>
      </div>
      <div className={styles.heroAperture} aria-hidden="true">
        <Image
          src="/images/about-lens-study.png"
          alt=""
          fill
          sizes="(max-width: 48rem) 75vw, 36vw"
        />
      </div>
    </section>
  );
}
