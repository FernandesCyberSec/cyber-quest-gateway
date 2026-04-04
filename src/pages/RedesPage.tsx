import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wifi, Shield, Server, Globe, Lock } from "lucide-react";

const networkFlashcards: Flashcard[] = [
  { frontPt: "O que é o modelo OSI?", frontEn: "What is the OSI model?", backPt: "Modelo de referência com 7 camadas que descreve como os dados são transmitidos numa rede: Física, Ligação de Dados, Rede, Transporte, Sessão, Apresentação, Aplicação.", backEn: "Reference model with 7 layers describing how data is transmitted in a network: Physical, Data Link, Network, Transport, Session, Presentation, Application." },
  { frontPt: "Qual a diferença entre TCP e UDP?", frontEn: "What's the difference between TCP and UDP?", backPt: "TCP é orientado à conexão, garante entrega e ordem. UDP é sem conexão, mais rápido mas sem garantia de entrega. TCP é usado em HTTP, SSH; UDP em DNS, VoIP.", backEn: "TCP is connection-oriented, guarantees delivery and order. UDP is connectionless, faster but no delivery guarantee. TCP used in HTTP, SSH; UDP in DNS, VoIP." },
  { frontPt: "O que é uma VLAN?", frontEn: "What is a VLAN?", backPt: "Virtual LAN — segmenta logicamente uma rede física em redes isoladas. Melhora segurança e performance ao limitar o domínio de broadcast.", backEn: "Virtual LAN — logically segments a physical network into isolated networks. Improves security and performance by limiting the broadcast domain." },
  { frontPt: "O que é NAT?", frontEn: "What is NAT?", backPt: "Network Address Translation — traduz endereços IP privados para públicos, permitindo que múltiplos dispositivos partilhem um IP público.", backEn: "Network Address Translation — translates private IP addresses to public, allowing multiple devices to share a public IP." },
  { frontPt: "O que é uma ACL?", frontEn: "What is an ACL?", backPt: "Access Control List — lista de regras num router ou firewall que permite ou nega tráfego baseado em critérios como IP, porta ou protocolo.", backEn: "Access Control List — list of rules on a router or firewall that permits or denies traffic based on criteria like IP, port or protocol." },
  { frontPt: "O que é 802.1X?", frontEn: "What is 802.1X?", backPt: "Protocolo de autenticação de acesso à rede baseado em portas. Usa EAP para verificar credenciais antes de conceder acesso.", backEn: "Port-based network access authentication protocol. Uses EAP to verify credentials before granting access." },
  { frontPt: "O que é um ataque Man-in-the-Middle?", frontEn: "What is a Man-in-the-Middle attack?", backPt: "Ataque onde o atacante interceta e possivelmente altera comunicações entre duas partes que acreditam estar a comunicar diretamente.", backEn: "Attack where the attacker intercepts and possibly alters communications between two parties who believe they are communicating directly." },
  { frontPt: "O que é ARP Spoofing?", frontEn: "What is ARP Spoofing?", backPt: "Ataque onde o atacante envia mensagens ARP falsas para associar o seu MAC ao IP de outro host, intercetando tráfego.", backEn: "Attack where the attacker sends fake ARP messages to associate their MAC with another host's IP, intercepting traffic." },
  { frontPt: "O que é subnetting?", frontEn: "What is subnetting?", backPt: "Divisão de uma rede IP em sub-redes menores usando máscaras de sub-rede. Melhora organização, segurança e eficiência.", backEn: "Division of an IP network into smaller subnets using subnet masks. Improves organization, security and efficiency." },
  { frontPt: "O que é um IDS vs IPS?", frontEn: "What is IDS vs IPS?", backPt: "IDS (Intrusion Detection System) deteta e alerta. IPS (Intrusion Prevention System) deteta e bloqueia automaticamente. IDS é passivo, IPS é ativo.", backEn: "IDS (Intrusion Detection System) detects and alerts. IPS (Intrusion Prevention System) detects and automatically blocks. IDS is passive, IPS is active." },
];

