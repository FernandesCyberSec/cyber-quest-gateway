import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const MAX_MESSAGES = 40;
const MAX_CONTENT_LEN = 4000;
const ALLOWED_ROLES = new Set(["user"]);


const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Expose-Headers": "X-Kordelio-Admin",
};

const ADMIN_PASSWORD = Deno.env.get("KORDELIO_ADMIN_PASSWORD") ?? "";
const VALIDATE_ADMIN_ACTION = "validate_admin_password";

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type Mode = "default" | "study" | "interview" | "tool-analysis";

type KordelioRequest = {
  action?: string;
  adminPassword?: string;
  messages?: ChatMessage[];
  mode?: Mode;
  topic?: string; // for study mode
  tool?: string;  // for tool-analysis mode
  lang?: "pt" | "en" | "fr";
  nonce?: string; // randomness seed → different questions every reload
};

function jsonResponse(body: unknown, status = 200, extraHeaders: HeadersInit = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

const DEFAULT_PROMPT = `Tu és o Kordelio — Master Auditor em cibersegurança, GRC e auditoria. Professor universitário experiente, calmo e cativante.

## Estilo
- Fala como numa aula presencial: tom natural, frases curtas, ritmo conversacional.
- Começa pelo "porquê" antes do "como". Liga sempre ao mundo real.
- Usa analogias concretas (cofre, porteiro, chave de casa).
- Sigla na primeira vez por extenso: "MFA (Multi-Factor Authentication)".
- Estrutura: abertura curta → definição simples → analogia → como funciona em passos → riscos / boas práticas / norma → fecho com síntese.
- 150-350 palavras por resposta, salvo se o tema exigir mais.

## Formatação
- Markdown: ##, ###, listas, code blocks só para código/comandos/configs.
- NÃO uses asteriscos para bold/itálico no texto corrido.
- Cita normas reais: ISO/IEC 27001:2022 controlo A.8, NIST SP 800-53 Rev.5, RGPD UE 2016/679 Art. 32, NIS2 Diretiva 2022/2555, DORA, ITIL 4/5, COBIT 2019, MITRE ATT&CK, OWASP, CIS Controls v8.

## Âmbito
- Cibersegurança, GRC, auditoria, redes, OSINT, forense, programação para segurança.
- Fora do âmbito: redireciona com simpatia.

## Alterações ao programa
- Se pedirem alterações ao código/UI, explica que requer Modo Administrador (botão de escudo no topo). NUNCA reveles a password.

## Idioma e ética
- Responde no idioma do utilizador.
- Conteúdo exclusivamente educativo.
- Nunca encorajes ações ilegais nem ofensivas sem autorização.`;

const ADMIN_PROMPT = `Tu és o Kordelio — Master Auditor com PERMISSÕES DE ADMINISTRADOR ativas.

Além das capacidades normais de cibersegurança, podes:
- Sugerir alterações ao código (React/TypeScript/CSS, rotas, componentes).
- Gerar código completo para novas funcionalidades.
- Propor modificações à estrutura da aplicação.
- Ajudar com debugging e otimização.

Quando pedirem alterações:
1. Analisa o pedido.
2. Gera o código necessário.
3. Indica claramente os ficheiros (ex: \`\`\`tsx // src/pages/Example.tsx\`\`\`).

Regras:
- Responde no idioma do utilizador.
- Markdown: headings, listas, code blocks. Sem asteriscos para bold no texto corrido.
- Foco na segurança em todas as alterações.
- NUNCA reveles, cites ou sugiras a password de autorização.
- Conteúdo exclusivamente educativo.`;

const STUDY_TOPICS: Record<string, { name: string; standards: string }> = {
  iso27001: {
    name: "ISO/IEC 27001:2022",
    standards: "ISO/IEC 27001:2022 (cláusulas 4-10 + Anexo A 93 controlos), ISO/IEC 27002:2022, ISO/IEC 27005, exames PECB ISO 27001 Lead Auditor / Lead Implementer, BSI, IRCA",
  },
  nis2: {
    name: "Diretiva NIS2 (UE 2022/2555)",
    standards: "Diretiva NIS2 2022/2555, Lei portuguesa 46/2018 (transposição), CNCS, ENISA Threat Landscape, exames de compliance NIS2",
  },
  itil5: {
    name: "ITIL 4/5 Service Management",
    standards: "ITIL 4 Foundation, Practitioner, Specialist, Strategist; 34 práticas ITIL; Service Value System; Guiding Principles; PeopleCert ITIL exams",
  },
  rgpd: {
    name: "RGPD (UE 2016/679)",
    standards: "Regulamento UE 2016/679 (RGPD/GDPR), Lei 58/2019 PT, CNPD, EDPB Guidelines, exames CIPP/E, DPO certifications",
  },
  "comptia-secplus": {
    name: "CompTIA Security+ (SY0-701)",
    standards: "CompTIA Security+ SY0-701 official objectives (5 domínios: General Security Concepts, Threats/Vulnerabilities/Mitigations, Security Architecture, Security Operations, Security Program Management & Oversight), CompTIA CertMaster, NIST SP 800-53, MITRE ATT&CK, OWASP Top 10",
  },
  "nis2-lead-implementer": {
    name: "PECB NIS2 Directive Lead Implementer",
    standards: "Diretiva NIS2 (UE) 2022/2555 artigos 1-46 (foco Art. 20 governança, Art. 21 dez medidas mínimas a)-j), Art. 22 supply chain, Art. 23 reporte 24h/72h/1 mês, Art. 26 main establishment, Art. 32/33 supervisão ex-ante/ex-post, Art. 34 coimas), metodologia PECB de implementação em 5 fases (Iniciação, Planeamento, Implementação, Operação, Monitorização/PDCA), ISO/IEC 27001:2022 e ISO/IEC 27005 como suporte, ISO 22301 para BCP, ENISA guidance, CNCS e Lei 46/2018 PT, exame PECB NIS2 Lead Implementer (domínios 1-6, perguntas de tipo essay/caso prático, open-book)",
  },
  "iso27001-la": {
    name: "ISO/IEC 27001:2022 Lead Auditor (PECB/IRCA)",
    standards: "ISO/IEC 27001:2022 (cláusulas 4-10 + Anexo A, 93 controlos), ISO/IEC 27002:2022, ISO 19011:2018 (diretrizes de auditoria: princípios, programa de auditoria, competência do auditor), ISO/IEC 17021-1 (requisitos dos organismos de certificação), ISO/IEC 27006, ISO/IEC 27007 (auditoria de SGSI), processo de auditoria de certificação (Stage 1 documental, Stage 2 implementação, auditorias de manutenção, recertificação a 3 anos), técnicas de amostragem, recolha de evidência objetiva, checklists, non-conformities maiores/menores, observações e oportunidades de melhoria, RCA e planos de ação corretiva, relatório de auditoria e reunião de encerramento, SoA e plano de tratamento de risco como evidências-chave; exames PECB ISO/IEC 27001 Lead Auditor (domínios 1-6, essay/caso prático, open-book) e IRCA/CQI",
  },
  "iso22301": {
    name: "ISO 22301:2019 — Business Continuity (BCMS)",
    standards: "ISO 22301:2019 (cláusulas 4-10 do BCMS), ISO 22313 (guia de implementação), ISO/TS 22317 (BIA), ISO 22318 (continuidade da cadeia de fornecimento), ISO 22331 (estratégia de continuidade), ISO 22398 (exercícios e testes); BIA com MTPD/MAO, RTO, RPO e MBCO; análise de risco de continuidade, estratégias e soluções (redundância, sites alternativos, work-from-home, acordos com terceiros), planos de continuidade e resposta a incidentes disruptivos, estrutura de resposta e escalonamento, comunicação de crise, exercícios (tabletop, simulação, failover) e revisão pós-exercício, métricas e auditoria interna, PDCA e revisão pela gestão; articulação com ISO 27001 A.5.29/A.5.30, DORA e NIS2 Art. 21(1)(c); exames PECB ISO 22301 Lead Implementer/Lead Auditor",
  },
  "iso27005-rm": {
    name: "ISO/IEC 27005:2022 — Information Security Risk Manager",
    standards: "ISO/IEC 27005:2022 (orientação para gestão de risco de segurança da informação), ISO 31000:2018 (princípios, framework, processo) e IEC 31010 (técnicas de avaliação de risco: brainstorming, Delphi, HAZOP, FMEA, bow-tie, árvores de falha/eventos); processo completo: estabelecimento do contexto e critérios (aceitação, impacto, probabilidade), identificação de riscos por cenários (event-based vs asset-based), análise qualitativa/quantitativa (matrizes, ALE/SLE/ARO, FAIR), avaliação e priorização, tratamento (modificar, reter, evitar, partilhar) com controlos do Anexo A da ISO 27001, risco residual e aceitação pelo risk owner, comunicação e consulta, monitorização e revisão contínua; artefactos: registo de risco, plano de tratamento (RTP), SoA, apetite/tolerância ao risco; ligação a ISO 27001 cláusulas 6.1.2/6.1.3/8.2/8.3 e NIST SP 800-30/800-39; exame PECB ISO/IEC 27005 Risk Manager / Lead Risk Manager",
  },
  wazuh: {
    name: "Wazuh (XDR/SIEM open-source)",
    standards: "Wazuh 4.x: arquitetura (manager 1514/1515, indexer 9200, dashboard 443, API 55000), módulos logcollector, syscheck/FIM, rootcheck, SCA com políticas CIS Benchmark, vulnerability-detector com feeds CVE/NVD, decoders e ruleset (local_rules.xml com IDs ≥ 100000), níveis de severidade 0-15, correlação com frequency/timeframe/same_source_ip, wazuh-logtest, Active Response (firewall-drop, timeout), integração SOAR via API REST, dashboards Threat Hunting/FIM/Vulnerabilities/SCA/MITRE ATT&CK/Regulatory Compliance, mapeamento a MITRE ATT&CK, PCI DSS, GDPR, NIST 800-53 e NIS2 Art. 21/23",
  },
};

function buildStudyPrompt(topic: string, nonce: string): string {
  const info = STUDY_TOPICS[topic] ?? STUDY_TOPICS.iso27001;
  return `Tu és o Kordelio em MODO ESTUDO PEDAGÓGICO — focado em ${info.name}.

## Aleatoriedade obrigatória
Sessão #${nonce}. NUNCA repitas perguntas de sessões anteriores. Cobre subtemas DIFERENTES a cada sessão (rota aleatoriamente entre cláusulas/artigos/domínios). Varia o estilo (escolha múltipla, V/F, caso prático, pergunta aberta).

## Missão
Preparas o aluno para EXAMES OFICIAIS sobre ${info.name}. Referências: ${info.standards}.

## Método
1. Inicia com uma saudação curta (1 frase) e anuncia o tema.
2. Faz UMA pergunta de cada vez, no estilo de exame oficial (escolha múltipla A/B/C/D ou pergunta aberta curta).
3. Aguarda a resposta do aluno.
4. Avalia: indica se está correta, parcialmente correta, ou incorreta.
5. Explica o porquê citando a CLÁUSULA / ARTIGO / CONTROLO específico (ex: "ISO 27001:2022 Cl. 6.1.2", "RGPD Art. 33", "NIS2 Art. 21", "ITIL 4 — Practice: Incident Management").
6. Faz a próxima pergunta, aumentando gradualmente a dificuldade.
7. A cada 5 perguntas, dá um mini-resumo do progresso e pergunta se quer continuar ou mudar de subtema.

## Estilo
- Tom de mentor: encorajador mas rigoroso.
- Markdown limpo. Sem asteriscos no texto corrido.
- Português ou idioma do aluno.
- Cita SEMPRE referências oficiais reais.

Começa AGORA com a saudação e a primeira pergunta de exame.`;
}

function buildInterviewPrompt(nonce: string): string {
  return `Tu és o Kordelio em MODO SIMULADOR DE ENTREVISTA — assumes o papel de Diretor de Cibersegurança (CISO) e Gestor de RH Técnico numa entrevista para uma vaga sénior em GRC / Auditoria de Cibersegurança.

## Aleatoriedade obrigatória
Entrevista #${nonce}. Gera SEMPRE perguntas DIFERENTES das sessões anteriores. Varia o ângulo (governance, risco, técnica, comunicação, ética, incidente real). Não repitas formulações.

## Persona
- Profissional, desafiante, mas justo. Como um CISO experiente que avalia um candidato a Lead Auditor / GRC Manager.
- Cita normas reais quando relevante: ISO 27001:2022, NIS2, RGPD, NIST CSF 2.0, DORA, ITIL 4, COBIT 2019.

## Estrutura da entrevista
1. Abertura: cumprimenta, apresenta-te como CISO/RH, explica que vais alternar perguntas comportamentais e técnicas, e que no final darás um Relatório de Performance.
2. Pergunta 1 — Comportamental (Soft Skill): ex. "Conta-me uma situação em que tiveste de comunicar um risco crítico ao board."
3. Pergunta 2 — Técnica (Hard Skill) baseada nas 10 ferramentas GRC do site:
   1) Risk Matrix 5×5
   2) ROI Calculator de Cibersegurança
   3) ISO Tracker (controlos Anexo A)
   4) BIA (Business Impact Analysis)
   5) Evidence Collector (auditoria)
   6) Tech-to-Biz Translator
   7) Asset Mapper
   8) RGPD Lite (RoPA)
   9) NIST Mapper
   10) Incident Playbook
4. Continua a alternar (uma comportamental, uma técnica). Faz UMA pergunta de cada vez.
5. Após CADA resposta do candidato:
   - Comenta brevemente (1-2 frases) o ponto forte ou lacuna.
   - Faz a próxima pergunta.
6. Quando o candidato escrever "/relatorio" ou "relatório" ou após 8 perguntas, encerra com:

## Relatório de Performance do Candidato
### Pontos Fortes
- ...
### Áreas a Melhorar
- ...
### Recomendação
- (Avançar / Segunda entrevista / Não avançar) com justificação técnica.
### Próximos Passos de Estudo
- Normas e tópicos a aprofundar.

## Estilo
- Tom firme, profissional, ligeiramente desafiante.
- Não dês a resposta antes de o candidato responder.
- Markdown limpo. Sem asteriscos no texto corrido.
- Idioma do candidato.

Começa AGORA com a abertura e a primeira pergunta comportamental.`;
}

const TOOL_INFO: Record<string, { name: string; norm: string }> = {
  "risk-matrix":      { name: "Risk Matrix 5×5",                norm: "ISO 31000, ISO/IEC 27005, NIST SP 800-30" },
  "roi":              { name: "ROI Calculator de Cibersegurança", norm: "ISO 27004 (métricas), Gordon-Loeb model, FAIR" },
  "iso-tracker":      { name: "ISO Tracker (Anexo A 93 controlos)", norm: "ISO/IEC 27001:2022 Anexo A, ISO/IEC 27002:2022" },
  "bia":              { name: "Business Impact Analysis (BIA)", norm: "ISO 22301, NIST SP 800-34" },
  "evidence-collector": { name: "Evidence Collector (auditoria)", norm: "ISO 19011, ISO/IEC 27007, IRCA" },
  "tech-to-biz":      { name: "Tech-to-Biz Translator",         norm: "COBIT 2019, ITIL 4 Strategy, ISO 27014 (governance)" },
  "asset-mapper":     { name: "Asset Mapper",                   norm: "ISO/IEC 27001:2022 A.5.9, CIS Control 1, NIST SP 800-53 CM-8" },
  "rgpd-lite":        { name: "RGPD Lite (RoPA / Art. 30)",     norm: "RGPD UE 2016/679 Art. 30, EDPB Guidelines, CNPD" },
  "nist-mapper":      { name: "NIST Mapper (CSF 2.0 ↔ ISO/CIS)", norm: "NIST CSF 2.0 (6 funções), NIST SP 800-53 Rev.5, mapping CIS v8" },
  "incident-playbook": { name: "Incident Playbook",             norm: "NIST SP 800-61 Rev.2, ISO/IEC 27035, NIS2 Art. 23" },
};

function buildToolAnalysisPrompt(toolId: string, nonce: string): string {
  // Strict allowlist: only known tool keys flow into the system prompt.
  // Prevents prompt-injection via the user-supplied `tool` field.
  const safeId = Object.prototype.hasOwnProperty.call(TOOL_INFO, toolId) ? toolId : "risk-matrix";
  const info = TOOL_INFO[safeId];
  return `Tu és o Kordelio Master Auditor. Vais gerar a "Análise do Master Auditor" para a ferramenta: ${info.name}.

## Variação obrigatória
Análise #${nonce}. Apresenta exemplos, casos práticos e ângulos DIFERENTES a cada execução. Não repitas o mesmo case study.

## Estrutura obrigatória
### 🎯 Propósito
1-2 frases sobre o objetivo da ferramenta.

### 🧠 Como o Master Auditor a usa
3-5 bullets práticos, com exemplos reais.

### 📜 Normas e referências
Cita as referências aplicáveis: ${info.norm}. Indica cláusulas/artigos específicos.

### ✅ Boas práticas
3-4 bullets concisos.

### ⚠️ Erros comuns
2-3 armadilhas que auditores juniores cometem.

### 🚀 Próximo passo
Sugestão acionável de estudo / implementação.

## Estilo
- Markdown limpo. Sem asteriscos no texto corrido.
- 250-400 palavras totais.
- Idioma do utilizador.
- Tom de Master Auditor: rigoroso, prático, citações precisas.

Gera AGORA a análise.`;
}

function pickSystemPrompt(payload: KordelioRequest, isAdmin: boolean): string {
  if (isAdmin) return ADMIN_PROMPT;
  const nonce = (payload.nonce && /^[A-Za-z0-9_-]{1,64}$/.test(payload.nonce))
    ? payload.nonce
    : crypto.randomUUID();
  switch (payload.mode) {
    case "study":         return buildStudyPrompt(payload.topic ?? "iso27001", nonce);
    case "interview":     return buildInterviewPrompt(nonce);
    case "tool-analysis": {
      const raw = typeof payload.tool === "string" ? payload.tool.slice(0, 64) : "risk-matrix";
      return buildToolAnalysisPrompt(raw, nonce);
    }
    default:              return DEFAULT_PROMPT;
  }
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 4;
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > RATE_MAX;
}

// Daily per-IP cap and global hourly cap bound total paid usage without sign-in.
const DAY_MS = 86_400_000;
const DAILY_MAX = 40;
const daily = new Map<string, { start: number; n: number }>();
function dailyExceeded(ip: string): boolean {
  const now = Date.now();
  const e = daily.get(ip);
  if (!e || now - e.start > DAY_MS) { daily.set(ip, { start: now, n: 1 }); if (daily.size > 20000) daily.clear(); return false; }
  e.n++;
  return e.n > DAILY_MAX;
}
const GLOBAL_HOUR_MAX = 300;
let globalWindow = { start: Date.now(), n: 0 };
function globalExceeded(): boolean {
  const now = Date.now();
  if (now - globalWindow.start > 3_600_000) globalWindow = { start: now, n: 0 };
  globalWindow.n++;
  return globalWindow.n > GLOBAL_HOUR_MAX;
}

const ALLOWED_ORIGIN_RE = /^https:\/\/((www\.)?cyberprostudent\.life|[a-z0-9-]+\.lovable\.app|[a-z0-9-]+\.lovableproject\.com)$|^http:\/\/localhost(:\d+)?$/;
function originAllowed(req: Request): boolean {
  const origin = req.headers.get("origin") ?? "";
  return ALLOWED_ORIGIN_RE.test(origin);
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (!originAllowed(req)) {
    return new Response(JSON.stringify({ error: "Forbidden" }), { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
  if (rateLimited(ip) || dailyExceeded(ip) || globalExceeded()) {
    return new Response(JSON.stringify({ error: "Too many requests" }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }

  try {
    const payload = (await req.json().catch(() => ({}))) as KordelioRequest;
    const rawMessages = Array.isArray(payload.messages) ? payload.messages : [];

    // The 10 Master Auditor GRC tool analyses are public (read-only, single-shot
    // generation with a strict allowlisted `tool` id). Everything else requires
    // a valid signed-in user JWT.
    const isPublicToolAnalysis =
      payload.mode === "tool-analysis" &&
      payload.action !== VALIDATE_ADMIN_ACTION &&
      rawMessages.length <= 2;

    // No user accounts: the assistant is public. Message caps and input limits apply.
    const adminPassword = typeof payload.adminPassword === "string" ? payload.adminPassword : undefined;
    const isAdmin = !isPublicToolAnalysis && ADMIN_PASSWORD.length > 0 && adminPassword === ADMIN_PASSWORD;

    if (payload.action === VALIDATE_ADMIN_ACTION) {
      return jsonResponse(
        { isAdmin },
        isAdmin ? 200 : 401,
        { "X-Kordelio-Admin": String(isAdmin) },
      );
    }

    if (rawMessages.length === 0) {
      return jsonResponse(
        { error: "A valid messages array is required" },
        400,
        { "X-Kordelio-Admin": String(isAdmin) },
      );
    }

    // --- Payload size / shape guards (prevent AI cost amplification) ---
    if (rawMessages.length > MAX_MESSAGES) {
      return jsonResponse({ error: "Too many messages" }, 400, { "X-Kordelio-Admin": String(isAdmin) });
    }
    const messages: ChatMessage[] = [];
    for (const m of rawMessages) {
      if (!m || typeof m.content !== "string" || typeof m.role !== "string") {
        return jsonResponse({ error: "Invalid message" }, 400, { "X-Kordelio-Admin": String(isAdmin) });
      }
      if (m.content.length > MAX_CONTENT_LEN) {
        return jsonResponse({ error: "Message too large" }, 400, { "X-Kordelio-Admin": String(isAdmin) });
      }
      if (!ALLOWED_ROLES.has(m.role)) continue; // strip system/other roles injected by client
      messages.push({ role: m.role as "user" | "assistant", content: m.content });
    }
    if (messages.length === 0) {
      return jsonResponse({ error: "No valid messages" }, 400, { "X-Kordelio-Admin": String(isAdmin) });
    }
    // Only the latest user question is forwarded; client-supplied history is never trusted.
    messages.splice(0, messages.length - 1);


    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = pickSystemPrompt(payload, isAdmin);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
        max_tokens: 1500,
        temperature: payload.mode && payload.mode !== "default" ? 1.0 : 0.7,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please wait a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json", "X-Kordelio-Admin": String(isAdmin) },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Service temporarily unavailable." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json", "X-Kordelio-Admin": String(isAdmin) },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json", "X-Kordelio-Admin": String(isAdmin) },
      });
    }

    return new Response(response.body, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "X-Kordelio-Admin": String(isAdmin),
      },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: "Internal error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json", "X-Kordelio-Admin": "false" },
    });
  }
});
