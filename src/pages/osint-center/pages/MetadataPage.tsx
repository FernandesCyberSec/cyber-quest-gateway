import { FileSearch, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const FILES = [
  { file: "documento.pdf",     leak: "Author: J. Silva",      soft: "Word 2019",  level: "warn" },
  { file: "relatorio.docx",    leak: "Company: Exemplo SA",   soft: "Win 11",      level: "warn" },
  { file: "foto.jpg",          leak: "GPS: 38.7°N 9.1°W",     soft: "iPhone 14",   level: "crit" },
  { file: "apresentacao.pptx", leak: "Created: 2024-01-15",   soft: "Mac",         level: "warn" },
  { file: "manual.pdf",        leak: "User: jsilva@local",    soft: "Acrobat",     level: "warn" },
  { file: "scan001.jpg",       leak: "Camera: Canon EOS 5D",  soft: "Camera Raw",  level: "info" },
];

export default function MetadataPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="metadata"
      eyebrow="OSINT · INFRA"
      title={t("Análise de Metadados", "Metadata Analysis")}
      description={t(
        "Extração de EXIF, autor e software a partir de documentos públicos. Pequenos detalhes revelam autores, GPS e infraestrutura.",
        "Extraction of EXIF, author and software from public documents. Small details reveal authors, GPS and infrastructure.",
      )}
    >
      <Panel title={t("Ficheiros analisados", "Analyzed files")} subtitle={`${FILES.length}`} icon={<FileSearch className="h-4 w-4" />}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("metadata.csv", FILES)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">File</th><th className="py-2 pr-3">Leak</th><th className="py-2 pr-3">Software</th><th className="py-2">Severity</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {FILES.map((f, i) => (
                <tr key={i} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{f.file}</td>
                  <td className="py-1.5 pr-3 text-foreground/85">{f.leak}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{f.soft}</td>
                  <td className="py-1.5"><Pill text={f.level} level={f.level} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </OsintSubPage>
  );
}
