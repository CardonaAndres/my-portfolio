"use client";

import type { Locale } from "@/core/interfaces/i18n.interface";

interface ProjectsHeaderProps {
  locale: Locale;
  totalProjects: number;
}

export const ProjectsHeader = ({ locale, totalProjects }: ProjectsHeaderProps) => {
  return (
    <div className="flex flex-col gap-2 border-b border-border/70 pb-3.5">
      {/* 1. Fila Superior: Kicker + Total de proyectos */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {locale === "es" ? "// 02. PROYECTOS" : "// 02. PROJECTS"}
          </span>
          <span className="text-border hidden sm:inline-block">|</span>
          <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 hidden sm:inline-flex">
            {locale === "es" ? "Producción & Open Source" : "Production & Open Source"}
          </span>
        </div>

        <span className="font-mono text-[11px] text-muted-foreground font-medium">
          {locale === "es"
            ? `${totalProjects} Proyectos`
            : `${totalProjects} Projects`}
        </span>
      </div>

      {/* 2. Título Editorial y Subtítulo en línea en desktop */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          {locale === "es"
            ? "Sistemas de Alto Impacto & Arquitectura"
            : "High-Impact Systems & Architecture"}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-snug max-w-md">
          {locale === "es"
            ? "Plataformas multi-tenant, pipelines de IA y arquitecturas distribuidas."
            : "Multi-tenant platforms, AI pipelines, and distributed architectures."}
        </p>
      </div>
    </div>
  );
};
