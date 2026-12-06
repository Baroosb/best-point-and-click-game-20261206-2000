// Scenes: painted SVG backgrounds and the hotspot definitions for each room.

export function cottageArt() {
  return `<svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice">
    <rect width="960" height="540" fill="#4a3220"/>
    <rect width="960" height="380" fill="#6b4a2c"/>
    <rect y="380" width="960" height="160" fill="#3a2817"/>
    <g stroke="#2e1d0f" stroke-width="3"><path d="M0 100 H960 M0 200 H960 M0 300 H960"/></g>
    <rect x="700" y="40" width="200" height="230" rx="8" fill="#17384a" stroke="#241610" stroke-width="6"/>
    <path d="M716 230 Q780 160 830 200 T900 150 L900 270 L716 270Z" fill="#0e2434"/>
    <circle cx="748" cy="82" r="17" fill="#f3dfae"/><circle cx="742" cy="78" r="14" fill="#17384a"/>
    <g fill="#dfe9f2" opacity=".8"><circle cx="790" cy="70" r="2"/><circle cx="840" cy="110" r="2"/><circle cx="872" cy="66" r="2"/></g>
    <path d="M700 270 L800 200 L900 270" fill="none" stroke="#8fb7cc" stroke-width="2" opacity=".5"/>
    <rect x="60" y="90" width="150" height="210" fill="#54381f" stroke="#241610" stroke-width="5"/>
    <g><rect x="76" y="112" width="118" height="16" fill="#7a5a30"/><rect x="76" y="168" width="118" height="16" fill="#7a5a30"/><rect x="76" y="224" width="118" height="16" fill="#7a5a30"/></g>
    <g fill="#b8431f"><rect x="88" y="88" width="16" height="26" rx="3"/><rect x="112" y="88" width="16" height="26" rx="3"/></g>
    <ellipse cx="150" cy="156" rx="24" ry="10" fill="#c98a4b" stroke="#7a4a1e" stroke-width="2"/>
    <rect x="300" y="70" width="130" height="250" fill="#5d4126" stroke="#241610" stroke-width="5"/>
    <rect x="318" y="92" width="94" height="14" fill="#7a5a30"/>
    <path d="M340 92 L336 62 L356 62 L352 92Z" fill="#5b7186" stroke="#2c3e4f" stroke-width="2"/>
    <rect x="560" y="60" width="90" height="260" rx="6" fill="#3d2c1c" stroke="#150d06" stroke-width="7"/>
    <circle cx="632" cy="195" r="7" fill="#e8a93d"/>
    <rect x="596" y="150" width="34" height="26" rx="3" fill="#241610" stroke="#e8a93d" stroke-width="2"/>
    <rect x="430" y="300" width="180" height="16" rx="4" fill="#54381f"/>
    <rect x="448" y="316" width="12" height="60" fill="#3a2817"/><rect x="580" y="316" width="12" height="60" fill="#3a2817"/>
    <rect x="486" y="272" width="62" height="28" rx="4" fill="#8899aa" stroke="#2c3e4f" stroke-width="2"/>
    <ellipse cx="250" cy="430" rx="120" ry="26" fill="#7a2e22" opacity=".85"/>
    <ellipse cx="800" cy="440" rx="130" ry="24" fill="#5d2430" opacity=".8"/>
    <g stroke="#e8a93d" stroke-width="2" opacity=".55"><path d="M480 40 L470 90 M500 36 L500 84 M520 40 L530 90"/></g>
    <circle cx="500" cy="96" r="13" fill="#ffd970" opacity=".9"/>
  </svg>`;
}

