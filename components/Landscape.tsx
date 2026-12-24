/** Bandung in layers: Tangkuban Perahu at the back, the town with Gedung Sate, then tea hills in front. */

const pine = (x: number, y: number, s: number) => `M${x} ${y - 46 * s}l${13 * s} ${24 * s}h${-6 * s}l${10 * s} ${22 * s}h${-34 * s}l${10 * s} ${-22 * s}h${-6 * s}z`;

const PINES = [
  [60, 196, 1.3], [98, 188, 1], [132, 184, 1.5], [402, 176, 0.9], [430, 178, 1.2], [1318, 160, 1], [1352, 166, 1.4], [1404, 178, 1.1],
].map(([x, y, s]) => pine(x, y, s)).join('');

const STARS = [[90, 40], [210, 110], [330, 30], [470, 84], [600, 24], [700, 120], [860, 50], [960, 104], [1240, 34], [1330, 120], [1400, 64], [160, 170], [540, 160]];

export function BackScene() {
  return (
    <svg viewBox="0 0 1440 620" preserveAspectRatio="xMidYMax slice" className="scene absolute inset-0 size-full" aria-hidden>
      <g className="opacity-0 dark:opacity-80" fill="#f1ead9">
        {STARS.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i % 3 ? 1.4 : 2.2} />)}
      </g>
      <g className="layer [--depth:7]">
        <path className="rise" fill="var(--far)" d="M-40 640V430L150 340l120 44 190-116 60 6 170-4 74 14 180 110 130-54 150 70 260 60v170z" />
      </g>
      <g className="layer [--depth:12]">
        <path className="rise [animation-delay:.1s]" fill="var(--mid)" d="M-40 640V470q180-90 380-26t400-20 360-10 380 30v196z" />
      </g>
      <g className="layer [--depth:18]">
        <g className="rise [animation-delay:.2s]">
          <Town />
          <path fill="var(--town)" d="M-40 640V528q200-40 420-14t460-6 640 4v128z" />
        </g>
      </g>
    </svg>
  );
}

function Town() {
  const houses = [[250, 500, 46], [302, 492, 38], [400, 494, 44], [456, 500, 36], [760, 486, 50], [822, 492, 40], [1010, 480, 44], [1066, 474, 38]];
  return (
    <>
      <g fill="var(--town)">
        {houses.map(([x, y, w]) => <path key={x} d={`M${x} 540V${y}l${w / 2}-20 ${w / 2} 20v60z`} />)}
        {/* Gedung Sate: long wings, stepped tower and the skewer on top. */}
        <path d="M386 540v-52l10-16h54v-34l-8 0 14-14h6l10-14h12l10 14h6l14 14h-8v34h54l10 16v52z" transform="translate(148 0)" />
        <path d="M624 384h4v32h-4z" />
        {[390, 397, 404].map((y) => <circle key={y} cx="626" cy={y} r="3.6" />)}
      </g>
      <g fill="var(--window)">
        {houses.map(([x, y, w]) => <rect key={x} x={x + w / 2 - 5} y={y + 7} width="10" height="11" rx="1.5" />)}
        {[552, 568, 584, 660, 676, 692].map((x) => <rect key={x} x={x} y="494" width="7" height="13" rx="3" />)}
        {[612, 622, 632].map((x) => <rect key={x} x={x} y="448" width="5" height="13" rx="2" />)}
      </g>
    </>
  );
}

/** The closest hill. Its colour continues as the background of whatever comes next. */
export function FrontHill({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" className={`scene pointer-events-none absolute inset-x-0 -bottom-px w-full ${className}`} aria-hidden>
      <g className="layer [--depth:26]">
        <g className="rise [animation-delay:.3s]">
          <path className="max-md:hidden" fill="var(--tree)" d={PINES} />
          <path fill="var(--near)" d="M-60 250V204q180-50 420-22t460 8 380-36 320 40v56z" />
          <g fill="none" stroke="var(--tree)" strokeWidth="2.5" strokeLinecap="round" opacity=".38">
            <path d="M980 190q110-26 240-18M1010 206q110-22 260-14M1050 222q120-18 250-10M130 206q90-14 190-6M110 222q110-14 240-4" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** A high-wing turboprop, the kind PT Dirgantara Indonesia builds. */
export function Plane() {
  return (
    <g>
      <path d="M4 34 0 2h16l22 26z" fill="var(--accent)" />
      <path d="M4 32q60-10 130-10 34 0 48 14 6 8-10 12-60 10-116 4Q14 46 4 34z" fill="var(--panel)" />
      <path d="M8 38q80 12 176 1-2 6-12 9-60 10-116 4Q22 47 8 38z" fill="var(--marker)" />
      <path d="M156 25q14 2 20 9l-20-1z" fill="var(--soft)" />
      {[60, 76, 92, 108, 124, 140].map((x) => <circle key={x} cx={x} cy="33" r="3" fill="var(--soft)" />)}
      <path d="M72 16h56q6 0 6 4t-6 4H72z" fill="var(--accent)" />
      <path d="M100 18h36q10 1 10 6t-10 6h-26z" fill="var(--soft)" />
      <ellipse cx="148" cy="24" rx="2.4" ry="20" fill="var(--soft)" opacity=".45" />
    </g>
  );
}
