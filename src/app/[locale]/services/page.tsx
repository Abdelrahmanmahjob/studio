import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import ServicesSection from "@/features/services/components/services-section";
import type { ServiceLocale } from "@/features/services/services.data";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") return {};

  return {
    title: locale === "ar" ? "خدماتنا | كريتيف ستوديو" : "Services | Creative Studio",
    description: locale === "ar"
      ? "اكتشف خدمات التصوير والأفلام والتوجيه الإبداعي في كريتيف ستوديو."
      : "Explore photography, film, and creative direction services from Creative Studio.",
    alternates: { languages: { en: "/en/services", ar: "/ar/services" } },
  };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  setRequestLocale(locale);

  return (
    <main id="main-content">
      <ServicesSection locale={locale as ServiceLocale} headingLevel="h1" />
    </main>
  );
}
