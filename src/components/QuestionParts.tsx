import { TOPICS } from "../data/topics";
import type { Question, SignMap } from "../lib/types";

/** The signs a question mentions. A few official codes have no picture: the text describes them. */
export function Figure({ question, signs }: { question: Question; signs: SignMap }) {
  const found = (question.signs ?? [])
    // The speed limit sign has a second version for the questions about 80 km/h.
    .map((code) => (code === "R-19" && question.text.includes("80 km") ? "R-19:80" : code))
    .filter((code) => signs[code]);
  if (!found.length) return null;
  return (
    <div className="fig">
      {found.map((code) => (
        <img key={code} src={signs[code].src} alt={`Placa ${code.split(":")[0]}`} />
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
