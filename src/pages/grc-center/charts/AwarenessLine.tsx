import { memo } from "react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";

const DATA = [
  { m: "Nov", rate: 28 },
  { m: "Dez", rate: 24 },
  { m: "Jan", rate: 21 },
  { m: "Fev", rate: 17 },
  { m: "Mar", rate: 14 },
  { m: "Abr", rate: 12 },
];

function AwarenessLine({ compact = false }: { compact?: boolean }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={DATA} margin={{ top: 4, right: 4, bottom: 0, left: compact ? -28 : -20 }}>
        {!compact && <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" opacity={0.3} />}
        <XAxis dataKey="m" stroke="hsl(var(--muted-foreground))" fontSize={compact ? 8 : 10} tickMargin={2} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={compact ? 8 : 10} />
        {!compact && <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 11 }} />}
        <Line type="monotone" dataKey="rate" stroke="hsl(265 60% 58%)" strokeWidth={2} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default memo(AwarenessLine);
