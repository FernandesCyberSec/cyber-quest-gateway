import { ElasticShell, ElasticPageHeader } from "./ElasticLayout";
import { ELASTIC_FLASHCARDS, ELASTIC_QUIZ } from "./data/elasticLab";
import { SIEM_DECKS } from "@/pages/itsm-center/data/siemStudy";
import { StudyController } from "@/pages/itsm-center/components/StudyController";
import { useLang } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function ElasticStudyPage() {
  const { t } = useLang();
  const siem = SIEM_DECKS["elastic-siem"];
  const security = SIEM_DECKS["elastic-security"];
  const flashcards = [...ELASTIC_FLASHCARDS, ...siem.flashcards, ...security.flashcards];
  const quiz = [...ELASTIC_QUIZ, ...siem.quiz, ...security.quiz];

  return (
    <ElasticShell>
      <ElasticPageHeader
        kicker="Elastic · Estudo"
        titlePt="Modo explicador — estudar a stack Elastic"
        titleEn="Study mode — learning the Elastic stack"
        descPt="Flashcards e quiz sobre arquitetura, portas, ECS, data streams, ILM, Fleet e Elastic Agent, KQL vs EQL, tipos de regra de deteção, exceções e ações de resposta. O progresso é guardado e sincronizado com o teu histórico de estudo."
        descEn="Flashcards and quiz on architecture, ports, ECS, data streams, ILM, Fleet and Elastic Agent, KQL vs EQL, detection rule types, exceptions and response actions. Progress is saved and synced with your study history."
      />

      <div className="mb-5 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4">
        <div className="flex items-start gap-3">
          <GraduationCap className="h-4 w-4 mt-0.5 text-cyan-400" aria-hidden="true" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t(
              "Queres explicações interativas? Abre o Kordelio e escolhe um tópico SIEM no Modo Explicador — faz perguntas de exame, avalia as respostas e cita as vistas do Kibana e os campos ECS corretos.",
              "Want interactive explanations? Open Kordelio and pick a SIEM topic in Study Mode — it asks exam-style questions, grades answers and cites the right Kibana views and ECS fields.",
            )}{" "}
            <Link to="/kordelio" className="text-cyan-300 underline underline-offset-2">Kordelio</Link>
          </p>
        </div>
      </div>

      <StudyController
        toolKey="elastic-center"
        toolName="Elastic Stack"
        flashcards={flashcards}
        quizQuestions={quiz}
      />
    </ElasticShell>
  );
}
