import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Download, ChevronDown, ChevronUp } from "lucide-react";

export interface Command {
  cmd: string;
  descPt: string;
  descEn: string;
}

interface CommandListProps {
  commands: Command[];
  titlePt: string;
  titleEn: string;
  showCount?: number;
  pdfTitlePt?: string;
  pdfTitleEn?: string;
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function generatePdfHtml(title: string, commands: Command[], lang: "pt" | "en"): string {
  const rows = commands
    .map(
      (c, i) =>
        `<tr style="border-bottom:1px solid #e2e8f0;">
          <td style="padding:6px 10px;font-family:monospace;font-size:12px;white-space:nowrap;color:#0f172a;background:#f8fafc;">${i + 1}</td>
          <td style="padding:6px 10px;font-family:monospace;font-size:12px;color:#1e40af;min-width:220px;">${escapeHtml(c.cmd)}</td>
          <td style="padding:6px 10px;font-size:12px;color:#334155;">${escapeHtml(lang === "pt" ? c.descPt : c.descEn)}</td>
        </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
<style>
  body{font-family:Arial,sans-serif;margin:40px;color:#0f172a;}
  h1{font-size:20px;color:#1e40af;border-bottom:2px solid #1e40af;padding-bottom:8px;}
  table{width:100%;border-collapse:collapse;margin-top:16px;}
  th{background:#1e40af;color:#fff;padding:8px 10px;text-align:left;font-size:12px;}
  tr:nth-child(even){background:#f8fafc;}
  .footer{margin-top:24px;font-size:10px;color:#94a3b8;text-align:center;}
</style></head><body>
<h1>${escapeHtml(title)}</h1>
<table><thead><tr><th>#</th><th>${lang === "pt" ? "Comando" : "Command"}</th><th>${lang === "pt" ? "Descrição" : "Description"}</th></tr></thead>
<tbody>${rows}</tbody></table>
<p class="footer">CyberStart Student — ${lang === "pt" ? "Gerado automaticamente" : "Auto-generated"}</p>
<p style="text-align:right;font-size:9px;color:#94a3b8;margin-top:4px;">Designed with 💙 by jpg.fernandes@gmail.com</p>
</body></html>`;
}

export function CommandList({ commands, titlePt, titleEn, showCount = 50, pdfTitlePt, pdfTitleEn }: CommandListProps) {
  const { t, lang } = useLang();
  const [expanded, setExpanded] = useState(false);

  if (!commands || commands.length === 0) return null;
  const visible = expanded ? commands : commands.slice(0, showCount);

  const downloadPdf = () => {
    const title = lang === "pt" ? (pdfTitlePt || titlePt) : (pdfTitleEn || titleEn);
    const html = generatePdfHtml(title, commands, lang);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/[^a-zA-Z0-9]/g, "_")}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-xl border border-border/50 bg-card p-5">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h3 className="font-semibold text-foreground text-base">{t(titlePt, titleEn)}</h3>
        <button
          onClick={downloadPdf}
          className="flex items-center gap-1.5 rounded-md bg-cyber-blue/20 border border-cyber-blue/30 px-3 py-1.5 text-xs font-medium text-cyber-blue hover:bg-cyber-blue/30 transition-colors"
        >
          <Download className="h-3.5 w-3.5" />
          {t("Download PDF", "Download PDF")}
        </button>
      </div>
      <div className="space-y-1">
        {visible.map((c, i) => (
          <div key={i} className="flex items-start gap-3 text-sm rounded-lg px-3 py-2.5 hover:bg-muted/50 transition-colors">
            <span className="text-muted-foreground font-mono text-xs min-w-[24px] mt-0.5 tabular-nums">{i + 1}.</span>
            <code className="text-primary font-mono text-xs whitespace-nowrap">{c.cmd}</code>
            <span className="text-muted-foreground text-xs">— {t(c.descPt, c.descEn)}</span>
          </div>
        ))}
      </div>
      {commands.length > showCount && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 flex items-center gap-1 text-xs text-primary hover:underline transition-colors"
        >
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          {expanded ? t("Ver menos", "Show less") : t(`Ver todos (${commands.length})`, `Show all (${commands.length})`)}
        </button>
      )}
    </div>
  );
}
