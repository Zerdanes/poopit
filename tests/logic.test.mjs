import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, FOODS, NEUTRAL, NEUTRAL_MEALS, QUICK, SYMPTOMS } from '../js/data.js';
import { TIPS } from '../js/tips.js';
import { MEAL_REACTIONS, SYMPTOM_ADVICE } from '../js/texts.js';
import { buildIndex, detect, foodKey, foodsIn, suggest } from '../js/detect.js';
import { correlate, suspects, wellTolerated } from '../js/stats.js';
import { clean, load, merge, needsBackup, save } from '../js/store.js';
import { createPdf } from '../js/pdf.js';

const index = buildIndex(FOODS);
const cats = (text, idx = index) => [...new Set(foodsIn(text, idx).flatMap((f) => f.cats))].sort();
const names = (text) => foodsIn(text, index).map((f) => f.name);
const unknown = (text) => detect(text, index).filter((s) => s.type === 'unknown').map((s) => s.text);

test('la base ne cite que des catégories existantes', () => {
  const ids = new Set(CATEGORIES.map((c) => c.id));
  for (const f of FOODS) for (const c of f.cats) assert.ok(ids.has(c), `${f.names[0]} : ${c}`);
});

test('chaque nom et synonyme de la base mène au bon aliment', () => {
  for (const f of FOODS) for (const n of f.names) assert.deepEqual(names(n), [f.names[0]], n);
});

test('garde le nom saisi pour l\'affichage', () => {
  assert.equal(foodsIn('chocolat chaud', index)[0].label, 'chocolat chaud');
});

test('chaque conseil et chaque réplique se rattache à un élément existant', () => {
  const known = new Set(FOODS.flatMap((f) => f.names));
  assert.deepEqual(Object.values(TIPS).flatMap((t) => Object.keys(t)).filter((n) => !known.has(n)), []);
  for (const s of SYMPTOMS) assert.ok(SYMPTOM_ADVICE[s.id]?.length, s.id);
  for (const c of Object.keys(MEAL_REACTIONS)) assert.ok(CATEGORIES.some((x) => x.id === c), c);
});

test('un mot de lieu ou de liaison n\'est pas pris pour un aliment', () => {
  assert.deepEqual(names('un verre au bar au lieu de dîner'), []);
  assert.deepEqual(names('mes pâtes et ses frites chez moi'), ['pâtes', 'frites']);
});

test('décompose les plats demandés', () => {
  assert.deepEqual(cats('gratin dauphinois'), ['feculent', 'gras', 'laitier']);
  assert.deepEqual(cats('une part de galette des rois'), ['gluten', 'gras', 'laitier', 'oeuf', 'sucre']);
});

test('reconnaît une phrase libre sans rien laisser de côté', () => {
  assert.deepEqual(names("J'ai mangé du riz avec un pavé de saumon, des haricots verts et une compote de pommes"), ['riz', 'saumon', 'haricots verts', 'compote']);
  assert.deepEqual(unknown("J'ai mangé du riz avec un pavé de saumon, des haricots verts et une compote de pommes"), []);
});

test('préfère le plat le plus précis', () => {
  assert.deepEqual(names('pain au chocolat'), ['pain au chocolat']);
  assert.deepEqual(names('pain, chocolat'), ['pain', 'chocolat noir']);
  assert.deepEqual(names('PATES a la carbonara'), ['pâtes carbonara']);
});

test('ne confond pas pâtes et pâté, ni glace et glacé', () => {
  assert.deepEqual(names('pâtes'), ['pâtes']);
  assert.deepEqual(names('pâté'), ['pâté']);
  assert.deepEqual(names('glace'), ['glace']);
  assert.deepEqual(names('thé glacé'), ['thé glacé']);
});

test('tolère une faute de frappe', () => {
  assert.deepEqual(names('courgete'), ['courgette']);
  assert.deepEqual(names('brocolli'), ['brocoli']);
});

