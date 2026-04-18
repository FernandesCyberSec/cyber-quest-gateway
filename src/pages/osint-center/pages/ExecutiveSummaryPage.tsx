import { FileBarChart } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill } from "../components/OsintSubPage";

const KEY_FINDINGS = [
  { ptText: "2 ambientes não-produção (dev, staging) acessíveis sem autenticação na internet pública.", enText: "2 non-production environments (dev, staging) accessible without authentication on the public internet.", level: "crit" },
  { ptText: "1 certificado auto-assinado e 1 expirado em ativos públicos.", enText: "1 self-signed certificate and 1 expired on public assets.", level: "crit" },
  { ptText: "4 contas corporativas em data breaches conhecidos (LinkedIn, Adobe, Collection #1).", enText: "4 corporate accounts in known data breaches (LinkedIn, Adobe, Collection #1).", level: "warn" },
  { ptText: "Dispositivos IoT (câmara, NAS) expostos com configurações por defeito.", enText: "IoT devices (camera, NAS) exposed with default configurations.", level: "crit" },
  { ptText: "Metadados sensíveis (autores, GPS) presentes em documentos públicos.", enText: "Sensitive metadata (authors, GPS) present in public documents.", level: "warn" },
];

const QUICK_WINS = [
  { ptText: "Restringir dev/staging por VPN ou IP allowlist (24h).", enText: "Restrict dev/staging via VPN or IP allowlist (24h)." },
  { ptText: "Forçar reset de password e MFA para contas em breaches (48h).", enText: "Force password reset and MFA for breached accounts (48h)." },
  { ptText: "Renovar e centralizar gestão de certificados via Let's Encrypt + cert-manager (1 semana).", enText: "Renew and centralize certificate management via Let's Encrypt + cert-manager (1 week)." },
];

export default function ExecutiveSummaryPage() {
  const { t, lang } = useLang();
  const score = 58;
  const r = 70;
  const c = Math.PI * r;
  const offset = c - (score / 100) * c;

  return (
    <OsintSubPage toolKey="executive-summary"
      eyebrow="OSINT · EXECUTIVE"
      title={t("Sumário Executivo", "Executive Summary")}
      description={t(
        "Visão de alto nível da postura de exposição externa do alvo, destinada a gestão e direção. Linguagem não-técnica.",
        "High-level view of the target's external exposure posture, intended for management. Non-technical language.",
      )}
    >
      <div className="grid gap-4 md:grid-cols-3">
        <Panel title={t("Score de Exposição", "Exposure Score")} icon={<FileBarChart className="h-4 w-4" />}>
          <div className="flex flex-col items-center" style={{ minHeight: 180 }}>
            <svg width="180" height="100" viewBox="0 0 180 100" aria-label={`Score ${score}/100`}>
              <path d="M 20 90 A 70 70 0 0 1 160 90" stroke="hsl(var(--border))" strokeWidth="14" fill="none" strokeLinecap="round" />
              <path d="M 20 90 A 70 70 0 0 1 160 90" stroke="hsl(38 92% 50%)" strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} />
            </svg>
            <div className="font-mono text-3xl font-bold text-amber-300 tabular-nums -mt-3">{score}</div>
            <div className="font-mono text-[11px] text-muted-foreground">/ 100</div>
            <div className="mt-2 text-xs text-center text-muted-foreground">
              {t("Risco residual: MÉDIO-ALTO", "Residual risk: MEDIUM-HIGH")}
            </div>
          </div>
        </Panel>

        <Panel title={t("Indicadores chave", "Key indicators")} className="md:col-span-2">
          <ul className="font-mono text-[12px] space-y-1.5" style={{ minHeight: 180 }}>
            <li className="flex justify-between border-b border-border/30 pb-1"><span>{t("Ativos analisados", "Assets analyzed")}</span><span className="text-amber-300">43</span></li>
            <li className="flex justify-between border-b border-border/30 pb-1"><span>{t("Exposições críticas", "Critical exposures")}</span><span className="text-destructive">7</span></li>
            <li className="flex justify-between border-b border-border/30 pb-1"><span>{t("Domínios mapeados", "Domains mapped")}</span><span className="text-amber-300">128</span></li>
            <li className="flex justify-between border-b border-border/30 pb-1"><span>{t("IOCs correlacionados", "Correlated IOCs")}</span><span className="text-amber-300">15</span></li>
            <li className="flex justify-between"><span>{t("Próxima revisão", "Next review")}</span><span className="text-muted-foreground">2026-07-18</span></li>
          </ul>
        </Panel>

        <Panel title={t("Principais conclusões", "Key findings")} className="md:col-span-2">
          <ul className="space-y-2 text-[13px]" style={{ minHeight: 180 }}>
            {KEY_FINDINGS.map((f, i) => (
              <li key={i} className="flex items-start gap-2 border-b border-border/30 pb-2">
                <Pill text={f.level === "crit" ? t("crítico", "critical") : t("alto", "high")} level={f.level} />
                <span className="text-foreground/85">{lang === "pt" ? f.ptText : f.enText}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title={t("Ações rápidas (Quick Wins)", "Quick Wins")}>
          <ol className="space-y-2 text-[13px]" style={{ minHeight: 180 }}>
            {QUICK_WINS.map((q, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-mono text-amber-300">{i + 1}.</span>
                <span className="text-foreground/85">{lang === "pt" ? q.ptText : q.enText}</span>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </OsintSubPage>
  );
}
