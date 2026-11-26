"use client";

import { useActionState, useState } from "react";
import { SITE_CONFIG } from "@/core/config/site.config";
import type { ContactActionState } from "@/modules/contact/interfaces/contact.interface";
import { sendContactAction } from "@/modules/contact/services/send-contact.action";

const INITIAL_STATE: ContactActionState = {
  status: "idle",
};

export const useContactForm = () => {
  const [rawState, formAction, isPending] = useActionState(
    sendContactAction,
    INITIAL_STATE,
  );
  const [dismissedState, setDismissedState] =
    useState<ContactActionState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const state = rawState === dismissedState ? INITIAL_STATE : rawState;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const resetForm = () => {
    setDismissedState(rawState);
    setFormKey((prev) => prev + 1);
  };

  return {
    state,
    formAction,
    isPending,
    copiedEmail,
    formKey,
    copyEmail,
    resetForm,
  };
};
