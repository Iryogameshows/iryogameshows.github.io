// @ts-check
/* ═══ NICHT MEIN KOFFER: TEXTE ══════════════════════════════════════════════
   Vorschriften, Zollerklaerungen, Sprechtexte. Was zu einer Vorschrift gehoert, steht als
   Merkmal an den Dingen (vendor/koffer/dinge.js), nicht hier: ein neues Ding gehoert damit
   von selbst zu allen passenden Vorschriften.
   ════════════════════════════════════════════════════════════════════════ */

/** dinge: eigene Liste statt des Merkmals, im Editor angelegt.
 *  @typedef {{id:string,text:string,unter:string,an:boolean,dinge?:string[]|null}} KofVorschrift */
/** @type {KofVorschrift[]} */
const KOF_VORSCHRIFTEN = [
  { id: 'lebt', text: 'Alles, was lebt', unter: 'Auch wenn es schläft.', an: true },
  { id: 'essbar', text: 'Alles Essbare', unter: 'Auch das vom Vorjahr.', an: true },
  { id: 'metall', text: 'Alles aus Metall', unter: 'Zahnfüllungen drücken wir durch.', an: true },
  { id: 'rund', text: 'Alles Runde', unter: 'Eckig machen gilt nicht.', an: true },
  { id: 'stinkt', text: 'Alles, was stinkt', unter: 'Passagiere ausgenommen.', an: true },
  { id: 'strom', text: 'Alles mit Strom', unter: 'Auch ohne Steckdose.', an: true },
  { id: 'stachelig', text: 'Alles Stachelige', unter: 'Charakter zählt nicht.', an: true },
  { id: 'lang', text: 'Alles Lange', unter: 'Außer der Schlange. Also der hier.', an: true },
  { id: 'bad', text: 'Alles aus dem Bad', unter: 'Fliesen dürfen bleiben.', an: true },
  { id: 'krach', text: 'Alles, was Krach macht', unter: 'Kinder bitte am Schalter abgeben.', an: true },
];

/** Steht auf dem Anhaenger, wenn jemand nichts hinschreibt. Darf den Inhalt nicht verraten. */
const KOF_ERKLAERUNGEN = [
  'Nichts. Wirklich nichts. Weiterfahren.', 'Dienstkleidung, bitte nicht wecken', 'Gehört meiner Schwester', 'Nur Wäsche. Alte Wäsche. Sehr alte Wäsche.',
  'Geschenk für den Zoll', 'Bitte aufrecht lagern und nicht hinhören', 'Das bewegt sich nur wegen der Straße', 'Medizinisch notwendig', 'Requisiten für ein Krippenspiel',
  'Lag so im Hotelzimmer', 'Beim Öffnen bitte wegschauen', 'Unterlagen fürs Finanzamt', 'Ein Pullover, mehrfach', 'Kunst. Verstehen Sie eh nicht.', 'Fragen Sie meinen Anwalt',
  'Ich habe Ihnen in die Augen gesehen, das reicht', 'Handgepäck, nur größer', 'Alles selbst gebastelt', 'War im Angebot', 'Das riecht immer so', 'Reiseapotheke, extra stark',
  'Mein ganzer Stolz und zwei Socken', 'Leihgabe. Der Besitzer weiß es noch nicht.', 'Nur Luft und schlechte Entscheidungen', 'Souvenirs aus der Raststätte', 'Für einen Freund',
  'Notfallplan B bis F', 'Bitte vorsichtig, es ist nachtragend', 'Fast alles davon ist legal', 'Omas Erbe, der peinliche Teil', 'Wenn es tickt, ist es normal', 'Sportsachen, unbenutzt',
  'Steht so im Mietvertrag', 'Schlafsack, bewohnt', 'Ich packe immer im Dunkeln', 'Vier Kilo Vorfreude', 'Kein Kommentar', 'Das Gegenteil von dem, was Sie denken',
  'Nur das Nötigste, und das doppelt', 'Hat der Koffer schon so mitgebracht',
];

