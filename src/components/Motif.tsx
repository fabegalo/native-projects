import type { Slug } from '../data/projects';

/**
 * Per-project decorative motif behind the project hero. Each one is drawn from
 * the console's hardware vocabulary so the pages feel distinct while sharing
 * one visual language. Abstract shapes only; no trademarks.
 */
export function Motif({ slug }: { slug: Slug }) {
  return (
    <svg className={`motif motif--${slug}`} viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {slug === 'x360-native' && (
        // Three PowerPC cores orbiting a ring of light.
        <g>
          {[200, 150, 100].map((r, i) => (
            <circle key={r} cx="600" cy="220" r={r} className="motif__ring" style={{ animationDelay: `${i * 1.2}s` }} />
          ))}
          {[0, 120, 240].map((a) => (
            <rect
              key={a}
              x="588"
              y="8"
              width="24"
              height="24"
              rx="5"
              className="motif__node"
              transform={`rotate(${a} 600 220) translate(0 62)`}
            />
          ))}
        </g>
      )}
      {slug === 'ps2-native' && (
        // Instruction stream lanes: EE, IOP, VU0, VU1.
        <g>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1="380" x2="820" y1={80 + i * 38} y2={80 + i * 38} className="motif__lane" style={{ animationDelay: `${i * 0.35}s` }} />
          ))}
          {['EE', 'IOP', 'VU0', 'VU1'].map((s, i) => (
            <text key={s} x="760" y={104 + i * 76} textAnchor="end" className="motif__label">{s}</text>
          ))}
        </g>
      )}
      {slug === 'xone-native' && (
        // Three isolated partitions: HostOS, SystemOS, GameOS.
        <g>
          {['HostOS', 'SystemOS', 'GameOS'].map((s, i) => (
            <g key={s}>
              <rect x={430 + i * 30} y={70 + i * 90} width="320" height="70" rx="14" className="motif__part" style={{ animationDelay: `${i * 0.8}s` }} />
              <text x={452 + i * 30} y={112 + i * 90} className="motif__label">{s}</text>
            </g>
          ))}
        </g>
      )}
      {slug === 'ps3-native' && (
        // One PPU feeding six SPU lanes on a ring bus.
        <g>
          <rect x="420" y="190" width="90" height="90" rx="12" className="motif__node" />
          <text x="465" y="241" textAnchor="middle" className="motif__label">PPU</text>
          {Array.from({ length: 6 }, (_, i) => {
            const y = 70 + i * 66;
            return (
              <g key={i}>
                <path d={`M510 235 C560 235 560 ${y} 610 ${y} H700`} className="motif__lane" style={{ animationDelay: `${i * 0.4}s` }} />
                <rect x="700" y={y - 16} width="70" height="32" rx="7" className="motif__part" />
                <text x="735" y={y + 5} textAnchor="middle" className="motif__label motif__label--sm">SPU</text>
              </g>
            );
          })}
        </g>
      )}
      {slug === 'megadrive-native' && (
        // 68000 main CPU and Z80 sound CPU sharing one bus with the VDP and FM/PSG,
        // over an 8x8 tile grid.
        <g>
          {Array.from({ length: 7 }, (_, r) =>
            Array.from({ length: 6 }, (_, c) => (
              <rect key={`${r}-${c}`} x={560 + c * 34} y={60 + r * 52} width="26" height="26" rx="3" className="motif__part" style={{ animationDelay: `${((r + c) % 6) * 0.5}s` }} />
            )),
          )}
          <rect x="400" y="150" width="110" height="64" rx="10" className="motif__node" />
          <text x="455" y="188" textAnchor="middle" className="motif__label">68000</text>
          <rect x="400" y="270" width="110" height="64" rx="10" className="motif__node" />
          <text x="455" y="308" textAnchor="middle" className="motif__label">Z80</text>
          {[
            { y: 182, to: 140, label: 'VDP' },
            { y: 302, to: 340, label: 'FM / PSG' },
          ].map((l, i) => (
            <path key={l.label} d={`M510 ${l.y} C540 ${l.y} 530 ${l.to} 560 ${l.to}`} className="motif__lane" style={{ animationDelay: `${i * 0.6}s` }} />
          ))}
          <path d="M455 214V270" className="motif__lane" />
          <text x="770" y="40" textAnchor="end" className="motif__label motif__label--sm">VDP · 8×8 TILES</text>
        </g>
      )}
      {slug === 'snes-native' && (
        // 65C816 main CPU and SPC700 sound CPU over a perspective plane that
        // recalls the PPU's rotation/scaling background mode.
        <g>
          {Array.from({ length: 7 }, (_, i) => {
            const t = (i + 1) / 7;
            const y = 170 + 270 * t * t;
            return <path key={`h${i}`} d={`M${640 - 60 - 260 * t} ${y}H${640 + 60 + 260 * t}`} className="motif__part" style={{ animationDelay: `${i * 0.4}s` }} />;
          })}
          {Array.from({ length: 9 }, (_, i) => {
            const xb = 400 + i * 60;
            return <path key={`v${i}`} d={`M${640 + (xb - 640) * 0.15} 180L${xb} 440`} className="motif__lane" />;
          })}
          <rect x="400" y="50" width="120" height="60" rx="10" className="motif__node" />
          <text x="460" y="86" textAnchor="middle" className="motif__label">65C816</text>
          <rect x="560" y="50" width="120" height="60" rx="10" className="motif__node" />
          <text x="620" y="86" textAnchor="middle" className="motif__label">SPC700</text>
          <path d="M520 80H560" className="motif__lane" />
          <text x="770" y="40" textAnchor="end" className="motif__label motif__label--sm">PPU1 · PPU2 · S-DSP</text>
        </g>
      )}
      {slug === 'psp-native' && (
        // Allegrex/VFPU, Media Engine and GE around a 480x272 widescreen frame.
        <g>
          <rect x="470" y="150" width="300" height="170" rx="14" className="motif__part" />
          {Array.from({ length: 5 }, (_, i) => (
            <rect key={i} x={500 + i * 50} y="215" width="34" height="34" rx="8" className="motif__part" style={{ animationDelay: `${i * 0.5}s` }} />
          ))}
          <rect x="390" y="60" width="140" height="56" rx="10" className="motif__node" />
          <text x="460" y="94" textAnchor="middle" className="motif__label">ALLEGREX</text>
          <rect x="560" y="60" width="96" height="56" rx="10" className="motif__node" />
          <text x="608" y="94" textAnchor="middle" className="motif__label">ME</text>
          <rect x="680" y="60" width="90" height="56" rx="10" className="motif__node" />
          <text x="725" y="94" textAnchor="middle" className="motif__label">GE</text>
          <path d="M460 116V150M725 116V150M530 88H560M656 88H680" className="motif__lane" />
          <text x="770" y="350" textAnchor="end" className="motif__label motif__label--sm">VFPU · 480×272</text>
        </g>
      )}
      {slug === 'psvita-native' && (
        // Quad Cortex-A9 cluster feeding the SGX543MP4+ over a 960x544 frame.
        <g>
          <rect x="470" y="170" width="300" height="170" rx="40" className="motif__part" />
          {Array.from({ length: 4 }, (_, i) => (
            <rect key={i} x={400 + (i % 2) * 64} y={50 + Math.floor(i / 2) * 56} width="54" height="46" rx="8" className="motif__node" style={{ animationDelay: `${i * 0.5}s` }} />
          ))}
          <text x="459" y="160" textAnchor="middle" className="motif__label motif__label--sm">CORTEX-A9 ×4</text>
          <rect x="600" y="60" width="170" height="70" rx="10" className="motif__node" />
          <text x="685" y="101" textAnchor="middle" className="motif__label">SGX543MP4+</text>
          <path d="M518 96H600M685 130V170" className="motif__lane" />
          {Array.from({ length: 4 }, (_, i) => (
            <circle key={`c${i}`} cx={540 + i * 54} cy="255" r="18" className="motif__part" style={{ animationDelay: `${i * 0.4}s` }} />
          ))}
          <text x="770" y="370" textAnchor="end" className="motif__label motif__label--sm">GXM · USSE · 960×544</text>
        </g>
      )}
    </svg>
  );
}