test('cru, épicé et sans modifient l\'aliment précédent', () => {
  assert.ok(cats('carotte crue').includes('cru'));
  assert.ok(cats('poulet épicé').includes('epice'));
  assert.ok(!cats('burger sans fromage').includes('laitier'));
  assert.ok(cats('burger sans fromage').includes('gras'));
  assert.deepEqual(cats('pizza sans gluten').includes('gluten'), false);
  assert.deepEqual(names('burger sans oignon'), ['burger']);
  assert.deepEqual(cats('café sans sucre'), ['cafeine']);
  assert.ok(!cats('lasagnes végétariennes').includes('viande'));
});

test('signale les mots inconnus et les retient une fois classés', () => {
  assert.deepEqual(unknown('riz et schmurtz bidule'), ['schmurtz bidule']);
  const taught = buildIndex(FOODS, [{ name: 'Schmurtz bidule', cats: ['gras'] }]);
  assert.deepEqual(cats('schmurtz bidule', taught), ['gras']);
});

test('un classement personnel remplace celui de base, synonymes compris', () => {
  const taught = buildIndex(FOODS, [{ name: 'fromage', cats: ['laitier'] }]);
  assert.deepEqual(cats('fromages', taught), ['laitier']);
  assert.deepEqual(cats('plateau de fromages', taught), ['laitier']);
});

test('les segments redonnent exactement le texte saisi', () => {
  const text = "  2 œufs, du pain ;\n l'avocat & schmurtz !";
  assert.equal(detect(text, index).map((s) => s.text).join(''), text);
});

test('propose la suite du mot en cours', () => {
  const labels = suggest('cour', index).map((s) => s.label);
  assert.ok(labels.includes('courgette') && labels.includes('courge'));
  assert.equal(suggest('cho', index, new Map([[foodKey('chou'), 9]]))[0].label, 'chou');
});

test('repas neutres et boutons rapides entièrement reconnus', () => {
  for (const m of [...NEUTRAL_MEALS, ...QUICK]) assert.deepEqual(unknown(m.text), [], m.text);
  for (const g of Object.values(NEUTRAL)) for (const f of g.foods) assert.equal(names(f)[0], f);
  const triggers = ['laitier', 'gluten', 'epice', 'alcool', 'cafeine', 'legumineuse', 'cru', 'cigarette'];
  for (const m of NEUTRAL_MEALS) assert.deepEqual(cats(m.text).filter((c) => triggers.includes(c)), [], m.name);
});

const HOUR = 3600e3;
const DAY = 24 * HOUR;
const food = (id, ...c) => ({ id, name: id, cats: c });

test('retrouve l\'aliment lié à un symptôme et pas les autres', () => {
  const meals = [];
  const symptoms = [];
  for (let d = 0; d < 16; d++) {
    const at = d * 2 * DAY;
    const milk = d % 2 === 0;
    meals.push({ at, foods: milk ? [food('lait', 'laitier'), food('riz', 'feculent')] : [food('riz', 'feculent')] });
    if (milk) symptoms.push({ at: at + 3 * HOUR, symptom: 'gaz' });
  }
  const { pairs } = correlate(meals, symptoms, { windowHours: 24, now: 100 * DAY });
  assert.deepEqual(suspects(pairs, 'cat').map((p) => [p.id, p.hits, p.n, p.otherHits, p.others, p.level]), [['laitier', 8, 8, 0, 8, 'strong']]);
});

test('respecte le délai et ignore les repas trop récents', () => {
  const meals = [{ at: 0, foods: [food('lait', 'laitier')] }, { at: 10 * DAY, foods: [food('lait', 'laitier')] }];
  const symptoms = [{ at: 7 * HOUR, symptom: 'gaz' }, { at: -HOUR, symptom: 'gaz' }];
  const run = (windowHours) => correlate(meals, symptoms, { windowHours, now: 10 * DAY + HOUR });
  const hits = (r) => r.pairs.find((p) => p.kind === 'food' && p.symptom === 'gaz').hits;
  assert.equal(hits(run(6)), 0);
  assert.equal(hits(run(24)), 1);
  assert.equal(run(24).waiting, 1);
});

