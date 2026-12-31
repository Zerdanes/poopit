// La goose : dessin, bulle de dialogue, balades en bas d'écran et déplacement au doigt.
import { nb } from './ui.js';

const INK = '#4A3A36';

const EYES = {
  normal: `<g class="goose-blink"><circle cx="71" cy="49" r="8" fill="${INK}"/><circle cx="73.5" cy="46" r="3" fill="#fff"/><circle cx="68.5" cy="52" r="1.4" fill="#fff"/><path d="M78 45l6-3M79 49l6-.5" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/></g>`,
  happy: `<path d="M62 52q8-10 16 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  worried: `<circle cx="71" cy="51" r="8" fill="${INK}"/><circle cx="73.5" cy="48" r="3.2" fill="#fff"/><circle cx="68" cy="54" r="1.8" fill="#fff"/><path d="M61 37q8-6 15-2" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path d="M116 34q8 10 0 14-8-4 0-14z" fill="#A9DCF5" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`,
};

const BEAKS = {
  closed: `<path d="M50 50Q26 48 15 62q-2 7 6 7 18 1 31-4z" fill="#FFA63D" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M20 63q14 1 28-3" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
  open: `<path d="M52 62Q34 68 24 82q14 6 32-8z" fill="#F08A24" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M50 66q-10 3-17 11 9 1 18-6z" fill="#FF7F9C"/><path d="M50 46Q26 40 11 52q-1 8 8 8 20 3 33 4z" fill="#FFA63D" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`,
};

const HAT = `<path d="M57 31L86-22 101 34Q79 17 57 31z" fill="#8FD3F4" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <g fill="#FFE27A"><circle cx="84" cy="-3" r="3.4"/><circle cx="77" cy="11" r="3.4"/><circle cx="90" cy="13" r="3.4"/><circle cx="69" cy="21" r="2.8"/></g>
  <circle cx="86" cy="-22" r="8.5" fill="#FF8FB3" stroke="${INK}" stroke-width="3"/>`;

const SHAPE = `<path d="M148 140q28-6 40-28 6 34-20 52z"/><ellipse cx="124" cy="158" rx="55" ry="41"/><path d="M53 66C66 92 74 118 70 150L140 122C116 116 104 92 106 58z"/><circle cx="78" cy="52" r="29"/>`;

const FOOT = 'v12q-14 2-18 12 6 2 9-2 5 5 10 1 5 3 9-1-2-8-6-10v-12z';

const face = (mood) => (EYES[mood === 'honk' ? 'happy' : mood] ?? EYES.normal) + (mood === 'honk' ? BEAKS.open : BEAKS.closed);

/** Dessin SVG de la goose. `mood` : normal, happy, worried ou honk. */
export const gooseSvg = (mood = 'normal') => `<svg viewBox="0 -34 200 256" class="goose" role="img" aria-label="La goose">
    <g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" fill="#FFA63D"><path class="foot-a" d="M107 192${FOOT}"/><path class="foot-b" d="M139 192${FOOT}"/></g>
    <g class="goose-body">
      <g fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round">${SHAPE}</g>
      <g fill="#FFFDF8" stroke="#FFFDF8">${SHAPE}</g>
      <path class="goose-wing" d="M108 146q34-16 60 2-8 34-40 32-20-4-20-34z" fill="#F3E9E0" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M136 168q12-2 18-10M128 158q12 0 20-8" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>
      <circle cx="84" cy="64" r="7.5" fill="#FFB3C7" opacity=".85"/>
      ${HAT}<g class="face">${face(mood)}</g>
      <g fill="#FF8FB3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M92 106q-22-16-24 0 0 18 24 4z"/><path d="M92 106q20-20 25-4 1 17-25 8z"/><circle cx="92" cy="108" r="5.5"/></g>
    </g></svg>`;

let honkTimer;
/** Change l'expression sans redessiner la goose, pour ne pas relancer ses animations. */
export function setMood(svg, mood) {
  clearTimeout(honkTimer);
  svg.querySelector('.face').innerHTML = face(mood);
  svg.classList.toggle('goose-honk', mood === 'honk');
  if (mood === 'honk') honkTimer = setTimeout(() => setMood(svg, 'happy'), 1500);
}

const SIZE = 78;
const EDGE = 8;
const SPEED = 42; // points par seconde

const dock = document.getElementById('goose');
dock.innerHTML = `<div class="walker"><p class="bubble" role="status" hidden></p><button type="button" class="goose-button" aria-label="Un autre conseil">${gooseSvg()}</button></div>`;
const walker = dock.firstElementChild;
const bubble = walker.querySelector('.bubble');
const button = walker.querySelector('button');

