// Panneaux partagés : fiche d'un aliment, d'une catégorie, d'un symptôme, d'un repas passé.
import { foodKey } from './detect.js';
import { newId } from './store.js';
import {
  addEntry, allCategories, analysis, catNames, category, colorsOf, commit, effectOf, foodsOf, meal, refresh, removeEntry, segments, state, symptom, updateEntry, upsert,
} from './state.js';
import { cap, closeTooltip, esc, nb, paint, plural, shortDate, sheet, time, toast, toField, tooltip } from './ui.js';

const SWATCHES = ['#E63946', '#F28482', '#FFB703', '#C5E063', '#06A77D', '#0081A7', '#5E60CE', '#C77DFF', '#A47148', '#6C757D'];
const EMOJIS = ['✨', '🤕', '🥵', '🥶', '😵‍💫', '😮‍💨', '🩸', '💓', '🧠', '😢', '😤', '🌙'];

export const dot = (food, extra = '') => `<span class="dot" style="${paint(colorsOf(food))}" ${extra}></span>`;
export const catChip = (c) => `<span class="chip"><span class="dot" style="background:${c.color}"></span>${esc(c.name)}</span>`;

/** Texte d'un repas avec chaque aliment surligné. Les mots inconnus proposent leur classement. */
export function highlighted(text) {
  return segments(text).map((s) => {
    if (s.type === 'text') return esc(s.text);
    if (s.type === 'unknown') return `<button type="button" class="word unknown" data-unknown="${esc(s.text)}">${esc(s.text)}<b>+</b></button>`;
    return `<button type="button" class="word${s.food.cats.length ? '' : ' neutral'}" style="${paint(colorsOf(s.food), 'linear')}" data-food="${esc(s.food.label)}">${esc(s.text)}</button>`;
  }).join('');
}

/** Pastilles d'un repas, une par aliment ; un appui affiche le nom de l'aliment. */
export const mealDots = (text) => foodsOf(text).map((f) => `<button type="button" class="dot-button" data-tip="${esc(f.label)}" aria-label="${esc(cap(f.label))}">${dot(f)}</button>`).join('');

/** Affiche l'infobulle d'une pastille `data-tip`. */
export function showFoodTip(target) {
  const food = foodsOf(target.dataset.tip)[0];
  if (food) tooltip(target, `<strong>${esc(cap(food.label))}</strong><br>${esc(catNames(food))}`);
}

/** Création ou modification d'une catégorie. */
export function categorySheet(existing, done = refresh) {
  const color = existing?.color ?? SWATCHES.find((c) => !allCategories().some((x) => x.color.toLowerCase() === c.toLowerCase())) ?? SWATCHES[0];
  const dialog = sheet(`<h2>${existing ? 'Modifier la catégorie' : 'Nouvelle catégorie'}</h2>
    <form class="stack"><label>Nom<input name="name" maxlength="40" required value="${esc(existing?.name ?? '')}" placeholder="Ex. Fermenté" autocomplete="off"></label>
    <fieldset><legend>Couleur</legend><div class="swatches">${SWATCHES.map((c) => `<button type="button" class="swatch" data-color="${c}" style="background:${c}" aria-label="Couleur ${c}"></button>`).join('')}
    <label class="swatch custom" aria-label="Autre couleur"><input type="color" name="color" value="${color}"></label></div></fieldset>
    <button class="primary">Enregistrer</button>${existing ? '<button type="button" class="danger" data-remove>Supprimer la catégorie</button>' : ''}</form>`);
  const form = dialog.querySelector('form');
  const mark = () => dialog.querySelectorAll('[data-color]').forEach((b) => b.classList.toggle('on', b.dataset.color.toLowerCase() === form.color.value.toLowerCase()));
  mark();
  form.color.addEventListener('input', mark);
  dialog.addEventListener('click', (e) => {
    const { color: chosen } = e.target.dataset;
    if (chosen) { form.color.value = chosen; mark(); }
    if ('remove' in e.target.dataset) {
      upsert('categories', { id: existing.id, name: existing.name, color: existing.color, removed: true });
      dialog.close();
      toast(`« ${existing.name} » supprimée`, { Annuler: () => { upsert('categories', { id: existing.id, name: existing.name, color: existing.color, removed: false }); refresh(); } });
      done();
    }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    if (!name) return;
    const item = { id: existing?.id ?? `perso-${newId()}`, name, color: form.color.value, removed: false };
    upsert('categories', item);
    dialog.close();
    done(item);
  });
}

