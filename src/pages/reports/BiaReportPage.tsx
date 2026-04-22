import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Data extends Record<string, unknown> {
  organization: string; process: string; owner: string;
  rto: string; rpo: string; mtpd: string;
  financialImpact: string; reputationalImpact: string; legalImpact: string;
  dependencies: string; resourcesNeeded: string; alternatives: string;
}
const empty: Data = { organization: "", process: "", owner: "", rto: "", rpo: "", mtpd: "", financialImpact: "", reputationalImpact: "", legalImpact: "", dependencies: "", resourcesNeeded: "", alternatives: "" };

export default function BiaReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="bia"
      titlePt="BIA — Análise de Impacto no Negócio"
      titleEn="BIA — Business Impact Analysis"
      legalNotice="ISO 22301:2019 §8.2.2 · ENISA Business Continuity · NIS2 Art. 21 (medidas de gestão de risco)"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="grid md:grid-cols-2 gap-3">
          <div><Label className="text-xs">{t("Organização", "Organization")}</Label><Input value={d.organization} onChange={(e) => set({ organization: e.target.value })} placeholder={t("Ex: Hospital São João, EPE", "e.g. Acme Health Ltd.")} /></div>
          <div><Label className="text-xs">{t("Processo crítico", "Critical process")}</Label><Input value={d.process} onChange={(e) => set({ process: e.target.value })} placeholder={t("Ex: Emissão de receituário electrónico", "e.g. Electronic prescription issuance")} /></div>
          <div><Label className="text-xs">{t("Responsável", "Owner")}</Label><Input value={d.owner} onChange={(e) => set({ owner: e.target.value })} placeholder={t("Nome + cargo. Ex: Maria Santos, Dir. SI", "Name + role. e.g. Jane Doe, IT Director")} /></div>
          <div><Label className="text-xs">RTO</Label><Input value={d.rto} onChange={(e) => set({ rto: e.target.value })} placeholder={t("Tempo máx. de recuperação. Ex: 4h", "Max recovery time. e.g. 4h")} /></div>
          <div><Label className="text-xs">RPO</Label><Input value={d.rpo} onChange={(e) => set({ rpo: e.target.value })} placeholder={t("Perda máx. de dados aceitável. Ex: 1h", "Max acceptable data loss. e.g. 1h")} /></div>
          <div><Label className="text-xs">MTPD</Label><Input value={d.mtpd} onChange={(e) => set({ mtpd: e.target.value })} placeholder={t("Período máx. tolerável de disrupção. Ex: 24h", "Max tolerable disruption. e.g. 24h")} /></div>
          <div><Label className="text-xs">{t("Impacto financeiro", "Financial impact")}</Label><Textarea rows={3} value={d.financialImpact} onChange={(e) => set({ financialImpact: e.target.value })} placeholder={t("Quantifica perdas por hora/dia: receita, multas, custos extra. Ex: ~12k€/h em receita perdida + 50k€ multa RGPD potencial", "Quantify hourly/daily losses: revenue, fines, extra costs. e.g. ~€12k/h lost revenue + €50k potential GDPR fine")} /></div>
          <div><Label className="text-xs">{t("Impacto reputacional", "Reputational impact")}</Label><Textarea rows={3} value={d.reputationalImpact} onChange={(e) => set({ reputationalImpact: e.target.value })} placeholder={t("Confiança de clientes, cobertura mediática, fuga para concorrência. Ex: perda estimada de 5% clientes em 6 meses", "Customer trust, media coverage, churn. e.g. estimated 5% customer loss over 6 months")} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Impacto legal/regulatório", "Legal/regulatory impact")}</Label><Textarea rows={2} value={d.legalImpact} onChange={(e) => set({ legalImpact: e.target.value })} placeholder={t("Obrigações violadas e sanções. Ex: notificação CNPD em 72h (RGPD Art. 33); coima até 4% volume neg.", "Breached obligations and sanctions. e.g. DPA notification within 72h (GDPR Art. 33); fine up to 4% turnover")} /></div>
          <div><Label className="text-xs">{t("Dependências (sistemas, fornecedores, pessoas)", "Dependencies (systems, suppliers, people)")}</Label><Textarea rows={3} value={d.dependencies} onChange={(e) => set({ dependencies: e.target.value })} placeholder={t("Lista o que o processo precisa para funcionar. Ex: AD, Office 365, fornecedor X (SLA 99,9%), equipa de 3 admins", "List required dependencies. e.g. AD, Office 365, vendor X (99.9% SLA), 3-admin team")} /></div>
          <div><Label className="text-xs">{t("Recursos mínimos necessários", "Minimum resources required")}</Label><Textarea rows={3} value={d.resourcesNeeded} onChange={(e) => set({ resourcesNeeded: e.target.value })} placeholder={t("Mínimo para operar em modo degradado. Ex: 2 servidores, 1 admin, link 100Mbps", "Minimum for degraded mode. e.g. 2 servers, 1 admin, 100Mbps link")} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Procedimentos alternativos", "Workaround procedures")}</Label><Textarea rows={3} value={d.alternatives} onChange={(e) => set({ alternatives: e.target.value })} placeholder={t("Como continuar se o processo principal falhar. Ex: receituário em papel pré-impresso até 8h; depois activar DR site", "How to continue if main process fails. e.g. paper-based fallback up to 8h; then activate DR site")} /></div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "Business Impact Analysis (ISO 22301)", legalLine: "ISO 22301:2019 §8.2.2",
          org: d.organization, author: d.owner, accent: [99, 102, 241],
          sections: [
            { heading: "1. Process", fields: [{ label: "Process", value: d.process }, { label: "Owner", value: d.owner }] },
            { heading: "2. Recovery objectives", fields: [{ label: "RTO", value: d.rto }, { label: "RPO", value: d.rpo }, { label: "MTPD", value: d.mtpd }] },
            { heading: "3. Impact assessment", fields: [{ label: "Financial", value: d.financialImpact }, { label: "Reputational", value: d.reputationalImpact }, { label: "Legal/regulatory", value: d.legalImpact }] },
            { heading: "4. Dependencies & resources", fields: [{ label: "Dependencies", value: d.dependencies }, { label: "Resources", value: d.resourcesNeeded }, { label: "Workarounds", value: d.alternatives }] },
          ],
        });
        doc.save(`bia-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
