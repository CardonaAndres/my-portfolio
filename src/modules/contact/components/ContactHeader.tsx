import type { ContactDictionary, Locale } from "@/core/interfaces/i18n.interface";
import { CONTACT_COPY } from "@/modules/contact/constants/contact.constant";

interface ContactHeaderProps {
  dict: ContactDictionary;
  locale: Locale;
}

export const ContactHeader = ({ dict, locale }: ContactHeaderProps) => {
  const copy = CONTACT_COPY[locale];

  return (
    <div className="flex flex-col gap-2 border-b border-border/70 pb-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {copy.kicker}
          </span>
          <span className="text-border hidden sm:inline-block">|</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
            </span>
            <span>{copy.badge}</span>
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          {dict.title}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-snug max-w-xl">
          {dict.subtitle}
        </p>
      </div>
    </div>
  );
};
