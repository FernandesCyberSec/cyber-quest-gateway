import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Data extends Record<string, unknown> {
  hypothesis: string; mitreTechnique: string; dataSources: string;
  queries: string; timeframe: string;
  findings: string; truePositives: string; falsePositives: string;
  detectionGaps: string; recommendations: string;
  hunter: string;
}
const empty: Data = { hypothesis: "", mitreTechnique: "", dataSources: "", queries: "", timeframe: "", findings: "", truePositives: "", falsePositives: "", detectionGaps: "", recommendations: "", hunter: "" };

export default function ThreatHuntReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="threat_hunt"
      titlePt="Relatório de Threat Hunting"
      titleEn="Threat Hunting Report"
      legalNotice="MITRE ATT&CK · TaHiTI methodology · PEAK framework"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="grid md:grid-cols-2 gap-3">
          <div className="md:col-span-2"><Label className="text-xs">{t("Hipótese", "Hypothesis")}</Label><Textarea rows={2} value={d.hypothesis} onChange={(e) => set({ hypothesis: e.target.value })} /></div>
          <div><Label className="text-xs">MITRE ATT&CK</Label><Input value={d.mitreTechnique} onChange={(e) => set({ mitreTechnique: e.target.value })} placeholder="T1059.001" /></div>
          <div><Label className="text-xs">{t("Janela temporal", "Timeframe")}</Label><Input value={d.timeframe} onChange={(e) => set({ timeframe: e.target.value })} placeholder="ex: -7d" /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Fontes de dados (Sysmon, EDR, proxy…)", "Data sources (Sysmon, EDR, proxy…)")}</Label><Input value={d.dataSources} onChange={(e) => set({ dataSources: e.target.value })} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Queries (Sigma/KQL/SPL)", "Queries (Sigma/KQL/SPL)")}</Label><Textarea rows={6} value={d.queries} onChange={(e) => set({ queries: e.target.value })} className="font-mono text-xs" /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Achados", "Findings")}</Label><Textarea rows={4} value={d.findings} onChange={(e) => set({ findings: e.target.value })} /></div>
          <div><Label className="text-xs">{t("True positives", "True positives")}</Label><Textarea rows={3} value={d.truePositives} onChange={(e) => set({ truePositives: e.target.value })} /></div>
          <div><Label className="text-xs">{t("False positives", "False positives")}</Label><Textarea rows={3} value={d.falsePositives} onChange={(e) => set({ falsePositives: e.target.value })} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Lacunas de deteção", "Detection gaps")}</Label><Textarea rows={3} value={d.detectionGaps} onChange={(e) => set({ detectionGaps: e.target.value })} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Recomendações (regras Sigma/Yara, hardening)", "Recommendations (Sigma/YARA rules, hardening)")}</Label><Textarea rows={3} value={d.recommendations} onChange={(e) => set({ recommendations: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Hunter", "Hunter")}</Label><Input value={d.hunter} onChange={(e) => set({ hunter: e.target.value })} /></div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "Threat Hunting Report (TaHiTI)",
          legalLine: "Defensive use only. Internal telemetry. MITRE ATT&CK framework.",
          author: d.hunter, accent: [16, 185, 129],
          sections: [
            { heading: "1. Hypothesis & scope", fields: [{ label: "Hypothesis", value: d.hypothesis }, { label: "MITRE ATT&CK", value: d.mitreTechnique }, { label: "Timeframe", value: d.timeframe }, { label: "Data sources", value: d.dataSources }] },
            { heading: "2. Queries", body: d.queries },
            { heading: "3. Findings", fields: [{ label: "Findings", value: d.findings }, { label: "True positives", value: d.truePositives }, { label: "False positives", value: d.falsePositives }] },
            { heading: "4. Detection gaps", body: d.detectionGaps },
            { heading: "5. Recommendations", body: d.recommendations },
          ],
        });
        doc.save(`threat-hunt-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
