import { memo } from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";

const DATA = [
  { fn: "Govern", v: 3.2 },
  { fn: "Identify", v: 3.8 },
  { fn: "Protect", v: 3.5 },
  { fn: "Detect", v: 2.9 },
  { fn: "Respond", v: 3.1 },
  { fn: "Recover", v: 2.7 },
];

function NistRadar({ compact = false }: { compact?: boolean }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={DATA} outerRadius={compact ? 32 : 90}>
        <PolarGrid stroke="hsl(var(--border))" opacity={0.4} />
        <PolarAngleAxis dataKey="fn" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: compact ? 8 : 10, fontFamily: "JetBrains Mono, monospace" }} />
        {!compact && <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" />}
        <Radar dataKey="v" stroke="hsl(265 60% 58%)" fill="hsl(265 60% 58%)" fillOpacity={0.4} isAnimationActive={false} />
        {!compact && <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 11 }} />}
      </RadarChart>
    </ResponsiveContainer>
  );
}

export default memo(NistRadar);
