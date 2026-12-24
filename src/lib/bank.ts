import type { ModuleId, TopicId } from "../data/topics";
import type { Question, QuestionMap, Sign, SignMap } from "./types";

/** Short keys, as in public/data/questoes.json. */
export interface RawQuestion {
  i: string;
  m: ModuleId;
  d: number;
  t: TopicId;
  e: string;
  c: string;
  x: string[];
  k: string;
  p?: string[];
  n?: string;
}

/** As in public/data/placas.json. */
export interface RawSign {
  c: string;
  n: string;
  q: number;
  s: string;
}

export function parseQuestion(raw: RawQuestion): Question {
  return {
    id: raw.i,
    module: raw.m,
    level: raw.d,
    topic: raw.t,
    text: raw.e,
    options: [raw.c, ...raw.x], // options are shuffled when shown
    correct: 0,
    explanation: raw.k,
    signs: raw.p,
    note: raw.n,
  };
}

/** SVGs go in <img>, never inline in the page: there, they can't run scripts. */
export function parseSign(raw: RawSign): Sign {
  const src = raw.s.startsWith("data:") ? raw.s : `data:image/svg+xml,${encodeURIComponent(raw.s)}`;
  return { code: raw.c, name: raw.n, questionCount: raw.q, src };
}

/** The signs a question mentions. A few official codes have no picture: the text describes them. */
export function signsOf(question: Question, signs: SignMap): Sign[] {
  return (question.signs ?? [])
    // The speed limit sign has a second version for the questions about 80 km/h.
    .map((code) => (code === "R-19" && question.text.includes("80 km") ? "R-19:80" : code))
    .filter((code) => signs[code])
    .map((code) => signs[code]);
}

export const byId = (questions: Question[]): QuestionMap =>
  Object.fromEntries(questions.map((q) => [q.id, q]));

async function fetchJson<T>(name: string): Promise<T> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/${name}`);
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  return (await response.json()) as T;
}

export async function fetchBank(): Promise<{ questions: Question[]; signs: SignMap }> {
  const [questions, signs] = await Promise.all([
    fetchJson<RawQuestion[]>("questoes.json"),
    fetchJson<RawSign[]>("placas.json"),
  ]);
  return {
    questions: questions.map(parseQuestion),
    signs: Object.fromEntries(signs.map((s) => [s.c, parseSign(s)])),
  };
}
