import { forwardRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Download } from "lucide-react";

interface ConfigSection {
  titlePt: string;
  titleEn: string;
  items: { pt: string; en: string }[];
}

export interface ConfigPdfData {
  toolName: string;
  configSections: ConfigSection[];
  commands: { cmd: string; descPt: string; descEn: string }[];
}

function generateConfigPdfHtml(data: ConfigPdfData, lang: "pt" | "en"): string {
  const configHtml = data.configSections
    .map(
      (section) => `
      <h2 style="font-size:16px;color:#1e40af;margin-top:24px;border-bottom:1px solid #cbd5e1;padding-bottom:4px;">
        ${lang === "pt" ? section.titlePt : section.titleEn}
      </h2>
      <ul style="margin:8px 0;padding-left:20px;">
        ${section.items.map((item) => `<li style="font-size:12px;color:#334155;margin-bottom:4px;">${lang === "pt" ? item.pt : item.en}</li>`).join("")}
      </ul>`
    )
    .join("");

  const cmdRows = data.commands
    .slice(0, 50)
    .map(
      (c, i) => `<tr style="border-bottom:1px solid #e2e8f0;">
        <td style="padding:5px 8px;font-family:monospace;font-size:11px;color:#0f172a;background:#f8fafc;">${i + 1}</td>
        <td style="padding:5px 8px;font-family:monospace;font-size:11px;color:#1e40af;min-width:200px;">${c.cmd}</td>
        <td style="padding:5px 8px;font-size:11px;color:#334155;">${lang === "pt" ? c.descPt : c.descEn}</td>
      </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${data.toolName} — ${lang === "pt" ? "Configuração e Comandos" : "Configuration & Commands"}</title>
<style>
  body{font-family:Arial,sans-serif;margin:40px;color:#0f172a;}
  h1{font-size:22px;color:#1e40af;border-bottom:2px solid #1e40af;padding-bottom:8px;}
  table{width:100%;border-collapse:collapse;margin-top:16px;}
  th{background:#1e40af;color:#fff;padding:6px 8px;text-align:left;font-size:11px;}
  tr:nth-child(even){background:#f8fafc;}
  .footer{margin-top:24px;font-size:10px;color:#94a3b8;text-align:center;}
</style></head><body>
<h1>${data.toolName} — ${lang === "pt" ? "Guia de Configuração e Comandos" : "Configuration & Commands Guide"}</h1>
${configHtml}
<h2 style="font-size:16px;color:#1e40af;margin-top:28px;border-bottom:1px solid #cbd5e1;padding-bottom:4px;">
  ${lang === "pt" ? "50 Comandos Mais Usados" : "50 Most Used Commands"}
</h2>
<table><thead><tr><th>#</th><th>${lang === "pt" ? "Comando" : "Command"}</th><th>${lang === "pt" ? "Descrição" : "Description"}</th></tr></thead>
<tbody>${cmdRows}</tbody></table>
<p class="footer">CyberStart Student — ${lang === "pt" ? "Gerado automaticamente" : "Auto-generated"}</p>
<p style="text-align:right;font-size:9px;color:#94a3b8;margin-top:4px;">Designed with 💙 by jpg.fernandes@gmail.com</p>
</body></html>`;
}

import { forwardRef } from "react";

export const ConfigPdfButton = forwardRef<HTMLButtonElement, { data: ConfigPdfData }>(
  function ConfigPdfButton({ data }, ref) {
    const { t, lang } = useLang();

    const download = () => {
      const html = generateConfigPdfHtml(data, lang);
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${data.toolName.replace(/[^a-zA-Z0-9]/g, "_")}_config_guide.html`;
      a.click();
      URL.revokeObjectURL(url);
    };

    return (
      <button
        ref={ref}
        type="button"
        onClick={download}
        className="flex items-center gap-1.5 rounded-md bg-cyber-blue/20 border border-cyber-blue/30 px-3 py-1.5 text-xs font-medium text-cyber-blue hover:bg-cyber-blue/30 transition-colors"
      >
        <Download className="h-3.5 w-3.5" />
        {t("PDF Configuração + Comandos", "PDF Config + Commands")}
      </button>
    );
  },
);
