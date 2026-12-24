import { TOPICS } from "../data/topics";
import { signsOf } from "../lib/bank";
import type { Question, SignMap } from "../lib/types";

export function Figure({ question, signs }: { question: Question; signs: SignMap }) {
  const found = signsOf(question, signs);
  if (!found.length) return null;
  return (
    <div className="fig">
      {found.map(({ code, src }) => (
        <img key={code} src={src} alt={`Placa ${code.split(":")[0]}`} />
      ))}
    </div>
  );
}

export function WorkbookRef({ question }: { question: Question }) {
  const { name, pages } = TOPICS[question.topic];
  return <>{`${name}: apostila, p. ${pages}`}</>;
}

export function Note({ question }: { question: Question }) {
  if (!question.note) return null;
  return (
    <div className="note">
      <b>Atenção:</b> {question.note}
    </div>
  );
}
