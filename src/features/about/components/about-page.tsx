import type { ServiceLocale } from "@/features/services/services.data";
import { ABOUT_COPY, getAboutCapabilities, getAboutProjects } from "../about.data";
import AboutCapabilities from "./about-capabilities";
import AboutGallery from "./about-gallery";
import AboutHero from "./about-hero";
import AboutMotion from "./about-motion";
import AboutPhilosophy from "./about-philosophy";
import AboutProcess from "./about-process";
import AboutStory from "./about-story";
import AboutValues from "./about-values";

export default function AboutPage({ locale }: { locale: ServiceLocale }) {
  const copy = ABOUT_COPY[locale];
  const projects = getAboutProjects(locale);

  return (
    <AboutMotion locale={locale}>
      <AboutHero copy={copy} project={projects[0]} locale={locale} />
      <AboutStory copy={copy} />
      <AboutPhilosophy copy={copy} locale={locale} />
      <AboutValues copy={copy} locale={locale} />
      <AboutProcess copy={copy} locale={locale} />
      <AboutCapabilities copy={copy} locale={locale} capabilities={getAboutCapabilities(locale)} />
      <AboutGallery copy={copy} locale={locale} projects={projects} />
    </AboutMotion>
  );
}
