"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProjectImage, ProjectLocale } from "../projects.data";
import styles from "./project-gallery.module.css";

export default function ProjectGallery({
  images,
  locale,
  title,
  emptyMessage,
  viewLabel,
  closeLabel,
}: {
  images: readonly ProjectImage[];
  locale: ProjectLocale;
  title: string;
  emptyMessage: string;
  viewLabel: string;
  closeLabel: string;
}) {
  const [selected, setSelected] = useState<ProjectImage | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) dialog.current.showModal();
    if (!selected && dialog.current?.open) dialog.current.close();
  }, [selected]);

  return (
    <section className={styles.section} aria-labelledby="project-gallery-title">
      <h2 id="project-gallery-title" className={styles.sectionTitle}>{title}</h2>
      {images.length ? (
        <div className={styles.grid}>
          {images.map((image, index) => (
            <button
              className={`${styles.imageButton} ${styles[image.composition]}`}
              type="button"
              key={`${image.src}-${index}`}
              onClick={() => setSelected(image)}
              aria-label={`${viewLabel}: ${image.alt[locale]}`}
            >
              <Image src={image.src} alt={image.alt[locale]} fill sizes="(max-width: 48rem) 100vw, 50vw" />
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <span className={styles.aperture} aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
          <p>{emptyMessage}</p>
        </div>
      )}
      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-label={title}
        onClose={() => setSelected(null)}
        onCancel={(event) => { event.preventDefault(); setSelected(null); }}
        onClick={(event) => { if (event.target === dialog.current) setSelected(null); }}
      >
        {selected && <div className={styles.lightbox}><Image src={selected.src} alt={selected.alt[locale]} fill sizes="100vw" /><button type="button" onClick={() => setSelected(null)} aria-label={closeLabel}>×</button></div>}
      </dialog>
    </section>
  );
}
