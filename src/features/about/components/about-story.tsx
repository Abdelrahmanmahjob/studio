import Image from "next/image";
import SectionTitle from "@/components/section-title/section-title";
import type { ABOUT_COPY } from "../about.data";
import styles from "./about-page.module.css";

type Copy = (typeof ABOUT_COPY)["en"] | (typeof ABOUT_COPY)["ar"];

export default function AboutStory({ copy }: { copy: Copy }) {
  return (
    <section
      className={styles.storySection}
      aria-labelledby="about-story-title"
    >
      <div className={`site-container ${styles.storyGrid}`}>
        <div className={styles.storyVisual} data-about-reveal>
          <div className={styles.storyImageFrame}>
            <Image
              src="/images/service-2.avif"
              alt={copy.storyImageAlt}
              fill
              sizes="(max-width: 48rem) 100vw, 45vw"
              className={styles.storyImage}
            />
            <span className={styles.storyImageLabel} aria-hidden="true">
              CS / VISUAL STUDY
            </span>
          </div>
          <p className={styles.storyCaption}>{copy.storyCaption}</p>
        </div>

        <div className={styles.storyCopy} data-about-reveal>
          <SectionTitle
            id="about-story-title"
            eyebrow={copy.storyEyebrow}
            heading={copy.storyHeading}
            description={copy.storyDescription}
            alignment="start"
          />
          <p className={styles.storyAside}>{copy.storyAside}</p>
        </div>
      </div>
    </section>
  );
}
