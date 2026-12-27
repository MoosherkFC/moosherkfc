# Website Moos Herk FC

De site staat in de map `site`. Elke ochtend en elke avond haalt GitHub de uitslagen, de stand, de spelerscijfers en het palmares op bij de LZV Cup en zet de site opnieuw online.

## Online zetten (eenmalig)

1. Maak een gratis account op github.com.
2. Klik op **New repository**. Naam: `moosherkfc`. Kies **Public** en klik op **Create repository**.
3. Ga in die repository naar **Settings > Pages** en kies bij **Source** voor **GitHub Actions**.
4. Ga terug naar **Code**, klik op **uploading an existing file** en sleep de *inhoud* van deze map erin, ook de map `.github`. Klik op **Commit changes**.
5. Open **Actions**. Na een paar minuten staat er een groen vinkje. Het adres is `https://JOUWNAAM.github.io/moosherkfc/`.

Staat de map `.github` er niet bij? Klik op **Add file > Create new file**, typ als naam `.github/workflows/site.yml` en plak de inhoud van dat bestand erin.

## Zelf iets doen

- **Nu meteen bijwerken:** Actions > Site bijwerken > Run workflow.
- **Een speler altijd of nooit tonen:** pas `ALTIJD` of `NOOIT` aan bovenaan `lees.mjs`. Andere spelers verschijnen vanzelf zodra ze een wedstrijd gespeeld hebben.
- **Eigen domeinnaam:** Settings > Pages > Custom domain.

Een rood kruisje bij Actions betekent dat de cijfers niet opgehaald konden worden, bijvoorbeeld omdat de LZV Cup haar website veranderd heeft. De site toont dan de vorige cijfers.
