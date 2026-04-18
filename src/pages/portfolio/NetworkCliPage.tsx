import { useEffect, useRef, useState } from "react";
import { Terminal as TerminalIcon, Cable } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { useLang } from "@/contexts/LanguageContext";

/**
 * Cisco IOS-style interactive simulator.
 * Local parser, no network calls. Supports a useful subset for VLANs/Port-Security demos.
 */

type Mode = "user" | "enable" | "config" | "iface" | "vlan";
type State = {
  hostname: string;
  mode: Mode;
  iface: string | null;
  vlanCtx: string | null;
  vlans: Record<string, { name: string }>;
  ifaces: Record<string, {
    accessVlan?: string;
    mode?: "access" | "trunk";
    portSecurity?: boolean;
    maxMac?: number;
    violation?: "shutdown" | "restrict" | "protect";
    sticky?: boolean;
    shutdown?: boolean;
  }>;
};

const initial: State = {
  hostname: "SW1",
  mode: "user",
  iface: null,
  vlanCtx: null,
  vlans: { "1": { name: "default" } },
  ifaces: {},
};

function prompt(s: State): string {
  const h = s.hostname;
  switch (s.mode) {
    case "user": return `${h}> `;
    case "enable": return `${h}# `;
    case "config": return `${h}(config)# `;
    case "iface": return `${h}(config-if)# `;
    case "vlan": return `${h}(config-vlan)# `;
  }
}

function normIface(name: string): string {
  return name
    .replace(/^gi(gabit)?(ethernet)?/i, "GigabitEthernet")
    .replace(/^fa(stethernet)?/i, "FastEthernet")
    .replace(/^te(ngigabitethernet)?/i, "TenGigabitEthernet")
    .replace(/\s+/g, "");
}

