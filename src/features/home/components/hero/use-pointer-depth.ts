"use client";

import { useCallback, useEffect, useRef } from "react";
import type { PointerEvent as ReactPointerEvent, RefObject } from "react";

/**
 * Smoothed pointer depth for desktop mice.
 * Writes only --pointer-x / --pointer-y (range -1..1) on the target element.
 * CSS decides which inner layers move, so GSAP-animated elements are never touched.
 * The rAF loop stops as soon as the values settle.
 */
export function usePointerDepth(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef<number | null>(null);

  const tick = useCallback(() => {
    const el = ref.current;
    if (!el) {
      frame.current = null;
      return;
    }

    current.current.x += (target.current.x - current.current.x) * 0.08;
    current.current.y += (target.current.y - current.current.y) * 0.08;
    el.style.setProperty("--pointer-x", current.current.x.toFixed(4));
    el.style.setProperty("--pointer-y", current.current.y.toFixed(4));

    const settled =
      Math.abs(target.current.x - current.current.x) < 0.001 &&
      Math.abs(target.current.y - current.current.y) < 0.001;

    frame.current = settled ? null : requestAnimationFrame(tick);
  }, [ref]);

  const start = useCallback(() => {
    if (frame.current === null) frame.current = requestAnimationFrame(tick);
  }, [tick]);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (!enabled || event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      target.current.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      target.current.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      start();
    },
    [enabled, start],
  );

  const onPointerLeave = useCallback(() => {
    target.current = { x: 0, y: 0 };
    start();
  }, [start]);

  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    [],
  );

  return { onPointerMove, onPointerLeave };
}
