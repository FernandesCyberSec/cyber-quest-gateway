import { Lock, ShieldCheck } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { useLang } from "@/contexts/LanguageContext";

const CHECKS = [
  { pt: "Desligar portas não utilizadas (shutdown)", en: "Shutdown unused ports" },
  { pt: "Configurar VLAN nativa diferente da default (1)", en: "Set native VLAN ≠ default (1)" },
  { pt: "Ativar BPDU Guard em portas de acesso", en: "Enable BPDU Guard on access ports" },
  { pt: "Ativar Root Guard em uplinks STP", en: "Enable Root Guard on STP uplinks" },
  { pt: "Ativar DHCP Snooping + Dynamic ARP Inspection", en: "Enable DHCP Snooping + DAI" },
  { pt: "Storm-control para broadcast/multicast", en: "Storm-control for broadcast/multicast" },
  { pt: "802.1X para autenticação de endpoint", en: "802.1X for endpoint authentication" },
  { pt: "Logging para SIEM via syslog UDP/514", en: "Logging to SIEM via syslog UDP/514" },
];

export default function PortHardeningPage() {
  const { lang, t } = useLang();
  return (
    <PortfolioShell>
      <PageHeader toolKey="port-hardening"
        eyebrow={t("Redes — Hardening", "Networks — Hardening")}
        title={t("Hardening de Portas", "Port Hardening")}
        description={t(
          "Boas práticas de hardening L2 inspiradas em CIS Cisco IOS Benchmark e SANS.",
          "L2 hardening best practices inspired by CIS Cisco IOS Benchmark and SANS.",
        )}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title={t("Checklist L2", "L2 Checklist")} icon={<ShieldCheck className="h-4 w-4" />}>
          <ul className="space-y-2">
            {CHECKS.map((c, i) => (
              <li key={i} className="flex items-start gap-3 rounded-md border border-border/50 bg-card/30 p-3 text-sm">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                <span className="text-foreground/90">{lang === "pt" ? c.pt : c.en}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title={t("Configuração de referência", "Reference configuration")} icon={<Lock className="h-4 w-4" />} accent="accent">
          <pre className="rounded-lg border border-border/60 bg-background/80 p-3 text-[12px] leading-relaxed font-mono text-foreground/90 overflow-x-auto"><code>{`! Hardening — access port template
interface range GigabitEthernet0/2 - 24
 description ACCESS-USERS
 switchport mode access
 switchport access vlan 20
 switchport nonegotiate
 switchport port-security
 switchport port-security maximum 2
 switchport port-security violation restrict
 switchport port-security mac-address sticky
 spanning-tree portfast
 spanning-tree bpduguard enable
 storm-control broadcast level 1.00
 storm-control multicast level 2.00
 no cdp enable
 ip dhcp snooping limit rate 15

! Globals
ip dhcp snooping
ip dhcp snooping vlan 10,20,30
ip arp inspection vlan 10,20,30
no ip http server
no ip http secure-server
service password-encryption
logging host 10.10.10.50
`}</code></pre>
        </Panel>
      </div>
    </PortfolioShell>
  );
}
