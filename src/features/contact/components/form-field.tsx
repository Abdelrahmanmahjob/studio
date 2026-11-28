import type { ChangeEvent, FocusEvent, InputEvent, Ref } from "react";
import type { ContactFieldName } from "../contact.types";
import styles from "./contact-page.module.css";

export default function FormField({
  id,
  name,
  label,
  placeholder,
  value,
  error,
  inputRef,
  onChange,
  onBlur,
  onInput,
}: {
  id: string;
  name: ContactFieldName;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  inputRef: Ref<HTMLInputElement | HTMLTextAreaElement>;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onInput?: (event: InputEvent<HTMLTextAreaElement>) => void;
}) {
  const isMessage = name === "message";

  return (
    <div className={`${styles.field} ${error ? styles.fieldInvalid : ""}`} data-contact-field>
      <label htmlFor={id}>{label}</label>
      {isMessage ? (
        <textarea
          ref={inputRef as Ref<HTMLTextAreaElement>}
          id={id}
          name={name}
          value={value}
          placeholder={placeholder}
          rows={3}
          maxLength={3000}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-error`}
          onChange={onChange}
          onInput={onInput}
          onBlur={onBlur}
        />
      ) : (
        <input
          ref={inputRef as Ref<HTMLInputElement>}
          id={id}
          name={name}
          type={name === "email" ? "email" : "text"}
          value={value}
          placeholder={placeholder}
          maxLength={name === "name" ? 100 : 254}
          autoComplete={name === "name" ? "name" : "email"}
          dir={name === "email" ? "ltr" : undefined}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-error`}
          onChange={onChange}
          onBlur={onBlur}
        />
      )}
      <span className={styles.fieldError} id={`${id}-error`} aria-live="polite">{error ?? " "}</span>
    </div>
  );
}
