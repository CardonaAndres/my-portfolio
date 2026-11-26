"use server";

import { SITE_CONFIG } from "@/core/config/site.config";
import { DEFAULT_LOCALE, LOCALES } from "@/core/constants/i18n.constant";
import type { Locale } from "@/core/interfaces/i18n.interface";
import { CONTACT_COPY } from "@/modules/contact/constants/contact.constant";
import type {
  ContactActionState,
  ContactPayload,
} from "@/modules/contact/interfaces/contact.interface";
import {
  escapeHtml,
  validateContactPayload,
} from "@/modules/contact/utils/validate-contact.util";

const RESEND_API_URL = "https://api.resend.com/emails";

export async function sendContactAction(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const rawLocale = String(formData.get("locale") ?? DEFAULT_LOCALE);
  const locale: Locale = LOCALES.includes(rawLocale as Locale)
    ? (rawLocale as Locale)
    : DEFAULT_LOCALE;

  const payload: ContactPayload = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    subject: String(formData.get("subject") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
    website: String(formData.get("website") ?? "").trim(),
  };

  // Honeypot anti-spam: si un bot llena el campo oculto, respondemos éxito silencioso
  if (payload.website && payload.website.length > 0) {
    return { status: "success" };
  }

  const submittedValues: Omit<ContactPayload, "website"> = {
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    message: payload.message,
  };

  const { isValid, fieldErrors } = validateContactPayload(payload, locale);
  if (!isValid) {
    return {
      status: "error",
      fieldErrors,
      values: submittedValues,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      status: "error",
      message: CONTACT_COPY[locale].errors.missingApiKey,
      values: submittedValues,
    };
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  const toEmail = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email;
  const cleanHeaderSubject = payload.subject.replace(/[\r\n]+/g, " ").trim();
  const cleanHeaderName = payload.name.replace(/[\r\n]+/g, " ").trim();
  const emailSubject = cleanHeaderSubject
    ? `[Portfolio] ${cleanHeaderSubject} — ${cleanHeaderName}`
    : `[Portfolio] Nuevo mensaje de ${cleanHeaderName}`;

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject || "Sin asunto");
  const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br />");

  try {
    const response = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.email,
        subject: emailSubject,
        text: `Nombre: ${payload.name}\nEmail: ${payload.email}\nAsunto: ${payload.subject || "Sin asunto"}\n\nMensaje:\n${payload.message}`,
        html: `
          <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0d1424; color: #f1f5f9; border-radius: 12px; border: 1px solid #1e293b;">
            <h2 style="margin: 0 0 16px; color: #3b82f6; font-size: 18px;">Nuevo mensaje desde tu Portafolio</h2>
            <p style="margin: 0 0 8px;"><strong>Nombre:</strong> ${safeName}</p>
            <p style="margin: 0 0 8px;"><strong>Correo:</strong> ${safeEmail}</p>
            <p style="margin: 0 0 16px;"><strong>Asunto:</strong> ${safeSubject}</p>
            <div style="padding: 16px; background: #080c14; border-radius: 8px; border: 1px solid #1e293b; line-height: 1.6;">
              ${safeMessage}
            </div>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      return {
        status: "error",
        message: CONTACT_COPY[locale].errors.sendFailed,
        values: submittedValues,
      };
    }

    return { status: "success" };
  } catch {
    return {
      status: "error",
      message: CONTACT_COPY[locale].errors.sendFailed,
      values: submittedValues,
    };
  }
}
