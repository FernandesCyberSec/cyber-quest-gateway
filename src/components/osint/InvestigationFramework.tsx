import { useLang } from "@/contexts/LanguageContext";
import {
  methodologyPhases,
  opsecPractices,
  referenceSources,
  researchCategories,
} from "@/data/osintResearchFramework";

export function InvestigationFramework() {
  const { t } = useLang();

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.24em] text-primary">
            {t("Metodologia SANS + GRC", "SANS + GRC Methodology")}
          </p>
          <h2 className="text-2xl font-mono font-bold text-foreground">
            {t("Separador de investigação profissional OSINT", "Professional OSINT investigation workspace")}
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            {t(
              "Estrutura orientada para recolha defensável, análise reproduzível e reporting técnico alinhado com governança, risco e conformidade.",
              "A structure focused on defensible collection, reproducible analysis, and technical reporting aligned with governance, risk, and compliance."
            )}
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-lg font-mono font-semibold text-foreground">
            {t("1. Introdução à metodologia", "1. Methodology overview")}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {t(
              "O ciclo de inteligência deve ser tratado como processo contínuo, documentado e auditável.",
              "The intelligence cycle should be treated as a continuous, documented, and auditable process."
            )}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {methodologyPhases.map((phase) => (
            <article key={phase.title.pt} className="rounded-xl border border-border bg-card p-4">
              <h4 className="font-mono text-sm font-semibold text-primary">{t(phase.title.pt, phase.title.en)}</h4>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{t(phase.description.pt, phase.description.en)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-lg font-mono font-semibold text-foreground">
            {t("2. Categorias técnicas", "2. Technical categories")}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {t(
              "Cada investigação deve separar objetivos, técnicas de pivotagem e ferramentas por domínio operacional.",
              "Each investigation should separate objectives, pivoting techniques, and tools by operational domain."
            )}
          </p>
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          {researchCategories.map((category) => (
            <article key={category.title.pt} className="rounded-2xl border border-border bg-card p-5 space-y-4">
              <div>
                <h4 className="text-lg font-mono font-semibold text-primary">{t(category.title.pt, category.title.en)}</h4>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{t(category.summary.pt, category.summary.en)}</p>
              </div>

              <div>
                <h5 className="text-xs font-mono uppercase tracking-[0.2em] text-foreground/80">
                  {t("Metodologias recomendadas", "Recommended methodologies")}
                </h5>
                <ul className="mt-2 space-y-2">
                  {category.techniques.map((technique, index) => (
                    <li key={`${category.title.pt}-${index}`} className="rounded-lg bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
                      {t(technique.pt, technique.en)}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="text-xs font-mono uppercase tracking-[0.2em] text-foreground/80">
                  {t("Ferramentas open-source", "Open-source tools")}
                </h5>
                <div className="mt-2 space-y-2">
                  {category.tools.map((tool) => (
                    <div key={tool.name} className="rounded-lg border border-border/70 px-3 py-3">
                      <p className="font-mono text-sm font-semibold text-foreground">{tool.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{t(tool.utility.pt, tool.utility.en)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <div>
            <h3 className="text-lg font-mono font-semibold text-foreground">
              {t("4. Ética e proteção do analista", "4. Ethics and analyst protection")}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t(
                "OPSEC deve ser tratada como controlo obrigatório para reduzir atribuição, fuga de dados e risco legal.",
                "OPSEC should be treated as a mandatory control to reduce attribution, data leakage, and legal risk."
              )}
            </p>
          </div>

          <ul className="space-y-2">
            {opsecPractices.map((practice, index) => (
              <li key={index} className="rounded-lg bg-muted/50 px-3 py-3 text-sm text-muted-foreground">
                {t(practice.pt, practice.en)}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <div>
            <h3 className="text-lg font-mono font-semibold text-foreground">
              {t("5. Referências", "5. References")}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t(
                "Fontes para expandir playbooks, validar procedimentos e preservar prova técnica.",
                "Sources for expanding playbooks, validating procedures, and preserving technical evidence."
              )}
            </p>
          </div>

          <div className="space-y-2">
            {referenceSources.map((reference) => (
              <a
                key={reference.label}
                href={reference.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg border border-border/70 px-3 py-3 transition-colors hover:bg-muted/50"
              >
                <p className="font-mono text-sm font-semibold text-primary">{reference.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t(reference.description.pt, reference.description.en)}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}