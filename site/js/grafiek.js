// Twee kleine SVG-grafieken: puntenverloop en doelpuntensaldo
import { esc, brussel, datum, PLOEG } from './kern.js';

const teken = (vak, maak) => { let b = 0; new ResizeObserver(() => { const w = vak.clientWidth; if (w && w !== b) { b = w; maak(w); } }).observe(vak); };
const tip = (vak, html, x, y) => { let t = vak.querySelector('.tip'); if (!html) return t?.remove(); if (!t) { t = document.createElement('div'); t.className = 'tip'; vak.append(t); } t.innerHTML = html; const h = t.offsetWidth / 2; t.style.left = Math.max(h, Math.min(vak.clientWidth - h, x)) + 'px'; t.style.top = y + 'px'; };

// Punten van elke ploeg na elke match; onze lijn in het oranje, de rest grijs
export function puntenverloop(vak, z) {
  const van = brussel(z.uitslagen[0].datum, '12:00'), tot = brussel(z.uitslagen.at(-1).datum, '12:00');
  const lijnen = z.stand.filter(r => r.gespeeld).map(r => {
    let p = 0;
    const punten = z.uitslagen.filter(u => u.thuis === r.ploeg || u.uit === r.ploeg).map(u => { const [a, b] = u.thuis === r.ploeg ? u.score : [u.score[1], u.score[0]]; p += a > b ? 3 : a === b ? 1 : 0; return { t: brussel(u.datum, '12:00'), p, u }; });
    return { ploeg: r.ploeg, punten };
  }).sort((a, b) => (a.ploeg === PLOEG) - (b.ploeg === PLOEG));
  const max = Math.max(...lijnen.map(l => l.punten.at(-1).p));
  teken(vak, w => {
    const smal = w < 640, m = { l: 30, r: smal ? 14 : 150, o: 30, b: 14 }, h = smal ? 320 : 460;
    const X = t => m.l + (t - van) / (tot - van) * (w - m.l - m.r), Y = p => h - m.o - p / max * (h - m.o - m.b);
    const trap = l => `M${X(van)} ${Y(0)}` + l.punten.map(q => `H${X(q.t)}V${Y(q.p)}`).join('') + `H${X(tot)}`;
    const stappen = []; for (let p = 0; p <= max; p += 6) stappen.push(p);
    const maanden = []; for (let d = new Date(van.getFullYear(), van.getMonth() + 1, 1); d < tot; d.setMonth(d.getMonth() + 1)) maanden.push(new Date(d));
    // namen rechts, met minstens 16 px tussen
    let onder = -99; const namen = smal ? [] : [...lijnen].sort((a, b) => b.punten.at(-1).p - a.punten.at(-1).p).map(l => { const y = Math.max(Y(l.punten.at(-1).p) + 4, onder + 16); onder = y; return [l.ploeg, y]; });
    const teveel = Math.max(0, onder - (h - m.o + 6));
    vak.innerHTML = `<svg viewBox="0 0 ${w} ${h}" height="${h}" role="img" aria-label="Puntenverloop per ploeg. Moos Herk FC heeft ${lijnen.at(-1).punten.at(-1).p} punten, de leider ${max}.">
      ${stappen.map(p => `<line x1="${m.l}" x2="${w - m.r}" y1="${Y(p)}" y2="${Y(p)}" stroke="#d5d5d5"/><text x="${m.l - 8}" y="${Y(p) + 4}" text-anchor="end">${p}</text>`).join('')}
      ${maanden.map(d => `<text x="${X(d)}" y="${h - 6}">${datum(d, { month: 'short' }).replace('.', '')}</text>`).join('')}
      ${lijnen.map(l => `<path d="${trap(l)}" fill="none" stroke="${l.ploeg === PLOEG ? '#fe6a00' : '#a9a9a9'}" stroke-width="${l.ploeg === PLOEG ? 6 : 1.5}"/>`).join('')}
      ${namen.map(([n, y]) => `<text x="${w - m.r + 10}" y="${y - (teveel ? teveel * (y / onder) : 0)}"${n === PLOEG ? ' class="sterk"' : ''}>${esc(n)}</text>`).join('')}
      ${lijnen.map(l => `<path d="${trap(l)}" fill="none" stroke="transparent" stroke-width="14" data-p="${esc(l.ploeg)}"/>`).join('')}</svg>`;
    vak.onpointermove = e => {
      const p = e.target.dataset?.p, r = vak.getBoundingClientRect(), svg = vak.firstElementChild;
      svg.querySelectorAll('path:not([data-p])').forEach((x, i) => { const n = lijnen[i].ploeg; if (n !== PLOEG) { x.setAttribute('stroke', n === p ? '#111' : '#a9a9a9'); x.setAttribute('stroke-width', n === p ? 3 : 1.5); } });
      if (!p) return tip(vak);
      const l = lijnen.find(x => x.ploeg === p), t = +van + (e.clientX - r.left - m.l) / (w - m.l - m.r) * (tot - van), q = l.punten.filter(x => +x.t <= t).at(-1);
      tip(vak, `<strong>${esc(p)}</strong><br>${q ? `${q.p} punten op ${datum(q.t, { day: 'numeric', month: 'long' })}` : 'nog geen punten'}`, e.clientX - r.left, e.clientY - r.top);
    };
    vak.onpointerleave = () => tip(vak);
  });
}

