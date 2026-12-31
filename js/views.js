// Pages de l'app. Chaque vue remplit `root` et renvoie ce que la goose dit en arrivant.
import { MEALS, NEUTRAL, NEUTRAL_MEALS } from './data.js';
import { foodKey, suggest } from './detect.js';
import { gooseSvg, say, setMood } from './goose.js';
import { buildReport, LEVELS } from './report.js';
import { categorySheet, dot, foodSheet, highlighted, mealDots, mealSheet, newSymptomSheet, quickSheet, symptomSheet } from './sheets.js';
import { MIN_MEALS, suspects, wellTolerated } from './stats.js';
import {
  addEntry, allCategories, allFoods, allSymptoms, analysis, category, commit, effectOf, foodIndex, foodsOf, meal, meals, quickButtons, refresh, removeEntry, segments, state, symptom, symptomEntries, updateEntry, upsert, usage,
} from './state.js';
import { clean, merge, needsBackup } from './store.js';
import { ADVICE, FACTS, GREETINGS, HOME_PHRASES, HOUR_PHRASES, MEAL_REACTIONS, MEAL_SAVED, NEUTRAL_REACTIONS, SYMPTOM_ADVICE } from './texts.js';
import { cap, dayKey, esc, longDate, nb, paint, pick, plural, shareFile, sheet, shortDate, time, toast, toField } from './ui.js';

const DAY = 86400e3;
const go = (path) => { location.hash = `#/${path}`; };
const isToday = (ms) => dayKey(ms) === dayKey(Date.now());

function mealForNow() {
  const h = new Date().getHours();
  if (h >= 5 && h < 11) return 'petitdej';
  if (h >= 11 && h < 15) return 'dejeuner';
  if (h >= 18 && h < 23) return 'diner';
  return 'collation';
}

function hourPhrases() {
  const h = new Date().getHours();
  if (h >= 5 && h < 11) return HOUR_PHRASES.matin;
  if (h >= 11 && h < 14) return HOUR_PHRASES.midi;
  if (h >= 14 && h < 18) return HOUR_PHRASES.apresmidi;
  return h >= 18 && h < 23 ? HOUR_PHRASES.soir : HOUR_PHRASES.nuit;
}

/** Petit mot de la goose : moment de la journée, tendresse, conseil ou anecdote. */
export const chat = () => pick(pick([hourPhrases(), HOME_PHRASES, HOME_PHRASES, ADVICE, FACTS]));

async function exportBackup() {
  const done = await shareFile(JSON.stringify(state), `poopit-sauvegarde-${dayKey(Date.now())}.json`, 'application/json');
  if (done) { commit({ lastBackup: Date.now() }); toast('Sauvegarde créée. Garde-la dans Fichiers ou iCloud.'); refresh(); }
}

// ---------- Accueil

