import type { Project } from "@/data/types";

/**
 * Generated SVG cover artwork for a project — zero image requests,
 * crisp at any size. Swap for real screenshots via next/image when available.
 */
export function ProjectArt({ project, className = "" }: { project: Project; className?: string }) {
  const [a, b] = project.palette;
  const id = project.slug;

  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-glow`} cx="70%" cy="30%" r="80%">
          <stop offset="0%" stopColor={a} stopOpacity="0.55" />
          <stop offset="55%" stopColor={b} stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0c101c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-line`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="#0c101c" />
      <rect width="400" height="260" fill={`url(#${id}-glow)`} />
      <g fill="none" stroke={`url(#${id}-line)`} strokeWidth="1.2">
        {project.motif === "rings" &&
          [30, 55, 80, 105, 130].map((r, i) => (
            <ellipse key={r} cx="260" cy="130" rx={r * 1.25} ry={r * 0.55} opacity={1 - i * 0.16} transform={`rotate(${-18 + i * 6} 260 130)`} />
          ))}
        {project.motif === "grid" &&
          Array.from({ length: 9 }).map((_, i) => (
            <g key={i} opacity={0.25 + (i % 3) * 0.25}>
              <line x1={170 + i * 28} y1="20" x2={110 + i * 34} y2="250" />
              <line x1="120" y1={40 + i * 24} x2="390" y2={30 + i * 26} />
            </g>
          ))}
        {project.motif === "waves" &&
          Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              d={`M0 ${120 + i * 14} C 80 ${80 + i * 14}, 160 ${170 + i * 10}, 240 ${120 + i * 12} S 360 ${90 + i * 16}, 400 ${120 + i * 12}`}
              opacity={1 - i * 0.11}
            />
          ))}
        {project.motif === "bars" &&
          [60, 110, 85, 150, 120, 175, 140, 195].map((h, i) => (
            <rect key={i} x={150 + i * 28} y={230 - h} width="14" height={h} rx="3" opacity={0.4 + i * 0.075} />
          ))}
        {project.motif === "orbs" &&
          [
            [270, 110, 60],
            [190, 170, 34],
            [330, 190, 22],
            [220, 70, 14],
          ].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} opacity={1 - i * 0.18} />)}
        {project.motif === "prism" &&
          [0, 1, 2, 3, 4].map((i) => (
            <polygon
              key={i}
              points={`${260} ${40 + i * 8}, ${340 - i * 6} ${200 - i * 4}, ${180 + i * 6} ${200 - i * 4}`}
              opacity={1 - i * 0.17}
            />
          ))}
      </g>
    </svg>
  );
}
