import type { Locale } from "@/core/interfaces/i18n.interface";
import { CONTACT_COPY } from "@/modules/contact/constants/contact.constant";
import type {
  ContactFieldErrors,
  ContactPayload,
} from "@/modules/contact/interfaces/contact.interface";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(
  payload: ContactPayload,
  locale: Locale,
): { isValid: boolean; fieldErrors: ContactFieldErrors } {
  const messages = CONTACT_COPY[locale].validation;
  const fieldErrors: ContactFieldErrors = {};

  if (payload.name.trim().length < 2) {
    fieldErrors.name = messages.nameRequired;
  }

  if (!EMAIL_REGEX.test(payload.email.trim())) {
    fieldErrors.email = messages.emailInvalid;
  }

  if (payload.message.trim().length < 10) {
    fieldErrors.message = messages.messageRequired;
  }

  return {
    isValid: Object.keys(fieldErrors).length === 0,
    fieldErrors,
  };
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
