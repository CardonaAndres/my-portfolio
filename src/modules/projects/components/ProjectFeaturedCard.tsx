"use client";

import { ExternalLink, Maximize2, Sparkles } from "lucide-react";
import { GithubIcon, TechIcon } from "@/core/components/icons";
import { ProjectMedia } from "@/modules/projects/components/ProjectMedia";
import type { Locale } from "@/core/interfaces/i18n.interface";
import type { ProjectItem } from "@/modules/projects/interfaces/project.interface";

interface ProjectFeaturedCardProps {
  project: ProjectItem;
  locale: Locale;
  onSelect?: (project: ProjectItem) => void;
  onExpandImage?: (project: ProjectItem) => void;
}

export const ProjectFeaturedCard = ({
  project,
  locale,
  onSelect,
  onExpandImage,
}: ProjectFeaturedCardProps) => {
  return (
    <article
      onClick={() => onSelect?.(project)}
      className="w-full rounded-2xl border border-border/80 bg-card/85 dark:bg-[#0c121e]/90 p-3.5 sm:p-4 shadow-xs hover:border-blue-500/50 transition-all duration-200 group flex flex-col gap-3 cursor-pointer"
    >
      {/* 1. Preview Compacto + Métricas Clave */}
      <div className="flex flex-col gap-2">
        <ProjectMedia
          media={project.media}
          className="aspect-auto h-[175px] sm:h-[200px]"
          onExpand={onExpandImage ? () => onExpandImage(project) : undefined}
          expandLabel={locale === "es" ? "Ampliar" : "Expand"}
        />

        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {project.metrics.map((metric, idx) => {
              const label =
                typeof metric.label === "string"
                  ? metric.label
                  : metric.label[locale];
              const value =
                typeof metric.value === "string"
                  ? metric.value
                  : metric.value[locale];

              return (
                <div
                  key={`${label}-${idx}`}
                  className="min-w-0 rounded-xl border border-border/80 bg-muted/40 dark:bg-[#131a28]/80 px-2 py-1.5 text-center flex flex-col justify-center"
                >
                  <span className="font-mono text-xs font-bold text-foreground truncate">
                    {value}
                  </span>
                  <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider mt-0.5 truncate">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. Información Principal */}
      <div className="flex flex-col gap-2.5">
        {/* Fila de Metadata: Badge, Año y Estado */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-mono text-[10px] font-semibold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-blue-500" />
              {locale === "es" ? "Destacado" : "Featured"}
            </span>
            <span className="text-border text-xs">·</span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {project.year}
            </span>
          </div>

          <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
            ● {project.status[locale]}
          </span>
        </div>

        {/* Título y Tagline condensados */}
        <div>
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
            {project.title[locale]}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
            {project.tagline[locale]}
          </p>
        </div>

        {/* Stack Tecnológico (máx 6 chips) */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted/50 dark:bg-[#151b27] border border-border/70 font-mono text-[10px] text-muted-foreground group-hover:text-foreground transition-colors"
            >
              <TechIcon
                name={tech.toLowerCase().replace(/[^a-z0-9]/g, "")}
                className="w-3 h-3 shrink-0"
                size={12}
              />
              <span>{tech}</span>
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="font-mono text-[10px] text-muted-foreground px-1">
              +{project.technologies.length - 6}
            </span>
          )}
        </div>

        {/* Acciones: Detalle Completo (Modal) + Demo / Código */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-border/50">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.(project);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold shadow-xs transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>
              {locale === "es" ? "Ver Detalle Completo" : "Full Case Study"}
            </span>
          </button>

          <div className="flex items-center gap-2">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 font-mono text-xs font-semibold transition-all cursor-pointer"
              >
                <span>{locale === "es" ? "Demo" : "Live"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border/80 bg-card hover:bg-muted font-mono text-xs font-semibold text-foreground hover:border-blue-500/40 transition-all cursor-pointer"
              >
                <GithubIcon className="w-3.5 h-3.5" size={14} />
                <span>{locale === "es" ? "Código" : "Code"}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
