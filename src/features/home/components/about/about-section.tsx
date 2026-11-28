import Link from "next/link";
import SectionTitle from "@/components/section-title/section-title";
import AboutVisual from "./about-visual";
import styles from "./about-section.module.css";

type AboutSectionProps = {
  locale: string;
  copy: {
    eyebrow: string;
    heading: string;
    highlight: string;
    description: string;
    philosophy: string;
    visualAlt: string;
    visualCaption: string;
    cta: string;
    ctaLabel: string;
  };
};

export default function AboutSection({ locale, copy }: AboutSectionProps) {
  return (
    <section
      className={styles.section}
      id="about"
      aria-labelledby="about-heading"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className={`site-container ${styles.container}`}>
        <div className={styles.content}>
          <SectionTitle
            id="about-heading"
            eyebrow={copy.eyebrow}
            heading={copy.heading}
            highlightWords={[copy.highlight]}
            description={copy.description}
            headingLevel="h2"
            alignment="start"
          />

          <div className={styles.philosophy} data-about-philosophy>
            <span className={styles.philosophyRule} aria-hidden="true" />
            <p>{copy.philosophy}</p>
          </div>

          <Link
            className={styles.cta}
            href={`/${locale}/about`}
            aria-label={copy.ctaLabel}
          >
            <span>{copy.cta}</span>
            <span className={styles.ctaArrow} aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>

        <AboutVisual alt={copy.visualAlt} caption={copy.visualCaption} />
      </div>
    </section>
  );
}
