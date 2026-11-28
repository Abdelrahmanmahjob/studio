import SectionTitle from "@/components/section-title/section-title";
import ProjectsGrid from "./projects-grid";
import { getProjectCards, type ProjectLocale } from "../projects.data";
import styles from "./works-section.module.css";

const content = {
  en: {
    eyebrow: "04 / SELECTED WORK",
    heading: "A COLLECTION OF STORIES WE BROUGHT TO LIFE.",
    description: "Explore our creative journey through photography, films, campaigns, and visual experiences.",
    placeholder: "TEMPORARY PORTFOLIO ENTRY",
    open: "Open project",
  },
  ar: {
    eyebrow: "٠٤ / أعمال مختارة",
    heading: "حكايات صغناها بالصورة والحركة.",
    description: "اكتشفوا عوالمنا الإبداعية عبر التصوير والأفلام والحملات والتجارب البصرية.",
    placeholder: "نموذج مؤقت للمعرض",
    open: "استكشف المشروع",
  },
} satisfies Record<ProjectLocale, Record<string, string>>;

export default function WorksSection({ locale }: { locale: ProjectLocale }) {
  const text = content[locale];
  return (
    <section id="work" className={styles.section} aria-labelledby="works-heading" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={`site-container ${styles.container}`}>
        <SectionTitle
          id="works-heading"
          eyebrow={text.eyebrow}
          heading={text.heading}
          description={text.description}
          headingLevel="h2"
          alignment="start"
        />
        <ProjectsGrid projects={getProjectCards(locale)} locale={locale} placeholderLabel={text.placeholder} openLabel={text.open} />
      </div>
    </section>
  );
}
