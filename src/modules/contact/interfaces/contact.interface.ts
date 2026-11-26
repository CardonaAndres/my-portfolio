import type { ContactDictionary, Locale } from "@/core/interfaces/i18n.interface";

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactActionState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: ContactFieldErrors;
  values?: Omit<ContactPayload, "website">;
}

export interface ContactSectionProps {
  dict: ContactDictionary;
  locale: Locale;
}
