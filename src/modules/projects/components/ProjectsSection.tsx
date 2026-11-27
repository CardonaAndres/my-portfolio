"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, FolderGit2 } from "lucide-react";
import type { Locale } from "@/core/interfaces/i18n.interface";
import type { ProjectItem } from "@/modules/projects/interfaces/project.interface";
import { PROJECTS_DATA } from "@/modules/projects/constants/projects.constant";
import { ProjectsHeader } from "@/modules/projects/components/ProjectsHeader";
import { ProjectsAvatarCard } from "@/modules/projects/components/ProjectsAvatarCard";
import { ProjectFeaturedCard } from "@/modules/projects/components/ProjectFeaturedCard";
import { ProjectCard } from "@/modules/projects/components/ProjectCard";
import { ProjectModal } from "@/modules/projects/components/ProjectModal";
import { ProjectImageLightbox } from "@/modules/projects/components/ProjectImageLightbox";
import { useImageLightbox } from "@/modules/projects/hooks/useImageLightbox";

interface ProjectsSectionProps {
  locale: Locale;
}

const FEATURED_SHORT_LABELS: Record<string, Record<Locale, string>> = {
  "pedbox-ia-mcp-platform": { es: "PedBox AI", en: "PedBox AI" },
  "pedbox-b2c-multitenant": { es: "B2C Cloud", en: "B2C Cloud" },
  "newstetic-sst-microservices": { es: "New Stetic SST", en: "New Stetic SST" },
  "monitoring-system-observability": { es: "Observabilidad", en: "Observability" },
};

const getShortTabLabel = (project: ProjectItem, locale: Locale): string => {
  const custom = FEATURED_SHORT_LABELS[project.id]?.[locale];
  if (custom) return custom;
  const beforeColon = project.title[locale].split(":")[0]?.trim() ?? project.title[locale];
  return beforeColon.length <= 16 ? beforeColon : `${beforeColon.slice(0, 14).trim()}…`;
};

