import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/**
 * Compact dynamic rows editor used by report forms (e.g. findings, controls).
 * Holds an array of objects with a fixed shape; the shell controls persistence.
 */
export interface RowField<T> {
  key: keyof T;
  label: string;
  placeholder?: string;
  width?: string;
}

interface Props<T extends Record<string, string>> {
  label: string;
  rows: T[];
  fields: RowField<T>[];
  empty: T;
  onChange: (rows: T[]) => void;
  addLabel?: string;
}

export function DynamicRows<T extends Record<string, string>>({
  label, rows, fields, empty, onChange, addLabel = "+",
}: Props<T>) {
  const update = (idx: number, k: keyof T, v: string) => {
    const next = rows.slice();
    next[idx] = { ...next[idx], [k]: v };
    onChange(next);
  };
  const add = () => onChange([...rows, { ...empty }]);
  const remove = (idx: number) => onChange(rows.filter((_, i) => i !== idx));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-xs">{label}</Label>
        <Button type="button" size="sm" variant="outline" onClick={add} className="h-7 text-xs">
          <Plus className="h-3 w-3 mr-1" />{addLabel}
        </Button>
      </div>
      {rows.length === 0 ? (
        <p className="text-[11px] text-muted-foreground italic">— vazio —</p>
      ) : (
        <div className="space-y-2">
          {rows.map((row, idx) => (
            <div key={idx} className="grid gap-1.5 items-end p-2 rounded-md border border-border/60 bg-muted/30"
                 style={{ gridTemplateColumns: `${fields.map((f) => f.width || "1fr").join(" ")} auto` }}>
              {fields.map((f) => (
                <div key={String(f.key)}>
                  {idx === 0 && <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">{f.label}</Label>}
                  <Input
                    value={row[f.key] ?? ""}
                    onChange={(e) => update(idx, f.key, e.target.value)}
                    placeholder={f.placeholder}
                    className="h-8 text-xs"
                  />
                </div>
              ))}
              <Button type="button" size="icon" variant="ghost" onClick={() => remove(idx)} className="h-8 w-8 text-destructive">
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
