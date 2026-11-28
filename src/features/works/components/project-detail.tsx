import Image from "next/image";
import Link from "next/link";
import { getServiceBySlug } from "@/features/services/services.data";
import { getOrderedProjects, type Project, type ProjectLocale } from "../projects.data";
import ProjectGallery from "./project-gallery";
import ProjectDetailMotion from "./project-detail-motion";
import styles from "./project-detail.module.css";

const ui = {
  en: {
    home: "Home", works: "Selected work", placeholder: "Temporary portfolio entry", overview: "Project overview", overviewHeading: "The frame, in context",
    concept: "Creative concept", contribution: "Studio contribution", information: "Project information", category: "Category",
    services: "Services", client: "Client", year: "Year", gallery: "Visual gallery",
    galleryEmpty: "Additional approved project images can be added here. The gallery supports mixed image sizes and full-screen viewing.",
    viewImage: "View image full screen", close: "Close image", video: "Project film", story: "Project story",
    previous: "Previous project", next: "Next project", collectionStart: "Beginning of this collection", collectionEnd: "End of this collection",
  },
  ar: {
    home: "الرئيسية", works: "أعمال مختارة", placeholder: "نموذج مؤقت للمعرض", overview: "نبذة عن المشروع", overviewHeading: "الصورة ضمن سياقها",
    concept: "الفكرة الإبداعية", contribution: "مساهمة الاستوديو", information: "معلومات المشروع", category: "التصنيف",
    services: "الخدمات", client: "العميل", year: "السنة", gallery: "المعرض البصري",
    galleryEmpty: "يمكن إضافة صور المشروع المعتمدة هنا. يدعم المعرض أحجاماً متنوعة وعرض الصور بملء الشاشة.",
    viewImage: "عرض الصورة بملء الشاشة", close: "إغلاق الصورة", video: "فيلم المشروع", story: "حكاية المشروع",
    previous: "المشروع السابق", next: "المشروع التالي", collectionStart: "بداية مجموعة الأعمال", collectionEnd: "نهاية مجموعة الأعمال",
  },
};

function ProjectNavigation({ project, locale }: { project: Project; locale: ProjectLocale }) {
  const ordered = getOrderedProjects();
  const index = ordered.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? ordered[index - 1] : undefined;
  const next = index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : undefined;
  const text = ui[locale];

  return (
    <nav className={styles.projectNavigation} aria-label={locale === "ar" ? "التنقل بين المشاريع" : "Project navigation"}>
      {previous ? (
        <Link href={`/${locale}/works/${previous.slug}`} className={styles.projectNavLink}>
          <span className={styles.navDirection}>{locale === "ar" ? "→" : "←"} &nbsp; {text.previous}</span>
          <span className={styles.navTitle}>{previous.copy[locale].title}</span>
        </Link>
      ) : (
        <span className={`${styles.projectNavLink} ${styles.disabled}`} aria-disabled="true"><span className={styles.navDirection}>{text.previous}</span><span className={styles.navTitle}>{text.collectionStart}</span></span>
      )}
      {next ? (
        <Link href={`/${locale}/works/${next.slug}`} className={`${styles.projectNavLink} ${styles.next}`}>
          <span className={styles.navDirection}>{text.next} &nbsp; {locale === "ar" ? "←" : "→"}</span>
          <span className={styles.navTitle}>{next.copy[locale].title}</span>
        </Link>
      ) : (
        <span className={`${styles.projectNavLink} ${styles.next} ${styles.disabled}`} aria-disabled="true"><span className={styles.navDirection}>{text.next}</span><span className={styles.navTitle}>{text.collectionEnd}</span></span>
      )}
    </nav>
  );
}

export default function ProjectDetail({ project, locale }: { project: Project; locale: ProjectLocale }) {
  const text = ui[locale];
  const content = project.copy[locale];
  const services = project.services.map((slug) => getServiceBySlug(slug)?.copy[locale].title).filter((title) => title !== undefined);

  return (
    <main id="main-content" className={styles.page} dir={locale === "ar" ? "rtl" : "ltr"}>
      <ProjectDetailMotion>
        <div className={`site-container ${styles.container}`}>
          <nav className={styles.breadcrumb} aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}>
            <Link href={`/${locale}`}>{text.home}</Link><span aria-hidden="true">/</span><Link href={`/${locale}/works`}>{text.works}</Link><span aria-hidden="true">/</span><span aria-current="page">{content.title}</span>
          </nav>

          <header className={styles.hero} data-project-hero>
            <div className={styles.cover}>
              <Image src={project.coverImage.src} alt={project.coverImage.alt[locale]} fill preload sizes="100vw" style={{ objectPosition: project.coverImage.position ?? "center" }} />
              <span className={styles.placeholderFlag}>{text.placeholder}</span>
              <span className={styles.coverIndex}>{String(project.displayOrder).padStart(2, "0")}</span>
            </div>
            <div className={styles.heroCopy}>
              <span className={styles.category}>{content.category}</span>
              <h1 className={styles.projectTitle}>{content.title}</h1>
              <p>{content.intro}</p>
            </div>
          </header>

          <div className={styles.temporaryNote} role="note"><span aria-hidden="true">✳</span><p>{content.temporaryNotice}</p></div>

          <section className={styles.overview} data-project-section>
            <div><span className={styles.eyebrow}>{text.overview}</span><h2>{text.overviewHeading}</h2></div>
            <p>{content.overview}</p>
          </section>

          <section className={styles.information} data-project-section>
            <h2 className={styles.eyebrow}>{text.information}</h2>
            <dl>
              <div><dt>{text.category}</dt><dd>{content.category}</dd></div>
              <div><dt>{text.services}</dt><dd>{services.length ? services.join(locale === "ar" ? "، " : ", ") : "—"}</dd></div>
              {project.client && <div><dt>{text.client}</dt><dd>{project.client}</dd></div>}
              {project.year && <div><dt>{text.year}</dt><dd>{project.year}</dd></div>}
            </dl>
          </section>

          <section className={styles.editorial} data-project-section>
            <div><span className={styles.eyebrow}>{text.concept}</span><p>{content.concept}</p></div>
            <div><span className={styles.eyebrow}>{text.contribution}</span><p>{content.contribution}</p></div>
          </section>

          <ProjectGallery images={project.gallery} locale={locale} title={text.gallery} emptyMessage={text.galleryEmpty} viewLabel={text.viewImage} closeLabel={text.close} />

          {project.heroVideo && <section className={styles.videoSection} data-project-section><h2>{text.video}</h2><video controls playsInline preload="metadata" poster={project.heroVideo.poster} aria-label={content.title}><source src={project.heroVideo.src} /></video>{project.heroVideo.caption && <p>{project.heroVideo.caption[locale]}</p>}</section>}

          {project.story?.length ? <section className={styles.story} data-project-section><h2>{text.story}</h2>{project.story.map((block, index) => block.type === "paragraph" ? <p key={index}>{block.text[locale]}</p> : block.type === "pullQuote" ? <blockquote key={index}>{block.text[locale]}</blockquote> : <figure key={index}><Image src={block.image.src} alt={block.image.alt[locale]} width={block.image.width} height={block.image.height} /><figcaption>{block.image.alt[locale]}</figcaption></figure>)}</section> : null}

          <ProjectNavigation project={project} locale={locale} />
        </div>
      </ProjectDetailMotion>
    </main>
  );
}
