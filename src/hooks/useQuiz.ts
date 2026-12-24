import { useEffect, useEffectEvent, useState } from "react";
import {
  EXAM_SIZE,
  type FilterId,
  type Session,
  type TopicChoice,
  createSession,
  drawExam,
  matching,
} from "../lib/quiz";
import { shuffle } from "../lib/shuffle";
import type { Bank } from "./useBank";
import type { Progress } from "./useProgress";

export type Mode = "exam" | "practice";

export interface Quiz {
  mode: Mode;
  topic: TopicChoice;
  filter: FilterId;
  /** null when no question matches the filter. */
  session: Session | null;
  startExam: () => void;
  startPractice: (choice?: { topic?: TopicChoice; filter?: FilterId }) => void;
  /** Practises exactly these questions (mistakes, for instance). */
  startWith: (ids: string[]) => void;
  restart: () => void;
  answer: (option: number) => void;
  goTo: (index: number) => void;
  finish: () => void;
}

/** The current exam or practice. It lives above the pages, so changing tabs doesn't lose it. */
export function useQuiz(bank: Bank, progress: Progress): Quiz {
  const [mode, setMode] = useState<Mode>("exam");
  const [topic, setTopic] = useState<TopicChoice>("");
  const [filter, setFilter] = useState<FilterId>("todas");
  const [session, setSession] = useState<Session | null>(null);

  function begin(ids: string[], practice: boolean) {
    setSession(ids.length ? createSession(ids, practice, bank.questions) : null);
  }

  function startExam() {
    setMode("exam");
    begin(drawExam(bank.all), false);
  }

  function startPractice(choice: { topic?: TopicChoice; filter?: FilterId } = {}) {
    const nextTopic = choice.topic ?? topic;
    let nextFilter = choice.filter ?? filter;
    let found = matching(bank.all, nextTopic, nextFilter, { seen: progress.seen, signs: bank.signs });
    // A new topic may have nothing under the old filter: drop the filter then.
    if (!found.length && choice.topic !== undefined && choice.filter === undefined) {
      nextFilter = "todas";
      found = matching(bank.all, nextTopic, nextFilter, { seen: progress.seen, signs: bank.signs });
    }
    setMode("practice");
    setTopic(nextTopic);
    setFilter(nextFilter);
    begin(shuffle(found).slice(0, EXAM_SIZE).map((q) => q.id), true);
  }

  function answer(option: number) {
    if (!session || session.finished) return;
    const { current, ids, practice } = session;
    if (practice) {
      if (session.answers[current] !== null) return;
      const right = option === bank.questions[ids[current]].correct;
      progress.record([{ id: ids[current], result: right ? "right" : "wrong" }]);
    }
    setSession({ ...session, answers: session.answers.with(current, option) });
  }

  function goTo(index: number) {
    if (session && index >= 0 && index < session.ids.length) setSession({ ...session, current: index });
  }

  function finish() {
    if (!session || session.finished) return;
    // Practice already recorded each answer as it was given.
    if (!session.practice) {
      progress.record(
        session.ids.map((id, i) => {
          const chosen = session.answers[i];
          if (chosen === null) return { id, result: "blank" };
          return { id, result: chosen === bank.questions[id].correct ? "right" : "wrong" };
        }),
      );
    }
    setSession({ ...session, finished: true });
  }

  const onReady = useEffectEvent(startExam);
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- the first exam starts when the bank arrives
    if (bank.status !== "loading") onReady();
  }, [bank.status]);

  // The clock keeps running on the other tabs of the site.
  const deadline = session && !session.practice && !session.finished ? session.endsAt : null;
  const onTimeUp = useEffectEvent(finish);
  useEffect(() => {
    if (deadline === null) return;
    const timer = setInterval(() => {
      if (Date.now() >= deadline) onTimeUp();
    }, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  return {
    mode,
    topic,
    filter,
    session,
    startExam,
    startPractice,
    startWith: (ids) => begin(ids, true),
    restart: () => (mode === "exam" ? startExam() : startPractice()),
    answer,
    goTo,
    finish,
  };
}
