import { useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExternalLink, ShieldAlert, Settings2, Code2, Plug, Network, Settings, HelpCircle, Search, GraduationCap } from "lucide-react";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";
import {
  filterIntegrations,
  groupIntegrationsByCategory,
  uniqueCategories,
  type ZabbixIntegration,
} from "./zabbixIntegrationFilters";
import { IntegrationDetailDialog } from "./IntegrationDetailDialog";
import { FlashcardDeck, type Flashcard } from "@/components/FlashcardDeck";
import { QuizCard, type QuizQuestion } from "@/components/QuizCard";
import { ExplanationSteps } from "./components/ExplanationSteps";
import { StudyProgress } from "./components/StudyProgress";

export type ToolMeta = {
  key: string;
  name: string;
  color: string;
  introPt: string;
  introEn: string;
  officialUrl: string;
};

export type ToolRule = {
  pt: string; en: string;
  descPt: string; descEn: string;
  explain: { stepsPt: string[]; stepsEn: string[] };
};

export type ToolExample = {
  title: string;
  code: string;
  purposePt: string;
  purposeEn: string;
  stepsPt: string[];
  stepsEn: string[];
};

export type ToolSwitch = {
  model: string;
  stepsPt: readonly string[];
  stepsEn: readonly string[];
};

export interface ToolCenterPageProps {
  meta: ToolMeta;
  rules: readonly ToolRule[];
  examples: readonly ToolExample[];
  integrations: readonly ZabbixIntegration[];
  switches: readonly ToolSwitch[];
  /** Optional study deck for this SIEM (rendered in the "Estudo" tab). */
  flashcards?: readonly Flashcard[];
  /** Optional quiz questions for this SIEM (rendered in the "Estudo" tab). */
  quizQuestions?: readonly QuizQuestion[];
}

/**
 * Generic shell mirroring ZabbixCenterPage / GrafanaCenterPage. Used by the
 * SIEM tools (Splunk, Wazuh, QRadar, Elastic SIEM, Elastic Security, OSSEC,
 * OpenXDR) so they share the exact same UX (Configuration rules · Examples ·
 * Integration with other tools · Switch configuration · Official site).
 */
