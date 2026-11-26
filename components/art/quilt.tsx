import { asset } from '../../lib/paths';

/** Patchwork pieces shared by dividers, page heads and the "two ways to stay" quilt. */

type Pattern = 'solid' | 'stripes' | 'dots' | 'triangles' | 'gingham' | 'star';
const FILLS = ['var(--patch-a)', 'var(--patch-b)', 'var(--patch-c)', 'var(--patch-d)', 'var(--patch-e)'];
const PATTERNS: Pattern[] = ['triangles', 'dots', 'stripes', 'star', 'gingham', 'solid'];

/** One stitched quilt square at (x, y). */
export function Patch({ x, y, size, fill, pattern }: { x: number; y: number; size: number; fill: string; pattern: Pattern }) {
  const s = size;
  const detail = (() => {
    switch (pattern) {
      case 'stripes': return <path d={Array.from({ length: 4 }, (_, i) => `M${x + (i + 1) * s / 5} ${y}v${s}`).join('')} stroke="var(--fob-ink)" strokeOpacity={0.45} strokeWidth={s / 14} />;
      case 'dots': return <g fill="var(--fob-ink)" fillOpacity={0.55}>{[[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]].map(([dx, dy]) => <circle key={`${dx}${dy}`} cx={x + dx * s} cy={y + dy * s} r={s / 16} />)}</g>;
      case 'triangles': return <path d={`M${x} ${y + s}L${x + s} ${y}V${y + s}Z`} fill="var(--patch-d)" fillOpacity={0.85} />;
      case 'gingham': return <g fill="var(--fob-ink)" fillOpacity={0.28}><rect x={x} y={y + s / 3} width={s} height={s / 3} /><rect x={x + s / 3} y={y} width={s / 3} height={s} /></g>;
      case 'star': return <path d={`M${x + s / 2} ${y + s * .18}l${s * .09} ${s * .2} ${s * .22} ${s * .02}-${s * .17} ${s * .14} ${s * .06} ${s * .22}-${s * .2}-${s * .12}-${s * .2} ${s * .12} ${s * .06}-${s * .22}-${s * .17}-${s * .14} ${s * .22}-${s * .02}z`} fill="var(--fob-ink)" fillOpacity={0.7} />;
      default: return null;
    }
  })();
  return <g>
    <rect x={x} y={y} width={s} height={s} fill={fill} />
    {detail}
    <rect x={x + 3} y={y + 3} width={s - 6} height={s - 6} fill="none" stroke="var(--fob-ink)" strokeOpacity={0.6} strokeWidth={1.2} strokeDasharray="3 3" />
  </g>;
}

/**
 * Quilt-stitch divider: a strip of patchwork squares joined by running stitch.
 * `seed` shifts the pattern so neighbouring dividers differ.
 */
export function QuiltDivider({ className = '', count = 14, seed = 0 }: { className?: string; count?: number; seed?: number }) {
  const size = 40;
  return <svg viewBox={`0 0 ${count * size} ${size}`} preserveAspectRatio="xMidYMid slice" className={`art block ${className}`} aria-hidden="true" focusable="false">
    {Array.from({ length: count }, (_, i) => <Patch key={i} x={i * size} y={0} size={size}
      fill={FILLS[(i * 2 + seed) % FILLS.length]} pattern={PATTERNS[(i + seed) % PATTERNS.length]} />)}
    <path d={`M0 1H${count * size}M0 ${size - 1}H${count * size}`} stroke="var(--silhouette)" strokeWidth={2} />
  </svg>;
}

/** A neatly folded quilt, for "Overnight stays". */
export function FoldedQuilt({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 320 210" className={`art ${className}`} aria-hidden="true" focusable="false">
    <g stroke="var(--silhouette)" strokeWidth={2.5} strokeLinejoin="round">
      <path d="M22 150h276l12 34H10z" fill="var(--patch-b)" />
      <path d="M30 104h260l8 46H22z" fill="var(--patch-c)" />
      <path d="M38 58h244l8 46H30z" fill="var(--patch-a)" />
    </g>
    <g>
      {[0, 1, 2, 3, 4, 5].map(i => <Patch key={i} x={48 + i * 38} y={64} size={36} fill={FILLS[(i + 1) % FILLS.length]} pattern={PATTERNS[i]} />)}
    </g>
    <path d="M38 58h244l8 46H30z" fill="none" stroke="var(--silhouette)" strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M34 128h254M18 168h284" stroke="var(--fob-ink)" strokeOpacity={0.7} strokeWidth={1.6} strokeDasharray="5 5" />
    {/* Bone-shaped biscuit left on top */}
    <g transform="translate(218 40) rotate(-12)">
      <path d="M0 6a6 6 0 1 1 8-8h24a6 6 0 1 1 8 8 6 6 0 1 1-8 8H8a6 6 0 1 1-8-8z" fill="var(--paper-deep)" stroke="var(--silhouette)" strokeWidth={2} />
    </g>
  </svg>;
}

/**
 * Daycare lead hanging from a wooden peg rail, with a ball on the shelf beneath: a painted
 * illustration (public/daycare-lead.jpg) in the same watercolour style as the hero. Decorative.
 */
export function LeadOnPeg({ className = '' }: { className?: string }) {
  return <img
    src={asset('/daycare-lead.jpg')}
    alt=""
    width={640}
    height={794}
    loading="lazy"
    decoding="async"
    className={`art block h-auto rounded-[.6rem] border-2 border-ink shadow-[var(--card-shadow)] ${className}`}
  />;
}
