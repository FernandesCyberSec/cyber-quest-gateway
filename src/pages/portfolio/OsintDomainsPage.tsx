import { useState } from "react";
import { Search, Globe2, Server, Mail, FileText, Loader2 } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { useLang } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";

type DnsAnswer = { name: string; ttl: number; value: string };
type DnsBlock = { type: string; status?: number; answers?: DnsAnswer[]; error?: string };
type Result = {
  kind: "domain" | "ip";
  target: string;
  dns?: { a: DnsBlock; aaaa: DnsBlock; mx: DnsBlock; ns: DnsBlock; txt: DnsBlock };
  rdap?: Record<string, unknown> & { error?: string };
};

export default function OsintDomainsPage() {
  const { t } = useLang();
  const [target, setTarget] = useState("example.com");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Result | null>(null);

  const lookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null); setData(null);
    try {
      const { data, error } = await supabase.functions.invoke<Result>("osint-lookup", {
        body: { target: target.trim() },
      });
      if (error) throw error;
      setData(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "lookup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PortfolioShell>
      <PageHeader toolKey="osint-domains-portfolio"
        eyebrow="OSINT"
        title={t("Investigação de Domínios", "Domain Investigation")}
        description={t(
          "Lookups reais via DNS-over-HTTPS (Google) e RDAP (IANA). Sem chaves de API — fontes públicas e gratuitas.",
          "Real lookups via DNS-over-HTTPS (Google) and RDAP (IANA). No API keys — public and free sources.",
        )}
      />

      <Panel title={t("Pesquisa", "Query")} icon={<Search className="h-4 w-4" />}>
        <form onSubmit={lookup} className="flex flex-col sm:flex-row gap-2">
          <input
            value={target}
            onChange={e => setTarget(e.target.value)}
            placeholder={t("ex: example.com ou 8.8.8.8", "e.g. example.com or 8.8.8.8")}
            className="flex-1 rounded-md border border-border bg-background/80 px-3 py-2 text-sm font-mono text-foreground outline-none focus:border-primary"
            aria-label={t("Domínio ou IP", "Domain or IP")}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
          />
          <button
            type="submit"
            disabled={loading || !target.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:bg-primary/90 transition disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            {t("Investigar", "Lookup")}
          </button>
        </form>
        {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
      </Panel>

      {data && (
        <div className="grid gap-4 lg:grid-cols-2 mt-4">
          {data.kind === "domain" && data.dns && (
            <>
              <Panel title="DNS Records" icon={<Globe2 className="h-4 w-4" />} accent="accent">
                <DnsList block={data.dns.a} label="A (IPv4)" />
                <DnsList block={data.dns.aaaa} label="AAAA (IPv6)" />
                <DnsList block={data.dns.ns} label="NS" />
              </Panel>
              <Panel title="Mail / TXT" icon={<Mail className="h-4 w-4" />}>
                <DnsList block={data.dns.mx} label="MX" />
                <DnsList block={data.dns.txt} label="TXT (SPF/DMARC/DKIM)" />
              </Panel>
            </>
          )}

          <Panel
            title={data.kind === "ip" ? "RDAP — IP Allocation" : "RDAP — Domain Registration"}
            icon={data.kind === "ip" ? <Server className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
            className="lg:col-span-2"
          >
            {data.rdap?.error ? (
              <p className="text-sm text-muted-foreground">RDAP: {String(data.rdap.error)}</p>
            ) : (
              <pre className="rounded-md border border-border/60 bg-background/80 p-3 text-[12px] font-mono text-foreground/90 overflow-x-auto max-h-[360px]"><code>{JSON.stringify(data.rdap, null, 2)}</code></pre>
            )}
          </Panel>
        </div>
      )}
    </PortfolioShell>
  );
}

function DnsList({ block, label }: { block: DnsBlock; label: string }) {
  return (
    <section className="mb-3 last:mb-0">
      <h4 className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">{label}</h4>
      {block.error ? (
        <p className="text-xs text-destructive font-mono">{block.error}</p>
      ) : !block.answers || block.answers.length === 0 ? (
        <p className="text-xs text-muted-foreground font-mono">—</p>
      ) : (
        <ul className="space-y-1">
          {block.answers.map((a, i) => (
            <li key={i} className="font-mono text-[12px] text-foreground/90 break-all">
              <span className="text-primary">{a.value}</span>
              <span className="text-muted-foreground"> · ttl {a.ttl}s</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
