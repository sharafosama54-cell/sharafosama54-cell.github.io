import type { ReactElement } from 'react';
import type { ArtVariant } from '../../content';
import { seeded } from '../../lib/utils';
import { useLang } from '../../i18n/LangContext';

interface ProjectArtProps {
  variant: ArtVariant;
  seed: string;
  title: string;
  className?: string;
}

/**
 * Generated, on-brand preview artwork used when a project has no cover image.
 * Deterministic per project (seeded by slug), theme-aware via CSS variables.
 */
export function ProjectArt({ variant, seed, title, className }: ProjectArtProps) {
  const { t } = useLang();
  const rand = seeded(seed);
  const W = 800;
  const H = 600;
  const draw = renderers[variant];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${t.work.preview} ${title}`}
      className={className}
    >
      <rect width={W} height={H} className="fill-surface" />
      <g className="stroke-fg/[0.06]" strokeWidth={1}>
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={(i + 1) * 80} y1={0} x2={(i + 1) * 80} y2={H} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={(i + 1) * 75} x2={W} y2={(i + 1) * 75} />
        ))}
      </g>
      {draw(rand, W, H, title)}
    </svg>
  );
}

type Renderer = (rand: () => number, W: number, H: number, title: string) => ReactElement;

const renderers: Record<ArtVariant, Renderer> = {
  helix: (rand, W, H) => {
    const n = 46;
    const amp = 120 + rand() * 30;
    const off = rand() * Math.PI;
    return (
      <g transform={`rotate(-14 ${W / 2} ${H / 2})`}>
        {Array.from({ length: n }, (_, i) => {
          const x = -40 + (i / (n - 1)) * (W + 80);
          const p = i * 0.32 + off;
          const y1 = H / 2 + Math.sin(p) * amp;
          const y2 = H / 2 - Math.sin(p) * amp;
          const z = Math.cos(p);
          return (
            <g key={i}>
              {i % 2 === 0 && <line x1={x} y1={y1} x2={x} y2={y2} className="stroke-fg/15" />}
              <circle cx={x} cy={y1} r={2.5 + (z + 1) * 3} className={i % 11 === 4 ? 'fill-accent' : 'fill-fg/70'} />
              <circle cx={x} cy={y2} r={2.5 + (1 - z) * 3} className="fill-fg/35" />
            </g>
          );
        })}
      </g>
    );
  },

  grid: (rand) => {
    const cells: ReactElement[] = [];
    const size = 56;
    const gap = 10;
    const cols = 10;
    const rows = 7;
    const ox = (800 - (cols * size + (cols - 1) * gap)) / 2;
    const oy = (600 - (rows * size + (rows - 1) * gap)) / 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = rand();
        const x = ox + c * (size + gap);
        const y = oy + r * (size + gap);
        const cls =
          v > 0.93 ? 'fill-accent' : v > 0.62 ? 'fill-fg/80' : v > 0.35 ? 'fill-fg/15' : 'fill-none stroke-fg/20';
        cells.push(
          v > 0.62 && v <= 0.93 && rand() > 0.5 ? (
            <circle key={`${r}-${c}`} cx={x + size / 2} cy={y + size / 2} r={size / 2} className={cls} />
          ) : (
            <rect key={`${r}-${c}`} x={x} y={y} width={size} height={size} className={cls} />
          ),
        );
      }
    }
    return <g>{cells}</g>;
  },

  orbit: (rand, W, H) => {
    const cx = W * 0.58;
    const cy = H * 0.5;
    return (
      <g>
        {Array.from({ length: 7 }, (_, i) => {
          const r = 40 + i * 42;
          const a = rand() * Math.PI * 2;
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} className="fill-none stroke-fg/20" strokeDasharray={i % 2 ? '2 6' : undefined} />
              <circle
                cx={cx + Math.cos(a) * r}
                cy={cy + Math.sin(a) * r}
                r={i === 4 ? 9 : 4 + rand() * 3}
                className={i === 4 ? 'fill-accent' : 'fill-fg/80'}
              />
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={14} className="fill-fg" />
      </g>
    );
  },

  wave: (rand, W, H) => {
    const lines = 22;
    return (
      <g fill="none">
        {Array.from({ length: lines }, (_, i) => {
          const y0 = 90 + i * ((H - 180) / lines);
          const amp = 10 + rand() * 40 * Math.sin((i / lines) * Math.PI);
          const f = 0.008 + rand() * 0.004;
          const ph = rand() * 6;
          let d = `M 0 ${y0}`;
          for (let x = 0; x <= W; x += 16) d += ` L ${x} ${(y0 + Math.sin(x * f + ph) * amp).toFixed(1)}`;
          return <path key={i} d={d} className={i === 13 ? 'stroke-accent' : 'stroke-fg/35'} strokeWidth={i === 13 ? 2 : 1} />;
        })}
      </g>
    );
  },

  cells: (rand, W, H) => {
    const items = Array.from({ length: 34 }, () => {
      const a = rand() * Math.PI * 2;
      const d = Math.pow(rand(), 0.7) * 230;
      return { x: W / 2 + Math.cos(a) * d * 1.3, y: H / 2 + Math.sin(a) * d, r: 10 + rand() * 38 };
    });
    return (
      <g>
        {items.map((c, i) => (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r={c.r} className={i === 5 ? 'fill-accent/90' : 'fill-fg/[0.07] stroke-fg/40'} />
            <circle cx={c.x + c.r * 0.2} cy={c.y - c.r * 0.15} r={Math.max(2, c.r * 0.18)} className="fill-fg/60" />
          </g>
        ))}
      </g>
    );
  },

  type: (_rand, W, H, title) => {
    const letter = title.trim().charAt(0).toUpperCase();
    return (
      <g>
        <text
          x={W / 2}
          y={H / 2}
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-fg font-display"
          fontSize={520}
          fontWeight={500}
          letterSpacing={-20}
        >
          {letter}
        </text>
        <line x1={0} y1={H * 0.72} x2={W} y2={H * 0.72} className="stroke-accent" strokeWidth={2} />
        <circle cx={W * 0.78} cy={H * 0.24} r={12} className="fill-accent" />
      </g>
    );
  },
};
