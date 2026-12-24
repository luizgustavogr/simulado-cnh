import { Figure, WorkbookRef } from "../components/QuestionParts";
import type { Bank } from "../hooks/useBank";
import type { Progress } from "../hooks/useProgress";
import type { Quiz } from "../hooks/useQuiz";
import { goToQuiz } from "../hooks/useRoute";
import { shuffle } from "../lib/shuffle";

interface Props {
  bank: Bank;
  progress: Progress;
  quiz: Quiz;
}

export function MistakesPage({ bank, progress, quiz }: Props) {
  const { mistakes } = progress;
  const missed = Object.keys(mistakes)
    .filter((id) => bank.questions[id])
    .sort((a, b) => mistakes[b] - mistakes[a])
    .map((id) => bank.questions[id]);

  return (
    <section>
      <h2>Meus erros</h2>
      <p className="muted">
        As questões que você errou nos simulados ficam guardadas neste navegador. Treine só elas até zerar a
        lista.
      </p>
      <div className="bar" style={{ margin: "8px 0 16px" }}>
        <button
          type="button"
          className="pri"
          disabled={!missed.length}
          onClick={() => {
            quiz.startWith(shuffle(missed.map((q) => q.id)));
            goToQuiz();
          }}
        >
          Treinar meus erros
        </button>
        <button type="button" disabled={!missed.length} onClick={progress.clearMistakes}>
          Limpar lista
        </button>
      </div>
      {bank.status === "loading" && <p className="muted">Carregando as questões oficiais…</p>}
      {bank.status !== "loading" && !missed.length && (
        <p className="muted">Nenhum erro guardado ainda. Faça um simulado e volte aqui.</p>
      )}
      {missed.map((q) => (
        <div className="rev" key={q.id}>
          <div style={{ fontWeight: 600 }}>
            {q.text} <span className="muted">(errou {mistakes[q.id]}x)</span>
          </div>
          <div>
            <b className="ok">Resposta:</b> {q.options[q.correct]}
          </div>
          <Figure question={q} signs={bank.signs} />
          <div className="muted">
            {q.explanation} (<WorkbookRef question={q} />)
          </div>
        </div>
      ))}
    </section>
  );
}
