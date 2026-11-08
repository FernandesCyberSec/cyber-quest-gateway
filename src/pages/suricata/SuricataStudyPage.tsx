import { SuricataShell, SuricataPageHeader } from "./SuricataLayout";
import { SURICATA_FLASHCARDS, SURICATA_QUIZ } from "./data/suricataLab";
import { SIEM_DECKS } from "@/pages/itsm-center/data/siemStudy";
import { StudyController } from "@/pages/itsm-center/components/StudyController";
import { useLang } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function SuricataStudyPage() {
  const { t } = useLang();
  const siem = SIEM_DECKS["suricata-siem"];
  const security = SIEM_DECKS["suricata-security"];
  const flashcards = [...SURICATA_FLASHCARDS, ...siem.flashcards, ...security.flashcards];
  const quiz = [...SURICATA_QUIZ, ...siem.quiz, ...security.quiz];

  return (
    <SuricataShell>
      <SuricataPageHeader
        kicker="Suricata · Estudo"
        titlePt="Modo explicador — estudar a stack Suricata"
        titleEn="Study mode — learning the Suricata stack"
        descPt="Flashcards e quiz sobre arquitetura, portas, ECS, data streams, ILM, Fleet e Suricata Agent, KQL vs EQL, tipos de regra de deteção, exceções e ações de resposta. O progresso é guardado e sincronizado com o teu histórico de estudo."
        descEn="Flashcards and quiz on architecture, ports, ECS, data streams, ILM, Fleet and Suricata Agent, KQL vs EQL, detection rule types, exceptions and response actions. Progress is saved and synced with your study history."
      />

      <div className="mb-5 rounded-xl border border-orange-500/30 bg-orange-500/5 p-4">
        <div className="flex items-start gap-3">
          <GraduationCap className="h-4 w-4 mt-0.5 text-orange-400" aria-hidden="true" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t(
              "Queres explicações interativas? Abre o Kordelio e escolhe um tópico SIEM no Modo Explicador — faz perguntas de exame, avalia as respostas e cita as vistas do Kibana e os campos ECS corretos.",
              "Want interactive explanations? Open Kordelio and pick a SIEM topic in Study Mode — it asks exam-style questions, grades answers and cites the right Kibana views and ECS fields.",
            )}{" "}
            <Link to="/kordelio" className="text-orange-300 underline underline-offset-2">Kordelio</Link>
          </p>
        </div>
      </div>

      <StudyController
        toolKey="suricata-center"
        toolName="Suricata Stack"
        flashcards={flashcards}
        quizQuestions={quiz}
      />
    </SuricataShell>
  );
}
