import { NOTES, PART_NO } from "./quote-data";

function spurPath(cx: number, cy: number, teeth: number, tip: number, root: number) {
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const base = (i / teeth) * Math.PI * 2 - Math.PI / 2;
    const half = Math.PI / teeth;
    const point = (angle: number, radius: number) =>
      `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
    const pts = [
      point(base - half * 0.9, root),
      point(base - half * 0.34, tip),
      point(base + half * 0.34, tip),
      point(base + half * 0.9, root),
    ];
    pts.forEach((pt, idx) => {
      d += `${i === 0 && idx === 0 ? "M" : "L"}${pt}`;
    });
  }
  return `${d}Z`;
}

export function GearDrawing({
  heatOn = false,
}: {
  heatOn?: boolean;
}) {
  const cx = 214;
  const cy = 188;
  const tip = 78;
  const pitch = 72;
  const root = 64;
  const bore = 22;

  return (
    <svg viewBox="0 0 760 500" className="h-auto w-full bg-white" role="img" aria-label="Spur gear drawing SG-20M-32T">
      <rect x="8" y="8" width="744" height="484" fill="none" stroke="#1c1915" strokeWidth="1.5" />
      <rect x="14" y="14" width="732" height="472" fill="none" stroke="#1c1915" strokeWidth="0.6" />

      <text x="28" y="36" fill="#1c1915" fontSize="13" fontFamily="ui-sans-serif, system-ui, sans-serif">
        SPUR GEAR — {PART_NO}
      </text>
      <text x="28" y="54" fill="#5c5348" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
        Scale 1:1 · Third angle · Sheet 1 of 1
      </text>

      <path d={spurPath(cx, cy, 32, tip, root)} fill="#f4f1eb" stroke="#1c1915" strokeWidth="1.15" />
      <circle cx={cx} cy={cy} r={pitch} fill="none" stroke="#8a8176" strokeWidth="0.7" strokeDasharray="3 2" />
      <circle cx={cx} cy={cy} r={bore} fill="#fff" stroke="#1c1915" strokeWidth="1.1" />
      <line x1={cx - 92} y1={cy} x2={cx + 92} y2={cy} stroke="#8a8176" strokeWidth="0.5" />
      <line x1={cx} y1={cy - 92} x2={cx} y2={cy + 92} stroke="#8a8176" strokeWidth="0.5" />

      <line x1={cx + pitch} y1={cy} x2={cx + 118} y2={cy} stroke="#1c1915" strokeWidth="0.6" />
      <text x={cx + 122} y={cy - 4} fill="#1c1915" fontSize="12" fontFamily="ui-sans-serif, system-ui, sans-serif">
        PCD Ø80
      </text>
      <line x1={cx} y1={cy + bore} x2={cx} y2={cy + 108} stroke="#1c1915" strokeWidth="0.6" />
      <text x={cx + 6} y={cy + 122} fill="#1c1915" fontSize="12" fontFamily="ui-sans-serif, system-ui, sans-serif">
        Ø25 H7
      </text>

      {/* Side view */}
      <g transform="translate(430,118)">
        <text x="0" y="-8" fill="#5c5348" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
          SECTION A–A
        </text>
        <rect x="0" y="20" width="36" height="156" fill="#f4f1eb" stroke="#1c1915" strokeWidth="1.1" />
        <line x1="0" y1="42" x2="36" y2="42" stroke="#1c1915" strokeWidth="0.7" strokeDasharray="2 1.5" />
        <line x1="0" y1="154" x2="36" y2="154" stroke="#1c1915" strokeWidth="0.7" strokeDasharray="2 1.5" />
        <line x1="18" y1="8" x2="18" y2="188" stroke="#8a8176" strokeWidth="0.5" />
        <line x1="0" y1="186" x2="0" y2="200" stroke="#1c1915" strokeWidth="0.6" />
        <line x1="36" y1="186" x2="36" y2="200" stroke="#1c1915" strokeWidth="0.6" />
        <line x1="0" y1="200" x2="36" y2="200" stroke="#1c1915" strokeWidth="0.6" />
        <text x="44" y="204" fill="#1c1915" fontSize="12" fontFamily="ui-sans-serif, system-ui, sans-serif">
          20
        </text>
      </g>

      <g>
        {NOTES.map((note, index) => (
          <text
            key={note}
            x="430"
            y={300 + index * 18}
            fill={heatOn && index < 2 ? "#8a4b00" : "#1c1915"}
            fontSize="12"
            fontWeight={heatOn && index < 2 ? 650 : 400}
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            {index + 1}. {note}
          </text>
        ))}
        {heatOn && (
          <rect x="422" y="284" width="310" height="40" fill="none" stroke="#ff9d00" strokeWidth="1.4" />
        )}
      </g>

      <g transform="translate(430,392)">
        <rect x="0" y="0" width="300" height="80" fill="none" stroke="#1c1915" strokeWidth="0.8" />
        <line x1="0" y1="26" x2="300" y2="26" stroke="#1c1915" strokeWidth="0.5" />
        <line x1="150" y1="26" x2="150" y2="80" stroke="#1c1915" strokeWidth="0.5" />
        <text x="8" y="17" fill="#5c5348" fontSize="10" fontFamily="ui-sans-serif, system-ui, sans-serif">
          TITLE
        </text>
        <text x="8" y="48" fill="#1c1915" fontSize="13" fontFamily="ui-sans-serif, system-ui, sans-serif">
          SPUR GEAR
        </text>
        <text x="8" y="68" fill="#1c1915" fontSize="12" fontFamily="ui-sans-serif, system-ui, sans-serif">
          {PART_NO}
        </text>
        <text x="158" y="17" fill="#5c5348" fontSize="10" fontFamily="ui-sans-serif, system-ui, sans-serif">
          MATERIAL / QTY
        </text>
        <text x="158" y="48" fill="#1c1915" fontSize="13" fontFamily="ui-sans-serif, system-ui, sans-serif">
          20MnCr5
        </text>
        <text x="158" y="68" fill="#1c1915" fontSize="12" fontFamily="ui-sans-serif, system-ui, sans-serif">
          QTY 250
        </text>
      </g>
    </svg>
  );
}
