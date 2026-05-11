import { useEffect, useMemo, useState } from "react";
import {
  ClipboardCheck, AlertTriangle, Calculator, FileSpreadsheet, ShieldCheck, Lock,
  ListChecks, FileSearch, Eye, Layers, Clock, Cpu, Radio, Network,
  Activity, Database, KeyRound, HardDrive, ShieldAlert, ScanLine, Trash2, Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useLang } from "@/contexts/LanguageContext";

/* =========================================================================
   Smart Cities — 20 Audit Tools
   100% client-side, sem PII. Persistência local opcional via localStorage.
   ========================================================================= */

const LS = (k: string) => `sc-audit-${k}`;
const useLS = <T,>(k: string, init: T): [T, (v: T) => void] => {
  const [v, setV] = useState<T>(() => {
    try { const r = localStorage.getItem(LS(k)); return r ? JSON.parse(r) : init; } catch { return init; }
  });
  useEffect(() => { try { localStorage.setItem(LS(k), JSON.stringify(v)); } catch { /* ignore */ } }, [k, v]);
  return [v, setV];
};

function Card({ icon: Icon, title, children }: { icon: typeof ClipboardCheck; title: string; children: React.ReactNode }) {
  return (
    <article className="rounded-xl border border-border/60 bg-card/60 p-4 flex flex-col gap-3">
      <header className="flex items-center gap-2">
        <div className="rounded-md bg-primary/10 p-1.5 ring-1 ring-primary/20"><Icon className="h-4 w-4 text-primary" /></div>
        <h3 className="text-sm font-semibold">{title}</h3>
      </header>
      {children}
    </article>
  );
}

function Pct({ value, label }: { value: number; label: string }) {
  const tone = value >= 80 ? "text-emerald-400" : value >= 50 ? "text-amber-400" : "text-destructive";
  return (
    <div className="text-center">
      <div className={`text-3xl font-bold tabular-nums ${tone}`}>{value.toFixed(0)}%</div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">{label}</div>
    </div>
  );
}

const dl = (name: string, content: string, type = "text/csv") => {
  const blob = new Blob([content], { type });
  const u = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = u; a.download = name; a.click(); URL.revokeObjectURL(u);
};

/* ---------- 1) Risk Matrix 5x5 ----------------------------------------- */
function RiskMatrix() {
  const { t } = useLang();
  const [l, setL] = useState(3); const [i, setI] = useState(3);
  const s = l * i;
  const lvl = s <= 4 ? { pt: "Baixo", en: "Low", c: "bg-emerald-500/30 border-emerald-500/60" }
    : s <= 9 ? { pt: "Médio", en: "Medium", c: "bg-amber-500/30 border-amber-500/60" }
    : s <= 16 ? { pt: "Alto", en: "High", c: "bg-orange-500/30 border-orange-500/60" }
    : { pt: "Crítico", en: "Critical", c: "bg-destructive/30 border-destructive/60" };
  return (
    <Card icon={AlertTriangle} title={t("Matriz de Risco 5×5", "5×5 Risk Matrix")}>
      <div className="grid grid-cols-5 gap-1">
        {Array.from({ length: 5 }, (_, r) => 5 - r).map((row) => (
          Array.from({ length: 5 }, (_, c) => c + 1).map((col) => {
            const v = row * col;
            const sel = row === i && col === l;
            const cls = v <= 4 ? "bg-emerald-500/15" : v <= 9 ? "bg-amber-500/15" : v <= 16 ? "bg-orange-500/15" : "bg-destructive/15";
            return <button key={`${row}-${col}`} onClick={() => { setI(row); setL(col); }}
              className={`aspect-square rounded text-[10px] font-mono ${cls} ${sel ? "ring-2 ring-primary" : "hover:ring-1 hover:ring-primary/50"}`}>{v}</button>;
          })
        ))}
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{t("Probabilidade", "Likelihood")}: <b className="text-foreground">{l}</b> · {t("Impacto", "Impact")}: <b className="text-foreground">{i}</b></span>
        <Badge className={lvl.c}>{t(lvl.pt, lvl.en)} ({s})</Badge>
      </div>
    </Card>
  );
}

