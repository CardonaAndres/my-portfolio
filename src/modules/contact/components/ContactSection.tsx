"use client";

import { ContactChannelsCard } from "@/modules/contact/components/ContactChannelsCard";
import { ContactForm } from "@/modules/contact/components/ContactForm";
import { ContactHeader } from "@/modules/contact/components/ContactHeader";
import { useContactForm } from "@/modules/contact/hooks/useContactForm";
import type { ContactSectionProps } from "@/modules/contact/interfaces/contact.interface";

export const ContactSection = ({ dict, locale }: ContactSectionProps) => {
  const {
    state,
    formAction,
    isPending,
    copiedEmail,
    formKey,
    copyEmail,
    resetForm,
  } = useContactForm();

  return (
    <section
      id="contact"
      aria-label={dict.title}
      className="scroll-mt-24 sm:scroll-mt-28 py-10 sm:py-12"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-7">
        <ContactHeader dict={dict} locale={locale} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <ContactChannelsCard
              locale={locale}
              copiedEmail={copiedEmail}
              onCopyEmail={copyEmail}
            />
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <ContactForm
              dict={dict}
              locale={locale}
              state={state}
              isPending={isPending}
              formKey={formKey}
              formAction={formAction}
              onReset={resetForm}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
