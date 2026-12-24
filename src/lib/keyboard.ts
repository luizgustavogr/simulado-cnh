/** False while the key belongs to something else: a browser shortcut or a form field. */
export function isShortcut(e: KeyboardEvent): boolean {
  if (e.ctrlKey || e.metaKey || e.altKey) return false;
  return !(e.target instanceof HTMLElement && e.target.closest("input, select, textarea"));
}