export function home(root) {
  const backup = needsBackup(state);
  root.innerHTML = `<section class="hello"><div class="bubble big"><strong>Coucou pookie</strong><span id="phrase">${esc(nb(backup ? 'Ça fait un moment : on met tes données à l\'abri ?' : pick(Math.random() < 0.4 ? hourPhrases() : HOME_PHRASES)))}</span>
      ${backup ? '<button type="button" class="primary small" id="backup">Sauvegarder</button>' : ''}</div>
      <button type="button" class="goose-button big" id="poke" aria-label="Faire parler la goose">${gooseSvg('happy')}</button></section>
    <nav class="main-buttons">
      <a class="tile mint" href="#/commencer"><span class="emoji">🌱</span><span><strong>Où commencer</strong><small>Repas doux et conseils</small></span></a>
      <a class="tile peach" href="#/repas"><span class="emoji">🍽️</span><span><strong>Repas</strong><small>Noter ce que je mange</small></span></a>
      <a class="tile pink" href="#/symptomes"><span class="emoji">💩</span><span><strong>Symptômes</strong><small>Un appui et c'est noté</small></span></a>
    </nav>
    <div class="title-row"><h2 class="small-title">Noté en un appui</h2><button type="button" class="link" id="edit-quick">Modifier</button></div>
    <div class="quick"></div>
    <div class="row"><a class="secondary" href="#/historique">📖 Historique</a><a class="secondary" href="#/correlations">🔍 Corrélations</a></div>`;
  const poke = root.querySelector('#poke');
  poke.onclick = () => {
    root.querySelector('#phrase').textContent = nb(chat());
    setMood(poke.firstElementChild, pick(['honk', 'happy', 'normal']));
  };
  root.querySelector('#backup')?.addEventListener('click', exportBackup);
  const quick = root.querySelector('.quick');
  const drawQuick = () => {
    const list = quickButtons();
    quick.style.setProperty('--columns', Math.max(1, list.length));
    quick.innerHTML = list.map((q) => {
      const n = meals().filter((m) => m.meal === 'rapide' && m.text === q.text && isToday(m.at)).length;
      return `<button type="button" data-quick="${esc(q.text)}"><span class="emoji">${q.emoji}</span>${esc(q.text)}${n ? `<b class="count" aria-label="${n} aujourd'hui">${n}</b>` : ''}</button>`;
    }).join('');
  };
  drawQuick();
  root.querySelector('#edit-quick').addEventListener('click', () => quickSheet(drawQuick));
  quick.addEventListener('click', (e) => {
    const text = e.target.closest('[data-quick]')?.dataset.quick;
    if (!text) return;
    const entry = addEntry({ type: 'meal', meal: 'rapide', text });
    drawQuick();
    root.querySelector('#phrase').textContent = foodsOf(text).length ? effectOf(foodsOf(text)[0]) : 'C\'est noté !';
    toast(`${text} à ${time(entry.at)}`, { Annuler: () => { removeEntry(entry.id); drawQuick(); }, "Changer l'heure": () => go(`repas/${entry.id}`) });
  });
}

// ---------- Où commencer

const plate = {};
let startTab = 'repas';
let startMeal;

export function start(root) {
  startMeal ??= mealForNow();
  const tabs = { repas: 'Repas doux', assiette: 'Composer', aliments: 'Aliments' };
  root.innerHTML = `<div class="segmented tabs">${Object.entries(tabs).map(([id, l]) => `<button type="button" data-tab="${id}" aria-pressed="${startTab === id}">${l}</button>`).join('')}</div><div id="panel"></div>
    <p class="note">Ces repas conviennent à la plupart des ventres sensibles, sans garantie : chacun réagit à sa façon. Douleurs fortes, sang, fièvre, perte de poids ou symptômes qui durent : parles-en à un médecin.</p>`;
  root.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { startTab = b.dataset.tab; refresh(); }));
  const panel = root.querySelector('#panel');
  ({ repas: neutralMeals, assiette: composer, aliments: encyclopedia })[startTab](panel);
  return pick(ADVICE);
}

const eat = (text, mealId) => { setDraft({ text, meal: mealId, at: null }); go('repas'); };

function neutralMeals(panel) {
  const list = NEUTRAL_MEALS.filter((m) => m.meal === startMeal);
  panel.innerHTML = `<div class="chips">${MEALS.slice(0, 4).map((m) => `<button type="button" class="chip toggle" data-meal="${m.id}" aria-pressed="${startMeal === m.id}">${m.emoji} ${m.name}</button>`).join('')}</div>
    <button type="button" class="secondary" id="surprise">🎲 Choisis pour moi</button>
    ${list.map((m, i) => `<article class="card" id="meal-${i}"><h3>${esc(m.name)}</h3><p class="mirror">${highlighted(m.text)}</p><p>${esc(m.tip)}</p><button type="button" class="primary small" data-eat="${i}">J'ai mangé ça</button></article>`).join('')}`;
  panel.addEventListener('click', (e) => {
    const { meal: chosen, eat: i, food } = e.target.closest('button')?.dataset ?? {};
    if (chosen) { startMeal = chosen; refresh(); }
    if (i) eat(list[i].text, startMeal);
    if (food) foodSheet(food);
    if (e.target.id === 'surprise') {
      const n = Math.floor(Math.random() * list.length);
      panel.querySelectorAll('.card').forEach((c, j) => c.classList.toggle('chosen', j === n));
      panel.querySelector(`#meal-${n}`).scrollIntoView({ behavior: 'smooth', block: 'center' });
      say(`Aujourd'hui, la goose a décidé : ${list[n].name.toLowerCase()} ! Honk.`, 'honk');
    }
  });
}

