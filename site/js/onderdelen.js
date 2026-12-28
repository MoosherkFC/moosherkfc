// Onderdelen die op meerdere pagina's terugkomen
import { esc, slug } from './kern.js';
import { CIJFER } from './shirt.js';

// Achterkant van het shirt met naam en nummer. Zo heeft elke speler een beeld, ook zonder foto.
export function rugshirt({ nr, achternaam, positie }) {
  const keeper = positie === 'Keeper';
  const c = [...String(nr)].map(d => CIJFER[d]), gat = 88, z = .0294;
  let x = -(c.reduce((t, d) => t + d[0], 0) + gat * (c.length - 1)) / 2;
  const cijfers = c.map(([b, p]) => { const g = `<path transform="translate(${x})" d="${p}"/>`; x += b + gat; return g; }).join('');
  const naam = achternaam.toUpperCase(), lang = naam.length * 4.8 > 42;
  return `<span class="rugshirt${keeper ? ' keeper' : ''}"><img src="img/rug-${keeper ? 'keeper' : 'thuis'}.webp" width="700" height="700" loading="lazy" alt=""><svg viewBox="0 0 100 100" aria-hidden="true"><text transform="translate(50 25.8) scale(.78 1)"${lang ? ' textLength="42" lengthAdjust="spacingAndGlyphs"' : ''}>${esc(naam)}</text><g transform="translate(50 29.4) scale(${z})">${cijfers}</g></svg></span>`;
}
export const portret = p => p.foto ? `<img class="foto" src="${esc(p.foto)}" loading="lazy" alt="${esc(p.naam)}">` : rugshirt(p);
export const spelerLink = p => `speler.html#${slug(p.naam)}`;
