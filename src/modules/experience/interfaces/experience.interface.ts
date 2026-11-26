import type { Locale } from "@/core/interfaces/i18n.interface";

export type LocalizedExperienceMetricText = string | Record<Locale, string>;

export interface ExperienceMetric {
  label: LocalizedExperienceMetricText;
  value: LocalizedExperienceMetricText;
}

export interface ExperienceProduct {
  id: string;
  title: {
    es: string;
    en: string;
  };
  role?: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
  achievements?: {
    es: string[];
    en: string[];
  };
  metrics?: ExperienceMetric[];
  technologies: string[];
  url?: string;
  type?: "production" | "internal" | "client";
  isFeatured?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: {
    es: string;
    en: string;
  };
  period: {
    es: string;
    en: string;
  };
  location: string;
  isCurrent?: boolean;
  contractType?: {
    es: string;
    en: string;
  };
  summary?: {
    es: string;
    en: string;
  };
  products: ExperienceProduct[];
}

export interface EducationItem {
  id: string;
  type: "degree" | "language";
  title: {
    es: string;
    en: string;
  };
  institution: string;
  location: string;
  badge: {
    es: string;
    en: string;
  };
  detail: {
    es: string;
    en: string;
  };
}

export interface ExperienceSectionProps {
  locale: Locale;
}