function composer(panel) {
  panel.innerHTML = `<p>Un choix par ligne, et tu as une assiette équilibrée et douce.</p>
    ${Object.entries(NEUTRAL).map(([id, g]) => `<section class="card"><h3>${esc(g.title)}</h3><div class="chips">${g.foods.map((f) => `<button type="button" class="chip toggle" data-group="${id}" data-pick="${esc(f)}" aria-pressed="${plate[id] === f}">${dot(foodsOf(f)[0])}${esc(cap(f))}</button>`).join('')}</div></section>`).join('')}
    <button type="button" class="primary" id="eat" ${Object.values(plate).some(Boolean) ? '' : 'disabled'}>Noter cette assiette</button>`;
  panel.addEventListener('click', (e) => {
    const { group, pick: f } = e.target.closest('button')?.dataset ?? {};
    if (group) {
      plate[group] = plate[group] === f ? null : f;
      refresh();
      if (plate[group]) say(effectOf(foodsOf(f)[0]), 'happy');
    }
    if (e.target.id === 'eat') eat(cap(Object.keys(NEUTRAL).map((g) => plate[g]).filter(Boolean).join(', ')), mealForNow());
  });
}

function encyclopedia(panel) {
  const unique = allFoods();
  const badge = { soft: '<span class="badge soft">Doux</span>', watch: '<span class="badge watch">À surveiller</span>' };
  panel.innerHTML = `<label class="search">Chercher un aliment<input type="search" id="q" placeholder="Ex. lentilles, galette des rois…" autocomplete="off"></label><div class="list" id="results"></div><button type="button" class="secondary" id="add-food">+ Ajouter un aliment</button>`;
  const draw = () => {
    const q = foodKey(panel.querySelector('#q').value);
    const list = q ? unique.filter((f) => f.names.some((n) => foodKey(n).includes(q))) : unique.filter((f) => f.level === 'soft');
    panel.querySelector('#results').innerHTML = `<h3>${q ? plural(list.length, 'résultat') : 'Les doux de la goose'}</h3>${list.slice(0, 60).map((f) => `<button type="button" class="line" data-food="${esc(f.name)}">${dot(foodsOf(f.name)[0] ?? { cats: [] })}<span><strong>${esc(cap(f.name))}</strong><small>${esc(effectOf(f))}</small></span>${badge[f.level] ?? ''}</button>`).join('')
      || '<p>Je ne connais pas encore. Ajoute-le juste en dessous !</p>'}`;
  };
  draw();
  panel.querySelector('#q').addEventListener('input', draw);
  panel.addEventListener('click', (e) => {
    const f = e.target.closest('[data-food]')?.dataset.food;
    if (f) foodSheet(f);
    if (e.target.id === 'add-food') foodSheet(foodsOf(panel.querySelector('#q').value).length ? '' : panel.querySelector('#q').value.trim());
  });
}

// ---------- Repas

const DRAFT = 'poopit.brouillon';
let draft = { text: '', at: null };
try { draft = { ...draft, ...JSON.parse(localStorage.getItem(DRAFT)) }; } catch { /* brouillon illisible : on repart de zéro */ }

/** Le brouillon survit à la fermeture de l'app par l'iPhone. */
function setDraft(change) {
  draft = { ...draft, ...change };
  try { localStorage.setItem(DRAFT, JSON.stringify(draft)); } catch { /* sans gravité */ }
}

