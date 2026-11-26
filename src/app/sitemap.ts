import type { MetadataRoute } from "next";
import { LOCALES } from "@/core/constants/i18n.constant";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://andrescardona.dev"
).replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: {
        es: `${SITE_URL}/es`,
        en: `${SITE_URL}/en`,
      },
    },
  }));
}
