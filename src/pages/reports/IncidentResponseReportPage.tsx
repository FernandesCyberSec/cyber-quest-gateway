import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";
import { DynamicRows } from "./components/DynamicRows";

interface IocRow extends Record<string, string> { type: string; value: string; context: string }
interface AssetRow extends Record<string, string> { name: string; ip: string; role: string; impact: string }
interface TimelineRow extends Record<string, string> { ts: string; event: string; source: string }

interface Data extends Record<string, unknown> {
  incidentId: string; severity: "low" | "medium" | "high" | "critical";
  detectedAt: string; closedAt: string;
  detection: string; triage: string;
  containment: string; eradication: string; recovery: string;
  rootCause: string;
  iocs: IocRow[]; assets: AssetRow[]; timeline: TimelineRow[];
  mitreTechniques: string;
  lessonsLearned: string; followUp: string;
  responder: string;
}

const empty: Data = {
  incidentId: "", severity: "medium", detectedAt: "", closedAt: "",
  detection: "", triage: "", containment: "", eradication: "", recovery: "",
  rootCause: "", iocs: [], assets: [], timeline: [], mitreTechniques: "",
  lessonsLearned: "", followUp: "", responder: "",
};

export default function IncidentResponseReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="incident_response"
      titlePt="Relatório de Resposta a Incidente"
      titleEn="Incident Response Report"
      legalNotice="NIST SP 800-61r2 · ENISA CSIRT good practices · MITRE ATT&CK · NIS2 reporting where applicable"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div><Label className="text-xs">{t("ID do incidente", "Incident ID")}</Label><Input value={d.incidentId} onChange={(e) => set({ incidentId: e.target.value })} /></div>
            <div>
              <Label className="text-xs">{t("Severidade", "Severity")}</Label>
              <Select value={d.severity} onValueChange={(v) => set({ severity: v as Data["severity"] })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem><SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem><SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">{t("Detetado em", "Detected at")}</Label><Input type="datetime-local" value={d.detectedAt} onChange={(e) => set({ detectedAt: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Encerrado em", "Closed at")}</Label><Input type="datetime-local" value={d.closedAt} onChange={(e) => set({ closedAt: e.target.value })} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Detecção", "Detection")}</Label><Textarea rows={2} value={d.detection} onChange={(e) => set({ detection: e.target.value })} /></div>
            <div className="md:col-span-2"><Label className="text-xs">Triage</Label><Textarea rows={2} value={d.triage} onChange={(e) => set({ triage: e.target.value })} /></div>
            <div><Label className="text-xs">Containment</Label><Textarea rows={3} value={d.containment} onChange={(e) => set({ containment: e.target.value })} /></div>
            <div><Label className="text-xs">Eradication</Label><Textarea rows={3} value={d.eradication} onChange={(e) => set({ eradication: e.target.value })} /></div>
            <div className="md:col-span-2"><Label className="text-xs">Recovery</Label><Textarea rows={2} value={d.recovery} onChange={(e) => set({ recovery: e.target.value })} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Causa raiz", "Root cause")}</Label><Textarea rows={2} value={d.rootCause} onChange={(e) => set({ rootCause: e.target.value })} /></div>
          </div>

          <DynamicRows<TimelineRow>
            label={t("Linha do tempo", "Timeline")}
            rows={d.timeline}
            empty={{ ts: "", event: "", source: "" }}
            onChange={(timeline) => set({ timeline })}
            fields={[
              { key: "ts", label: t("Hora UTC", "UTC time"), placeholder: "2026-04-19T10:42Z", width: "1.2fr" },
              { key: "event", label: t("Evento", "Event"), placeholder: t("Alerta SIEM", "SIEM alert"), width: "2.5fr" },
              { key: "source", label: t("Fonte", "Source"), placeholder: "Sysmon / EDR / SIEM", width: "1.2fr" },
            ]}
          />

          <DynamicRows<IocRow>
            label="IOCs"
            rows={d.iocs}
            empty={{ type: "", value: "", context: "" }}
            onChange={(iocs) => set({ iocs })}
            fields={[
              { key: "type", label: t("Tipo", "Type"), placeholder: "IP / SHA256 / Domain", width: "1fr" },
              { key: "value", label: t("Valor", "Value"), placeholder: "1.2.3.4", width: "2fr" },
              { key: "context", label: t("Contexto", "Context"), placeholder: t("C2 confirmado", "Confirmed C2"), width: "1.5fr" },
            ]}
          />

          <DynamicRows<AssetRow>
            label={t("Activos afetados", "Affected assets")}
            rows={d.assets}
            empty={{ name: "", ip: "", role: "", impact: "" }}
            onChange={(assets) => set({ assets })}
            fields={[
              { key: "name", label: t("Nome", "Name"), placeholder: "WS-FIN-01", width: "1.2fr" },
              { key: "ip", label: "IP", placeholder: "10.0.5.42", width: "1fr" },
              { key: "role", label: t("Função", "Role"), placeholder: t("Workstation", "Workstation"), width: "1.2fr" },
              { key: "impact", label: t("Impacto", "Impact"), placeholder: t("Confidencialidade", "Confidentiality"), width: "1.4fr" },
            ]}
          />

          <div className="grid md:grid-cols-2 gap-3">
            <div className="md:col-span-2"><Label className="text-xs">MITRE ATT&CK</Label><Textarea rows={2} value={d.mitreTechniques} onChange={(e) => set({ mitreTechniques: e.target.value })} placeholder="T1566, T1078, …" /></div>
            <div><Label className="text-xs">{t("Lições aprendidas", "Lessons learned")}</Label><Textarea rows={3} value={d.lessonsLearned} onChange={(e) => set({ lessonsLearned: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Acções de seguimento", "Follow-up actions")}</Label><Textarea rows={3} value={d.followUp} onChange={(e) => set({ followUp: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Respondente principal", "Lead responder")}</Label><Input value={d.responder} onChange={(e) => set({ responder: e.target.value })} /></div>
          </div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: `Incident Response (NIST SP 800-61r2) · Severity: ${d.severity}`,
          legalLine: "NIST SP 800-61r2 · ENISA CSIRT · MITRE ATT&CK",
          author: d.responder, accent: [234, 88, 12],
          sections: [
            { heading: "1. Identification", fields: [{ label: "Incident ID", value: d.incidentId }, { label: "Severity", value: d.severity }, { label: "Detected at", value: d.detectedAt }, { label: "Closed at", value: d.closedAt }] },
            { heading: "2. Detection & triage", fields: [{ label: "Detection", value: d.detection }, { label: "Triage", value: d.triage }] },
            { heading: "3. Containment, eradication, recovery", fields: [{ label: "Containment", value: d.containment }, { label: "Eradication", value: d.eradication }, { label: "Recovery", value: d.recovery }] },
            { heading: "4. Root cause", body: d.rootCause },
            { heading: "5. Timeline", table: {
              headers: ["UTC", "Event", "Source"], widths: [1.2, 2.5, 1.2],
              rows: d.timeline.map((r) => [r.ts, r.event, r.source]),
            }},
            { heading: "6. IOCs", table: {
              headers: ["Type", "Value", "Context"], widths: [1, 2, 1.5],
              rows: d.iocs.map((r) => [r.type, r.value, r.context]),
            }},
            { heading: "7. Affected assets", table: {
              headers: ["Name", "IP", "Role", "Impact"], widths: [1.2, 1, 1.2, 1.4],
              rows: d.assets.map((r) => [r.name, r.ip, r.role, r.impact]),
            }},
            { heading: "8. MITRE ATT&CK", body: d.mitreTechniques },
            { heading: "9. Lessons learned & follow-up", fields: [{ label: "Lessons learned", value: d.lessonsLearned }, { label: "Follow-up", value: d.followUp }] },
          ],
        });
        doc.save(`ir-${d.incidentId || "draft"}-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
