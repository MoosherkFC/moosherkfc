import { $, start, esc, vorm, vormHtml, bijgewerkt, PLOEG } from './kern.js';

start(D => {
  const kies = $('#seizoen');
  kies.innerHTML = D.standen.seizoenen.map(z => `<option>${z.seizoen}</option>`).join('');
  const hash = location.hash.slice(1);
  if (D.standen.seizoenen.some(z => z.seizoen === hash)) kies.value = hash;

  const teken = () => {
    const z = D.standen.seizoenen.find(x => x.seizoen === kies.value), nu = !!z.uitslagen;
    $('#reeks').textContent = z.reeks;
    const alles = $('#alles').getAttribute('aria-pressed') === 'true';
    $('#tabel').innerHTML = `<table class="lijst stand${alles ? ' alles' : ''}"><thead><tr><th class="l"><span class="vh">Plaats</span></th><th class="l">Ploeg</th><th>Gespeeld</th><th class="extra">Winst</th><th class="extra">Gelijk</th><th class="extra">Verlies</th><th class="extra">Voor</th><th class="extra">Tegen</th><th>Saldo</th><th>Punten</th>${nu ? '<th class="vormkolom">Laatste vijf</th>' : ''}</tr></thead><tbody>${z.stand.map((r, i) => {
      const v = nu ? vormHtml(vorm(z.uitslagen, r.ploeg)) : '', s = r.voor - r.tegen;
      return `<tr class="${r.ploeg === PLOEG ? 'wij' : ''}"><td class="l plek">${i + 1}</td><td class="l ploeg">${esc(r.ploeg)}${v}</td><td>${r.gespeeld}</td><td class="extra">${r.winst}</td><td class="extra">${r.gelijk}</td><td class="extra">${r.verlies}</td><td class="extra">${r.voor}</td><td class="extra">${r.tegen}</td><td>${s > 0 ? '+' : ''}${s}</td><td class="ptn">${r.punten}</td>${nu ? `<td class="vormkolom">${v}</td>` : ''}</tr>`;
    }).join('')}</tbody></table>`;
    $('#uitleg').innerHTML = `${nu ? `Stand op ${bijgewerkt(D)}. Laatste vijf: W is winst, G gelijk, V verlies, de recentste rechts.` : `Eindstand ${z.seizoen}.`} <a href="${esc(z.bron)}">Bekijk bij de LZV Cup</a>`;
  };
  kies.onchange = teken;
  $('#alles').onclick = e => { const aan = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', aan); e.target.textContent = aan ? 'Toon minder kolommen' : 'Toon alle kolommen'; teken(); };
  teken();
});
