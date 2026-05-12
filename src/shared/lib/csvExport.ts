/**
 * Lightweight CSV serializer + download helper.
 * No dependencies. Handles quoting/commas/newlines.
 */

function csvEscape(v: unknown): string {
  const s = v === null || v === undefined ? "" : String(v);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function rowsToCsv(headers: string[], rows: Array<Array<unknown>>): string {
  const head = headers.map(csvEscape).join(",");
  const body = rows.map((r) => r.map(csvEscape).join(",")).join("\n");
  return body ? `${head}\n${body}` : head;
}

export function downloadCsv(filename: string, csv: string): void {
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Serialize a generic flat record + named tables to a single CSV with section headers. */
export function recordAndTablesToCsv(
  meta: Record<string, string>,
  tables: Array<{ name: string; headers: string[]; rows: string[][] }>,
): string {
  const parts: string[] = [];
  parts.push(rowsToCsv(["Field", "Value"], Object.entries(meta)));
  for (const t of tables) {
    parts.push("");
    parts.push(csvEscape(`# ${t.name}`));
    parts.push(rowsToCsv(t.headers, t.rows));
  }
  return parts.join("\n");
}
