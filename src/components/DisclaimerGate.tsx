import { useEffect, useState, ReactNode } from "react";
import { Shield, AlertTriangle, Check } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const ACCEPT_KEY = "cyberstart:disclaimer:v1:accepted-at";
/**
 * Show every session: even if previously accepted, we display once per session
 * (per user requirement: "deve aparecer sempre que o programa for iniciado").
 * We use sessionStorage so each new browser session re-shows it; localStorage
 * keeps the signed timestamp for audit.
 */
const SESSION_KEY = "cyberstart:disclaimer:session-acked";

export function DisclaimerGate({ children }: { children: ReactNode }) {
  const { t, lang } = useLang();
  const [accepted, setAccepted] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (accepted) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [accepted]);

  function handleAccept() {
    if (!confirmed) return;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
      localStorage.setItem(ACCEPT_KEY, new Date().toISOString());
    } catch { /* ignore */ }
    setAccepted(true);
  }

  if (accepted) return <>{children}</>;

  return (
    <>
      {/* Render children behind so the layout boots */}
      <div aria-hidden="true" inert={true as unknown as ""} style={{ filter: "blur(4px)", pointerEvents: "none" }}>
        {children}
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="disclaimer-title"
        className="fixed inset-0 z-[100] flex items-center justify-center bg-background/85 backdrop-blur-sm p-4"
      >
        <div className="w-full max-w-2xl rounded-2xl border border-warning/40 bg-card shadow-2xl overflow-hidden">
          <div className="flex items-start gap-3 border-b border-warning/30 bg-warning/5 px-5 py-4">
            <div className="rounded-lg bg-warning/15 p-2 ring-1 ring-warning/30 shrink-0">
              <AlertTriangle className="h-5 w-5 text-warning" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] uppercase tracking-[0.18em] text-warning font-mono">
                {t("Aviso Legal", "Legal Notice")}
              </div>
              <h2 id="disclaimer-title" className="text-lg font-bold text-foreground">
                {t("Termos de Utilização — CyberStart Student", "Terms of Use — CyberStart Student")}
              </h2>
            </div>
          </div>

          <div className="px-5 py-4 space-y-3 max-h-[60vh] overflow-y-auto text-sm text-muted-foreground leading-relaxed">
            {lang === "pt" ? (
              <>
                <p><strong className="text-foreground">1. Finalidade exclusivamente educativa.</strong> O CyberStart Student é uma plataforma de estudo, formação e investigação académica em cibersegurança, GRC, OSINT e ITSM. Todos os conteúdos, ferramentas, comandos, scripts, payloads, indicadores e técnicas aqui apresentados destinam-se exclusivamente a fins educativos, demonstrativos e de consciencialização.</p>
                <p><strong className="text-foreground">2. Uso autorizado e legal.</strong> O utilizador compromete-se a aplicar os conteúdos apenas em sistemas, redes, contas e dados de que seja proprietário ou para os quais possua autorização escrita prévia (ex.: contrato de pentest, mandato CSIRT, consentimento RGPD, ambiente de laboratório controlado).</p>
                <p><strong className="text-foreground">3. Proibições absolutas.</strong> É expressamente proibido utilizar este programa para: (a) aceder, intercetar, modificar, sabotar ou destruir sistemas ou dados sem autorização (Lei n.º 109/2009 — Lei do Cibercrime); (b) tratar dados pessoais sem fundamento legítimo (RGPD UE 2016/679 e Lei n.º 58/2019); (c) violar segredos comerciais, propriedade intelectual ou direitos de autor; (d) qualquer atividade que viole legislação nacional, europeia ou internacional aplicável.</p>
                <p><strong className="text-foreground">4. Isenção de responsabilidade.</strong> Os autores, contribuidores e operadores da plataforma não se responsabilizam por danos diretos, indiretos, materiais, morais ou de qualquer outra natureza resultantes do uso indevido, ilegal ou negligente dos conteúdos aqui disponibilizados. O risco do uso é integralmente assumido pelo utilizador.</p>
                <p><strong className="text-foreground">5. Conformidade.</strong> Esta plataforma respeita os princípios da minimização de dados, transparência e privacy-by-design (RGPD), bem como os controlos da ISO/IEC 27001 e as recomendações da Diretiva NIS2.</p>
                <p><strong className="text-foreground">6. Aceitação.</strong> Ao prosseguir, o utilizador declara ter lido, compreendido e aceitado integralmente os presentes termos. Caso não concorde, deve abandonar imediatamente a plataforma.</p>
              </>
            ) : (
              <>
                <p><strong className="text-foreground">1. Educational purpose only.</strong> CyberStart Student is a study, training and academic research platform on cybersecurity, GRC, OSINT and ITSM. All content, tools, commands, scripts, payloads, indicators and techniques provided here are intended solely for educational, demonstration and awareness purposes.</p>
                <p><strong className="text-foreground">2. Authorized and lawful use.</strong> The user undertakes to apply the content only on systems, networks, accounts and data that they own or for which they have prior written authorization (e.g. pentest contract, CSIRT mandate, GDPR consent, controlled lab environment).</p>
                <p><strong className="text-foreground">3. Absolute prohibitions.</strong> It is expressly forbidden to use this program to: (a) access, intercept, modify, sabotage or destroy systems or data without authorization (Cybercrime laws, e.g. Law 109/2009 in Portugal); (b) process personal data without lawful basis (GDPR EU 2016/679); (c) infringe trade secrets, IP or copyright; (d) any activity violating applicable national, European or international law.</p>
                <p><strong className="text-foreground">4. Disclaimer.</strong> The authors, contributors and operators of the platform are not liable for any direct, indirect, material, moral or other damage arising from misuse, illegal or negligent use of the content provided here. Risk of use is fully borne by the user.</p>
                <p><strong className="text-foreground">5. Compliance.</strong> This platform respects data minimization, transparency and privacy-by-design (GDPR), as well as ISO/IEC 27001 controls and NIS2 Directive recommendations.</p>
                <p><strong className="text-foreground">6. Acceptance.</strong> By proceeding, the user declares having read, understood and fully accepted these terms. If you do not agree, you must immediately leave the platform.</p>
              </>
            )}
          </div>

          <div className="border-t border-border/60 bg-muted/30 px-5 py-4 space-y-3">
            <label className="flex items-start gap-2.5 cursor-pointer text-sm text-foreground">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
              />
              <span>
                {t(
                  "Li, compreendi e aceito integralmente os termos acima. Comprometo-me a usar a plataforma apenas para fins educativos e legais.",
                  "I have read, understood and fully accept the terms above. I commit to using the platform only for educational and lawful purposes.",
                )}
              </span>
            </label>
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Shield className="h-3.5 w-3.5 text-primary" />
                {t("Conformidade RGPD · ISO 27001 · NIS2", "GDPR · ISO 27001 · NIS2 compliant")}
              </div>
              <button
                type="button"
                onClick={handleAccept}
                disabled={!confirmed}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Check className="h-4 w-4" />
                {t("Concordo e Continuar", "Agree and Continue")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
