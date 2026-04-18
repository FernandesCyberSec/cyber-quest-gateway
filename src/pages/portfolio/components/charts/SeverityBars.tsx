import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";

const DATA = [
  { sev: "Critical", count: 4,  color: "hsl(var(--destructive))" },
  { sev: "High",     count: 8,  color: "hsl(var(--warning))" },
  { sev: "Medium",   count: 7,  color: "hsl(48 96% 53%)" },
  { sev: "Low",      count: 4,  color: "hsl(var(--accent))" },
];

export default function SeverityBars() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={DATA} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
        <XAxis dataKey="sev" stroke="hsl(var(--muted-foreground))" fontSize={10} tickMargin={4} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={10} />
        <Tooltip
          cursor={{ fill: "hsl(var(--muted) / 0.3)" }}
          contentStyle={{
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 8,
            fontSize: 11,
            fontFamily: "JetBrains Mono, monospace",
          }}
        />
        <Bar dataKey="count" radius={[4, 4, 0, 0]} isAnimationActive={false}>
          {DATA.map((d) => (
            <Cell key={d.sev} fill={d.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
