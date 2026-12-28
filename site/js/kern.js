// Gedeelde functies: gegevens laden, statistieken, datums, streepletters, menu en voettekst.
export const PLOEG = 'Moos Herk FC';
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const slug = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const stil = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- gegevens ---------- */
const haal = async naam => {
  const r = await fetch(`data/${naam}.json`);
  if (!r.ok) throw new Error(`data/${naam}.json: status ${r.status}`);
  return r.json();
};

export async function laad() {
  const [club, spelers, matches, standen, sponsors, nieuws] = await Promise.all(['club', 'players', 'matches', 'standings', 'sponsors', 'news'].map(haal));
  for (const p of spelers) {
    p.naam = `${p.voornaam} ${p.achternaam}`;
    p.slug = slug(p.naam);
  }
  const verborgen = new Set(spelers.filter(p => p.verborgen).map(p => p.naam));
  const seizoenen = matches.seizoenen.map(s => ({ ...s, wedstrijden: s.wedstrijden.map(wedstrijd) }));
  for (const w of seizoenen.flatMap(s => s.wedstrijden)) w.opstelling = w.spelers.filter(s => !verborgen.has(s.naam));
  return { club, sponsors, nieuws, standen, seizoenen, nu: seizoenen[0], bijgewerkt: matches.bijgewerkt, spelers: spelers.filter(p => !p.verborgen) };
}

function wedstrijd(w) {
  const thuisploeg = w.thuis === PLOEG, d = w.datum ? brussel(w.datum, w.uur || '20:00') : null;
  const [voor, tegen] = !w.score ? [null, null] : thuisploeg ? w.score : [w.score[1], w.score[0]];
  return { ...w, d, thuisploeg, tegenstander: thuisploeg ? w.uit : w.thuis, voor, tegen, gespeeld: !!w.score,
    uitslag: !w.score ? '' : voor > tegen ? 'W' : voor < tegen ? 'V' : 'G', sleutel: `${slug(w.thuis)}_${slug(w.uit)}` };
}