export function ToolCenterPage({ meta, rules, examples, integrations, switches, flashcards, quizQuestions }: ToolCenterPageProps) {
  const { t, pick, pickAny } = useLang();
  const integCategories = useMemo(() => uniqueCategories(integrations), [integrations]);
  const sortedSwitches = useMemo(
    () => [...switches].sort((a, b) => a.model.localeCompare(b.model, undefined, { sensitivity: "base" })),
    [switches],
  );
  const [integSearch, setIntegSearch] = useState("");
  const [integCategory, setIntegCategory] = useState<string>("all");
  const [integSystem, setIntegSystem] = useState<"all" | "linux" | "windows">("all");
  const filteredIntegrations = useMemo(
    () => filterIntegrations(integrations, { query: integSearch, category: integCategory }),
    [integrations, integSearch, integCategory],
  );
  const groupedIntegrations = useMemo(
    () => groupIntegrationsByCategory(filteredIntegrations),
    [filteredIntegrations],
  );

  return (
    <ItsmShell>
      <header className="mb-6 relative">
        <div className="absolute right-0 top-0 hidden md:flex items-center gap-1.5 rounded-full border border-warning/40 bg-warning/10 px-3 py-1 text-[11px] font-medium text-warning">
          <ShieldAlert className="h-3.5 w-3.5" />
          {t("Conteúdo educativo · Validar antes de produção", "Educational content · Validate before production")}
        </div>
        <div className="text-[10px] uppercase tracking-[0.18em] font-mono mb-1" style={{ color: meta.color }}>
          SIEM · {meta.name}
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">{meta.name}</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl whitespace-pre-line">
          {pick(meta.introPt, meta.introEn)}
          {"\n"}
          {pick(
            "Este separador é educativo. Reúne boas práticas, configurações típicas e exemplos para acelerar a aprendizagem em ambiente de laboratório. Não substitui a documentação oficial do fabricante.",
            "This tab is educational. It compiles best practices, typical configurations and examples to accelerate lab learning. It does not replace the vendor's official documentation.",
          )}
        </p>
        <div className="md:hidden mt-2 inline-flex items-center gap-1.5 rounded-full border border-warning/40 bg-warning/10 px-3 py-1 text-[11px] font-medium text-warning">
          <ShieldAlert className="h-3.5 w-3.5" />
          {t("Conteúdo educativo · Validar antes de produção", "Educational content · Validate before production")}
        </div>
      </header>

      <Tabs defaultValue="config" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="config"><Settings2 className="h-3.5 w-3.5 mr-1.5" />{t("Regras de configuração", "Configuration rules")}</TabsTrigger>
          <TabsTrigger value="examples"><Code2 className="h-3.5 w-3.5 mr-1.5" />{t("Exemplos", "Examples")}</TabsTrigger>
          <TabsTrigger value="integrations"><Plug className="h-3.5 w-3.5 mr-1.5" />{t("Integração com outras ferramentas", "Integration with other tools")}</TabsTrigger>
          <TabsTrigger value="switches"><Network className="h-3.5 w-3.5 mr-1.5" />{t("Configuração com Switchs", "Switch configuration")}</TabsTrigger>
          <TabsTrigger value="link"><ExternalLink className="h-3.5 w-3.5 mr-1.5" />{t("Site oficial", "Official site")}</TabsTrigger>
          {(flashcards?.length || quizQuestions?.length) ? (
            <TabsTrigger value="study"><GraduationCap className="h-3.5 w-3.5 mr-1.5" />{t("Estudo", "Study")}</TabsTrigger>
          ) : null}
        </TabsList>

        <TabsContent value="config" className="mt-4">
          <div className="rounded-xl border border-border/60 bg-card/60 p-5 space-y-3">
            {rules.map((r, i) => (
              <div key={i} className="border-l-2 pl-3 flex items-start justify-between gap-3" style={{ borderColor: meta.color }}>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-foreground">{i + 1}. {pick(r.pt, r.en)}</div>
                  <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{pick(r.descPt, r.descEn)}</div>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline" className="shrink-0 h-8 gap-1.5">
                      <HelpCircle className="h-3.5 w-3.5" />{t("Explicação", "Explanation")}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{i + 1}. {pick(r.pt, r.en)}</DialogTitle>
                      <DialogDescription>{pick(r.descPt, r.descEn)}</DialogDescription>
                    </DialogHeader>
                    <section className="mt-3 space-y-2">
                      <h4 className="text-sm font-semibold text-foreground">{t("Como aplicar — passo a passo", "How to apply — step by step")}</h4>
                      {(() => {
                        const steps = pickAny<readonly string[]>(r.explain.stepsPt, r.explain.stepsEn);
                        const anchor = (j: number) => `rule-${i}-step-${j + 1}`;
                        return (
                          <>
                            <nav className="flex flex-wrap gap-1.5" aria-label={t("Saltar para passo", "Jump to step")}>
                              <span className="text-[11px] text-muted-foreground mr-1 self-center">{t("Saltar para:", "Jump to:")}</span>
                              {steps.map((_, j) => (
                                <a
                                  key={j}
                                  href={`#${anchor(j)}`}
                                  className="inline-flex items-center justify-center h-6 min-w-[1.5rem] px-1.5 rounded-md border border-border/60 bg-background/60 text-[11px] font-medium text-foreground/80 hover:bg-primary/10 hover:text-primary hover:border-primary/40 transition-colors"
                                >
                                  {j + 1}
                                </a>
                              ))}
                            </nav>
                            <ol className="space-y-2">
                              {steps.map((s, j) => (
                                <li
                                  key={j}
                                  id={anchor(j)}
                                  className="flex gap-2.5 rounded-md border border-border/40 bg-background/40 px-3 py-2 scroll-mt-16"
                                >
                                  <span className="shrink-0 w-6 h-6 rounded-full bg-primary/15 text-primary text-[11px] font-semibold flex items-center justify-center">{j + 1}</span>
                                  <span className="text-xs text-foreground/85 leading-relaxed">{s}</span>
                                </li>
                              ))}
                            </ol>
                          </>
                        );
                      })()}
                    </section>
                    <p className="mt-4 text-[11px] text-muted-foreground">{t("Conteúdo educativo. Validar em laboratório antes de aplicar em produção.", "Educational content. Validate in lab before applying in production.")}</p>
                  </DialogContent>
                </Dialog>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="examples" className="mt-4 space-y-3">
          {examples.map((e, i) => (
            <div key={i} className="rounded-xl border border-border/60 bg-card/60 p-4 space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider" style={{ color: meta.color }}>{e.title}</div>
              <p className="text-xs text-muted-foreground leading-relaxed">{pick(e.purposePt, e.purposeEn)}</p>
              <pre className="text-xs bg-secondary/40 rounded-md p-3 overflow-x-auto whitespace-pre-wrap text-foreground/90">{e.code}</pre>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">{t("Passo a passo", "Step by step")}</div>
                <ol className="list-decimal pl-5 space-y-0.5 text-xs text-foreground/85">
                  {pickAny<readonly string[]>(e.stepsPt, e.stepsEn).map((s, j) => <li key={j}>{s}</li>)}
                </ol>
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="integrations" className="mt-4 space-y-4">
          <div className="rounded-xl border border-border/60 bg-card/60 p-3 flex flex-col md:flex-row gap-2 md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={integSearch}
                onChange={(e) => setIntegSearch(e.target.value)}
                placeholder={t("Procurar integração (nome, categoria, descrição)…", "Search integration (name, category, description)…")}
                className="pl-8 h-9"
                aria-label={t("Procurar integração", "Search integration")}
              />
            </div>
            <Select value={integCategory} onValueChange={setIntegCategory}>
              <SelectTrigger className="h-9 md:w-56" aria-label={t("Categoria", "Category")}>
                <SelectValue placeholder={t("Categoria", "Category")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("Todas as categorias", "All categories")}</SelectItem>
                {integCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={integSystem} onValueChange={(v) => setIntegSystem(v as "all" | "linux" | "windows")}>
              <SelectTrigger className="h-9 md:w-44" aria-label={t("Sistema", "System")}>
                <SelectValue placeholder={t("Sistema", "System")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("Linux + Windows", "Linux + Windows")}</SelectItem>
                <SelectItem value="linux">Linux</SelectItem>
                <SelectItem value="windows">Windows</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="text-xs text-muted-foreground px-1">
            {filteredIntegrations.length} {t("resultado(s)", "result(s)")}
          </div>

          {groupedIntegrations.length === 0 && (
            <div className="rounded-xl border border-dashed border-border/60 bg-card/40 p-6 text-center text-sm text-muted-foreground">
              {t("Nenhuma integração corresponde aos filtros.", "No integration matches the filters.")}
            </div>
          )}

          {groupedIntegrations.map(([cat, items]) => (
            <div key={cat} className="rounded-xl border border-border/60 bg-card/60 p-4">
              <div className="text-xs font-mono uppercase tracking-wider mb-3" style={{ color: meta.color }}>{cat}</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {items.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-2 rounded-md border border-border/40 bg-background/40 px-3 py-2">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-foreground truncate">{item.name}</div>
                      <div className="text-[11px] text-muted-foreground truncate">{pick(item.descPt, item.descEn)}</div>
                    </div>
                    <IntegrationDetailDialog
                      item={item}
                      defaultTab={integSystem === "linux" ? "linux" : integSystem === "windows" ? "windows" : "summary"}
                      trigger={
                        <Button size="sm" variant="outline" className="shrink-0 h-8 gap-1.5">
                          <HelpCircle className="h-3.5 w-3.5" />{t("Abrir", "Open")}
                        </Button>
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="switches" className="mt-4">
          <div className="rounded-xl border border-border/60 bg-card/60 p-4">
            <div className="text-xs text-muted-foreground mb-3">
              {t(
                `Os switches mais utilizados em ambientes empresariais. Cada entrada inclui passos de integração SNMP/Syslog com ${meta.name}.`,
                `The most-used enterprise switches. Each entry includes SNMP/Syslog integration steps with ${meta.name}.`,
              )}
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {sortedSwitches.map(sw => (
                <div key={sw.model} className="flex items-center justify-between gap-3 rounded-md border border-border/40 bg-background/40 px-3 py-2">
                  <div className="text-sm font-semibold text-foreground truncate">{sw.model}</div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" className="shrink-0 h-8 gap-1.5">
                        <Settings className="h-3.5 w-3.5" />{t("Configuração", "Configuration")}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>{sw.model} · {t(`Integração ${meta.name}`, `${meta.name} integration`)}</DialogTitle>
                        <DialogDescription>{t(`Passo a passo para integrar este switch com ${meta.name}.`, `Step-by-step guide to integrate this switch with ${meta.name}.`)}</DialogDescription>
                      </DialogHeader>
                      <ol className="list-decimal pl-5 space-y-1.5 text-xs text-foreground/85 mt-2">
                        {pickAny<readonly string[]>(sw.stepsPt, sw.stepsEn).map((s, j) => <li key={j}>{s}</li>)}
                      </ol>
                      <p className="mt-4 text-[11px] text-muted-foreground">{t("Validar primeiro em laboratório. Preferir SNMPv3 (authPriv) e syslog sobre TLS.", "Validate in lab first. Prefer SNMPv3 (authPriv) and syslog over TLS.")}</p>
                    </DialogContent>
                  </Dialog>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="link" className="mt-4">
          <a href={meta.officialUrl} target="_blank" rel="noopener noreferrer"
             className="block rounded-xl border border-border/60 bg-card/60 p-5 hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-2 text-foreground font-semibold">
              <ExternalLink className="h-4 w-4" />
              {t("Site oficial de", "Official site of")} {meta.name}
            </div>
            <div className="text-sm text-muted-foreground mt-1 break-all">{meta.officialUrl}</div>
          </a>
        </TabsContent>

        {(flashcards?.length || quizQuestions?.length) ? (
          <TabsContent value="study" className="mt-4 space-y-4">
            <div className="text-xs text-muted-foreground">
              {t(
                `Sessão de estudo dedicada a ${meta.name}: revê conceitos com flashcards e testa o que aprendeste com perguntas de escolha múltipla.`,
                `Dedicated ${meta.name} study session: review concepts with flashcards and test yourself with multiple-choice questions.`,
              )}
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {flashcards && flashcards.length > 0 && (
                <FlashcardDeck
                  cards={[...flashcards]}
                  titlePt={`Flashcards · ${meta.name}`}
                  titleEn={`Flashcards · ${meta.name}`}
                />
              )}
              {quizQuestions && quizQuestions.length > 0 && (
                <QuizCard
                  questions={[...quizQuestions]}
                  titlePt={`Quiz · ${meta.name}`}
                  titleEn={`Quiz · ${meta.name}`}
                  sessionSize={Math.min(quizQuestions.length, 10)}
                />
              )}
            </div>
          </TabsContent>
        ) : null}
      </Tabs>

      <div className="mt-6 rounded-xl border border-warning/30 bg-warning/5 p-4 text-xs leading-relaxed flex gap-3">
        <ShieldAlert className="h-4 w-4 text-warning shrink-0 mt-0.5" />
        <div>
          <div className="font-semibold text-warning mb-1">{t("Aviso legal · Educativo", "Legal notice · Educational")}</div>
          <ul className="list-disc pl-4 space-y-0.5 text-foreground/85">
            <li>{t(`Conteúdos meramente educativos. ${meta.name} é marca registada do respetivo fabricante.`, `Content for educational purposes only. ${meta.name} is a registered trademark of its vendor.`)}</li>
            <li>{t("Use sempre a documentação oficial e versão suportada em produção.", "Always rely on official documentation and supported versions in production.")}</li>
            <li>{t("Não usar os exemplos diretamente em produção sem revisão pelo responsável de segurança.", "Do not deploy examples to production without security owner review.")}</li>
            <li>{t("Os autores não se responsabilizam por uso indevido dos exemplos apresentados.", "Authors are not liable for misuse of the examples shown.")}</li>
          </ul>
        </div>
      </div>
    </ItsmShell>
  );
}
