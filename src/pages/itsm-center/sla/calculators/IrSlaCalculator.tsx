import { Badge } from "@/components/ui/badge";
import { useLang } from "@/contexts/LanguageContext";

const IR_MATRIX = [
  { sev: "SEV1", pt: "Crítico (ransomware, data breach)", en: "Critical (ransomware, breach)", ackMin: 15,  contH: 1,  eradH: 8,  recH: 24 },
  { sev: "SEV2", pt: "Alto (intrusão confirmada)",        en: "High (confirmed intrusion)",     ackMin: 30,  contH: 4,  eradH: 24, recH: 72 },
  { sev: "SEV3", pt: "Médio (malware contido / phishing)", en: "Medium (contained malware)",    ackMin: 120, contH: 8,  eradH: 72, recH: 168 },
  { sev: "SEV4", pt: "Baixo (policy violation)",          en: "Low (policy violation)",          ackMin: 240, contH: 24, eradH: 168, recH: 336 },
];

export function IrSlaCalculator() {
  const { t, pick } = useLang();
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
            <th className="py-2 pr-3">Sev</th>
            <th className="py-2 pr-3">{t("Tipo", "Type")}</th>
            <th className="py-2 pr-3">{t("ACK (min)", "ACK (min)")}</th>
            <th className="py-2 pr-3">{t("Contenção (h)", "Containment (h)")}</th>
            <th className="py-2 pr-3">{t("Erradicação (h)", "Eradication (h)")}</th>
            <th className="py-2 pr-3">{t("Recuperação (h)", "Recovery (h)")}</th>
          </tr>
        </thead>
        <tbody>
          {IR_MATRIX.map((r) => (
            <tr key={r.sev} className="border-t border-border/40">
              <td className="py-2 pr-3"><Badge variant="outline">{r.sev}</Badge></td>
              <td className="py-2 pr-3">{pick(r.pt, r.en)}</td>
              <td className="py-2 pr-3 font-mono">{r.ackMin}</td>
              <td className="py-2 pr-3 font-mono">{r.contH}</td>
              <td className="py-2 pr-3 font-mono">{r.eradH}</td>
              <td className="py-2 pr-3 font-mono">{r.recH}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-muted-foreground mt-2">
        {t("Matriz alinhada a NIST SP 800-61r2 e ISO/IEC 27035-1. Ajusta no playbook.", "Aligned to NIST SP 800-61r2 and ISO/IEC 27035-1. Tune in your playbook.")}
      </p>
    </div>
  );
}
