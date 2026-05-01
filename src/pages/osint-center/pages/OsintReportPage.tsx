import { useState } from "react";
import { FileBarChart, Download, Loader2, CheckCircle2 } from "lucide-react";
import { jsPDF } from "jspdf";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useLang } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { OsintSubPage } from "../components/OsintSubPage";

type Section = "summary" | "infra" | "people" | "exposures" | "iocs" | "mitre" | "recommendations";

const SECTIONS: { key: Section; pt: string; en: string }[] = [
  { key: "summary",         pt: "Sumário Executivo",            en: "Executive Summary" },
  { key: "infra",           pt: "Infraestrutura Descoberta",    en: "Discovered Infrastructure" },
  { key: "people",          pt: "Pessoas e Contas",             en: "People & Accounts" },
  { key: "exposures",       pt: "Exposições Identificadas",     en: "Identified Exposures" },
  { key: "iocs",            pt: "IOCs e Threat Intelligence",   en: "IOCs & Threat Intelligence" },
  { key: "mitre",           pt: "Mapeamento MITRE ATT&CK",      en: "MITRE ATT&CK Mapping" },
  { key: "recommendations", pt: "Recomendações",                en: "Recommendations" },
];

export default function OsintReportPage() {
  const { t, lang } = useLang();
  const { toast } = useToast();
  const [target, setTarget] = useState("example.com");
  const [analyst, setAnalyst] = useState("OSINT Analyst");
  const [selected, setSelected] = useState<Record<Section, boolean>>({
    summary: true, infra: true, people: true, exposures: true, iocs: true, mitre: true, recommendations: true,
  });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const toggle = (k: Section) => setSelected((s) => ({ ...s, [k]: !s[k] }));

  async function generate() {
    setBusy(true); setDone(false);
    try {
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const pageW = doc.internal.pageSize.getWidth();
      const margin = 48;
      let y = margin;

      // Cover
      doc.setFillColor(245, 158, 11); // amber
      doc.rect(0, 0, pageW, 6, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(30, 30, 40);
      doc.text(t("Relatório OSINT", "OSINT Report"), margin, y + 28);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.setTextColor(110, 110, 120);
      doc.text(`${t("Alvo", "Target")}: ${target}`, margin, y + 52);
      doc.text(`${t("Analista", "Analyst")}: ${analyst}`, margin, y + 68);
      doc.text(`${t("Data", "Date", "Date")}: ${new Date().toISOString().slice(0, 10)}`, margin, y + 84);
      doc.text(`${t("Metodologia", "Methodology")}: ${t("Reconhecimento passivo (PASSIVE-ONLY)", "Passive reconnaissance (PASSIVE-ONLY)")}`, margin, y + 100);
      y += 140;

      const writeSection = (title: string, lines: string[]) => {
        if (y > 760) { doc.addPage(); y = margin; }
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(40, 40, 60);
        doc.text(title, margin, y);
        y += 8;
        doc.setDrawColor(245, 158, 11);
        doc.setLineWidth(1);
        doc.line(margin, y, margin + 60, y);
        y += 16;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10.5);
        doc.setTextColor(60, 60, 70);
        for (const l of lines) {
          const wrapped = doc.splitTextToSize(l, pageW - margin * 2);
          for (const w of wrapped) {
            if (y > 790) { doc.addPage(); y = margin; }
            doc.text(w, margin, y);
            y += 14;
          }
        }
        y += 10;
      };

      const data: Record<Section, { titlePt: string; titleEn: string; lines: string[] }> = {
        summary: {
          titlePt: "1. Sumário Executivo",
          titleEn: "1. Executive Summary",
          lines: [
            t(`Analisado o alvo ${target} usando exclusivamente fontes públicas (passive recon).`,
              `Analyzed target ${target} using exclusively public sources (passive recon).`),
            t("128 subdomínios mapeados; 7 fugas críticas; 4 contas em data breaches; 15 IOCs correlacionados.",
              "128 subdomains mapped; 7 critical leaks; 4 accounts in data breaches; 15 correlated IOCs."),
            t("Risco residual estimado: MÉDIO-ALTO. Ações imediatas recomendadas (ver §7).",
              "Estimated residual risk: MEDIUM-HIGH. Immediate actions recommended (see §7)."),
          ],
        },
        infra: {
          titlePt: "2. Infraestrutura Descoberta",
          titleEn: "2. Discovered Infrastructure",
          lines: [
            "DNS A/AAAA: 14 records · MX: 6 · NS: 4 · TXT (SPF/DKIM/DMARC): present",
            t("Subdomínios sensíveis expostos: dev.example.com, staging.example.com (sem auth).",
              "Sensitive subdomains exposed: dev.example.com, staging.example.com (no auth)."),
            "ASN: AS3243 (MEO) · 4 prefixes BGP · RPKI valid",
            t("Certificados: 6 ativos; 1 auto-assinado (dev); 1 expirado (legacy.example.com).",
              "Certificates: 6 active; 1 self-signed (dev); 1 expired (legacy.example.com)."),
          ],
        },
        people: {
          titlePt: "3. Pessoas e Contas",
          titleEn: "3. People & Accounts",
          lines: [
            "23 emails colhidos · 8 únicos · 5 perfis sociais identificados",
            t("Funcionários expostos no LinkedIn: 12 (cargos técnicos identificáveis).",
              "Employees exposed on LinkedIn: 12 (technical roles identifiable)."),
            t("Padrão de email confirmado: {primeiro}.{último}@example.com",
              "Confirmed email pattern: {first}.{last}@example.com"),
          ],
        },
        exposures: {
          titlePt: "4. Exposições Identificadas",
          titleEn: "4. Identified Exposures",
          lines: [
            t("Google Dorks: 4 exposições — 2 críticas (backups indexados, painel admin público).",
              "Google Dorks: 4 exposures — 2 critical (indexed backups, public admin panel)."),
            t("Shodan: 4 dispositivos críticos (router com Telnet, câmara IP sem auth, NAS SMB exposto, SSH default creds).",
              "Shodan: 4 critical devices (router with Telnet, IP camera no auth, exposed SMB NAS, SSH default creds)."),
            t("Metadados: 3 ficheiros com fugas (autores, GPS, software interno).",
              "Metadata: 3 files with leaks (authors, GPS, internal software)."),
          ],
        },
        iocs: {
          titlePt: "5. IOCs e Threat Intelligence",
          titleEn: "5. IOCs & Threat Intelligence",
          lines: [
            t("15 IOCs cruzados com feeds MISP (CIRCL, abuse.ch, OTX, ThreatFox).",
              "15 IOCs cross-checked with MISP feeds (CIRCL, abuse.ch, OTX, ThreatFox)."),
            "4 IPs Tor exit · 2 hashes Emotet · 3 domínios C2 conhecidos · 6 URLs phishing",
            t("Nenhuma campanha APT direcionada ao alvo identificada nas últimas 30 dias.",
              "No APT campaign targeting the asset identified in the last 30 days."),
          ],
        },
        mitre: {
          titlePt: "6. Mapeamento MITRE ATT&CK",
          titleEn: "6. MITRE ATT&CK Mapping",
          lines: [
            "T1566 Phishing · T1190 Exploit Public-Facing App · T1078 Valid Accounts",
            "T1071 Application Layer Protocol · T1486 Data Encrypted for Impact",
            t("Cobertura defensiva atual: 34 técnicas mapeadas, 9 controlos efetivos.",
              "Current defensive coverage: 34 techniques mapped, 9 effective controls."),
          ],
        },
        recommendations: {
          titlePt: "7. Recomendações",
          titleEn: "7. Recommendations",
          lines: [
            t("• Restringir dev/staging por VPN (WireGuard) e adicionar WAF.",
              "• Restrict dev/staging via VPN (WireGuard) and add WAF."),
            t("• Substituir certificado auto-assinado e renovar legacy.example.com.",
              "• Replace self-signed certificate and renew legacy.example.com."),
            t("• Forçar reset de password e MFA para contas em breaches.",
              "• Force password reset and MFA for accounts in breaches."),
            t("• Hardening de IoT (desativar Telnet, autenticação em câmaras, fechar SMB).",
              "• IoT hardening (disable Telnet, camera auth, close SMB)."),
            t("• Implementar exiftool em pipeline de publicação para remover metadados.",
              "• Add exiftool to publishing pipeline to strip metadata."),
          ],
        },
      };

      for (const sec of SECTIONS) {
        if (!selected[sec.key]) continue;
        const d = data[sec.key];
        writeSection(lang === "pt" ? d.titlePt : d.titleEn, d.lines);
      }

      const pages = doc.getNumberOfPages();
      for (let p = 1; p <= pages; p++) {
        doc.setPage(p);
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text(`OSINT Report · ${target}  ·  ${p}/${pages}`,
          pageW / 2, doc.internal.pageSize.getHeight() - 18, { align: "center" });
      }

      doc.save(`osint-report-${target}-${new Date().toISOString().slice(0, 10)}.pdf`);
      setDone(true);
      toast({ title: t("Relatório gerado", "Report generated"), description: t("PDF transferido com sucesso.", "PDF downloaded successfully.") });
    } catch (err) {
      toast({ title: t("Erro ao gerar PDF", "Error generating PDF"), description: String((err as Error).message ?? err), variant: "destructive" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <OsintSubPage toolKey="osint-report"
      eyebrow="OSINT · REPORT"
      title={t("Relatório OSINT", "OSINT Report")}
      description={t(
        "Compõe um relatório executivo a partir das secções OSINT investigadas e exporta em PDF (gerado no browser, sem upload).",
        "Compose an executive report from investigated OSINT sections and export as PDF (browser-side, no upload).",
      )}
    >
      <div className="grid gap-4 md:grid-cols-3">
        <Panel title={t("Metadados", "Metadata")} icon={<FileBarChart className="h-4 w-4" />}>
          <div className="space-y-3">
            <div>
              <label className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
                {t("Alvo", "Target")}
              </label>
              <Input value={target} onChange={(e) => setTarget(e.target.value)} className="h-8 text-xs mt-1" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
                {t("Analista", "Analyst")}
              </label>
              <Input value={analyst} onChange={(e) => setAnalyst(e.target.value)} className="h-8 text-xs mt-1" />
            </div>
          </div>
        </Panel>

        <Panel title={t("Secções a incluir", "Sections to include")} className="md:col-span-2">
          <ul className="space-y-2">
            {SECTIONS.map((s) => (
              <li key={s.key} className="flex items-center gap-2">
                <Checkbox id={`sec-${s.key}`} checked={selected[s.key]} onCheckedChange={() => toggle(s.key)} />
                <label htmlFor={`sec-${s.key}`} className="text-sm font-mono cursor-pointer">
                  {lang === "pt" ? s.pt : s.en}
                </label>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title={t("Exportar", "Export", "Exporter")} className="md:col-span-3">
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={generate} disabled={busy} className="font-mono">
              {busy ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : done ? <CheckCircle2 className="h-4 w-4 mr-2 text-accent" /> : <Download className="h-4 w-4 mr-2" />}
              {busy ? t("A gerar…", "Generating…") : t("Gerar PDF", "Generate PDF")}
            </Button>
            <span className="text-[11px] text-muted-foreground font-mono">
              {t("PDF gerado localmente — nenhum dado sai do dispositivo.",
                 "PDF generated locally — no data leaves your device.")}
            </span>
          </div>
        </Panel>
      </div>
    </OsintSubPage>
  );
}
