// Haalt de cijfers op bij de LZV Cup en schrijft site/data.json.
// Klopt er iets niet, dan blijven de vorige cijfers staan.
import { readFile, writeFile } from 'node:fs/promises';
import { lees, controle } from './lees.mjs';

const BASIS = process.env.LZV_BASIS || 'https://www.lzvcup.be';
const PLOEG_ID = 2207;
const DOEL = new URL('./site/data.json', import.meta.url);

const haal = async pad => {
  for (let poging = 1; ; poging++) {
    try {
      const r = await fetch(BASIS + pad, { headers: { 'user-agent': 'MoosHerkFC-website (moosherkfc@gmail.com)' }, signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`${pad}: status ${r.status}`);
      return await r.text();
    } catch (e) {
      if (poging === 3) throw e;
      await new Promise(ok => setTimeout(ok, poging * 10000));
    }
  }
};

const oud = JSON.parse(await readFile(DOEL, 'utf8'));
const overzicht = await haal(`/teams/overview/${PLOEG_ID}`);
const detail = await haal(`/teams/detail/${PLOEG_ID}`);
const nieuw = lees(overzicht, detail);
const fouten = controle(nieuw);
if (fouten.length) {
  console.error('Niet bijgewerkt: ' + fouten.join(', '));
  process.exit(1);
}
// Bij de start van een seizoen heeft nog bijna niemand gespeeld: hou dan de vorige lijst.
if (nieuw.spelers.length < 6) nieuw.spelers = oud.spelers;
if (!nieuw.palmares.length) nieuw.palmares = oud.palmares;
const vandaag = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Brussels' }).format(new Date());
await writeFile(DOEL, JSON.stringify({ bijgewerkt: vandaag, ...nieuw }, null, 1) + '\n');
console.log(`Bijgewerkt: ${nieuw.matchen.length} matchen, ${nieuw.stand.length} ploegen, ${nieuw.spelers.length} spelers.`);
