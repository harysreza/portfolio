export const FIRST_CARD_DEPTH = 2600;
export const CARD_GAP = 1300;
const LAST_CARD_END = 100;
const PASSED_AT = 350;

const ramp = (value, from, to) => Math.min(1, Math.max(0, (value - from) / (to - from)));

export const cameraZ = (progress, count) =>
  progress * (FIRST_CARD_DEPTH + (count - 1) * CARD_GAP + LAST_CARD_END);

// The far mountain sits beyond the last card, so a longer flight never reaches it.
export const farRidgeDepth = (count) => cameraZ(1, count) * 1.7;

export const cardState = (camera, index) => {
  const z = camera - FIRST_CARD_DEPTH - index * CARD_GAP;
  const leaving = ramp(z, 150, 650);
  return { z, opacity: ramp(z, -2400, -1500) * (1 - leaving), blur: leaving * 12 };
};

export const activeIndex = (camera, count) => {
  for (let i = 0; i < count; i += 1) {
    if (cardState(camera, i).z < PASSED_AT) return i;
  }
  return count - 1;
};

// A scenery layer is drawn at its starting size and grows as the camera closes in on it.
export const layerState = (camera, depth) => {
  if (camera >= depth) return { scale: 1, opacity: 0 };
  const scale = depth / (depth - camera);
  return { scale, opacity: 1 - ramp(scale, 5, 10) };
};
