// Notes de version affichées dans la page « Nouveautés » (#/nouveautes), de la plus récente à la plus
// ancienne. À chaque mise à jour visible des joueurs ou de l'animateur, ajoutez une entrée en tête :
// l'accueil signale « Nouveau » tant que la personne n'a pas ouvert la page.
//
// date : date de mise en ligne (AAAA-MM-JJ) ; items : changements, du point de vue des joueurs.
// La page regroupe les notes d'une même date sous un seul titre (le jour) ; title, en gras, introduit
// le premier point de chaque note.
// Traductions : une propriété par langue de js/i18n.js ({ title, items }), par exemple en. Toute nouvelle
// entrée est écrite dans toutes les langues ; les entrées plus anciennes s'affichent en français.

export const CHANGELOG = [
  {
    date: "2026-12-08",
    title: "Erreurs de création de partie bien visibles",
    items: ["Un réglage à corriger (aucune édition cochée pour le Mégamix, aucune règle d'or…) s'affiche désormais en tête de la rubrique concernée, entourée de rouge, au lieu de rester sous le formulaire."],
    en: { title: "Game creation errors now visible", items: ["A setting to fix (no edition ticked for Mix, no golden rule…) is now shown at the top of the section concerned, outlined in red, instead of below the form."] },
    de: { title: "Fehler beim Erstellen des Spiels gut sichtbar", items: ["Eine zu korrigierende Einstellung (keine Edition für den Mischmodus angekreuzt, keine goldene Regel…) wird jetzt oben im betroffenen, rot umrandeten Abschnitt angezeigt statt unter dem Formular."] },
    it: { title: "Errori di creazione della partita ben visibili", items: ["Un'impostazione da correggere (nessuna edizione selezionata per il Mix, nessuna regola d'oro…) appare ora in cima alla sezione interessata, bordata di rosso, invece che sotto il modulo."] },
    es: { title: "Errores de creación de partida bien visibles", items: ["Un ajuste por corregir (ninguna edición marcada para el Mix, ninguna regla de oro…) aparece ahora al principio de la sección correspondiente, enmarcada en rojo, en lugar de debajo del formulario."] },
  },
  {
    date: "2026-12-08",
    title: "Déclaration de l'atelier dans l'application installée",
    items: ["La case « Déclarer l'atelier » est de retour à la création de partie dans l'application installée : le formulaire s'ouvre dans votre navigateur, et reste proposé sur l'écran de fin."],
    en: { title: "Workshop declaration in the installed app", items: ["The “Log this workshop” box is back when creating a game in the installed app: the form opens in your browser, and is still offered on the end screen."] },
    de: { title: "Workshop-Meldung in der installierten App", items: ["Das Kästchen „Workshop beim Erstellen des Spiels melden“ ist beim Erstellen eines Spiels in der installierten App zurück: Das Formular öffnet sich in Ihrem Browser und wird weiterhin auf dem Abschlussbildschirm angeboten."] },
    it: { title: "Dichiarazione del workshop nell'app installata", items: ["La casella «Registra il workshop» torna nella creazione della partita nell'app installata: il modulo si apre nel browser e resta proposto nella schermata finale."] },
    es: { title: "Declaración del taller en la aplicación instalada", items: ["La casilla «Registrar el taller» vuelve a la creación de partida en la aplicación instalada: el formulario se abre en tu navegador y sigue ofreciéndose en la pantalla final."] },
  },
  {
    date: "2026-12-08",
    title: "Mode Mégamix et code de partie en 3 groupes",
    items: [
      "Nouveau mode Mégamix : cochez plusieurs éditions, chaque manche mêle leurs cartes, une pastille indique l'édition de chaque carte, et la barre du haut prend les couleurs des éditions cochées.",
      "Choix de l'édition plus compact, en tuiles.",
      "Le code de partie passe à 12 caractères, affichés en 3 groupes de 4, plus faciles à lire et à retenir. Les parties créées avant cette mise à jour sont à recréer.",
    ],
    en: {
      title: "Mix mode and a game code in 3 groups",
      items: [
        "New Mix mode: tick several editions, each round mixes their cards, a badge shows each card's edition, and the top bar takes on the colours of the ticked editions.",
        "More compact edition picker, with tiles.",
        "The game code now has 12 characters, shown in 3 groups of 4, easier to read and remember. Games created before this update must be created again.",
      ],
    },
    de: {
      title: "Mischmodus und Spielcode in 3 Gruppen",
      items: [
        "Neuer Mischmodus: Kreuzen Sie mehrere Editionen an, jede Runde mischt ihre Karten, ein Etikett zeigt die Edition jeder Karte, und die obere Leiste nimmt die Farben der angekreuzten Editionen an.",
        "Kompaktere Auswahl der Edition, in Kacheln.",
        "Der Spielcode hat jetzt 12 Zeichen in 3 Vierergruppen, leichter zu lesen und zu merken. Vor diesem Update erstellte Spiele müssen neu erstellt werden.",
      ],
    },
    it: {
      title: "Modalità Mix e codice di gioco in 3 gruppi",
      items: [
        "Nuova modalità Mix: spunta più edizioni, ogni manche ne mescola le carte un'etichetta indica l'edizione di ogni carta e la barra in alto prende i colori delle edizioni spuntate.",
        "Scelta dell'edizione più compatta, a riquadri.",
        "Il codice di gioco passa a 12 caratteri, mostrati in 3 gruppi di 4, più facili da leggere e ricordare. Le partite create prima di questo aggiornamento vanno ricreate.",
      ],
    },
    es: {
      title: "Modo Mezcla y código de partida en 3 grupos",
      items: [
        "Nuevo modo Mezcla: marca varias ediciones, cada ronda mezcla sus cartas una etiqueta indica la edición de cada carta y la barra superior toma los colores de las ediciones marcadas.",
        "Elección de la edición más compacta, en mosaicos.",
        "El código de partida pasa a 12 caracteres, en 3 grupos de 4, más fáciles de leer y recordar. Las partidas creadas antes de esta actualización deben crearse de nuevo.",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Déclaration de l'atelier toujours en vue",
    items: [
      "Sur grand écran et en mode Présentation, la case « Déclarer l'atelier » reste visible en bas de l'écran, à côté du bouton de création, et se souvient du dernier choix.",
      "Case laissée décochée : l'écran de fin propose d'ouvrir le formulaire (dans « Autres actions » en mode Présentation).",
    ],
    en: {
      title: "Workshop logging always in view",
      items: [
        "On large screens and in Presentation mode, the “Log this workshop” box stays visible at the bottom of the screen, next to the create button, and remembers your last choice.",
        "Box left unticked: the end screen offers to open the form (under “More actions” in Presentation mode).",
      ],
    },
    de: {
      title: "Workshop-Meldung immer sichtbar",
      items: [
        "Auf großen Bildschirmen und im Präsentationsmodus bleibt das Kästchen „Workshop melden“ unten neben der Schaltfläche zum Erstellen sichtbar und merkt sich die letzte Wahl.",
        "Kästchen nicht angekreuzt: Der Endbildschirm bietet an, das Formular zu öffnen (im Präsentationsmodus unter „Weitere Aktionen“).",
      ],
    },
    it: {
      title: "Registrazione del workshop sempre in vista",
      items: [
        "Su grande schermo e in modalità Presentazione, la casella « Registra il workshop » resta visibile in basso, accanto al pulsante di creazione, e ricorda l'ultima scelta.",
        "Casella non spuntata: la schermata finale propone di aprire il modulo (in « Altre azioni » in modalità Presentazione).",
      ],
    },
    es: {
      title: "Registro del taller siempre a la vista",
      items: [
        "En pantalla grande y en modo Presentación, la casilla « Registrar el taller » queda visible abajo, junto al botón de creación, y recuerda la última elección.",
        "Casilla sin marcar: la pantalla final propone abrir el formulario (en « Otras acciones » en modo Presentación).",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Qui fait quoi sur les cartes",
    items: [
      "Sur les cartes, les personnes et les IA qui agissent sont en gras : les personnes soulignées d'un trait, l'IA en pointillés.",
    ],
    en: {
      title: "Who does what on the cards",
      items: [
        "On the cards, the people and the AI taking action are in bold: people underlined with a solid line, AI with a dotted line.",
      ],
    },
    de: {
      title: "Wer macht was auf den Karten",
      items: [
        "Auf den Karten sind die handelnden Personen und KI fett: Personen durchgehend unterstrichen, KI gepunktet.",
      ],
    },
    it: {
      title: "Chi fa cosa sulle carte",
      items: [
        "Sulle carte, le persone e le IA che agiscono sono in grassetto: le persone sottolineate con una linea continua, l'IA a puntini.",
      ],
    },
    es: {
      title: "Quién hace qué en las cartas",
      items: [
        "En las cartas, las personas y las IA que actúan aparecen en negrita: las personas subrayadas con una línea continua y la IA con puntos.",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Fin de manche et fin de partie",
    items: [
      "Arrêter la partie pendant une manche ne fait plus baisser le score : la manche interrompue est hors score.",
      "Au vidéoprojecteur, la flèche suivante (ou la télécommande) mène du résultat au débrief, puis de la discussion à la manche suivante.",
      "« Manche suivante » n'est mise en avant qu'à la dernière étape du débrief, et « Nouvelle partie » est rangée dans « Autres actions » en fin de partie.",
      "« Hors de cause » remplace « disculpé », qui ne s'accordait pas avec les prénoms féminins.",
      "Au vidéoprojecteur, le verdict de la manche n'est plus annoncé deux fois : il apparaît directement à l'étape « Résultat ».",
      "Fin de partie : nouvelle étape « À retenir » avec les règles d'or travaillées, aussi dans les résultats des joueurs.",
      "Sur le téléphone de l'animateur, le bouton du débrief s'affiche juste sous le résultat de la manche.",
      "Côté joueur, « Résultats → » remplace « Fin de partie → », qui annonçait la fin trop tôt.",
    ],
    en: {
      title: "End of round and end of game",
      items: [
        "Stopping the game during a round no longer lowers the score: the interrupted round is not scored.",
        "On the projector, the next arrow (or the clicker) goes from the result to the debrief, then from the discussion to the next round.",
        "“Next round” is only highlighted at the last debrief step, and “New game” moves to “More actions” at the end of the game.",
        "On the projector, the round's verdict is no longer announced twice: it appears directly at the “Result” step.",
        "End of game: a new “Takeaways” step lists the golden rules practised, also in the players' results.",
        "On the facilitator's phone, the debrief button now shows right under the round result.",
        "For players, “Results →” replaces “End of game →”, which announced the end too early.",
      ],
    },
    de: {
      title: "Rundenende und Spielende",
      items: [
        "Wird das Spiel während einer Runde beendet, sinkt die Punktzahl nicht mehr: Die abgebrochene Runde wird nicht gewertet.",
        "Am Beamer führt der Pfeil nach rechts (oder der Presenter) vom Ergebnis zur Nachbesprechung und von der Diskussion zur nächsten Runde.",
        "„Nächste Runde“ wird erst im letzten Schritt der Nachbesprechung hervorgehoben, und „Neues Spiel“ steht am Spielende unter „Weitere Aktionen“.",
        "Am Beamer wird das Ergebnis der Runde nicht mehr zweimal angekündigt: Es erscheint direkt im Schritt „Ergebnis“.",
        "Spielende: Ein neuer Schritt „Zum Mitnehmen“ zeigt die geübten goldenen Regeln, auch in den Ergebnissen der Spielenden.",
        "Auf dem Telefon der Spielleitung steht die Schaltfläche der Nachbesprechung direkt unter dem Rundenergebnis.",
        "Für Spielende ersetzt „Ergebnisse →“ die Schaltfläche „Spielende →“, die das Ende zu früh ankündigte.",
      ],
    },
    it: {
      title: "Fine della manche e fine della partita",
      items: [
        "Terminare la partita durante una manche non abbassa più il punteggio: la manche interrotta è fuori punteggio.",
        "Al videoproiettore, la freccia avanti (o il telecomando) porta dal risultato al debriefing, poi dalla discussione alla manche successiva.",
        "« Manche successiva » è evidenziata solo all'ultimo passaggio del debriefing e « Nuova partita » passa in « Altre azioni » a fine partita.",
        "« Fuori sospetto » sostituisce « scagionato », che non si accordava con i nomi femminili.",
        "Al videoproiettore, il verdetto della manche non viene più annunciato due volte: appare direttamente al passaggio « Risultato ».",
        "Fine partita: un nuovo passaggio « Da ricordare » elenca le regole d'oro affrontate, anche nei risultati dei giocatori.",
        "Sul telefono di chi conduce, il pulsante del debriefing appare subito sotto il risultato della manche.",
        "Per i giocatori, « Risultati → » sostituisce « Fine partita → », che annunciava la fine troppo presto.",
      ],
    },
    es: {
      title: "Fin de ronda y fin de partida",
      items: [
        "Terminar la partida durante una ronda ya no baja la puntuación: la ronda interrumpida no se puntúa.",
        "En el proyector, la flecha siguiente (o el mando) lleva del resultado al debriefing y de la discusión a la ronda siguiente.",
        "« Siguiente ronda » solo se destaca en el último paso del debriefing y « Nueva partida » pasa a « Otras acciones » al final de la partida.",
        "« Fuera de sospecha » sustituye a « exculpado », que no concordaba con los nombres femeninos.",
        "En el proyector, el veredicto de la ronda ya no se anuncia dos veces: aparece directamente en el paso « Resultado ».",
        "Fin de la partida: un nuevo paso « Para recordar » muestra las reglas de oro trabajadas, también en los resultados de los jugadores.",
        "En el teléfono de quien dirige, el botón del debriefing aparece justo debajo del resultado de la ronda.",
        "Para los jugadores, « Resultados → » sustituye a « Fin de la partida → », que anunciaba el final demasiado pronto.",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Finitions de l'affichage",
    items: [
      "Les mots ne sont plus coupés par un tiret en fin de ligne, apostrophes et « 1er » à la française, champ du nom de la partie au même style que les autres, et au vidéoprojecteur des boutons et des étapes qui tiennent sur une ligne.",
    ],
    en: {
      title: "Display polish",
      items: [
        "Words are no longer split with a hyphen at the end of a line, typographic apostrophes, a game name field styled like the others, and on the projector, buttons and steps that fit on one line.",
      ],
    },
    de: {
      title: "Feinschliff der Anzeige",
      items: [
        "Wörter werden am Zeilenende nicht mehr mit Bindestrich getrennt, typografische Apostrophe, das Feld für den Spielnamen im gleichen Stil wie die anderen, und am Beamer passen Schaltflächen und Schritte in eine Zeile.",
      ],
    },
    it: {
      title: "Rifiniture della visualizzazione",
      items: [
        "Le parole non vengono più spezzate con un trattino a fine riga, apostrofi tipografici, il campo del nome della partita nello stesso stile degli altri e, al videoproiettore, pulsanti e passaggi su una sola riga.",
      ],
    },
    es: {
      title: "Retoques de la visualización",
      items: [
        "Las palabras ya no se cortan con un guion al final de la línea, apóstrofos tipográficos, el campo del nombre de la partida con el mismo estilo que los demás y, en el proyector, botones y pasos que caben en una línea.",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Visite guidée pour les animateurs",
    items: [
      "Une nouvelle tuile sur l'accueil lance une partie de démonstration. Un projecteur parcourt la préparation, la manche, la carte d'un joueur, le débrief et les résultats, en expliquant chaque élément. Rien n'est enregistré.",
    ],
    en: {
      title: "Guided tour for hosts",
      items: [
        "A new tile on the home screen starts a demo game. A spotlight walks through the setup, the round, a player's card, the debrief and the results, explaining each element. Nothing is saved.",
      ],
    },
    de: {
      title: "Geführte Tour für die Spielleitung",
      items: [
        "Eine neue Kachel auf der Startseite startet ein Demospiel. Ein Scheinwerfer führt durch die Vorbereitung, die Runde, die Karte eines Spielers, die Nachbesprechung und die Ergebnisse und erklärt jedes Element. Nichts wird gespeichert.",
      ],
    },
    it: {
      title: "Visita guidata per gli animatori",
      items: [
        "Un nuovo riquadro nella home avvia una partita dimostrativa. Un riflettore percorre la preparazione, la manche, la carta di un giocatore, il debriefing e i risultati, spiegando ogni elemento. Nulla viene salvato.",
      ],
    },
    es: {
      title: "Visita guiada para animadores",
      items: [
        "Un nuevo recuadro en la pantalla de inicio lanza una partida de demostración. Un foco recorre la preparación, la ronda, la carta de un jugador, el debriefing y los resultados, explicando cada elemento. No se guarda nada.",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Trois éditions métier : Testeur, Développeur, Ops",
    items: [
      "À la création de la partie, choisissez une édition de 84 cartes tirées du quotidien de ces métiers, chacune avec sa couleur, disponible dans les 5 langues (jusqu'à 9 joueurs). Dans l'édition classique, douze cartes sont reformulées pour être plus concrètes.",
    ],
    en: {
      title: "Three job editions: Tester, Developer, Ops",
      items: [
        "When creating the game, choose an edition of 84 cards drawn from the daily work of these jobs, each with its own colour, available in all 5 languages (up to 9 players). In the classic edition, twelve cards are reworded to be more concrete.",
      ],
    },
    de: {
      title: "Drei Berufseditionen: Tester, Entwickler, Ops",
      items: [
        "Beim Erstellen des Spiels wählen Sie eine Edition mit 84 Karten aus dem Arbeitsalltag dieser Berufe, jede in eigener Farbe und in allen 5 Sprachen (bis zu 9 Spieler). In der klassischen Edition sind zwölf Karten konkreter formuliert.",
      ],
    },
    it: {
      title: "Tre edizioni per mestiere: Tester, Sviluppatore, Ops",
      items: [
        "Alla creazione della partita, scegliete un'edizione di 84 carte tratte dalla quotidianità di questi mestieri, ognuna con il suo colore, disponibile in tutte e 5 le lingue (fino a 9 giocatori). Nell'edizione classica, dodici carte sono riformulate per essere più concrete.",
      ],
    },
    es: {
      title: "Tres ediciones por oficio: Tester, Desarrollador, Ops",
      items: [
        "Al crear la partida, elige una edición de 84 cartas sacadas del día a día de estos oficios, cada una con su color, disponible en los 5 idiomas (hasta 9 jugadores). En la edición clásica, doce cartas se han reformulado para ser más concretas.",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Les cartes lues, retournées au vidéoprojecteur",
    items: [
      "En mode coopératif, le débat montre les cartes de la manche face cachée, dans l'ordre de parole. « Révéler les cartes » les retourne toutes d'un coup.",
    ],
    en: {
      title: "The cards read, turned over on the projector",
      items: [
        "In cooperative mode, the debate shows the round's cards face down, in speaking order. “Reveal the cards” turns them all over at once.",
      ],
    },
    de: {
      title: "Die gelesenen Karten, am Beamer aufgedeckt",
      items: [
        "Im kooperativen Modus zeigt die Debatte die Karten der Runde verdeckt, in der Redereihenfolge. „Karten aufdecken“ dreht sie alle auf einmal um.",
      ],
    },
    it: {
      title: "Le carte lette, girate al proiettore",
      items: [
        "In modalità cooperativa, il dibattito mostra le carte della manche coperte, nell'ordine di parola. «Rivela le carte» le gira tutte in una volta.",
      ],
    },
    es: {
      title: "Las cartas leídas, giradas en el proyector",
      items: [
        "En modo cooperativo, el debate muestra las cartas de la ronda boca abajo, en el orden de palabra. «Revelar las cartas» las gira todas a la vez.",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Écran de la manche réorganisé",
    items: [
      "Tout suit l'ordre du déroulé (qui commence, minuteur, joueurs), et sur ordinateur le minuteur reste visible en haut à droite. Sur téléphone, la préparation de la partie est plus courte.",
    ],
    en: {
      title: "Round screen reorganised",
      items: [
        "Everything follows the order of play (who starts, timer, players), and on a computer the timer stays visible at the top right. On phones, setting up the game is shorter.",
      ],
    },
    de: {
      title: "Rundenbildschirm neu geordnet",
      items: [
        "Alles folgt dem Ablauf (wer beginnt, Timer, Spieler), und am Computer bleibt der Timer oben rechts sichtbar. Auf dem Handy ist die Vorbereitung des Spiels kürzer.",
      ],
    },
    it: {
      title: "Schermata della manche riorganizzata",
      items: [
        "Tutto segue l'ordine di gioco (chi inizia, timer, giocatori) e sul computer il timer resta visibile in alto a destra. Sullo smartphone, la preparazione della partita è più breve.",
      ],
    },
    es: {
      title: "Pantalla de la ronda reorganizada",
      items: [
        "Todo sigue el orden del juego (quién empieza, temporizador, jugadores) y en el ordenador el temporizador queda visible arriba a la derecha. En el móvil, la preparación de la partida es más corta.",
      ],
    },
  },
  {
    date: "2026-12-06",
    title: "Un minuteur à votre goût",
    items: [
      "Trois styles (classique, horloge à flaps, tubes nixie), en minutes et secondes ou en secondes seules. Ils se règlent dans « Autres actions » du mode Présentation. L'écran ne se met plus en veille pendant que le minuteur tourne.",
    ],
    en: {
      title: "A timer to your taste",
      items: [
        "Three styles (classic, flip clock, nixie tubes), in minutes and seconds or in seconds only. Set them in “More actions” in Presentation mode. The screen no longer goes to sleep while the timer runs.",
      ],
    },
    de: {
      title: "Ein Timer nach Ihrem Geschmack",
      items: [
        "Drei Stile (klassisch, Klappzahlenuhr, Nixie-Röhren), in Minuten und Sekunden oder nur in Sekunden. Sie werden im Präsentationsmodus unter „Weitere Aktionen“ eingestellt. Der Bildschirm geht nicht mehr in den Ruhezustand, solange der Timer läuft.",
      ],
    },
    it: {
      title: "Un timer a vostro gusto",
      items: [
        "Tre stili (classico, orologio a palette, tubi nixie), in minuti e secondi o solo in secondi. Si impostano in «Altre azioni» in modalità Presentazione. Lo schermo non va più in standby mentre il timer scorre.",
      ],
    },
    es: {
      title: "Un temporizador a tu gusto",
      items: [
        "Tres estilos (clásico, reloj de paletas, tubos nixie), en minutos y segundos o solo en segundos. Se ajustan en «Otras acciones» del modo Presentación. La pantalla ya no entra en reposo mientras corre el temporizador.",
      ],
    },
  },
  {
    date: "2026-12-05",
    title: "Vidéoprojecteur : la partie étape par étape",
    items: [
      "En mode Présentation, la manche s'affiche une étape à la fois, en très grand (Rejoindre, Tour de parole, Débat, Vote, Résultat), puis le débrief et la fin de partie aussi. On passe d'une étape à l'autre avec les flèches ou une télécommande, et la barre d'espace lance le minuteur.",
      "Le Guide de l'animateur (QR code dans « Autres actions ») affiche le déroulé de chaque manche sur votre téléphone.",
    ],
    en: {
      title: "Projector: the game step by step",
      items: [
        "In Presentation mode, the round is shown one step at a time, very large (Join, Speaking turn, Debate, Vote, Result), and so are the debrief and the end of the game. Move between steps with the arrow keys or a presentation remote; the space bar starts the timer.",
        "The Facilitator's guide (QR code in “More actions”) shows the flow of each round on your phone.",
      ],
    },
    de: {
      title: "Beamer: das Spiel Schritt für Schritt",
      items: [
        "Im Präsentationsmodus wird die Runde Schritt für Schritt und sehr groß angezeigt (Beitreten, Redezug, Debatte, Abstimmung, Ergebnis), ebenso die Nachbesprechung und das Spielende. Mit den Pfeiltasten oder einer Präsentationsfernbedienung geht es von Schritt zu Schritt; die Leertaste startet den Timer.",
        "Der Leitfaden für die Spielleitung (QR-Code unter „Weitere Aktionen“) zeigt den Ablauf jeder Runde auf Ihrem Handy.",
      ],
    },
    it: {
      title: "Videoproiettore: la partita passo dopo passo",
      items: [
        "In modalità Presentazione, la manche si mostra un passo alla volta, in grande (Partecipa, Giro di parola, Dibattito, Voto, Risultato), e così anche il debriefing e la fine della partita. Si passa da un passo all'altro con le frecce o un telecomando di presentazione; la barra spaziatrice avvia il timer.",
        "La Guida dell'animatore (QR code in «Altre azioni») mostra lo svolgimento di ogni manche sul vostro telefono.",
      ],
    },
    es: {
      title: "Proyector: la partida paso a paso",
      items: [
        "En modo Presentación, la ronda se muestra paso a paso, en grande (Unirse, Turno de palabra, Debate, Votación, Resultado), y también el debriefing y el final de la partida. Se pasa de un paso a otro con las flechas o un mando de presentación; la barra espaciadora inicia el temporizador.",
        "La Guía del animador (código QR en «Otras acciones») muestra el desarrollo de cada ronda en tu teléfono.",
      ],
    },
  },
  {
    date: "2026-12-01",
    title: "Nouvel écran « Comment jouer ? »",
    items: ["L'objectif du jeu, la partie en 4 étapes illustrées et un encadré « Préparer l'atelier » pour l'animateur."],
    en: { title: "New “How to play” screen", items: ["The goal of the game, the game in 4 illustrated steps and a “Preparing the workshop” box for the facilitator."] },
    de: { title: "Neuer Bildschirm „Spielanleitung“", items: ["Das Ziel des Spiels, das Spiel in 4 bebilderten Schritten und ein Kasten „Den Workshop vorbereiten“ für die Spielleitung."] },
    it: { title: "Nuova schermata «Come si gioca?»", items: ["L'obiettivo del gioco, la partita in 4 passi illustrati e un riquadro «Preparare il workshop» per l'animatore."] },
    es: { title: "Nueva pantalla «¿Cómo se juega?»", items: ["El objetivo del juego, la partida en 4 pasos ilustrados y un recuadro «Preparar el taller» para el animador."] },
  },
  {
    date: "2026-11-30",
    title: "Mode Présentation pour le vidéoprojecteur",
    items: ["Sur ordinateur, les textes s'agrandissent et passent en plein écran pour que la salle lise de loin. Il s'active depuis le menu ☰."],
    en: { title: "Presentation mode for the projector", items: ["On a computer, text gets larger and goes full screen so the room can read from afar. Turn it on from the ☰ menu."] },
    de: { title: "Präsentationsmodus für den Beamer", items: ["Am Computer werden die Texte größer und im Vollbild angezeigt, damit der Raum sie aus der Ferne lesen kann. Er wird im Menü ☰ eingeschaltet."] },
    it: { title: "Modalità presentazione per il videoproiettore", items: ["Sul computer, i testi si ingrandiscono e passano a schermo intero perché la sala possa leggere da lontano. Si attiva dal menu ☰."] },
    es: { title: "Modo presentación para el proyector", items: ["En el ordenador, los textos se agrandan y pasan a pantalla completa para que la sala lea de lejos. Se activa desde el menú ☰."] },
  },
  {
    date: "2026-11-30",
    title: "Nouveau logo",
    items: ["Un masque d'agent secret aux yeux de pixels, prolongé par un circuit."],
    en: { title: "New logo", items: ["A secret agent's mask with pixel eyes, extended by a circuit."] },
    de: { title: "Neues Logo", items: ["Eine Geheimagentenmaske mit Pixelaugen, verlängert durch einen Schaltkreis."] },
    it: { title: "Nuovo logo", items: ["Una maschera da agente segreto con occhi di pixel, prolungata da un circuito."] },
    es: { title: "Nuevo logotipo", items: ["Una máscara de agente secreto con ojos de píxeles, prolongada por un circuito."] },
  },
  {
    date: "2026-11-30",
    title: "Un seul jeu de cartes",
    items: ["Plus de distinction entre le jeu de base et l'extension, ni dans le catalogue ni en partie."],
    en: { title: "A single deck", items: ["No more distinction between the base deck and the expansion, in the catalogue or in the game."] },
    de: { title: "Ein einziges Kartenspiel", items: ["Keine Unterscheidung mehr zwischen Grundspiel und Erweiterung, weder im Katalog noch im Spiel."] },
    it: { title: "Un solo mazzo", items: ["Nessuna distinzione tra il mazzo base e l'espansione, né nel catalogo né in partita."] },
    es: { title: "Una sola baraja", items: ["Ya no se distingue entre la baraja base y la expansión, ni en el catálogo ni en la partida."] },
  },
  {
    date: "2026-11-29",
    title: "Installer l'application",
    items: ["Une tuile de l'accueil ajoute Undercover au téléphone ou à l'ordinateur, et l'application fonctionne sans réseau. Un bandeau propose les mises à jour sans perdre la partie en cours."],
    en: { title: "Install the app", items: ["A tile on the home screen adds Undercover to your phone or computer, and the app works offline. A banner offers updates without losing the game in progress."] },
    de: { title: "App installieren", items: ["Eine Kachel auf der Startseite fügt Undercover dem Handy oder Computer hinzu, und die App funktioniert ohne Netz. Ein Banner bietet Updates an, ohne das laufende Spiel zu verlieren."] },
    it: { title: "Installare l'app", items: ["Un riquadro della home aggiunge Undercover al telefono o al computer, e l'app funziona senza rete. Un banner propone gli aggiornamenti senza perdere la partita in corso."] },
    es: { title: "Instalar la aplicación", items: ["Un recuadro de la pantalla de inicio añade Undercover al teléfono o al ordenador, y la aplicación funciona sin conexión. Un aviso propone las actualizaciones sin perder la partida en curso."] },
  },
  {
    date: "2026-11-24",
    title: "Plusieurs parties sur l'appareil",
    items: ["Chaque partie peut avoir un nom, et l'accueil les liste toutes."],
    en: { title: "Several games on the device", items: ["Each game can have a name, and the home screen lists them all."] },
    de: { title: "Mehrere Spiele auf dem Gerät", items: ["Jedes Spiel kann einen Namen erhalten, und die Startseite listet sie alle auf."] },
    it: { title: "Più partite sul dispositivo", items: ["Ogni partita può avere un nome, e la home le elenca tutte."] },
    es: { title: "Varias partidas en el dispositivo", items: ["Cada partida puede tener un nombre, y la pantalla de inicio las muestra todas."] },
  },
  {
    date: "2026-11-24",
    title: "Préparation simplifiée ou avancée",
    items: ["Avec une estimation de la durée de l'atelier."],
    en: { title: "Simple or advanced setup", items: ["With an estimate of how long the workshop will take."] },
    de: { title: "Vereinfachte oder erweiterte Vorbereitung", items: ["Mit einer Schätzung der Workshop-Dauer."] },
    it: { title: "Preparazione semplificata o avanzata", items: ["Con una stima della durata del workshop."] },
    es: { title: "Preparación simplificada o avanzada", items: ["Con una estimación de la duración del taller."] },
  },
  {
    date: "2026-11-24",
    title: "Déclarer l'atelier",
    items: ["Le formulaire de l'organisation s'ouvre déjà rempli, sans aucun prénom."],
    en: { title: "Register the workshop", items: ["The organisation's form opens already filled in, without any first names."] },
    de: { title: "Workshop melden", items: ["Das Formular der Organisation öffnet sich bereits ausgefüllt, ohne Vornamen."] },
    it: { title: "Dichiarare il workshop", items: ["Il modulo dell'organizzazione si apre già compilato, senza alcun nome."] },
    es: { title: "Declarar el taller", items: ["El formulario de la organización se abre ya rellenado, sin ningún nombre."] },
  },
  {
    date: "2026-11-23",
    title: "Le jeu en cinq langues",
    items: ["Français, anglais, allemand, italien et espagnol, pour l'interface, l'aide et les cartes. Dans une même partie, chacun joue dans sa langue."],
    en: { title: "The game in five languages", items: ["French, English, German, Italian and Spanish, for the interface, the help and the cards. In the same game, everyone plays in their own language."] },
    de: { title: "Das Spiel in fünf Sprachen", items: ["Französisch, Englisch, Deutsch, Italienisch und Spanisch, für Oberfläche, Hilfe und Karten. Im selben Spiel spielt jeder in seiner Sprache."] },
    it: { title: "Il gioco in cinque lingue", items: ["Francese, inglese, tedesco, italiano e spagnolo, per l'interfaccia, la guida e le carte. Nella stessa partita, ognuno gioca nella propria lingua."] },
    es: { title: "El juego en cinco idiomas", items: ["Francés, inglés, alemán, italiano y español, para la interfaz, la ayuda y las cartas. En una misma partida, cada uno juega en su idioma."] },
  },
  {
    date: "2026-11-17",
    title: "Édition Product Owner",
    items: ["Une édition spéciale aux cartes tirées du quotidien des PO."],
    en: { title: "Product Owner edition", items: ["A special edition with cards drawn from the daily work of POs."] },
    de: { title: "Product-Owner-Edition", items: ["Eine Sonderedition mit Karten aus dem Arbeitsalltag von POs."] },
    it: { title: "Edizione Product Owner", items: ["Un'edizione speciale con carte tratte dalla quotidianità dei PO."] },
    es: { title: "Edición Product Owner", items: ["Una edición especial con cartas sacadas del día a día de los PO."] },
  },
  {
    date: "2026-11-17",
    title: "Undercovers plus difficiles à repérer",
    items: ["6 cartes par règle d'or, en trois niveaux de difficulté."],
    en: { title: "Undercovers harder to spot", items: ["6 cards per golden rule, in three difficulty levels."] },
    de: { title: "Undercover schwerer zu erkennen", items: ["6 Karten pro goldener Regel, in drei Schwierigkeitsstufen."] },
    it: { title: "Undercover più difficili da individuare", items: ["6 carte per regola d'oro, in tre livelli di difficoltà."] },
    es: { title: "Undercovers más difíciles de detectar", items: ["6 cartas por regla de oro, en tres niveles de dificultad."] },
  },
  {
    date: "2026-11-17",
    title: "Les « civils » deviennent des « équipiers »",
    items: ["Un terme plus clair pour celles et ceux qui ne connaissent pas le jeu d'origine."],
    en: { title: "“Civilians” become “teammates”", items: ["A clearer term for those who don't know the original game."] },
    de: { title: "Aus „Zivilisten“ werden „Teammitglieder“", items: ["Ein klarerer Begriff für alle, die das Originalspiel nicht kennen."] },
    it: { title: "I «civili» diventano «compagni di squadra»", items: ["Un termine più chiaro per chi non conosce il gioco originale."] },
    es: { title: "Los «civiles» pasan a ser «compañeros»", items: ["Un término más claro para quienes no conocen el juego original."] },
  },
  {
    date: "2026-11-06",
    title: "Retours d'utilisateurs",
    items: ["La carte se retourne d'une touche, deux joueurs n'ont jamais la même carte dans une manche, et le jeu va jusqu'à 10 joueurs. La page « Nouveautés » et l'export Excel du catalogue apparaissent aussi."],
    en: { title: "User feedback", items: ["The card turns over with one tap, two players never get the same card in a round, and the game goes up to 10 players. The “What's new” page and the catalogue's Excel export also arrive."] },
    de: { title: "Rückmeldungen der Nutzer", items: ["Die Karte dreht sich mit einem Tippen um, zwei Spieler haben in einer Runde nie dieselbe Karte, und das Spiel geht bis 10 Spieler. Dazu kommen die Seite „Neuigkeiten“ und der Excel-Export des Katalogs."] },
    it: { title: "Riscontri degli utenti", items: ["La carta si gira con un tocco, due giocatori non hanno mai la stessa carta in una manche e il gioco arriva fino a 10 giocatori. Arrivano anche la pagina «Novità» e l'esportazione Excel del catalogo."] },
    es: { title: "Comentarios de los usuarios", items: ["La carta se gira con un toque, dos jugadores nunca tienen la misma carta en una ronda y el juego llega hasta 10 jugadores. Llegan también la página «Novedades» y la exportación a Excel del catálogo."] },
  },
  {
    date: "2026-10-27",
    title: "Une carte par undercover",
    items: ["Avec 2 undercovers, chacun peut avoir sa propre carte."],
    en: { title: "One card per undercover", items: ["With 2 undercovers, each can have their own card."] },
    de: { title: "Eine Karte pro Undercover", items: ["Bei 2 Undercover kann jeder seine eigene Karte haben."] },
    it: { title: "Una carta per undercover", items: ["Con 2 undercover, ognuno può avere la propria carta."] },
    es: { title: "Una carta por undercover", items: ["Con 2 undercovers, cada uno puede tener su propia carta."] },
  },
  {
    date: "2026-10-26",
    title: "Extension métiers de l'assurance",
    items: ["88 nouvelles cartes."],
    en: { title: "Insurance jobs expansion", items: ["88 new cards."] },
    de: { title: "Erweiterung Versicherungsberufe", items: ["88 neue Karten."] },
    it: { title: "Espansione mestieri delle assicurazioni", items: ["88 nuove carte."] },
    es: { title: "Expansión oficios de los seguros", items: ["88 cartas nuevas."] },
  },
  {
    date: "2026-10-26",
    title: "Fin de partie",
    items: ["Chaque manche se rouvre pour revoir qui avait quelle carte."],
    en: { title: "End of the game", items: ["Each round can be reopened to see who had which card."] },
    de: { title: "Spielende", items: ["Jede Runde lässt sich wieder öffnen, um zu sehen, wer welche Karte hatte."] },
    it: { title: "Fine partita", items: ["Ogni manche si riapre per rivedere chi aveva quale carta."] },
    es: { title: "Final de la partida", items: ["Cada ronda se puede reabrir para ver quién tenía cada carta."] },
  },
  {
    date: "2026-10-24",
    title: "Retours des premiers ateliers",
    items: ["Le rôle d'undercover et le premier joueur tournent à chaque manche. Le mode compétitif apporte des conseils de bluff, et chaque règle d'or a ses questions de débrief, avec un minuteur."],
    en: { title: "Feedback from the first workshops", items: ["The undercover role and the first player rotate each round. Competitive mode brings bluffing tips, and each golden rule has its own debrief questions, with a timer."] },
    de: { title: "Rückmeldungen aus den ersten Workshops", items: ["Die Undercover-Rolle und der erste Spieler wechseln jede Runde. Der kompetitive Modus bringt Bluff-Tipps, und jede goldene Regel hat ihre eigenen Fragen zur Nachbesprechung, mit Timer."] },
    it: { title: "Riscontri dei primi workshop", items: ["Il ruolo di undercover e il primo giocatore cambiano a ogni manche. La modalità competitiva porta consigli per bluffare, e ogni regola d'oro ha le sue domande di debriefing, con un timer."] },
    es: { title: "Comentarios de los primeros talleres", items: ["El papel de undercover y el primer jugador rotan en cada ronda. El modo competitivo trae consejos para farolear, y cada regla de oro tiene sus preguntas de debriefing, con temporizador."] },
  },
  {
    date: "2026-10-22",
    title: "Grand écran",
    items: ["La mise en page s'adapte aux grands écrans et au vidéoprojecteur."],
    en: { title: "Big screen", items: ["The layout adapts to large screens and projectors."] },
    de: { title: "Großer Bildschirm", items: ["Das Layout passt sich großen Bildschirmen und dem Beamer an."] },
    it: { title: "Grande schermo", items: ["L'impaginazione si adatta ai grandi schermi e al videoproiettore."] },
    es: { title: "Pantalla grande", items: ["El diseño se adapta a las pantallas grandes y al proyector."] },
  },
  {
    date: "2026-10-21",
    title: "Modes de jeu et low-tech",
    items: ["Modes coopératif et compétitif, dos de cartes illustrés pour les 7 règles d'or, et un mode low-tech sobre et léger."],
    en: { title: "Game modes and low-tech", items: ["Cooperative and competitive modes, illustrated card backs for the 7 golden rules, and a plain, lightweight low-tech mode."] },
    de: { title: "Spielmodi und Low-Tech", items: ["Kooperativer und kompetitiver Modus, illustrierte Kartenrückseiten für die 7 goldenen Regeln und ein schlichter, leichter Low-Tech-Modus."] },
    it: { title: "Modalità di gioco e low-tech", items: ["Modalità cooperativa e competitiva, retri delle carte illustrati per le 7 regole d'oro e una modalità low-tech sobria e leggera."] },
    es: { title: "Modos de juego y low-tech", items: ["Modos cooperativo y competitivo, reversos de cartas ilustrados para las 7 reglas de oro y un modo low-tech sobrio y ligero."] },
  },
  {
    date: "2026-10-20",
    title: "Première version",
    items: ["Le jeu de cartes « IA responsable » se joue sur les appareils des participants, qui rejoignent la partie avec un QR code."],
    en: { title: "First version", items: ["The “Responsible AI” card game is played on participants' devices; they join the game with a QR code."] },
    de: { title: "Erste Version", items: ["Das Kartenspiel „Verantwortungsvolle KI“ wird auf den Geräten der Teilnehmenden gespielt, die dem Spiel per QR-Code beitreten."] },
    it: { title: "Prima versione", items: ["Il gioco di carte «IA responsabile» si gioca sui dispositivi dei partecipanti, che entrano nella partita con un QR code."] },
    es: { title: "Primera versión", items: ["El juego de cartas «IA responsable» se juega en los dispositivos de los participantes, que se unen a la partida con un código QR."] },
  },
];

export const LATEST_CHANGE = CHANGELOG[0].date;
