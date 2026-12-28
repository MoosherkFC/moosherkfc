// Draaibaar 3D-shirt, opwarmtrui en broekje, gemaakt van foto's van onze eigen kledij.
import { stil } from './kern.js';

// Cijfers getekend naar onze echte shirts: [breedte, vorm] bij hoogte 1000
export const CIJFER = {"0": [483, "M241 1000Q128 1000 66 953Q5 906 4 819Q1 716 0 608Q0 500 0 392Q1 283 4 181Q5 93 66 46Q128 0 241 0Q354 0 415 46Q476 93 479 181Q481 258 482 338Q483 419 483 500Q483 582 482 662Q481 742 479 819Q476 906 415 953Q354 1000 241 1000ZM241 910Q338 910 341 837Q345 717 347 599Q348 481 347 371Q345 260 341 163Q339 89 241 89Q143 89 140 163Q138 251 137 339Q135 427 135 513Q135 599 137 681Q138 762 140 837Q143 910 241 910Z"], "2": [486, "M4 1000Q3 977 3 960Q2 944 2 930Q1 916 1 900Q1 884 1 863Q1 842 2 811Q4 731 27 676Q50 621 91 583Q132 546 187 517L265 474Q314 445 329 410Q343 375 345 339Q348 296 348 253Q348 209 345 166Q343 127 318 108Q293 90 238 90Q188 90 164 108Q141 127 139 166Q138 214 138 263Q138 311 140 360H4Q2 329 1 298Q1 266 0 237Q0 207 1 184Q6 85 62 43Q117 0 240 0Q327 0 379 18Q431 37 455 77Q480 118 484 183Q485 200 486 220Q486 241 486 262Q486 284 486 303Q486 323 485 339Q482 398 462 439Q442 481 405 513Q368 545 314 575L229 619Q198 637 179 668Q160 698 151 735Q142 772 142 811V903H478V1000Z"], "3": [494, "M251 1000Q122 1000 64 957Q5 914 1 815Q1 789 0 765Q0 741 0 714Q1 687 1 652H140V828Q140 870 167 890Q193 910 247 910Q301 910 326 890Q352 870 352 828Q355 775 355 717Q355 659 352 609Q350 563 325 539Q299 515 230 515L129 516L124 424L334 97H6V0H494L492 91L276 420Q387 425 437 469Q486 513 490 607Q492 640 493 670Q494 699 494 724Q494 750 493 772Q492 795 490 815Q486 914 430 957Q374 1000 251 1000Z"], "4": [557, "M306 1000V708H0V618L241 0H438V611H557V708H438V1000ZM136 611H306L324 351L339 98H306L226 351Z"], "5": [496, "M251 1000Q122 1000 64 957Q6 914 2 815Q0 771 0 732Q0 693 2 652H141Q139 679 138 711Q138 742 138 772Q139 802 140 828Q144 870 169 890Q193 910 247 910Q300 910 325 890Q350 870 353 828Q358 755 359 688Q359 620 354 548Q352 509 329 490Q306 472 258 472Q224 472 201 481Q177 491 163 508Q150 526 149 550H17V0H481V97H155V437H182Q198 414 233 397Q269 380 317 380Q403 380 446 423Q488 466 493 546Q495 596 496 641Q496 686 495 729Q494 773 491 815Q484 881 459 922Q434 963 384 981Q334 1000 251 1000Z"], "7": [497, "M66 1000 356 98H0V0H497V97L211 1000Z"], "8": [480, "M239 1000Q118 1000 63 957Q8 915 2 817Q0 793 0 765Q0 738 1 705Q2 672 4 631Q9 575 34 543Q59 511 110 494V474Q70 463 44 436Q19 410 11 366Q9 333 7 300Q5 267 5 238Q5 208 6 182Q11 85 66 42Q120 0 239 0Q359 0 413 42Q467 85 473 182Q475 208 474 238Q474 267 472 300Q471 333 467 366Q460 410 435 436Q410 463 370 474V494Q417 512 443 544Q469 575 476 631Q480 693 480 737Q480 780 477 817Q472 915 416 957Q361 1000 239 1000ZM239 910Q292 910 316 891Q340 871 340 830Q341 793 342 759Q342 725 342 691Q341 656 340 620Q339 577 315 557Q291 536 239 536Q188 536 164 557Q140 577 139 620Q138 675 138 725Q138 775 139 830Q140 871 164 891Q188 910 239 910ZM239 434Q291 434 315 413Q340 393 340 350Q341 302 342 260Q342 217 340 170Q339 128 315 109Q292 89 239 89Q188 89 164 109Q140 128 139 170Q139 193 138 216Q138 238 138 260Q138 282 138 304Q139 326 139 350Q140 393 164 413Q188 434 239 434Z"], "1": [213, "M0 0H213V1000H80V122H0Z"], "6": [493, "M327 0L204 0L181 46L151 126L89 266L82 285L30 446L16 497L5 545L4 558L0 572L0 630L2 647L2 710L6 754L6 783L10 811L14 826L21 846L40 885L63 919L84 942L111 963L144 979L175 989L207 996L228 998L232 1000L253 1000L255 998L262 997L308 992L350 977L391 954L414 936L442 905L458 881L476 841L485 804L488 762L490 638L492 608L493 604L493 544L488 515L481 493L471 469L451 431L429 402L404 378L378 360L342 345L308 337L275 336L258 337L236 342L200 352L196 352L194 350L195 340L208 302L248 198L330 10L330 6ZM232 457L262 457L281 459L300 465L317 476L334 494L344 510L356 540L360 553L367 592L364 640L363 755L358 789L351 814L340 837L326 856L308 872L286 885L267 891L252 893L241 893L225 888L190 874L173 863L159 847L149 831L144 821L134 791L127 754L122 698L121 620L123 597L133 551L144 525L161 498L171 486L187 472L196 466L213 459Z"], "9": [493, "M166 1000L289 1000L312 954L342 874L404 734L411 715L464 554L477 503L488 455L489 442L493 428L493 370L492 353L491 290L487 246L487 217L483 189L480 174L472 154L453 115L431 81L409 58L383 37L350 21L319 11L286 4L266 2L261 0L240 0L239 2L231 3L185 8L144 23L103 46L80 64L51 95L35 119L17 159L8 196L5 238L4 362L2 392L0 396L0 456L5 485L12 507L22 531L43 569L64 598L89 622L115 640L151 655L185 663L219 664L235 663L257 658L293 648L297 648L300 650L298 660L285 698L246 802L164 990L163 994ZM262 543L231 543L212 541L194 535L177 524L159 506L149 490L137 460L134 447L127 408L129 360L130 245L135 211L142 186L153 163L167 144L185 128L207 115L227 109L241 107L252 107L268 112L303 126L320 137L334 153L344 169L349 179L359 209L367 246L371 302L372 380L370 403L360 449L349 475L333 502L322 514L306 528L297 534L280 541Z"]};
const KIT = {
  thuis: { inkt: '#f6f6f6', boord: 0x1b1b1e, binnen: 0x2a2a2d },
  uit: { inkt: '#0e0e10', boord: 0xfafafa, binnen: 0xcfc9c4 },
  keeper: { inkt: '#0e0e10', boord: 0xf67c08, binnen: 0xb85a08 },
};
// beeldvulling per kledingstuk: [hoogte, breedte, kijkpunt, dikte van de boord]
const KADER = { shirt: [1880, 1640, 0], trui: [1840, 1360, -30, 7], broek: [1800, 1460, 0, 5] };
const Q = 2048 / 1760;
// een smartphone krijgt kleinere beelden van de stof
const MAP = innerWidth <= 860 ? 'img/kledij/klein/' : 'img/kledij/';
const beelden = {};
const beeld = naam => beelden[naam] ??= new Promise((ok, fout) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fout; i.src = MAP + naam + '.webp'; });

