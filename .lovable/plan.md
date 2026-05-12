# Plano de implementação

Vou entregar este pedido em 6 blocos. Tudo é frontend + ficheiros JSON estáticos (sem alterações de schema na base de dados). Os relatórios usarão a infraestrutura existente em `src/pages/reports/SimpleReportPage.tsx` (PDF + CSV já suportados pelo padrão atual).

## Bloco 1 — Playbook de Evidências por SLA (Cyber)
Nova aba **"Playbook & Evidências"** dentro de `ItsmSlaToolsPage.tsx`:
- Checklist por SLA: NIS2 (24h/72h/1mês), IR por severidade (P1–P4 NIST 800-61), CVSS Remediation (Critical/High/Med/Low) e Patching (CIS-7).
- Cada item tem: evidência exigida, formato aceite (log, ticket, e-mail, screenshot), responsável e referência normativa.
- Botão "Marcar como recolhido" com persistência em `localStorage` + barra de progresso para auditorias.

## Bloco 2 — Matriz de Severidade Configurável
Nova aba **"Severity Matrix"**:
- Inputs: CVSS score (0–10), tipo de incidente (phishing, ransomware, DDoS, data breach, OT/ICS, insider), cobertura ATT&CK (técnicas detetadas/total).
- Lógica de scoring combinada → sugere automaticamente: severidade final, SLA de resposta, SLA de resolução e KPIs aplicáveis (MTTD/MTTR/MTTC alvo).
- Configuração editável (pesos) guardada em `localStorage`.

## Bloco 3 — Exportação Relatório SLA SOC (PDF + CSV)
- Criar `src/pages/reports/SocSlaReportPage.tsx` baseado em `ItsmSlaReportPage.tsx`.
- Inclui: organização, período, métricas calculadas (MTTD/MTTR/MTTC/FPR/Patch%), tabela de incidentes, bloco "Evidências anexas" (lista de artefactos), conformidade NIS2.
- O `SimpleReportPage` já gera PDF; adiciono botão **Exportar CSV** que serializa todos os campos + tabelas.
- Registar rota `/reports/soc-sla` em `App.tsx` e em `reportDrafts.ts`.

## Bloco 4 — Dashboard de KPIs com Gráficos
Nova página `src/pages/itsm-center/SocKpiDashboardPage.tsx` (Recharts já está no projeto):
- Linha temporal MTTD/MTTR (últimos 30 dias, dados editáveis).
- Barra de volume de incidentes por severidade.
- Gauge/donut de conformidade NIS2 (%).
- Barra de patching compliance por criticidade.
- Resumo automático **diário** e **semanal** (texto gerado a partir dos dados) para SOC e IR, com botão copiar.
- Rota `/itsm-center/soc-dashboard` + entrada na sidebar ITSM e card no índice.

## Bloco 5 — Completar 10 Ferramentas SLA Cyber
Auditar `ItsmSlaToolsPage.tsx` e garantir que estas 10 abas existem:
1. NIS2 Deadlines (24h/72h/1m)
2. IR Severity SLA (P1–P4)
3. CVSS Remediation SLA
4. Patching Compliance (CIS-7)
5. Phishing Takedown Tracker
6. RTO/RPO Ransomware
7. **MTTD / MTTC / MTTR** (calculadora unificada)
8. **Threat Intel Freshness** (idade de feeds, IoCs, regras)
9. Playbook & Evidências (Bloco 1)
10. Severity Matrix (Bloco 2)

## Bloco 6 — IEC 62443 Center (modelo ISO 27001)
Estrutura espelhada em `Iso27001CenterPage.tsx`:

### Conteúdo
- `public/legislation-summaries/iec62443.json` — resumo PT/EN da norma (partes 1-1, 2-1, 3-2, 3-3, 4-1, 4-2; conceitos: zonas/conduits, SL-T/SL-A/SL-C, FRs, CRs).
- `public/flashcard-data/iec62443.json` — ~30 flashcards bilingues.
- `public/quiz-data/iec62443.json` — ~30 perguntas bilingues.

### Páginas
- `src/pages/grc-center/Iec62443CenterPage.tsx` — hub com tabs: Visão Geral, Zonas & Conduits, Security Levels, FRs/CRs, Ciclo de Vida, Aplicação Smart Cities/OT.
- `src/pages/grc-center/Iec62443AuditKitPage.tsx` — checklists para auditoria OT (estilo `Iso27001AuditKitPage`).

### Relatórios (3 novos)
- `src/pages/reports/Iec62443RiskAssessmentReportPage.tsx` (Part 3-2 — ZCR).
- `src/pages/reports/Iec62443SystemSecurityReportPage.tsx` (Part 3-3 — SR/RE por SL).
- `src/pages/reports/Iec62443ComponentRequirementsReportPage.tsx` (Part 4-2 — CR).

### Integrações
- Adicionar entrada em `LegislacaoPage.tsx` (resumo + dialog).
- Adicionar a `Iec62443CenterPage` no `GrcLayout.tsx` sidebar e no `GrcCenterIndex.tsx`.
- Registar todas as rotas em `App.tsx` (lazy).
- Acrescentar drafts em `reportDrafts.ts`.
- Adicionar quizzes/flashcards à `CursosPage.tsx` se aplicável.

## Notas técnicas
- Tudo usa tokens semânticos do design system existente (cyan accent ITSM, accent verde GRC).
- Persistência via `localStorage` (sem migrações de DB).
- CSV export: helper utilitário `src/shared/lib/csvExport.ts` reutilizável.
- I18N: usar `useLang()` / `pick(pt, en)` em todos os textos novos.
- Sem alterações em ficheiros auto-gerados (`supabase/client.ts`, `types.ts`, `.env`).

Confirmas que avanço com este plano completo?