/* ---------- 2) Patch SLA Calculator ------------------------------------ */
function PatchSlaCalc() {
  const { t } = useLang();
  const [sev, setSev] = useState<"critical"|"high"|"medium"|"low">("high");
  const [d, setD] = useState(new Date().toISOString().slice(0, 10));
  const days = { critical: 1, high: 3, medium: 14, low: 30 }[sev];
  const due = new Date(new Date(d).getTime() + days * 86400000).toISOString().slice(0, 10);
  const remain = Math.ceil((new Date(due).getTime() - Date.now()) / 86400000);
  return (
    <Card icon={Clock} title={t("SLA de Patch (CISA BOD)", "Patch SLA (CISA BOD)")}>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-[10px]">{t("Severidade", "Severity")}</Label>
          <select value={sev} onChange={(e) => setSev(e.target.value as typeof sev)} className="w-full mt-1 rounded border border-border bg-background px-2 py-1 text-xs">
            <option value="critical">Critical (24h)</option>
            <option value="high">High (3d)</option>
            <option value="medium">Medium (14d)</option>
            <option value="low">Low (30d)</option>
          </select>
        </div>
        <div>
          <Label className="text-[10px]">{t("Detetada em", "Detected on")}</Label>
          <Input type="date" value={d} onChange={(e) => setD(e.target.value)} className="h-8 text-xs" />
        </div>
      </div>
      <div className="rounded border border-primary/30 bg-primary/5 p-2 text-xs">
        {t("Prazo limite", "Due")}: <b className="font-mono">{due}</b> · {remain >= 0 ? `${remain}d` : `+${-remain}d ${t("em atraso","overdue")}`}
      </div>
    </Card>
  );
}

/* ---------- 3) Sampling Size (Slovin) ---------------------------------- */
function SamplingSize() {
  const { t } = useLang();
  const [N, setN] = useState(1000); const [e, setE] = useState(5);
  const n = Math.min(N, Math.ceil(N / (1 + N * Math.pow(e / 100, 2))));
  return (
    <Card icon={Calculator} title={t("Tamanho de Amostra (Slovin)", "Sample Size (Slovin)")}>
      <div className="grid grid-cols-2 gap-2">
        <div><Label className="text-[10px]">{t("População N", "Population N")}</Label>
          <Input type="number" value={N} onChange={(ev) => setN(+ev.target.value || 0)} className="h-8 text-xs" /></div>
        <div><Label className="text-[10px]">{t("Erro %", "Error %")}</Label>
          <Input type="number" value={e} onChange={(ev) => setE(+ev.target.value || 1)} className="h-8 text-xs" /></div>
      </div>
      <div className="text-center"><div className="text-3xl font-bold text-primary tabular-nums">{n}</div>
        <div className="text-[10px] text-muted-foreground">{t("registos a auditar", "records to sample")}</div></div>
    </Card>
  );
}

/* ---------- 4) Audit Finding Logger ------------------------------------ */
type Finding = { id: string; date: string; ctrl: string; sev: string; desc: string };
function FindingLogger() {
  const { t } = useLang();
  const [list, setList] = useLS<Finding[]>("findings", []);
  const [f, setF] = useState({ ctrl: "", sev: "medium", desc: "" });
  const add = () => { if (!f.ctrl || !f.desc) return;
    setList([...list, { id: crypto.randomUUID(), date: new Date().toISOString().slice(0, 10), ...f }]);
    setF({ ctrl: "", sev: "medium", desc: "" }); };
  const exportCsv = () => {
    const csv = ["date,control,severity,description", ...list.map((x) => `${x.date},${x.ctrl},${x.sev},"${x.desc.replace(/"/g, '""')}"`)].join("\n");
    dl("audit-findings.csv", csv);
  };
  return (
    <Card icon={ListChecks} title={t("Registo de Não-Conformidades", "Findings Logger")}>
      <div className="grid grid-cols-[1fr_auto_2fr_auto] gap-1">
        <Input placeholder={t("Controlo (ex: A.5.1)", "Control (e.g. A.5.1)")} value={f.ctrl} onChange={(e) => setF({ ...f, ctrl: e.target.value })} className="h-8 text-xs" />
        <select value={f.sev} onChange={(e) => setF({ ...f, sev: e.target.value })} className="rounded border border-border bg-background px-1 text-xs h-8">
          <option>low</option><option>medium</option><option>high</option><option>critical</option>
        </select>
        <Input placeholder={t("Descrição", "Description")} value={f.desc} onChange={(e) => setF({ ...f, desc: e.target.value })} className="h-8 text-xs" />
        <Button size="sm" onClick={add} className="h-8">+</Button>
      </div>
      <div className="max-h-32 overflow-auto text-[11px]">
        {list.length === 0 && <p className="text-muted-foreground text-center py-2">{t("Sem registos.", "No findings.")}</p>}
        {list.map((x) => (
          <div key={x.id} className="flex items-center gap-2 border-b border-border/40 py-1">
            <span className="font-mono text-muted-foreground">{x.date}</span>
            <Badge variant="outline" className="text-[9px]">{x.ctrl}</Badge>
            <Badge className="text-[9px]">{x.sev}</Badge>
            <span className="flex-1 truncate">{x.desc}</span>
            <button onClick={() => setList(list.filter((y) => y.id !== x.id))} aria-label="del"><Trash2 className="h-3 w-3 text-destructive" /></button>
          </div>
        ))}
      </div>
      <div className="flex gap-1">
        <Button size="sm" variant="outline" onClick={exportCsv} disabled={!list.length}><Download className="h-3 w-3 mr-1" />CSV</Button>
        <Button size="sm" variant="ghost" onClick={() => setList([])}>{t("Limpar", "Clear")}</Button>
      </div>
    </Card>
  );
}

