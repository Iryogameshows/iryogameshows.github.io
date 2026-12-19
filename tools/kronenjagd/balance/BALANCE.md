# KRONENJAGD — Balancing

Stand 2026-12-19. Grundlage: `sim.js` (ohne Abhängigkeiten, Seed 20261219),
abgeglichen mit `regeln/REGELN.md` (Abschnitte 2, 3, 4.2, 4.4, 6.1),
`items/items.json` und `brett/brett-daten.js`. Alle Zahlen hier sind
**Simulation, kein Spieltest** — das Verhalten echter Spieler (Pakte,
Geschenke, Rache-Abstimmungen) kennt die Simulation nicht.

## Empfohlene Werte

| Stellschraube | Empfehlung | Stand REGELN/Brett | Warum |
|---|---|---|---|
| Runden, 6 Spieler | **10** (Kurz 8, Lang 12) | 12 | 10 R. ≈ 71 min (REGELN-Zeit) bis ≈ 94 min (vorsichtiges Zeitmodell) |
| Runden, 8 Spieler | **8** (Kurz 7, Lang 10) | 10 | 8 R. ≈ 67 min bzw. ≈ 88 min; 10 R. wären 78–108 min |
| Kronenpreis | **12** | 10 | Preis ändert kaum, wie viele Kronen gekauft werden (s. u.), 12 bremst nur den Münzberg |
| gleichzeitige Kronenfelder | **3 bei 3–6 Sp., 4 bei 7–8 Sp.** (+1 im Finale) | 1 (+1 im Finale) | der eigentliche Hebel, siehe Tabelle 1 |
| Würfel | W6 lassen | W6 | W8 halbiert die Spieler ohne Krone noch einmal (Option, s. u.) |
| Startmünzen | 10 | 10 | — |
| Münzfeld / Pechfeld | **+3 / −3** | +3 / −3 | — |
| Start überqueren | **+3** | REGELN +5, Brett +3 | Brettwert übernehmen; +5 bringt nur Inflation (Ø Endstand 43,3 statt 41,7) |
| Minispiel Platz 1–5 | **6 / 4 / 3 / 2 / 1**, Rest 0 | 8 / 5 / 3 / 2 / 1 | gleiche Kronen, Ø Endstand 37 statt 43 Münzen; im Finale ×2 bleibt |
| Duell-Einsatz / Abstimmungsverlust | 5 / 5 | 5 / 5 | nicht verändert |
| Ladenpreise | wie `items.json` (3–12) | — | Dieb/Langfinger 5 Münzen, Kronengutschein −4 passt zu Preis 12 |
| Bonuskronen | 3 | 3 | macht in ~24 % der Partien den Sieger noch um — gewollte Spannung |
| Kronenraub (Laden) | **nicht** einführen | — | der alte Vorschlag in `ergebnis.md` (Raub für 30) widerspricht `items.json`: „kein Gegenstand stiehlt Kronen“ |

## Tabelle 1 — Kronenfelder × Preis (REGELN-Stand, 3000 Partien je Zeile)

Spalten: Kronen je Partie (gekauft + Bonus) · Sieger-Kronen · Partien, in
denen mindestens ein Spieler 0 Kronen hat · Ø Münzen am Ende.

| Konfiguration | 6 Sp., 10 R. | 8 Sp., 9 R. |
|---|---|---|
| 1 Feld, Preis 10 (REGELN) | 8,0 (4,6+3,5) · 3,4 · 91 % · 55 | 8,5 (5,0+3,5) · 3,2 · 98 % · 45 |
| 1 Feld, Preis 15 | 7,8 · 3,3 · 92 % · 53 | 8,1 · 3,0 · 99 % · 43 |
| 2 Felder, Preis 12 | 10,8 · 4,2 · 78 % · 49 | 11,2 · 3,8 · 93 % · 40 |
| 3 Felder, Preis 10 | 14,1 · 5,1 · 57 % · 46 | 14,7 · 4,6 · 82 % · 37 |
| **3 Felder, Preis 12** | **13,7 · 4,9 · 55 % · 43** | 14,1 · 4,4 · 82 % · 36 |
| 3 Felder, Preis 15 | 12,8 · 4,6 · 60 % · 41 | 13,1 · 4,1 · 84 % · 34 |
| **4 Felder, Preis 12** | — | **16,9 · 4,8 · 66 % · 32** |

Kernbefund: Mit **einem** Kronenfeld werden in 10 Runden nur ~4,6 Kronen
**gekauft** — weniger als eine pro Spieler. Die Münzen stapeln sich (Ø 55 am
Ende), der Preis ist also gar nicht die Bremse, sondern dass das Feld selten
erreichbar ist. Bonuskronen machen dann fast die Hälfte aller Kronen aus.

## Tabelle 2 — Empfohlene Konfiguration im Detail (4000 Partien)

