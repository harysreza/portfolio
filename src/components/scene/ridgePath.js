export const RIDGE_WIDTH = 1440;

const seeded = (seed) => {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
};

// Midpoint displacement with a seeded generator, so a ridge looks the same on every render.
const trace = (start, random, height, roughness) => {
  let points = start;
  for (let spread = roughness; points.length < 65; spread *= 0.52) {
    points = points.flatMap((point, i) =>
      i === points.length - 1 ? [point] : [point, (point + points[i + 1]) / 2 + (random() - 0.5) * spread]);
  }
  const low = Math.min(...points);
  const range = Math.max(...points) - low;
  const line = points
    .map((point, i) => `${(i / (points.length - 1)) * RIDGE_WIDTH} ${(((point - low) / range) * height).toFixed(1)}`)
    .join('L');
  return `M${line}V900H0Z`;
};

export const ridgePath = (seed, height) => {
  const random = seeded(seed);
  return trace(Array.from({ length: 5 }, random), random, height, 0.32);
};

// The far mountain follows the long flat top of Tangkuban Perahu, north of Bandung.
export const TANGKUBAN_PERAHU = trace(
  [1, 0.96, 0.86, 0.74, 0.5, 0.2, 0.06, 0.04, 0.08, 0.02, 0.05, 0.24, 0.44, 0.68, 0.84, 0.88, 0.98],
  seeded(1291), 150, 0.1,
);