/* ---------- 5) NIS2 Readiness ------------------------------------------ */
const NIS2_Q = [
  { pt: "Política de cibersegurança aprovada pela direção", en: "Cybersecurity policy approved by management" },
  { pt: "Análise de risco anual documentada", en: "Yearly documented risk assessment" },
  { pt: "Plano de resposta a incidentes testado", en: "Tested incident response plan" },
  { pt: "Notificação a CSIRT em ≤24h definida", en: "≤24h CSIRT notification defined" },
  { pt: "MFA em todos acessos privilegiados", en: "MFA on all privileged access" },
  { pt: "Cifragem at-rest e in-transit", en: "Encryption at-rest and in-transit" },
  { pt: "Gestão de vulnerabilidades + SLA", en: "Vulnerability mgmt + SLA" },
  { pt: "Backup 3-2-1 testado", en: "Tested 3-2-1 backup" },
  { pt: "Auditoria de fornecedores críticos", en: "Critical vendor audit" },
  { pt: "Formação de awareness anual", en: "Yearly awareness training" },
  { pt: "Logs centralizados ≥6 meses", en: "Centralized logs ≥6 months" },
  { pt: "Plano de continuidade testado", en: "Tested BCP" },
];
function Nis2Score() {
  const { t, pick } = useLang();
  const [a, setA] = useLS<boolean[]>("nis2", Array(NIS2_Q.length).fill(false));
  const pct = (a.filter(Boolean).length / NIS2_Q.length) * 100;
  return (
    <Card icon={ShieldCheck} title={t("NIS2 — Readiness", "NIS2 — Readiness")}>
      <div className="max-h-40 overflow-auto space-y-1">
        {NIS2_Q.map((q, i) => (
          <label key={i} className="flex items-center gap-2 text-[11px]">
            <Checkbox checked={a[i]} onCheckedChange={(v) => { const n = [...a]; n[i] = !!v; setA(n); }} />
            <span>{pick(q.pt, q.en)}</span>
          </label>
        ))}
      </div>
      <Pct value={pct} label={t("Conformidade", "Compliance")} />
    </Card>
  );
}

/* ---------- 6) CIS v8 IG1 Tracker (compact: 18 control families) ------- */
const CIS_FAMILIES = [
  "Inventory Assets","Inventory Software","Data Protection","Secure Config","Account Mgmt",
  "Access Control","Vuln Mgmt","Audit Log","Email/Web","Malware Defense",
  "Data Recovery","Network Mgmt","Network Monitoring","Awareness","Service Provider",
  "Application Security","Incident Response","Pentest",
];
function CisIg1Tracker() {
  const { t } = useLang();
  const [s, setS] = useLS<boolean[]>("cis-ig1", Array(18).fill(false));
  const pct = (s.filter(Boolean).length / 18) * 100;
  return (
    <Card icon={ClipboardCheck} title={t("CIS Controls v8 — IG1", "CIS Controls v8 — IG1")}>
      <div className="grid grid-cols-2 gap-x-2 gap-y-1 max-h-40 overflow-auto">
        {CIS_FAMILIES.map((c, i) => (
          <label key={i} className="flex items-center gap-1.5 text-[10px]">
            <Checkbox checked={s[i]} onCheckedChange={(v) => { const n = [...s]; n[i] = !!v; setS(n); }} />
            <span className="truncate">{i + 1}. {c}</span>
          </label>
        ))}
      </div>
      <Pct value={pct} label={t("Implementado", "Implemented")} />
    </Card>
  );
}

