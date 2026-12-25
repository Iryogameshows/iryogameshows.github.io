/* Die Dinge im Spiel: id -> [Name, Groesse im Verhaeltnis zum Modell, Drehung des Modells in Grad, Klasse].
   Klasse bestimmt nur, wie viel Schmuggeln einbringt. Merkmale: die Vorschriften greifen darauf zu. */
export const DINGE = {
  foehn: ['Föhn', .9, 0, 'mittel'], wecker: ['Wecker', 1, 0, 'klein'], gummistiefel: ['Gummistiefel', .9, 0, 'mittel'], salami: ['Salami', .92, 0, 'mittel'], gartenschlauch: ['Gartenschlauch', .84, 0, 'gross'], schlange: ['Schlange', .86, 0, 'gross'], dackel: ['Dackel', .84, 0, 'gross'], karpfen: ['Karpfen', .92, 0, 'gross'], football: ['Football', .82, 0, 'mittel'], schinken: ['Schinken', .84, 0, 'gross'], kaktus: ['Kaktus', .82, 0, 'mittel'], blockfloete: ['Blockflöte', .92, 0, 'klein'], kulturbeutel: ['Kulturbeutel', .84, 0, 'mittel'], handtuch: ['Handtuch', .86, 0, 'mittel'], schuhe: ['Paar Schuhe', .84, 0, 'mittel'],
};
export const MERKMALE = {
  lebt: 'schlange dackel karpfen igel schildkroete hummer', essbar: 'salami schinken banane melone kaese ananas karpfen hummer', metall: 'foehn wecker kochtopf kanonenkugel taschenlampe toaster', rund: 'wecker football melone kanonenkugel kaese schildkroete kochtopf', stinkt: 'salami karpfen kaese schuhe gummistiefel wischmopp', strom: 'foehn toaster taschenlampe', stachelig: 'igel kaktus ananas haarbuerste', lang: 'gartenschlauch schlange blockfloete wischmopp salami', bad: 'foehn haarbuerste kulturbeutel handtuch gebiss gummistiefel', krach: 'wecker blockfloete kochtopf dackel foehn',
};
/** Dinge mit fast gleichem Umriss: fuers Anbieten beim Packen */
export const PAARE = [['schlange', 'gartenschlauch'], ['dackel', 'gummistiefel'], ['schinken', 'football'], ['igel', 'haarbuerste'], ['schildkroete', 'kochtopf'], ['banane', 'bumerang'], ['melone', 'kanonenkugel'], ['karpfen', 'schuhe'], ['kaktus', 'ananas'], ['blockfloete', 'taschenlampe'], ['kulturbeutel', 'toaster'], ['kaese', 'wecker'], ['wischmopp', 'salami'], ['hummer', 'foehn']];
