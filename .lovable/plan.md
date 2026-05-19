# Plano — Esquema completo Zabbix/Grafana nas 20 ferramentas SLA/KPI

## Estado atual
- `ItsmSlaToolsPage.tsx` (12 ferramentas, lista única com `<Tabs>` simples).
- `ItsmKpiToolsPage.tsx` (vai ser auditado e fixado em 10).
- Zabbix/Grafana já têm: separadores **Resumo · Linux · Windows · Setup · Regras · Templates · Integrações · Switches**, flashcards/quizzes, disclaimer, `ToolExplainer`, `IntegrationDetailDialog`.

## Estratégia
Como uma calculadora de SLA/KPI não tem "instalação Linux" nem "switches de rede", vou criar um **shell genérico `MetricToolCenterPage`** que reproduz fielmente o layout do Zabbix mas adapta os separadores ao contexto de uma ferramenta de SLA/KPI:

| Separador Zabbix/Grafana | Adaptação para SLA/KPI |
|---|---|
| Resumo | **Resumo** (descrição, normas, quando usar) |
| Linux | **Exemplo Linux** (CLI, scripts bash/awk para calcular a métrica em sistemas Linux) |
| Windows | **Exemplo Windows** (PowerShell para calcular a métrica) |
| Setup | **Setup** (pré-requisitos: dados, fontes, fórmulas) |
| Regras | **Regras & Boas práticas** (≥30 regras pedagógicas, igual ao formato Zabbix) |
| Templates | **Modelo de Relatório** (form web editável + export PDF + CSV via `SimpleReportPage`) |
| Integrações | **Integrações** (como alimentar a métrica a partir de Zabbix/Grafana/Splunk/QRadar/Wazuh) |
| Switches | **Calculadora ao vivo** (o widget interativo atual já existente — IR matrix, CVSS→prazo, etc.) |

Cada separador terá:
- `ToolExplainer` no topo direito ("Sobre esta ferramenta")
- Disclaimer no canto superior direito
- Conteúdo PT/EN paralelo
- Numbered explanation steps com scroll-spy (componente `ExplanationSteps` já existente)

## Inventário final
**SLA (10):** IR por severidade, NIS2 24h/72h/1m, CVSS→prazo, Triagem SOC, Phishing takedown, Patch SLA, MTTD/MTTC/MTTR, RTO/RPO, CTI freshness, Severity Matrix. (Removo os 2 a mais do atual: Report generator e Playbook ficam dentro de "Modelo de Relatório".)

**KPI (10):** Disponibilidade, MTBF, MTTR ops, Taxa de incidentes, % SLA cumprido, Backlog de tickets, FCR (First Call Resolution), CSAT, Custo por incidente, Aderência a runbook. (A auditar contra o ficheiro existente.)

## Ficheiros a criar/alterar

### Novos componentes partilhados
1. `src/pages/itsm-center/components/MetricToolCenterPage.tsx` — shell genérico (~400 linhas) com os 8 separadores acima, igual à estrutura visual do `ZabbixCenterPage`.
2. `src/pages/itsm-center/components/MetricReportTemplate.tsx` — form editável bilingue com export PDF/CSV (reutiliza `renderReportPdf` e `csvExport`).
3. `src/pages/itsm-center/components/MetricLinuxExample.tsx` e `MetricWindowsExample.tsx` — blocos de código bash/PowerShell com sintaxe destacada.

### Dados por ferramenta
Para cada uma das 20 ferramentas:
- `src/pages/itsm-center/data/sla/<id>.ts` ou `data/kpi/<id>.ts` contendo:
  ```ts
  export const meta = {
    key, titlePt, titleEn, normsPt, normsEn,
    summaryPt, summaryEn,
    linuxExample: { steps: [...], code: "..." },
    windowsExample: { steps: [...], code: "..." },
    setup: { prereqsPt, prereqsEn, fields: [...] },
    rules: [{pt, en, descPt, descEn}, ...],   // ≥30
    integrations: [...],                       // como Zabbix integrations
    reportTemplate: { fields: [...], tables: [...], pdfSections: [...] },
    flashcards: [...],
    quizQuestions: [...],
    toolExplanation: { whatPt/En, preventsPt/En, howToPt/En },
  };
  ```

### Páginas wrapper
- `src/pages/itsm-center/sla/<id>CenterPage.tsx` × 10
- `src/pages/itsm-center/kpi/<id>CenterPage.tsx` × 10
- Cada uma é um shim de 5 linhas: `<MetricToolCenterPage meta={meta} CalculatorTab={ExistingWidget} />`.

### Routing & navegação
- `src/App.tsx`: adicionar 20 rotas (`/itsm-center/sla/<id>` e `/itsm-center/kpi/<id>`).
- `ItsmSlaToolsPage.tsx` e `ItsmKpiToolsPage.tsx`: transformar em **índice** estilo `ItsmCenterIndex`, com cards que linkam para cada centro (já não é só `<Tabs>`).

### Disclaimer
- Reutilizar `DisclaimerGate` existente; aplicar no `MetricToolCenterPage`.

## Volume estimado
- ~3 componentes shell novos (~800 linhas)
- 20 ficheiros de dados (~250 linhas cada = 5000 linhas, mas grande parte é texto)
- 20 wrappers de 5 linhas
- 1 edição em `App.tsx`
- 2 edições em índices

Total: ~25-30 ficheiros novos, ~6000 linhas (a maioria conteúdo PT/EN de regras e exemplos).

## Confirmação antes de prosseguir
Dada a dimensão (e o facto de muito conteúdo ter de ser inventado pedagogicamente, tipo "Active Agent SNMPv3" para uma calculadora de RTO), **proponho fazer em 2 fases**:

**Fase 1 (este turno):** Construo o shell `MetricToolCenterPage` + a primeira ferramenta SLA completa (IR por severidade) como referência. Validas o resultado visual.

**Fase 2 (turnos seguintes):** Replico para as restantes 19 ferramentas em lotes de 4-5 por turno.

Avanço com a Fase 1?