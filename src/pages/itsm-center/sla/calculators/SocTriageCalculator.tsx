import { Badge } from "@/components/ui/badge";
import { useLang } from "@/contexts/LanguageContext";

const SOC_PRIO = [
  { id: "P1", pt: "Crítico — IOC confirmado", en: "Critical — confirmed IOC", triageMin: 10, contMin: 60 },
  { id: "P2", pt: "Alto — alerta correlacionado", en: "High — correlated alert", triageMin: 30, contMin: 240 },
  { id: "P3", pt: "Médio — alerta isolado", en: "Medium — isolated alert", triageMin: 120, contMin: 480 },
  { id: "P4", pt: "Baixo — informativo", en: "Low — informational", triageMin: 240, contMin: 1440 },
];

export function SocTriageCalculator() {
  const { t, pick } = useLang();
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
            <th className="py-2 pr-3">{t("Prioridade", "Priority")}</th>
            <th className="py-2 pr-3">{t("Cenário", "Scenario")}</th>
            <th className="py-2 pr-3">{t("Triagem (min)", "Triage (min)")}</th>
            <th className="py-2 pr-3">{t("Resposta inicial (min)", "Initial response (min)")}</th>
          </tr>
        </thead>
        <tbody>
          {SOC_PRIO.map((p) => (
            <tr key={p.id} className="border-t border-border/40">
              <td className="py-2 pr-3"><Badge variant="outline">{p.id}</Badge></td>
              <td className="py-2 pr-3">{pick(p.pt, p.en)}</td>
              <td className="py-2 pr-3 font-mono">{p.triageMin}</td>
              <td className="py-2 pr-3 font-mono">{p.contMin}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-muted-foreground mt-2">
        {t("Calibra com o teu SOAR — P1 paged 24/7, P4 next business day.", "Calibrate with your SOAR — P1 paged 24/7, P4 next business day.")}
      </p>
    </div>
  );
}
