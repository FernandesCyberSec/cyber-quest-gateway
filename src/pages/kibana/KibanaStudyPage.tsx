import { KibanaShell, KibanaPageHeader } from "./KibanaLayout";
import { KIBANA_FLASHCARDS, KIBANA_QUIZ } from "./data/kibanaData";
import { StudyController } from "@/pages/itsm-center/components/StudyController";
import { useLang } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function KibanaStudyPage() {
  const { t } = useLang();
  const flashcards = KIBANA_FLASHCARDS;
  const quiz = KIBANA_QUIZ;

  return (
    <KibanaShell>
      <KibanaPageHeader
        kicker="Kibana · Estudo"
        titlePt="Modo explicador — estudar a stack Kibana"
        titleEn="Study mode — learning the Kibana stack"
        descPt="Flashcards e quiz sobre Kibana: data views, KQL vs Lucene, Lens, Spaces, roles, alertas e regras de deteção. O progresso fica guardado no teu navegador."
        descEn="Flashcards and quiz on Kibana: data views, KQL vs Lucene, Lens, Spaces, roles, alerts and detection rules. Progress is saved in your browser."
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