/**
 * Fiche d'un aliment : effet possible, bilan personnel et classement.
 * @param {string} name nom de l'aliment, connu ou non
 * @param {(newName: string) => void} [saved] appelée après l'enregistrement du classement
 */
export function foodSheet(name, saved = refresh) {
  const food = foodsOf(name)[0];
  const chosen = new Set(food?.cats);
  const past = food && analysis().pairs.find((p) => p.kind === 'food' && p.id === food.id && p.symptom === 'any');
  const own = food && state.foods.find((f) => foodKey(f.name) === food.id);
  const dialog = sheet(`${food
    ? `<h2>${dot(food)} ${esc(cap(food.label))}</h2><p>${esc(effectOf(food))}</p>
      ${food.cats.length ? `<ul class="effects">${food.cats.map((c) => category(c)).map((c) => `<li><span class="dot" style="background:${c.color}"></span><span><strong>${esc(c.name)}</strong>${c.effect ? `<small>${esc(nb(c.effect))}</small>` : ''}</span></li>`).join('')}</ul>` : ''}
      ${past ? `<p class="note">Chez toi : noté ${past.n} fois, suivi d'un symptôme ${past.hits} fois.</p>` : ''}`
    : `<h2>C'est quoi, « ${esc(name)} » ?</h2><p>Dis-moi ce qu'il y a dedans et je m'en souviendrai pour toujours.</p>`}
    <details ${food ? '' : 'open'}><summary>${food ? 'Changer ses couleurs' : 'Ses catégories'}</summary><form class="stack">
      ${food ? '' : `<label>Nom<input name="name" maxlength="80" required value="${esc(name)}" autocomplete="off"></label>`}
      <div class="toggles" id="cats"></div>
      <p class="hint">Aucune catégorie choisie : l'aliment sera « neutre ».</p>
      <button class="primary">Enregistrer</button>${own ? '<button type="button" class="danger" data-forget>Oublier mon classement</button>' : ''}</form></details>`);
  const draw = () => {
    dialog.querySelector('#cats').innerHTML = `${allCategories().map((c) => `<button type="button" class="chip toggle" aria-pressed="${chosen.has(c.id)}" data-cat="${esc(c.id)}"><span class="dot" style="background:${c.color}"></span>${esc(c.name)}</button>`).join('')}
      <button type="button" class="chip toggle new" data-new-cat>+ Nouvelle catégorie</button>`;
  };
  draw();
  dialog.addEventListener('click', (e) => {
    const cat = e.target.closest('[data-cat]')?.dataset.cat;
    if (cat) { chosen.has(cat) ? chosen.delete(cat) : chosen.add(cat); draw(); }
    if (e.target.closest('[data-new-cat]')) categorySheet(null, (c) => { if (c) chosen.add(c.id); draw(); });
    if (e.target.closest('[data-forget]')) {
      commit((s) => ({ foods: s.foods.filter((f) => f !== own) }));
      dialog.close();
      saved(name);
    }
  });
  dialog.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const label = food ? food.name : e.target.elements.name.value.trim();
    if (!foodKey(label)) return;
    commit((s) => ({ foods: [...s.foods.filter((f) => foodKey(f.name) !== foodKey(label)), { name: label, cats: [...chosen], tip: '' }] }));
    dialog.close();
    saved(food ? name : label);
  });
}

/** Ajout d'un symptôme personnel. */
export function newSymptomSheet() {
  let emoji = EMOJIS[0];
  const dialog = sheet(`<h2>Nouveau symptôme</h2><form class="stack"><label>Nom<input name="name" maxlength="40" required placeholder="Ex. Mal de tête" autocomplete="off"></label>
    <fieldset><legend>Petit dessin</legend><div class="swatches">${EMOJIS.map((x) => `<button type="button" class="swatch emoji" data-emoji="${x}">${x}</button>`).join('')}</div></fieldset><button class="primary">Ajouter</button></form>`);
  const mark = () => dialog.querySelectorAll('[data-emoji]').forEach((b) => b.classList.toggle('on', b.dataset.emoji === emoji));
  mark();
  dialog.addEventListener('click', (e) => { if (e.target.dataset.emoji) { emoji = e.target.dataset.emoji; mark(); } });
  dialog.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = e.target.elements.name.value.trim();
    if (!name) return;
    upsert('symptoms', { id: `perso-${newId()}`, name, emoji, removed: false });
    dialog.close();
    refresh();
  });
}

/** Supprime une entrée en laissant la possibilité d'annuler. */
export function removeWithUndo(entry) {
  removeEntry(entry.id);
  refresh();
  toast('Supprimé', { Annuler: () => { addEntry(entry); refresh(); } });
}

/** Heure, intensité et note d'un symptôme déjà enregistré. */
export function symptomSheet(id) {
  const entry = state.entries.find((e) => e.id === id);
  if (!entry) return;
  const s = symptom(entry.symptom);
  const dialog = sheet(`<h2>${s.emoji} ${esc(s.name)}</h2><form class="stack"><label>Quand<input type="datetime-local" name="at" required value="${toField(entry.at)}"></label>
    <fieldset><legend>Intensité (facultatif)</legend><div class="segmented">${['Léger', 'Moyen', 'Fort'].map((l, i) => `<label><input type="radio" name="intensity" value="${i + 1}" ${entry.intensity === i + 1 ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div></fieldset>
    <label>Note<textarea name="note" rows="2" maxlength="500" placeholder="Ce que tu ressens, le contexte…">${esc(entry.note ?? '')}</textarea></label>
    <button class="primary">Enregistrer</button><button type="button" class="danger" data-remove>Supprimer</button></form>`);
  dialog.querySelector('[data-remove]').addEventListener('click', () => { dialog.close(); removeWithUndo(entry); });
  dialog.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const { at, intensity, note } = e.target.elements;
    const when = new Date(at.value).getTime();
    if (when > Date.now() + 60000) { toast('Cette heure est dans le futur !'); return; }
    updateEntry(id, { at: toField(entry.at) === at.value ? entry.at : when, intensity: Number(intensity.value) || 0, note: note.value.trim() });
    dialog.close();
    refresh();
  });
}