function execute(stateRef: { current: State }, raw: string): string[] {
  const s = stateRef.current;
  const cmd = raw.trim();
  if (!cmd) return [];
  const out: string[] = [];
  const lower = cmd.toLowerCase();
  const tokens = cmd.split(/\s+/);

  const need = (modes: Mode[]) => modes.includes(s.mode);

  if (lower === "?") {
    out.push("  enable           - Turn on privileged commands");
    out.push("  show             - Show running system information");
    out.push("  exit             - Exit current mode");
    return out;
  }

  if (lower === "enable") { s.mode = "enable"; return out; }
  if (lower === "disable") { s.mode = "user"; return out; }
  if (lower === "exit" || lower === "end") {
    if (s.mode === "iface" || s.mode === "vlan") s.mode = "config";
    else if (s.mode === "config") s.mode = "enable";
    else if (s.mode === "enable") s.mode = "user";
    s.iface = null; s.vlanCtx = null;
    return out;
  }
  if (lower === "configure terminal" || lower === "conf t") {
    if (!need(["enable"])) return ["% Invalid input. Enter privileged mode first (enable)."];
    s.mode = "config"; out.push("Enter configuration commands, one per line.  End with CNTL/Z."); return out;
  }
  if (/^hostname\s+\S+$/i.test(cmd)) {
    if (!need(["config"])) return ["% Use 'configure terminal' first."];
    s.hostname = tokens[1]; return out;
  }
  if (/^vlan\s+\d+$/i.test(cmd)) {
    if (!need(["config"])) return ["% Use 'configure terminal' first."];
    const id = tokens[1];
    if (!s.vlans[id]) s.vlans[id] = { name: `VLAN${id.padStart(4, "0")}` };
    s.vlanCtx = id; s.mode = "vlan"; return out;
  }
  if (/^name\s+\S+$/i.test(cmd) && s.mode === "vlan" && s.vlanCtx) {
    s.vlans[s.vlanCtx].name = tokens[1]; return out;
  }
  if (/^interface\s+\S+/i.test(cmd)) {
    if (!need(["config"])) return ["% Use 'configure terminal' first."];
    const i = normIface(tokens.slice(1).join(""));
    s.iface = i; s.mode = "iface"; if (!s.ifaces[i]) s.ifaces[i] = {}; return out;
  }
  if (s.mode === "iface" && s.iface) {
    const i = s.ifaces[s.iface];
    if (/^switchport\s+mode\s+(access|trunk)/i.test(cmd)) { i.mode = tokens[2] as "access" | "trunk"; return out; }
    if (/^switchport\s+access\s+vlan\s+\d+/i.test(cmd)) {
      i.accessVlan = tokens[3];
      if (!s.vlans[tokens[3]]) out.push(`% Access VLAN ${tokens[3]} does not exist. Creating vlan ${tokens[3]}`);
      s.vlans[tokens[3]] ||= { name: `VLAN${tokens[3].padStart(4, "0")}` };
      return out;
    }
    if (/^switchport\s+port-security$/i.test(cmd)) { i.portSecurity = true; return out; }
    if (/^switchport\s+port-security\s+maximum\s+\d+/i.test(cmd)) { i.maxMac = parseInt(tokens[3], 10); return out; }
    if (/^switchport\s+port-security\s+violation\s+(shutdown|restrict|protect)/i.test(cmd)) {
      i.violation = tokens[3] as State["ifaces"][string]["violation"]; return out;
    }
    if (/^switchport\s+port-security\s+mac-address\s+sticky$/i.test(cmd)) { i.sticky = true; return out; }
    if (/^shutdown$/i.test(cmd)) { i.shutdown = true; return out; }
    if (/^no\s+shutdown$/i.test(cmd)) { i.shutdown = false; return out; }
  }
  if (lower === "show vlan brief" || lower === "show vlan") {
    if (s.mode === "user") return ["% Privileged command. Try 'enable'."];
    out.push("VLAN Name                             Status    Ports");
    out.push("---- -------------------------------- --------- -------------------------------");
    for (const id of Object.keys(s.vlans).sort((a, b) => +a - +b)) {
      const ports = Object.entries(s.ifaces).filter(([, v]) => v.accessVlan === id).map(([k]) => k.replace("GigabitEthernet", "Gi")).join(", ");
      out.push(`${id.padEnd(5)}${s.vlans[id].name.padEnd(33)} active    ${ports}`);
    }
    return out;
  }
  if (lower === "show running-config" || lower === "show run") {
    if (s.mode === "user") return ["% Privileged command. Try 'enable'."];
    out.push("Building configuration...");
    out.push("!");
    out.push(`hostname ${s.hostname}`);
    out.push("!");
    for (const id of Object.keys(s.vlans).filter(v => v !== "1")) {
      out.push(`vlan ${id}`); out.push(` name ${s.vlans[id].name}`); out.push("!");
    }
    for (const [name, i] of Object.entries(s.ifaces)) {
      out.push(`interface ${name}`);
      if (i.mode) out.push(` switchport mode ${i.mode}`);
      if (i.accessVlan) out.push(` switchport access vlan ${i.accessVlan}`);
      if (i.portSecurity) out.push(` switchport port-security`);
      if (i.maxMac) out.push(` switchport port-security maximum ${i.maxMac}`);
      if (i.violation) out.push(` switchport port-security violation ${i.violation}`);
      if (i.sticky) out.push(` switchport port-security mac-address sticky`);
      if (i.shutdown) out.push(` shutdown`);
      out.push("!");
    }
    out.push("end");
    return out;
  }
  if (lower === "show port-security") {
    if (s.mode === "user") return ["% Privileged command. Try 'enable'."];
    out.push("Secure Port  MaxSecureAddr  CurrentAddr  SecurityViolation  Action");
    out.push("------------ -------------- ------------ ------------------ ----------");
    const sec = Object.entries(s.ifaces).filter(([, v]) => v.portSecurity);
    if (sec.length === 0) out.push("(no port-security interfaces)");
    for (const [n, v] of sec) {
      out.push(`${n.replace("GigabitEthernet", "Gi").padEnd(13)}${String(v.maxMac ?? 1).padEnd(15)}0            0                  ${v.violation ?? "shutdown"}`);
    }
    return out;
  }
  if (lower === "write memory" || lower === "wr" || lower === "copy run start") {
    return ["Building configuration...", "[OK]"];
  }
  if (lower === "clear") return ["__CLEAR__"];
  if (lower === "help") {
    return [
      "Examples:",
      "  enable",
      "  configure terminal",
      "  hostname CORE-SW1",
      "  vlan 10",
      "    name SALES",
      "  interface Gi0/1",
      "    switchport mode access",
      "    switchport access vlan 10",
      "    switchport port-security",
      "    switchport port-security maximum 2",
      "    switchport port-security violation restrict",
      "    switchport port-security mac-address sticky",
      "    no shutdown",
      "  end",
      "  show vlan brief",
      "  show port-security",
      "  show running-config",
    ];
  }
  return [`% Invalid input detected: '${cmd}'. Type 'help' for examples.`];
}

