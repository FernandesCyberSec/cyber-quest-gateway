import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";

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
      "Nmap — Scanner de rede",
      "Wireshark — Análise de pacotes",
      "Burp Suite — Testes web",
      "Metasploit — Framework de exploits",
      "John the Ripper — Cracking de passwords",
      "Aircrack-ng — Testes WiFi",
      "SQLMap — SQL Injection automatizado",
      "Hydra — Brute force",
      "Nikto — Scanner web",
      "Gobuster — Enumeração de diretórios",
    ],
    toolsEn: [
      "Nmap — Network scanner",
      "Wireshark — Packet analysis",
      "Burp Suite — Web testing",
      "Metasploit — Exploit framework",
      "John the Ripper — Password cracking",
      "Aircrack-ng — WiFi testing",
      "SQLMap — Automated SQL Injection",
      "Hydra — Brute force",
      "Nikto — Web scanner",
      "Gobuster — Directory enumeration",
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
      "Inclui a maioria das ferramentas do Kali",
      "AnonSurf — Anonimato via Tor",
      "Ambiente MATE (mais leve)",
      "Ferramentas de desenvolvimento integradas",
      "Edição Home para uso diário seguro",
    ],
    toolsEn: [
      "Includes most Kali tools",
      "AnonSurf — Anonymity via Tor",
      "MATE desktop (lighter)",
      "Integrated development tools",
      "Home edition for secure daily use",
    ],
  },
];

const linuxQuiz: QuizQuestion[] = [
  {
    questionPt: "Qual é o login padrão do Kali Linux?",
    questionEn: "What is the default Kali Linux login?",
    options: [
      { pt: "root / toor", en: "root / toor" },
      { pt: "kali / kali", en: "kali / kali" },
      { pt: "admin / admin", en: "admin / admin" },
      { pt: "user / password", en: "user / password" },
    ],
    correctIndex: 1,
    explanationPt: "Desde 2020, o Kali Linux usa kali/kali como credenciais padrão em vez de root/toor.",
    explanationEn: "Since 2020, Kali Linux uses kali/kali as default credentials instead of root/toor.",
  },
  {
    questionPt: "Qual a principal diferença do Parrot OS face ao Kali?",
    questionEn: "What is the main difference of Parrot OS compared to Kali?",
    options: [
      { pt: "Tem mais ferramentas", en: "Has more tools" },
      { pt: "É mais leve e inclui AnonSurf", en: "Lighter and includes AnonSurf" },
      { pt: "Usa Red Hat como base", en: "Uses Red Hat as base" },
      { pt: "Não tem interface gráfica", en: "Has no graphical interface" },
    ],
    correctIndex: 1,
    explanationPt: "O Parrot OS é mais leve, inclui AnonSurf para anonimato e tem uma edição Home para uso diário.",
    explanationEn: "Parrot OS is lighter, includes AnonSurf for anonymity and has a Home edition for daily use.",
  },
  {
    questionPt: "Que comando atualiza pacotes em Kali/Parrot?",
    questionEn: "What command updates packages in Kali/Parrot?",
    options: [
      { pt: "yum update", en: "yum update" },
      { pt: "sudo apt update && sudo apt upgrade", en: "sudo apt update && sudo apt upgrade" },
      { pt: "pacman -Syu", en: "pacman -Syu" },
      { pt: "brew update", en: "brew update" },
    ],
    correctIndex: 1,
    explanationPt: "Ambas as distros são baseadas em Debian e usam o gestor de pacotes APT.",
    explanationEn: "Both distros are Debian-based and use the APT package manager.",
  },
];

export default function KaliParrotPage() {
  const { t } = useLang();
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
        <TabsList className="bg-secondary">
          <TabsTrigger value="kali">Kali Linux</TabsTrigger>
          <TabsTrigger value="parrot">Parrot OS</TabsTrigger>
          <TabsTrigger value="quiz">{t("Quiz", "Quiz")}</TabsTrigger>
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

        <TabsContent value="quiz" className="space-y-6 mt-6">
          <QuizCard questions={linuxQuiz} titlePt="Quiz — Kali & Parrot" titleEn="Quiz — Kali & Parrot" />
          <div className="p-4 rounded-lg border border-border bg-card">
            <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t("Quiz Completo — 1000 Perguntas", "Full Quiz — 1000 Questions")}</h3>
            <QuizCard jsonPath="/quiz-data/kali-parrot.json" titlePt="Quiz Kali & Parrot Completo" titleEn="Full Kali & Parrot Quiz" sessionSize={15} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
