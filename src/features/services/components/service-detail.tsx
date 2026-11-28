import Link from "next/link";
import SectionTitle from "@/components/section-title/section-title";
import type { ServiceLocale, ServiceDefinition } from "../services.data";
import { getRelatedProjectsForService } from "@/features/works/projects.data";
import ServiceArtwork from "./service-artwork";
import RelatedWork from "./related-work";
import ServiceDetailMotion from "./service-detail-motion";
import styles from "./service-detail.module.css";

const labels = {
  en: {
    home: "Home",
    services: "Services",
    service: "SERVICE",
    overview: "A considered approach",
    capabilities: "What we can shape",
    approach: "From brief to frame",
    work: "Related work",
    placeholderWork: "DEMO PROJECT",
    emptyTitle: "Every project begins with a conversation.",
    emptyBody: "Selected work will appear here as the studio portfolio grows.",
    cta: "Tell us about your project",
    ctaNote: "Have a visual story in mind?",
  },
  ar: {
    home: "الرئيسية",
    services: "الخدمات",
    service: "خدمة",
    overview: "رؤية مدروسة",
    capabilities: "ما يمكننا تقديمه",
    approach: "من الفكرة إلى الصورة",
    work: "أعمال ذات صلة",
    placeholderWork: "مشروع تجريبي",
    emptyTitle: "تبدأ كل حكاية بمحادثة.",
    emptyBody: "ستظهر هنا نماذج مختارة من الأعمال عند توفرها.",
    cta: "أخبرنا عن مشروعك",
    ctaNote: "هل لديك حكاية بصرية؟",
  },
};

export default function ServiceDetail({
  service,
  locale,
}: {
  service: ServiceDefinition;
  locale: ServiceLocale;
}) {
  const t = labels[locale];
  const content = service.copy[locale];
  return (
    <main
      id="main-content"
      className={styles.page}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <ServiceDetailMotion>
        <div className={`site-container ${styles.container}`}>
          <nav
            className={styles.breadcrumb}
            aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}
          >
            <Link href={`/${locale}`}>{t.home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/${locale}/services`}>{t.services}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{content.title}</span>
          </nav>
          <div className={styles.hero} data-detail-hero>
            <div className={styles.heroText}>
              <span className={styles.kicker}>
                {service.index[locale]} &nbsp;·&nbsp; {t.service}
              </span>
              <SectionTitle
                heading={content.title}
                headingLevel="h1"
                alignment="start"
                description={content.intro}
              />
              <p className={styles.short}>{content.shortDescription}</p>
            </div>
            <figure className={styles.heroMedia}>
              <ServiceArtwork media={service.media} alt={content.mediaAlt} />
              <figcaption>{content.mediaCaption}</figcaption>
            </figure>
          </div>
          <section className={styles.split} data-detail-section>
            <div>
              <span className={styles.eyebrow}>{t.overview}</span>
              <h2>{content.title}</h2>
            </div>
            <p>{content.overview}</p>
          </section>
          <section className={styles.capabilities} data-detail-section>
            <span className={styles.eyebrow}>{t.capabilities}</span>
            <ul>
              {content.capabilities.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className={styles.approach} data-detail-section>
            <div className={styles.approachIntro}>
              <span className={styles.eyebrow}>{t.approach}</span>
              <p>{content.approachIntro}</p>
            </div>
            <ol>
              {content.approachSteps.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </section>
          <RelatedWork
            title={t.work}
            emptyTitle={t.emptyTitle}
            emptyBody={t.emptyBody}
            placeholderLabel={t.placeholderWork}
            projects={getRelatedProjectsForService(service.slug, locale)}
          />
        </div>
      </ServiceDetailMotion>
    </main>
  );
}
