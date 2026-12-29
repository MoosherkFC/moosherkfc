// Vindt scheldwoorden, ook met cijfers (k4nker), herhaalde letters (fuuuck) of losse letters (k.u.t).
// L komt uit data/scheldwoorden.json: "overal" telt ook midden in een woord, "woord" alleen als los woord.
const CIJFER = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', '@': 'a', $: 's', '!': 'i', '|': 'i', '€': 'e' };
const kaal = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[0134578@$|€]|!(?=[a-z])/g, c => CIJFER[c]);
// een dubbele letter in de lijst moet ook in de tekst dubbel zijn, anders valt Nigeria mee op
const patroon = w => w.replace(/(.)\1*/g, (reeks, letter) => `${letter}{${reeks.length},}`);

export function vuil(tekst, L) {
  let t = kaal(tekst);
  for (const m of L.mag) t = t.replaceAll(m, ' ');
  const los = t.replace(/\b([a-z])[^a-z]+(?=[a-z]\b)/g, '$1');
  // per stuk zonder spatie, zodat kan-ker opvalt maar twee gewone woorden na elkaar niet
  const stukken = `${t} ${los}`.split(/\s+/).map(s => s.replace(/[^a-z]/g, ''));
  const woorden = `${t} ${los}`.split(/[^a-z]+/).concat(stukken);
  return stukken.some(s => L.overal.some(w => RegExp(patroon(w)).test(s))) || woorden.some(s => L.woord.some(w => RegExp(`^${patroon(w)}$`).test(s)));
}
