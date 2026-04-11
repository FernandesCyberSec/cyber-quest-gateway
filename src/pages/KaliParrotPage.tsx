import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { CommandList, Command } from "@/components/CommandList";
import { ConfigPdfButton } from "@/components/ConfigPdfButton";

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
    configSections: [
      { titlePt: "Configuração Inicial", titleEn: "Initial Setup", items: [
        { pt: "Alterar password padrão: passwd", en: "Change default password: passwd" },
        { pt: "Atualizar sistema: sudo apt update && sudo apt full-upgrade -y", en: "Update system: sudo apt update && sudo apt full-upgrade -y" },
        { pt: "Instalar guest additions (VM): sudo apt install virtualbox-guest-x11", en: "Install guest additions (VM): sudo apt install virtualbox-guest-x11" },
        { pt: "Configurar teclado PT: sudo dpkg-reconfigure keyboard-configuration", en: "Configure keyboard: sudo dpkg-reconfigure keyboard-configuration" },
      ]},
      { titlePt: "Configuração de Rede", titleEn: "Network Configuration", items: [
        { pt: "Verificar interfaces: ip a", en: "Check interfaces: ip a" },
        { pt: "Modo monitor WiFi: sudo airmon-ng start wlan0", en: "WiFi monitor mode: sudo airmon-ng start wlan0" },
        { pt: "Configurar IP estático: sudo nano /etc/network/interfaces", en: "Configure static IP: sudo nano /etc/network/interfaces" },
        { pt: "VPN: sudo openvpn --config ficheiro.ovpn", en: "VPN: sudo openvpn --config file.ovpn" },
      ]},
      { titlePt: "Gestão de Ferramentas", titleEn: "Tool Management", items: [
        { pt: "Listar categorias: apt list --installed | grep kali-tools", en: "List categories: apt list --installed | grep kali-tools" },
        { pt: "Instalar tudo: sudo apt install kali-linux-everything", en: "Install everything: sudo apt install kali-linux-everything" },
        { pt: "Metapackages: kali-tools-web, kali-tools-wireless, kali-tools-forensics", en: "Metapackages: kali-tools-web, kali-tools-wireless, kali-tools-forensics" },
        { pt: "Atualizar Metasploit: sudo msfupdate", en: "Update Metasploit: sudo msfupdate" },
      ]},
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
    configSections: [
      { titlePt: "Configuração Inicial", titleEn: "Initial Setup", items: [
        { pt: "Atualizar sistema: sudo parrot-upgrade", en: "Update system: sudo parrot-upgrade" },
        { pt: "Configurar repositórios: /etc/apt/sources.list.d/parrot.list", en: "Configure repos: /etc/apt/sources.list.d/parrot.list" },
        { pt: "Instalar guest additions (VM): sudo apt install virtualbox-guest-utils", en: "Install guest additions (VM): sudo apt install virtualbox-guest-utils" },
      ]},
      { titlePt: "AnonSurf e Privacidade", titleEn: "AnonSurf & Privacy", items: [
        { pt: "Iniciar AnonSurf: sudo anonsurf start", en: "Start AnonSurf: sudo anonsurf start" },
        { pt: "Parar AnonSurf: sudo anonsurf stop", en: "Stop AnonSurf: sudo anonsurf stop" },
        { pt: "Verificar IP: sudo anonsurf myip", en: "Check IP: sudo anonsurf myip" },
        { pt: "Mudar identidade Tor: sudo anonsurf change", en: "Change Tor identity: sudo anonsurf change" },
      ]},
      { titlePt: "Gestão de Ferramentas", titleEn: "Tool Management", items: [
        { pt: "Instalar ferramentas: sudo apt install parrot-tools-full", en: "Install tools: sudo apt install parrot-tools-full" },
        { pt: "Ferramentas web: sudo apt install parrot-tools-web", en: "Web tools: sudo apt install parrot-tools-web" },
        { pt: "Ferramentas wireless: sudo apt install parrot-tools-wireless", en: "Wireless tools: sudo apt install parrot-tools-wireless" },
      ]},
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
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        {distros.map((d) => (
          <TabsContent key={d.name} value={d.name === "Kali Linux" ? "kali" : "parrot"} className="space-y-6 mt-6">
            <div className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-mono font-semibold text-primary text-lg">{d.name}</h3>
                {linuxCmds.length > 0 && (
                  <ConfigPdfButton data={{
                    toolName: d.name,
                    configSections: d.configSections,
                    commands: linuxCmds,
                  }} />
                )}
              </div>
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
              <div className="grid sm:grid-cols-2 gap-1.5 mb-6">
                {(t(d.toolsPt.join("||"), d.toolsEn.join("||"))).split("||").map((tool, i) => (
                  <div key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary">›</span>{tool}
                  </div>
                ))}
              </div>

              <h4 className="font-mono text-xs text-cyber-blue font-semibold mb-2 uppercase tracking-wider">
                {t("Configuração Detalhada", "Detailed Configuration")}
              </h4>
              {d.configSections.map((section, si) => (
                <div key={si} className="mb-3">
                  <h5 className="text-sm font-semibold text-foreground mb-1">{t(section.titlePt, section.titleEn)}</h5>
                  <ul className="space-y-1">
                    {section.items.map((item, ii) => (
                      <li key={ii} className="text-xs text-muted-foreground bg-muted rounded px-3 py-1.5 font-mono">{t(item.pt, item.en)}</li>
                    ))}
                  </ul>
                </div>
              ))}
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

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck jsonPath="/flashcard-data/kali-parrot.json" titlePt="Flashcards — Kali & Parrot (1000)" titleEn="Flashcards — Kali & Parrot (1000)" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
