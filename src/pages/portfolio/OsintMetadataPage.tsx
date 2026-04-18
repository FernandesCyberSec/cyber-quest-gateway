import { useState } from "react";
import { FileSearch, Image as ImageIcon, MapPin, Loader2 } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { useLang } from "@/contexts/LanguageContext";

type Meta = Record<string, string | number>;

function dmsToDeg(values: number[], ref: string): number {
  const [d, m, s] = values;
  let deg = d + m / 60 + s / 3600;
  if (ref === "S" || ref === "W") deg = -deg;
  return deg;
}

async function readJpegExif(file: File): Promise<{ meta: Meta; gps?: { lat: number; lon: number } }> {
  const buf = await file.arrayBuffer();
  const view = new DataView(buf);
  const meta: Meta = {
    [`File name`]: file.name,
    [`File size`]: `${(file.size / 1024).toFixed(1)} KB`,
    [`MIME type`]: file.type || "image/jpeg",
  };
  if (view.getUint16(0) !== 0xffd8) return { meta };
  let offset = 2;
  while (offset < view.byteLength) {
    const marker = view.getUint16(offset); offset += 2;
    if (marker === 0xffe1) {
      const size = view.getUint16(offset); offset += 2;
      const start = offset;
      const head = String.fromCharCode(view.getUint8(start), view.getUint8(start + 1), view.getUint8(start + 2), view.getUint8(start + 3));
      if (head !== "Exif") return { meta };
      const tiff = start + 6;
      const little = view.getUint16(tiff) === 0x4949;
      const get16 = (o: number) => view.getUint16(o, little);
      const get32 = (o: number) => view.getUint32(o, little);
      const ifd0 = tiff + get32(tiff + 4);
      const tags: Record<number, string> = {
        0x010f: "Make", 0x0110: "Model", 0x0131: "Software", 0x0132: "DateTime",
        0x9003: "DateTimeOriginal", 0x8827: "ISO", 0x920a: "FocalLength",
      };
      const count = get16(ifd0);
      let gpsIfd = 0;
      for (let i = 0; i < count; i++) {
        const entry = ifd0 + 2 + i * 12;
        const tag = get16(entry);
        const type = get16(entry + 2);
        const num = get32(entry + 4);
        const valOff = get32(entry + 8);
        if (tag === 0x8825) gpsIfd = tiff + valOff;
        if (tags[tag]) {
          if (type === 2) {
            const o = num <= 4 ? entry + 8 : tiff + valOff;
            let s = ""; for (let j = 0; j < num - 1; j++) s += String.fromCharCode(view.getUint8(o + j));
            meta[tags[tag]] = s;
          } else if (type === 3) {
            meta[tags[tag]] = get16(entry + 8);
          }
        }
      }
      let gps: { lat: number; lon: number } | undefined;
      if (gpsIfd) {
        const gcount = get16(gpsIfd);
        let latRef = "N", lonRef = "E";
        let latVals: number[] = [], lonVals: number[] = [];
        for (let i = 0; i < gcount; i++) {
          const entry = gpsIfd + 2 + i * 12;
          const tag = get16(entry);
          const valOff = get32(entry + 8);
          if (tag === 1) latRef = String.fromCharCode(view.getUint8(entry + 8));
          if (tag === 3) lonRef = String.fromCharCode(view.getUint8(entry + 8));
          if (tag === 2 || tag === 4) {
            const arr: number[] = [];
            for (let k = 0; k < 3; k++) {
              const o = tiff + valOff + k * 8;
              arr.push(get32(o) / get32(o + 4));
            }
            if (tag === 2) latVals = arr; else lonVals = arr;
          }
        }
        if (latVals.length && lonVals.length) {
          gps = { lat: dmsToDeg(latVals, latRef), lon: dmsToDeg(lonVals, lonRef) };
          meta["GPS"] = `${gps.lat.toFixed(6)}, ${gps.lon.toFixed(6)}`;
        }
      }
      return { meta, gps };
    } else if ((marker & 0xff00) !== 0xff00) {
      break;
    } else {
      const size = view.getUint16(offset); offset += size;
    }
  }
  return { meta };
}

export default function OsintMetadataPage() {
  const { t } = useLang();
  const [meta, setMeta] = useState<Meta | null>(null);
  const [gps, setGps] = useState<{ lat: number; lon: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    setLoading(true); setError(null); setMeta(null); setGps(null);
    try {
      if (f.size > 15 * 1024 * 1024) throw new Error("File too large (max 15 MB)");
      const r = await readJpegExif(f);
      setMeta(r.meta); setGps(r.gps ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "parse failed");
    } finally { setLoading(false); }
  };

  return (
    <PortfolioShell>
      <PageHeader toolKey="osint-metadata-portfolio"
        eyebrow="OSINT"
        title={t("Análise de Metadados", "Metadata Analysis")}
        description={t(
          "Parser EXIF local (JPEG) — extrai câmara, software, datas e coordenadas GPS. Nada é enviado para o servidor.",
          "Local EXIF parser (JPEG) — extracts camera, software, dates and GPS. Nothing is uploaded to the server.",
        )}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title={t("Carregar imagem", "Upload image")} icon={<ImageIcon className="h-4 w-4" />}>
          <label className="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border/70 bg-background/50 p-8 text-center cursor-pointer hover:border-primary/60 transition">
            <FileSearch className="h-8 w-8 text-primary" aria-hidden="true" />
            <span className="text-sm text-foreground">
              {t("Escolhe um JPEG", "Pick a JPEG")}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {t("Processado 100% no browser", "100% processed in your browser")}
            </span>
            <input type="file" accept="image/jpeg" onChange={onFile} className="sr-only" />
          </label>
          {loading && <p className="mt-3 text-sm flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />{t("A analisar…", "Parsing…")}</p>}
          {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
        </Panel>

        <Panel title="EXIF" icon={<MapPin className="h-4 w-4" />} accent="accent">
          {!meta ? (
            <p className="text-sm text-muted-foreground">{t("Sem dados ainda.", "No data yet.")}</p>
          ) : (
            <>
              <dl className="grid grid-cols-[140px_1fr] gap-x-3 gap-y-1.5 text-sm font-mono">
                {Object.entries(meta).map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="text-muted-foreground text-[11px] uppercase tracking-wider">{k}</dt>
                    <dd className="text-foreground break-all">{String(v)}</dd>
                  </div>
                ))}
              </dl>
              {gps && (
                <a
                  href={`https://www.openstreetmap.org/?mlat=${gps.lat}&mlon=${gps.lon}#map=15/${gps.lat}/${gps.lon}`}
                  target="_blank" rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  <MapPin className="h-4 w-4" /> {t("Abrir no OpenStreetMap", "Open on OpenStreetMap")}
                </a>
              )}
            </>
          )}
        </Panel>
      </div>
    </PortfolioShell>
  );
}
