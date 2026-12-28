import { $, start, esc, cijfers, getal, strepen, datum, venster, SEIZOEN_ALLE } from './kern.js';

start(D => {
  let s;
  const toon = () => {
    const naam = decodeURIComponent(location.hash.slice(1));
    const p = D.spelers.find(x => x.slug === naam);
    if (!p) {
      $('#speler').innerHTML = `<div class="in blok"><h1 class="groot" style="font-size:52px;margin-bottom:24px">${naam ? 'Speler niet gevonden' : 'Kies een speler'}</h1><ul style="columns:2;max-width:560px;line-height:2.2">${D.spelers.filter(x => x.actief).map(x => `<li><a href="#${x.slug}">${esc(x.naam)}</a></li>`).join('')}</ul></div>`;
      return;
    }
    document.title = `${p.naam} | Moos Herk FC`;
    const c = cijfers(D, p.naam), seizoenen = [...D.seizoenen].reverse().map(z => [z, cijfers(D, p.naam, z.seizoen)]).filter(([, x]) => x.wedstrijden), alle = cijfers(D, p.naam, SEIZOEN_ALLE);
    const matchen = D.nu.wedstrijden.filter(w => w.gespeeld).map(w => [w, w.opstelling.find(x => x.naam === p.naam)]).reverse();
    const fotos = D.club.fotos.filter(f => f.spelers.includes(p.naam));
    const actief = D.spelers.filter(x => x.actief), i = actief.indexOf(p), buur = n => actief[(i + n + actief.length) % actief.length];
    $('#speler').innerHTML = `<section class="spelerkop zwart${p.positie === 'Keeper' ? ' keeper' : ''}"><div class="achtergrond" aria-hidden="true">${strepen(p.nr)}</div>
      <div style="position:relative"><h1><span>${esc(p.voornaam)}</span><span>${esc(p.achternaam)}</span></h1>
        <dl class="cijferrij">${[['nummer', p.nr], ...(p.positie ? [['positie', p.positie]] : []), ['matchen', c.wedstrijden], [c.goals === 1 ? 'goal' : 'goals', c.goals], [c.assists === 1 ? 'assist' : 'assists', c.assists], ['goals per match', getal(c.gemiddeld)], ['goals en assists', c.bijdrage]].map(([t, w]) => `<div><dt>${t}</dt><dd>${esc(w)}</dd></div>`).join('')}</dl>
        <div class="rij"><button type="button" class="knop oranje" id="story">Maak een Instagram Story</button><button type="button" class="knop lijn" id="deel">Deel deze pagina</button></div><p id="melding" role="status" class="klein" style="margin-top:12px"></p></div>
      <div class="vak" id="shirt"></div></section>
      <section class="in blok"><div class="twee"><div><h2 style="margin-bottom:24px">Per seizoen</h2><table class="lijst"><thead><tr><th class="l">Seizoen</th><th>Matchen</th><th>Goals</th><th>Assists</th></tr></thead><tbody>${seizoenen.map(([z, x]) => `<tr><td class="l">${z.seizoen}<br><small>${esc(z.reeks)}</small></td><td>${x.wedstrijden}</td><td>${x.goals}</td><td>${x.assists}</td></tr>`).join('') || '<tr><td class="l" colspan="4">Nog geen wedstrijden.</td></tr>'}</tbody>${seizoenen.length > 1 ? `<tfoot><tr style="font-weight:700"><td class="l">Totaal</td><td>${alle.wedstrijden}</td><td>${alle.goals}</td><td>${alle.assists}</td></tr></tfoot>` : ''}</table></div>
        <div><h2 style="margin-bottom:24px">Match per match</h2><table class="lijst"><thead><tr><th class="l">Match</th><th>Uitslag</th><th>Goals</th><th>Assists</th></tr></thead><tbody>${matchen.map(([w, x]) => `<tr><td class="l"><a href="wedstrijden.html#${w.sleutel}">${esc(w.tegenstander)}</a><br><small>${datum(w.d, { day: 'numeric', month: 'long' })}, ${w.thuisploeg ? 'thuis' : 'uit'}</small></td><td>${w.voor}-${w.tegen}</td>${x ? `<td>${x.goals}</td><td>${x.assists}</td>` : `<td colspan="2"><small>${w.forfait ? 'Forfait' : 'Niet gespeeld'}</small></td>`}</tr>`).join('')}</tbody></table></div></div></section>
      ${fotos.length ? `<section class="in" style="padding-bottom:80px"><h2 style="margin-bottom:24px">Op foto</h2>${fotos.map(f => `<img src="${esc(f.foto)}" loading="lazy" alt="${esc(f.alt)}">`).join('')}</section>` : ''}
      ${i >= 0 ? `<nav class="in rij" aria-label="Andere spelers" style="justify-content:space-between;padding-bottom:64px"><a class="knop lijn" href="#${buur(-1).slug}">${esc(buur(-1).naam)}</a><a class="knop lijn" href="ploeg.html">Hele ploeg</a><a class="knop lijn" href="#${buur(1).slug}">${esc(buur(1).naam)}</a></nav>` : ''}`;
    $('#deel').onclick = async () => {
      try {
        if (navigator.share) await navigator.share({ title: document.title, url: location.href });
        else { await navigator.clipboard.writeText(location.href); $('#melding').textContent = 'Link gekopieerd.'; }
      } catch (e) { if (e.name !== 'AbortError') $('#melding').textContent = `Kopieer deze link: ${location.href}`; }
    };
    $('#story').onclick = async () => (await import('./beeld.js')).maker(D, { soort: 'speler', speler: { ...p, ...c } });
    scrollTo(0, 0);
    import('./shirt.js').then(async ({ shirt }) => { s = await shirt($('#shirt'), { donker: true, hoek: Math.PI, kit: p.positie === 'Keeper' ? 'keeper' : 'thuis', speler: p }); }).catch(console.error);
  };
  addEventListener('hashchange', toon);
  toon();
});
