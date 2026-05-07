# Master Auditor Kordelio — Upgrade Plan

Vou transformar o Kordelio na versão "Master Auditor", com modos pedagógicos automáticos, simulador de entrevista, e tabela de 10 ferramentas GRC com análises automáticas. Antes de começar a implementação, gostaria de confirmar o âmbito e localização das mudanças.

## O que vou fazer

### 1. Backend — `supabase/functions/kordelio-chat/index.ts`
Adiciono três novos `mode` no payload, cada um com system prompt dedicado:
- `mode: "study"` + `topic: "iso27001" | "nis2" | "itil5" | "rgpd"` → ciclo Q&A pedagógico orientado a exames oficiais (ISO 27001 LA/LI, ITIL Foundation, etc.), com citações de cláusulas reais.
- `mode: "interview"` → assume papel CISO/RH Técnico, alterna soft/hard skills (baseado nas 10 ferramentas GRC), termina com "Relatório de Performance do Candidato" quando user escreve "/relatorio" ou após N perguntas.
- `mode: "tool-analysis"` + `tool: "<id>"` → gera "Análise do Master Auditor" para uma das 10 ferramentas GRC.

Cada modo mantém regras éticas, cita normas reais (ISO/IEC 27001:2022, NIS2 Directive 2022/2555, RGPD UE 2016/679, ITIL 4/5, NIST CSF 2.0, etc.) e nunca revela password admin.

### 2. Frontend Chat — `src/pages/KordelioPage.tsx`
- Novos botões de "quick actions" por cima do input:
  - `[Estudar ISO 27001]` `[Estudar NIS2]` `[Estudar ITIL 5]` `[Estudar RGPD]`
  - Botão destacado dourado: `[Simular Entrevista GRC/Auditoria]`
- Estado `currentMode` propaga para o fetch do edge function.
- Visual de "Modo Entrevista": rebordo dourado animado no container do chat + badge com ícone gravata (lucide `UserTie`/`Briefcase`).
- Botão `[Sair do modo]` para regressar ao chat livre.

### 3. Tabela 10 Ferramentas GRC — nova página `src/pages/grc-center/MasterAuditorToolsPage.tsx`
Grid de 10 cards (Risk Matrix, ROI Calculator, ISO Tracker, BIA, Evidence Collector, Tech-to-Biz Translator, Asset Mapper, RGPD Lite, NIST Mapper, Incident Playbook).
Cada card tem:
- Ícone, título, descrição curta, badge da norma associada.
- Botão `[Análise do Master Auditor]` → abre dialog com streaming da edge function em `mode: "tool-analysis"`.

Adiciono link no `GrcCenterIndex.tsx` e na sidebar GRC.

### 4. Design
- Reutilizo design tokens existentes (cyber dark + gradientes).
- Adiciono token `--gold` (HSL) em `index.css` e classe `.interview-mode-frame` com `box-shadow` dourado pulsante.
- Cards das ferramentas seguem o padrão `Panel` existente.

## Detalhes técnicos
- Edge function continua com streaming SSE atual; só muda o system prompt conforme `mode`.
- Sem mudanças de DB — tudo client + edge function.
- Sem novos secrets (usa `LOVABLE_API_KEY` existente).
- Modelo: `google/gemini-3-flash-preview` (default atual).
- i18n: textos PT/EN via `useLang().t(...)`. Francês continua via dicionário existente.

## Ficheiros tocados
- `supabase/functions/kordelio-chat/index.ts` (system prompts + branching por mode)
- `src/pages/KordelioPage.tsx` (quick actions + visual modo entrevista)
- `src/pages/grc-center/MasterAuditorToolsPage.tsx` (novo)
- `src/pages/grc-center/GrcLayout.tsx` (entrada na sidebar)
- `src/pages/grc-center/GrcCenterIndex.tsx` (card de entrada)
- `src/App.tsx` (rota nova)
- `src/index.css` (token gold)

Confirma e avanço com a implementação.
