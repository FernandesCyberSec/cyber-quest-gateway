import { WazuhShell, WazuhPageHeader } from "./WazuhLayout";
import { WAZUH_FLASHCARDS, WAZUH_QUIZ } from "./data/wazuhLab";
import { SIEM_DECKS } from "@/pages/itsm-center/data/siemStudy";
import { StudyController } from "@/pages/itsm-center/components/StudyController";
import { useLang } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function WazuhStudyPage() {
  const { t } = useLang();
  const base = SIEM_DECKS.wazuh;
  const flashcards = [...WAZUH_FLASHCARDS, ...base.flashcards];
  const quiz = [...WAZUH_QUIZ, ...base.quiz];

  return (
    <WazuhShell>
      <WazuhPageHeader
        kicker="Wazuh · Estudo"
        titlePt="Modo explicador — estudar Wazuh"
        titleEn="Study mode — learning Wazuh"
        descPt="Flashcards e quiz sobre arquitetura, portas, agentes, FIM, SCA, deteção de vulnerabilidades, regras, níveis de severidade e Active Response. O progresso é guardado e sincronizado com o teu histórico de estudo."
        descEn="Flashcards and quiz on architecture, ports, agents, FIM, SCA, vulnerability detection, rules, severity levels and Active Response. Progress is saved and synced with your study history."
      />

      <div className="mb-5 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4">
        <div className="flex items-start gap-3">
          <GraduationCap className="h-4 w-4 mt-0.5 text-cyan-400" aria-hidden="true" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t(
              "Queres explicações interativas? Abre o Kordelio e escolhe “Estudar Wazuh” no Modo Explicador — faz perguntas de exame, avalia as respostas e cita os módulos e ficheiros de configuração corretos.",
              "Want interactive explanations? Open Kordelio and pick “Study Wazuh” in Study Mode — it asks exam-style questions, grades answers and cites the right modules and config files.",
            )}{" "}
            <Link to="/kordelio" className="text-cyan-300 underline underline-offset-2">Kordelio</Link>
          </p>
        </div>
      </div>

      <StudyController
        toolKey="wazuh-center"
        toolName="Wazuh"
        flashcards={flashcards}
        quizQuestions={quiz}
      />
    </WazuhShell>
  );
}
