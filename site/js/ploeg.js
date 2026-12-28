import { $, $$, start, esc, kern, getal, aantal, strepen, keuze } from './kern.js';
import { portret, spelerLink } from './onderdelen.js';

const KOLOM = [['nr', 'Nr'], ['achternaam', 'Speler'], ['wedstrijden', 'Matchen'], ['goals', 'Goals'], ['assists', 'Assists'], ['gemiddeld', 'Goals per match'], ['bijdrage', 'Samen']];

start(D => {
  const spelers = kern(D);
  let gekozen = spelers.find(p => p.slug === location.hash.slice(1)) ?? [...spelers].sort((a, b) => b.goals - a.goals)[0];
  let weergave = 'kaarten', sorteer = 'nr', op = true, s;

  const lijst = () => {
    const q = $('#zoek').value.trim().toLowerCase(), toon = $('#toon').value;
    const l = spelers.filter(p => (p.naam + ' ' + p.nr).toLowerCase().includes(q) && (toon === 'alle' || (toon === 'gespeeld' && p.wedstrijden) || (toon === 'gescoord' && p.goals) || (toon === 'keeper' && p.positie === 'Keeper')));
    return l.sort((a, b) => (typeof a[sorteer] === 'string' ? a[sorteer].localeCompare(b[sorteer], 'nl') : a[sorteer] - b[sorteer]) * (op ? 1 : -1) || a.nr - b.nr);
  };

  const teken = () => {
    const l = lijst();
    $('#lijst').innerHTML = !l.length ? '<p>Geen speler gevonden. Pas de filters aan.</p>' : weergave === 'kaarten'
      ? `<div class="kaarten">${l.map(p => `<button type="button" class="kaart" value="${p.slug}" aria-pressed="${p === gekozen}">${portret(p)}<span><strong>${esc(p.voornaam)}<br>${esc(p.achternaam)}</strong><span class="klein">${p.positie ? esc(p.positie) + ', ' : ''}nummer ${p.nr}<br>${aantal(p.goals, 'goal')}, ${aantal(p.assists, 'assist')}</span></span></button>`).join('')}</div>`
      : `<div class="schuif"><table class="lijst"><thead><tr>${KOLOM.map(([k, t]) => `<th${k === 'achternaam' ? ' class="l"' : k === 'gemiddeld' ? ' class="breed"' : ''}${k === sorteer ? ` aria-sort="${op ? 'ascending' : 'descending'}"` : ''}><button type="button" data-kolom="${k}">${t}</button></th>`).join('')}</tr></thead><tbody>${l.map(p => `<tr class="${p === gekozen ? 'aan' : ''}"><td class="nr">${p.nr}</td><td class="l"><button type="button" class="naamknop" value="${p.slug}" aria-pressed="${p === gekozen}">${esc(p.naam)}</button></td><td>${p.wedstrijden}</td><td>${p.goals}</td><td>${p.assists}</td><td class="breed">${getal(p.gemiddeld)}</td><td>${p.bijdrage}</td></tr>`).join('')}</tbody></table></div>`;
  };

  const profiel = () => {
    const p = gekozen;
    $('#achtergrond').innerHTML = strepen(p.nr);
    $('#podiumvak').classList.toggle('keeper', p.positie === 'Keeper');
    $('#profiel').innerHTML = `<h2>${esc(p.naam)}</h2><dl class="cijferrij">${[['nummer', p.nr], ...(p.positie ? [['positie', p.positie]] : []), ['matchen', p.wedstrijden], [p.goals === 1 ? 'goal' : 'goals', p.goals], [p.assists === 1 ? 'assist' : 'assists', p.assists], ['goals per match', getal(p.gemiddeld)], ['samen', p.bijdrage]].map(([t, w]) => `<div><dt>${t}</dt><dd>${esc(w)}</dd></div>`).join('')}</dl><div class="rij"><a class="knop oranje" href="${spelerLink(p)}">Volledig profiel</a><button type="button" class="knop lijn" id="om">Draai om</button><span class="blader"><button type="button" class="knop lijn" value="-1" aria-label="Vorige speler"><i></i></button><button type="button" class="knop lijn" value="1" aria-label="Volgende speler"><i></i></button></span></div>`;
    $('#om').onclick = () => s?.om();
    $('.blader').onclick = e => { const b = e.target.closest('button'), l = lijst(); if (!b || !l.length) return; kies(l[(l.indexOf(gekozen) + +b.value + l.length) % l.length]); $(`.blader [value="${b.value}"]`).focus({ preventScroll: true }); $('.kaart[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' }); };
  };

  const kies = p => {
    gekozen = p;
    profiel(); teken();
    history.replaceState(null, '', '#' + p.slug);
    s?.zet({ kit: p.positie === 'Keeper' ? 'keeper' : 'thuis', speler: p });
    s?.draai(Math.PI);
    if (innerWidth <= 860 && $('#podiumvak').getBoundingClientRect().top < 0) $('#podiumvak').scrollIntoView();
  };

  $('#lijst').addEventListener('click', e => {
    const k = e.target.closest('[data-kolom]'), b = e.target.closest('[value]');
    if (k) {
      const n = k.dataset.kolom;
      op = n === sorteer ? !op : n === 'nr' || n === 'achternaam';
      sorteer = n; teken();
      $(`[data-kolom=${n}]`).focus();
    } else if (b) {
      const v = b.value, x = $('.kaarten')?.scrollLeft;
      kies(spelers.find(p => p.slug === v));
      if (x) $('.kaarten').scrollLeft = x;
      $(`#lijst [value="${v}"]`)?.focus({ preventScroll: true });
    }
  });
  $('#zoek').oninput = $('#toon').onchange = teken;
  $('#sorteer').onchange = e => { sorteer = e.target.value; op = sorteer === 'nr' || sorteer === 'achternaam'; teken(); };
  keuze($('#weergave'), w => { weergave = w; teken(); });

  profiel(); teken();
  import('./shirt.js').then(async ({ shirt }) => { s = await shirt($('#shirt'), { donker: true, hoek: Math.PI, kit: gekozen.positie === 'Keeper' ? 'keeper' : 'thuis', speler: gekozen }); s.zet({ kit: gekozen.positie === 'Keeper' ? 'keeper' : 'thuis', speler: gekozen }); }).catch(console.error);
});
