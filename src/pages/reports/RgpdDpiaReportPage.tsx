import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Data extends Record<string, unknown> {
  controller: string;
  dpo: string;
  processingPurpose: string;
  legalBasis: string;
  dataSubjects: string;
  dataCategories: string;
  specialCategories: string;
  recipients: string;
  transfers: string;
  retention: string;
  necessity: string;
  proportionality: string;
  rightsMeasures: string;
  riskLikelihood: "low" | "medium" | "high";
  riskSeverity: "low" | "medium" | "high";
  riskDescription: string;
  mitigations: string;
  residualRisk: string;
  dpoOpinion: string;
  consultation: string;
  reviewDate: string;
}

const empty: Data = {
  controller: "", dpo: "",
  processingPurpose: "", legalBasis: "consent",
  dataSubjects: "", dataCategories: "", specialCategories: "none",
  recipients: "", transfers: "", retention: "",
  necessity: "", proportionality: "", rightsMeasures: "",
  riskLikelihood: "medium", riskSeverity: "medium",
  riskDescription: "", mitigations: "", residualRisk: "",
  dpoOpinion: "", consultation: "", reviewDate: "",
};

export default function RgpdDpiaReportPage() {
  const { t } = useLang();

  return (
    <ReportShell<Data>
      template="rgpd_dpia"
      titlePt="DPIA — Avaliação de Impacto sobre a Proteção de Dados"
      titleEn="DPIA — Data Protection Impact Assessment"
      legalNotice="RGPD Art. 35 (UE 2016/679) · Lei 58/2019 · CNPD Reg. 798/2018 · WP29 Guidelines on DPIA (wp248rev.01)"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-5">
          {/* 1. Identification */}
          <fieldset className="border rounded-lg p-3 space-y-2">
            <legend className="text-xs uppercase tracking-wider px-1 font-mono text-muted-foreground">
              {t("1. Identificação", "1. Identification")}
            </legend>
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">{t("Responsável pelo tratamento", "Data controller")}</Label>
                <Input value={d.controller} onChange={(e) => set({ controller: e.target.value })} maxLength={200} placeholder={t("Ex: Acme Lda. — NIPC 500000000, Lisboa", "e.g. Acme Ltd. — VAT 500000000, Lisbon")} />
              </div>
              <div>
                <Label className="text-xs">{t("Encarregado de Proteção de Dados (DPO)", "Data Protection Officer (DPO)")}</Label>
                <Input value={d.dpo} onChange={(e) => set({ dpo: e.target.value })} maxLength={200} placeholder={t("Nome, contacto, email do DPO", "DPO name, contact, email")} />
              </div>
            </div>
          </fieldset>

          {/* 2. Processing description */}
          <fieldset className="border rounded-lg p-3 space-y-2">
            <legend className="text-xs uppercase tracking-wider px-1 font-mono text-muted-foreground">
              {t("2. Descrição sistemática do tratamento", "2. Systematic description of processing")}
            </legend>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="md:col-span-2">
                <Label className="text-xs">{t("Finalidade", "Purpose")}</Label>
                <Textarea rows={2} value={d.processingPurpose} onChange={(e) => set({ processingPurpose: e.target.value })} placeholder={t("Descreve a finalidade concreta do tratamento. Ex: gestão de candidaturas a emprego, marketing direto, prevenção de fraude.", "Describe the specific purpose. e.g. recruitment management, direct marketing, fraud prevention.")} />
              </div>
              <div>
                <Label className="text-xs">{t("Base jurídica (Art. 6.º)", "Legal basis (Art. 6)")}</Label>
                <Select value={d.legalBasis} onValueChange={(v) => set({ legalBasis: v })}>
                  <SelectTrigger><SelectValue placeholder={t("Seleciona a base jurídica", "Select legal basis")} /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="consent">{t("Consentimento", "Consent")}</SelectItem>
                    <SelectItem value="contract">{t("Execução de contrato", "Contract")}</SelectItem>
                    <SelectItem value="legal_obligation">{t("Obrigação legal", "Legal obligation")}</SelectItem>
                    <SelectItem value="vital_interests">{t("Interesses vitais", "Vital interests")}</SelectItem>
                    <SelectItem value="public_task">{t("Interesse público", "Public task")}</SelectItem>
                    <SelectItem value="legitimate_interest">{t("Interesse legítimo", "Legitimate interest")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">{t("Categorias especiais (Art. 9.º)", "Special categories (Art. 9)")}</Label>
                <Select value={d.specialCategories} onValueChange={(v) => set({ specialCategories: v })}>
                  <SelectTrigger><SelectValue placeholder={t("Nenhuma se não aplicável", "None if not applicable")} /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">{t("Nenhuma", "None")}</SelectItem>
                    <SelectItem value="health">{t("Saúde", "Health")}</SelectItem>
                    <SelectItem value="biometric">{t("Biométricos", "Biometric")}</SelectItem>
                    <SelectItem value="genetic">{t("Genéticos", "Genetic")}</SelectItem>
                    <SelectItem value="political">{t("Convicções políticas/religiosas", "Political/religious")}</SelectItem>
                    <SelectItem value="children">{t("Menores", "Children")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">{t("Titulares dos dados", "Data subjects")}</Label>
                <Input value={d.dataSubjects} onChange={(e) => set({ dataSubjects: e.target.value })} placeholder={t("Ex: clientes, colaboradores, candidatos, menores", "e.g. customers, employees, candidates, minors")} />
              </div>
              <div>
                <Label className="text-xs">{t("Categorias de dados", "Data categories")}</Label>
                <Input value={d.dataCategories} onChange={(e) => set({ dataCategories: e.target.value })} placeholder={t("Ex: nome, email, NIF, IP, geolocalização", "e.g. name, email, tax ID, IP, geolocation")} />
              </div>
              <div>
                <Label className="text-xs">{t("Destinatários / subcontratantes", "Recipients / processors")}</Label>
                <Input value={d.recipients} onChange={(e) => set({ recipients: e.target.value })} placeholder={t("Ex: AWS (hosting), Stripe (pagamentos), DPA assinado", "e.g. AWS (hosting), Stripe (payments), DPA signed")} />
              </div>
              <div>
                <Label className="text-xs">{t("Transferências internacionais", "International transfers")}</Label>
                <Input value={d.transfers} onChange={(e) => set({ transfers: e.target.value })} placeholder={t("Ex: SCCs UE/EUA, decisão de adequação, BCR", "e.g. EU/US SCCs, adequacy decision, BCR")} />
              </div>
              <div className="md:col-span-2">
                <Label className="text-xs">{t("Prazo de conservação", "Retention period")}</Label>
                <Input value={d.retention} onChange={(e) => set({ retention: e.target.value })} placeholder={t("Ex: 5 anos após fim do contrato (obrigação legal)", "e.g. 5 years after contract end (legal obligation)")} />
              </div>
            </div>
          </fieldset>

          {/* 3. Necessity & proportionality */}
          <fieldset className="border rounded-lg p-3 space-y-2">
            <legend className="text-xs uppercase tracking-wider px-1 font-mono text-muted-foreground">
              {t("3. Necessidade e proporcionalidade", "3. Necessity and proportionality")}
            </legend>
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">{t("Necessidade", "Necessity")}</Label>
                <Textarea rows={3} value={d.necessity} onChange={(e) => set({ necessity: e.target.value })} placeholder={t("Justifica porque os dados são necessários para a finalidade. Demonstra que não há alternativas menos intrusivas.", "Explain why the data is needed for the purpose. Show no less-intrusive alternatives exist.")} />
              </div>
              <div>
                <Label className="text-xs">{t("Proporcionalidade / minimização", "Proportionality / minimization")}</Label>
                <Textarea rows={3} value={d.proportionality} onChange={(e) => set({ proportionality: e.target.value })} placeholder={t("Que dados foram excluídos? Que pseudonimização/agregação aplicaste? (Art. 5(1)(c))", "Which data was excluded? Pseudonymization/aggregation applied? (Art. 5(1)(c))")} />
              </div>
              <div className="md:col-span-2">
                <Label className="text-xs">{t("Medidas para garantir os direitos dos titulares (Arts. 12-22)", "Measures safeguarding data subject rights (Arts. 12-22)")}</Label>
                <Textarea rows={3} value={d.rightsMeasures} onChange={(e) => set({ rightsMeasures: e.target.value })} placeholder={t("Ex: portal self-service para acesso/retificação, prazos de resposta a pedidos, processos para portabilidade e apagamento.", "e.g. self-service portal for access/rectification, response SLAs, portability and erasure workflows.")} />
              </div>
            </div>
          </fieldset>

          {/* 4. Risk assessment */}
          <fieldset className="border rounded-lg p-3 space-y-2">
            <legend className="text-xs uppercase tracking-wider px-1 font-mono text-muted-foreground">
              {t("4. Avaliação de risco para os titulares", "4. Risk assessment for data subjects")}
            </legend>
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">{t("Probabilidade", "Likelihood")}</Label>
                <Select value={d.riskLikelihood} onValueChange={(v) => set({ riskLikelihood: v as Data["riskLikelihood"] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">{t("Baixa", "Low")}</SelectItem>
                    <SelectItem value="medium">{t("Média", "Medium")}</SelectItem>
                    <SelectItem value="high">{t("Alta", "High")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">{t("Severidade", "Severity")}</Label>
                <Select value={d.riskSeverity} onValueChange={(v) => set({ riskSeverity: v as Data["riskSeverity"] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">{t("Baixa", "Low")}</SelectItem>
                    <SelectItem value="medium">{t("Média", "Medium")}</SelectItem>
                    <SelectItem value="high">{t("Alta", "High")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-2">
                <Label className="text-xs">{t("Descrição dos riscos identificados", "Identified risks description")}</Label>
                <Textarea rows={3} value={d.riskDescription} onChange={(e) => set({ riskDescription: e.target.value })} placeholder={t("Identifica riscos para os titulares: acesso indevido, perda, divulgação, discriminação. Considera Art. 32 e Considerando 75.", "Identify risks to data subjects: unauthorized access, loss, disclosure, discrimination. Consider Art. 32 and Recital 75.")} />
              </div>
              <div className="md:col-span-2">
                <Label className="text-xs">{t("Medidas de mitigação (técnicas e organizacionais)", "Mitigation measures (technical and organizational)")}</Label>
                <Textarea rows={3} value={d.mitigations} onChange={(e) => set({ mitigations: e.target.value })} placeholder={t("Ex: cifra AES-256 em repouso, TLS 1.3 em trânsito, MFA, RBAC, formação anual, retenção automática, logs auditáveis.", "e.g. AES-256 at rest, TLS 1.3 in transit, MFA, RBAC, annual training, automatic retention, audit logs.")} />
              </div>
              <div className="md:col-span-2">
                <Label className="text-xs">{t("Risco residual", "Residual risk")}</Label>
                <Textarea rows={2} value={d.residualRisk} onChange={(e) => set({ residualRisk: e.target.value })} placeholder={t("Após mitigações, qual o risco que permanece? Se Alto, considera consulta prévia à CNPD (Art. 36).", "After mitigations, what risk remains? If High, consider prior consultation with the SA (Art. 36).")} />
              </div>
            </div>
          </fieldset>

          {/* 5. Validation */}
          <fieldset className="border rounded-lg p-3 space-y-2">
            <legend className="text-xs uppercase tracking-wider px-1 font-mono text-muted-foreground">
              {t("5. Validação e revisão", "5. Validation and review")}
            </legend>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="md:col-span-2">
                <Label className="text-xs">{t("Parecer do DPO", "DPO opinion")}</Label>
                <Textarea rows={2} value={d.dpoOpinion} onChange={(e) => set({ dpoOpinion: e.target.value })} placeholder={t("Resumo do parecer do DPO sobre adequação das medidas e conformidade com o RGPD.", "Summary of DPO opinion on measure adequacy and GDPR compliance.")} />
              </div>
              <div className="md:col-span-2">
                <Label className="text-xs">{t("Consulta a titulares (se aplicável)", "Consultation with data subjects (if applicable)")}</Label>
                <Textarea rows={2} value={d.consultation} onChange={(e) => set({ consultation: e.target.value })} placeholder={t("Foram consultados titulares ou seus representantes? Resume método e resultados (Art. 35(9)).", "Were data subjects or representatives consulted? Summarize method and results (Art. 35(9)).")} />
              </div>
              <div>
                <Label className="text-xs">{t("Próxima revisão", "Next review")}</Label>
                <Input type="date" value={d.reviewDate} onChange={(e) => set({ reviewDate: e.target.value })} />
              </div>
            </div>
          </fieldset>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title,
          subtitle: "Data Protection Impact Assessment (GDPR Art. 35)",
          legalLine: "RGPD (UE) 2016/679 · Lei 58/2019 · CNPD Reg. 798/2018 · WP29 wp248rev.01",
          org: d.controller, author: d.dpo,
          accent: [37, 99, 235],
          sections: [
            { heading: "1. Identification", fields: [
              { label: "Controller", value: d.controller },
              { label: "DPO", value: d.dpo },
            ]},
            { heading: "2. Systematic description", fields: [
              { label: "Purpose", value: d.processingPurpose },
              { label: "Legal basis (Art. 6)", value: d.legalBasis },
              { label: "Special categories (Art. 9)", value: d.specialCategories },
              { label: "Data subjects", value: d.dataSubjects },
              { label: "Data categories", value: d.dataCategories },
              { label: "Recipients / processors", value: d.recipients },
              { label: "International transfers", value: d.transfers },
              { label: "Retention period", value: d.retention },
            ]},
            { heading: "3. Necessity and proportionality", fields: [
              { label: "Necessity", value: d.necessity },
              { label: "Proportionality / minimization", value: d.proportionality },
              { label: "Data subject rights measures", value: d.rightsMeasures },
            ]},
            { heading: "4. Risk assessment", fields: [
              { label: "Likelihood", value: d.riskLikelihood },
              { label: "Severity", value: d.riskSeverity },
              { label: "Risks", value: d.riskDescription },
              { label: "Mitigations", value: d.mitigations },
              { label: "Residual risk", value: d.residualRisk },
            ]},
            { heading: "5. Validation", fields: [
              { label: "DPO opinion", value: d.dpoOpinion },
              { label: "Consultation", value: d.consultation },
              { label: "Next review", value: d.reviewDate },
            ]},
            { heading: "Signatures", body: "Controller: ____________________________   Date: __________\n\nDPO: __________________________________   Date: __________" },
          ],
        });
        doc.save(`dpia-${(d.controller || "draft").toLowerCase().replace(/\s+/g, "-")}-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
