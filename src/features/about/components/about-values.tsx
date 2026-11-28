import SectionTitle from "@/components/section-title/section-title";
import type { ABOUT_COPY } from "../about.data";
import type { ServiceLocale } from "@/features/services/services.data";
import styles from "./about-page.module.css";

type Copy = (typeof ABOUT_COPY)["en"] | (typeof ABOUT_COPY)["ar"];

export default function AboutValues({ copy, locale }: { copy: Copy; locale: ServiceLocale }) {
  const formatIndex = new Intl.NumberFormat(locale === "ar" ? "ar" : "en", { minimumIntegerDigits: 2, useGrouping: false });
  return (
    <section className={styles.valuesSection} aria-labelledby="about-values-title">
      <div className={`site-container ${styles.valuesContainer}`}>
        <SectionTitle
          id="about-values-title"
          eyebrow={copy.valuesEyebrow}
          heading={copy.valuesHeading}
          headingLevel="h2"
          alignment="start"
        />
        <ul className={styles.valuesList}>
          {copy.values.map((value, index) => (
            <li className={styles.value} data-about-reveal key={value}>
              <span aria-hidden="true">{formatIndex.format(index + 1)}</span>
              <h3>{value}</h3>
              <i aria-hidden="true" />
            </li>
          ))}
        </ul>
        <p className={styles.valuesNote}>{copy.valuesNote}</p>
      </div>
    </section>
  );
}
