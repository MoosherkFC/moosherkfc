import { $, start, esc, metCijfers, ploegcijfers, spelersVanDeMaand, getal, aantal, keuze, knoppen, datum, SEIZOEN_ALLE } from './kern.js';
import { portret, spelerLink } from './onderdelen.js';

const CAT = [['goals', 'Goals'], ['assists', 'Assists'], ['wedstrijden', 'Matchen'], ['bijdrage', 'Goals en assists'], ['gemiddeld', 'Goals per match']];
const EEN = { goals: 'goal', assists: 'assist', wedstrijden: 'match' };
const toon = (p, c) => c === 'gemiddeld' ? getal(p[c]) : p[c];

// afgesloten seizoenen: alleen wie minstens 3 matchen speelde of 5 goals maakte
const spelers = (D, seizoen) => metCijfers(D, seizoen).filter(p => seizoen === D.nu.seizoen ? p.wedstrijden : p.wedstrijden >= 3 || p.goals >= 5);

start(D => {
  const seizoenen = D.seizoenen.map(z => `<option>${z.seizoen}</option>`).join('') + `<option value="${SEIZOEN_ALLE}">Alle seizoenen</option>`;

  /* top drie */
  let cat = 'goals';
  $('#seizoen').innerHTML = $('#vseizoen').innerHTML = seizoenen;
  $('#categorie').innerHTML = knoppen(CAT, cat);
  const podium = () => {
    $('#drempel').hidden = $('#seizoen').value === D.nu.seizoen;
    const l = spelers(D, $('#seizoen').value).sort((a, b) => b[cat] - a[cat] || a.wedstrijden - b.wedstrijden || b.bijdrage - a.bijdrage), max = l[0][cat] || 1;
    $('#podium').innerHTML = [l[1], l[0], l[2]].map((p, i) => `<a href="${spelerLink(p)}">${portret(p)}<span class="trede"><span class="cijfer" aria-hidden="true">${[2, 1, 3][i]}</span><span><strong>${esc(p.naam)}</strong><br>${p[cat] === 1 && EEN[cat] ? '1 ' + EEN[cat] : `${toon(p, cat)} ${CAT.find(c => c[0] === cat)[1].toLowerCase()}`}</span></span></a>`).join('');
    $('#balken').innerHTML = l.filter(p => p[cat]).map(p => `<li><span>${esc(p.naam)}</span><b style="width:${p[cat] / max * 100}%"></b><span>${toon(p, cat)}</span></li>`).join('');
  };
  keuze($('#categorie'), c => { cat = c; podium(); });
  $('#seizoen').onchange = podium;
  podium();

  /* ploeg */
  const t = ploegcijfers(D.nu.wedstrijden), groot = n => `<span class="cijfer" aria-hidden="true">${n}</span>`;
  $('#h-ploeg').textContent = `De ploeg in ${D.nu.seizoen}`;
  $('#feiten').innerHTML = [
    [groot(getal(t.perMatch)) + `<span class="vh">${getal(t.perMatch)}</span>`, 'Goals per match', `${getal(t.tegenPerMatch)} tegen. Forfaits niet meegeteld.`],
    t.grootste.length ? [t.grootste[0].voor - t.grootste[0].tegen > 0 ? groot(t.grootste[0].voor) + groot('-') + groot(t.grootste[0].tegen) + `<span class="vh">${t.grootste[0].voor}-${t.grootste[0].tegen}</span>` : '', 'Grootste overwinning', t.grootste.map(w => `${w.voor}-${w.tegen} tegen ${esc(w.tegenstander)}`).join(' en ')] : ['', 'Grootste overwinning', 'Nog geen zege'],
    [groot(t.langste) + `<span class="vh">${t.langste}</span>`, 'Langste ongeslagen reeks', t.langste === 1 ? 'match op rij' : 'matchen op rij'],
    [groot(t.winst) + `<span class="vh">${t.winst}</span>`, 'Gewonnen', `van ${t.gespeeld} matchen, ${t.gelijk} gelijk en ${t.verlies} verloren`],
  ].map(([n, k, u]) => `<div style="display:flex;flex-direction:column"><dt style="order:2">${k}</dt><dd style="display:flex;align-items:end;min-height:var(--h)">${n}</dd><dd style="order:3">${u}</dd></div>`).join('');

  const per = r => r.gespeeld ? getal((r.winst * 3 + r.gelijk) / r.gespeeld) : '-';
  $('#thuisuit').innerHTML = `<table class="lijst"><thead><tr><th class="l"></th><th>Thuis</th><th>Uit</th></tr></thead><tbody>${[['Gespeeld', 'gespeeld'], ['Winst', 'winst'], ['Gelijk', 'gelijk'], ['Verlies', 'verlies'], ['Goals', 'voor'], ['Tegen', 'tegen']].map(([n, v]) => `<tr><td class="l">${n}</td><td>${t.thuis[v]}</td><td>${t.uit[v]}</td></tr>`).join('')}<tr><td class="l">Punten per match</td><td>${per(t.thuis)}</td><td>${per(t.uit)}</td></tr></tbody></table>`;

  /* vergelijken */
  const v = () => spelers(D, $('#vseizoen').value).sort((a, b) => b.bijdrage - a.bijdrage);
  let paar = v().slice(0, 2).map(p => p.naam);
  const vergelijk = () => {
    const l = v();
    paar = paar.map((n, i) => l.some(p => p.naam === n) ? n : l.find(p => !paar.includes(p.naam) || i === 0).naam);
    $('#tegenover').innerHTML = paar.map((n, i) => { const p = l.find(x => x.naam === n); return `<label class="veld"><select data-i="${i}" aria-label="Speler ${i + 1}">${[...l].sort((a, b) => a.achternaam.localeCompare(b.achternaam)).map(x => `<option${x.naam === n ? ' selected' : ''}>${esc(x.naam)}</option>`).join('')}</select><strong>${esc(p.achternaam)} ${p.nr}</strong></label>`; }).join('');
    const [a, b] = paar.map(n => l.find(p => p.naam === n));
    $('#wissel').innerHTML = CAT.map(([c, n]) => { const max = Math.max(a[c], b[c]) || 1; return `<li><span>${toon(a, c)}</span><b class="a" style="width:${a[c] / max * 100}%"></b><em>${n}</em><b class="b" style="width:${b[c] / max * 100}%"></b><span>${toon(b, c)}</span></li>`; }).join('');
  };
  $('#tegenover').onchange = e => { const i = +e.target.dataset.i, n = e.target.value; if (paar[1 - i] === n) paar[1 - i] = paar[i]; paar[i] = n; vergelijk(); $(`#tegenover [data-i="${i}"]`).focus(); };
  $('#vseizoen').onchange = vergelijk;
  vergelijk();

  /* speler van de maand */
  $('#maandspelers').innerHTML = spelersVanDeMaand(D).slice(0, 3).map(m => { const p = D.spelers.find(x => x.naam === m.naam); return `<a class="uitgelicht" style="background:#fff" href="${spelerLink(p)}"><p>${m.tekst[0].toUpperCase() + m.tekst.slice(1)}</p>${portret(p)}<span class="naam"><span><h3>${esc(p.naam)}</h3><small>${aantal(m.goals, 'goal')} en ${aantal(m.assists, 'assist')} in ${m.wedstrijden === 1 ? 'één match' : m.wedstrijden + ' matchen'}</small></span></span></a>`; }).join('');

  /* historiek */
  const alle = spelers(D, SEIZOEN_ALLE).sort((a, b) => b.wedstrijden - a.wedstrijden || b.goals - a.goals), zs = [...D.seizoenen].reverse();
  const perSeizoen = zs.map(s => Object.fromEntries(metCijfers(D, s.seizoen).map(p => [p.naam, p])));
  $('#historiek').innerHTML = `<table class="lijst"><thead><tr><th class="l">Speler</th>${zs.map(s => `<th class="breed">${s.seizoen}</th>`).join('')}<th>Matchen</th><th>Goals</th><th>Assists</th></tr></thead><tbody>${alle.map(p => `<tr><td class="l"><a href="${spelerLink(p)}">${esc(p.naam)}</a></td>${perSeizoen.map(s => { const x = s[p.naam]; return `<td class="breed">${x.wedstrijden ? `${x.goals} <small>in ${x.wedstrijden}</small>` : ''}</td>`; }).join('')}<td><strong>${p.wedstrijden}</strong></td><td><strong>${p.goals}</strong></td><td><strong>${p.assists}</strong></td></tr>`).join('')}</tbody></table><p class="klein breed" style="margin-top:12px">Per seizoen staan de goals en het aantal matchen.</p>`;
});
