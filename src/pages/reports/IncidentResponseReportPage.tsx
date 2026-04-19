import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Data extends Record<string, unknown> {
  incidentId: string; severity: "low" | "medium" | "high" | "critical";
  detectedAt: string; closedAt: string;
  detection: string; triage: string;
  containment: string; eradication: string; recovery: string;
  rootCause: string; iocs: string;
  affectedAssets: string; mitreTechniques: string;
  lessonsLearned: string; followUp: string;
  responder: string;
}
const empty: Data = { incidentId: "", severity: "medium", detectedAt: "", closedAt: "", detection: "", triage: "", containment: "", eradication: "", recovery: "", rootCause: "", iocs: "", affectedAssets: "", mitreTechniques: "", lessonsLearned: "", followUp: "", responder: "" };

export default function IncidentResponseReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="incident_response"
      titlePt="Relatório de Resposta a Incidente"
      titleEn="Incident Response Report"
      legalNotice="NIST SP 800-61r2 · ENISA CSIRT good practices · MITRE ATT&CK"
      emptyData={empty}
      renderForm={(d, set) => (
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
          <div><Label className="text-xs">IOCs</Label><Textarea rows={3} value={d.iocs} onChange={(e) => set({ iocs: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Activos afetados", "Affected assets")}</Label><Textarea rows={3} value={d.affectedAssets} onChange={(e) => set({ affectedAssets: e.target.value })} /></div>
          <div className="md:col-span-2"><Label className="text-xs">MITRE ATT&CK</Label><Textarea rows={2} value={d.mitreTechniques} onChange={(e) => set({ mitreTechniques: e.target.value })} placeholder="T1566, T1078, …" /></div>
          <div><Label className="text-xs">{t("Lições aprendidas", "Lessons learned")}</Label><Textarea rows={3} value={d.lessonsLearned} onChange={(e) => set({ lessonsLearned: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Acções de seguimento", "Follow-up actions")}</Label><Textarea rows={3} value={d.followUp} onChange={(e) => set({ followUp: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Respondente principal", "Lead responder")}</Label><Input value={d.responder} onChange={(e) => set({ responder: e.target.value })} /></div>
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
            { heading: "4. Root cause & indicators", fields: [{ label: "Root cause", value: d.rootCause }, { label: "IOCs", value: d.iocs }, { label: "Affected assets", value: d.affectedAssets }, { label: "MITRE ATT&CK", value: d.mitreTechniques }] },
            { heading: "5. Lessons learned & follow-up", fields: [{ label: "Lessons learned", value: d.lessonsLearned }, { label: "Follow-up", value: d.followUp }] },
          ],
        });
        doc.save(`ir-${d.incidentId || "draft"}-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
