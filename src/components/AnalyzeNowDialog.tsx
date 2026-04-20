import { useState, useCallback, useRef } from "react";
import { Zap, Monitor, Globe, Server, Shield, Copy, Check, AlertTriangle, Loader2 } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLang } from "@/contexts/LanguageContext";
import { toast } from "sonner";

type DeviceReport = {
  os: string;
  browser: string;
  language: string;
  cores: number | string;
  memory: string;
  connection: string;
  resolution: string;
  timezone: string;
  ip: string;
  country: string;
  city: string;
  isp: string;
  https: boolean;
  cookies: boolean;
  dnt: string;
};

type IpReport = {
  ip: string;
  country?: string;
  city?: string;
  org?: string;
  asn?: string;
  timezone?: string;
  type?: string;
};

type DnsAnswer = { name: string; type: number; data: string; TTL: number };
type DnsReport = { a: DnsAnswer[]; mx: DnsAnswer[]; ns: DnsAnswer[]; dnssec: boolean };

const IPV4 = /^(?:(?:25[0-5]|2[0-4]\d|[01]?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d?\d)$/;

function isPrivateIp(ip: string): boolean {
  const parts = ip.split(".").map(Number);
  if (parts[0] === 10) return true;
  if (parts[0] === 192 && parts[1] === 168) return true;
  if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  if (parts[0] === 127) return true;
  if (parts[0] === 169 && parts[1] === 254) return true;
  return false;
}

function parseUserAgent(ua: string): { os: string; browser: string } {
  let os = "Unknown";
  if (/Windows NT 10/.test(ua)) os = "Windows 10/11";
  else if (/Windows/.test(ua)) os = "Windows";
  else if (/Mac OS X/.test(ua)) os = "macOS";
  else if (/Android/.test(ua)) os = "Android";
  else if (/iPhone|iPad|iOS/.test(ua)) os = "iOS";
  else if (/Linux/.test(ua)) os = "Linux";

  let browser = "Unknown";
  if (/Edg\//.test(ua)) browser = "Edge";
  else if (/Chrome\//.test(ua) && !/Chromium/.test(ua)) browser = "Chrome";
  else if (/Firefox\//.test(ua)) browser = "Firefox";
  else if (/Safari\//.test(ua) && !/Chrome/.test(ua)) browser = "Safari";
  return { os, browser };
}

import { forwardRef } from "react";

const LegalDisclaimer = forwardRef<HTMLDivElement, { t: (pt: string, en: string) => string }>(
  function LegalDisclaimer({ t }, ref) {
    return (
      <div ref={ref} className="rounded-md border border-warning/30 bg-warning/5 px-3 py-2 text-[11px] text-foreground/85 flex items-start gap-2">
        <AlertTriangle className="h-3.5 w-3.5 text-warning mt-0.5 shrink-0" aria-hidden="true" />
        <p>
          {t(
            "Esta análise usa apenas APIs públicas e dados disponíveis publicamente. Nenhum scan ativo é realizado. Uso legal em qualquer jurisdição. Realizado em conformidade com RGPD (UE 2016/679) e leis de crimes informáticos aplicáveis.",
            "This analysis uses only public APIs and publicly available data. No active scan is performed. Legal use in any jurisdiction. Conducted in compliance with GDPR (EU 2016/679) and applicable cybercrime laws.",
          )}
        </p>
      </div>
    );
  },
);

export function AnalyzeNowDialog({ accent = "primary" }: { accent?: "primary" | "accent" }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const accentClass = accent === "accent"
    ? "border-violet-500/40 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20"
    : "border-primary/40 bg-primary/10 text-primary hover:bg-primary/20";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={`font-mono text-[11px] gap-1.5 ${accentClass}`}
          style={{ height: 32 }}
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          {t("Analisar Agora", "Analyze Now")}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" />
            {t("Analisar Agora", "Analyze Now")}
          </DialogTitle>
          <DialogDescription>
            {t(
              "Análise passiva via APIs públicas — escolhe um modo abaixo.",
              "Passive analysis via public APIs — pick a mode below.",
            )}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="device" className="w-full">
          <TabsList className="grid w-full grid-cols-3" style={{ minHeight: 36 }}>
            <TabsTrigger value="device" className="text-xs gap-1.5">
              <Monitor className="h-3.5 w-3.5" />{t("Este dispositivo", "Device")}
            </TabsTrigger>
            <TabsTrigger value="ip" className="text-xs gap-1.5">
              <Server className="h-3.5 w-3.5" />IP
            </TabsTrigger>
            <TabsTrigger value="site" className="text-xs gap-1.5">
              <Globe className="h-3.5 w-3.5" />Website
            </TabsTrigger>
          </TabsList>

          <TabsContent value="device" className="space-y-3 mt-4" style={{ minHeight: 320 }}>
            <DeviceTab />
            <LegalDisclaimer t={t} />
          </TabsContent>

          <TabsContent value="ip" className="space-y-3 mt-4" style={{ minHeight: 320 }}>
            <IpTab />
            <LegalDisclaimer t={t} />
          </TabsContent>

          <TabsContent value="site" className="space-y-3 mt-4" style={{ minHeight: 320 }}>
            <SiteTab />
            <LegalDisclaimer t={t} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

/* ----------------------------- Device tab ----------------------------- */
function DeviceTab() {
  const { t } = useLang();
  const [report, setReport] = useState<DeviceReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const run = useCallback(async () => {
    setLoading(true);
    try {
      const ua = navigator.userAgent;
      const { os, browser } = parseUserAgent(ua);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const conn = (navigator as any).connection;

      // RAM detection — combina várias APIs para ler o máximo possível.
      // navigator.deviceMemory: tetto de 8 GB por privacidade (W3C).
      // performance.memory.jsHeapSizeLimit: heurística adicional do V8.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const navMem: number | undefined = (navigator as any).deviceMemory;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const perfMem = (performance as any).memory;
      let memStr = t("não disponível", "not available");
      if (typeof navMem === "number" && navMem > 0) {
        // navigator.deviceMemory devolve um valor "floor" (0.25/0.5/1/2/4/8).
        // Quando é 8, a spec diz "≥8 GB" — adicionamos a heurística de heap.
        if (navMem >= 8 && perfMem?.jsHeapSizeLimit) {
          // jsHeapSizeLimit ≈ 25–50% da RAM total do dispositivo (V8 heuristics).
          const heapGb = perfMem.jsHeapSizeLimit / (1024 ** 3);
          const estTotal = Math.max(8, Math.round(heapGb * 4));
          memStr = `≥ ${estTotal} GB ${t("(estimado)", "(estimated)")}`;
        } else {
          memStr = `${navMem} GB`;
        }
      } else if (perfMem?.jsHeapSizeLimit) {
        const heapGb = perfMem.jsHeapSizeLimit / (1024 ** 3);
        const estTotal = Math.max(1, Math.round(heapGb * 4));
        memStr = `~${estTotal} GB ${t("(estimado via heap)", "(estimated via heap)")}`;
      }

      let ip = "—", country = "—", city = "—", isp = "—";
      try {
        const r = await fetch("https://ipapi.co/json/");
        if (r.ok) {
          const j = await r.json();
          ip = j.ip ?? "—";
          country = j.country_name ?? "—";
          city = j.city ?? "—";
          isp = j.org ?? "—";
        }
      } catch {
        try {
          const r2 = await fetch("https://api.ipify.org?format=json");
          if (r2.ok) {
            const j2 = await r2.json();
            ip = j2.ip ?? "—";
          }
        } catch { /* ignore */ }
      }

      setReport({
        os, browser,
        language: navigator.language,
        cores: navigator.hardwareConcurrency ?? "—",
        memory: memStr,
        connection: conn?.effectiveType ?? t("não disponível", "not available"),
        resolution: `${screen.width}×${screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        ip, country, city, isp,
        https: window.location.protocol === "https:",
        cookies: navigator.cookieEnabled,
        dnt: navigator.doNotTrack === "1" ? t("Ativo", "Enabled") : t("Inativo", "Disabled"),
      });
    } finally {
      setLoading(false);
    }
  }, [t]);

  const copyReport = useCallback(() => {
    if (!report) return;
    const lines = [
      `=== ${t("Relatório de Dispositivo", "Device Report")} ===`,
      `OS: ${report.os}`,
      `Browser: ${report.browser}`,
      `${t("Idioma", "Language")}: ${report.language}`,
      `CPU: ${report.cores} ${t("núcleos", "cores")}`,
      `RAM: ${report.memory}`,
      `${t("Ligação", "Connection")}: ${report.connection}`,
      `${t("Resolução", "Resolution")}: ${report.resolution}`,
      `${t("Fuso horário", "Timezone")}: ${report.timezone}`,
      `IP: ${report.ip}`,
      `${t("País", "Country")}: ${report.country}`,
      `${t("Cidade", "City")}: ${report.city}`,
      `ISP: ${report.isp}`,
      `HTTPS: ${report.https ? "✅" : "❌"}`,
      `Cookies: ${report.cookies ? "✅" : "❌"}`,
      `DNT: ${report.dnt}`,
    ].join("\n");
    navigator.clipboard.writeText(lines);
    setCopied(true);
    toast.success(t("Relatório copiado", "Report copied"));
    window.setTimeout(() => setCopied(false), 2000);
  }, [report, t]);

  return (
    <>
      {!report && (
        <div className="flex items-center justify-center" style={{ minHeight: 160 }}>
          <Button onClick={run} disabled={loading} size="sm" className="gap-2">
            {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {loading ? t("A analisar…", "Analyzing…") : t("Analisar este dispositivo", "Analyze this device")}
          </Button>
        </div>
      )}
      {report && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] font-mono">
            <Card title={t("Dispositivo", "Device")} icon={<Monitor className="h-3.5 w-3.5" />}>
              <Row k="OS" v={report.os} />
              <Row k="CPU" v={`${report.cores} ${t("núcleos", "cores")}`} />
              <Row k="RAM" v={report.memory} />
              <Row k={t("Resolução", "Resolution")} v={report.resolution} />
            </Card>
            <Card title={t("Rede", "Network")} icon={<Server className="h-3.5 w-3.5" />}>
              <Row k="IP" v={report.ip} />
              <Row k={t("País", "Country")} v={report.country} />
              <Row k={t("Cidade", "City")} v={report.city} />
              <Row k="ISP" v={report.isp} />
            </Card>
            <Card title="Browser" icon={<Globe className="h-3.5 w-3.5" />}>
              <Row k="Browser" v={report.browser} />
              <Row k={t("Idioma", "Language")} v={report.language} />
              <Row k={t("Fuso", "Timezone")} v={report.timezone} />
              <Row k={t("Ligação", "Connection")} v={report.connection} />
            </Card>
            <Card title={t("Segurança", "Security")} icon={<Shield className="h-3.5 w-3.5" />}>
              <Row k="HTTPS" v={report.https ? "✅" : "❌"} />
              <Row k="Cookies" v={report.cookies ? "✅" : "❌"} />
              <Row k="DNT" v={report.dnt} />
            </Card>
          </div>
          <Button onClick={copyReport} size="sm" variant="outline" className="gap-2">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {t("Copiar relatório", "Copy report")}
          </Button>
        </div>
      )}
    </>
  );
}

/* ----------------------------- IP tab ----------------------------- */
function IpTab() {
  const { t } = useLang();
  const [ip, setIp] = useState("");
  const [report, setReport] = useState<IpReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const lastRunRef = useRef(0);

  const run = useCallback(async () => {
    setError(null);
    setReport(null);
    const v = ip.trim();
    if (!IPV4.test(v)) {
      setError(t("Formato IPv4 inválido.", "Invalid IPv4 format."));
      return;
    }
    if (isPrivateIp(v)) {
      setError(t("IP privado — não analisável publicamente.", "Private IP — not publicly analyzable."));
      return;
    }
    const now = Date.now();
    if (now - lastRunRef.current < 3000) {
      setError(t("Aguarda 3 segundos entre análises.", "Wait 3 seconds between analyses."));
      return;
    }
    lastRunRef.current = now;
    setLoading(true);
    try {
      const r = await fetch(`https://ipapi.co/${v}/json/`);
      if (!r.ok) throw new Error("fetch_failed");
      const j = await r.json();
      if (j.error) throw new Error(j.reason || "api_error");
      setReport({
        ip: j.ip,
        country: j.country_name,
        city: j.city,
        org: j.org,
        asn: j.asn,
        timezone: j.timezone,
        type: j.org?.toLowerCase().includes("cloud") || j.org?.toLowerCase().includes("hosting")
          ? t("Datacenter", "Datacenter") : t("Residencial/ISP", "Residential/ISP"),
      });
    } catch {
      setError(t("Falha na análise. Tenta novamente.", "Analysis failed. Try again."));
    } finally {
      setLoading(false);
    }
  }, [ip, t]);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input
          placeholder="8.8.8.8"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          className="font-mono text-sm"
          style={{ height: 36 }}
          aria-label={t("Endereço IPv4", "IPv4 address")}
        />
        <Button onClick={run} disabled={loading} size="sm" style={{ height: 36 }} className="gap-2">
          {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          {t("Analisar", "Analyze")}
        </Button>
      </div>
      {error && (
        <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-[11px] text-destructive" style={{ minHeight: 36 }}>
          {error}
        </div>
      )}
      {report && (
        <div className="rounded-md border border-border/60 bg-card/60 p-3 font-mono text-[11px] space-y-1" style={{ minHeight: 160 }}>
          <Row k="IP" v={report.ip} />
          <Row k={t("País", "Country")} v={report.country ?? "—"} />
          <Row k={t("Cidade", "City")} v={report.city ?? "—"} />
          <Row k="ISP / Org" v={report.org ?? "—"} />
          <Row k="ASN" v={report.asn ?? "—"} />
          <Row k="Timezone" v={report.timezone ?? "—"} />
          <Row k={t("Tipo", "Type")} v={report.type ?? "—"} />
        </div>
      )}
    </div>
  );
}

/* ----------------------------- Site tab ----------------------------- */
type SiteReport = {
  dns: DnsReport;
  rdap: { handle?: string; registrar?: string; created?: string; expires?: string; nameservers?: string[]; status?: string[] } | null;
  ssl: { issuer?: string; subject?: string; valid_from?: string; valid_to?: string; days_left?: number } | null;
};

async function fetchRdapDomain(domain: string) {
  try {
    const r = await fetch(`https://rdap.org/domain/${domain}`);
    if (!r.ok) return null;
    const j = await r.json();
    const reg = j.entities?.find((e: { roles?: string[] }) => e.roles?.includes("registrar"));
    const events: { eventAction: string; eventDate: string }[] = j.events ?? [];
    return {
      handle: j.handle,
      registrar: reg?.vcardArray?.[1]?.find((v: unknown[]) => v[0] === "fn")?.[3] ?? reg?.handle,
      created: events.find(e => e.eventAction === "registration")?.eventDate,
      expires: events.find(e => e.eventAction === "expiration")?.eventDate,
      nameservers: (j.nameservers ?? []).map((n: { ldhName: string }) => n.ldhName),
      status: j.status,
    };
  } catch {
    return null;
  }
}

async function fetchSslInfo(domain: string) {
  // crt.sh public Certificate Transparency log — real, no key required
  try {
    const r = await fetch(`https://crt.sh/?q=${encodeURIComponent(domain)}&output=json&exclude=expired&limit=1`);
    if (!r.ok) return null;
    const list = await r.json();
    if (!Array.isArray(list) || list.length === 0) return null;
    const c = list[0];
    const validTo = new Date(c.not_after);
    const days = Math.floor((validTo.getTime() - Date.now()) / 86400000);
    return {
      issuer: c.issuer_name,
      subject: c.common_name,
      valid_from: c.not_before,
      valid_to: c.not_after,
      days_left: days,
    };
  } catch {
    return null;
  }
}

function SiteTab() {
  const { t } = useLang();
  const [domain, setDomain] = useState("");
  const [report, setReport] = useState<SiteReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async () => {
    setError(null);
    setReport(null);
    let d = domain.trim().toLowerCase();
    try { if (d.includes("://")) d = new URL(d).hostname; } catch { /* keep */ }
    d = d.replace(/^www\./, "");
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) {
      setError(t("Domínio inválido.", "Invalid domain."));
      return;
    }
    setLoading(true);
    try {
      const [aRes, mxRes, nsRes, rdap, ssl] = await Promise.all([
        fetch(`https://dns.google/resolve?name=${d}&type=1`).then(r => r.ok ? r.json() : { Answer: [], AD: false }),
        fetch(`https://dns.google/resolve?name=${d}&type=15`).then(r => r.ok ? r.json() : { Answer: [] }),
        fetch(`https://dns.google/resolve?name=${d}&type=2`).then(r => r.ok ? r.json() : { Answer: [] }),
        fetchRdapDomain(d),
        fetchSslInfo(d),
      ]);
      setReport({
        dns: {
          a: aRes.Answer ?? [],
          mx: mxRes.Answer ?? [],
          ns: nsRes.Answer ?? [],
          dnssec: !!aRes.AD,
        },
        rdap,
        ssl,
      });
    } catch {
      setError(t("Falha na consulta.", "Query failed."));
    } finally {
      setLoading(false);
    }
  }, [domain, t]);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input
          placeholder="example.com"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="font-mono text-sm"
          style={{ height: 36 }}
          aria-label={t("Domínio", "Domain")}
        />
        <Button onClick={run} disabled={loading} size="sm" style={{ height: 36 }} className="gap-2">
          {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          {t("Consultar", "Query")}
        </Button>
      </div>
      {error && (
        <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-[11px] text-destructive" style={{ minHeight: 36 }}>
          {error}
        </div>
      )}
      {report && (
        <Tabs defaultValue="dns">
          <TabsList style={{ minHeight: 32 }}>
            <TabsTrigger value="dns" className="text-xs">DNS</TabsTrigger>
            <TabsTrigger value="ssl" className="text-xs">SSL</TabsTrigger>
            <TabsTrigger value="whois" className="text-xs">WHOIS</TabsTrigger>
          </TabsList>
          <TabsContent value="dns" className="mt-3">
            <div className="rounded-md border border-border/60 bg-card/60 p-3 font-mono text-[11px] space-y-2" style={{ minHeight: 140 }}>
              <DnsBlock label="A" rows={report.dns.a} empty={t("sem registos", "no records")} />
              <DnsBlock label="MX" rows={report.dns.mx} empty={t("sem registos", "no records")} />
              <DnsBlock label="NS" rows={report.dns.ns} empty={t("sem registos", "no records")} />
              <Row k="DNSSEC" v={report.dns.dnssec ? "✅ AD bit set" : "❌"} />
            </div>
          </TabsContent>
          <TabsContent value="ssl" className="mt-3">
            <div className="rounded-md border border-border/60 bg-card/60 p-3 font-mono text-[11px] space-y-1" style={{ minHeight: 140 }}>
              {report.ssl ? (
                <>
                  <Row k={t("Emissor", "Issuer")} v={report.ssl.issuer ?? "—"} />
                  <Row k={t("Sujeito", "Subject")} v={report.ssl.subject ?? "—"} />
                  <Row k={t("Válido desde", "Valid from")} v={report.ssl.valid_from?.slice(0, 10) ?? "—"} />
                  <Row k={t("Válido até", "Valid until")} v={report.ssl.valid_to?.slice(0, 10) ?? "—"} />
                  <Row k={t("Dias restantes", "Days left")} v={report.ssl.days_left ?? "—"} />
                  <div className="pt-1 text-[10px] text-muted-foreground">
                    {t("Fonte: crt.sh (Certificate Transparency)", "Source: crt.sh (Certificate Transparency)")}
                  </div>
                </>
              ) : (
                <div className="text-muted-foreground">
                  {t("Sem certificados públicos encontrados.", "No public certificates found.")}
                </div>
              )}
            </div>
          </TabsContent>
          <TabsContent value="whois" className="mt-3">
            <div className="rounded-md border border-border/60 bg-card/60 p-3 font-mono text-[11px] space-y-1" style={{ minHeight: 140 }}>
              {report.rdap ? (
                <>
                  <Row k="Handle" v={report.rdap.handle ?? "—"} />
                  <Row k={t("Registrar", "Registrar")} v={report.rdap.registrar ?? "—"} />
                  <Row k={t("Criado", "Created")} v={report.rdap.created?.slice(0, 10) ?? "—"} />
                  <Row k={t("Expira", "Expires")} v={report.rdap.expires?.slice(0, 10) ?? "—"} />
                  <Row k="Status" v={report.rdap.status?.join(", ") ?? "—"} />
                  <div className="pt-1">
                    <div className="text-violet-300">Nameservers</div>
                    {(report.rdap.nameservers ?? []).map((ns, i) => (
                      <div key={i} className="pl-3 text-foreground/80">{ns}</div>
                    ))}
                  </div>
                  <div className="pt-1 text-[10px] text-muted-foreground">
                    {t("Fonte: RDAP (rdap.org)", "Source: RDAP (rdap.org)")}
                  </div>
                </>
              ) : (
                <div className="text-muted-foreground">
                  {t("RDAP indisponível para este TLD.", "RDAP unavailable for this TLD.")}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}

/* ----------------------------- helpers ----------------------------- */
function Card({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border/60 bg-card/60 p-2.5 space-y-1" style={{ minHeight: 96 }}>
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-primary font-mono">
        {icon}{title}
      </div>
      {children}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string | number }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-border/30 py-0.5 last:border-0">
      <span className="text-muted-foreground">{k}</span>
      <span className="text-foreground/85 truncate">{v}</span>
    </div>
  );
}

function DnsBlock({ label, rows, empty }: { label: string; rows: DnsAnswer[]; empty: string }) {
  return (
    <div>
      <div className="text-violet-300">{label}</div>
      {rows.length === 0 ? (
        <div className="text-muted-foreground pl-3">— {empty}</div>
      ) : (
        rows.map((r, i) => (
          <div key={i} className="pl-3 text-foreground/80">
            {r.data} <span className="text-muted-foreground">· TTL {r.TTL}</span>
          </div>
        ))
      )}
    </div>
  );
}
