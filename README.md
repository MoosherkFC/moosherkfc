# Website Moos Herk FC

Gewone HTML, CSS en JavaScript. Geen bouwstap, geen betalende diensten.

```
site/                 de website zelf
  data/               alle gegevens die je kunt aanpassen
    matches.json      wedstrijden, uitslagen, opstellingen, verslagen
    standings.json    klassement en alle uitslagen van de reeks
    players.json      spelers
    sponsors.json     sponsors en pakketten
    news.json         nieuws
    scheldwoorden.json  woorden die de sponsorpagina weigert
    club.json         verhaal, tijdlijn, prijzen, shirts, foto's, zalen
  img/                foto's en logo's
  css/  js/           opmaak en code
bijwerken.mjs         haalt de cijfers op bij de LZV Cup
lees.mjs              leest de pagina's van de LZV Cup
test.mjs              controleert de gegevens voor elke publicatie
.github/workflows/    draait dat alles elke ochtend en avond
```

## Lokaal openen

Dubbelklikken op `index.html` werkt niet: de browser weigert dan de databestanden te laden. Start een kleine server in de map `site`:

- met Node: `npx serve site`
- met Python: `python -m http.server 8000 -d site` en open http://localhost:8000
- met VS Code: de extensie Live Server

## Publiceren via GitHub Pages

De repository `MoosherkFC/moosherkfc` bestaat al en staat goed ingesteld.

1. Verwijder in de repository de oude map `site`, `lees.mjs` en `bijwerken.mjs`.
2. Klik op **Add file > Upload files** en sleep de inhoud van deze map erin, ook `.github`. Klik op **Commit changes**.
3. Onder **Actions** staat na een paar minuten een groen vinkje. De site staat op https://moosherkfc.github.io/moosherkfc/.

Begin je met een nieuwe repository, zet dan bij **Settings > Pages > Source** de keuze op **GitHub Actions**. Heet de repository anders, pas dan het adres aan in de html-bestanden (`canonical`, `og:url`, `og:image`), in `404.html` (`base`), `sitemap.xml` en `robots.txt`.

## Wat gaat vanzelf

Elke ochtend en avond haalt GitHub bij de LZV Cup op: uitslagen, kalender, opstellingen, goals, assists, klassement en de uitslagen van de hele reeks. Nieuwe spelers verschijnen na hun eerste match. Alle statistieken op de site worden daaruit berekend, die hoef je nooit in te vullen.

Nu meteen bijwerken: **Actions > Site bijwerken > Run workflow**.

Een rood kruisje betekent dat ophalen mislukte of dat er een fout in een databestand zit. De melding zegt welk bestand. De vorige versie blijft dan online.

## Zelf aanpassen

Open het bestand op GitHub, klik op het potlood, pas aan en klik op **Commit changes**. De site volgt na een paar minuten.

### Speler toevoegen of aanpassen (`players.json`)

```json
{ "nr": 12, "voornaam": "Jan", "achternaam": "Peeters", "positie": "", "foto": "img/jan-peeters.jpg", "actief": true, "historiek": {} }
```

- `foto` leeg laten toont de achterkant van het shirt met naam en nummer. Vierkante foto's van ongeveer 800 px werken het best.
- `positie` op `Keeper` geeft het keepershirt.
- `actief` op `false`: niet meer in de ploeg, wel nog in de cijfers van vroeger.
- `"verborgen": true` haalt iemand overal van de site.
- `historiek` bevat seizoenen van voor deze website.

### Uitslag of verslag aanpassen (`matches.json`)

- **Verslag:** vul `verslag` in. Een nieuwe regel schrijf je als `\n`.
- **Foto's:** `"fotos": ["img/match-1.jpg", "img/match-2.jpg"]`
- **Uitslag:** `score` is altijd [thuisploeg, uitploeg]. De LZV Cup overschrijft wat je zelf invult. Wil je dat niet, zet dan `"handmatig": true` bij die wedstrijd.
- **Oude seizoenen:** voeg wedstrijden toe in de lijst `wedstrijden` van dat seizoen. Dan krijgt ook dat seizoen een kalender.

### Statistieken

Die volgen uit `matches.json`: pas de goals en assists aan bij `spelers` van de wedstrijd en topscorers, speler van de maand en vergelijking rekenen zichzelf opnieuw uit. Bij afgesloten seizoenen staan alleen spelers met minstens 3 matchen of 5 goals (`js/statistieken.js`).

### Sponsor toevoegen (`sponsors.json`)

Zet het logo in `site/img` (zwart op een doorzichtige achtergrond, png of webp) en kopieer een bestaande sponsor. Op de homepage kleurt het logo vanzelf wit. Prijzen en voordelen staan in hetzelfde bestand bij `pakketten`. De brochure is een apart bestand en verandert niet mee.

### Scheldwoorden (`scheldwoorden.json`)

Een woord bij `overal` telt ook midden in een ander woord, een woord bij `woord` alleen als het los staat. Bij `mag` staan uitzonderingen, zoals familienamen. Alles in kleine letters.

### Foto's, nieuws en logo's van tegenstanders

- Fotogalerij: `fotos` in `club.json`. Bij `spelers` zet je wie erop staat, dan komt de foto ook op zijn spelerspagina.
- Instagram: de zes nieuwste posts van @moosherkfc staan vanzelf op de homepage. Het account moet openbaar blijven.
- Eigen nieuws: `news.json`. De drie nieuwste berichten staan naast de posts.
- Tegenstander: `"tegenstanders": { "Los Diablos": { "logo": "img/ploegen/los-diablos.webp", "inkt": "inkt-wit" } }` in `club.json`. Vierkant, op een doorzichtige achtergrond. `inkt` is `inkt-zwart` voor een zwart logo, `inkt-wit` voor een wit logo en leeg voor een logo met beide: zo keert de site het om waar het anders niet zichtbaar is. Zonder logo staat er een schild met initialen.

### Bewegende fotoband (`club.json`)

De twee rijen foto's op de homepage staan bij `fotoband`: eerst de bovenste rij, dan de onderste. Elke foto heeft een grote (`foto`, 1200 x 800) en een kleine versie (`klein`, 600 x 400) in `site/img/band`. De alt-tekst beschrijft wat erop staat. Gebruik in elke rij minstens vier foto's.

### Tijdlijn op de clubpagina (`club.json`)

De jaren staan bij `tijdlijn` en schuiven om de zeven seconden vanzelf door. Begint er bij de LZV Cup een nieuw seizoen, dan komt dat jaartal er vanzelf bij met een korte tekst, tot je zelf een blok met dat jaar toevoegt.

### Draaiende kledij

De stof van shirts, opwarmtrui en broekje staat in `site/img/kledij`, met kleinere versies voor smartphones in `klein`. Verandert een shirt, vervang dan beide.

Let bij beelden op hoofdletters: `Foto.JPG` en `foto.jpg` zijn verschillende bestanden.
