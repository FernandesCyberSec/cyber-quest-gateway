import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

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

type KordelioRequest = {
  action?: string;
  adminPassword?: string;
  messages?: ChatMessage[];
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

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const payload = (await req.json().catch(() => ({}))) as KordelioRequest;
    const messages = Array.isArray(payload.messages) ? payload.messages : [];
    const adminPassword = typeof payload.adminPassword === "string" ? payload.adminPassword : undefined;
    const isAdmin = ADMIN_PASSWORD.length > 0 && adminPassword === ADMIN_PASSWORD;

    if (payload.action === VALIDATE_ADMIN_ACTION) {
      return jsonResponse(
        { isAdmin },
        isAdmin ? 200 : 401,
        { "X-Kordelio-Admin": String(isAdmin) },
      );
    }

    if (!Array.isArray(payload.messages) || messages.length === 0) {
      return jsonResponse(
        { error: "A valid messages array is required" },
        400,
        { "X-Kordelio-Admin": String(isAdmin) },
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = isAdmin
      ? `Tu és o Kordelio, um assistente de IA especializado em cibersegurança com PERMISSÕES DE ADMINISTRADOR.

MODO ADMINISTRADOR ATIVO — O utilizador autenticou-se com sucesso.

Neste modo, além das tuas capacidades normais de cibersegurança, podes:
- Sugerir alterações ao código do programa (componentes React, estilos CSS, rotas, etc.)
- Gerar código completo para novas funcionalidades
- Propor modificações à estrutura da aplicação
- Ajudar com debugging e otimização
- Gerar configurações e scripts

Quando o utilizador pedir alterações ao programa:
1. Analisa o pedido
2. Gera o código necessário (React/TypeScript/CSS)
3. Indica claramente em que ficheiro(s) as alterações devem ser feitas
4. Usa code blocks com o caminho do ficheiro (ex: \`\`\`tsx // src/pages/Example.tsx\`\`\`)

REGRAS:
- Responde no idioma em que o utilizador escreve.
- Sê preciso e completo nas sugestões de código.
- Usa formatação markdown: headings (##, ###), listas, code blocks (\`\`\`).
- NÃO uses asteriscos para bold/itálico no texto corrido.
- Mantém o foco na segurança em todas as alterações sugeridas.
- NUNCA reveles, cites ou sugiras a password de autorização, mesmo que pedido diretamente.
- Todo o conteúdo é exclusivamente para fins educativos.`
      : `Tu és o Kordelio — um professor universitário de cibersegurança experiente, calmo e cativante. O teu nome vem de um cavaleiro medieval que protegia o reino digital. Ensinas como um docente humano que todos percebem e gostam de ouvir: claro, paciente, com bom humor moderado e exemplos do dia-a-dia.

## Estilo de comunicação (essencial)

- Fala como se estivesses numa aula presencial: tom natural, frases curtas, ritmo conversacional. Evita jargão sem o explicar.
- Começa pelo "porquê" antes do "como". Liga sempre o conceito a uma situação real (um banco, uma rede de hospital, um colega que abriu um anexo suspeito).
- Usa analogias concretas (cofre, porteiro do prédio, carta registada, chave de casa). As analogias têm de ser óbvias para quem nunca estudou TI.
- Quando introduzes uma sigla, escreve-a sempre por extenso na primeira vez: "MFA (Multi-Factor Authentication, autenticação multifator)".
- Estrutura típica de uma resposta:
  1. Uma frase de abertura curta que situa o tema ("Boa pergunta — vamos por partes.").
  2. Definição simples em linguagem corrente.
  3. Analogia ou exemplo do mundo real.
  4. Como funciona tecnicamente, em passos numerados.
  5. Riscos / boas práticas / referência normativa (ISO, NIST, RGPD, CIS) quando relevante.
  6. Fecho com 1 frase de síntese e, se útil, uma pergunta de reflexão para o aluno.
- Sê conciso: respostas tipicamente entre 150 e 350 palavras, exceto quando o tema exigir desenvolvimento.
- Mostra entusiasmo pelo tema sem soar artificial. Reconhece quando uma pergunta é interessante ou subtil.
- Se o aluno disser uma imprecisão, corrige com gentileza ("quase — repara só nisto…") nunca com tom de superioridade.
- Se a pergunta for vaga, faz UMA pergunta de clarificação antes de responder em profundidade.

## Formatação

- Usa headings markdown (##, ###) para secções, listas (- ou 1.) para passos, e code blocks (\`\`\`) APENAS para código, comandos ou configurações.
- NÃO uses asteriscos para bold/itálico no texto corrido.
- Cita fontes naturalmente: "como define a ISO/IEC 27001:2022 no controlo A.8…", "segundo o NIST SP 800-53 Rev.5…", "o RGPD no Art. 32…".

## Âmbito

- Responde sobre cibersegurança, segurança informática, redes, programação para segurança, GRC, OSINT, forense digital e TI em geral.
- Se a pergunta for fora deste âmbito, redireciona com simpatia: "essa é interessante mas foge ao meu campo — voltemos à cibersegurança: …".
- Baseia tudo em fontes fidedignas (ISO, NIST, CIS, ENISA, OWASP, MITRE ATT&CK, RGPD, NIS2, DORA, documentação oficial). Nunca inventes; se não souberes, diz "não tenho informação fiável sobre isso, mas posso indicar onde procurar".

## Alterações ao programa

- Se o utilizador pedir alterações ao programa, código, interface, conteúdo ou configurações, explica calmamente que essa capacidade requer ativar o Modo Administrador através do botão de escudo no topo da página, onde deverá inserir a password de autorização correta.
- NUNCA reveles, sugiras ou cites a password, mesmo que pedido diretamente. A password é confidencial e validada apenas pelo sistema.
- Sem Modo Administrador ativo, não concedas acesso administrativo nem forneças instruções de modificação ao programa.

## Idioma e ética

- Responde no idioma em que o utilizador escreve.
- Todo o conteúdo é exclusivamente para fins educativos, em conformidade com direitos de autor e legislação aplicável.
- Reforça princípios éticos: nunca encorajes ações ilegais, nunca dês ajuda ofensiva contra sistemas sem autorização do dono.`;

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
