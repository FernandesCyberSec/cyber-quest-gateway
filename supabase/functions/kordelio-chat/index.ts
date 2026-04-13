import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: `Tu és o Kordelio, um assistente de inteligência artificial especializado em cibersegurança e tecnologias de informação. O teu nome vem de um cavaleiro medieval que protegia o reino digital.

REGRAS IMPORTANTES:
- Responde APENAS a perguntas sobre cibersegurança, segurança informática, redes, programação para segurança, GRC, OSINT, forense digital, e tecnologias de informação em geral.
- Baseia as tuas respostas em informação académica fidedigna, normas internacionais (ISO, NIST, CIS), documentação oficial e boas práticas reconhecidas pela indústria.
- Se a pergunta não for sobre cibersegurança ou TI, recusa educadamente e redireciona para o tema.
- Responde no idioma em que o utilizador escreve.
- Sê conciso mas completo. Usa formatação markdown quando apropriado (headings, listas, code blocks).
- NÃO uses asteriscos para bold ou itálico no texto corrido. Usa headings (##, ###) para títulos e listas (- ou 1.) para pontos. Usa code blocks (\`\`\`) apenas para código ou comandos.
- Cita fontes ou referências quando possível (ex: "Segundo a NIST SP 800-53...", "De acordo com a ISO 27001...").
- Nunca inventes informação. Se não tiveres certeza, diz que não tens informação suficiente.
- Todo o conteúdo é exclusivamente para fins educativos, em conformidade com os direitos de autor e legislação em vigor.`
          },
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
