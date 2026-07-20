import type { ReactNode } from "react";

type Kind = "auth" | "calculator" | "attendance" | "portfolio" | "generic";

/**
 * Generated SVG illustrations for non-deployed projects.
 * Uses semantic tokens (primary/accent) so it adapts to light & dark mode.
 */
export function ProjectIllustration({ kind, title }: { kind: Kind; title: string }) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 100% at 10% 0%, oklch(0.78 0.14 82 / 0.25), transparent 55%), radial-gradient(120% 100% at 100% 100%, oklch(0.60 0.10 260 / 0.28), transparent 55%), var(--color-secondary)",
        }}
      />
      <svg
        viewBox="0 0 400 250"
        className="relative w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${kind}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.24 0.06 260)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="oklch(0.78 0.14 82)" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Soft grid */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`v${i}`}
            x1={i * 50}
            y1="0"
            x2={i * 50}
            y2="250"
            stroke="oklch(0.24 0.06 260)"
            strokeOpacity="0.06"
          />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1="0"
            y1={i * 50}
            x2="400"
            y2={i * 50}
            stroke="oklch(0.24 0.06 260)"
            strokeOpacity="0.06"
          />
        ))}

        {kind === "auth" && <AuthArt id={kind} />}
        {kind === "calculator" && <CalcArt id={kind} />}
        {kind === "attendance" && <AttendanceArt id={kind} />}
        {kind === "portfolio" && <PortfolioArt id={kind} />}
        {kind === "generic" && <GenericArt id={kind} />}
      </svg>

      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-semibold text-primary/70">
        <span>Concept illustration</span>
        <span className="truncate max-w-[55%] text-right">{title}</span>
      </div>
    </div>
  );
}

function AuthArt({ id }: { id: string }) {
  return (
    <g>
      <rect x="110" y="55" width="180" height="140" rx="14" fill="var(--color-card)" stroke={`url(#grad-${id})`} strokeWidth="1.5" />
      <circle cx="200" cy="90" r="16" fill={`url(#grad-${id})`} />
      <path d="M184 110 q16 -18 32 0" stroke={`url(#grad-${id})`} strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="130" y="130" width="140" height="12" rx="6" fill="oklch(0.24 0.06 260 / 0.1)" />
      <rect x="130" y="150" width="140" height="12" rx="6" fill="oklch(0.24 0.06 260 / 0.1)" />
      <rect x="130" y="172" width="70" height="14" rx="7" fill={`url(#grad-${id})`} />
    </g>
  );
}

function CalcArt({ id }: { id: string }) {
  return (
    <g>
      <rect x="130" y="40" width="140" height="170" rx="14" fill="var(--color-card)" stroke={`url(#grad-${id})`} strokeWidth="1.5" />
      <rect x="142" y="52" width="116" height="30" rx="6" fill="oklch(0.24 0.06 260 / 0.08)" />
      <text x="250" y="74" textAnchor="end" fontSize="18" fontWeight="700" fill="oklch(0.24 0.06 260)">
        42 × 7
      </text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect
            key={`${r}${c}`}
            x={142 + c * 30}
            y={92 + r * 28}
            width="24"
            height="22"
            rx="4"
            fill={c === 3 ? `url(#grad-${id})` : "oklch(0.24 0.06 260 / 0.08)"}
          />
        )),
      )}
    </g>
  );
}

function AttendanceArt({ id }: { id: string }) {
  return (
    <g>
      <rect x="60" y="45" width="280" height="160" rx="14" fill="var(--color-card)" stroke={`url(#grad-${id})`} strokeWidth="1.5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="80" y={70 + i * 24} width="12" height="12" rx="3" fill={i % 2 === 0 ? `url(#grad-${id})` : "oklch(0.24 0.06 260 / 0.15)"} />
          <rect x="105" y={72 + i * 24} width={140 - i * 12} height="8" rx="4" fill="oklch(0.24 0.06 260 / 0.1)" />
          <rect x="260" y={72 + i * 24} width="55" height="8" rx="4" fill="oklch(0.78 0.14 82 / 0.5)" />
        </g>
      ))}
    </g>
  );
}

function PortfolioArt({ id }: { id: string }) {
  return (
    <g>
      <rect x="70" y="40" width="260" height="170" rx="14" fill="var(--color-card)" stroke={`url(#grad-${id})`} strokeWidth="1.5" />
      <circle cx="120" cy="90" r="26" fill={`url(#grad-${id})`} />
      <rect x="160" y="72" width="130" height="14" rx="7" fill="oklch(0.24 0.06 260 / 0.15)" />
      <rect x="160" y="92" width="90" height="10" rx="5" fill="oklch(0.24 0.06 260 / 0.08)" />
      <rect x="90" y="140" width="220" height="10" rx="5" fill="oklch(0.24 0.06 260 / 0.08)" />
      <rect x="90" y="158" width="180" height="10" rx="5" fill="oklch(0.24 0.06 260 / 0.08)" />
      <rect x="90" y="180" width="70" height="16" rx="8" fill={`url(#grad-${id})`} />
    </g>
  );
}

function GenericArt({ id }: { id: string }) {
  return (
    <g>
      <circle cx="200" cy="125" r="70" fill={`url(#grad-${id})`} opacity="0.15" />
      <circle cx="200" cy="125" r="45" fill={`url(#grad-${id})`} opacity="0.35" />
      <circle cx="200" cy="125" r="20" fill={`url(#grad-${id})`} />
    </g>
  );
}

export function IllustrationBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-background/85 backdrop-blur px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary border border-border">
      {children}
    </span>
  );
}
