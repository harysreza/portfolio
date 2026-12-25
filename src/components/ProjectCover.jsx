const INK = '#0b1120';
const PALE = '#eef1f8';
const APRICOT = '#ff9e6d';
const DUSK = '#35508a';
const ROSE = '#8c4a52';

const contour = (radius) =>
  `${Array.from({ length: 73 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const r = radius * (1 + 0.16 * Math.sin(a * 3 + 0.6) + 0.08 * Math.cos(a * 5 + radius / 60));
    return `${i ? 'L' : 'M'}${(250 + r * 1.25 * Math.cos(a)).toFixed(1)} ${(260 + r * Math.sin(a)).toFixed(1)}`;
  }).join('')}Z`;

const RadioCover = () => (
  <>
    <rect width="640" height="480" fill={ROSE} />
    {[40, 75, 110, 150, 195, 245, 300, 360].map((r) => (
      <path key={r} d={contour(r)} fill="none" stroke={PALE} strokeOpacity="0.35" strokeWidth="1.5" />
    ))}
    {[50, 100, 150, 200].map((r, i) => (
      <circle key={r} cx="420" cy="180" r={r} fill={APRICOT} fillOpacity={0.24 - i * 0.04} stroke={APRICOT} strokeWidth="2" />
    ))}
    <path d="M420 180 L404 236 H436 Z" fill={PALE} />
    <circle cx="420" cy="176" r="10" fill={PALE} />
  </>
);

const RACK_WIDTHS = [
  [90, 50, 120, 70, 110],
  [60, 130, 60, 90, 100],
  [120, 70, 90, 110, 50],
  [70, 100, 60, 130, 80],
];

const AssetCover = () => (
  <>
    <rect width="640" height="480" fill={APRICOT} />
    {RACK_WIDTHS.map((widths, row) => {
      const y = 52 + row * 100;
      return (
        <g key={y}>
          {widths.map((width, col) => {
            const x = 56 + widths.slice(0, col).reduce((sum, w) => sum + w + 22, 0);
            const height = 46 + ((row * 3 + col * 5) % 4) * 9;
            const tracked = row === 1 && col === 1;
            return (
              <rect
                key={x} x={x} y={y + 74 - height} width={width} height={height}
                fill={tracked ? PALE : INK} fillOpacity={tracked || (row + col) % 3 ? 1 : 0.35}
              />
            );
          })}
          <rect x="40" y={y + 74} width="560" height="6" fill={INK} />
        </g>
      );
    })}
  </>
);

const FleetCover = () => (
  <>
    <rect width="640" height="480" fill={DUSK} />
    <g stroke={PALE} strokeOpacity="0.22" strokeWidth="10" fill="none">
      <path d="M-10 90H650M-10 210H650M-10 330H650M110-10V490M270-10V490M430-10V490M570-10V490" />
      <path d="M-10 440L650 40" />
    </g>
    <path d="M110 400V330H270V210H430V90H570" fill="none" stroke={APRICOT} strokeWidth="12" strokeLinejoin="round" />
    <circle cx="110" cy="400" r="14" fill={PALE} />
    <path d="M592 90L556 72V108Z" fill={PALE} />
    <path d="M270 262L252 296H288Z" fill={PALE} />
    <rect x="40" y="440" width="560" height="4" fill={PALE} fillOpacity="0.5" />
    <rect x="40" y="440" width="380" height="4" fill={PALE} />
    <circle cx="420" cy="442" r="10" fill={PALE} />
  </>
);

const LearningCover = () => (
  <>
    <rect width="640" height="480" fill={PALE} />
    <rect x="40" y="60" width="370" height="280" fill={INK} />
    <path d="M190 140V260L290 200Z" fill={APRICOT} />
    <rect x="40" y="370" width="370" height="8" fill={DUSK} fillOpacity="0.3" />
    <rect x="40" y="370" width="230" height="8" fill={DUSK} />
    <circle cx="270" cy="374" r="13" fill={DUSK} />
    {[60, 134, 208, 282, 356].map((y, i) => (
      <g key={y}>
        <rect x="440" y={y} width="160" height="58" fill={i === 2 ? APRICOT : DUSK} fillOpacity={i > 2 ? 0.3 : 1} />
        <rect x="456" y={y + 25} width={[100, 76, 112, 88, 64][i]} height="8" fill={i < 2 ? PALE : INK} />
      </g>
    ))}
  </>
);

const ReadinessCover = () => (
  <>
    <rect width="640" height="480" fill={ROSE} />
    <rect x="50" y="50" width="250" height="380" fill={PALE} />
    {[1, 0, 1, 2, 0].map((answer, row) => (
      <g key={row}>
        <rect x="76" y={78 + row * 70} width={[150, 190, 130, 170, 110][row]} height="8" fill={INK} />
        {[0, 1, 2].map((option) => (
          <circle
            key={option} cx={90 + option * 46} cy={112 + row * 70} r="13"
            fill={option === answer ? APRICOT : PALE} stroke={INK} strokeWidth="3"
          />
        ))}
      </g>
    ))}
    {[250, 310, 180, 280].map((height, i) => (
      <rect key={height} x={345 + i * 65} y={430 - height} width="45" height={height} fill={i === 2 ? APRICOT : PALE} />
    ))}
    <path d="M330 200H600" stroke={INK} strokeWidth="4" strokeDasharray="12 8" />
  </>
);

const COVERS = {
  'radio-coverage': RadioCover,
  'asset-management': AssetCover,
  'fleet-management': FleetCover,
  'online-learning': LearningCover,
  'school-readiness': ReadinessCover,
};

const ProjectCover = ({ id }) => {
  const Art = COVERS[id];
  return (
    <svg viewBox="0 0 640 480" width="640" height="480" className="block h-auto w-full" aria-hidden="true">
      <Art />
    </svg>
  );
};

export default ProjectCover;