/* ---------- 7) ISO 27001 Annex A Coverage ------------------------------ */
const ISO_THEMES = [
  { id: "org", name: "Organizational", total: 37 },
  { id: "ppl", name: "People", total: 8 },
  { id: "phy", name: "Physical", total: 14 },
  { id: "tec", name: "Technological", total: 34 },
];
function IsoAnnexCoverage() {
  const { t } = useLang();
  const [v, setV] = useLS<Record<string, number>>("iso-a", { org: 0, ppl: 0, phy: 0, tec: 0 });
  const total = ISO_THEMES.reduce((s, x) => s + x.total, 0);
  const done = ISO_THEMES.reduce((s, x) => s + Math.min(v[x.id] || 0, x.total), 0);
  return (
    <Card icon={Layers} title={t("ISO 27001:2022 Annex A", "ISO 27001:2022 Annex A")}>
      <div className="space-y-1.5">
        {ISO_THEMES.map((x) => {
          const cur = Math.min(v[x.id] || 0, x.total);
          const p = (cur / x.total) * 100;
          return (
            <div key={x.id}>
              <div className="flex items-center justify-between text-[10px]"><span>{x.name}</span><span className="font-mono">{cur}/{x.total}</span></div>
              <div className="flex items-center gap-2">
                <Input type="number" min={0} max={x.total} value={cur} onChange={(e) => setV({ ...v, [x.id]: +e.target.value || 0 })} className="h-6 w-16 text-xs" />
                <div className="flex-1 h-1.5 rounded bg-muted"><div className="h-1.5 rounded bg-primary" style={{ width: `${p}%` }} /></div>
              </div>
            </div>
          );
        })}
      </div>
      <Pct value={(done / total) * 100} label={t("Cobertura", "Coverage")} />
    </Card>
  );
}

/* ---------- 8) DPIA Triage (EDPB criteria, 9) -------------------------- */
const EDPB = [
  "Avaliação/scoring de pessoas","Decisão automatizada com efeito legal","Monitorização sistemática",
  "Dados sensíveis ou criminais","Larga escala","Cruzamento de datasets",
  "Dados de vulneráveis","Tecnologia inovadora","Bloqueio de acesso a serviço",
];
function DpiaTriage() {
  const { t } = useLang();
  const [s, setS] = useState<boolean[]>(Array(9).fill(false));
  const n = s.filter(Boolean).length;
  const verdict = n >= 2 ? { pt: "DPIA OBRIGATÓRIA (EDPB WP248)", en: "DPIA REQUIRED (EDPB WP248)", c: "border-destructive/60 bg-destructive/10 text-destructive" }
    : n === 1 ? { pt: "DPIA recomendada — análise complementar", en: "DPIA recommended — extra analysis", c: "border-amber-500/60 bg-amber-500/10 text-amber-300" }
    : { pt: "DPIA não obrigatória", en: "DPIA not required", c: "border-emerald-500/60 bg-emerald-500/10 text-emerald-300" };
  return (
    <Card icon={FileSearch} title={t("DPIA — Triagem EDPB", "DPIA — EDPB Triage")}>
      <div className="max-h-36 overflow-auto space-y-1">
        {EDPB.map((q, i) => (
          <label key={i} className="flex items-center gap-2 text-[11px]">
            <Checkbox checked={s[i]} onCheckedChange={(v) => { const n = [...s]; n[i] = !!v; setS(n); }} /><span>{q}</span>
          </label>
        ))}
      </div>
      <div className={`rounded border ${verdict.c} p-2 text-xs text-center font-semibold`}>{t(verdict.pt, verdict.en)} ({n}/9)</div>
    </Card>
  );
}