/* ---------- opdruk ---------- */
const woord = (X, t, x, y, h, max, hoek = 0) => {
  X.setTransform(1, 0, 0, 1, x, y); X.rotate(hoek);
  X.textAlign = 'center'; X.textBaseline = 'middle';
  X.font = `600 ${h}px "Barlow Condensed","Arial Narrow",sans-serif`;
  const f = Math.min(1, max / X.measureText(t).width);
  X.scale(f, f); X.fillText(t, 0, 0); X.setTransform(1, 0, 0, 1, 0, 0);
};
const rug = (X, { nr, achternaam }) => {
  X.textAlign = 'center'; X.textBaseline = 'alphabetic';
  const naam = achternaam.toUpperCase(), h = 148;
  X.font = `600 ${h / .7}px "Barlow Condensed","Arial Narrow",sans-serif`;
  const f = Math.min(1, 630 / (X.measureText(naam).width * .78)), v = Math.sqrt(f);
  X.setTransform(Q * .78 * f, 0, 0, Q * v, 1024, (418 - (1 - v) * h / 2) * Q); X.fillText(naam, 0, 0);
  const c = [...String(nr)].map(d => CIJFER[d]), z = .565, gat = 88;
  let x = -(c.reduce((t, d) => t + d[0], 0) + gat * (c.length - 1)) / 2;
  for (const d of c) { X.setTransform(Q * z, 0, 0, Q * z, 1024 + x * Q * z, 492 * Q); X.fill(new Path2D(d[1]), 'evenodd'); x += d[0] + gat; }
  X.setTransform(1, 0, 0, 1, 0, 0);
};
// Plaats van een sponsor op de stof: [midden x, midden y, letterhoogte, breedte, logohoogte, hoek]
const PLEK = { borst: [1024, 850, 176, 760, 270, 0], rug: [1024, 1500, 170, 700, 360, 0], mouw: [1652, 664, 72, 200, 150, -.75], trui: [1024, 540, 170, 760, 260, 0], broek: [600, 1690, 130, 440, 200, 0] };
const ACHTERAAN = ['rug', 'trui', 'broek'];
const sponsor = (X, { plek, tekst, logo }) => {
  const [x, y, h, max, hoogte, hoek] = PLEK[plek];
  if (!logo) return woord(X, tekst, x, y, h, max, hoek);
  const f = Math.min(max / logo.width, hoogte / logo.height);
  X.setTransform(1, 0, 0, 1, x, y); X.rotate(hoek);
  X.drawImage(logo, -logo.width * f / 2, -logo.height * f / 2, logo.width * f, logo.height * f);
  X.setTransform(1, 0, 0, 1, 0, 0);
};