export function lampRoomArt(lampLit) {
  const glow = lampLit
    ? '<circle cx="480" cy="190" r="150" fill="#ffd970" opacity=".38"/><circle cx="480" cy="190" r="70" fill="#ffeeb0" opacity=".8"/>'
    : '';
  const flame = lampLit ? '<ellipse cx="480" cy="190" rx="16" ry="26" fill="#ffdf6b"/><ellipse cx="480" cy="196" rx="7" ry="13" fill="#fff6cf"/>' : '';
  return `<svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice">
    <rect width="960" height="540" fill="#101c2a"/>
    <path d="M0 540 L300 0 L660 0 L960 540Z" fill="#1b2f44"/>
    <g stroke="#0a141f" stroke-width="4"><path d="M120 540 L380 0 M840 540 L580 0 M0 400 H960 M0 260 H960"/></g>
    <rect x="60" y="60" width="170" height="200" rx="80" fill="#0a1a29" stroke="#3c5a74" stroke-width="6"/>
    <rect x="730" y="60" width="170" height="200" rx="80" fill="#0a1a29" stroke="#3c5a74" stroke-width="6"/>
    <path d="M78 220 Q140 150 210 190 L210 260 L78 260Z" fill="#081420"/>
    <circle cx="120" cy="100" r="13" fill="#f3dfae"/>
    ${glow}
    <g><rect x="448" y="330" width="64" height="120" fill="#2c3e4f" stroke="#0a141f" stroke-width="3"/>
    <path d="M420 330 H540 L524 268 H436Z" fill="#3c5a74" stroke="#0a141f" stroke-width="3"/></g>
    <g><circle cx="480" cy="190" r="58" fill="none" stroke="#c9973f" stroke-width="10"/>
    <path d="M480 132 V248 M422 190 H538 M439 149 L521 231 M521 149 L439 231" stroke="#c9973f" stroke-width="6"/></g>
    ${flame}
    <rect x="452" y="168" width="56" height="44" rx="6" fill="#6b5426" stroke="#e8a93d" stroke-width="3"/>
    <circle cx="480" cy="190" r="6" fill="#241610"/>
    <g fill="#8899aa" stroke="#2c3e4f" stroke-width="2">
      <circle cx="330" cy="400" r="34"/><circle cx="630" cy="400" r="34"/><circle cx="480" cy="428" r="24"/>
    </g>
    <g fill="#101c2a"><circle cx="330" cy="400" r="10"/><circle cx="630" cy="400" r="10"/><circle cx="480" cy="428" r="8"/></g>
    <g stroke="#8899aa" stroke-width="5"><path d="M364 400 H456 M504 428 H596 M356 376 L438 340 M604 376 L522 340"/></g>
    <rect y="470" width="960" height="70" fill="#0a141f"/>
    <g stroke="#22364c" stroke-width="3"><path d="M0 495 H960 M0 520 H960"/></g>
  </svg>`;
}

export const SCENES = {
  cottage: {
    name: "Keeper's Cottage",
    hotspots: [
      { id: 'pantry', label: 'Pantry', verb: 'Take', x: 13.5, y: 36, lookKey: 'pantry' },
      { id: 'shelf', label: 'Tool Shelf', verb: 'Take', x: 38, y: 24, lookKey: 'shelf' },
      { id: 'table', label: 'Table', verb: 'Take', x: 54, y: 53, lookKey: 'table' },
      { id: 'cat', label: 'Biscuit the Cat', verb: 'Talk', x: 26, y: 76, lookKey: 'cat' },
      { id: 'marta', label: 'Marta', verb: 'Talk', x: 76, y: 72, lookKey: null },
      { id: 'door', label: 'Lamp-Room Door', verb: 'Use', x: 63, y: 35, lookKey: 'door' },
      { id: 'window', label: 'Storm Window', verb: 'Look', x: 83, y: 28, lookKey: 'window' },
    ],
  },
  lamp: {
    name: 'The Lamp Room',
    hotspots: [
      { id: 'gears', label: 'Clockwork Gears', verb: 'Use', x: 34, y: 74, lookKey: 'gears' },
      { id: 'housing', label: 'Lamp Housing', verb: 'Use', x: 50, y: 35, lookKey: 'housing' },
      { id: 'lamp', label: 'The Great Lamp', verb: 'Use', x: 50, y: 62, lookKey: 'lamp' },
      { id: 'stairs', label: 'Iron Stairs', verb: 'Use', x: 15, y: 82, lookKey: 'stairs' },
    ],
  },
};
