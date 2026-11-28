export type ContactFieldName = "name" | "email" | "message";
export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

export type ContactActionState = {
  status: "idle" | "invalid" | "unavailable" | "error" | "success";
  message?: string;
  fieldErrors?: ContactFieldErrors;
};

export const INITIAL_CONTACT_ACTION_STATE: ContactActionState = {
  status: "idle",
};
