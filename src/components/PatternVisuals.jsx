import React from 'react';

/* =========================================================================
   ANIMATED SINGAPORE STUDENT CARTOON CHARACTERS & CRISP SVG PICTURE SETS
   ========================================================================= */

export function PipMascot({ mood = 'happy', size = 64 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="animate-cartoon-bob shrink-0 drop-shadow-[0_6px_14px_rgba(250,204,21,0.45)]"
      aria-label="Pip the Pattern Owl"
    >
      <ellipse cx="50" cy="56" rx="34" ry="34" fill="#8b5cf6" stroke="#fde047" strokeWidth="3" />
      <ellipse cx="50" cy="65" rx="22" ry="20" fill="#fef3c7" />
      <polygon points="22,30 30,14 40,28" fill="#7c3aed" stroke="#fde047" strokeWidth="2" />
      <polygon points="78,30 70,14 60,28" fill="#7c3aed" stroke="#fde047" strokeWidth="2" />
      <circle cx="38" cy="46" r="12" fill="#ffffff" stroke="#facc15" strokeWidth="3" />
      <circle cx="62" cy="46" r="12" fill="#ffffff" stroke="#facc15" strokeWidth="3" />
      <circle cx="39" cy="46" r="5" fill="#0f172a" />
      <circle cx="61" cy="46" r="5" fill="#0f172a" />
      <circle cx="41" cy="44" r="2" fill="#ffffff" />
      <circle cx="63" cy="44" r="2" fill="#ffffff" />
      <polygon points="45,53 55,53 50,61" fill="#fb923c" stroke="#c2410c" strokeWidth="1.5" />
      <path d="M 26 71 Q 50 82 74 71 L 70 80 Q 50 90 30 80 Z" fill="#facc15" />
      <text x="50" y="81" fontSize="11" textAnchor="middle" fill="#7c2d12" fontWeight="900">
        {mood === 'think' ? '?' : '★'}
      </text>
      <ellipse cx="17" cy="58" rx="7" ry="15" fill="#6d28d9" transform="rotate(15 17 58)" />
      <ellipse cx="83" cy="58" rx="7" ry="15" fill="#6d28d9" transform="rotate(-15 83 58)" />
    </svg>
  );
}