/* ---------- 9) ROPA Mini-Register -------------------------------------- */
type Ropa = { id: string; activity: string; basis: string; retention: string };
function RopaMini() {
  const { t } = useLang();
  const [list, setList] = useLS<Ropa[]>("ropa", []);
  const [f, setF] = useState({ activity: "", basis: "consent", retention: "" });
  return (
    <Card icon={FileSpreadsheet} title={t("ROPA — RGPD Art. 30", "ROPA — GDPR Art. 30")}>
      <div className="grid grid-cols-[2fr_1fr_1fr_auto] gap-1">
        <Input placeholder={t("Atividade", "Activity")} value={f.activity} onChange={(e) => setF({ ...f, activity: e.target.value })} className="h-8 text-xs" />
        <select value={f.basis} onChange={(e) => setF({ ...f, basis: e.target.value })} className="rounded border border-border bg-background text-xs h-8">
          <option>consent</option><option>contract</option><option>legal</option><option>vital</option><option>public-task</option><option>legitimate</option>
        </select>
        <Input placeholder={t("Retenção", "Retention")} value={f.retention} onChange={(e) => setF({ ...f, retention: e.target.value })} className="h-8 text-xs" />
        <Button size="sm" className="h-8" onClick={() => { if (!f.activity) return; setList([...list, { id: crypto.randomUUID(), ...f }]); setF({ activity: "", basis: "consent", retention: "" }); }}>+</Button>
      </div>
      <div className="max-h-28 overflow-auto text-[11px]">
        {list.map((x) => (
          <div key={x.id} className="flex items-center gap-2 border-b border-border/40 py-0.5">
            <span className="flex-1 truncate">{x.activity}</span>
            <Badge variant="outline" className="text-[9px]">{x.basis}</Badge>
            <span className="font-mono text-muted-foreground">{x.retention}</span>
            <button onClick={() => setList(list.filter((y) => y.id !== x.id))}><Trash2 className="h-3 w-3 text-destructive" /></button>
          </div>
        ))}
      </div>
      <Button size="sm" variant="outline" disabled={!list.length} onClick={() => dl("ropa.json", JSON.stringify(list, null, 2), "application/json")}><Download className="h-3 w-3 mr-1" />JSON</Button>
    </Card>
  );
}

/* ---------- 10) DSAR SLA Timer ----------------------------------------- */
function DsarTimer() {
  const { t } = useLang();
  const [d, setD] = useState(new Date().toISOString().slice(0, 10));
  const [ext, setExt] = useState(false);
  const limit = new Date(new Date(d).getTime() + (ext ? 90 : 30) * 86400000);
  const remain = Math.ceil((limit.getTime() - Date.now()) / 86400000);
  return (
    <Card icon={Clock} title={t("DSAR — Prazo RGPD", "DSAR — GDPR Deadline")}>
      <div><Label className="text-[10px]">{t("Data do pedido", "Request date")}</Label>
        <Input type="date" value={d} onChange={(e) => setD(e.target.value)} className="h-8 text-xs" /></div>
      <label className="flex items-center gap-2 text-xs"><Checkbox checked={ext} onCheckedChange={(v) => setExt(!!v)} />{t("Prorrogado +60d (Art. 12.3)", "Extended +60d (Art. 12.3)")}</label>
      <div className="text-center">
        <div className={`text-2xl font-bold tabular-nums ${remain <= 3 ? "text-destructive" : remain <= 7 ? "text-amber-400" : "text-emerald-400"}`}>{remain >= 0 ? `${remain}d` : `+${-remain}d`}</div>
        <div className="text-[10px] text-muted-foreground font-mono">{t("Limite", "Limit")}: {limit.toISOString().slice(0, 10)}</div>
      </div>
    </Card>
  );
}

/* ---------- 11) IEC 62443 SL-T Calculator ------------------------------ */
const FRS = ["IAC","UC","SI","DC","RDF","TRE","RA"];
function IecSltCalc() {
  const { t } = useLang();
  const [v, setV] = useState<number[]>(FRS.map(() => 2));
  const slt = Math.max(...v);
  return (
    <Card icon={Cpu} title={t("IEC 62443 — SL-T", "IEC 62443 — SL-T")}>
      {FRS.map((fr, i) => (
        <div key={fr} className="flex items-center gap-2">
          <span className="w-10 text-[10px] font-mono">{fr}</span>
          <Slider value={[v[i]]} min={1} max={4} step={1} onValueChange={([x]) => { const n = [...v]; n[i] = x; setV(n); }} className="flex-1" />
          <span className="w-4 text-[10px] font-mono text-right">{v[i]}</span>
        </div>
      ))}
      <div className="text-center"><div className="text-3xl font-bold text-primary">SL-T {slt}</div>
        <div className="text-[10px] text-muted-foreground">{t("Nível alvo da zona", "Target zone level")}</div></div>
    </Card>
  );
}

