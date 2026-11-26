export const CONTACT_COPY = {
  es: {
    kicker: "// 04. CONTACTO",
    badge: "Disponible para proyectos",
    directTitle: "Canales Directos",
    directSubtitle:
      "¿Prefieres escribir directamente o revisar mi perfil técnico? Respondo normalmente en menos de 24 horas.",
    availabilityLabel: "Estado actual",
    availabilityValue: "Abierto a nuevas oportunidades",
    locationLabel: "Ubicación",
    responseLabel: "Tiempo de respuesta",
    responseValue: "< 24 horas",
    emailLabel: "Correo electrónico",
    copyEmail: "Copiar correo",
    copiedEmail: "¡Copiado!",
    openEmail: "Abrir cliente de correo",
    subjectLabel: "Asunto (opcional)",
    subjectPlaceholder: "Ej. Arquitectura Backend, Proyecto Full Stack, Consultoría IA...",
    formHeaderTitle: "Enviar un mensaje",
    formHeaderBadge: "Directo a mi bandeja",
    sendAnother: "Enviar otro mensaje",
    validation: {
      nameRequired: "Por favor ingresa tu nombre (mínimo 2 caracteres).",
      emailInvalid: "Por favor ingresa un correo electrónico válido.",
      messageRequired: "Cuéntame un poco más (mínimo 10 caracteres).",
    },
    errors: {
      missingApiKey:
        "El servicio de correo aún no está configurado en el servidor. Puedes escribirme directamente a 11cardona31@gmail.com.",
      sendFailed:
        "No se pudo enviar el mensaje en este momento. Por favor intenta de nuevo o escríbeme por correo directo.",
    },
  },
  en: {
    kicker: "// 04. CONTACT",
    badge: "Open to projects",
    directTitle: "Direct Channels",
    directSubtitle:
      "Prefer to reach out directly or review my technical profile? I usually reply within 24 hours.",
    availabilityLabel: "Current status",
    availabilityValue: "Open to new opportunities",
    locationLabel: "Location",
    responseLabel: "Response time",
    responseValue: "< 24 hours",
    emailLabel: "Email address",
    copyEmail: "Copy email",
    copiedEmail: "Copied!",
    openEmail: "Open email client",
    subjectLabel: "Subject (optional)",
    subjectPlaceholder: "e.g. Backend Architecture, Full Stack Role, AI Consulting...",
    formHeaderTitle: "Send a message",
    formHeaderBadge: "Straight to my inbox",
    sendAnother: "Send another message",
    validation: {
      nameRequired: "Please enter your name (at least 2 characters).",
      emailInvalid: "Please enter a valid email address.",
      messageRequired: "Please tell me a bit more (at least 10 characters).",
    },
    errors: {
      missingApiKey:
        "The email service is not configured on the server yet. You can reach me directly at 11cardona31@gmail.com.",
      sendFailed:
        "Could not send the message right now. Please try again or email me directly.",
    },
  },
} as const;
