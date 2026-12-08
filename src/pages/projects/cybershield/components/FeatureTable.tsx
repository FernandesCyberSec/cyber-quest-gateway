import { FEATURES } from "../data";
export function FeatureTable() {
  return <section aria-labelledby="cs-features" className="space-y-3">
    <h2 id="cs-features" className="text-lg font-semibold">O que faz</h2>
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm"><thead className="bg-secondary text-left"><tr>{["Capacidade", "Linux", "Windows"].map(x => <th key={x} scope="col" className="p-3">{x}</th>)}</tr></thead><tbody>
        {FEATURES.map(f => <tr key={f.area} className="border-t border-border"><th scope="row" className="p-3 text-left font-medium">{f.area}</th><td className="p-3 min-w-[200px] text-muted-foreground">{f.linux}</td><td className="p-3 min-w-[200px] text-muted-foreground">{f.windows}</td></tr>)}
      </tbody></table>
    </div>
    <h3 className="font-semibold">O que NÃO inclui</h3>
    <p className="text-sm text-muted-foreground">Não faz aquisição completa de RAM nem imagem de disco e não garante uma cadeia de custódia com valor legal. Para aquisição especializada, considera AVML/LiME, gcore, ProcDump e WinPmem; usa ferramentas próprias para imagem de disco e procedimentos forenses validados.</p>
  </section>;
}
