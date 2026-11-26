"use client";

import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/core/components/icons";
import { SITE_CONFIG } from "@/core/config/site.config";
import type { Locale } from "@/core/interfaces/i18n.interface";
import { CONTACT_COPY } from "@/modules/contact/constants/contact.constant";

interface ContactChannelsCardProps {
  locale: Locale;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

export const ContactChannelsCard = ({
  locale,
  copiedEmail,
  onCopyEmail,
}: ContactChannelsCardProps) => {
  const copy = CONTACT_COPY[locale];

  return (
    <div className="h-full rounded-2xl border border-border/80 bg-card/85 dark:bg-[#0c121e]/90 p-4 sm:p-5 shadow-xs flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-3.5">
        {/* Cabecera de la tarjeta */}
        <div className="space-y-1">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
            {copy.directTitle}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {copy.directSubtitle}
          </p>
        </div>

        {/* Metadata compacta en 2 columnas: ubicación y respuesta */}
        <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-2.5 font-mono text-xs">
          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-muted/40 dark:bg-[#131a28]/80 border border-border/70">
            <span className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <MapPin className="w-3.5 h-3.5" />
            </span>
            <div className="flex flex-col min-w-0">
              <span className="text-[9.5px] uppercase tracking-wider text-muted-foreground truncate">
                {copy.locationLabel}
              </span>
              <span className="text-[11px] font-semibold text-foreground truncate">
                {SITE_CONFIG.location}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-muted/40 dark:bg-[#131a28]/80 border border-border/70">
            <span className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <Clock className="w-3.5 h-3.5" />
            </span>
            <div className="flex flex-col min-w-0">
              <span className="text-[9.5px] uppercase tracking-wider text-muted-foreground truncate">
                {copy.responseLabel}
              </span>
              <span className="text-[11px] font-semibold text-foreground truncate">
                {copy.responseValue}
              </span>
            </div>
          </div>
        </div>

        {/* Correo directo con acción de copiar */}
        <div className="rounded-xl border border-border/80 bg-muted/30 dark:bg-[#111827]/70 p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
              <Mail className="w-3.5 h-3.5" />
              <span>{copy.emailLabel}</span>
            </span>
            <a
              href={SITE_CONFIG.links.email}
              aria-label={copy.openEmail}
              className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <span>mailto</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <a
              href={SITE_CONFIG.links.email}
              className="font-mono text-xs font-semibold text-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate min-w-0"
            >
              {SITE_CONFIG.email}
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              aria-label={copy.copyEmail}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border/80 bg-card hover:bg-muted text-[11px] font-mono font-semibold text-foreground hover:border-blue-500/40 transition-all cursor-pointer shrink-0 active:scale-95"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {copy.copiedEmail}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>{locale === "es" ? "Copiar" : "Copy"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Redes Sociales (LinkedIn y GitHub) */}
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 pt-3.5 border-t border-border/60">
        <a
          href={SITE_CONFIG.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-2 p-2.5 rounded-xl border border-border/80 bg-card/70 hover:bg-blue-600/10 hover:border-blue-500/40 transition-all duration-200"
        >
          <div className="flex items-center gap-2 min-w-0">
            <LinkedinIcon
              className="w-4.5 h-4.5 text-muted-foreground group-hover:text-[#0A66C2] transition-colors shrink-0"
              size={18}
            />
            <span className="font-mono text-xs font-semibold text-foreground truncate">
              LinkedIn
            </span>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
        </a>

        <a
          href={SITE_CONFIG.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-2 p-2.5 rounded-xl border border-border/80 bg-card/70 hover:bg-muted hover:border-blue-500/40 transition-all duration-200"
        >
          <div className="flex items-center gap-2 min-w-0">
            <GithubIcon
              className="w-4.5 h-4.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0"
              size={18}
            />
            <span className="font-mono text-xs font-semibold text-foreground truncate">
              GitHub
            </span>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
        </a>
      </div>
    </div>
  );
};
