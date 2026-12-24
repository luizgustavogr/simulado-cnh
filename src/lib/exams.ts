import { MODULE_IDS } from "../data/topics";
import { EXAM_SIZE } from "./quiz";
import { seeded, shuffle } from "./shuffle";
import type { Question } from "./types";

export const LETTERS = "ABCD";

export interface PrintedQuestion {
  question: Question;
  /** Order in which the options are printed. */
  order: number[];
}

export interface PrintedExam {
  number: number;
  questions: PrintedQuestion[];
}

/**
 * Fixed exams that go through the whole official bank without repeating a question, each
 * with the modules in the bank's proportion. The seeds make "Simulado 7" the same for
 * everyone: changing them, or the order of questoes.json, changes PDFs already printed.
 */
export function buildExams(official: Question[]): PrintedExam[] {
  const random = seeded(2027);
  const lists: Question[][] = Array.from({ length: Math.ceil(official.length / EXAM_SIZE) }, () => []);
  MODULE_IDS.flatMap((m) =>
    shuffle(
      official.filter((q) => q.module === m),
      random,
    ),
  ).forEach((q, i) => lists[i % lists.length].push(q));

  return lists.map((list, i) => {
    const own = seeded(500 + i);
    return {
      number: i + 1,
      questions: shuffle(list, own).map((question) => ({ question, order: shuffle([0, 1, 2, 3], own) })),
    };
  });
}

export const answerLetter = ({ question, order }: PrintedQuestion): string =>
  LETTERS[order.indexOf(question.correct)];
