import ToolPhasesPage, { type Phase } from "../components/ToolPhasesPage";
import { Wifi, Radio, Bluetooth, ShieldCheck } from "lucide-react";
import { WL } from "../components/phaseExplanations";

const PHASES: Phase[] = [
  {
    id: "discover", pt: "Descoberta de redes", en: "Network discovery",
    icon: Wifi, accent: "primary",
    items: [
      { tool: "airmon-ng", cmd: "airmon-ng start wlan0", pt: "Activa modo monitor (interface wireless)", en: "Enable monitor mode (wireless interface)", level: "basico", explain: WL.airmon },
      { tool: "airodump-ng", cmd: "airodump-ng wlan0mon", pt: "Mapeia BSSIDs/clientes (rede própria)", en: "Map BSSIDs/clients (your own network)", level: "basico", explain: WL.airodump },
      { tool: "kismet", cmd: "kismet -c wlan0mon", pt: "Sniffer multi-protocolo (Wi-Fi, BT, RF)", en: "Multi-protocol sniffer (Wi-Fi, BT, RF)", level: "intermedio", explain: WL.kismet },
    ],
  },
  {
    id: "wpa", pt: "Auditoria WPA2/WPA3 (lab)", en: "WPA2/WPA3 audit (lab)",
    icon: ShieldCheck, accent: "accent",
    items: [
      { tool: "aircrack-ng", cmd: "aircrack-ng -w wordlist.txt -b BSSID handshake.cap", pt: "Quebra offline de handshake WPA2 (rede própria)", en: "Offline WPA2 handshake cracking (own network)", level: "intermedio", explain: WL.aircrack },
      { tool: "hashcat", cmd: "hashcat -m 22000 hash.hc22000 wordlist.txt", pt: "Modo 22000 — formato moderno hcxtools", en: "Mode 22000 — modern hcxtools format", level: "intermedio", explain: WL.hashcatWifi },
      { tool: "wifite2", cmd: "wifite", pt: "Wrapper automatizado (WPA, WPS, PMKID)", en: "Automated wrapper (WPA, WPS, PMKID)", level: "basico", explain: WL.wifite },
    ],
  },
  {
    id: "rogue", pt: "Rogue AP & Evil Twin (lab autorizado)", en: "Rogue AP & Evil Twin (authorized lab)",
    icon: Radio, accent: "accent",
    items: [
      { tool: "hostapd", cmd: "hostapd -B hostapd.conf  # SSID isolado de teste", pt: "AP em modo bridged para análise", en: "Bridged AP for analysis", level: "intermedio", explain: WL.hostapd },
      { tool: "eaphammer", cmd: "eaphammer --essid LabTest -i wlan0 --auth wpa-eap --creds", pt: "Avaliação de WPA-Enterprise (lab próprio)", en: "WPA-Enterprise assessment (own lab)", level: "avancado", explain: WL.eaphammer },
    ],
  },
  {
    id: "rf", pt: "Bluetooth & RF", en: "Bluetooth & RF",
    icon: Bluetooth, accent: "primary",
    items: [
      { tool: "bluetoothctl", cmd: "bluetoothctl scan on", pt: "Descoberta BLE/Classic", en: "BLE/Classic discovery", level: "basico", explain: WL.bluetoothctl },
      { tool: "btlejack", cmd: "btlejack -s", pt: "Sniff BLE 4.x (placa Micro:bit suportada)", en: "BLE 4.x sniffing (Micro:bit supported)", level: "intermedio", explain: WL.btlejack },
      { tool: "rtl_433", cmd: "rtl_433 -f 433920000", pt: "RF genérico 433 MHz (sensores, telemetria)", en: "Generic 433 MHz RF (sensors, telemetry)", level: "intermedio", explain: WL.rtl433 },
    ],
  },
];

export default function WirelessPage() {
  return (
    <ToolPhasesPage
      toolKey="wireless-rf"
      eyebrow="OffSec · Wireless / RF"
      titlePt="Wireless & RF Pentest"
      titleEn="Wireless & RF Pentest"
      descriptionPt="Auditoria Wi-Fi, Bluetooth e RF genérico. Apenas em redes próprias ou com autorização escrita — Lei das Comunicações Eletrónicas (Lei 16/2022)."
      descriptionEn="Wi-Fi, Bluetooth and generic RF auditing. Only on your own networks or with written authorization — Portuguese Electronic Communications Law (Law 16/2022)."
      phases={PHASES}
      ethicalNoticePt="Interceção de comunicações sem autorização é crime (art. 194º CP). Usa SDR/Wi-Fi apenas em laboratório próprio."
      ethicalNoticeEn="Intercepting communications without authorization is a crime. Use SDR/Wi-Fi only on your own lab."
    />
  );
}
