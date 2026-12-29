import { $, $$, start, esc, route, venster, stil } from './kern.js';

start(D => {
  const c = D.club;
  /* tijdlijn: een gewone scrollstrook, de jaartallen springen ernaartoe */
  const lijn = $('#tijdlijn'), jaren = $('#jaren'), speel = $('#speel');
  // een nieuw seizoen bij de LZV Cup krijgt vanzelf een jaartal, tot er een eigen verhaal in club.json staat
  if (!c.tijdlijn.some(t => t.jaar === D.nu.seizoen)) c.tijdlijn.push({ jaar: D.nu.seizoen, titel: `Nieuw seizoen in ${D.nu.reeks}`, tekst: 'De kalender en de uitslagen staan bij Wedstrijden.', foto: 'img/ploeg.webp', alt: 'Ploegfoto van Moos Herk FC op het gras' });
  lijn.innerHTML = c.tijdlijn.map(t => `<li class="${/kampioen/.test(t.foto) ? 'kampioen' : ''}"><img src="${esc(t.foto)}" alt="${esc(t.alt)}" loading="lazy"><div><h3>${esc(t.titel)}</h3><p>${esc(t.tekst)}</p></div></li>`).join('');
  jaren.innerHTML = c.tijdlijn.map((t, i) => `<button type="button" value="${i}" aria-pressed="${!i}">${esc(t.jaar)}</button>`).join('');
  const naar = i => lijn.scrollTo({ left: i * lijn.clientWidth, behavior: stil ? 'auto' : 'smooth' });
  const loop = aan => { jaren.classList.toggle('loopt', aan); speel.textContent = aan ? 'Pauzeer' : 'Speel af'; };
  loop(!stil);
  speel.onclick = () => loop(!jaren.classList.contains('loopt'));
  jaren.onclick = e => { const b = e.target.closest('button'); if (b) { loop(false); naar(b.value); } };
  jaren.onanimationend = e => naar((+e.target.value + 1) % c.tijdlijn.length);
  for (const x of ['pointerdown', 'wheel', 'keydown']) lijn.addEventListener(x, () => loop(false), { passive: true });
  lijn.onscroll = () => { const i = Math.round(lijn.scrollLeft / lijn.clientWidth); $$('button', jaren).forEach((b, j) => b.setAttribute('aria-pressed', j === i)); };

  $('#naam-uitleg').textContent = c.naamUitleg;
  $('#logo-uitleg').textContent = c.logoUitleg;
  $('#kast').innerHTML = c.prijzen.map(p => `<article><span class="cijfer" aria-hidden="true">${p.plaats}</span><div><h3>${p.plaats === 1 ? 'Kampioen' : `Plaats ${p.plaats}`} in ${esc(p.reeks)}</h3><small>Seizoen ${esc(p.seizoen)}</small></div></article>`).join('');
  $('#shirtlijst').innerHTML = c.shirts.map(s => `<figure><img src="${esc(s.foto)}" width="760" height="760" loading="lazy" alt="${esc(s.naam)} van Moos Herk FC"><figcaption><h3>${esc(s.naam)}</h3><p>${esc(s.tekst)}</p></figcaption></figure>`).join('');
  $('#fotolijst').innerHTML = c.fotos.map((f, i) => `<button type="button" value="${i}" aria-label="Vergroot: ${esc(f.alt)}"><img src="${esc(f.foto)}" loading="lazy" alt=""></button>`).join('');
  $('#fotolijst').onclick = e => { const b = e.target.closest('button'); if (b) { const f = c.fotos[b.value]; venster(`<img src="${esc(f.foto)}" alt="${esc(f.alt)}"><p>${esc(f.alt)}</p>`, f.alt).classList.add('lichtbak'); } };
  $('#thuis').innerHTML = `${esc(c.thuisbasis.naam)}, ${esc(c.thuisbasis.adres)}. ${esc(c.thuisbasis.uitleg)}`;
  $('#thuis-route').innerHTML = `<a class="knop" href="${route(D, { zaal: 'Elckerlyc Hasselt' })}">Open in Google Maps</a><a class="knop lijn" href="wedstrijden.html">Bekijk de kalender</a>`;
  $('#bestuur').textContent = new Intl.ListFormat('nl-BE').format(c.bestuur) + ' vormen het bestuur.';
});
