import { CONTACT_CONFIG } from "../contact.config";
import styles from "./contact-page.module.css";

export default function ContactMapBackground({ description }: { description: string }) {
  const { x, y } = CONTACT_CONFIG.mapMarker;

  return (
    <div className={styles.mapBackground} aria-hidden="true" data-map-background>
      <svg className={styles.mapDrawing} viewBox="0 0 1200 800" fill="none" role="img">
        <title>{description}</title>
        <g className={styles.mapStreets}>
          <path data-map-line d="M-80 130C120 190 190 70 360 116s221 152 374 94 278-134 528-41" />
          <path data-map-line d="M-50 302c146-12 187-108 343-67s211 146 365 106 237-154 488-111" />
          <path data-map-line d="M-90 508c198-90 269-24 400-79s184-140 345-95 255 119 541 4" />
          <path data-map-line d="M-44 711c169-102 268-145 423-103s217 100 342 31 244-180 522-166" />
          <path data-map-line d="M180-50c66 125 116 211 102 328S189 472 243 854" />
          <path data-map-line d="M470-60c-21 170 31 258 10 390s-5 243 46 520" />
          <path data-map-line d="M784-50c-92 145-78 229-26 346s61 258 38 540" />
          <path data-map-line d="M1045-30c-75 156-165 220-112 368s93 228 48 512" />
          <path data-map-line d="M61 397c108-92 195-109 292-57s113 137 252 104 164-151 289-135 191 93 264 31" />
          <path data-map-line d="M285 623c94-93 175-147 286-125s142 116 241 93 123-123 219-120" />
        </g>
        <g className={styles.mapMarker} transform={`translate(${x} ${y})`} data-map-marker>
          <circle className={styles.markerPulse} r="32" data-map-pulse />
          <circle className={styles.markerRing} r="15" />
          <circle className={styles.markerCore} r="5" />
        </g>
      </svg>
      <span className={styles.vignette} data-map-vignette />
    </div>
  );
}
