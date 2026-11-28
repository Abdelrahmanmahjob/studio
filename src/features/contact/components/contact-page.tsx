import type { ContactLocale } from "../contact.config";
import ContactForm from "./contact-form";
import ContactInfo from "./contact-info";
import ContactScene from "./contact-scene";
import type { ContactCopy } from "./contact.types";
import styles from "./contact-page.module.css";

export default function ContactPage({ locale, copy }: { locale: ContactLocale; copy: ContactCopy }) {
  return (
    <ContactScene locale={locale} description={copy.mapDescription}>
      <div className={styles.infoWrap}>
        <ContactInfo locale={locale} copy={copy} />
      </div>
      <ContactForm locale={locale} copy={copy} />
    </ContactScene>
  );
}
