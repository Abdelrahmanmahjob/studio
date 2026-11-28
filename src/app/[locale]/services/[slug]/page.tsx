import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import ServiceDetail from "@/features/services/components/service-detail";
import { SERVICES, getServiceBySlug, type ServiceLocale } from "@/features/services/services.data";

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "en" && locale !== "ar") return {};
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const content = service.copy[locale];
  return { title: content.seoTitle, description: content.seoDescription, alternates: { languages: { en: `/en/services/${slug}`, ar: `/ar/services/${slug}` } } };
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  setRequestLocale(locale);
  return <ServiceDetail service={service} locale={locale as ServiceLocale} />;
}
