import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ContactPage from "@/features/contact/components/contact-page";
import type { ContactCopy } from "@/features/contact/components/contact.types";
import type { ContactLocale } from "@/features/contact/contact.config";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") return {};
  const t = await getTranslations({ locale, namespace: "contact" });

  return {
    title: t("metadataTitle"),
    description: t("metadataDescription"),
    alternates: { languages: { en: "/en/contact", ar: "/ar/contact" } },
  };
}

export default async function ContactRoute({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });
  const copy: ContactCopy = {
    metadataTitle: t("metadataTitle"),
    metadataDescription: t("metadataDescription"),
    eyebrow: t("eyebrow"),
    heading: t("heading"),
    formTitle: t("formTitle"),
    intro: t("intro"),
    studioHours: t("studioHours"),
    location: t("location"),
    contactDetails: t("contactDetails"),
    phone: t("phone"),
    demoNotice: t("demoNotice"),
    copyEmail: t("copyEmail"),
    copyPhone: t("copyPhone"),
    copied: t("copied"),
    copyFailed: t("copyFailed"),
    name: t("name"),
    email: t("email"),
    message: t("message"),
    namePlaceholder: t("namePlaceholder"),
    emailPlaceholder: t("emailPlaceholder"),
    messagePlaceholder: t("messagePlaceholder"),
    submit: t("submit"),
    sending: t("sending"),
    success: t("success"),
    unavailable: t("unavailable"),
    genericError: t("genericError"),
    nameRequired: t("nameRequired"),
    nameTooLong: t("nameTooLong"),
    emailRequired: t("emailRequired"),
    emailInvalid: t("emailInvalid"),
    messageRequired: t("messageRequired"),
    messageTooShort: t("messageTooShort"),
    messageTooLong: t("messageTooLong"),
    focusForm: t("focusForm"),
    sendAnother: t("sendAnother"),
    mapDescription: t("mapDescription"),
  };

  return <ContactPage locale={locale as ContactLocale} copy={copy} />;
}
