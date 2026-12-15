/**
 * A stylised map of Uganda for the hero. The outline and lake are simplified
 * by hand from approximate coordinates: good enough for a dot map, not for
 * anything that needs accurate borders. Swap in a real boundary file (UBOS or
 * Natural Earth) before launch.
 */

type LonLat = [number, number];

// Bounds of the drawing, in degrees.
const WEST = 29.4;
const NORTH = 4.4;
const SCALE = 100; // SVG units per degree

export const MAP_WIDTH = 580;
export const MAP_HEIGHT = 600;

/** Degrees to SVG units (simple equirectangular: Uganda sits on the equator). */
export const project = ([lon, lat]: LonLat): [number, number] => [(lon - WEST) * SCALE, (NORTH - lat) * SCALE];

const OUTLINE: LonLat[] = [
  [30.86, 3.49], [31.2, 3.79], [31.8, 3.83], [32.2, 3.6], [32.7, 3.8], [33.0, 3.95], [33.5, 3.75], [33.99, 4.22],
  [34.39, 3.86], [34.47, 3.56], [34.6, 3.0], [34.9, 2.5], [35.0, 1.9], [34.8, 1.4], [34.55, 1.13], [34.1, 0.6],
  [33.95, 0.1], [33.9, -1.0], [31.7, -1.0], [30.8, -1.0], [30.47, -1.06], [29.95, -1.4], [29.6, -1.38],
  [29.6, -0.6], [29.8, 0.0], [29.9, 0.45], [30.2, 0.9], [30.5, 1.2], [30.75, 1.5], [31.05, 1.85], [31.3, 2.15],
  [30.95, 2.4], [30.75, 2.45], [30.9, 3.0], [30.8, 3.3],
];

/** The Ugandan part of Lake Victoria. */
const LAKE: LonLat[] = [
  [32.0, 0.05], [32.45, 0.25], [32.9, 0.1], [33.3, 0.3], [33.6, 0.05], [33.9, 0.0], [33.9, -1.0], [31.7, -1.0],
  [31.8, -0.4],
];

const toPath = (points: LonLat[]) =>
  points.map((p, i) => `${i ? "L" : "M"}${project(p).map((n) => n.toFixed(1)).join(" ")}`).join("") + "Z";

export const outlinePath = toPath(OUTLINE);
export const lakePath = toPath(LAKE);

function inside([x, y]: LonLat, polygon: LonLat[]) {
  let hit = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

/** A grid of dots filling the land, leaving the lake empty. */
export function landDots(step = 0.13): [number, number][] {
  const dots: [number, number][] = [];
  for (let lat = NORTH; lat > -1.6; lat -= step) {
    for (let lon = WEST; lon < 35.2; lon += step) {
      const p: LonLat = [lon, lat];
      if (inside(p, OUTLINE) && !inside(p, LAKE)) dots.push(project(p));
    }
  }
  return dots;
}

/** Approximate town centre of each district, [lon, lat]. Add districts as unions are added to the CRM. */
export const DISTRICT_COORDS: Record<string, LonLat> = {
  Arua: [30.91, 3.02],
  Gulu: [32.3, 2.78],
  Kitgum: [32.88, 3.29],
  Lira: [32.9, 2.25],
  Moroto: [34.66, 2.53],
  Soroti: [33.61, 1.71],
  Mbale: [34.18, 1.08],
  Tororo: [34.18, 0.69],
  Iganga: [33.47, 0.61],
  Jinja: [33.2, 0.44],
  Mukono: [32.75, 0.35],
  Kampala: [32.58, 0.32],
  Wakiso: [32.42, 0.45],
  Masaka: [31.73, -0.33],
  Hoima: [31.35, 1.43],
  Kabarole: [30.27, 0.66],
  Mbarara: [30.65, -0.61],
  Kabale: [29.99, -1.25],
};
