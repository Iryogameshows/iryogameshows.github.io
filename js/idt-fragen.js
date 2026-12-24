// @ts-check
/* ═══ IDENTITAETER: FRAGEVORSCHLAEGE UND PFLICHTWOERTER ═════════════════════
   Jeder Zeuge bekommt drei davon zum Antippen, eigene Fragen sind besser. Was hier
   hereinkommt, muss drei Dinge koennen:
   - Es redet einen Freund an („du") und passt auf jeden am Tisch.
   - Die ehrliche Antwort verraet Charakter, die gefaelschte ist trotzdem machbar.
     Reines Wissen („Wo bist du geboren?") waere mit einem Blick in den Ausweis erledigt.
   - Eine Zahl allein genuegt nie als Antwort: „drei" laesst sich nicht nachmachen.
   Nichts Sexuelles, nichts, was jemanden am Tisch blossstellt.
   Geprueft (Anzahl, Laenge, Dopplungen) von tools/shots/idt.js.
   ════════════════════════════════════════════════════════════════════════ */

const IDT_FRAGEN = [
  // Marotten
  'Welche Marotte an dir würdest du vor Gericht abstreiten?',
  'Was machst du heimlich, sobald alle anderen aus dem Haus sind?',
  'Wobei hältst du dich für ein Genie, und alle anderen verdrehen die Augen?',
  'Welchen Satz sagst du so oft, dass man ihn auf deinen Grabstein drucken könnte?',
  'Was hast du viel zu lange für völlig normal gehalten?',
  'Was liegt seit Monaten bei dir herum, und du steigst einfach drüber?',
  'Welche Kleinigkeit bringt dich von null auf hundertachtzig?',
  'Was tust du, wenn du dich in der Straße geirrt hast und umdrehen musst?',
  'Wie klingst du, wenn du dir den kleinen Zeh stößt? Schreib es genau so auf.',
  'Was kontrollierst du dreimal, obwohl du genau weißt, dass es stimmt?',
  'Welche völlig bescheuerte Regel gilt bei dir zu Hause?',
  'Womit redest du, obwohl es keine Ohren hat?',

  // Morgens, nachts, zwischendurch
  'Was ist dein allererster Gedanke, wenn der Wecker klingelt?',
  'Beschreib deinen Zustand vor dem ersten Kaffee in einem Satz.',
  'Woran denkst du nachts um drei, statt zu schlafen?',
  'Welche Ausrede benutzt du, wenn du verschlafen hast?',
  'Wie sieht ein perfekter Sonntag aus, an dem du absolut nichts erreichst?',
  'Was machst du als Erstes, wenn du nach einem miesen Tag nach Hause kommst?',
  'Du hast plötzlich einen freien Tag. Was nimmst du dir vor, und was passiert wirklich?',

  // Essen
  'Was isst du im Stehen am Kühlschrank, wenn keiner zusieht?',
  'Welches Gericht verteidigst du, obwohl alle anderen es widerlich finden?',
  'Was kochst du, wenn du jemanden beeindrucken willst, und was geht dabei schief?',
  'Welche Pizza ist ein Verbrechen, und warum?',
  'Jemand klaut dir eine Pommes vom Teller. Was passiert jetzt?',
  'Womit hast du deine Küche einmal fast abgefackelt?',
  'Was bestellst du, wenn der Kellner schon genervt am Tisch steht?',
  'Was war das Schlimmste, das du aus Höflichkeit aufgegessen hast?',
  'Welches Lebensmittel wärst du, und wer würde dich trotzdem liegen lassen?',
  'Es ist nur noch ein Stück Kuchen da. Wie sicherst du es dir?',

  // Peinlich
  'Welche Peinlichkeit spielt dein Kopf dir vor dem Einschlafen immer noch vor?',
  'Wen hast du schon einmal aus Versehen Mama genannt, und wie ging es weiter?',
  'Welche Nachricht hast du an die völlig falsche Person geschickt?',
  'Was hast du mit vierzehn unfassbar cool gefunden?',
  'Welches Foto von dir darf niemals an die Öffentlichkeit?',
  'Wofür hast du dich zuletzt entschuldigt, ohne es ernst zu meinen?',
  'Bei welchem Lied tust du nur so, als würdest du den Text kennen?',
  'Du winkst jemandem zurück, der gar nicht dich meinte. Wie rettest du dich?',
  'Was war der schlimmste Haarschnitt deines Lebens, und wer war schuld?',
  'Was hast du kaputt gemacht und nie zugegeben? Hier wäre die Gelegenheit.',

  // Freunde
  'Womit nervst du deine Freunde, ohne es jemals abzustellen?',
  'Wie merkt man, dass du betrunken bist, bevor du es selbst merkst?',
  'Welche Geschichte erzählst du auf jeder Party, ob man will oder nicht?',
  'Wofür würden dich deine Freunde nachts um vier anrufen, und wofür auf keinen Fall?',
  'Was schreibst du in die Gruppe, wenn du auf keinen Fall mitkommen willst?',
  'Dein bester Freund kocht, und es schmeckt furchtbar. Was sagst du?',
  'Wie verabschiedest du dich von einer Party: Rundgang, Drama oder einfach weg?',
  'Welche Aufgabe gibt man dir beim Umzug, damit du keinen Schaden anrichtest?',
  'Was dürfen deine Freunde deinen Eltern niemals erzählen?',
  'Wer schuldet dir noch etwas, und wie schlecht hast du das verkraftet?',
  'Welche Rolle hast du im Urlaub: Planer, Fahrer, Meckerer oder Handgepäck?',

  // Verbrechen und Notlagen
  'Wir haben eine Bank überfallen. Was war deine Aufgabe, und warum sitzen wir jetzt?',
  'Die Polizei klingelt. Woran denkst du zuerst?',
  'Womit würdest du dich bei einem Verhör sofort verraten?',
  'Du musst für ein Jahr untertauchen. Wohin, und woran fliegst du auf?',
  'Wir sind auf einer einsamen Insel gestrandet. Wie machst du dich unbeliebt?',
  'Was nimmst du bei einem Zombie-Angriff als Waffe aus deiner Wohnung mit?',
  'Du findest einen Koffer voller Geld. Was tust du in den ersten zehn Minuten?',
  'Du hast eine Leiche im Kofferraum. Wen rufst du an, und wie fängst du das Gespräch an?',
  'Wofür kämst du ins Gefängnis, wenn man dir endlich auf die Schliche käme?',
  'Du steckst mit deinem Chef im Aufzug fest. Was ist dein erster Satz?',
  'Ein Einbrecher steht in deiner Küche. Was sagst du zu ihm?',
  'Wie würdest du als Geist deine eigene Wohnung heimsuchen?',

  // Geld und Einkauf
  'Was war dein dümmster Kauf, den du bis heute verteidigst?',
  'Wofür gibst du ohne Nachdenken Geld aus, und wo wirst du plötzlich geizig?',
  'Du gewinnst im Lotto. Wer erfährt es als Letzter, und warum?',
  'Was steht seit Jahren originalverpackt bei dir im Schrank?',
  'Was hast du bestellt, das völlig anders ankam als auf dem Bild?',
  'Was würdest du nicht einmal für eine Million verkaufen?',
  'Du gehst nur schnell Milch kaufen. Womit kommst du zurück?',

  // Arbeit und Schule
  'Was stand sinngemäß in jedem deiner Schulzeugnisse?',
  'Mit welcher Ausrede bist du in der Schule tatsächlich durchgekommen?',
  'Welchen Beruf könntest du keine zwei Stunden aushalten, und wie endet es?',
  'Was machst du, wenn im Meeting plötzlich dein Name fällt?',
  'Was würdest du als Kanzler am ersten Tag verbieten?',
  'Wie klingt deine Kündigung, wenn du ausnahmsweise ehrlich bist?',
  'Welchen Kurs an der Volkshochschule könntest ausgerechnet du leiten?',
  'Was ist dein größtes Talent, das wirklich niemand braucht?',

  // Technik und Verkehr
  'Was schreist du anderen Autofahrern hinterher?',
  'Wie reagierst du, wenn der Drucker nicht druckt?',
  'Was ist der peinlichste Suchverlauf, den du noch zugeben würdest?',
  'Was sagt dein Navi über dich, wenn du nicht dabei bist?',
  'Der Akku ist bei einem Prozent. Wofür benutzt du es?',
  'Jemand spricht dir eine Sprachnachricht von acht Minuten drauf. Was tust du?',
  'Was tust du im Zug, wenn jemand auf deinem reservierten Platz sitzt?',

  // Du in anderer Gestalt
  'Welches Tier steckt in dir, und woran merkt man es am Buffet?',
  'Wie hieße der Film über dein Leben, und warum läuft er nur nachts?',
  'Welchen Superhelden-Namen hättest du, und was wäre deine nutzlose Superkraft?',
  'Was stünde in deiner Bewertung, wenn man dich mit Sternen bewerten könnte?',
  'Welcher Warnhinweis müsste auf dir kleben?',
  'Du wirst als Möbelstück wiedergeboren. Als welches, und wer sitzt auf dir?',
  'Welches Museum würde man über dich bauen, und was gäbe es im Souvenirladen?',
  'Wie heißt der Cocktail, der nach dir benannt ist, und was ist drin?',
  'Wie lautet die Überschrift, wenn du morgen in der Zeitung stehst?',
  'Welche Figur wärst du im Märchen, und woran scheitert der Prinz?',
  'Du bist eine Durchsage am Bahnhof. Was sagst du?',

  // Haltung
  'Bei welchem Thema fängst du an zu predigen, sobald jemand es anspricht?',
  'Was finden alle toll und du kein bisschen?',
  'Welche Meinung hast du, mit der du jeden Grillabend sprengst?',
  'Wovor hast du Angst, obwohl es dir nachweislich nichts tun kann?',
  'Worauf bist du stolz, obwohl es wirklich niemanden interessiert?',
  'Welchen Streit führst du seit Jahren und wirst ihn nie gewinnen?',
  'Was würdest du deinem jüngeren Ich ins Gesicht brüllen?',
  'Welchen Rat gibst du ständig und hältst dich selbst nie daran?',
  'Womit kann man dich in zehn Sekunden glücklich machen?',
  'Was ist das Netteste, das du je getan hast, ohne damit anzugeben? Bis jetzt.',

  // Familie, Dates, Feste
  'Was behauptet deine Mutter über dich, das leider stimmt?',
  'Welches Geschenk hast du mit größter Schauspielkunst entgegengenommen?',
  'Woran merkt man beim Familienessen, dass du gleich gehst?',
  'Was erzählst du beim ersten Treffen, damit garantiert kein zweites kommt?',
  'Mit welchem Spruch bist du bei jemandem grandios abgeblitzt?',
  'Welche Rede hältst du auf der Hochzeit deines besten Freundes nach dem fünften Bier?',
  'Was wünschst du dir jedes Jahr und bekommst stattdessen Socken?',
  'Was machst du an Silvester wirklich um Mitternacht?',

  // Koerper, Sport, Gesundheit
  'Wie benimmst du dich, wenn du Schnupfen hast?',
  'Mit welcher Begründung lässt du heute den Sport ausfallen?',
  'In welcher Sportart würdest du bei Olympia am lustigsten verlieren?',
  'Wie siehst du beim Tanzen aus, nach Aussage von Zeugen?',
  'Was erzählst du dem Zahnarzt, wenn er nach Zahnseide fragt?',
  'Du musst einen Marathon laufen. Wo findet man dich nach zehn Minuten?',

  // Kopfkino
  'Du darfst einen Tag lang unsichtbar sein. Was stellst du an?',
  'Du triffst dich selbst auf der Straße. Was stört dich sofort?',
  'Welche Frage hoffst du heute Abend nicht gestellt zu bekommen?',
  'Ein Außerirdischer nimmt dich mit. Wann bringt er dich zurück, und warum?',
  'Was wäre dein letztes Wort, wenn du ganz ehrlich bist?',
  'Du darfst ein Gesetz erfinden, das nur für diese Runde hier gilt. Welches?',
  'Was würde dein Kühlschrank über dich aussagen, wenn er vor Gericht müsste?',
  'Dein Haustier kann plötzlich reden. Was verrät es als Erstes?',
  'Du bekommst eine eigene Talkshow. Wen lädst du nie wieder ein?',
  'Welche Lüge über dich würdest du sofort in deinen Lebenslauf schreiben?',
];

