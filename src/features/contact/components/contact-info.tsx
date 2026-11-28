import type { ContactLocale } from "../contact.config";
import { CONTACT_CONFIG } from "../contact.config";
import CopyButton from "./copy-button";
import type { ContactCopy } from "./contact.types";
import styles from "./contact-page.module.css";

export default function ContactInfo({ locale, copy }: { locale: ContactLocale; copy: ContactCopy }) {
  return (
    <div className={styles.infoColumn}>
      <p className={styles.eyebrow} data-contact-info>{copy.eyebrow}</p>
      <h1 id="contact-heading" className={styles.heading} data-contact-heading>
        {copy.heading}<span className={styles.headingDot} aria-hidden="true">.</span>
      </h1>
      <span className={styles.infoAccent} aria-hidden="true" data-contact-accent />

      <p className={styles.demoNotice} data-contact-info>{copy.demoNotice}</p>
      <dl className={styles.infoList}>
        <div className={styles.infoItem} data-contact-info>
          <dt>{copy.studioHours}</dt>
          <dd>{CONTACT_CONFIG.hours[locale]}</dd>
        </div>
        <div className={styles.infoItem} data-contact-info>
          <dt>{copy.location}</dt>
          <dd>{CONTACT_CONFIG.location[locale]}</dd>
        </div>
        <div className={styles.infoItem} data-contact-info>
          <dt>{copy.contactDetails}</dt>
          <dd className={styles.contactValues}>
            <a href={`mailto:${CONTACT_CONFIG.email}`} dir="ltr">{CONTACT_CONFIG.email}</a>
            <CopyButton value={CONTACT_CONFIG.email} label={copy.copyEmail} copiedLabel={copy.copied} failedLabel={copy.copyFailed} />
            <span className={styles.phoneLine} dir="ltr">
              <span>{CONTACT_CONFIG.phone[locale]}</span>
              <span className={styles.phoneLabel}>{copy.phone}</span>
            </span>
          </dd>
        </div>
      </dl>
    </div>
  );
}
