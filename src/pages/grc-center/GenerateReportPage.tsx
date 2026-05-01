import { useState } from "react";
import { FileText, Download, Loader2, CheckCircle2 } from "lucide-react";
import { jsPDF } from "jspdf";
import { addPdfFooter } from "@/shared/lib/pdfFooter";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useLang } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";

type SectionKey = "exec" | "iso" | "nist" | "gdpr" | "risks" | "bia" | "audit";

const SECTIONS: { key: SectionKey; pt: string; en: string }[] = [
  { key: "exec",  pt: "Sumário Executivo",         en: "Executive Summary" },
  { key: "iso",   pt: "ISO 27001 — Conformidade",  en: "ISO 27001 — Compliance" },
  { key: "nist",  pt: "NIST CSF 2.0",              en: "NIST CSF 2.0" },
  { key: "gdpr",  pt: "RGPD",                      en: "GDPR" },
  { key: "risks", pt: "Top Riscos Críticos",       en: "Top Critical Risks" },
  { key: "bia",   pt: "BIA — RTO/RPO",             en: "BIA — RTO/RPO" },
  { key: "audit", pt: "Audit Trail (últimos 30d)", en: "Audit Trail (last 30d)" },
];

export default function GenerateReportPage() {
  const { t, lang } = useLang();
  const { toast } = useToast();
  const [org, setOrg] = useState("Demo Organization");
  const [author, setAuthor] = useState("GRC Office");
  const [selected, setSelected] = useState<Record<SectionKey, boolean>>({
    exec: true, iso: true, nist: true, gdpr: true, risks: true, bia: false, audit: false,
  });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const toggle = (k: SectionKey) => setSelected((s) => ({ ...s, [k]: !s[k] }));

  async function generate() {
    setBusy(true);
    setDone(false);
    try {
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const pageW = doc.internal.pageSize.getWidth();
      const margin = 48;
      let y = margin;

      // Cover
      doc.setFillColor(124, 58, 237);
      doc.rect(0, 0, pageW, 6, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(30, 30, 40);
      doc.text(t("Relatório GRC", "GRC Report"), margin, y + 28);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.setTextColor(110, 110, 120);
      doc.text(`${t("Organização", "Organization")}: ${org}`, margin, y + 52);
      doc.text(`${t("Autor", "Author")}: ${author}`, margin, y + 68);
      doc.text(`${t("Data", "Date", "Date")}: ${new Date().toISOString().slice(0, 10)}`, margin, y + 84);
      y += 120;

      // Reserve bottom for global disclaimer + signature footer.
      const pageH = doc.internal.pageSize.getHeight();
      const bottomReserve = 46;
      const writeSection = (title: string, lines: string[]) => {
        if (y > pageH - bottomReserve - 30) { doc.addPage(); y = margin; }
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(40, 40, 60);
        doc.text(title, margin, y);
        y += 8;
        doc.setDrawColor(124, 58, 237);
        doc.setLineWidth(1);
        doc.line(margin, y, margin + 60, y);
        y += 16;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10.5);
        doc.setTextColor(60, 60, 70);
        for (const l of lines) {
          const wrapped = doc.splitTextToSize(l, pageW - margin * 2);
          for (const w of wrapped) {
            if (y > pageH - bottomReserve) { doc.addPage(); y = margin; }
            doc.text(w, margin, y);
            y += 14;
          }
        }
        y += 10;
      };

      const data: Record<SectionKey, { titlePt: string; titleEn: string; lines: string[] }> = {
        exec: {
          titlePt: "1. Sumário Executivo",
          titleEn: "1. Executive Summary",
          lines: [
            t("Score global GRC: 72/100 — tendência positiva (+4 vs trimestre anterior).",
              "Overall GRC score: 72/100 — positive trend (+4 vs previous quarter)."),
            t("3 riscos críticos requerem ação imediata. 12 controlos com evidência em falta.",
              "3 critical risks require immediate action. 12 controls with missing evidence."),
            t("Próxima auditoria interna: 2026-06-15.", "Next internal audit: 2026-06-15."),
          ],
        },
        iso: {
          titlePt: "2. ISO/IEC 27001 — Conformidade",
          titleEn: "2. ISO/IEC 27001 — Compliance",
          lines: [
            t("Cobertura global: 67% (62/93 controlos implementados).",
              "Overall coverage: 67% (62/93 controls implemented)."),
            "A.5 Organizational: 78% · A.6 People: 71% · A.7 Physical: 60% · A.8 Technological: 64%",
            t("Lacunas principais: A.8.16 Monitoring activities; A.5.30 ICT readiness for BCM.",
              "Top gaps: A.8.16 Monitoring activities; A.5.30 ICT readiness for BCM."),
          ],
        },
        nist: {
          titlePt: "3. NIST CSF 2.0",
          titleEn: "3. NIST CSF 2.0",
          lines: [
            "Govern: 3.4 / Identify: 3.6 / Protect: 3.1 / Detect: 2.9 / Respond: 3.2 / Recover: 2.7",
            t("Tier alvo 2026: 4 (Adaptive). Tier atual ponderado: 3.15.",
              "Target tier 2026: 4 (Adaptive). Current weighted tier: 3.15."),
          ],
        },
        gdpr: {
          titlePt: "4. RGPD",
          titleEn: "4. GDPR",
          lines: [
            t("DPO nomeado · 18 RoPA registados · 4 DPIA concluídas · 0 violações reportadas (12m).",
              "DPO appointed · 18 RoPA records · 4 DPIA completed · 0 breaches reported (12m)."),
            t("Pendências: revisão anual de cláusulas SCC com 3 subprocessadores.",
              "Pending: annual review of SCC clauses with 3 subprocessors."),
          ],
        },
        risks: {
          titlePt: "5. Top Riscos Críticos",
          titleEn: "5. Top Critical Risks",
          lines: [
            "R-01 — " + t("Acesso não autorizado (Likelihood 4 · Impact 5 = 20)", "Unauthorized access (L4 · I5 = 20)"),
            "R-02 — " + t("Ransomware (4 · 5 = 20)", "Ransomware (4 · 5 = 20)"),
            "R-04 — " + t("Perda de dados (3 · 5 = 15)", "Data loss (3 · 5 = 15)"),
          ],
        },
        bia: {
          titlePt: "6. BIA — RTO/RPO",
          titleEn: "6. BIA — RTO/RPO",
          lines: [
            "Finance: RTO 4h · RPO 1h · MTPD 24h",
            "Operations: RTO 8h · RPO 4h · MTPD 48h",
            "HR: RTO 24h · RPO 24h · MTPD 7d",
          ],
        },
        audit: {
          titlePt: "7. Audit Trail (últimos 30 dias)",
          titleEn: "7. Audit Trail (last 30 days)",
          lines: [
            t("248 ações registadas · 4 tentativas de login falhadas · 1 escalonamento.",
              "248 actions logged · 4 failed login attempts · 1 escalation."),
            t("Detalhe completo disponível em GRC › Reporting › Audit Trail.",
              "Full detail available at GRC › Reporting › Audit Trail."),
          ],
        },
      };

      for (const sec of SECTIONS) {
        if (!selected[sec.key]) continue;
        const d = data[sec.key];
        writeSection(lang === "pt" ? d.titlePt : d.titleEn, d.lines);
      }

      // Centralised disclaimer + signature + page numbers footer.
      addPdfFooter(doc, { title: `${org} · ${t("Confidencial", "Confidential")}`, lang });

      doc.save(`grc-report-${new Date().toISOString().slice(0, 10)}.pdf`);
      setDone(true);
      toast({
        title: t("Relatório gerado", "Report generated"),
        description: t("PDF transferido com sucesso.", "PDF downloaded successfully."),
      });
    } catch (err) {
      toast({
        title: t("Erro ao gerar PDF", "Error generating PDF"),
        description: String((err as Error).message ?? err),
        variant: "destructive",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <GrcShell>
      <LiveHeader centerName="GRC · Generate Report" />
      <PageHeader toolKey="generate-report"
        eyebrow="Reporting"
        title={t("Gerar Relatório PDF", "Generate PDF Report")}
        description={t(
          "Compõe um relatório executivo a partir das secções GRC e exporta em PDF (gerado no browser, sem upload).",
          "Compose an executive report from GRC sections and export as PDF (browser-side, no upload).",
        )}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Panel title={t("Metadados", "Metadata")} icon={<FileText className="h-4 w-4" />} accent="accent">
          <div className="space-y-3" style={{ minHeight: 160 }}>
            <div>
              <label className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
                {t("Organização", "Organization")}
              </label>
              <Input value={org} onChange={(e) => setOrg(e.target.value)} className="h-8 text-xs mt-1" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
                {t("Autor", "Author")}
              </label>
              <Input value={author} onChange={(e) => setAuthor(e.target.value)} className="h-8 text-xs mt-1" />
            </div>
          </div>
        </Panel>

        <Panel title={t("Secções a incluir", "Sections to include")} className="md:col-span-2" accent="accent">
          <ul className="space-y-2" style={{ minHeight: 160 }}>
            {SECTIONS.map((s) => (
              <li key={s.key} className="flex items-center gap-2">
                <Checkbox
                  id={`sec-${s.key}`}
                  checked={selected[s.key]}
                  onCheckedChange={() => toggle(s.key)}
                />
                <label htmlFor={`sec-${s.key}`} className="text-sm font-mono cursor-pointer">
                  {lang === "pt" ? s.pt : s.en}
                </label>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title={t("Exportar", "Export", "Exporter")} className="md:col-span-3" accent="accent">
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={generate} disabled={busy} className="font-mono">
              {busy ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : done ? (
                <CheckCircle2 className="h-4 w-4 mr-2 text-accent" />
              ) : (
                <Download className="h-4 w-4 mr-2" />
              )}
              {busy ? t("A gerar…", "Generating…") : t("Gerar PDF", "Generate PDF")}
            </Button>
            <span className="text-[11px] text-muted-foreground font-mono">
              {t(
                "O PDF é gerado localmente no teu browser — nenhum dado sai do dispositivo.",
                "PDF is generated locally in your browser — no data leaves your device.",
              )}
            </span>
          </div>
        </Panel>
      </div>

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
