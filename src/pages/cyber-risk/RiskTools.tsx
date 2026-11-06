import { useState } from "react";
import { Plus, Trash2, RotateCcw, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { downloadCsv, rowsToCsv } from "@/shared/lib/csvExport";
import { calculateAle, riskScore, riskLevel, riskActions, riskClasses } from "./riskMath";
import { exampleRows, strategies, type RiskRow } from "./riskManagement";
export function RiskBadge({p, i}:{p:number; i:number}) {
  const score = riskScore(p,i); const level = riskLevel(score);
  return <span className={`inline-flex whitespace-nowrap rounded-md border px-2 py-1 text-xs font-semibold ${riskClasses[level]}`}>{score} · {level}</span>;
}
export function RiskMatrix() {
  const [p,setP] = useState(3); const [i,setI] = useState(4); const score = riskScore(p,i); const level = riskLevel(score);
  return <div className="grid gap-6 md:grid-cols-2">
    <div className="space-y-5">
      <div><Label htmlFor="probability">Probabilidade (Likelihood): {p}/5</Label><Slider id="probability" aria-label="Probabilidade" min={1} max={5} step={1} value={[p]} onValueChange={v=>setP(v[0])} className="mt-3"/><p className="mt-2 text-xs text-muted-foreground">1 Rara · 2 Improvável · 3 Possível · 4 Provável · 5 Quase certa</p></div>
      <div><Label htmlFor="impact">Impacto (Impact): {i}/5</Label><Slider id="impact" aria-label="Impacto" min={1} max={5} step={1} value={[i]} onValueChange={v=>setI(v[0])} className="mt-3"/><p className="mt-2 text-xs text-muted-foreground">1 Insignificante · 2 Menor · 3 Moderado · 4 Grave · 5 Muito grave</p></div>
      <div aria-live="polite" className="space-y-3"><RiskBadge p={p} i={i}/><p className="text-sm text-muted-foreground">{p} × {i} = {score}. {riskActions[level]}</p></div>
      <p className="text-xs text-muted-foreground">Escala didática: baixo 1–4, médio 5–9, alto 10–16, crítico 20–25. Os valores 17–19 não são produtos possíveis nesta matriz. Ajustar critérios ao contexto da organização.</p>
    </div>
    <div className="min-w-0"><div className="mb-2 text-xs text-muted-foreground">Probabilidade ↑ · Impacto →</div><div className="grid grid-cols-[24px_repeat(5,minmax(0,1fr))] gap-1.5" role="group" aria-label="Matriz de risco 5 por 5">
      {[5,4,3,2,1].map(prob=><div key={prob} className="contents"><span className="self-center text-xs text-muted-foreground">{prob}</span>{[1,2,3,4,5].map(imp=><Button key={imp} variant="outline" onClick={()=>{setP(prob);setI(imp)}} aria-label={`Probabilidade ${prob}, impacto ${imp}, risco ${prob*imp}`} aria-pressed={p===prob&&i===imp} className={`aspect-square h-auto min-h-10 p-0 font-mono ${riskClasses[riskLevel(prob*imp)]} hover:bg-secondary hover:text-foreground ${p===prob&&i===imp ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : ""}`}>{prob*imp}</Button>)}</div>)}
      <span/>{[1,2,3,4,5].map(n=><span key={n} className="text-center text-xs text-muted-foreground">{n}</span>)}
    </div></div>
  </div>;
}
export function AleCalculator() {
  const [values,setValues] = useState(["100000","40","0.5"]);
  let result: ReturnType<typeof calculateAle> | undefined; let error = "";
  try { if(values.some(v=>v.trim()==="")) throw new Error("Preenche os três valores."); result=calculateAle(...values.map(Number) as [number,number,number]); } catch(e) {error=e instanceof Error?e.message:"Valores inválidos.";}
  const money = (n:number)=>new Intl.NumberFormat("pt-PT",{style:"currency",currency:"EUR",maximumFractionDigits:2}).format(n);
  return <div className="space-y-4"><div className="grid gap-4 sm:grid-cols-3">{["Valor do ativo (€)","Fator de exposição (%)","ARO — ocorrências/ano"].map((label,n)=><div key={label}><Label htmlFor={`ale-${n}`}>{label}</Label><Input id={`ale-${n}`} type="number" min={0} max={n===1?100:undefined} step="any" className="mt-2" value={values[n]} aria-invalid={!!error} aria-describedby={error?"ale-error":undefined} onChange={e=>setValues(v=>v.map((x,index)=>index===n?e.target.value:x))}/></div>)}</div>
  {error?<p id="ale-error" role="alert" className="text-sm text-destructive">{error}</p>:result&&<div aria-live="polite" className="border-l-2 border-primary pl-4 space-y-2"><p className="text-lg font-semibold">SLE: {money(result.sle)} · ALE: {money(result.ale)}/ano</p><p className="text-sm text-muted-foreground">SLE = {money(Number(values[0]))} × {values[1]}% = {money(result.sle)} por evento. ALE = SLE × {values[2]} ocorrências/ano = {money(result.ale)}/ano.</p><p className="text-xs text-muted-foreground">Perda anual esperada, não uma perda garantida. ARO pode ser inferior a 1; a exposição indica a fração de valor perdida em cada evento. Validar estimativas e incerteza antes de decisões financeiras.</p></div>}</div>;
}
function Choice({value,options,onChange,label}:{value:string;options:string[];onChange:(v:string)=>void;label:string}) {
  return <Select value={value} onValueChange={onChange}><SelectTrigger aria-label={label} className="min-w-24 w-auto"><SelectValue/></SelectTrigger><SelectContent>{options.map(o=><SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent></Select>;
}
const scales = ["1","2","3","4","5"];
const headers = ["ID","Risco","Ativo","Probabilidade","Impacto","Nível","Estratégia de tratamento","Controlo","Responsável","P residual","I residual","Risco residual","Estado"];
export function RiskRegister() {
  const [rows,setRows]=useState<RiskRow[]>(()=>exampleRows.map(r=>({...r})));
  const update = (id:string, patch:Partial<RiskRow>)=>setRows(rs=>rs.map(r=>r.id===id?{...r,...patch}:r));
  const exportCsv=()=>downloadCsv("cyber-risk-register", rowsToCsv(headers, rows.map(r=>[r.id,r.risk,r.asset,r.p,r.i,riskLevel(riskScore(r.p,r.i)),r.strategy,r.control,r.owner,r.residualP,r.residualI,`${riskScore(r.residualP,r.residualI)} · ${riskLevel(riskScore(r.residualP,r.residualI))}`,r.status].map(v=>typeof v==="string"&&/^[=+@\-\t\r\n]/.test(v)?`'${v}`:v))));
  return <div className="space-y-4"><div className="flex flex-wrap gap-2"><Button size="sm" onClick={()=>setRows(rs=>{let n=1;while(rs.some(r=>r.id===`R-${String(n).padStart(2,"0")}`))n++;return [...rs,{id:`R-${String(n).padStart(2,"0")}`,risk:"Novo risco",asset:"Ativo",p:1,i:1,strategy:"Mitigar / Reduzir",control:"",owner:"Equipa responsável",residualP:1,residualI:1,status:"Em análise"}]})}><Plus className="mr-2 h-4 w-4"/>Adicionar</Button><Button size="sm" variant="outline" onClick={()=>setRows(exampleRows.map(r=>({...r})))}><RotateCcw className="mr-2 h-4 w-4"/>Repor exemplos</Button><Button size="sm" variant="outline" onClick={exportCsv} disabled={!rows.length}><Download className="mr-2 h-4 w-4"/>Exportar CSV</Button></div>
  <div className="overflow-x-auto rounded-lg border border-border/60"><table className="w-full text-sm"><caption className="sr-only">Registo de riscos editável</caption><thead className="bg-secondary/40 text-left"><tr>{["ID","Risco","Ativo","P","I","Nível","Tratamento","Controlo","Responsável","P residual","I residual","Risco residual","Estado",""].map((h,n)=><th key={n} className="p-3 whitespace-nowrap font-medium">{h}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r.id} className="border-t border-border/50"><td className="p-2 font-mono">{r.id}</td>{(["risk","asset"] as const).map(field=><td key={field} className="p-2"><Input className="w-48" aria-label={`${r.id} ${field==="risk"?"Risco":"Ativo"}`} value={r[field]} onChange={e=>update(r.id,{[field]:e.target.value})}/></td>)}{(["p","i"] as const).map(field=><td key={field} className="p-2"><Choice label={`${r.id} ${field==="p"?"Probabilidade":"Impacto"}`} value={String(r[field])} options={scales} onChange={v=>update(r.id,{[field]:Number(v)})}/></td>)}<td className="p-2"><RiskBadge p={r.p} i={r.i}/></td><td className="p-2"><Choice label={`${r.id} Estratégia`} value={r.strategy} options={strategies.map(s=>s[0])} onChange={v=>update(r.id,{strategy:v})}/></td>{(["control","owner"] as const).map(field=><td key={field} className="p-2"><Input className="w-64" aria-label={`${r.id} ${field==="control"?"Controlo":"Responsável"}`} value={r[field]} onChange={e=>update(r.id,{[field]:e.target.value})}/></td>)}{(["residualP","residualI"] as const).map(field=><td key={field} className="p-2"><Choice label={`${r.id} ${field==="residualP"?"Probabilidade residual":"Impacto residual"}`} value={String(r[field])} options={scales} onChange={v=>update(r.id,{[field]:Number(v)})}/></td>)}<td className="p-2"><RiskBadge p={r.residualP} i={r.residualI}/></td><td className="p-2"><Choice label={`${r.id} Estado`} value={r.status} options={["Em análise","Em tratamento","Monitorização","Aceite","Encerrado"]} onChange={v=>update(r.id,{status:v})}/></td><td className="p-2"><Button variant="ghost" size="icon" aria-label={`Remover ${r.id}`} title={`Remover ${r.id}`} onClick={()=>setRows(rs=>rs.filter(x=>x.id!==r.id))}><Trash2 className="h-4 w-4"/></Button></td></tr>)}</tbody></table>{rows.length===0&&<p className="p-4 text-sm text-muted-foreground">Sem riscos no registo.</p>}</div>
  <p className="text-xs text-muted-foreground">Exemplo didático em memória nesta página: ao recarregar, regressam os exemplos. Usa funções/equipas em vez de nomes e não introduzas dados pessoais ou confidenciais. O risco residual deve resultar de evidência da eficácia dos controlos, não de uma redução automática.</p></div>;
}
