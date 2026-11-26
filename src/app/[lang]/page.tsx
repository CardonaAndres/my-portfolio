import { Suspense } from "react";
import type { Metadata } from "next";
import type { Locale } from "@/core/interfaces/i18n.interface";
import { DEFAULT_LOCALE, LOCALES } from "@/core/constants/i18n.constant";
import { getDictionary } from "@/core/i18n";
import { SITE_CONFIG } from "@/core/config/site.config";
import { HeroSection } from "@/modules/hero";
import { ProjectsSection } from "@/modules/projects";
import { ExperienceSection } from "@/modules/experience";
import { ContactSection } from "@/modules/contact";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = LOCALES.includes(lang as Locale)
    ? (lang as Locale)
    : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://andrescardona.dev";
  const title = `${SITE_CONFIG.shortName} | ${dict.hero.role}`;
  const description = dict.hero.description;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        es: "/es",
        en: "/en",
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "es" ? "es_CO" : "en_US",
      siteName: SITE_CONFIG.shortName,
      url: `/${locale}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

async function HomeContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ lang: string }>;
}) {
  const { lang } = await paramsPromise;
  const locale: Locale = LOCALES.includes(lang as Locale)
    ? (lang as Locale)
    : DEFAULT_LOCALE;
    
  const dict = await getDictionary(locale);

  return (
    <main className="flex flex-col">
      {/* 1. Hero & Stack Tecnológico */}
      <HeroSection dict={dict.hero} locale={locale} />

      {/* 2. Proyectos & Casos de Estudio */}
      <ProjectsSection locale={locale} />

      {/* 3. Experiencia Profesional (Incluye Pilares de Ingeniería + Acordeón de Empresas) */}
      <ExperienceSection locale={locale} />

      {/* 4. Contacto & Canales Directos */}
      <ContactSection dict={dict.contact} locale={locale} />
    </main>
  );
}

export default function HomePage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="container mx-auto max-w-5xl px-4 sm:px-6 py-20">
          <div className="h-96 rounded-xl bg-card border border-border animate-pulse" />
        </main>
      }
    >
      <HomeContent paramsPromise={params} />
    </Suspense>
  );
}