/** Alle bauen dasselbe Wort ein. Gut ist, was sich sperrt: ein Ding, das in keinen
 *  ernsten Satz passt. Verworfen: Adjektive und alles, was ohne Mueh verschwindet. */
const IDT_WOERTER = [
  'Gurkenwasser', 'Leberwurst', 'Bademantel', 'Hüpfburg', 'Laubbläser', 'Fußpilz', 'Eierlikör', 'Kreisverkehr', 'Schrankwand', 'Zahnzusatzversicherung',
  'Kartoffelsalat', 'Warzenschwein', 'Klobürste', 'Blockflöte', 'Autobahnraststätte', 'Gartenzwerg', 'Rollkragen', 'Tupperdose', 'Mettigel', 'Bausparvertrag',
  'Nasenhaar', 'Schlauchboot', 'Heizdecke', 'Wackeldackel', 'Käsefüße', 'Tiefgarage', 'Akkuschrauber', 'Butterfahrt', 'Schnabeltier', 'Fensterkitt',
  'Rosenkohl', 'Duschvorhang', 'Pfandflasche', 'Hausmeister', 'Zwiebelmett', 'Kegelverein', 'Einhorn', 'Steuerberater', 'Gummistiefel', 'Pantoffel',
  'Regentonne', 'Sauerkraut', 'Trompete', 'Wurstwasser', 'Dachgepäckträger', 'Seniorenteller', 'Panflöte', 'Unterhemd', 'Kaffeefahrt', 'Biomüll',
  'Luftmatratze', 'Maulwurf', 'Handtuchhalter', 'Bratensoße', 'Parkscheibe', 'Murmeltier', 'Zeltplatz', 'Toastbrot', 'Schwimmflügel', 'Weihbischof',
  'Knoblauchpresse', 'Rasensprenger', 'Dinkelkeks', 'Thermounterwäsche', 'Salzstange', 'Faxgerät', 'Bierdeckel', 'Kuckucksuhr', 'Ohrenschmalz', 'Hallenbad',
];