export default function NetworkCliPage() {
  const { t } = useLang();
  const stateRef = useRef<State>({ ...initial });
  const [lines, setLines] = useState<{ kind: "in" | "out"; text: string; p?: string }[]>([
    { kind: "out", text: "Cisco IOS Simulator — type 'help' for examples." },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = prompt(stateRef.current);
    const result = execute(stateRef, input);
    setHistory(h => [input, ...h].slice(0, 50)); setHIdx(-1);
    if (result[0] === "__CLEAR__") { setLines([]); setInput(""); return; }
    setLines(l => [...l, { kind: "in", text: input, p }, ...result.map(r => ({ kind: "out" as const, text: r }))]);
    setInput("");
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const n = Math.min(history.length - 1, hIdx + 1);
      if (n >= 0 && history[n] !== undefined) { setHIdx(n); setInput(history[n]); }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const n = hIdx - 1;
      if (n < 0) { setHIdx(-1); setInput(""); }
      else { setHIdx(n); setInput(history[n]); }
    }
  };

  const examples = [
    "enable", "configure terminal", "hostname CORE-SW1",
    "vlan 10", " name SALES", "exit",
    "interface Gi0/1", " switchport mode access", " switchport access vlan 10",
    " switchport port-security", " switchport port-security maximum 2",
    " switchport port-security violation restrict",
    " switchport port-security mac-address sticky", " no shutdown", "end",
    "show vlan brief", "show port-security",
  ];

  return (
    <PortfolioShell>
      <PageHeader toolKey="network-cli"
        eyebrow={t("Redes — CLI", "Network — CLI")}
        title={t("Configuração de Router/Switch", "Router/Switch Configuration")}
        description={t(
          "Simulador interativo Cisco IOS com VLANs, Port-Security e show. Comandos parsados localmente — sem ligação a equipamento real.",
          "Interactive Cisco IOS simulator with VLANs, Port-Security and show. Locally parsed — no real device connection.",
        )}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <Panel title="Cisco IOS — switch01" icon={<TerminalIcon className="h-4 w-4" />}>
          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className="rounded-lg border border-border/60 bg-background/80 p-3 font-mono text-[12.5px] leading-relaxed h-[420px] overflow-y-auto cursor-text"
            role="log"
            aria-live="polite"
          >
            {lines.map((l, i) =>
              l.kind === "in" ? (
                <div key={i}><span className="text-primary">{l.p}</span><span className="text-foreground">{l.text}</span></div>
              ) : (
                <div key={i} className="text-foreground/85 whitespace-pre">{l.text}</div>
              ),
            )}
            <form onSubmit={submit} className="flex items-center">
              <span className="text-primary">{prompt(stateRef.current)}</span>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={onKey}
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
                className="flex-1 bg-transparent outline-none text-foreground caret-primary"
                aria-label={t("Linha de comando", "Command line")}
              />
            </form>
          </div>
        </Panel>

        <Panel title={t("Sequência de exemplo", "Example sequence")} icon={<Cable className="h-4 w-4" />} accent="accent">
          <ol className="space-y-1 font-mono text-[12px]">
            {examples.map((c, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => { setInput(c.trim()); inputRef.current?.focus(); }}
                  className="text-left w-full px-2 py-1 rounded hover:bg-secondary/60 text-foreground/85 hover:text-primary transition"
                >
                  {c || " "}
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[11px] text-muted-foreground">
            {t("Clica num comando para o inserir. Usa ↑/↓ para histórico.", "Click a command to insert it. Use ↑/↓ for history.")}
          </p>
        </Panel>
      </div>
    </PortfolioShell>
  );
}
