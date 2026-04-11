import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { CommandList, Command } from "@/components/CommandList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wifi, Shield, Server, Globe, Lock } from "lucide-react";

const networkFlashcards: Flashcard[] = [
  { frontPt: "O que é o modelo OSI?", frontEn: "What is the OSI model?", backPt: "Modelo de referência com 7 camadas que descreve como os dados são transmitidos numa rede: Física, Ligação de Dados, Rede, Transporte, Sessão, Apresentação, Aplicação.", backEn: "Reference model with 7 layers describing how data is transmitted in a network: Physical, Data Link, Network, Transport, Session, Presentation, Application." },
  { frontPt: "Qual a diferença entre TCP e UDP?", frontEn: "What's the difference between TCP and UDP?", backPt: "TCP é orientado à conexão, garante entrega e ordem. UDP é sem conexão, mais rápido mas sem garantia de entrega.", backEn: "TCP is connection-oriented, guarantees delivery and order. UDP is connectionless, faster but no delivery guarantee." },
  { frontPt: "O que é uma VLAN?", frontEn: "What is a VLAN?", backPt: "Virtual LAN — segmenta logicamente uma rede física em redes isoladas. Melhora segurança e performance.", backEn: "Virtual LAN — logically segments a physical network into isolated networks. Improves security and performance." },
  { frontPt: "O que é NAT?", frontEn: "What is NAT?", backPt: "Network Address Translation — traduz endereços IP privados para públicos.", backEn: "Network Address Translation — translates private IP addresses to public." },
  { frontPt: "O que é uma ACL?", frontEn: "What is an ACL?", backPt: "Access Control List — lista de regras num router ou firewall que permite ou nega tráfego.", backEn: "Access Control List — list of rules on a router or firewall that permits or denies traffic." },
  { frontPt: "O que é 802.1X?", frontEn: "What is 802.1X?", backPt: "Protocolo de autenticação de acesso à rede baseado em portas.", backEn: "Port-based network access authentication protocol." },
  { frontPt: "O que é um ataque Man-in-the-Middle?", frontEn: "What is a Man-in-the-Middle attack?", backPt: "Ataque onde o atacante interceta comunicações entre duas partes.", backEn: "Attack where the attacker intercepts communications between two parties." },
  { frontPt: "O que é ARP Spoofing?", frontEn: "What is ARP Spoofing?", backPt: "Ataque com mensagens ARP falsas para intercetar tráfego.", backEn: "Attack with fake ARP messages to intercept traffic." },
  { frontPt: "O que é subnetting?", frontEn: "What is subnetting?", backPt: "Divisão de uma rede IP em sub-redes menores usando máscaras de sub-rede.", backEn: "Division of an IP network into smaller subnets using subnet masks." },
  { frontPt: "O que é um IDS vs IPS?", frontEn: "What is IDS vs IPS?", backPt: "IDS deteta e alerta. IPS deteta e bloqueia automaticamente.", backEn: "IDS detects and alerts. IPS detects and automatically blocks." },
];

