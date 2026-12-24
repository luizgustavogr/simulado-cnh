import { describe, expect, it } from "vitest";
import questoes from "../../public/data/questoes.json";
import placas from "../../public/data/placas.json";
import { MODULE_IDS, MODULES, TOPICS } from "../data/topics";
import { WORKBOOK_QUESTIONS } from "../data/workbook";
import { type RawQuestion, type RawSign, parseQuestion, parseSign } from "../lib/bank";
import { EXAM_SIZE } from "../lib/quiz";

const official = (questoes as RawQuestion[]).map(parseQuestion);
const all = [...WORKBOOK_QUESTIONS, ...official];

describe("question bank", () => {
  it("has the 1,500 official questions, with unique ids", () => {
    expect(official).toHaveLength(1500);
    expect(new Set(all.map((q) => q.id)).size).toBe(all.length);
  });

  it("gives every question four options, a valid answer and a known topic", () => {
    const broken = all.filter(
      (q) =>
        q.options.length !== 4 ||
        q.options.some((o) => !o) ||
        !q.options[q.correct] ||
        !q.text ||
        !q.explanation ||
        !Object.hasOwn(TOPICS, q.topic),
    );
    expect(broken).toEqual([]);
  });

  it("keeps the workbook ids already saved in browsers", () => {
    expect(WORKBOOK_QUESTIONS.map((q) => q.id)).toEqual(WORKBOOK_QUESTIONS.map((_, i) => String(i)));
  });

  it("splits the exam between modules in the bank's proportion", () => {
    const sizes = MODULE_IDS.map((m) => MODULES[m].inExam);
    expect(sizes.reduce((a, b) => a + b, 0)).toBe(EXAM_SIZE);
    for (const m of MODULE_IDS) {
      const share = (official.filter((q) => q.module === m).length / official.length) * EXAM_SIZE;
      // Rounding alone adds up to 29: one module gets the extra question.
      expect(Math.abs(MODULES[m].inExam - share)).toBeLessThan(1);
    }
  });

  it("turns every sign into an image", () => {
    for (const sign of (placas as RawSign[]).map(parseSign)) expect(sign.src).toMatch(/^data:image\//);
  });
});
