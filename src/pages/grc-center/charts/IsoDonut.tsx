import { memo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const DATA = [
  { name: "Conformes", value: 62, color: "hsl(var(--accent))" },
  { name: "Não conformes", value: 8, color: "hsl(var(--destructive))" },
  { name: "Em revisão", value: 14, color: "hsl(var(--warning))" },
  { name: "N/A", value: 9, color: "hsl(var(--muted-foreground))" },
];

function IsoDonut({ compact = false }: { compact?: boolean }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={DATA}
          dataKey="value"
          nameKey="name"
          innerRadius={compact ? 22 : 50}
          outerRadius={compact ? 38 : 80}
          paddingAngle={2}
          isAnimationActive={false}
        >
          {DATA.map((d) => <Cell key={d.name} fill={d.color} />)}
        </Pie>
        {!compact && <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 11 }} />}
        {!compact && <Legend wrapperStyle={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace" }} />}
      </PieChart>
    </ResponsiveContainer>
  );
}

export default memo(IsoDonut);
