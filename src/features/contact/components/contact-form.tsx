"use client";

import { useActionState, useEffect, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent, type InputEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ContactLocale } from "../contact.config";
import { submitContactMessage } from "../contact.actions";
import { INITIAL_CONTACT_ACTION_STATE, type ContactActionState, type ContactFieldErrors, type ContactFieldName } from "../contact.types";
import FocusBrackets from "./focus-brackets";
import FormField from "./form-field";
import type { ContactCopy } from "./contact.types";
import styles from "./contact-page.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Values = Record<ContactFieldName, string>;
const EMPTY_VALUES: Values = { name: "", email: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

export default function ContactForm({ locale, copy }: { locale: ContactLocale; copy: ContactCopy }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shutterRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const [values, setValues] = useState<Values>(EMPTY_VALUES);
  const [clientErrors, setClientErrors] = useState<ContactFieldErrors>({});
  const [state, formAction, pending] = useActionState(
    async (previousState: ContactActionState, formData: FormData) => {
      const nextState = await submitContactMessage(previousState, formData);
      if (nextState.status === "invalid" && nextState.fieldErrors) {
        setClientErrors(nextState.fieldErrors);
      } else if (nextState.status === "success" || nextState.status === "idle") {
        setValues(EMPTY_VALUES);
        setClientErrors({});
      }
      return nextState;
    },
    INITIAL_CONTACT_ACTION_STATE,
  );
  const { contextSafe } = useGSAP({ scope: cardRef });

  function validateField(name: ContactFieldName, value: string): string | undefined {
    const trimmed = value.trim();
    if (name === "name") {
      if (!trimmed) return copy.nameRequired;
      if (trimmed.length > 100) return copy.nameTooLong;
    }
    if (name === "email") {
      if (!trimmed) return copy.emailRequired;
      if (trimmed.length > 254 || !EMAIL_PATTERN.test(trimmed)) return copy.emailInvalid;
    }
    if (name === "message") {
      if (!trimmed) return copy.messageRequired;
      if (trimmed.length < 10) return copy.messageTooShort;
      if (trimmed.length > 3000) return copy.messageTooLong;
    }
    return undefined;
  }

  function validateAll(current: Values): ContactFieldErrors {
    return {
      name: validateField("name", current.name),
      email: validateField("email", current.email),
      message: validateField("message", current.message),
    };
  }

  const onFocus = contextSafe(() => {
    gsap.to("[data-focus-bracket]", { scale: 1.07, duration: 0.2, stagger: 0.015, ease: "power2.out", overwrite: "auto" });
  });
  const onBlurCapture = contextSafe((event: FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      gsap.to("[data-focus-bracket]", { scale: 1, duration: 0.24, ease: "power2.out", overwrite: "auto" });
    }
  });

  useGSAP(() => {
    if (state.status !== "success") return;
    const shutter = shutterRef.current;
    if (!shutter) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(shutter, { autoAlpha: 0, scale: 0.82, rotation: -6 }, {
        autoAlpha: 1,
        scale: 1,
        rotation: 0,
        duration: 0.24,
        ease: "power2.out",
        onComplete: () => gsap.to(shutter, { autoAlpha: 0, duration: 0.42, delay: 0.18 }),
      });
    });
    return () => media.revert();
  }, { scope: cardRef, dependencies: [state] });

  useEffect(() => {
    if (state.status === "invalid" && state.fieldErrors) {
      const firstInvalid = (Object.keys(state.fieldErrors) as ContactFieldName[]).find((field) => state.fieldErrors?.[field]);
      if (firstInvalid === "name") nameRef.current?.focus();
      else if (firstInvalid === "email") emailRef.current?.focus();
      else if (firstInvalid === "message") messageRef.current?.focus();
    }
  }, [state]);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.currentTarget.name as ContactFieldName;
    const value = event.currentTarget.value;
    setValues((previous) => ({ ...previous, [field]: value }));
    if (clientErrors[field]) {
      setClientErrors((previous) => ({ ...previous, [field]: validateField(field, value) }));
    }
  }

  function handleBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.currentTarget;
    const field = name as ContactFieldName;
    const error = validateField(field, value);
    setClientErrors((previous) => ({ ...previous, [field]: error }));
  }

  function growTextarea(event: InputEvent<HTMLTextAreaElement>) {
    const field = event.currentTarget;
    field.style.height = "auto";
    field.style.height = `${Math.min(field.scrollHeight, 256)}px`;
    field.style.overflowY = field.scrollHeight > 256 ? "auto" : "hidden";
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const errors = validateAll(values);
    setClientErrors(errors);
    const firstInvalid = (["name", "email", "message"] as const).find((field) => errors[field]);
    if (firstInvalid) {
      event.preventDefault();
      if (firstInvalid === "name") nameRef.current?.focus();
      else if (firstInvalid === "email") emailRef.current?.focus();
      else if (firstInvalid === "message") messageRef.current?.focus();
    }
  }

  const statusMessage = state.status === "success"
    ? copy.success
    : state.status === "unavailable"
      ? copy.unavailable
      : state.status === "error"
        ? copy.genericError
        : "";

  return (
    <div className={styles.formStage} data-contact-card>
      <div className={styles.contactCard} ref={cardRef}>
        <FocusBrackets />
        <span className={styles.shutter} ref={shutterRef} aria-hidden="true" data-shutter>
          <i /><i /><i /><i />
        </span>
        <div className={styles.formHeading} data-contact-form-title>
          <span className={styles.formKicker}>{copy.focusForm}</span>
          <h2>{copy.formTitle}</h2>
          <p>{copy.intro}</p>
        </div>

        <form
            action={formAction}
            onSubmit={handleSubmit}
            onFocusCapture={onFocus}
            onBlurCapture={onBlurCapture}
            aria-busy={pending}
            noValidate
        >
          <input type="hidden" name="locale" value={locale} />
          {state.status === "success" ? (
            <div className={styles.successPanel} role="status">
              <span className={styles.successAperture} aria-hidden="true">✓</span>
              <p>{statusMessage}</p>
              <button
                className={styles.sendAnother}
                type="submit"
                name="intent"
                value="reset"
                formAction={formAction}
              >
                {copy.sendAnother}
              </button>
            </div>
          ) : (
            <>
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className={styles.fields}>
              <FormField
                id="contact-name"
                name="name"
                label={copy.name}
                placeholder={copy.namePlaceholder}
                value={values.name}
                error={clientErrors.name}
                inputRef={nameRef}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <FormField
                id="contact-email"
                name="email"
                label={copy.email}
                placeholder={copy.emailPlaceholder}
                value={values.email}
                error={clientErrors.email}
                inputRef={emailRef}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <FormField
                id="contact-message"
                name="message"
                label={copy.message}
                placeholder={copy.messagePlaceholder}
                value={values.message}
                error={clientErrors.message}
                inputRef={messageRef}
                onChange={handleChange}
                onInput={growTextarea}
                onBlur={handleBlur}
              />
              </div>
              {statusMessage && <p className={styles.formStatus} role="alert">{statusMessage}</p>}
              <button
                className={styles.submitButton}
                type="submit"
                name="intent"
                value="submit"
                disabled={pending}
                aria-busy={pending}
              >
                {pending ? <span className={styles.spinner} aria-hidden="true" /> : null}
                <span>{pending ? copy.sending : copy.submit}</span>
                {!pending && <span className={styles.submitArrow} aria-hidden="true">↗</span>}
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
