import { KibanaShell, KibanaPageHeader } from "./KibanaLayout";
import { KIBANA_FLASHCARDS, KIBANA_QUIZ } from "./data/kibanaData";
import { SIEM_DECKS } from "@/pages/itsm-center/data/siemStudy";
import { StudyController } from "@/pages/itsm-center/components/StudyController";
import { useLang } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function KibanaStudyPage() {
  const { t } = useLang();
  const siem = SIEM_DECKS["kibana-siem"];
  const security = SIEM_DECKS["kibana-security"];
  const flashcards = [...KIBANA_FLASHCARDS, ...siem.flashcards, ...security.flashcards];
  const quiz = [...KIBANA_QUIZ, ...siem.quiz, ...security.quiz];

  return (
    <KibanaShell>
      <KibanaPageHeader
        kicker="Kibana · Estudo"
        titlePt="Modo explicador — estudar a stack Kibana"
        titleEn="Study mode — learning the Kibana stack"
        descPt="Flashcards e quiz sobre arquitetura, portas, ECS, data streams, ILM, Fleet e Kibana Agent, KQL vs EQL, tipos de regra de deteção, exceções e ações de resposta. O progresso é guardado e sincronizado com o teu histórico de estudo."
        descEn="Flashcards and quiz on architecture, ports, ECS, data streams, ILM, Fleet and Kibana Agent, KQL vs EQL, detection rule types, exceptions and response actions. Progress is saved and synced with your study history."
      />

      <div className="mb-5 rounded-xl border border-violet-500/30 bg-violet-500/5 p-4">
        <div className="flex items-start gap-3">
          <GraduationCap className="h-4 w-4 mt-0.5 text-violet-400" aria-hidden="true" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t(
              "Queres explicações interativas? Abre o Kordelio e escolhe um tópico SIEM no Modo Explicador — faz perguntas de exame, avalia as respostas e cita as vistas do Kibana e os campos ECS corretos.",
              "Want interactive explanations? Open Kordelio and pick a SIEM topic in Study Mode — it asks exam-style questions, grades answers and cites the right Kibana views and ECS fields.",
            )}{" "}
            <Link to="/kordelio" className="text-violet-300 underline underline-offset-2">Kordelio</Link>
          </p>
        </div>
      </div>

      <StudyController
        toolKey="kibana-center"
        toolName="Kibana Stack"
        flashcards={flashcards}
        quizQuestions={quiz}
      />
    </KibanaShell>
  );
}
