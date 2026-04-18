import { Users, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

// Dataset 100% fictício e pseudonimizado (RGPD art. 4(5)). Nomes, handles e métricas
// foram gerados sinteticamente e não correspondem a qualquer pessoa real.
const PROFILES = [
  { handle: "@persona-alpha",  platform: "LinkedIn",  followers: 1240, posts: 87,   exposed: "role, employer (synthetic)" },
  { handle: "persona-bravo",   platform: "GitHub",    followers: 312,  posts: 64,   exposed: "23 repos (synthetic)" },
  { handle: "@persona-charlie",platform: "Twitter/X", followers: 4810, posts: 2103, exposed: "city, work hours (synthetic)" },
  { handle: "persona.delta",   platform: "Instagram", followers: 980,  posts: 412,  exposed: "geo-tag, photos (synthetic)" },
  { handle: "u/persona-echo",  platform: "Reddit",    followers: 0,    posts: 188,  exposed: "interests, schedule (synthetic)" },
];

const SUMMARY = [
  { plat: "LinkedIn",   found: true },
  { plat: "GitHub",     found: true },
  { plat: "Twitter/X",  found: true },
  { plat: "Instagram",  found: true },
  { plat: "TikTok",     found: false },
  { plat: "Facebook",   found: false },
  { plat: "Reddit",     found: true },
  { plat: "Mastodon",   found: false },
  { plat: "BlueSky",    found: true },
];

export default function SocialNetworksPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="social-networks"
      eyebrow="OSINT · PEOPLE"
      title={t("Redes Sociais", "Social Networks")}
      description={t(
        "Footprinting de pessoas e organizações em plataformas sociais (Sherlock, Maigret, WhatsMyName). Conteúdo educativo com perfis 100% fictícios e pseudonimizados — não recolhe nem trata dados pessoais reais (RGPD art. 4(5)).",
        "People and organization footprinting across social platforms (Sherlock, Maigret, WhatsMyName). Educational content with 100% synthetic, pseudonymized profiles — no real personal data is collected or processed (GDPR art. 4(5)).",
      )}
    >
      <Panel title={t("Perfis identificados (sintéticos)", "Identified profiles (synthetic)")} subtitle={`${PROFILES.length}`} icon={<Users className="h-4 w-4" />}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("profiles.csv", PROFILES)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr>
                <th className="py-2 pr-3">Handle</th>
                <th className="py-2 pr-3">Platform</th>
                <th className="py-2 pr-3">Followers</th>
                <th className="py-2 pr-3">Posts</th>
                <th className="py-2">Exposed Info</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {PROFILES.map((p) => (
                <tr key={`${p.handle}-${p.platform}`} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{p.handle}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{p.platform}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{p.followers.toLocaleString()}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{p.posts}</td>
                  <td className="py-1.5 text-muted-foreground">{p.exposed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title={t("Cobertura por plataforma", "Platform coverage")}>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {SUMMARY.map((s) => (
            <div key={s.plat} className="flex items-center justify-between rounded-md border border-border/50 bg-secondary/20 px-3 py-2 text-xs">
              <span className="font-mono">{s.plat}</span>
              <Pill text={s.found ? t("encontrado", "found") : "n/a"} level={s.found ? "ok" : "info"} />
            </div>
          ))}
        </div>
      </Panel>
    </OsintSubPage>
  );
}
