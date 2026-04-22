import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Data extends Record<string, unknown> {
  entity: string;
  cnsContact: string;
  detectedAt: string;
  reportingStage: "early_warning_24h" | "notification_72h" | "final_report_1m" | "intermediate";
  serviceImpact: string;
  affectedUsers: string;
  crossBorderImpact: string;
  rootCause: string;
  iocs: string;
  containment: string;
  remediation: string;
  lessonsLearned: string;
  reportedBy: string;
}

const empty: Data = {
  entity: "", cnsContact: "", detectedAt: "", reportingStage: "early_warning_24h",
  serviceImpact: "", affectedUsers: "", crossBorderImpact: "",
  rootCause: "", iocs: "", containment: "", remediation: "", lessonsLearned: "", reportedBy: "",
};

export default function Nis2IncidentReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="nis2_incident"
      titlePt="NIS2 — Notificação de Incidente Significativo"
      titleEn="NIS2 — Significant Incident Notification"
      legalNotice="Diretiva (UE) 2022/2555 Art. 23 · DL 65/2021 · CSIRT/CNCS PT · Lei 46/2018"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="grid md:grid-cols-2 gap-3">
          <div><Label className="text-xs">{t("Entidade essencial/importante", "Essential/important entity")}</Label><Input value={d.entity} onChange={(e) => set({ entity: e.target.value })} placeholder={t("Nome jurídico + classificação NIS2. Ex: Banco XYZ, S.A. (Essencial — Anexo I §3 Banca)", "Legal name + NIS2 class. e.g. Bank XYZ (Essential — Annex I §3 Banking)")} /></div>
          <div><Label className="text-xs">{t("Contacto CSIRT/CNCS", "CSIRT/CNCS contact")}</Label><Input value={d.cnsContact} onChange={(e) => set({ cnsContact: e.target.value })} placeholder={t("Email/telefone CERT. Ex: cert@cncs.gov.pt / +351 …", "CERT email/phone. e.g. cert@cncs.gov.pt / +351…")} /></div>
          <div><Label className="text-xs">{t("Detetado em", "Detected at")}</Label><Input type="datetime-local" value={d.detectedAt} onChange={(e) => set({ detectedAt: e.target.value })} /></div>
          <div>
            <Label className="text-xs">{t("Fase de reporte", "Reporting stage")}</Label>
            <Select value={d.reportingStage} onValueChange={(v) => set({ reportingStage: v as Data["reportingStage"] })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="early_warning_24h">{t("Aviso preliminar (≤ 24h)", "Early warning (≤ 24h)")}</SelectItem>
                <SelectItem value="notification_72h">{t("Notificação de incidente (≤ 72h)", "Incident notification (≤ 72h)")}</SelectItem>
                <SelectItem value="intermediate">{t("Relatório intermédio", "Intermediate report")}</SelectItem>
                <SelectItem value="final_report_1m">{t("Relatório final (≤ 1 mês)", "Final report (≤ 1 month)")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Impacto no serviço", "Service impact")}</Label><Textarea rows={2} value={d.serviceImpact} onChange={(e) => set({ serviceImpact: e.target.value })} placeholder={t("Descreve interrupção e abrangência. Ex: indisponibilidade total do home banking durante 4h; pagamentos SEPA bloqueados", "Describe outage and scope. e.g. full home banking outage 4h; SEPA payments blocked")} /></div>
          <div><Label className="text-xs">{t("Utilizadores afectados (estim.)", "Affected users (est.)")}</Label><Input value={d.affectedUsers} onChange={(e) => set({ affectedUsers: e.target.value })} placeholder={t("Número estimado. Ex: ~120 000 clientes activos", "Estimated count. e.g. ~120,000 active customers")} /></div>
          <div><Label className="text-xs">{t("Impacto transfronteiriço", "Cross-border impact")}</Label><Input value={d.crossBorderImpact} onChange={(e) => set({ crossBorderImpact: e.target.value })} placeholder={t("Outros EM afectados. Ex: ES e FR (sucursais)", "Other MS affected. e.g. ES and FR branches")} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Causa raiz (preliminar/final)", "Root cause (preliminary/final)")}</Label><Textarea rows={2} value={d.rootCause} onChange={(e) => set({ rootCause: e.target.value })} placeholder={t("Vector + vulnerabilidade. Ex: phishing → credenciais admin → exploração CVE-2024-XXXX em Exchange", "Vector + vulnerability. e.g. phishing → admin creds → CVE-2024-XXXX on Exchange")} /></div>
          <div className="md:col-span-2"><Label className="text-xs">IOCs</Label><Textarea rows={3} value={d.iocs} onChange={(e) => set({ iocs: e.target.value })} placeholder={t("Um por linha. IPs, hashes SHA256, domínios C2, URLs. Ex:\n185.220.101.47\nsha256:ab12…\nupdate-portal.example.tk", "One per line. IPs, SHA256 hashes, C2 domains, URLs. e.g.\n185.220.101.47\nsha256:ab12…\nupdate-portal.example.tk")} /></div>
          <div><Label className="text-xs">{t("Contenção", "Containment")}</Label><Textarea rows={3} value={d.containment} onChange={(e) => set({ containment: e.target.value })} placeholder={t("Acções imediatas. Ex: isolamento dos hosts, reset credenciais, bloqueio firewall dos IOCs", "Immediate actions. e.g. host isolation, credential reset, firewall block on IOCs")} /></div>
          <div><Label className="text-xs">{t("Remediação", "Remediation")}</Label><Textarea rows={3} value={d.remediation} onChange={(e) => set({ remediation: e.target.value })} placeholder={t("Correcções definitivas. Ex: patch CVE-XXXX, rotação chaves, MFA obrigatório, revisão GPO", "Permanent fixes. e.g. patch CVE-XXXX, key rotation, mandatory MFA, GPO review")} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Lições aprendidas", "Lessons learned")}</Label><Textarea rows={3} value={d.lessonsLearned} onChange={(e) => set({ lessonsLearned: e.target.value })} placeholder={t("Falhas detectadas e melhorias. Ex: detecção tardia (12h) — adicionar regras Sigma para LOLBins", "Gaps and improvements. e.g. late detection (12h) — add Sigma rules for LOLBins")} /></div>
          <div><Label className="text-xs">{t("Reportado por", "Reported by")}</Label><Input value={d.reportedBy} onChange={(e) => set({ reportedBy: e.target.value })} placeholder={t("Nome + função. Ex: João Silva, CISO", "Name + role. e.g. John Smith, CISO")} /></div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "NIS2 Significant Incident Notification",
          legalLine: "Directive (EU) 2022/2555 Art. 23 · Decree-Law 65/2021 (PT)",
          org: d.entity, author: d.reportedBy, accent: [220, 38, 38],
          sections: [
            { heading: "1. Entity", fields: [{ label: "Entity", value: d.entity }, { label: "CSIRT/CNCS contact", value: d.cnsContact }] },
            { heading: "2. Timing", fields: [{ label: "Detected at", value: d.detectedAt }, { label: "Reporting stage", value: d.reportingStage }] },
            { heading: "3. Impact", fields: [
              { label: "Service impact", value: d.serviceImpact },
              { label: "Affected users", value: d.affectedUsers },
              { label: "Cross-border impact", value: d.crossBorderImpact },
            ]},
            { heading: "4. Root cause & IOCs", fields: [{ label: "Root cause", value: d.rootCause }, { label: "IOCs", value: d.iocs }] },
            { heading: "5. Response", fields: [{ label: "Containment", value: d.containment }, { label: "Remediation", value: d.remediation }] },
            { heading: "6. Lessons learned", body: d.lessonsLearned },
          ],
        });
        doc.save(`nis2-incident-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
