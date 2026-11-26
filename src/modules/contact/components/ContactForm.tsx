"use client";

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Send,
} from "lucide-react";
import type { ContactDictionary, Locale } from "@/core/interfaces/i18n.interface";
import { CONTACT_COPY } from "@/modules/contact/constants/contact.constant";
import type { ContactActionState } from "@/modules/contact/interfaces/contact.interface";

interface ContactFormProps {
  dict: ContactDictionary;
  locale: Locale;
  state: ContactActionState;
  isPending: boolean;
  formKey: number;
  formAction: (formData: FormData) => void;
  onReset: () => void;
}

export const ContactForm = ({
  dict,
  locale,
  state,
  isPending,
  formKey,
  formAction,
  onReset,
}: ContactFormProps) => {
  const copy = CONTACT_COPY[locale];

  return (
    <div className="h-full rounded-2xl border border-border/80 bg-card/85 dark:bg-[#0c121e]/90 p-4 sm:p-5 shadow-xs flex flex-col justify-between">
      {/* Cabecera del Formulario */}
      <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-3 mb-3.5">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
          {copy.formHeaderTitle}
        </span>
        <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-md bg-muted/60 text-muted-foreground border border-border/70">
          {copy.formHeaderBadge}
        </span>
      </div>

      {state.status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="my-auto py-6 px-4 flex flex-col items-center text-center gap-3.5"
        >
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-500">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="space-y-1 max-w-md">
            <p className="text-sm sm:text-base font-bold text-foreground">
              {dict.successMessage}
            </p>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-mono font-semibold text-foreground hover:border-blue-500/40 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{copy.sendAnother}</span>
          </button>
        </div>
      ) : (
        <form key={formKey} action={formAction} noValidate className="space-y-3">
          <input type="hidden" name="locale" value={locale} />

          {/* Campo honeypot oculto anti-spam */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {state.status === "error" && state.message && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-600 dark:text-red-400 text-xs leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{state.message}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Nombre */}
            <div className="flex flex-col gap-1">
              <label
                htmlFor="contact-name"
                className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground"
              >
                {dict.nameLabel} <span className="text-blue-500">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                disabled={isPending}
                defaultValue={state.values?.name ?? ""}
                placeholder={dict.namePlaceholder}
                aria-invalid={Boolean(state.fieldErrors?.name)}
                className="w-full rounded-xl border border-border/80 bg-background/80 dark:bg-[#080c14]/80 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all"
              />
              {state.fieldErrors?.name && (
                <span className="text-[11px] font-mono text-red-500">
                  {state.fieldErrors.name}
                </span>
              )}
            </div>

            {/* Correo */}
            <div className="flex flex-col gap-1">
              <label
                htmlFor="contact-email"
                className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground"
              >
                {dict.emailLabel} <span className="text-blue-500">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                disabled={isPending}
                defaultValue={state.values?.email ?? ""}
                placeholder={dict.emailPlaceholder}
                aria-invalid={Boolean(state.fieldErrors?.email)}
                className="w-full rounded-xl border border-border/80 bg-background/80 dark:bg-[#080c14]/80 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all"
              />
              {state.fieldErrors?.email && (
                <span className="text-[11px] font-mono text-red-500">
                  {state.fieldErrors.email}
                </span>
              )}
            </div>
          </div>

          {/* Asunto (opcional) */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="contact-subject"
              className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground"
            >
              {copy.subjectLabel}
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              disabled={isPending}
              defaultValue={state.values?.subject ?? ""}
              placeholder={copy.subjectPlaceholder}
              className="w-full rounded-xl border border-border/80 bg-background/80 dark:bg-[#080c14]/80 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all"
            />
          </div>

          {/* Mensaje */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="contact-message"
              className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground"
            >
              {dict.messageLabel} <span className="text-blue-500">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={3}
              required
              disabled={isPending}
              defaultValue={state.values?.message ?? ""}
              placeholder={dict.messagePlaceholder}
              aria-invalid={Boolean(state.fieldErrors?.message)}
              className="w-full resize-none rounded-xl border border-border/80 bg-background/80 dark:bg-[#080c14]/80 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all"
            />
            {state.fieldErrors?.message && (
              <span className="text-[11px] font-mono text-red-500">
                {state.fieldErrors.message}
              </span>
            )}
          </div>

          {/* Botón de envío */}
          <div className="pt-1 flex items-center justify-end">
            <button
              type="submit"
              disabled={isPending}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/60 text-white px-5 py-2 text-sm font-semibold shadow-sm hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:translate-y-0 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{dict.submittingButton}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{dict.submitButton}</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
