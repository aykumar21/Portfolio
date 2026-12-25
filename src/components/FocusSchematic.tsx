/** Small line drawings for each focus area, keyed by `focusAreas[].icon`. */

const CYAN = "var(--color-signal-cyan)";
const AMBER = "var(--color-signal-amber)";
const DIM = "var(--color-industrial-500)";

function Drone() {
  const rotors = [
    [62, 30],
    [138, 30],
    [62, 90],
    [138, 90],
  ];
  return (
    <>
      <path d="M8 108 C 40 70, 60 112, 100 60 S 170 20, 194 14" stroke={AMBER} strokeDasharray="3 5" className="schematic-dash" />
      <path d="M62 30 L138 90 M138 30 L62 90" stroke={DIM} strokeWidth="2" />
      <rect x="86" y="46" width="28" height="28" rx="6" fill="var(--color-industrial-900)" stroke={CYAN} strokeWidth="1.5" />
      <circle cx="100" cy="60" r="4" fill={AMBER} />
      {rotors.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="17" stroke={CYAN} strokeOpacity="0.45" />
          <path d={`M${x - 14} ${y} H${x + 14}`} stroke={CYAN} strokeWidth="2" className="schematic-spin" />
        </g>
      ))}
    </>
  );
}

function Vision() {
  return (
    <>
      <path d="M10 96 L52 58 L80 82 L118 40 L190 96" stroke={DIM} strokeWidth="1.5" />
      <path d="M10 106 H190" stroke={DIM} strokeDasharray="2 6" />
      <rect x="94" y="24" width="50" height="44" stroke={AMBER} strokeWidth="1.5" className="schematic-lock" />
      <path d="M119 40 V52 M113 46 H125" stroke={AMBER} />
      <rect x="34" y="50" width="34" height="28" stroke={CYAN} strokeWidth="1.5" />
      <path d="M12 26 V12 H26 M174 12 H188 V26" stroke={CYAN} strokeOpacity="0.7" />
      <path d="M10 14 H190" stroke={CYAN} strokeOpacity="0.8" className="schematic-sweep" />
    </>
  );
}

function BatteryPack() {
  const cells = [44, 60, 38, 54, 48];
  return (
    <>
      <rect x="22" y="22" width="148" height="78" rx="8" stroke={CYAN} strokeWidth="1.5" />
      <path d="M170 48 H180 V74 H170" stroke={CYAN} strokeWidth="1.5" />
      {cells.map((h, i) => (
        <g key={i}>
          <rect x={34 + i * 26} y="30" width="18" height="62" rx="2" stroke={DIM} />
          <rect
            x={34 + i * 26}
            y={92 - h}
            width="18"
            height={h}
            rx="2"
            fill={i % 2 ? AMBER : CYAN}
            fillOpacity="0.55"
            className="schematic-cell"
            style={{ animationDelay: `${i * -0.7}s` }}
          />
        </g>
      ))}
    </>
  );
}

function Analytics() {
  return (
    <>
      <path d="M18 14 V102 H190" stroke={DIM} strokeWidth="1.5" />
      <path d="M18 80 H190 M18 58 H190 M18 36 H190" stroke={DIM} strokeOpacity="0.45" strokeDasharray="2 6" />
      <path d="M18 78 L44 66 L68 72 L94 48 L120 54 L146 32 L186 24" stroke={CYAN} strokeWidth="2" />
      <path d="M94 48 L120 88 L146 32" stroke={AMBER} strokeWidth="1.5" strokeDasharray="3 4" className="schematic-dash" />
      <circle cx="120" cy="88" r="5" stroke={AMBER} strokeWidth="1.5" fill="var(--color-industrial-900)" />
    </>
  );
}

const drawings: Record<string, () => React.ReactNode> = {
  drone: Drone,
  cpu: Vision,
  battery: BatteryPack,
  chart: Analytics,
};

export function FocusSchematic({ name }: { name: string }) {
  const Drawing = drawings[name];
  if (!Drawing) return null;
  return (
    <svg viewBox="0 0 200 120" fill="none" aria-hidden className="h-auto w-full max-w-60">
      <Drawing />
    </svg>
  );
}
