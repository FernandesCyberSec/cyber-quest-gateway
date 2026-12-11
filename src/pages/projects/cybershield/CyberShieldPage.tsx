import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { StudyController } from "@/pages/itsm-center/components/StudyController";
import { ProjectHero } from "./components/ProjectHero";
import { FeatureTable } from "./components/FeatureTable";
import { ScreenshotGallery } from "./components/ScreenshotGallery";
import { DetectionFlow } from "./components/DetectionFlow";
import { RuleExplorer } from "./components/RuleExplorer";
import { DetectionSimulator } from "./components/DetectionSimulator";
import { InstallGuide } from "./components/InstallGuide";
import { REPO, NORMS, CS_QUIZ, CS_FLASHCARDS } from "./data";

export default function CyberShieldPage() {
  return <article className="max-w-6xl mx-auto space-y-8 min-w-0 [&_h1]:tracking-normal [&_h2]:tracking-normal [&_h3]:tracking-normal">
    <ProjectHero />
    <nav aria-label="Secções CyberShield" className="flex flex-wrap gap-2">{[["cs-gallery", "Capturas"], ["cs-rules", "Regras"], ["cs-sim", "Simulador"], ["instalar", "Instalação"], ["estudo", "Quiz e flashcards"]].map(([id, label]) => <Button asChild key={id} variant="outline" size="sm"><a href={`#${id}`}>{label}</a></Button>)}</nav>
    <section className="space-y-3"><h2 className="text-lg font-semibold">Porque existe</h2>
      <p className="text-sm text-muted-foreground leading-relaxed">Um projeto de aprendizagem para perceber como funcionam as ferramentas de um SOC e de uma equipa DFIR: recolha de registos, regras de deteção, Sigma, SIEM, triagem de alertas, contenção, evidências e simulação de ataques. O trabalho diário inclui afinar regras ruidosas, separar falsos positivos e documentar limitações.</p>
      <p className="text-sm text-muted-foreground">Não é uma aplicação web. O código Python, o daemon systemd e a consola Tkinter correm em Linux; PowerShell e a consola WPF correm em Windows. Este site apresenta o projeto, mas não instala nem executa o toolkit.</p>
    </section>
    <ScreenshotGallery /><FeatureTable /><DetectionFlow /><RuleExplorer /><DetectionSimulator />
    <section aria-labelledby="cs-wazuh" className="space-y-3"><h2 id="cs-wazuh" className="text-lg font-semibold">Integração SIEM com Wazuh</h2>
      <p className="text-sm text-muted-foreground">Regras Wazuh geradas a partir das mesmas regras Sigma, níveis 8–13 e técnica MITRE em cada alerta. O guia atual do GitHub documenta a integração com Wazuh 4.14 e a validação com wazuh-logtest. Consulta esse guia para os IDs e configurações atuais.</p>
      <div className="flex flex-wrap gap-2"><Button asChild variant="outline"><a href={`${REPO}/tree/main/integrations/wazuh`} target="_blank" rel="noreferrer">Guia no GitHub</a></Button><Button asChild variant="outline"><Link to="/wazuh">Estudar Wazuh</Link></Button></div>
    </section>
    <InstallGuide />
    <section className="space-y-3"><h2 className="text-lg font-semibold">Normas e referências</h2><dl className="grid gap-4 sm:grid-cols-2">{NORMS.map(n => <div key={n.name}><dt className="font-medium text-sm">{n.name}</dt><dd className="text-sm text-muted-foreground">{n.desc}</dd></div>)}</dl></section>
    <section id="estudo" aria-labelledby="cs-study" className="scroll-mt-20 space-y-4"><h2 id="cs-study" className="text-lg font-semibold">Estudo — CyberShield DFIR</h2><StudyController toolKey="cybershield-dfir" toolName="CyberShield DFIR" flashcards={CS_FLASHCARDS} quizQuestions={CS_QUIZ} /></section>
    <section className="space-y-3 border-t border-border pt-6"><h2 className="text-lg font-semibold">Transparência</h2><p className="text-sm text-muted-foreground">O projeto foi construído com ajuda substancial de Claude, da Anthropic, como ferramenta de aprendizagem. O autor definiu a ideia, o fluxo de triagem original (v1–v4.0) e as decisões, testou e publicou o projeto. O repositório inclui testes automáticos e CI para verificar o código e as regras; isso não garante ausência de falhas.</p>
      <h3 className="font-semibold">Aviso legal</h3><p className="text-sm text-muted-foreground">Apenas para uso educativo e em laboratório, em sistemas próprios ou com autorização. Fornecido “tal como está”; os relatórios são modelos e não constituem prova legal. O toolkit corre localmente, sem telemetria. O simulador não envia linhas de registo e o progresso de estudo fica apenas neste navegador. As regras públicas são carregadas do GitHub; as capturas de ecrã foram fornecidas pelo autor do projeto.</p>
    </section>
    <footer className="flex flex-wrap gap-3 border-t border-border py-5 text-sm text-muted-foreground"><span>Autor João Fernandes</span><span>Licença MIT</span>{[["", "Repositório"], ["/blob/main/CHANGELOG.md", "CHANGELOG"], ["/blob/main/SECURITY.md", "SECURITY.md"]].map(([path, label]) => <a key={label} className="text-primary underline" href={`${REPO}${path}`} target="_blank" rel="noreferrer">{label}</a>)}</footer>
  </article>;
}
