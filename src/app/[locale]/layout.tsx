import type { Metadata } from "next";
import type { ReactNode } from "react";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { arabicFont, englishFont } from "@/lib/fonts";
import SiteHeader from "@/components/site-header";
import GlobalCTA from "@/components/global-cta/global-cta";
import GlobalFooter from "@/components/global-footer/global-footer";
import GlobalClosingMotion from "@/components/global-closing-motion";
import "../globals.css";

type LocaleLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Pick<LocaleLayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={direction}
      data-scroll-behavior="smooth"
      className={`${arabicFont.variable} ${englishFont.variable}`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          <SiteHeader />
          {children}
          <GlobalClosingMotion>
            <GlobalCTA locale={locale} />
            <GlobalFooter locale={locale} />
          </GlobalClosingMotion>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
