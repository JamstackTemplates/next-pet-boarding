/** Smaller bespoke pieces: clock faces, stamps, curtains, the night lamp, the desk bell and the 404 room. */
const OUTLINE = { stroke: 'var(--silhouette)', strokeWidth: 2.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

/** Clock face showing an HH:MM time, with a clothes peg on top for the clothesline strip. */
export function ClockFace({ time, className = '' }: { time: string; className?: string }) {
  const hours = Number(time.slice(0, 2)) % 12;
  const minutes = Number(time.slice(3));
  const minuteAngle = minutes * 6;
  const hourAngle = hours * 30 + minutes / 2;
  return <svg viewBox="0 0 100 120" className={`art ${className}`} aria-hidden="true" focusable="false">
    <rect x={44} y={0} width={12} height={26} rx={3} fill="var(--wood)" {...OUTLINE} strokeWidth={2} />
    <circle cx={50} cy={70} r={44} fill="var(--surface)" {...OUTLINE} />
    <circle cx={50} cy={70} r={37} fill="none" stroke="var(--stitch)" strokeWidth={2} strokeDasharray="3 4" />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={50} y1={34} x2={50} y2={i % 3 === 0 ? 42 : 38} stroke="var(--ink)" strokeWidth={i % 3 === 0 ? 3 : 1.6} transform={`rotate(${i * 30} 50 70)`} />)}
    <line x1={50} y1={70} x2={50} y2={48} stroke="var(--ink)" strokeWidth={4.5} strokeLinecap="round" transform={`rotate(${hourAngle} 50 70)`} />
    <line x1={50} y1={70} x2={50} y2={40} stroke="var(--primary)" strokeWidth={2.8} strokeLinecap="round" transform={`rotate(${minuteAngle} 50 70)`} />
    <circle cx={50} cy={70} r={4} fill="var(--brass)" />
  </svg>;
}

/** Round rubber stamp with a paw print. */
export function PawStamp({ className = '', label = 'Checked' }: { className?: string; label?: string }) {
  return <svg viewBox="0 0 100 100" className={`art ${className}`} aria-hidden="true" focusable="false">
    <g fill="none" stroke="var(--primary)" strokeWidth={3} opacity={0.85}>
      <circle cx={50} cy={50} r={44} />
      <circle cx={50} cy={50} r={36} strokeDasharray="2 4" />
    </g>
    <g fill="var(--primary)" opacity={0.85}>
      <path d="M50 52c-9 0-16 8-16 14s6 6 16 3 16 3 16-3-7-14-16-14z" />
      <ellipse cx={34} cy={46} rx={5} ry={6} /><ellipse cx={44} cy={36} rx={5} ry={6.5} />
      <ellipse cx={56} cy={36} rx={5} ry={6.5} /><ellipse cx={66} cy={46} rx={5} ry={6} />
    </g>
    <text x={50} y={90} textAnchor="middle" fontSize={9} fontWeight={700} fill="var(--primary)" opacity={0.85} letterSpacing={1}>{label}</text>
  </svg>;
}