export function mealForm(root, id) {
  const existing = id && state.entries.find((e) => e.id === id);
  if (id && !existing) { go('historique'); return ''; }
  const form = existing ? { ...existing } : { ...draft, meal: draft.text && draft.meal ? draft.meal : mealForNow() };
  const update = (change) => { Object.assign(form, change); if (!existing) setDraft({ text: form.text, meal: form.meal, at: form.at }); };
  const options = MEALS.filter((m) => m.id !== 'rapide' || existing?.meal === 'rapide');

  root.innerHTML = `<div class="meal-choice">${options.map((m) => `<button type="button" data-meal="${m.id}"><span class="emoji">${m.emoji}</span>${m.name}</button>`).join('')}</div>
    <label class="when">Je mange quand ?<input type="datetime-local" id="at" value="${toField(form.at ?? Date.now())}"></label>
    <section class="card composer"><label for="text">Qu'est-ce que tu as mangé ?</label>
      <textarea id="text" rows="3" maxlength="2000" placeholder="Ex. gratin dauphinois, salade verte et un yaourt" autocapitalize="sentences" autocomplete="off">${esc(form.text)}</textarea>
      <div class="chips scroll" id="suggestions" aria-label="Propositions"></div>
      <div class="mirror" id="mirror" aria-live="polite"></div></section>
    <div id="goose-slot"></div>
    <button type="button" class="primary" id="save">${existing ? 'Enregistrer' : 'Noter ce repas'}</button>`;
  const $ = (s) => root.querySelector(s);
  const area = $('#text');
  let known = new Set(foodsOf(form.text).map((f) => f.id));
  let reactTimer;

  /** Fin de texte à compléter : les mots après le dernier séparateur, du plus long au plus court. */
  const fragment = () => {
    const before = area.value.slice(0, area.selectionStart ?? area.value.length);
    const last = before.split(/[,;\n+/.]|\s(?:et|avec|puis)\s/i).at(-1);
    const starts = [...last.matchAll(/[\p{L}\p{N}]+/gu)].map((m) => last.slice(m.index)).slice(-4);
    for (const text of starts) {
      const found = suggest(text, foodIndex(), usage()).filter((s) => s.label.toLowerCase() !== text.toLowerCase().trim());
      if (found.length) return { text, found };
    }
    return { text: '', found: [], empty: !last.trim() };
  };

  const drawChips = () => {
    const { found, empty } = fragment();
    let labels = found.map((f) => f.label);
    if (empty) {
      const present = new Set(foodsOf(area.value).map((f) => f.id));
      labels = [...usage(form.meal)].filter(([f]) => !present.has(f)).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([f]) => foodIndex().byKey.get(f)?.name).filter(Boolean);
    }
    $('#suggestions').innerHTML = labels.map((l) => `<button type="button" class="chip toggle" data-add="${esc(l)}">${dot(foodsOf(l)[0] ?? { cats: [] })}${esc(cap(l))}</button>`).join('');
  };

  const drawMirror = () => {
    const unknown = segments(form.text).filter((s) => s.type === 'unknown').length;
    $('#mirror').innerHTML = form.text.trim() ? `${highlighted(form.text)}${unknown ? `<small>Je ne connais pas ${unknown > 1 ? 'les mots' : 'le mot'} en pointillés : touche pour choisir sa couleur.</small>` : ''}` : '<small>Les aliments reconnus apparaîtront ici en couleur.</small>';
    $('#save').disabled = !form.text.trim();
  };

  const react = () => {
    const foods = foodsOf(form.text);
    const fresh = foods.filter((f) => !known.has(f.id)).at(-1);
    known = new Set(foods.map((f) => f.id));
    if (fresh) say(`${cap(fresh.label)} : ${effectOf(fresh)}`, fresh.level === 'soft' ? 'happy' : fresh.level === 'watch' ? 'worried' : 'normal');
  };

  const changed = () => {
    update({ text: area.value });
    drawMirror();
    drawChips();
    clearTimeout(reactTimer);
    reactTimer = setTimeout(react, 700);
  };

  const drawMeal = () => root.querySelectorAll('[data-meal]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.meal === form.meal));
  drawMeal(); drawMirror(); drawChips();

  area.addEventListener('input', changed);
  area.addEventListener('click', drawChips);
  $('#at').addEventListener('change', (e) => update({ at: e.target.value ? new Date(e.target.value).getTime() : null }));
  // Garde le clavier ouvert quand on touche une proposition
  $('#suggestions').addEventListener('pointerdown', (e) => { if (e.target.closest('[data-add]') && document.activeElement === area) e.preventDefault(); });

  root.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.meal) { update({ meal: b.dataset.meal }); drawMeal(); drawChips(); }
    if (b.dataset.add) {
      const caret = document.activeElement === area ? area.selectionStart : area.value.length;
      const { text } = fragment();
      const before = area.value.slice(0, caret - (text ? text.length : 0));
      const glue = !before.trim() || /[\s,;'’]$/.test(before) ? '' : ', ';
      const start = `${before}${glue}${b.dataset.add}, `;
      area.value = start + area.value.slice(caret).replace(/^[\s,]+/, '');
      area.setSelectionRange(start.length, start.length);
      changed();
    }
    const word = b.dataset.unknown ?? b.dataset.food;
    if (word) foodSheet(word, (name) => {
      if (b.dataset.unknown && name !== word) area.value = area.value.replace(word, () => name);
      changed();
      if (b.dataset.unknown) say(`${cap(name)}, c'est retenu ! Je le reconnaîtrai la prochaine fois.`, 'happy');
    });
    if (b.id === 'save') {
      const at = form.at ?? Date.now();
      if (at > Date.now() + 60000) { toast('Cette heure est dans le futur !'); return; }
      const entry = { type: 'meal', meal: form.meal, text: form.text.trim().replace(/[\s,;]+$/, ''), at };
      if (existing) updateEntry(id, entry); else { addEntry(entry); setDraft({ text: '', at: null, meal: null }); }
      const foods = foodsOf(entry.text);
      const message = mealReaction(foods);
      go('historique');
      setTimeout(() => say(message, 'honk'), 60);
    }
  };
  return pick(existing ? GREETINGS.modifier : GREETINGS.repas);
}

