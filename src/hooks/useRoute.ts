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

export function goToQuiz() {
  window.location.hash = "#simulado";
  window.scrollTo(0, 0);
}
