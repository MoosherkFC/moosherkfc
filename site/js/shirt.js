// 3D-shirt, opwarmtrui en broekje van Moos Herk FC.
// Model en belichting komen van de vorige website en de sponsorbrochure; hier samen in één module.
import { stil } from './kern.js';

// Cijfers getekend naar onze echte shirts: [breedte, vorm] bij hoogte 1000
export const CIJFER = {"0": [483, "M241 1000Q128 1000 66 953Q5 906 4 819Q1 716 0 608Q0 500 0 392Q1 283 4 181Q5 93 66 46Q128 0 241 0Q354 0 415 46Q476 93 479 181Q481 258 482 338Q483 419 483 500Q483 582 482 662Q481 742 479 819Q476 906 415 953Q354 1000 241 1000ZM241 910Q338 910 341 837Q345 717 347 599Q348 481 347 371Q345 260 341 163Q339 89 241 89Q143 89 140 163Q138 251 137 339Q135 427 135 513Q135 599 137 681Q138 762 140 837Q143 910 241 910Z"], "2": [486, "M4 1000Q3 977 3 960Q2 944 2 930Q1 916 1 900Q1 884 1 863Q1 842 2 811Q4 731 27 676Q50 621 91 583Q132 546 187 517L265 474Q314 445 329 410Q343 375 345 339Q348 296 348 253Q348 209 345 166Q343 127 318 108Q293 90 238 90Q188 90 164 108Q141 127 139 166Q138 214 138 263Q138 311 140 360H4Q2 329 1 298Q1 266 0 237Q0 207 1 184Q6 85 62 43Q117 0 240 0Q327 0 379 18Q431 37 455 77Q480 118 484 183Q485 200 486 220Q486 241 486 262Q486 284 486 303Q486 323 485 339Q482 398 462 439Q442 481 405 513Q368 545 314 575L229 619Q198 637 179 668Q160 698 151 735Q142 772 142 811V903H478V1000Z"], "3": [494, "M251 1000Q122 1000 64 957Q5 914 1 815Q1 789 0 765Q0 741 0 714Q1 687 1 652H140V828Q140 870 167 890Q193 910 247 910Q301 910 326 890Q352 870 352 828Q355 775 355 717Q355 659 352 609Q350 563 325 539Q299 515 230 515L129 516L124 424L334 97H6V0H494L492 91L276 420Q387 425 437 469Q486 513 490 607Q492 640 493 670Q494 699 494 724Q494 750 493 772Q492 795 490 815Q486 914 430 957Q374 1000 251 1000Z"], "4": [557, "M306 1000V708H0V618L241 0H438V611H557V708H438V1000ZM136 611H306L324 351L339 98H306L226 351Z"], "5": [496, "M251 1000Q122 1000 64 957Q6 914 2 815Q0 771 0 732Q0 693 2 652H141Q139 679 138 711Q138 742 138 772Q139 802 140 828Q144 870 169 890Q193 910 247 910Q300 910 325 890Q350 870 353 828Q358 755 359 688Q359 620 354 548Q352 509 329 490Q306 472 258 472Q224 472 201 481Q177 491 163 508Q150 526 149 550H17V0H481V97H155V437H182Q198 414 233 397Q269 380 317 380Q403 380 446 423Q488 466 493 546Q495 596 496 641Q496 686 495 729Q494 773 491 815Q484 881 459 922Q434 963 384 981Q334 1000 251 1000Z"], "7": [497, "M66 1000 356 98H0V0H497V97L211 1000Z"], "8": [480, "M239 1000Q118 1000 63 957Q8 915 2 817Q0 793 0 765Q0 738 1 705Q2 672 4 631Q9 575 34 543Q59 511 110 494V474Q70 463 44 436Q19 410 11 366Q9 333 7 300Q5 267 5 238Q5 208 6 182Q11 85 66 42Q120 0 239 0Q359 0 413 42Q467 85 473 182Q475 208 474 238Q474 267 472 300Q471 333 467 366Q460 410 435 436Q410 463 370 474V494Q417 512 443 544Q469 575 476 631Q480 693 480 737Q480 780 477 817Q472 915 416 957Q361 1000 239 1000ZM239 910Q292 910 316 891Q340 871 340 830Q341 793 342 759Q342 725 342 691Q341 656 340 620Q339 577 315 557Q291 536 239 536Q188 536 164 557Q140 577 139 620Q138 675 138 725Q138 775 139 830Q140 871 164 891Q188 910 239 910ZM239 434Q291 434 315 413Q340 393 340 350Q341 302 342 260Q342 217 340 170Q339 128 315 109Q292 89 239 89Q188 89 164 109Q140 128 139 170Q139 193 138 216Q138 238 138 260Q138 282 138 304Q139 326 139 350Q140 393 164 413Q188 434 239 434Z"], "1": [213, "M0 0H213V1000H80V122H0Z"], "6": [493, "M327 0L204 0L181 46L151 126L89 266L82 285L30 446L16 497L5 545L4 558L0 572L0 630L2 647L2 710L6 754L6 783L10 811L14 826L21 846L40 885L63 919L84 942L111 963L144 979L175 989L207 996L228 998L232 1000L253 1000L255 998L262 997L308 992L350 977L391 954L414 936L442 905L458 881L476 841L485 804L488 762L490 638L492 608L493 604L493 544L488 515L481 493L471 469L451 431L429 402L404 378L378 360L342 345L308 337L275 336L258 337L236 342L200 352L196 352L194 350L195 340L208 302L248 198L330 10L330 6ZM232 457L262 457L281 459L300 465L317 476L334 494L344 510L356 540L360 553L367 592L364 640L363 755L358 789L351 814L340 837L326 856L308 872L286 885L267 891L252 893L241 893L225 888L190 874L173 863L159 847L149 831L144 821L134 791L127 754L122 698L121 620L123 597L133 551L144 525L161 498L171 486L187 472L196 466L213 459Z"], "9": [493, "M166 1000L289 1000L312 954L342 874L404 734L411 715L464 554L477 503L488 455L489 442L493 428L493 370L492 353L491 290L487 246L487 217L483 189L480 174L472 154L453 115L431 81L409 58L383 37L350 21L319 11L286 4L266 2L261 0L240 0L239 2L231 3L185 8L144 23L103 46L80 64L51 95L35 119L17 159L8 196L5 238L4 362L2 392L0 396L0 456L5 485L12 507L22 531L43 569L64 598L89 622L115 640L151 655L185 663L219 664L235 663L257 658L293 648L297 648L300 650L298 660L285 698L246 802L164 990L163 994ZM262 543L231 543L212 541L194 535L177 524L159 506L149 490L137 460L134 447L127 408L129 360L130 245L135 211L142 186L153 163L167 144L185 128L207 115L227 109L241 107L252 107L268 112L303 126L320 137L334 153L344 169L349 179L359 209L367 246L371 302L372 380L370 403L360 449L349 475L333 502L322 514L306 528L297 534L280 541Z"]};
const KIT = {
  thuis: { inkt: '#f6f6f6', boord: 0x1b1b1e, binnen: 0x2a2a2d },
  uit: { inkt: '#0e0e10', boord: 0xfafafa, binnen: 0xcfc9c4 },
  keeper: { inkt: '#0e0e10', boord: 0xf67c08, binnen: 0xb85a08 },
};
const Q = 2048 / 1760, WIT = '#f6f6f6', ZWART = '#1c1c1e';
const beeld = url => new Promise((ok, fout) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fout; i.src = url; });
const basis = {};
const kitBeelden = kit => basis[kit] ??= Promise.all([beeld(`img/${kit}-voor.webp`), beeld(`img/${kit}-achter.webp`)]);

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
const PLEK = { borst: [1024, 838, 166, 760, 280, 0], rug: [1024, 1490, 166, 800, 380, 0], mouw: [1758, 640, 84, 230, 170, -.78], trui: [1024, 1090, 166, 820, 330, 0], broek: [655, 1346, 130, 420, 260, 0] };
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
export async function shirt(vak, start = {}) {
  const [T, D] = await Promise.all([import('./three.module.min.js'), fetch('img/shirt-model.json').then(r => r.json()).then(pakUit),
    Promise.race([document.fonts.load('600 100px "Barlow Condensed"'), new Promise(r => setTimeout(r, 3000))])]);
  let st = { kit: 'thuis', soort: 'shirt', speler: null, sponsor: null, ...start };

  const R = new T.WebGLRenderer({ antialias: true, alpha: true });
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  const S = new T.Scene, C = new T.PerspectiveCamera(24, 1, 100, 12000);
  S.add(new T.HemisphereLight(0xffffff, 0x8d8a8c, 1.15));
  const L = new T.DirectionalLight(0xffffff, 2.35); L.position.set(-1500, 1700, 1900); L.castShadow = true; L.shadow.mapSize.set(1024, 1024);
  Object.assign(L.shadow.camera, { left: -1300, right: 1300, top: 1300, bottom: -1300, near: 500, far: 5500 }); L.shadow.bias = -.002; L.shadow.normalBias = 9; L.shadow.radius = 9; S.add(L);
  const L2 = new T.DirectionalLight(0xffd0a8, .8); L2.position.set(1900, 300, -1300); S.add(L2);
  // tegenlicht, anders valt het zwarte shirt weg op een zwarte achtergrond
  const L3 = new T.DirectionalLight(0xffffff, 0); L3.position.set(1700, 900, 500); S.add(L3);

  const doek = () => { const c = document.createElement('canvas'); c.width = c.height = 2048; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return { X: c.getContext('2d'), t }; };
  const voor = doek(), achter = doek();
  const stof = [voor, achter].map(d => new T.MeshStandardMaterial({ map: d.t, roughness: .82, shadowSide: T.DoubleSide }));
  const binnen = new T.MeshStandardMaterial({ color: 0x2a2a2d, roughness: 1, side: T.BackSide });
  const boord = new T.MeshStandardMaterial({ color: 0x1b1b1e, roughness: .9, side: T.DoubleSide });
  const donkerBoord = new T.MeshStandardMaterial({ color: 0x232326, roughness: .92, side: T.DoubleSide });
  const geo = (p, i, uv) => { const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(i); g.computeVertexNormals(); return g; };
  const vorm = (g, m) => { const h = new T.Mesh(g, m); h.castShadow = h.receiveShadow = true; h.position.y = 30; return h; };
  // normalen op de naad gelijk maken, zodat voor- en achterpand vloeiend aansluiten
  const naad = gs => { const q = {}; for (const g of gs) { const p = g.attributes.position, N = g.attributes.normal; for (let j = 0; j < p.count; j++) (q[[p.getX(j).toFixed(1), p.getY(j).toFixed(1), p.getZ(j).toFixed(1)]] ??= []).push([N, j]); }
    for (const l of Object.values(q)) if (l.length > 1) { const v = new T.Vector3; l.forEach(([N, j]) => v.add(new T.Vector3().fromBufferAttribute(N, j))); v.normalize(); l.forEach(([N, j]) => N.setXYZ(j, v.x, v.y, v.z)); } };
  const panden = ['voor', 'achter'].map((n, k) => { const p = D[n].p, uv = []; for (let i = 0; i < p.length; i += 3) uv.push(((k ? -p[i] : p[i]) + 880) / 1760, 1 - (860 - p[i + 1]) / 1760); return geo(p, D[n].i, uv); });
  naad(panden);

  // halslijn
  const K = new T.CatmullRomCurve3(Array.from({ length: D.kraag.length / 3 }, (_, i) => new T.Vector3(...D.kraag.slice(i * 3, i * 3 + 3))), true);
  const n = 160, P = K.getSpacedPoints(n).slice(0, n), c = P.reduce((s, p) => s.add(p), new T.Vector3).divideScalar(n);

  const groepen = {
    shirt() {
      const G = new T.Group; panden.forEach((g, k) => G.add(vorm(g, stof[k]), vorm(g, binnen)));
      const w = 14, ps = [], ix = [];
      P.forEach((p, i) => { const t = P[(i + 1) % n].clone().sub(P[(i + n - 1) % n]).normalize(), d = new T.Vector3(c.x - p.x, 0, c.z - p.z).normalize().multiplyScalar(.75); d.y = .8; d.addScaledVector(t, -d.dot(t)).normalize(); const o = t.clone().cross(d);
        for (let j = 0; j < w; j++) { const q = j / w * 2 * Math.PI, v = p.clone().addScaledVector(d, 13 + 21 * Math.cos(q)).addScaledVector(o, 6 * Math.sin(q)); ps.push(v.x, v.y, v.z); const A = i * w + j, B = i * w + (j + 1) % w, E = ((i + 1) % n) * w + j, F = ((i + 1) % n) * w + (j + 1) % w; ix.push(A, B, E, B, F, E); } });
      G.add(vorm(geo(ps, ix), boord));
      return G;
    },
    // opwarmtrui: hetzelfde shirt met lange mouwen en een opstaande kraag
    trui() {
      const U = new T.Group;
 const lang=p=>{const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},h0=-.823,pad=[[470,480,h0]];
  for(let q=1;q<=1200;q++){const[x,y]=pad[q-1],h=h0-.42*sm(60,700,q);pad.push([x+Math.cos(h),y+Math.sin(h),h])}
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ax=Math.abs(x),w=sm(425,540,ax);if(!w||y<60)continue;
   const s=(ax-470)*Math.cos(h0)+(y-480)*Math.sin(h0),q=-(ax-470)*Math.sin(h0)+(y-480)*Math.cos(h0);if(s<=0)continue;
   const L=Math.min(1199,s*(1+1.6*sm(0,330,s))),[X0,Y0,h]=pad[L|0],k=1-.3*sm(150,900,L),v=(q+30)*k-30+3.5*Math.sin(L*.028+z*.01)*sm(120,400,L);
   const nx=X0-Math.sin(h)*v,ny=Y0+Math.cos(h)*v;p.setXYZ(i,Math.sign(x)*(ax+(nx-ax)*w),y+(ny-y)*w,z*(1+(k-1)*w)+4*Math.sin(L*.03+q*.012)*sm(120,400,L))}};

      const gs = panden.map(g => { const h = g.clone(); lang(h.attributes.position); h.computeVertexNormals(); return h; });
      naad(gs); gs.forEach((g, k) => U.add(vorm(g, stof[k]), vorm(g, binnen)));
 {const ps=[],ix=[],h=9;P.forEach((p,i)=>{for(let j=0;j<h;j++){const f=j/(h-1),e=1-.1*f;ps.push(c.x+(p.x-c.x)*e,p.y-14+f*(118-.42*(p.y-c.y)),c.z+(p.z-c.z)*e+Math.sin(f*3)*5);if(j<h-1){const A=i*h+j,E=((i+1)%n)*h+j;ix.push(A,E,A+1,E,E+1,A+1)}}});
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,donkerBoord);m.castShadow=m.receiveShadow=true;m.position.y=30;U.add(m)}

      U.scale.setScalar(.88); U.position.y = 40;
      return U;
    },
    // broekje: twee pijpen die bovenaan in elkaar overlopen
    broek() {
      const B = new T.Group;
 {const mix=(a,b,f)=>a+(b-a)*f,gl=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},rij=70,kol=96;
  const [mv,ma]=stof.map(m=>{const x=m.clone();x.side=T.DoubleSide;x.shadowSide=null;return x});
  for(const kant of[-1,1]){const ps=[],uv=[],ix=[[],[]];
   for(let i=0;i<=rij;i++){const f=i/rij,y=560-1130*f,m=gl(.46,.7,f),W=mix(mix(425,520,gl(0,.45,f)),610,gl(.4,1,f)),D=mix(185,235,gl(0,.5,f));
    for(let j=0;j<=kol;j++){const t=j/kol*2*Math.PI,C=Math.cos(t),Z=Math.sin(t),bx=C>0?W*C:0,bz=C>0?D*Z:D*Math.sign(Z)*(1-Math.min(1,-C*1.02))**.6;
     const cx=(W+18)/2,rx=W-cx;let x=mix(bx,cx+rx*C,m),z=mix(bz,D*1.02*Z,m);
     const pl=gl(.1,1,f)*(11*Math.sin(t*5+f*3+kant)+7*Math.sin(t*9-f*5));x+=pl*C*(C>0?1:m);z+=pl*Z;
     ps.push(kant*x,y-(m*24*C*f),z);uv.push((kant*x+880)/1760,1-(860-y)/1760)}}
   for(let i=0;i<rij;i++)for(let j=0;j<kol;j++){const a=i*(kol+1)+j,b=a+1,d=a+kol+1,e=d+1,l=ix[j<kol/2?0:1];kant>0?l.push(a,b,d,b,e,d):l.push(a,d,b,b,d,e)}
   ix.forEach((l,k)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex([...ix[0],...ix[1]]);g.computeVertexNormals();g.setIndex(l);const h=new T.Mesh(g,k?ma:mv);h.castShadow=h.receiveShadow=true;B.add(h)})}
  // elastische band
  const ps=[],ix=[],N=240;for(let i=0;i<N;i++){const t=i/N*2*Math.PI,q=1+.004*(i%4<2?1:-1);for(const[y,o]of[[482,1.012],[490,1.02],[582,1.012],[592,1],[592,.96],[485,.95]])ps.push(438*o*q*Math.cos(t),y,194*o*q*Math.sin(t));for(let j=0;j<5;j++){const a=i*6+j,b=((i+1)%N)*6+j;ix.push(a,b,a+1,b,b+1,a+1)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(ix);g.computeVertexNormals();const h=new T.Mesh(g,donkerBoord);h.castShadow=h.receiveShadow=true;B.add(h);B.position.y=30;B.scale.setScalar(1.08)}

      return B;
    },
  };
  const gebouwd = {};
  const groep = () => { const s = st.soort; if (!gebouwd[s]) S.add(gebouwd[s] = groepen[s]()); for (const k in gebouwd) gebouwd[k].visible = k === s; return gebouwd[s]; };

  /* ---------- stof bedrukken ---------- */
  const vlak = (X, kleur, ...r) => { X.fillStyle = kleur; X.fillRect(...r); };
  const druk = ([v, a]) => {
    const { kit, soort, speler, sponsor: sp } = st, k = KIT[kit], F = voor.X, A = achter.X;
    F.drawImage(v, 0, 0, 2048, 2048); A.drawImage(a, 0, 0, 2048, 2048);
    if (soort === 'broek') {
      vlak(F, ZWART, 0, 0, 2048, 2048); vlak(A, ZWART, 0, 0, 2048, 2048); F.drawImage(v, 690, 480, 210, 130, 1330, 1270, 190, 118);
    } else if (soort === 'trui') {
      vlak(F, ZWART, 640, 680, 780, 320); vlak(F, ZWART, 895, 0, 265, 2048); vlak(A, '#1b1a1d', 600, 1270, 850, 470); vlak(A, '#1b1a1d', 860, 0, 330, 2048);
      for (const X of [F, A]) { vlak(X, '#4a4b50', 500, 762, 1048, 118); vlak(X, WIT, 500, 750, 1048, 14); }
      vlak(F, '#0b0b0c', 1017, 0, 14, 590); vlak(F, '#8c8c90', 1019, 560, 10, 42);
    } else {
      if (sp?.plek === 'borst') vlak(F, ZWART, 640, 680, 780, 320);
      if (sp?.plek === 'rug') vlak(A, '#1b1a1d', 600, 1270, 850, 470);
      A.fillStyle = k.inkt; if (speler) rug(A, speler);
    }
    if (sp) { const X = sp.plek === 'rug' ? A : F; X.fillStyle = k.inkt; sponsor(X, sp); }
    voor.t.needsUpdate = achter.t.needsUpdate = true;
    binnen.color.set(k.binnen); boord.color.set(k.boord);
  };

  /* ---------- bewegen ---------- */
  let hoek = st.hoek ?? 0, doel = null, snel = 6, sleep = null, raf = 0, vorig = 0, zicht = true, kx = 0, ky = 0, tx = 0, ty = 0;
  const teken = () => { const G = groep(); L3.intensity = st.donker ? 2.2 : 0; G.rotation.set(ky, hoek + kx, 0); R.render(S, C); };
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
  const maat = () => { const w = vak.clientWidth, h = vak.clientHeight; if (!w || !h) return; R.setPixelRatio(Math.min(2, devicePixelRatio)); R.setSize(w, h, false); C.aspect = w / h; const H = Math.max(1900, 1800 / C.aspect); C.position.set(0, 120, H / 2 / Math.tan(12 * Math.PI / 180) + 250); C.lookAt(0, 0, 0); C.updateProjectionMatrix(); teken(); };

  let beurt = 0;
  const zet = async nieuw => { st = { ...st, ...nieuw }; const b = ++beurt, beelden = await kitBeelden(st.kit); if (b === beurt) { druk(beelden); aan(); } };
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
