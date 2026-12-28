// Maakt deelbeelden (matchday, full time, speler) op een canvas, in postformaat en storyformaat
import { $, esc, datum, uur, hoofdletter, venster, keuze, knoppen, LETTERS, SMAL, PLOEG, getal } from './kern.js';
import { CIJFER } from './shirt.js';

const O = '#fe6a00', Z = '#111', W = '#fff', B = 1080;
const beeld = url => new Promise((ok, fout) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fout; i.src = url; });

function strepen(X, tekst, x, y, b, h, s, kleur) {
  const c = [...String(tekst).toUpperCase()], gat = s * .72, breed = c.map(t => SMAL[t] ?? 1), vrij = b - gat * (c.length - 1) - s * breed.filter(w => !w).length, maat = vrij / (breed.reduce((a, w) => a + w, 0) || 1);
  X.save(); X.strokeStyle = kleur; X.lineWidth = s; X.miterLimit = 3;
  c.forEach((t, i) => {
    const lb = breed[i] ? breed[i] * maat : s;
    if (LETTERS[t]) {
      const p = new Path2D; p.addPath(new Path2D(LETTERS[t]), new DOMMatrix([(lb - s) / 100, 0, 0, (h - s) / 100, x + s / 2, y + s / 2]));
      X.save(); X.beginPath(); X.rect(x, y, lb, h); X.clip(); X.stroke(p); X.restore();
    }
    x += lb + gat;
  });
  X.restore();
}
const baan = (X, y, h, kleur = O) => { X.fillStyle = kleur; X.fillRect(B / 2 - 45, y, 30, h); X.fillRect(B / 2 + 15, y, 30, h); };
const dek = (X, i, x, y, b, h, fy = .4) => { const f = Math.max(b / i.width, h / i.height), w = b / f, k = h / f; X.drawImage(i, (i.width - w) / 2, (i.height - k) * fy, w, k, x, y, b, h); };
const regel = (X, t, x, y, h, max, kleur, uitlijning = 'left', font = '700 # "Barlow Condensed"') => { X.fillStyle = kleur; X.textAlign = uitlijning; X.textBaseline = 'alphabetic'; X.font = font.replace('#', h + 'px'); const f = Math.min(1, max / X.measureText(t).width); if (f < 1) X.font = font.replace('#', h * f + 'px'); X.fillText(t, x, y); };
const GEWOON = '600 # Inter';

async function teken(X, D, o) {
  const H = X.canvas.height, story = H > 1400, m = 72;
  X.fillStyle = Z; X.fillRect(0, 0, B, H);
  const logo = await beeld('img/logo.webp');
  if (o.soort === 'speler') {
    const p = o.speler, keeper = p.positie === 'Keeper', stof = keeper ? '#0e0e10' : '#ececec', img = await beeld(`img/rug-${keeper ? 'keeper' : 'thuis'}.webp`), top = story ? 230 : 60;
    X.fillStyle = O; X.fillRect(0, 0, B, H);
    strepen(X, p.nr, String(p.nr).length > 1 ? m : 150, top, String(p.nr).length > 1 ? B - 2 * m : 780, story ? 980 : 780, String(p.nr).length > 1 ? 120 : 84, Z);
    const g = story ? 1000 : 800, x = (B - g) / 2, y = top + (story ? 60 : 40), e = g / 100;
    X.drawImage(img, x, y, g, g);
    X.setTransform(.78, 0, 0, 1, B / 2, y + 25.8 * e); regel(X, p.achternaam.toUpperCase(), 0, 0, 11.3 * e, 42 * e, stof, 'center', '600 # "Barlow Condensed"'); X.setTransform(1, 0, 0, 1, 0, 0);
    const c = [...String(p.nr)].map(d => CIJFER[d]), z = .0294 * e; let cx = -(c.reduce((t, d) => t + d[0], 0) + 88 * (c.length - 1)) / 2;
    X.fillStyle = stof;
    for (const [b, d] of c) { X.setTransform(z, 0, 0, z, B / 2 + cx * z, y + 29.4 * e); X.fill(new Path2D(d), 'evenodd'); cx += b + 88; }
    X.setTransform(1, 0, 0, 1, 0, 0);
    const v = H - (story ? 520 : 400);
    X.fillStyle = Z; X.fillRect(0, v, B, H - v);
    regel(X, p.naam, m, v + 120, 104, B - 2 * m - 130, W);
    [['matchen', p.wedstrijden], ['goals', p.goals], ['assists', p.assists], ['goals per match', getal(p.gemiddeld)]].forEach(([t, n], i) => { const q = m + i * 230; regel(X, String(n), q, v + 268, 120, 220, i === 1 ? O : W); regel(X, t, q, v + 316, 27, 220, '#c4c4c4', 'left', GEWOON); });
    X.drawImage(logo, B - m - 104, v + 34, 104, 108);
    regel(X, `Seizoen ${D.nu.seizoen}`, m, v + 366, 27, 800, '#c4c4c4', 'left', GEWOON);
    return;
  }
  const w = o.wedstrijd, foto = await beeld(o.foto), klaar = o.soort === 'fulltime', fh = story ? 1120 : 640;
  dek(X, foto, 0, 0, B, fh);
  X.fillStyle = 'rgb(17 17 17 / .28)'; X.fillRect(0, 0, B, fh);
  baan(X, 0, story ? 210 : 90); X.drawImage(logo, B / 2 - 80, story ? 240 : 112, 160, 167);
  const y = fh - 70;
  if (klaar) {
    X.fillStyle = Z; X.fillRect(0, fh - 1, B, H);
    strepen(X, 'FULL TIME', m, y, B - 2 * m, 150, 22, O);
    const sy = y + 210, sh = story ? 330 : 230, s = 44, l = String(w.score[0]).length, r = String(w.score[1]).length, bl = sh * .48;
    strepen(X, w.score[0], B / 2 - 70 - bl * l, sy, bl * l, sh, s, W); X.fillStyle = W; X.fillRect(B / 2 - 32, sy + sh / 2 - 22, 64, 44); strepen(X, w.score[1], B / 2 + 70, sy, bl * r, sh, s, W);
    regel(X, w.thuis, m, sy + sh + 90, 64, 440, w.thuisploeg ? O : W); regel(X, w.uit, B - m, sy + sh + 90, 64, 440, w.thuisploeg ? W : O, 'right');
    const maker = w.opstelling.filter(p => p.goals).sort((a, b) => b.goals - a.goals).map(p => p.naam + (p.goals > 1 ? ` ${p.goals}` : '')).join(', ');
    if (maker) regel(X, maker, m, sy + sh + 150, 32, B - 2 * m, '#d5d5d5', 'left', GEWOON);
    regel(X, `${hoofdletter(datum(w.d))}, ${w.zaal}`, m, sy + sh + 198, 28, B - 2 * m, '#a8a8a8', 'left', GEWOON);
  } else {
    X.fillStyle = O; X.fillRect(0, fh, B, H - fh);
    strepen(X, 'MATCHDAY', m, y, B - 2 * m, story ? 300 : 250, 32, W);
    // onderste deel van de letters valt op het oranje vlak: daar in het zwart
    X.save(); X.beginPath(); X.rect(0, fh, B, H); X.clip(); X.fillStyle = O; X.fillRect(0, fh, B, 400); strepen(X, 'MATCHDAY', m, y, B - 2 * m, story ? 300 : 250, 32, Z); X.restore();
    const ty = y + (story ? 440 : 360);
    regel(X, w.thuis, m, ty, 118, B - 2 * m, Z); regel(X, w.uit, m, ty + 112, 118, B - 2 * m, Z);
    regel(X, `${hoofdletter(datum(w.d))} om ${uur(w)} uur`, m, ty + 190, 44, B - 2 * m, Z, 'left', GEWOON); regel(X, w.zaal, m, ty + 246, 44, B - 2 * m, Z, 'left', GEWOON);
  }
}