function mealReaction(foods) {
  if (foods.length && foods.every((f) => f.level === 'soft')) return pick(NEUTRAL_REACTIONS);
  const notable = Object.keys(MEAL_REACTIONS).find((c) => foods.some((f) => f.cats.includes(c)));
  return pick([...(MEAL_REACTIONS[notable] ?? []), ...MEAL_SAVED]);
}

// ---------- Symptômes

export function symptoms(root) {
  const today = symptomEntries().filter((e) => isToday(e.at));
  root.innerHTML = `<p>Touche ce que tu ressens : l'heure est notée toute seule. Tu peux le faire autant de fois que tu veux.</p>
    <div class="symptoms">${allSymptoms().map((s) => {
    const n = today.filter((e) => e.symptom === s.id).length;
    return `<button type="button" data-symptom="${esc(s.id)}"><span class="emoji">${esc(s.emoji)}</span>${esc(s.name)}${n ? `<b class="count" aria-label="${n} fois aujourd'hui">${n}</b>` : ''}</button>`;
  }).join('')}<button type="button" class="new" id="new"><span class="emoji">+</span>Ajouter un symptôme</button></div>
    ${today.length ? `<h2 class="small-title">Aujourd'hui</h2><div class="list">${today.sort((a, b) => b.at - a.at).map(symptomLine).join('')}</div>` : ''}`;
  root.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'new') newSymptomSheet();
    if (b.dataset.entry) symptomSheet(b.dataset.entry);
    if (b.dataset.symptom) {
      const s = symptom(b.dataset.symptom);
      const entry = addEntry({ type: 'symptom', symptom: s.id, intensity: 0, note: '' });
      refresh();
      document.querySelector(`[data-symptom="${CSS.escape(s.id)}"]`)?.classList.add('just');
      if (s.id !== 'autre') toast(`${s.name} à ${time(entry.at)}`, { Annuler: () => { removeEntry(entry.id); refresh(); }, Préciser: () => symptomSheet(entry.id) });
      say(pick(SYMPTOM_ADVICE[s.id] ?? SYMPTOM_ADVICE.perso), 'worried');
      if (s.id === 'autre') symptomSheet(entry.id);
    }
  };
  return pick(GREETINGS.symptomes);
}

const symptomLine = (e) => {
  const s = symptom(e.symptom);
  const details = [['', 'Léger', 'Moyen', 'Fort'][e.intensity], e.note].filter(Boolean).join(' · ');
  return `<button type="button" class="line symptom-line" data-entry="${esc(e.id)}"><span class="emoji">${esc(s.emoji)}</span><span><strong>${esc(s.name)}</strong><small>${time(e.at)}${details ? ` · ${esc(details)}` : ''}</small></span></button>`;
};

// ---------- Historique

let historyFilter = 'tout';
let historyDays = 30;

