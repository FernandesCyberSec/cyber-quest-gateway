import { useLang } from "@/contexts/LanguageContext";
import { CommandList, type Command } from "@/components/CommandList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Server, Users, Network, Globe, ShieldCheck, FolderTree, BookOpen, Workflow,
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
  icon: typeof Server;
  titlePt: string;
  titleEn: string;
  bodyPt: string[];
  bodyEn: string[];
}

const DOCS: DocCard[] = [
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
/* Lab — step-by-step bring-up                                                */
/* -------------------------------------------------------------------------- */

const LAB_STEPS = [
  {
    titlePt: "1. Preparar DC01", titleEn: "1. Prepare DC01",
    bodyPt: "IP estático 10.0.0.10 /24, gateway 10.0.0.1, DNS 127.0.0.1. Renomeia para DC01 e reinicia.",
    bodyEn: "Static IP 10.0.0.10 /24, gateway 10.0.0.1, DNS 127.0.0.1. Rename to DC01 and reboot.",
  },
  {
    titlePt: "2. Instalar AD DS + DNS", titleEn: "2. Install AD DS + DNS",
    bodyPt: "Install-WindowsFeature AD-Domain-Services -IncludeManagementTools  →  Install-ADDSForest -DomainName 'corp.local' -InstallDns.",
    bodyEn: "Install-WindowsFeature AD-Domain-Services -IncludeManagementTools  →  Install-ADDSForest -DomainName 'corp.local' -InstallDns.",
  },
  {
    titlePt: "3. Criar OUs e grupos", titleEn: "3. Create OUs and groups",
    bodyPt: "Cria OU=Corp, sub-OUs Users/Groups/Computers/Servers, e grupos globais G-IT e G-Sales.",
    bodyEn: "Create OU=Corp with child OUs Users/Groups/Computers/Servers, and global groups G-IT and G-Sales.",
  },
  {
    titlePt: "4. Criar utilizadores", titleEn: "4. Create users",
    bodyPt: "New-ADUser para o admin (sec-admin) e contas de utilizador. Adiciona ao grupo certo.",
    bodyEn: "New-ADUser for the admin (sec-admin) plus user accounts. Add each to the right group.",
  },
  {
    titlePt: "5. DHCP", titleEn: "5. DHCP",
    bodyPt: "Install-WindowsFeature DHCP  →  Add-DhcpServerInDC  →  Add-DhcpServerv4Scope (10.0.0.100-200).",
    bodyEn: "Install-WindowsFeature DHCP  →  Add-DhcpServerInDC  →  Add-DhcpServerv4Scope (10.0.0.100-200).",
  },
  {
    titlePt: "6. SRV01 — File Server + IIS", titleEn: "6. SRV01 — File Server + IIS",
    bodyPt: "Join no domínio, instala File Server + FSRM + IIS. Cria partilha Departamentos$ e o site intranet.",
    bodyEn: "Join the domain, install File Server + FSRM + IIS. Create the Departamentos$ share and the intranet site.",
  },
  {
    titlePt: "7. GPOs", titleEn: "7. GPOs",
    bodyPt: "Cria GPO Baseline (LAPS, BitLocker), GPO Mapped Drives e GPO Audit Policy. Liga às OUs respectivas.",
    bodyEn: "Create a Baseline GPO (LAPS, BitLocker), a Mapped Drives GPO and an Audit Policy GPO. Link them to the right OUs.",
  },
  {
    titlePt: "8. Cliente Windows 10/11", titleEn: "8. Windows 10/11 client",
    bodyPt: "DHCP automático → recebe IP, DNS e suffix. Add-Computer -DomainName corp.local -Restart. Login com ana.silva.",
    bodyEn: "DHCP picks up IP, DNS and suffix automatically. Add-Computer -DomainName corp.local -Restart. Sign in as ana.silva.",
  },
  {
    titlePt: "9. Validação", titleEn: "9. Validation",
    bodyPt: "dcdiag /v, repadmin /replsummary, Get-DhcpServerv4Statistics, Test-NetConnection intranet.corp.local -Port 443.",
    bodyEn: "dcdiag /v, repadmin /replsummary, Get-DhcpServerv4Statistics, Test-NetConnection intranet.corp.local -Port 443.",
  },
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

export default function WindowsServerPage() {
  const { t } = useLang();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          {t("Windows Server — Pequena Rede", "Windows Server — Small Network")}
        </h1>
        <p className="text-muted-foreground">
          {t(
            "Guia prático para montar uma pequena rede Windows Server: Active Directory, OUs, utilizadores, DNS, DHCP, IIS, GPOs e File Server. Inclui exemplos PowerShell e um laboratório passo-a-passo.",
            "Practical guide for building a small Windows Server network: Active Directory, OUs, users, DNS, DHCP, IIS, GPOs and File Server. Includes PowerShell examples and a step-by-step lab.",
          )}
        </p>
      </div>

      <div className="rounded-lg border border-primary/30 bg-primary/5 p-5">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="font-mono font-semibold text-primary">
            {t("Cenário de referência", "Reference scenario")}
          </h2>
        </div>
        <ul className="space-y-1.5">
          {(t(SCENARIO.pt.join("||"), SCENARIO.en.join("||"))).split("||").map((line, i) => (
            <li key={i} className="text-sm text-muted-foreground bg-muted rounded px-3 py-1.5 font-mono">
              {line}
            </li>
          ))}
        </ul>
      </div>

      <Tabs defaultValue="docs" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="docs">{t("Documentação", "Documentation")}</TabsTrigger>
          <TabsTrigger value="ad">AD / OUs</TabsTrigger>
          <TabsTrigger value="users">{t("Utilizadores", "Users")}</TabsTrigger>
          <TabsTrigger value="dns">DNS</TabsTrigger>
          <TabsTrigger value="dhcp">DHCP</TabsTrigger>
          <TabsTrigger value="iis">IIS</TabsTrigger>
          <TabsTrigger value="gpo">GPO</TabsTrigger>
          <TabsTrigger value="fs">{t("File Server", "File Server")}</TabsTrigger>
          <TabsTrigger value="lab">Lab</TabsTrigger>
          <TabsTrigger value="recursos">{t("Recursos", "Resources")}</TabsTrigger>
        </TabsList>

        <TabsContent value="docs" className="space-y-6 mt-6">
          {DOCS.map((card, idx) => (
            <div key={idx} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center gap-2 mb-3">
                <card.icon className="h-5 w-5 text-primary" />
                <h3 className="font-mono font-semibold text-primary text-lg">
                  {t(card.titlePt, card.titleEn)}
                </h3>
              </div>
              <div className="space-y-1.5">
                {(t(card.bodyPt.join("||"), card.bodyEn.join("||"))).split("||").map((line, i) => (
                  <div key={i} className="text-sm text-muted-foreground bg-muted rounded px-3 py-1.5 font-mono">
                    {line}
                  </div>
                ))}
              </div>
            </div>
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
          <p className="text-sm text-muted-foreground">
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
              <div className="text-sm text-muted-foreground font-mono">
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
