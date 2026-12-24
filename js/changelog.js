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
    date: "2026-12-24",
    title: "La table de l'animateur",
    items: ["Sans le mode Présentation aussi, sur ordinateur comme sur téléphone, la manche, le débrief et la fin de partie se jouent sur le tapis, à la couleur de la règle d'or. Sur téléphone, le QR code passe en bas une fois la partie lancée.", "Quand un vote ne trouve pas la pratique infiltrée, les cartes gardent leur taille au retour au débat."],
    en: { title: "The facilitator's table", items: ["Without Presentation mode too, on a computer or a phone, the round, the debrief and the end of the game are played on the felt, in the colour of the golden rule. On a phone, the QR code moves to the bottom once the game is under way.", "When a vote misses the rogue practice, the cards keep their size when the debate resumes."] },
    de: { title: "Der Tisch der Spielleitung", items: ["Auch ohne Präsentationsmodus, am Computer wie auf dem Handy, finden Runde, Nachbesprechung und Spielende auf dem Spieltuch statt, in der Farbe der goldenen Regel. Auf dem Handy rückt der QR-Code nach unten, sobald das Spiel läuft.", "Wenn eine Abstimmung die eingeschleuste Praxis nicht findet, behalten die Karten bei der Rückkehr zur Debatte ihre Größe."] },
    it: { title: "Il tavolo dell'animatore", items: ["Anche senza la modalità presentazione, su computer e telefono, la manche, il debriefing e la fine della partita si giocano sul tappeto, nel colore della regola d'oro. Sul telefono, il codice QR passa in basso una volta iniziata la partita.", "Quando un voto non trova la pratica infiltrata, le carte mantengono la loro dimensione al ritorno al dibattito."] },
    es: { title: "La mesa del animador", items: ["También sin el modo presentación, en ordenador y en móvil, la ronda, el debate final y el fin de la partida se juegan sobre el tapete, con el color de la regla de oro. En el móvil, el código QR pasa abajo una vez empezada la partida.", "Cuando una votación no da con la práctica infiltrada, las cartas conservan su tamaño al volver al debate."] },
  },
  {
    date: "2026-12-24",
    title: "Un nouvel accueil",
    items: [
      "L'accueil devient la couverture du jeu : le titre, créer ou rejoindre une partie, et les sept règles d'or en éventail.",
      "L'aide, le catalogue des cartes, les nouveautés, la reprise d'une partie et le guide de l'animateur suivent le même style.",
    ],
    en: { title: "A new home screen", items: ["The home screen becomes the cover of the game: the title, create or join a game, and the seven golden rules fanned out.", "The help, the card catalogue, the news, resuming a game and the facilitator's guide follow the same style."] },
    de: { title: "Eine neue Startseite", items: ["Die Startseite wird zum Titelbild des Spiels: der Titel, Spiel erstellen oder beitreten, und die sieben goldenen Regeln als Fächer.", "Spielanleitung, Kartenübersicht, Neuigkeiten, das Fortsetzen eines Spiels und der Leitfaden für die Spielleitung folgen demselben Stil."] },
    it: { title: "Una nuova pagina iniziale", items: ["La pagina iniziale diventa la copertina del gioco: il titolo, creare o raggiungere una partita, e le sette regole d'oro a ventaglio.", "L'aiuto, il catalogo delle carte, le novità, la ripresa di una partita e la guida dell'animatore seguono lo stesso stile."] },
    es: { title: "Una nueva página de inicio", items: ["El inicio se convierte en la portada del juego: el título, crear una partida o unirse a ella, y las siete reglas de oro en abanico.", "La ayuda, el catálogo de cartas, las novedades, la reanudación de una partida y la guía del animador siguen el mismo estilo."] },
  },
  {
    date: "2026-12-23",
    title: "Préparez la table",
    items: ["La création de partie est plus simple à lire : le groupe, les joueurs et les manches d'abord, et les règles d'or se choisissent en touchant leurs cartes."],
    en: { title: "Set the table", items: ["Creating a game is easier to read: group, players and rounds come first, and you choose the golden rules by tapping their cards."] },
    de: { title: "Tisch vorbereiten", items: ["Das Erstellen eines Spiels ist übersichtlicher: zuerst Gruppe, Spieler und Runden, und die goldenen Regeln werden durch Antippen ihrer Karten ausgewählt."] },
    it: { title: "Preparate il tavolo", items: ["La creazione della partita è più facile da leggere: prima il gruppo, i giocatori e le manche, e le regole d'oro si scelgono toccando le loro carte."] },
    es: { title: "Preparad la mesa", items: ["Crear una partida es más fácil de leer: primero el grupo, los jugadores y las rondas, y las reglas de oro se eligen tocando sus cartas."] },
  },
  {
    date: "2026-12-23",
    title: "Le téléphone devient la main du joueur",
    items: [
      "Sur le téléphone, chaque manche prend la couleur de sa règle d'or. La carte et son bouton tiennent sur un écran, avec un texte plus grand.",
      "« Mes soupçons » s'ouvre d'un bouton sous la carte, qui se cache toute seule à ce moment-là.",
    ],
    en: {
      title: "The phone becomes the player's hand",
      items: [
        "On the phone, each round takes the colour of its golden rule. The card and its button fit on one screen, with larger text.",
        "“My suspicions” opens from a button under the card, which hides itself at that moment.",
      ],
    },
    de: {
      title: "Das Handy wird zur Spielhand",
      items: [
        "Auf dem Handy nimmt jede Runde die Farbe ihrer goldenen Regel an. Karte und Schaltfläche passen auf einen Bildschirm, der Text ist größer.",
        "„Mein Verdacht“ öffnet sich über eine Schaltfläche unter der Karte, die sich dabei von selbst verdeckt.",
      ],
    },
    it: {
      title: "Il telefono diventa la mano del giocatore",
      items: [
        "Sul telefono, ogni manche prende il colore della sua regola d'oro. La carta e il suo pulsante stanno in una schermata, con un testo più grande.",
        "«I miei sospetti» si apre con un pulsante sotto la carta, che in quel momento si nasconde da sola.",
      ],
    },
    es: {
      title: "El teléfono se convierte en la mano del jugador",
      items: [
        "En el teléfono, cada ronda toma el color de su regla de oro. La carta y su botón caben en una pantalla, con un texto más grande.",
        "«Mis sospechas» se abre con un botón debajo de la carta, que se oculta sola en ese momento.",
      ],
    },
  },
  {
    date: "2026-12-23",
    title: "Le vidéoprojecteur devient la table",
    items: [
      "En mode Présentation, tout l'écran est maintenant la table de jeu, à la couleur de la règle d'or. Les textes sont plus grands et un seul bouton « Menu » réunit toutes les commandes.",
      "Au vote en coopératif, touchez la carte désignée : elle s'affiche en grand et l'équipe la retourne pour savoir si c'est la pratique infiltrée.",
      "La fin de partie tient en un seul écran : score, règles d'or travaillées et QR code des résultats.",
      "En mode coopératif, on ne cherche plus « l'undercover » mais « la pratique infiltrée » : c'est une carte qu'on démasque, pas une personne. Le mode compétitif garde l'undercover.",
    ],
    en: {
      title: "The projector becomes the table",
      items: [
        "In Presentation mode, the whole screen is now the game table, in the colour of the golden rule. Text is larger and a single “Menu” button holds every command.",
        "In the cooperative vote, tap the chosen card: it appears full size and the team turns it over to find out whether it is the rogue practice.",
        "The end of the game fits on one screen: score, golden rules covered and results QR code.",
        "In cooperative mode, you no longer look for “the undercover” but for “the rogue practice”: you unmask a card, not a person. Competitive mode keeps the undercover.",
      ],
    },
    de: {
      title: "Der Beamer wird zum Spieltisch",
      items: [
        "Im Präsentationsmodus ist jetzt der ganze Bildschirm der Spieltisch, in der Farbe der goldenen Regel. Die Texte sind größer, und eine einzige Schaltfläche „Menü“ enthält alle Befehle.",
        "Tippen Sie bei der kooperativen Abstimmung auf die gewählte Karte: Sie erscheint groß, und das Team dreht sie um, um zu sehen, ob es die eingeschleuste Praxis ist.",
        "Das Spielende passt auf einen Bildschirm: Punkte, behandelte goldene Regeln und QR-Code der Ergebnisse.",
        "Im kooperativen Modus wird nicht mehr „der Undercover“, sondern „die eingeschleuste Praxis“ gesucht: Entlarvt wird eine Karte, keine Person. Der kompetitive Modus behält den Undercover.",
      ],
    },
    it: {
      title: "Il proiettore diventa il tavolo",
      items: [
        "In modalità Presentazione, tutto lo schermo è ora il tavolo di gioco, nel colore della regola d'oro. I testi sono più grandi e un solo pulsante « Menu » riunisce tutti i comandi.",
        "Nel voto cooperativo, toccate la carta indicata: appare in grande e la squadra la gira per sapere se è la pratica infiltrata.",
        "La fine della partita sta in una sola schermata: punteggio, regole d'oro affrontate e QR code dei risultati.",
        "In modalità cooperativa non si cerca più « l'undercover » ma « la pratica infiltrata »: si smaschera una carta, non una persona. La modalità competitiva mantiene l'undercover.",
      ],
    },
    es: {
      title: "El proyector se convierte en la mesa",
      items: [
        "En modo Presentación, toda la pantalla es ahora la mesa de juego, del color de la regla de oro. Los textos son más grandes y un solo botón «Menú» reúne todos los comandos.",
        "En el voto cooperativo, tocad la carta señalada: aparece en grande y el equipo le da la vuelta para saber si es la práctica infiltrada.",
        "El final de la partida cabe en una sola pantalla: puntuación, reglas de oro trabajadas y código QR de los resultados.",
        "En modo cooperativo ya no se busca «el undercover», sino «la práctica infiltrada»: se desenmascara una carta, no a una persona. El modo competitivo conserva el undercover.",
      ],
    },
  },
  {
    date: "2026-12-11",
    title: "Vote en coopératif",
    items: ["Une fois les cartes révélées, le vote demande désormais « Quelle pratique enfreint la règle d'or ? » : l'équipe juge une pratique, pas une personne."],
    en: { title: "Cooperative vote", items: ["Once the cards are revealed, the vote now asks “Which practice breaks the golden rule?”: the team judges a practice, not a person."] },
    de: { title: "Abstimmung im kooperativen Modus", items: ["Sobald die Karten aufgedeckt sind, fragt die Abstimmung jetzt „Welche Praxis verstößt gegen die goldene Regel?“: Das Team beurteilt eine Praxis, keine Person."] },
    it: { title: "Voto in modalità cooperativa", items: ["Una volta rivelate le carte, il voto chiede ora « Quale pratica viola la regola d'oro? »: la squadra giudica una pratica, non una persona."] },
    es: { title: "Voto en modo cooperativo", items: ["Una vez reveladas las cartas, el voto pregunta ahora «¿Qué práctica incumple la regla de oro?»: el equipo juzga una práctica, no a una persona."] },
  },
  {
    date: "2026-12-10",
    title: "Grands groupes : jouer en équipes",
    items: [
      "À la création, choisissez la taille de l'atelier. En « Grand groupe », les participants jouent en équipes, au moins un téléphone ou ordinateur par équipe, jusqu'à 10 équipes. Les noms sont déjà prêts (couleurs, fruits, animaux ou pierres précieuses), et restent modifiables. Le minuteur du débat y dure 3 minutes au lieu de 2.",
      "Au tour de parole, la consigne devient : « Chacun lit sa carte à voix haute. Soyez attentif aux différentes pratiques énoncées. »",
    ],
    en: {
      title: "Large groups: play in teams",
      items: [
        "When creating a game, choose the workshop size. In “Large group”, participants play in teams, at least one phone or computer per team, up to 10 teams. Names are ready (colours, fruits, animals or gemstones) and can still be edited. The debate timer then lasts 3 minutes instead of 2.",
        "During the speaking turn, the instruction now reads: “Everyone reads their card aloud. Pay attention to the different practices described.”",
      ],
    },
    de: {
      title: "Große Gruppen: in Teams spielen",
      items: [
        "Wählen Sie beim Erstellen die Größe des Workshops. In „Große Gruppe“ spielen die Teilnehmenden in Teams, mindestens ein Handy oder Computer pro Team, bis zu 10 Teams. Die Namen sind vorbereitet (Farben, Früchte, Tiere oder Edelsteine) und lassen sich ändern. Der Debatten-Timer läuft dann 3 statt 2 Minuten.",
        "In der Sprechrunde lautet die Anweisung jetzt: „Alle lesen ihre Karte laut vor. Achtet auf die verschiedenen genannten Praktiken.“",
      ],
    },
    it: {
      title: "Grandi gruppi: giocare a squadre",
      items: [
        "Alla creazione, scegliete la dimensione del workshop. In « Grande gruppo », i partecipanti giocano a squadre, almeno un telefono o computer per squadra, fino a 10 squadre. I nomi sono pronti (colori, frutta, animali o pietre preziose) e restano modificabili. Il timer del dibattito dura allora 3 minuti invece di 2.",
        "Nel giro di parola, la consegna diventa: « Ognuno legge la propria carta ad alta voce. Fate attenzione alle diverse pratiche enunciate. »",
      ],
    },
    es: {
      title: "Grupos grandes: jugar por equipos",
      items: [
        "Al crear la partida, elegid el tamaño del taller. En «Grupo grande», los participantes juegan por equipos, al menos un teléfono u ordenador por equipo, hasta 10 equipos. Los nombres están listos (colores, frutas, animales o piedras preciosas) y se pueden modificar. El temporizador del debate dura entonces 3 minutos en lugar de 2.",
        "En el turno de palabra, la consigna pasa a ser: «Cada uno lee su carta en voz alta. Prestad atención a las distintas prácticas enunciadas.»",
      ],
    },
  },
  {
    date: "2026-12-09",
    title: "Reprendre une partie après une panne",
    items: [
      "L'ordinateur de l'animateur a lâché ? Sous sa carte, un joueur ouvre « L'animateur a besoin de votre aide pour récupérer la partie ? » et lit le code et la manche à voix haute. Sur l'accueil, « Reprendre une partie avec son code » relance la partie à cette manche, avec les mêmes cartes.",
    ],
    en: {
      title: "Resume a game after a breakdown",
      items: [
        "The facilitator's computer gave up? Below their card, a player opens “The facilitator needs your help to recover the game?” and reads the code and round out loud. On the home page, “Resume a game from its code” restarts the game at that round, with the same cards.",
      ],
    },
    de: {
      title: "Ein Spiel nach einem Ausfall fortsetzen",
      items: [
        "Der Computer der Spielleitung ist ausgefallen? Unter der Karte öffnet eine Person „Die Spielleitung braucht Ihre Hilfe, um das Spiel wiederherzustellen?“ und liest Code und Runde laut vor. Auf der Startseite setzt „Ein Spiel mit seinem Code fortsetzen“ das Spiel in dieser Runde fort, mit denselben Karten.",
      ],
    },
    it: {
      title: "Riprendere una partita dopo un guasto",
      items: [
        "Il computer dell'animatore si è bloccato? Sotto la sua carta, un giocatore apre « L'animatore ha bisogno del vostro aiuto per recuperare la partita? » e legge ad alta voce codice e turno. Nella home, « Riprendere una partita dal suo codice » riparte da quel turno, con le stesse carte.",
      ],
    },
    es: {
      title: "Retomar una partida tras un fallo",
      items: [
        "¿Falló el ordenador del animador? Bajo su carta, un jugador abre «¿El animador necesita su ayuda para recuperar la partida?» y lee en voz alta el código y la ronda. En el inicio, «Retomar una partida con su código» reanuda la partida en esa ronda, con las mismas cartas.",
      ],
    },
  },
  {
    date: "2026-12-09",
    title: "Vidéoprojecteur : une caméra filme la table",
    items: [
      "La table garde sa taille d'une étape à l'autre : au Débat, la caméra la filme de biais et découvre le minuteur. Les cartes révélées, plus grandes, se lisent de loin.",
    ],
    en: {
      title: "Projector: a camera films the table",
      items: [
        "The table keeps its size from one step to the next: at the Debate, the camera films it at an angle and reveals the timer. Revealed cards are larger and readable from afar.",
      ],
    },
    de: {
      title: "Beamer: eine Kamera filmt den Tisch",
      items: [
        "Der Tisch behält seine Größe von Schritt zu Schritt: In der Diskussion filmt ihn die Kamera schräg und zeigt den Timer. Aufgedeckte Karten sind größer und von Weitem lesbar.",
      ],
    },
    it: {
      title: "Proiettore: una telecamera riprende il tavolo",
      items: [
        "Il tavolo mantiene la sua dimensione da una fase all'altra: al Dibattito la telecamera lo riprende di sbieco e scopre il timer. Le carte rivelate, più grandi, si leggono da lontano.",
      ],
    },
    es: {
      title: "Proyector: una cámara filma la mesa",
      items: [
        "La mesa conserva su tamaño de una etapa a otra: en el Debate, la cámara la filma de lado y descubre el temporizador. Las cartas reveladas, más grandes, se leen de lejos.",
      ],
    },
  },
  {
    date: "2026-12-09",
    title: "Débrief : parlons-en",
    items: [
      "Une invitation courte par règle d'or pour raconter une situation vécue, plutôt que des questions d'analyse.",
      "Les noms des règles d'or ne sont plus jamais coupés au milieu d'un mot.",
    ],
    en: {
      title: "Debrief: let's talk about it",
      items: [
        "One short prompt per golden rule to share a real-life situation, rather than analysis questions.",
        "Golden rule names are never split in the middle of a word any more.",
      ],
    },
    de: {
      title: "Nachbesprechung: Reden wir darüber",
      items: [
        "Ein kurzer Impuls pro goldener Regel, um eine erlebte Situation zu erzählen, statt Analysefragen.",
        "Die Namen der goldenen Regeln werden nicht mehr mitten im Wort getrennt.",
      ],
    },
    it: {
      title: "Debriefing: parliamone",
      items: [
        "Un invito breve per regola d'oro a raccontare una situazione vissuta, al posto delle domande di analisi.",
        "I nomi delle regole d'oro non vengono più spezzati a metà parola.",
      ],
    },
    es: {
      title: "Debate final: hablemos de ello",
      items: [
        "Una invitación corta por regla de oro para contar una situación vivida, en lugar de preguntas de análisis.",
        "Los nombres de las reglas de oro ya no se cortan en mitad de una palabra.",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Vidéoprojecteur : la manche sur une table de jeu",
    items: [
      "Les joueurs sont assis autour d'une table : QR code au centre pour rejoindre, cartes face cachée au tour de parole, révélées au Débat, vote en touchant une carte, points sur une piste de score.",
      "La barre des étapes se fait discrète et les passages d'une étape à l'autre sont plus doux.",
      "Sur son téléphone, chaque joueur voit son rang de parole et tient un carnet « Mes soupçons ».",
    ],
    en: {
      title: "Projector: the round on a game table",
      items: [
        "Players sit around a table: QR code in the middle to join, cards face down during the reading turn, revealed at the Debate, vote by tapping a card, points on a score track.",
        "The step bar steps back and moving from one step to the next is smoother.",
        "On their phone, each player sees their place in the speaking order and keeps a “My suspicions” notebook.",
      ],
    },
    de: {
      title: "Beamer: die Runde an einem Spieltisch",
      items: [
        "Die Personen sitzen an einem Tisch: QR-Code in der Mitte zum Beitreten, Karten verdeckt beim Vorlesen, aufgedeckt in der Debatte, Abstimmung durch Antippen einer Karte, Punkte auf einer Punkteleiste.",
        "Die Schrittleiste nimmt sich zurück, und die Übergänge zwischen den Schritten sind sanfter.",
        "Auf dem Handy sieht jede Person ihre Position in der Redereihenfolge und führt ein Notizbuch „Mein Verdacht“.",
      ],
    },
    it: {
      title: "Videoproiettore: la manche su un tavolo da gioco",
      items: [
        "I giocatori siedono intorno a un tavolo: QR code al centro per entrare, carte coperte durante il giro di parola, rivelate al Dibattito, voto toccando una carta, punti su una pista del punteggio.",
        "La barra delle fasi si fa discreta e i passaggi da una fase all'altra sono più morbidi.",
        "Sul telefono, ogni giocatore vede il suo turno di parola e tiene un taccuino «I miei sospetti».",
      ],
    },
    es: {
      title: "Proyector: la ronda en una mesa de juego",
      items: [
        "Los jugadores se sientan alrededor de una mesa: código QR en el centro para unirse, cartas boca abajo en el turno de palabra, reveladas en el Debate, voto tocando una carta, puntos en una pista de puntuación.",
        "La barra de etapas se vuelve discreta y el paso de una etapa a otra es más suave.",
        "En su teléfono, cada jugador ve su turno de palabra y lleva un cuaderno «Mis sospechas».",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Mode Mégamix",
    items: [
      "Cochez plusieurs éditions : chaque manche mêle leurs cartes. Le code de partie passe à 12 caractères, en 3 groupes de 4 ; les parties plus anciennes sont à recréer.",
    ],
    en: {
      title: "Mix mode",
      items: [
        "Tick several editions: each round mixes their cards. The game code grows to 12 characters, in 3 groups of 4; older games need to be created again.",
      ],
    },
    de: {
      title: "Modus Mischung",
      items: [
        "Wählen Sie mehrere Editionen: Jede Runde mischt ihre Karten. Der Spielcode hat jetzt 12 Zeichen in 3 Vierergruppen; ältere Spiele müssen neu erstellt werden.",
      ],
    },
    it: {
      title: "Modalità Mix",
      items: [
        "Spuntate più edizioni: ogni manche ne mescola le carte. Il codice della partita passa a 12 caratteri, in 3 gruppi da 4; le partite precedenti vanno ricreate.",
      ],
    },
    es: {
      title: "Modo Mezcla",
      items: [
        "Marcad varias ediciones: cada ronda mezcla sus cartas. El código de partida pasa a 12 caracteres, en 3 grupos de 4; las partidas anteriores hay que volver a crearlas.",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Préparation et fin de partie",
    items: [
      "La case « Déclarer l'atelier » est proposée partout, application installée comprise, et se souvient du dernier choix.",
      "Un réglage à corriger (nombre de joueurs, édition sans assez de cartes) est signalé tout de suite, en rouge.",
      "Une manche interrompue ne compte plus dans le score, et une étape « À retenir » clôt la partie.",
      "Sur les cartes, les personnes et les IA qui agissent sont en gras, et « Hors de cause » remplace « disculpé ».",
    ],
    en: {
      title: "Game setup and end of game",
      items: [
        "The “Log this workshop” box is offered everywhere, installed app included, and remembers your last choice.",
        "A setting to fix (number of players, edition without enough cards) is flagged straight away, in red.",
        "An interrupted round no longer counts towards the score, and a “Takeaways” step closes the game.",
        "On the cards, the people and AIs who act are in bold, and words are no longer split at the end of a line.",
      ],
    },
    de: {
      title: "Vorbereitung und Spielende",
      items: [
        "Das Kästchen „Workshop melden“ wird überall angeboten, auch in der installierten App, und merkt sich die letzte Wahl.",
        "Eine zu korrigierende Einstellung (Anzahl der Personen, Edition mit zu wenigen Karten) wird sofort rot markiert.",
        "Eine abgebrochene Runde zählt nicht mehr zur Punktzahl, und ein Schritt „Zum Mitnehmen“ schließt das Spiel ab.",
        "Auf den Karten sind die handelnden Personen und KIs fett gedruckt, und Wörter werden am Zeilenende nicht mehr getrennt.",
      ],
    },
    it: {
      title: "Preparazione e fine della partita",
      items: [
        "La casella «Registra il workshop» è proposta ovunque, app installata compresa, e ricorda l'ultima scelta.",
        "Un'impostazione da correggere (numero di giocatori, edizione senza abbastanza carte) è segnalata subito, in rosso.",
        "Una manche interrotta non conta più nel punteggio, e una fase «Da ricordare» chiude la partita.",
        "Sulle carte, le persone e le IA che agiscono sono in grassetto, e «Fuori sospetto» sostituisce «scagionato».",
      ],
    },
    es: {
      title: "Preparación y fin de partida",
      items: [
        "La casilla «Registrar el taller» se ofrece en todas partes, aplicación instalada incluida, y recuerda la última elección.",
        "Un ajuste que corregir (número de jugadores, edición sin suficientes cartas) se señala enseguida, en rojo.",
        "Una ronda interrumpida ya no cuenta en la puntuación, y una etapa «Para recordar» cierra la partida.",
        "En las cartas, las personas y las IA que actúan aparecen en negrita, y «Fuera de sospecha» sustituye a «exculpado».",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Trois éditions métier : Testeur, Développeur, Ops",
    items: [
      "84 cartes chacune, tirées du quotidien de ces métiers, avec leur couleur et dans les 5 langues. Douze cartes de l'édition classique sont reformulées pour être plus concrètes.",
    ],
    en: {
      title: "Three job editions: Tester, Developer, Ops",
      items: [
        "84 cards each, drawn from the daily work of these jobs, each with its own colour and in all 5 languages. Twelve cards of the classic edition are reworded to be more concrete.",
      ],
    },
    de: {
      title: "Drei Berufseditionen: Tester, Entwicklung, Ops",
      items: [
        "Je 84 Karten aus dem Arbeitsalltag dieser Berufe, jede mit eigener Farbe und in allen 5 Sprachen. Zwölf Karten der klassischen Edition sind konkreter formuliert.",
      ],
    },
    it: {
      title: "Tre edizioni di mestiere: Tester, Sviluppatore, Ops",
      items: [
        "84 carte ciascuna, tratte dalla quotidianità di questi mestieri, con il proprio colore e nelle 5 lingue. Dodici carte dell'edizione classica sono riformulate per essere più concrete.",
      ],
    },
    es: {
      title: "Tres ediciones de oficio: Tester, Desarrollo, Ops",
      items: [
        "84 cartas cada una, sacadas del día a día de estos oficios, con su propio color y en los 5 idiomas. Doce cartas de la edición clásica se han reformulado para ser más concretas.",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Visite guidée pour les animateurs",
    items: [
      "Une tuile de l'accueil lance une partie de démonstration commentée, sans rien enregistrer.",
      "L'écran de la manche suit l'ordre du déroulé ; sur ordinateur, le minuteur reste en haut à droite.",
    ],
    en: {
      title: "Guided tour for facilitators",
      items: [
        "A tile on the home screen starts a commented demo game, without saving anything.",
        "The round screen follows the order of play; on a computer, the timer stays at the top right.",
      ],
    },
    de: {
      title: "Geführte Tour für die Spielleitung",
      items: [
        "Eine Kachel auf der Startseite startet ein kommentiertes Demo-Spiel, ohne etwas zu speichern.",
        "Der Rundenbildschirm folgt dem Ablauf; am Computer bleibt der Timer oben rechts.",
      ],
    },
    it: {
      title: "Visita guidata per gli animatori",
      items: [
        "Un riquadro della home avvia una partita dimostrativa commentata, senza salvare nulla.",
        "La schermata della manche segue l'ordine dello svolgimento; sul computer il timer resta in alto a destra.",
      ],
    },
    es: {
      title: "Visita guiada para animadores",
      items: [
        "Un mosaico de la pantalla de inicio lanza una partida de demostración comentada, sin guardar nada.",
        "La pantalla de la ronda sigue el orden del desarrollo; en ordenador, el temporizador queda arriba a la derecha.",
      ],
    },
  },
  {
    date: "2026-12-06",
    title: "Un minuteur à votre goût",
    items: [
      "Trois styles (classique, à flaps, nixie), réglables dans « Autres actions » du mode Présentation. L'écran ne se met plus en veille pendant le décompte.",
    ],
    en: {
      title: "A timer to your taste",
      items: [
        "Three styles (classic, flip clock, nixie), set in “More actions” in Presentation mode. The screen no longer goes to sleep during the countdown.",
      ],
    },
    de: {
      title: "Ein Timer nach Ihrem Geschmack",
      items: [
        "Drei Stile (klassisch, Fallblatt, Nixie), einstellbar unter „Weitere Aktionen“ im Präsentationsmodus. Der Bildschirm geht während des Countdowns nicht mehr in den Ruhezustand.",
      ],
    },
    it: {
      title: "Un timer su misura",
      items: [
        "Tre stili (classico, a palette, nixie), da impostare in «Altre azioni» della modalità Presentazione. Lo schermo non va più in standby durante il conto alla rovescia.",
      ],
    },
    es: {
      title: "Un temporizador a tu gusto",
      items: [
        "Tres estilos (clásico, de paletas, nixie), que se ajustan en «Otras acciones» del modo Presentación. La pantalla ya no entra en reposo durante la cuenta atrás.",
      ],
    },
  },
  {
    date: "2026-12-05",
    title: "Vidéoprojecteur : la partie étape par étape",
    items: [
      "En mode Présentation, la manche s'affiche une étape à la fois, en très grand : flèches ou télécommande pour avancer, barre d'espace pour le minuteur.",
      "Le Guide de l'animateur (QR code dans « Autres actions ») affiche le déroulé de chaque manche sur votre téléphone.",
    ],
    en: {
      title: "Projector: the game step by step",
      items: [
        "In Presentation mode, the round is shown one step at a time, very large: arrows or a remote to move on, space bar for the timer.",
        "The Facilitator's guide (QR code in “More actions”) shows the flow of each round on your phone.",
      ],
    },
    de: {
      title: "Beamer: das Spiel Schritt für Schritt",
      items: [
        "Im Präsentationsmodus wird die Runde Schritt für Schritt und sehr groß angezeigt: Pfeiltasten oder Fernbedienung zum Weiterschalten, Leertaste für den Timer.",
        "Der Leitfaden für die Spielleitung (QR-Code unter „Weitere Aktionen“) zeigt den Ablauf jeder Runde auf Ihrem Handy.",
      ],
    },
    it: {
      title: "Videoproiettore: la partita passo dopo passo",
      items: [
        "In modalità Presentazione, la manche si mostra una fase alla volta, in grande: frecce o telecomando per avanzare, barra spaziatrice per il timer.",
        "La Guida dell'animatore (QR code in «Altre azioni») mostra lo svolgimento di ogni manche sul vostro telefono.",
      ],
    },
    es: {
      title: "Proyector: la partida paso a paso",
      items: [
        "En modo Presentación, la ronda se muestra una etapa a la vez, en grande: flechas o mando para avanzar, barra espaciadora para el temporizador.",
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
