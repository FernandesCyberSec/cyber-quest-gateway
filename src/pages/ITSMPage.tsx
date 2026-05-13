import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ExternalLink, Wrench, Info, ShieldCheck, Lightbulb, BookOpen } from "lucide-react";
import { LegislationSummaryDialog } from "@/components/LegislationSummaryDialog";

interface ItsmTool {
  name: string;
  url: string;
  license: string;
  stack: string;
  descPt: string;
  descEn: string;
  highlights: { pt: string; en: string }[];
  useCasesPt: string;
  useCasesEn: string;
}

/**
 * Detailed usage instructions per tool (install → configure → operate).
 * Keyed by tool name; resolved at render time. Bilingual (FR falls back to EN).
 */
const TOOL_INSTRUCTIONS: Record<string, { pt: string[]; en: string[] }> = {
  "GLPI": {
    pt: [
      "1. Pré-requisitos: servidor Linux (Debian/Ubuntu/RHEL), PHP ≥ 8.1, MariaDB/MySQL ≥ 10.5 e Apache/Nginx com HTTPS (Let's Encrypt).",
      "2. Instalar via Docker oficial (mais simples): `docker run -d -p 80:80 -v glpi_data:/var/www/html diouxx/glpi`. Em alternativa, descarregar o tarball oficial e descompactar em `/var/www/glpi`.",
      "3. Aceder a `https://<servidor>/glpi`, escolher idioma (PT-PT), aceitar licença, configurar a base de dados e criar a primeira conta de administrador.",
      "4. Imediatamente após a instalação: alterar todas as palavras-passe por defeito (glpi/glpi, tech/tech, normal/normal, post-only/postonly) e remover o ficheiro `install/install.php`.",
      "5. Configurar autenticação federada: Configuração → Autenticação → LDAP/Active Directory ou SSO SAML, e ativar 2FA para perfis administrativos.",
      "6. Criar Entidades (multi-tenant), Grupos, Perfis e Categorias de tickets antes de abrir o Service Desk a utilizadores.",
      "7. Configurar SLAs e calendários de negócio (Configuração → Níveis de serviço) e ativar a Knowledge Base interna.",
      "8. Instalar plugins úteis a partir do Marketplace: GLPI Inventory (descoberta), Formcreator (formulários), Behaviors, More Reporting, Fields.",
      "9. Implementar inventário automático: instalar o agente GLPI nos endpoints (Windows MSI / Linux deb-rpm / macOS pkg) apontando para `https://<servidor>/glpi/front/inventory.php`.",
      "10. Operação diária: abrir tickets via portal self-service ou email-to-ticket, aplicar regras de atribuição, consultar dashboards e exportar relatórios em PDF/CSV.",
      "11. Backups diários da BD (`mysqldump`) e da pasta `files/`, com retenção alinhada com RGPD; testar restauro mensalmente.",
      "12. Atualizações: subscrever security advisories no glpi-project.org e aplicar minor releases mensalmente.",
    ],
    en: [
      "1. Prerequisites: Linux server (Debian/Ubuntu/RHEL), PHP ≥ 8.1, MariaDB/MySQL ≥ 10.5 and Apache/Nginx with HTTPS (Let's Encrypt).",
      "2. Install via official Docker (simplest): `docker run -d -p 80:80 -v glpi_data:/var/www/html diouxx/glpi`. Alternatively, download the official tarball and extract under `/var/www/glpi`.",
      "3. Open `https://<server>/glpi`, pick language, accept the licence, configure the database and create the first admin account.",
      "4. Right after install: change all default passwords (glpi/glpi, tech/tech, normal/normal, post-only/postonly) and delete `install/install.php`.",
      "5. Configure federated auth: Setup → Authentication → LDAP/Active Directory or SAML SSO, and enable 2FA for admin profiles.",
      "6. Create Entities (multi-tenant), Groups, Profiles and Ticket Categories before opening the Service Desk to users.",
      "7. Configure SLAs and business calendars (Setup → Service levels) and enable the internal Knowledge Base.",
      "8. Install helpful plugins from the Marketplace: GLPI Inventory (discovery), Formcreator, Behaviors, More Reporting, Fields.",
      "9. Roll out automated inventory: install the GLPI agent on endpoints (Windows MSI / Linux deb-rpm / macOS pkg) pointing to `https://<server>/glpi/front/inventory.php`.",
      "10. Day-to-day: open tickets via self-service portal or email-to-ticket, apply assignment rules, review dashboards and export PDF/CSV reports.",
      "11. Daily DB backups (`mysqldump`) plus `files/` folder, GDPR-aligned retention; test restore monthly.",
      "12. Updates: subscribe to security advisories on glpi-project.org and apply minor releases monthly.",
    ],
  },
  "OTRS Community / Znuny": {
    pt: [
      "1. Usar o fork Znuny (mantido) — esquecer o instalador legacy da OTRS AG.",
      "2. Instalar via repositório oficial Znuny para Debian/Ubuntu (`apt install znuny`) ou via Docker `znuny/znuny:latest`.",
      "3. Configurar PostgreSQL como base de dados (recomendado) e Apache + mod_perl como web server.",
      "4. Aceder ao web installer em `http://<servidor>/otrs/installer.pl` e completar wizard (BD, mail, root@localhost).",
      "5. Pós-instalação: alterar a password do utilizador `root@localhost`, criar agentes reais e desativar root.",
      "6. Configurar Filas (Queues), Serviços, SLAs, Tipos e Estados via System Configuration.",
      "7. Ativar módulos ITSM oficiais: Change Management, Configuration Management (CMDB), Service Catalogue, Knowledge Base.",
      "8. Integrar email (PostMaster + IMAP/POP3) e LDAP/AD em `Customer User → Backend`.",
      "9. Modelar workflows com o Process Management gráfico (BPMN-like) para fluxos de aprovação.",
      "10. Operação: triagem de tickets em filas, escalonamento por SLA, KB pública para deflexão.",
      "11. Hardening: HTTPS obrigatório, cookies SameSite=Strict, limitar `AdminURL`, ativar logs de auditoria e enviar para SIEM.",
      "12. Backups: `pg_dump` + `/opt/otrs/var/article/` (anexos); aplicar patches Znuny LTS.",
    ],
    en: [
      "1. Use the maintained Znuny fork — drop the legacy OTRS AG installer.",
      "2. Install via official Znuny repo for Debian/Ubuntu (`apt install znuny`) or Docker `znuny/znuny:latest`.",
      "3. Use PostgreSQL as the database (recommended) and Apache + mod_perl as the web server.",
      "4. Open the web installer at `http://<server>/otrs/installer.pl` and complete the wizard (DB, mail, root@localhost).",
      "5. Post-install: change the `root@localhost` password, create real agents and disable root.",
      "6. Configure Queues, Services, SLAs, Types and States via System Configuration.",
      "7. Enable official ITSM modules: Change Management, Configuration Management (CMDB), Service Catalogue, Knowledge Base.",
      "8. Integrate email (PostMaster + IMAP/POP3) and LDAP/AD via `Customer User → Backend`.",
      "9. Model workflows with the graphical Process Management (BPMN-like) for approval flows.",
      "10. Operation: triage tickets in queues, SLA-based escalation, public KB for deflection.",
      "11. Hardening: enforce HTTPS, SameSite=Strict cookies, restrict `AdminURL`, enable audit logs and ship to SIEM.",
      "12. Backups: `pg_dump` + `/opt/otrs/var/article/` (attachments); apply Znuny LTS patches.",
    ],
  },
  "iTop (Combodo)": {
    pt: [
      "1. Instalar via Docker oficial: `docker compose up -d` com a imagem `combodo/itop:latest` + MariaDB.",
      "2. Aceder a `http://<servidor>/setup` para correr o wizard: escolher idioma (PT), licença, BD e módulos a ativar (Service Management for Service Providers / Enterprise / Customers).",
      "3. Criar a Organização raiz, definir tipos de Configuration Items relevantes (Server, VirtualMachine, Application Solution, Person, Location, Network device).",
      "4. Importar CIs em massa via CSV (Data Administration → CSV Import) ou via Data Synchronization (vCenter, AD, Discovery).",
      "5. Modelar relações de impacto entre CIs — base do diferencial do iTop face a outras CMDBs.",
      "6. Configurar processos ITIL: Incident, Service Request, Change (normal/standard/emergency), Problem, com workflows e estados.",
      "7. Ativar Portal self-service (`/portal`) para utilizadores finais abrirem pedidos de serviço.",
      "8. Integrar autenticação LDAP/AD (`config-itop.php` → `allowed_login_types`).",
      "9. Antes de aprovar Changes, usar o ecrã de Impact Analysis para visualizar serviços/clientes afetados.",
      "10. Expor a API REST (`/webservices/rest.php`) para integrar com monitorização e ITSM externo.",
      "11. Hardening: HTTPS obrigatório, desativar `setup` após instalação, restringir `/webservices/` por IP, MFA via reverse proxy.",
      "12. Backups: dump MySQL + pasta `data/` (anexos); aplicar releases trimestrais.",
    ],
    en: [
      "1. Install via official Docker: `docker compose up -d` with image `combodo/itop:latest` + MariaDB.",
      "2. Open `http://<server>/setup` to run the wizard: pick language, accept licence, configure DB and select modules (Service Management for Service Providers / Enterprise / Customers).",
      "3. Create the root Organization, define relevant CI types (Server, VirtualMachine, Application Solution, Person, Location, Network device).",
      "4. Bulk-import CIs via CSV (Data Administration → CSV Import) or Data Synchronization (vCenter, AD, Discovery).",
      "5. Model impact relationships between CIs — this is iTop's main differentiator over other CMDBs.",
      "6. Configure ITIL processes: Incident, Service Request, Change (normal/standard/emergency), Problem, with workflows and states.",
      "7. Enable the self-service Portal (`/portal`) for end users to raise service requests.",
      "8. Integrate LDAP/AD authentication (`config-itop.php` → `allowed_login_types`).",
      "9. Before approving Changes, use the Impact Analysis screen to view affected services/customers.",
      "10. Expose the REST API (`/webservices/rest.php`) to integrate with monitoring and external ITSM.",
      "11. Hardening: enforce HTTPS, disable `setup` after install, restrict `/webservices/` by IP, MFA via reverse proxy.",
      "12. Backups: MySQL dump + `data/` folder (attachments); apply quarterly releases.",
    ],
  },
  "Zammad": {
    pt: [
      "1. Instalar via Docker Compose oficial (`zammad/zammad-docker-compose`) com PostgreSQL, Elasticsearch, Memcached, Redis.",
      "2. Aceder a `http://<servidor>:8080`, criar a primeira conta admin, definir nome da organização e fuso horário.",
      "3. Configurar canais: Email (IMAP/SMTP), Web Chat, Telegram, WhatsApp Business, X/Twitter, Facebook, Telefone (CTI).",
      "4. Criar Grupos (≈ filas), Roles, Macros, Triggers e Schedulers para automatizar atribuição e respostas.",
      "5. Definir SLAs com calendários de negócio (Admin → Manage → SLAs).",
      "6. Ativar a Knowledge Base interna multilingue (Admin → Knowledge Base) e publicar artigos PT/EN.",
      "7. Integrar com GitHub/GitLab/Jira via webhooks para tickets ligados a issues técnicas.",
      "8. Habilitar SSO (SAML, OAuth) e 2FA para todos os agentes.",
      "9. Operação: pesquisa instantânea full-text via Elasticsearch, gestão omnichannel num único timeline por cliente.",
      "10. Auditoria RGPD: cada ticket regista alterações, ativar Time Accounting e Data Privacy (anonimização ao pedido).",
      "11. Backups via `zammad backup` (dump BD + ficheiros + Elasticsearch index).",
      "12. Updates: seguir releases mensais no GitHub `zammad/zammad`; sempre testar em staging antes de produção.",
    ],
    en: [
      "1. Install via the official Docker Compose stack (`zammad/zammad-docker-compose`) with PostgreSQL, Elasticsearch, Memcached, Redis.",
      "2. Open `http://<server>:8080`, create the first admin account, set organization name and time zone.",
      "3. Configure channels: Email (IMAP/SMTP), Web Chat, Telegram, WhatsApp Business, X/Twitter, Facebook, Phone (CTI).",
      "4. Create Groups (≈ queues), Roles, Macros, Triggers and Schedulers to automate routing and replies.",
      "5. Define SLAs with business calendars (Admin → Manage → SLAs).",
      "6. Enable the internal multilingual Knowledge Base (Admin → Knowledge Base) and publish EN/PT articles.",
      "7. Integrate with GitHub/GitLab/Jira via webhooks for tickets linked to technical issues.",
      "8. Enable SSO (SAML, OAuth) and 2FA for every agent.",
      "9. Operation: instant full-text search via Elasticsearch, single omnichannel timeline per customer.",
      "10. GDPR audit: every ticket logs changes; enable Time Accounting and Data Privacy (anonymization on request).",
      "11. Backups via `zammad backup` (DB dump + files + Elasticsearch index).",
      "12. Updates: follow monthly releases at GitHub `zammad/zammad`; always test in staging before production.",
    ],
  },
  "OpenProject": {
    pt: [
      "1. Instalar via pacote oficial (`apt install openproject`) ou Docker `openproject/community:latest`.",
      "2. Configurar PostgreSQL ≥ 13 e reverse-proxy Nginx com HTTPS.",
      "3. No primeiro acesso, criar o utilizador admin (`admin/admin`) e mudar a password imediatamente.",
      "4. Definir Tipos de Trabalho (Work Package Types) alinhados com ITIL: Change, Release, Incident, Task, Milestone.",
      "5. Criar Estados, Workflows e Roles por tipo de projeto (Waterfall vs. Agile).",
      "6. Ativar módulos: Gantt, Boards (Kanban/Scrum), Time tracking, Cost reporting, Wiki, Meetings.",
      "7. Importar utilizadores via LDAP/AD; ativar SSO SAML/OAuth (Microsoft Entra, Google, Keycloak).",
      "8. Para Release Management ITIL: criar projetos pai (Release vN) com sub-projetos por componente; usar baselines para snapshots aprovados.",
      "9. Integrar com GitHub/GitLab para criar Work Packages a partir de issues e PRs.",
      "10. Backups via `openproject run backup` (BD + anexos + repositórios).",
      "11. Hardening: forçar HTTPS, ativar `force_ssl`, configurar CSP estrita e 2FA obrigatório.",
      "12. Updates: seguir releases trimestrais; comunidade ativa no community.openproject.org.",
    ],
    en: [
      "1. Install via the official package (`apt install openproject`) or Docker `openproject/community:latest`.",
      "2. Set up PostgreSQL ≥ 13 and an Nginx reverse-proxy with HTTPS.",
      "3. On first login, create the admin user (`admin/admin`) and change the password immediately.",
      "4. Define Work Package Types aligned with ITIL: Change, Release, Incident, Task, Milestone.",
      "5. Create States, Workflows and Roles per project type (Waterfall vs. Agile).",
      "6. Enable modules: Gantt, Boards (Kanban/Scrum), Time tracking, Cost reporting, Wiki, Meetings.",
      "7. Import users via LDAP/AD; enable SAML/OAuth SSO (Microsoft Entra, Google, Keycloak).",
      "8. For ITIL Release Management: create parent projects (Release vN) with sub-projects per component; use baselines for approved snapshots.",
      "9. Integrate with GitHub/GitLab to create Work Packages from issues and PRs.",
      "10. Backups via `openproject run backup` (DB + attachments + repositories).",
      "11. Hardening: force HTTPS, enable `force_ssl`, set a strict CSP and mandatory 2FA.",
      "12. Updates: follow quarterly releases; active community at community.openproject.org.",
    ],
  },
  "Snipe-IT": {
    pt: [
      "1. Instalar via Docker oficial: `docker run -d -p 80:80 snipe/snipe-it` com base de dados MariaDB/MySQL.",
      "2. Configurar `.env`: `APP_URL`, `APP_KEY` (gerar com `php artisan key:generate`), credenciais BD e SMTP.",
      "3. Aceder à URL pública para correr migrations e criar a primeira conta admin.",
      "4. Modelar Categorias, Fabricantes (Manufacturers), Modelos, Status Labels e Localizações antes de importar ativos.",
      "5. Importar ativos em massa via CSV (Admin → Importar) — modelo descarregável na própria interface.",
      "6. Configurar QR/Barcode labels (Admin → Settings → Labels) para inventário físico com scanner móvel.",
      "7. Ativar alertas de garantia (warranty), EOL e expiração de licenças por email.",
      "8. Operação: check-out de equipamento por utilizador, registo de aceitação digital, histórico completo por ativo.",
      "9. Integrar autenticação LDAP/AD ou SAML SSO (Admin → LDAP/SAML).",
      "10. Ativar 2FA TOTP para todos os admins (Settings → Security).",
      "11. Backups via `php artisan snipeit:backup` (BD + uploads + .env); replicar para storage off-site.",
      "12. Updates: seguir GitHub `snipe/snipe-it` e aplicar releases LTS.",
    ],
    en: [
      "1. Install via official Docker: `docker run -d -p 80:80 snipe/snipe-it` with a MariaDB/MySQL database.",
      "2. Configure `.env`: `APP_URL`, `APP_KEY` (`php artisan key:generate`), DB and SMTP credentials.",
      "3. Open the public URL to run migrations and create the first admin account.",
      "4. Model Categories, Manufacturers, Models, Status Labels and Locations before importing assets.",
      "5. Bulk-import assets via CSV (Admin → Import) — downloadable template in the UI.",
      "6. Configure QR/Barcode labels (Admin → Settings → Labels) for physical inventory with a mobile scanner.",
      "7. Enable warranty, EOL and license expiry email alerts.",
      "8. Operation: check-out gear per user, digital acceptance, full per-asset history.",
      "9. Integrate LDAP/AD or SAML SSO authentication (Admin → LDAP/SAML).",
      "10. Enable TOTP 2FA for every admin (Settings → Security).",
      "11. Backups via `php artisan snipeit:backup` (DB + uploads + .env); replicate to off-site storage.",
      "12. Updates: follow GitHub `snipe/snipe-it` and apply LTS releases.",
    ],
  },
  "Request Tracker (RT)": {
    pt: [
      "1. Instalar via repositório (Debian: `apt install request-tracker5`) ou Docker `bestpractical/rt:5`.",
      "2. Configurar PostgreSQL como BD (recomendado) e Apache + mod_perl ou nginx + PSGI/Plack.",
      "3. Editar `RT_SiteConfig.pm`: `$WebDomain`, `$WebPort`, `$DatabaseHost`, `$Organization`, `$rtname`.",
      "4. Correr `rt-setup-database --action init` para criar schema; depois aceder e mudar a password de `root`.",
      "5. Criar Filas (Queues), Custom Fields, Lifecycles e Scrips em Perl para automações.",
      "6. Para CSIRTs: instalar a extensão RTIR (`RT-Extension-RTIR`) — adiciona Incident Reports, Incidents, Investigations, Blocks.",
      "7. Configurar `rt-mailgate` no postfix para email-to-ticket multi-fila.",
      "8. Integrar autenticação via `RT::Authen::ExternalAuth` (LDAP/AD) ou `RT::Authen::OAuth2`.",
      "9. Operação: tickets multi-fila com Custom Fields, dashboards com SQL queries (TicketSQL).",
      "10. Hardening: HTTPS obrigatório, segregar `/REST/2.0/` por IP, ativar logs de auditoria.",
      "11. Backups: `pg_dump rt5` + `/opt/rt5/local/`; testar restauro mensalmente.",
      "12. Subscrever rt-announce@lists.bestpractical.com para advisories de segurança.",
    ],
    en: [
      "1. Install via repo (Debian: `apt install request-tracker5`) or Docker `bestpractical/rt:5`.",
      "2. Configure PostgreSQL as DB (recommended) and Apache + mod_perl or nginx + PSGI/Plack.",
      "3. Edit `RT_SiteConfig.pm`: `$WebDomain`, `$WebPort`, `$DatabaseHost`, `$Organization`, `$rtname`.",
      "4. Run `rt-setup-database --action init` to create the schema; then log in and change the `root` password.",
      "5. Create Queues, Custom Fields, Lifecycles and Perl Scrips for automations.",
      "6. For CSIRTs: install the RTIR extension (`RT-Extension-RTIR`) — adds Incident Reports, Incidents, Investigations, Blocks.",
      "7. Configure `rt-mailgate` in postfix for multi-queue email-to-ticket.",
      "8. Integrate auth via `RT::Authen::ExternalAuth` (LDAP/AD) or `RT::Authen::OAuth2`.",
      "9. Operation: multi-queue tickets with Custom Fields, dashboards using TicketSQL queries.",
      "10. Hardening: enforce HTTPS, segregate `/REST/2.0/` by IP, enable audit logs.",
      "11. Backups: `pg_dump rt5` + `/opt/rt5/local/`; test restore monthly.",
      "12. Subscribe to rt-announce@lists.bestpractical.com for security advisories.",
    ],
  },
  "osTicket": {
    pt: [
      "1. Descarregar o ZIP oficial em osticket.com/download e extrair em `/var/www/osticket`. Alternativa: Docker `osticket/osticket`.",
      "2. Pré-requisitos: PHP ≥ 7.4, MySQL/MariaDB, Apache/Nginx com HTTPS.",
      "3. Aceder a `http://<servidor>/setup/install.php` e completar o wizard (BD, primeiro admin, URL).",
      "4. Após instalação: apagar a pasta `setup/`, mudar permissões de `include/ost-config.php` para 0644.",
      "5. Configurar Departamentos, SLAs, Help Topics, Filtros e Auto-Responders.",
      "6. Adicionar contas de email (POP3/IMAP) para email-to-ticket.",
      "7. Personalizar formulários por Help Topic com Custom Fields.",
      "8. Ativar a Knowledge Base interna e FAQs públicas.",
      "9. Instalar a tradução PT-PT a partir de osticket.com/download (módulo de idioma).",
      "10. Operação: triagem em filas, escalonamento por SLA, portal self-service para clientes.",
      "11. Hardening: HTTPS obrigatório, restringir `scp/` por IP, ativar reCAPTCHA, ativar 2FA via plugin.",
      "12. Backups: `mysqldump` + pasta `attachments/`; aplicar releases de segurança imediatamente.",
    ],
    en: [
      "1. Download the official ZIP from osticket.com/download and extract under `/var/www/osticket`. Alternative: Docker `osticket/osticket`.",
      "2. Prerequisites: PHP ≥ 7.4, MySQL/MariaDB, Apache/Nginx with HTTPS.",
      "3. Open `http://<server>/setup/install.php` and complete the wizard (DB, first admin, URL).",
      "4. After install: delete the `setup/` folder, set `include/ost-config.php` permissions to 0644.",
      "5. Configure Departments, SLAs, Help Topics, Filters and Auto-Responders.",
      "6. Add email accounts (POP3/IMAP) for email-to-ticket.",
      "7. Customize forms per Help Topic with Custom Fields.",
      "8. Enable the internal Knowledge Base and public FAQs.",
      "9. Install the EN/PT translation from osticket.com/download (language module).",
      "10. Operation: triage in queues, SLA-based escalation, self-service portal for customers.",
      "11. Hardening: enforce HTTPS, restrict `scp/` by IP, enable reCAPTCHA, enable 2FA via plugin.",
      "12. Backups: `mysqldump` + `attachments/` folder; apply security releases immediately.",
    ],
  },
  "Spiceworks Cloud Help Desk": {
    pt: [
      "1. Criar conta gratuita em spiceworks.com/free-help-desk-software (não há instalação local — é SaaS).",
      "2. Verificar o domínio de email da organização e configurar reencaminhamento (forward) para o endereço fornecido pela Spiceworks.",
      "3. Convidar agentes (técnicos) por email — número ilimitado, sem custo.",
      "4. Definir Categorias, Prioridades e regras de atribuição automática.",
      "5. Configurar respostas rápidas (canned responses) e templates para issues recorrentes.",
      "6. Personalizar o portal self-service e a app móvel (iOS/Android) para os técnicos.",
      "7. Ligar à comunidade Spiceworks para aceder a scripts, scripts e revisões de produtos.",
      "8. Operação: tickets criados via email forward ou portal; aceitar publicidade contextual a profissionais TI (modelo de financiamento).",
      "9. ⚠️ Avaliar bem antes de adotar: dados ficam alojados pela Spiceworks (EUA) — verificar adequação RGPD e fazer DPIA.",
      "10. Não usar para dados sensíveis ou clínicos sem cláusulas contratuais adequadas.",
      "11. Não há backup local — exportar dados periodicamente via portal (CSV).",
      "12. Alternativa europeia self-hosted para os mesmos casos: Zammad ou GLPI.",
    ],
    en: [
      "1. Create a free account at spiceworks.com/free-help-desk-software (no local install — it's SaaS).",
      "2. Verify the organization's email domain and configure forwarding to the address provided by Spiceworks.",
      "3. Invite agents by email — unlimited, free.",
      "4. Define Categories, Priorities and auto-assignment rules.",
      "5. Configure canned responses and templates for recurring issues.",
      "6. Customize the self-service portal and the mobile app (iOS/Android) for agents.",
      "7. Link to the Spiceworks community to access scripts and product reviews.",
      "8. Operation: tickets created via email forward or portal; accept contextual ads targeting IT professionals (funding model).",
      "9. ⚠️ Evaluate carefully before adopting: data is hosted by Spiceworks (USA) — check GDPR adequacy and run a DPIA.",
      "10. Do not use for sensitive or clinical data without appropriate contractual clauses.",
      "11. No local backup — export data periodically via the portal (CSV).",
      "12. Self-hosted European alternative for the same use cases: Zammad or GLPI.",
    ],
  },
  "MantisBT": {
    pt: [
      "1. Descarregar o ZIP oficial em mantisbt.org e extrair em `/var/www/mantis`. Alternativa: Docker `vimagick/mantisbt`.",
      "2. Pré-requisitos: PHP ≥ 7.4, MySQL/MariaDB/PostgreSQL, Apache/Nginx com HTTPS.",
      "3. Aceder a `http://<servidor>/mantis/admin/install.php` e completar o wizard (BD, admin).",
      "4. Após instalação: apagar a pasta `admin/`, definir `$g_administrator_email` em `config_inc.php`.",
      "5. Criar Projetos, Categorias, Versões e Custom Fields.",
      "6. Configurar Workflow de estados (status) por projeto: novo → atribuído → resolvido → fechado.",
      "7. Definir notificações por email, RSS e webhooks.",
      "8. Integrar autenticação LDAP via `$g_login_method = LDAP` em `config_inc.php`.",
      "9. Operação: gestão de bugs e Problems, roadmap e changelog gerados automaticamente.",
      "10. Hardening: HTTPS obrigatório, ativar reCAPTCHA, restringir `admin/` por IP, ativar logs.",
      "11. Backups: `mysqldump` + pasta de anexos.",
      "12. Updates: seguir mantisbt.org/blog/ para advisories e aplicar patches.",
    ],
    en: [
      "1. Download the official ZIP at mantisbt.org and extract under `/var/www/mantis`. Alternative: Docker `vimagick/mantisbt`.",
      "2. Prerequisites: PHP ≥ 7.4, MySQL/MariaDB/PostgreSQL, Apache/Nginx with HTTPS.",
      "3. Open `http://<server>/mantis/admin/install.php` and run the wizard (DB, admin).",
      "4. After install: delete the `admin/` folder, set `$g_administrator_email` in `config_inc.php`.",
      "5. Create Projects, Categories, Versions and Custom Fields.",
      "6. Configure the per-project status workflow: new → assigned → resolved → closed.",
      "7. Set notifications via email, RSS and webhooks.",
      "8. Integrate LDAP auth via `$g_login_method = LDAP` in `config_inc.php`.",
      "9. Operation: bug and Problem management, roadmap and changelog auto-generated.",
      "10. Hardening: enforce HTTPS, enable reCAPTCHA, restrict `admin/` by IP, enable logs.",
      "11. Backups: `mysqldump` + attachments folder.",
      "12. Updates: follow mantisbt.org/blog/ for advisories and apply patches.",
    ],
  },
  "Redmine": {
    pt: [
      "1. Instalar via pacote bitnami, Docker oficial (`redmine:latest`) ou via Bundler com Ruby ≥ 3.1.",
      "2. Configurar PostgreSQL ou MySQL e reverse-proxy Nginx com HTTPS.",
      "3. No primeiro acesso (`admin/admin`), mudar a password e configurar idioma PT-PT.",
      "4. Criar Projetos com Trackers (Bug, Feature, Support, Change), Estados de Workflow e Roles.",
      "5. Ativar módulos por projeto: Issues, Time tracking, Gantt, Calendar, News, Wiki, Repository.",
      "6. Integrar repositórios Git/SVN por projeto (`Settings → Repositories`).",
      "7. Configurar autenticação LDAP/AD em `Administração → LDAP authentication`.",
      "8. Instalar plugins úteis: Redmine Agile (Kanban/Scrum), CMDB, Helpdesk, Checklists.",
      "9. Operação: gestão de issues, time tracking por utilizador, roadmap automático.",
      "10. Hardening: HTTPS obrigatório, `force_default_language_for_anonymous = true`, ativar reCAPTCHA.",
      "11. Backups: dump BD + pasta `files/`; testar restauro.",
      "12. Updates: seguir redmine.org/news para advisories.",
    ],
    en: [
      "1. Install via Bitnami package, official Docker (`redmine:latest`) or Bundler with Ruby ≥ 3.1.",
      "2. Configure PostgreSQL or MySQL and an Nginx reverse-proxy with HTTPS.",
      "3. On first login (`admin/admin`), change the password and set language.",
      "4. Create Projects with Trackers (Bug, Feature, Support, Change), Workflow States and Roles.",
      "5. Enable per-project modules: Issues, Time tracking, Gantt, Calendar, News, Wiki, Repository.",
      "6. Integrate Git/SVN repositories per project (`Settings → Repositories`).",
      "7. Configure LDAP/AD auth in `Administration → LDAP authentication`.",
      "8. Install helpful plugins: Redmine Agile (Kanban/Scrum), CMDB, Helpdesk, Checklists.",
      "9. Operation: issue management, per-user time tracking, automatic roadmap.",
      "10. Hardening: enforce HTTPS, `force_default_language_for_anonymous = true`, enable reCAPTCHA.",
      "11. Backups: DB dump + `files/` folder; test restore.",
      "12. Updates: follow redmine.org/news for advisories.",
    ],
  },
  "Ralph (Allegro)": {
    pt: [
      "1. Instalar via Docker oficial: `docker run -d -p 8000:8000 allegro/ralph` com MySQL, Elasticsearch e Redis.",
      "2. Aceder a `http://<servidor>:8000` (`ralph/ralph`) e mudar a password imediatamente.",
      "3. Modelar a hierarquia DCIM: Data Centers → Server Rooms → Racks → Asset Position (U).",
      "4. Configurar IPAM: Networks, IP Addresses, VLANs com gestão de DHCP integrada.",
      "5. Modelar Manufacturers, Categories e Asset Models antes de importar ativos.",
      "6. Importar ativos via CSV (`/data_importer/`) ou via API REST (Django REST Framework).",
      "7. Ativar discovery automático SCAN (SSH/SNMP/IPMI) para enriquecer CMDB com dados de hardware reais.",
      "8. Registar Purchase Orders, Suppliers, Support Contracts para gestão de ciclo de vida completo.",
      "9. Integrar autenticação LDAP/AD em `settings.py` (`AUTH_LDAP_SERVER_URI`).",
      "10. Operação: gestão de datacenter, transferências entre racks, retirada (decommission) de ativos.",
      "11. Hardening: HTTPS obrigatório, segregar API por IP, MFA via reverse proxy.",
      "12. Backups: dump MySQL + Elasticsearch snapshot; aplicar releases major anuais.",
    ],
    en: [
      "1. Install via official Docker: `docker run -d -p 8000:8000 allegro/ralph` with MySQL, Elasticsearch and Redis.",
      "2. Open `http://<server>:8000` (`ralph/ralph`) and change the password immediately.",
      "3. Model the DCIM hierarchy: Data Centers → Server Rooms → Racks → Asset Position (U).",
      "4. Configure IPAM: Networks, IP Addresses, VLANs with integrated DHCP management.",
      "5. Model Manufacturers, Categories and Asset Models before importing assets.",
      "6. Import assets via CSV (`/data_importer/`) or REST API (Django REST Framework).",
      "7. Enable automated SCAN discovery (SSH/SNMP/IPMI) to enrich CMDB with real hardware data.",
      "8. Register Purchase Orders, Suppliers, Support Contracts for full lifecycle management.",
      "9. Integrate LDAP/AD auth in `settings.py` (`AUTH_LDAP_SERVER_URI`).",
      "10. Operation: datacenter management, rack-to-rack transfers, asset decommission.",
      "11. Hardening: enforce HTTPS, segregate API by IP, MFA via reverse proxy.",
      "12. Backups: MySQL dump + Elasticsearch snapshot; apply major annual releases.",
    ],
  },
};

