import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DEFAULT_LOCALE } from "@/core/constants/i18n.constant";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full rounded-2xl border border-border/80 bg-card/85 dark:bg-[#0c121e]/90 p-6 sm:p-8 text-center flex flex-col items-center gap-4 shadow-xs">
        <span className="font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
          404 {"//"} NOT_FOUND
        </span>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Página no encontrada
        </h1>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          La ruta que buscas no existe o fue movida. Puedes regresar al inicio del portafolio.
        </p>

        <Link
          href={`/${DEFAULT_LOCALE}`}
          className="mt-2 inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al inicio</span>
        </Link>
      </div>
    </main>
  );
}