/* ---------- model ---------- */
// Het model is klein opgeslagen: punten als verschil met het vorige punt (in tienden), driehoeken als afstand tot het hoogste punt tot dan
const pakUit = m => {
  for (const k of ['voor', 'achter']) {
    const { p, i } = m[k];
    for (let j = 3; j < p.length; j++) p[j] += p[j - 3];
    let hoogste = 0;
    m[k] = { p: p.map(v => v / 10), i: i.map(x => { const v = hoogste - x; if (!x) hoogste++; return v; }) };
  }
  return m;
};
const haalModel = soort => fetch(`img/kledij/${soort}.json`).then(r => r.json()).then(pakUit);

export async function shirt(vak, start = {}) {
  const [T] = await Promise.all([import('./three.module.min.js'), Promise.race([document.fonts.load('600 100px "Barlow Condensed"'), new Promise(r => setTimeout(r, 3000))])]);
  let st = { kit: 'thuis', soort: 'shirt', speler: null, sponsor: null, ...start };

  const R = new T.WebGLRenderer({ antialias: true, alpha: true });
  const S = new T.Scene, C = new T.PerspectiveCamera(24, 1, 100, 12000);
  // de foto's van de stof bevatten al licht en plooien, dus het licht hier is zacht
  const zacht = new T.AmbientLight(0xffffff, 2.05); S.add(zacht);
  for (const [kleur, sterkte, ...plaats] of [[0xffffff, 1.25, -900, 1500, 2300], [0xffffff, 1.25, 900, 1500, -2300], [0xffe2c8, .35, 2200, 200, 0]]) { const l = new T.DirectionalLight(kleur, sterkte); l.position.set(...plaats); S.add(l); }

  const doek = () => { const c = document.createElement('canvas'); c.width = c.height = 2048; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return { X: c.getContext('2d'), t }; };
  const voor = doek(), achter = doek(), inkt = document.createElement('canvas').getContext('2d');
  inkt.canvas.width = inkt.canvas.height = 2048;
  const stof = [voor, achter].map(d => new T.MeshStandardMaterial({ map: d.t, roughness: .78 }));
  const binnen = [new T.MeshStandardMaterial({ roughness: 1, side: T.BackSide }), new T.MeshStandardMaterial({ map: achter.t, color: 0x9a9a9a, roughness: 1, side: T.BackSide })];
  const boord = new T.MeshStandardMaterial({ roughness: .9, side: T.DoubleSide }), donkerBoord = new T.MeshStandardMaterial({ color: 0x232326, roughness: .9 });
  const geo = (p, i, uv) => { const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(i); g.computeVertexNormals(); return g; };
  // normalen op de naad gelijk maken, zodat voor- en achterpand vloeiend aansluiten
  const naad = gs => { const q = {}; for (const g of gs) { const p = g.attributes.position, N = g.attributes.normal; for (let j = 0; j < p.count; j++) (q[[p.getX(j).toFixed(1), p.getY(j).toFixed(1), p.getZ(j).toFixed(1)]] ??= []).push([N, j]); }
    for (const l of Object.values(q)) if (l.length > 1) { const v = new T.Vector3; l.forEach(([N, j]) => v.add(new T.Vector3().fromBufferAttribute(N, j))); v.normalize(); l.forEach(([N, j]) => N.setXYZ(j, v.x, v.y, v.z)); } };

  // platte boord langs de halsopening van het shirt
  const halsboord = K => {
    const n = 160, w = 14, ps = [], ix = [], P = K.getSpacedPoints(n).slice(0, n), c = P.reduce((s, p) => s.add(p), new T.Vector3).divideScalar(n);
    P.forEach((p, i) => { const t = P[(i + 1) % n].clone().sub(P[(i + n - 1) % n]).normalize(), d = new T.Vector3(c.x - p.x, 0, c.z - p.z).normalize().multiplyScalar(.75); d.y = .8; d.addScaledVector(t, -d.dot(t)).normalize(); const o = t.clone().cross(d);
      for (let j = 0; j < w; j++) { const q = j / w * 2 * Math.PI, v = p.clone().addScaledVector(d, -1 + 7 * Math.cos(q)).addScaledVector(o, 4.5 * Math.sin(q)); ps.push(v.x, v.y, v.z); const A = i * w + j, B = i * w + (j + 1) % w, E = ((i + 1) % n) * w + j, F = ((i + 1) % n) * w + (j + 1) % w; ix.push(A, B, E, B, F, E); } });
    return geo(ps, ix);
  };
  const bouw = async soort => {
    const D = await haalModel(soort), G = new T.Group;
    const panden = ['voor', 'achter'].map((n, k) => { const p = D[n].p, uv = []; for (let i = 0; i < p.length; i += 3) uv.push(((k ? -p[i] : p[i]) + 880) / 1760, 1 - (860 - p[i + 1]) / 1760); return geo(p, D[n].i, uv); });
    naad(panden);
    panden.forEach((g, k) => G.add(new T.Mesh(g, stof[k]), new T.Mesh(g, binnen[k])));
    const punten = Array.from({ length: D.kraag.length / 3 }, (_, i) => new T.Vector3(...D.kraag.slice(i * 3, i * 3 + 3)));
    G.add(soort === 'shirt' ? new T.Mesh(halsboord(new T.CatmullRomCurve3(punten, true)), boord)
      : new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(punten, true, 'catmullrom', .01), 200, KADER[soort][3], 8, true), donkerBoord));
    if (soort === 'shirt') G.children.forEach(m => { m.position.y = 30; });
    G.visible = false; S.add(G);
    return G;
  };
  const groepen = {};
  const groep = soort => groepen[soort] ??= bouw(soort);

  /* ---------- stof bedrukken ---------- */
  const haalStof = ({ soort, kit, speler }) => { const n = soort === 'shirt' ? kit : soort; return Promise.all([beeld(n + '-voor'), beeld(n + '-achter'), speler && soort === 'shirt' ? beeld(kit + '-plooi') : null]); };
  const druk = ([v, a, plooi]) => {
    const { kit, soort, speler, sponsor: sp } = st, k = KIT[kit], F = voor.X, A = achter.X;
    F.drawImage(v, 0, 0, 2048, 2048); A.drawImage(a, 0, 0, 2048, 2048);
    // een plaats leegmaken: een effen stuk stof van de rug eroverheen, met zachte randen zodat je de lap niet ziet
    const m = a.width / 2048, leeg = (X, van, naar, h, rand) => {
      const x = 630, b = 788;
      inkt.setTransform(1, 0, 0, 1, 0, 0); inkt.globalCompositeOperation = 'source-over'; inkt.clearRect(0, 0, 2048, 2048);
      inkt.drawImage(a, x * m, van * m, b * m, h * m, x, naar, b, h);
      inkt.globalCompositeOperation = 'destination-in';
      for (const [g, r] of [[inkt.createLinearGradient(x, 0, x + b, 0), 60 / b], [inkt.createLinearGradient(0, naar, 0, naar + h), rand / h]]) { g.addColorStop(0, '#0000'); g.addColorStop(r, '#000'); g.addColorStop(1 - r, '#000'); g.addColorStop(1, '#0000'); inkt.fillStyle = g; inkt.fillRect(x, naar, b, h); }
      X.drawImage(inkt.canvas, 0, 0);
    };
    if (soort === 'shirt' && sp?.plek === 'borst') leeg(F, 690, 688, 328, 22);
    if (soort === 'shirt' && sp?.plek === 'rug') leeg(A, 780, 1270, 478, 40);
    if (speler && soort === 'shirt') {
      inkt.globalCompositeOperation = 'source-over'; inkt.clearRect(0, 0, 2048, 2048); inkt.fillStyle = k.inkt; rug(inkt, speler);
      // de plooien van de stof lopen door over naam en nummer
      inkt.globalCompositeOperation = 'source-atop'; inkt.drawImage(plooi, 0, 0, 2048, 2048);
      A.globalAlpha = .97; A.drawImage(inkt.canvas, 0, 0); A.globalAlpha = 1;
    }
    if (sp) { const X = ACHTERAAN.includes(sp.plek) ? A : F; X.fillStyle = k.inkt; sponsor(X, sp); }
    voor.t.needsUpdate = achter.t.needsUpdate = true;
    binnen[0].color.set(k.binnen); boord.color.set(k.boord);
  };

  /* ---------- bewegen ---------- */
  let nu = null, hoek = st.hoek ?? 0, doel = null, snel = 6, sleep = null, raf = 0, vorig = 0, zicht = true, kx = 0, ky = 0, tx = 0, ty = 0;
  const teken = () => { zacht.intensity = st.donker ? 2.9 : 2.05; nu.rotation.set(ky, hoek + kx, 0); R.render(S, C); };
  const stap = t => {
    raf = 0; const dt = Math.min(.05, (t - vorig) / 1000 || 0); vorig = t;
    if (!sleep && doel != null) { hoek = stil ? doel : hoek + (doel - hoek) * Math.min(1, dt * snel); if (Math.abs(doel - hoek) < .002) { hoek = doel; doel = null; } }
    kx += (tx - kx) * Math.min(1, dt * 5); ky += (ty - ky) * Math.min(1, dt * 5);
    teken();
    if (zicht && (sleep || doel != null || Math.abs(tx - kx) + Math.abs(ty - ky) > .002)) aan();
  };
  const aan = () => { raf ||= requestAnimationFrame(stap); };
  const naar = (h, s = 6) => { snel = s; doel = h; aan(); };
  const kort = h => h + Math.round((hoek - h) / (2 * Math.PI)) * 2 * Math.PI;
  const maat = () => { const w = vak.clientWidth, h = vak.clientHeight; if (!w || !h) return; const [H0, B0, y] = KADER[st.soort]; R.setPixelRatio(Math.min(2, devicePixelRatio)); R.setSize(w, h, false); C.aspect = w / h; C.position.set(0, 120, Math.max(H0, B0 / C.aspect) / 2 / Math.tan(12 * Math.PI / 180) + 250); C.lookAt(0, y, 0); C.updateProjectionMatrix(); teken(); };

  let beurt = 0;
  const zet = async nieuw => {
    st = { ...st, ...nieuw };
    const b = ++beurt, [G, s] = await Promise.all([groep(st.soort), haalStof(st)]);
    if (b !== beurt) return;
    const ander = nu !== G;
    if (nu) nu.visible = false;
    nu = G; G.visible = true;
    druk(s); if (ander) maat(); else aan();
  };
  await zet({});
  const canvas = R.domElement; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', $label(st));
  maat();
  vak.append(canvas); vak.classList.add('drie-d');
  new ResizeObserver(maat).observe(vak);
  new IntersectionObserver(([e]) => { zicht = e.isIntersecting; if (zicht) aan(); }).observe(vak);

  vak.addEventListener('pointerdown', e => { sleep = { x: e.clientX, hoek }; doel = null; vak.setPointerCapture(e.pointerId); aan(); });
  vak.addEventListener('pointermove', e => { if (sleep) { hoek = sleep.hoek + (e.clientX - sleep.x) * .0095; aan(); } });
  for (const x of ['pointerup', 'pointercancel']) vak.addEventListener(x, () => { sleep = null; });

  return {
    zet: async o => { await zet(o); canvas.setAttribute('aria-label', $label(st)); },
    draai: (h, s) => naar(kort(h), s),
    rond: () => { if (!stil) naar(hoek + 2 * Math.PI, 1.7); },
    om: () => naar(kort(Math.cos(doel ?? hoek) > 0 ? Math.PI : 0)),
    kantel: (x, y) => { if (!stil) { tx = x; ty = y; aan(); } },
  };
}
const $label = s => s.soort === 'trui' ? 'Opwarmtrui van Moos Herk FC' : s.soort === 'broek' ? 'Broekje van Moos Herk FC' : `${{ thuis: 'Thuisshirt', uit: 'Uitshirt', keeper: 'Keepershirt' }[s.kit]} van Moos Herk FC${s.speler ? `, bedrukt met ${s.speler.achternaam} ${s.speler.nr}` : ''}`;
