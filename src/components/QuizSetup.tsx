import { useMemo } from "react";
import { TOPICS, TOPIC_IDS, type TopicId } from "../data/topics";
import type { Bank } from "../hooks/useBank";
import type { Quiz } from "../hooks/useQuiz";
import { FILTERS, FILTER_IDS, type TopicChoice } from "../lib/quiz";

export function QuizSetup({ bank, quiz }: { bank: Bank; quiz: Quiz }) {
  const topics = useMemo(() => {
    const counts = new Map<TopicId, number>();
    for (const q of bank.all) counts.set(q.topic, (counts.get(q.topic) ?? 0) + 1);
    return TOPIC_IDS.map((id) => ({ id, count: counts.get(id) ?? 0 })).sort((a, b) => b.count - a.count);
  }, [bank.all]);
  const loading = bank.status === "loading";

  return (
    <div className="setup">
      <div className="card">
        <b>Modo</b>
        <div className="bar" style={{ marginTop: 8 }}>
          <button
            type="button"
            className="chip"
            // Practising chosen questions (a sign, the mistakes) is neither mode.
            aria-pressed={quiz.mode === "exam" && !quiz.session?.practice}
            disabled={loading}
            onClick={quiz.startExam}
          >
            Prova (30 questões, 60 min)
          </button>
          <button
            type="button"
            className="chip"
            aria-pressed={quiz.mode === "practice"}
            disabled={loading}
            onClick={() => quiz.startPractice()}
          >
            Treino com correção na hora
          </button>
        </div>
        <p className="muted small" style={{ margin: "10px 0 0" }}>
          A prova sorteia só questões oficiais, na proporção dos 4 módulos do banco.
        </p>
      </div>
      <div className="card">
        <label htmlFor="topic">
          <b>Assunto do treino</b>
        </label>
        <select
          id="topic"
          style={{ marginTop: 8 }}
          value={quiz.topic}
          disabled={loading}
          onChange={(e) => quiz.startPractice({ topic: e.target.value as TopicChoice })}
        >
          <option value="">Todos os assuntos ({bank.all.length})</option>
          {topics.map(({ id, count }) => (
            <option key={id} value={id}>
              {TOPICS[id].name} ({count})
            </option>
          ))}
        </select>
        <div className="bar" style={{ marginTop: 8 }}>
          {FILTER_IDS.map((id) => (
            <button
              type="button"
              key={id}
              className="chip"
              aria-pressed={quiz.mode === "practice" && quiz.filter === id}
              disabled={loading}
              onClick={() => quiz.startPractice({ filter: id })}
            >
              {FILTERS[id].label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
