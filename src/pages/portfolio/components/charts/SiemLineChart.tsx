import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";

const DATA = Array.from({ length: 24 }, (_, h) => ({
  hour: `${String(h).padStart(2, "0")}h`,
  events: Math.round(400 + Math.sin(h / 3) * 250 + Math.random() * 120),
}));

export default function SiemLineChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={DATA} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
        <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" opacity={0.3} />
        <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" fontSize={10} tickMargin={4} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={10} />
        <Tooltip
          contentStyle={{
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 8,
            fontSize: 11,
            fontFamily: "JetBrains Mono, monospace",
          }}
        />
        <Line type="monotone" dataKey="events" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