// Eén staaf per match: boven de lijn gewonnen (oranje), onder de lijn verloren (zwart)
export function vormcurve(vak, wedstrijden) {
  const g = wedstrijden.filter(w => w.gespeeld), hoog = Math.max(1, ...g.map(w => w.voor - w.tegen)), laag = Math.min(-1, ...g.map(w => w.voor - w.tegen));
  teken(vak, w => {
    const smal = w < 640, m = { b: 26, o: smal ? 24 : 44 }, h = smal ? 320 : 400, stap = w / g.length, b = Math.min(64, stap * .62);
    const Y = n => m.b + (hoog - n) / (hoog - laag) * (h - m.b - m.o), nul = Y(0);
    vak.innerHTML = `<svg viewBox="0 0 ${w} ${h}" height="${h}" role="img" aria-label="Doelpuntensaldo per match: ${esc(g.map(x => `${x.tegenstander} ${x.voor}-${x.tegen}`).join(', '))}">
      ${g.map((x, i) => { const s = x.voor - x.tegen, cx = stap * (i + .5), y = Math.min(Y(s), nul);
        return `<g data-i="${i}"><rect x="${cx - stap / 2}" y="0" width="${stap}" height="${h}" fill="transparent"/><rect x="${cx - b / 2}" y="${y}" width="${b}" height="${Math.max(3, Math.abs(Y(s) - nul))}" fill="${s > 0 ? '#fe6a00' : '#111'}"/><text class="sterk" x="${cx}" y="${s > 0 ? y - 8 : Y(s) + 18}" text-anchor="middle">${s > 0 ? '+' : ''}${s}</text></g>`; }).join('')}
      <line x1="0" x2="${w}" y1="${nul}" y2="${nul}" stroke="#111" stroke-width="2"/>${smal ? '' : g.map((x, i) => `<text x="${stap * (i + .5)}" y="${h - 4}" text-anchor="middle">${datum(x.d, { day: 'numeric', month: 'short' }).replace('.', '')}</text>`).join('')}</svg>`;
    vak.onpointermove = e => { const i = e.target.closest?.('[data-i]')?.dataset.i, x = g[i]; tip(vak, x && `<strong>${esc(x.thuis)} - ${esc(x.uit)} ${x.score.join('-')}</strong><br>${datum(x.d, { day: 'numeric', month: 'long' })}${x.forfait ? ', forfait' : ''}`, stap * (+i + .5), Math.min(nul, x ? Y(x.voor - x.tegen) : 0) - 10); };
    vak.onpointerleave = () => tip(vak);
  });
}
