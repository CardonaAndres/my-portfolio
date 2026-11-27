"use client";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { ProjectImageLightboxProps } from "@/modules/projects/interfaces/project.interface";

export const ProjectImageLightbox = ({
  isOpen,
  images,
  activeIndex,
  zoom,
  locale,
  onClose,
  onPrev,
  onNext,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onToggleZoom,
}: ProjectImageLightboxProps) => {
  if (!isOpen || images.length === 0) return null;

  const currentImage = images[activeIndex] ?? images[0];
  if (!currentImage) return null;

  const isZoomed = zoom > 1;
  const hasMultiple = images.length > 1;
  const isSvg = currentImage.url.endsWith(".svg");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        locale === "es"
          ? `Visor ampliado: ${currentImage.alt}`
          : `Expanded viewer: ${currentImage.alt}`
      }
      className="fixed inset-0 z-[70] flex flex-col bg-slate-950/95 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
    >
      {/* 1. Barra Superior Mobile-First: Contador, Título y Botón Cerrar grande para tacto */}
      <header
        className="flex items-center justify-between gap-2.5 px-3 sm:px-5 py-3 border-b border-white/10 bg-slate-950/90 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 min-w-0">
          {hasMultiple && (
            <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30 shrink-0">
              {activeIndex + 1} / {images.length}
            </span>
          )}
          <p className="font-mono text-xs sm:text-sm text-slate-200 truncate">
            {currentImage.alt}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={locale === "es" ? "Cerrar visor de imagen" : "Close image viewer"}
          className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 active:scale-95 text-slate-200 hover:text-white flex items-center justify-center transition-all cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* 2. Lienzo Central con Scroll 2D Nativo para Zoom (ideal en móvil para diagramas) */}
      <div
        className={`relative flex-1 overflow-auto touch-pan-x touch-pan-y p-2 sm:p-6 ${
          isZoomed ? "block" : "flex items-center justify-center"
        }`}
        onClick={onClose}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
            onToggleZoom();
          }}
          style={isZoomed ? { width: `${zoom * 100}%` } : undefined}
          className={`relative transition-[width] duration-200 ease-out select-none ${
            isZoomed
              ? "mx-auto max-w-none cursor-zoom-out"
              : "w-full max-w-6xl flex items-center justify-center cursor-zoom-in"
          }`}
        >
          <Image
            src={currentImage.url}
            alt={currentImage.alt}
            width={1600}
            height={1000}
            priority
            unoptimized={isSvg}
            sizes="100vw"
            className={`w-full h-auto rounded-lg sm:rounded-xl border border-white/10 bg-slate-900/70 shadow-2xl object-contain ${
              isZoomed ? "max-h-none" : "max-h-[calc(100dvh-10.5rem)]"
            }`}
          />
        </div>
      </div>

      {/* 3. Dock Inferior de Controles (Zona del pulgar en móvil) */}
      <footer
        className="flex flex-col items-center gap-1.5 px-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-white/10 bg-slate-950/90 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-1 rounded-2xl border border-white/15 bg-slate-900/90 shadow-lg">
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label={locale === "es" ? "Imagen anterior" : "Previous image"}
                className="w-10 h-10 rounded-xl hover:bg-white/10 active:scale-95 text-slate-200 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label={locale === "es" ? "Siguiente imagen" : "Next image"}
                className="w-10 h-10 rounded-xl hover:bg-white/10 active:scale-95 text-slate-200 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="w-px h-5 bg-white/15 mx-0.5" aria-hidden="true" />
            </>
          )}

          <button
            type="button"
            onClick={onZoomOut}
            disabled={zoom <= 1}
            aria-label={locale === "es" ? "Alejar imagen" : "Zoom out"}
            className="w-10 h-10 rounded-xl hover:bg-white/10 active:scale-95 disabled:opacity-35 disabled:pointer-events-none text-slate-200 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <ZoomOut className="w-4.5 h-4.5" />
          </button>

          <button
            type="button"
            onClick={onResetZoom}
            aria-label={locale === "es" ? "Restablecer zoom" : "Reset zoom"}
            className="min-w-16 h-10 px-2.5 rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 font-mono text-xs font-semibold text-blue-300 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <span>{Math.round(zoom * 100)}%</span>
            {isZoomed && <RotateCcw className="w-3 h-3 text-slate-400" />}
          </button>

          <button
            type="button"
            onClick={onZoomIn}
            disabled={zoom >= 3}
            aria-label={locale === "es" ? "Acercar imagen" : "Zoom in"}
            className="w-10 h-10 rounded-xl hover:bg-white/10 active:scale-95 disabled:opacity-35 disabled:pointer-events-none text-slate-200 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <ZoomIn className="w-4.5 h-4.5" />
          </button>
        </div>

        <p className="font-mono text-[10px] text-slate-400 text-center">
          <span className="sm:hidden">
            {isZoomed
              ? locale === "es"
                ? "Desliza para recorrer · Toca para ajustar"
                : "Pan to explore · Tap to fit"
              : locale === "es"
                ? "Toca el diagrama para hacer zoom"
                : "Tap diagram to zoom in"}
          </span>
          <span className="hidden sm:inline">
            {locale === "es"
              ? "Click en la imagen para zoom · +/- para escalar · Esc para cerrar"
              : "Click image to zoom · +/- to scale · Esc to close"}
          </span>
        </p>
      </footer>
    </div>
  );
};