/** Détail d'un repas passé. */
export function mealSheet(id) {
  const entry = state.entries.find((e) => e.id === id);
  if (!entry) return;
  const foods = foodsOf(entry.text);
  const cats = [...new Set(foods.flatMap((f) => f.cats))].map(category);
  const m = meal(entry.meal);
  const dialog = sheet(`<h2>${m.emoji} ${esc(m.name)} du ${shortDate(entry.at)}</h2><p class="hint">à ${time(entry.at)} · ${plural(foods.length, 'aliment')}</p>
    <p class="mirror">${highlighted(entry.text)}</p><p class="hint">Touche un aliment pour voir son effet possible.</p>
    <p class="cats">${cats.map(catChip).join('')}</p>
    <div class="row"><a class="secondary" href="#/repas/${esc(id)}">Modifier</a><button type="button" class="danger" data-remove>Supprimer</button></div>`);
  dialog.addEventListener('click', (e) => {
    const word = e.target.closest('[data-food],[data-unknown]');
    const reopen = () => { dialog.close(); refresh(); mealSheet(id); };
    if (word) foodSheet(word.dataset.food ?? word.dataset.unknown, (name) => {
      if (word.dataset.unknown && name !== word.dataset.unknown) updateEntry(id, { text: entry.text.replace(word.dataset.unknown, () => name) });
      reopen();
    });
    if (e.target.closest('a')) dialog.close();
    if (e.target.closest('[data-remove]')) { dialog.close(); removeWithUndo(entry); }
  });
}

document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-tip]');
  if (target) { e.stopPropagation(); showFoodTip(target); } else closeTooltip();
}, true);
