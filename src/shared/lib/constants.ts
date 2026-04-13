/**
 * Application constants
 * @module constants
 */

/** App metadata */
export const APP_NAME = "CyberStart Student";
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || "1.0.0";

/** Session configuration */
export const DEFAULT_SESSION_SIZE = 20;
export const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

/** Data file paths for content synchronization */
export const DATA_FILES = [
  "/quiz-data/osint.json", "/quiz-data/grc.json", "/quiz-data/bash.json",
  "/quiz-data/burpsuite.json", "/quiz-data/cortex-xdr.json", "/quiz-data/crowdstrike.json",
  "/quiz-data/defender-xdr.json", "/quiz-data/dora.json", "/quiz-data/elastic.json",
  "/quiz-data/fidelis.json", "/quiz-data/ferramentas.json", "/quiz-data/hashcat.json",
  "/quiz-data/iso27001.json", "/quiz-data/kali-parrot.json", "/quiz-data/legislacao.json",
  "/quiz-data/metasploit.json", "/quiz-data/n8n.json", "/quiz-data/nis2.json",
  "/quiz-data/nmap.json", "/quiz-data/ossec.json", "/quiz-data/powershell.json",
  "/quiz-data/python.json", "/quiz-data/qradar.json", "/quiz-data/redes.json",
  "/quiz-data/rust.json", "/quiz-data/sentinelone.json", "/quiz-data/siem.json",
  "/quiz-data/splunk.json", "/quiz-data/sql.json", "/quiz-data/thehive.json",
  "/quiz-data/trendmicro.json", "/quiz-data/wazuh.json", "/quiz-data/wireshark.json",
  "/quiz-data/go.json",
  "/commands/bash.json", "/commands/burpsuite.json", "/commands/ciso-assistant.json",
  "/commands/cortex-xdr.json", "/commands/crowdstrike.json", "/commands/defectdojo.json",
  "/commands/defender-xdr.json", "/commands/elastic.json", "/commands/elastic-security.json",
  "/commands/eramba.json", "/commands/fidelis.json", "/commands/hashcat.json",
  "/commands/linux-cli.json", "/commands/maltego.json", "/commands/metasploit.json",
  "/commands/n8n.json", "/commands/network.json", "/commands/nmap.json",
  "/commands/openrmf.json", "/commands/openxdr.json", "/commands/ossec.json",
  "/commands/powershell.json", "/commands/python.json", "/commands/qradar.json",
  "/commands/recon-ng.json", "/commands/rust.json", "/commands/sentinelone.json",
  "/commands/shodan.json", "/commands/simplerisk.json", "/commands/spiderfoot.json",
  "/commands/splunk.json", "/commands/sql.json", "/commands/theharvester.json",
  "/commands/thehive.json", "/commands/trendmicro.json", "/commands/wazuh.json",
  "/commands/wireshark.json", "/commands/go.json",
  "/flashcard-data/programacao.json", "/flashcard-data/ferramentas.json",
  "/flashcard-data/grc.json", "/flashcard-data/osint.json",
  "/flashcard-data/legislacao.json", "/flashcard-data/siem.json",
  "/flashcard-data/redes.json", "/flashcard-data/kali-parrot.json",
] as const;

/** Feature flags — toggle features without redeployment */
export const FEATURE_FLAGS: Record<string, boolean> = {
  auth: false,
  progress: false,
  offline: true,
  analytics: false,
};
