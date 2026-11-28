import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import ProjectDetail from "@/features/works/components/project-detail";
import { PROJECTS, getProjectBySlug, type ProjectLocale } from "@/features/works/projects.data";

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "en" && locale !== "ar") return {};
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const content = project.copy[locale];
  return {
    title: content.seoTitle,
    description: content.seoDescription,
    alternates: { languages: { en: `/en/works/${slug}`, ar: `/ar/works/${slug}` } },
    robots: { index: project.status === "published", follow: true },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  setRequestLocale(locale);
  return <ProjectDetail project={project} locale={locale as ProjectLocale} />;
}
