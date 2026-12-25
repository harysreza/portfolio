// The projects are drawn three times. This keeps the view inside the middle set.
export const loopPosition = (left, setWidth) => {
  if (left < setWidth * 0.95) return left + setWidth;
  return left > setWidth * 1.95 ? left - setWidth : left;
};
