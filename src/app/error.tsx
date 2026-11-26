"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { DEFAULT_LOCALE } from "@/core/constants/i18n.constant";

interface GlobalErrorProps {
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full rounded-2xl border border-border/80 bg-card/85 dark:bg-[#0c121e]/90 p-6 sm:p-8 text-center flex flex-col items-center gap-4 shadow-xs">
        <span className="font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
          500 {"//"} RUNTIME_ERROR
        </span>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Algo salió mal
        </h1>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Ocurrió un error inesperado al cargar esta vista. Intenta recargar o volver al inicio.
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 text-sm font-semibold shadow-sm transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reintentar</span>
          </button>

          <Link
            href={`/${DEFAULT_LOCALE}`}
            className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card hover:bg-muted px-4 py-2.5 text-sm font-semibold text-foreground transition-colors"
          >
            <span>Inicio</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