/* ---------- 12) MQTT ACL Builder --------------------------------------- */
function MqttAclBuilder() {
  const { t } = useLang();
  const [user, setUser] = useState("sensor-air-01");
  const [topic, setTopic] = useState("city/+/air/#");
  const [perm, setPerm] = useState("read");
  const acl = `user ${user}\ntopic ${perm} ${topic}`;
  return (
    <Card icon={Radio} title={t("MQTT — ACL Builder", "MQTT — ACL Builder")}>
      <div className="grid grid-cols-2 gap-2">
        <div><Label className="text-[10px]">user</Label><Input value={user} onChange={(e) => setUser(e.target.value)} className="h-8 text-xs font-mono" /></div>
        <div><Label className="text-[10px]">perm</Label>
          <select value={perm} onChange={(e) => setPerm(e.target.value)} className="w-full mt-1 h-8 rounded border border-border bg-background px-2 text-xs">
            <option>read</option><option>write</option><option>readwrite</option><option>deny</option>
          </select>
        </div>
      </div>
      <div><Label className="text-[10px]">topic</Label><Input value={topic} onChange={(e) => setTopic(e.target.value)} className="h-8 text-xs font-mono" /></div>
      <pre className="rounded border border-border/60 bg-background/80 p-2 text-[11px] font-mono whitespace-pre-wrap">{acl}</pre>
      <Button size="sm" variant="outline" onClick={() => navigator.clipboard.writeText(acl)}>{t("Copiar", "Copy")}</Button>
    </Card>
  );
}

/* ---------- 13) Modbus Function Code Decoder --------------------------- */
const MB: Record<number, { name: string; rw: string; risk: "low"|"medium"|"high" }> = {
  1: { name: "Read Coils", rw: "R", risk: "low" }, 2: { name: "Read Discrete Inputs", rw: "R", risk: "low" },
  3: { name: "Read Holding Registers", rw: "R", risk: "low" }, 4: { name: "Read Input Registers", rw: "R", risk: "low" },
  5: { name: "Write Single Coil", rw: "W", risk: "high" }, 6: { name: "Write Single Register", rw: "W", risk: "high" },
  15: { name: "Write Multiple Coils", rw: "W", risk: "high" }, 16: { name: "Write Multiple Registers", rw: "W", risk: "high" },
  43: { name: "Read Device ID", rw: "R", risk: "medium" },
};
function ModbusDecoder() {
  const { t } = useLang();
  const [c, setC] = useState(3);
  const m = MB[c];
  return (
    <Card icon={Network} title={t("Modbus — Function Codes", "Modbus — Function Codes")}>
      <Input type="number" value={c} onChange={(e) => setC(+e.target.value)} className="h-8 text-xs" />
      {m ? (
        <div className="rounded border border-border/60 bg-muted/30 p-2 text-xs">
          <div className="font-semibold">FC{c} — {m.name}</div>
          <div className="text-muted-foreground">{m.rw === "W" ? t("Escrita", "Write") : t("Leitura", "Read")} · {t("Risco", "Risk")}: <Badge className={m.risk === "high" ? "bg-destructive/20 text-destructive" : m.risk === "medium" ? "bg-amber-500/20 text-amber-300" : "bg-emerald-500/20 text-emerald-300"}>{m.risk}</Badge></div>
        </div>
      ) : <p className="text-xs text-muted-foreground">{t("FC desconhecido / proprietário.", "Unknown / vendor-specific FC.")}</p>}
    </Card>
  );
}

/* ---------- 14) Sensor Health KPI -------------------------------------- */
function SensorKpi() {
  const { t } = useLang();
  const [up, setUp] = useState(99.5); const [tgt, setTgt] = useState(99.9);
  const ok = up >= tgt;
  const downMin = (1 - up / 100) * 43200;
  return (
    <Card icon={Activity} title={t("KPI — Sensores Urbanos", "KPI — Urban Sensors")}>
      <div className="grid grid-cols-2 gap-2">
        <div><Label className="text-[10px]">{t("Uptime atual %", "Actual uptime %")}</Label><Input type="number" step="0.01" value={up} onChange={(e) => setUp(+e.target.value)} className="h-8 text-xs" /></div>
        <div><Label className="text-[10px]">SLA %</Label><Input type="number" step="0.01" value={tgt} onChange={(e) => setTgt(+e.target.value)} className="h-8 text-xs" /></div>
      </div>
      <div className={`rounded border p-2 text-xs ${ok ? "border-emerald-500/40 bg-emerald-500/10" : "border-destructive/40 bg-destructive/10"}`}>
        SLA: <b>{ok ? t("CUMPRIDO", "MET") : t("FALHADO", "BREACHED")}</b> · {t("Downtime mensal", "Monthly downtime")}: <span className="font-mono">{downMin.toFixed(0)} min</span>
      </div>
    </Card>
  );
}

