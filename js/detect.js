// Reconnaissance des aliments dans un texte libre. Logique pure, sans accès à la page.

/** Ramène un mot à sa forme comparable : minuscules, sans accent, au singulier. */
export function stem(word) {
  const w = word.toLowerCase().normalize('NFC');
  if (/^p[aâ]t[é]s?$/.test(w)) return 'patee'; // pâté, à ne pas confondre avec pâte(s)
  if (/^glacé(e?s?)$/.test(w)) return 'glacee';
  const plain = w.replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return plain.length > 3 ? plain.replace(/[sx]$/, '') : plain;
}

const words = (list) => new Set(list.split(/\s+/).map(stem));

/** Mots de liaison, retirés avant comparaison. */
const GRAMMAR = words("de du des d l la le les un une au aux a en mon ma mes ton ta tes son sa ses ce cet cette ces j ai on mangé bu pris c était of");

/** Mots qui séparent deux aliments. */
const BREAKS = words('et avec puis plus ou dans sur sous pour pendant après avant chez');

/** Mots de quantité ou de cuisson : jamais signalés comme inconnus. */
const IGNORED = words(`petit petite grand grande gros grosse mini bol verre tasse tranche morceau assiette part portion bout boîte cuillère cuillères poignée
  paquet canette bouteille barquette bâtonnet brochette pot demi moitié quart peu beaucoup trop très bien tout toute reste maison bio frais fraîche chaud chaude froid froide
  grillé grillée rôti rôtie vapeur poêle poêlé poêlée mixé mixée râpé râpée nature léger légère entier entière rouge blanc blanche vert verte noir noire jaune rose brun doré
  deux trois quatre cinq six sept huit neuf dix kg ml cl fait bon bonne super encore juste rien four apéro apéritif sauce cuit cuite cuisson filet pavé
  sauté sautée braisé braisée farci farcie fondu fondue séché séchée mariné marinée émincé émincée effiloché haché hachée fumé fumée confit confite pressé pressée écrasé
  acidulé salé salée vanille cocotte papillote branche vache concentré instantané instantanée aromatisé râpés surgelé allégé light zéro artisanal campagne campagnard campagnarde traditionnel
  créole suédois suédoise viennois viennoise basque landais landaise pâtissier normand bretonne breton auvergnat auvergnate toulouse strasbourg paris italien italienne grec grecque
  espagnol espagnole indien indienne marocain marocaine libanais libanaise mexicain mexicaine chinois chinoise japonais japonaise thaï coréen coréenne américain wok smash
  plat menu entrée dessert repas goûter midi soir matin restaurant resto cantine moelleux croustillant crémeux moulu poudre surprise crocodile`);

/** Mots qui ajoutent ou retirent une catégorie à l'aliment qui précède. */
const MODIFIERS = {
  cru: { add: ['cru'] }, crue: { add: ['cru'] },
  cuit: { remove: ['cru'] }, cuite: { remove: ['cru'] },
  frit: { add: ['gras'] },
  pane: { add: ['gluten', 'gras'] }, panee: { add: ['gluten', 'gras'] },
  epice: { add: ['epice'] }, epicee: { add: ['epice'] }, piquant: { add: ['epice'] }, piquante: { add: ['epice'] }, pimente: { add: ['epice'] }, pimentee: { add: ['epice'] },
  sucre: { add: ['sucre'] }, sucree: { add: ['sucre'] },
  vegetarien: { remove: ['viande', 'poisson'] }, vegetarienne: { remove: ['viande', 'poisson'] },
  vegan: { remove: ['viande', 'poisson', 'laitier', 'oeuf'] }, vegetal: { remove: ['viande', 'laitier'] }, vegetale: { remove: ['viande', 'laitier'] },
};

const WORD = /[\p{L}\p{N}]+/gu;

const keyOf = (name) => [...name.matchAll(WORD)].map((m) => stem(m[0])).filter((t) => !GRAMMAR.has(t));

/** Clé normalisée d'un nom d'aliment, commune à toutes ses écritures. */
export const foodKey = (name) => keyOf(name).join(' ');

/**
 * Construit l'index de recherche. Les aliments personnels passent en dernier et remplacent ceux de base.
 * @param {{names: string[], cats: string[], tip?: string, level?: string}[]} foods
 */
export function buildIndex(foods, customFoods = []) {
  const byKey = new Map();
  const add = (food, override, names = food.names) => {
    const id = foodKey(food.names[0]);
    for (const name of names) {
      const key = foodKey(name);
      if (key && (override || !byKey.has(key))) byKey.set(key, { ...food, id, name: food.names[0], label: name, custom: override });
    }
  };
  // Les noms principaux d'abord : un synonyme ne masque jamais un aliment qui porte ce nom.
  for (const f of foods) add(f, false, f.names.slice(0, 1));
  for (const f of foods) add(f, false);
  for (const f of customFoods) {
    const base = byKey.get(foodKey(f.name));
    const names = base && !base.custom ? base.names : [f.name];
    add({ level: base?.level, ...f, names, tip: f.tip || base?.tip }, true);
  }
  const vocabulary = new Set();
  let maxLength = 1;
  for (const key of byKey.keys()) {
    const parts = key.split(' ');
    maxLength = Math.max(maxLength, parts.length);
    parts.forEach((p) => vocabulary.add(p));
  }
  return { byKey, vocabulary, maxLength };
}

