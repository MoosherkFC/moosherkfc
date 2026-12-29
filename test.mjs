// Controleert de databestanden en de LZV-lezer. Draait voor elke publicatie: gaat hier iets mis, dan blijft de vorige versie online.
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { leesWedstrijden, leesStand, leesMatch, voegSamen, seizoenVan, PLOEG } from './lees.mjs';
import { vuil } from './site/js/scheld.js';

const S = new URL('./site/', import.meta.url), data = {};
for (const n of ['club', 'players', 'matches', 'standings', 'sponsors', 'news', 'scheldwoorden']) {
  try { data[n] = JSON.parse(await readFile(new URL(`data/${n}.json`, S), 'utf8')); } catch (e) { throw new Error(`Fout in site/data/${n}.json: ${e.message}. Vaak is het een komma te veel of te weinig.`); }
}
const { club, players, matches, standings, sponsors, news } = data;

// beelden die vermeld staan, moeten bestaan
const beelden = [...club.tijdlijn, ...club.shirts, ...club.fotos, ...club.fotoband.flat(), ...club.fotoband.flat().map(f => ({ foto: f.klein })), ...news, ...players].map(x => x.foto).concat(sponsors.sponsors.map(s => s.logo), Object.values(club.tegenstanders).map(t => t.logo), matches.seizoenen.flatMap(s => s.wedstrijden.flatMap(w => w.fotos))).filter(Boolean);
for (const b of new Set(beelden)) await access(new URL(b, S)).catch(() => { throw new Error(`Beeld niet gevonden: site/${b}. Let op hoofdletters.`); });

for (const [ploeg, t] of Object.entries(club.tegenstanders)) assert(['', 'inkt-zwart', 'inkt-wit', undefined].includes(t.inkt), `club.json, ${ploeg}: inkt is inkt-zwart, inkt-wit of leeg`);

const namen = new Set(players.map(p => `${p.voornaam} ${p.achternaam}`));
assert.equal(namen.size, players.length, 'players.json: dezelfde speler staat er twee keer in');
for (const s of matches.seizoenen) for (const w of s.wedstrijden) {
  const wie = `${w.thuis} - ${w.uit}`;
  assert(w.thuis === PLOEG || w.uit === PLOEG, `matches.json, ${wie}: ${PLOEG} speelt niet mee`);
  assert(!w.datum || (/^\d{4}-\d\d-\d\d$/.test(w.datum) && /^\d\d:\d\d$/.test(w.uur)), `matches.json, ${wie}: schrijf de datum als 2027-01-31 en het uur als 20:00`);
  for (const p of w.spelers) assert(namen.has(p.naam), `matches.json, ${wie}: ${p.naam} staat niet in players.json`);
  if (w.score) assert(w.spelers.reduce((t, p) => t + p.goals, 0) <= w.score[w.thuis === PLOEG ? 0 : 1], `matches.json, ${wie}: meer goals bij de spelers dan in de uitslag`);
}
// klassement van het lopende seizoen moet kloppen met de losse uitslagen
const nu = standings.seizoenen[0];
for (const r of nu.stand) {
  const g = nu.uitslagen.filter(u => u.thuis === r.ploeg || u.uit === r.ploeg).map(u => u.thuis === r.ploeg ? u.score : [u.score[1], u.score[0]]);
  const punten = g.reduce((t, [a, b]) => t + (a > b ? 3 : a === b ? 1 : 0), 0);
  // alleen melden: de LZV Cup kan punten aftrekken
  if (g.length !== r.gespeeld || punten !== r.punten) console.warn(`Let op: ${r.ploeg} heeft ${r.punten} punten uit ${r.gespeeld}, de uitslagen geven ${punten} uit ${g.length}.`);
}

