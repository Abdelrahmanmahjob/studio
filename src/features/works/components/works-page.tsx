import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import SectionTitle from "@/components/section-title/section-title";
import WorksPortfolioGrid from "./works-portfolio-grid";
import { getProjectCards, type ProjectLocale } from "../projects.data";
import styles from "./works-page.module.css";

const content = {
  en: {
    eyebrow: "THE PORTFOLIO / CREATIVE STUDIO",
    heading: "Stories, framed with intention.",
    description: "A selection of visual ideas shaped through photography, film, and considered creative direction.",
    all: "All work",
    empty: "The next story is waiting to be made.",
    emptyDescription: "There are no projects in this collection yet. Explore all work to see the studio’s current portfolio.",
    open: "View project",
    placeholder: "DEMO PROJECT",
    oneProject: "project",
    manyProjects: "projects",
  },
  ar: {
    eyebrow: "المعرض / كريتيف ستوديو",
    heading: "حكاياتٌ تُصاغ برؤية.",
    description: "مختارات من الأفكار البصرية التي نصوغها عبر التصوير والأفلام والتوجيه الإبداعي المدروس.",
    all: "كل الأعمال",
    empty: "الحكاية القادمة تنتظر أن تُروى.",
    emptyDescription: "لا توجد مشاريع في هذه المجموعة بعد. استعرض كل الأعمال للاطلاع على معرض الاستوديو الحالي.",
    open: "عرض المشروع",
    placeholder: "مشروع تجريبي",
    oneProject: "مشروع",
    manyProjects: "مشاريع",
  },
} satisfies Record<ProjectLocale, Record<string, string>>;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") return {};
  const text = content[locale];

  return {
    title: locale === "ar" ? "أعمالنا | كريتيف ستوديو" : "Selected Work | Creative Studio",
    description: text.description,
    alternates: { languages: { en: "/en/works", ar: "/ar/works" } },
  };
}

export default async function WorksPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  setRequestLocale(locale);

  const text = content[locale];

  return (
    <main id="main-content" className={styles.page} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={`site-container ${styles.container}`}>
        <header className={styles.header}>
          <SectionTitle
            id="works-page-heading"
            eyebrow={text.eyebrow}
            heading={text.heading}
            description={text.description}
            headingLevel="h1"
            alignment="start"
          />
        </header>
        <WorksPortfolioGrid
          projects={getProjectCards(locale)}
          locale={locale}
          labels={{
            all: text.all,
            empty: text.empty,
            emptyDescription: text.emptyDescription,
            open: text.open,
            placeholder: text.placeholder,
            oneProject: text.oneProject,
            manyProjects: text.manyProjects,
          }}
        />
      </div>
    </main>
  );
}
