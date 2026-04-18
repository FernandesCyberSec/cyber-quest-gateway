import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { Scale, Gavel } from "lucide-react";

const ARTICLES = [
  { art: "Art. 3º", pt: "Falsidade informática", en: "Computer-related forgery", penPt: "Até 5 anos de prisão", penEn: "Up to 5 years imprisonment" },
  { art: "Art. 4º", pt: "Dano relativo a programas ou outros dados informáticos", en: "Damage to programs or computer data", penPt: "Até 3 anos ou multa", penEn: "Up to 3 years or fine" },
  { art: "Art. 5º", pt: "Sabotagem informática", en: "Computer sabotage", penPt: "Até 5 anos", penEn: "Up to 5 years" },
  { art: "Art. 6º", pt: "Acesso ilegítimo", en: "Illegitimate access", penPt: "Até 1 ano ou multa até 120 dias", penEn: "Up to 1 year or fine up to 120 days" },
  { art: "Art. 7º", pt: "Interceção ilegítima", en: "Illegitimate interception", penPt: "Até 3 anos ou multa", penEn: "Up to 3 years or fine" },
  { art: "Art. 8º", pt: "Reprodução ilegítima de programa protegido", en: "Illegitimate reproduction of protected software", penPt: "Até 3 anos ou multa", penEn: "Up to 3 years or fine" },
];

export default function CybercrimeLawPage() {
  const { t, lang } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <PageHeader toolKey="cybercrime-law"
        eyebrow="GRC · Compliance"
        title={t("Lei do Cibercrime · Lei 109/2009", "Cybercrime Law · Law 109/2009")}
        description={t(
          "Quadro penal português que tipifica crimes informáticos e estabelece cooperação internacional (Convenção de Budapeste).",
          "Portuguese criminal framework defining computer crimes and international cooperation (Budapest Convention).",
        )}
      />
      <Panel title={t("Tipos penais principais", "Main offences")}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground">
              <tr className="border-b border-border/50">
                <th className="text-left py-2 px-2">{t("Artigo", "Article")}</th>
                <th className="text-left py-2 px-2">{t("Tipo", "Offence")}</th>
                <th className="text-left py-2 px-2">{t("Moldura penal", "Penalty")}</th>
              </tr>
            </thead>
            <tbody>
              {ARTICLES.map((a) => (
                <tr key={a.art} className="border-b border-border/30">
                  <td className="py-2 px-2 font-mono text-xs text-violet-300">{a.art}</td>
                  <td className="py-2 px-2">{lang === "pt" ? a.pt : a.en}</td>
                  <td className="py-2 px-2 text-muted-foreground">{lang === "pt" ? a.penPt : a.penEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <div className="grid lg:grid-cols-2 gap-3 mt-4">
        <Panel title={t("Cooperação internacional", "International cooperation")}>
          <p className="text-sm text-muted-foreground flex gap-2">
            <Scale className="h-4 w-4 shrink-0 mt-0.5" />
            {t(
              "Portugal ratificou a Convenção de Budapeste sobre o Cibercrime (2001), permitindo preservação rápida de dados, busca transfronteiriça e auxílio mútuo.",
              "Portugal ratified the Budapest Convention on Cybercrime (2001), enabling rapid data preservation, cross-border search and mutual assistance.",
            )}
          </p>
        </Panel>
        <Panel title={t("Autoridade investigadora", "Investigative authority")}>
          <p className="text-sm text-muted-foreground flex gap-2">
            <Gavel className="h-4 w-4 shrink-0 mt-0.5" />
            {t(
              "UNC3T — Unidade Nacional de Combate ao Cibercrime e à Criminalidade Tecnológica (Polícia Judiciária).",
              "UNC3T — National Unit for Combating Cybercrime (Portuguese Judicial Police).",
            )}
          </p>
        </Panel>
      </div>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
