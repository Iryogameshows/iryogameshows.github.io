/* Sprechtext zur Finalerklaerung (Phase „finale"): [von, bis, Text] in Sekunden. Daraus kommen Untertitel und
   Teleprompter. Wer eine Zeile verschiebt, muss p_finale in finale.mjs mitziehen. Die kurzen Ansagen vor
   Runde 1 bis 3 stehen in js/jury.js (JURY_ANSAGEN). */
export const FINALE_DAUER = 28;
export const FINALE_TEXT = [
  [1.0, 2.9, 'Runde vier, das Finale.'],
  [3.7, 5.7, 'Ihr kennt jetzt alle drei Regeln.'],
  [6.4, 7.4, 'Ist schön für euch.'],
  [8.2, 10.4, 'Die Jury hat sie nämlich gerade geändert.'],
  [11.4, 13.0, 'Nur ein kleines bisschen, aber es ist passiert.'],
  [13.8, 17.2, 'Auf dem Handy seht ihr je vier Möglichkeiten. Eine davon stimmt.'],
  [18.0, 20.8, 'Ihr habt zwei Sätze. Der erste ist zum Tasten.'],
  [21.5, 23.0, 'Der zweite zählt doppelt.'],
  [24.2, 26.4, 'Und viel Glück, ihr werdet es brauchen.'],
];
