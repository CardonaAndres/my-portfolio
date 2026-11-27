"use client";

import { useCallback, useEffect, useState } from "react";
import type { ProjectMedia } from "@/modules/projects/interfaces/project.interface";

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export const useImageLightbox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [images, setImages] = useState<readonly ProjectMedia[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(MIN_ZOOM);

  const openLightbox = useCallback(
    (nextImages: readonly ProjectMedia[], initialIndex = 0) => {
      const onlyImages = nextImages.filter((item) => item.type === "image");
      if (onlyImages.length === 0) return;

      const safeIndex = Math.max(0, Math.min(initialIndex, onlyImages.length - 1));
      setImages(onlyImages);
      setActiveIndex(safeIndex);
      setZoom(MIN_ZOOM);
      setIsOpen(true);
    },
    [],
  );

  const closeLightbox = useCallback(() => {
    setIsOpen(false);
    setZoom(MIN_ZOOM);
  }, []);

  const nextImage = useCallback(() => {
    setActiveIndex((prev) => (images.length > 0 ? (prev + 1) % images.length : 0));
    setZoom(MIN_ZOOM);
  }, [images.length]);

  const prevImage = useCallback(() => {
    setActiveIndex((prev) =>
      images.length > 0 ? (prev === 0 ? images.length - 1 : prev - 1) : 0,
    );
    setZoom(MIN_ZOOM);
  }, [images.length]);

  const zoomIn = useCallback(() => {
    setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(1))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((prev) => Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(1))));
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(MIN_ZOOM);
  }, []);

  const toggleZoom = useCallback(() => {
    setZoom((prev) => (prev > MIN_ZOOM ? MIN_ZOOM : 2));
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeLightbox();
      } else if (e.key === "ArrowRight" && images.length > 1) {
        nextImage();
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        prevImage();
      } else if (e.key === "+" || e.key === "=") {
        zoomIn();
      } else if (e.key === "-") {
        zoomOut();
      } else if (e.key === "0") {
        resetZoom();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, images.length, closeLightbox, nextImage, prevImage, zoomIn, zoomOut, resetZoom]);

  return {
    isOpen,
    images,
    activeIndex,
    zoom,
    openLightbox,
    closeLightbox,
    nextImage,
    prevImage,
    zoomIn,
    zoomOut,
    resetZoom,
    toggleZoom,
  };
};
