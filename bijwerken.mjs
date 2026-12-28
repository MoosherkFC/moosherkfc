// Haalt de cijfers op bij de LZV Cup en werkt site/data bij.
// Klopt er iets niet, dan blijven de vorige cijfers staan.
import { readFile, writeFile } from 'node:fs/promises';
import { lees, controle, leesWedstrijden, leesStand, leesMatch, reeksPad, seizoenVan, voegSamen, netjes, PLOEG } from './lees.mjs';

const BASIS = process.env.LZV_BASIS || 'https://www.lzvcup.be';
const PLOEG_ID = 2207;
const pad = n => new URL(`./site/${n}`, import.meta.url);
const open = async n => JSON.parse(await readFile(pad(n), 'utf8'));

const haal = async p => {
  for (let poging = 1; ; poging++) {
    try {
      const r = await fetch(BASIS + p, { headers: { 'user-agent': 'MoosHerkFC-website (moosherkfc@gmail.com)' }, signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`${p}: status ${r.status}`);
      return await r.text();
    } catch (e) {
      if (poging === 3) throw e;
      await new Promise(ok => setTimeout(ok, poging * 10000));
    }
  }
};
const stop = t => { console.error('Niet bijgewerkt: ' + t); process.exit(1); };
const vandaag = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Brussels' }).format(new Date());

const overzicht = await haal(`/teams/overview/${PLOEG_ID}`), detail = await haal(`/teams/detail/${PLOEG_ID}`);
const kort = lees(overzicht, detail), fouten = controle(kort);
if (fouten.length) stop(fouten.join(', '));
const rp = reeksPad(overzicht);
if (!rp) stop('link naar de reeks niet gevonden');
const reeksHtml = await haal(rp), stand = leesStand(reeksHtml);
if (!stand.some(r => r.ploeg === PLOEG)) stop('stand van de reeks niet gevonden');

/* wedstrijden */
const matches = await open('data/matches.json'), standen = await open('data/standings.json'), spelers = await open('data/players.json');
const eigen = leesWedstrijden(overzicht).filter(w => w.thuis === PLOEG || w.uit === PLOEG), seizoen = seizoenVan(eigen);
let z = matches.seizoenen.find(s => s.seizoen === seizoen);
if (!z) matches.seizoenen.unshift(z = { seizoen, reeks: kort.reeks, wedstrijden: [] });
z.reeks = kort.reeks;
z.wedstrijden = voegSamen(z.wedstrijden, eigen);
// opstellingen: nieuwe matchen, en die van de laatste drie weken opnieuw voor verbeteringen achteraf
const grens = new Date(Date.now() - 21 * 864e5).toISOString().slice(0, 10);
for (const w of z.wedstrijden) {
  if (!w.score || !w.id || w.handmatig || w.forfait || (w.spelers.length && w.datum < grens)) continue;
  const m = leesMatch(await haal(`/results/detail/${w.id}`));
  if (m.forfait) w.forfait = true;
  if (m.spelers.length) w.spelers = m.spelers;
}
/* nieuwe spelers verschijnen vanzelf */
for (const s of z.wedstrijden.flatMap(w => w.spelers)) {
  if (spelers.some(p => `${p.voornaam} ${p.achternaam}` === s.naam)) continue;
  const [voornaam, ...a] = s.naam.split(' ');
  spelers.push({ nr: s.nr, voornaam, achternaam: a.join(' '), positie: '', foto: '', actief: true, historiek: {} });
}
/* klassement en alle uitslagen van de reeks */
let k = standen.seizoenen.find(s => s.seizoen === seizoen);
if (!k) standen.seizoenen.unshift(k = { seizoen });
Object.assign(k, { reeks: kort.reeks, bron: 'https://www.lzvcup.be' + rp, stand, uitslagen: leesWedstrijden(reeksHtml).filter(w => w.score).map(({ datum, thuis, uit, score }) => ({ datum, thuis, uit, score })) });
matches.bijgewerkt = standen.bijgewerkt = vandaag;

await writeFile(pad('data/matches.json'), netjes(matches));
await writeFile(pad('data/standings.json'), netjes(standen));
await writeFile(pad('data/players.json'), netjes(spelers));

// Het oude bestand data.json blijft bestaan voor wie het al gebruikt, bijvoorbeeld een widget
const oud = await open('data.json');
if (kort.spelers.length < 6) kort.spelers = oud.spelers;
if (!kort.palmares.length) kort.palmares = oud.palmares;
await writeFile(pad('data.json'), JSON.stringify({ bijgewerkt: vandaag, ...kort }, null, 1) + '\n');
console.log(`Bijgewerkt: ${z.wedstrijden.length} wedstrijden, ${stand.length} ploegen, ${spelers.length} spelers.`);