const ITSM_TOOLS: ItsmTool[] = [
  {
    name: "GLPI",
    url: "https://glpi-project.org/",
    license: "GPL v3",
    stack: "PHP · MariaDB/MySQL · Apache/Nginx",
    descPt:
      "Plataforma open-source de ITSM e gestão de ativos extremamente completa, mantida por uma comunidade ativa em França e usada em milhares de organizações públicas e PMEs em toda a Europa. Cobre Service Desk, CMDB, Asset Management, contratos e financeiros num único produto, e expande-se através de um marketplace oficial de plugins.",
    descEn:
      "Very complete open-source ITSM and asset management platform, backed by an active French community and deployed in thousands of public-sector and SME organizations across Europe. Covers Service Desk, CMDB, Asset Management, contracts and financials in a single product, extensible via an official plugin marketplace.",
    highlights: [
      { pt: "Service Desk completo: tickets, SLAs, escalonamento, satisfação", en: "Full Service Desk: tickets, SLAs, escalation, satisfaction surveys" },
      { pt: "Inventário automático com plugin GLPI Inventory / FusionInventory (agente Windows/Linux/Mac)", en: "Automated inventory via GLPI Inventory / FusionInventory agent (Windows/Linux/Mac)" },
      { pt: "CMDB com relações entre CIs e impacto em tickets", en: "CMDB with CI relationships and ticket impact view" },
      { pt: "Plugins ITIL: Change, Problem, KEDB, Field Service, Project Management", en: "ITIL plugins: Change, Problem, KEDB, Field Service, Project Management" },
      { pt: "Multi-entidade (multi-tenant) com permissões granulares por perfil", en: "Multi-entity (multi-tenant) with granular per-profile permissions" },
      { pt: "Autenticação LDAP, Active Directory, SSO SAML/OAuth", en: "LDAP, Active Directory, SAML/OAuth SSO authentication" },
      { pt: "Disponível em PT-PT e dezenas de idiomas; documentação extensa", en: "Available in EN, PT and dozens of languages; extensive documentation" },
    ],
    useCasesPt:
      "Service Desk de Câmaras Municipais, escolas, universidades e PMEs; gestão de parque informático com inventário automático e contratos de manutenção.",
    useCasesEn:
      "Service Desk for municipalities, schools, universities and SMEs; IT asset management with automated inventory and maintenance contracts.",
  },
  {
    name: "OTRS Community / Znuny",
    url: "https://www.znuny.org/",
    license: "GPL v3 (Znuny fork)",
    stack: "Perl · PostgreSQL/MySQL/Oracle · Apache",
    descPt:
      "Sistema clássico de ticketing nascido em 2001 (OTRS). Após o fecho da edição comunitária pela OTRS AG, o fork Znuny (mantido pela Znuny GmbH) garante continuidade open-source, com correções de segurança e novos módulos. Conhecido pela robustez em ambientes de elevado volume e pela conformidade ITIL nos módulos ITSM.",
    descEn:
      "Classic ticketing system born in 2001 (OTRS). After OTRS AG closed the community edition, the Znuny fork (maintained by Znuny GmbH) guarantees open-source continuity with security fixes and new modules. Known for robustness in high-volume environments and ITIL compliance in its ITSM modules.",
    highlights: [
      { pt: "Filas (Queues), serviços, SLAs, calendários e regras de escalonamento", en: "Queues, services, SLAs, calendars and escalation rules" },
      { pt: "Process Management gráfico (BPMN-like) para fluxos customizados", en: "Graphical Process Management (BPMN-like) for custom workflows" },
      { pt: "Módulos ITSM oficiais: Change, Configuration, Service Catalog, KB", en: "Official ITSM modules: Change, Configuration, Service Catalog, KB" },
      { pt: "Integração nativa com email (POP3/IMAP/SMTP), LDAP, AD e webservices REST/SOAP", en: "Native integration with email (POP3/IMAP/SMTP), LDAP, AD and REST/SOAP web services" },
      { pt: "Multi-tenant com Customer Companies e portais self-service", en: "Multi-tenant with Customer Companies and self-service portals" },
      { pt: "Generic Interface para integrações custom e automações", en: "Generic Interface for custom integrations and automations" },
    ],
    useCasesPt:
      "Service Desk corporativo de grande escala; CSIRTs governamentais e equipas de privacidade que precisam de auditoria detalhada de tickets.",
    useCasesEn:
      "Large-scale corporate Service Desk; government CSIRTs and privacy teams requiring detailed ticket auditing.",
  },
  {
    name: "iTop (Combodo)",
    url: "https://www.combodo.com/itop",
    license: "AGPL v3",
    stack: "PHP · MySQL/MariaDB · Apache/Nginx",
    descPt:
      "ITSM open-source da francesa Combodo, único na sua categoria pela ênfase no CMDB orientado a serviço. Permite modelar dezenas de tipos de Configuration Items, calcular impacto automático para Changes e Incidents e produzir mapas visuais de dependências. Frequentemente escolhido por operadores de telecomunicações e MSPs.",
    descEn:
      "Open-source ITSM from French vendor Combodo, unique in its category for a service-oriented CMDB. Allows modeling dozens of CI types, automatically computing impact for Changes and Incidents and producing visual dependency maps. Frequently chosen by telecom operators and MSPs.",
    highlights: [
      { pt: "CMDB modelável com Servers, VMs, Apps, Contracts, Persons, Locations, Network devices", en: "Customizable CMDB with Servers, VMs, Apps, Contracts, Persons, Locations, Network devices" },
      { pt: "Impact Analysis automática: ver serviços afetados antes de aprovar um Change", en: "Automatic Impact Analysis: see affected services before approving a Change" },
      { pt: "Compliance ITIL: Incident, Problem, Change, Service Request, Knowledge", en: "ITIL compliance: Incident, Problem, Change, Service Request, Knowledge" },
      { pt: "Portal self-service para utilizadores finais e API REST/JSON nativa", en: "Self-service portal for end users and native REST/JSON API" },
      { pt: "Data Synchronization para alimentar CMDB a partir de outras fontes (vCenter, Discovery)", en: "Data Synchronization to feed CMDB from other sources (vCenter, Discovery)" },
      { pt: "Edição Community gratuita; versões iTop Hub/Pro pagas para suporte enterprise", en: "Free Community edition; paid iTop Hub/Pro versions for enterprise support" },
    ],
    useCasesPt:
      "Operadores telco com milhares de serviços e dependências; MSPs multi-cliente com CMDB partilhada; equipas que precisam de mapas de impacto realistas.",
    useCasesEn:
      "Telco operators with thousands of services and dependencies; multi-tenant MSPs with shared CMDB; teams requiring realistic impact maps.",
  },
  {
    name: "Zammad",
    url: "https://zammad.org/",
    license: "AGPL v3",
    stack: "Ruby on Rails · PostgreSQL · Elasticsearch",
    descPt:
      "Help desk e ticketing moderno, alemão, com interface rápida em React e arquitetura preparada para conversação omnichannel. Substituto frequente de produtos legados (OTRS) quando se procura UX moderna, pesquisa instantânea e bom suporte a chat e telefone (CTI). Utilizado por equipas de Customer Support e ITSM em PMEs e fundações.",
    descEn:
      "Modern German help desk and ticketing, with fast React UI and an architecture geared for omnichannel conversation. A frequent replacement for legacy products (OTRS) when modern UX, instant search and good chat/phone (CTI) support are required. Used by Customer Support and ITSM teams in SMEs and foundations.",
    highlights: [
      { pt: "Multi-canal: email, web chat ao vivo, Telegram, WhatsApp, X/Twitter, Facebook, telefone (CTI)", en: "Multi-channel: email, live web chat, Telegram, WhatsApp, X/Twitter, Facebook, phone (CTI)" },
      { pt: "Pesquisa instantânea full-text via Elasticsearch", en: "Instant full-text search via Elasticsearch" },
      { pt: "Knowledge Base multilingue integrada e portal self-service", en: "Integrated multilingual Knowledge Base and self-service portal" },
      { pt: "Triggers, schedulers, macros e SLAs com calendários de negócio", en: "Triggers, schedulers, macros and SLAs with business calendars" },
      { pt: "API REST completa, webhooks e integração nativa com GitLab, GitHub, Jira", en: "Complete REST API, webhooks and native integration with GitLab, GitHub, Jira" },
      { pt: "Gravação completa de auditoria por ticket (RGPD-friendly)", en: "Full per-ticket audit trail (GDPR-friendly)" },
    ],
    useCasesPt:
      "Help desk de fundações e ONGs; equipas de Customer Success que precisam de mistura de email + chat + telefone num só sítio.",
    useCasesEn:
      "Help desk for foundations and NGOs; Customer Success teams needing email + chat + phone in one place.",
  },
  {
    name: "OpenProject",
    url: "https://www.openproject.org/",
    license: "GPL v3",
    stack: "Ruby on Rails · PostgreSQL",
    descPt:
      "Plataforma alemã de gestão de projetos e portfólio com módulos que se ligam diretamente a fluxos ITIL — particularmente úteis para Release Management, Project Management e planeamento de Changes. Suporta metodologias clássicas (Waterfall/Gantt) e ágeis (Scrum/Kanban) na mesma instância e tem edição Community totalmente gratuita.",
    descEn:
      "German project and portfolio management platform with modules that link directly into ITIL flows — particularly useful for Release Management, Project Management and Change planning. Supports classic (Waterfall/Gantt) and agile (Scrum/Kanban) methodologies in the same instance, with a fully free Community edition.",
    highlights: [
      { pt: "Roadmaps, Gantt interativo, baseline e dependências entre tarefas", en: "Roadmaps, interactive Gantt, baselines and task dependencies" },
      { pt: "Boards Agile (Scrum, Kanban) com WIP limits", en: "Agile boards (Scrum, Kanban) with WIP limits" },
      { pt: "Time tracking, cost reporting e budgeting por projeto", en: "Time tracking, cost reporting and per-project budgeting" },
      { pt: "Integração com GitHub, GitLab, Nextcloud e SSO (SAML/OAuth)", en: "Integration with GitHub, GitLab, Nextcloud and SSO (SAML/OAuth)" },
      { pt: "Wiki, fóruns e meeting minutes integrados", en: "Integrated wiki, forums and meeting minutes" },
      { pt: "Self-hosted ou cloud europeu (hospedado na Alemanha — RGPD)", en: "Self-hosted or European cloud (hosted in Germany — GDPR)" },
    ],
    useCasesPt:
      "Planeamento de Changes e Releases ITIL; portfólios de projetos TI em organismos públicos europeus que precisam de soberania de dados.",
    useCasesEn:
      "ITIL Change and Release planning; IT project portfolios in European public bodies that require data sovereignty.",
  },
  {
    name: "Snipe-IT",
    url: "https://snipeitapp.com/",
    license: "AGPL v3",
    stack: "PHP (Laravel) · MySQL/MariaDB",
    descPt:
      "Aplicação dedicada a IT Asset Management (ITAM), focada em hardware, licenças, acessórios e consumíveis. Concebida para ser fácil de instalar (Docker oficial) e simples de operar — ideal para complementar ferramentas ITSM mais fracas em gestão de ativos. Usada por escolas, departamentos de TI e equipas de eventos para controlar parque de equipamentos.",
    descEn:
      "Application dedicated to IT Asset Management (ITAM), focused on hardware, licenses, accessories and consumables. Designed to be easy to install (official Docker image) and simple to operate — ideal to complement ITSM tools weak on asset management. Used by schools, IT departments and event teams to track equipment fleets.",
    highlights: [
      { pt: "Inventário de hardware, software, acessórios, consumíveis e componentes", en: "Inventory of hardware, software, accessories, consumables and components" },
      { pt: "Check-in/check-out de equipamento por utilizador com histórico completo", en: "Per-user equipment check-in/check-out with full history" },
      { pt: "Etiquetas QR/Barcode geradas automaticamente para inventário físico", en: "Auto-generated QR/Barcode labels for physical inventory" },
      { pt: "Alertas de garantia, EOL, vencimento de manutenção e renovação de licenças", en: "Alerts for warranty, EOL, maintenance expiry and license renewal" },
      { pt: "Importações em massa via CSV e API REST documentada (Swagger)", en: "Bulk CSV imports and documented REST API (Swagger)" },
      { pt: "Autenticação LDAP/AD, SAML SSO, 2FA TOTP", en: "LDAP/AD, SAML SSO, TOTP 2FA authentication" },
    ],
    useCasesPt:
      "Gestão de parque de portáteis em escolas e municípios; controlo de equipamento de eventos e laboratórios; auditoria de licenças.",
    useCasesEn:
      "Laptop fleet management in schools and municipalities; event and lab equipment tracking; software license auditing.",
  },
  {
    name: "Request Tracker (RT)",
    url: "https://bestpractical.com/request-tracker",
    license: "GPL v2",
    stack: "Perl · PostgreSQL/MySQL · Apache + mod_perl/FastCGI",
    descPt:
      "Sistema de ticketing maduro da norte-americana Best Practical, no mercado desde 1996. Famoso pela flexibilidade radical: cada workflow, lifecycle, scrip ou portlet pode ser personalizado em Perl. Usado por universidades de topo (MIT, Berkeley), ISPs, NRENs e equipas NOC/SOC. A extensão RTIR é uma das ferramentas open-source de referência para CSIRTs e CERTs nacionais.",
    descEn:
      "Mature ticketing system from US vendor Best Practical, in the market since 1996. Famous for radical flexibility: every workflow, lifecycle, scrip or portlet can be customized in Perl. Used by top universities (MIT, Berkeley), ISPs, NRENs and NOC/SOC teams. The RTIR extension is a reference open-source tool for CSIRTs and national CERTs.",
    highlights: [
      { pt: "Workflows e lifecycles totalmente programáveis (scrips em Perl)", en: "Fully programmable workflows and lifecycles (scrips in Perl)" },
      { pt: "Multi-fila com permissões granulares por grupo, role e atributo de ticket", en: "Multi-queue with granular permissions per group, role and ticket attribute" },
      { pt: "RTIR (Request Tracker for Incident Response) — gestão de incidentes para CSIRTs", en: "RTIR (Request Tracker for Incident Response) — incident management for CSIRTs" },
      { pt: "REST 2 API, command-line client (rt) e integração com email muito robusta", en: "REST 2 API, command-line client (rt) and very robust email integration" },
      { pt: "Custom Fields ilimitados, dashboards e relatórios SQL custom", en: "Unlimited Custom Fields, dashboards and custom SQL reports" },
      { pt: "Suporte comercial e RT-as-a-Service disponíveis pela Best Practical", en: "Commercial support and RT-as-a-Service available from Best Practical" },
    ],
    useCasesPt:
      "CSIRTs e CERTs nacionais (com RTIR); ticketing académico em universidades; equipas NOC de ISPs e NRENs.",
    useCasesEn:
      "National CSIRTs and CERTs (with RTIR); academic ticketing in universities; ISP and NREN NOC teams.",
  },
  {
    name: "osTicket",
    url: "https://osticket.com/",
    license: "GPL v2",
    stack: "PHP · MySQL/MariaDB · Apache/Nginx",
    descPt:
      "Help desk gratuito e leve, dos mais fáceis de instalar (PHP/MySQL clássico). Ideal como porta de entrada para PMEs que ainda gerem suporte por email partilhado e querem ganhar histórico, SLAs e métricas. Tem uma comunidade muito grande, traduções para dezenas de idiomas (incluindo PT-PT) e uma versão cloud paga para quem não quer auto-alojar.",
    descEn:
      "Free lightweight help desk, one of the easiest to install (classic PHP/MySQL). Ideal as an entry point for SMBs still managing support via shared email who want to gain history, SLAs and metrics. Large community, translations into dozens of languages (including PT-PT), and a paid cloud edition for those who don't want to self-host.",
    highlights: [
      { pt: "Filas, departamentos, agentes, SLAs e horários de funcionamento", en: "Queues, departments, agents, SLAs and business hours" },
      { pt: "Formulários customizados por tópico de ajuda (Help Topic)", en: "Custom forms per Help Topic" },
      { pt: "Auto-resposta, auto-atribuição e regras de filtro avançadas", en: "Auto-response, auto-assignment and advanced filter rules" },
      { pt: "Knowledge Base interna e FAQs públicas", en: "Internal Knowledge Base and public FAQs" },
      { pt: "Portal de cliente self-service com criação de tickets", en: "Self-service customer portal with ticket creation" },
      { pt: "Tradução PT-PT disponível e comunidade ativa há mais de 15 anos", en: "PT-PT translation available and active community for 15+ years" },
    ],
    useCasesPt:
      "PMEs a sair do email partilhado para um help desk estruturado; suporte interno de RH/Financeiro além de TI.",
    useCasesEn:
      "SMBs moving from shared inbox to a structured help desk; internal HR/Finance support beyond IT.",
  },
  {
    name: "Spiceworks Cloud Help Desk",
    url: "https://www.spiceworks.com/free-help-desk-software/",
    license: "Freemium (cloud gratuito, financiado por publicidade)",
    stack: "SaaS (cloud) — sem instalação local",
    descPt:
      "Help desk em cloud 100% gratuito, financiado por publicidade dirigida a profissionais de TI. Permite arrancar em minutos sem servidor próprio, ideal para sysadmins solo e PMEs muito pequenas. Vem acompanhado de uma das maiores comunidades online de TI do mundo, fórum onde milhares de admins partilham scripts, tickets de exemplo e boas práticas.",
    descEn:
      "100% free cloud help desk, funded by ads targeted at IT professionals. Lets you start in minutes without your own server, ideal for solo sysadmins and very small SMBs. Comes with one of the largest online IT communities in the world — a forum where thousands of admins share scripts, sample tickets and best practices.",
    highlights: [
      { pt: "Setup em minutos: criar conta, convidar agentes, encaminhar email", en: "Setup in minutes: create account, invite agents, forward email" },
      { pt: "Portal de utilizador final web e app móvel (iOS/Android) para agentes", en: "Web end-user portal and mobile app (iOS/Android) for agents" },
      { pt: "Tickets ilimitados, agentes ilimitados — sem custos diretos", en: "Unlimited tickets and agents — no direct cost" },
      { pt: "Categorias, prioridades, atribuição automática e respostas rápidas", en: "Categories, priorities, auto-assignment and canned responses" },
      { pt: "Comunidade Spiceworks integrada (perguntas, scripts, reviews)", en: "Integrated Spiceworks community (questions, scripts, reviews)" },
      { pt: "Importante: como serviço gratuito, os dados ficam alojados pela Spiceworks", en: "Note: as a free service, data is hosted by Spiceworks" },
    ],
    useCasesPt:
      "Sysadmin solo numa PME; clube/associação que quer um help desk simples sem investir em infraestrutura.",
    useCasesEn:
      "Solo sysadmin in an SMB; club/association wanting a simple help desk without infrastructure investment.",
  },
  {
    name: "MantisBT",
    url: "https://www.mantisbt.org/",
    license: "GPL v2",
    stack: "PHP · MySQL/PostgreSQL/MS SQL",
    descPt:
      "Bug tracker open-source clássico (desde 2000), frequentemente reaproveitado como ticketing simples e gestão de Problems em equipas mistas TI/Dev. Leve, estável e com workflow de estados configurável — uma escolha popular para equipas que valorizam simplicidade e independência face a SaaS comercial.",
    descEn:
      "Classic open-source bug tracker (since 2000), frequently reused as simple ticketing and Problem Management for mixed IT/Dev teams. Lightweight, stable, with a configurable state workflow — a popular choice for teams that value simplicity and independence from commercial SaaS.",
    highlights: [
      { pt: "Workflow de estados (status) totalmente configurável por projeto", en: "Per-project, fully configurable status workflow" },
      { pt: "Custom fields, severidades, prioridades e categorias", en: "Custom fields, severities, priorities and categories" },
      { pt: "Notificações por email, RSS e webhooks", en: "Notifications by email, RSS and webhooks" },
      { pt: "Plugins e integração com Git, SVN, LDAP, SOAP/REST API", en: "Plugins and integration with Git, SVN, LDAP, SOAP/REST API" },
      { pt: "Roadmap e changelog gerados automaticamente a partir dos tickets", en: "Roadmap and changelog auto-generated from tickets" },
      { pt: "Tradução para dezenas de idiomas e leve em recursos", en: "Translated into dozens of languages and lightweight on resources" },
    ],
    useCasesPt:
      "Gestão de bugs e Problems em equipas mistas TI/dev; rastreio de pedidos internos em PMEs com pouca infraestrutura.",
    useCasesEn:
      "Bug and Problem management for mixed IT/dev teams; internal request tracking in SMBs with limited infrastructure.",
  },
  {
    name: "Redmine",
    url: "https://www.redmine.org/",
    license: "GPL v2",
    stack: "Ruby on Rails · MySQL/PostgreSQL/SQLite",
    descPt:
      "Aplicação web de gestão de projetos e issues, em Ruby on Rails, ativa desde 2006. Muito usada para sustentar Service Request Management e gestão de Problems em equipas técnicas, e como complemento a help desks quando se precisa de Gantt, time tracking e wiki por projeto. Tem um ecossistema muito rico de plugins (CMDB, helpdesk, scrum, agile).",
    descEn:
      "Web-based project and issue management application built on Ruby on Rails, active since 2006. Heavily used to support Service Request Management and Problem Management in technical teams, and as a help desk complement when Gantt, time tracking and per-project wiki are required. It has a very rich plugin ecosystem (CMDB, helpdesk, scrum, agile).",
    highlights: [
      { pt: "Multi-projeto com sub-projetos, Gantt, calendário e roadmap", en: "Multi-project with sub-projects, Gantt, calendar and roadmap" },
      { pt: "Time tracking detalhado por issue e por utilizador", en: "Detailed time tracking per issue and per user" },
      { pt: "Wiki, fóruns, ficheiros e news por projeto", en: "Per-project wiki, forums, files and news" },
      { pt: "Integração nativa com Git, SVN, Mercurial, Bazaar, CVS, Darcs", en: "Native integration with Git, SVN, Mercurial, Bazaar, CVS, Darcs" },
      { pt: "API REST completa (XML/JSON), LDAP/AD, OpenID", en: "Complete REST API (XML/JSON), LDAP/AD, OpenID" },
      { pt: "Centenas de plugins comunitários (CMDB, helpdesk, agile boards)", en: "Hundreds of community plugins (CMDB, helpdesk, agile boards)" },
    ],
    useCasesPt:
      "Equipas de desenvolvimento que também fazem suporte L3; PMOs que precisam de mistura de issue tracking + Gantt + tempo gasto.",
    useCasesEn:
      "Dev teams that also do L3 support; PMOs needing a mix of issue tracking + Gantt + time spent.",
  },
  {
    name: "Ralph (Allegro)",
    url: "https://ralph-ng.readthedocs.io/",
    license: "Apache 2.0",
    stack: "Python (Django) · MySQL · Elasticsearch · Redis",
    descPt:
      "Solução de DCIM (Data Center Infrastructure Management) e Asset Management open-source criada e usada em produção pela Allegro, o maior marketplace da Polónia. Foco em datacenter (racks, redes, hardware), ciclo de vida completo de ativos (compra → uso → reforma) e integrações via API. Boa peça para complementar GLPI/Snipe-IT quando se precisa de DCIM real.",
    descEn:
      "Open-source DCIM (Data Center Infrastructure Management) and Asset Management solution built and run in production by Allegro, Poland's largest marketplace. Focus on datacenter (racks, networks, hardware), full asset lifecycle (purchase → use → retire) and API-driven integrations. A great companion to GLPI/Snipe-IT when real DCIM is needed.",
    highlights: [
      { pt: "DCIM completo: racks, posições U, networks, IP Address Management (IPAM)", en: "Full DCIM: racks, U positions, networks, IP Address Management (IPAM)" },
      { pt: "Ciclo de vida de ativos: compras (POs), recibos, suporte, transferências", en: "Asset lifecycle: purchase orders, receipts, support, transfers" },
      { pt: "Gestão de licenças, contratos de suporte e cálculo de custo total", en: "License, support contract management and total cost computation" },
      { pt: "Discovery automático de hardware via SCAN (SSH/SNMP/IPMI)", en: "Automated hardware discovery via SCAN (SSH/SNMP/IPMI)" },
      { pt: "API REST completa (Django REST Framework) para integrar com CMDB/ITSM", en: "Complete REST API (Django REST Framework) to integrate with CMDB/ITSM" },
      { pt: "Provado em produção em ambiente Allegro com dezenas de milhares de ativos", en: "Proven in production at Allegro with tens of thousands of assets" },
    ],
    useCasesPt:
      "Gestão de datacenter em ISPs, telcos e operadores cloud; CMDB físico complementar a uma ferramenta ITSM tradicional.",
    useCasesEn:
      "Datacenter management for ISPs, telcos and cloud operators; physical CMDB complementing a traditional ITSM tool.",
  },
];

