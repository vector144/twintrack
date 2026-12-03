/** Two records that overlap as much as the match score (0-100). */
export default function Venn({ score, size = 120 }: { score: number; size?: number }) {
  const R = 30;
  const d = Math.max(0, 2 * R * (1 - Math.min(100, Math.max(0, score)) / 100));
  const a = 60 - d / 2;
  const b = 60 + d / 2;
  return (
    <svg className="venn" width={size} height={size * 0.7} viewBox="0 0 120 84" role="img" aria-label={`${score}% match`}>
      <g className="disc">
        <circle cx={a} cy={42} r={R} fill="#1b1220" />
        <circle cx={a} cy={42} r={R - 8} fill="none" stroke="#3d3142" strokeWidth={1} />
        <circle cx={a} cy={42} r={R - 15} fill="none" stroke="#3d3142" strokeWidth={1} />
        <circle cx={a} cy={42} r={4} fill="#ff5c39" />
      </g>
      <circle cx={b} cy={42} r={R} fill="#2a3cff" fillOpacity={0.85} />
      <circle cx={b} cy={42} r={4} fill="#ff5c39" />
    </svg>
  );
}
