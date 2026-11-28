"use client";

import { useState } from "react";
import styles from "./contact-page.module.css";

export default function CopyButton({
  value,
  label,
  copiedLabel,
  failedLabel,
}: {
  value: string;
  label: string;
  copiedLabel: string;
  failedLabel: string;
}) {
  const [status, setStatus] = useState("");

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(copiedLabel);
    } catch {
      setStatus(failedLabel);
    }
  }

  return (
    <span className={styles.copyControl}>
      <button className={styles.copyButton} type="button" onClick={copyValue}>
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="10" height="11" rx="1.5" />
          <path d="M13 6V4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v8A1.5 1.5 0 0 0 4.5 14H6" />
        </svg>
        {label}
      </button>
      <span className={styles.visuallyHidden} aria-live="polite">{status}</span>
    </span>
  );
}