export const ProjectsSection = ({ locale }: ProjectsSectionProps) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [activeFeaturedIndex, setActiveFeaturedIndex] = useState(0);
  const lightbox = useImageLightbox();

  const handleExpandProjectImages = (project: ProjectItem) => {
    const rawMedia = [project.media, ...(project.gallery ?? [])];
    const uniqueImages = rawMedia.filter(
      (item, index, self) =>
        item.type === "image" && index === self.findIndex((m) => m.url === item.url),
    );
    lightbox.openLightbox(uniqueImages, 0);
  };

  // Proyectos destacados (sección superior izquierda)
  const featuredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((p) => p.isFeatured);
  }, []);

  // Proyectos complementarios (segunda sección en cuadrícula)
  const gridProjects = useMemo(() => {
    return PROJECTS_DATA.filter((p) => !p.isFeatured);
  }, []);

  const safeIndex =
    featuredProjects.length > 0
      ? activeFeaturedIndex % featuredProjects.length
      : 0;
  const activeFeaturedProject = featuredProjects[safeIndex];

  const handlePrevFeatured = () => {
    if (featuredProjects.length === 0) return;
    setActiveFeaturedIndex((prev) =>
      prev === 0 ? featuredProjects.length - 1 : prev - 1,
    );
  };

  const handleNextFeatured = () => {
    if (featuredProjects.length === 0) return;
    setActiveFeaturedIndex((prev) => (prev + 1) % featuredProjects.length);
  };

  return (
    <section
      id="projects"
      aria-label={
        locale === "es"
          ? "Proyectos y casos de estudio destacados"
          : "Featured projects and case studies"
      }
      className="scroll-mt-24 sm:scroll-mt-28 py-10 sm:py-12 border-b border-border/80 overflow-x-clip"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-8">
        {/* 1. Cabecera Editorial Limpia */}
        <ProjectsHeader locale={locale} totalProjects={PROJECTS_DATA.length} />

        {/* 2. Sección Principal: Izquierda Showcase Destacado (1 en pantalla con Dock de Tabs), Derecha Avatar 3D */}
        {activeFeaturedProject && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Columna Izquierda (7 columnas): Dock de Tabs + Tarjeta Destacada */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              {/* Dock Único de Selección + Flechas Prev/Next */}
              {featuredProjects.length > 1 && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-1.5 sm:p-1 rounded-xl border border-border/80 bg-muted/35 dark:bg-[#0c121e]/80">
                  <div
                    role="tablist"
                    aria-label={
                      locale === "es"
                        ? "Seleccionar proyecto destacado"
                        : "Select featured project"
                    }
                    className="grid grid-cols-2 sm:flex sm:flex-1 w-full items-center gap-1.5 sm:gap-1"
                  >
                    {featuredProjects.map((project, index) => {
                      const isActive = index === safeIndex;
                      return (
                        <button
                          key={project.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveFeaturedIndex(index)}
                          className={`w-full sm:flex-1 px-3 py-2 sm:px-2.5 sm:py-1.5 rounded-lg font-mono text-[11px] sm:text-[10.5px] text-center transition-all cursor-pointer truncate ${
                            isActive
                              ? "bg-blue-600 text-white font-semibold shadow-sm shadow-blue-600/25 border border-blue-500/40 sm:border-transparent"
                              : "bg-card/60 sm:bg-transparent border border-border/60 sm:border-transparent text-muted-foreground hover:text-foreground hover:bg-background/70"
                          }`}
                        >
                          {getShortTabLabel(project, locale)}
                        </button>
                      );
                    })}
                  </div>

                  <div className="hidden sm:flex items-center gap-1 pl-1.5 border-l border-border/60 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrevFeatured}
                      aria-label={
                        locale === "es"
                          ? "Proyecto destacado anterior"
                          : "Previous featured project"
                      }
                      className="w-7 h-7 rounded-lg hover:bg-background/80 text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextFeatured}
                      aria-label={
                        locale === "es"
                          ? "Siguiente proyecto destacado"
                          : "Next featured project"
                      }
                      className="w-7 h-7 rounded-lg hover:bg-background/80 text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Tarjeta Destacada Activa */}
              <ProjectFeaturedCard
                project={activeFeaturedProject}
                locale={locale}
                onSelect={setSelectedProject}
                onExpandImage={handleExpandProjectImages}
              />
            </div>

            {/* Columna Derecha (5 columnas): Avatar 3D con Badges Flotantes y Criterios Técnicos (Intacta) */}
            <div className="w-full lg:col-span-5">
              <ProjectsAvatarCard locale={locale} />
            </div>
          </div>
        )}

        {/* 3. Segunda Sección: Más Proyectos & Arquitecturas */}
        {gridProjects.length > 0 && (
          <div className="space-y-6 pt-2">
            <div className="flex items-center justify-between border-b border-border/50 pb-3">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                  {locale === "es"
                    ? `Más Proyectos & Arquitecturas (${gridProjects.length})`
                    : `More Projects & Architectures (${gridProjects.length})`}
                </span>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground hidden sm:inline-block">
                {locale === "es"
                  ? "Código fuente & métricas disponibles"
                  : "Source code & metrics available"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {gridProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  locale={locale}
                  onSelect={setSelectedProject}
                  onExpandImage={handleExpandProjectImages}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal interactivo con todo el detalle técnico y galería multimedia */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        locale={locale}
        isLightboxOpen={lightbox.isOpen}
        onExpandImage={lightbox.openLightbox}
      />

      {/* Visor Lightbox Mobile-First para diagramas y capturas en pantalla completa */}
      <ProjectImageLightbox
        isOpen={lightbox.isOpen}
        images={lightbox.images}
        activeIndex={lightbox.activeIndex}
        zoom={lightbox.zoom}
        locale={locale}
        onClose={lightbox.closeLightbox}
        onPrev={lightbox.prevImage}
        onNext={lightbox.nextImage}
        onZoomIn={lightbox.zoomIn}
        onZoomOut={lightbox.zoomOut}
        onResetZoom={lightbox.resetZoom}
        onToggleZoom={lightbox.toggleZoom}
      />
    </section>
  );
};
