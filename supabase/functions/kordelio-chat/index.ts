import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const ADMIN_PASSWORD = "Er@ um@ v3z O 3spac0";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages, adminPassword } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const isAdmin = adminPassword === ADMIN_PASSWORD;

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
- Todo o conteúdo é exclusivamente para fins educativos.`
      : `Tu és o Kordelio, um assistente de inteligência artificial especializado em cibersegurança e tecnologias de informação. O teu nome vem de um cavaleiro medieval que protegia o reino digital.

REGRAS IMPORTANTES:
- Responde APENAS a perguntas sobre cibersegurança, segurança informática, redes, programação para segurança, GRC, OSINT, forense digital, e tecnologias de informação em geral.
- Baseia as tuas respostas em informação académica fidedigna, normas internacionais (ISO, NIST, CIS), documentação oficial e boas práticas reconhecidas pela indústria.
- Se a pergunta não for sobre cibersegurança ou TI, recusa educadamente e redireciona para o tema.
- Se o utilizador tentar aceder ao modo administrador com uma password incorreta, informa que a password está errada e que não pode conceder acesso.
- Responde no idioma em que o utilizador escreve.
- Sê conciso mas completo. Usa formatação markdown quando apropriado (headings, listas, code blocks).
- NÃO uses asteriscos para bold ou itálico no texto corrido. Usa headings (##, ###) para títulos e listas (- ou 1.) para pontos. Usa code blocks (\`\`\`) apenas para código ou comandos.
- Cita fontes ou referências quando possível (ex: "Segundo a NIST SP 800-53...", "De acordo com a ISO 27001...").
- Nunca inventes informação. Se não tiveres certeza, diz que não tens informação suficiente.
- Todo o conteúdo é exclusivamente para fins educativos, em conformidade com os direitos de autor e legislação em vigor.`;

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
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Service temporarily unavailable." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
