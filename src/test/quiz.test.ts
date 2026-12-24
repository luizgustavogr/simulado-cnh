import { describe, expect, it } from "vitest";
import { MODULES, type ModuleId } from "../data/topics";
import { byId } from "../lib/bank";
import { daysUntil, formatClock } from "../lib/dates";
import { countRight, createSession, drawExam, matching, passMark } from "../lib/quiz";
import type { Question } from "../lib/types";

function question(id: string, extra: Partial<Question> = {}): Question {
  const options = ["certa", "b", "c", "d"];
  return { id, topic: "vel", text: id, options, correct: 0, explanation: "", ...extra };
}

const bank = ([1, 2, 3, 4] as ModuleId[]).flatMap((module) =>
  Array.from({ length: 20 }, (_, i) => question(`${module}-${i}`, { module, level: i % 3 })),
);

describe("drawExam", () => {
  it("draws 30 different official questions in the modules' proportion", () => {
    const ids = drawExam([...bank, question("0")]);
    expect(new Set(ids).size).toBe(30);
    expect(ids).not.toContain("0");
    for (const m of [1, 2, 3, 4] as ModuleId[]) {
      expect(ids.filter((id) => id.startsWith(`${m}-`))).toHaveLength(MODULES[m].inExam);
    }
  });

  it("falls back to the workbook when the official bank didn't load", () => {
    expect(drawExam([question("0"), question("1")]).sort()).toEqual(["0", "1"]);
  });
});

describe("matching", () => {
  const ctx = { seen: { "1-0": 1 as const }, signs: {} };

  it("filters by topic, by not seen and by origin", () => {
    const all = [...bank, question("0", { topic: "moto" })];
    expect(matching(all, "moto", "todas", ctx).map((q) => q.id)).toEqual(["0"]);
    expect(matching(all, "", "novas", ctx)).toHaveLength(all.length - 1);
    expect(matching(all, "", "apostila", ctx).map((q) => q.id)).toEqual(["0"]);
    expect(matching(all, "", "dificeis", ctx).every((q) => q.level === 2)).toBe(true);
  });

  it("finds answers to memorize: numbers and infraction levels", () => {
    const all = [
      question("n", { options: ["30 km/h", "", "", ""] }),
      question("g", { options: ["Gravíssima", "", "", ""] }),
      question("t", { options: ["Agravante", "", "", ""] }),
    ];
    expect(matching(all, "", "decoreba", ctx).map((q) => q.id)).toEqual(["n", "g"]);
  });
});

it("counts right answers and asks for 20 of 30", () => {
  const session = createSession(["1-0", "1-1", "1-2"], false, byId(bank));
  session.answers = [0, 1, null];
  expect(countRight(session, byId(bank))).toBe(1);
  expect([passMark(30), passMark(3)]).toEqual([20, 2]);
});

it("counts days to the exam and formats the clock", () => {
  expect(daysUntil("2027-01-06", new Date(2026, 11, 24, 23, 59))).toBe(13);
  expect(daysUntil("")).toBeNull();
  expect([formatClock(3_600_000), formatClock(61_000), formatClock(-5)]).toEqual(["60:00", "01:01", "00:00"]);
});
