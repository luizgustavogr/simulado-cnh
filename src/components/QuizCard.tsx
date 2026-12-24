import { useEffect, useEffectEvent, useState } from "react";
import { LEVELS, TOPICS } from "../data/topics";
import type { Bank } from "../hooks/useBank";
import type { Quiz } from "../hooks/useQuiz";
import { formatClock } from "../lib/dates";
import { LETTERS } from "../lib/exams";
import { isShortcut } from "../lib/keyboard";
import { type Session, countRight, isRight } from "../lib/quiz";
import { Figure, Note, WorkbookRef } from "./QuestionParts";

function Clock({ endsAt }: { endsAt: number }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return <span className="timer">{formatClock(endsAt - now)}</span>;
}

interface Props {
  bank: Bank;
  quiz: Quiz;
  session: Session;
}

export function QuizCard({ bank, quiz, session }: Props) {
  const { current, ids, practice } = session;
  const question = bank.questions[ids[current]];
  const chosen = session.answers[current];
  const order = session.orders[current];
  const corrected = practice && chosen !== null;
  const right = countRight(session, bank.questions);
  const answered = session.answers.filter((a) => a !== null).length;

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (!isShortcut(e)) return;
    const option = "abcd1234".indexOf(e.key.toLowerCase());
    if (e.key.length === 1 && option >= 0) quiz.answer(order[option % 4]);
    if (e.key === "ArrowRight") quiz.goTo(current + 1);
    if (e.key === "ArrowLeft") quiz.goTo(current - 1);
  });
  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e);
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, []);

  function laneClass(index: number) {
    if (index === current) return "cur";
    if (session.answers[index] === null) return undefined;
    if (!practice) return "ans";
    return isRight(session, index, bank.questions) ? "ok" : "bad";
  }

  function optionClass(option: number) {
    if (corrected && option === question.correct) return "opt right";
    if (option !== chosen) return "opt";
    return corrected ? "opt wrong" : "opt sel";
  }

  return (
    <>
      <div className="qhead">
        <span>
          Questão {current + 1} de {ids.length} · <span className="tagS">{TOPICS[question.topic].name}</span>{" "}
          <span className="tagS">
            {question.module ? `Oficial · ${LEVELS[question.level ?? 0]}` : "Apostila"}
          </span>
        </span>
        {practice ? (
          <span>
            {right} {right === 1 ? "acerto" : "acertos"} até agora
          </span>
        ) : (
          <span>
            Respondidas {answered}/{ids.length} · <Clock endsAt={session.endsAt} />
          </span>
        )}
      </div>
      <div className="lane" style={{ gridTemplateColumns: `repeat(${ids.length}, minmax(0, 1fr))` }}>
        {ids.map((id, i) => (
          // Off the Tab path: from the keyboard, the arrows move between questions.
          <button
            type="button"
            key={id}
            tabIndex={-1}
            className={laneClass(i)}
            title={`Questão ${i + 1}`}
            aria-label={`Ir para a questão ${i + 1}`}
            onClick={() => quiz.goTo(i)}
          />
        ))}
      </div>
      <div className="q">{question.text}</div>
      <Figure question={question} signs={bank.signs} />
      <div className="opts">
        {order.map((option, i) => (
          <button
            type="button"
            key={`${question.id}-${option}`}
            className={optionClass(option)}
            aria-pressed={chosen === option}
            onClick={() => quiz.answer(option)}
          >
            <span>{LETTERS[i]}</span>
            {question.options[option]}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {corrected && (
          <>
            <div className={chosen === question.correct ? "exp" : "exp no"}>
              <b>{chosen === question.correct ? "Certo." : "Errado."}</b> {question.explanation}
              <div className="muted small" style={{ marginTop: 6 }}>
                <WorkbookRef question={question} />
              </div>
            </div>
            <Note question={question} />
          </>
        )}
      </div>
      <div className="nav2">
        <button type="button" disabled={current === 0} onClick={() => quiz.goTo(current - 1)}>
          Anterior
        </button>
        <div className="bar">
          <button type="button" onClick={quiz.finish}>
            {practice ? "Encerrar" : "Entregar prova"}
          </button>
          {current < ids.length - 1 ? (
            <button type="button" className="pri" onClick={() => quiz.goTo(current + 1)}>
              Próxima
            </button>
          ) : (
            <button type="button" className="pri" onClick={quiz.finish}>
              Ver resultado
            </button>
          )}
        </div>
      </div>
    </>
  );
}
