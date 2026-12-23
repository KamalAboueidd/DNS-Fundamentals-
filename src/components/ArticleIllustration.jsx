// Custom Orely-inspired pastel neobrutalist SVG illustrations for each DNS article.

const S = { stroke: '#111', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' };

function GridBg({ id, color = '#111', opacity = 0.08 }) {
  return (
    <>
      <defs>
        <pattern id={`grid-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke={color} strokeWidth="1" opacity={opacity} />
        </pattern>
      </defs>
      <rect width="220" height="120" fill={`url(#grid-${id})`} />
    </>
  );
}

function Sparkle({ x, y, s = 8, fill = '#fff' }) {
  const p = `M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`;
  return <path d={p} fill={fill} {...S} strokeWidth="1.6" />;
}

function Cloud({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M -18 6 H 18 A 7 7 0 0 0 17 -8 A 10 10 0 0 0 -1 -12 A 8 8 0 0 0 -15 -4 A 6 6 0 0 0 -18 6 Z"
        fill="#fff"
        {...S}
        strokeWidth="2"
      />
    </g>
  );
}

const ILLUSTRATIONS = {
  // 1. What Is DNS? — Globe + open phonebook
  1: () => (
    <svg viewBox="0 0 220 120" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="120" fill="#d9f99d" />
      <GridBg id={1} opacity={0.14} />
      <Cloud x={34} y={28} s={0.75} />
      <Cloud x={188} y={34} s={0.65} />
      {/* Globe */}
      <g transform="translate(110 52)">
        <circle r="30" fill="#c9b8f5" {...S} />
        <ellipse rx="14" ry="30" fill="none" {...S} strokeWidth="2" />
        <line x1="-30" y1="0" x2="30" y2="0" {...S} strokeWidth="2" />
        <path d="M -25 -15 Q 0 -8 25 -15" fill="none" {...S} strokeWidth="1.8" />
        <path d="M -25 15 Q 0 8 25 15" fill="none" {...S} strokeWidth="1.8" />
      </g>
      {/* Open book */}
      <g transform="translate(110 92)">
        <path d="M -52 14 L -6 4 L -6 -16 L -48 -8 Z" fill="#fff" {...S} />
        <path d="M 52 14 L 6 4 L 6 -16 L 48 -8 Z" fill="#f5f3ff" {...S} />
        <line x1="-40" y1="0" x2="-15" y2="-5" {...S} strokeWidth="1.8" />
        <line x1="-40" y1="6" x2="-15" y2="1" {...S} strokeWidth="1.8" />
        <line x1="15" y1="-5" x2="40" y2="0" {...S} strokeWidth="1.8" />
        <line x1="15" y1="1" x2="40" y2="6" {...S} strokeWidth="1.8" />
        <rect x="-6" y="-16" width="12" height="22" rx="2" fill="#f9c6e8" {...S} />
      </g>
      <Sparkle x={62} y={28} s={7} fill="#fff" />
      <Sparkle x={164} y={56} s={9} fill="#fef08a" />
      <Sparkle x={44} y={76} s={6} fill="#c9b8f5" />
    </svg>
  ),

  // 2. DNS Lookup — Magnifying glass + path + paper plane
  2: () => (
    <svg viewBox="0 0 220 120" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="120" fill="#fce7f3" />
      <GridBg id={2} opacity={0.12} />
      {/* Dotted lookup path */}
      <path d="M 28 84 Q 70 28 110 62 T 190 36" fill="none" stroke="#111" strokeWidth="2.2" strokeDasharray="5 5" strokeLinecap="round" />
      {/* Step nodes */}
      <circle cx="28" cy="84" r="9" fill="#c6f135" {...S} />
      <circle cx="110" cy="62" r="8" fill="#bae6fd" {...S} />
      <circle cx="190" cy="36" r="10" fill="#c9b8f5" {...S} />
      {/* Paper plane */}
      <g transform="translate(166 26) rotate(-18)">
        <polygon points="-14,6 16,-4 -6,12" fill="#fff" {...S} />
        <polygon points="-6,12 16,-4 -2,4" fill="#c6f135" {...S} strokeWidth="1.8" />
      </g>
      {/* Magnifying glass */}
      <g transform="translate(106 60)">
        <line x1="19" y1="19" x2="40" y2="40" stroke="#111" strokeWidth="11" strokeLinecap="round" />
        <line x1="19" y1="19" x2="40" y2="40" stroke="#c9b8f5" strokeWidth="6" strokeLinecap="round" />
        <circle r="24" fill="#fff" {...S} />
        <circle r="17" fill="#d9f99d" {...S} strokeWidth="1.8" />
        <path d="M -8 -7 Q -2 -12 5 -8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </g>
      <Sparkle x={52} y={30} s={8} fill="#fef08a" />
      <Sparkle x={182} y={88} s={7} fill="#fff" />
      <Cloud x={64} y={96} s={0.7} />
    </svg>
  ),

  // 3. IP Addresses — Cute house + IPv4/IPv6 badges + map pin
  3: () => (
    <svg viewBox="0 0 220 120" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="120" fill="#e9e2fc" />
      <GridBg id={3} opacity={0.14} />
      <Cloud x={40} y={28} s={0.7} />
      <Cloud x={182} y={26} s={0.65} />
      {/* House */}
      <g transform="translate(110 72)">
        <rect x="-32" y="-12" width="64" height="44" rx="4" fill="#fff" {...S} />
        <polygon points="-42,-10 0,-42 42,-10" fill="#c6f135" {...S} />
        <rect x="-10" y="6" width="20" height="26" rx="3" fill="#c9b8f5" {...S} />
        <circle cx="5" cy="19" r="2" fill="#111" />
        <rect x="-24" y="-2" width="10" height="10" rx="2" fill="#bae6fd" {...S} strokeWidth="1.8" />
        <rect x="14" y="-2" width="10" height="10" rx="2" fill="#bae6fd" {...S} strokeWidth="1.8" />
      </g>
      {/* IPv4 pill */}
      <g transform="translate(18 52)">
        <rect width="46" height="22" rx="6" fill="#fef08a" {...S} />
        <text x="23" y="15" textAnchor="middle" fontSize="11" fontWeight="900" fill="#111" fontFamily="sans-serif">IPv4</text>
      </g>
      {/* IPv6 pill */}
      <g transform="translate(156 58)">
        <rect width="46" height="22" rx="6" fill="#f9c6e8" {...S} />
        <text x="23" y="15" textAnchor="middle" fontSize="11" fontWeight="900" fill="#111" fontFamily="sans-serif">IPv6</text>
      </g>
      <Sparkle x={156} y={32} s={7} fill="#c6f135" />
      <Sparkle x={54} y={96} s={6} fill="#fff" />
    </svg>
  ),

  // 4. DNS Records — Stacked colorful index cards
  4: () => (
    <svg viewBox="0 0 220 120" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="120" fill="#e0f2fe" />
      <GridBg id={4} opacity={0.14} />
      {/* Back card */}
      <g transform="translate(120 58) rotate(8)">
        <rect x="-46" y="-28" width="92" height="58" rx="8" fill="#f9c6e8" {...S} />
        <text x="28" y="-12" fontSize="12" fontWeight="900" fill="#111" fontFamily="sans-serif">MX</text>
      </g>
      {/* Middle card */}
      <g transform="translate(102 62) rotate(-6)">
        <rect x="-46" y="-28" width="92" height="58" rx="8" fill="#c9b8f5" {...S} />
        <text x="-36" y="-12" fontSize="12" fontWeight="900" fill="#111" fontFamily="sans-serif">TXT</text>
      </g>
      {/* Front card */}
      <g transform="translate(110 66)">
        <rect x="-50" y="-30" width="100" height="60" rx="8" fill="#fff" {...S} />
        <rect x="-40" y="-20" width="24" height="16" rx="4" fill="#c6f135" {...S} strokeWidth="1.8" />
        <text x="-28" y="-8" textAnchor="middle" fontSize="10" fontWeight="900" fill="#111" fontFamily="sans-serif">A</text>
        <line x1="-8" y1="-12" x2="38" y2="-12" {...S} strokeWidth="2.2" />
        <line x1="-40" y1="6" x2="38" y2="6" {...S} strokeWidth="2" opacity="0.5" />
        <line x1="-40" y1="16" x2="22" y2="16" {...S} strokeWidth="2" opacity="0.5" />
      </g>
      <Sparkle x={38} y={28} s={8} fill="#fef08a" />
      <Sparkle x={184} y={32} s={7} fill="#fff" />
      <Sparkle x={186} y={96} s={6} fill="#c6f135" />
    </svg>
  ),

  // 5. DNS TTL & Caching — Cute stopwatch + lightning bolt
  5: () => (
    <svg viewBox="0 0 220 120" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="120" fill="#ecfccb" />
      <GridBg id={5} opacity={0.14} />
      <Cloud x={40} y={88} s={0.75} />
      <Cloud x={182} y={30} s={0.65} />
      {/* Stopwatch */}
      <g transform="translate(106 66)">
        <rect x="-10" y="-44" width="20" height="8" rx="3" fill="#c9b8f5" {...S} />
        <line x1="22" y1="-32" x2="30" y2="-40" stroke="#111" strokeWidth="6" strokeLinecap="round" />
        <circle r="34" fill="#fff" {...S} />
        <circle r="27" fill="#e9e2fc" {...S} strokeWidth="1.8" />
        <path d="M 0 0 L 0 -18" {...S} strokeWidth="3" />
        <path d="M 0 0 L 14 8" {...S} strokeWidth="3" />
        <circle r="4" fill="#111" />
        {/* Refresh arc */}
        <path d="M 38 -8 A 40 40 0 0 1 28 30" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Lightning bolt */}
      <g transform="translate(166 72)">
        <polygon points="4,-20 -10,2 0,2 -6,20 12,-4 2,-4" fill="#fef08a" {...S} />
      </g>
      <Sparkle x={52} y={30} s={8} fill="#fff" />
      <Sparkle x={152} y={32} s={6} fill="#f9c6e8" />
    </svg>
  ),

  // 6. DNS Propagation — Globe + radio waves + rocket
  6: () => (
    <svg viewBox="0 0 220 120" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="120" fill="#ede9fe" />
      <GridBg id={6} opacity={0.14} />
      {/* Propagation waves */}
      <circle cx="104" cy="68" r="46" fill="none" stroke="#111" strokeWidth="1.8" strokeDasharray="5 5" opacity="0.5" />
      <circle cx="104" cy="68" r="35" fill="none" stroke="#a78bfa" strokeWidth="3" opacity="0.7" />
      {/* Globe */}
      <g transform="translate(104 68)">
        <circle r="24" fill="#c6f135" {...S} />
        <ellipse rx="11" ry="24" fill="none" {...S} strokeWidth="1.8" />
        <line x1="-24" y1="0" x2="24" y2="0" {...S} strokeWidth="1.8" />
      </g>
      {/* Tiny rocket */}
      <g transform="translate(168 38) rotate(35)">
        <path d="M 0 -22 C 10 -10 10 6 8 16 H -8 C -10 6 -10 -10 0 -22 Z" fill="#fff" {...S} />
        <path d="M -8 8 L -16 18 L -6 16 Z" fill="#f9c6e8" {...S} strokeWidth="1.8" />
        <path d="M 8 8 L 16 18 L 6 16 Z" fill="#f9c6e8" {...S} strokeWidth="1.8" />
        <circle cx="0" cy="-2" r="4.5" fill="#bae6fd" {...S} strokeWidth="1.8" />
        <path d="M -4 16 Q 0 28 4 16" fill="#fef08a" {...S} strokeWidth="1.6" />
      </g>
      <Cloud x={38} y={32} s={0.7} />
      <Sparkle x={52} y={88} s={7} fill="#fff" />
      <Sparkle x={184} y={90} s={7} fill="#c6f135" />
    </svg>
  ),

  // 7. Domain Registrar vs DNS Provider — Two cute buildings + key bridge
  7: () => (
    <svg viewBox="0 0 220 120" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="120" fill="#fce7f3" />
      <GridBg id={7} opacity={0.12} />
      {/* Bridge line */}
      <line x1="78" y1="68" x2="142" y2="68" stroke="#111" strokeWidth="2.5" strokeDasharray="5 5" />
      {/* Left: Registrar shop */}
      <g transform="translate(52 68)">
        <rect x="-28" y="-22" width="56" height="54" rx="5" fill="#fff" {...S} />
        <path d="M -32 -22 H 32 L 26 -8 H -26 Z" fill="#c6f135" {...S} />
        <rect x="-10" y="6" width="20" height="26" rx="3" fill="#c9b8f5" {...S} />
        <rect x="-20" y="-2" width="12" height="10" rx="2" fill="#bae6fd" {...S} strokeWidth="1.6" />
        <rect x="8" y="-2" width="12" height="10" rx="2" fill="#bae6fd" {...S} strokeWidth="1.6" />
      </g>
      {/* Right: DNS tower */}
      <g transform="translate(168 62)">
        <rect x="-26" y="-28" width="52" height="66" rx="6" fill="#c9b8f5" {...S} />
        <rect x="-16" y="-18" width="32" height="12" rx="3" fill="#fff" {...S} strokeWidth="1.8" />
        <circle cx="-8" cy="-12" r="2.2" fill="#c6f135" />
        <circle cx="0" cy="-12" r="2.2" fill="#f9c6e8" />
        <rect x="-16" y="0" width="32" height="12" rx="3" fill="#fff" {...S} strokeWidth="1.8" />
        <circle cx="-8" cy="6" r="2.2" fill="#bae6fd" />
        <circle cx="0" cy="6" r="2.2" fill="#c6f135" />
        <rect x="-16" y="18" width="32" height="12" rx="3" fill="#fff" {...S} strokeWidth="1.8" />
        <circle cx="-8" cy="24" r="2.2" fill="#f9c6e8" />
      </g>
      {/* Center badge */}
      <circle cx="110" cy="68" r="14" fill="#fef08a" {...S} />
      <text x="110" y="72" textAnchor="middle" fontSize="11" fontWeight="900" fill="#111" fontFamily="sans-serif">VS</text>
      <Sparkle x={110} y={24} s={8} fill="#fff" />
      <Sparkle x={30} y={24} s={6} fill="#c6f135" />
    </svg>
  ),

  // 8. Nameservers & Delegation — Hierarchy tree of cute server nodes
  8: () => (
    <svg viewBox="0 0 220 120" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="120" fill="#e0f2fe" />
      <GridBg id={8} opacity={0.14} />
      {/* Tree lines */}
      <path d="M 110 34 V 54 M 110 54 H 52 V 76 M 110 54 H 110 V 76 M 110 54 H 168 V 76" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Root node */}
      <g transform="translate(110 28)">
        <rect x="-28" y="-13" width="56" height="26" rx="8" fill="#c6f135" {...S} />
        <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="900" fill="#111" fontFamily="sans-serif">ROOT</text>
      </g>
      {/* Child nodes */}
      {[
        { x: 52, label: 'NS1', fill: '#c9b8f5' },
        { x: 110, label: 'NS2', fill: '#f9c6e8' },
        { x: 168, label: 'NS3', fill: '#fef08a' },
      ].map((n) => (
        <g key={n.label} transform={`translate(${n.x} 84)`}>
          <rect x="-22" y="-16" width="44" height="32" rx="7" fill={n.fill} {...S} />
          <circle cx="-10" cy="-4" r="2.5" fill="#111" />
          <circle cx="-2" cy="-4" r="2.5" fill="#fff" />
          <text x="0" y="10" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#111" fontFamily="sans-serif">{n.label}</text>
        </g>
      ))}
      <Sparkle x={38} y={32} s={7} fill="#fff" />
      <Sparkle x={182} y={32} s={8} fill="#fef08a" />
    </svg>
  ),

  // 9. Email DNS Records — Cute winged envelope + shield badge
  9: () => (
    <svg viewBox="0 0 220 120" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="120" fill="#fef9c3" />
      <GridBg id={9} opacity={0.14} />
      <Cloud x={34} y={30} s={0.7} />
      <Cloud x={186} y={92} s={0.65} />
      {/* Envelope */}
      <g transform="translate(102 64) rotate(-6)">
        <rect x="-46" y="-28" width="92" height="56" rx="8" fill="#fff" {...S} />
        <path d="M -44 -26 L 0 6 L 44 -26" fill="#c9b8f5" {...S} />
        <path d="M -44 26 L -14 0 M 44 26 L 14 0" fill="none" {...S} strokeWidth="2" opacity="0.4" />
      </g>
      {/* Shield checkmark */}
      <g transform="translate(158 58)">
        <path d="M 0 -24 L 22 -14 V 6 C 22 20 10 28 0 32 C -10 28 -22 20 -22 6 V -14 Z" fill="#c6f135" {...S} />
        <path d="M -8 2 L -2 8 L 10 -6" fill="none" stroke="#111" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Sparkle x={60} y={24} s={8} fill="#f9c6e8" />
      <Sparkle x={42} y={88} s={7} fill="#fff" />
      <Sparkle x={188} y={28} s={6} fill="#c9b8f5" />
    </svg>
  ),

  // 10. DNS Troubleshooting — Cute terminal window + wrench + check
  10: () => (
    <svg viewBox="0 0 220 120" className="w-full h-full block" aria-hidden="true">
      <rect width="220" height="120" fill="#e9e2fc" />
      <GridBg id={10} opacity={0.14} />
      {/* Terminal window */}
      <g transform="translate(100 62)">
        <rect x="-56" y="-36" width="112" height="72" rx="9" fill="#fff" {...S} />
        <path d="M -56 -20 H 56" {...S} />
        <circle cx="-42" cy="-28" r="3.5" fill="#f9c6e8" {...S} strokeWidth="1.5" />
        <circle cx="-30" cy="-28" r="3.5" fill="#fef08a" {...S} strokeWidth="1.5" />
        <circle cx="-18" cy="-28" r="3.5" fill="#c6f135" {...S} strokeWidth="1.5" />
        <text x="-44" y="-1" fontSize="12" fontWeight="900" fill="#111" fontFamily="monospace">&gt; dig ok</text>
        <rect x="-44" y="8" width="54" height="7" rx="3.5" fill="#c6f135" {...S} strokeWidth="1.6" />
        <rect x="-44" y="20" width="38" height="7" rx="3.5" fill="#bae6fd" {...S} strokeWidth="1.6" />
      </g>
      {/* Cute wrench */}
      <g transform="translate(166 72) rotate(-32)">
        <rect x="-6" y="-20" width="12" height="44" rx="5" fill="#c6f135" {...S} />
        <circle cx="0" cy="-22" r="12" fill="#c6f135" {...S} />
        <rect x="-5" y="-36" width="10" height="14" fill="#e9e2fc" />
        <path d="M -5 -33 V -22 H 5 V -33" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Sparkle x={172} y={24} s={8} fill="#fef08a" />
      <Sparkle x={28} y={32} s={7} fill="#fff" />
      <Sparkle x={30} y={96} s={6} fill="#c6f135" />
    </svg>
  ),
};

export default function ArticleIllustration({ id }) {
  const Svg = ILLUSTRATIONS[id];
  return Svg ? <Svg /> : null;
}