let onPoke = () => {};
let x = null; // distance au bord gauche ; elle reste toujours au ras du bas
let bubbleTimer;
let walkTimer;

const floating = () => dock.classList.contains('floating');
const within = (v, min, max) => Math.max(min, Math.min(v, max));
const clampX = (v) => within(v, EDGE, innerWidth - SIZE - EDGE);

function moveTo(newX, seconds = 0) {
  x = newX;
  walker.style.transition = seconds ? `transform ${seconds}s linear` : 'none';
  walker.style.transform = `translateX(${x}px)`;
}

/** S'arrête là où elle se trouve, même au milieu d'une balade. */
function halt() {
  clearTimeout(walkTimer);
  if (!walker.classList.contains('walking')) return;
  walker.classList.remove('walking');
  moveTo(walker.getBoundingClientRect().left);
}

const lookTo = (right) => button.classList.toggle('right', right);

function planWalk(delay = 5000 + Math.random() * 8000) {
  clearTimeout(walkTimer);
  walkTimer = setTimeout(walk, delay);
}

function walk() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!floating() || calm) return;
  if (document.hidden || !bubble.hidden || document.querySelector('dialog')) { planWalk(); return; }
  const roomLeft = x - EDGE;
  const roomRight = innerWidth - SIZE - EDGE - x;
  const right = roomLeft < 60 || (roomRight >= 60 && Math.random() < 0.5);
  const distance = 60 + Math.random() * 140;
  const target = clampX(x + (right ? distance : -distance));
  const seconds = Math.abs(target - x) / SPEED;
  lookTo(right);
  walker.classList.add('walking');
  moveTo(target, seconds);
  walkTimer = setTimeout(() => { walker.classList.remove('walking'); planWalk(); }, seconds * 1000);
}

/** Centre la bulle au-dessus de la goose sans sortir de l'écran. */
function placeBubble() {
  if (bubble.hidden || !floating()) return;
  const left = within(x + SIZE / 2 - bubble.offsetWidth / 2, 10, innerWidth - bubble.offsetWidth - 10);
  bubble.style.left = `${left - x}px`;
  bubble.style.setProperty('--tail', `${x + SIZE / 2 - left}px`);
}

/** Installe la goose dans l'emplacement prévu par la page, sinon en bas de l'écran. */
export function placeGoose(slot, poke, arriving) {
  onPoke = poke;
  const parent = slot ?? document.body;
  if (dock.parentElement !== parent) parent.append(dock);
  dock.className = `goose-dock ${slot ? 'inline' : 'floating'}`;
  if (slot) {
    halt();
    lookTo(false);
    walker.style.transform = 'none';
  } else if (arriving || walker.style.transform === 'none') {
    halt();
    moveTo(clampX(x ?? innerWidth));
    planWalk();
  }
}

export function hideGoose() {
  halt();
  bubble.hidden = true;
  dock.className = 'goose-dock hidden';
  document.body.append(dock);
}

/** Fait parler la goose. En bas d'écran, la bulle s'efface toute seule. */
export function say(text, mood = 'normal') {
  halt();
  bubble.textContent = nb(text);
  bubble.hidden = false;
  setMood(button.firstElementChild, mood);
  placeBubble();
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => {
    if (!floating()) return;
    bubble.hidden = true;
    planWalk(1500);
  }, Math.max(4500, text.length * 70));
}

// Déplacement au doigt, de gauche à droite seulement
let drag = null;
let dragged = false;
button.addEventListener('pointerdown', (e) => {
  dragged = false;
  if (!floating()) return;
  halt();
  drag = { startX: e.clientX, lastX: e.clientX, x };
  button.setPointerCapture(e.pointerId);
});
button.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.startX;
  if (!dragged && Math.abs(dx) < 7) return;
  dragged = true;
  walker.classList.add('held');
  if (Math.abs(e.clientX - drag.lastX) > 4) {
    lookTo(e.clientX > drag.lastX);
    drag.lastX = e.clientX;
  }
  moveTo(clampX(drag.x + dx));
  placeBubble();
});
for (const end of ['pointerup', 'pointercancel']) {
  button.addEventListener(end, () => {
    if (!drag) return;
    drag = null;
    walker.classList.remove('held');
    planWalk();
  });
}
button.addEventListener('click', () => { if (dragged) dragged = false; else onPoke(); });
addEventListener('resize', () => {
  if (!floating()) return;
  halt();
  moveTo(clampX(x));
  placeBubble();
  planWalk();
});
