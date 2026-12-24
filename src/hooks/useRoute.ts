import { useSyncExternalStore } from "react";

export const ROUTES = {
  simulado: "Simulado",
  pdf: "Simulados em PDF",
  resumo: "Resumo",
  placas: "Placas",
  flashcards: "Flashcards",
  erros: "Meus erros",
} as const;

export type Route = keyof typeof ROUTES;

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function read(): Route {
  const name = window.location.hash.slice(1);
  return Object.hasOwn(ROUTES, name) ? (name as Route) : "simulado";
}

/** Pages live in the hash, so any static host serves the site without rewrite rules. */
export const useRoute = (): Route => useSyncExternalStore(subscribe, read);

/** Opens the quiz page at the question itself, below the settings. */
export function goToQuiz() {
  // The question only exists once the page has changed.
  window.addEventListener(
    "hashchange",
    () => requestAnimationFrame(() => document.getElementById("quiz")?.scrollIntoView()),
    { once: true },
  );
  window.location.hash = "#simulado";
}
