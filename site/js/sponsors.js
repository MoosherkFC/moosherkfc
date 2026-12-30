import { $, start, haal, esc, keuze, knoppen } from './kern.js';
import { vuil } from './scheld.js';

// plaats: [naam, soort kledij, hoek om te tonen, pakket]
const PLEK = { borst: ['Borst', 'shirt', 0, 'Hoofdsponsor'], rug: ['Rug', 'shirt', Math.PI, 'Hoofdsponsor'], mouw: ['Mouw', 'shirt', -.75, 'Kledingsponsor'], trui: ['Opwarmtrui', 'trui', Math.PI - .15, 'Kledingsponsor'], broek: ['Broekje', 'broek', Math.PI + .12, 'Kledingsponsor'] };

// Korte velden maken we leeg, even wachten want Kuttekoven begint ook met een scheldwoord. Een lang bericht blijft staan, maar vertrekt niet.
function bewaak(veld, L, wissen) {
  let wacht;
  veld.addEventListener('input', () => {
    clearTimeout(wacht);
    const mis = vuil(veld.value, L), uitleg = wissen ? 'Dat woord nemen we niet op. Vul een andere naam in.' : 'Er staat een scheldwoord in uw bericht. Haal het weg om te versturen.';
    veld.setCustomValidity(mis ? uitleg : '');
    veld.parentNode.querySelector('.fout')?.remove();
    if (!mis) return;
    veld.insertAdjacentHTML('afterend', `<span class="fout" role="alert">${uitleg}</span>`);
    if (wissen) wacht = setTimeout(() => { veld.value = ''; veld.setCustomValidity(''); }, 1000);
  });
}