const networkTopics = [
  {
    icon: Globe, titlePt: "Modelo OSI e TCP/IP", titleEn: "OSI and TCP/IP Models",
    contentPt: ["Modelo OSI: 7 camadas — Física, Ligação de Dados, Rede, Transporte, Sessão, Apresentação, Aplicação", "Modelo TCP/IP: 4 camadas — Acesso à Rede, Internet, Transporte, Aplicação", "Cada camada tem protocolos e funções específicas", "Encapsulamento: dados são empacotados camada a camada", "PDU por camada: Bits → Frames → Pacotes → Segmentos → Dados"],
    contentEn: ["OSI Model: 7 layers — Physical, Data Link, Network, Transport, Session, Presentation, Application", "TCP/IP Model: 4 layers — Network Access, Internet, Transport, Application", "Each layer has specific protocols and functions", "Encapsulation: data is packaged layer by layer", "PDU per layer: Bits → Frames → Packets → Segments → Data"],
  },
  {
    icon: Server, titlePt: "Endereçamento e Subnetting", titleEn: "Addressing and Subnetting",
    contentPt: ["IPv4: 32 bits (ex: 192.168.1.1), IPv6: 128 bits", "Classes: A (1-126), B (128-191), C (192-223)", "IPs privados: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16", "Subnetting: dividir redes usando máscara de sub-rede", "CIDR: notação /24, /16, etc.", "Calcular: hosts = 2^(32-prefixo) - 2"],
    contentEn: ["IPv4: 32 bits (e.g., 192.168.1.1), IPv6: 128 bits", "Classes: A (1-126), B (128-191), C (192-223)", "Private IPs: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16", "Subnetting: dividing networks using subnet mask", "CIDR: /24, /16 notation", "Calculate: hosts = 2^(32-prefix) - 2"],
  },
  {
    icon: Wifi, titlePt: "Switching e VLANs", titleEn: "Switching and VLANs",
    contentPt: ["Switch opera na Layer 2, usa tabela MAC", "VLAN: segmenta rede lógica numa rede física", "Trunk ports: transportam tráfego de múltiplas VLANs (802.1Q)", "STP: previne loops de Layer 2", "Port Security: limita MACs por porta", "DHCP Snooping: previne servidores DHCP não autorizados"],
    contentEn: ["Switch operates at Layer 2, uses MAC table", "VLAN: logically segments a physical network", "Trunk ports: carry traffic from multiple VLANs (802.1Q)", "STP: prevents Layer 2 loops", "Port Security: limits MACs per port", "DHCP Snooping: prevents unauthorized DHCP servers"],
  },
  {
    icon: Shield, titlePt: "Routing e Protocolos", titleEn: "Routing and Protocols",
    contentPt: ["Router opera na Layer 3", "Routing estático: rotas manuais", "Routing dinâmico: OSPF, EIGRP, BGP", "NAT: traduz IPs privados para públicos", "ACLs: filtram tráfego"],
    contentEn: ["Router operates at Layer 3", "Static routing: manual routes", "Dynamic routing: OSPF, EIGRP, BGP", "NAT: translates private IPs to public", "ACLs: filter traffic"],
  },
  {
    icon: Lock, titlePt: "Segurança de Rede", titleEn: "Network Security",
    contentPt: ["Firewall: filtra tráfego (stateful vs stateless)", "IDS/IPS: deteção e prevenção de intrusões", "VPN: túnel encriptado (IPSec, SSL)", "802.1X: autenticação baseada em portas", "WPA3: segurança WiFi mais recente", "Zero Trust: nunca confiar, sempre verificar", "AAA: Authentication, Authorization, Accounting"],
    contentEn: ["Firewall: filters traffic (stateful vs stateless)", "IDS/IPS: intrusion detection and prevention", "VPN: encrypted tunnel (IPSec, SSL)", "802.1X: port-based authentication", "WPA3: latest WiFi security", "Zero Trust: never trust, always verify", "AAA: Authentication, Authorization, Accounting"],
  },
];

const ciscoResources = [
  { namePt: "Cisco Networking Academy — Introdução às Redes", nameEn: "Cisco Networking Academy — Introduction to Networks", url: "https://www.netacad.com" },
  { namePt: "Cisco Packet Tracer — Simulador de redes gratuito", nameEn: "Cisco Packet Tracer — Free network simulator", url: "https://www.netacad.com/courses/packet-tracer" },
  { namePt: "Cisco CyberOps Associate — Operações de cibersegurança", nameEn: "Cisco CyberOps Associate — Cybersecurity operations", url: "https://www.netacad.com" },
  { namePt: "CCNA — Certificação fundamental de redes", nameEn: "CCNA — Fundamental networking certification", url: "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html" },
  { namePt: "Cisco Skills for All — Cursos gratuitos", nameEn: "Cisco Skills for All — Free courses", url: "https://skillsforall.com" },
];

const microsoftResources = [
  { namePt: "Microsoft Learn — Fundamentos de Redes", nameEn: "Microsoft Learn — Networking Fundamentals", url: "https://learn.microsoft.com/en-us/training/paths/az-900-describe-azure-architecture-services/" },
  { namePt: "Microsoft Security — Cursos gratuitos de segurança", nameEn: "Microsoft Security — Free security courses", url: "https://learn.microsoft.com/en-us/training/browse/?terms=security" },
  { namePt: "Azure Network Security — Segurança de rede na cloud", nameEn: "Azure Network Security — Cloud network security", url: "https://learn.microsoft.com/en-us/azure/networking/" },
  { namePt: "Microsoft Defender for Endpoint — Proteção de endpoints", nameEn: "Microsoft Defender for Endpoint — Endpoint protection", url: "https://learn.microsoft.com/en-us/microsoft-365/security/defender-endpoint/" },
  { namePt: "SC-200 — Certificação Security Operations Analyst", nameEn: "SC-200 — Security Operations Analyst Certification", url: "https://learn.microsoft.com/en-us/certifications/security-operations-analyst/" },
  { namePt: "Microsoft Sentinel — SIEM cloud-native", nameEn: "Microsoft Sentinel — Cloud-native SIEM", url: "https://learn.microsoft.com/en-us/azure/sentinel/" },
  { namePt: "Azure Firewall — Documentação oficial", nameEn: "Azure Firewall — Official documentation", url: "https://learn.microsoft.com/en-us/azure/firewall/" },
  { namePt: "Microsoft 365 Defender — Proteção integrada", nameEn: "Microsoft 365 Defender — Integrated protection", url: "https://learn.microsoft.com/en-us/microsoft-365/security/defender/" },
];

