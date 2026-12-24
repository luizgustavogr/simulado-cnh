import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

beforeEach(() => {
  localStorage.clear();
  window.location.hash = "";
  // jsdom has no layout to scroll.
  Element.prototype.scrollIntoView = vi.fn();
});

// Without Vitest globals, Testing Library can't register its own cleanup.
afterEach(cleanup);
