import { ProjectDetail } from "./components/ProjectDetail";
import { useLang } from "@/contexts/LanguageContext";

export default function ThreatIntelPage() {
  const { t } = useLang();
  return (
    <ProjectDetail toolKey="threat-intel"
      eyebrow="Reconnaissance"
      title={t("Threat Intelligence", "Threat Intelligence")}
      description={t(
        "Pipeline de recolha, normalização e correlação de IOCs (Indicators of Compromise) com feeds públicos e privados, mapeando TTPs ao MITRE ATT&CK.",
        "Pipeline for IOC collection, normalization and correlation using public and private feeds, mapping TTPs to MITRE ATT&CK.",
      )}
      scope="Network"
      tools={[
        { name: "MISP", url: "https://www.misp-project.org/" },
        { name: "VirusTotal", url: "https://www.virustotal.com/" },
        { name: "Shodan", url: "https://www.shodan.io/" },
        { name: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      ]}
      methodology={[
        t("Recolha de IOCs em feeds OSINT (AlienVault OTX, abuse.ch, MISP comunitário).", "IOC collection from OSINT feeds (AlienVault OTX, abuse.ch, community MISP)."),
        t("Normalização para STIX 2.1 e deduplicação por hash/domínio/IP.", "Normalization to STIX 2.1 and deduplication by hash/domain/IP."),
        t("Enriquecimento com VirusTotal (reputação) e Shodan (exposição de portas).", "Enrichment with VirusTotal (reputation) and Shodan (port exposure)."),
        t("Correlação com logs internos do EDR para deteção retroativa.", "Correlation with internal EDR logs for retroactive detection."),
        t("Partilha de IOCs validados via MISP para a comunidade.", "Sharing of validated IOCs via MISP to the community."),
      ]}
      metrics={[
        { label: "IOCs", value: "15" },
        { label: t("Campanhas Ativas", "Active Campaigns"), value: "3" },
        { label: t("TTPs MITRE", "MITRE TTPs"), value: "12" },
        { label: "False Positives", value: "< 4%" },
      ]}
      lessons={[
        t("Sem normalização (STIX/TAXII) os feeds tornam-se ruído rapidamente.", "Without normalization (STIX/TAXII), feeds quickly become noise."),
        t("A reputação isolada não basta — é a correlação com telemetria interna que gera valor.", "Reputation alone is not enough — correlation with internal telemetry creates value."),
        t("Mapear cada IOC a um TTP MITRE acelera o playbook de resposta.", "Mapping each IOC to a MITRE TTP accelerates the response playbook."),
      ]}
    />
  );
}
