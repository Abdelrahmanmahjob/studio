"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import SectionTitle from "@/components/section-title/section-title";
import { FAQ_ITEMS, type FaqLocale } from "./faq.data";
import styles from "./faq-section.module.css";

const content = {
  en: {
    eyebrow: "05 / FREQUENTLY ASKED QUESTIONS",
    heading: "EVERYTHING YOU NEED TO KNOW.",
    description: "A few helpful details before we bring your next idea into focus.",
    sectionLabel: "Frequently asked questions",
  },
  ar: {
    eyebrow: "٠٥ / الأسئلة الشائعة",
    heading: "كل ما تحتاج إلى معرفته.",
    description: "إجابات تساعدك على توضيح فكرتك قبل أن نبدأ العمل عليها.",
    sectionLabel: "الأسئلة الشائعة",
  },
} satisfies Record<FaqLocale, Record<string, string>>;

export default function FaqSection({ locale }: { locale: FaqLocale }) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const reduceMotion = useReducedMotion();
  const text = content[locale];

  return (
    <section
      className={styles.section}
      aria-labelledby="faq-heading"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className={`site-container ${styles.container}`}>
        <div className={styles.intro}>
          <SectionTitle
            id="faq-heading"
            eyebrow={text.eyebrow}
            heading={text.heading}
            description={text.description}
            alignment="start"
          />
        </div>

          <div className={styles.accordion} role="group" aria-label={text.sectionLabel}>
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-question-${item.id}`;

            return (
              <article className={styles.item} key={item.id}>
                <button
                  className={styles.question}
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span className={styles.questionText}>{item.question[locale]}</span>
                  <span className={styles.toggle} aria-hidden="true">
                    {isOpen ? <Minus /> : <Plus />}
                  </span>
                </button>

                <motion.div
                  className={styles.answerClip}
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className={styles.answer}>{item.answer[locale]}</p>
                </motion.div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
