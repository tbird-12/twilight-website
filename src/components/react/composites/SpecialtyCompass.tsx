import { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

type DirectionKey = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';
type TextAnchor   = 'start' | 'middle' | 'end';
type Baseline     = 'auto' | 'central' | 'hanging';

interface CompassNode {
  name: string;
  slug: string;
  desc: string;
  direction: DirectionKey;
  href?: string;
}

interface SpecialtyCompassProps {
  nodes: CompassNode[];
  waitWeeks: number;
  reportDays: number;
}

// Clockwise angle from North
const CLOCK_ANGLES: Record<DirectionKey, number> = {
  N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315,
};

const DIRECTIONS = Object.keys(CLOCK_ANGLES) as DirectionKey[];

const ACCENT_COLOR  = 'var(--color-icon)';
const ACCENT_LINE   = 'color-mix(in srgb, var(--color-icon) 50%, transparent)';
const ACCENT_GLOW   = 'color-mix(in srgb, var(--color-icon) 28%, transparent)';
const ACCENT_FAINT  = 'color-mix(in srgb, var(--color-icon) 7%, transparent)';
const ACCENT_SUBTLE = 'color-mix(in srgb, var(--color-icon) 11%, transparent)';
const ACCENT_MID    = 'color-mix(in srgb, var(--color-icon) 30%, transparent)';
const DESKTOP_SPOKE_START = 10;
const DESKTOP_SPOKE_END   = 37;
const COALESCED_SPECIALTY_HREFS: Record<string, string> = {
  'adoption-evaluations': '/specialties/documentation-evaluations/#adoption',
  'benefits-evaluations': '/specialties/documentation-evaluations/#benefits',
  'guardianship-evaluations': '/specialties/documentation-evaluations/#guardianship',
  'esa-evaluations': '/specialties/documentation-evaluations/#esa',
};

function specialtyHref(node: CompassNode): string {
  return node.href
    ?? COALESCED_SPECIALTY_HREFS[node.slug]
    ?? `/specialties/${node.slug}/`;
}

function radXY(dir: DirectionKey, r: number) {
  const a = CLOCK_ANGLES[dir] * Math.PI / 180;
  return { x: 50 + r * Math.sin(a), y: 50 - r * Math.cos(a) };
}

/**
 * Shorten a specialty name for the compass face label (≤12 chars).
 * Strips common suffixes then abbreviates if still too long.
 */
function compassLabel(name: string): string {
  const stripped = name
    .replace(/ Evaluations?$/i, '')
    .replace(/ Testing$/i, '')
    .replace(/ Profile$/i, '')
    .replace(/\s+in\s+\S+$/ig, '')
    .replace(/\bfor\b\s*/ig, '');
  const words = stripped.trim().split(/\s+/).filter(Boolean);
  const genericFirst = new Set(['Psych', 'Psychological', 'Clinical']);
  const start = genericFirst.has(words[0]) && words.length > 1 ? 1 : 0;
  const twoWord = words.slice(start, start + 2).join(' ');
  if (twoWord.length <= 12) return twoWord;
  if ((words[start] ?? '').length <= 10) return words[start] ?? '';
  return (words[start] ?? '').slice(0, 9) + '.';
}

/**
 * Compute the SVG text position and alignment for a compass-rose label.
 * East-side labels (E / NE / SE) flow outward beyond the outer ring.
 * West-side labels (W / NW / SW) anchor just right of the dot to stay
 * inside the circle and avoid left-edge overflow.
 */
function labelPosition(dir: DirectionKey): {
  x: number; y: number; anchor: TextAnchor; baseline: Baseline;
} {
  const a    = CLOCK_ANGLES[dir] * Math.PI / 180;
  const sinA = Math.sin(a);
  const cosA = Math.cos(a);
  if (sinA < -0.3) {
    // W / NW / SW — place label to the right of the dot (inside circle)
    const dot = radXY(dir, 40);
    return { x: dot.x + 5, y: dot.y, anchor: 'start', baseline: 'central' };
  }
  return {
    x:        50 + 50 * sinA,
    y:        50 - 50 * cosA,
    anchor:   Math.abs(sinA) < 0.35 ? 'middle' : 'start',
    // N-half: "hanging" so text extends downward from the outer ring.
    // S-half: "auto"    so text sits above   the outer ring.
    baseline: Math.abs(cosA) < 0.35 ? 'central' : cosA > 0 ? 'hanging' : 'auto',
  };
}

export default function SpecialtyCompass({ nodes, waitWeeks, reportDays }: SpecialtyCompassProps) {
  const [hovered, setHovered] = useState<DirectionKey | null>(null);
  const [active,  setActive]  = useState<DirectionKey>(() => nodes[0]?.direction ?? 'N');
  const [isVisible, setIsVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Track viewport visibility to pause the auto-rotate interval when off-screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !isVisible) return;
    const dirs = [...nodes]
      .sort((a, b) => CLOCK_ANGLES[a.direction] - CLOCK_ANGLES[b.direction])
      .map(n => n.direction);
    if (dirs.length < 2) return;
    const id = window.setInterval(() => {
      setActive(prev => {
        const i = dirs.indexOf(prev);
        return dirs[(i + 1) % dirs.length];
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [nodes, reduced, isVisible]);

  const highlighted = hovered ?? active;
  const activeNode  = nodes.find(n => n.direction === active) ?? nodes[0];

  return (
    <div className="sc-root" ref={rootRef}>

      {/* ══ DESKTOP: compass left · specialty list right ══════════════ */}
      <div className="sc-desktop">

        {/* LEFT: Compass rose — all visual + interactive content in SVG */}
        <div className="sc-frame">
          <svg
            className="sc-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            overflow="visible"
            style={{ pointerEvents: 'auto' }}
          >
            <defs>
              <radialGradient id="scDawnAtmos" cx="62%" cy="18%" r="48%">
                <stop offset="0%"   stopColor="var(--color-icon)" stopOpacity="0.10" />
                <stop offset="50%"  stopColor="var(--color-icon)" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#000" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="scDuskAtmos" cx="38%" cy="82%" r="48%">
                <stop offset="0%"   stopColor="var(--color-icon)" stopOpacity="0.12" />
                <stop offset="50%"  stopColor="var(--color-icon)" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#000" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="100" height="100" fill="url(#scDawnAtmos)" />
            <rect width="100" height="100" fill="url(#scDuskAtmos)" />

            {/* Outer ring */}
            <circle cx="50" cy="50" r="47"   fill="none" stroke={ACCENT_FAINT}   strokeWidth="0.45" />
            {/* Reference orbit ring at node radius */}
            <circle cx="50" cy="50" r="40.5" fill="none" stroke={ACCENT_FAINT}   strokeWidth="0.2" strokeDasharray="1 2.5" />

            {/* Cardinal ticks on outer ring */}
            {(['N', 'E', 'S', 'W'] as DirectionKey[]).map(dir => {
              const a = CLOCK_ANGLES[dir] * Math.PI / 180;
              return (
                <line key={dir}
                  x1={50 + 44.5 * Math.sin(a)} y1={50 - 44.5 * Math.cos(a)}
                  x2={50 + 47   * Math.sin(a)} y2={50 - 47   * Math.cos(a)}
                  stroke={ACCENT_MID} strokeWidth="0.7"
                />
              );
            })}
            {/* Intercardinal ticks */}
            {(['NE', 'SE', 'SW', 'NW'] as DirectionKey[]).map(dir => {
              const a = CLOCK_ANGLES[dir] * Math.PI / 180;
              return (
                <line key={dir}
                  x1={50 + 45.2 * Math.sin(a)} y1={50 - 45.2 * Math.cos(a)}
                  x2={50 + 47   * Math.sin(a)} y2={50 - 47   * Math.cos(a)}
                  stroke={ACCENT_FAINT} strokeWidth="0.4"
                />
              );
            })}

            {/* 8 compass spokes: shortened slightly for the smaller desktop dots */}
            {DIRECTIONS.map(dir => {
              const a = CLOCK_ANGLES[dir] * Math.PI / 180;
              const isCardinal = dir === 'N' || dir === 'E' || dir === 'S' || dir === 'W';
              const isLit = highlighted === dir && nodes.some(n => n.direction === dir);
              return (
                <line key={dir}
                  x1={50 + DESKTOP_SPOKE_START * Math.sin(a)} y1={50 - DESKTOP_SPOKE_START * Math.cos(a)}
                  x2={50 + DESKTOP_SPOKE_END * Math.sin(a)} y2={50 - DESKTOP_SPOKE_END * Math.cos(a)}
                  stroke={isLit ? ACCENT_COLOR : (isCardinal ? ACCENT_SUBTLE : ACCENT_FAINT)}
                  strokeWidth={isCardinal ? '0.4' : '0.25'}
                  style={{ transition: reduced ? 'none' : 'stroke 0.3s ease' }}
                />
              );
            })}

            {/* Center decoration: ring + crosshair + pivot dot */}
            <circle cx="50" cy="50" r="8" fill="none" stroke={ACCENT_SUBTLE} strokeWidth="0.3" />
            <line x1="46" y1="50" x2="54" y2="50" stroke={ACCENT_SUBTLE} strokeWidth="0.3" />
            <line x1="50" y1="46" x2="50" y2="54" stroke={ACCENT_SUBTLE} strokeWidth="0.3" />
            <circle cx="50" cy="50" r="1.6" fill={ACCENT_GLOW} />

            {/* ── Specialty nodes — dots + labels live fully inside the SVG ── */}
            {nodes.map(node => {
              const a    = CLOCK_ANGLES[node.direction] * Math.PI / 180;
              const dot  = radXY(node.direction, 40);
              const lab  = labelPosition(node.direction);
              const isLit = highlighted === node.direction;
              const label = compassLabel(node.name);

              return (
                <a
                  key={node.direction}
                  href={specialtyHref(node)}
                  tabIndex={-1}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHovered(node.direction)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(node.direction)}
                  onBlur={() => setHovered(null)}
                >
                  {/* Short connector: spoke tip → dot at r=40 */}
                  <line
                    x1={50 + DESKTOP_SPOKE_END * Math.sin(a)} y1={50 - DESKTOP_SPOKE_END * Math.cos(a)}
                    x2={dot.x} y2={dot.y}
                    stroke={isLit ? ACCENT_COLOR : ACCENT_LINE}
                    strokeWidth="0.4"
                    style={{ transition: reduced ? 'none' : 'stroke 0.3s ease' }}
                  />

                  {/* Invisible hit circle for easier pointer targeting */}
                  <circle cx={dot.x} cy={dot.y} r="8" fill="transparent" />

                  {/* Glow ring (active only) */}
                  <circle
                    cx={dot.x} cy={dot.y} r="5.25"
                    fill={ACCENT_GLOW}
                    opacity={isLit ? 1 : 0}
                    className={isLit && !reduced ? 'sc-svg-glow' : undefined}
                    style={{ transition: reduced ? 'none' : 'opacity 0.35s ease' }}
                  />

                  {/* Main dot — always visible; active = filled & enlarged */}
                  <circle
                    cx={dot.x} cy={dot.y}
                    r={isLit ? 3 : 2.1}
                    fill={isLit ? ACCENT_COLOR : 'none'}
                    stroke={ACCENT_COLOR}
                    strokeWidth={isLit ? '0' : '0.9'}
                    opacity={isLit ? 1 : 0.6}
                    style={{ transition: reduced ? 'none' : 'r 0.2s ease, fill 0.2s ease, opacity 0.2s ease' }}
                  />

                  {/* Short name label */}
                  <text
                    x={lab.x} y={lab.y}
                    textAnchor={lab.anchor}
                    dominantBaseline={lab.baseline}
                    fontSize="3"
                    fontWeight={isLit ? '700' : '500'}
                    opacity={isLit ? 0.95 : 0.55}
                    style={{
                      fill: isLit ? 'var(--color-icon)' : 'currentColor',
                      fontFamily: 'var(--font-body)',
                      transition: reduced ? 'none' : 'opacity 0.25s ease, fill 0.25s ease',
                      pointerEvents: 'none',
                      userSelect: 'none',
                    }}
                  >
                    {label}
                  </text>
                </a>
              );
            })}
          </svg>

          {/* Center overlay: shows active compass direction */}
          <div className="sc-center-info" aria-hidden="true">
            <span className="sc-center-name" style={{ color: 'var(--color-site-text)' }}>
              {highlighted}
            </span>
          </div>
        </div>

        {/* RIGHT: full specialty list — primary keyboard / AT navigation */}
        <div className="sc-list" role="group" aria-label="Specialty evaluations">
          {nodes.map(node => {
            const isLit = highlighted === node.direction;
            return (
              <a
                key={node.direction}
                href={specialtyHref(node)}
                className={`sc-list-item${isLit ? ' sc-list-item--active' : ''}`}
                aria-label={`Explore ${node.name} in Kentucky`}
                data-astro-prefetch="viewport"
                onMouseEnter={() => setHovered(node.direction)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(node.direction)}
                onBlur={() => setHovered(null)}
              >
                <div className="sc-list-dir" aria-hidden="true">
                  <span className={`sc-list-dir-dot${isLit ? ' sc-list-dir-dot--active' : ''}`} />
                  <span className="sc-list-dir-text">{node.direction}</span>
                </div>
                <div className="sc-list-body">
                  <span className="sc-list-name">{node.name}</span>
                  <span className="sc-list-desc">{node.desc}</span>
                </div>
                <span className="sc-list-arrow" aria-hidden="true">→</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* ══ MOBILE: orbit wheel + feature card ════════════════════════ */}
      <div className="sc-mobile">
        <div className="sc-wheel-container">
          <div className="sc-wheel">
            <svg
              className="sc-wheel-svg"
              viewBox="0 0 100 100"
              aria-hidden="true"
              style={{ pointerEvents: 'none' }}
            >
              <defs>
                <radialGradient id="scMobileDawnAtmos" cx="62%" cy="18%" r="48%">
                  <stop offset="0%"  stopColor="var(--color-icon)" stopOpacity="0.10" />
                  <stop offset="50%" stopColor="var(--color-icon)" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#000" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="scMobileDuskAtmos" cx="38%" cy="82%" r="48%">
                  <stop offset="0%"  stopColor="var(--color-icon)" stopOpacity="0.12" />
                  <stop offset="50%" stopColor="var(--color-icon)" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#000" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="100" height="100" fill="url(#scMobileDawnAtmos)" />
              <rect width="100" height="100" fill="url(#scMobileDuskAtmos)" />

              {/* Rings */}
              <circle cx="50" cy="50" r="47"   fill="none" stroke={ACCENT_FAINT} strokeWidth="0.4" />
              <circle cx="50" cy="50" r="40.5" fill="none" stroke={ACCENT_FAINT} strokeWidth="0.2" strokeDasharray="1 2.5" />

              {/* Cardinal ticks */}
              {(['N', 'E', 'S', 'W'] as DirectionKey[]).map(dir => {
                const a = CLOCK_ANGLES[dir] * Math.PI / 180;
                return (
                  <line key={dir}
                    x1={50 + 44.5 * Math.sin(a)} y1={50 - 44.5 * Math.cos(a)}
                    x2={50 + 47   * Math.sin(a)} y2={50 - 47   * Math.cos(a)}
                    stroke={ACCENT_MID} strokeWidth="0.7"
                  />
                );
              })}

              {/* Spokes: all 8 directions, extending to r=40 for node directions.
                  Active node spoke is highlighted in accent colour. */}
              {DIRECTIONS.map(dir => {
                const a = CLOCK_ANGLES[dir] * Math.PI / 180;
                const isCardinal = dir === 'N' || dir === 'E' || dir === 'S' || dir === 'W';
                const hasNode = nodes.some(n => n.direction === dir);
                const isLit   = hasNode && active === dir;
                const outerR  = hasNode ? 40 : 36;
                return (
                  <line key={dir}
                    x1={50 + 10 * Math.sin(a)} y1={50 - 10 * Math.cos(a)}
                    x2={50 + outerR * Math.sin(a)} y2={50 - outerR * Math.cos(a)}
                    stroke={isLit ? ACCENT_COLOR : (isCardinal ? ACCENT_SUBTLE : ACCENT_FAINT)}
                    strokeWidth={isLit ? '0.5' : (isCardinal ? '0.35' : '0.2')}
                    opacity={isLit ? 1 : 0.65}
                    style={{ transition: reduced ? 'none' : 'stroke 0.3s ease, opacity 0.3s ease' }}
                  />
                );
              })}

              {/* Center decoration */}
              <circle cx="50" cy="50" r="8" fill="none" stroke={ACCENT_SUBTLE} strokeWidth="0.3" />
              <line x1="46" y1="50" x2="54" y2="50" stroke={ACCENT_SUBTLE} strokeWidth="0.3" />
              <line x1="50" y1="46" x2="50" y2="54" stroke={ACCENT_SUBTLE} strokeWidth="0.3" />
              <circle cx="50" cy="50" r="1.5" fill={ACCENT_GLOW} />
            </svg>

            {/* Wheel nodes are direct links, matching the desktop compass interaction. */}
            {nodes.map(node => {
              const a     = CLOCK_ANGLES[node.direction] * Math.PI / 180;
              const isLit = node.direction === active;
              return (
                <a
                  key={node.direction}
                  href={specialtyHref(node)}
                  className={`sc-wheel-node${isLit ? ' sc-wheel-node--active' : ''}`}
                  style={{ left: `${50 + 40 * Math.sin(a)}%`, top: `${50 - 40 * Math.cos(a)}%` }}
                  onMouseEnter={() => setActive(node.direction)}
                  onFocus={() => setActive(node.direction)}
                  aria-label={`Explore ${node.name} in Kentucky`}
                  data-astro-prefetch="viewport"
                >
                  <span className={`sc-wheel-dot${isLit ? ' sc-wheel-dot--active' : ''}`} />
                  <span className="sc-wheel-dir" aria-hidden="true">{node.direction}</span>
                </a>
              );
            })}

            <div className="sc-wheel-center" aria-hidden="true">
              <span>{active}</span>
            </div>
          </div>
        </div>

        <a
          className="sc-feature-card"
          href={specialtyHref(activeNode)}
          aria-label={`Explore ${activeNode.name} in Kentucky`}
          data-astro-prefetch="viewport"
        >
          <span className="sc-feature-dir" style={{ color: ACCENT_COLOR }}>{active}</span>
          <h3 className="sc-feature-name">{activeNode.name}</h3>
          <p className="sc-feature-desc">{activeNode.desc}</p>
          <span className="sc-feature-cta" aria-hidden="true">
            Explore {activeNode.name} →
          </span>
        </a>
      </div>

      {/* ══ SHARED FOOTER ══════════════════════════════════════════════ */}
      <div className="sc-footer">
        <p className="sc-footer-badge">
          Private pay · ~{waitWeeks}wk wait · {reportDays}-day report
        </p>
        <div className="sc-footer-links">
          <a
            href="/resources/fees/"
            className="sc-footer-link"
            aria-label="View self-pay evaluation rates"
            data-astro-prefetch="viewport"
          >
            View self-pay evaluation rates →
          </a>
          <a
            href="/specialties/"
            className="sc-footer-link sc-footer-link--muted"
            aria-label="View all specialty evaluations"
            data-astro-prefetch="viewport"
          >
            Explore all specialty evaluations →
          </a>
        </div>
      </div>
    </div>
  );
}
