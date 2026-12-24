import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import placas from "../../public/data/placas.json";
import questoes from "../../public/data/questoes.json";
import { App } from "../App";
import { MODULE_IDS } from "../data/topics";
import { type RawQuestion, parseQuestion } from "../lib/bank";
import { createExamPdf, toLatin1 } from "../lib/examPdf";
import { LETTERS, answerLetter, buildExams } from "../lib/exams";

const official = (questoes as RawQuestion[]).map(parseQuestion);
const exams = buildExams(official);

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string) => Promise.resolve(Response.json(url.includes("questoes") ? questoes : placas))),
  );
});
afterEach(() => vi.unstubAllGlobals());

it("covers the 1,500 questions in 50 exams of 30, without repeating any", () => {
  expect(exams).toHaveLength(50);
  expect(exams.every((e) => e.questions.length === 30)).toBe(true);
  expect(new Set(exams.flatMap((e) => e.questions.map((q) => q.question.id))).size).toBe(1500);
});

it("spreads the modules evenly between exams", () => {
  for (const m of MODULE_IDS) {
    const counts = exams.map((e) => e.questions.filter((q) => q.question.module === m).length);
    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1);
  }
});

it("always builds the same exams, so a printed one still matches the site", () => {
  const print = exams[0].questions.slice(0, 5).map((q) => `${q.question.id}${answerLetter(q)}`);
  expect(print).toMatchInlineSnapshot(`
    [
      "P1M1-160B",
      "P1M3-494D",
      "P1M1-149C",
      "P1M4-187A",
      "P1M1-62D",
    ]
  `);
});

it("gives the letter where the right option was printed", () => {
  const [printed] = exams[6].questions;
  expect(printed.order[LETTERS.indexOf(answerLetter(printed))]).toBe(printed.question.correct);
});

it("loses no character of the questions in the PDF", () => {
  const texts = official.flatMap((q) => [q.text, ...q.options, q.explanation, q.note ?? ""]);
  expect(texts.filter((t) => toLatin1(t).length !== t.length)).toEqual([]);
});

it("creates a PDF", async () => {
  // Without signs: jsdom has no canvas.
  const pdf = await createExamPdf(exams[0], {});
  expect(pdf.type).toBe("application/pdf");
  expect(pdf.size).toBeGreaterThan(5000);
});

it("shows an exam with its answers and closes it", async () => {
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
    this.open = true;
  };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
    this.open = false;
  };
  window.location.hash = "#pdf";
  const user = userEvent.setup();
  render(<App />);
  await user.click(await screen.findByLabelText("Visualizar simulado 7"));
  const dialog = screen.getByRole("dialog", { name: "Simulado 7" });
  expect(within(dialog).getByText(exams[6].questions[29].question.text)).toBeInTheDocument();
  expect(within(dialog).getByText("Gabarito comentado")).toBeInTheDocument();
  await user.click(within(dialog).getByRole("button", { name: "Fechar" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
