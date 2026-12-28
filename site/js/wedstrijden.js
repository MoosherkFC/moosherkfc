import { $, start, esc, datum, uur, zaal, route, volgende, embleem, strepen, agendaKnop, lzvLink, hoofdletter, keuze, knoppen, venster, ics, PLOEG } from './kern.js';
import { spelerLink } from './onderdelen.js';

start(D => {
  const f = { seizoen: D.nu.seizoen, status: 'alles', plaats: 'alles', maand: '' };
  const straks = volgende(D);
  // op een smartphone: meteen wat eraan komt, en de andere filters dicht
  if (innerWidth <= 700) { $('#meerfilters').open = false; if (straks) f.status = 'gepland'; }
  const alle = D.seizoenen.flatMap(z => z.wedstrijden.map(w => ({ ...w, seizoen: z.seizoen })));

  $('#seizoen').innerHTML = D.seizoenen.map(z => `<option>${z.seizoen}</option>`).join('');
  $('#f-status .keus').innerHTML = knoppen([['alles', 'Alles'], ['gespeeld', 'Gespeeld'], ['gepland', 'Gepland']], f.status);
  $('#f-plaats .keus').innerHTML = knoppen([['alles', 'Alles'], ['thuis', 'Thuis'], ['uit', 'Uit']], 'alles');

  const maanden = () => {
    const m = [...new Set(alle.filter(w => w.seizoen === f.seizoen && w.datum).map(w => w.datum.slice(0, 7)))].sort();
    $('#maand').innerHTML = '<option value="">Alle maanden</option>' + m.map(x => `<option value="${x}">${maandnaam(x)}</option>`).join('');
  };
  const maandnaam = m => hoofdletter(datum(new Date(m + '-15T12:00:00Z'), { month: 'long', year: 'numeric' }));

  const rij = w => `<li><button type="button" class="match${straks && w.sleutel === straks.sleutel && w.seizoen === D.nu.seizoen ? ' straks-eerst' : ''}" value="${w.sleutel}">
    <span class="dag">${w.d ? `${datum(w.d, { day: 'numeric' })} ${datum(w.d, { month: 'short' }).replace('.', '')}<small>${datum(w.d, { weekday: 'long' })}</small>` : 'Datum<small>volgt</small>'}</span>
    <span class="wie">${esc(w.thuis)} - ${esc(w.uit)}<small>${w.thuisploeg ? 'Thuis' : 'Uit'}${w.zaal ? ', ' + esc(w.zaal) : ''}${w.forfait ? ', forfait' : ''}</small></span>
    <span class="score ${w.uitslag}">${w.gespeeld ? `<span>${w.score.join('-')}</span>` : w.d ? (+w.d + 36e5 < Date.now() ? '<small>uitslag volgt</small>' : uur(w)) : ''}</span></button></li>`;

  const teken = () => {
    const z = D.seizoenen.find(x => x.seizoen === f.seizoen);
    const heeft = z.wedstrijden.length > 0;
    for (const id of ['#f-status', '#f-plaats', '#f-maand']) $(id).hidden = !heeft;
    if (!heeft) {
      const st = D.standen.seizoenen.find(x => x.seizoen === f.seizoen), i = st.stand.findIndex(r => r.ploeg === PLOEG), r = st.stand[i];
      $('#aantal').textContent = '';
      $('#kalender').innerHTML = `<div class="maand"><h2>${esc(z.reeks)}</h2><div><p style="font-size:18px">${r.gespeeld} matchen: ${r.winst} gewonnen, ${r.gelijk} gelijk, ${r.verlies} verloren. ${r.voor} goals gemaakt, ${r.tegen} tegen. Geëindigd op plaats ${i + 1} met ${r.punten} punten.</p><p class="klein" style="margin:12px 0 20px">De LZV Cup toont van afgelopen seizoenen geen losse uitslagen meer.</p><a class="knop lijn" href="klassement.html#${f.seizoen}">Bekijk de eindstand</a></div></div>`;
      return;
    }
    const l = alle.filter(w => w.seizoen === f.seizoen && (f.status === 'alles' || (f.status === 'gespeeld') === w.gespeeld) && (f.plaats === 'alles' || (f.plaats === 'thuis') === w.thuisploeg) && (!f.maand || w.datum?.startsWith(f.maand)));
    // gespeelde matchen: de recentste eerst
    if (f.status === 'gespeeld') l.reverse();
    $('#aantal').textContent = l.length === 1 ? '1 wedstrijd' : `${l.length} wedstrijden`;
    const groepen = Object.groupBy ? Object.groupBy(l, w => w.datum?.slice(0, 7) || 'zonder') : l.reduce((o, w) => ((o[w.datum?.slice(0, 7) || 'zonder'] ??= []).push(w), o), {});
    $('#kalender').innerHTML = Object.entries(groepen).map(([m, ws]) => `<section class="maand"><h2>${m === 'zonder' ? 'Nog te plannen' : maandnaam(m)}</h2><ul>${ws.map(rij).join('')}</ul></section>`).join('') || '<p>Geen wedstrijden met deze filters. Kies een andere maand of toon alles.</p>';
  };

  const detail = async w => {
    const met = (v, t) => { const l = w.opstelling.filter(s => s[v]).sort((a, b) => b[v] - a[v]); return l.length ? `<div><h3>${t}</h3><ul>${l.map(s => `<li><a href="${spelerLink(s)}">${esc(s.naam)}</a> ${s[v]}</li>`).join('')}</ul></div>` : ''; };
    const tot = w.opstelling.reduce((t, s) => t + s.goals, 0);
    const d = venster(`<div class="top ${w.gespeeld ? 'zwart' : 'oranje-vlak'}"><div class="duel"><div>${embleem(D, w.thuis)}<span>${esc(w.thuis)}</span></div><div>${w.gespeeld ? `<span class="vh">${w.score.join('-')}</span><div class="eind" aria-hidden="true"><span class="cijfer">${strepen(w.score[0])}</span><span class="cijfer">${strepen('-')}</span><span class="cijfer">${strepen(w.score[1])}</span></div>` : `<strong class="groot" style="font-size:44px">${w.uur ? uur(w) : ''}</strong>`}</div><div>${embleem(D, w.uit)}<span>${esc(w.uit)}</span></div></div></div>
      <div class="in"><div class="gegevens" style="margin-bottom:24px"><strong>${w.d ? `${hoofdletter(datum(w.d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))} om ${uur(w)} uur` : 'Datum volgt'}</strong><span>${w.thuisploeg ? 'Thuis' : 'Uit'}${w.zaal ? ' in ' + esc(zaal(D, w)) : ''}</span>${w.forfait ? '<span>Forfait. De match is niet gespeeld, de uitslag telt mee in het klassement.</span>' : ''}</div>
      ${w.gespeeld && !w.forfait ? `<div class="twee">${met('goals', 'Goals')}${met('assists', 'Assists')}</div>${tot && tot < w.voor ? `<p class="klein" style="margin-top:12px">Van ${w.voor - tot === 1 ? 'één goal' : w.voor - tot + ' goals'} staat bij de LZV Cup geen maker.</p>` : ''}
      <h3 style="margin:28px 0 8px">Opstelling</h3>${w.opstelling.length ? `<p>${[...w.opstelling].sort((a, b) => a.nr - b.nr).map(s => `${s.nr} <a href="${spelerLink(s)}">${esc(s.naam)}</a>`).join(', ')}</p>` : '<p>Niet beschikbaar.</p>'}
      <h3 style="margin:28px 0 8px">Verslag</h3><p>${w.verslag ? esc(w.verslag).replace(/\n/g, '<br>') : 'Van deze match is nog geen verslag.'}</p>${w.fotos.length ? `<h3 style="margin:28px 0 8px">Foto's</h3><div class="fotos">${w.fotos.map(x => `<img src="${esc(x)}" loading="lazy" alt="Foto van ${esc(w.thuis)} tegen ${esc(w.uit)}">`).join('')}</div>` : ''}` : ''}
      <div class="rij" style="margin-top:32px">${!w.gespeeld && w.d ? agendaKnop(D, [w], w.sleutel, 'Zet in agenda', 'knop oranje') + `<a class="knop lijn" href="${route(D, w)}">Bekijk route</a>` : ''}${w.d && !w.forfait ? `<button type="button" class="knop" id="beeld">Maak ${w.gespeeld ? 'een full time-beeld' : 'een matchday-beeld'}</button>` : ''}<a class="knop lijn" href="${lzvLink(w)}">Officiële pagina bij de LZV Cup</a></div></div>`,
      `${w.thuis} tegen ${w.uit}`, () => { if (location.hash.slice(1) === w.sleutel) history.replaceState(null, '', location.pathname); });
    const b = $('#beeld', d);
    if (b) b.onclick = async () => (await import('./beeld.js')).maker(D, { soort: w.gespeeld ? 'fulltime' : 'matchday', wedstrijd: w });
  };

  $('#kalender').addEventListener('click', e => { const b = e.target.closest('.match'); if (b) location.hash = b.value; });
  const vanHash = () => { const s = location.hash.slice(1), w = alle.find(x => x.sleutel === s); document.querySelector('dialog')?.close(); if (w) detail(w); };
  addEventListener('hashchange', vanHash);

  $('#seizoen').onchange = e => { f.seizoen = e.target.value; f.maand = ''; maanden(); teken(); };
  $('#maand').onchange = e => { f.maand = e.target.value; teken(); };
  keuze($('#f-status .keus'), v => { f.status = v; teken(); });
  keuze($('#f-plaats .keus'), v => { f.plaats = v; teken(); });

  const komend = D.nu.wedstrijden.filter(w => w.d && !w.gespeeld);
  $('#agenda').innerHTML = `<h2 style="margin-bottom:16px">In uw agenda</h2><p>Download de kalender één keer, of abonneer u: dan verandert uw agenda mee als de LZV Cup een match verplaatst.</p><div class="rij" style="margin-top:20px">${komend.length ? agendaKnop(D, komend, 'moos-herk-fc-kalender', `Download ${komend.length} wedstrijden`) : ''}<a class="knop lijn" href="${D.club.lzvAgenda.replace('https:', 'webcal:')}">Abonneer via de LZV Cup</a></div>`;
  maanden(); teken(); vanHash();
});
