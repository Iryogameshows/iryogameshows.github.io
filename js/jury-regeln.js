// @ts-check
/* Die geheimen Regeln von "Die Jury spinnt" (js/jury.js). Eigene Datei, weil es hundert sind.

   Neue Regel: Objekt mit id, gruppe ('laenge', 'buchstabe', 'inhalt', 'form'), kurz (steht als Antwort auf dem
   Handy), lang (steht bei der Entlarvung auf der Leinwand und nennt die Schwelle), note(text) → 0 bis 3. Dazu eine
   Zeile in tools/shots/juryregeln.js mit einem Text fuer 3 und einem fuer 0 Punkte.
   wie:[ids] nennt Regeln, die fast dasselbe werten: sie stehen beim Entlarven nie zusammen zur Auswahl. */

/* ── Die geheimen Regeln ───────────────────────────────────────────────────
   Jede gibt 0 bis 3. Eine Jury bekommt nie zwei Regeln aus derselben Gruppe
   ("kurz" und "lang" schloessen sich aus). Laenge und Buchstaben geben bei
   jedem Text eine abgestufte Note - an ihnen kommt man voran; die dritte
   Puppe aus Inhalt oder Form ist die harte Nuss (juryNeueBesetzung). */

/** @param {string} t @returns {string[]} */
function juryWoerter(t){ return String(t).match(/[A-Za-zÄÖÜäöüßéèàç0-9]+(?:[-'’][A-Za-zÄÖÜäöüß0-9]+)*/g) || []; }
/** Anzahl → Note: ab `drei` gibt es 3, ab `zwei` 2, ab `eins` 1.
 *  @param {number} n @param {number} eins @param {number} zwei @param {number} drei */
function juryStufe(n, eins, zwei, drei){ return n >= drei ? 3 : n >= zwei ? 2 : n >= eins ? 1 : 0; }
/** Weniger ist besser. @param {number} n @param {number} drei @param {number} zwei @param {number} eins */
function juryWenig(n, drei, zwei, eins){ return n <= drei ? 3 : n <= zwei ? 2 : n <= eins ? 1 : 0; }

/** Fuer seltene Zutaten (Tiere, Zahlen, Kommas): schon die erste bringt 2.
 *  Mit 1/2/3 gab es in 20 Beispieltexten zu 80-95 % null Punkte - Runde 1
 *  verriet dann nichts. @param {number} n */
function juryFund(n){ return n >= 2 ? 3 : n ? 2 : 0; }

/** Wie viele Woerter gehoeren zum Thema? Kurze Stichwoerter muessen das ganze
 *  Wort sein (samt Beugung), sonst steckte "Ei" in "mein" und "Hunde" in
 *  "hundert". Ab sechs Buchstaben duerfen sie irgendwo im Wort stehen.
 *  Vorsatz `*`: trotz Kuerze ueberall ("Nudelsalat"). Vorsatz `=`: nur genau
 *  so ("Reis", nicht "Reise"; "Wein", nicht "weinen").
 *  @param {string} t @param {string} liste */
function juryTreffer(t, liste){
  const st = liste.split(' ');
  return juryWoerter(t.toLowerCase()).filter(w => st.some(s =>
    s[0] === '=' ? w === s.slice(1) : s[0] === '*' ? w.includes(s.slice(1)) : s.length >= 6 ? w.includes(s) : (w === s || (w.startsWith(s) && /^(e|n|en|s|es|er|chen)$/.test(w.slice(s.length)))))).length;
}
const JURY_ESSEN = '*brot brötchen *käse *wurst *pizza pasta *nudel nudeln *salat *suppe döner pommes burger =ei eier kuchen *torte keks kekse schoko schokolade eis apfel äpfel banane tomate tomaten gurke kartoffel kartoffeln zwiebel knoblauch =reis fisch *fleisch schnitzel bratwurst currywurst senf ketchup mayo butter milch bier =wein kaffee tee saft wasser honig marmelade nutella pudding joghurt müsli erbse erbsen bohne bohnen möhre karotte spinat pilz pilze speck schinken steak gulasch knödel spätzle brezel waffel pfannkuchen zucker salz pfeffer öl essig obst gemüse frühstück mittagessen abendessen essen snack chips lakritz bonbon gummibärchen hähnchen nugget nuggets mehl sahne cola limo limonade leberkäse sauerkraut melone ananas zitrone orange erdbeere kirsche traube nuss nüsse';
const JURY_TIERE = 'hund hunde katze katzen kater maus mäuse ratte pferd kuh kühe schwein schweine schaf schafe ziege huhn hühner hahn ente enten gans gänse taube tauben vogel vögel adler eule papagei fisch hai wal delfin krake qualle krebs schnecke wurm würmer spinne ameise biene wespe =fliege mücke käfer raupe schmetterling frosch frösche kröte schlange krokodil dino dinosaurier schildkröte löwe tiger bär bären wolf wölfe fuchs füchse hase hasen igel dachs affe affen gorilla elefant giraffe zebra nashorn nilpferd kamel lama alpaka esel panda koala känguru pinguin robbe eisbär hamster meerschweinchen einhorn drache tier tiere dackel mops pudel elch hirsch reh wildschwein flamingo';
const JURY_FAMILIE = 'oma opa mama papa mutter vater mutti vati bruder brüder schwester geschwister onkel tante cousin cousine neffe nichte sohn söhne tochter töchter kind kinder baby enkel schwager schwägerin schwiegermutter schwiegervater großmutter großvater eltern ehemann ehefrau mann frau zwilling zwillinge familie uroma stiefvater';
const JURY_KOERPER = 'kopf haar haare auge augen nase ohr ohren mund zahn zähne zunge hals nacken schulter arm arme hand hände finger daumen bauch rücken po popo hintern arsch bein beine knie fuß füße zeh zehen herz leber niere lunge magen darm blut haut knochen gesicht stirn kinn bart brust ellenbogen hüfte gehirn hirn achsel wade popel muskel';
const JURY_HOEFLICH = 'bitte danke dankeschön sorry entschuldigung entschuldige verzeihung verzeih leider gern gerne herzlich herzlichen liebe lieber lieb grüße hallo tschüss pardon freundlich geehrte geehrter geehrtes mahlzeit gesundheit prost willkommen tschuldigung höflich hochachtungsvoll moin servus gnädige gnädiger';
const JURY_ZAHLEN = 'null zwei drei vier fünf sechs sieben =acht neun zehn elf zwölf dreizehn zwanzig dreißig vierzig fünfzig hundert tausend million millionen milliarde milliarden dutzend erste zweite dritte einmal zweimal dreimal halb hälfte doppelt';

/** @type {JuryRegel[]} */
const JURY_REGELN = [
  // Länge
  { id:'kurz', gruppe:'laenge', kurz:'Will es kurz', lang:'Je kürzer, desto besser. Bis vier Wörter gibt es alles.',
    note: t => juryWenig(juryWoerter(t).length, 4, 7, 10) },
  { id:'lang', gruppe:'laenge', kurz:'Liebt Gelaber', lang:'Je länger, desto besser. Ab 13 Wörtern gibt es alles.',
    note: t => juryStufe(juryWoerter(t).length, 6, 9, 13) },
  { id:'sieben', gruppe:'laenge', kurz:'Will genau sieben Wörter', lang:'Genau sieben Wörter. Jedes Wort daneben kostet einen Punkt.',
    note: t => Math.max(0, 3 - Math.abs(juryWoerter(t).length - 7)) },
  { id:'langwort', gruppe:'laenge', kurz:'Liebt ellenlange Wörter', lang:'Nur das längste Wort zählt. Ab 15 Buchstaben gibt es alles.',
    note: t => juryStufe(Math.max(0, ...juryWoerter(t).map(w => w.length)), 8, 11, 15) },
  // Buchstaben
  { id:'ohneE', gruppe:'buchstabe', kurz:'Hasst den Buchstaben E', lang:'Je weniger E, desto besser. Ganz ohne gibt es alles.',
    note: t => juryWenig((t.match(/[eéè]/gi) || []).length, 0, 2, 5) },
  { id:'liebtK', gruppe:'buchstabe', kurz:'Liebt den Buchstaben K', lang:'Jedes K zählt. Ab vier gibt es alles.',
    note: t => juryStufe((t.match(/k/gi) || []).length, 1, 2, 4) },
  { id:'stabreim', gruppe:'buchstabe', kurz:'Mag Wörter mit gleichem Anfang', lang:'Je mehr Wörter mit demselben Buchstaben anfangen, desto besser. Ab vier gibt es alles.',
    note: t => { /** @type {Record<string,number>} */ const z = {};
      juryWoerter(t.toLowerCase()).forEach(w => { z[w[0]] = (z[w[0]] || 0) + 1; });
      return juryStufe(Math.max(0, ...Object.values(z)), 2, 3, 4); } },
  { id:'umlaut', gruppe:'buchstabe', kurz:'Steht auf Ä, Ö und Ü', lang:'Jedes Ä, Ö und Ü zählt. Ab zwei gibt es alles.',
    note: t => juryFund((t.match(/[äöü]/gi) || []).length) },
  { id:'doppel', gruppe:'buchstabe', kurz:'Mag Doppelbuchstaben', lang:'tt, ss, mm, nn … jedes Paar zählt. Ab vier gibt es alles.',
    note: t => juryStufe((t.toLowerCase().match(/([a-zäöü])\1/g) || []).length, 1, 2, 4) },
  // Inhalt
  { id:'essen', gruppe:'inhalt', kurz:'Hat immer Hunger', lang:'Jedes Wort zum Essen oder Trinken zählt. Ab zwei gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_ESSEN)) },
  { id:'tiere', gruppe:'inhalt', kurz:'Ist tierlieb', lang:'Jedes Tier zählt. Ab zwei gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_TIERE)) },
  { id:'familie', gruppe:'inhalt', kurz:'Ist ein Familienmensch', lang:'Oma, Onkel, Schwester … jedes Familienmitglied zählt. Ab zwei gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_FAMILIE)) },
  { id:'koerper', gruppe:'inhalt', kurz:'Interessiert sich für Körperteile', lang:'Nase, Knie, Hintern … jedes Körperteil zählt. Ab zwei gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_KOERPER)) },
  { id:'ich', gruppe:'inhalt', kurz:'Kann Egoisten nicht leiden', lang:'Jedes „ich, mich, mir, mein“ kostet. Ganz ohne gibt es alles.',
    note: t => juryWenig(juryWoerter(t.toLowerCase()).filter(w => /^(ich|mich|mir|mein(e|er|en|em|es)?)$/.test(w)).length, 0, 1, 2) },
  { id:'hoeflich', gruppe:'inhalt', kurz:'Besteht auf Höflichkeit', lang:'Bitte, danke, leider, Entschuldigung … ab zwei höflichen Wörtern gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_HOEFLICH)) },
  // Form
  { id:'zahl', gruppe:'form', kurz:'Liebt Zahlen', lang:'Jede Zahl zählt, als Ziffer oder ausgeschrieben. Ab zwei gibt es alles.',
    note: t => juryFund((t.match(/\d+/g) || []).length + juryTreffer(t, JURY_ZAHLEN)) },
  { id:'frage', gruppe:'form', kurz:'Will etwas gefragt werden', lang:'Endet der Text mit einem Fragezeichen, gibt es alles. Steht es mittendrin, zwei Punkte.',
    note: t => /\?[\s"“”'!.]*$/.test(t) ? 3 : t.includes('?') ? 2 : 0 },
  { id:'ausruf', gruppe:'form', kurz:'Mag es, angeschrien zu werden', lang:'Jedes Ausrufezeichen und jedes Wort in GROSSBUCHSTABEN zählt. Ab zwei gibt es alles.',
    note: t => juryFund((t.match(/!/g) || []).length + juryWoerter(t).filter(w => /[A-ZÄÖÜ]{2}/.test(w) && w === w.toUpperCase()).length) },
  { id:'komma', gruppe:'form', kurz:'Liebt Kommas', lang:'Jedes Komma zählt. Ab zwei gibt es alles.',
    note: t => juryFund((t.match(/,/g) || []).length) },
  { id:'echo', gruppe:'form', kurz:'Will alles doppelt hören', lang:'Je öfter dasselbe Wort vorkommt, desto besser. Ab dreimal gibt es alles.',
    note: t => { /** @type {Record<string,number>} */ const z = {};
      juryWoerter(t.toLowerCase()).forEach(w => { z['w' + w] = (z['w' + w] || 0) + 1; });
      return juryFund(Math.max(0, ...Object.values(z)) - 1); } },
];

/* Wortlisten der spaeteren Regeln. Gleiche Schreibweise wie oben: `*` ueberall im Wort, `=` nur genau so. */
const JURY_WORTE = {
  farbe: 'rot blau grün gelb schwarz braun grau lila rosa pink orange bunt golden silbern türkis violett beige farbe farbig kunterbunt dunkelblau hellblau =weiße =weißer =weißes =weißen =weißem hell dunkel farben gefärbt angemalt neonfarben schwarzweiß blass knallrot kariert gestreift gepunktet =blaue =rote =grüne',
  beruf: 'arzt ärztin lehrer lehrerin polizist bäcker metzger koch köchin kellner friseur klempner pilot anwalt anwältin richter chef chefin kollege kollegin bauer gärtner maurer elektriker mechaniker verkäufer verkäuferin sekretärin politiker bürgermeister kanzler hausmeister postbote pfarrer feuerwehrmann soldat künstler schauspieler ingenieur zahnarzt müllmann beamter beamte praktikant azubi busfahrer taxifahrer handwerker schornsteinfeger detektiv job arbeit arbeiten arbeitet büro beruf boss mitarbeiter kunde kunden doktor professor könig pfleger polizei feuerwehr handwerk gekündigt kündigung feierabend überstunden journalist model influencer babysitter clown putzfrau kassierer',
  ort: 'berlin hamburg münchen köln frankfurt stuttgart dortmund bielefeld leipzig dresden bremen hannover paris london rom wien mallorca italien spanien frankreich deutschland österreich schweiz polen türkei griechenland england amerika usa china japan afrika europa australien indien russland holland dänemark schweden norwegen bayern sachsen ostsee nordsee stadt dorf insel land ausland urlaub strand welt nord süd straße platz park bahnhof flughafen kino kirche supermarkt aldi lidl ikea kneipe hotel restaurant schwimmbad zoo baustelle autobahn heimat hause mond himmel hölle mars meer küste österreicher',
  fahrzeug: 'auto autos bus busse bahn zug züge fahrrad *rad motorrad roller traktor flugzeug hubschrauber schiff boot rakete taxi lkw laster panzer kutsche schlitten straßenbahn u-bahn s-bahn ubahn ice porsche mercedes golf trabi wohnwagen kreuzfahrt fähre skateboard rollator ufo tretboot bagger einkaufswagen fahren fährt gefahren fahr stau ampel parkplatz tanken benzin reifen lenkrad gebremst führerschein flug flieger fliegen geflogen gleis verspätung haltestelle fahrstuhl aufzug =fahre =fährst',
  wetter: 'wetter regen regnet sonne sonnig wolke wolken schnee schneit hagel nebel gewitter blitz donner sturm wind windig frost eiskalt kalt heiß warm hitze kälte tornado orkan regenbogen grad himmel nass trocken schwül glatteis überschwemmung sommer winter herbst frühling regnen geregnet scheint feucht kühl =eis erfroren gefroren schwitzen geschwitzt klima regenschirm wetterbericht schneemann mild trübe sonnenbrand windstärke',
  kleidung: 'hose hosen hemd bluse kleid rock jacke mantel mütze hut hüte schal handschuh schuh schuhe stiefel sandale sandalen socke socken strumpf unterhose bikini badehose schlafanzug pyjama anzug krawatte pullover t-shirt gürtel knopf reißverschluss brille kostüm uniform bademantel lederhose dirndl tanga perücke pantoffel krone anziehen angezogen ausziehen ausgezogen nackt klamotten outfit unterwäsche ärmel tasche rucksack ring kette ohrring sonnenbrille verkleidet verkleidung gebügelt schnürsenkel turnschuhe hausschuhe kapuze shirt schürze helm maske',
  wohnen: 'haus wohnung zimmer küche badezimmer keller dachboden balkon garten tür türen fenster wand treppe tisch stuhl stühle sofa bett couch schrank regal teppich lampe kühlschrank waschmaschine spülmaschine herd ofen toaster staubsauger badewanne dusche spiegel kissen decke matratze vorhang mülleimer besen topf pfanne teller tasse löffel gabel messer daheim zuhause hause wohnzimmer schlafzimmer putzen geputzt aufräumen aufgeräumt nachbar nachbarin nachbarn miete vermieter boden licht steckdose heizung staub wäsche kiste schublade garage klingel hammer nagel schlüssel eimer bild uhr wecker zaun rasen flur',
  technik: 'computer handy handys laptop internet wlan drucker fernseher tablet akku ladekabel kabel stecker strom batterie roboter app apps whatsapp google youtube instagram tiktok facebook email e-mail passwort update bildschirm tastatur maus kamera drohne navi radio kopfhörer lautsprecher playstation konsole software virus chatgpt alexa siri bluetooth steckdose satellit telefon telefonieren anrufen angerufen anruf smartphone klingelton maschine motor funktioniert knopf fernbedienung nachricht nachrichten selfie foto video online offline netz server website link klick download absturz neustart ki streaming netflix mail taschenlampe mikrowelle kaputt',
  natur: 'baum bäume wald wälder wiese blume blumen rose gras busch strauch hecke berg berge tal fluss bach see meer teich stein steine fels sand erde blatt blätter wurzel moos kaktus palme sonnenblume unkraut acker feld höhle vulkan wüste dschungel mond sterne stern natur draußen wasserfall gebirge wasser feuer luft regen sonne himmel holz ast äste nest wiesen garten pilz pilze ozean wellen insel ufer hügel wild frisch pflanze pflanzen kräuter tanne eiche birke heu stroh ernte asteroid planet weltall erdbeben staub',
  zeit: 'heute gestern morgen übermorgen vorgestern montag dienstag mittwoch donnerstag freitag samstag sonntag wochenende woche wochen monat jahr jahre tag tage stunde minute sekunde uhr wecker abend abends nacht nachts mittag früh spät später jetzt gleich sofort bald damals januar februar märz april mai juni juli august september oktober november dezember zeit feierabend silvester immer nie morgens mittags pünktlich verschlafen warten wartet gewartet lange kurz vorher nachher danach zuletzt endlich früher letzte nächste ewig ewigkeit moment pause alt jung geburtstag weihnachten ostern kalender uhrzeit wieder schon noch =mal täglich',
  geld: 'geld euro cent dollar bank konto kredit schulden rechnung preis preise teuer billig günstig gratis umsonst kostenlos bezahl kaufen gekauft verkauf rabatt angebot kasse sparschwein lotto gewinn gehalt lohn steuer steuern miete reich pleite arm millionär geizig trinkgeld münze schein portemonnaie börse aktie spende zahlen gezahlt zahl bezahlt kostet kosten wert verdient verdienen sparen gespart ausgeben ausgegeben shoppen einkaufen gewonnen gewinnen verloren verlieren erbe erbschaft versicherung garantie umtausch rückgabe bon kassenbon sonderangebot flohmarkt gebraucht geschenkt ebay paypal',
  schule: 'schule schüler lehrer lehrerin klasse unterricht hausaufgabe hausaufgaben mathe deutsch englisch physik chemie biologie geschichte sport note noten zeugnis prüfung klausur test abitur abi studium studieren student uni universität lernen gelernt pause pausenbrot tafel kreide heft bleistift kuli radiergummi schulbuch direktor nachsitzen spicken ferien buch bücher lesen gelesen schreiben geschrieben rechnen gerechnet wissen weiß lehre kurs seminar professor frage fragen antwort aufgabe aufgaben klug schlau dumm stift papier zettel latein französisch grammatik rechtschreibung kindergarten durchgefallen geschwänzt schwänzen fleißig streber lektion erklärt',
  sport: 'sport fußball handball basketball tennis volleyball golf hockey boxen judo yoga laufen rennen joggen marathon schwimmen tauchen radfahren turnen springen klettern wandern skifahren reiten fitness muckibude training trainer mannschaft tor elfmeter schiedsrichter medaille pokal ball bälle liegestütz hantel weltmeister bundesliga stadion kegeln bowling minigolf läuft lief gelaufen rennt gerannt springt gesprungen geschwommen schwimmt sprung wurf werfen geworfen kicken schießen geschossen spiel spiele spielen gespielt spieler gewonnen verloren sieg sieger niederlage punkt punkte runde team verein fan fans rekord sportlich muskel muskelkater schwitzen aufwärmen dehnen joggt radeln sprint',
  musik: 'musik lied lieder song singen singt gesungen sänger sängerin gitarre klavier geige trommel schlagzeug flöte blockflöte trompete posaune tuba akkordeon orgel bass band chor orchester konzert schlager techno rap rock pop jazz oper disco tanzen tanzt karaoke melodie refrain mikrofon playlist schallplatte dudelsack helene mozart beethoven getanzt tanz pfeifen pfeift summen gesang laut leise ton töne klang takt stimme instrument album hit ohrwurm party disko tanze sing summt radio festival bühne applaus zugabe lautstärke rhythmus trommeln getrommelt hupe glocke klingel jodeln gejodelt',
  gefuehl: 'glücklich traurig wütend wut angst freude liebe hass neid eifersucht stolz scham peinlich müde wach nervös ruhig froh fröhlich lustig langweilig langeweile hoffnung sehnsucht heimweh weinen weint lachen lacht heulen gefühl herzschmerz verzweifelt enttäuscht überrascht ekel panik stress genervt sauer böse einsam verliebt fühlen fühlt gefühlt geweint gelacht traurigkeit gefreut freuen freut fürchte furcht hoffe hoffen vermisse vermissen mag mögen liebt hasse hassen nerven nervt schade zufrieden erschrocken schreck mut mutig beleidigt eingeschnappt spaß laune gelaunt unglücklich dankbar ruhe schämen geschämt',
  liebe: 'liebe lieben geliebt verliebt verlobt heirat hochzeit braut bräutigam küssen kuss küsse knutschen herz herzen schatz schatzi schätzchen date tinder flirt romantisch romantik valentin kuscheln umarmung sex sexy bett ehe scheidung trennung affäre single beziehung freundin partner partnerin blumenstrauß kerzenschein candlelight mausi hase liebt lieb geliebte geküsst küsst freund verlieben verführen süß süße süßer herzlich ehemann ehefrau verheiratet heiraten geheiratet ringe rosen ex exfreund exfreundin liebesbrief sehnsucht flirten geflirtet händchen treu untreu schön hübsch traummann traumfrau',
  krimi: 'mord mörder leiche dieb diebe diebstahl klauen geklaut raub räuber bankräuber einbruch einbrecher polizei polizist kommissar detektiv verhaftet gefängnis knast handschellen täter tatort opfer zeuge spur beweis alibi pistole messer gift bombe geisel lösegeld mafia gangster verbrecher verbrechen betrug betrüger schmuggel flucht gericht richter anwalt schuldig unschuldig verdächtig tot blut gestohlen stehlen stiehlt ermordet umgebracht tötet getötet töten verschwunden versteckt geheim geheimnis lüge lügen gelogen schuld strafe bestraft fahndung verfolgt entführt entführung maske handschuhe tatwaffe verhör geständnis gestanden verfolgung kriminell illegal agent verdacht blaulicht überfall',
  grusel: 'geist geister gespenst zombie vampir werwolf monster dämon teufel hölle friedhof grab sarg skelett totenkopf fledermaus spinne spinnen dunkel dunkelheit schatten nebel schrei schreien horror grusel gruselig unheimlich albtraum fluch verflucht mumie frankenstein dracula halloween kettensäge clown spuk geisterbahn blut tod mitternacht voodoo schrecklich tote toter toten knochen gebeine gebissen schreit geschrien stöhnen heult heulen verschwunden nachts keller finster dunkle dunklen schwarze angst fürchte seele verdammnis monströs krallen kralle zähne grabstein beerdigung bestattung gespenster kreatur schaurig hexe ratte alptraum untot',
  maerchen: 'märchen könig königin prinz prinzessin hexe zauberer fee feen zwerg zwerge riese drache einhorn ritter schloss burg krone zauber zauberstab wünsche wunsch fluch frosch wolf rotkäppchen schneewittchen dornröschen aschenputtel rapunzel rumpelstilzchen hänsel gretel kobold elfe elfen troll stiefmutter spieglein verzaubert schatz schwert thron apfel lebkuchen einmal reich königreich verwunschen verflucht prinzen kutsche ball gold golden goldene wald höhle rüstung magie magisch zaubertrank besen spiegel turm wölfe gans esel märchenprinz geschichte held heldin heldentat krönung zepter diener riesen wunder',
  eklig: 'furz fürze furzen gefurzt pups pupsen klo toilette kacke kacken scheiße pipi pinkeln kotze kotzen gekotzt rotz popel schnodder schleim eiter pickel schweiß stinkt stinken gestank mief mundgeruch käsefüße fußpilz schuppen läuse spucke sabber rülpsen gerülpst durchfall klopapier müll abfall gammelig schimmel verschimmelt ekel eklig mist pfui igitt achselhaar windel schmutz dreck dreckig gepupst rülpst arschloch arsch hintern popo unterhose nasenpopel rotze sabbern gesabbert spucken gespuckt erbrochen übergeben fettig klebrig matsch käfer made maden fliegen stinkig stinker schwitzt schwitzig dreckige toiletten nasenhaar ohrenschmalz achseln pinkelt gepinkelt',
  schimpf: 'idiot depp trottel blödmann dummkopf blöd doof dumm bescheuert bekloppt affe esel kamel hornochse rindvieh vollpfosten pfeife flasche lusche versager weichei warmduscher penner spinner nervensäge besserwisser klugscheißer angeber geizkragen lügner feigling faulpelz schnarchnase dödel nulpe knallkopp verdammt mist scheiße arsch hohlbirne dumme dummer dummes blöde blöder blödes doofe doofer hässlich hässliche hässlicher faul fauler faule lahm unfähig schlampe luder lümmel frech frechheit unverschämt unverschämtheit ätzend nervig nervst nervt schlimm lächerlich peinlich schwachsinn quatsch blödsinn unsinn verflixt himmelherrgott spinnst spinnt zicke miststück',
  mega: 'immer nie niemals alle alles jeder jede total mega super ultra extrem absolut komplett riesig gigantisch unendlich ewig wahnsinn wahnsinnig unglaublich krass hammer voll sehr viel zuviel milliarden millionen tausend hundert größte beste schlimmste schönste unfassbar galaktisch weltweit übertrieben unbedingt garantiert völlig',
  nein: '=nein =nicht =nichts =nie =niemals =niemand =niemanden =nirgends =nirgendwo =kein =keine =keinen =keinem =keiner =keines =keins =ohne =ne =nee =nö =weder =kaum =verboten =unmöglich',
  wir: '=wir =uns =unser =unsere =unserem =unseren =unserer =unseres =zusammen =gemeinsam =beide =miteinander =team =freunde',
  du: '=du =dich =dir =dein =deine =deinem =deinen =deiner =deines =ihr =euch =euer =eure =eurem =euren =eurer',
  ausrede: '=weil =denn =eigentlich =aber =vielleicht =halt =eben =irgendwie =leider =trotzdem =obwohl =wegen =deshalb =darum =damit =wenn =falls =sonst =angeblich =ehrlich =versehentlich =zufällig =plötzlich =irgendwas =quasi =sozusagen',
  verbinden: '=und =oder =auch =noch =sowie =außerdem =dann =plus =danach =wieder',
  artikel: '=der =die =das =den =dem =des =ein =eine =einen =einem =einer =eines',
  vergleich: '=wie =als =ähnlich =genauso =besser =schlechter =größer =kleiner =schneller =schöner =schlimmer =lieber =mehr =weniger =älter =dicker =lauter',
  wfrage: '=wer =wie =was =wo =wann =warum =wieso =weshalb =wohin =woher =welche =welcher =welches =welchen =wem =wen =wozu =womit =wessen',
};
/** Regel ueber eine Wortliste: das erste Wort bringt 2, ab zwei gibt es alles.
 *  @param {string} id @param {string} kurz @param {string} beispiele @returns {JuryRegel} */
function juryWortRegel(id, kurz, beispiele){
  return { id, gruppe:'inhalt', kurz, lang:`${beispiele} … ab zwei solchen Wörtern gibt es alles.`, note: t => juryFund(juryTreffer(t, JURY_WORTE[/** @type {keyof typeof JURY_WORTE} */ (id)])) };
}
/** Regel ueber einen Lieblings- oder Hassbuchstaben.
 *  @param {string} b @param {number} x @param {number} y @param {number} z @returns {JuryRegel} */
function juryLiebt(b, x, y, z){
  return { id:'liebt' + b, gruppe:'buchstabe', kurz:`Liebt den Buchstaben ${b}`, lang:`Jedes ${b} zählt. Ab ${juryZahlwort(z)} gibt es alles.`, note: t => juryStufe(juryZaehle(t, b), x, y, z) };
}
/** @param {string} b @param {number} x @param {number} y @param {number} z @returns {JuryRegel} */
function juryHasst(b, x, y, z){
  return { id:'ohne' + b, gruppe:'buchstabe', kurz:`Hasst den Buchstaben ${b}`, lang:`Je weniger ${b}, desto besser. Ganz ohne gibt es alles.`, note: t => juryWenig(juryZaehle(t, b), x, y, z) };
}
/** @param {number} n */
function juryZahlwort(n){ return ['null', 'einem', 'zwei', 'drei', 'vier', 'fünf', 'sechs'][n] || String(n); }
/** @param {string} t @param {string} b */
function juryZaehle(t, b){ return t.toLowerCase().split(b.toLowerCase()).length - 1; }
/** Laenge jedes Worts ohne Bindestrich und Apostroph. @param {string} t */
function juryLaengen(t){ return juryWoerter(t).map(w => w.replace(/[-'’]/g, '').length); }
/** Laengste Folge, in der jedes Wort zum vorigen passt. @param {number[]} l @param {(a:number, b:number) => boolean} passt */
function juryFolge(l, passt){ let best = l.length ? 1 : 0, n = 1; for (let i = 1; i < l.length; i++) { n = passt(l[i - 1], l[i]) ? n + 1 : 1; best = Math.max(best, n); } return best; }
/** Wie oft kommt der haeufigste Wert vor? @param {string[]} l */
function juryMeiste(l){ /** @type {Record<string,number>} */ const z = {}; l.forEach(x => { z['_' + x] = (z['_' + x] || 0) + 1; }); return Math.max(0, ...Object.values(z)); }
/** @param {string} t */
function juryAlphabet(t){ return new Set(t.toLowerCase().match(/[a-zäöüß]/g) || []).size; }
/* Woerter auf -chen, die nichts Kleines sind */
const JURY_KEIN_CHEN = /^(kuchen|sachen|knochen|drachen|zeichen|wochen|rachen|rechen|lachen|kochen|küchen|flächen|märchen|hochzeiten|sprachen|ursachen|tatsachen|leichen|eichen|seuchen|besuchen|pfannkuchen|apfelkuchen|käsekuchen|fragezeichen|allein|klein|bächen|löchern?)$/i;

JURY_REGELN.push(
  // Länge
  { id:'fuenf', gruppe:'laenge', kurz:'Will genau fünf Wörter', lang:'Genau fünf Wörter. Jedes Wort daneben kostet einen Punkt.', wie:['kurz', 'sieben'],
    note: t => Math.max(0, 3 - Math.abs(juryWoerter(t).length - 5)) },
  { id:'zehn', gruppe:'laenge', kurz:'Will genau zehn Wörter', lang:'Genau zehn Wörter. Jedes Wort daneben kostet einen Punkt.', wie:['lang'],
    note: t => Math.max(0, 3 - Math.abs(juryWoerter(t).length - 10)) },
  { id:'kurzwort', gruppe:'laenge', kurz:'Mag nur kurze Wörter', lang:'Die Wörter sollen im Schnitt kurz sein. Bis vier Buchstaben gibt es alles.', wie:['winzig'],
    note: t => { const l = juryLaengen(t); return l.length ? juryWenig(l.reduce((a, b) => a + b, 0) / l.length, 4, 4.7, 5.4) : 0; } },
  { id:'schwerwort', gruppe:'laenge', kurz:'Mag durchweg lange Wörter', lang:'Die Wörter sollen im Schnitt lang sein. Ab sieben Buchstaben gibt es alles.', wie:['langwort'],
    note: t => { const l = juryLaengen(t); return l.length ? juryStufe(l.reduce((a, b) => a + b, 0) / l.length, 5.2, 6, 7) : 0; } },
  { id:'winzig', gruppe:'laenge', kurz:'Sammelt winzige Wörter', lang:'Jedes Wort mit höchstens drei Buchstaben zählt. Ab sechs gibt es alles.', wie:['kurzwort', 'lang'],
    note: t => juryStufe(juryLaengen(t).filter(n => n <= 3).length, 2, 4, 6) },
  { id:'vierer', gruppe:'laenge', kurz:'Sammelt Wörter mit vier Buchstaben', lang:'Jedes Wort mit genau vier Buchstaben zählt. Ab drei gibt es alles.',
    note: t => juryStufe(juryLaengen(t).filter(n => n === 4).length, 1, 2, 3) },
  { id:'gerade', gruppe:'laenge', kurz:'Will eine gerade Zahl an Wörtern', lang:'Gerade Wortzahl gibt zwei Punkte, durch vier teilbar gibt alles. Ungerade gibt nichts.',
    note: t => { const n = juryWoerter(t).length; return !n || n % 2 ? 0 : n % 4 ? 2 : 3; } },
  { id:'fuenfzig', gruppe:'laenge', kurz:'Will ungefähr 50 Zeichen', lang:'50 Zeichen samt Leerzeichen. Bis drei daneben gibt es alles, bis acht noch zwei Punkte.',
    note: t => juryWenig(Math.abs(t.length - 50), 3, 8, 15) },
  { id:'voll', gruppe:'laenge', kurz:'Will das Textfeld voll haben', lang:'140 Zeichen passen hinein. Ab 100 gibt es alles, ab 70 zwei Punkte.', wie:['lang'],
    note: t => juryStufe(t.length, 45, 70, 100) },
  { id:'treppe', gruppe:'laenge', kurz:'Mag Wörter, die immer länger werden', lang:'Die längste Folge zählt, in der jedes Wort länger ist als das vorige. Ab fünf Wörtern gibt es alles.',
    note: t => juryStufe(juryFolge(juryLaengen(t), (a, b) => b > a), 3, 4, 5) },
  { id:'schrumpf', gruppe:'laenge', kurz:'Mag Wörter, die immer kürzer werden', lang:'Die längste Folge zählt, in der jedes Wort kürzer ist als das vorige. Ab fünf Wörtern gibt es alles.',
    note: t => juryStufe(juryFolge(juryLaengen(t), (a, b) => b < a), 3, 4, 5) },
  { id:'gleichlang', gruppe:'laenge', kurz:'Mag gleich lange Nachbarn', lang:'Zwei gleich lange Wörter hintereinander zählen. Ab drei solchen Paaren gibt es alles.',
    note: t => { const l = juryLaengen(t); return juryStufe(l.filter((n, i) => i && n === l[i - 1]).length, 1, 2, 3); } },
  { id:'letztlang', gruppe:'laenge', kurz:'Will ein langes Wort zum Schluss', lang:'Nur das letzte Wort zählt. Ab zehn Buchstaben gibt es alles.',
    note: t => juryStufe(juryLaengen(t).pop() || 0, 5, 7, 10) },
  { id:'erstkurz', gruppe:'laenge', kurz:'Will ein kurzes Wort am Anfang', lang:'Nur das erste Wort zählt. Bis zwei Buchstaben gibt es alles.',
    note: t => { const l = juryLaengen(t); return l.length ? juryWenig(l[0], 2, 3, 4) : 0; } },
  // Buchstaben
  juryLiebt('Z', 1, 2, 3), juryLiebt('M', 1, 2, 4), juryLiebt('B', 1, 2, 4), juryLiebt('F', 1, 2, 4), juryLiebt('W', 1, 2, 4), juryLiebt('D', 1, 3, 5), juryLiebt('O', 1, 2, 4), juryLiebt('U', 1, 3, 5), juryLiebt('L', 1, 3, 5), juryLiebt('G', 1, 2, 4), juryLiebt('H', 1, 3, 5),
  juryHasst('A', 0, 2, 4), juryHasst('I', 0, 2, 4), juryHasst('S', 0, 2, 4), juryHasst('N', 0, 2, 5), juryHasst('R', 0, 2, 4), juryHasst('T', 0, 2, 4),
  { id:'sch', gruppe:'buchstabe', kurz:'Mag es, wenn es zischt', lang:'Jedes Sch zählt. Ab zwei gibt es alles.',
    note: t => juryFund(juryZaehle(t, 'sch')) },
  { id:'zwielaut', gruppe:'buchstabe', kurz:'Steht auf EI, AU und EU', lang:'Jedes Ei, Ai, Au, Äu und Eu zählt. Ab vier gibt es alles.',
    note: t => juryStufe((t.match(/ei|ai|au|äu|eu/gi) || []).length, 1, 2, 4) },
  { id:'vokalstart', gruppe:'buchstabe', kurz:'Mag Wörter, die mit Vokal anfangen', lang:'A, E, I, O, U, Ä, Ö oder Ü am Wortanfang zählen. Ab fünf gibt es alles.',
    note: t => juryStufe(juryWoerter(t).filter(w => /^[aeiouäöü]/i.test(w)).length, 1, 3, 5) },
  { id:'endetN', gruppe:'buchstabe', kurz:'Mag Wörter, die auf N enden', lang:'Jedes Wort mit einem N am Ende zählt. Ab vier gibt es alles.', wie:['ohneN', 'gleichende'],
    note: t => juryStufe(juryWoerter(t).filter(w => /n$/i.test(w)).length, 1, 2, 4) },
  { id:'endetE', gruppe:'buchstabe', kurz:'Mag Wörter, die auf E enden', lang:'Jedes Wort mit einem E am Ende zählt. Ab vier gibt es alles.',
    note: t => juryStufe(juryWoerter(t).filter(w => /e$/i.test(w)).length, 1, 2, 4) },
  { id:'vielfalt', gruppe:'buchstabe', kurz:'Will das halbe Alphabet sehen', lang:'Verschiedene Buchstaben zählen. Ab 19 gibt es alles.', wie:['lang', 'voll', 'geizig'],
    note: t => juryStufe(juryAlphabet(t), 13, 16, 19) },
  { id:'geizig', gruppe:'buchstabe', kurz:'Ist geizig mit Buchstaben', lang:'Je weniger verschiedene Buchstaben, desto besser. Bis neun gibt es alles.', wie:['kurz', 'vielfalt'],
    note: t => juryWenig(juryAlphabet(t), 9, 12, 15) },
  { id:'kette', gruppe:'buchstabe', kurz:'Will eine Wortkette', lang:'Ein Wort soll mit dem Buchstaben anfangen, mit dem das vorige aufhört. Ab zwei solchen Paaren gibt es alles.',
    note: t => { const w = juryWoerter(t.toLowerCase()); return juryFund(w.filter((x, i) => i && w[i - 1].slice(-1) === x[0]).length); } },
  // Inhalt
  juryWortRegel('farbe', 'Liebt es bunt', 'Rot, blau, lila'), juryWortRegel('beruf', 'Hat Respekt vor Berufen', 'Bäcker, Chefin, Hausmeister'), juryWortRegel('ort', 'Hat Fernweh', 'Berlin, Mallorca, Strand'),
  juryWortRegel('fahrzeug', 'Mag alles, was fährt', 'Auto, Bus, Traktor'), juryWortRegel('wetter', 'Redet nur übers Wetter', 'Regen, Sonne, kalt'), juryWortRegel('kleidung', 'Ist modebewusst', 'Hose, Mütze, Socken'),
  juryWortRegel('wohnen', 'Ist am liebsten zu Hause', 'Sofa, Küche, Teppich'), juryWortRegel('technik', 'Ist ein Technikfreak', 'Handy, WLAN, Drucker'), juryWortRegel('natur', 'Ist naturverbunden', 'Baum, Wiese, Berg'),
  juryWortRegel('zeit', 'Schaut ständig auf die Uhr', 'Heute, Montag, Stunde'), juryWortRegel('geld', 'Denkt nur ans Geld', 'Euro, teuer, kaufen'), juryWortRegel('schule', 'Vermisst die Schule', 'Mathe, Zeugnis, Pause'),
  juryWortRegel('sport', 'Ist eine Sportskanone', 'Fußball, rennen, Training'), juryWortRegel('musik', 'Hat Musik im Blut', 'Lied, singen, Gitarre'), juryWortRegel('gefuehl', 'Will große Gefühle', 'Glücklich, Angst, weinen'),
  juryWortRegel('liebe', 'Ist hoffnungslos romantisch', 'Kuss, Hochzeit, Schatz'), juryWortRegel('krimi', 'Guckt zu viele Krimis', 'Mord, Polizei, Alibi'), juryWortRegel('grusel', 'Gruselt sich gern', 'Geist, Zombie, Friedhof'),
  juryWortRegel('maerchen', 'Glaubt an Märchen', 'Prinzessin, Zwerg, Schloss'), juryWortRegel('eklig', 'Hat Humor wie ein Fünfjähriger', 'Furz, Klo, Popel'), juryWortRegel('schimpf', 'Mag es, wenn geschimpft wird', 'Trottel, doof, Mist'),
  { ...juryWortRegel('mega', 'Liebt Übertreibungen', 'Immer, nie, total'), wie:['nein'] }, { ...juryWortRegel('nein', 'Ist gegen alles', 'Nein, nicht, kein'), wie:['mega'] }, juryWortRegel('wir', 'Glaubt an Teamgeist', 'Wir, uns, zusammen'),
  juryWortRegel('du', 'Will, dass man jemanden anspricht', 'Du, dein, ihr, euch'), juryWortRegel('ausrede', 'Sammelt Ausreden', 'Weil, eigentlich, aber'),
  // Form
  { id:'saetze', gruppe:'form', kurz:'Mag viele kurze Sätze', lang:'Zwei Sätze geben zwei Punkte, ab drei gibt es alles. Ein einzelner gibt nichts.',
    note: t => juryStufe(t.split(/[.!?…]+/).filter(s => /[a-zäöüß0-9]/i.test(s)).length, 9, 2, 3) },
  { id:'ohnezeichen', gruppe:'form', kurz:'Hasst Satzzeichen', lang:'Je weniger Punkte, Kommas und andere Zeichen, desto besser. Ganz ohne gibt es alles.',
    note: t => juryWenig((t.match(/[.,;:!?…"„“”»«()–-]/g) || []).length, 0, 1, 3) },
  { id:'rede', gruppe:'form', kurz:'Will, dass jemand etwas sagt', lang:'Anführungszeichen und Doppelpunkte zählen. „So hier“ und davor ein Doppelpunkt gibt alles.',
    note: t => juryFund(Math.ceil((t.match(/["„“”»«]/g) || []).length / 2) + (t.match(/:(?!-?[)(DPp])/g) || []).length) },
  { id:'klein', gruppe:'form', kurz:'Hasst große Buchstaben', lang:'Je weniger groß geschriebene Wörter, desto besser. Höchstens eins gibt alles.', wie:['hauptwort'],
    note: t => juryWenig(juryWoerter(t).filter(w => /^[A-ZÄÖÜ]/.test(w)).length, 1, 2, 4) },
  { id:'hauptwort', gruppe:'form', kurz:'Mag groß geschriebene Wörter', lang:'Jedes Wort mit großem Anfang zählt. Ab sechs gibt es alles.', wie:['klein', 'lang'],
    note: t => juryStufe(juryWoerter(t).filter(w => /^[A-ZÄÖÜ]/.test(w)).length, 2, 4, 6) },
  { id:'geheim', gruppe:'form', kurz:'Mag es geheimnisvoll', lang:'Drei Punkte am Stück zählen … ab zweimal gibt es alles.',
    note: t => juryFund((t.match(/…|\.{2,}/g) || []).length) },
  { id:'emoji', gruppe:'form', kurz:'Steht auf Emojis', lang:'Jedes Emoji und jeder Smiley zählt. Ab zwei gibt es alles.',
    note: t => juryFund((t.match(/\p{Extended_Pictographic}|[:;]-?[)(DPp]/gu) || []).length) },
  { id:'gleichende', gruppe:'form', kurz:'Mag Wörter, die gleich aufhören', lang:'Wörter mit denselben zwei Endbuchstaben zählen. Ab vier gleichen gibt es alles.', wie:['endetN'],
    note: t => juryStufe(juryMeiste(juryWoerter(t.toLowerCase()).filter(w => w.length > 2).map(w => w.slice(-2))), 2, 3, 4) },
  { id:'egoist', gruppe:'form', kurz:'Will, dass man von sich erzählt', lang:'Jedes „ich, mich, mir, mein“ zählt. Ab zwei gibt es alles.', wie:['ich'],
    note: t => juryFund(juryWoerter(t.toLowerCase()).filter(w => /^(ich|mich|mir|mein(e|er|en|em|es)?)$/.test(w)).length) },
  { id:'verbinden', gruppe:'form', kurz:'Findet kein Ende', lang:'Und, oder, auch, noch, dann … ab drei solchen Wörtern gibt es alles.',
    note: t => juryStufe(juryTreffer(t, JURY_WORTE.verbinden), 1, 2, 3) },
  { id:'artikel', gruppe:'form', kurz:'Kann Artikel nicht ausstehen', lang:'Der, die, das, ein, eine … je weniger, desto besser. Ganz ohne gibt es alles.',
    note: t => juryWenig(juryTreffer(t, JURY_WORTE.artikel), 0, 1, 3) },
  { id:'vergleich', gruppe:'form', kurz:'Liebt Vergleiche', lang:'Wie, als, besser, größer … ab zwei solchen Wörtern gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_WORTE.vergleich)) },
  { id:'wfrage', gruppe:'form', kurz:'Mag Fragewörter', lang:'Wer, wie, was, warum … ab zwei gibt es alles. Ein Fragezeichen ist egal.', wie:['frage'],
    note: t => juryFund(juryTreffer(t, JURY_WORTE.wfrage)) },
  { id:'vorsilbe', gruppe:'form', kurz:'Mag Wörter mit Ge-, Be- und Ver-', lang:'Wörter wie „gesagt“, „bestellt“ oder „verloren“ zählen. Ab vier gibt es alles.',
    note: t => juryStufe(juryWoerter(t).filter(w => w.length > 5 && /^(ge|be|ver)/i.test(w)).length, 1, 2, 4) },
  { id:'verkleinern', gruppe:'form', kurz:'Findet alles Kleine niedlich', lang:'Wörter auf -chen und -lein zählen, etwa „Hündchen“. Ab zwei gibt es alles.',
    note: t => juryFund(juryWoerter(t).filter(w => (/^[A-ZÄÖÜ]/.test(w) || /[äöü].*chen$|^bisschen$/.test(w)) && w.length > 5 && /(chen|lein)$/i.test(w) && !JURY_KEIN_CHEN.test(w)).length) },
);

/* ── Verwandte Regeln fuers Finale ─────────────────────────────────────────
   Im Finale verrutscht jede Regel ein bisschen: aus „Liebt K" wird „Liebt B", aus „genau
   fuenf Woerter" „genau sieben". Jede Regel steht in genau einer Familie, jede Familie hat
   mindestens fuenf Mitglieder. Gemessen in 20.000 gerechneten Finalen: der beste alte Satz
   bringt danach noch 2,5 von 9 Punkten, Zufall 2,3. */
const JURY_FAMILIEN = [
  'kurz fuenf sieben zehn lang gerade fuenfzig voll',
  'langwort schwerwort kurzwort winzig vierer letztlang erstkurz treppe schrumpf gleichlang',
  'liebtK liebtZ liebtM liebtB liebtF liebtW liebtD liebtO liebtU liebtL liebtG liebtH',
  'ohneE ohneA ohneI ohneS ohneN ohneR ohneT',
  'stabreim vokalstart endetN endetE kette',
  'umlaut doppel sch zwielaut vielfalt geizig',
  'familie beruf koerper kleidung farbe liebe gefuehl',
  'essen tiere natur wetter ort fahrzeug',
  'wohnen technik zeit geld schule sport musik',
  'krimi grusel maerchen eklig schimpf',
  'ich hoeflich mega nein wir du ausrede',
  'frage ausruf komma saetze ohnezeichen rede geheim emoji klein hauptwort',
  'zahl echo gleichende egoist verbinden artikel vergleich wfrage vorsilbe verkleinern',
].map(f => f.split(' '));
/** @param {string} id @returns {string[]} die Geschwister, ohne die Regel selbst */
function juryVerwandte(id){ return (JURY_FAMILIEN.find(f => f.includes(id)) || []).filter(x => x !== id); }
