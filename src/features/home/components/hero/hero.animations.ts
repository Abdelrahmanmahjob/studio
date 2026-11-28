import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type IntroOptions = { compact: boolean };

/**
 * One coordinated sequence (~2.3s, ~1.9s on compact screens):
 *  0.00  viewfinder fades in, aperture rings draw, closed iris appears
 *  0.55  blades pivot open; the video circle expands from behind the iris
 *  1.00  frame locks in (autofocus feel), corners follow
 *  1.30  headline lines rise through their masks
 *  1.48  supporting line, 1.62 CTAs
 * GSAP owns: viewfinder, media reveal, aperture, frame, headline lines, description, actions wrapper.
 * Framer Motion owns the links inside the actions wrapper. CSS vars own pointer depth on inner layers.
 */
export function createHeroIntro(scope: HTMLElement, { compact }: IntroOptions) {
  const one = <T extends Element>(selector: string) =>
    scope.querySelector<T>(selector);
  const all = <T extends Element>(selector: string) =>
    Array.from(scope.querySelectorAll<T>(selector));

  const viewfinder = one<HTMLElement>("[data-hero-viewfinder]");
  const media = one<HTMLElement>("[data-hero-media-reveal]");
  const aperture = one<SVGSVGElement>("[data-hero-aperture]");
  const frame = one<HTMLElement>("[data-hero-frame]");
  const core = one<SVGCircleElement>("[data-aperture-core]");
  const description = one<HTMLElement>("[data-hero-description]");
  const actions = one<HTMLElement>("[data-hero-actions]");
  const blades = all<SVGGElement>("[data-aperture-blade]");
  const rings = all<SVGCircleElement>("[data-aperture-ring]");
  const corners = all<HTMLElement>("[data-frame-corner]");
  const lines = all<HTMLElement>("[data-hero-line]");

  if (
    !viewfinder ||
    !media ||
    !aperture ||
    !frame ||
    !core ||
    !description ||
    !actions ||
    !blades.length ||
    !lines.length
  ) {
    return null;
  }

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.fromTo(
    viewfinder,
    { autoAlpha: 0, scale: 0.92 },
    { autoAlpha: 1, scale: 1, duration: 0.7 },
    0,
  ).fromTo(
    aperture,
    { autoAlpha: 0, scale: 0.72 },
    { autoAlpha: 1, scale: 1, duration: 0.6 },
    0.05,
  );

  if (compact) {
    gsap.set(rings, { autoAlpha: 0 });
  } else {
    tl.fromTo(
      rings,
      { strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power2.inOut",
      },
      0.05,
    );
  }

  // Blades pivot around their own leading rim vertex (counter-clockwise opens the iris).
  blades.forEach((blade, index) => {
    const start = 0.55 + index * (compact ? 0.035 : 0.05);
    tl.to(
      blade,
      {
        rotation: -50,
        svgOrigin: blade.dataset.pivot ?? "300 300",
        duration: 0.95,
        ease: "power3.inOut",
      },
      start,
    ).to(
      blade,
      { autoAlpha: 0, duration: 0.4, ease: "power1.in" },
      start + 0.55,
    );
  });

  tl.to(
    core,
    {
      scale: 0,
      autoAlpha: 0,
      svgOrigin: "300 300",
      duration: 0.45,
      ease: "power2.in",
    },
    0.5,
  )
    .fromTo(
      media,
      { clipPath: "circle(0% at 50% 50%)" },
      {
        clipPath: "circle(145% at 50% 50%)",
        duration: 1.2,
        ease: "power4.inOut",
      },
      0.5,
    )
    .to(aperture, { autoAlpha: 0, duration: 0.4, ease: "power1.out" }, 1.55)
    .fromTo(
      frame,
      { autoAlpha: 0, scale: 1.05 },
      { autoAlpha: 1, scale: 1, duration: 0.7 },
      1.0,
    )
    .fromTo(
      corners,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.4, stagger: 0.06 },
      1.05,
    )
    .fromTo(
      lines,
      { y: 0, yPercent: 115 },
      { y: 0, yPercent: 0, duration: 0.85, stagger: 0.12, ease: "power4.out" },
      1.3,
    )
    .fromTo(
      description,
      { y: 12, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.55 },
      1.48,
    )
    .fromTo(
      actions,
      { y: 12, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.55 },
      1.62,
    );

  return tl;
}

/** Subtle scroll exit on the inner wrapper (which the intro never touches). */
export function createHeroExit(scope: HTMLElement) {
  const inner = scope.querySelector<HTMLElement>("[data-hero-inner]");
  if (!inner) return;

  gsap.to(inner, {
    yPercent: -5,
    opacity: 0.3,
    ease: "none",
    scrollTrigger: {
      trigger: scope,
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
}

export { ScrollTrigger };
