// Rapprochements entre aliments et symptômes. Logique pure, sans accès à la page.

const HOUR = 3600e3;

/** En dessous de ce nombre de repas, on ne conclut rien. */
export const MIN_MEALS = 3;

/**
 * Compare, pour chaque aliment ou catégorie, la part des repas suivis d'un symptôme avec et sans lui.
 *
 * Un repas dont le délai n'est pas encore écoulé est ignoré : le symptôme peut encore arriver.
 * @param {{at: number, foods: {id: string, name: string, cats: string[]}[]}[]} meals
 * @param {{at: number, symptom: string}[]} symptoms
 */
export function correlate(meals, symptoms, { windowHours = 24, now = Date.now() } = {}) {
  const window = windowHours * HOUR;
  const closed = meals.filter((m) => m.at + window <= now);
  const followedBy = new Map(closed.map((m) => [m, new Set(symptoms.filter((s) => s.at >= m.at && s.at <= m.at + window).map((s) => s.symptom))]));

  const subjects = new Map();
  for (const meal of closed) {
    const present = new Map();
    for (const food of meal.foods) {
      present.set(`food:${food.id}`, { kind: 'food', id: food.id, name: food.name, cats: food.cats });
      for (const c of food.cats) present.set(`cat:${c}`, { kind: 'cat', id: c });
    }
    for (const [key, subject] of present) {
      if (!subjects.has(key)) subjects.set(key, { ...subject, meals: [] });
      subjects.get(key).meals.push(meal);
    }
  }

  const symptomIds = [...new Set(symptoms.map((s) => s.symptom))];
  const pairs = [];
  for (const subject of subjects.values()) {
    const withIt = new Set(subject.meals);
    for (const symptom of [...symptomIds, 'any']) {
      const hit = (m) => (symptom === 'any' ? followedBy.get(m).size > 0 : followedBy.get(m).has(symptom));
      const n = subject.meals.length;
      const hits = subject.meals.filter(hit).length;
      const others = closed.filter((m) => !withIt.has(m));
      const otherHits = others.filter(hit).length;
      // Lissage : 3 repas sur 3 ne valent pas une certitude.
      const gap = (hits + 1) / (n + 2) - (otherHits + 1) / (others.length + 2);
      pairs.push({ ...subject, symptom, n, hits, others: others.length, otherHits, rate: hits / n, otherRate: others.length ? otherHits / others.length : 0, gap, level: levelOf(n, hits, gap) });
    }
  }
  return { pairs, closed: closed.length, waiting: meals.length - closed.length };
}

function levelOf(n, hits, gap) {
  if (n < MIN_MEALS || hits < 2) return 'none';
  if (gap >= 0.35 && n >= 5) return 'strong';
  if (gap >= 0.2) return 'medium';
  if (gap >= 0.1) return 'weak';
  return 'none';
}

/** Rapprochements à montrer, du plus net au moins net. */
export const suspects = (pairs, kind) =>
  pairs.filter((p) => p.kind === kind && p.symptom !== 'any' && p.level !== 'none').sort((a, b) => b.gap - a.gap || b.n - a.n);

/** Aliments rarement suivis d'un symptôme, quel qu'il soit. */
export const wellTolerated = (pairs) =>
  pairs.filter((p) => p.kind === 'food' && p.symptom === 'any' && p.n >= MIN_MEALS && p.rate <= 0.25).sort((a, b) => a.rate - b.rate || b.n - a.n);
