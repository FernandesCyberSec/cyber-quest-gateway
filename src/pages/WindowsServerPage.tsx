import { useEffect, useMemo, useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { CommandList, type Command } from "@/components/CommandList";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToolExplainer } from "@/shared/components/ToolExplainer";
import type { ToolExplanation } from "@/shared/lib/toolExplanations";
import {
  Server, Users, Network, Globe, ShieldCheck, FolderTree, BookOpen, Workflow,
  Lightbulb, Download, FileText, CheckSquare, GraduationCap, type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Reference scenario — a small office (~20 users)                            */
/* -------------------------------------------------------------------------- */

const SCENARIO = {
  pt: [
    "Domínio: corp.local — 1 escritório, ~20 utilizadores, 2 departamentos (IT e Vendas).",
    "DC01 — Windows Server 2022, Active Directory Domain Services + DNS (10.0.0.10).",
    "SRV01 — File Server + IIS (10.0.0.11). DHCP em alta disponibilidade no DC01.",
    "Rede LAN: 10.0.0.0/24 — gateway 10.0.0.1, scope DHCP 10.0.0.100–10.0.0.200.",
    "Clientes Windows 10/11 com domain join automático via DHCP option 015 (DNS suffix).",
  ],
  en: [
    "Domain: corp.local — 1 office, ~20 users, 2 departments (IT and Sales).",
    "DC01 — Windows Server 2022, Active Directory Domain Services + DNS (10.0.0.10).",
    "SRV01 — File Server + IIS (10.0.0.11). DHCP failover hosted on DC01.",
    "LAN: 10.0.0.0/24 — gateway 10.0.0.1, DHCP scope 10.0.0.100–10.0.0.200.",
    "Windows 10/11 clients domain-joined; DHCP option 015 supplies the DNS suffix.",
  ],
};

/* -------------------------------------------------------------------------- */
/* Doc cards — each module                                                    */
/* -------------------------------------------------------------------------- */

interface DocCard {
  key: string;
  icon: LucideIcon;
  titlePt: string;
  titleEn: string;
  bodyPt: string[];
  bodyEn: string[];
  explain: ToolExplanation;
}

const DOCS: DocCard[] = [
  {
    key: "winsrv-prepare",
    icon: Server, titlePt: "Preparar o Windows Server", titleEn: "Prepare Windows Server",
    bodyPt: [
      "Instala Windows Server 2022 em modo Desktop Experience (mais simples para aprender).",
      "Define IP estático no servidor (ex.: 10.0.0.10 / 24, gateway 10.0.0.1, DNS = ele próprio).",
      "Renomeia o computador para algo previsível (ex.: DC01) e reinicia.",
      "Activa Remote Desktop e configura fuso horário, updates e backup antes de promover.",
      "Server Manager → Add Roles and Features adiciona AD DS, DNS, DHCP e Web Server (IIS).",
    ],
    bodyEn: [
      "Install Windows Server 2022 in Desktop Experience mode (easier to learn).",
      "Set a static IP (e.g. 10.0.0.10 /24, gateway 10.0.0.1, DNS pointing to itself).",
      "Rename the host to something predictable (e.g. DC01) and reboot.",
      "Enable Remote Desktop, set timezone, Windows Update and a backup before promoting.",
      "Server Manager → Add Roles and Features adds AD DS, DNS, DHCP and Web Server (IIS).",
    ],
    explain: {
      whatPt: "Preparar o sistema operativo base do servidor antes de qualquer role. É a fundação onde tudo o resto vai assentar (AD, DNS, DHCP, IIS).",
      whatEn: "Prepare the server base OS before installing any role. It is the foundation everything else will sit on (AD, DNS, DHCP, IIS).",
      preventsPt: "Evita problemas crónicos como hostnames duplicados, IPs dinâmicos no DC, falhas de replicação por hora errada e janelas de manutenção descontroladas.",
      preventsEn: "Avoids chronic issues like duplicate hostnames, DHCP-assigned IPs on the DC, replication failures from time skew and uncontrolled maintenance windows.",
      howToPt: "Documenta a configuração antes de promover o DC. Um servidor mal preparado custa muito mais a corrigir depois.",
      howToEn: "Document the configuration before promoting the DC. A poorly prepared server is far more painful to fix later.",
      howToBulletsPt: [
        "IP estático com gateway e DNS correctos antes de instalar AD DS.",
        "Hostname final e fuso horário definidos antes do reboot de promoção.",
        "Patches, antivírus e backup em vigor desde o dia 1.",
        "Desactiva IPv6 só se a tua rede não o usar (caso contrário deixa ligado).",
      ],
      howToBulletsEn: [
        "Static IP with correct gateway and DNS before installing AD DS.",
        "Final hostname and timezone set before the promotion reboot.",
        "Patching, antivirus and backup in place from day 1.",
        "Disable IPv6 only if your network does not use it (otherwise leave it on).",
      ],
    },
  },
  {
    key: "winsrv-adds",
    icon: ShieldCheck, titlePt: "Active Directory Domain Services (AD DS)", titleEn: "Active Directory Domain Services (AD DS)",
    bodyPt: [
      "Promove o servidor a Domain Controller: cria nova floresta corp.local.",
      "DSRM password: guarda em local seguro — só serve para modo de recuperação.",
      "Após reiniciar tens o domínio corp.local, com a OU Domain Controllers já criada.",
      "Boa prática: nunca colocar objectos em CN=Users/CN=Computers (não permitem GPO).",
      "Cria uma OU raiz por finalidade (ex.: OU=Corp) e dentro: Users, Groups, Computers, Servers.",
    ],
    bodyEn: [
      "Promote the server to Domain Controller: create a new forest corp.local.",
      "DSRM password: store it securely — only used for recovery mode.",
      "After reboot the corp.local domain exists with a Domain Controllers OU.",
      "Best practice: never keep objects under CN=Users/CN=Computers (no GPO scope).",
      "Create a root OU per purpose (e.g. OU=Corp) with child OUs: Users, Groups, Computers, Servers.",
    ],
    explain: {
      whatPt: "O AD DS é a base de identidade e autenticação da rede Windows. Guarda utilizadores, computadores, grupos e políticas num directório distribuído com Kerberos.",
      whatEn: "AD DS is the identity and authentication backbone of a Windows network. It holds users, computers, groups and policies in a distributed directory backed by Kerberos.",
      preventsPt: "Evita gestão local descentralizada (cada PC com utilizadores próprios), passwords inconsistentes, falta de auditoria e impossibilidade de aplicar políticas em massa.",
      preventsEn: "Avoids decentralised local management (each PC with its own users), inconsistent passwords, no auditing and inability to apply policies at scale.",
      howToPt: "Trata o domínio como infraestrutura crítica: 2 DCs no mínimo, backup do System State e separação clara entre contas administrativas e contas de utilizador.",
      howToEn: "Treat the domain as critical infrastructure: 2 DCs minimum, System State backup and clear separation between admin accounts and user accounts.",
      howToBulletsPt: [
        "Mínimo 2 Domain Controllers para tolerância a falhas.",
        "Sincronização horária via PDC Emulator → fonte NTP externa fiável.",
        "Tier model: contas de admin separadas das contas de utilizador.",
        "Backup do System State diário, testado regularmente.",
      ],
      howToBulletsEn: [
        "At least 2 Domain Controllers for fault tolerance.",
        "Time sync via PDC Emulator → trusted external NTP source.",
        "Tier model: admin accounts separated from user accounts.",
        "Daily System State backup, regularly tested for restore.",
      ],
    },
  },
  {
    key: "winsrv-ou",
    icon: FolderTree, titlePt: "Organizational Units (OUs) e delegação", titleEn: "Organizational Units (OUs) and delegation",
    bodyPt: [
      "OUs servem para organizar objectos e aplicar GPOs — não são grupos de segurança.",
      "Estrutura recomendada para uma PME: OU=Corp → OU=Users (IT, Sales), OU=Computers, OU=Servers.",
      "Delegação: clica direito na OU → Delegate Control para dar permissões granulares (ex.: reset password).",
      "Evita aninhar OUs em mais de 3 níveis — torna GPOs difíceis de raciocinar.",
      "Move utilizadores e computadores para as OUs criadas para que recebam as GPOs certas.",
    ],
    bodyEn: [
      "OUs organise objects and scope GPOs — they are NOT security groups.",
      "Recommended SMB structure: OU=Corp → OU=Users (IT, Sales), OU=Computers, OU=Servers.",
      "Delegation: right-click an OU → Delegate Control to grant granular rights (e.g. password reset).",
      "Avoid nesting OUs more than 3 levels deep — GPO troubleshooting becomes painful.",
      "Move users and computers into the new OUs so they receive the correct GPOs.",
    ],
    explain: {
      whatPt: "As OUs são contentores lógicos do AD. Servem dois propósitos: organizar objectos por departamento/função e ser o ponto onde se ligam GPOs e delegações.",
      whatEn: "OUs are logical AD containers with two purposes: organising objects by department/function and serving as the link point for GPOs and delegations.",
      preventsPt: "Sem OUs próprias, as GPOs aplicam-se a todo o domínio ou a nada. Também impede que helpdesk reset passwords sem ser Domain Admin.",
      preventsEn: "Without proper OUs, GPOs either apply to the whole domain or to nothing. It also prevents helpdesk from resetting passwords without becoming a Domain Admin.",
      howToPt: "Desenha primeiro a estrutura no papel. Pensa por GPO (quem precisa de quê) e por delegação (quem administra o quê).",
      howToEn: "Sketch the structure on paper first. Think by GPO (who needs what) and by delegation (who administers what).",
      howToBulletsPt: [
        "Uma OU raiz por organização — nunca uses CN=Users.",
        "Sub-OUs por tipo de objecto: Users, Groups, Computers, Servers.",
        "Activa 'Protect from accidental deletion' em todas as OUs.",
        "Delega permissões a grupos, nunca a utilizadores individuais.",
      ],
      howToBulletsEn: [
        "One root OU per organisation — never use CN=Users.",
        "Child OUs by object type: Users, Groups, Computers, Servers.",
        "Enable 'Protect from accidental deletion' on every OU.",
        "Delegate permissions to groups, never to individual users.",
      ],
    },
  },
  {
    key: "winsrv-users",
    icon: Users, titlePt: "Utilizadores e grupos", titleEn: "Users and groups",
    bodyPt: [
      "Convenção sAMAccountName: primeiro nome.último apelido (ex.: ana.silva), tudo minúsculas.",
      "Grupos de segurança Global para juntar utilizadores por função; Domain Local para dar acesso a recursos.",
      "Modelo AGDLP: Account → Global → Domain Local → Permission (boa prática Microsoft).",
      "Nunca uses a conta Administrator do domínio no dia-a-dia: cria contas separadas e usa Run as Administrator.",
      "Activa MFA / smart card para contas privilegiadas e adiciona-as ao grupo Protected Users.",
    ],
    bodyEn: [
      "sAMAccountName convention: first.last (e.g. ana.silva), all lowercase.",
      "Global security groups bundle users by role; Domain Local groups grant access to resources.",
      "AGDLP model: Account → Global → Domain Local → Permission (Microsoft best practice).",
      "Never use the built-in domain Administrator for daily work — use a separate account with Run as Administrator.",
      "Enable MFA / smart card on privileged accounts and add them to the Protected Users group.",
    ],
    explain: {
      whatPt: "Utilizadores são contas de autenticação; grupos são contentores de permissões. Bem desenhados, simplificam drasticamente a gestão de acesso.",
      whatEn: "Users are authentication accounts; groups are permission containers. Designed well, they dramatically simplify access management.",
      preventsPt: "Evita permissões atribuídas directamente a utilizadores (impossível de auditar), explosão de exceções e contas órfãs com acesso indevido.",
      preventsEn: "Avoids permissions granted directly to users (impossible to audit), exception sprawl and orphaned accounts with excessive access.",
      howToPt: "Aplica o princípio do menor privilégio. Tudo é negado por defeito; o acesso vem só por pertencer a um grupo.",
      howToEn: "Apply least privilege. Everything is denied by default; access comes only from group membership.",
      howToBulletsPt: [
        "Modelo AGDLP — sempre, sem excepções.",
        "Convenção de nomenclatura consistente (sAMAccountName, prefixos de grupos).",
        "Revisão trimestral de grupos privilegiados (Domain Admins, Schema Admins).",
        "Desactiva contas em vez de eliminar — preserva histórico SID.",
      ],
      howToBulletsEn: [
        "AGDLP model — always, no exceptions.",
        "Consistent naming convention (sAMAccountName, group prefixes).",
        "Quarterly review of privileged groups (Domain Admins, Schema Admins).",
        "Disable accounts instead of deleting — preserves SID history.",
      ],
    },
  },
  {
    key: "winsrv-dns",
    icon: Globe, titlePt: "DNS", titleEn: "DNS",
    bodyPt: [
      "AD DS instala automaticamente uma zona DNS integrada para corp.local (replica entre DCs).",
      "Cria zona reversa 0.0.10.in-addr.arpa para que reverse lookups e Kerberos funcionem bem.",
      "Forwarders: aponta para 1.1.1.1 / 8.8.8.8 (ou DNS do ISP) para resolver Internet.",
      "Scavenging: activa stale record cleanup (7 days no-refresh + 7 days refresh) para limpar registos antigos.",
      "Não definas servidores DNS públicos directos nos clientes — devem usar sempre o DC.",
    ],
    bodyEn: [
      "AD DS automatically installs an integrated DNS zone for corp.local (replicated between DCs).",
      "Create the reverse zone 0.0.10.in-addr.arpa so reverse lookups and Kerberos work cleanly.",
      "Forwarders: point at 1.1.1.1 / 8.8.8.8 (or ISP DNS) to resolve Internet names.",
      "Scavenging: enable stale-record cleanup (7-day no-refresh + 7-day refresh) to prune old records.",
      "Never point clients directly at public DNS — they must use the DC.",
    ],
    explain: {
      whatPt: "DNS resolve nomes em IPs. Para o AD é crítico: sem DNS interno correcto, Kerberos falha, GPOs não aplicam e o domain join é impossível.",
      whatEn: "DNS resolves names to IPs. For AD it is critical: without correct internal DNS, Kerberos fails, GPOs do not apply and domain join is impossible.",
      preventsPt: "Evita falhas de autenticação intermitentes, GPO inconsistente, lentidão em logon e fugas de informação interna por DNS público.",
      preventsEn: "Avoids intermittent auth failures, inconsistent GPO, slow logons and leaks of internal info to public DNS.",
      howToPt: "DNS interno tem de ser autoritativo para o domínio AD. Clientes resolvem só pelo DC, que reencaminha o resto.",
      howToEn: "Internal DNS must be authoritative for the AD domain. Clients resolve only through the DC, which forwards the rest.",
      howToBulletsPt: [
        "Zonas AD-integradas (não primárias de ficheiro) para replicação multi-master.",
        "Sempre 2 servidores DNS configurados nos clientes (DC1, DC2).",
        "Forwarders explícitos para a Internet — nunca root hints em produção.",
        "Activa DNSSEC nas zonas críticas externas.",
      ],
      howToBulletsEn: [
        "AD-integrated zones (not file-based primary) for multi-master replication.",
        "Always 2 DNS servers configured on clients (DC1, DC2).",
        "Explicit Internet forwarders — never root hints in production.",
        "Enable DNSSEC on critical external zones.",
      ],
    },
  },
  {
    key: "winsrv-dhcp",
    icon: Network, titlePt: "DHCP", titleEn: "DHCP",
    bodyPt: [
      "Autoriza o servidor DHCP no AD antes de criar scopes (Server Manager → DHCP → Authorize).",
      "Cria um scope IPv4 para a LAN (ex.: 10.0.0.100–10.0.0.200, mask /24, lease 8 dias).",
      "Options: 003 Router (gateway), 006 DNS Servers (DC), 015 DNS Domain Name (corp.local), 042 NTP.",
      "Reservas para impressoras, switches e servidores (por MAC) para terem IP fixo gerido centralmente.",
      "DHCP Failover entre 2 servidores (modo Hot Standby ou Load Balance) para alta disponibilidade.",
    ],
    bodyEn: [
      "Authorize the DHCP server in AD before creating scopes (Server Manager → DHCP → Authorize).",
      "Create an IPv4 scope for the LAN (e.g. 10.0.0.100–10.0.0.200, /24 mask, 8-day lease).",
      "Options: 003 Router (gateway), 006 DNS Servers (DC), 015 DNS Domain Name (corp.local), 042 NTP.",
      "Reservations for printers, switches and servers (by MAC) so they get static IPs managed centrally.",
      "DHCP Failover between two servers (Hot Standby or Load Balance) for high availability.",
    ],
    explain: {
      whatPt: "DHCP distribui IPs, gateway, DNS e sufixo DNS automaticamente. É o que permite a um portátil novo ligar-se à rede e funcionar imediatamente.",
      whatEn: "DHCP automatically hands out IPs, gateway, DNS and DNS suffix. It is what lets a new laptop join the network and work immediately.",
      preventsPt: "Evita conflitos de IP, configuração manual em cada PC e clientes sem suffix DNS (que falham domain join).",
      preventsEn: "Avoids IP conflicts, manual per-PC configuration and clients without DNS suffix (which break domain join).",
      howToPt: "Centraliza tudo no DHCP. Servidores e equipamentos de rede ficam com reservas (não estáticos manuais).",
      howToEn: "Centralise everything on DHCP. Servers and network gear use reservations (not manually static).",
      howToBulletsPt: [
        "Autoriza sempre o DHCP no AD antes de activar.",
        "DHCP Failover entre 2 servidores (Hot Standby para sites simples).",
        "Reservas por MAC para impressoras, APs e servidores.",
        "Logs de DHCP retidos ≥ 30 dias para forense.",
      ],
      howToBulletsEn: [
        "Always authorize DHCP in AD before activating.",
        "DHCP Failover between 2 servers (Hot Standby for simple sites).",
        "MAC-based reservations for printers, APs and servers.",
        "Retain DHCP logs ≥ 30 days for forensics.",
      ],
    },
  },
  {
    key: "winsrv-iis",
    icon: Server, titlePt: "IIS — Servidor Web", titleEn: "IIS — Web server",
    bodyPt: [
      "Add Roles → Web Server (IIS). Activa também URL Rewrite e HTTP Redirection para HTTPS.",
      "Estrutura recomendada: D:\\inetpub\\sites\\<site> em volume separado do SO.",
      "Cria um Application Pool dedicado por site (identidade ApplicationPoolIdentity).",
      "TLS: gera CSR, importa certificado (interno ADCS ou Let's Encrypt via win-acme) e faz binding na 443.",
      "Hardening: remove banner do server (Response Headers), activa HSTS, desactiva TLS 1.0/1.1.",
    ],
    bodyEn: [
      "Add Roles → Web Server (IIS). Also enable URL Rewrite and HTTP Redirection for HTTPS.",
      "Recommended layout: D:\\inetpub\\sites\\<site> on a volume separate from the OS.",
      "Create a dedicated Application Pool per site (ApplicationPoolIdentity).",
      "TLS: generate CSR, import the cert (internal ADCS or Let's Encrypt via win-acme) and bind it on 443.",
      "Hardening: strip the server banner (Response Headers), enable HSTS, disable TLS 1.0/1.1.",
    ],
    explain: {
      whatPt: "IIS é o servidor web da Microsoft. Hospeda intranets, APIs ASP.NET, portais SharePoint e aplicações web internas com integração nativa com AD.",
      whatEn: "IIS is Microsoft's web server. It hosts intranets, ASP.NET APIs, SharePoint portals and internal web apps with native AD integration.",
      preventsPt: "Bem configurado evita TLS fraco, fuga de versão do server, sites partilhando App Pool (uma falha derruba todos) e logs no disco do SO.",
      preventsEn: "Properly configured it avoids weak TLS, server version leakage, sites sharing App Pools (one crash kills all) and logs on the OS disk.",
      howToPt: "Trata o IIS como qualquer outro web server público: hardening de TLS, separação de pools e logs centralizados.",
      howToEn: "Treat IIS like any public web server: TLS hardening, pool separation and centralised logging.",
      howToBulletsPt: [
        "Um Application Pool por site, com identidade dedicada.",
        "TLS 1.2/1.3 apenas; desactiva SSL 3, TLS 1.0 e TLS 1.1 via IISCrypto.",
        "Headers de segurança: HSTS, X-Content-Type-Options, CSP.",
        "Logs IIS num volume separado, com rotação e envio para SIEM.",
      ],
      howToBulletsEn: [
        "One Application Pool per site, with dedicated identity.",
        "TLS 1.2/1.3 only; disable SSL 3, TLS 1.0 and TLS 1.1 via IISCrypto.",
        "Security headers: HSTS, X-Content-Type-Options, CSP.",
        "IIS logs on a separate volume, with rotation and SIEM forwarding.",
      ],
    },
  },
  {
    key: "winsrv-gpo",
    icon: Workflow, titlePt: "GPOs essenciais", titleEn: "Essential GPOs",
    bodyPt: [
      "Default Domain Policy: apenas para password / account-lockout / Kerberos.",
      "GPO 'Workstations - Baseline': aplica security baseline da Microsoft (LAPS, AppLocker, BitLocker).",
      "GPO 'Mapped Drives': mapeia H: para a home e S: para a partilha do departamento.",
      "GPO 'Audit Policy': activa Audit Logon, Audit Account Management, Audit Object Access.",
      "Liga GPOs à OU correcta e usa Security Filtering para restringir a grupos específicos.",
    ],
    bodyEn: [
      "Default Domain Policy: only for password / account-lockout / Kerberos settings.",
      "GPO 'Workstations - Baseline': apply Microsoft's security baseline (LAPS, AppLocker, BitLocker).",
      "GPO 'Mapped Drives': map H: to home folder and S: to department share.",
      "GPO 'Audit Policy': enable Audit Logon, Audit Account Management, Audit Object Access.",
      "Link GPOs to the correct OU and use Security Filtering to scope them to specific groups.",
    ],
    explain: {
      whatPt: "Group Policy aplica configurações e restrições centralizadas a utilizadores e computadores membros do domínio (do papel de parede ao BitLocker).",
      whatEn: "Group Policy centrally applies configurations and restrictions to domain-joined users and computers (from wallpaper to BitLocker).",
      preventsPt: "Evita configuração manual em cada PC, drift de segurança e utilizadores a desactivar protecções (firewall, antivírus, USB).",
      preventsEn: "Avoids per-PC manual config, security drift and users turning off protections (firewall, antivirus, USB).",
      howToPt: "Usa baselines oficiais (Microsoft SCT, CIS) como ponto de partida. Não edites a Default Domain Policy excepto para password/Kerberos.",
      howToEn: "Use official baselines (Microsoft SCT, CIS) as a starting point. Do not edit Default Domain Policy except for password/Kerberos.",
      howToBulletsPt: [
        "1 GPO = 1 propósito (não junta TLS, papel de parede e drives na mesma).",
        "Nomenclatura: <Scope>-<Tipo>-<Descrição> (ex.: WKS-SEC-Baseline).",
        "Backup-GPO semanal automatizado.",
        "Testa em OU de piloto antes de aplicar em produção.",
      ],
      howToBulletsEn: [
        "1 GPO = 1 purpose (do not mix TLS, wallpaper and drives in one).",
        "Naming: <Scope>-<Type>-<Description> (e.g. WKS-SEC-Baseline).",
        "Automated weekly Backup-GPO.",
        "Test in a pilot OU before rolling out to production.",
      ],
    },
  },
  {
    key: "winsrv-fs",
    icon: FolderTree, titlePt: "File Server e partilhas", titleEn: "File server and shares",
    bodyPt: [
      "Add Roles → File and Storage Services → File Server + File Server Resource Manager (quotas).",
      "Cria volume D:\\Shares; partilhas Departamentos$, Home$ (o $ esconde da network browse).",
      "Permissões: NTFS para o controlo fino, Share permissions = Authenticated Users / Change.",
      "DFS Namespaces para apresentar todas as partilhas como \\\\corp.local\\Shares (location-independent).",
      "Backup com Windows Server Backup ou Veeam para um destino fora do DC.",
    ],
    bodyEn: [
      "Add Roles → File and Storage Services → File Server + File Server Resource Manager (quotas).",
      "Create volume D:\\Shares; shares Departamentos$, Home$ (the $ hides them from network browse).",
      "Permissions: NTFS for fine-grained control, Share permissions = Authenticated Users / Change.",
      "DFS Namespaces presents every share as \\\\corp.local\\Shares (location-independent).",
      "Back up with Windows Server Backup or Veeam to a destination outside the DC.",
    ],
    explain: {
      whatPt: "Centraliza ficheiros em servidores em vez de cada PC. Com DFS e FSRM dá quotas, replicação entre sites e abstracção do servidor físico.",
      whatEn: "Centralises files on servers instead of every PC. With DFS and FSRM it provides quotas, cross-site replication and abstraction of the physical server.",
      preventsPt: "Evita ficheiros 'no PC do João' (perdidos se o disco morre), backups dispersos, ransomware sem ponto único de detecção e quotas inexistentes.",
      preventsEn: "Avoids files 'on John's PC' (lost if the disk dies), scattered backups, ransomware without a single detection point and missing quotas.",
      howToPt: "Aplica AGDLP às pastas, activa Shadow Copies (VSS) para auto-restore de utilizador e ativa file screening para bloquear extensões de ransomware.",
      howToEn: "Apply AGDLP on folders, enable Shadow Copies (VSS) for user self-restore and turn on file screening to block ransomware extensions.",
      howToBulletsPt: [
        "Permissões NTFS sempre via grupos (AGDLP).",
        "Shadow Copies activas — 2 snapshots por dia.",
        "FSRM File Screen a bloquear .lock, .crypt, .encrypted, etc.",
        "Backup 3-2-1 com cópia offline/imutável.",
      ],
      howToBulletsEn: [
        "NTFS permissions always via groups (AGDLP).",
        "Shadow Copies enabled — 2 snapshots per day.",
        "FSRM File Screen blocking .lock, .crypt, .encrypted, etc.",
        "3-2-1 backup strategy with offline / immutable copy.",
      ],
    },
  },
];

/* -------------------------------------------------------------------------- */
/* PowerShell command sets per module                                         */
/* -------------------------------------------------------------------------- */

const CMDS_AD: Command[] = [
  { cmd: "Install-WindowsFeature AD-Domain-Services -IncludeManagementTools", descPt: "Instala o role AD DS", descEn: "Install the AD DS role" },
  { cmd: "Install-ADDSForest -DomainName 'corp.local' -DomainNetbiosName 'CORP' -InstallDns", descPt: "Promove o servidor a DC e cria nova floresta", descEn: "Promote the server to DC and create a new forest" },
  { cmd: "Get-ADDomain", descPt: "Mostra informação do domínio actual", descEn: "Show information about the current domain" },
  { cmd: "New-ADOrganizationalUnit -Name 'Corp' -Path 'DC=corp,DC=local' -ProtectedFromAccidentalDeletion $true", descPt: "Cria a OU raiz Corp (protegida contra eliminação)", descEn: "Create the root Corp OU (protected from deletion)" },
  { cmd: "'Users','Groups','Computers','Servers' | % { New-ADOrganizationalUnit -Name $_ -Path 'OU=Corp,DC=corp,DC=local' -ProtectedFromAccidentalDeletion $true }", descPt: "Cria sub-OUs Users/Groups/Computers/Servers", descEn: "Create child OUs Users/Groups/Computers/Servers" },
  { cmd: "Get-ADOrganizationalUnit -Filter * | Select Name,DistinguishedName", descPt: "Lista todas as OUs existentes", descEn: "List every existing OU" },
];

const CMDS_USERS: Command[] = [
  { cmd: "New-ADUser -Name 'Ana Silva' -GivenName Ana -Surname Silva -SamAccountName ana.silva -UserPrincipalName ana.silva@corp.local -Path 'OU=Users,OU=Corp,DC=corp,DC=local' -AccountPassword (Read-Host -AsSecureString 'Pwd') -Enabled $true -ChangePasswordAtLogon $true", descPt: "Cria utilizador Ana Silva na OU Users", descEn: "Create user Ana Silva in the Users OU" },
  { cmd: "New-ADGroup -Name 'G-IT' -GroupScope Global -Path 'OU=Groups,OU=Corp,DC=corp,DC=local'", descPt: "Cria grupo global G-IT", descEn: "Create global group G-IT" },
  { cmd: "Add-ADGroupMember -Identity 'G-IT' -Members ana.silva", descPt: "Adiciona ana.silva ao grupo G-IT", descEn: "Add ana.silva to group G-IT" },
  { cmd: "Import-Csv .\\users.csv | % { New-ADUser -Name $_.Name -SamAccountName $_.User -UserPrincipalName \"$($_.User)@corp.local\" -Path 'OU=Users,OU=Corp,DC=corp,DC=local' -AccountPassword (ConvertTo-SecureString $_.Pwd -AsPlainText -Force) -Enabled $true }", descPt: "Cria utilizadores em massa a partir de CSV", descEn: "Bulk-create users from a CSV" },
  { cmd: "Unlock-ADAccount -Identity ana.silva", descPt: "Desbloqueia conta", descEn: "Unlock account" },
  { cmd: "Set-ADAccountPassword -Identity ana.silva -Reset -NewPassword (Read-Host -AsSecureString) -Verbose", descPt: "Reset de password", descEn: "Reset password" },
  { cmd: "Search-ADAccount -LockedOut | Select Name,SamAccountName", descPt: "Lista todas as contas bloqueadas", descEn: "List every locked-out account" },
];

const CMDS_DNS: Command[] = [
  { cmd: "Install-WindowsFeature DNS -IncludeManagementTools", descPt: "Instala o role DNS", descEn: "Install the DNS role" },
  { cmd: "Add-DnsServerPrimaryZone -NetworkId '10.0.0.0/24' -ReplicationScope Domain", descPt: "Cria zona reversa para 10.0.0.0/24", descEn: "Create reverse zone for 10.0.0.0/24" },
  { cmd: "Add-DnsServerResourceRecordA -ZoneName corp.local -Name srv01 -IPv4Address 10.0.0.11 -CreatePtr", descPt: "Cria registo A + PTR para SRV01", descEn: "Create A + PTR record for SRV01" },
  { cmd: "Add-DnsServerForwarder -IPAddress 1.1.1.1,8.8.8.8", descPt: "Adiciona forwarders para Internet", descEn: "Add Internet forwarders" },
  { cmd: "Set-DnsServerScavenging -ScavengingState $true -ScavengingInterval 7.00:00:00", descPt: "Activa scavenging de registos obsoletos", descEn: "Enable stale-record scavenging" },
  { cmd: "Resolve-DnsName dc01.corp.local -Server 10.0.0.10", descPt: "Testa resolução directamente contra o DC", descEn: "Test resolution directly against the DC" },
];

const CMDS_DHCP: Command[] = [
  { cmd: "Install-WindowsFeature DHCP -IncludeManagementTools", descPt: "Instala o role DHCP", descEn: "Install the DHCP role" },
  { cmd: "Add-DhcpServerInDC -DnsName dc01.corp.local -IPAddress 10.0.0.10", descPt: "Autoriza o servidor DHCP no AD", descEn: "Authorize the DHCP server in AD" },
  { cmd: "Add-DhcpServerv4Scope -Name 'LAN' -StartRange 10.0.0.100 -EndRange 10.0.0.200 -SubnetMask 255.255.255.0 -LeaseDuration 8.00:00:00 -State Active", descPt: "Cria scope IPv4 para a LAN", descEn: "Create an IPv4 scope for the LAN" },
  { cmd: "Set-DhcpServerv4OptionValue -ScopeId 10.0.0.0 -Router 10.0.0.1 -DnsServer 10.0.0.10 -DnsDomain corp.local", descPt: "Define gateway, DNS e domain suffix", descEn: "Set gateway, DNS and domain suffix" },
  { cmd: "Add-DhcpServerv4Reservation -ScopeId 10.0.0.0 -IPAddress 10.0.0.50 -ClientId 00-15-5D-AA-BB-CC -Name printer01", descPt: "Reserva IP fixo para a impressora", descEn: "Reserve a static IP for the printer" },
  { cmd: "Add-DhcpServerv4Failover -Name 'DC-SRV' -PartnerServer srv01.corp.local -ScopeId 10.0.0.0 -SharedSecret 'Cha!nge' -Mode HotStandby", descPt: "Configura failover Hot Standby com SRV01", descEn: "Configure Hot Standby failover with SRV01" },
];

const CMDS_IIS: Command[] = [
  { cmd: "Install-WindowsFeature Web-Server,Web-Mgmt-Console,Web-Asp-Net45 -IncludeManagementTools", descPt: "Instala IIS + ferramentas + ASP.NET", descEn: "Install IIS + tooling + ASP.NET" },
  { cmd: "Import-Module WebAdministration", descPt: "Carrega o módulo PowerShell do IIS", descEn: "Load the IIS PowerShell module" },
  { cmd: "New-Item D:\\inetpub\\sites\\corp -ItemType Directory", descPt: "Cria pasta para o site", descEn: "Create the site folder" },
  { cmd: "New-WebAppPool -Name 'corpAppPool'", descPt: "Cria App Pool dedicado", descEn: "Create a dedicated App Pool" },
  { cmd: "New-Website -Name 'corp' -Port 80 -HostHeader 'intranet.corp.local' -PhysicalPath 'D:\\inetpub\\sites\\corp' -ApplicationPool 'corpAppPool'", descPt: "Cria o site IIS na porta 80", descEn: "Create the IIS site on port 80" },
  { cmd: "New-WebBinding -Name 'corp' -Protocol https -Port 443 -HostHeader 'intranet.corp.local' -SslFlags 1", descPt: "Adiciona binding HTTPS com SNI", descEn: "Add HTTPS binding with SNI" },
  { cmd: "(Get-ChildItem Cert:\\LocalMachine\\My | ? Subject -match 'intranet').Thumbprint | % { New-Item \"IIS:\\SslBindings\\!443!intranet.corp.local\" -Thumbprint $_ -SSLFlags 1 }", descPt: "Faz binding do certificado ao site", descEn: "Bind the certificate to the site" },
];

const CMDS_GPO: Command[] = [
  { cmd: "Install-WindowsFeature GPMC", descPt: "Instala a Group Policy Management Console", descEn: "Install Group Policy Management Console" },
  { cmd: "New-GPO -Name 'Workstations - Baseline' -Comment 'Security baseline'", descPt: "Cria nova GPO de baseline", descEn: "Create a new baseline GPO" },
  { cmd: "New-GPLink -Name 'Workstations - Baseline' -Target 'OU=Computers,OU=Corp,DC=corp,DC=local' -LinkEnabled Yes", descPt: "Liga a GPO à OU Computers", descEn: "Link the GPO to the Computers OU" },
  { cmd: "Set-GPRegistryValue -Name 'Workstations - Baseline' -Key 'HKLM\\System\\CurrentControlSet\\Control\\Lsa' -ValueName 'NoLMHash' -Type DWord -Value 1", descPt: "Desactiva hash LM (segurança)", descEn: "Disable the LM hash (security)" },
  { cmd: "Backup-GPO -All -Path 'D:\\Backups\\GPO'", descPt: "Backup de todas as GPOs", descEn: "Back up every GPO" },
  { cmd: "gpupdate /force ; gpresult /h gp.html", descPt: "Aplica GPOs e gera relatório HTML", descEn: "Apply GPOs and generate an HTML report" },
];

const CMDS_FS: Command[] = [
  { cmd: "Install-WindowsFeature FS-FileServer,FS-Resource-Manager,FS-DFS-Namespace -IncludeManagementTools", descPt: "Instala File Server, FSRM e DFS-N", descEn: "Install File Server, FSRM and DFS-N" },
  { cmd: "New-Item D:\\Shares\\Departamentos -ItemType Directory", descPt: "Cria pasta para a partilha", descEn: "Create the share folder" },
  { cmd: "New-SmbShare -Name 'Departamentos$' -Path 'D:\\Shares\\Departamentos' -ChangeAccess 'CORP\\G-IT','CORP\\G-Sales' -FullAccess 'CORP\\Domain Admins'", descPt: "Cria partilha oculta com permissões", descEn: "Create a hidden share with permissions" },
  { cmd: "icacls D:\\Shares\\Departamentos /inheritance:r /grant 'CORP\\G-IT:(OI)(CI)M' 'CORP\\G-Sales:(OI)(CI)RX'", descPt: "Define permissões NTFS modelo AGDLP", descEn: "Set NTFS permissions using the AGDLP model" },
  { cmd: "New-DfsnRoot -TargetPath '\\\\srv01\\Shares' -Type DomainV2 -Path '\\\\corp.local\\Shares'", descPt: "Cria namespace DFS de domínio", descEn: "Create a domain-based DFS namespace" },
  { cmd: "Get-SmbOpenFile | ft ClientUserName,Path", descPt: "Mostra ficheiros abertos em rede", descEn: "Show files currently open over the network" },
];

/* -------------------------------------------------------------------------- */
/* Practical examples — real SMB scenarios end-to-end                         */
/* -------------------------------------------------------------------------- */

interface Example {
  id: string;
  titlePt: string;
  titleEn: string;
  scenarioPt: string;
  scenarioEn: string;
  stepsPt: string[];
  stepsEn: string[];
  scriptTitlePt: string;
  scriptTitleEn: string;
  script: string;
  resultPt: string;
  resultEn: string;
  /** Console output the user should see after running the script — used to validate the lab. */
  expectedOutput: string;
  /** Checklist of validations performed after running the script. */
  checklistPt: string[];
  checklistEn: string[];
}

const EXAMPLES: Example[] = [
  {
    id: "onboarding",
    titlePt: "Exemplo 1 — Onboarding de novo colaborador (Vendas)",
    titleEn: "Example 1 — New hire onboarding (Sales)",
    scenarioPt: "A Ana Silva entrou para o departamento de Vendas. Precisa de conta AD, e-mail UPN, acesso à partilha do departamento e drive H: mapeada para a home.",
    scenarioEn: "Ana Silva just joined the Sales department. She needs an AD account, UPN email, access to the Sales share and an H: drive mapped to her home folder.",
    stepsPt: [
      "1. Criar utilizador ana.silva na OU=Users,OU=Corp.",
      "2. Adicionar ao grupo global G-Sales (que já tem acesso à partilha).",
      "3. Criar pasta home em \\\\srv01\\Home$\\ana.silva com permissões NTFS exclusivas.",
      "4. GPO 'Mapped Drives' liga automaticamente H: e S: no próximo logon.",
      "5. Validar: gpresult /R no PC dela mostra que as GPOs aplicaram.",
    ],
    stepsEn: [
      "1. Create user ana.silva in OU=Users,OU=Corp.",
      "2. Add to the global group G-Sales (which already has share access).",
      "3. Create home folder \\\\srv01\\Home$\\ana.silva with exclusive NTFS permissions.",
      "4. The 'Mapped Drives' GPO will auto-mount H: and S: on next logon.",
      "5. Validate: gpresult /R on her PC shows the GPOs were applied.",
    ],
    scriptTitlePt: "Script de onboarding (PowerShell)",
    scriptTitleEn: "Onboarding script (PowerShell)",
    script: `# Onboarding — Ana Silva (Vendas)
$user = "ana.silva"
$pwd  = Read-Host "Password inicial" -AsSecureString

New-ADUser \`
  -Name "Ana Silva" -GivenName Ana -Surname Silva \`
  -SamAccountName $user \`
  -UserPrincipalName "$user@corp.local" \`
  -Path "OU=Users,OU=Corp,DC=corp,DC=local" \`
  -AccountPassword $pwd \`
  -Enabled $true \`
  -ChangePasswordAtLogon $true \`
  -HomeDirectory "\\\\srv01\\Home$\\$user" \`
  -HomeDrive "H:"

Add-ADGroupMember -Identity "G-Sales" -Members $user

New-Item "\\\\srv01\\Home$\\$user" -ItemType Directory | Out-Null
icacls "\\\\srv01\\Home$\\$user" /inheritance:r \`
  /grant "CORP\\$user:(OI)(CI)M" "CORP\\Domain Admins:(OI)(CI)F"`,
    resultPt: "Ana faz login pela primeira vez, recebe drives mapeadas H: (home pessoal) e S: (partilha Vendas), e é forçada a mudar a password.",
    resultEn: "Ana logs in for the first time, sees drives H: (personal home) and S: (Sales share) mapped, and is forced to change her password.",
    expectedOutput: `PS C:\\> Get-ADUser ana.silva -Properties HomeDirectory,HomeDrive | ft Name,Enabled,HomeDrive,HomeDirectory

Name       Enabled HomeDrive HomeDirectory
----       ------- --------- -------------
Ana Silva     True H:        \\\\srv01\\Home$\\ana.silva

PS C:\\> Get-ADPrincipalGroupMembership ana.silva | Select -Expand Name
Domain Users
G-Sales

PS C:\\> Test-Path \\\\srv01\\Home$\\ana.silva
True`,
    checklistPt: [
      "Get-ADUser ana.silva devolve Enabled=True e HomeDrive=H:.",
      "Ana pertence ao grupo G-Sales (Get-ADPrincipalGroupMembership).",
      "Pasta \\\\srv01\\Home$\\ana.silva existe e tem NTFS restrito.",
      "No primeiro logon, drives H: e S: aparecem em File Explorer.",
      "Password foi obrigatoriamente alterada (ChangePasswordAtLogon).",
    ],
    checklistEn: [
      "Get-ADUser ana.silva returns Enabled=True and HomeDrive=H:.",
      "Ana is a member of group G-Sales (Get-ADPrincipalGroupMembership).",
      "Folder \\\\srv01\\Home$\\ana.silva exists with restricted NTFS.",
      "On first sign-in, drives H: and S: appear in File Explorer.",
      "Password was forced to change (ChangePasswordAtLogon).",
    ],
  },
  {
    id: "intranet-https",
    titlePt: "Exemplo 2 — Publicar a intranet em https://intranet.corp.local",
    titleEn: "Example 2 — Publish the intranet at https://intranet.corp.local",
    scenarioPt: "O SRV01 vai hospedar uma intranet ASP.NET. Os utilizadores devem aceder por nome amigável, com HTTPS, sem aviso de certificado e com SSO via Windows Authentication.",
    scenarioEn: "SRV01 will host an ASP.NET intranet. Users should reach it via a friendly name over HTTPS, with no certificate warning and SSO via Windows Authentication.",
    stepsPt: [
      "1. Criar registo DNS A: intranet.corp.local → 10.0.0.11.",
      "2. Emitir certificado interno (ADCS) para o CN intranet.corp.local.",
      "3. Instalar IIS + Web-Windows-Auth no SRV01.",
      "4. Criar site na 443 com o certificado + Windows Authentication, desactivar Anonymous.",
      "5. SPN para Kerberos: setspn -S HTTP/intranet.corp.local CORP\\SRV01$.",
    ],
    stepsEn: [
      "1. Create DNS A record: intranet.corp.local → 10.0.0.11.",
      "2. Issue an internal certificate (ADCS) for CN intranet.corp.local.",
      "3. Install IIS + Web-Windows-Auth on SRV01.",
      "4. Create the site on 443 with the cert + Windows Authentication, disable Anonymous.",
      "5. SPN for Kerberos: setspn -S HTTP/intranet.corp.local CORP\\SRV01$.",
    ],
    scriptTitlePt: "Publicação do site (PowerShell)",
    scriptTitleEn: "Site publishing (PowerShell)",
    script: `# 1) Registo DNS A no DC01
Add-DnsServerResourceRecordA -ZoneName corp.local \`
  -Name intranet -IPv4Address 10.0.0.11 -CreatePtr

# 2) No SRV01 — instalar IIS com Windows Auth
Install-WindowsFeature Web-Server,Web-Mgmt-Console, \`
  Web-Windows-Auth,Web-Asp-Net45 -IncludeManagementTools
Import-Module WebAdministration

# 3) Pasta + App Pool + Site
New-Item D:\\inetpub\\sites\\intranet -ItemType Directory
New-WebAppPool -Name "intranetPool"
New-Website -Name intranet -Port 80 \`
  -HostHeader intranet.corp.local \`
  -PhysicalPath D:\\inetpub\\sites\\intranet \`
  -ApplicationPool intranetPool

# 4) HTTPS com certificado emitido por ADCS
$cert = Get-ChildItem Cert:\\LocalMachine\\My | \`
        Where-Object Subject -match "intranet.corp.local"
New-WebBinding -Name intranet -Protocol https \`
  -Port 443 -HostHeader intranet.corp.local -SslFlags 1
New-Item "IIS:\\SslBindings\\!443!intranet.corp.local" \`
  -Thumbprint $cert.Thumbprint -SSLFlags 1

# 5) Activar Windows Authentication, desactivar Anonymous
Set-WebConfigurationProperty -Location intranet \`
  -Filter "system.webServer/security/authentication/windowsAuthentication" \`
  -Name enabled -Value true
Set-WebConfigurationProperty -Location intranet \`
  -Filter "system.webServer/security/authentication/anonymousAuthentication" \`
  -Name enabled -Value false

# 6) SPN para Kerberos
setspn -S HTTP/intranet.corp.local CORP\\SRV01$`,
    resultPt: "Qualquer cliente do domínio abre https://intranet.corp.local e entra sem prompts (Kerberos), com cadeado verde porque a CA é confiada via GPO.",
    resultEn: "Any domain client opens https://intranet.corp.local and signs in with no prompt (Kerberos), with a valid padlock because the CA is trusted via GPO.",
    expectedOutput: `PS C:\\> Resolve-DnsName intranet.corp.local

Name                  Type   TTL   IPAddress
----                  ----   ---   ---------
intranet.corp.local   A      3600  10.0.0.11

PS C:\\> Get-Website intranet | ft Name,State,PhysicalPath
Name       State   PhysicalPath
----       -----   ------------
intranet   Started D:\\inetpub\\sites\\intranet

PS C:\\> setspn -L CORP\\SRV01$
Registered ServicePrincipalNames for CN=SRV01,CN=Computers,DC=corp,DC=local:
        HTTP/intranet.corp.local
        HOST/SRV01
        HOST/SRV01.corp.local

PS C:\\> Test-NetConnection intranet.corp.local -Port 443
TcpTestSucceeded : True`,
    checklistPt: [
      "Resolve-DnsName intranet.corp.local devolve 10.0.0.11.",
      "Get-Website intranet mostra State=Started.",
      "Binding HTTPS na 443 tem o certificado emitido pela ADCS.",
      "setspn -L SRV01$ inclui HTTP/intranet.corp.local.",
      "Cliente do domínio abre https:// sem prompt e sem aviso TLS.",
    ],
    checklistEn: [
      "Resolve-DnsName intranet.corp.local returns 10.0.0.11.",
      "Get-Website intranet shows State=Started.",
      "HTTPS binding on 443 uses the ADCS-issued certificate.",
      "setspn -L SRV01$ lists HTTP/intranet.corp.local.",
      "A domain client opens https:// with no prompt and no TLS warning.",
    ],
  },
  {
    id: "agdlp-share",
    titlePt: "Exemplo 3 — Partilha departamental com permissões AGDLP",
    titleEn: "Example 3 — Department share with AGDLP permissions",
    scenarioPt: "Criar a partilha \\\\corp.local\\Shares\\Vendas com leitura para todos os comerciais (G-Sales) e escrita para os gestores (G-Sales-Managers), seguindo o modelo AGDLP.",
    scenarioEn: "Create the share \\\\corp.local\\Shares\\Vendas with read access for all sales reps (G-Sales) and write access for managers (G-Sales-Managers), following the AGDLP model.",
    stepsPt: [
      "1. Criar pasta D:\\Shares\\Vendas no SRV01.",
      "2. Criar grupos Domain Local: DL-Vendas-R (read) e DL-Vendas-RW (write).",
      "3. Aninhar os grupos globais: G-Sales ∈ DL-Vendas-R, G-Sales-Managers ∈ DL-Vendas-RW.",
      "4. Aplicar NTFS aos DL (nunca aos utilizadores nem aos Globais).",
      "5. Publicar no DFS Namespace \\\\corp.local\\Shares.",
    ],
    stepsEn: [
      "1. Create folder D:\\Shares\\Vendas on SRV01.",
      "2. Create Domain Local groups: DL-Vendas-R (read) and DL-Vendas-RW (write).",
      "3. Nest the global groups: G-Sales ∈ DL-Vendas-R, G-Sales-Managers ∈ DL-Vendas-RW.",
      "4. Apply NTFS to the DL groups (never to users or Global groups).",
      "5. Publish on the DFS Namespace \\\\corp.local\\Shares.",
    ],
    scriptTitlePt: "Partilha AGDLP (PowerShell)",
    scriptTitleEn: "AGDLP share (PowerShell)",
    script: `# 1) Pasta + Share oculta
New-Item D:\\Shares\\Vendas -ItemType Directory
New-SmbShare -Name "Vendas$" -Path "D:\\Shares\\Vendas" \`
  -ChangeAccess "Authenticated Users"

# 2) Domain Local groups na OU Groups
New-ADGroup -Name "DL-Vendas-R"  -GroupScope DomainLocal \`
  -Path "OU=Groups,OU=Corp,DC=corp,DC=local"
New-ADGroup -Name "DL-Vendas-RW" -GroupScope DomainLocal \`
  -Path "OU=Groups,OU=Corp,DC=corp,DC=local"

# 3) AGDLP: aninhar Globais nos Domain Local
Add-ADGroupMember -Identity DL-Vendas-R  -Members G-Sales
Add-ADGroupMember -Identity DL-Vendas-RW -Members G-Sales-Managers

# 4) NTFS — só aos Domain Local
icacls D:\\Shares\\Vendas /inheritance:r \`
  /grant "CORP\\DL-Vendas-R:(OI)(CI)RX" \`
         "CORP\\DL-Vendas-RW:(OI)(CI)M"  \`
         "CORP\\Domain Admins:(OI)(CI)F"

# 5) Publicar no DFS-N
New-DfsnFolder -Path "\\\\corp.local\\Shares\\Vendas" \`
  -TargetPath "\\\\srv01\\Vendas$" -EnableTargetFailback $true`,
    resultPt: "Comerciais vêem a pasta como \\\\corp.local\\Shares\\Vendas com permissão de leitura; os gestores podem editar. Adicionar um novo comercial requer apenas pô-lo no G-Sales.",
    resultEn: "Reps see the folder as \\\\corp.local\\Shares\\Vendas with read access; managers can edit. Adding a new rep only requires placing them in G-Sales.",
    expectedOutput: `PS C:\\> Get-SmbShare Vendas$

Name    ScopeName Path                 Description
----    --------- ----                 -----------
Vendas$ *         D:\\Shares\\Vendas

PS C:\\> Get-ADGroupMember DL-Vendas-R  | Select -Expand Name
G-Sales
PS C:\\> Get-ADGroupMember DL-Vendas-RW | Select -Expand Name
G-Sales-Managers

PS C:\\> icacls D:\\Shares\\Vendas
D:\\Shares\\Vendas CORP\\DL-Vendas-R:(OI)(CI)(RX)
                  CORP\\DL-Vendas-RW:(OI)(CI)(M)
                  CORP\\Domain Admins:(OI)(CI)(F)

PS C:\\> Get-DfsnFolder \\\\corp.local\\Shares\\Vendas | ft Path,State
Path                              State
----                              -----
\\\\corp.local\\Shares\\Vendas       Online`,
    checklistPt: [
      "Get-SmbShare Vendas$ existe em SRV01.",
      "DL-Vendas-R contém G-Sales; DL-Vendas-RW contém G-Sales-Managers.",
      "icacls mostra permissões só nos DL (nunca nos Global).",
      "\\\\corp.local\\Shares\\Vendas resolve via DFS-N (Get-DfsnFolder).",
      "Comercial lê, gestor escreve; um user fora dos grupos recebe Access Denied.",
    ],
    checklistEn: [
      "Get-SmbShare Vendas$ exists on SRV01.",
      "DL-Vendas-R contains G-Sales; DL-Vendas-RW contains G-Sales-Managers.",
      "icacls shows permissions only on DL groups (never on Global).",
      "\\\\corp.local\\Shares\\Vendas resolves via DFS-N (Get-DfsnFolder).",
      "A rep can read, a manager can write; a user outside the groups gets Access Denied.",
    ],
  },
  {
    id: "gpo-baseline",
    titlePt: "Exemplo 4 — GPO de baseline de segurança para estações de trabalho",
    titleEn: "Example 4 — Security baseline GPO for workstations",
    scenarioPt: "Forçar bloqueio automático após 10 min de inactividade, desactivar SMBv1, exigir BitLocker, impedir USB de massa em estações comuns.",
    scenarioEn: "Force auto-lock after 10 min idle, disable SMBv1, require BitLocker and block USB mass storage on standard workstations.",
    stepsPt: [
      "1. Criar GPO 'WKS-SEC-Baseline' e ligar à OU=Computers,OU=Corp.",
      "2. Activar Screen Saver com timeout 600s e password required.",
      "3. Desactivar SMBv1 client/server via registry.",
      "4. Activar BitLocker em modo TPM + PIN, com escrow das chaves no AD.",
      "5. Bloquear USBSTOR via Device Installation Restrictions.",
    ],
    stepsEn: [
      "1. Create GPO 'WKS-SEC-Baseline' and link to OU=Computers,OU=Corp.",
      "2. Enable Screen Saver with 600s timeout and password required.",
      "3. Disable SMBv1 client/server via registry.",
      "4. Enable BitLocker in TPM + PIN mode, with key escrow to AD.",
      "5. Block USBSTOR via Device Installation Restrictions.",
    ],
    scriptTitlePt: "Aplicação automatizada da baseline",
    scriptTitleEn: "Automated baseline application",
    script: `# Criar e ligar a GPO
$gpo = New-GPO -Name "WKS-SEC-Baseline" -Comment "CIS-aligned baseline"
New-GPLink -Name $gpo.DisplayName \`
  -Target "OU=Computers,OU=Corp,DC=corp,DC=local" -LinkEnabled Yes

# 1) Auto-lock após 10 min
Set-GPRegistryValue -Name $gpo.DisplayName \`
  -Key "HKCU\\Control Panel\\Desktop" \`
  -ValueName ScreenSaveTimeOut -Type String -Value "600"
Set-GPRegistryValue -Name $gpo.DisplayName \`
  -Key "HKCU\\Control Panel\\Desktop" \`
  -ValueName ScreenSaverIsSecure -Type String -Value "1"

# 2) Desactivar SMBv1
Set-GPRegistryValue -Name $gpo.DisplayName \`
  -Key "HKLM\\SYSTEM\\CurrentControlSet\\Services\\LanmanServer\\Parameters" \`
  -ValueName SMB1 -Type DWord -Value 0

# 3) Bloquear USB mass storage
Set-GPRegistryValue -Name $gpo.DisplayName \`
  -Key "HKLM\\SYSTEM\\CurrentControlSet\\Services\\USBSTOR" \`
  -ValueName Start -Type DWord -Value 4

# 4) Forçar aplicação imediata no piloto
Invoke-Command -ComputerName PC-PILOT01 -ScriptBlock { gpupdate /force }`,
    resultPt: "Em ≤ 90 minutos todas as estações na OU recebem a baseline. gpresult /h prova a aplicação e o Event Log regista a alteração de política.",
    resultEn: "Within ≤ 90 minutes every workstation in the OU receives the baseline. gpresult /h proves application and the Event Log records the policy change.",
    expectedOutput: `PS C:\\> Get-GPO -Name "WKS-SEC-Baseline" | ft DisplayName,GpoStatus

DisplayName          GpoStatus
-----------          ---------
WKS-SEC-Baseline     AllSettingsEnabled

PS C:\\> Get-GPInheritance -Target "OU=Computers,OU=Corp,DC=corp,DC=local" | Select -Expand GpoLinks | ft DisplayName,Enabled
DisplayName        Enabled
-----------        -------
WKS-SEC-Baseline   True

C:\\> gpresult /R /SCOPE COMPUTER
Applied Group Policy Objects
    WKS-SEC-Baseline
    Default Domain Policy

C:\\> reg query "HKLM\\SYSTEM\\CurrentControlSet\\Services\\USBSTOR" /v Start
    Start    REG_DWORD    0x4`,
    checklistPt: [
      "Get-GPO devolve GpoStatus=AllSettingsEnabled.",
      "Get-GPInheritance confirma link à OU=Computers,OU=Corp.",
      "gpresult /R num cliente lista a GPO WKS-SEC-Baseline.",
      "reg query USBSTOR retorna Start=0x4 (bloqueado).",
      "SMBv1 já não aparece em Get-WindowsOptionalFeature nas estações.",
    ],
    checklistEn: [
      "Get-GPO returns GpoStatus=AllSettingsEnabled.",
      "Get-GPInheritance confirms link to OU=Computers,OU=Corp.",
      "gpresult /R on a client lists the WKS-SEC-Baseline GPO.",
      "reg query USBSTOR returns Start=0x4 (blocked).",
      "SMBv1 no longer appears in Get-WindowsOptionalFeature on workstations.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Lab — step-by-step bring-up                                                */
/* -------------------------------------------------------------------------- */

const LAB_STEPS = [
  { titlePt: "1. Preparar DC01", titleEn: "1. Prepare DC01", bodyPt: "IP estático 10.0.0.10 /24, gateway 10.0.0.1, DNS 127.0.0.1. Renomeia para DC01 e reinicia.", bodyEn: "Static IP 10.0.0.10 /24, gateway 10.0.0.1, DNS 127.0.0.1. Rename to DC01 and reboot." },
  { titlePt: "2. Instalar AD DS + DNS", titleEn: "2. Install AD DS + DNS", bodyPt: "Install-WindowsFeature AD-Domain-Services -IncludeManagementTools  →  Install-ADDSForest -DomainName 'corp.local' -InstallDns.", bodyEn: "Install-WindowsFeature AD-Domain-Services -IncludeManagementTools  →  Install-ADDSForest -DomainName 'corp.local' -InstallDns." },
  { titlePt: "3. Criar OUs e grupos", titleEn: "3. Create OUs and groups", bodyPt: "Cria OU=Corp, sub-OUs Users/Groups/Computers/Servers, e grupos globais G-IT e G-Sales.", bodyEn: "Create OU=Corp with child OUs Users/Groups/Computers/Servers, and global groups G-IT and G-Sales." },
  { titlePt: "4. Criar utilizadores", titleEn: "4. Create users", bodyPt: "New-ADUser para o admin (sec-admin) e contas de utilizador. Adiciona ao grupo certo.", bodyEn: "New-ADUser for the admin (sec-admin) plus user accounts. Add each to the right group." },
  { titlePt: "5. DHCP", titleEn: "5. DHCP", bodyPt: "Install-WindowsFeature DHCP  →  Add-DhcpServerInDC  →  Add-DhcpServerv4Scope (10.0.0.100-200).", bodyEn: "Install-WindowsFeature DHCP  →  Add-DhcpServerInDC  →  Add-DhcpServerv4Scope (10.0.0.100-200)." },
  { titlePt: "6. SRV01 — File Server + IIS", titleEn: "6. SRV01 — File Server + IIS", bodyPt: "Join no domínio, instala File Server + FSRM + IIS. Cria partilha Departamentos$ e o site intranet.", bodyEn: "Join the domain, install File Server + FSRM + IIS. Create the Departamentos$ share and the intranet site." },
  { titlePt: "7. GPOs", titleEn: "7. GPOs", bodyPt: "Cria GPO Baseline (LAPS, BitLocker), GPO Mapped Drives e GPO Audit Policy. Liga às OUs respectivas.", bodyEn: "Create a Baseline GPO (LAPS, BitLocker), a Mapped Drives GPO and an Audit Policy GPO. Link them to the right OUs." },
  { titlePt: "8. Cliente Windows 10/11", titleEn: "8. Windows 10/11 client", bodyPt: "DHCP automático → recebe IP, DNS e suffix. Add-Computer -DomainName corp.local -Restart. Login com ana.silva.", bodyEn: "DHCP picks up IP, DNS and suffix automatically. Add-Computer -DomainName corp.local -Restart. Sign in as ana.silva." },
  { titlePt: "9. Validação", titleEn: "9. Validation", bodyPt: "dcdiag /v, repadmin /replsummary, Get-DhcpServerv4Statistics, Test-NetConnection intranet.corp.local -Port 443.", bodyEn: "dcdiag /v, repadmin /replsummary, Get-DhcpServerv4Statistics, Test-NetConnection intranet.corp.local -Port 443." },
];

const RESOURCES = [
  { namePt: "Microsoft Learn — Active Directory Domain Services", nameEn: "Microsoft Learn — Active Directory Domain Services", url: "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/active-directory-domain-services" },
  { namePt: "Microsoft Learn — DNS Server", nameEn: "Microsoft Learn — DNS Server", url: "https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-top" },
  { namePt: "Microsoft Learn — DHCP", nameEn: "Microsoft Learn — DHCP", url: "https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-top" },
  { namePt: "Microsoft Learn — IIS", nameEn: "Microsoft Learn — IIS", url: "https://learn.microsoft.com/en-us/iis/" },
  { namePt: "Microsoft Learn — Group Policy", nameEn: "Microsoft Learn — Group Policy", url: "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/hh831791(v=ws.11)" },
  { namePt: "Microsoft Security Baselines (SCT)", nameEn: "Microsoft Security Baselines (SCT)", url: "https://www.microsoft.com/en-us/download/details.aspx?id=55319" },
  { namePt: "PowerShell — Módulo ActiveDirectory", nameEn: "PowerShell — ActiveDirectory module", url: "https://learn.microsoft.com/en-us/powershell/module/activedirectory/" },
  { namePt: "LAPS — Local Administrator Password Solution", nameEn: "LAPS — Local Administrator Password Solution", url: "https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview" },
];

/* -------------------------------------------------------------------------- */
/* Module → matching doc cards (used by per-module tabs)                      */
/* -------------------------------------------------------------------------- */

const MODULE_DOCS: Record<string, string[]> = {
  ad: ["winsrv-adds", "winsrv-ou"],
  users: ["winsrv-users"],
  dns: ["winsrv-dns"],
  dhcp: ["winsrv-dhcp"],
  iis: ["winsrv-iis"],
  gpo: ["winsrv-gpo"],
  fs: ["winsrv-fs"],
};

function DocCardArticle({ card }: { card: DocCard }) {
  const { t } = useLang();
  return (
    <article className="rounded-lg border border-border bg-card p-5">
      <header className="flex items-center justify-between gap-3 mb-3 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          <card.icon className="h-5 w-5 text-primary shrink-0" />
          <h3 className="font-mono font-semibold text-primary text-lg truncate">
            {t(card.titlePt, card.titleEn)}
          </h3>
        </div>
        <ToolExplainer toolKey={card.key} explanation={card.explain} />
      </header>
      <ul className="space-y-1.5 list-none">
        {(t(card.bodyPt.join("||"), card.bodyEn.join("||"))).split("||").map((line, i) => (
          <li key={i} className="text-sm text-foreground/90 leading-relaxed flex gap-2">
            <span className="text-primary/60 select-none">•</span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function ModulePanel({ moduleKey, commands, cmdTitlePt, cmdTitleEn }: {
  moduleKey: keyof typeof MODULE_DOCS;
  commands: Command[];
  cmdTitlePt: string;
  cmdTitleEn: string;
}) {
  const cards = DOCS.filter((d) => MODULE_DOCS[moduleKey].includes(d.key));
  return (
    <div className="space-y-6">
      {cards.map((c) => <DocCardArticle key={c.key} card={c} />)}
      <CommandList commands={commands} titlePt={cmdTitlePt} titleEn={cmdTitleEn} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Practical example card — checklist + PDF + .ps1 download + expected output */
/* -------------------------------------------------------------------------- */

function escapeHtml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function downloadBlob(filename: string, mime: string, content: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function ExampleCard({ ex, idx }: { ex: Example; idx: number }) {
  const { t, pick, pickAny } = useLang();
  const storageKey = `winsrv-example-check:${ex.id}`;
  const [checked, setChecked] = useState<boolean[]>(() => {
    if (typeof window === "undefined") return ex.checklistPt.map(() => false);
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as boolean[];
        if (Array.isArray(parsed) && parsed.length === ex.checklistPt.length) return parsed;
      }
    } catch { /* ignore */ }
    return ex.checklistPt.map(() => false);
  });

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(checked)); } catch { /* ignore */ }
  }, [checked, storageKey]);

  const checklist = pickAny(ex.checklistPt, ex.checklistEn);
  const steps = pickAny(ex.stepsPt, ex.stepsEn);
  const title = pick(ex.titlePt, ex.titleEn);
  const scenario = pick(ex.scenarioPt, ex.scenarioEn);
  const result = pick(ex.resultPt, ex.resultEn);
  const scriptTitle = pick(ex.scriptTitlePt, ex.scriptTitleEn);

  const doneCount = checked.filter(Boolean).length;
  const pct = Math.round((doneCount / checklist.length) * 100);

  const toggleAt = (i: number) =>
    setChecked((prev) => prev.map((v, j) => (j === i ? !v : v)));

  const downloadPs1 = () => {
    const header = `<# ${title}\n   ${scenario}\n   Cenário / Scenario: CyberPro Student — Windows Server\n#>\n\n`;
    downloadBlob(`${ex.id}.ps1`, "text/plain;charset=utf-8", header + ex.script + "\n");
  };

  const downloadPdf = () => {
    const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
<style>
  body{font-family:Arial,sans-serif;margin:40px;color:#0f172a;line-height:1.5;}
  h1{font-size:20px;color:#1e40af;border-bottom:2px solid #1e40af;padding-bottom:8px;}
  h2{font-size:14px;color:#1e40af;margin-top:24px;border-bottom:1px solid #cbd5e1;padding-bottom:4px;}
  pre{background:#0f172a;color:#f1f5f9;padding:12px;border-radius:6px;font-size:11px;overflow-x:auto;white-space:pre-wrap;}
  ol,ul{padding-left:22px;}
  li{margin:4px 0;font-size:12px;}
  .box{border:1px solid #cbd5e1;background:#f8fafc;padding:10px 12px;border-radius:6px;font-size:12px;}
  .footer{margin-top:32px;font-size:10px;color:#94a3b8;text-align:center;}
</style></head><body>
<h1>${escapeHtml(title)}</h1>
<h2>${t("Cenário", "Scenario")}</h2>
<div class="box">${escapeHtml(scenario)}</div>
<h2>${t("Passos", "Steps")}</h2>
<ol>${steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
<h2>${escapeHtml(scriptTitle)}</h2>
<pre>${escapeHtml(ex.script)}</pre>
<h2>${t("Checklist de validação", "Validation checklist")}</h2>
<ul>${checklist.map((c) => `<li>☐ ${escapeHtml(c)}</li>`).join("")}</ul>
<h2>${t("Output esperado", "Expected output")}</h2>
<pre>${escapeHtml(ex.expectedOutput)}</pre>
<h2>${t("Resultado esperado", "Expected result")}</h2>
<div class="box">${escapeHtml(result)}</div>
<p class="footer">CyberPro Student — Windows Server — ${t("Gerado automaticamente", "Auto-generated")}</p>
<p style="text-align:right;font-size:9px;color:#94a3b8;margin-top:4px;">Designed with 💙 by jpg.fernandes@gmail.com</p>
</body></html>`;
    downloadBlob(`${ex.id}.html`, "text/html", html);
  };

  return (
    <article className="rounded-lg border border-border bg-card p-5 space-y-4">
      <header className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          <Lightbulb className="h-5 w-5 text-warning shrink-0" />
          <h3 className="font-mono font-semibold text-primary text-lg">{title}</h3>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={downloadPs1}
            className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-all"
            title={t("Descarregar script PowerShell", "Download PowerShell script")}
          >
            <Download className="h-3.5 w-3.5" />
            .ps1
          </button>
          <button
            onClick={downloadPdf}
            className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-all"
            title={t("Exportar cenário para PDF", "Export scenario to PDF")}
          >
            <FileText className="h-3.5 w-3.5" />
            PDF
          </button>
        </div>
      </header>

      <div className="rounded-md border border-primary/20 bg-primary/5 p-3">
        <div className="text-[11px] uppercase tracking-wider text-primary font-semibold mb-1">
          {t("Cenário", "Scenario")}
        </div>
        <p className="text-sm text-foreground/90 leading-relaxed">{scenario}</p>
      </div>

      <div>
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
          {t("Passos", "Steps")}
        </div>
        <ol className="space-y-1.5 list-none">
          {steps.map((line, i) => (
            <li key={i} className="text-sm text-foreground/90 leading-relaxed">{line}</li>
          ))}
        </ol>
      </div>

      <div>
        <div className="text-[11px] uppercase tracking-wider text-accent font-semibold mb-2">{scriptTitle}</div>
        <pre className="rounded-md border border-border/60 bg-background/80 p-3 text-[12px] font-mono text-foreground/90 overflow-x-auto whitespace-pre"><code>{ex.script}</code></pre>
      </div>

      <div className="rounded-md border border-emerald-500/20 bg-emerald-500/5 p-3">
        <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-emerald-500 font-semibold">
            <CheckSquare className="h-3.5 w-3.5" />
            {t("Checklist de validação", "Validation checklist")}
          </div>
          <span className="text-[11px] font-mono text-muted-foreground tabular-nums">
            {doneCount}/{checklist.length} · {pct}%
          </span>
        </div>
        <ul className="space-y-1.5">
          {checklist.map((line, i) => (
            <li key={i}>
              <label className="flex items-start gap-2 cursor-pointer text-sm leading-relaxed group">
                <input
                  type="checkbox"
                  checked={checked[i] ?? false}
                  onChange={() => toggleAt(i)}
                  className="mt-0.5 h-4 w-4 rounded border-border accent-emerald-500 cursor-pointer"
                />
                <span className={checked[i] ? "line-through text-muted-foreground" : "text-foreground/90"}>{line}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
          {t("Output esperado (consola)", "Expected console output")}
        </div>
        <pre className="rounded-md border border-border/60 bg-background/80 p-3 text-[11px] font-mono text-foreground/80 overflow-x-auto whitespace-pre"><code>{ex.expectedOutput}</code></pre>
      </div>

      <div className="rounded-md border border-accent/20 bg-accent/5 p-3">
        <div className="text-[11px] uppercase tracking-wider text-accent font-semibold mb-1">
          {t("Resultado esperado", "Expected result")}
        </div>
        <p className="text-sm text-foreground/90 leading-relaxed">{result}</p>
      </div>
    </article>
  );
}


export default function WindowsServerPage() {
  const { t } = useLang();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          {t("Windows Server — Pequena Rede", "Windows Server — Small Network")}
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          {t(
            "Guia prático para montar uma pequena rede Windows Server: Active Directory, OUs, utilizadores, DNS, DHCP, IIS, GPOs e File Server. Inclui exemplos PowerShell, casos práticos end-to-end e um laboratório passo-a-passo.",
            "Practical guide for building a small Windows Server network: Active Directory, OUs, users, DNS, DHCP, IIS, GPOs and File Server. Includes PowerShell examples, end-to-end practical scenarios and a step-by-step lab.",
          )}
        </p>
      </header>

      <section className="rounded-lg border border-primary/30 bg-primary/5 p-5">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="font-mono font-semibold text-primary">
            {t("Cenário de referência", "Reference scenario")}
          </h2>
        </div>
        <ul className="space-y-1.5">
          {(t(SCENARIO.pt.join("||"), SCENARIO.en.join("||"))).split("||").map((line, i) => (
            <li key={i} className="text-sm text-foreground/90 bg-background/60 border border-border/50 rounded px-3 py-1.5 leading-relaxed">
              {line}
            </li>
          ))}
        </ul>
      </section>

      <Tabs defaultValue="docs" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="docs">{t("Documentação", "Documentation")}</TabsTrigger>
          <TabsTrigger value="examples">{t("Exemplos práticos", "Practical examples")}</TabsTrigger>
          <TabsTrigger value="ad">AD / OUs</TabsTrigger>
          <TabsTrigger value="users">{t("Utilizadores", "Users")}</TabsTrigger>
          <TabsTrigger value="dns">DNS</TabsTrigger>
          <TabsTrigger value="dhcp">DHCP</TabsTrigger>
          <TabsTrigger value="iis">IIS</TabsTrigger>
          <TabsTrigger value="gpo">GPO</TabsTrigger>
          <TabsTrigger value="fs">{t("File Server", "File Server")}</TabsTrigger>
          <TabsTrigger value="lab">Lab</TabsTrigger>
          <TabsTrigger value="learn">
            <GraduationCap className="h-3.5 w-3.5 mr-1" />
            {t("Quiz & Flashcards", "Quiz & Flashcards")}
          </TabsTrigger>
          <TabsTrigger value="recursos">{t("Recursos", "Resources")}</TabsTrigger>
        </TabsList>

        <TabsContent value="docs" className="space-y-6 mt-6">
          {DOCS.map((card) => (
            <article key={card.key} className="rounded-lg border border-border bg-card p-5">
              <header className="flex items-center justify-between gap-3 mb-3 flex-wrap">
                <div className="flex items-center gap-2 min-w-0">
                  <card.icon className="h-5 w-5 text-primary shrink-0" />
                  <h3 className="font-mono font-semibold text-primary text-lg truncate">
                    {t(card.titlePt, card.titleEn)}
                  </h3>
                </div>
                <ToolExplainer toolKey={card.key} explanation={card.explain} />
              </header>
              <ul className="space-y-1.5 list-none">
                {(t(card.bodyPt.join("||"), card.bodyEn.join("||"))).split("||").map((line, i) => (
                  <li key={i} className="text-sm text-foreground/90 leading-relaxed flex gap-2">
                    <span className="text-primary/60 select-none">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </TabsContent>

        <TabsContent value="examples" className="space-y-6 mt-6">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t(
              "Casos práticos end-to-end — cada exemplo descreve o cenário, os passos lógicos, o script PowerShell completo e o resultado esperado.",
              "End-to-end practical scenarios — each example describes the scenario, the logical steps, the full PowerShell script and the expected result.",
            )}
          </p>
          {EXAMPLES.map((ex, idx) => (
            <article key={idx} className="rounded-lg border border-border bg-card p-5 space-y-4">
              <header className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-warning shrink-0" />
                <h3 className="font-mono font-semibold text-primary text-lg">
                  {t(ex.titlePt, ex.titleEn)}
                </h3>
              </header>

              <div className="rounded-md border border-primary/20 bg-primary/5 p-3">
                <div className="text-[11px] uppercase tracking-wider text-primary font-semibold mb-1">
                  {t("Cenário", "Scenario")}
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {t(ex.scenarioPt, ex.scenarioEn)}
                </p>
              </div>

              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                  {t("Passos", "Steps")}
                </div>
                <ol className="space-y-1.5 list-none">
                  {(t(ex.stepsPt.join("||"), ex.stepsEn.join("||"))).split("||").map((line, i) => (
                    <li key={i} className="text-sm text-foreground/90 leading-relaxed">{line}</li>
                  ))}
                </ol>
              </div>

              <div>
                <div className="text-[11px] uppercase tracking-wider text-accent font-semibold mb-2">
                  {t(ex.scriptTitlePt, ex.scriptTitleEn)}
                </div>
                <pre className="rounded-md border border-border/60 bg-background/80 p-3 text-[12px] font-mono text-foreground/90 overflow-x-auto whitespace-pre"><code>{ex.script}</code></pre>
              </div>

              <div className="rounded-md border border-accent/20 bg-accent/5 p-3">
                <div className="text-[11px] uppercase tracking-wider text-accent font-semibold mb-1">
                  {t("Resultado esperado", "Expected result")}
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {t(ex.resultPt, ex.resultEn)}
                </p>
              </div>
            </article>
          ))}
        </TabsContent>

        <TabsContent value="ad" className="mt-6">
          <CommandList commands={CMDS_AD} titlePt="PowerShell — AD DS e OUs" titleEn="PowerShell — AD DS and OUs" />
        </TabsContent>
        <TabsContent value="users" className="mt-6">
          <CommandList commands={CMDS_USERS} titlePt="PowerShell — Utilizadores e grupos" titleEn="PowerShell — Users and groups" />
        </TabsContent>
        <TabsContent value="dns" className="mt-6">
          <CommandList commands={CMDS_DNS} titlePt="PowerShell — DNS" titleEn="PowerShell — DNS" />
        </TabsContent>
        <TabsContent value="dhcp" className="mt-6">
          <CommandList commands={CMDS_DHCP} titlePt="PowerShell — DHCP" titleEn="PowerShell — DHCP" />
        </TabsContent>
        <TabsContent value="iis" className="mt-6">
          <CommandList commands={CMDS_IIS} titlePt="PowerShell — IIS" titleEn="PowerShell — IIS" />
        </TabsContent>
        <TabsContent value="gpo" className="mt-6">
          <CommandList commands={CMDS_GPO} titlePt="PowerShell — GPOs" titleEn="PowerShell — GPOs" />
        </TabsContent>
        <TabsContent value="fs" className="mt-6">
          <CommandList commands={CMDS_FS} titlePt="PowerShell — File Server" titleEn="PowerShell — File Server" />
        </TabsContent>

        <TabsContent value="lab" className="space-y-3 mt-6">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t(
              "Sequência recomendada para ter uma rede funcional em ~2 horas num lab Hyper-V / VMware / VirtualBox.",
              "Recommended sequence for a working network in ~2 hours on a Hyper-V / VMware / VirtualBox lab.",
            )}
          </p>
          {LAB_STEPS.map((step, idx) => (
            <div key={idx} className="rounded-lg border border-border bg-card p-4">
              <div className="font-mono font-semibold text-primary mb-1">
                {t(step.titlePt, step.titleEn)}
              </div>
              <div className="text-sm text-foreground/90 leading-relaxed">
                {t(step.bodyPt, step.bodyEn)}
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="recursos" className="space-y-2 mt-6">
          {RESOURCES.map((r, i) => (
            <a
              key={i}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg border border-border bg-card p-3 text-sm hover:border-primary/40 hover:bg-primary/5 transition-colors"
            >
              <span className="font-mono text-primary">{t(r.namePt, r.nameEn)}</span>
              <span className="text-muted-foreground"> — {r.url}</span>
            </a>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
