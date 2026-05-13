import { ReactNode, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { ChevronRight, FileText, Settings, BookOpen } from "lucide-react";
import type { ZabbixIntegration } from "./zabbixIntegrationFilters";

interface Props {
  item: ZabbixIntegration;
  trigger: ReactNode;
  /** Initial tab to focus when the dialog opens. */
  defaultTab?: "summary" | "linux" | "windows";
}

/**
 * Single dialog per integration with tabbed navigation:
 *   Resumo · Linux · Windows · Exemplo
 * The listing in the integrations menu only renders the trigger.
 */
export function IntegrationDetailDialog({ item, trigger, defaultTab = "summary" }: Props) {
  const { t, pick, pickAny } = useLang();
  const [tab, setTab] = useState<string>(defaultTab);

  const slug = item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const linuxExample = `# Linux (bash) — exemplo de integração com ${item.name}
# 1) Variáveis de ambiente (use um secret manager em produção)
export INTEG_URL="https://api.example.com/${slug}/notify"
export INTEG_TOKEN="<token-com-privilegio-minimo>"

# 2) Webhook do Zabbix/Grafana — Media type / Contact point (Script JS)
var req = new HttpRequest();
req.addHeader('Authorization: Bearer ' + '{$INTEG_TOKEN}');
req.addHeader('Content-Type: application/json');
var body = JSON.stringify({
  source:   'zabbix',
  host:     '{HOST.NAME}',
  trigger:  '{TRIGGER.NAME}',
  severity: '{TRIGGER.SEVERITY}',
  status:   '{TRIGGER.STATUS}'
});
var resp = req.post('{$INTEG_URL}', body);
return JSON.stringify({ http: req.getStatus(), body: resp });

# 3) Teste rápido (curl)
curl -sS -X POST \\
  -H "Authorization: Bearer $INTEG_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"source":"zabbix","trigger":"TEST","host":"lab-linux01"}' \\
  "$INTEG_URL"

# 4) Validação de logs
sudo journalctl -u zabbix-server -n 50 --no-pager | grep -i ${slug}`;

  const windowsExample = `# Windows (PowerShell) — exemplo de integração com ${item.name}
# 1) Variáveis (use Windows Credential Manager / DPAPI em produção)
$env:INTEG_URL   = "https://api.example.com/${slug}/notify"
$env:INTEG_TOKEN = "<token-com-privilegio-minimo>"

# 2) Webhook do Zabbix/Grafana — Media type / Contact point (Script JS)
var req = new HttpRequest();
req.addHeader('Authorization: Bearer ' + '{$INTEG_TOKEN}');
req.addHeader('Content-Type: application/json');
var body = JSON.stringify({
  source:   'zabbix',
  host:     '{HOST.NAME}',
  trigger:  '{TRIGGER.NAME}',
  severity: '{TRIGGER.SEVERITY}',
  status:   '{TRIGGER.STATUS}'
});
var resp = req.post('{$INTEG_URL}', body);
return JSON.stringify({ http: req.getStatus(), body: resp });

# 3) Teste rápido (PowerShell)
$headers = @{ Authorization = "Bearer $env:INTEG_TOKEN"; "Content-Type" = "application/json" }
$body    = @{ source = "zabbix"; trigger = "TEST"; host = "lab-win01" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri $env:INTEG_URL -Headers $headers -Body $body

# 4) Validação de logs (Event Viewer)
Get-WinEvent -LogName Application -MaxEvents 50 |
  Where-Object { $_.Message -match "${slug}" } |
  Format-Table TimeCreated, Id, Message -AutoSize`;

  const linuxSteps = pickAny<readonly string[]>(item.linuxPt, item.linuxEn);
  const windowsSteps = pickAny<readonly string[]>(item.windowsPt, item.windowsEn);

  return (
    <Dialog onOpenChange={(open) => { if (open) setTab(defaultTab); }}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[88vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-secondary text-foreground/70">{item.category}</span>
            <span>{item.name}</span>
          </DialogTitle>
          <DialogDescription>{pick(item.descPt, item.descEn)}</DialogDescription>
        </DialogHeader>

        <Tabs value={tab} onValueChange={setTab} className="mt-3">
          <TabsList className="bg-secondary flex-wrap h-auto">
            <TabsTrigger value="summary"><BookOpen className="h-3.5 w-3.5 mr-1.5" />{t("Resumo", "Summary")}</TabsTrigger>
            <TabsTrigger value="linux"><Settings className="h-3.5 w-3.5 mr-1.5" />Linux</TabsTrigger>
            <TabsTrigger value="windows"><Settings className="h-3.5 w-3.5 mr-1.5" />Windows</TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="mt-4 space-y-3">
            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">{t("Para que serve", "Purpose")}</h4>
              <p className="text-xs text-foreground/85 leading-relaxed">
                {t(
                  `Liga o Zabbix a ${item.name} (${item.category}) para automatizar notificações, partilhar contexto operacional e correlacionar eventos com a stack já existente. Reduz o tempo médio de resposta (MTTR) ao colocar o alerta no canal/ferramenta onde a equipa já trabalha.`,
                  `Connects Zabbix to ${item.name} (${item.category}) to automate notifications, share operational context and correlate events with the existing stack. Reduces mean time to respond (MTTR) by delivering alerts on the channel/tool the team already uses.`
                )}
              </p>
            </section>
            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">{t("Próximos passos", "Next steps")}</h4>
              <div className="grid sm:grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="justify-start gap-1.5" onClick={() => setTab("linux")}>
                  <ChevronRight className="h-3.5 w-3.5" />{t("Configurar em Linux", "Configure on Linux")}
                </Button>
                <Button variant="outline" size="sm" className="justify-start gap-1.5" onClick={() => setTab("windows")}>
                  <ChevronRight className="h-3.5 w-3.5" />{t("Configurar em Windows", "Configure on Windows")}
                </Button>
              </div>
            </section>
            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">{t("Pré-requisitos", "Prerequisites")}</h4>
              <ul className="list-disc pl-5 text-xs text-foreground/85 space-y-0.5">
                <li>{t(`Conta/credencial em ${item.name} com privilégio mínimo (apenas envio/escrita).`, `Account/credential in ${item.name} with least privilege (write/send only).`)}</li>
                <li>{t("Macros globais Zabbix configuradas: {$INTEG_URL}, {$INTEG_TOKEN}.", "Zabbix Global Macros configured: {$INTEG_URL}, {$INTEG_TOKEN}.")}</li>
                <li>{t("Saída HTTPS permitida do Zabbix Server/Proxy para o endpoint da integração.", "Outbound HTTPS allowed from Zabbix Server/Proxy to the integration endpoint.")}</li>
              </ul>
            </section>
          </TabsContent>

          <TabsContent value="linux" className="mt-4 space-y-4">
            <StepList
              title={t("Linux — passo a passo", "Linux — step by step")}
              steps={linuxSteps}
              nextLabel={t("Ir para Windows", "Go to Windows")}
              onNext={() => setTab("windows")}
            />
            <ExampleBlock
              title={t("Exemplo (Linux / bash)", "Example (Linux / bash)")}
              code={linuxExample}
              vendor={item.name}
              t={t}
            />
          </TabsContent>

          <TabsContent value="windows" className="mt-4 space-y-4">
            <StepList
              title={t("Windows — passo a passo", "Windows — step by step")}
              steps={windowsSteps}
              nextLabel={t("Voltar ao resumo", "Back to summary")}
              onNext={() => setTab("summary")}
            />
            <ExampleBlock
              title={t("Exemplo (Windows / PowerShell)", "Example (Windows / PowerShell)")}
              code={windowsExample}
              vendor={item.name}
              t={t}
            />
          </TabsContent>
        </Tabs>

        <p className="mt-4 text-[11px] text-muted-foreground">{t("Conteúdo educativo. Consulte sempre a documentação oficial do fabricante antes de aplicar em produção.", "Educational content. Always consult the vendor's official documentation before applying in production.")}</p>
      </DialogContent>
    </Dialog>
  );
}

function StepList({
  title,
  steps,
  nextLabel,
  onNext,
}: {
  title: string;
  steps: readonly string[];
  nextLabel: string;
  onNext: () => void;
}) {
  return (
    <section className="space-y-3">
      <h4 className="text-sm font-semibold text-foreground">{title}</h4>
      <ol className="space-y-2">
        {steps.map((s, j) => (
          <li
            key={j}
            id={`step-${j + 1}`}
            className="flex gap-2.5 rounded-md border border-border/40 bg-background/40 px-3 py-2"
          >
            <span className="shrink-0 w-6 h-6 rounded-full bg-primary/15 text-primary text-[11px] font-semibold flex items-center justify-center">
              {j + 1}
            </span>
            <span className="text-xs text-foreground/85 leading-relaxed">{s}</span>
          </li>
        ))}
      </ol>
      <div className="flex justify-end">
        <Button variant="outline" size="sm" className="gap-1.5" onClick={onNext}>
          {nextLabel}
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </section>
  );
}

function ExampleBlock({
  title,
  code,
  vendor,
  t,
}: {
  title: string;
  code: string;
  vendor: string;
  t: (pt: string, en: string) => string;
}) {
  return (
    <section className="space-y-2">
      <h4 className="text-sm font-semibold text-foreground flex items-center gap-1.5">
        <FileText className="h-3.5 w-3.5" />
        {title}
      </h4>
      <pre className="text-[11px] bg-muted/40 border border-border/40 rounded-md p-3 overflow-x-auto"><code>{code}</code></pre>
      <p className="text-[11px] text-muted-foreground">
        {t("Exemplo educativo. Adapte campos e autenticação à API oficial de ", "Educational example. Adapt fields and authentication to the official API of ")}
        {vendor}.
      </p>
    </section>
  );
}
