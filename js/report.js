// Contenu du PDF : légende, journal jour par jour, bilan des rapprochements.
import { createPdf } from './pdf.js';
import { suspects, wellTolerated } from './stats.js';
import { allCategories, analysis, catNames, category, colorsOf, foodsOf, meal, segments, state, symptom } from './state.js';
import { cap, dayKey, longDate, time } from './ui.js';

const INTENSITY = ['', 'léger', 'moyen', 'fort'];
export const LEVELS = { strong: 'Lien net', medium: 'Lien possible', weak: 'À surveiller' };

function measurer() {
  const context = document.createElement('canvas').getContext('2d');
  return (text, size, bold) => {
    context.font = `${bold ? 'bold ' : ''}${size}px Helvetica, Arial, sans-serif`;
    return context.measureText(text).width;
  };
}

/** Construit le PDF de la période, bornes comprises (en millisecondes). */
export function buildReport(from, to) {
  const doc = createPdf(measurer());
  const entries = state.entries.filter((e) => e.at >= from && e.at <= to).sort((a, b) => a.at - b.at);
  const title = (text) => { doc.ensure(60); doc.y += 10; doc.paragraph(text, { size: 14, bold: true, color: '#B8386B' }); doc.y += 4; };

  doc.paragraph('Poopit – mon journal', { size: 20, bold: true, color: '#B8386B' });
  const first = entries[0]?.at ?? from;
  const last = entries.at(-1)?.at ?? to;
  doc.paragraph(`Du ${longDate(first).toLowerCase()} au ${longDate(last).toLowerCase()}`, { size: 11 });
  const nbSymptoms = entries.filter((e) => e.type === 'symptom').length;
  doc.paragraph(`Repas et prises notés : ${entries.length - nbSymptoms}. Symptômes notés : ${nbSymptoms}.`, { size: 11 });

  title('Code couleur');
  let x = doc.margin;
  for (const c of allCategories()) {
    const width = doc.measure(c.name, 9, false) + 26;
    if (x + width > doc.right) { x = doc.margin; doc.y += 15; }
    doc.dot(x + 5, doc.y + 6, 4.5, [c.color]);
    doc.write(c.name, x + 13, doc.y + 9, { size: 9 });
    x += width;
  }
  doc.y += 18;

  title('Journal');
  let day;
  for (const e of entries) {
    if (dayKey(e.at) !== day) {
      day = dayKey(e.at);
      doc.ensure(50);
      doc.y += 8;
      doc.rect(doc.margin, doc.y, doc.right - doc.margin, 17, '#FDE7DC');
      doc.write(longDate(e.at), doc.margin + 6, doc.y + 12, { size: 10.5, bold: true });
      doc.y += 22;
    }
    doc.ensure(18);
    doc.write(time(e.at), doc.margin, doc.y + 10, { size: 9, color: '#75645D' });
    if (e.type === 'symptom') {
      const details = [INTENSITY[e.intensity], e.note].filter(Boolean).join(' – ');
      doc.paragraph(`Symptôme : ${symptom(e.symptom).name}${details ? ` (${details})` : ''}`, { x: doc.margin + 40, bold: true, color: '#A32A2A' });
    } else {
      doc.paragraph(meal(e.meal).name, { x: doc.margin + 40, bold: true });
      for (const f of foodsOf(e.text)) {
        doc.ensure(13);
        doc.dot(doc.margin + 47, doc.y + 6, 4, colorsOf(f));
        doc.paragraph(`${cap(f.label)} : ${catNames(f).toLowerCase()}`, { x: doc.margin + 57, size: 9, leading: 13 });
      }
      const unknown = segments(e.text).filter((s) => s.type === 'unknown').map((s) => s.text);
      if (unknown.length) doc.paragraph(`Non classé : ${unknown.join(', ')}`, { x: doc.margin + 57, size: 9, leading: 13, color: '#75645D' });
    }
    doc.y += 3;
  }
  if (!entries.length) doc.paragraph('Rien de noté sur cette période.');

  title('Bilan des rapprochements');
  const { pairs, closed } = analysis(from, to);
  doc.paragraph(`Part des ${closed} repas et prises suivis du symptôme dans les ${state.settings.windowHours} heures, avec et sans l'aliment. Un rapprochement n'est pas une preuve : il donne une piste à tester ou à montrer à un médecin.`, { size: 9, color: '#75645D' });
  doc.y += 4;
  for (const [kind, label] of [['cat', 'Par catégorie'], ['food', 'Par aliment']]) {
    const list = suspects(pairs, kind).slice(0, 12);
    doc.ensure(34);
    doc.paragraph(label, { size: 11, bold: true });
    for (const p of list) {
      const name = kind === 'cat' ? category(p.id).name : cap(p.name);
      doc.ensure(14);
      doc.dot(doc.margin + 6, doc.y + 6, 4, kind === 'cat' ? [category(p.id).color] : colorsOf(p));
      doc.paragraph(`${name} > ${symptom(p.symptom).name} : ${p.hits} fois sur ${p.n} avec, ${p.otherHits} sur ${p.others} sans. ${LEVELS[p.level]}.`, { x: doc.margin + 16, size: 9.5 });
    }
    if (!list.length) doc.paragraph('Rien de marquant pour le moment.', { size: 9.5 });
    doc.y += 5;
  }
  const good = wellTolerated(pairs).slice(0, 15);
  if (good.length) {
    doc.ensure(34);
    doc.paragraph('Aliments bien tolérés', { size: 11, bold: true });
    doc.paragraph(good.map((p) => cap(p.name)).join(', '), { size: 9.5 });
  }
  return doc.build();
}