| | 6 Sp., 10 R., 3 Felder | 8 Sp., 8 R., 4 Felder | zum Vergleich REGELN 6/10 · 8/8 |
|---|---|---|---|
| Kronen je Partie | 13,6 (10,2+3,5) | 14,7 (11,2+3,5) | 7,9 · 7,8 |
| Anteil Spieler mit 0 Kronen | 13 % | 17 % | 32 % · 42 % |
| Ø Abstand Platz 1–2 | 1,7 Kronen | 1,4 Kronen | 1,3 · 1,1 |
| Finale-Führer gewinnt | 60 % | 48 % | 54 % · 43 % |
| verdient je Runde und Spieler | 7,3 Münzen | 6,5 Münzen | 7,3 · 6,6 |
| Dauer (REGELN-Zeitmodell) | 70,7 min (5,5/Runde) | 67,4 min (6,4/Runde) | |
| Dauer (vorsichtiges Modell) | 94 min (8,4/Runde) | 88 min (9,8/Runde) | |

**Option W8** (Würfel 1–8): 6/10 → 5 % ohne Krone, 8/8 → 7 %; Spiel läuft
gut 1 min länger. Nur nehmen, wenn sich im Spieltest zu viele „Nullen“
zeigen — der Doppelwürfel (2–12) wird dann schwächer.

## Zeit — die größte Unsicherheit

Zwei Modelle, beide ungemessen:

- **REGELN-Modell** (aus REGELN 3): Rat+Wurf 35 s, Figurzug 18 s inkl. Feld,
  Duell 30 s, Abstimmung 35 s, Laden/Ereignis blockieren nicht, Minispiel
  1:40, Rundenende 30 s, fest 16 min (Lobby, Anleitung, Bonus, Siegerehrung).
- **Vorsichtiges Modell** (alter `sim.js`-Standard): Figurzug 25 s, Minispiel
  3:30, Duell 40 s, Abstimmung 45 s, Laden 25 s, Ereignis 15 s, fest 10 min.

Die Wahrheit liegt vermutlich dazwischen. Daher **6 Sp. 10 / 8 Sp. 8
Runden** als Vorschlag, und die in REGELN 3 vorgesehene **Ende-Prognose im
GM-Panel mit „Runde streichen / anhängen“** ist Pflicht, nicht Kür. Erste
echte Partie mit Stoppuhr messen und die Tabelle in REGELN 3 nachziehen.

## Was `sim.js` abbildet und was nicht

- **Neu 2026-12-19:** Voreinstellung `--regeln 1` (Brett-Feldverteilung 12/5/6/4/2/3,
  Start +5, W6, Preis 10, 1 Feld +1 im Finale, Finale ×2 nur Minispiel,
  Minispiel 8/5/3/2/1, 3 Bonuskronen, Ladenpreise aus `items.json`,
  REGELN-Zeitmodell). Neue Parameter `startBonus`, `finaleFelder`,
  `finaleKronenfelder`. Alte Läufe (`node sim.js` ohne Argumente) bleiben
  unverändert reproduzierbar (`ergebnis.md`).
- **Nicht** abgebildet: Pakte, Geschenke, Hofrat-Erlasse, Raubfelder im
  Finale, Kronenduell, Kronenauktion, Schleichweg, Geheimaufträge, die
  19 Gegenstände aus `items.json` (nur 4 Stellvertreter: Doppelwürfel, Dieb,
  Schild, Tausch). Bonuskategorien: Minispiel, Pech, Felder als
  Stellvertreter für die 3 aus 6 gezogenen.
- `ergebnis.md` ist der Lauf der Vorgänger-Session mit den BRIEF-/EMPF-Werten
  (W10, Kronenraub 30). Die EMPF-Spalte dort ist durch diese Datei
  überholt.

Gesamtpaket (alle Empfehlungen zusammen, 4000 Partien): 6 Sp./10 R. →
13,2 Kronen (9,8+3,5), 13 % ohne Krone, Ø Endstand 36 Münzen, 70,7 min;
8 Sp./8 R. → 14,4 Kronen (10,8+3,6), 17 % ohne Krone, Ø 26 Münzen, 67,4 min.

Nachrechnen:

```bash
node sim.js --regeln 1 --spieler 6 --runden 10 --kronenfelder 3 --kronenpreis 12 --startBonus 3 --minispiel 6,4,3,2,1
node sim.js --regeln 1 --spieler 8 --runden 8  --kronenfelder 4 --kronenpreis 12 --startBonus 3 --minispiel 6,4,3,2,1
```

## Folgen für die anderen Bereiche

- **Brett:** `KJ_BRETT.kronenfeld` kennt nur **ein** Feld (`erstesFeld`).
  Für 3–4 gleichzeitige Felder braucht es eine Liste (`aktiv: [...]`) und
  `mindestAbstand` auch zwischen den Feldern (Simulation: ≥ 4). Das Brett
  zeichnet `kj-krone` schon je Feld — die CSS trägt mehrere.
- **REGELN 3:** Rundentabelle auf 6 Sp. 10 / 8 Sp. 8 (Standard) umstellen,
  Kronenpreis 12, Start +3, Minispiel 6/4/3/2/1.
- **items.json:** `kronenPreisStandard` 10 → 12.
