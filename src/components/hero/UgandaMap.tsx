import { MAP_HEIGHT, MAP_WIDTH, lakePath, landDots, outlinePath } from "@/lib/uganda";

/** The dot map of Uganda drawn behind the union pins. Decorative. */
export function UgandaMap() {
  return (
    <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} aria-hidden="true" focusable="false">
      <path d={outlinePath} className="umap__land" />
      <path d={lakePath} className="umap__lake" />
      {landDots().map(([x, y]) => (
        <circle key={`${x.toFixed(0)}-${y.toFixed(0)}`} cx={x} cy={y} r={2.1} className="umap__dot" />
      ))}
      <text x={MAP_WIDTH * 0.58} y={MAP_HEIGHT * 0.86} className="umap__lake-label">
        Lake Victoria
      </text>
    </svg>
  );
}
