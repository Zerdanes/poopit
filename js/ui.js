// Outils d'affichage partagés : échappement, dates, pastilles, panneaux, messages, partage de fichier.

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** Espaces insécables avant la ponctuation double, pour ne jamais laisser un « ! » seul sur sa ligne. */
export const nb = (s) => s.replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const plural = (n, word) => `${n} ${word}${n > 1 && !/[sx]$/.test(word) ? 's' : ''}`;
const recent = [];
/** Choisit au hasard, en évitant les phrases dites récemment. */
export function pick(list) {
  const fresh = list.filter((x) => !recent.includes(x));
  const choice = (fresh.length ? fresh : list)[Math.floor(Math.random() * (fresh.length || list.length))];
  if (typeof choice === 'string' && choice.length > 12) recent.push(choice);
  if (recent.length > 25) recent.shift();
  return choice;
}

const two = (n) => String(n).padStart(2, '0');
export const time = (ms) => new Date(ms).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
export const shortDate = (ms) => new Date(ms).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
export const longDate = (ms) => cap(new Date(ms).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
export const dayKey = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`; };
/** Valeur d'un champ `datetime-local`, à l'heure du téléphone. */
export const toField = (ms) => { const d = new Date(ms); return `${dayKey(ms)}T${two(d.getHours())}:${two(d.getMinutes())}`; };

/** Fond d'une pastille : une part de couleur par catégorie. */
export function paint(colors, kind = 'conic') {
  if (!colors.length) return 'background:var(--neutral)';
  const step = 100 / colors.length;
  const stops = colors.map((c, i) => `${c} ${i * step}% ${(i + 1) * step}%`).join(',');
  return `background:${kind === 'conic' ? 'conic-gradient(' : 'linear-gradient(100deg,'}${stops})`;
}

/** Ouvre un panneau en bas d'écran et renvoie son élément. Un appui à côté le ferme. */
export function sheet(html) {
  const dialog = document.createElement('dialog');
  dialog.className = 'sheet';
  dialog.innerHTML = `<div class="sheet-body"><button type="button" class="sheet-close" data-close aria-label="Fermer">✕</button>${html}</div>`;
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target.closest('[data-close]')) dialog.close(); });
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}

let toastTimer;
/** Message en haut d'écran, avec des actions facultatives `{ libellé: fonction }`. */
export function toast(message, actions = {}, duration = 7000) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.innerHTML = `<span>${esc(nb(message))}</span>`;
  for (const [label, run] of Object.entries(actions)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', () => { el.remove(); run(); });
    el.append(b);
  }
  (document.querySelector('dialog[open]') ?? document.body).append(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.remove(), duration);
}

let tip;
/** Infobulle au-dessus (ou en dessous) d'un élément. */
export function tooltip(anchor, html) {
  tip?.remove();
  tip = document.createElement('div');
  tip.className = 'tip';
  tip.setAttribute('role', 'status');
  tip.innerHTML = html;
  (anchor.closest('dialog') ?? document.body).append(tip);
  const a = anchor.getBoundingClientRect();
  const t = tip.getBoundingClientRect();
  tip.style.left = `${Math.min(Math.max(8, a.left + a.width / 2 - t.width / 2), innerWidth - t.width - 8)}px`;
  tip.style.top = `${a.top - t.height - 8 > 8 ? a.top - t.height - 8 : a.bottom + 8}px`;
}
export const closeTooltip = () => { tip?.remove(); tip = null; };
addEventListener('scroll', closeTooltip, { passive: true, capture: true });

/** Sur téléphone, partage un fichier (Fichiers, Mail, AirDrop…) ; sur ordinateur, le télécharge. Renvoie faux si l'utilisatrice annule. */
export async function shareFile(content, name, type) {
  const file = new File([content], name, { type });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: name });
      return true;
    } catch (error) {
      if (error.name === 'AbortError') return false;
    }
  }
  const url = URL.createObjectURL(file);
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return true;
}
