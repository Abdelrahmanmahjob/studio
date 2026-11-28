import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import AboutPage from "@/features/about/components/about-page";
import { ABOUT_COPY } from "@/features/about/about.data";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") return {};
  const copy = ABOUT_COPY[locale];

  return {
    title: copy.metadataTitle,
    description: copy.metadataDescription,
    alternates: { languages: { en: "/en/about", ar: "/ar/about" } },
  };
}

export default async function AboutRoute({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  setRequestLocale(locale);

  return <AboutPage locale={locale} />;
}
