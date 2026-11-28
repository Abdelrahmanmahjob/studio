import SectionTitle from "@/components/section-title/section-title";
import type { ABOUT_COPY } from "../about.data";
import type { ServiceLocale } from "@/features/services/services.data";
import styles from "./about-page.module.css";

type Copy = (typeof ABOUT_COPY)["en"] | (typeof ABOUT_COPY)["ar"];

export default function AboutProcess({ copy, locale }: { copy: Copy; locale: ServiceLocale }) {
  const formatIndex = new Intl.NumberFormat(locale === "ar" ? "ar" : "en", { minimumIntegerDigits: 2, useGrouping: false });
  return (
    <section className={styles.processSection} aria-labelledby="about-process-title">
      <div className={`site-container ${styles.processContainer}`}>
        <header className={styles.processHeader} data-about-reveal>
          <SectionTitle
            id="about-process-title"
            eyebrow={copy.processEyebrow}
            heading={copy.processHeading}
            description={copy.processDescription}
            headingLevel="h2"
            alignment="start"
          />
        </header>
        <ol className={styles.processList}>
          {copy.process.map((step, index) => (
            <li className={styles.processStep} data-about-reveal key={step.title}>
              <span className={styles.processIndex} aria-hidden="true">{formatIndex.format(index + 1)}</span>
              <span className={styles.processNode} aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
