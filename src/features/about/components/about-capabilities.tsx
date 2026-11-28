import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/section-title/section-title";
import type { ABOUT_COPY, getAboutCapabilities } from "../about.data";
import type { ServiceLocale } from "@/features/services/services.data";
import styles from "./about-page.module.css";

type Copy = (typeof ABOUT_COPY)["en"] | (typeof ABOUT_COPY)["ar"];
type Capability = ReturnType<typeof getAboutCapabilities>[number];

export default function AboutCapabilities({
  copy,
  locale,
  capabilities,
}: {
  copy: Copy;
  locale: ServiceLocale;
  capabilities: Capability[];
}) {
  return (
    <section className={styles.capabilitiesSection} aria-labelledby="about-capabilities-title">
      <div className={`site-container ${styles.capabilitiesContainer}`}>
        <header className={styles.capabilitiesHeader} data-about-reveal>
          <SectionTitle
            id="about-capabilities-title"
            eyebrow={copy.capabilitiesEyebrow}
            heading={copy.capabilitiesHeading}
            description={copy.capabilitiesDescription}
            headingLevel="h2"
            alignment="start"
          />
        </header>
        <div className={styles.capabilitiesList}>
          {capabilities.map((capability, index) => (
            <Link
              href={`/${locale}/services/${capability.slug}`}
              className={styles.capability}
              data-about-reveal
              key={capability.slug}
            >
              <span className={styles.capabilityIndex} aria-hidden="true">0{index + 1}</span>
              <span className={styles.capabilityVisual}>
                {capability.image && (
                  <Image
                    src={capability.image.src}
                    alt=""
                    fill
                    sizes="(max-width: 48rem) 42vw, 18vw"
                    className={styles.capabilityImage}
                  />
                )}
                <span className={styles.capabilityAperture} aria-hidden="true" />
              </span>
              <span className={styles.capabilityName}>{capability.title}</span>
              <span className={styles.capabilityOpen}>{copy.capabilityOpen}<i aria-hidden="true">↗</i></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
