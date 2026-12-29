import { $, $$, start, esc, datum, uur, zaal, route, volgende, laatste, embleem, kern, aantal, getal, agendaKnop, lzvLink, hoofdletter, telop, keuze, brussel, PLOEG } from './kern.js';
import { portret, spelerLink } from './onderdelen.js';

start(D => {
  const v = volgende(D), l = laatste(D);
  hero(v);
  $('#centrum').innerHTML = vorige(D, l) + straks(D, v);
  if (v) klok(v);
  cijfers(D);
  band(D);
  uitgelicht(D);
  nieuws(D);
  $('#sponsorrij').innerHTML = D.sponsors.sponsors.map(s => `<a href="${esc(s.link)}"><img src="${esc(s.logo)}" width="${s.breedte}" height="${s.hoogte}" loading="lazy" alt="${esc(s.naam)}"></a>`).join('');
});

function hero(v) {
  $('#straks').innerHTML = v ? `<a href="wedstrijden.html#${v.sleutel}">Volgende match<span class="groot">${esc(v.thuis)} - ${esc(v.uit)}</span>${hoofdletter(datum(v.d))} om ${uur(v)} uur, ${esc(v.zaal.replace(/ Hasselt$/, ''))}</a>` : 'De kalender van het volgende seizoen volgt.';
  const vak = $('#shirt'), sectie = $('#hero');
  let s;
  // 3D pas laden als de pagina er staat; tot dan blijft de foto van het shirt staan
  const laadShirt = async () => {
    const { shirt } = await import('./shirt.js');
    s = await shirt(vak, { kit: $('#kit [aria-pressed=true]').value, donker: sectie.classList.contains('uit') });
    s.rond();
    $('#om').onclick = s.om;
    sectie.addEventListener('pointermove', e => e.pointerType === 'mouse' && s.kantel((e.clientX / innerWidth - .5) * .5, (e.clientY / innerHeight - .5) * .16));
    sectie.addEventListener('pointerleave', () => s.kantel(0, 0));
  };
  const laad = () => laadShirt().catch(e => { console.error(e); $('#om').hidden = true; });
  // wie databesparing aanzet, krijgt het 3D-shirt pas na een tik op 'Draai om'
  if (navigator.connection?.saveData) $('#om').onclick = laad;
  else (window.requestIdleCallback ?? (f => setTimeout(f, 200)))(laad);
  keuze($('#kit'), kit => {
    sectie.classList.toggle('uit', kit === 'uit');
    $('img', vak).src = `img/foto-${kit}.webp`;
    s?.zet({ kit, donker: kit === 'uit' ? false : undefined });
  });
}

const zijde = (D, p) => `<div>${embleem(D, p)}<span>${esc(p)}</span></div>`;

function vorige(D, w) {
  if (!w) return '';
  const makers = w.opstelling.filter(s => s.goals).map(s => `${esc(s.naam)}${s.goals > 1 ? ` (${s.goals})` : ''}`).join(', ');
  return `<section aria-labelledby="h-laatste"><h2 id="h-laatste">Laatste match</h2>
    <div class="duel">${zijde(D, w.thuis)}<div><span class="vh">${w.score.join('-')}</span><div class="eind" aria-hidden="true"><span class="cijfer">${w.score[0]}</span><span class="cijfer">-</span><span class="cijfer">${w.score[1]}</span></div></div>${zijde(D, w.uit)}</div>
    <div class="gegevens"><strong>${hoofdletter(datum(w.d))}</strong><span>${w.thuisploeg ? 'Thuis' : 'Uit'} in ${esc(w.zaal)}</span>${makers ? `<span>Goals: ${makers}</span>` : ''}</div>
    <div class="rij"><a class="knop" href="wedstrijden.html#${w.sleutel}">Bekijk de match</a><a class="knop lijn" href="wedstrijden.html">Alle wedstrijden</a></div></section>`;
}

function straks(D, w) {
  if (!w) return '<section class="oranje-vlak"><h2>Volgende match</h2><p>De kalender van het volgende seizoen volgt.</p></section>';
  return `<section class="oranje-vlak" aria-labelledby="h-volgende"><h2 id="h-volgende">Volgende match</h2>
    <div class="duel">${zijde(D, w.thuis)}<div class="klok" id="klok" role="timer" aria-label="Tijd tot de aftrap"></div>${zijde(D, w.uit)}</div>
    <div class="gegevens"><strong>${hoofdletter(datum(w.d))} om ${uur(w)} uur</strong><span>${w.thuisploeg ? 'Thuis' : 'Uit'} in ${esc(zaal(D, w))}</span></div>
    <div class="rij">${agendaKnop(D, [w], w.sleutel, 'Zet in agenda')}<a class="knop lijn" href="${route(D, w)}">Bekijk route</a></div></section>`;
}

function klok(w) {
  const el = $('#klok');
  let vorigeTekst = '';
  const tik = () => {
    const over = Math.max(0, w.d - Date.now()), d = Math.floor(over / 864e5), u = Math.floor(over / 36e5) % 24, m = Math.floor(over / 6e4) % 60;
    const tekst = `${d} ${u} ${m}`;
    if (tekst === vorigeTekst) return;
    vorigeTekst = tekst;
    if (!over) { el.innerHTML = '<strong class="groot">Bezig</strong>'; return clearInterval(id); }
    el.innerHTML = [[d, d === 1 ? 'dag' : 'dagen'], [u, 'uur'], [m, 'min']].map(([n, t]) => `<div><span class="vh">${n}</span><span class="cijfer" aria-hidden="true">${String(n).padStart(2, '0')}</span>${t}</div>`).join('');
  };
  const id = setInterval(tik, 1000);
  tik();
}

