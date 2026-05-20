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
  const { t, lang, setLang } = useLang();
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
      <div aria-hidden="true" style={{ filter: "blur(4px)", pointerEvents: "none" }}>
        {children}
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="disclaimer-title"
        className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-background/85 backdrop-blur-sm p-0 sm:p-4"
      >
        <div className="w-full max-w-2xl h-[100dvh] sm:h-auto sm:max-h-[92vh] flex flex-col rounded-none sm:rounded-2xl border border-warning/40 bg-card shadow-2xl overflow-hidden">
          {/* Header — flags wrap to a 2nd row on small screens */}
          <div className="border-b border-warning/30 bg-warning/5 px-3 sm:px-5 py-2.5 sm:py-4">
            <div className="flex items-start gap-2 sm:gap-3">
              <div className="rounded-lg bg-warning/15 p-1.5 sm:p-2 ring-1 ring-warning/30 shrink-0">
                <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-warning" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-warning font-mono">
                  {t("Aviso Legal", "Legal Notice", "Avis Légal")}
                </div>
                <h2 id="disclaimer-title" className="text-sm sm:text-lg font-bold text-foreground leading-tight">
                  {t("Termos de Utilização — CyberPro Student", "Terms of Use — CyberPro Student", "Conditions d'Utilisation — CyberPro Student")}
                </h2>
              </div>
              {/* Language flags — visible on sm+ inline; on mobile shown below */}
              <div className="hidden sm:flex items-center gap-0.5 rounded-lg bg-muted/50 p-0.5 shrink-0">
                {([
                  { code: "pt", flag: "🇵🇹", label: "Português" },
                  { code: "en", flag: "🇬🇧", label: "English" },
                ] as const).map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    className={`rounded-md px-2 py-1 text-lg leading-none transition-all ${
                      lang === opt.code ? "bg-primary/10 ring-1 ring-primary/30" : "opacity-60 hover:opacity-100"
                    }`}
                    title={opt.label}
                    aria-label={opt.label}
                    aria-pressed={lang === opt.code}
                  >
                    {opt.flag}
                  </button>
                ))}
              </div>
            </div>
            {/* Mobile-only flag row */}
            <div className="flex sm:hidden items-center justify-center gap-1 mt-2 rounded-lg bg-muted/50 p-0.5">
              {([
                { code: "pt", flag: "🇵🇹", label: "Português" },
                { code: "en", flag: "🇬🇧", label: "English" },
              ] as const).map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`flex-1 rounded-md px-2 py-1.5 text-xl leading-none transition-all ${
                    lang === opt.code ? "bg-primary/10 ring-1 ring-primary/30" : "opacity-60"
                  }`}
                  title={opt.label}
                  aria-label={opt.label}
                  aria-pressed={lang === opt.code}
                >
                  {opt.flag}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable body */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-3 sm:px-5 py-3 sm:py-4 space-y-2 sm:space-y-3 text-[12px] sm:text-sm text-muted-foreground leading-relaxed">
            {lang === "pt" && (
              <>
                <p><strong className="text-foreground">1. Finalidade exclusivamente educativa.</strong> O CyberPro Student é uma plataforma de estudo, formação e investigação académica em cibersegurança, GRC, OSINT e ITSM. Todos os conteúdos, ferramentas, comandos, scripts, payloads, indicadores e técnicas aqui apresentados destinam-se exclusivamente a fins educativos, demonstrativos e de consciencialização.</p>
                <p><strong className="text-foreground">2. Uso autorizado e legal.</strong> O utilizador compromete-se a aplicar os conteúdos apenas em sistemas, redes, contas e dados de que seja proprietário ou para os quais possua autorização escrita prévia (ex.: contrato de pentest, mandato CSIRT, consentimento RGPD, ambiente de laboratório controlado).</p>
                <p><strong className="text-foreground">3. Proibições absolutas.</strong> É expressamente proibido utilizar este programa para: (a) aceder, intercetar, modificar, sabotar ou destruir sistemas ou dados sem autorização (Lei n.º 109/2009 — Lei do Cibercrime); (b) tratar dados pessoais sem fundamento legítimo (RGPD UE 2016/679 e Lei n.º 58/2019); (c) violar segredos comerciais, propriedade intelectual ou direitos de autor; (d) qualquer atividade que viole legislação nacional, europeia ou internacional aplicável.</p>
                <p><strong className="text-foreground">4. Isenção de responsabilidade.</strong> O autor da plataforma não se responsabiliza por danos diretos, indiretos, materiais, morais ou de qualquer outra natureza resultantes do uso indevido, ilegal ou negligente dos conteúdos aqui disponibilizados. O risco do uso é integralmente assumido pelo utilizador.</p>
                <p><strong className="text-foreground">5. Limitações e responsabilidade.</strong> Este programa não garante a aprovação em qualquer exame oficial, certificação ou processo de avaliação. O utilizador deve sempre confirmar e validar a informação junto de fontes oficiais (ISO, ENISA, NIST, CNPD, PeopleCert, fornecedores e autoridades competentes). O autor não assume qualquer responsabilidade por decisões — técnicas, profissionais, académicas ou jurídicas — tomadas com base no conteúdo aqui disponibilizado.</p>
                <p><strong className="text-foreground">6. Conformidade.</strong> Esta plataforma respeita os princípios da minimização de dados, transparência e privacy-by-design (RGPD), bem como os controlos da ISO/IEC 27001 e as recomendações da Diretiva NIS2.</p>
                <p><strong className="text-foreground">7. Aceitação.</strong> Ao prosseguir, o utilizador declara ter lido, compreendido e aceitado integralmente os presentes termos. Caso não concorde, deve abandonar imediatamente a plataforma.</p>
              </>
            )}
            {lang === "en" && (
              <>
                <p><strong className="text-foreground">1. Educational purpose only.</strong> CyberPro Student is a study, training and academic research platform on cybersecurity, GRC, OSINT and ITSM. All content, tools, commands, scripts, payloads, indicators and techniques provided here are intended solely for educational, demonstration and awareness purposes.</p>
                <p><strong className="text-foreground">2. Authorized and lawful use.</strong> The user undertakes to apply the content only on systems, networks, accounts and data that they own or for which they have prior written authorization (e.g. pentest contract, CSIRT mandate, GDPR consent, controlled lab environment).</p>
                <p><strong className="text-foreground">3. Absolute prohibitions.</strong> It is expressly forbidden to use this program to: (a) access, intercept, modify, sabotage or destroy systems or data without authorization (Cybercrime laws, e.g. Law 109/2009 in Portugal); (b) process personal data without lawful basis (GDPR EU 2016/679); (c) infringe trade secrets, IP or copyright; (d) any activity violating applicable national, European or international law.</p>
                <p><strong className="text-foreground">4. Disclaimer.</strong> The author of the platform is not liable for any direct, indirect, material, moral or other damage arising from misuse, illegal or negligent use of the content provided here. Risk of use is fully borne by the user.</p>
                <p><strong className="text-foreground">5. Limitations and responsibility.</strong> This program does not guarantee approval in any official exam, certification or assessment process. Users must always verify and validate information against official sources (ISO, ENISA, NIST, data protection authorities, PeopleCert, vendors and competent authorities). The author assumes no responsibility for decisions — technical, professional, academic or legal — made based on the content provided here.</p>
                <p><strong className="text-foreground">6. Compliance.</strong> This platform respects data minimization, transparency and privacy-by-design (GDPR), as well as ISO/IEC 27001 controls and NIS2 Directive recommendations.</p>
                <p><strong className="text-foreground">7. Acceptance.</strong> By proceeding, the user declares having read, understood and fully accepted these terms. If you do not agree, you must immediately leave the platform.</p>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-border/60 bg-muted/30 px-3 sm:px-5 py-3 sm:py-4 space-y-3">
            <label className="flex items-start gap-2.5 cursor-pointer text-[13px] sm:text-sm text-foreground">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-border accent-primary shrink-0"
              />
              <span>
                {t(
                  "Li, compreendi e aceito integralmente os termos acima. Comprometo-me a usar a plataforma apenas para fins educativos e legais.",
                  "I have read, understood and fully accept the terms above. I commit to using the platform only for educational and lawful purposes.",
                  "J'ai lu, compris et j'accepte pleinement les conditions ci-dessus. Je m'engage à utiliser la plateforme uniquement à des fins éducatives et légales.",
                )}
              </span>
            </label>
            <div className="flex items-center justify-between gap-2 sm:gap-3 flex-wrap">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-muted-foreground">
                <Shield className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{t("Conformidade RGPD · ISO 27001 · NIS2", "GDPR · ISO 27001 · NIS2 compliant", "Conforme RGPD · ISO 27001 · NIS2")}</span>
              </div>
              <button
                type="button"
                onClick={handleAccept}
                disabled={!confirmed}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 sm:px-4 py-2 text-[13px] sm:text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed w-full sm:w-auto justify-center"
              >
                <Check className="h-4 w-4" />
                {t("Concordo e Continuar", "Agree and Continue", "J'accepte et continue")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
