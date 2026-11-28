"use server";

import type { ContactActionState, ContactFieldErrors } from "./contact.types";
import { INITIAL_CONTACT_ACTION_STATE } from "./contact.types";

type Locale = "en" | "ar";

const validationText = {
  en: {
    nameRequired: "Enter your name.",
    nameTooLong: "Keep your name under 100 characters.",
    emailRequired: "Enter your email address.",
    emailInvalid: "Enter a valid email address.",
    messageRequired: "Enter a message.",
    messageTooShort: "Add a little more detail (at least 10 characters).",
    messageTooLong: "Keep your message under 3,000 characters.",
  },
  ar: {
    nameRequired: "يرجى إدخال الاسم.",
    nameTooLong: "يجب ألا يتجاوز الاسم ١٠٠ حرف.",
    emailRequired: "يرجى إدخال البريد الإلكتروني.",
    emailInvalid: "يرجى إدخال بريد إلكتروني صحيح.",
    messageRequired: "يرجى كتابة رسالة.",
    messageTooShort: "أضف مزيداً من التفاصيل (١٠ أحرف على الأقل).",
    messageTooLong: "يجب ألا تتجاوز الرسالة ٣٠٠٠ حرف.",
  },
} satisfies Record<Locale, Record<string, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

function validate(formData: FormData, locale: Locale): ContactFieldErrors {
  const text = validationText[locale];
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const errors: ContactFieldErrors = {};

  if (!name) errors.name = text.nameRequired;
  else if (name.length > 100) errors.name = text.nameTooLong;

  if (!email) errors.email = text.emailRequired;
  else if (email.length > 254 || !emailPattern.test(email)) errors.email = text.emailInvalid;

  if (!message) errors.message = text.messageRequired;
  else if (message.length < 10) errors.message = text.messageTooShort;
  else if (message.length > 3000) errors.message = text.messageTooLong;

  return errors;
}

export async function submitContactMessage(
  _previousState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  if (formData.get("intent") === "reset") return INITIAL_CONTACT_ACTION_STATE;

  const locale: Locale = formData.get("locale") === "ar" ? "ar" : "en";
  const errors = validate(formData, locale);

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", fieldErrors: errors };
  }

  // Honeypot submissions are dropped without storing or logging user input.
  if (String(formData.get("website") ?? "").trim()) {
    return { status: "unavailable" };
  }

  // Delivery is intentionally unavailable until an approved provider is connected.
  return { status: "unavailable" };
}
