import { Link } from "react-router-dom";
import { FileText, Shield, Bug, Search, ClipboardCheck, BarChart3 } from "lucide-react";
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

export default function ReportsHubPage() {
  const { t, lang } = useLang();

  const groups = (["GRC", "SecOps", "BlueTeam", "OffSec"] as const).map((cat) => ({
    cat,
    items: REPORT_TEMPLATES.filter((r) => r.category === cat),
  }));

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
                  "Modelos editáveis em conformidade com RGPD, ISO 27001, NIS2, NIST SP 800-61, ISO 22301, MITRE ATT&CK, PTES e OWASP. Rascunhos guardados na cloud, exportação para PDF no browser.",
                  "Editable templates aligned with GDPR, ISO 27001, NIS2, NIST SP 800-61, ISO 22301, MITRE ATT&CK, PTES and OWASP. Drafts stored in the cloud, PDF export in-browser.",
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

      {groups.map(({ cat, items }) => {
        if (!items.length) return null;
        const Icon = categoryStyle[cat].icon;
        return (
          <section key={cat} className="space-y-3">
            <div className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{cat}</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {items.map((r) => (
                <Card key={r.key} className="hover:border-primary/40 transition">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base">{lang === "pt" ? r.titlePt : r.titleEn}</CardTitle>
                      <Badge variant="outline" className={`text-[10px] ${categoryStyle[cat].cls}`}>{cat}</Badge>
                    </div>
                    <CardDescription>{lang === "pt" ? r.descPt : r.descEn}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <p className="text-[10px] font-mono text-muted-foreground">{r.legal}</p>
                    <Link
                      to={r.route}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      {t("Abrir →", "Open →")}
                    </Link>
                  </CardContent>
                </Card>
              ))}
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
