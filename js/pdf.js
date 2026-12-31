// Petit générateur de PDF, sans bibliothèque : texte Helvetica, traits, rectangles et pastilles.

const WIN_ANSI = { '€': 0x80, '…': 0x85, 'Œ': 0x8c, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97, 'œ': 0x9c };
const WIDTH = 595;
const HEIGHT = 842;
const MARGIN = 48;

/** Convertit en caractères PDF. Les émojis, absents de la police, sont retirés. */
function encode(text) {
  let out = '';
  for (const ch of text.normalize('NFC')) {
    const code = WIN_ANSI[ch] ?? ch.codePointAt(0);
    if (code > 255 || code < 32) continue;
    const c = String.fromCharCode(code);
    out += '\\()'.includes(c) ? `\\${c}` : c;
  }
  return out;
}

const rgb = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(3)).join(' ');

/** @param {(text: string, size: number, bold: boolean) => number} measure largeur d'un texte en points */
export function createPdf(measure) {
  const pages = [];
  let ops;
  let y;

  const newPage = () => {
    ops = [];
    pages.push(ops);
    y = MARGIN;
  };
  const py = (v) => (HEIGHT - v).toFixed(2);
  newPage();

  const doc = {
    margin: MARGIN,
    right: WIDTH - MARGIN,
    get y() { return y; },
    set y(v) { y = v; },
    /** Passe à la page suivante s'il reste moins de `height` points. */
    ensure(height) { if (y + height > HEIGHT - MARGIN) newPage(); },
    write(text, x, atY, { size = 10, bold = false, color = '#3B2F2F' } = {}) {
      ops.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${rgb(color)} rg ${x.toFixed(2)} ${py(atY)} Td (${encode(text)}) Tj ET`);
    },
    rect(x, top, w, h, color) { ops.push(`${rgb(color)} rg ${x.toFixed(2)} ${py(top + h)} ${w.toFixed(2)} ${h.toFixed(2)} re f`); },
    /** Pastille ronde, découpée en parts égales quand il y a plusieurs couleurs. */
    dot(cx, cy, r, colors) {
      const list = colors.length ? colors : ['#FFFFFF'];
      const point = (a) => `${(cx + r * Math.sin(a)).toFixed(2)} ${(HEIGHT - cy + r * Math.cos(a)).toFixed(2)}`;
      list.forEach((color, i) => {
        const from = (i / list.length) * 2 * Math.PI;
        const to = ((i + 1) / list.length) * 2 * Math.PI;
        const steps = Math.max(4, Math.ceil(28 / list.length));
        const path = [list.length > 1 ? `${cx.toFixed(2)} ${py(cy)} m` : `${point(from)} m`];
        for (let s = 0; s <= steps; s++) path.push(`${point(from + ((to - from) * s) / steps)} l`);
        ops.push(`${rgb(color)} rg ${path.join(' ')} h f`);
      });
      const ring = Array.from({ length: 29 }, (_, s) => `${point((s / 28) * 2 * Math.PI)} ${s ? 'l' : 'm'}`).join(' ');
      ops.push(`0.6 w ${rgb('#8A7A72')} RG ${ring} h S`);
    },
    /** Écrit un paragraphe avec retour à la ligne automatique. */
    paragraph(text, { x = MARGIN, width = WIDTH - MARGIN - x, size = 10, bold = false, color, leading = size * 1.4 } = {}) {
      let line = '';
      const flush = () => {
        doc.ensure(leading);
        doc.write(line, x, y + size, { size, bold, color });
        y += leading;
        line = '';
      };
      for (const word of text.split(/\s+/)) {
        const next = line ? `${line} ${word}` : word;
        if (line && measure(next, size, bold) > width) flush();
        line = line ? `${line} ${word}` : word;
      }
      if (line) flush();
    },
    measure,
    /** Assemble le fichier. */
    build() {
      pages.forEach((p, i) => {
        ops = p;
        doc.write(`Poopit – page ${i + 1} / ${pages.length}`, MARGIN, HEIGHT - 24, { size: 8, color: '#8A7A72' });
      });
      const objects = ['<< /Type /Catalog /Pages 2 0 R >>', `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${5 + i * 2} 0 R`).join(' ')}] >>`,
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
      pages.forEach((p, i) => {
        const stream = p.join('\n');
        objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${WIDTH} ${HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`);
        objects.push(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
      });
      let body = '%PDF-1.4\n';
      const offsets = objects.map((o, i) => {
        const at = body.length;
        body += `${i + 1} 0 obj\n${o}\nendobj\n`;
        return at;
      });
      const xref = body.length;
      body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`;
      body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
      return Uint8Array.from(body, (c) => c.charCodeAt(0));
    },
  };
  return doc;
}
