import Image from "next/image";
import styles from "./service-artwork.module.css";
import type { ServiceMedia } from "../services.data";

export default function ServiceArtwork({
  media,
  alt,
  className = "",
}: {
  media: ServiceMedia;
  alt: string;
  className?: string;
}) {
  if (media.kind === "image") {
    return <Image className={`${styles.artwork} ${className}`} src={media.src} alt={alt} width={media.width} height={media.height} sizes="(max-width: 768px) 100vw, 48vw" />;
  }

  return (
    <div className={`${styles.artwork} ${styles[media.variant]} ${className}`} role="img" aria-label={alt}>
      <span className={styles.frame} aria-hidden="true" />
      <span className={styles.orbit} aria-hidden="true" />
      <span className={styles.aperture} aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
      <span className={styles.caption} aria-hidden="true">CREATIVE STUDY&nbsp; / &nbsp;01</span>
    </div>
  );
}
