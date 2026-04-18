import { ProjectDetail } from "./components/ProjectDetail";
import { useLang } from "@/contexts/LanguageContext";

export default function CveLabPage() {
  const { t } = useLang();
  return (
    <ProjectDetail toolKey="cve-lab"
      eyebrow="Offensive Security"
      title={t("CVE Lab", "CVE Lab")}
      description={t(
        "Laboratório self-hosted para reproduzir CVEs públicos em ambiente isolado, validar mitigações e produzir relatórios de impacto.",
        "Self-hosted lab to reproduce public CVEs in an isolated environment, validate mitigations and produce impact reports.",
      )}
      scope="Host"
      tools={[
        { name: "Metasploit", url: "https://www.metasploit.com/" },
        { name: "Nuclei", url: "https://github.com/projectdiscovery/nuclei" },
        { name: "ExploitDB", url: "https://www.exploit-db.com/" },
        { name: "NVD", url: "https://nvd.nist.gov/" },
      ]}
      methodology={[
        t("Seleção de CVE via NVD (CVSS ≥ 7.0) e revisão do advisory oficial.", "CVE selection via NVD (CVSS ≥ 7.0) and official advisory review."),
        t("Provisão de máquina vulnerável isolada (snapshot) sem acesso à rede principal.", "Provision of isolated vulnerable VM (snapshot) with no access to main network."),
        t("Reprodução do exploit com Metasploit/Nuclei e captura de evidências.", "Exploit reproduction with Metasploit/Nuclei and evidence capture."),
        t("Aplicação do patch ou mitigação compensatória e re-teste.", "Apply patch or compensating mitigation and re-test."),
        t("Relatório com CVSS, vetor, prova de conceito e recomendações.", "Report with CVSS, vector, proof of concept and recommendations."),
      ]}
      metrics={[
        { label: t("CVEs Testados", "CVEs Tested"), value: "15" },
        { label: t("Críticos", "Critical"), value: "6" },
        { label: t("Mitigados", "Mitigated"), value: "8" },
        { label: t("Tempo Médio", "Avg Time"), value: "2h 40m" },
      ]}
      lessons={[
        t("Sandbox e snapshot são obrigatórios — nunca testar em rede partilhada.", "Sandbox and snapshot are mandatory — never test on shared network."),
        t("Patch nem sempre é viável; mitigações compensatórias (WAF, segmentação) são cruciais.", "Patching is not always feasible; compensating controls (WAF, segmentation) are crucial."),
        t("Documentar a prova de conceito facilita a comunicação com equipas não-técnicas.", "Documenting the PoC makes communication with non-technical teams easier."),
      ]}
    />
  );
}
