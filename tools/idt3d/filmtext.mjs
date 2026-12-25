/* Sprechtexte mit Zeiten: [von, bis, Text, Szene] in Sekunden ab Beginn der Aufnahme. Eine Stelle für alles:
   Untertitel am Beamer (solange es keine Aufnahme gibt), Sprechvorlage, Teleprompter. Ohne three.js, damit
   auch Node-Skripte die Datei laden können.

   Gerechnet mit 16 bis 17 Zeichen je Sekunde und 0,5 bis 0,7 s Pause zwischen den Zeilen. In den Ansagen der Jury spricht
   David je nach Satz 12 bis 20 (gemessen an vendor/stimme/). Mit 13 wäre der Film 84 s lang.

   film.mjs und ring.mjs sind auf diese Zeiten getaktet. Wer eine Zeile verschiebt, muss dort nachsehen. */
export const FILM_DAUER = 70;
export const FILM_TEXT = [
  [1.0, 1.8, 'Das ist Kai.', 'kai'],
  [2.4, 3.4, 'Das ist auch Kai.', 'kai'],
  [4.1, 6.7, 'Und einer von den beiden lügt wie gedruckt.', 'kai'],
  [7.4, 13.7, 'Willkommen bei Identitäter. Dem einzigen Spiel, in dem Identitätsdiebstahl ausdrücklich erwünscht ist.', 'diebstahl'],
  [14.4, 20.2, 'So läuft’s: Ihr kriegt jemanden aus der Runde und stellt ihm eine Frage. Am besten eine fiese.', 'frage'],
  [20.9, 26.2, 'Danach schreibt ihr zwei Antworten. Eine als ihr selbst. Und eine als jemand anderes.', 'antworten'],
  [26.8, 31.7, 'Schreibt wie euer Opfer. Denkt wie euer Opfer. Macht seine Rechtschreibfehler.', 'nachmachen'],
  [32.3, 37.8, 'Dann stehen hier zwei, und beide schwören, sie sind es. Der Zeuge muss den Echten finden.', 'zeuge'],
  [38.5, 41.5, 'Schafft er das, kriegen er und der Echte Punkte.', 'punkte'],
  [42.1, 47.8, 'Schafft er’s nicht, kassiert der Fälscher. Und ihr solltet mal über eure Freundschaft reden.', 'reingefallen'],
  [48.4, 54.6, 'Alle anderen tippen heimlich mit. Und wer verdächtig ist, macht ein Pokerface. Nein, ein besseres.', 'pokerface'],
  [55.2, 57.7, 'Am Ende fällt die Maske. Also die Wolle.', 'maske'],
  [58.2, 64.8, 'Ein paar Runden lang geht das gut. Dann kommt das Finale, und da ist keiner mehr sicher. Nicht mal vor sich selbst.', 'ausweise'],
  [65.3, 68.1, 'Handys raus. Ausweise könnt ihr stecken lassen.', 'titel'],
];
/** Ansage `ring`. Ist die Aufnahme kürzer oder länger, werden die Zeiten auf ihre Länge gestreckt. */
export const RING_DAUER = 41;
export const RING_TEXT = [
  [1.0, 2.8, 'Das Finale: der Ringtausch.', 'titel'],
  [3.4, 5.7, 'Ich hab eure Ausweise eingesammelt.', 'einsammeln'],
  [6.2, 6.8, 'Alle.', 'einsammeln'],
  [7.4, 9.3, 'Und falsch wieder ausgeteilt.', 'austeilen'],
  [9.9, 12.7, 'Auf eurem Handy steht, wer ihr jetzt seid.', 'handy'],
  [13.2, 16.8, 'Redet mit keinem darüber, auch nicht mit euch selbst.', 'still'],
  [17.3, 23.1, 'Alle kriegen dieselbe Frage, und jeder antwortet als der, der auf seinem Ausweis steht.', 'frage'],
  [23.6, 26.3, 'Danach sucht ihr nicht mehr den Echten.', 'echter'],
  [26.8, 28.9, 'Den gibt’s vielleicht gar nicht.', 'echter'],
  [29.5, 32.1, 'Ihr müsst rausfinden, wer in wem steckt.', 'faden'],
  [32.7, 33.4, 'Bei allen.', 'faden'],
  [33.9, 36.8, 'Für jeden, den ihr enttarnt, gibt’s Punkte.', 'punkte'],
  [37.3, 40.3, 'Und für jeden, der auf euch reinfällt, auch.', 'punkte'],
];
/** Ohne Aufnahme läuft dieselbe Szene schneller, dazu diese Tafeln (Zeiten schon in Szenensekunden). */
export const RING_OHNE = 24;
export const RING_TAFELN = [
  [.6, 5.6, 'Alle Ausweise werden eingesammelt und falsch wieder ausgeteilt.'],
  [5.7, 9.9, 'Auf deinem Handy steht, wer du jetzt bist. Verrate es keinem!'],
  [10.0, 13.8, 'Alle bekommen dieselbe Frage. Antworte wie die Person auf deinem Ausweis.'],
  [13.9, 19.6, 'Danach sucht ihr heraus, wer in wem steckt. Bei allen.'],
  [19.7, 24, 'Punkte gibt es für jeden, den ihr enttarnt, und für jeden, der auf euch hereinfällt.'],
];
