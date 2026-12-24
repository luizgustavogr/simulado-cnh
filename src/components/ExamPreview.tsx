import { useEffect, useRef } from "react";
import { type PrintedExam, answerLetter } from "../lib/exams";
import type { SignMap } from "../lib/types";
import { DownloadButton } from "./DownloadButton";
import { Figure, Note } from "./QuestionParts";

interface Props {
  exam: PrintedExam;
  signs: SignMap;
  onClose: () => void;
}

/** The same content as the PDF, on screen: questions first, answers at the end. */
export function ExamPreview({ exam, signs, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog ref={dialog} className="viewer" aria-labelledby="viewer-title" onCancel={onClose}>
      <div className="viewer-top">
        <h2 id="viewer-title">Simulado {exam.number}</h2>
        <div className="bar">
          <DownloadButton exam={exam} signs={signs} label="Baixar PDF" />
          <button type="button" onClick={onClose}>
            Fechar
          </button>
        </div>
      </div>
      {/* Focusable, so the keyboard can scroll it. */}
      <div className="viewer-body" tabIndex={0} role="region" aria-label="Questões e gabarito">
        <div className="sheet">
          <ol className="printed">
            {exam.questions.map(({ question, order }) => (
              <li key={question.id}>
                <b>{question.text}</b>
                <Figure question={question} signs={signs} />
                <ol className="letters">
                  {order.map((option) => (
                    <li key={option}>{question.options[option]}</li>
                  ))}
                </ol>
              </li>
            ))}
          </ol>
          <h2>Gabarito comentado</h2>
          <ol className="printed">
            {exam.questions.map((printed) => (
              <li key={printed.question.id}>
                <b>
                  {answerLetter(printed)}) {printed.question.options[printed.question.correct]}
                </b>
                <div className="muted">{printed.question.explanation}</div>
                <Note question={printed.question} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </dialog>
  );
}
