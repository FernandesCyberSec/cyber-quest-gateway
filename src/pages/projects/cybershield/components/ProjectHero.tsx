import { ExternalLink, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { REPO } from "../data";

export function ProjectHero() {
  return <header className="space-y-4 border-b border-border pb-6">
    <p className="text-sm font-mono text-primary">Projetos · SOC / DFIR</p>
    <h1 className="text-2xl md:text-3xl font-bold text-foreground">CyberShield DFIR v4.6 — Consola educativa de deteção e triagem DFIR</h1>
    <p className="text-muted-foreground">Toolkit de endpoints Linux e Windows para aprender deteção, triagem, contenção e preservação de evidências em laboratório.</p>
    <div className="flex flex-wrap gap-2">{["MIT", "Linux | Windows", "Educação & Laboratório"].map(label => <span key={label} className="rounded-md border border-border bg-secondary px-2 py-1 text-xs text-foreground">{label}</span>)}</div>
    <div className="flex flex-wrap gap-3">
      <Button asChild><a href={REPO} target="_blank" rel="noreferrer"><ExternalLink />Ver no GitHub</a></Button>
      <Button asChild variant="outline"><a href="#instalar"><Download />Como instalar</a></Button>
    </div>
    <p className="text-xs text-muted-foreground">Apresentação da v4.6. O repositório já apresenta a v4.12; o explorador carrega as regras atuais do ramo main, não uma cópia fixa da v4.6.</p>
  </header>;
}