test('ne conclut rien sur deux repas, et liste les aliments bien tolérés', () => {
  const twice = [0, 2, 4, 6].map((d) => ({ at: d * DAY, foods: [d < 4 ? food('lait', 'laitier') : food('riz', 'feculent')] }));
  assert.equal(suspects(correlate(twice, [{ at: HOUR, symptom: 'gaz' }, { at: 2 * DAY + HOUR, symptom: 'gaz' }], { now: 50 * DAY }).pairs, 'food').length, 0);
  const rice = [0, 2, 4].map((d) => ({ at: d * DAY, foods: [food('riz', 'feculent')] }));
  assert.deepEqual(wellTolerated(correlate(rice, [], { now: 50 * DAY }).pairs).map((p) => p.id), ['riz']);
});

const memory = (initial = {}) => {
  const data = { ...initial };
  return { data, getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
};

test('enregistre et relit, sans perdre un contenu illisible', () => {
  const storage = memory();
  const state = clean({ entries: [{ id: 'a', type: 'meal', at: 5, meal: 'diner', text: 'riz' }] });
  assert.ok(save(state, storage));
  assert.deepEqual(load(storage), state);
  const broken = memory({ 'poopit.v1': '{oups' });
  assert.equal(load(broken).entries.length, 0);
  assert.equal(broken.data['poopit.v1.illisible'], '{oups');
});

test('écarte les données importées invalides', () => {
  const s = clean({ entries: [{ id: 'a' }, null, { id: 'b', type: 'symptom', at: 1, symptom: 'gaz', intensity: 99 }], categories: [{ id: 'x', name: 'X', color: 'red;}' }] });
  assert.equal(s.entries.length, 1);
  assert.equal(s.entries[0].intensity, 0);
  assert.equal(s.categories.length, 0);
});

test('garde les boutons rapides personnalisés, sauvegarde comprise', () => {
  assert.equal(clean({}).quick, null);
  assert.deepEqual(clean({ quick: [] }).quick, []);
  const mine = clean({ quick: [{ text: 'Coca', emoji: '🥤' }, { text: ' ' }, null, { text: 'Kiwi' }] });
  assert.deepEqual(mine.quick, [{ text: 'Coca', emoji: '🥤' }, { text: 'Kiwi', emoji: '✨' }]);
  assert.deepEqual(merge(clean({}), mine).quick, mine.quick);
  assert.deepEqual(merge(mine, clean({})).quick, mine.quick);
});

test('importer deux fois la même sauvegarde ne crée pas de doublon', () => {
  const a = clean({ entries: [{ id: 'a', type: 'meal', at: 5, meal: 'diner', text: 'riz' }] });
  assert.equal(merge(merge(a, a), a).entries.length, 1);
});

test('rappelle la sauvegarde après deux semaines', () => {
  const entries = Array.from({ length: 10 }, (_, i) => ({ id: `${i}`, type: 'symptom', at: i, symptom: 'gaz' }));
  const s = { ...clean({ entries }), firstUse: 0 };
  assert.equal(needsBackup(s, 13 * DAY), false);
  assert.equal(needsBackup(s, 15 * DAY), true);
  assert.equal(needsBackup({ ...s, lastBackup: 14 * DAY }, 15 * DAY), false);
});

test('le PDF a une table des positions exacte', () => {
  const doc = createPdf((t, size) => t.length * size * 0.5);
  for (let i = 0; i < 120; i++) doc.paragraph(`Ligne ${i} : crème brûlée (œuf) 🪿 l’été`);
  doc.dot(100, 100, 5, ['#FF0000', '#00FF00']);
  const pdf = Buffer.from(doc.build()).toString('latin1');
  const start = Number(pdf.match(/startxref\n(\d+)/)[1]);
  assert.equal(pdf.slice(start, start + 4), 'xref');
  [...pdf.matchAll(/^(\d{10}) 00000 n /gm)].forEach((m, i) => assert.ok(pdf.slice(Number(m[1])).startsWith(`${i + 1} 0 obj`)));
  assert.ok(pdf.includes('/Count 3'));
});