/** Drawn curtains for quiet hour, with a radio on the sill. */
export function Curtains({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 360 260" className={`art ${className}`} aria-hidden="true" focusable="false">
    <rect x={40} y={30} width={280} height={200} fill="var(--night-deep)" {...OUTLINE} />
    <g fill="var(--sun)" opacity={0.8}><circle cx={240} cy={74} r={16} /><circle cx={120} cy={60} r={1.6} /><circle cx={170} cy={96} r={1.3} /><circle cx={280} cy={130} r={1.4} /></g>
    <rect x={20} y={14} width={320} height={12} rx={6} fill="var(--brass)" {...OUTLINE} />
    <path d="M30 26c10 60-6 140 8 204h70c-8-60 10-150-4-204z" fill="var(--patch-a)" {...OUTLINE} />
    <path d="M330 26c-10 60 6 140-8 204h-70c8-60-10-150 4-204z" fill="var(--patch-a)" {...OUTLINE} />
    <path d="M52 30c4 60-4 130 6 196M80 30c-6 60 8 140 0 196M308 30c-4 60 4 130-6 196M280 30c6 60-8 140 0 196" stroke="var(--silhouette)" strokeOpacity={0.35} strokeWidth={2} fill="none" />
    <rect x={24} y={226} width={312} height={14} rx={3} fill="var(--wood)" {...OUTLINE} />
    <g transform="translate(150 192)">
      <rect width={60} height={34} rx={8} fill="var(--mustard)" {...OUTLINE} />
      <circle cx={18} cy={17} r={9} fill="var(--surface)" {...OUTLINE} strokeWidth={2} />
      <path d="M34 10h18M34 17h18M34 24h18" stroke="var(--silhouette)" strokeWidth={2} />
      <path d="M44 0l10-14" stroke="var(--silhouette)" strokeWidth={2} />
    </g>
    <g fill="none" stroke="var(--window)" strokeWidth={2} strokeLinecap="round" opacity={0.85}>
      <path d="M222 184c6-6 6-14 0-20M232 190c10-10 10-24 0-34" />
    </g>
  </svg>;
}

/** A crescent moon over a lamp on a bedside table, for the overnight note. */
export function MoonLamp({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 200 200" className={`art ${className}`} aria-hidden="true" focusable="false">
    <path d="M150 30a30 30 0 1 0 24 46 24 24 0 0 1-24-46z" fill="var(--sun)" {...OUTLINE} strokeWidth={2} />
    <circle cx={74} cy={118} r={60} fill="var(--window)" opacity={0.18} />
    <path d="M54 72h40l12 40H42z" fill="var(--patch-c)" {...OUTLINE} />
    <rect x={70} y={112} width={8} height={40} fill="var(--brass)" {...OUTLINE} strokeWidth={2} />
    <path d="M56 152h36l4 10H52z" fill="var(--brass)" {...OUTLINE} strokeWidth={2} />
    <rect x={20} y={162} width={160} height={14} rx={3} fill="var(--wood)" {...OUTLINE} />
    <path d="M122 162c0-12 8-18 20-18s20 6 20 18" fill="var(--patch-b)" {...OUTLINE} strokeWidth={2} />
    <text x={136} y={136} fontFamily="var(--font-hand)" fontSize={22} fill="var(--ink)" opacity={0.7}>z</text>
  </svg>;
}

/** Brass front desk bell on a small register book. */
export function DeskBell({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 200 150" className={`art ${className}`} aria-hidden="true" focusable="false">
    <path d="M16 120h168l-10 20H26z" fill="var(--patch-a)" {...OUTLINE} />
    <path d="M24 120h152" stroke="var(--surface)" strokeWidth={4} />
    <path d="M52 112a48 48 0 0 1 96 0z" fill="var(--brass)" {...OUTLINE} />
    <path d="M64 96a36 36 0 0 1 22-26" fill="none" stroke="var(--brass-light)" strokeWidth={5} strokeLinecap="round" />
    <rect x={40} y={110} width={120} height={10} rx={3} fill="var(--brass)" {...OUTLINE} />
    <rect x={94} y={50} width={12} height={14} fill="var(--brass)" {...OUTLINE} strokeWidth={2} />
    <ellipse cx={100} cy={48} rx={12} ry={5} fill="var(--brass-light)" {...OUTLINE} strokeWidth={2} />
    <path d="M140 40l10-10M152 54l14-4M126 30l2-14" stroke="var(--brass)" strokeWidth={3} strokeLinecap="round" />
  </svg>;
}

/** Ribbon bookmark hanging from the register. */
export function Ribbon({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 30 140" className={`art ${className}`} aria-hidden="true" focusable="false">
    <path d="M4 0h22v140l-11-14-11 14z" fill="var(--primary)" stroke="var(--silhouette)" strokeWidth={1.5} />
    <path d="M8 0v124M22 0v124" stroke="var(--fob-ink)" strokeOpacity={0.35} strokeDasharray="3 3" />
  </svg>;
}

/** Hanging porch light for the footer. */
export function PorchLight({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 80 120" className={`art ${className}`} aria-hidden="true" focusable="false">
    <path d="M40 0v30" stroke="var(--brass)" strokeWidth={2} />
    <circle cx={40} cy={74} r={40} fill="var(--window)" opacity={0.18} />
    <path d="M26 30h28l-4 10H30z" fill="var(--silhouette)" />
    <path d="M28 40h24l4 44H24z" fill="var(--window)" stroke="var(--silhouette)" strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M40 40v44M26 62h28" stroke="var(--silhouette)" strokeWidth={1.5} />
    <path d="M20 84h40l-6 8H26z" fill="var(--silhouette)" />
  </svg>;
}

/** 404: an open suite door, an empty quilted dog bed and a key fob dropped on the floor. */
export function EmptyRoom({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 480 360" className={`art ${className}`} role="img" aria-label="Illustration: an open suite door, an empty dog bed and a key fob lying on the floor">
    <rect x={0} y={0} width={480} height={290} fill="var(--paper-deep)" />
    <g opacity={0.5} fill="var(--quilt)">
      {Array.from({ length: 6 }, (_, row) => Array.from({ length: 9 }, (_, col) => <circle key={`${row}-${col}`} cx={30 + col * 54 + (row % 2) * 27} cy={24 + row * 44} r={2.4} />))}
    </g>
    <rect x={0} y={290} width={480} height={70} fill="var(--wood)" />
    <path d="M0 290h480M0 316h480M0 340h480" stroke="var(--wood-dark)" strokeWidth={2} />
    <rect x={0} y={282} width={480} height={10} fill="var(--trim)" {...OUTLINE} />
    {/* Door frame, dark room beyond, door swung open */}
    <rect x={56} y={60} width={130} height={230} fill="var(--night-deep)" {...OUTLINE} />
    <path d="M56 60 20 40v270l36-20z" fill="var(--primary)" {...OUTLINE} />
    <circle cx={30} cy={180} r={4} fill="var(--brass)" />
    <rect x={48} y={52} width={146} height={10} fill="var(--trim)" {...OUTLINE} />
    <g transform="translate(108 110)">
      <rect x={-18} y={-12} width={36} height={22} rx={4} fill="var(--brass)" {...OUTLINE} strokeWidth={2} />
      <text y={5} textAnchor="middle" fontFamily="var(--font-display)" fontWeight={700} fontSize={14} fill="var(--silhouette)">404</text>
    </g>
    {/* Empty bed with a dented quilt */}
    <g transform="translate(250 220)">
      <ellipse cx={90} cy={60} rx={96} ry={22} fill="var(--silhouette)" opacity={0.15} />
      <path d="M0 40c0-30 40-40 90-40s90 10 90 40v18H0z" fill="var(--patch-b)" {...OUTLINE} />
      <path d="M14 46c0-16 34-24 76-24s76 8 76 24v12H14z" fill="var(--patch-d)" {...OUTLINE} />
      <path d="M40 48c16-8 34-8 50-2s34 6 50-2" fill="none" stroke="var(--stitch)" strokeWidth={2.5} strokeDasharray="4 4" />
      <path d="M0 58h180" {...OUTLINE} />
    </g>
    {/* Forgotten key fob */}
    <g transform="translate(200 318) rotate(-70)">
      <path d="M0 -10c14 0 22 8 22 20v8c0 14-12 24-22 30-10-6-22-16-22-30v-8c0-12 8-20 22-20z" fill="var(--fob-raspberry)" stroke="var(--brass)" strokeWidth={3} />
      <circle cx={0} cy={-22} r={8} fill="none" stroke="var(--brass)" strokeWidth={3} />
      <text x={0} y={18} textAnchor="middle" fontFamily="var(--font-display)" fontWeight={700} fontSize={14} fill="var(--fob-ink)" transform="rotate(70 0 14)">?</text>
    </g>
  </svg>;
}
