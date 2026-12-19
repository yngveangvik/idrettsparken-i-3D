# Idrettsparken på Orkanger

Interaktiv 3D-modell. Åpne index.html i en moderne nettleser. Modellen og grafikken ligger i pakken. Siden kan kjøres uten installasjon, byggetrinn, API-nøkler eller eksterne bibliotek.

## GitHub Pages

1. Pakk ut ZIP-filen. Opprett et tomt GitHub-repo eller åpne det repoet du vil bruke.
2. Velg **Add file → Upload files** eller lenken **uploading an existing file** i et nytt repo.
3. Last opp de utpakkede filene. Kontroller at index.html, park.js, style.css og oif.svg ligger sammen i roten. Velg **Commit changes**.
4. Gå til **Settings → Pages**. Under **Build and deployment** velger du **Deploy from a branch**, deretter **main** og **/(root)**. Velg **Save**.
5. Når publiseringen er ferdig, finner du nettadressen på samme side under **Visit site**.

[GitHubs veiledning](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Navigasjon

- Velg et stedsnavn i modellen eller søk i **Finn sted**. Bruk **Oversikt** for å komme tilbake.
- **Flytt** lar deg dra kartet direkte. Dobbelttrykk på et sted for å komme nærmere. Velg **Se rundt** for å snu deg, bruk styrespaken for å flytte deg og pilene for å endre høyden. På tastatur bruker du WASD og E/Q etter å ha klikket i modellen. Hold Shift for høyere fart.
- **Drei** roterer rundt et punkt. Dra med to fingre eller høyre museknapp for å flytte utsnittet.
- **Øyehøyde** fra startutsnittet tar deg til løpebanen. Fra andre vinkler senkes kameraet mot terrenget. Det er ingen kollisjonssperrer.
- **Last ned** lager PNG, GLB eller USDZ direkte i nettleseren.

## Innhold

Geometri, høyder, terreng og avstander er tilnærminger basert på fotografier og kart. Modellen er ikke egnet til oppmåling. WebGL 2 brukes når tilgjengelig. Reservevisningen benytter Canvas 2D.

Logoen tilhører Orkanger Idrettsforening. [Original SVG](https://www.orkanger-if.no/themes/oif/images/oif-logo.svg) er tilpasset for skalering med viewBox. Fargene er hentet fra [OIFs stilark](https://www.orkanger-if.no/themes/oif/css/app.css). Marineblå #001A36, blå #005697, gul #FFC900.
