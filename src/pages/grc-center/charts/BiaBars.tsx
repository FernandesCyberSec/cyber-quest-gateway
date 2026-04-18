import { memo } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from "recharts";

const DATA = [
  { p: "Auth",    rto: 1, rpo: 0.25 },
  { p: "DB",      rto: 2, rpo: 0.5 },
  { p: "WebApp",  rto: 4, rpo: 1 },
  { p: "Email",   rto: 8, rpo: 4 },
];

function BiaBars({ compact = false }: { compact?: boolean }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={DATA} margin={{ top: 4, right: 4, bottom: 0, left: compact ? -28 : -20 }}>
        <XAxis dataKey="p" stroke="hsl(var(--muted-foreground))" fontSize={compact ? 8 : 10} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={compact ? 8 : 10} />
        {!compact && <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 11 }} />}
        {!compact && <Legend wrapperStyle={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace" }} />}
        <Bar dataKey="rto" fill="hsl(265 60% 58%)" radius={[3, 3, 0, 0]} isAnimationActive={false} />
        <Bar dataKey="rpo" fill="hsl(var(--accent))" radius={[3, 3, 0, 0]} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default memo(BiaBars);
