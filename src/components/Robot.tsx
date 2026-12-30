import { figure } from "./figure";

/** `clankyard` is the logo, and the only robot in red lead. */
export function Robot({ name, className = "size-8" }: { name: string; className?: string }) {
  const { cells, colour } = figure(name);
  return (
    <svg viewBox="0 0 5 5" aria-hidden="true" className={`shrink-0 motion-safe:hover:animate-hop ${className}`} shapeRendering="crispEdges">
      <path d={cells} fill={name === "clankyard" ? "var(--color-lead)" : colour} />
    </svg>
  );
}
