// La goose : dessin et bulle de dialogue.
import { esc, nb } from './ui.js';

const INK = '#4A3A36';

const EYES = {
  normal: `<g class="goose-blink"><circle cx="71" cy="49" r="8" fill="${INK}"/><circle cx="73.5" cy="46" r="3" fill="#fff"/><circle cx="68.5" cy="52" r="1.4" fill="#fff"/><path d="M78 45l6-3M79 49l6-.5" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/></g>`,
  happy: `<path d="M62 52q8-10 16 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  worried: `<circle cx="71" cy="51" r="8" fill="${INK}"/><circle cx="73.5" cy="48" r="3.2" fill="#fff"/><circle cx="68" cy="54" r="1.8" fill="#fff"/><path d="M61 37q8-6 15-2" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path d="M96 30q8 10 0 14-8-4 0-14z" fill="#A9DCF5" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`,
};

const BEAKS = {
  closed: `<path d="M50 50Q26 48 15 62q-2 7 6 7 18 1 31-4z" fill="#FFA63D" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M20 63q14 1 28-3" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
  open: `<path d="M52 62Q34 68 24 82q14 6 32-8z" fill="#F08A24" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M50 66q-10 3-17 11 9 1 18-6z" fill="#FF7F9C"/><path d="M50 46Q26 40 11 52q-1 8 8 8 20 3 33 4z" fill="#FFA63D" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`,
};

const SHAPE = `<path d="M148 140q28-6 40-28 6 34-20 52z"/><ellipse cx="124" cy="158" rx="55" ry="41"/><path d="M53 66C66 92 74 118 70 150L140 122C116 116 104 92 106 58z"/><circle cx="78" cy="52" r="29"/>`;

/** Dessin SVG de la goose. `mood` : normal, happy, worried ou honk. */
export function gooseSvg(mood = 'normal') {
  const eyes = EYES[mood === 'honk' ? 'happy' : mood] ?? EYES.normal;
  const beak = mood === 'honk' ? BEAKS.open : BEAKS.closed;
  return `<svg viewBox="0 0 200 222" class="goose goose-${mood}" role="img" aria-label="La goose">
    <g stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="#FFA63D">
      <path d="M107 192v12q-14 2-18 12 6 2 9-2 5 5 10 1 5 3 9-1-2-8-6-10v-12zM139 192v12q-14 2-18 12 6 2 9-2 5 5 10 1 5 3 9-1-2-8-6-10v-12z" stroke-width="3.5"/></g>
    <g class="goose-body">
      <g fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round">${SHAPE}</g>
      <g fill="#FFFDF8" stroke="#FFFDF8">${SHAPE}</g>
      <path class="goose-wing" d="M108 146q34-16 60 2-8 34-40 32-20-4-20-34z" fill="#F3E9E0" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M136 168q12-2 18-10M128 158q12 0 20-8" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>
      <circle cx="84" cy="64" r="7.5" fill="#FFB3C7" opacity=".85"/>
      ${eyes}${beak}
      <g fill="#FF8FB3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M92 106q-22-16-24 0 0 18 24 4z"/><path d="M92 106q20-20 25-4 1 17-25 8z"/><circle cx="92" cy="108" r="5.5"/></g>
    </g></svg>`;
}

const dock = document.getElementById('goose');
let onPoke = () => {};
let hideTimer;

/** Affiche la goose dans l'emplacement de la page s'il existe, sinon en bas de l'écran. */
export function placeGoose(slot, poke) {
  onPoke = poke;
  dock.className = slot ? 'goose-dock inline' : 'goose-dock floating';
  (slot ?? document.body).append(dock);
}

export const hideGoose = () => { dock.className = 'goose-dock hidden'; document.body.append(dock); };

/** Fait parler la goose. En bas d'écran, la bulle s'efface toute seule. */
export function say(text, mood = 'normal') {
  dock.innerHTML = `<p class="bubble" role="status">${esc(nb(text))}</p><button type="button" class="goose-button" aria-label="Un autre conseil">${gooseSvg(mood)}</button>`;
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    if (dock.classList.contains('floating')) dock.querySelector('.bubble')?.remove();
  }, 7000);
}

dock.addEventListener('click', () => onPoke());
