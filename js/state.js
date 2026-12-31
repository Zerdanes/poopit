// État courant de l'app : données enregistrées, listes complètes (base + ajouts) et calculs dérivés.
import { CATEGORIES, FOODS, MEALS, QUICK, SYMPTOMS } from './data.js';
import { buildIndex, detect, foodKey, foodsIn } from './detect.js';
import { correlate } from './stats.js';
import { load, newId, save } from './store.js';
import { nb, toast } from './ui.js';

export let state = load();
let index;
let categories;
let symptoms;
let foodCache;

function derive() {
  index = buildIndex(FOODS, state.foods);
  categories = new Map(CATEGORIES.map((c) => [c.id, c]));
  for (const c of state.categories) categories.set(c.id, { ...categories.get(c.id), ...c });
  symptoms = new Map([...SYMPTOMS, ...state.symptoms].map((s) => [s.id, s]));
  foodCache = new Map();
}
derive();

/** Applique une modification, l'enregistre et met à jour les listes. */
export function commit(change) {
  state = { ...state, ...(typeof change === 'function' ? change(state) : change) };
  derive();
  if (!save(state)) toast('Impossible d\'enregistrer : le stockage du téléphone est plein ou bloqué.');
}

export const allCategories = () => [...categories.values()].filter((c) => !c.removed);
export const category = (id) => categories.get(id);
export const allSymptoms = () => [...symptoms.values()].filter((s) => !s.removed);
export const symptom = (id) => symptoms.get(id) ?? { id, name: 'Symptôme supprimé', emoji: '❔' };
/** Boutons rapides de l'accueil, personnalisés ou de départ. */
export const quickButtons = () => state.quick ?? QUICK;
export const meal = (id) => MEALS.find((m) => m.id === id) ?? MEALS.at(-1);
export const foodIndex = () => index;

const live = (food) => ({ ...food, cats: food.cats.filter((c) => categories.has(c) && !categories.get(c).removed) });
export const colorsOf = (food) => food.cats.map((c) => categories.get(c)?.color).filter(Boolean);
export const catNames = (food) => (food.cats.length ? food.cats.map((c) => categories.get(c).name).join(', ') : 'Neutre');

/** Texte découpé en segments, avec les catégories encore existantes. */
export const segments = (text) => detect(text, index).map((s) => (s.food ? { ...s, food: live(s.food) } : s));

/** Aliments d'un texte. Relus à chaque fois : un reclassement s'applique aussi à l'historique. */
export function foodsOf(text) {
  if (!foodCache.has(text)) foodCache.set(text, foodsIn(text, index).map(live));
  return foodCache.get(text);
}

/** Tous les aliments connus, une fois chacun, par ordre alphabétique. */
export const allFoods = () => [...new Map([...index.byKey.values()].map((f) => [f.id, live(f)])).values()].sort((a, b) => a.name.localeCompare(b.name, 'fr'));

/** Enregistre le classement personnel d'un ou plusieurs aliments `{ name, cats }`. */
export function saveFoods(list) {
  const keys = new Set(list.map((f) => foodKey(f.name)));
  commit((s) => ({ foods: [...s.foods.filter((f) => !keys.has(foodKey(f.name))), ...list.map((f) => ({ tip: '', ...f }))] }));
}

/** Catégories les plus souvent gênantes d'abord : c'est leur effet qu'on montre pour un plat sans conseil propre. */
const RISK = ['alcool', 'legumineuse', 'epice', 'gras', 'laitier', 'cru', 'cafeine', 'sucre', 'gluten'];

/** Effet possible d'un aliment : son conseil propre, sinon celui de sa catégorie la plus gênante. */
export function effectOf(food) {
  if (food.tip) return nb(food.tip);
  const main = categories.get(RISK.find((c) => food.cats.includes(c)) ?? food.cats.find((c) => categories.get(c)?.effect));
  if (main?.effect) return nb(food.cats.length > 1 ? `Côté ${main.name.toLowerCase()} : ${main.effect.charAt(0).toLowerCase()}${main.effect.slice(1)}` : main.effect);
  return nb(food.cats.length ? 'Pas encore d\'info sur cet aliment. Observe ce que ton ventre en pense !' : 'Plutôt neutre pour le ventre.');
}

export const meals = () => state.entries.filter((e) => e.type === 'meal');
export const symptomEntries = () => state.entries.filter((e) => e.type === 'symptom');

/** Nombre de fois où chaque aliment a été noté. */
export function usage(mealId) {
  const counts = new Map();
  for (const m of meals()) if (!mealId || m.meal === mealId) for (const f of foodsOf(m.text)) counts.set(f.id, (counts.get(f.id) ?? 0) + 1);
  return counts;
}

export const analysis = (from = -Infinity, to = Infinity) => correlate(
  meals().filter((m) => m.at >= from && m.at <= to).map((m) => ({ at: m.at, foods: foodsOf(m.text) })),
  symptomEntries(),
  { windowHours: state.settings.windowHours },
);

export function addEntry(entry) {
  const full = { id: newId(), at: Date.now(), ...entry };
  commit((s) => ({ entries: [...s.entries, full] }));
  return full;
}
export const updateEntry = (id, change) => commit((s) => ({ entries: s.entries.map((e) => (e.id === id ? { ...e, ...change } : e)) }));
export const removeEntry = (id) => commit((s) => ({ entries: s.entries.filter((e) => e.id !== id) }));

/** Ajoute un élément à une liste personnelle, ou le remplace s'il existe déjà. */
export const upsert = (list, item, key = 'id') => commit((s) => ({ [list]: [...s[list].filter((x) => x[key] !== item[key]), item] }));

/** Demande à l'app de redessiner la page courante. */
export const refresh = () => dispatchEvent(new Event('poopit:refresh'));
