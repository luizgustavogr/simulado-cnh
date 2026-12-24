import { useState } from "react";
import type { Seen } from "../lib/quiz";
import { load, save } from "../lib/storage";

const MISTAKES = "cnhErr";
const SEEN = "cnhVistas";
const EXAM_DATE = "cnhDataProva";

/** Question id -> how many times it was missed. */
export type Mistakes = Record<string, number>;

export interface Outcome {
  id: string;
  /** "blank" counts as a mistake, but not as a question already seen. */
  result: "right" | "wrong" | "blank";
}

export interface Progress {
  mistakes: Mistakes;
  seen: Seen;
  examDate: string;
  record: (outcomes: Outcome[]) => void;
  clearMistakes: () => void;
  setExamDate: (date: string) => void;
}

/** Study progress, kept only in this browser. */
export function useProgress(): Progress {
  const [mistakes, setMistakes] = useState(() => load<Mistakes>(MISTAKES, {}));
  const [seen, setSeen] = useState(() => load<Seen>(SEEN, {}));
  const [examDate, setDate] = useState(() => load(EXAM_DATE, ""));

  function record(outcomes: Outcome[]) {
    // From storage, not from state: another tab may have saved since.
    const nextMistakes = { ...load(MISTAKES, mistakes) };
    const nextSeen = { ...load(SEEN, seen) };
    for (const { id, result } of outcomes) {
      if (result === "right") delete nextMistakes[id];
      else nextMistakes[id] = (nextMistakes[id] ?? 0) + 1;
      if (result !== "blank") nextSeen[id] = result === "right" ? 1 : 0;
    }
    save(MISTAKES, nextMistakes);
    save(SEEN, nextSeen);
    setMistakes(nextMistakes);
    setSeen(nextSeen);
  }

  function clearMistakes() {
    save(MISTAKES, {});
    setMistakes({});
  }

  function setExamDate(date: string) {
    save(EXAM_DATE, date);
    setDate(date);
  }

  return { mistakes, seen, examDate, record, clearMistakes, setExamDate };
}
