import SectionTitle from "@/components/section-title/section-title";
import type { ServiceLocale } from "../services.data";
import { getServiceSummaries } from "../services.data";
import ServicesListInteractive from "./services-list-interactive";
import styles from "./services-section.module.css";

const copy = {
  en: { eyebrow: "WHAT WE DO", heading: "CREATIVITY HAS NO SINGLE FRAME.", highlight: "FRAME.", description: "From a still image to a moving story, we shape every production around a clear creative point of view.", preview: "VIEW ↗", placeholder: "VISUAL PLACEHOLDER" },
  ar: { eyebrow: "ماذا نقدم", heading: "للإبداع أكثر من إطار.", highlight: "إطار.", description: "من الصورة الثابتة إلى الحكاية المتحركة، نصوغ كل إنتاج برؤية إبداعية واضحة.", preview: "استكشف ↗", placeholder: "تصوّر بصري مؤقت" },
} satisfies Record<ServiceLocale, Record<string, string>>;

export default function ServicesSection({
  locale,
  headingLevel = "h2",
}: {
  locale: ServiceLocale;
  headingLevel?: "h1" | "h2";
}) {
  const text = copy[locale];
  return <section id="services" className={styles.section} aria-labelledby="services-heading" dir={locale === "ar" ? "rtl" : "ltr"}>
    <div className={`site-container ${styles.container}`}>
      <SectionTitle id="services-heading" sectionNumber={locale === "ar" ? "٠٣" : "03"} eyebrow={text.eyebrow} heading={text.heading} highlightWords={[text.highlight]} description={text.description} headingLevel={headingLevel} />
      <ServicesListInteractive locale={locale} services={getServiceSummaries(locale)} previewLabel={text.preview} placeholderLabel={text.placeholder} />
    </div>
  </section>;
}
