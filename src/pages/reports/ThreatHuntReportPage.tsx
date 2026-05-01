import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";
import { DynamicRows } from "./components/DynamicRows";

interface QueryRow extends Record<string, string> { name: string; engine: string; query: string; result: string }

interface Data extends Record<string, unknown> {
  hypothesis: string; mitreTechnique: string; dataSources: string;
  timeframe: string;
  queries: QueryRow[];
  findings: string; truePositives: string; falsePositives: string;
  detectionGaps: string; recommendations: string;
  hunter: string;
}

const empty: Data = {
  hypothesis: "", mitreTechnique: "", dataSources: "", timeframe: "",
  queries: [], findings: "", truePositives: "", falsePositives: "",
  detectionGaps: "", recommendations: "", hunter: "",
};

export default function ThreatHuntReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="threat_hunt"
      titlePt="Relatório de Threat Hunting"
      titleEn="Threat Hunting Report"
      legalNotice="MITRE ATT&CK · TaHiTI methodology · PEAK framework · uso defensivo em telemetria interna autorizada"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div className="md:col-span-2"><Label className="text-xs">{t("Hipótese", "Hypothesis")}</Label><Textarea rows={2} value={d.hypothesis} onChange={(e) => set({ hypothesis: e.target.value })} placeholder={t("Frase verificável. Ex: 'Atacantes estão a usar PowerShell encoded para descarregar payloads de IPs Tor'", "Testable statement. e.g. 'Adversaries are using encoded PowerShell to fetch payloads from Tor IPs'")} /></div>
            <div><Label className="text-xs">MITRE ATT&CK</Label><Input value={d.mitreTechnique} onChange={(e) => set({ mitreTechnique: e.target.value })} placeholder="T1059.001" /></div>
            <div><Label className="text-xs">{t("Janela temporal", "Timeframe")}</Label><Input value={d.timeframe} onChange={(e) => set({ timeframe: e.target.value })} placeholder={t("Ex: últimos 7 dias (-7d)", "e.g. last 7 days (-7d)")} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Fontes de dados", "Data sources")}</Label><Input value={d.dataSources} onChange={(e) => set({ dataSources: e.target.value })} placeholder={t("Ex: Sysmon (4688/1), EDR (CrowdStrike), proxy (Bluecoat), DNS (Pi-hole)", "e.g. Sysmon (4688/1), EDR (CrowdStrike), proxy (Bluecoat), DNS (Pi-hole)")} /></div>
          </div>

          <DynamicRows<QueryRow>
            label={t("Queries executadas", "Executed queries")}
            rows={d.queries}
            empty={{ name: "", engine: "Sigma", query: "", result: "" }}
            onChange={(queries) => set({ queries })}
            fields={[
              { key: "name", label: t("Nome", "Name", "Nom"), placeholder: t("Ex: PS encoded outbound", "e.g. PS encoded outbound"), width: "1.2fr" },
              { key: "engine", label: t("Motor", "Engine"), placeholder: "Sigma / KQL / SPL", width: "1fr" },
              { key: "query", label: "Query", placeholder: "process.cmd contains '-enc'", width: "2.5fr" },
              { key: "result", label: t("Resultado", "Result", "Résultat"), placeholder: t("Ex: 12 hits / 3 TP", "e.g. 12 hits / 3 TP"), width: "1fr" },
            ]}
          />

          <div className="grid md:grid-cols-2 gap-3">
            <div className="md:col-span-2"><Label className="text-xs">{t("Achados", "Findings")}</Label><Textarea rows={4} value={d.findings} onChange={(e) => set({ findings: e.target.value })} placeholder={t("Resume o que foi encontrado e em que hosts/utilizadores. Ex: 3 hosts (WS-DEV-{04,07,11}) com PS encoded a contactar 185.220.x.x", "Summarize what was found and where. e.g. 3 hosts (WS-DEV-{04,07,11}) with encoded PS reaching 185.220.x.x")} /></div>
            <div><Label className="text-xs">{t("True positives", "True positives")}</Label><Textarea rows={3} value={d.truePositives} onChange={(e) => set({ truePositives: e.target.value })} placeholder={t("TPs confirmados + IR ID. Ex: 3 TPs → INC-2026-0042", "Confirmed TPs + IR ID. e.g. 3 TPs → INC-2026-0042")} /></div>
            <div><Label className="text-xs">{t("False positives", "False positives")}</Label><Textarea rows={3} value={d.falsePositives} onChange={(e) => set({ falsePositives: e.target.value })} placeholder={t("FPs comuns + filtros sugeridos. Ex: 9 FPs do agent SCCM — adicionar exclusão por path", "Common FPs + suggested filters. e.g. 9 FPs from SCCM agent — exclude by path")} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Lacunas de deteção", "Detection gaps")}</Label><Textarea rows={3} value={d.detectionGaps} onChange={(e) => set({ detectionGaps: e.target.value })} placeholder={t("O que não consegues detectar e porquê. Ex: sem logs de DNS recursivo dos clientes — adicionar Sysmon ID 22", "What you can't detect and why. e.g. no recursive DNS logs from clients — add Sysmon ID 22")} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Recomendações", "Recommendations")}</Label><Textarea rows={3} value={d.recommendations} onChange={(e) => set({ recommendations: e.target.value })} placeholder={t("Acções concretas. Ex: criar regra Sigma '<link>'; activar AMSI logging; restringir PS via WDAC", "Concrete actions. e.g. create Sigma rule '<link>'; enable AMSI logging; restrict PS via WDAC")} /></div>
            <div><Label className="text-xs">Hunter</Label><Input value={d.hunter} onChange={(e) => set({ hunter: e.target.value })} placeholder={t("Nome + função", "Name + role")} /></div>
          </div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "Threat Hunting Report (TaHiTI)",
          legalLine: "Defensive use only. Internal telemetry. MITRE ATT&CK framework.",
          author: d.hunter, accent: [16, 185, 129],
          sections: [
            { heading: "1. Hypothesis & scope", fields: [{ label: "Hypothesis", value: d.hypothesis }, { label: "MITRE ATT&CK", value: d.mitreTechnique }, { label: "Timeframe", value: d.timeframe }, { label: "Data sources", value: d.dataSources }] },
            { heading: "2. Queries", table: {
              headers: ["Name", "Engine", "Query", "Result"],
              widths: [1.2, 1, 2.5, 1],
              rows: d.queries.map((q) => [q.name, q.engine, q.query, q.result]),
            }},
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
