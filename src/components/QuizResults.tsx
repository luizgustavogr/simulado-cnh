import { MODULES, TOPICS } from "../data/topics";
import type { Bank } from "../hooks/useBank";
import type { Quiz } from "../hooks/useQuiz";
import { type Session, countRight, isRight, passMark } from "../lib/quiz";
import type { Question } from "../lib/types";
import { Bar } from "./Bar";
import { Figure, Note, WorkbookRef } from "./QuestionParts";

interface Props {
  bank: Bank;
  quiz: Quiz;
  session: Session;
}

export function QuizResults({ bank, quiz, session }: Props) {
  const { ids, practice } = session;
  const right = countRight(session, bank.questions);
  const needed = passMark(ids.length);
  const passed = right >= needed;

  const groupOf = (q: Question) => {
    if (practice) return TOPICS[q.topic].name;
    return q.module ? MODULES[q.module].name : "Apostila";
  };
  const groups = new Map<string, { right: number; total: number }>();
  const wrong: { question: Question; answer: number | null }[] = [];
  ids.forEach((id, i) => {
    const question = bank.questions[id];
    const group = groups.get(groupOf(question)) ?? { right: 0, total: 0 };
    group.total++;
    if (isRight(session, i, bank.questions)) group.right++;
    else wrong.push({ question, answer: session.answers[i] });
    groups.set(groupOf(question), group);
  });

  let verdict = `${Math.round((right / ids.length) * 100)}% de acerto`;
  if (!practice) {
    const missing = needed - right;
    verdict = passed
      ? `Aprovado: passou da nota mínima de ${needed}`
      : `Reprovado: ${missing === 1 ? "faltou 1 acerto" : `faltaram ${missing} acertos`}`;
  }

  return (
    <>
      <div className="bar" style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div className={passed ? "score pass" : "score fail"}>
            {right}/{ids.length}
          </div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>{verdict}</div>
        </div>
        <div className="bar">
          <button type="button" className="pri" onClick={quiz.restart}>
            Novo simulado
          </button>
          {wrong.length > 0 && (
            <button type="button" onClick={() => quiz.startWith(wrong.map((w) => w.question.id))}>
              {wrong.length === 1 ? "Refazer só a errada" : `Refazer só as ${wrong.length} erradas`}
            </button>
          )}
        </div>
      </div>
      <h3>{practice ? "Por assunto" : "Por módulo"}</h3>
      <div className="rows">
        {[...groups].map(([name, group]) => (
          <div className="row" key={name}>
            <span>{name}</span>
            <Bar value={group.right} max={group.total} />
            <span className="v">
              {group.right}/{group.total}
            </span>
          </div>
        ))}
      </div>
      <h3>{wrong.length ? "Revise o que errou" : "Gabaritou. Nada para revisar."}</h3>
      {wrong.map(({ question, answer }) => (
        <div className="rev" key={question.id}>
          <div style={{ fontWeight: 600 }}>{question.text}</div>
          <Figure question={question} signs={bank.signs} />
          <div>
            <b className="no">Sua resposta:</b> {answer === null ? "em branco" : question.options[answer]}
          </div>
          <div>
            <b className="ok">Correta:</b> {question.options[question.correct]}
          </div>
          <div className="muted">
            {question.explanation} (<WorkbookRef question={question} />)
          </div>
          <Note question={question} />
        </div>
      ))}
    </>
  );
}
