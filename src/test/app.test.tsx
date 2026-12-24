import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../App";
import { type RawQuestion, parseQuestion } from "../lib/bank";
import { EXAM_MS } from "../lib/quiz";

const RAW: RawQuestion[] = ([1, 2, 3, 4] as const).flatMap((m) =>
  Array.from({ length: 15 }, (_, i) => ({
    i: `M${m}-${i}`,
    m,
    d: 0,
    t: "vel" as const,
    e: `Pergunta ${m}-${i}?`,
    c: `Certa ${m}-${i}`,
    x: ["Errada A", "Errada B", "Errada C"],
    k: "Porque sim.",
  })),
);
const QUESTIONS = RAW.map(parseQuestion);

function currentAnswer() {
  const found = QUESTIONS.find((q) => screen.queryByText(q.text));
  if (!found) throw new Error("no question on screen");
  return found;
}

const option = (name: string) => screen.getByRole("button", { name: new RegExp(`${name}$`) });
const saved = (key: string) => JSON.parse(localStorage.getItem(key) ?? "{}") as Record<string, number>;

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string) => Promise.resolve(Response.json(url.includes("questoes") ? RAW : []))),
  );
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("exam", () => {
  it("shows no correction, then a result, and saves the mistakes", async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText(/Questão 1 de 30/);
    const first = currentAnswer();
    await user.click(option(first.options[0]));
    expect(screen.queryByText("Certo.")).not.toBeInTheDocument();
    expect(screen.getByText(/Respondidas 1\/30/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Entregar prova" }));
    expect(screen.getByText("1/30")).toBeInTheDocument();
    expect(screen.getByText("Reprovado: faltaram 19 acertos")).toBeInTheDocument();
    expect(Object.keys(saved("cnhErr"))).toHaveLength(29);
    expect(saved("cnhVistas")).toEqual({ [first.id]: 1 });
  });

  it("is handed in when the hour is over, even on another page", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(<App />);
    await screen.findByText(/Questão 1 de 30/);
    act(() => {
      window.location.hash = "#flashcards";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    act(() => vi.advanceTimersByTime(EXAM_MS + 1000));
    act(() => {
      window.location.hash = "#simulado";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByText("0/30")).toBeInTheDocument();
  });
});

describe("practice", () => {
  it("corrects at once, locks the answer and clears the mistake once right", async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText(/Questão 1 de 30/);
    await user.selectOptions(screen.getByLabelText("Assunto do treino"), "vel");
    await user.click(screen.getByRole("button", { name: "Difíceis" }));
    expect(screen.getByText("Nenhuma questão com esse filtro.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Não vistas" }));
    // The topic also has workbook questions: answer whatever is on screen from the keyboard.
    await user.keyboard("a");
    expect(screen.getByText(/^(Certo|Errado)\.$/)).toBeInTheDocument();
    const before = localStorage.getItem("cnhVistas");
    await user.keyboard("b");
    expect(localStorage.getItem("cnhVistas")).toBe(before);
  });

  it("goes over the saved mistakes until the list is empty", async () => {
    localStorage.setItem("cnhErr", JSON.stringify({ "M1-3": 2 }));
    window.location.hash = "#erros";
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText("(errou 2x)");
    await user.click(screen.getByRole("button", { name: "Treinar meus erros" }));
    await user.click(await screen.findByRole("button", { name: /Certa 1-3$/ }));
    expect(screen.getByText("Certo.")).toBeInTheDocument();
    expect(saved("cnhErr")).toEqual({});
  });
});

it("still offers the workbook when the official questions don't load", async () => {
  vi.stubGlobal("fetch", vi.fn(() => Promise.resolve(new Response("", { status: 500 }))));
  vi.spyOn(console, "error").mockImplementation(() => {});
  render(<App />);
  expect(await screen.findByRole("alert")).toHaveTextContent("Não consegui carregar");
  expect(await screen.findByText("Apostila")).toBeInTheDocument();
});

it("flips flashcards", async () => {
  window.location.hash = "#flashcards";
  const user = userEvent.setup();
  render(<App />);
  const card = screen.getByRole("button", { name: /Pontos e suspensão: Leve/ });
  await user.click(card);
  expect(within(card).getByText("3 / 4 / 5 / 7 pontos")).toHaveAttribute("aria-hidden", "false");
});

it("says it is independent and links to where mistakes are reported", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Simulado CNH");
  expect(screen.getByRole("banner")).toHaveTextContent("sem vínculo com o Detran");
  const link = screen.getByRole("link", { name: "Avise no GitHub" });
  expect(link).toHaveAttribute("href", expect.stringContaining("/simulado-cnh/issues/new?title="));
});
