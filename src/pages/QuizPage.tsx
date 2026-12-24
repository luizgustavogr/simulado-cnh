import { ProgressSummary } from "../components/ProgressSummary";
import { QuizCard } from "../components/QuizCard";
import { QuizResults } from "../components/QuizResults";
import { QuizSetup } from "../components/QuizSetup";
import type { Bank } from "../hooks/useBank";
import type { Progress } from "../hooks/useProgress";
import type { Quiz } from "../hooks/useQuiz";

interface Props {
  bank: Bank;
  progress: Progress;
  quiz: Quiz;
  daysLeft: number | null;
}

export function QuizPage({ bank, progress, quiz, daysLeft }: Props) {
  const { session } = quiz;
  return (
    <section>
      {bank.status === "error" && (
        <div className="note" role="alert" style={{ marginBottom: 16 }}>
          Não consegui carregar as questões oficiais. Recarregue a página; por enquanto, o treino usa só
          as da apostila.
        </div>
      )}
      <ProgressSummary bank={bank} progress={progress} daysLeft={daysLeft} />
      <QuizSetup bank={bank} quiz={quiz} />
      <div className="card" id="quiz">
        {bank.status === "loading" && <div className="q">Carregando as questões oficiais…</div>}
        {bank.status !== "loading" && !session && (
          <>
            <div className="q">Nenhuma questão com esse filtro.</div>
            <p className="muted">Escolha outro assunto ou toque em "Todas".</p>
          </>
        )}
        {session && !session.finished && <QuizCard bank={bank} quiz={quiz} session={session} />}
        {session?.finished && <QuizResults bank={bank} quiz={quiz} session={session} />}
      </div>
    </section>
  );
}