start(async D => {
  const L = await haal('scheldwoorden');
  const S = D.sponsors, pakket = n => S.pakketten.find(p => p.naam === n);
  $('#onze').innerHTML = S.sponsors.map(s => `<article class="sponsor"><img src="${esc(s.logo)}" width="${s.breedte}" height="${s.hoogte}" style="width:min(100%,${Math.round(220 * s.breedte / s.hoogte)}px)" loading="lazy" alt="Logo ${esc(s.naam)}"><div><h2 style="font-size:clamp(32px,3.6vw,48px)">${esc(s.naam)}</h2><p>${esc(s.tekst)}</p><p class="klein">${esc(s.plaats)}</p><a class="meer" href="${esc(s.link)}">${esc(s.linktekst)}</a></div></article>`).join('');
  $('#bereik').innerHTML = S.bereik.map(b => `<div style="display:flex;flex-direction:column"><dt style="order:2;margin-top:16px;font-weight:500">${esc(b.tekst)}</dt><dd class="groot" style="font-size:clamp(64px,8vw,116px)">${esc(b.cijfer)}</dd></div>`).join('');
  $('#voorwaarden').textContent = S.voorwaarden;
  $('#pakketlijst').innerHTML = S.pakketten.map(p => `<article><h3>${esc(p.naam)}</h3><div class="euro"><span aria-hidden="true">€</span><span class="cijfer" aria-hidden="true">${p.prijs}</span><span class="vh">${p.prijs} euro per seizoen</span></div><ul>${p.voordelen.map(v => `<li>${esc(v)}</li>`).join('')}</ul><button type="button" class="knop" value="${esc(p.naam)}">Kies ${esc(p.naam)}</button></article>`).join('');
  $('#pakket').innerHTML = S.pakketten.map(p => `<option value="${esc(p.naam)}">${esc(p.naam)}, €${p.prijs}</option>`).join('') + '<option value="">Weet ik nog niet</option>';

  /* uw logo op het shirt */
  let plek = 'borst', logo = null, s;
  const invoer = $('#bedrijf'), tekst = () => (!vuil(invoer.value, L) && invoer.value.trim() || 'UW LOGO HIER').toUpperCase();
  $('#plek').innerHTML = knoppen(Object.entries(PLEK).map(([k, v]) => [k, v[0]]), plek);
  const wit = beeld => { const f = Math.min(1, 1200 / Math.max(beeld.width, beeld.height)), c = document.createElement('canvas'); c.width = Math.max(1, beeld.width * f); c.height = Math.max(1, beeld.height * f); const X = c.getContext('2d'); X.drawImage(beeld, 0, 0, c.width, c.height); if ($('#wit').checked) { X.globalCompositeOperation = 'source-in'; X.fillStyle = '#f6f6f6'; X.fillRect(0, 0, c.width, c.height); } return c; };
  const teken = () => {
    const [, soort, , p] = PLEK[plek];
    $('#prijs').innerHTML = `<span class="euro"><span aria-hidden="true">€</span><span class="cijfer" aria-hidden="true">${pakket(p).prijs}</span></span><span><strong>${p}</strong><br><span class="vh">${pakket(p).prijs} euro </span>per seizoen</span>`;
    s?.zet({ soort, sponsor: { plek, tekst: tekst(), logo: logo && wit(logo), maat: $('#maat').value / 100 } });
  };
  keuze($('#plek'), v => { plek = v; $('#maat').value = 100; teken(); s?.draai(PLEK[plek][2]); });
  bewaak(invoer, L, true);
  invoer.addEventListener('input', teken);
  $('#wit').onchange = $('#maat').oninput = teken;
  $('#logo').onchange = e => {
    const f = e.target.files[0];
    if (!f) { logo = null; return teken(); }
    const i = new Image();
    i.onload = () => { if (!i.width) i.width = i.height = 600; logo = i; teken(); };
    i.onerror = () => { e.target.value = ''; logo = null; $('#prijs').insertAdjacentHTML('afterend', '<p class="fout" role="alert" style="padding:0">Dit bestand is geen afbeelding die uw browser kan openen. Probeer een png of jpg.</p>'); };
    $('#pas .fout')?.remove();
    i.src = URL.createObjectURL(f);
  };
  $('#pas').onsubmit = e => e.preventDefault();
  $('#omdraaien').onclick = () => s?.om();
  teken();
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    import('./shirt.js').then(async ({ shirt }) => { s = await shirt($('#shirt'), { donker: true, sponsor: { plek: 'borst', tekst: tekst(), logo: null } }); teken(); s.draai(PLEK[plek][2]); }).catch(console.error);
  }, { rootMargin: '600px' }).observe($('#passen'));

  for (const v of ['#zaak', '#naam']) bewaak($(v), L, true);
  bewaak($('#bericht'), L);

  /* contact: opent het mailprogramma van de bezoeker, er is geen server nodig */
  const vulIn = (p, bericht) => { $('#pakket').value = p; if (bericht) $('#bericht').value = bericht; if (invoer.value && !vuil(invoer.value, L) && !$('#zaak').value) $('#zaak').value = invoer.value; $('#contact').scrollIntoView(); $('#zaak').focus({ preventScroll: true }); };
  $('#pakketlijst').onclick = e => { const b = e.target.closest('button'); if (b) vulIn(b.value); };
  $('#vraag').onclick = () => vulIn(PLEK[plek][3], `Graag ons logo op deze plaats: ${PLEK[plek][0].toLowerCase()}.`);
  const mail = () => { const f = new FormData($('#mail')), p = f.get('pakket'); return { onderwerp: `Sponsoring Moos Herk FC: ${f.get('zaak')}`, tekst: `Dag Moos Herk FC\n\nWij willen de club graag sponsoren in ${S.seizoen}.\n\nZaak: ${f.get('zaak')}\nNaam: ${f.get('naam')}\nPakket: ${p ? `${p} (€${pakket(p).prijs})` : 'nog te bespreken'}${f.get('bericht') ? `\n\n${f.get('bericht')}` : ''}\n\nMet vriendelijke groeten\n${f.get('naam')}` }; };
  $('#mail').onsubmit = e => { e.preventDefault(); const m = mail(); location.href = `mailto:${D.club.email}?subject=${encodeURIComponent(m.onderwerp)}&body=${encodeURIComponent(m.tekst.replace(/\n/g, '\r\n'))}`; $('#melding').textContent = `Uw mailprogramma opent. Gebeurt er niets? Kopieer de tekst en mail die naar ${D.club.email}.`; };
  $('#kopieer').onclick = async () => { if (!$('#mail').reportValidity()) return; const m = mail(); try { await navigator.clipboard.writeText(m.tekst); $('#melding').textContent = `Gekopieerd. Mail de tekst naar ${D.club.email}.`; } catch { $('#melding').innerText = m.tekst; } };
});
