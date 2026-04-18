import { memo } from "react";

/**
 * 5x5 risk heat map (probability × impact). Pure SVG/CSS — no recharts needed.
 * Colors: low=green, med=yellow, high=orange, crit=red.
 */
const SIZE = 5;
const CELLS = Array.from({ length: SIZE }, (_, p) =>
  Array.from({ length: SIZE }, (_, i) => p * (i + 1)),
);

function color(score: number): string {
  if (score >= 16) return "hsl(var(--destructive))";
  if (score >= 9) return "hsl(24 95% 53%)";
  if (score >= 4) return "hsl(48 96% 53%)";
  return "hsl(var(--accent))";
}

function RiskHeatmap({ compact = false }: { compact?: boolean }) {
  const cell = compact ? 14 : 28;
  const gap = compact ? 1 : 2;
  return (
    <div className="h-full w-full flex items-center justify-center">
      <div className="grid" style={{ gridTemplateColumns: `repeat(${SIZE}, ${cell}px)`, gap }}>
        {CELLS.flatMap((row, ri) =>
          row.map((score, ci) => (
            <div
              key={`${ri}-${ci}`}
              className="rounded-sm"
              style={{
                width: cell,
                height: cell,
                background: color((ri + 1) * (ci + 1)),
                opacity: 0.85,
              }}
              aria-label={`P${ri + 1} I${ci + 1} score ${(ri + 1) * (ci + 1)}`}
            />
          )),
        )}
      </div>
    </div>
  );
}

export default memo(RiskHeatmap);
