import { RIDGE_WIDTH } from './ridgePath';

export const Sky = () => <div className="dawn-sky absolute inset-0" />;

export const Sun = () => <div className="sun absolute left-1/2 top-1/2 size-[20svh] -translate-1/2 rounded-full" />;

export const Ridge = ({ path, className, viewHeight = 450 }) => (
  <svg
    viewBox={`0 0 ${RIDGE_WIDTH} ${viewHeight}`} preserveAspectRatio="xMidYMin slice" aria-hidden="true"
    className={`absolute inset-x-0 w-full ${className}`}
  >
    <path d={path} fill="currentColor" />
  </svg>
);
