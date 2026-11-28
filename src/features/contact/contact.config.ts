export type ContactLocale = "en" | "ar";

/** Replace these clearly marked demo values with the studio's confirmed contact details. */
export const CONTACT_CONFIG = {
  hours: {
    en: "Demo value · Add confirmed studio hours",
    ar: "قيمة تجريبية · أضف ساعات العمل المعتمدة",
  },
  location: {
    en: "Saudi Arabia · Studio address to be confirmed",
    ar: "المملكة العربية السعودية · يُضاف عنوان الاستوديو المعتمد",
  },
  email: "hello@example.com",
  phone: {
    en: "Add studio phone number",
    ar: "أضف رقم هاتف الاستوديو",
  },
  mapMarker: { x: 694, y: 356 },
} as const;
