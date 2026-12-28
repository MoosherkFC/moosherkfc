import { $, $$, start, esc, strepen, route, venster, stil } from './kern.js';

start(D => {
  const c = D.club;
  /* tijdlijn: een gewone scrollstrook, de jaartallen springen ernaartoe */
  const lijn = $('#tijdlijn'), jaren = $('#jaren');
  lijn.innerHTML = c.tijdlijn.map(t => `<li class="${/kampioen/.test(t.foto) ? 'kampioen' : ''}"><img src="${esc(t.foto)}" alt="${esc(t.alt)}" loading="lazy"><div><h3>${esc(t.titel)}</h3><p>${esc(t.tekst)}</p></div></li>`).join('');
  jaren.innerHTML = c.tijdlijn.map((t, i) => `<button type="button" value="${i}" aria-pressed="${!i}">${esc(t.jaar)}</button>`).join('');
  jaren.onclick = e => { const b = e.target.closest('button'); if (b) lijn.scrollTo({ left: b.value * lijn.clientWidth, behavior: stil ? 'auto' : 'smooth' }); };
  lijn.onscroll = () => { const i = Math.round(lijn.scrollLeft / lijn.clientWidth); $$('button', jaren).forEach((b, j) => b.setAttribute('aria-pressed', j === i)); };

  $('#naam-uitleg').textContent = c.naamUitleg;
  $('#logo-uitleg').textContent = c.logoUitleg;
  $('#kast').innerHTML = c.prijzen.map(p => `<article><span class="cijfer" aria-hidden="true">${strepen(p.plaats)}</span><div><h3>${p.plaats === 1 ? 'Kampioen' : `Plaats ${p.plaats}`} in ${esc(p.reeks)}</h3><small>Seizoen ${esc(p.seizoen)}</small></div></article>`).join('');
  $('#shirtlijst').innerHTML = c.shirts.map(s => `<figure><img src="${esc(s.foto)}" width="760" height="760" loading="lazy" alt="${esc(s.naam)} van Moos Herk FC"><figcaption><h3>${esc(s.naam)}</h3><p>${esc(s.tekst)}</p></figcaption></figure>`).join('');
  $('#fotolijst').innerHTML = c.fotos.map((f, i) => `<button type="button" value="${i}" aria-label="Vergroot: ${esc(f.alt)}"><img src="${esc(f.foto)}" loading="lazy" alt=""></button>`).join('');
  $('#fotolijst').onclick = e => { const b = e.target.closest('button'); if (b) { const f = c.fotos[b.value]; venster(`<img src="${esc(f.foto)}" alt="${esc(f.alt)}"><p>${esc(f.alt)}</p>`, f.alt).classList.add('lichtbak'); } };
  $('#thuis').innerHTML = `${esc(c.thuisbasis.naam)}, ${esc(c.thuisbasis.adres)}. ${esc(c.thuisbasis.uitleg)}`;
  $('#thuis-route').innerHTML = `<a class="knop" href="${route(D, { zaal: 'Elckerlyc Hasselt' })}">Open in Google Maps</a><a class="knop lijn" href="wedstrijden.html">Bekijk de kalender</a>`;
  $('#bestuur').textContent = new Intl.ListFormat('nl-BE').format(c.bestuur) + ' vormen het bestuur.';
});
