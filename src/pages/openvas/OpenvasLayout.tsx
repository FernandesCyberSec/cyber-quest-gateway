import { ReactNode } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { ShieldAlert, Download, LayoutDashboard, FileCode2, ListChecks, GraduationCap } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

type Item = { to: string; labelPt: string; labelEn: string; icon: typeof ShieldAlert };

export const OPENVAS_NAV: Item[] = [
  { to: "/openvas", labelPt: "Visão Geral", labelEn: "Overview", icon: ShieldAlert },
  { to: "/openvas/instalacao", labelPt: "Instalação & Alvos", labelEn: "Install & Targets", icon: Download },
  { to: "/openvas/relatorios", labelPt: "Relatórios & Severidade", labelEn: "Reports & Severity", icon: LayoutDashboard },
  { to: "/openvas/configuracoes", labelPt: "Scan Configs & NVTs", labelEn: "Scan Configs & NVTs", icon: FileCode2 },
  { to: "/openvas/checklist", labelPt: "Checklist do Laboratório", labelEn: "Lab Checklist", icon: ListChecks },
  { to: "/openvas/estudo", labelPt: "Estudo (Quiz & Flashcards)", labelEn: "Study (Quiz & Flashcards)", icon: GraduationCap },
];

export function OpenvasShell({ children }: { children?: ReactNode }) {
  const { t, pick } = useLang();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <aside
        className="rounded-xl border border-border/60 bg-card/40 backdrop-blur p-3 lg:sticky lg:top-20 lg:self-start"
        aria-label={t("Navegação OpenVAS", "OpenVAS navigation")}
      >
        <div className="px-2 pb-3 mb-2 border-b border-border/50">
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
            {t("Gestão de Vulnerabilidades", "Vulnerability Management")}
          </div>
          <h2 className="text-sm font-semibold text-foreground">OpenVAS / Greenbone</h2>
        </div>
        <nav className="space-y-0.5">
          {OPENVAS_NAV.map((s) => {
            const I = s.icon;
            return (
              <NavLink
                key={s.to}
                to={s.to}
                end={s.to === "/openvas"}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-md px-2.5 py-2 text-[13px] transition-colors ${
                    isActive
                      ? "bg-emerald-500/15 text-emerald-300 border-l-2 -ml-[2px] border-emerald-400"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                  }`
                }
              >
                <I className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{pick(s.labelPt, s.labelEn)}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
      <section className="min-w-0">{children ?? <Outlet />}</section>
    </div>
  );
}

export function OpenvasPageHeader({ kicker, titlePt, titleEn, descPt, descEn }: {
  kicker: string; titlePt: string; titleEn: string; descPt: string; descEn: string;
}) {
  const { t } = useLang();
  return (
    <header className="mb-6">
      <div className="text-[10px] uppercase tracking-[0.18em] text-emerald-400 font-mono mb-1">{kicker}</div>
      <h1 className="text-2xl md:text-3xl font-bold text-foreground">{t(titlePt, titleEn)}</h1>
      <p className="mt-2 text-sm text-muted-foreground max-w-3xl leading-relaxed">{t(descPt, descEn)}</p>
    </header>
  );
}
