import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { CommandList, Command } from "@/components/CommandList";

const distros = [
  {
    name: "Kali Linux",
    descPt: "A distribuição de pentesting mais popular. Mantida pela Offensive Security, inclui centenas de ferramentas de segurança pré-instaladas.",
    descEn: "The most popular pentesting distribution. Maintained by Offensive Security, includes hundreds of pre-installed security tools.",
    installPt: [
      "1. Descarregar a ISO em kali.org/get-kali",
      "2. Opção recomendada para iniciantes: VirtualBox ou VMware",
      "3. Importar a imagem OVA (mais fácil) ou instalar da ISO",
      "4. RAM mínima: 2GB (recomendado 4GB+)",
      "5. Espaço em disco: mínimo 20GB",
      "6. Login padrão: kali / kali",
      "7. Atualizar: sudo apt update && sudo apt upgrade",
    ],
    installEn: [
      "1. Download ISO from kali.org/get-kali",
      "2. Recommended for beginners: VirtualBox or VMware",
      "3. Import OVA image (easiest) or install from ISO",
      "4. Minimum RAM: 2GB (recommended 4GB+)",
      "5. Disk space: minimum 20GB",
      "6. Default login: kali / kali",
      "7. Update: sudo apt update && sudo apt upgrade",
    ],
    toolsPt: [
      "Nmap — Scanner de rede", "Wireshark — Análise de pacotes", "Burp Suite — Testes web",
      "Metasploit — Framework de exploits", "John the Ripper — Cracking de passwords",
      "Aircrack-ng — Testes WiFi", "SQLMap — SQL Injection automatizado",
      "Hydra — Brute force", "Nikto — Scanner web", "Gobuster — Enumeração de diretórios",
    ],
    toolsEn: [
      "Nmap — Network scanner", "Wireshark — Packet analysis", "Burp Suite — Web testing",
      "Metasploit — Exploit framework", "John the Ripper — Password cracking",
      "Aircrack-ng — WiFi testing", "SQLMap — Automated SQL Injection",
      "Hydra — Brute force", "Nikto — Web scanner", "Gobuster — Directory enumeration",
    ],
  },
  {
    name: "Parrot OS",
    descPt: "Distribuição focada em segurança, privacidade e desenvolvimento. Mais leve que o Kali, com interface mais moderna.",
    descEn: "Distribution focused on security, privacy and development. Lighter than Kali, with a more modern interface.",
    installPt: [
      "1. Descarregar em parrotsec.org",
      "2. Escolher edição: Security (pentesting) ou Home (uso diário)",
      "3. Instalar em VM (VirtualBox/VMware) ou dual-boot",
      "4. RAM mínima: 1GB (recomendado 2GB+)",
      "5. Espaço: mínimo 16GB",
      "6. Baseado em Debian — usa apt como gestor de pacotes",
      "7. AnonSurf incluído para anonimato na rede",
    ],
    installEn: [
      "1. Download from parrotsec.org",
      "2. Choose edition: Security (pentesting) or Home (daily use)",
      "3. Install on VM (VirtualBox/VMware) or dual-boot",
      "4. Minimum RAM: 1GB (recommended 2GB+)",
      "5. Space: minimum 16GB",
      "6. Debian-based — uses apt package manager",
      "7. AnonSurf included for network anonymity",
    ],
    toolsPt: [
      "Inclui a maioria das ferramentas do Kali", "AnonSurf — Anonimato via Tor",
      "Ambiente MATE (mais leve)", "Ferramentas de desenvolvimento integradas",
      "Edição Home para uso diário seguro",
    ],
    toolsEn: [
      "Includes most Kali tools", "AnonSurf — Anonymity via Tor",
      "MATE desktop (lighter)", "Integrated development tools",
      "Home edition for secure daily use",
    ],
  },
];

export default function KaliParrotPage() {
  const { t } = useLang();
  const [linuxCmds, setLinuxCmds] = useState<Command[]>([]);

  useEffect(() => {
    fetch("/commands/linux-cli.json")
      .then((r) => r.json())
      .then(setLinuxCmds);
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          Kali Linux & Parrot OS
        </h1>
        <p className="text-muted-foreground">
          {t("Distribuições Linux essenciais para cibersegurança.", "Essential Linux distributions for cybersecurity.")}
        </p>
      </div>

      <Tabs defaultValue="kali" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="kali">Kali Linux</TabsTrigger>
          <TabsTrigger value="parrot">Parrot OS</TabsTrigger>
          <TabsTrigger value="linux-cli">{t("Comandos Linux", "Linux Commands")}</TabsTrigger>
          <TabsTrigger value="quiz-kali">{t("Quiz Kali", "Kali Quiz")}</TabsTrigger>
          <TabsTrigger value="quiz-parrot">{t("Quiz Parrot", "Parrot Quiz")}</TabsTrigger>
        </TabsList>

        {distros.map((d) => (
          <TabsContent key={d.name} value={d.name === "Kali Linux" ? "kali" : "parrot"} className="space-y-6 mt-6">
            <div className="rounded-lg border border-border bg-card p-5">
              <h3 className="font-mono font-semibold text-primary text-lg mb-2">{d.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{t(d.descPt, d.descEn)}</p>

              <h4 className="font-mono text-xs text-cyber-blue font-semibold mb-2 uppercase tracking-wider">
                {t("Instalação", "Installation")}
              </h4>
              <div className="space-y-1.5 mb-6">
                {(t(d.installPt.join("||"), d.installEn.join("||"))).split("||").map((step, i) => (
                  <div key={i} className="text-sm text-muted-foreground bg-muted rounded px-3 py-1.5 font-mono">
                    {step}
                  </div>
                ))}
              </div>

              <h4 className="font-mono text-xs text-primary font-semibold mb-2 uppercase tracking-wider">
                {t("Ferramentas Principais", "Main Tools")}
              </h4>
              <div className="grid sm:grid-cols-2 gap-1.5">
                {(t(d.toolsPt.join("||"), d.toolsEn.join("||"))).split("||").map((tool, i) => (
                  <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary">›</span>{tool}
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        ))}

        <TabsContent value="linux-cli" className="space-y-6 mt-6">
          {linuxCmds.length > 0 && (
            <CommandList
              commands={linuxCmds}
              titlePt="100 Comandos Linux Essenciais"
              titleEn="100 Essential Linux Commands"
              showCount={50}
              pdfTitlePt="100 Comandos Linux — Guia Completo"
              pdfTitleEn="100 Linux Commands — Complete Guide"
            />
          )}
        </TabsContent>

        <TabsContent value="quiz-kali" className="space-y-6 mt-6">
          <QuizCard jsonPath="/quiz-data/kali-parrot.json" titlePt="Quiz Kali Linux (1000 Perguntas)" titleEn="Kali Linux Quiz (1000 Questions)" sessionSize={20} />
        </TabsContent>

        <TabsContent value="quiz-parrot" className="space-y-6 mt-6">
          <QuizCard jsonPath="/quiz-data/kali-parrot.json" titlePt="Quiz Parrot OS (1000 Perguntas)" titleEn="Parrot OS Quiz (1000 Questions)" sessionSize={20} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
