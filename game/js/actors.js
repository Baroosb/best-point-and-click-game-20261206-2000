// Actors: hand-drawn SVG figures for Pip, Marta and Biscuit, plus walking.

export function pipFigure() {
  return `<svg width="72" height="118" viewBox="0 0 72 118">
    <path d="M36 26 L22 62 L26 108 L33 108 L36 74 L39 108 L46 108 L50 62 Z" fill="#2e5f7a" stroke="#17384a" stroke-width="2"/>
    <path d="M22 62 L14 84 M50 62 L58 84" stroke="#2e5f7a" stroke-width="7" stroke-linecap="round"/>
    <circle cx="36" cy="16" r="12" fill="#e8b98a" stroke="#9a6a3d" stroke-width="1.5"/>
    <path d="M23 13 Q36 -2 49 13 L46 8 Q36 0 26 8 Z" fill="#d95f33"/>
    <path d="M24 14 Q36 6 48 14 L48 10 Q36 2 24 10 Z" fill="#b8431f"/>
    <circle cx="32" cy="16" r="1.6" fill="#241610"/><circle cx="40" cy="16" r="1.6" fill="#241610"/>
    <path d="M31 22 Q36 25 41 22" stroke="#9a6a3d" fill="none" stroke-width="1.5"/>
    <rect x="28" y="34" width="16" height="10" rx="2" fill="#e8a93d"/>
  </svg>`;
}

export function martaFigure() {
  return `<svg width="76" height="118" viewBox="0 0 76 118">
    <path d="M38 30 L20 66 L24 110 L52 110 L56 66 Z" fill="#6d3a54" stroke="#3d1e2e" stroke-width="2"/>
    <path d="M20 66 L10 88 M56 66 L66 88" stroke="#6d3a54" stroke-width="7" stroke-linecap="round"/>
    <circle cx="38" cy="18" r="12" fill="#dbA87c" stroke="#8a5a34" stroke-width="1.5"/>
    <path d="M25 16 Q24 2 38 3 Q52 2 51 16 Q44 8 38 9 Q32 8 25 16Z" fill="#cfd3d6"/>
    <circle cx="34" cy="18" r="1.6" fill="#241610"/><circle cx="42" cy="18" r="1.6" fill="#241610"/>
    <path d="M60 88 L64 110" stroke="#8a6a3d" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
}

export function biscuitFigure() {
  return `<svg width="86" height="52" viewBox="0 0 86 52">
    <ellipse cx="42" cy="36" rx="26" ry="13" fill="#3a3f4a" stroke="#1d2027" stroke-width="2"/>
    <circle cx="66" cy="26" r="12" fill="#3a3f4a" stroke="#1d2027" stroke-width="2"/>
    <path d="M58 18 L56 6 L66 13 M72 17 L76 6 L80 16" fill="#3a3f4a" stroke="#1d2027" stroke-width="1.8"/>
    <path d="M18 34 Q4 30 8 16" stroke="#3a3f4a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="70" cy="25" r="1.8" fill="#ffd970"/><circle cx="61" cy="25" r="1.8" fill="#ffd970"/>
    <path d="M56 34 Q66 40 76 34" stroke="#e8a93d" stroke-width="3" fill="none"/>
    <circle cx="66" cy="39" r="4" fill="none" stroke="#e8a93d" stroke-width="2.4"/>
  </svg>`;
}

// Walk Pip to just beside a hotspot (never on top of the NPC or object
// standing there), then run the action.
export function walkPipTo(pipEl, xPercent, then) {
  const beside = Math.max(7, Math.min(93, xPercent - 7));
  pipEl.style.left = beside + '%';
  window.setTimeout(then, 360);
}

export function makeActor(className, figureHtml, name, leftPercent, bottom) {
  const wrap = document.createElement('div');
  wrap.className = 'actor ' + className;
  wrap.style.left = leftPercent + '%';
  if (bottom) wrap.style.bottom = bottom;
  wrap.innerHTML = figureHtml + '<div class="actor-name">' + name + '</div>';
  return wrap;
}
