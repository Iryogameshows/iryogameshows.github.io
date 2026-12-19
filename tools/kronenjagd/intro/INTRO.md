# Showzeichen und Film-Intro „Brettspiel" (Prototyp)

Öffnen: `http://localhost:3000/tools/kronenjagd/intro/` (lädt `styles.css`
für `#kg-overlay`/`.ifw`, Schriften aus `vendor/fonts`, `../brett/brett-daten.js`).
Startseite zeigt das Zeichen groß und klein; „Intro abspielen" mit Ton,
„Ohne Ton" stumm. `?t=13` bzw. `zeige(13)` hält alle Animationen bei 13 s an.

## Dateien

- `zeichen.js` — Showzeichen (SVG, 80×80, `url(#goldGrad)`): Krone über drei
  Spielfeldern, das mittlere gefüllt (Kronenfeld). Einbau: Rückgabe von
  `kronenjagdZeichen()` als `case 'kj':` in `logoIconMarkup()`.
- `intro.js` — `introKronenjagdHtml(texte)` + `introKronenjagdTon(t0, A)`,
  Zeiten in einer Tabelle `KJ_ZEIT`. Muster wie Arcade/Primetime in
  `js/intro.js`: alles steht beim Einfügen im DOM, `.ifw` mit `--a/--b`,
  Zufall einmal gewürfelt und als Zahl im `style` → läuft im Spiegel
  (BAUPLAN 4.8). Kein Canvas, kein GSAP.
- `intro.css` — Block `#kgk`, kommt beim Einbau hinter die Film-Intros in
  `styles.css`. `prefers-reduced-motion`: nur die Titelkarte (`.fin`) steht.
- `shim.js` — **nur Prototyp**: Kopie von `INTRO_TON`, `introNote`,
  `escapeHtml` usw. Beim Einbau nicht übernehmen.
- `index.html` — neu in diesem Durchgang (fehlte, der Prototyp war ohne
  Seite nicht lauffähig).

## Ablauf (~22 s, Titelkarte bleibt bis Klick)

Würfel rollt („Heute Abend") 0–3,4 · Brett mit 8 hüpfenden Figuren,
Schlagzeile 1 · Münzstapel zählt auf 10, Schlagzeile 2 · Kronenfeld, Figuren
rücken an, Zoom, Schlagzeile 3 · Blitz 12,35 · Krone schlägt auf 12,75 ·
Titel aus Buchstaben-Feldern ab 13,0 · Zeile, Preis, Hinweis bis 16,5 ·
Musik bis 21,9.

## Geprüft (2026-12-19, 1280×720, Browser-Pane, Standbilder per `?t=`)

t = 2,2 (Würfel + „Heute Abend"), 5 (Brett, „Würfeln"), 8 (Münzen, „Zocken"),
11 (Kronenfeld, „Krone holen"), 12,9 (Aufschlag), 20 (Titelkarte). Keine
Konsolenfehler. Echtzeit-Start stumm und Klick zum Beenden geprüft.

## Behoben

- `index.html` angelegt; Schlagzeile mit `·` getrennt (`kjSchlaege` teilt
  nur an `· • | /`, mit Punkten stand die ganze Zeile in Einstellung 1).
- Figurenfarben aus `KJ_SPIELERFARBEN` (Reihenfolge fürs Intro umgestellt,
  damit Nachbarn sich unterscheiden).

## Offen

- Ton nicht angehört (in dieser Umgebung nicht prüfbar).
- Bei t = 11 berührt der gestrichelte Kronen-Umriss die Schlagzeile leicht.
- `reduced-motion` nur im CSS nachgesehen, nicht emuliert.
- Nicht über den echten Spiegel (`mainscreen/`) geprüft.
