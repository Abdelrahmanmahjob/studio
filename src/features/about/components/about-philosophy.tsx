import SectionTitle from "@/components/section-title/section-title";
import type { ABOUT_COPY } from "../about.data";
import type { ServiceLocale } from "@/features/services/services.data";
import styles from "./about-page.module.css";

type Copy = (typeof ABOUT_COPY)["en"] | (typeof ABOUT_COPY)["ar"];

export default function AboutPhilosophy({ copy, locale }: { copy: Copy; locale: ServiceLocale }) {
  const formatIndex = new Intl.NumberFormat(locale === "ar" ? "ar" : "en", { minimumIntegerDigits: 2, useGrouping: false });
  return (
    <section className={styles.philosophySection} aria-labelledby="about-philosophy-title">
      <div className={`site-container ${styles.philosophyContainer}`}>
        <SectionTitle
          id="about-philosophy-title"
          eyebrow={copy.philosophyEyebrow}
          heading={copy.philosophyHeading}
          headingLevel="h2"
          alignment="start"
        />
        <div className={styles.philosophyBody}>
          <p className={styles.philosophyLead} data-about-reveal>{copy.philosophyLead}</p>
          <ul className={styles.philosophyList}>
            {copy.philosophyNotes.map((item, index) => (
              <li className={styles.philosophyItem} data-about-reveal key={item.title}>
                <span className={styles.philosophyMarker} aria-hidden="true">{formatIndex.format(index + 1)}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
