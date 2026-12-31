// Données de l'utilisatrice, gardées uniquement sur le téléphone (localStorage).

const KEY = 'poopit.v1';
const DAY = 86400e3;

const empty = () => ({ version: 1, entries: [], foods: [], categories: [], symptoms: [], quick: null, settings: { windowHours: 24 }, firstUse: Date.now(), lastBackup: null });

const isColor = (c) => /^#[0-9a-f]{6}$/i.test(c);
const isText = (t) => typeof t === 'string';
const text = (t, max = 2000) => (isText(t) ? t.slice(0, max) : '');

/** Ne garde que ce que l'app sait lire : un fichier abîmé ou modifié ne peut pas la casser. */
export function clean(raw) {
  const base = empty();
  if (!raw || typeof raw !== 'object') return base;
  const list = (l) => (Array.isArray(l) ? l.filter((x) => x && typeof x === 'object') : []);
  return {
    ...base,
    entries: list(raw.entries)
      .filter((e) => isText(e.id) && Number.isFinite(e.at) && ((e.type === 'meal' && isText(e.text)) || (e.type === 'symptom' && isText(e.symptom))))
      .map((e) => (e.type === 'meal'
        ? { id: e.id, type: 'meal', at: e.at, meal: text(e.meal, 40), text: text(e.text) }
        : { id: e.id, type: 'symptom', at: e.at, symptom: text(e.symptom, 80), intensity: [1, 2, 3].includes(e.intensity) ? e.intensity : 0, note: text(e.note) })),
    foods: list(raw.foods).filter((f) => isText(f.name) && f.name.trim() && Array.isArray(f.cats)).map((f) => ({ name: text(f.name, 80), cats: f.cats.filter(isText), tip: text(f.tip, 300) })),
    categories: list(raw.categories).filter((c) => isText(c.id) && isText(c.name) && isColor(c.color)).map((c) => ({ id: text(c.id, 80), name: text(c.name, 40), color: c.color, removed: c.removed === true })),
    symptoms: list(raw.symptoms).filter((s) => isText(s.id) && isText(s.name)).map((s) => ({ id: text(s.id, 80), name: text(s.name, 40), emoji: text(s.emoji, 16) || '✨', removed: s.removed === true })),
    quick: Array.isArray(raw.quick) ? list(raw.quick).filter((q) => isText(q.text) && q.text.trim()).slice(0, 4).map((q) => ({ text: text(q.text, 80), emoji: text(q.emoji, 16) || '✨' })) : null,
    settings: { windowHours: [6, 24, 48].includes(raw.settings?.windowHours) ? raw.settings.windowHours : 24 },
    firstUse: Number.isFinite(raw.firstUse) ? raw.firstUse : base.firstUse,
    lastBackup: Number.isFinite(raw.lastBackup) ? raw.lastBackup : null,
  };
}

/** Réunit deux jeux de données. Pour un même élément, la version importée gagne. */
export function merge(current, imported) {
  const union = (a, b, key) => [...new Map([...a, ...b].map((x) => [key(x), x])).values()];
  return {
    ...current,
    entries: union(current.entries, imported.entries, (e) => e.id),
    foods: union(current.foods, imported.foods, (f) => f.name.toLowerCase()),
    categories: union(current.categories, imported.categories, (c) => c.id),
    symptoms: union(current.symptoms, imported.symptoms, (s) => s.id),
    quick: imported.quick ?? current.quick,
    firstUse: Math.min(current.firstUse, imported.firstUse),
  };
}

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function load(storage = localStorage) {
  const saved = storage.getItem(KEY);
  if (!saved) return empty();
  try {
    return clean(JSON.parse(saved));
  } catch {
    storage.setItem(`${KEY}.illisible`, saved); // mis de côté plutôt que perdu
    return empty();
  }
}

/** Enregistre et renvoie faux si le téléphone refuse (stockage plein ou bloqué). */
export function save(state, storage = localStorage) {
  try {
    storage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

/** Vrai s'il y a de quoi sauvegarder et que la dernière copie date de plus de deux semaines. */
export const needsBackup = (state, now = Date.now()) =>
  state.entries.length >= 10 && now - (state.lastBackup ?? state.firstUse) > 14 * DAY;