export function SingaporeStudentBadge({ character = 'kai', size = 62 }) {
  const isKai = character === 'kai';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="animate-cartoon-bob shrink-0 drop-shadow-[0_6px_14px_rgba(56,189,248,0.45)]"
      aria-label={isKai ? 'Kai, Grade 1 Singapore student' : 'Mei, Grade 1 Singapore student'}
    >
      <circle cx="50" cy="50" r="46" fill={isKai ? '#1e3a8a' : '#701a75'} stroke="#facc15" strokeWidth="3.5" />
      <path d="M 22 92 Q 25 68 50 68 Q 75 68 78 92 Z" fill="#ffffff" />
      {!isKai && <path d="M 33 70 L 67 70 L 73 92 L 27 92 Z" fill="#1d4ed8" />}
      {isKai && <rect x="33" y="76" width="34" height="16" rx="4" fill="#1d4ed8" />}
      <circle cx="60" cy="77" r="4" fill="#facc15" />
      {!isKai && (
        <>
          <circle cx="29" cy="48" r="10" fill="#1e1b4b" />
          <circle cx="71" cy="48" r="10" fill="#1e1b4b" />
        </>
      )}
      <circle cx="50" cy="45" r="20" fill="#fed7aa" />
      {isKai ? (
        <path d="M 30 42 Q 35 20 52 22 Q 68 20 70 42 Q 58 31 45 34 Q 35 32 30 42 Z" fill="#1e1b4b" />
      ) : (
        <>
          <path d="M 29 44 Q 33 21 50 22 Q 68 21 71 44 Q 58 32 42 35 Z" fill="#1e1b4b" />
          <circle cx="66" cy="30" r="4.5" fill="#f43f5e" />
        </>
      )}
      <circle cx="43" cy="46" r="2.8" fill="#0f172a" />
      <circle cx="57" cy="46" r="2.8" fill="#0f172a" />
      <circle cx="38" cy="52" r="3.2" fill="#fda4af" opacity="0.7" />
      <circle cx="62" cy="52" r="3.2" fill="#fda4af" opacity="0.7" />
      <path d="M 43 53 Q 50 60 57 53" fill="none" stroke="#9a3412" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Crisp custom SVG picture clusters for Grade 1 visual counting & item selection!
 * Supports: 'balloon' | 'strawberry' | 'star' | 'diamond' | 'car' | 'bowl' | 'hand'
 */
export function PictureClusterSVG({ kind = 'balloon', count = 1, size = 76 }) {
  const safeCount = Math.max(1, Math.min(10, Number(count) || 1));

  if (kind === 'star' || kind === 'diamond') {
    return (
      <svg width={size} height={size * 0.72} viewBox="0 0 100 72" aria-label={kind}>
        {kind === 'star' ? (
          <g>
            <polygon
              points="50,6 61,27 84,30 67,46 71,68 50,57 29,68 33,46 16,30 39,27"
              fill="#ffd54f"
              stroke="#f59e0b"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="43" cy="36" r="2.5" fill="#0f172a" />
            <circle cx="57" cy="36" r="2.5" fill="#0f172a" />
            <path d="M 45 43 Q 50 47 55 43" fill="none" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <polygon
              points="50,6 84,36 50,66 16,36"
              fill="#00e5ff"
              stroke="#0284c7"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <polygon points="50,14 72,36 50,58 28,36" fill="#67e8f9" opacity="0.55" />
          </g>
        )}
      </svg>
    );
  }

  if (kind === 'circle') {
    return (
      <svg width={size} height={size * 0.72} viewBox="0 0 100 72" aria-label="circle">
        <circle cx="50" cy="36" r="26" fill="#ff4081" stroke="#fbcfe8" strokeWidth="3" />
        <circle cx="42" cy="27" r="6" fill="#ffffff" opacity="0.45" />
      </svg>
    );
  }

  const cols = safeCount <= 3 ? safeCount : safeCount <= 6 ? 3 : 4;
  const rows = Math.ceil(safeCount / cols);
  const w = 120;
  const h = 76;
  const cellW = w / cols;
  const cellH = h / rows;

  const items = Array.from({ length: safeCount }, (_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = cellW * col + cellW / 2;
    const cy = cellH * row + cellH / 2;
    return { cx, cy, i };
  });

  const palette = ['#ff4081', '#00e5ff', '#ffd54f', '#00e676', '#c084fc'];

  return (
    <svg width={size} height={size * 0.65} viewBox={`0 0 ${w} ${h}`} aria-label={`${safeCount} ${kind}`}>
      {items.map(({ cx, cy, i }) => {
        if (kind === 'balloon') {
          const fill = palette[i % palette.length];
          return (
            <g key={i} transform={`translate(${cx}, ${cy})`}>
              <path d="M 0 10 Q -3 18 2 24" fill="none" stroke="#e2e8f0" strokeWidth="1.5" />
              <ellipse cx="0" cy="-2" rx="10" ry="12" fill={fill} stroke="#ffffff" strokeWidth="1.5" />
              <ellipse cx="-3" cy="-6" rx="2.5" ry="4" fill="#ffffff" opacity="0.45" />
            </g>
          );
        }

        if (kind === 'strawberry') {
          return (
            <g key={i} transform={`translate(${cx}, ${cy})`}>
              <path d="M -8 -4 C -10 -10, 10 -10, 8 -4 C 9 6, 3 13, 0 13 C -3 13, -9 6, -8 -4 Z" fill="#f43f5e" stroke="#fecdd3" strokeWidth="1.2" />
              <path d="M -6 -7 L 0 -12 L 6 -7 L 0 -4 Z" fill="#22c55e" />
              <circle cx="-3" cy="1" r="1" fill="#fde047" />
              <circle cx="3" cy="2" r="1" fill="#fde047" />
              <circle cx="0" cy="6" r="1" fill="#fde047" />
            </g>
          );
        }

        if (kind === 'car') {
          const fill = palette[i % palette.length];
          return (
            <g key={i} transform={`translate(${cx}, ${cy})`}>
              <rect x="-12" y="-3" width="24" height="10" rx="3" fill={fill} stroke="#ffffff" strokeWidth="1.2" />
              <path d="M -7 -3 L -4 -9 L 5 -9 L 8 -3 Z" fill="#bae6fd" />
              <circle cx="-7" cy="8" r="3.2" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1" />
              <circle cx="7" cy="8" r="3.2" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1" />
            </g>
          );
        }

        // Default: glowing star blocks / five-dots
        return (
          <g key={i} transform={`translate(${cx}, ${cy})`}>
            <rect x="-9" y="-9" width="18" height="18" rx="4" fill="#ffd54f" stroke="#f59e0b" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="3" fill="#0a0a2e" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Aligned Tile-and-Arc Number Sequence Visual.
 * Places each curved jump arrow directly between adjacent tiles so arrows never drift!
 */
export function NumberHopDiagram({
  sequence = [2, 4, 6, 8],
  missingIndex = -1,
  ruleLabel = '',
  showDots = false,
  dotKind = 'star',
  highlightRule = false,
  activeHopIndex = -1
}) {
  const tileColors = [
    'from-purple-500/35 to-indigo-600/35 border-purple-300/60',
    'from-sky-500/35 to-blue-600/35 border-sky-300/60',
    'from-emerald-500/35 to-teal-600/35 border-emerald-300/60',
    'from-amber-500/35 to-orange-600/35 border-amber-300/60',
    'from-pink-500/35 to-rose-600/35 border-pink-300/60'
  ];

  return (
    <div className="w-full flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 select-none">
      {sequence.map((val, idx) => {
        const isMissing = idx === missingIndex || val === '?' || val === null;
        const colorCls = tileColors[idx % tileColors.length];
        const isHopTarget = idx === activeHopIndex;
        const showConnector = idx < sequence.length - 1 && Boolean(ruleLabel);

        return (
          <React.Fragment key={idx}>
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl border-2 flex items-center justify-center font-display text-xl sm:text-3xl shadow-xl transition-all duration-300 ${
                  isMissing
                    ? 'bg-gradient-to-b from-[#ffd54f] to-[#ff9800] text-[#0a0a2e] border-white animate-pulse shadow-[0_0_20px_rgba(255,193,7,0.7)]'
                    : isHopTarget
                    ? 'bg-[#00e5ff] text-[#0a0a2e] border-white scale-110 shadow-[0_0_22px_rgba(0,229,255,0.85)]'
                    : `bg-gradient-to-b ${colorCls} text-white`
                }`}
              >
                {isMissing ? '?' : val}
              </div>

              {showDots && !isMissing && typeof val === 'number' && val > 0 && val <= 10 && (
                <div className="bg-black/25 px-1.5 py-0.5 rounded-lg border border-white/10">
                  <PictureClusterSVG kind={dotKind} count={val} size={52} />
                </div>
              )}
            </div>

            {showConnector && (
              <div className="flex flex-col items-center justify-center -mt-2 px-0.5 shrink-0">
                <span
                  className={`px-2 py-0.5 rounded-full font-display text-[10px] sm:text-xs border shadow ${
                    highlightRule || activeHopIndex === idx + 1
                      ? 'bg-[#ffd54f] text-[#0a0a2e] border-white'
                      : 'bg-[#1f1147] text-[#ffd54f] border-amber-400/50'
                  }`}
                >
                  {ruleLabel}
                </span>
                <svg width="36" height="16" viewBox="0 0 36 16" className="overflow-visible">
                  <path
                    d="M 2 14 Q 18 -1 32 12"
                    fill="none"
                    stroke={activeHopIndex === idx + 1 ? '#00e5ff' : '#ffd54f'}
                    strokeWidth="2.5"
                    strokeDasharray="3 2"
                  />
                  <polygon
                    points="30,7 35,13 28,14"
                    fill={activeHopIndex === idx + 1 ? '#00e5ff' : '#ffd54f'}
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
