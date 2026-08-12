/**
 * Real home-lab topology (CET5 Cibersegurança).
 * Single source of truth for VLANs + hardware inventory,
 * reused by VlansSubnetsPage and HomeLabPage.
 */

export interface LabVlan {
  id: number;
  name: string;
  subnet: string;
  purpose: { pt: string; en: string };
}

export const VLAN_PLAN: LabVlan[] = [
  { id: 5,  name: "MGMT",         subnet: "10.10.5.0/24",  purpose: { pt: "Gestão fora-de-banda (MikroTik, Proxmox, switches)", en: "Out-of-band management (MikroTik, Proxmox, switches)" } },
  { id: 10, name: "SERVERS",      subnet: "10.10.10.0/24", purpose: { pt: "Servidores internos — Wazuh manager (Dell AIO 5260)", en: "Internal servers — Wazuh manager (Dell AIO 5260)" } },
  { id: 15, name: "DMZ",          subnet: "10.10.15.0/26", purpose: { pt: "DMZ / servidor de email interno", en: "DMZ / internal email server" } },
  { id: 20, name: "PERIPHERALS",  subnet: "10.10.20.0/24", purpose: { pt: "Impressoras e periféricos de rede", en: "Printers and network peripherals" } },
  { id: 30, name: "WORKSTATIONS", subnet: "10.10.30.0/24", purpose: { pt: "Alvo (HP ProDesk 400 G6) + honeypot Conpot/OpenPLC", en: "Target (HP ProDesk 400 G6) + Conpot/OpenPLC honeypot" } },
  { id: 40, name: "STORAGE",      subnet: "10.10.40.0/24", purpose: { pt: "TrueNAS SCALE (QNAP TS-253 Pro) — backups 3-2-1", en: "TrueNAS SCALE (QNAP TS-253 Pro) — 3-2-1 backups" } },
  { id: 90, name: "SECOPS",       subnet: "10.10.90.0/26", purpose: { pt: "Estação de análise SecOps / consolas", en: "SecOps analyst workstation / consoles" } },
  { id: 98, name: "DEFESA",       subnet: "10.10.98.0/26", purpose: { pt: "Security Onion (NSM/IDS) + motor SOAR", en: "Security Onion (NSM/IDS) + SOAR engine" } },
  { id: 99, name: "RANGE",        subnet: "10.10.99.0/24", purpose: { pt: "Kali (ofensivo) — isolado, saída só por kill switch WireGuard", en: "Kali (offensive) — isolated, egress only via WireGuard kill switch" } },
];

export interface LabDevice {
  model: string;
  role: { pt: string; en: string };
  vlans: string;
}

export const HARDWARE: LabDevice[] = [
  { model: "MikroTik RB5009UG+S+IN", role: { pt: "Router / firewall inter-VLAN, kill switch WireGuard", en: "Router / inter-VLAN firewall, WireGuard kill switch" }, vlans: "5, 10, 15, 20, 30, 40, 90, 98, 99" },
  { model: "Dell AIO 5260",          role: { pt: "Wazuh manager (SIEM/XDR, gestão de agentes)", en: "Wazuh manager (SIEM/XDR, agent management)" }, vlans: "10" },
  { model: "HP ProDesk 400 G6",      role: { pt: "Máquina alvo para deteção e resposta", en: "Target machine for detection & response" }, vlans: "30" },
  { model: "QNAP TS-253 Pro — TrueNAS SCALE", role: { pt: "NAS / backups imutáveis e evidência forense", en: "NAS / immutable backups and forensic evidence" }, vlans: "40" },
  { model: "Dell Precision 7670",    role: { pt: "Proxmox VE — Security Onion, SOAR, VMs de range", en: "Proxmox VE — Security Onion, SOAR, range VMs" }, vlans: "98, 99" },
  { model: "Fujitsu/Calmo D3313-S3", role: { pt: "OpenPLC + Pi-hole + agente Wazuh (honeypot OT)", en: "OpenPLC + Pi-hole + Wazuh agent (OT honeypot)" }, vlans: "30" },
];