const networkTopics = [
  {
    icon: Globe,
    titlePt: "Modelo OSI e TCP/IP",
    titleEn: "OSI and TCP/IP Models",
    contentPt: [
      "Modelo OSI: 7 camadas — Física, Ligação de Dados, Rede, Transporte, Sessão, Apresentação, Aplicação",
      "Modelo TCP/IP: 4 camadas — Acesso à Rede, Internet, Transporte, Aplicação",
      "Cada camada tem protocolos e funções específicas",
      "Encapsulamento: dados são empacotados camada a camada",
      "PDU por camada: Bits → Frames → Pacotes → Segmentos → Dados",
    ],
    contentEn: [
      "OSI Model: 7 layers — Physical, Data Link, Network, Transport, Session, Presentation, Application",
      "TCP/IP Model: 4 layers — Network Access, Internet, Transport, Application",
      "Each layer has specific protocols and functions",
      "Encapsulation: data is packaged layer by layer",
      "PDU per layer: Bits → Frames → Packets → Segments → Data",
    ],
  },
  {
    icon: Server,
    titlePt: "Endereçamento e Subnetting",
    titleEn: "Addressing and Subnetting",
    contentPt: [
      "IPv4: 32 bits (ex: 192.168.1.1), IPv6: 128 bits",
      "Classes: A (1-126), B (128-191), C (192-223)",
      "IPs privados: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16",
      "Subnetting: dividir redes usando máscara de sub-rede",
      "CIDR: notação /24, /16, etc. em vez de classes fixas",
      "Calcular: hosts = 2^(32-prefixo) - 2",
    ],
    contentEn: [
      "IPv4: 32 bits (e.g., 192.168.1.1), IPv6: 128 bits",
      "Classes: A (1-126), B (128-191), C (192-223)",
      "Private IPs: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16",
      "Subnetting: dividing networks using subnet mask",
      "CIDR: /24, /16 notation instead of fixed classes",
      "Calculate: hosts = 2^(32-prefix) - 2",
    ],
  },
  {
    icon: Wifi,
    titlePt: "Switching e VLANs",
    titleEn: "Switching and VLANs",
    contentPt: [
      "Switch opera na Layer 2, usa tabela MAC para encaminhar frames",
      "VLAN: segmenta rede lógica numa rede física",
      "Trunk ports: transportam tráfego de múltiplas VLANs (802.1Q)",
      "STP (Spanning Tree Protocol): previne loops de Layer 2",
      "Port Security: limita MACs por porta para prevenir ataques",
      "DHCP Snooping: previne servidores DHCP não autorizados",
    ],
    contentEn: [
      "Switch operates at Layer 2, uses MAC table to forward frames",
      "VLAN: logically segments a physical network",
      "Trunk ports: carry traffic from multiple VLANs (802.1Q)",
      "STP (Spanning Tree Protocol): prevents Layer 2 loops",
      "Port Security: limits MACs per port to prevent attacks",
      "DHCP Snooping: prevents unauthorized DHCP servers",
    ],
  },
  {
    icon: Shield,
    titlePt: "Routing e Protocolos",
    titleEn: "Routing and Protocols",
    contentPt: [
      "Router opera na Layer 3, encaminha pacotes entre redes",
      "Routing estático: rotas configuradas manualmente",
      "Routing dinâmico: OSPF, EIGRP, BGP — rotas aprendidas automaticamente",
      "OSPF: protocolo link-state, usado em redes internas",
      "BGP: protocolo path-vector, usado entre ISPs e na Internet",
      "NAT: traduz IPs privados para públicos",
      "ACLs: filtram tráfego por IP, porta e protocolo",
    ],
    contentEn: [
      "Router operates at Layer 3, forwards packets between networks",
      "Static routing: manually configured routes",
      "Dynamic routing: OSPF, EIGRP, BGP — automatically learned routes",
      "OSPF: link-state protocol, used in internal networks",
      "BGP: path-vector protocol, used between ISPs and on the Internet",
      "NAT: translates private IPs to public",
      "ACLs: filter traffic by IP, port and protocol",
    ],
  },
  {
    icon: Lock,
    titlePt: "Segurança de Rede",
    titleEn: "Network Security",
    contentPt: [
      "Firewall: filtra tráfego com regras (stateful vs stateless)",
      "IDS/IPS: deteção e prevenção de intrusões",
      "VPN: túnel encriptado para acesso remoto seguro (IPSec, SSL)",
      "802.1X: autenticação de acesso à rede baseada em portas",
      "WPA3: protocolo de segurança WiFi mais recente",
      "Segmentação de rede: isolar sistemas críticos",
      "Zero Trust: nunca confiar, sempre verificar",
      "AAA: Authentication, Authorization, Accounting (RADIUS, TACACS+)",
    ],
    contentEn: [
      "Firewall: filters traffic with rules (stateful vs stateless)",
      "IDS/IPS: intrusion detection and prevention",
      "VPN: encrypted tunnel for secure remote access (IPSec, SSL)",
      "802.1X: port-based network access authentication",
      "WPA3: latest WiFi security protocol",
      "Network segmentation: isolate critical systems",
      "Zero Trust: never trust, always verify",
      "AAA: Authentication, Authorization, Accounting (RADIUS, TACACS+)",
    ],
  },
];

const ciscoResources = [
  { namePt: "Cisco Networking Academy — Introdução às Redes", nameEn: "Cisco Networking Academy — Introduction to Networks", url: "https://www.netacad.com" },
  { namePt: "Cisco Packet Tracer — Simulador de redes gratuito", nameEn: "Cisco Packet Tracer — Free network simulator", url: "https://www.netacad.com/courses/packet-tracer" },
  { namePt: "Cisco CyberOps Associate — Operações de cibersegurança", nameEn: "Cisco CyberOps Associate — Cybersecurity operations", url: "https://www.netacad.com" },
  { namePt: "CCNA — Certificação fundamental de redes", nameEn: "CCNA — Fundamental networking certification", url: "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html" },
  { namePt: "Cisco Skills for All — Cursos gratuitos", nameEn: "Cisco Skills for All — Free courses", url: "https://skillsforall.com" },
];

export default function RedesPage() {
  const { t } = useLang();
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
          <TabsTrigger value="quiz">{t("Quiz (1000 perguntas)", "Quiz (1000 questions)")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
          <TabsTrigger value="recursos">{t("Recursos Cisco", "Cisco Resources")}</TabsTrigger>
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

        <TabsContent value="quiz" className="mt-6">
          <QuizCard jsonPath="/quiz-data/redes.json" titlePt="Quiz — Segurança de Redes" titleEn="Quiz — Network Security" sessionSize={15} />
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
      </Tabs>
    </div>
  );
}