/* ---------- 15) MFA Coverage ------------------------------------------- */
function MfaCoverage() {
  const { t } = useLang();
  const [tot, setTot] = useState(120); const [mfa, setMfa] = useState(95);
  const pct = tot > 0 ? (mfa / tot) * 100 : 0;
  return (
    <Card icon={KeyRound} title={t("Cobertura MFA", "MFA Coverage")}>
      <div className="grid grid-cols-2 gap-2">
        <div><Label className="text-[10px]">{t("Utilizadores", "Users")}</Label><Input type="number" value={tot} onChange={(e) => setTot(+e.target.value || 0)} className="h-8 text-xs" /></div>
        <div><Label className="text-[10px]">{t("Com MFA", "With MFA")}</Label><Input type="number" value={mfa} onChange={(e) => setMfa(+e.target.value || 0)} className="h-8 text-xs" /></div>
      </div>
      <Pct value={pct} label={t("Cobertura", "Coverage")} />
      <div className="text-[10px] text-center text-muted-foreground">{t("Meta NIS2: 100% privilegiados.", "NIS2 target: 100% privileged.")}</div>
    </Card>
  );
}

/* ---------- 16) Backup 3-2-1 Audit ------------------------------------- */
function Backup321() {
  const { t } = useLang();
  const [c, setC] = useState({ copies: 3, media: 2, offsite: 1, tested: true });
  const r = { c1: c.copies >= 3, c2: c.media >= 2, c3: c.offsite >= 1, c4: c.tested };
  const pct = (Object.values(r).filter(Boolean).length / 4) * 100;
  return (
    <Card icon={HardDrive} title={t("Backup 3-2-1 + Test", "Backup 3-2-1 + Test")}>
      <div className="grid grid-cols-3 gap-1">
        <div><Label className="text-[10px]">copies</Label><Input type="number" value={c.copies} onChange={(e) => setC({ ...c, copies: +e.target.value })} className="h-8 text-xs" /></div>
        <div><Label className="text-[10px]">media</Label><Input type="number" value={c.media} onChange={(e) => setC({ ...c, media: +e.target.value })} className="h-8 text-xs" /></div>
        <div><Label className="text-[10px]">offsite</Label><Input type="number" value={c.offsite} onChange={(e) => setC({ ...c, offsite: +e.target.value })} className="h-8 text-xs" /></div>
      </div>
      <label className="flex items-center gap-2 text-xs"><Checkbox checked={c.tested} onCheckedChange={(v) => setC({ ...c, tested: !!v })} />{t("Restauro testado nos últimos 90d", "Restore tested in last 90d")}</label>
      <Pct value={pct} label={t("Aderência", "Adherence")} />
    </Card>
  );
}

/* ---------- 17) TLS Cipher Audit --------------------------------------- */
const WEAK = /(RC4|DES|3DES|MD5|EXPORT|NULL|anon|SSLv2|SSLv3|TLSv1\.0|TLSv1\.1)/gi;
function TlsAudit() {
  const { t } = useLang();
  const [txt, setTxt] = useState("Cipher    : ECDHE-RSA-AES128-GCM-SHA256\nProtocol  : TLSv1.2\nCipher    : RC4-MD5");
  const found = useMemo(() => Array.from(new Set(txt.match(WEAK) || [])), [txt]);
  return (
    <Card icon={Lock} title={t("TLS — Auditoria de Cifras", "TLS — Cipher Audit")}>
      <Textarea value={txt} onChange={(e) => setTxt(e.target.value)} rows={4} className="text-[11px] font-mono" />
      {found.length === 0 ? <Badge className="bg-emerald-500/20 text-emerald-300">{t("Sem cifras fracas", "No weak ciphers")}</Badge>
        : <div className="flex flex-wrap gap-1">{found.map((f) => <Badge key={f} className="bg-destructive/20 text-destructive text-[10px]">{f}</Badge>)}</div>}
    </Card>
  );
}

