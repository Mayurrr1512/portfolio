// Placeholder figure in a suit, shown until site.photo is set.
export default function Figure() {
  return (
    <svg viewBox="0 0 400 560" className="h-full w-auto" role="img" aria-label="Photo placeholder">
      <defs>
        <linearGradient id="suit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0d0d0d" /><stop offset=".45" stopColor="#2a2a2a" /><stop offset="1" stopColor="#111" />
        </linearGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6f6f6f" /><stop offset=".5" stopColor="#a3a3a3" /><stop offset="1" stopColor="#5e5e5e" />
        </linearGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".78" stopColor="#fff" /><stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="bottom"><rect width="400" height="560" fill="url(#fade)" /></mask>
      </defs>
      <g mask="url(#bottom)">
        {/* shoulders and jacket */}
        <path d="M30 560 C 34 420 70 350 150 322 L 200 340 L 250 322 C 330 350 366 420 370 560 Z" fill="url(#suit)" />
        {/* shirt */}
        <path d="M160 324 L 200 430 L 240 324 L 222 316 L 200 336 L 178 316 Z" fill="#e8e8e8" />
        {/* tie */}
        <path d="M192 340 L 208 340 L 214 356 L 206 450 L 200 462 L 194 450 L 186 356 Z" fill="#1a1a1a" />
        <path d="M192 340 L 208 340 L 204 352 L 196 352 Z" fill="#2d2d2d" />
        {/* lapels */}
        <path d="M150 322 L 178 316 L 200 430 L 168 380 L 180 360 Z" fill="#1c1c1c" />
        <path d="M250 322 L 222 316 L 200 430 L 232 380 L 220 360 Z" fill="#161616" />
        {/* neck */}
        <path d="M172 270 L 228 270 L 226 320 L 200 338 L 174 320 Z" fill="#6a6a6a" />
        {/* head */}
        <ellipse cx="200" cy="208" rx="62" ry="78" fill="url(#skin)" />
        <ellipse cx="139" cy="214" rx="9" ry="18" fill="#6d6d6d" />
        <ellipse cx="261" cy="214" rx="9" ry="18" fill="#5c5c5c" />
        {/* hair */}
        <path d="M136 196 C 128 130 168 112 204 114 C 250 112 276 140 266 196 C 258 168 246 156 230 152 C 214 162 178 162 158 154 C 146 164 140 178 136 196 Z" fill="#141414" />
        {/* light rim */}
        <path d="M150 322 C 90 344 52 400 36 470" stroke="#3a3a3a" strokeWidth="2" fill="none" />
      </g>
    </svg>
  );
}
