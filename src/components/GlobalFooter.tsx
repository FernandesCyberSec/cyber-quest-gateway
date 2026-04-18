import { useLang } from "@/contexts/LanguageContext";

export function GlobalFooter() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer
      role="contentinfo"
      className="border-t border-border/50 bg-card/40 px-4 md:px-8 py-5 text-[11px] leading-relaxed text-muted-foreground"
      style={{ minHeight: 92 }}
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono">
            © {year} jpg.fernandes@gmail.com — {t(
              "Estudante e futuro profissional de Cibersegurança",
              "Cybersecurity Student & Future Professional",
            )}
          </span>
          <span className="font-mono">
            {t("Código sob licença MIT.", "Code under MIT License.")}
          </span>
        </div>
        <p className="text-muted-foreground/80">
          {t(
            "Todos os projetos aqui apresentados foram realizados em ambientes controlados (self-hosted labs) em total conformidade com as leis de crimes informáticos e RGPD.",
            "All projects shown here were conducted in controlled environments (self-hosted labs) in full compliance with cybercrime laws and GDPR.",
          )}
        </p>
      </div>
    </footer>
  );
}
