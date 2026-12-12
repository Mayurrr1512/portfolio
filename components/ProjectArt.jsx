// Simple mock screenshots. Swap for real screenshots: <img src="/shots/tasks.png" alt="" />
const I = 'var(--color-ink)', S = 'var(--color-line)', A = 'var(--color-alt)', C = 'var(--color-card)', W = 'var(--color-soft)';

function Bar() {
  return (
    <>
      <rect width="320" height="180" fill={C} />
      <rect width="320" height="20" fill={A} />
      {[12, 22, 32].map((x) => <circle key={x} cx={x} cy="10" r="3" fill={S} />)}
    </>
  );
}

const arts = {
  site: (
    <>
      <rect x="24" y="44" width="150" height="14" rx="4" fill={I} />
      <rect x="24" y="66" width="110" height="8" rx="4" fill={W} opacity=".5" />
      <rect x="24" y="88" width="64" height="20" rx="5" fill={I} />
      <rect x="214" y="36" width="82" height="100" rx="12" fill={A} stroke={S} />
      <circle cx="255" cy="74" r="18" fill={I} />
      <rect x="24" y="140" width="272" height="30" rx="6" fill={A} />
    </>
  ),
  tasks: (
    <>
      <rect x="0" y="20" width="70" height="160" fill={A} />
      {[44, 36, 40, 30].map((w, i) => <rect key={i} x="12" y={36 + i * 18} width={w} height="7" rx="3" fill={i === 0 ? I : S} />)}
      {[110, 80, 130, 90].map((w, i) => (
        <g key={i}>
          <rect x="88" y={38 + i * 32} width="212" height="24" rx="6" fill={C} stroke={S} />
          <rect x="98" y={45 + i * 32} width="10" height="10" rx="3" fill={i < 2 ? I : 'none'} stroke={I} />
          <rect x="118" y={47 + i * 32} width={w} height="6" rx="3" fill={i < 2 ? S : I} />
        </g>
      ))}
    </>
  ),
  data: (
    <>
      {[20, 117, 214].map((x, i) => (
        <g key={x}>
          <rect x={x} y="34" width="86" height="40" rx="8" fill={A} />
          <rect x={x + 10} y="46" width="40" height="7" rx="3" fill={W} opacity=".5" />
          <rect x={x + 10} y="58" width={[56, 50, 44][i]} height="8" rx="3" fill={I} />
        </g>
      ))}
      <path d="M24 160 L66 140 108 148 150 118 192 126 234 98 296 90 V170 H24Z" fill={I} opacity=".08" />
      <polyline points="24,160 66,140 108,148 150,118 192,126 234,98 296,90" fill="none" stroke={I} strokeWidth="3" strokeLinejoin="round" />
    </>
  ),
  star: (
    <>
      <circle cx="160" cy="100" r="44" fill={A} stroke={S} />
      <path d="M160 74 l8 17 19 3 -14 13 3 19 -16 -9 -16 9 3 -19 -14 -13 19 -3z" fill={I} />
      <rect x="60" y="154" width="200" height="8" rx="4" fill={S} />
    </>
  ),
};

export default function ProjectArt({ name }) {
  return (
    <svg viewBox="0 0 320 180" aria-hidden="true" className="block h-auto w-full rounded-t-[10px] shadow-[0_10px_30px_-14px_rgba(0,0,0,.3)]">
      <Bar />
      {arts[name]}
    </svg>
  );
}
