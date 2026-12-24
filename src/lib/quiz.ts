import { MODULES, MODULE_IDS, type TopicId } from "../data/topics";
import { shuffle } from "./shuffle";
import type { Question, QuestionMap, SignMap } from "./types";

export const EXAM_SIZE = 30;
export const EXAM_MS = 60 * 60 * 1000;

/** Question id -> 1 if the last answer was right, 0 if wrong. */
export type Seen = Record<string, 0 | 1>;

/** Topic to practise; "" means all of them. */
export type TopicChoice = TopicId | "";

interface FilterContext {
  seen: Seen;
  signs: SignMap;
}

const MEMORIZE = /\d|(^|\s)(leve|m[ée]dia|grave|grav[íi]ssima)(\W|$)/i;

export const FILTERS = {
  todas: { label: "Todas", test: () => true },
  novas: { label: "Não vistas", test: (q, { seen }) => seen[q.id] === undefined },
  decoreba: { label: "Só decoreba", test: (q) => MEMORIZE.test(q.options[q.correct]) },
  dificeis: { label: "Difíceis", test: (q) => q.level === 2 },
  figura: { label: "Com placa", test: (q, { signs }) => !!q.signs?.some((code) => signs[code]) },
  apostila: { label: "Só apostila", test: (q) => !q.module },
} satisfies Record<string, { label: string; test: (q: Question, ctx: FilterContext) => boolean }>;

export type FilterId = keyof typeof FILTERS;
export const FILTER_IDS = Object.keys(FILTERS) as FilterId[];

export function matching(
  questions: Question[],
  topic: TopicChoice,
  filter: FilterId,
  ctx: FilterContext,
): Question[] {
  const { test } = FILTERS[filter] as { test: (q: Question, ctx: FilterContext) => boolean };
  return questions.filter((q) => (!topic || q.topic === topic) && test(q, ctx));
}

/** Official questions only, in the bank's proportion. Without the bank, whatever there is. */
export function drawExam(questions: Question[]): string[] {
  const pool = shuffle(questions.filter((q) => q.module));
  const drawn = pool.length
    ? shuffle(
        MODULE_IDS.flatMap((m) => pool.filter((q) => q.module === m).slice(0, MODULES[m].inExam)),
      )
    : shuffle(questions).slice(0, EXAM_SIZE);
  return drawn.map((q) => q.id);
}

export interface Session {
  ids: string[];
  /** Chosen option of each question, null while blank. */
  answers: (number | null)[];
  /** Order in which each question's options are shown. */
  orders: number[][];
  current: number;
  finished: boolean;
  /** Practice corrects at once and has no clock. */
  practice: boolean;
  endsAt: number;
}

export function createSession(ids: string[], practice: boolean, questions: QuestionMap): Session {
  return {
    ids,
    answers: ids.map(() => null),
    orders: ids.map((id) => shuffle(questions[id].options.map((_, i) => i))),
    current: 0,
    finished: false,
    practice,
    endsAt: Date.now() + EXAM_MS,
  };
}

export const isRight = (session: Session, index: number, questions: QuestionMap): boolean =>
  session.answers[index] === questions[session.ids[index]].correct;

export function countRight(session: Session, questions: QuestionMap): number {
  return session.ids.filter((_, i) => isRight(session, i, questions)).length;
}

/** The exam needs 20 of 30; shorter sessions keep the proportion. */
export const passMark = (size: number): number => Math.ceil((size * 20) / 30);