export function maker(D, o) {
  const fotos = D.club.fotos.filter(f => !/kampioen/.test(f.foto)), st = { ...o, foto: fotos[0].foto, hoogte: 1920 };
  const naam = o.soort === 'speler' ? o.speler.slug : `${o.soort}-${o.wedstrijd.sleutel}`;
  const d = venster(`<div class="in"><h2 style="font-size:40px;margin-bottom:24px">${{ speler: 'Spelersbeeld', matchday: 'Matchday-beeld', fulltime: 'Full time-beeld' }[o.soort]}</h2><div class="maker"><canvas width="1080" height="1920" role="img" aria-label="Voorbeeld van het beeld"></canvas><div>
    <div class="veld"><span>Formaat</span><div class="keus" id="m-formaat">${knoppen([['1920', 'Story'], ['1350', 'Post']], '1920')}</div></div>
    ${o.soort === 'speler' ? '' : `<label class="veld">Foto<select id="m-foto">${fotos.map(f => `<option value="${esc(f.foto)}">${esc(f.alt)}</option>`).join('')}</select></label>`}
    <div class="rij"><button type="button" class="knop oranje" id="m-bewaar">Download beeld</button><button type="button" class="knop lijn" id="m-deel" hidden>Deel beeld</button></div><p class="klein" role="status" id="m-melding"></p></div></div></div>`, 'Deelbeeld maken');
  const cv = $('canvas', d);
  const af = () => { cv.height = st.hoogte; return Promise.all(['700 80px "Barlow Condensed"', '600 80px "Barlow Condensed"', '600 30px Inter'].map(f => document.fonts.load(f))).then(() => teken(cv.getContext('2d'), D, st)); };
  const blob = () => new Promise(r => cv.toBlob(r, 'image/png'));
  keuze($('#m-formaat', d), h => { st.hoogte = +h; af(); });
  const kf = $('#m-foto', d); if (kf) kf.onchange = () => { st.foto = kf.value; af(); };
  $('#m-bewaar', d).onclick = async () => { const a = document.createElement('a'); a.href = URL.createObjectURL(await blob()); a.download = naam + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); $('#m-melding', d).textContent = 'Het beeld staat bij uw downloads.'; };
  const proef = new File([''], 'x.png', { type: 'image/png' }), deel = $('#m-deel', d);
  if (navigator.canShare?.({ files: [proef] })) { deel.hidden = false; deel.onclick = async () => { try { await navigator.share({ files: [new File([await blob()], naam + '.png', { type: 'image/png' })] }); } catch (e) { if (e.name !== 'AbortError') $('#m-melding', d).textContent = 'Delen lukte niet. Download het beeld en plaats het zelf.'; } }; }
  af().catch(e => { console.error(e); $('#m-melding', d).textContent = 'Het beeld kon niet gemaakt worden. Ververs de pagina en probeer opnieuw.'; });
}
