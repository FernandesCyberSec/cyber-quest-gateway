import { useMemo, useState } from "react";
import { Network, Calculator } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { useLang } from "@/contexts/LanguageContext";

function ipToInt(ip: string): number | null {
  const p = ip.split(".");
  if (p.length !== 4) return null;
  let n = 0;
  for (const o of p) {
    const x = Number(o);
    if (!Number.isInteger(x) || x < 0 || x > 255) return null;
    n = (n << 8) + x;
  }
  return n >>> 0;
}
function intToIp(n: number): string {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
}
function calc(ip: string, prefix: number) {
  const n = ipToInt(ip);
  if (n === null || prefix < 0 || prefix > 32) return null;
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const network = (n & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const total = prefix === 32 ? 1 : Math.pow(2, 32 - prefix);
  const usable = prefix >= 31 ? total : total - 2;
  return {
    network: intToIp(network),
    broadcast: intToIp(broadcast),
    mask: intToIp(mask),
    wildcard: intToIp(~mask >>> 0),
    first: prefix >= 31 ? intToIp(network) : intToIp(network + 1),
    last: prefix >= 31 ? intToIp(broadcast) : intToIp(broadcast - 1),
    total, usable, prefix,
  };
}

const VLAN_PLAN = [
  { id: 5, name: "MGMT", subnet: "10.10.5.0/24", purpose: { pt: "Gestão fora-de-banda (MikroTik, Proxmox, switches)", en: "Out-of-band management (MikroTik, Proxmox, switches)" } },
  { id: 10, name: "SERVERS", subnet: "10.10.10.0/24", purpose: { pt: "Servidores internos — Wazuh manager (Dell AIO 5260)", en: "Internal servers — Wazuh manager (Dell AIO 5260)" } },
  { id: 15, name: "DMZ", subnet: "10.10.15.0/26", purpose: { pt: "DMZ / servidor de email interno", en: "DMZ / internal email server" } },
  { id: 20, name: "PERIPHERALS", subnet: "10.10.20.0/24", purpose: { pt: "Impressoras e periféricos de rede", en: "Printers and network peripherals" } },
  { id: 30, name: "WORKSTATIONS", subnet: "10.10.30.0/24", purpose: { pt: "Alvo (HP ProDesk 400 G6) + honeypot Conpot/OpenPLC", en: "Target (HP ProDesk 400 G6) + Conpot/OpenPLC honeypot" } },
  { id: 40, name: "STORAGE", subnet: "10.10.40.0/24", purpose: { pt: "TrueNAS SCALE (QNAP TS-253 Pro) — backups 3-2-1", en: "TrueNAS SCALE (QNAP TS-253 Pro) — 3-2-1 backups" } },
  { id: 90, name: "SECOPS", subnet: "10.10.90.0/26", purpose: { pt: "Estação de análise SecOps / consolas", en: "SecOps analyst workstation / consoles" } },
  { id: 98, name: "DEFESA", subnet: "10.10.98.0/26", purpose: { pt: "Security Onion (NSM/IDS) + motor SOAR", en: "Security Onion (NSM/IDS) + SOAR engine" } },
  { id: 99, name: "RANGE", subnet: "10.10.99.0/24", purpose: { pt: "Kali (ofensivo) — isolado, saída só por kill switch WireGuard", en: "Kali (offensive) — isolated, egress only via WireGuard kill switch" } },
];


export default function VlansSubnetsPage() {
  const { lang, t, pick } = useLang();
  const [ip, setIp] = useState("192.168.10.0");
  const [prefix, setPrefix] = useState(26);
  const r = useMemo(() => calc(ip, prefix), [ip, prefix]);

  return (
    <PortfolioShell>
      <PageHeader toolKey="vlans-subnets"
        eyebrow={t("Redes — Endereçamento", "Networks — Addressing")}
        title="VLANs & Subnets"
        description={t(
          "Esquema real de 9 VLANs do laboratório doméstico (MGMT → RANGE) e calculadora de subnets (/24, /26, /30) com rede, broadcast e gama utilizável.",
          "Real 9-VLAN home-lab scheme (MGMT → RANGE) and subnet calculator (/24, /26, /30) with network, broadcast and usable range.",
        )}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title={t("Plano de VLANs", "VLAN Plan")} icon={<Network className="h-4 w-4" />}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-[10px] uppercase tracking-wider text-muted-foreground">
                <tr className="text-left border-b border-border/50">
                  <th className="py-2 pr-3">VLAN</th>
                  <th className="py-2 pr-3">{t("Nome", "Name", "Nom")}</th>
                  <th className="py-2 pr-3">Subnet</th>
                  <th className="py-2">{t("Finalidade", "Purpose")}</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {VLAN_PLAN.map(v => (
                  <tr key={v.id} className="border-b border-border/30">
                    <td className="py-2 pr-3 text-accent">{v.id}</td>
                    <td className="py-2 pr-3 text-foreground">{v.name}</td>
                    <td className="py-2 pr-3 text-primary">{v.subnet}</td>
                    <td className="py-2 text-muted-foreground font-sans">{pick(v.purpose.pt, v.purpose.en)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title={t("Calculadora de Subnet", "Subnet Calculator")} icon={<Calculator className="h-4 w-4" />} accent="accent">
          <div className="grid grid-cols-[1fr_120px] gap-2 mb-4">
            <label className="block">
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">IP</span>
              <input
                value={ip}
                onChange={e => setIp(e.target.value)}
                className="w-full mt-1 rounded-md border border-border bg-background/80 px-3 py-2 text-sm font-mono text-foreground outline-none focus:border-primary"
                aria-label="IP"
                spellCheck={false}
              />
            </label>
            <label className="block">
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">/Prefix</span>
              <input
                type="number" min={0} max={32}
                value={prefix}
                onChange={e => setPrefix(Math.max(0, Math.min(32, Number(e.target.value) || 0)))}
                className="w-full mt-1 rounded-md border border-border bg-background/80 px-3 py-2 text-sm font-mono text-foreground outline-none focus:border-primary"
                aria-label="Prefix"
              />
            </label>
          </div>

          {r ? (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-mono">
              <Row k={t("Rede", "Network")} v={`${r.network}/${r.prefix}`} accent />
              <Row k={t("Broadcast", "Broadcast")} v={r.broadcast} />
              <Row k={t("Máscara", "Mask")} v={r.mask} />
              <Row k="Wildcard" v={r.wildcard} />
              <Row k={t("Primeiro host", "First host")} v={r.first} accent />
              <Row k={t("Último host", "Last host")} v={r.last} accent />
              <Row k={t("Total", "Total")} v={String(r.total)} />
              <Row k={t("Utilizáveis", "Usable")} v={String(r.usable)} />
            </dl>
          ) : (
            <p className="text-sm text-destructive">{t("IP ou prefixo inválido", "Invalid IP or prefix")}</p>
          )}

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[24, 26, 30].map(p => (
              <button
                key={p}
                type="button"
                onClick={() => setPrefix(p)}
                className={`rounded-md border px-2 py-1.5 text-xs font-mono transition ${
                  prefix === p
                    ? "border-primary/60 bg-primary/10 text-primary"
                    : "border-border/60 text-muted-foreground hover:text-foreground"
                }`}
              >/{p}</button>
            ))}
          </div>
        </Panel>
      </div>
    </PortfolioShell>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <>
      <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{k}</dt>
      <dd className={accent ? "text-accent" : "text-foreground"}>{v}</dd>
    </>
  );
}