// Belgische klok, ook als de bezoeker in een andere tijdzone zit
export function brussel(datum, uur) {
  const utc = new Date(`${datum}T${uur}:00Z`);
  const zone = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Brussels', timeZoneName: 'shortOffset' }).format(utc).match(/GMT\+?(\d+)/);
  return new Date(utc - (zone ? +zone[1] : 1) * 36e5);
}
export const datum = (d, opties = { weekday: 'long', day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat('nl-BE', { timeZone: 'Europe/Brussels', ...opties }).format(d);
export const uur = w => w.uur.replace(':', '.');
export const aantal = (n, een, meer = een + 's') => `${n} ${n === 1 ? een : meer}`;
export const hoofdletter = t => t[0].toUpperCase() + t.slice(1);
export const getal = (n, cijfers = 1) => n.toLocaleString('nl-BE', { minimumFractionDigits: cijfers, maximumFractionDigits: cijfers });
export const bijgewerkt = D => datum(brussel(D.bijgewerkt, '12:00'), { day: 'numeric', month: 'long', year: 'numeric' });

/* ---------- statistieken ---------- */
export const SEIZOEN_ALLE = 'alle';
const leeg = () => ({ wedstrijden: 0, goals: 0, assists: 0 });

// Cijfers van één speler: uit de opstellingen, of uit de historiek voor seizoenen zonder opstellingen
export function cijfers(D, naam, seizoen = D.nu.seizoen) {
  const s = leeg();
  const p = D.spelers.find(x => x.naam === naam);
  for (const z of D.seizoenen) {
    if (seizoen !== SEIZOEN_ALLE && z.seizoen !== seizoen) continue;
    const rijen = z.wedstrijden.flatMap(w => w.opstelling.filter(x => x.naam === naam));
    const h = rijen.length ? { wedstrijden: rijen.length, goals: som(rijen, 'goals'), assists: som(rijen, 'assists') } : p?.historiek?.[z.seizoen] ?? leeg();
    s.wedstrijden += h.wedstrijden; s.goals += h.goals; s.assists += h.assists;
  }
  return { ...s, bijdrage: s.goals + s.assists, gemiddeld: s.wedstrijden ? s.goals / s.wedstrijden : 0 };
}
export const som = (lijst, veld) => lijst.reduce((t, x) => t + x[veld], 0);
export const metCijfers = (D, seizoen) => D.spelers.map(p => ({ ...p, ...cijfers(D, p.naam, seizoen) }));
export const kern = D => metCijfers(D).filter(p => p.actief);

export function ploegcijfers(wedstrijden) {
  const g = wedstrijden.filter(w => w.gespeeld), echt = g.filter(w => !w.forfait);
  const besteSaldo = Math.max(...g.map(w => w.voor - w.tegen));
  let reeks = 0, langste = 0;
  for (const w of g) langste = Math.max(langste, reeks = w.uitslag === 'V' ? 0 : reeks + 1);
  const tel = l => ({ gespeeld: l.length, winst: l.filter(w => w.uitslag === 'W').length, gelijk: l.filter(w => w.uitslag === 'G').length, verlies: l.filter(w => w.uitslag === 'V').length, voor: som(l, 'voor'), tegen: som(l, 'tegen') });
  return { ...tel(g), echt: echt.length, perMatch: echt.length ? som(echt, 'voor') / echt.length : 0, tegenPerMatch: echt.length ? som(echt, 'tegen') / echt.length : 0,
    grootste: besteSaldo > 0 ? g.filter(w => w.voor - w.tegen === besteSaldo) : [], langste, thuis: tel(g.filter(w => w.thuisploeg)), uit: tel(g.filter(w => !w.thuisploeg)) };
}

// Speler van de maand: meeste goals en assists samen in die maand
export function spelersVanDeMaand(D) {
  const maanden = {};
  for (const w of D.nu.wedstrijden) for (const s of w.opstelling) {
    const m = (maanden[w.datum.slice(0, 7)] ??= {})[s.naam] ??= leeg();
    m.wedstrijden++; m.goals += s.goals; m.assists += s.assists;
  }
  return Object.entries(maanden).sort().reverse().map(([maand, s]) => {
    const rij = Object.entries(s).map(([naam, c]) => ({ naam, ...c, bijdrage: c.goals + c.assists })).sort((a, b) => b.bijdrage - a.bijdrage || b.goals - a.goals)[0];
    return { maand, tekst: datum(brussel(maand + '-15', '12:00'), { month: 'long' }), ...rij };
  }).filter(x => x.bijdrage);
}

export const vorm = (uitslagen = [], ploeg) => uitslagen.filter(u => u.thuis === ploeg || u.uit === ploeg).slice(-5).map(u => {
  const [a, b] = u.thuis === ploeg ? u.score : [u.score[1], u.score[0]];
  return { r: a > b ? 'W' : a < b ? 'V' : 'G', t: `${u.thuis} ${u.score.join('-')} ${u.uit}` };
});
export const vormHtml = v => `<span class="vorm">${v.map(x => `<i class="${x.r}" title="${esc(x.t)}">${x.r}</i>`).join('')}</span>`;

export const volgende = D => D.nu.wedstrijden.find(w => !w.gespeeld && w.d && +w.d + 36e5 > Date.now());
export const laatste = D => D.nu.wedstrijden.filter(w => w.gespeeld).at(-1);
export const titel = w => `${w.thuis} - ${w.uit}`;

/* ---------- agenda en route ---------- */
export function ics(D, wedstrijden) {
  const t = d => d.toISOString().replace(/[-:]|\.\d+/g, ''), e = x => x.replace(/[\\,;]/g, '\\$&');
  const regels = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Moos Herk FC//Website//NL', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Moos Herk FC',
    ...wedstrijden.flatMap(w => ['BEGIN:VEVENT', `UID:${w.sleutel}-${D.nu.seizoen}@moosherkfc`, `DTSTAMP:${t(new Date())}`, `DTSTART:${t(w.d)}`, `DTEND:${t(new Date(+w.d + 36e5))}`,
      `SUMMARY:${e(titel(w))}`, `LOCATION:${e(zaal(D, w))}`, `DESCRIPTION:${e('LZV Cup, ' + D.nu.reeks)}`, 'END:VEVENT']), 'END:VCALENDAR', ''];
  // regels langer dan 75 bytes moeten volgens de standaard gevouwen worden
  return regels.map(r => r.replace(/(.{60})(?=.)/gu, '$1\r\n ')).join('\r\n');
}
export const zaal = (D, w) => [w.zaal, D.club.zalen[w.zaal]].filter(Boolean).join(', ');
export const agendaKnop = (D, wedstrijden, naam, tekst, klas = 'knop') => `<a class="${klas}" download="${naam}.ics" href="${URL.createObjectURL(new Blob([ics(D, wedstrijden)], { type: 'text/calendar' }))}">${tekst}</a>`;
export const route = (D, w) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(zaal(D, w));
export const lzvLink = w => w.id ? `https://www.lzvcup.be/results/detail/${w.id}` : 'https://www.lzvcup.be/teams/overview/2207';

/* ---------- streepletters: elke stam is een streep van het thuisshirt ---------- */
export const LETTERS = {
  A: 'M0 110V0H100V110M0 58H100', B: 'M0 0H84V48H0ZM0 48H100V100H0Z', C: 'M100 28V0H0V100H100V72', D: 'M0 0H74L100 12V88L74 100H0Z', E: 'M110 0H0V100H110M0 49H90',
  F: 'M0 110V0H110M0 49H90', G: 'M100 26V0H0V100H100V52H46', H: 'M0 -10V110M100 -10V110M0 50H100', I: 'M50 -10V110', J: 'M100 -10V100H0V70', K: 'M0 -10V110M109 -10L0 62M36 40L109 110',
  L: 'M0 -10V100H110', M: 'M0 110V-10M100 110V-10M0 0L50 62L100 0', N: 'M0 110V-10M100 110V-10M0 0L100 100', O: 'M0 0H100V100H0Z', P: 'M0 110V0H100V54H0', R: 'M0 110V0H100V52H0M42 52L104 110',
  S: 'M100 26V0H0V48H100V100H0V74', T: 'M-10 0H110M50 0V110', U: 'M0 -10V100H100V-10', V: 'M-4 -10L50 100L104 -10', W: 'M0 -10V110M100 -10V110M0 100L50 38L100 100', X: 'M-4 -10L104 110M104 -10L-4 110', Y: 'M-5 -10L50 54L105 -10M50 50V110', Z: 'M0 0H100L0 100H100', Q: 'M0 0H100V100H0ZM58 66L112 116',
  0: 'M0 0H100V100H0Z', 1: 'M-60 0H100V110', 2: 'M0 26V0H100V50H0V100H110', 3: 'M0 0H100V100H0M24 48H100', 4: 'M0 -10V62H100M100 -10V110', 5: 'M110 0H0V46H100V100H0V76', 6: 'M100 26V0H0V100H100V46H0',
  7: 'M-10 0H100L46 110', 8: 'M0 0H100V100H0ZM0 48H100', 9: 'M0 76V100H100V0H0V52H100', '-': 'M-10 50H110', ':': 'M50 22V36M50 66V80', ',': 'M50 84V120' };
export const SMAL = { I: 0, 1: .6, '-': .9, ':': 0, ',': 0, ' ': .3 };
export const strepen = t => `<span class="sl" aria-hidden="true">${[...String(t).toUpperCase()].map(c => `<b style="--w:${SMAL[c] ?? 1}">${LETTERS[c] ? `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${LETTERS[c]}"/></svg>` : ''}</b>`).join('')}</span>`;

/* ---------- onderdelen ---------- */
const SCHILD = 'M50 2C66 8 82 13 97 18C100 48 92 82 50 103C8 82 0 48 3 18C18 13 34 8 50 2Z';
// Embleem van een ploeg. Zonder echt logo tonen we een neutraal schild met initialen.
export function embleem(D, ploeg) {
  if (ploeg === PLOEG) return `<img class="embleem" src="img/logo.webp" width="456" height="475" alt="Embleem Moos Herk FC">`;
  const logo = D.club.tegenstanders[ploeg]?.logo;
  if (logo) return `<img class="embleem" src="${esc(logo)}" alt="Embleem ${esc(ploeg)}">`;
  const letters = ploeg.replace(/^FC | FC.?$/g, '').split(' ').map(x => x[0]).join('').slice(0, 3).toUpperCase();
  return `<svg class="embleem leeg" viewBox="0 0 100 105" role="img" aria-label="${esc(ploeg)}, embleem niet beschikbaar"><path d="${SCHILD}"/><text x="50" y="62" text-anchor="middle">${esc(letters)}</text></svg>`;
}

const INSTA = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/></svg>';
const MENU = [['index', 'Home'], ['ploeg', 'Ploeg'], ['wedstrijden', 'Wedstrijden'], ['klassement', 'Klassement'], ['statistieken', 'Statistieken'], ['club', 'Club'], ['sponsors', 'Sponsors']];

export function kader() {
  const hier = document.body.dataset.pagina;
  const links = MENU.map(([p, t]) => `<a href="${p}.html"${p === hier ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  $('#kop').innerHTML = `<a class="merk" href="index.html"><img src="img/logo.webp" width="456" height="475" alt=""><span>Moos Herk FC</span></a>
    <button type="button" id="menuknop" aria-expanded="false" aria-controls="menu" ><span>Menu</span><i></i><i></i></button>
    <nav id="menu" aria-label="Hoofdmenu">${links}<div class="acties"><a class="insta" href="https://www.instagram.com/moosherkfc/" aria-label="Moos Herk FC op Instagram">${INSTA}</a><a class="knop oranje" href="sponsors.html#contact">Sponsor worden</a></div></nav>`;
  const knop = $('#menuknop'), zet = open => { document.body.classList.toggle('menu-open', open); knop.setAttribute('aria-expanded', open); $('span', knop).textContent = open ? 'Sluit' : 'Menu'; };
  knop.onclick = () => zet(!document.body.classList.contains('menu-open'));
  $('#menu').onclick = e => e.target.closest('a') && zet(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { zet(false); knop.focus(); } });
  $('#voet').innerHTML = `<div class="skyline" aria-hidden="true"></div><div class="in">
    <img src="img/logo-wit.webp" width="456" height="475" loading="lazy" alt="Moos Herk FC">
    <nav aria-label="Voettekst">${links}</nav>
    <address><a href="mailto:moosherkfc@gmail.com">moosherkfc@gmail.com</a><a href="https://www.instagram.com/moosherkfc/">@moosherkfc op Instagram</a><a href="https://www.lzvcup.be/teams/detail/2207">Onze pagina bij de LZV Cup</a></address>
    <p id="stand-van"></p><p>Skyline in ons logo: met dank aan <a href="https://st-lambrechts-herk.be">Sint-Lambrechts-Herk.be</a></p></div>`;
  for (const el of $$('[data-strepen]')) el.innerHTML = `<span class="vh">${el.innerHTML}</span>` + el.dataset.strepen.split('|').map(strepen).join('');
}

// Start van elke pagina: kader tekenen, gegevens laden, pagina vullen. Fouten komen leesbaar op de pagina.
export async function start(vul) {
  kader();
  try {
    const D = await laad();
    $('#stand-van').textContent = `Cijfers bijgewerkt op ${bijgewerkt(D)}. Bron: LZV Cup.`;
    await vul(D);
    document.body.classList.add('klaar');
    // de inhoud staat er nu pas: spring alsnog naar het anker
    const doel = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (doel) doel.scrollIntoView();
  } catch (e) {
    console.error(e);
    $('main').insertAdjacentHTML('beforeend', `<p class="fout in" role="alert">${location.protocol === 'file:' ? 'Open de website via een lokale server. In de README staat hoe.' : 'De gegevens konden niet geladen worden. Ververs de pagina, of kijk op <a href="https://www.lzvcup.be/teams/detail/2207">lzvcup.be</a>.'}</p>`);
  }
}

/* ---------- venster ---------- */
export function venster(html, label, bijSluiten) {
  const d = document.createElement('dialog');
  d.setAttribute('aria-label', label);
  d.autofocus = true;
  d.innerHTML = `<button type="button" class="sluit" aria-label="Sluiten"><i></i><i></i></button>${html}`;
  document.body.append(d);
  d.addEventListener('close', () => { d.remove(); bijSluiten?.(); });
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('.sluit')) d.close(); });
  d.showModal();
  return d;
}

// Tellers die één keer oplopen zodra ze in beeld komen
export function telop(el) {
  if (stil) return;
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const doelen = $$('[data-tel]', el), t0 = performance.now();
    const stap = t => {
      const f = Math.min(1, (t - t0) / 900), k = 1 - (1 - f) ** 3;
      for (const x of doelen) { const n = Math.round(x.dataset.tel * k); if (x.dataset.nu != n) { x.dataset.nu = n; x.innerHTML = strepen(n); } }
      if (f < 1) requestAnimationFrame(stap);
    };
    requestAnimationFrame(stap);
  }, { threshold: .35 });
  io.observe(el);
}

// Groep knoppen waarvan er altijd één gekozen is
export function keuze(el, kies) {
  el.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    for (const x of $$('button', el)) x.setAttribute('aria-pressed', x === b);
    kies(b.value, b);
  });
}
export const knoppen = (opties, actief) => opties.map(([w, t]) => `<button type="button" value="${esc(w)}" aria-pressed="${w === actief}">${esc(t)}</button>`).join('');
