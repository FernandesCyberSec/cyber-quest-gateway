import { Activity, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const ASSETS = [
  { asset: "example.com",          category: "Domain",     score: 92, level: "ok"   },
  { asset: "mail.example.com",     category: "MX",         score: 78, level: "ok"   },
  { asset: "dev.example.com",      category: "Subdomain",  score: 31, level: "crit" },
  { asset: "staging.example.com",  category: "Subdomain",  score: 38, level: "crit" },
  { asset: "vpn.example.com",      category: "Service",    score: 64, level: "warn" },
  { asset: "192.168.1.5 (camera)", category: "IoT",        score: 12, level: "crit" },
  { asset: "192.168.1.10 (NAS)",   category: "Storage",    score: 44, level: "warn" },
  { asset: "@j_silva",             category: "Identity",   score: 56, level: "warn" },
];

const ATTACK_SURFACE: { pt: string; en: string; items: number; risk: string }[] = [
  { pt: "Perímetro web", en: "Web perimeter", items: 14, risk: "warn" },
  { pt: "Email/DNS",     en: "Email/DNS",      items: 9,  risk: "ok"   },
  { pt: "Cloud público", en: "Public cloud",   items: 5,  risk: "warn" },
  { pt: "IoT exposto",   en: "Exposed IoT",    items: 4,  risk: "crit" },
  { pt: "Identidades",   en: "Identities",     items: 23, risk: "warn" },
  { pt: "Código público",en: "Public code",    items: 11, risk: "warn" },
];

export default function ExposureMapPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="exposure-map"
      eyebrow="OSINT · REPORT"
      title={t("Mapa de Exposição", "Exposure Map")}
      description={t(
        "Visão consolidada da superfície de ataque externa do alvo, com score de exposição por ativo (0=alta exposição, 100=mínima).",
        "Consolidated view of the target's external attack surface, with per-asset exposure score (0=high exposure, 100=minimal).",
      )}
    >
      <Panel title={t("Score por ativo", "Score per asset")} subtitle={`${ASSETS.length}`} icon={<Activity className="h-4 w-4" />}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("exposure-assets.csv", ASSETS)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="space-y-2">
          {ASSETS.map((a) => (
            <div key={a.asset} className="grid grid-cols-[1fr_auto_120px_60px] items-center gap-3 border-b border-border/30 py-1.5">
              <div>
                <div className="text-xs font-mono text-foreground/90">{a.asset}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{a.category}</div>
              </div>
              <Pill text={a.level === "crit" ? t("crítico", "critical") : a.level === "warn" ? t("aviso", "warning") : "ok"} level={a.level} />
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full rounded-full ${a.level === "crit" ? "bg-destructive" : a.level === "warn" ? "bg-warning" : "bg-accent"}`}
                  style={{ width: `${a.score}%` }}
                />
              </div>
              <div className="text-xs font-mono tabular-nums text-right">{a.score}</div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title={t("Camadas da superfície de ataque", "Attack surface layers")}>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {ATTACK_SURFACE.map((l) => (
            <div key={l.en} className="rounded-md border border-border/50 bg-secondary/20 px-3 py-2 flex items-center justify-between">
              <div>
                <div className="text-xs font-medium">{t(l.pt, l.en)}</div>
                <div className="text-[11px] text-muted-foreground tabular-nums">{l.items} {t("itens", "items")}</div>
              </div>
              <Pill text={l.risk === "crit" ? t("alto", "high") : l.risk === "warn" ? t("médio", "med") : "ok"} level={l.risk} />
            </div>
          ))}
        </div>
      </Panel>
    </OsintSubPage>
  );
}
