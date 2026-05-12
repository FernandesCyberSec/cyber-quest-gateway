import { useMemo } from "react";
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, RadialBarChart, RadialBar,
} from "recharts";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";

/* SOC KPI Dashboard — Recharts mocked operational data */

const TIMELINE = [
  { d: "S-12", MTTD: 92,  MTTR: 410, FPR: 28 },
  { d: "S-11", MTTD: 88,  MTTR: 380, FPR: 27 },
  { d: "S-10", MTTD: 75,  MTTR: 360, FPR: 25 },
  { d: "S-9",  MTTD: 70,  MTTR: 320, FPR: 22 },
  { d: "S-8",  MTTD: 65,  MTTR: 290, FPR: 21 },
  { d: "S-7",  MTTD: 60,  MTTR: 270, FPR: 20 },
  { d: "S-6",  MTTD: 58,  MTTR: 240, FPR: 19 },
  { d: "S-5",  MTTD: 50,  MTTR: 220, FPR: 18 },
  { d: "S-4",  MTTD: 47,  MTTR: 205, FPR: 17 },
  { d: "S-3",  MTTD: 44,  MTTR: 198, FPR: 16 },
  { d: "S-2",  MTTD: 41,  MTTR: 190, FPR: 16 },
  { d: "S-1",  MTTD: 38,  MTTR: 182, FPR: 15 },
];

const VOLUME = [
  { d: "S-12", SEV1: 2, SEV2: 5,  SEV3: 9,  SEV4: 14 },
  { d: "S-11", SEV1: 1, SEV2: 6,  SEV3: 11, SEV4: 12 },
  { d: "S-10", SEV1: 3, SEV2: 4,  SEV3: 8,  SEV4: 16 },
  { d: "S-9",  SEV1: 0, SEV2: 7,  SEV3: 10, SEV4: 13 },
  { d: "S-8",  SEV1: 1, SEV2: 5,  SEV3: 12, SEV4: 11 },
  { d: "S-7",  SEV1: 2, SEV2: 6,  SEV3: 9,  SEV4: 14 },
  { d: "S-6",  SEV1: 1, SEV2: 4,  SEV3: 11, SEV4: 12 },
  { d: "S-5",  SEV1: 0, SEV2: 5,  SEV3: 9,  SEV4: 13 },
  { d: "S-4",  SEV1: 1, SEV2: 3,  SEV3: 8,  SEV4: 15 },
  { d: "S-3",  SEV1: 0, SEV2: 4,  SEV3: 7,  SEV4: 13 },
  { d: "S-2",  SEV1: 1, SEV2: 3,  SEV3: 8,  SEV4: 11 },
  { d: "S-1",  SEV1: 0, SEV2: 2,  SEV3: 7,  SEV4: 10 },
];

const PATCH = [
  { name: "Critical", v: 96, target: 95, fill: "hsl(var(--primary))" },
  { name: "High",     v: 91, target: 95, fill: "#f59e0b" },
  { name: "Medium",   v: 84, target: 90, fill: "#06b6d4" },
  { name: "Low",      v: 78, target: 80, fill: "#10b981" },
];

function Card({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/40 p-4">
      <div className="mb-2">
        <div className="text-sm font-semibold text-foreground">{title}</div>
        {subtitle && <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">{subtitle}</div>}
      </div>
      <div style={{ height: 240 }}>{children}</div>
    </div>
  );
}

export default function SocKpiDashboardPage() {
  const { t } = useLang();
  const last = TIMELINE[TIMELINE.length - 1];
  const totals = useMemo(() => {
    const sum = (k: keyof typeof VOLUME[number]) => VOLUME.reduce((a, b) => a + (b[k] as number), 0);
    return { sev1: sum("SEV1"), sev2: sum("SEV2"), sev3: sum("SEV3"), sev4: sum("SEV4") };
  }, []);
  const incidents = totals.sev1 + totals.sev2 + totals.sev3 + totals.sev4;
  const nis2 = Math.round(((incidents - 3) / Math.max(1, incidents)) * 100);

  const summary = useMemo(() => ([
    `📊 ${t("Resumo SOC (12 semanas)", "SOC summary (12 weeks)")} — ${incidents} ${t("incidentes", "incidents")}`,
    `⏱ MTTD ${last.MTTD} min · MTTR ${last.MTTR} min · FPR ${last.FPR}%`,
    `🛡 ${t("Patching críticos", "Critical patching")}: ${PATCH[0].v}% (${t("alvo", "target")} ${PATCH[0].target}%)`,
    `⚖ NIS2 24h/72h: ${nis2}% ${t("conformidade", "compliance")}`,
    `🎯 ${t("Top severidade", "Top severity")}: SEV1=${totals.sev1} · SEV2=${totals.sev2}`,
  ]), [incidents, last.MTTD, last.MTTR, last.FPR, nis2, totals.sev1, totals.sev2, t]);

  return (
    <ItsmShell>
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono mb-1">ITSM Center · SOC Dashboard</div>
        <h1 className="text-2xl md:text-3xl font-bold">{t("Dashboard de KPIs — SOC", "SOC KPI Dashboard")}</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
          {t(
            "Visão executiva: MTTD, MTTR, FPR temporais, volume por severidade, conformidade NIS2 e cobertura de patching. Resumo automático no fim.",
            "Executive view: temporal MTTD, MTTR, FPR, severity volume, NIS2 compliance and patching coverage. Auto summary at the bottom.",
          )}
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 mb-4">
        <Card title={t("MTTD vs MTTR (min)", "MTTD vs MTTR (min)")} subtitle="12 weeks">
          <ResponsiveContainer>
            <LineChart data={TIMELINE}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="d" stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="MTTD" stroke="#06b6d4" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="MTTR" stroke="#f59e0b" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title={t("False Positive Rate (%)", "False Positive Rate (%)")} subtitle="12 weeks">
          <ResponsiveContainer>
            <LineChart data={TIMELINE}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="d" stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", fontSize: 12 }} />
              <Line type="monotone" dataKey="FPR" stroke="#ef4444" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title={t("Volume por severidade", "Volume by severity")} subtitle="SEV1–SEV4">
          <ResponsiveContainer>
            <BarChart data={VOLUME}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="d" stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="SEV1" stackId="a" fill="#ef4444" />
              <Bar dataKey="SEV2" stackId="a" fill="#f59e0b" />
              <Bar dataKey="SEV3" stackId="a" fill="#eab308" />
              <Bar dataKey="SEV4" stackId="a" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title={t("Cobertura de patching (%)", "Patching coverage (%)")} subtitle="CIS Control 7">
          <ResponsiveContainer>
            <RadialBarChart innerRadius="20%" outerRadius="100%" data={PATCH} startAngle={90} endAngle={-270}>
              <RadialBar background dataKey="v" />
              <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", fontSize: 12 }} />
            </RadialBarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4">
        <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono mb-2">{t("Resumo automático", "Auto summary")}</div>
        <ul className="space-y-1 text-sm font-mono text-foreground/90">
          {summary.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
      </div>
    </ItsmShell>
  );
}