/** Davids Durchsagen, wie im Bauplan. Steht hier, damit Teleprompter und Tafel denselben Text haben. @type {Record<string,string>} */
const KOF_ANSAGEN = {
  film: 'Achtung, eine Durchsage.\nWillkommen am Flughafen. Bitte lassen Sie Ihr Gepäck nie unbeaufsichtigt. Vor allem nicht bei Ihren Freunden.\nUnd so geht\'s: Sie packen einen Koffer. Mit fünf Dingen.\nHeute verboten ist, was auf der Tafel steht. Einpacken dürfen Sie es trotzdem. Sie dürfen sich nur nicht erwischen lassen.\nDanach geht der Koffer durchs Röntgen, und alle anderen suchen.\nWer das Verbotene findet, tippt drauf. Wer nichts findet, winkt durch.\nKommen Sie damit durch, gibt\'s Punkte.\nAber Vorsicht: Auch ein sauberer Koffer bringt Punkte, wenn sich alle blamieren.\nUnd irgendwann packt jemand anderes etwas in Ihren Koffer. Dann viel Spaß.\nDer Dackel in Koffer vier wird gebeten, stillzuhalten.',
  runde1: 'Bitte packen Sie jetzt. Sie haben sechzig Sekunden und hoffentlich ein schlechtes Gewissen.',
  runde2: 'Neue Vorschrift. Und bitte packen Sie noch mal, aber diesmal unauffälliger.',
  fremd: 'Achtung. Ab jetzt sind unbeaufsichtigte Koffer im Umlauf. Bitte legen Sie Ihren Freunden etwas hinein.',
  fremd2: 'Und noch mal. Wer eben nichts gemerkt hat, der merkt jetzt auch nichts.',
  stand1: 'Ein kurzer Blick auf die Punkte. Der Zoll dankt für Ihre Unfähigkeit.',
  stand2: 'Zwischenstand. Wer vorne liegt, wird ab jetzt besonders gründlich kontrolliert.',
  stand3: 'Und die Punkte. Manche von Ihnen sollten wirklich lieber Bahn fahren.',
  finale: 'Letzter Aufruf für alle Passagiere. Im Finale packen Sie sechs Dinge, und jedes, das ankommt, bringt Punkte. Leider ändern sich die Vorschriften gerade. Und zwar durch Sie. Sie stimmen ab, was verboten wird, und es fliegt aus allen Koffern. Auch aus Ihrem. Also … Reden Sie miteinander. Oder lügen Sie, das geht schneller.',
  griff: 'Achtung an der Gepäckausgabe. Leider sehen jetzt alle Koffer gleich aus. Greifen Sie zu!',
  letzte: 'Eine allerletzte Vorschrift. Sie gilt für den Koffer, den Sie jetzt in der Hand haben. Pech gehabt.',
  ehrung: 'Die Siegerehrung. Bitte treten Sie hinter die gelbe Linie.',
  hl_start: 'Ach ja, und bevor Sie das Gebäude verlassen: Der Zoll hat ein paar Beweisfotos aufgehoben.',
  hl_schmuggel: 'Der beste Schmuggel des Abends. Nicht schlecht. Das lag die ganze Zeit offen da.',
  hl_blind: 'Und das hier hat irgendwie niemand gesehen. Niemand. Das hat Beine.',
  hl_alarm: 'Der peinlichste Fehlalarm. Festgenommen wurde ein Föhn.',
  hl_alarm2: 'Der peinlichste Fehlalarm. Das Ding war völlig harmlos. Im Gegensatz zu Ihnen.',
  hl_nase: 'Das war die beste Spürnase. Bewerbungen beim Zoll dann bitte schriftlich.',
  hl_unter: 'Der größte Verrat unter Freunden war das. So was legt man nicht in den Koffer. Niemandem.',
  hl_erklaerung: 'Und die schönste Zollerklärung des Abends. Geglaubt hat sie keiner.',
  ende: 'An alle Passagiere: Der Flughafen schließt jetzt. Nicht abgeholte Freunde werden versteigert.',
};
/** Aufnahme eintragen: 'vendor/stimme/kof-<key>.mp3?v=1', sie beginnt mit Sekunde 0. Leer = es bleibt still.
 *  @type {Record<string,string>} */
const KOF_STIMMEN = Object.fromEntries(Object.keys(KOF_ANSAGEN).map(k => [k, 'vendor/stimme/kof-' + k + '.mp3?v=1']));