export default function RedesPage() {
  const { t } = useLang();
  const [networkCmds, setNetworkCmds] = useState<Command[]>([]);

  useEffect(() => {
    fetch("/commands/network.json")
      .then((r) => r.json())
      .then(setNetworkCmds);
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          {t("Segurança de Redes", "Network Security")}
        </h1>
        <p className="text-muted-foreground">
          {t(
            "Fundamentos de redes e segurança baseados nos cursos Cisco. Essencial para qualquer profissional de cibersegurança.",
            "Network and security fundamentals based on Cisco courses. Essential for any cybersecurity professional."
          )}
        </p>
      </div>

      <Tabs defaultValue="docs" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="docs">{t("Documentação", "Documentation")}</TabsTrigger>
          <TabsTrigger value="commands">{t("Comandos", "Commands")}</TabsTrigger>
          <TabsTrigger value="quiz">{t("Quiz (1000 perguntas)", "Quiz (1000 questions)")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
          <TabsTrigger value="recursos">{t("Recursos Cisco", "Cisco Resources")}</TabsTrigger>
          <TabsTrigger value="microsoft">{t("Recursos Microsoft", "Microsoft Resources")}</TabsTrigger>
        </TabsList>

        <TabsContent value="docs" className="space-y-6 mt-6">
          {networkTopics.map((topic, idx) => (
            <div key={idx} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center gap-2 mb-3">
                <topic.icon className="h-5 w-5 text-primary" />
                <h3 className="font-mono font-semibold text-primary text-lg">
                  {t(topic.titlePt, topic.titleEn)}
                </h3>
              </div>
              <div className="space-y-1.5">
                {(t(topic.contentPt.join("||"), topic.contentEn.join("||"))).split("||").map((item, i) => (
                  <div key={i} className="text-sm text-muted-foreground bg-muted rounded px-3 py-1.5 font-mono">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="commands" className="space-y-6 mt-6">
          {networkCmds.length > 0 && (
            <CommandList
              commands={networkCmds}
              titlePt="100 Comandos de Segurança de Redes"
              titleEn="100 Network Security Commands"
              showCount={50}
              pdfTitlePt="100 Comandos de Segurança de Redes — Guia Completo"
              pdfTitleEn="100 Network Security Commands — Complete Guide"
            />
          )}
        </TabsContent>

        <TabsContent value="quiz" className="mt-6">
          <QuizCard jsonPath="/quiz-data/redes.json" titlePt="Quiz — Segurança de Redes" titleEn="Quiz — Network Security" sessionSize={20} />
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck cards={networkFlashcards} titlePt="Flashcards — Redes" titleEn="Flashcards — Networking" />
        </TabsContent>

        <TabsContent value="recursos" className="space-y-4 mt-6">
          <div className="rounded-lg border border-border bg-card p-5">
            <h3 className="font-mono font-semibold text-primary text-lg mb-4">
              {t("Recursos Cisco (Gratuitos)", "Cisco Resources (Free)")}
            </h3>
            <div className="space-y-3">
              {ciscoResources.map((res, i) => (
                <a
                  key={i}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-md border border-border bg-muted p-3 hover:border-primary/50 transition-colors"
                >
                  <span className="text-sm font-medium text-foreground">
                    {t(res.namePt, res.nameEn)}
                  </span>
                  <span className="block text-xs text-muted-foreground mt-1">{res.url}</span>
                </a>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="microsoft" className="space-y-4 mt-6">
          <div className="rounded-lg border border-border bg-card p-5">
            <h3 className="font-mono font-semibold text-primary text-lg mb-4">
              {t("Recursos Microsoft (Gratuitos)", "Microsoft Resources (Free)")}
            </h3>
            <div className="space-y-3">
              {microsoftResources.map((res, i) => (
                <a
                  key={i}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-md border border-border bg-muted p-3 hover:border-primary/50 transition-colors"
                >
                  <span className="text-sm font-medium text-foreground">
                    {t(res.namePt, res.nameEn)}
                  </span>
                  <span className="block text-xs text-muted-foreground mt-1">{res.url}</span>
                </a>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
