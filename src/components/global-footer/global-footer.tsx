import Image from "next/image";
import Link from "next/link";
import { SERVICES, type ServiceLocale } from "@/features/services/services.data";
import styles from "./global-footer.module.css";

const labels = {
  en: {
    description: "Photography and film shaped around light, movement, and the stories worth sharing.",
    navigation: "Explore",
    services: "Creative services",
    contact: "Start a conversation",
    contactLink: "Tell us about your project",
    social: "Social channels",
    instagram: "Instagram",
    facebook: "Facebook",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    location: "Saudi Arabia",
    home: "Home",
    about: "About",
    servicesLink: "Services",
    work: "Works",
    contactLinkNav: "Contact",
    copyright: "All rights reserved.",
    brand: "Creative Studio",
  },
  ar: {
    description: "تصوير وأفلام تصوغها الرؤية والضوء والحكايات التي تستحق المشاركة.",
    navigation: "استكشف",
    services: "خدمات إبداعية",
    contact: "لنبدأ حواراً",
    contactLink: "أخبرنا عن مشروعك",
    social: "منصات التواصل",
    instagram: "إنستغرام",
    facebook: "فيسبوك",
    linkedin: "لينكدإن",
    youtube: "يوتيوب",
    location: "المملكة العربية السعودية",
    home: "الرئيسية",
    about: "من نحن",
    servicesLink: "الخدمات",
    work: "أعمالنا",
    contactLinkNav: "تواصل معنا",
    copyright: "جميع الحقوق محفوظة.",
    brand: "كريتيف ستوديو",
  },
} satisfies Record<ServiceLocale, Record<string, string>>;

export default function GlobalFooter({ locale }: { locale: ServiceLocale }) {
  const text = labels[locale];
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} data-global-footer dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={`site-container ${styles.container}`}>
        <div className={styles.topline} data-footer-topline>
          <div className={styles.brandBlock}>
            <Link className={styles.brand} href={`/${locale}`} aria-label={text.brand}>
              <Image src="/brand.webp" alt="" width={3840} height={2895} />
              <span>Creative<br />Studio</span>
            </Link>
            <p>{text.description}</p>
            <div className={styles.signature} data-footer-signature aria-hidden="true">CREATIVE STUDIO</div>
          </div>

          <nav className={styles.column} aria-label={text.navigation}>
            <h2>{text.navigation}</h2>
            <Link href={`/${locale}`}>{text.home}</Link>
            <Link href={`/${locale}#about`}>{text.about}</Link>
            <Link href={`/${locale}/services`}>{text.servicesLink}</Link>
            <Link href={`/${locale}/works`}>{text.work}</Link>
            <Link href={`/${locale}/contact`}>{text.contactLinkNav}</Link>
          </nav>

          <nav className={`${styles.column} ${styles.serviceColumn}`} aria-label={text.services}>
            <h2>{text.services}</h2>
            {SERVICES.map((service) => (
              <Link href={`/${locale}/services/${service.slug}`} key={service.slug}>
                {service.copy[locale].title}
              </Link>
            ))}
          </nav>

          <div className={styles.column}>
            <h2>{text.contact}</h2>
            <Link className={styles.contactLink} href={`/${locale}/contact`}>
              {text.contactLink}<span aria-hidden="true">↗</span>
            </Link>
            <div className={styles.locationBlock}>
              <p className={styles.location}>{text.location}</p>
            </div>
          </div>
        </div>

        <div className={styles.bottom} data-footer-bottom>
          <div className={styles.social}>
            <span className={styles.socialLabel}>{text.social}</span>
            <nav className={styles.socialLinks} aria-label={text.social}>
              <a href="#" aria-label={text.instagram}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle className={styles.socialDot} cx="17.7" cy="6.8" r="1" /></svg>
              </a>
              <a href="#" aria-label={text.facebook}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path className={styles.facebookMark} d="M14.1 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.6v1.9H7.5v3.2h2.9V21h3.7Z" /></svg>
              </a>
              <a href="#" aria-label={text.linkedin}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path className={styles.linkedinMark} d="M5.4 8.7H2.3V21h3.1V8.7ZM3.9 3a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM21.7 13.9c0-3.7-2-5.4-4.6-5.4-2.1 0-3.1 1.2-3.6 2.1V8.7h-3.1V21h3.1v-6.1c0-1.6.3-3.2 2.3-3.2s2 1.9 2 3.3V21h3.2l.7-7.1Z" /></svg>
              </a>
              <a href="#" aria-label={text.youtube}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.2 7.1a2.5 2.5 0 0 0-1.8-1.8C17.8 4.9 12 4.9 12 4.9s-5.8 0-7.4.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2.4 12a26 26 0 0 0 .4 4.9 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.4.4 7.4.4s5.8 0 7.4-.4a2.5 2.5 0 0 0 1.8-1.8 26 26 0 0 0 .4-4.9 26 26 0 0 0-.4-4.9Z" /><path className={styles.playMark} d="m10 15.5 5.2-3.5L10 8.5v7Z" /></svg>
              </a>
            </nav>
          </div>
          <p className={styles.copyright}>© {year} {text.brand}. {text.copyright}</p>
          <Link className={styles.language} href={`/${locale === "en" ? "ar" : "en"}`} lang={locale === "en" ? "ar" : "en"} hrefLang={locale === "en" ? "ar" : "en"}>
            {locale === "en" ? "العربية" : "English"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