const STANDARDS: { key: string; title: string; url: string; pts: { pt: string; en: string }[] }[] = [
  {
    key: "iso20000",
    title: "ISO/IEC 20000-1:2018 — Service Management System",
    url: "https://www.iso.org/standard/70636.html",
    pts: [
      { pt: "Norma certificável para Sistema de Gestão de Serviços (SMS)", en: "Certifiable standard for Service Management System (SMS)" },
      { pt: "Estrutura HLS (Annex SL), harmonizada com ISO 9001 e ISO 27001", en: "HLS structure (Annex SL), harmonized with ISO 9001 and ISO 27001" },
      { pt: "Cobre Service Level, Capacity, Continuity, Incident, Problem, Change, Release, Configuration", en: "Covers Service Level, Capacity, Continuity, Incident, Problem, Change, Release, Configuration" },
      { pt: "Ciclo PDCA: Plan-Do-Check-Act com auditorias internas obrigatórias", en: "PDCA cycle with mandatory internal audits" },
    ],
  },
  {
    key: "itil5",
    title: "ITIL 5 (PeopleCert, 2026) — IT Infrastructure Library",
    url: "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154",
    pts: [
      { pt: "Evolução do ITIL 4 para gestão de produtos e serviços digitais em ambientes AI-enabled", en: "Evolution of ITIL 4 for managing digital products and services in AI-enabled environments" },
      { pt: "Mantém os 7 princípios orientadores, 4 dimensões e Service Value System (SVS)", en: "Keeps the 7 guiding principles, 4 dimensions and Service Value System (SVS)" },
      { pt: "Reforça value co-creation entre cliente, fornecedores, parceiros e tecnologia (incl. IA)", en: "Reinforces value co-creation between customers, providers, partners and technology (incl. AI)" },
      { pt: "Novos módulos: Foundation (v5), Service (v5) e Transformation (v5)", en: "New modules: Foundation (v5), Service (v5) and Transformation (v5)" },
      { pt: "Foco em resiliência digital, governance, fluxo de valor e melhoria contínua orientada a dados", en: "Focus on digital resilience, governance, value flow and data-driven continual improvement" },
      { pt: "Mapeável diretamente para os processos da ISO/IEC 20000-1:2018", en: "Directly mappable to ISO/IEC 20000-1:2018 processes" },
    ],
  },
  {
    key: "cobit",
    title: "COBIT 2019 — Governance & Management of Enterprise IT",
    url: "https://www.isaca.org/resources/cobit",
    pts: [
      { pt: "Framework da ISACA para governance de TI", en: "ISACA framework for IT governance" },
      { pt: "40 objetivos de governance/management (EDM, APO, BAI, DSS, MEA)", en: "40 governance/management objectives (EDM, APO, BAI, DSS, MEA)" },
      { pt: "Complementa ITIL/ISO 20000 com a dimensão de governance corporativo", en: "Complements ITIL/ISO 20000 with corporate-governance dimension" },
    ],
  },
  {
    key: "fitsm",
    title: "FitSM — Lightweight ITSM",
    url: "https://www.fitsm.eu/",
    pts: [
      { pt: "Framework leve e gratuito alinhado com ISO 20000 e ITIL", en: "Lightweight and free framework aligned with ISO 20000 and ITIL" },
      { pt: "Ideal para PMEs, ensino, investigação e e-Infrastructures europeias", en: "Ideal for SMEs, academia, research and European e-Infrastructures" },
      { pt: "Documentos, templates e formação em open-licence", en: "Open-licensed documents, templates and training" },
    ],
  },
  {
    key: "iso27013",
    title: "ISO/IEC 27013:2021 — Integração ISO 27001 + ISO 20000",
    url: "https://www.iso.org/standard/78572.html",
    pts: [
      { pt: "Guia oficial para implementar ISO 27001 e ISO 20000-1 em conjunto", en: "Official guide to implementing ISO 27001 and ISO 20000-1 together" },
      { pt: "Reduz duplicação de processos (auditoria, riscos, controlo de mudança)", en: "Reduces process duplication (audit, risks, change control)" },
    ],
  },
];

