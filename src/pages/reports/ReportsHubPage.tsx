import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Shield, Bug, Search, ClipboardCheck, BarChart3, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLang } from "@/contexts/LanguageContext";
import { REPORT_TEMPLATES } from "@/shared/lib/reportDrafts";

const categoryStyle = {
  GRC: { icon: ClipboardCheck, cls: "border-primary/30 bg-primary/5 text-primary" },
  SecOps: { icon: Shield, cls: "border-warning/30 bg-warning/5 text-warning" },
  BlueTeam: { icon: Search, cls: "border-accent/30 bg-accent/5 text-accent" },
  OffSec: { icon: Bug, cls: "border-destructive/30 bg-destructive/5 text-destructive" },
} as const;

type Category = keyof typeof categoryStyle;
const CATEGORIES: Category[] = ["GRC", "SecOps", "BlueTeam", "OffSec"];

export default function ReportsHubPage() {
  const { t, lang } = useLang();

  // Group templates: category → subcategory → items
  const groups = useMemo(() => {
    return CATEGORIES.map((cat) => {
      const items = REPORT_TEMPLATES.filter((r) => r.category === cat);
      const subs = new Map<string, typeof items>();
      items.forEach((r) => {
        const arr = subs.get(r.subcategory) ?? [];
        arr.push(r);
        subs.set(r.subcategory, arr);
      });
      return { cat, total: items.length, subs: Array.from(subs.entries()) };
    });
  }, []);

  // All sub-categories open by default
  const [openKey, setOpenKey] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    groups.forEach((g) => g.subs.forEach(([sub]) => (init[`${g.cat}::${sub}`] = true)));
    return init;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <header className="space-y-2">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 ring-2 ring-primary/30 flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{t("Relatórios-tipo", "Report templates")}</h1>
              <p className="text-sm text-muted-foreground">
                {t(
                  "Modelos editáveis em conformidade com RGPD, ISO 27001/27005/22301, NIS2, NIST CSF/SP 800-53/61, MITRE ATT&CK, OWASP, PTES, TIBER-EU. Rascunhos guardados localmente.",
                  "Editable templates aligned with GDPR, ISO 27001/27005/22301, NIS2, NIST CSF/SP 800-53/61, MITRE ATT&CK, OWASP, PTES, TIBER-EU. Drafts saved locally.",
                )}
              </p>
            </div>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link to="/reports/stats">
              <BarChart3 className="h-4 w-4 mr-1.5" />
              {t("Estatísticas", "Statistics")}
            </Link>
          </Button>
        </div>
      </header>

      {groups.map(({ cat, total, subs }) => {
        if (!total) return null;
        const Icon = categoryStyle[cat].icon;
        return (
          <section key={cat} className="space-y-3">
            <div className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{cat}</h2>
              <span className="text-[10px] text-muted-foreground/70 font-mono">({total})</span>
            </div>

            <div className="space-y-3">
              {subs.map(([subName, subItems]) => {
                const key = `${cat}::${subName}`;
                const open = openKey[key];
                return (
                  <div key={key} className="rounded-lg border border-border/60 bg-card/30">
                    <button
                      type="button"
                      onClick={() => setOpenKey((p) => ({ ...p, [key]: !p[key] }))}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left hover:bg-secondary/40 rounded-t-lg transition-colors"
                      aria-expanded={open}
                    >
                      <div className="flex items-center gap-2">
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${open ? "" : "-rotate-90"}`}
                        />
                        <span className="text-xs font-semibold text-foreground">{subName}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">{subItems.length}</span>
                      </div>
                    </button>

                    {open && (
                      <div className="grid md:grid-cols-2 gap-3 p-3 pt-1">
                        {subItems.map((r) => (
                          <Card key={r.key} className="hover:border-primary/40 transition">
                            <CardHeader className="pb-2">
                              <div className="flex items-start justify-between gap-2">
                                <CardTitle className="text-sm">{lang === "pt" ? r.titlePt : r.titleEn}</CardTitle>
                                <Badge variant="outline" className={`text-[10px] shrink-0 ${categoryStyle[cat].cls}`}>
                                  {cat}
                                </Badge>
                              </div>
                              <CardDescription className="text-xs">
                                {lang === "pt" ? r.descPt : r.descEn}
                              </CardDescription>
                            </CardHeader>
                            <CardContent className="flex items-center justify-between gap-2 pt-0">
                              <p className="text-[10px] font-mono text-muted-foreground truncate">{r.legal}</p>
                              <Link
                                to={r.route}
                                className="text-xs font-medium text-primary hover:underline shrink-0"
                              >
                                {t("Abrir →", "Open →")}
                              </Link>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      <p className="text-[11px] text-muted-foreground text-center pt-4">
        {t(
          "Os modelos são apoio educativo. Adapta o conteúdo à tua organização e valida com o teu DPO/Jurídico antes de publicar.",
          "Templates are educational scaffolding. Adapt the content to your organization and validate with your DPO/Legal team before publication.",
        )}
      </p>
    </div>
  );
}