// lezer, met stukjes van de echte LZV-pagina's
const li = (d, t, s, u, z, id) => `<li class="item"> <div class="item-row row"> <div class="item-col col-lg-2 col-3"> <span class="d-none d-lg-block">${d}</span> </div> <div class="item-col text-end"> <a href="/teams/detail/1">${t}</a> </div> <div class="item-col"> <span>${s}</span> </div> <div class="item-col"> <a href="/teams/detail/2">${u}</a> </div> <div class="item-col"> <a href="/sportshalls/detail/37">${z}</a> </div> <div class="item-col">${id ? `<a href="/results/detail/${id}">x</a>` : ''}</div> </div> </li>`;
const lijst = leesWedstrijden(li('za 05/09/2026 21u00', 'Yung Boys Hasselt', '6 &nbsp; - &nbsp; 7', PLOEG, 'Elckerlyc&nbsp;Hasselt', 113679) + li('za 02/01/2027 20u00', PLOEG, '-', 'Los Diablos', 'Elckerlyc&nbsp;Hasselt') + li('', PLOEG, '-', 'Sporting Erma', ''));
assert.deepEqual(lijst[0], { id: 113679, datum: '2026-09-05', uur: '21:00', thuis: 'Yung Boys Hasselt', uit: PLOEG, zaal: 'Elckerlyc Hasselt', score: [6, 7] });
assert.equal(lijst[1].score, null);
assert.equal(lijst[2].datum, '');
assert.equal(seizoenVan(lijst), '2026-2027');
const rij = `<li class="item">${['6 Moos Herk FC', 9, 4, 0, 5, 45, 60, -15, 12, '1.3'].map(x => `<div class="item-col">${x}</div>`).join('')}</li>`;
assert.deepEqual(leesStand(rij), [{ ploeg: PLOEG, gespeeld: 9, winst: 4, gelijk: 0, verlies: 5, voor: 45, tegen: 60, punten: 12 }]);
assert.equal(leesWedstrijden(rij).length, 0);
const kaart = (p, r) => `<div class="card-title"><a href='/teams/detail/1'>${p}</a></div> <table> <tr> <th>Nr</th> </tr> <tr> <th scope="row">${r}</td> </tr> </table>`;
const m = leesMatch(`<td> 7&nbsp;-&nbsp;4 </td>` + kaart('Yung Boys Hasselt', '92</th> <td> <a href="/player/1">Louis Olaerts</a> </td> <td>2</td> <td>0') + kaart(PLOEG, '1</th> <td> <a href="/player/28911">Devon Snoeckx</a> &nbsp;(K) </td> <td>0</td> <td>1'));
assert.deepEqual(m, { forfait: false, spelers: [{ nr: 1, naam: 'Devon Snoeckx', goals: 0, assists: 1 }] });
// eigen verslag en handmatige uitslag overleven een update
const basis = { zaal: '', spelers: [], fotos: [] };
const na = voegSamen([{ ...basis, datum: '2026-09-05', uur: '21:00', thuis: 'Yung Boys Hasselt', uit: PLOEG, score: null, verslag: 'Mooi' }, { ...basis, datum: '2027-01-02', uur: '20:00', thuis: PLOEG, uit: 'Los Diablos', score: [5, 1], verslag: '', handmatig: true }], lijst);
assert.equal(na[0].verslag, 'Mooi');
assert.deepEqual(na[0].score, [6, 7]);
assert.deepEqual(na[1].score, [5, 1]);
assert.equal(na.length, 3);

// scheldwoorden: wat tegengehouden wordt, en gewone namen die moeten kunnen
for (const t of ['kut', 'KLOOTZAK', 'k4nker', 'fuuuck', 'k.u.t', 'k u t', 'kan-ker', 'Bakkerij Hoer', 'wat een kutclub']) assert(vuil(t, data.scheldwoorden), `scheldwoord niet herkend: ${t}`);
for (const t of ["Pizza's Bapoli", "O'Learys Hasselt", 'Kuttekoven', 'Neukermans', 'Nigeria Food', 'Stichting tegen Kanker', 'Garage Van der Kloot', 'Jan Teeven', 'K&K Dakwerken', 'Orbit Chalet', 'Wij willen graag sponsoren! Kunnen we de kosten aftrekken en een zaal huren?', '']) assert(!vuil(t, data.scheldwoorden), `onterecht geweigerd: ${t}`);
console.log('Alles in orde.');
