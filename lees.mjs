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

/* ---------- uitgebreide gegevens voor site/data ---------- */
const items = h => [...schoon(h).matchAll(/<li class="item[^"]*"[^>]*>([\s\S]*?)<\/li>/g)].map(m => m[1]);
const kolommen = li => [...li.matchAll(/<div class="item-col[^"]*"[^>]*>([\s\S]*?)(?=<div class="item-col|$)/g)].map(c => tekst(c[1]));

// Alle wedstrijden op een LZV-pagina: gespeeld, gepland en nog te plannen
export function leesWedstrijden(html) {
  return items(html).flatMap(li => {
    const c = kolommen(li);
    if (c.length < 5 || !c[1] || !c[3] || !/^[\d\s-]*-[\d\s-]*$/.test(c[2])) return [];
    const d = c[0].match(/(\d\d)\/(\d\d)\/(\d{4}) (\d\d?)u(\d\d)/), s = c[2].match(/^(\d+)\s*-\s*(\d+)/), id = li.match(/\/results\/detail\/(\d+)/);
    return [{ ...(id ? { id: +id[1] } : {}), datum: d ? `${d[3]}-${d[2]}-${d[1]}` : '', uur: d ? `${d[4].padStart(2, '0')}:${d[5]}` : '', thuis: c[1], uit: c[3], zaal: c[4], score: s ? [+s[1], +s[2]] : null }];
  });
}

export function leesStand(html) {
  return items(html).flatMap(li => {
    const c = kolommen(li), p = c[0]?.match(/^(\d+) (.+)$/);
    if (!p || c.length < 9 || !c.slice(1, 9).every(x => /^-?\d+$/.test(x))) return [];
    const [gespeeld, winst, gelijk, verlies, voor, tegen, , punten] = c.slice(1, 9).map(Number);
    return [{ ploeg: p[2], gespeeld, winst, gelijk, verlies, voor, tegen, punten }];
  });
}

// Detailpagina van één wedstrijd: onze opstelling met goals en assists
export function leesMatch(html) {
  const h = schoon(html), vak = h.split(/<div class="card-title">/).slice(1).find(x => tekst(x.split('</div>')[0]) === PLOEG) ?? '';
  const spelers = [...vak.matchAll(/<tr>\s*<th scope="row">(\d+)<\/th>\s*<td>([\s\S]*?)<\/td>\s*<td>(\d+)<\/td>\s*<td>(\d+)<\/td>/g)]
    .map(m => ({ nr: +m[1], naam: tekst(m[2]).replace(/\s*\(K\)$/, ''), goals: +m[3], assists: +m[4] }));
  return { forfait: /\bForfait\b/i.test(h.split(/<div class="card-title">/)[0]), spelers };
}

export const reeksPad = overzicht => overzicht.match(/\/results\/\d+\/\d+\/\d+/)?.[0] ?? null;
export const seizoenVan = wedstrijden => { const [j, m] = wedstrijden.map(w => w.datum).filter(Boolean).sort()[0].split('-').map(Number), s = m < 7 ? j - 1 : j; return `${s}-${s + 1}`; };

// Nieuwe LZV-gegevens over de bestaande heen. Verslagen en foto's blijven staan; "handmatig": true blijft helemaal staan.
export function voegSamen(oud, nieuw) {
  const zelfde = (a, b) => a.thuis === b.thuis && a.uit === b.uit;
  const uit = nieuw.map(n => { const o = oud.find(x => zelfde(x, n)); return o?.handmatig ? o : { spelers: [], verslag: '', fotos: [], ...o, ...n }; });
  uit.push(...oud.filter(o => o.handmatig && !uit.some(x => zelfde(x, o))));
  return uit.sort((a, b) => (a.datum || '9') === (b.datum || '9') ? a.uur.localeCompare(b.uur) : (a.datum || '9').localeCompare(b.datum || '9'))
    .map(({ id, datum, uur, thuis, uit, zaal, score, forfait, handmatig, spelers, verslag, fotos }) => ({ ...(id ? { id } : {}), datum, uur, thuis, uit, zaal, score, ...(forfait ? { forfait } : {}), ...(handmatig ? { handmatig } : {}), spelers, verslag, fotos }));
}

// JSON die ook met de hand goed te lezen is: korte rijen op één lijn
export const netjes = o => JSON.stringify(o, null, 2).replace(/\{\s+("nr"|"ploeg"|"datum": "[^"]+",\s+"thuis"|"wedstrijden": \d)[^{}[\]]*(\[[^\]]*\][^{}[\]]*)?\}/g, m => m.replace(/\s*\n\s*/g, ' ')).replace(/\[\s+(\d+),\s+(\d+)\s+\]/g, '[$1, $2]') + '\n';
