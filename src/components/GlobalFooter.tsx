import { useLang } from "@/contexts/LanguageContext";

/**
 * Static legal footer.
 * Two stacked, centered lines — text only, no collapsibles.
 * Color uses muted-foreground (~ #64748b in our HSL palette).
 */
export function GlobalFooter() {
  const { t } = useLang();
  return (
    <footer
      role="contentinfo"
      className="border-t border-border/50 bg-card/40 px-4 md:px-8 py-5 text-[11px] leading-relaxed text-muted-foreground text-center"
      style={{ minHeight: 72 }}
    >
      <div className="max-w-5xl mx-auto space-y-1.5">
        <p>
          {t("Código sob licença ", "Code under ")}
          <a
            href="https://opensource.org/licenses/MIT"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground transition-colors"
          >
            MIT
          </a>
          {t(".", " License.")}
        </p>
        <p className="whitespace-nowrap overflow-x-auto">
          {t(
            "Todos os projetos aqui apresentados foram realizados em ambientes controlados (self-hosted labs) em total conformidade com as leis de crimes informáticos e ",
            "All projects shown here were conducted in controlled environments (self-hosted labs) in full compliance with cybercrime laws and ",
          )}
          <a
            href="https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX%3A32016R0679"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground transition-colors"
          >
            {t("RGPD", "GDPR")}
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
