import { STROKES, TWO, VIEWBOX, toPoints } from "@/lib/mark";

/** Flat M² monogram. `two` sets the colour of the raised 2. */
export function Mark({ className, two = "currentColor", title }: { className?: string; two?: string; title?: string }) {
  return (
    <svg viewBox={VIEWBOX} className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {STROKES.map((s) => (
        <polygon key={s.id} points={toPoints(s.pts)} fill="currentColor" />
      ))}
      <polygon points={toPoints(TWO)} fill={two} />
    </svg>
  );
}
