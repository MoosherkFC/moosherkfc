// Leest de LZV Cup-pagina's van Moos Herk FC en geeft de gegevens voor de website.
export const PLOEG = 'Moos Herk FC';
// Staan altijd in de ploeglijst, ook zonder wedstrijden:
const ALTIJD = ['Lars Ponet'];
// Staan nooit in de ploeglijst:
const NOOIT = ['Thibault Meeus'];

const tekst = h => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#0?39;|&rsquo;|&apos;/g, "'")
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const schoon = h => h.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)[\s\S]*?<\/\1>/g, '');
const rijen = h => [...h.matchAll(/<li class="item[^"]*"[^>]*>([\s\S]*?)<\/li>/g)]
  .map(m => [...m[1].matchAll(/<div class="item-col[^"]*"[^>]*>([\s\S]*?)(?=<div class="item-col|$)/g)].map(c => tekst(c[1])));

export function lees(overzicht, detail) {
  const o = rijen(schoon(overzicht)), dt = schoon(detail), matchen = [], zonderDatum = [], stand = [];
  for (const c of o) {
    if (c.length >= 5 && (c[1] === PLOEG || c[3] === PLOEG)) {
      const thuis = c[1] === PLOEG, wie = thuis ? c[3] : c[1];
      const d = c[0].match(/(\d\d)\/(\d\d)\/(\d{4}) (\d\d?)u(\d\d)/);
      if (!d) { zonderDatum.push([wie, thuis ? 1 : 0]); continue; }
      const m = [`${d[3]}-${d[2]}-${d[1]}`, `${d[4]}.${d[5]}`, wie, thuis ? 1 : 0, c[4]];
      const s = c[2].match(/^(\d+)\s*-\s*(\d+)/);
      if (s) m.push(...(thuis ? [+s[1], +s[2]] : [+s[2], +s[1]]));
      matchen.push(m);
      continue;
    }
    const p = c[0]?.match(/^(\d+) (.+)$/);
    if (p && c.length >= 9 && c.slice(1, 9).every(x => /^-?\d+$/.test(x))) stand.push([p[2], +c[1], +c[7], +c[8]]);
  }
  matchen.sort((a, b) => (a[0] + a[1]).localeCompare(b[0] + b[1]));
  const spelers = rijen(dt).filter(c => c.length >= 6 && /^\d+$/.test(c[0]) && c.slice(3, 6).every(x => /^\d+$/.test(x)))
    .map(c => [+c[0], c[1], +c[3], +c[4], +c[5]])
    .filter(s => !NOOIT.includes(s[1]) && (s[2] > 0 || ALTIJD.includes(s[1])))
    .sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1]));
  const t = tekst(dt), reeks = t.match(/Moos Herk FC \(([^)]*[Kk]lasse[^)]*)\)/)?.[1] ?? null;
  const i = t.lastIndexOf('Palmares');
  const palmares = i < 0 ? [] : [...t.slice(i).matchAll(/(\d{4}-\d{4}) (.+?) (\d+) \d+ \d+ \d+ \d+ \d+(?= |$)/g)].map(m => [m[1], m[2], +m[3]]);
  return { reeks, matchen, zonderDatum, stand, spelers, palmares };
}

// Geeft een lijst met problemen; leeg = in orde.
export function controle(d) {
  const f = [];
  if (!d.reeks) f.push('reeks niet gevonden');
  if (d.matchen.length + d.zonderDatum.length < 8) f.push('te weinig matchen');
  if (d.stand.length < 6 || !d.stand.some(r => r[0] === PLOEG)) f.push('stand onvolledig');
  return f;
}