/* ---------- 18) Password Policy Audit (NIST 800-63B) ------------------- */
const PWD = [
  { pt: "Mínimo 8 caracteres (12 para admin)", en: "Min 8 chars (12 for admin)" },
  { pt: "Sem expiração obrigatória", en: "No mandatory expiry" },
  { pt: "Bloqueio após 5 tentativas", en: "Lockout after 5 attempts" },
  { pt: "Bloqueio de breached passwords (HIBP)", en: "Block breached passwords (HIBP)" },
  { pt: "Sem hint/perguntas-secretas", en: "No hint/security questions" },
  { pt: "MFA TOTP/WebAuthn disponível", en: "TOTP/WebAuthn MFA available" },
];
function PasswordAudit() {
  const { t, pick } = useLang();
  const [s, setS] = useState<boolean[]>(Array(PWD.length).fill(false));
  const pct = (s.filter(Boolean).length / PWD.length) * 100;
  return (
    <Card icon={ShieldAlert} title={t("Password Policy (NIST 800-63B)", "Password Policy (NIST 800-63B)")}>
      <div className="space-y-1">
        {PWD.map((q, i) => (
          <label key={i} className="flex items-center gap-2 text-[11px]">
            <Checkbox checked={s[i]} onCheckedChange={(v) => { const n = [...s]; n[i] = !!v; setS(n); }} /><span>{pick(q.pt, q.en)}</span>
          </label>
        ))}
      </div>
      <Pct value={pct} label="NIST 63B" />
    </Card>
  );
}

/* ---------- 19) Log Retention Compliance ------------------------------- */
function LogRetention() {
  const { t } = useLang();
  const [m, setM] = useState(6);
  const checks = [
    { name: "PCI DSS (12m)", min: 12 }, { name: "NIS2 (CNCS reco 12m)", min: 12 },
    { name: "ISO 27001 (mín 6m)", min: 6 }, { name: "RGPD evidência", min: 6 },
  ];
  return (
    <Card icon={Database} title={t("Retenção de Logs", "Log Retention")}>
      <div><Label className="text-[10px]">{t("Meses configurados", "Configured months")}</Label>
        <Input type="number" value={m} onChange={(e) => setM(+e.target.value)} className="h-8 text-xs" /></div>
      <div className="space-y-1 text-[11px]">
        {checks.map((c) => (
          <div key={c.name} className="flex items-center justify-between border-b border-border/40 py-0.5">
            <span>{c.name}</span>
            <Badge className={m >= c.min ? "bg-emerald-500/20 text-emerald-300" : "bg-destructive/20 text-destructive"}>{m >= c.min ? "OK" : `+${c.min - m}m`}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ---------- 20) Privacy by Design Check (Cavoukian 7) ------------------ */
const PBD = [
  "Proativo (não reativo)","Privacidade por defeito","Embebida no design","Soma-positiva (não trade-off)",
  "Segurança end-to-end","Visibilidade e transparência","Respeito pelo utilizador",
];
function PbdCheck() {
  const { t } = useLang();
  const [s, setS] = useState<boolean[]>(Array(7).fill(false));
  const pct = (s.filter(Boolean).length / 7) * 100;
  return (
    <Card icon={Eye} title={t("Privacy by Design (7 princípios)", "Privacy by Design (7 principles)")}>
      <div className="space-y-1 max-h-32 overflow-auto">
        {PBD.map((q, i) => (
          <label key={i} className="flex items-center gap-2 text-[11px]">
            <Checkbox checked={s[i]} onCheckedChange={(v) => { const n = [...s]; n[i] = !!v; setS(n); }} /><span>{q}</span>
          </label>
        ))}
      </div>
      <Pct value={pct} label="PbD" />
    </Card>
  );
}

/* ---------- Page export ------------------------------------------------ */
export function SmartCitiesAuditTools() {
  const { t } = useLang();
  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">
        {t(
          "Vinte utilitários interativos para auditoria de Smart Cities. Tudo corre no browser; sem dados pessoais; persistência local.",
          "Twenty interactive utilities for Smart Cities audit. Runs in the browser; no PII; local persistence.",
        )}
      </p>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <RiskMatrix />
        <PatchSlaCalc />
        <SamplingSize />
        <FindingLogger />
        <Nis2Score />
        <CisIg1Tracker />
        <IsoAnnexCoverage />
        <DpiaTriage />
        <RopaMini />
        <DsarTimer />
        <IecSltCalc />
        <MqttAclBuilder />
        <ModbusDecoder />
        <SensorKpi />
        <MfaCoverage />
        <Backup321 />
        <TlsAudit />
        <PasswordAudit />
        <LogRetention />
        <PbdCheck />
      </div>
    </div>
  );
}
