"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_MEDIA } from "./hero.config";
import styles from "./hero.module.css";

type HeroVideoProps = { reducedMotion: boolean };

/** Edge-to-edge showreel. Renders nothing on failure so the branded fallback stays visible. */
export default function HeroVideo({ reducedMotion }: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // The server-rendered <video> can finish loading before React hydrates, so its
  // loadeddata/error events are missed. Sync from the element's real state on mount.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (video.readyState >= 2) setReady(true);
    if (video.error) setFailed(true);
  }, []);

  // Pause while offscreen to save CPU and battery.
  useEffect(() => {
    const video = ref.current;
    if (!video || reducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.15 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion, failed]);

  if (!HERO_MEDIA.videoSrc || failed) return null;

  const visible = ready || Boolean(HERO_MEDIA.posterSrc);

  return (
    <video
      ref={ref}
      className={`${styles.video} ${visible ? styles.videoReady : ""}`}
      style={{ objectPosition: HERO_MEDIA.objectPosition }}
      src={HERO_MEDIA.videoSrc}
      poster={HERO_MEDIA.posterSrc ?? undefined}
      autoPlay={!reducedMotion}
      muted
      loop
      playsInline
      disablePictureInPicture
      controls={false}
      preload={reducedMotion ? "auto" : "metadata"}
      aria-hidden="true"
      tabIndex={-1}
      onLoadedData={() => setReady(true)}
      onError={() => setFailed(true)}
    />
  );
}
