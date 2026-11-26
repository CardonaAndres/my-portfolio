import { GraduationCap, Languages, MapPin } from "lucide-react";
import type { Locale } from "@/core/interfaces/i18n.interface";
import { EDUCATION_DATA } from "@/modules/experience/constants/experience.constant";

interface EducationStripProps {
  locale: Locale;
}

export const EducationStrip = ({ locale }: EducationStripProps) => {
  return (
    <div className="flex flex-col gap-4 pt-2">
      {/* Cabecera compacta de Educación & Idiomas */}
      <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2.5">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
          {locale === "es" ? "Educación & Idiomas" : "Education & Languages"}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground hidden sm:inline-block">
          {locale === "es"
            ? "Formación académica y competencia bilingüe"
            : "Academic background & bilingual proficiency"}
        </span>
      </div>

      {/* Tarjetas compactas en 2 columnas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {EDUCATION_DATA.map((item) => {
          const Icon = item.type === "degree" ? GraduationCap : Languages;

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-border/80 bg-card/80 dark:bg-[#0c121e]/85 p-4 sm:p-5 flex flex-col gap-3 shadow-xs hover:border-blue-500/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground truncate">
                      {item.title[locale]}
                    </h3>
                    <span className="text-xs font-medium text-muted-foreground truncate">
                      {item.institution}
                    </span>
                  </div>
                </div>

                <span className="font-mono text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 shrink-0">
                  {item.badge[locale]}
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.detail[locale]}
              </p>

              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground/80 pt-1 border-t border-border/40">
                <MapPin className="w-3 h-3 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>{item.location}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