export function history(root) {
  const entries = state.entries.filter((e) => historyFilter === 'tout' || e.type === historyFilter).sort((a, b) => b.at - a.at);
  const days = Map.groupBy ? Map.groupBy(entries, (e) => dayKey(e.at)) : entries.reduce((m, e) => m.set(dayKey(e.at), [...(m.get(dayKey(e.at)) ?? []), e]), new Map());
  root.innerHTML = `<div class="segmented">${[['tout', 'Tout'], ['meal', 'Repas'], ['symptom', 'Symptômes']].map(([id, l]) => `<button type="button" data-filter="${id}" aria-pressed="${historyFilter === id}">${l}</button>`).join('')}</div>
    <button type="button" class="secondary" id="pdf">📄 Exporter en PDF</button>
    ${[...days].slice(0, historyDays).map(([, list]) => `<section class="day"><h2>${longDate(list[0].at)}</h2><div class="list">${list.map((e) => (e.type === 'symptom' ? symptomLine(e) : mealLine(e))).join('')}</div></section>`).join('')
      || '<p class="empty">Rien pour le moment. Note ton premier repas ou ton premier symptôme !</p>'}
    ${days.size > historyDays ? '<button type="button" class="secondary" id="more">Voir plus ancien</button>' : ''}`;
  root.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.filter) { historyFilter = b.dataset.filter; refresh(); }
    if (b.id === 'more') { historyDays += 30; refresh(); }
    if (b.id === 'pdf') pdfSheet();
    if (b.dataset.entry) symptomSheet(b.dataset.entry);
    if (b.dataset.openMeal) mealSheet(b.dataset.openMeal);
  };
  return pick(entries.length ? GREETINGS.historique : GREETINGS.vide);
}

const mealLine = (e) => {
  const m = meal(e.meal);
  const title = e.meal === 'rapide' ? esc(cap(e.text)) : `${esc(m.name)} du ${shortDate(e.at)}`;
  return `<div class="line meal-line"><button type="button" class="open" data-open-meal="${esc(e.id)}"><span class="emoji">${m.emoji}</span><span><strong>${title}</strong><small>${time(e.at)}${e.meal === 'rapide' ? '' : ` · ${esc(e.text)}`}</small></span></button><div class="dots">${mealDots(e.text)}</div></div>`;
};

function pdfSheet() {
  const today = dayKey(Date.now());
  const dialog = sheet(`<h2>Exporter en PDF</h2><form class="stack"><div class="chips">${[[7, '7 jours'], [30, '30 jours'], [90, '3 mois'], [0, 'Tout']].map(([n, l]) => `<button type="button" class="chip toggle" data-days="${n}">${l}</button>`).join('')}</div>
    <div class="row"><label>Du<input type="date" name="from" required max="${today}"></label><label>Au<input type="date" name="to" required max="${today}"></label></div>
    <p class="hint">Le PDF contient le journal jour par jour, avec les heures et les couleurs, puis le bilan des rapprochements.</p><button class="primary">Créer le PDF</button></form>`);
  const form = dialog.querySelector('form');
  const choose = (n) => {
    form.elements.to.value = today;
    form.elements.from.value = dayKey(n ? Date.now() - (n - 1) * DAY : Math.min(Date.now(), ...state.entries.map((e) => e.at)));
    dialog.querySelectorAll('[data-days]').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.days) === n));
  };
  choose(30);
  dialog.addEventListener('click', (e) => { if (e.target.dataset.days) choose(Number(e.target.dataset.days)); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const from = new Date(`${form.elements.from.value}T00:00`).getTime();
    const to = new Date(`${form.elements.to.value}T23:59:59.999`).getTime();
    if (from > to) { toast('La date de début est après la date de fin.'); return; }
    if (await shareFile(buildReport(from, to), `poopit-${form.elements.from.value}-au-${form.elements.to.value}.pdf`, 'application/pdf')) dialog.close();
  });
}

// ---------- Corrélations

let statsKind = 'cat';
let statsSymptom = '';
let compared;

const percent = (r) => `${Math.round(r * 100)} %`;
const bars = (p, name) => `<div class="bars" role="img" aria-label="Avec : ${percent(p.rate)}, sans : ${percent(p.otherRate)}">
  <span>Avec ${esc(name)}</span><span class="track"><i class="with" style="width:${p.rate * 100}%"></i></span><b>${p.hits} sur ${p.n}</b>
  <span>Sans</span><span class="track"><i class="without" style="width:${p.otherRate * 100}%"></i></span><b>${p.others ? `${p.otherHits} sur ${p.others}` : 'aucun'}</b></div>`;