/** Vrai si les deux mots diffèrent d'une seule faute (lettre en trop, manquante, changée ou inversée). */
export function isOneTypoAway(a, b) {
  if (a === b) return false;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const restA = a.slice(i);
  const restB = b.slice(i);
  if (restA.slice(1) === restB || restB.slice(1) === restA || restA.slice(1) === restB.slice(1)) return true;
  return restA.length > 1 && restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2);
}

function correct(token, vocabulary) {
  if (token.length < 6 || vocabulary.has(token) || IGNORED.has(token)) return token;
  const near = [...vocabulary].filter((v) => v.length >= 5 && isOneTypoAway(token, v));
  return near.length === 1 ? near[0] : token;
}

/**
 * Découpe un texte en segments, dans l'ordre et sans perte.
 * @returns {{type: 'text'|'food'|'unknown', text: string, food?: object}[]}
 */
export function detect(text, index) {
  const tokens = [...text.matchAll(WORD)].map((m) => ({ start: m.index, end: m.index + m[0].length, raw: m[0], key: stem(m[0]) }));
  let previousEnd = 0;
  for (const t of tokens) {
    t.newGroup = /[,;.\n/+()!?:]/.test(text.slice(previousEnd, t.start)) || BREAKS.has(t.key);
    t.skip = GRAMMAR.has(t.key) || BREAKS.has(t.key);
    if (!t.skip) t.key = correct(t.key, index.vocabulary);
    previousEnd = t.end;
  }

  const spans = [];
  let lastFood = null;
  let negated = false;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.newGroup && !BREAKS.has(token.key)) lastFood = null;
    if (token.skip) continue;

    // La plus longue suite de mots connue gagne : « pain au chocolat » avant « pain ».
    let match = null;
    const parts = [];
    for (let j = i; j < tokens.length && parts.length < index.maxLength; j++) {
      if (j > i && tokens[j].newGroup) break;
      if (tokens[j].skip) continue;
      parts.push(tokens[j].key);
      const food = index.byKey.get(parts.join(' '));
      if (food) match = { food, last: j };
    }

    const modifier = MODIFIERS[token.key];
    if (modifier && !negated && lastFood && (!match || match.last === i)) {
      const cats = lastFood.food.cats.filter((c) => !modifier.remove?.includes(c));
      lastFood.food = { ...lastFood.food, cats: [...new Set([...cats, ...(modifier.add ?? [])])] };
      lastFood.end = token.end;
      continue;
    }
    if (/^sans$/i.test(token.raw)) {
      negated = true;
      continue;
    }
    if (match) {
      if (negated) {
        negated = false;
        if (lastFood) {
          lastFood.food = { ...lastFood.food, cats: lastFood.food.cats.filter((c) => c !== match.food.cats[0]) };
          lastFood.end = tokens[match.last].end;
        }
      } else {
        lastFood = { type: 'food', start: token.start, end: tokens[match.last].end, food: match.food };
        spans.push(lastFood);
      }
      i = match.last;
      continue;
    }
    negated = false;
    if (IGNORED.has(token.key) || /^\d/.test(token.key) || token.key.length < 3) continue;
    const previous = spans.at(-1);
    const between = previous ? text.slice(previous.end, token.start) : '';
    const joined = previous?.type === 'unknown' && !tokens.some((t) => t.start >= previous.end && t.start <= token.start && t.newGroup);
    if (joined && between.length < 12) previous.end = token.end;
    else spans.push({ type: 'unknown', start: token.start, end: token.end });
  }

  const segments = [];
  let position = 0;
  for (const s of spans) {
    if (s.start > position) segments.push({ type: 'text', text: text.slice(position, s.start) });
    segments.push({ type: s.type, text: text.slice(s.start, s.end), ...(s.food && { food: s.food }) });
    position = s.end;
  }
  if (position < text.length) segments.push({ type: 'text', text: text.slice(position) });
  return segments;
}

/** Aliments reconnus dans un texte, sans doublon. */
export function foodsIn(text, index) {
  const seen = new Map();
  for (const s of detect(text, index)) if (s.type === 'food' && !seen.has(s.food.id)) seen.set(s.food.id, s.food);
  return [...seen.values()];
}

/** Propositions pour le mot en cours de saisie, les aliments les plus notés en premier. */
export function suggest(fragment, index, usage = new Map(), limit = 6) {
  const query = foodKey(fragment);
  if (query.length < 2) return [];
  const found = [];
  const seen = new Set();
  for (const [key, food] of index.byKey) {
    const rank = key.startsWith(query) ? 0 : key.includes(` ${query}`) ? 1 : 2;
    if (rank === 2) continue;
    const { label } = food;
    if (seen.has(label)) continue;
    seen.add(label);
    found.push({ label, food, rank, uses: usage.get(food.id) ?? 0, length: key.length });
  }
  return found.sort((a, b) => b.uses - a.uses || a.rank - b.rank || a.length - b.length).slice(0, limit);
}
