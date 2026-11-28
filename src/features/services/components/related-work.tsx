import Link from "next/link";
import type { RelatedProject } from "@/features/works/projects.data";
import ServiceArtwork from "./service-artwork";
import styles from "./related-work.module.css";

export default function RelatedWork({ title, emptyTitle, emptyBody, placeholderLabel, projects }: { title: string; emptyTitle: string; emptyBody: string; placeholderLabel: string; projects: readonly RelatedProject[] }) {
  return <section className={styles.section} data-detail-section><span className={styles.eyebrow}>{title}</span>{projects.length === 0 ? <div className={styles.empty}><span className={styles.mark} aria-hidden="true">✳</span><h2>{emptyTitle}</h2><p>{emptyBody}</p></div> : <div className={styles.grid}>{projects.map((project) => <article className={styles.card} key={project.id}>{project.media.kind === "image" ? <ServiceArtwork media={{ kind: "image", src: project.media.src, width: 1200, height: 900 }} alt={project.media.alt} /> : <video className={styles.video} controls playsInline preload="metadata" poster={project.media.poster}><source src={project.media.src} /></video>}{project.placeholder && <span className={styles.placeholder}>{placeholderLabel}</span>}<span>{project.category}</span><h2><Link href={project.href}>{project.title}</Link></h2></article>)}</div>}</section>;
}
