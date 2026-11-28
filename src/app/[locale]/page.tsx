import Hero from "@/features/home/components/hero/hero";
import AboutSection from "@/features/home/components/about/about-section";
import ServicesSection from "@/features/services/components/services-section";
import WorksSection from "@/features/works/components/works-section";
import FaqSection from "@/features/home/components/faq/faq-section";
import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <main id="main-content">
      <Hero />
      <AboutSection
        locale={locale}
        copy={{
          eyebrow: t("eyebrow"),
          heading: t("heading"),
          highlight: t("highlight"),
          description: t("description"),
          philosophy: t("philosophy"),
          visualAlt: t("visualAlt"),
          visualCaption: t("visualCaption"),
          cta: t("cta"),
          ctaLabel: t("ctaLabel"),
        }}
      />
      <ServicesSection locale={locale as "en" | "ar"} />
      <WorksSection locale={locale as "en" | "ar"} />
      <FaqSection locale={locale as "en" | "ar"} />
    </main>
  );
}
