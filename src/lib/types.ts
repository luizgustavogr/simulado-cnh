import type { ModuleId, TopicId } from "../data/topics";

export interface Question {
  id: string;
  topic: TopicId;
  text: string;
  options: string[];
  /** Index of the right answer in `options`. */
  correct: number;
  explanation: string;
  /** Only official questions have a module and a level. */
  module?: ModuleId;
  level?: number;
  signs?: string[];
  /** Warning about a disputed official answer. */
  note?: string;
}

export interface Sign {
  code: string;
  name: string;
  /** How many official questions use this sign. */
  questionCount: number;
  /** Ready to use as an <img> source. */
  src: string;
}

export type QuestionMap = Record<string, Question>;
export type SignMap = Record<string, Sign>;
