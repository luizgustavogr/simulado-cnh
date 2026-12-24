/** Horizontal bar of a chart row; the number next to it carries the value. */
export function Bar({ value, max }: { value: number; max: number }) {
  return (
    <span className="t" aria-hidden="true">
      <i style={{ width: `${(value / max) * 100}%` }} />
    </span>
  );
}