function cijfers(D) {
  const tabel = D.standen.seizoenen[0], i = tabel.stand.findIndex(r => r.ploeg === PLOEG), r = tabel.stand[i];
  const forfait = D.nu.wedstrijden.filter(w => w.forfait).length;
  $('#cijfers-uitleg').textContent = `${tabel.reeks}, ${tabel.seizoen}.${forfait ? ` Met ${forfait === 1 ? 'één forfait' : forfait + ' forfaits'} inbegrepen.` : ''}`;
  $('#telbord').innerHTML = [['Gespeeld', r.gespeeld], ['Gewonnen', r.winst], ['Goals gemaakt', r.voor, 1], ['Goals tegen', r.tegen], ['Punten', r.punten], ['Plaats in de stand', i + 1, 1]]
    .map(([t, n, o]) => `<div${o ? ' class="o"' : ''}><dt>${t}</dt><dd><span class="vh">${n}</span><span class="cijfer" aria-hidden="true" data-tel="${n}">${n}</span></dd></div>`).join('');
  telop($('#telbord'));
}

// Fotoband: twee rijen die blijven doorlopen. Elke rij staat er drie keer, zodat de lus geen naad heeft.
function band(D) {
  const foto = (f, echt) => `<img src="${esc(f.foto)}" srcset="${esc(f.klein)} 600w, ${esc(f.foto)} 1200w" sizes="(max-width: 860px) 300px, 570px" width="1200" height="800" alt="${echt ? esc(f.alt) : ''}">`;
  const vul = () => {
    $('#band').innerHTML = D.club.fotoband.map(r => `<div class="spoor"><div class="lus">${r.map(f => foto(f, true)).join('')}<span aria-hidden="true">${[...r, ...r].map(f => foto(f)).join('')}</span></div></div>`).join('') + '<button type="button">Pauzeer</button>';
    const knop = $('#band button');
    knop.onclick = () => { knop.textContent = $('#band').classList.toggle('stop') ? 'Speel af' : 'Pauzeer'; };
  };
  // de foto's pas laden als de band bijna in beeld komt
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); vul(); } }, { rootMargin: '900px' }).observe($('#band'));
}

function uitgelicht(D) {
  const k = kern(D), beste = v => [...k].sort((a, b) => b[v] - a[v] || a.wedstrijden - b.wedstrijden)[0];
const g = beste('goals'), a = [...k].sort((x, y) => y.assists - x.assists).find(p => p.naam !== g.naam);
  // derde kaart: de beste goals per match van wie nog niet op de eerste twee staat
  const m = [...k].sort((x, y) => y.gemiddeld - x.gemiddeld).find(p => p !== g && p !== a);
  const rij = [[g, 'Topscorer', g.goals, `goals in ${aantal(g.wedstrijden, 'match', 'matchen')}`], [a, 'Meeste assists', a.assists, `assists in ${aantal(a.wedstrijden, 'match', 'matchen')}`], [m, m.gemiddeld > g.gemiddeld ? 'Hoogste gemiddelde' : 'Scoort vaak', getal(m.gemiddeld), `goals per match, in ${aantal(m.wedstrijden, 'match', 'matchen')}`]];
  $('#uitgelicht').innerHTML = rij.map(([p, t, n, extra]) => `<a class="uitgelicht" href="${spelerLink(p)}"><p>${t}</p>${portret(p)}<span class="naam"><span><h3>${esc(p.naam)}</h3><small>${extra}</small></span><span class="cijfer" aria-hidden="true">${n}</span><span class="vh">${n}</span></span></a>`).join('');
}

function nieuws(D) {
  const n = [...D.nieuws].sort((a, b) => b.datum.localeCompare(a.datum));
  // het nieuwste wedstrijdnieuws groot, de rest ernaast
  const eerst = n.find(x => x.link.startsWith('wedstrijden')) ?? n[0];
  const kaart = x => `<article><img${/foto-/.test(x.foto) ? ' class="los"' : ''} src="${esc(x.foto)}" loading="lazy" alt=""><small>${datum(brussel(x.datum, '12:00'), { day: 'numeric', month: 'long', year: 'numeric' })}</small><h3>${esc(x.titel)}</h3><p>${esc(x.tekst)}</p><a class="meer" href="${esc(x.link)}">${esc(x.linktekst)}</a></article>`;
  const teken = (links, rest) => { $('#nieuws').innerHTML = links + `<div class="zij">${rest.slice(0, 3).map(kaart).join('')}</div>`; };
  // de zes nieuwste posts, rechtstreeks van Instagram; credentialless laadt ze zonder cookies in Chrome en Edge
  teken(`<div><iframe credentialless loading="lazy" scrolling="no" src="https://www.instagram.com/${D.club.instagram}/embed/" title="Nieuwste posts van Moos Herk FC op Instagram"></iframe><a class="meer" href="https://www.instagram.com/${D.club.instagram}/">Alle posts op Instagram</a></div>`, n);
  const kader = $('#nieuws iframe');
  let gemeld;
  addEventListener('message', e => {
    if (e.origin !== 'https://www.instagram.com' || e.source !== kader.contentWindow) return;
    let m; try { m = JSON.parse(e.data); } catch { return; }
    if (m.type === 'MEASURE' && m.details.height > 0) { gemeld = true; kader.style.height = m.details.height + 'px'; }
  });
  // houdt de browser Instagram tegen, dan komt ons eigen nieuws groot
  kader.onload = () => setTimeout(() => gemeld || teken(kaart(eerst), n.filter(x => x !== eerst)), 8000);
}
