"use client";

import Link from "next/link";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/core/components/icons";
import { SITE_CONFIG } from "@/core/config/site.config";
import type {
  FooterDictionary,
  Locale,
  NavDictionary,
} from "@/core/interfaces/i18n.interface";

interface FooterProps {
  currentLocale: Locale;
  dict: FooterDictionary;
  navDict: NavDictionary;
}

export const Footer = ({ currentLocale, dict, navDict }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const navItems = [
    { label: navDict.home, href: `/${currentLocale}` },
    { label: navDict.projects, href: `/${currentLocale}#projects` },
    { label: navDict.experience, href: `/${currentLocale}#experience` },
    { label: navDict.skills, href: `/${currentLocale}#skills` },
    { label: navDict.contact, href: `/${currentLocale}#contact` },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-border/80 bg-card/50 dark:bg-[#0a101c]/90">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Bloque Superior: Marca, Navegación y Conexión */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-border/60">
          {/* Columna 1: Identidad y Propuesta */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <Link
              href={`/${currentLocale}`}
              className="inline-flex items-center gap-2.5 w-fit group select-none"
              aria-label="Andrés Cardona - Inicio"
            >
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white font-mono text-xs font-bold shadow-xs shadow-blue-600/25 group-hover:scale-105 transition-transform">
                AC
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-background" />
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold tracking-tight text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {SITE_CONFIG.shortName}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  dev
                </span>
              </div>
            </Link>

            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              {SITE_CONFIG.role[currentLocale]}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-0.5 font-mono text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>{SITE_CONFIG.location}</span>
              </span>
              <span className="text-border">·</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>
                  {currentLocale === "es" ? "Disponible" : "Available"}
                </span>
              </span>
            </div>
          </div>

          {/* Columna 2: Navegación Rápida */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-foreground">
              {currentLocale === "es" ? "Navegación" : "Navigation"}
            </span>
            <nav
              aria-label={
                currentLocale === "es"
                  ? "Navegación del pie de página"
                  : "Footer navigation"
              }
              className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors w-fit"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Columna 3: Redes y Volver Arriba */}
          <div className="md:col-span-3 flex flex-col justify-between gap-4 md:items-end">
            <div className="flex flex-col gap-3 md:items-end">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-foreground">
                {currentLocale === "es" ? "Conectar" : "Connect"}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={SITE_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="w-9 h-9 rounded-xl border border-border/80 bg-card hover:bg-muted hover:border-blue-500/40 text-muted-foreground hover:text-foreground flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <GithubIcon className="w-4 h-4" size={16} />
                </a>
                <a
                  href={SITE_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="w-9 h-9 rounded-xl border border-border/80 bg-card hover:bg-blue-600/10 hover:border-blue-500/40 text-muted-foreground hover:text-[#0A66C2] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <LinkedinIcon className="w-4 h-4" size={16} />
                </a>
                <a
                  href={SITE_CONFIG.links.email}
                  aria-label="Email"
                  title={SITE_CONFIG.email}
                  className="w-9 h-9 rounded-xl border border-border/80 bg-card hover:bg-blue-600/10 hover:border-blue-500/40 text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-1.5 w-fit px-3 py-1.5 rounded-lg border border-border/80 bg-card hover:bg-muted hover:border-blue-500/40 font-mono text-[11px] font-medium text-muted-foreground hover:text-foreground transition-all cursor-pointer active:scale-95"
            >
              <span>
                {currentLocale === "es" ? "Volver arriba" : "Back to top"}
              </span>
              <ArrowUp className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            </button>
          </div>
        </div>

        {/* Barra Inferior: Copyright y Stack */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            &copy; {currentYear} {SITE_CONFIG.shortName}. {dict.rights}
          </p>
          <p className="font-mono text-[11px] text-muted-foreground/80">
            {dict.designedWith}
          </p>
        </div>
      </div>
    </footer>
  );
};