export function correlations(root) {
  const { pairs, closed, waiting } = analysis();
  const hours = state.settings.windowHours;
  const nameOf = (p) => (p.kind === 'cat' ? category(p.id)?.name : cap(p.name));
  const mark = (p) => dot({ cats: p.kind === 'cat' ? [p.id] : p.cats });
  const list = suspects(pairs, statsKind).filter((p) => !statsSymptom || p.symptom === statsSymptom);
  const used = [...new Set(symptomEntries().map((e) => e.symptom))].map(symptom);
  const subjects = [...new Map(pairs.map((p) => [`${p.kind}:${p.id}`, p])).entries()].sort((a, b) => a[1].kind.localeCompare(b[1].kind) || nameOf(a[1]).localeCompare(nameOf(b[1]), 'fr'));
  const first = suspects(pairs, 'cat')[0] ?? subjects[0]?.[1];
  if (!subjects.some(([k]) => k === compared)) compared = first && `${first.kind}:${first.id}`;
  const good = wellTolerated(pairs).slice(0, 12);
  const option = ([k, p]) => `<option value="${esc(k)}" ${k === compared ? 'selected' : ''}>${esc(nameOf(p))} (${p.n})</option>`;
  const comparison = pairs.filter((p) => `${p.kind}:${p.id}` === compared && p.symptom !== 'any').sort((a, b) => b.rate - a.rate);

  root.innerHTML = `<fieldset><legend>Délai après avoir mangé</legend><div class="segmented">${[6, 24, 48].map((h) => `<button type="button" data-hours="${h}" aria-pressed="${hours === h}">${h} h</button>`).join('')}</div></fieldset>
    <p class="hint">Je regarde les symptômes arrivés dans les ${hours} h, sur ${closed} repas et prises.${waiting ? ` ${waiting > 1 ? `${waiting} sont trop récents` : '1 est trop récent'} pour compter.` : ''}</p>
    <h2>Les suspects</h2>
    <div class="segmented">${[['cat', 'Catégories'], ['food', 'Aliments']].map(([id, l]) => `<button type="button" data-kind="${id}" aria-pressed="${statsKind === id}">${l}</button>`).join('')}</div>
    <select id="symptom" aria-label="Symptôme"><option value="">Tous les symptômes</option>${used.map((s) => `<option value="${esc(s.id)}" ${s.id === statsSymptom ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
    ${list.slice(0, 15).map((p) => `<article class="card pair"><h3>${mark(p)}<span>${esc(nameOf(p))} → ${esc(symptom(p.symptom).emoji)} ${esc(symptom(p.symptom).name)}</span><span class="badge ${p.level}">${LEVELS[p.level]}</span></h3>${bars(p, nameOf(p).toLowerCase())}</article>`).join('')
      || `<p class="empty">${closed < MIN_MEALS ? 'Pas encore assez de repas notés. Reviens dans quelques jours !' : 'Aucun rapprochement marquant. C\'est peut-être une bonne nouvelle !'}</p>`}
    ${subjects.length ? `<h2>Comparer</h2><label>Aliment ou catégorie<select id="compare"><optgroup label="Catégories">${subjects.filter(([, p]) => p.kind === 'cat').map(option).join('')}</optgroup><optgroup label="Aliments">${subjects.filter(([, p]) => p.kind === 'food').map(option).join('')}</optgroup></select></label>
      <section class="card">${comparison.map((p) => `<h3>${esc(symptom(p.symptom).emoji)} ${esc(symptom(p.symptom).name)}</h3>${bars(p, '')}`).join('') || '<p>Aucun symptôme noté.</p>'}</section>` : ''}
    ${good.length ? `<h2>Bien tolérés</h2><p class="hint">Suivis d'un symptôme une fois sur quatre ou moins.</p><div class="chips">${good.map((p) => `<span class="chip">${mark(p)}${esc(nameOf(p))} · ${p.hits} sur ${p.n}</span>`).join('')}</div>` : ''}
    <p class="note">Un rapprochement n'est pas une preuve : dans un repas, plusieurs aliments se mélangent. Teste sans le suspect pendant quelques jours, et montre ton PDF à un médecin si ça dure.</p>`;
  root.onclick = (e) => {
    const { hours: h, kind } = e.target.closest('button')?.dataset ?? {};
    if (h) { commit({ settings: { ...state.settings, windowHours: Number(h) } }); refresh(); }
    if (kind) { statsKind = kind; refresh(); }
  };
  root.querySelector('#symptom').onchange = (e) => { statsSymptom = e.target.value; refresh(); };
  root.querySelector('#compare')?.addEventListener('change', (e) => { compared = e.target.value; refresh(); });
  const [top] = suspects(pairs, 'cat');
  return top ? `Mmh… je garde un œil sur : ${nameOf(top).toLowerCase()}.` : pick(GREETINGS.correlations);
}

// ---------- Réglages

export function settings(root) {
  const own = state.symptoms.filter((s) => !s.removed);
  root.innerHTML = `<section class="card"><h2>Sauvegarde</h2><p>Tes données restent uniquement sur ce téléphone. Supprimer l'app les efface : garde une copie.</p>
      <p class="hint">${state.lastBackup ? `Dernière sauvegarde : ${longDate(state.lastBackup)}` : 'Aucune sauvegarde pour le moment.'}</p>
      <div class="row"><button type="button" class="primary" id="export">Sauvegarder</button><label class="secondary file">Restaurer<input type="file" id="import" accept=".json,application/json"></label></div></section>
    <section class="card"><h2>Catégories</h2><p class="hint">Touche une catégorie pour changer son nom, sa couleur ou ses aliments.</p><div class="chips">${allCategories().map((c) => `<button type="button" class="chip toggle" data-cat="${esc(c.id)}"><span class="dot" style="${paint([c.color])}"></span>${esc(c.name)}</button>`).join('')}<button type="button" class="chip toggle new" id="new-cat">+ Ajouter</button></div></section>
    <section class="card"><h2>Mes aliments</h2>${state.foods.length ? '' : '<p class="hint">Les aliments que tu ajoutes ou reclasses apparaîtront ici.</p>'}<div class="chips">${state.foods.map((f) => `<button type="button" class="chip toggle" data-food="${esc(f.name)}">${dot(foodsOf(f.name)[0] ?? { cats: [] })}${esc(cap(f.name))}</button>`).join('')}<button type="button" class="chip toggle new" id="new-food">+ Ajouter un aliment</button></div></section>
    <section class="card"><h2>Mes symptômes</h2><div class="chips">${own.map((s) => `<button type="button" class="chip toggle" data-drop="${esc(s.id)}" aria-label="Supprimer ${esc(s.name)}">${esc(s.emoji)} ${esc(s.name)} ✕</button>`).join('')}<button type="button" class="chip toggle new" id="new-symptom">+ Ajouter</button></div></section>`;
  root.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'export') exportBackup();
    if (b.id === 'new-cat') categorySheet();
    if (b.id === 'new-food') foodSheet();
    if (b.id === 'new-symptom') newSymptomSheet();
    if (b.dataset.cat) categorySheet(category(b.dataset.cat));
    if (b.dataset.food) foodSheet(b.dataset.food);
    if (b.dataset.drop) {
      const s = own.find((x) => x.id === b.dataset.drop);
      upsert('symptoms', { ...s, removed: true });
      refresh();
      toast(`« ${s.name} » retiré de la liste. L'historique est gardé.`, { Annuler: () => { upsert('symptoms', s); refresh(); } });
    }
  };
  root.querySelector('#import').addEventListener('change', async (e) => {
    try {
      const raw = JSON.parse(await e.target.files[0].text());
      if (!Array.isArray(raw?.entries)) throw new Error('format');
      const before = state.entries.length;
      commit((s) => merge(s, clean(raw)));
      toast(`Sauvegarde restaurée : ${plural(state.entries.length - before, 'élément')} en plus.`);
      refresh();
    } catch {
      toast('Ce fichier n\'est pas une sauvegarde Poopit.');
    }
  });
  return pick(GREETINGS.reglages);
}