export default function ITSMPage() {
  const { t, lang, pick, pickAny } = useLang();
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 ring-2 ring-primary/30 flex items-center justify-center">
            <Wrench className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{t("ITSM — Gestão de Serviços de TI", "ITSM — IT Service Management", "ITSM — Gestion des Services de TI")}</h1>
            <p className="text-sm text-muted-foreground">
              {t(
                "Ferramentas open-source, normas (ISO 20000), frameworks (ITIL, COBIT, FitSM) e materiais de estudo.",
                "Open-source tools, standards (ISO 20000), frameworks (ITIL, COBIT, FitSM) and study materials.",
              )}
            </p>
          </div>
        </div>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <a href="/itsm-center/zabbix" className="group rounded-xl border border-red-500/30 bg-gradient-to-br from-red-500/10 via-card to-card p-4 hover:border-red-400 transition-colors">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-[0.18em] text-red-300 font-mono">{t("Monitorização", "Monitoring", "Monitoring")}</span>
          </div>
          <div className="text-base font-semibold text-foreground">Zabbix</div>
          <p className="text-xs text-muted-foreground mt-1">{t("105 regras de configuração, 50+ exemplos, site oficial e avisos legais.", "105 config rules, 50+ examples, official site and legal notices.")}</p>
        </a>
        <a href="/itsm-center/grafana" className="group rounded-xl border border-orange-500/30 bg-gradient-to-br from-orange-500/10 via-card to-card p-4 hover:border-orange-400 transition-colors">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-[0.18em] text-orange-300 font-mono">{t("Visualização", "Visualization", "Visualisation")}</span>
          </div>
          <div className="text-base font-semibold text-foreground">Grafana</div>
          <p className="text-xs text-muted-foreground mt-1">{t("105 regras de configuração, 50+ exemplos, site oficial e avisos legais.", "105 config rules, 50+ examples, official site and legal notices.")}</p>
        </a>
        <a href="/itsm-center" className="group rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-card to-card p-4 hover:border-cyan-400 transition-colors">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-[0.18em] text-cyan-300 font-mono">{t("Hub", "Hub", "Hub")}</span>
          </div>
          <div className="text-base font-semibold text-foreground">{t("Centro ITSM", "ITSM Center", "Centre ITSM")}</div>
          <p className="text-xs text-muted-foreground mt-1">{t("Normas, frameworks, SLA/KPIs, monitorização e estudo.", "Standards, frameworks, SLA/KPIs, monitoring and study.")}</p>
        </a>
      </div>

      <Tabs defaultValue="tools" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="tools">{t("Ferramentas Open-Source", "Open-Source Tools", "Outils Open-Source")}</TabsTrigger>
          <TabsTrigger value="standards">{t("Normas & Frameworks", "Standards & Frameworks", "Normes & Cadres")}</TabsTrigger>
          <TabsTrigger value="quizzes">{t("Quizzes", "Quizzes", "Quiz")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        <TabsContent value="tools" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {ITSM_TOOLS.map((tool) => (
              <Card key={tool.name} className="flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">{tool.name}</CardTitle>
                    <Badge variant="outline" className="text-[10px]">{tool.license}</Badge>
                  </div>
                  <p className="text-[10px] font-mono text-primary/80 mt-1">{tool.stack}</p>
                  <CardDescription className="text-xs leading-relaxed pt-1">
                    {pick(tool.descPt, tool.descEn)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 pt-0 flex-1 flex flex-col">
                  <ul className="space-y-1.5">
                    {tool.highlights.map((h, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-0.5">›</span>
                        {t(h.pt, h.en)}
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-md border border-border bg-muted/30 p-2.5 text-[11px] text-muted-foreground">
                    <span className="font-semibold text-foreground">{t("Casos de uso típicos: ", "Typical use cases: ", "Cas d'usage typiques : ")}</span>
                    {pick(tool.useCasesPt, tool.useCasesEn)}
                  </div>
                  <div className="mt-auto flex items-start justify-between gap-2 pt-2">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline mt-1"
                    >
                      <ExternalLink className="h-3 w-3" />
                      {t("Ver site oficial", "View official site", "Voir le site officiel")}
                    </a>
                    <div className="flex flex-col items-end gap-1.5">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="h-7 px-2 text-[11px] gap-1.5">
                            <Info className="h-3 w-3" />
                            {t("Sobre esta ferramenta", "About this tool", "À propos de l'outil")}
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <Wrench className="h-4 w-4 text-primary" />
                              {tool.name}
                            </DialogTitle>
                            <DialogDescription className="text-xs font-mono text-primary/80">
                              {tool.stack} · {tool.license}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 mt-2">
                            <section>
                              <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-1.5">
                                <Info className="h-3.5 w-3.5 text-primary" />
                                {t("O que faz", "What it does", "Ce qu'il fait")}
                              </h4>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {pick(tool.descPt, tool.descEn)}
                              </p>
                            </section>
                            <section>
                              <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-1.5">
                                <ShieldCheck className="h-3.5 w-3.5 text-success" />
                                {t("Capacidades principais", "Key capabilities", "Capacités principales")}
                              </h4>
                              <ul className="space-y-1.5">
                                {tool.highlights.map((h, i) => (
                                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                    <span className="text-primary mt-0.5">›</span>
                                    {t(h.pt, h.en)}
                                  </li>
                                ))}
                              </ul>
                            </section>
                            <section>
                              <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-1.5">
                                <Lightbulb className="h-3.5 w-3.5 text-warning" />
                                {t("Casos de uso típicos", "Typical use cases", "Cas d'usage typiques")}
                              </h4>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {pick(tool.useCasesPt, tool.useCasesEn)}
                              </p>
                            </section>
                            <section className="rounded-md border border-border bg-muted/30 p-3">
                              <h4 className="text-xs font-semibold text-foreground mb-1">
                                {t("Como adotar com segurança", "How to adopt securely", "Comment l'adopter en sécurité")}
                              </h4>
                              <ul className="text-xs text-muted-foreground space-y-1 list-disc ml-4">
                                <li>{t("Instalar a versão LTS mais recente e aplicar patches mensais.", "Install the latest LTS and apply monthly patches.", "Installer la dernière version LTS et appliquer des correctifs mensuels.")}</li>
                                <li>{t("Configurar autenticação federada (LDAP/AD/SAML) e MFA para administradores.", "Configure federated auth (LDAP/AD/SAML) and MFA for admins.", "Configurer l'authentification fédérée (LDAP/AD/SAML) et le MFA pour les administrateurs.")}</li>
                                <li>{t("Ativar logs de auditoria e enviar para SIEM/SOC.", "Enable audit logs and ship them to SIEM/SOC.", "Activer les journaux d'audit et les envoyer au SIEM/SOC.")}</li>
                                <li>{t("Restringir acesso por VPN/Zero-Trust e cifrar dados em repouso e em trânsito (TLS).", "Restrict access via VPN/Zero-Trust and encrypt data at rest and in transit (TLS).", "Restreindre l'accès via VPN/Zero-Trust et chiffrer les données au repos et en transit (TLS).")}</li>
                                <li>{t("Backups testados, retenção alinhada com RGPD e plano DR documentado.", "Tested backups, GDPR-aligned retention and documented DR plan.", "Sauvegardes testées, rétention alignée sur le RGPD et plan de reprise documenté.")}</li>
                              </ul>
                            </section>
                          </div>
                        </DialogContent>
                      </Dialog>

                      {TOOL_INSTRUCTIONS[tool.name] && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="h-7 px-2 text-[11px] gap-1.5 border-primary/40 text-primary bg-primary/5 hover:bg-primary/10">
                              <BookOpen className="h-3 w-3" />
                              {t("Instruções para utilização", "Usage instructions", "Instructions d'utilisation")}
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <BookOpen className="h-4 w-4 text-primary" />
                                {tool.name} — {t("Instruções para utilização", "Usage instructions", "Instructions d'utilisation")}
                              </DialogTitle>
                              <DialogDescription className="text-xs">
                                {t(
                                  "Passo-a-passo de instalação, configuração e operação diária — alinhado com boas práticas de segurança.",
                                  "Step-by-step install, configuration and day-to-day operation — aligned with security best practices.",
                                  "Pas-à-pas installation, configuration et exploitation quotidienne — aligné aux bonnes pratiques de sécurité.",
                                )}
                              </DialogDescription>
                            </DialogHeader>
                            <ol className="mt-3 space-y-2.5 text-sm text-muted-foreground leading-relaxed list-none">
                              {(pickAny(TOOL_INSTRUCTIONS[tool.name].pt, TOOL_INSTRUCTIONS[tool.name].en)
                              ).map((step, i) => (
                                <li key={i} className="flex gap-2">
                                  <span className="text-primary font-mono text-xs mt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                                  <span>{step.replace(/^\d+\.\s*/, "")}</span>
                                </li>
                              ))}
                            </ol>
                            <div className="mt-4 rounded-md border border-warning/30 bg-warning/5 p-3 text-[11px] text-muted-foreground">
                              <strong className="text-foreground">{t("Aviso: ", "Notice: ", "Avertissement : ")}</strong>
                              {t(
                                "Estas instruções são meramente educativas. Adapte sempre à sua infraestrutura, requisitos legais e políticas de segurança internas.",
                                "These instructions are educational only. Always adapt them to your infrastructure, legal requirements and internal security policies.",
                                "Ces instructions sont à but pédagogique. Adaptez-les toujours à votre infrastructure, exigences légales et politiques de sécurité internes.",
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="standards" className="mt-6">
          <div className="grid gap-4">
            {STANDARDS.map((s) => (
              <div key={s.title} className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <h3 className="font-mono font-semibold text-primary">{s.title}</h3>
                  <div className="flex gap-2 flex-wrap">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-md bg-cyber-blue/20 border border-cyber-blue/30 px-3 py-1.5 text-xs font-medium text-cyber-blue hover:bg-cyber-blue/30 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {t("Ver documento", "View document", "Voir le document")}
                    </a>
                    <LegislationSummaryDialog legislationKey={s.key} title={s.title} />
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {s.pts.map((p, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">›</span>
                      {t(p.pt, p.en)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="quizzes" className="space-y-6 mt-6">
          <QuizCard jsonPath="/quiz-data/iso20000.json" titlePt="Quiz ISO 20000" titleEn="ISO 20000 Quiz" sessionSize={40} />
          <QuizCard jsonPath="/quiz-data/itil.json" titlePt="Quiz ITIL 5" titleEn="ITIL 5 Quiz" sessionSize={40} />
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6 space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <FlashcardDeck jsonPath="/flashcard-data/iso20000.json" titlePt="Flashcards — ISO 20000" titleEn="Flashcards — ISO 20000" />
            <FlashcardDeck jsonPath="/flashcard-data/itil.json" titlePt="Flashcards — ITIL 5" titleEn="Flashcards — ITIL 5" />
          </div>
        </TabsContent>
      </Tabs>

      <p className="text-center text-xs text-muted-foreground pt-6 mt-4 border-t border-border">
        {t(
          "Conteúdo educativo. Os logotipos e marcas pertencem aos respetivos detentores.",
          "Educational content. Logos and trademarks belong to their respective owners.",
        )}
      </p>
    </div>
  );
}
