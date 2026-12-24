import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import placas from "../../public/data/placas.json";
import questoes from "../../public/data/questoes.json";
import { App } from "../App";
import type { RawQuestion, RawSign } from "../lib/bank";

const raw = questoes as RawQuestion[];

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string) => Promise.resolve(Response.json(url.includes("questoes") ? questoes : placas))),
  );
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const sign = (code: string) => screen.findByRole("button", { name: new RegExp(`Placa ${code} `) });

it("shows on each sign the number of questions its click opens", () => {
  for (const { c, n, q } of placas as RawSign[]) {
    if (n) expect(raw.filter((x) => x.p?.includes(c)).length, c).toBe(q);
  }
});

it("opens a practice with only the questions of the clicked sign", async () => {
  window.location.hash = "#placas";
  const user = userEvent.setup();
  render(<App />);
  await user.click(await sign("R-28"));
  expect(await screen.findByText(/Questão 1 de 8/)).toBeInTheDocument();
  await waitFor(() => expect(Element.prototype.scrollIntoView).toHaveBeenCalled());

  const about = raw.filter((q) => q.p?.includes("R-28")).map((q) => q.e);
  const shown = [];
  for (let i = 0; i < 8; i++) {
    shown.push(document.querySelector(".q")?.textContent);
    if (i < 7) await user.click(screen.getByText("Próxima"));
  }
  expect(shown.sort()).toEqual(about.sort());
});

it("only reveals the name in test mode", async () => {
  window.location.hash = "#placas";
  const user = userEvent.setup();
  render(<App />);
  await user.click(await screen.findByRole("button", { name: /Modo teste/ }));
  const tile = await sign("R-28");
  await user.click(tile);
  expect(tile).toHaveClass("show");
  expect(window.location.hash).toBe("#placas");
});

it("asks before leaving an exam already being answered", async () => {
  const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
  const user = userEvent.setup();
  render(<App />);
  await screen.findByText(/Questão 1 de 30/);
  await user.keyboard("a");
  await user.click(screen.getByRole("link", { name: "Placas" }));
  window.dispatchEvent(new HashChangeEvent("hashchange"));
  await user.click(await sign("R-28"));
  expect(confirm).toHaveBeenCalledOnce();
  expect(window.location.hash).toBe("#placas");
});
