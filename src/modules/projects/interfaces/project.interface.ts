import type { Locale } from "@/core/interfaces/i18n.interface";

export type ProjectCategory = "all" | "fullstack" | "ai" | "backend" | "cloud";

export type ProjectMediaType = "image" | "video";

export interface ProjectMedia {
  type: ProjectMediaType;
  url: string;
  poster?: string;
  alt: string;
  aspectRatio?: "16/9" | "4/3" | "square";
  fit?: "cover" | "contain";
}

export type LocalizedMetricText = string | Record<Locale, string>;

export interface ProjectMetric {
  label: LocalizedMetricText;
  value: LocalizedMetricText;
}

export interface ProjectLinks {
  live?: string;
  github?: string;
  docs?: string;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  isFeatured?: boolean;
  status: {
    es: string;
    en: string;
  };
  year: string;
  title: {
    es: string;
    en: string;
  };
  tagline: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
  architecture?: {
    es: string;
    en: string;
  };
  myRole?: {
    es: string;
    en: string;
  };
  challenge?: {
    es: string;
    en: string;
  };
  solution?: {
    es: string;
    en: string;
  };
  media: ProjectMedia;
  gallery?: readonly ProjectMedia[];
  technologies: readonly string[];
  highlights: {
    es: readonly string[];
    en: readonly string[];
  };
  metrics: readonly ProjectMetric[];
  links: ProjectLinks;
}

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  locale: Locale;
  isLightboxOpen?: boolean;
  onExpandImage?: (images: readonly ProjectMedia[], initialIndex: number) => void;
}

export interface ProjectImageLightboxProps {
  isOpen: boolean;
  images: readonly ProjectMedia[];
  activeIndex: number;
  zoom: number;
  locale: Locale;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onToggleZoom: () => void;
}

export interface ProjectsSectionProps {
  locale: Locale;
}
