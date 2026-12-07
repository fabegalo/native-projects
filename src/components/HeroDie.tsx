import type { CSSProperties } from 'react';
import { projects } from '../data/projects';

/**
 * Hero artwork: an abstract eight-core die (three narrow cores, two wide ones,
 * then three narrow ones). Each core carries the instruction-set family of one project. It is an illustration, not a diagram
 * of any real chip, and is hidden from assistive technology.
 */
const cells: Record<string, { x: number; y: number; w: number }> = {
  'x360-native': { x: 34, y: 34, w: 104 },
  'ps2-native': { x: 148, y: 34, w: 104 },
  'megadrive-native': { x: 262, y: 34, w: 104 },
  'xone-native': { x: 34, y: 150, w: 159 },
  'ps3-native': { x: 207, y: 150, w: 159 },
  'snes-native': { x: 34, y: 266, w: 104 },
  'psp-native': { x: 148, y: 266, w: 104 },
  'psvita-native': { x: 262, y: 266, w: 104 },
};
const H = 100;
const pins = Array.from({ length: 14 }, (_, i) => 41 + i * 24.5);

export function HeroDie({ caption }: { caption: string }) {
  return (
    <figure className="die">
      <svg viewBox="0 0 400 400" className="die__svg" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="die-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#161c26" />
            <stop offset="1" stopColor="#080b10" />
          </linearGradient>
          <pattern id="die-fine" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M6 0H0V6" fill="none" stroke="rgba(255,255,255,.045)" strokeWidth=".6" />
          </pattern>
        </defs>
        <g className="die__pins">
          {pins.map((p) => (
            <g key={p}>
              <rect x={p - 3} y="2" width="6" height="16" rx="1.5" />
              <rect x={p - 3} y="382" width="6" height="16" rx="1.5" />
              <rect x="2" y={p - 3} width="16" height="6" rx="1.5" />
              <rect x="382" y={p - 3} width="16" height="6" rx="1.5" />
            </g>
          ))}
        </g>
        <rect x="18" y="18" width="364" height="364" rx="22" fill="url(#die-body)" stroke="rgba(255,255,255,.12)" />
        <rect x="18" y="18" width="364" height="364" rx="22" fill="url(#die-fine)" />
        <g className="die__bus">
          <path d="M30 142H370M30 258H370M143 30V142M257 30V142M200 142V258M143 258V370M257 258V370" />
          <rect x="174" y="133" width="52" height="18" rx="9" />
        </g>
        {projects.map((p, i) => {
          const c = cells[p.slug];
          if (!c) return null;
          const narrow = c.w < 140;
          const pad = narrow ? 13 : 22;
          const count = Math.floor((c.w - pad * 2 + 8) / 24);
          const style = { '--accent': p.accent, '--delay': `${i * 0.9}s` } as CSSProperties;
          return (
            <g key={p.slug} className={`die__core${narrow ? ' die__core--narrow' : ''}`} style={style}>
              <rect x={c.x} y={c.y} width={c.w} height={H} rx="14" className="die__core-body" />
              <rect x={c.x + 9} y={c.y + 9} width={c.w - 18} height={H - 18} rx="9" className="die__core-inner" />
              {Array.from({ length: count }, (_, k) => (
                <rect key={k} x={c.x + pad + k * 24} y={c.y + 66} width="16" height="20" rx="3" className="die__cell" />
              ))}
              <text x={c.x + pad} y={c.y + 38} className="die__isa">
                {p.isa}
              </text>
              <text x={c.x + pad} y={c.y + 56} className="die__name">
                {p.console.toUpperCase()}
              </text>
            </g>
          );
        })}
        <text x="200" y="146" textAnchor="middle" className="die__hub">
          AOT
        </text>
      </svg>
      <figcaption className="die__caption">{caption}</figcaption>
    </figure>
  );
}
