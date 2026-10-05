import { ZapShell, ZapPageHeader } from "./ZapLayout";
import { ZAP_FLASHCARDS, ZAP_QUIZ } from "./data/zapLab";
import { StudyController } from "@/pages/itsm-center/components/StudyController";
import { useLang } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function ZapStudyPage() {
  const { t } = useLang();
  return (
    <ZapShell>
      <ZapPageHeader
        kicker="ZAP · Estudo"
        titlePt="Modo explicador — estudar o OWASP ZAP"
        titleEn="Study mode — learning OWASP ZAP"
        descPt="Flashcards e quiz sobre arquitetura do ZAP, scan passivo vs ativo, Spider e AJAX Spider, contextos e autenticação, Scan Policies, falsos positivos, relatórios e OWASP Top 10. O progresso é guardado."
        descEn="Flashcards and quiz on ZAP architecture, passive vs active scanning, Spider and AJAX Spider, contexts and authentication, Scan Policies, false positives, reports and OWASP Top 10. Progress is saved."
      />

      <div className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
        <div className="flex items-start gap-3">
          <GraduationCap className="h-4 w-4 mt-0.5 text-amber-400" aria-hidden="true" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t(
              "Queres explicações interativas? Abre o Kordelio e escolhe um tópico no Modo Explicador — faz perguntas de exame, avalia as respostas e liga cada achado aos prazos de SLA de patching.",
              "Want interactive explanations? Open Kordelio and pick a topic in Study Mode — it asks exam-style questions, grades answers and ties each finding to the patching SLA deadlines.",
            )}{" "}
            <Link to="/kordelio" className="text-amber-300 underline underline-offset-2">Kordelio</Link>
          </p>
        </div>
      </div>

      <StudyController
        toolKey="zap-center"
        toolName="OWASP ZAP"
        flashcards={ZAP_FLASHCARDS}
        quizQuestions={ZAP_QUIZ}
      />
    </ZapShell>
  );
}
