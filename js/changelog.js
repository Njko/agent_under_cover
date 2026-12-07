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
    date: "2026-12-07",
    title: "Les cartes lues, retournées au vidéoprojecteur",
    items: [
      "Au vidéoprojecteur, en mode coopératif, la phase « Débat » montre les cartes de la manche face cachée, côte à côte, dans l'ordre de parole. « Révéler les cartes » les retourne en une seconde, et chaque carte a son bouton « Désigner » en dessous. Avec beaucoup de joueurs, les cartes défilent en panorama.",
      "Sur l'écran habituel, « Afficher les cartes lues » se trouve sous « qui commence » et montre les cartes dans l'ordre de parole. L'œil à côté de chaque joueur disparaît.",
    ],
    en: {
      title: "The cards read, turned over on the projector",
      items: [
        "On the projector, in cooperative mode, the “Debate” step shows the round's cards face down, side by side, in speaking order. “Reveal the cards” turns them over in one second, and each card has its “Accuse” button underneath. With many players, the cards scroll as a panorama.",
        "On the usual screen, “Show the cards read” sits under “who starts” and shows the cards in speaking order. The eye next to each player is gone.",
      ],
    },
    de: {
      title: "Die gelesenen Karten, am Beamer aufgedeckt",
      items: [
        "Am Beamer zeigt der Schritt „Debatte“ im kooperativen Modus die Karten der Runde verdeckt nebeneinander, in der Redereihenfolge. „Karten aufdecken“ dreht sie in einer Sekunde um, und unter jeder Karte steht ihre Schaltfläche zum Benennen. Bei vielen Spielern laufen die Karten als Panorama.",
        "Auf dem üblichen Bildschirm steht „Gelesene Karten anzeigen“ unter „wer beginnt“ und zeigt die Karten in der Redereihenfolge. Das Auge neben jedem Spieler entfällt.",
      ],
    },
    it: {
      title: "Le carte lette, girate al proiettore",
      items: [
        "Al proiettore, in modalità cooperativa, la fase «Dibattito» mostra le carte della manche coperte, una accanto all'altra, nell'ordine di parola. «Rivela le carte» le gira in un secondo e ogni carta ha il suo pulsante per indicarla sotto. Con molti giocatori, le carte scorrono in panoramica.",
        "Nella schermata abituale, «Mostra le carte lette» si trova sotto «chi inizia» e mostra le carte nell'ordine di parola. L'occhio accanto a ogni giocatore scompare.",
      ],
    },
    es: {
      title: "Las cartas leídas, giradas en el proyector",
      items: [
        "En el proyector, en modo cooperativo, la fase «Debate» muestra las cartas de la ronda boca abajo, una al lado de otra, en el orden de palabra. «Revelar las cartas» les da la vuelta en un segundo, y cada carta tiene su botón para señalarla debajo. Con muchos jugadores, las cartas se desplazan en panorámica.",
        "En la pantalla habitual, «Mostrar las cartas leídas» está bajo «quién empieza» y muestra las cartas en el orden de palabra. El ojo junto a cada jugador desaparece.",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Options du minuteur à portée de main",
    items: [
      "Le style du minuteur (classique, à flaps, nixie) et son affichage (minutes et secondes, ou secondes) se règlent désormais depuis l'écran de l'animateur en mode Présentation, dans le menu « Autres actions ». Ils ne sont plus dans le menu des réglages d'affichage.",
      "Écran de la manche réorganisé dans l'ordre du déroulé : qui commence, le minuteur (sur ordinateur, toujours visible en haut à droite, au-dessus d'un QR code plus compact), puis les joueurs. Le score passe à côté du titre de la manche, sans son titre « Score de l'équipe », les prénoms s'affichent comme du texte (le crayon les modifie) et « Révéler et débriefer » devient un vrai bouton.",
      "« Supprimer la partie » ne se trouve plus que sur l'accueil (corbeille à côté de chaque partie).",
    ],
    en: {
      title: "Timer options at hand",
      items: [
        "The timer style (classic, flip clock, nixie) and its display (minutes and seconds, or seconds) are now set from the host screen in Presentation mode, in the “More actions” menu. They are no longer in the display settings menu.",
        "Round screen reorganised in the order of play: who starts, the timer (on a computer, always visible at the top right, above a more compact QR code), then the players. The score sits next to the round title, without its “Team score” heading, names show as text (the pencil edits them) and “Reveal and debrief” is now a real button.",
        "“Delete the game” is now only on the home screen (bin next to each game).",
      ],
    },
    de: {
      title: "Timer-Optionen griffbereit",
      items: [
        "Stil des Timers (klassisch, Klappzahlen, Nixie) und Anzeige (Minuten und Sekunden oder Sekunden) werden jetzt auf dem Bildschirm der Spielleitung eingestellt im Präsentationsmodus, im Menü „Weitere Aktionen“. Sie sind nicht mehr im Menü der Anzeigeeinstellungen.",
        "Rundenbildschirm in der Reihenfolge des Ablaufs: wer beginnt, der Timer (am Computer immer oben rechts sichtbar, über einem kompakteren QR-Code), dann die Spieler. Der Punktestand steht ohne Überschrift neben dem Rundentitel, die Namen erscheinen als Text (der Stift bearbeitet sie) und das Aufdecken ist jetzt eine richtige Schaltfläche.",
        "Das Löschen einer Partie ist nur noch auf der Startseite möglich (Papierkorb neben jeder Partie).",
      ],
    },
    it: {
      title: "Opzioni del timer a portata di mano",
      items: [
        "Lo stile del timer (classico, a palette, nixie) e la sua visualizzazione (minuti e secondi, o secondi) si regolano ora dalla schermata dell'animatore in modalità Presentazione, nel menu «Altre azioni». Non sono più nel menu delle impostazioni di visualizzazione.",
        "Schermata della manche riordinata secondo lo svolgimento: chi inizia, il timer (al computer sempre visibile in alto a destra, sopra un codice QR più compatto), poi i giocatori. Il punteggio è accanto al titolo della manche, senza intestazione, i nomi appaiono come testo (la matita li modifica) e il pulsante per rivelare è ora un vero pulsante.",
        "L'eliminazione di una partita è ora solo nella home (cestino accanto a ogni partita).",
      ],
    },
    es: {
      title: "Opciones del temporizador a mano",
      items: [
        "El estilo del temporizador (clásico, de paletas, nixie) y su visualización (minutos y segundos, o segundos) se ajustan ahora desde la pantalla del animador en modo Presentación, en el menú «Otras acciones». Ya no están en el menú de ajustes de visualización.",
        "Pantalla de la ronda reordenada según el desarrollo: quién empieza, el temporizador (en el ordenador, siempre visible arriba a la derecha, sobre un código QR más compacto) y luego los jugadores. La puntuación está junto al título de la ronda, sin encabezado, los nombres aparecen como texto (el lápiz los edita) y el botón para revelar es ahora un botón de verdad.",
        "Borrar una partida solo es posible desde la pantalla de inicio (papelera junto a cada partida).",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Préparation plus courte sur téléphone",
    items: [
      "Sur téléphone, le choix des règles d'or tient en une ligne (« 7 règles d'or choisies · Ordre aléatoire ») : touchez « Personnaliser » pour le modifier. Le bouton « Créer la partie » arrive bien plus vite.",
      "La case « Déclarer l'atelier en créant la partie » n'est plus cochée d'office : aucun onglet ne s'ouvre par surprise. La déclaration reste proposée en fin de partie.",
      "Pendant qu'un minuteur tourne, l'écran de l'animateur ne se met plus en veille : le signal de fin sonne à l'heure. Il redevient normal dès que le minuteur s'arrête ; les téléphones des joueurs ne sont pas concernés.",
      "Votre carte se retourne face cachée quand vous verrouillez le téléphone ou changez d'application.",
    ],
    en: {
      title: "Shorter setup on phones",
      items: [
        "On phones, the choice of golden rules fits on one line (“7 golden rules selected · Random order”): tap “Customise” to change it. The “Create the game” button comes much sooner.",
        "The “Log this workshop when creating the game” box is no longer ticked by default: no tab opens by surprise. Logging is still offered at the end of the game.",
        "While a timer is running, the facilitator's screen no longer goes to sleep, so the end signal rings on time. It goes back to normal as soon as the timer stops; players' phones are not affected.",
        "Your card turns face down when you lock your phone or switch apps.",
      ],
    },
    de: {
      title: "Kürzere Vorbereitung auf dem Handy",
      items: [
        "Auf dem Handy passt die Auswahl der goldenen Regeln in eine Zeile („7 goldene Regeln ausgewählt · Zufällige Reihenfolge“): Tippen Sie auf „Anpassen“, um sie zu ändern. Die Schaltfläche „Spiel erstellen“ kommt viel früher.",
        "Das Kästchen zur Meldung des Workshops ist nicht mehr standardmäßig angekreuzt: Es öffnet sich kein Tab mehr überraschend. Die Meldung wird weiterhin am Spielende angeboten.",
        "Solange ein Timer läuft, geht der Bildschirm der Spielleitung nicht in den Ruhezustand, damit das Endsignal pünktlich ertönt. Sobald der Timer stoppt, gilt wieder das normale Verhalten; die Handys der Spielenden sind nicht betroffen.",
        "Ihre Karte dreht sich verdeckt um, wenn Sie das Handy sperren oder die App wechseln.",
      ],
    },
    es: {
      title: "Preparación más corta en el móvil",
      items: [
        "En el móvil, la elección de las reglas de oro cabe en una línea («7 reglas de oro elegidas · Orden aleatorio»): toque «Personalizar» para cambiarla. El botón «Crear la partida» aparece mucho antes.",
        "La casilla «Registrar el taller al crear la partida» ya no está marcada por defecto: ya no se abre ninguna pestaña por sorpresa. El registro se sigue ofreciendo al final de la partida.",
        "Mientras un temporizador está en marcha, la pantalla del animador ya no se apaga, para que la señal final suene a tiempo. Vuelve a lo normal en cuanto el temporizador se detiene; los móviles de los jugadores no se ven afectados.",
        "Su carta se pone boca abajo cuando bloquea el móvil o cambia de aplicación.",
      ],
    },
    it: {
      title: "Preparazione più breve sullo smartphone",
      items: [
        "Sullo smartphone, la scelta delle regole d'oro sta in una riga («7 regole d'oro scelte · Ordine casuale»): tocca «Personalizza» per modificarla. Il pulsante «Crea la partita» arriva molto prima.",
        "La casella per dichiarare il workshop non è più spuntata di default: nessuna scheda si apre a sorpresa. La dichiarazione resta proposta a fine partita.",
        "Mentre un timer è in corso, lo schermo del facilitatore non va più in standby, così il segnale di fine suona in tempo. Torna normale appena il timer si ferma; gli smartphone dei giocatori non sono coinvolti.",
        "La tua carta si gira a faccia in giù quando blocchi lo smartphone o cambi app.",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Visite guidée pour les animateurs",
    items: [
      "Nouvelle tuile « Visite guidée » sur l'accueil : un projecteur parcourt l'application sur une partie de démonstration (préparation, manche, carte d'un joueur, débrief, résultats) et explique chaque élément. Rien n'est envoyé ni enregistré, et la partie de démonstration est effacée à la fin.",
    ],
    en: {
      title: "Guided tour for hosts",
      items: [
        "New “Guided tour” tile on the home screen: a spotlight walks through the app on a demo game (setup, round, a player's card, debrief, results) and explains each element. Nothing is sent or saved, and the demo game is deleted at the end.",
      ],
    },
    de: {
      title: "Geführte Tour für die Spielleitung",
      items: [
        "Neue Kachel „Geführte Tour“ auf der Startseite: Ein Spotlight führt an einer Demo-Partie durch die App (Vorbereitung, Runde, Karte eines Spielers, Nachbesprechung, Ergebnisse) und erklärt jedes Element. Nichts wird gesendet oder gespeichert, und die Demo-Partie wird am Ende gelöscht.",
      ],
    },
    it: {
      title: "Visita guidata per gli animatori",
      items: [
        "Nuovo riquadro «Visita guidata» nella home: un riflettore percorre l'app su una partita dimostrativa (preparazione, manche, carta di un giocatore, debriefing, risultati) e spiega ogni elemento. Nulla viene inviato né salvato, e la partita dimostrativa viene cancellata alla fine.",
      ],
    },
    es: {
      title: "Visita guiada para animadores",
      items: [
        "Nuevo recuadro «Visita guiada» en la pantalla de inicio: un foco recorre la aplicación con una partida de demostración (preparación, ronda, carta de un jugador, debriefing, resultados) y explica cada elemento. No se envía ni se guarda nada, y la partida de demostración se borra al final.",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Trois éditions métier : Testeur, Développeur, Ops",
    items: [
      "À la création de la partie, l'animateur peut choisir une édition Testeur, Développeur ou Ops, préparée pour un atelier : 84 cartes chacune, tirées du quotidien de ces métiers (Harmonia, GitHub Copilot, Secure GPT, Copilot 365). Ces cartes sont à valider en atelier et sont pour l'instant en français uniquement. Elles se jouent jusqu'à 9 joueurs.",
    ],
    en: {
      title: "Three job editions: Tester, Developer, Ops",
      items: [
        "When creating a game, the facilitator can pick a Tester, Developer or Ops edition, prepared for a workshop: 84 cards each, drawn from these jobs' daily work (Harmonia, GitHub Copilot, Secure GPT, Copilot 365). The cards are still to be validated in the workshop and are in French only for now. They play with up to 9 players.",
      ],
    },
    de: {
      title: "Drei Berufseditionen: Tester, Entwickler, Ops",
      items: [
        "Beim Anlegen einer Partie kann die Spielleitung eine Edition Tester, Entwickler oder Ops wählen, vorbereitet für einen Workshop: je 84 Karten aus dem Arbeitsalltag dieser Berufe (Harmonia, GitHub Copilot, Secure GPT, Copilot 365). Die Karten müssen im Workshop noch geprüft werden und sind vorerst nur auf Französisch. Sie sind für bis zu 9 Spieler.",
      ],
    },
    it: {
      title: "Tre edizioni per mestiere: Tester, Sviluppatore, Ops",
      items: [
        "Creando una partita, il facilitatore può scegliere un'edizione Tester, Sviluppatore o Ops, preparata per un workshop: 84 carte ciascuna, tratte dal lavoro quotidiano di questi mestieri (Harmonia, GitHub Copilot, Secure GPT, Copilot 365). Le carte sono da convalidare in workshop e per ora sono solo in francese. Si gioca fino a 9 giocatori.",
      ],
    },
    es: {
      title: "Tres ediciones por oficio: Tester, Desarrollador, Ops",
      items: [
        "Al crear una partida, el facilitador puede elegir una edición Tester, Desarrollador u Ops, preparada para un taller: 84 cartas cada una, sacadas del día a día de estos oficios (Harmonia, GitHub Copilot, Secure GPT, Copilot 365). Las cartas están pendientes de validar en el taller y por ahora solo están en francés. Se juega hasta con 9 jugadores.",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Cartes reformulées",
    items: [
      "Douze cartes de l'édition classique ont été reformulées après relecture : situations plus concrètes (sinistre auto, prime, Copilot 365) et infractions plus claires. Six cartes undercover, désormais plus faciles à repérer, changent de difficulté.",
    ],
    en: {
      title: "Reworded cards",
      items: [
        "Twelve cards in the classic edition were reworded after review: more concrete situations (car claims, premiums, Copilot 365) and clearer breaches. Six undercover cards, now easier to spot, change difficulty level.",
      ],
    },
    de: {
      title: "Überarbeitete Karten",
      items: [
        "Zwölf Karten der klassischen Edition wurden nach einer Durchsicht neu formuliert: konkretere Situationen (Kfz-Schaden, Prämie, Copilot 365) und klarere Verstöße. Sechs Undercover-Karten sind jetzt leichter zu erkennen und wechseln den Schwierigkeitsgrad.",
      ],
    },
    it: {
      title: "Carte riformulate",
      items: [
        "Dodici carte dell'edizione classica sono state riformulate dopo una revisione: situazioni più concrete (sinistro auto, premio, Copilot 365) e infrazioni più chiare. Sei carte undercover, ora più facili da individuare, cambiano livello di difficoltà.",
      ],
    },
    es: {
      title: "Cartas reformuladas",
      items: [
        "Doce cartas de la edición clásica se han reformulado tras una revisión: situaciones más concretas (siniestro de coche, prima, Copilot 365) e infracciones más claras. Seis cartas undercover, ahora más fáciles de detectar, cambian de nivel de dificultad.",
      ],
    },
  },
  {
    date: "2026-12-07",
    title: "Minuteur : en secondes si vous préférez",
    items: [
      "Dans le menu « Réglages d'affichage », l'animateur choisit l'affichage du minuteur : minutes et secondes (1:30) ou secondes seules (90). Le choix est mémorisé sur l'appareil et vaut pour tous les styles de minuteur, low-tech compris.",
    ],
    en: {
      title: "Timer: in seconds if you prefer",
      items: [
        "In the “Display settings” menu, the facilitator picks how the timer is shown: minutes and seconds (1:30) or seconds only (90). The choice is saved on the device and applies to every timer style, low-tech included.",
      ],
    },
    de: {
      title: "Timer: auf Wunsch in Sekunden",
      items: [
        "Im Menü „Anzeigeeinstellungen“ wählt die Spielleitung die Timer-Anzeige: Minuten und Sekunden (1:30) oder nur Sekunden (90). Die Wahl wird auf dem Gerät gespeichert und gilt für alle Timer-Stile, auch im Low-Tech-Modus.",
      ],
    },
    it: {
      title: "Timer: in secondi, se preferite",
      items: [
        "Nel menu «Impostazioni di visualizzazione», il facilitatore sceglie come mostrare il timer: minuti e secondi (1:30) o solo secondi (90). La scelta è salvata sul dispositivo e vale per tutti gli stili del timer, low-tech compresa.",
      ],
    },
    es: {
      title: "Temporizador: en segundos si lo prefieres",
      items: [
        "En el menú «Ajustes de visualización», el facilitador elige cómo se muestra el temporizador: minutos y segundos (1:30) o solo segundos (90). La elección se guarda en el dispositivo y vale para todos los estilos del temporizador, incluido el modo low-tech.",
      ],
    },
  },
  {
    date: "2026-12-06",
    title: "Minuteur : trois styles au choix",
    items: [
      "Dans le menu « Réglages d'affichage », l'animateur choisit le style du minuteur : classique, horloge à flaps façon réveil des années 80, ou tubes nixie à la lueur orangée. Le choix est mémorisé sur l'appareil et vaut pour le débat comme pour le débrief, au téléphone comme au vidéoprojecteur.",
      "Le mode low-tech garde toujours le minuteur classique.",
      "La barre de progression sous le minuteur disparaît : le cadran suffit.",
    ],
    en: {
      title: "Timer: three styles to choose from",
      items: [
        "In the “Display settings” menu, the facilitator picks the timer style: classic, an 80s-style flip clock, or glowing orange nixie tubes. The choice is saved on the device and applies to both the debate and the debrief, on a phone or on a projector.",
        "Low-tech mode always keeps the classic timer.",
        "The progress bar under the timer is gone: the dial is enough.",
      ],
    },
    de: {
      title: "Timer: drei Stile zur Auswahl",
      items: [
        "Im Menü „Anzeigeeinstellungen“ wählt die Spielleitung den Stil des Timers: klassisch, Klappzahlenuhr wie ein Wecker aus den 80ern oder orange leuchtende Nixie-Röhren. Die Wahl wird auf dem Gerät gespeichert und gilt für Debatte und Nachbesprechung, am Handy wie am Beamer.",
        "Der Low-Tech-Modus behält immer den klassischen Timer.",
        "Der Fortschrittsbalken unter dem Timer entfällt: die Anzeige genügt.",
      ],
    },
    it: {
      title: "Timer: tre stili a scelta",
      items: [
        "Nel menu «Impostazioni di visualizzazione», il facilitatore sceglie lo stile del timer: classico, orologio a palette come una sveglia degli anni '80, o tubi nixie dal bagliore arancione. La scelta è salvata sul dispositivo e vale per il dibattito e il debriefing, sul telefono come al proiettore.",
        "La modalità low-tech mantiene sempre il timer classico.",
        "La barra di avanzamento sotto il timer scompare: basta il quadrante.",
      ],
    },
    es: {
      title: "Temporizador: tres estilos a elegir",
      items: [
        "En el menú «Ajustes de visualización», el facilitador elige el estilo del temporizador: clásico, reloj de paletas como un despertador de los años 80, o tubos nixie de brillo anaranjado. La elección se guarda en el dispositivo y vale para el debate y el debriefing, en el teléfono o en el proyector.",
        "El modo low-tech mantiene siempre el temporizador clásico.",
        "La barra de progreso bajo el temporizador desaparece: basta con la esfera.",
      ],
    },
  },
  {
    date: "2026-12-05",
    title: "Vidéoprojecteur : la partie étape par étape",
    items: [
      "En mode Présentation, l'écran de la manche n'affiche plus qu'une étape à la fois, en très grand : Rejoindre (QR code), Tour de parole, Débat (minuteur), Vote, Résultat. Les flèches du clavier ou d'une télécommande de présentation passent d'une étape à l'autre ; un suspect disculpé ramène au débat, minuteur remis à zéro.",
      "Le débrief suit le même principe : la carte undercover, pourquoi elle enfreint la règle, les cartes des équipiers, puis les questions avec le minuteur. La fin de partie aussi : le score, les manches, puis le QR code des résultats.",
      "Les commandes rares (QR par joueur, modifier les prénoms, copier le lien, terminer la partie…) sont rangées dans « Autres actions ». Sur téléphone, l'écran ne change pas.",
      "Si les cartes des équipiers ne tiennent pas à l'écran, elles s'alignent côte à côte en panorama : on les fait défiler horizontalement avec la molette, avec les flèches une fois le panorama sélectionné, ou avec Début et Fin.",
      "Guide de l'animateur : dans « Autres actions », un QR code à scanner avec votre téléphone affiche le déroulé de chaque manche (règle d'or, qui commence, étapes, question de débrief, raccourcis du vidéoprojecteur), sans aucun rôle.",
      "Le mode Présentation agrandit toujours les textes à 200 % : le réglage « Taille du texte » disparaît du menu.",
      "Le bouton « Manche suivante » quitte l'écran de la manche : on passe à la manche suivante depuis le débrief, après avoir révélé les rôles.",
    ],
    en: {
      title: "Projector: the game step by step",
      items: [
        "In Presentation mode, the round screen now shows a single step at a time, very large: Join (QR code), Speaking turn, Debate (timer), Vote, Result. The keyboard arrows or a presentation remote move between steps; a cleared suspect brings you back to the debate, with the timer reset.",
        "The debrief works the same way: the undercover card, why it breaks the rule, the teammates' cards, then the questions with the timer. So does the end of the game: the score, the rounds, then the results QR code.",
        "Less frequent controls (QR per player, edit names, copy the link, end the game…) are in “More actions”. On phones, the screen is unchanged.",
        "If the teammates' cards don't fit on screen, they line up side by side as a panorama: scroll horizontally with the mouse wheel, with the arrow keys once the panorama is selected, or with Home and End.",
        "Facilitator's guide: in “More actions”, a QR code to scan with your phone shows the outline of each round (golden rule, who starts, steps, debrief question, projector shortcuts), with no roles shown.",
        "Presentation mode always enlarges text to 200%: the “Text size” setting is gone from the menu.",
        "The “Next round” button leaves the round screen: you move on to the next round from the debrief, once the roles are revealed.",
      ],
    },
    de: {
      title: "Beamer: das Spiel Schritt für Schritt",
      items: [
        "Im Präsentationsmodus zeigt der Rundenbildschirm nur noch einen Schritt auf einmal, sehr groß: Beitreten (QR-Code), Redezug, Debatte (Timer), Abstimmung, Ergebnis. Die Pfeiltasten oder eine Präsentationsfernbedienung wechseln zwischen den Schritten; ein entlasteter Verdächtiger führt zurück zur Debatte, mit zurückgesetztem Timer.",
        "Die Nachbesprechung funktioniert genauso: die Undercover-Karte, warum sie gegen die Regel verstößt, die Karten der Teammitglieder, dann die Fragen mit dem Timer. Ebenso das Spielende: Punktestand, Runden, dann der QR-Code der Ergebnisse.",
        "Seltene Befehle (QR pro Spieler, Namen ändern, Link kopieren, Spiel beenden…) stehen unter „Weitere Aktionen“. Auf dem Handy bleibt der Bildschirm unverändert.",
        "Passen die Karten der Teammitglieder nicht auf den Bildschirm, stehen sie nebeneinander als Panorama: waagerecht blättern mit dem Mausrad, mit den Pfeiltasten, sobald das Panorama ausgewählt ist, oder mit Pos1 und Ende.",
        "Leitfaden für die Spielleitung: Unter „Weitere Aktionen“ zeigt ein QR-Code auf Ihrem Handy den Ablauf jeder Runde (goldene Regel, wer beginnt, Schritte, Besprechungsfrage, Tastenkürzel am Beamer), ohne Rollen.",
        "Der Präsentationsmodus vergrößert Texte immer auf 200 %: Die Einstellung „Textgröße“ verschwindet aus dem Menü.",
        "Die Schaltfläche „Nächste Runde“ verschwindet vom Rundenbildschirm: Zur nächsten Runde geht es über die Nachbesprechung, nachdem die Rollen aufgedeckt sind.",
      ],
    },
    it: {
      title: "Videoproiettore: la partita passo dopo passo",
      items: [
        "In modalità Presentazione, la schermata della manche mostra una sola fase alla volta, molto grande: Partecipa (codice QR), Giro di parola, Dibattito (timer), Voto, Risultato. Le frecce della tastiera o di un telecomando per presentazioni passano da una fase all'altra; un sospettato scagionato riporta al dibattito, con il timer azzerato.",
        "Il debriefing segue lo stesso principio: la carta undercover, perché viola la regola, le carte dei compagni, poi le domande con il timer. Così anche la fine della partita: il punteggio, le manche, poi il codice QR dei risultati.",
        "I comandi meno frequenti (QR per giocatore, modifica i nomi, copia il link, termina la partita…) sono in «Altre azioni». Sul telefono la schermata non cambia.",
        "Se le carte dei compagni non entrano nello schermo, si allineano fianco a fianco in panorama: si scorrono in orizzontale con la rotellina, con le frecce una volta selezionato il panorama, oppure con Inizio e Fine.",
        "Guida dell'animatore: in «Altre azioni», un codice QR da scansionare con il telefono mostra lo svolgimento di ogni manche (regola d'oro, chi inizia, fasi, domanda di debriefing, scorciatoie del videoproiettore), senza alcun ruolo.",
        "La modalità presentazione ingrandisce sempre i testi al 200%: l'impostazione «Dimensione del testo» scompare dal menu.",
        "Il pulsante «Manche successiva» lascia la schermata della manche: si passa alla manche successiva dal debriefing, dopo aver rivelato i ruoli.",
      ],
    },
    es: {
      title: "Proyector: la partida paso a paso",
      items: [
        "En el modo Presentación, la pantalla de la ronda muestra una sola etapa a la vez, muy grande: Unirse (código QR), Turno de palabra, Debate (temporizador), Votación, Resultado. Las flechas del teclado o de un mando de presentación pasan de una etapa a otra; un sospechoso exculpado devuelve al debate, con el temporizador a cero.",
        "El debate final sigue el mismo principio: la carta undercover, por qué incumple la regla, las cartas de los compañeros y luego las preguntas con el temporizador. Igual que el final de la partida: la puntuación, las rondas y luego el código QR de los resultados.",
        "Los mandos menos frecuentes (QR por jugador, editar los nombres, copiar el enlace, terminar la partida…) están en «Otras acciones». En el teléfono, la pantalla no cambia.",
        "Si las cartas de los compañeros no caben en la pantalla, se alinean una junto a otra en panorama: se desplazan en horizontal con la rueda del ratón, con las flechas una vez seleccionado el panorama, o con Inicio y Fin.",
        "Guía del animador: en «Otras acciones», un código QR para escanear con tu teléfono muestra el desarrollo de cada ronda (regla de oro, quién empieza, etapas, pregunta de debate, atajos del proyector), sin ningún rol.",
        "El modo presentación amplía siempre los textos al 200 %: el ajuste «Tamaño del texto» desaparece del menú.",
        "El botón «Siguiente ronda» deja la pantalla de la ronda: se pasa a la siguiente ronda desde el debate final, tras revelar los roles.",
      ],
    },
  },
  {
    date: "2026-12-05",
    title: "Animation plus claire, au vidéoprojecteur comme sur téléphone",
    items: [
      "Nouvelle manche : un seul encadré, identique à chaque manche, indique la manche à afficher sur les téléphones ; la fenêtre qui répétait cette consigne a disparu. Le nom de la règle d'or s'affiche dans la couleur du texte principal.",
      "La barre d'espace lance ou met en pause le minuteur, pratique avec une télécommande de présentation.",
      "« QR par joueur » : le bouton « Joueur précédent » porte son nom.",
      "Fin de partie : une manche arrêtée en cours est marquée « Interrompue », et la suppression de la partie est rangée à l'écart. À l'accueil, les parties terminées sont listées à part et ouvrent leurs résultats.",
      "Mode Présentation : le message « Temps écoulé » s'affiche à côté du minuteur sans repousser les joueurs, les QR codes et les icônes suivent la taille du texte, le formulaire de création est mieux réparti et les marges protègent les bords de l'image.",
      "Low-tech : plus d'emoji en couleur, et l'état « Activé » ou « Désactivé » est écrit à côté de chaque interrupteur du menu.",
    ],
    en: {
      title: "Clearer facilitation, on the projector and on phones",
      items: [
        "New round: a single box, the same every round, shows which round phones should display; the window that repeated this instruction is gone. The golden rule's name is shown in the main text colour.",
        "The space bar starts or pauses the timer, handy with a presentation remote.",
        "“QR per player”: the “Previous player” button now shows its name.",
        "End of game: a round stopped midway is marked “Interrupted”, and deleting the game is set apart. On the home screen, finished games are listed separately and open their results.",
        "Presentation mode: the “Time's up” message appears next to the timer without pushing the players down, QR codes and icons follow the text size, the setup form is better balanced and margins protect the edges of the picture.",
        "Low-tech: no more colour emoji, and “On” or “Off” is written next to each switch in the menu.",
      ],
    },
    de: {
      title: "Klarere Spielleitung, am Beamer wie auf dem Handy",
      items: [
        "Neue Runde: Ein einziger Kasten, in jeder Runde gleich, zeigt, welche Runde die Handys anzeigen sollen; das Fenster, das diesen Hinweis wiederholte, entfällt. Der Name der goldenen Regel erscheint in der Hauptfarbe des Textes.",
        "Die Leertaste startet oder pausiert den Timer, praktisch mit einer Präsentationsfernbedienung.",
        "„QR pro Spieler“: Die Schaltfläche „Vorheriger Spieler“ trägt ihren Namen.",
        "Spielende: Eine mittendrin beendete Runde ist als „Abgebrochen“ markiert, und das Löschen des Spiels steht abseits. Auf der Startseite stehen beendete Spiele in einer eigenen Liste und öffnen ihre Ergebnisse.",
        "Präsentationsmodus: Die Meldung „Zeit abgelaufen“ erscheint neben dem Timer, ohne die Spieler nach unten zu schieben, QR-Codes und Symbole wachsen mit dem Text, das Formular zum Erstellen ist besser aufgeteilt und Ränder schützen die Bildkanten.",
        "Low-Tech: keine farbigen Emojis mehr, und „An“ oder „Aus“ steht neben jedem Schalter im Menü.",
      ],
    },
    it: {
      title: "Conduzione più chiara, al videoproiettore come sul telefono",
      items: [
        "Nuova manche: un solo riquadro, uguale a ogni manche, indica la manche da mostrare sui telefoni; la finestra che ripeteva questa indicazione è sparita. Il nome della regola d'oro è nel colore del testo principale.",
        "La barra spaziatrice avvia o mette in pausa il timer, comodo con un telecomando per presentazioni.",
        "«QR per giocatore»: il pulsante «Giocatore precedente» riporta il suo nome.",
        "Fine partita: una manche fermata a metà è indicata come «Interrotta», e l'eliminazione della partita è messa in disparte. Nella home, le partite terminate sono elencate a parte e aprono i loro risultati.",
        "Modalità Presentazione: il messaggio «Tempo scaduto» compare accanto al timer senza spingere giù i giocatori, codici QR e icone seguono la dimensione del testo, il modulo di creazione è meglio distribuito e i margini proteggono i bordi dell'immagine.",
        "Low-tech: niente più emoji a colori, e «Attiva» o «Disattiva» è scritto accanto a ogni interruttore del menu.",
      ],
    },
    es: {
      title: "Una animación más clara, en el proyector y en el teléfono",
      items: [
        "Nueva ronda: un único recuadro, igual en cada ronda, indica la ronda que deben mostrar los teléfonos; la ventana que repetía esta indicación ha desaparecido. El nombre de la regla de oro aparece en el color del texto principal.",
        "La barra espaciadora inicia o pausa el temporizador, práctico con un mando de presentación.",
        "«QR por jugador»: el botón «Jugador anterior» lleva su nombre.",
        "Fin de la partida: una ronda detenida a medias se marca como «Interrumpida», y eliminar la partida queda aparte. En el inicio, las partidas terminadas aparecen en su propia lista y abren sus resultados.",
        "Modo Presentación: el mensaje «Se acabó el tiempo» aparece junto al temporizador sin desplazar a los jugadores, los códigos QR y los iconos siguen el tamaño del texto, el formulario de creación está mejor repartido y los márgenes protegen los bordes de la imagen.",
        "Low-tech: ya no hay emojis en color, y «Activado» o «Desactivado» aparece junto a cada interruptor del menú.",
      ],
    },
  },
  {
    date: "2026-12-05",
    title: "Mode Présentation : tout tient sur l'écran",
    items: [
      "Sur l'écran de la manche, le minuteur, les joueurs et leurs boutons « Désigner » tiennent sur l'écran, même avec le texte à 200 %.",
      "Le verdict s'affiche dès l'ouverture de la fenêtre, sans avoir à remonter, et « Afficher toutes les cartes » montre les cartes sur une seule ligne.",
      "Au débrief, la carte undercover et son explication apparaissent sans défiler ; les questions et le minuteur suivent juste en dessous.",
      "Sur un petit vidéoprojecteur, la taille du texte s'adapte à la hauteur de l'écran : le menu d'affichage indique la taille maximale utilisable.",
    ],
    en: {
      title: "Presentation mode: everything fits on screen",
      items: [
        "On the round screen, the timer, the players and their “Accuse” buttons fit on screen, even with text at 200%.",
        "The verdict shows as soon as the window opens, without scrolling back up, and “Show all cards” displays the cards on a single row.",
        "In the debrief, the undercover card and its explanation appear without scrolling; the questions and the timer follow just below.",
        "On a small projector, the text size adapts to the screen height: the display menu shows the largest size available.",
      ],
    },
    de: {
      title: "Präsentationsmodus: alles passt auf den Bildschirm",
      items: [
        "Auf dem Rundenbildschirm passen der Timer, die Spieler und ihre Schaltflächen „Benennen“ auf den Bildschirm, auch mit Text in 200 %.",
        "Das Urteil ist sofort beim Öffnen des Fensters sichtbar, ohne nach oben zu scrollen, und „Alle Karten anzeigen“ zeigt die Karten in einer einzigen Reihe.",
        "In der Nachbesprechung erscheinen die Undercover-Karte und ihre Erklärung ohne Scrollen; die Fragen und der Timer folgen direkt darunter.",
        "Auf einem kleinen Beamer passt sich die Textgröße der Bildschirmhöhe an: Das Anzeigemenü nennt die größte nutzbare Größe.",
      ],
    },
    it: {
      title: "Modalità Presentazione: tutto entra nello schermo",
      items: [
        "Nella schermata del turno, il timer, i giocatori e i loro pulsanti «Indica» entrano nello schermo, anche con il testo al 200%.",
        "Il verdetto è visibile appena si apre la finestra, senza dover risalire, e «Mostra tutte le carte» presenta le carte su una sola riga.",
        "Nel debriefing, la carta undercover e la sua spiegazione appaiono senza scorrere; le domande e il timer seguono subito sotto.",
        "Su un piccolo videoproiettore, la dimensione del testo si adatta all'altezza dello schermo: il menu di visualizzazione indica la dimensione massima utilizzabile.",
      ],
    },
    es: {
      title: "Modo Presentación: todo cabe en la pantalla",
      items: [
        "En la pantalla de la ronda, el temporizador, los jugadores y sus botones «Señalar» caben en la pantalla, incluso con el texto al 200 %.",
        "El veredicto se ve en cuanto se abre la ventana, sin tener que subir, y «Mostrar todas las cartas» presenta las cartas en una sola fila.",
        "En el debriefing, la carta undercover y su explicación aparecen sin desplazarse; las preguntas y el temporizador siguen justo debajo.",
        "En un proyector pequeño, el tamaño del texto se adapta a la altura de la pantalla: el menú de visualización indica el tamaño máximo utilizable.",
      ],
    },
  },
  {
    date: "2026-12-01",
    title: "Nouvel écran « Comment jouer ? »",
    items: [
      "L'aide commence par l'objectif du jeu : démasquer la pratique qui enfreint la règle d'or. Elle présente ensuite la partie en 4 étapes illustrées, puis les modes de jeu, les points et le débrief, avec un sommaire pour aller droit à la bonne section.",
      "Un encadré « Préparer l'atelier » réunit pour l'animateur ce qu'il faut prévoir (joueurs, écran, durée) et les 4 étapes de mise en place, avec un bouton pour créer la partie.",
    ],
    en: {
      title: "New “How to play” screen",
      items: [
        "Help now opens with the goal of the game: unmask the practice that breaks the golden rule. It then shows the game in 4 illustrated steps, followed by the game modes, points and debrief, with a table of contents to jump straight to the right section.",
        "A “Preparing the workshop” box gathers what the facilitator needs (players, screen, time) and the 4 setup steps, with a button to create the game.",
      ],
    },
    de: {
      title: "Neuer Bildschirm „Spielanleitung“",
      items: [
        "Die Hilfe beginnt mit dem Ziel des Spiels: die Praxis entlarven, die gegen die goldene Regel verstößt. Danach zeigt sie das Spiel in 4 bebilderten Schritten, dann die Spielmodi, die Punkte und die Nachbesprechung, mit einem Inhaltsverzeichnis, um direkt zum richtigen Abschnitt zu springen.",
        "Ein Kasten „Den Workshop vorbereiten“ fasst für die Spielleitung zusammen, was nötig ist (Spieler, Bildschirm, Dauer), und die 4 Schritte der Vorbereitung, mit einer Schaltfläche zum Erstellen des Spiels.",
      ],
    },
    it: {
      title: "Nuova schermata «Come si gioca?»",
      items: [
        "L'aiuto si apre con l'obiettivo del gioco: smascherare la pratica che viola la regola d'oro. Presenta poi la partita in 4 tappe illustrate, quindi le modalità di gioco, i punti e il debriefing, con un sommario per andare dritti alla sezione giusta.",
        "Un riquadro «Preparare il workshop» riunisce per chi conduce ciò che serve (giocatori, schermo, durata) e le 4 tappe di preparazione, con un pulsante per creare la partita.",
      ],
    },
    es: {
      title: "Nueva pantalla «¿Cómo se juega?»",
      items: [
        "La ayuda empieza por el objetivo del juego: desenmascarar la práctica que incumple la regla de oro. Después presenta la partida en 4 pasos ilustrados y luego los modos de juego, los puntos y el debriefing, con un índice para ir directo a la sección adecuada.",
        "Un recuadro «Preparar el taller» reúne para quien dirige lo que hay que prever (jugadores, pantalla, duración) y los 4 pasos de preparación, con un botón para crear la partida.",
      ],
    },
  },
  {
    date: "2026-11-30",
    title: "Cartes de même taille dans les deux éditions",
    items: ["Dans le catalogue, les cartes ont la même hauteur dans les deux éditions : celle de la carte la plus longue, toutes éditions confondues. Le catalogue garde le même aspect quand on passe d'une édition à l'autre."],
    en: { title: "Same card size in both editions", items: ["In the catalogue, cards have the same height in both editions: that of the longest card across all editions. The catalogue looks the same when you switch editions."] },
    de: { title: "Gleiche Kartengröße in beiden Editionen", items: ["Im Katalog haben die Karten in beiden Editionen dieselbe Höhe: die der längsten Karte aller Editionen. Der Katalog sieht beim Wechsel der Edition gleich aus."] },
    it: { title: "Carte della stessa altezza nelle due edizioni", items: ["Nel catalogo, le carte hanno la stessa altezza nelle due edizioni: quella della carta più lunga, tutte le edizioni comprese. Il catalogo ha lo stesso aspetto quando si cambia edizione."] },
    es: { title: "Cartas del mismo tamaño en las dos ediciones", items: ["En el catálogo, las cartas tienen la misma altura en las dos ediciones: la de la carta más larga, todas las ediciones incluidas. El catálogo mantiene el mismo aspecto al cambiar de edición."] },
  },
  {
    date: "2026-11-30",
    title: "Dos de carte du catalogue",
    items: ["Dans le catalogue, le dos de carte a la même taille que les cartes, dans toutes les éditions : l'illustration, entière et centrée sur un fond de sa couleur, n'est plus rognée ni déformée (notamment sous Safari), et son double filet suit le bord de la carte."],
    en: { title: "Card back in the catalogue", items: ["In the catalogue, the card back is the same size as the cards in every edition: the artwork, whole and centred on a background of its colour, is no longer cropped or stretched (especially in Safari), and its double border follows the edge of the card."] },
    de: { title: "Kartenrückseite im Katalog", items: ["Im Katalog ist die Kartenrückseite in allen Editionen so groß wie die Karten: Die Illustration, vollständig und zentriert auf einem Hintergrund ihrer Farbe, wird nicht mehr beschnitten oder verzerrt (besonders in Safari), und ihr doppelter Rahmen folgt dem Kartenrand."] },
    it: { title: "Retro delle carte nel catalogo", items: ["Nel catalogo, il retro delle carte ha la stessa dimensione delle carte in tutte le edizioni: l'illustrazione, intera e centrata su uno sfondo del suo colore, non è più tagliata né deformata (soprattutto in Safari) e la sua doppia cornice segue il bordo della carta."] },
    es: { title: "Reverso de carta en el catálogo", items: ["En el catálogo, el reverso de la carta tiene el mismo tamaño que las cartas en todas las ediciones: la ilustración, entera y centrada sobre un fondo de su color, ya no se recorta ni se deforma (sobre todo en Safari), y su doble marco sigue el borde de la carta."] },
  },
  {
    date: "2026-11-30",
    title: "Un seul jeu de cartes",
    items: ["Toutes les cartes se présentent désormais de la même façon : le catalogue n'a plus de filtre par jeu de cartes, et ni les cartes ni le résumé de la partie n'indiquent plus de quel jeu elles viennent.", "L'export Excel du catalogue n'a plus de colonne « Jeu »."],
    en: { title: "A single deck", items: ["All cards now look the same: the catalogue no longer filters by deck, and neither the cards nor the game summary say which deck they come from.", "The catalogue's Excel export no longer has a “Deck” column."] },
    de: { title: "Ein einziges Kartenspiel", items: ["Alle Karten sehen jetzt gleich aus: Der Katalog filtert nicht mehr nach Kartenspiel, und weder die Karten noch die Spielübersicht zeigen an, aus welchem Spiel sie stammen.", "Der Excel-Export des Katalogs hat keine Spalte „Spiel“ mehr."] },
    it: { title: "Un solo mazzo", items: ["Tutte le carte si presentano ora allo stesso modo: il catalogo non filtra più per mazzo, e né le carte né il riepilogo della partita indicano più da quale mazzo provengono.", "L'esportazione Excel del catalogo non ha più la colonna «Mazzo»."] },
    es: { title: "Un solo juego de cartas", items: ["Todas las cartas se presentan ahora igual: el catálogo ya no filtra por juego de cartas, y ni las cartas ni el resumen de la partida indican de qué juego proceden.", "La exportación a Excel del catálogo ya no tiene la columna «Juego»."] },
  },
  {
    date: "2026-11-30",
    title: "Questions du débrief",
    items: ["La question « Quelle phrase précise de la carte undercover enfreint la règle ? » est retirée des questions pour la discussion."],
    en: { title: "Debrief questions", items: ["The question “Which exact sentence on the undercover card breaks the rule?” has been removed from the discussion questions."] },
    de: { title: "Fragen der Nachbesprechung", items: ["Die Frage „Welcher genaue Satz der Undercover-Karte verstößt gegen die Regel?“ wurde aus den Diskussionsfragen entfernt."] },
    it: { title: "Domande del debriefing", items: ["La domanda «Quale frase precisa della carta undercover viola la regola?» è stata tolta dalle domande per la discussione."] },
    es: { title: "Preguntas del debriefing", items: ["La pregunta «¿Qué frase exacta de la carta undercover incumple la regla?» se ha retirado de las preguntas para el debate."] },
  },
  {
    date: "2026-11-30",
    title: "Barre du haut toujours visible",
    items: ["La barre du haut (menu, accueil, aide) reste collée en haut de l'écran : le contenu défile dessous."],
    en: { title: "Top bar always visible", items: ["The top bar (menu, home, help) stays pinned to the top of the screen: content scrolls underneath."] },
    de: { title: "Obere Leiste immer sichtbar", items: ["Die obere Leiste (Menü, Startseite, Hilfe) bleibt oben am Bildschirm: Der Inhalt scrollt darunter."] },
    it: { title: "Barra in alto sempre visibile", items: ["La barra in alto (menu, home, aiuto) resta fissata in cima allo schermo: il contenuto scorre sotto."] },
    es: { title: "Barra superior siempre visible", items: ["La barra superior (menú, inicio, ayuda) queda fija en la parte de arriba de la pantalla: el contenido se desplaza por debajo."] },
  },
  {
    date: "2026-11-30",
    title: "Mode Présentation plus lisible",
    items: [
      "Les pastilles des numéros de joueurs grandissent avec le texte et gardent de la marge autour du chiffre, comme l'icône de l'œil sur le tableau de bord.",
      "Sur les vidéoprojecteurs courants (1024 à 1600 px de large), les prénoms des joueurs ne sont plus coupés et le débrief garde deux colonnes équilibrées, quelle que soit la taille du texte.",
    ],
    en: { title: "More readable presentation mode", items: ["Player number badges grow with the text and keep some space around the number, like the eye icon on the dashboard.", "On common projectors (1024 to 1600 px wide), player names are no longer cut off and the debrief keeps two balanced columns, whatever the text size."] },
    de: { title: "Besser lesbarer Präsentationsmodus", items: ["Die Nummernkreise der Spieler wachsen mit dem Text und lassen Platz um die Zahl, ebenso das Augensymbol im Dashboard.", "Auf gängigen Beamern (1024 bis 1600 px breit) werden die Vornamen nicht mehr abgeschnitten, und die Nachbesprechung behält zwei ausgewogene Spalten, unabhängig von der Textgröße."] },
    it: { title: "Modalità presentazione più leggibile", items: ["I cerchi con il numero dei giocatori crescono con il testo e lasciano spazio intorno alla cifra, come l'icona dell'occhio nel pannello.", "Sui proiettori più comuni (da 1024 a 1600 px di larghezza), i nomi dei giocatori non sono più tagliati e il debriefing mantiene due colonne equilibrate, qualunque sia la dimensione del testo."] },
    es: { title: "Modo presentación más legible", items: ["Los círculos con el número de los jugadores crecen con el texto y dejan margen alrededor de la cifra, igual que el icono del ojo en el panel.", "En los proyectores habituales (de 1024 a 1600 px de ancho), los nombres de los jugadores ya no se cortan y el debriefing mantiene dos columnas equilibradas, sea cual sea el tamaño del texto."] },
  },
  {
    date: "2026-11-30",
    title: "Nombre de joueurs lisible en mode Présentation",
    items: ["À la création de la partie, les champs du nombre de joueurs et de manches grandissent avec le texte : le chiffre reste lisible jusqu'à 200 %, et les petites flèches du champ, remplacées par les boutons − et +, ne le masquent plus."],
    en: { title: "Number of players readable in presentation mode", items: ["When creating a game, the number of players and rounds fields grow with the text: the number stays readable up to 200%, and the field's tiny arrows, replaced by the − and + buttons, no longer hide it."] },
    de: { title: "Spielerzahl im Präsentationsmodus lesbar", items: ["Beim Erstellen eines Spiels wachsen die Felder für Spieler- und Rundenzahl mit dem Text: Die Zahl bleibt bis 200 % lesbar, und die kleinen Pfeile des Feldes, ersetzt durch die Schaltflächen − und +, verdecken sie nicht mehr."] },
    it: { title: "Numero di giocatori leggibile in modalità presentazione", items: ["Creando una partita, i campi del numero di giocatori e di manche crescono con il testo: il numero resta leggibile fino al 200% e le piccole frecce del campo, sostituite dai pulsanti − e +, non lo nascondono più."] },
    es: { title: "Número de jugadores legible en modo presentación", items: ["Al crear una partida, los campos del número de jugadores y de rondas crecen con el texto: el número sigue legible hasta el 200 % y las pequeñas flechas del campo, sustituidas por los botones − y +, ya no lo tapan."] },
  },
  {
    date: "2026-11-30",
    title: "Nouveautés classées par date",
    items: ["Cette page regroupe désormais les changements par jour de mise en ligne, le sujet de chacun en gras."],
    en: { title: "What's new, by date", items: ["This page now groups changes by release day, each one introduced by its topic in bold."] },
    de: { title: "Neuigkeiten nach Datum", items: ["Diese Seite fasst die Änderungen jetzt nach Veröffentlichungstag zusammen, jeweils mit dem Thema in Fettschrift."] },
    it: { title: "Novità per data", items: ["Questa pagina raggruppa ora le modifiche per giorno di pubblicazione, ognuna introdotta dal suo argomento in grassetto."] },
    es: { title: "Novedades por fecha", items: ["Esta página agrupa ahora los cambios por día de publicación, cada uno introducido por su tema en negrita."] },
  },
  {
    date: "2026-11-30",
    title: "Éventail de cartes animé",
    items: [
      "Sur l'accueil, l'éventail n'apparaît plus en deux temps (texte puis illustration) : il attend que ses images soient prêtes, puis le paquet monte et s'ouvre en éventail. Sans animation si votre appareil demande moins d'animations.",
    ],
    en: {
      title: "Animated fan of cards",
      items: [
        "On the home screen, the fan no longer appears in two steps (text, then artwork): it waits until its images are ready, then the deck rises and opens into a fan. No animation if your device asks for reduced motion.",
      ],
    },
    de: {
      title: "Animierter Kartenfächer",
      items: [
        "Auf der Startseite erscheint der Fächer nicht mehr in zwei Schritten (erst Text, dann Bild): Er wartet, bis seine Bilder bereit sind, dann steigt der Stapel auf und öffnet sich zum Fächer. Ohne Animation, wenn Ihr Gerät weniger Bewegung wünscht.",
      ],
    },
    it: {
      title: "Ventaglio di carte animato",
      items: [
        "Nella pagina iniziale, il ventaglio non appare più in due tempi (prima il testo, poi l'illustrazione): aspetta che le immagini siano pronte, poi il mazzo sale e si apre a ventaglio. Senza animazione se il tuo dispositivo chiede meno movimento.",
      ],
    },
    es: {
      title: "Abanico de cartas animado",
      items: [
        "En la pantalla de inicio, el abanico ya no aparece en dos tiempos (primero el texto, luego la ilustración): espera a que sus imágenes estén listas y entonces el mazo sube y se abre en abanico. Sin animación si tu dispositivo pide menos movimiento.",
      ],
    },
  },
  {
    date: "2026-11-30",
    title: "Suppression d'une partie sans rechargement",
    items: [
      "Sur l'accueil, supprimer une partie (ou toutes) ne recharge plus l'écran : seule la liste des parties change, l'éventail de cartes reste en place.",
    ],
    en: {
      title: "Deleting a game without reloading",
      items: [
        "On the home screen, deleting a game (or all of them) no longer reloads the screen: only the list of games changes, the fan of cards stays in place.",
      ],
    },
    de: {
      title: "Spiel löschen ohne Neuladen",
      items: [
        "Auf der Startseite lädt das Löschen eines Spiels (oder aller Spiele) den Bildschirm nicht mehr neu: Nur die Liste der Spiele ändert sich, der Kartenfächer bleibt stehen.",
      ],
    },
    it: {
      title: "Eliminare una partita senza ricaricare",
      items: [
        "Nella pagina iniziale, eliminare una partita (o tutte) non ricarica più lo schermo: cambia solo l'elenco delle partite, il ventaglio di carte resta al suo posto.",
      ],
    },
    es: {
      title: "Borrar una partida sin recargar",
      items: [
        "En la pantalla de inicio, borrar una partida (o todas) ya no recarga la pantalla: solo cambia la lista de partidas y el abanico de cartas se queda en su sitio.",
      ],
    },
  },
  {
    date: "2026-11-30",
    title: "Nouveau logo",
    items: [
      "Undercover change de logo : un masque d'agent secret aux yeux de pixels, prolongé par un circuit, pour « l'IA sous couverture ». Il apparaît dans la barre du haut, sur l'icône de l'application installée et dans l'aperçu des liens partagés.",
    ],
    en: {
      title: "New logo",
      items: [
        "Undercover has a new logo: a secret agent's mask with pixel eyes, extended by a circuit, for “AI undercover”. It appears in the top bar, on the installed app's icon and in the preview of shared links.",
      ],
    },
    de: {
      title: "Neues Logo",
      items: [
        "Undercover hat ein neues Logo: eine Geheimagenten-Maske mit Pixelaugen, die in einen Schaltkreis übergeht – „KI undercover“. Es erscheint in der oberen Leiste, auf dem Symbol der installierten App und in der Vorschau geteilter Links.",
      ],
    },
    it: {
      title: "Nuovo logo",
      items: [
        "Undercover cambia logo: una maschera da agente segreto con occhi di pixel, che si prolunga in un circuito, per «l'IA sotto copertura». Appare nella barra in alto, sull'icona dell'app installata e nell'anteprima dei link condivisi.",
      ],
    },
    es: {
      title: "Nuevo logo",
      items: [
        "Undercover estrena logo: una máscara de agente secreto con ojos de píxeles, que se prolonga en un circuito, para «la IA encubierta». Aparece en la barra superior, en el icono de la aplicación instalada y en la vista previa de los enlaces compartidos.",
      ],
    },
  },
  {
    date: "2026-11-30",
    title: "Menu des réglages d'affichage",
    items: [
      "Les réglages d'affichage sont regroupés dans un menu, bouton ☰ en haut à gauche : mode low-tech et, sur ordinateur, mode Présentation et taille du texte. La barre du haut ne garde que le nom du jeu et l'aide.",
    ],
    en: {
      title: "Display settings menu",
      items: [
        "Display settings are grouped in a menu, ☰ button at the top left: low-tech mode and, on a computer, presentation mode and text size. The top bar keeps only the game's name and the help.",
      ],
    },
    de: {
      title: "Menü für die Anzeigeeinstellungen",
      items: [
        "Die Anzeigeeinstellungen sind in einem Menü zusammengefasst, Schaltfläche ☰ oben links: Low-Tech-Modus und, auf dem Computer, Präsentationsmodus und Textgröße. Die obere Leiste zeigt nur noch den Namen des Spiels und die Hilfe.",
      ],
    },
    it: {
      title: "Menu delle impostazioni di visualizzazione",
      items: [
        "Le impostazioni di visualizzazione sono riunite in un menu, pulsante ☰ in alto a sinistra: modalità low-tech e, sul computer, modalità presentazione e dimensione del testo. La barra in alto mostra solo il nome del gioco e l'aiuto.",
      ],
    },
    es: {
      title: "Menú de ajustes de visualización",
      items: [
        "Los ajustes de visualización se agrupan en un menú, botón ☰ arriba a la izquierda: modo low-tech y, en el ordenador, modo presentación y tamaño del texto. La barra superior solo muestra el nombre del juego y la ayuda.",
      ],
    },
  },
  {
    date: "2026-11-30",
    title: "Mode Présentation pour le vidéoprojecteur",
    items: [
      "Sur un ordinateur, le bouton « Présentation » de la barre du haut agrandit tous les textes et passe en plein écran, pour que la salle lise le tableau de bord, le débrief et les résultats de loin. Les boutons A− et A+ règlent la taille de 125 à 200 %, et le choix est gardé pour les parties suivantes. Sur téléphone, rien ne change.",
    ],
    en: {
      title: "Presentation mode for the projector",
      items: [
        "On a computer, the “Present” button in the top bar enlarges all text and switches to full screen, so the room can read the dashboard, the debrief and the results from afar. The A− and A+ buttons set the size from 125 to 200%, and your choice is kept for the next games. Nothing changes on phones.",
      ],
    },
    de: {
      title: "Präsentationsmodus für den Beamer",
      items: [
        "Auf einem Computer vergrößert die Schaltfläche „Präsentation“ oben alle Texte und schaltet in den Vollbildmodus, damit der Raum Dashboard, Nachbesprechung und Ergebnisse aus der Ferne lesen kann. Mit A− und A+ stellen Sie die Größe von 125 bis 200 % ein; die Wahl bleibt für die nächsten Spiele erhalten. Auf dem Telefon ändert sich nichts.",
      ],
    },
    it: {
      title: "Modalità presentazione per il proiettore",
      items: [
        "Su un computer, il pulsante «Presentazione» nella barra in alto ingrandisce tutti i testi e passa a schermo intero, così la sala può leggere da lontano il pannello, il debriefing e i risultati. I pulsanti A− e A+ regolano la dimensione dal 125 al 200% e la scelta resta per le partite successive. Sul telefono non cambia nulla.",
      ],
    },
    es: {
      title: "Modo presentación para el proyector",
      items: [
        "En un ordenador, el botón «Presentación» de la barra superior amplía todos los textos y pasa a pantalla completa, para que la sala lea de lejos el panel, el debriefing y los resultados. Los botones A− y A+ ajustan el tamaño del 125 al 200 % y la elección se guarda para las siguientes partidas. En el móvil no cambia nada.",
      ],
    },
  },
  {
    date: "2026-11-30",
    title: "Fenêtres qui ne font plus défiler la page",
    items: [
      "Quand une fenêtre est ouverte (toutes les cartes de la manche, confirmation, installation…), seul son contenu défile : la page derrière reste immobile, même en arrivant au bout de la fenêtre.",
    ],
    en: {
      title: "Dialogs no longer scroll the page",
      items: [
        "When a dialog is open (all the cards of the round, confirmation, installation…), only its content scrolls: the page behind stays still, even when you reach the end of the dialog.",
      ],
    },
    de: {
      title: "Fenster scrollen die Seite nicht mehr",
      items: [
        "Ist ein Fenster geöffnet (alle Karten der Runde, Bestätigung, Installation …), scrollt nur dessen Inhalt: Die Seite dahinter bleibt stehen, auch am Ende des Fensters.",
      ],
    },
    it: {
      title: "Le finestre non fanno più scorrere la pagina",
      items: [
        "Quando una finestra è aperta (tutte le carte della manche, conferma, installazione…), scorre solo il suo contenuto: la pagina dietro resta ferma, anche arrivando in fondo alla finestra.",
      ],
    },
    es: {
      title: "Las ventanas ya no desplazan la página",
      items: [
        "Cuando hay una ventana abierta (todas las cartas de la ronda, confirmación, instalación…), solo se desplaza su contenido: la página de detrás se queda quieta, incluso al llegar al final de la ventana.",
      ],
    },
  },
  {
    date: "2026-11-30",
    title: "Déclarer l'atelier depuis l'application installée",
    items: [
      "Dans l'application installée (notamment sur iPhone), le formulaire de déclaration ne s'ouvre plus à la création de la partie, où il recouvrait la partie sans retour possible. Le bouton « Ouvrir le formulaire » est proposé sur l'écran de fin de partie de l'animateur. Dans le navigateur, rien ne change.",
    ],
    en: {
      title: "Log the workshop from the installed app",
      items: [
        "In the installed app (on iPhone in particular), the logging form no longer opens when the game is created, where it covered the game with no way back. The “Open the form” button is offered on the facilitator's end-of-game screen. Nothing changes in the browser.",
      ],
    },
    de: {
      title: "Workshop aus der installierten App melden",
      items: [
        "In der installierten App (insbesondere auf dem iPhone) öffnet sich das Meldeformular nicht mehr beim Erstellen des Spiels, wo es das Spiel ohne Rückweg verdeckte. Die Schaltfläche „Formular öffnen“ erscheint auf dem Spielende-Bildschirm der Spielleitung. Im Browser ändert sich nichts.",
      ],
    },
    it: {
      title: "Registrare il workshop dall'app installata",
      items: [
        "Nell'app installata (in particolare su iPhone), il modulo di registrazione non si apre più alla creazione della partita, dove copriva la partita senza possibilità di tornare indietro. Il pulsante «Apri il modulo» è proposto nella schermata di fine partita di chi conduce. Nel browser non cambia nulla.",
      ],
    },
    es: {
      title: "Registrar el taller desde la aplicación instalada",
      items: [
        "En la aplicación instalada (sobre todo en iPhone), el formulario de registro ya no se abre al crear la partida, donde tapaba la partida sin forma de volver. El botón «Abrir el formulario» aparece en la pantalla de fin de partida de quien anima. En el navegador no cambia nada.",
      ],
    },
  },
  {
    date: "2026-11-29",
    title: "Installer l'application",
    items: [
      "Sur l'accueil, la tuile « Installer l'application » ajoute Undercover à l'écran d'accueil du téléphone, de la tablette ou de l'ordinateur. Installée, elle s'ouvre en plein écran et fonctionne sans réseau, cartes et QR codes compris. Sur iPhone et iPad, la tuile explique le geste à faire dans Safari.",
      "Quand une nouvelle version est publiée, un bandeau le signale : « Mettre à jour » la charge tout de suite, « Plus tard » laisse finir la manche. La partie en cours est conservée.",
    ],
    en: {
      title: "Install the app",
      items: [
        "On the home screen, the “Install the app” tile adds Undercover to the home screen of your phone, tablet or computer. Once installed, it opens full screen and works offline, cards and QR codes included. On iPhone and iPad, the tile explains what to do in Safari.",
        "When a new version is published, a banner says so: “Update” loads it straight away, “Later” lets you finish the round. The game in progress is kept.",
      ],
    },
    de: {
      title: "App installieren",
      items: [
        "Auf der Startseite fügt die Kachel „App installieren“ Undercover zum Startbildschirm Ihres Telefons, Tablets oder Computers hinzu. Installiert öffnet sie sich im Vollbild und funktioniert ohne Netz, einschließlich Karten und QR-Codes. Auf iPhone und iPad erklärt die Kachel, was in Safari zu tun ist.",
        "Wird eine neue Version veröffentlicht, weist ein Banner darauf hin: „Aktualisieren“ lädt sie sofort, „Später“ lässt Sie die Runde beenden. Das laufende Spiel bleibt erhalten.",
      ],
    },
    it: {
      title: "Installare l'app",
      items: [
        "Nella pagina iniziale, il riquadro «Installa l'app» aggiunge Undercover alla schermata Home del telefono, del tablet o del computer. Una volta installata, si apre a schermo intero e funziona senza rete, carte e codici QR compresi. Su iPhone e iPad, il riquadro spiega cosa fare in Safari.",
        "Quando viene pubblicata una nuova versione, un banner lo segnala: «Aggiorna» la carica subito, «Più tardi» ti lascia finire la manche. La partita in corso viene conservata.",
      ],
    },
    es: {
      title: "Instalar la aplicación",
      items: [
        "En la pantalla de inicio, la casilla «Instalar la aplicación» añade Undercover a la pantalla de inicio del móvil, la tableta o el ordenador. Una vez instalada, se abre a pantalla completa y funciona sin conexión, cartas y códigos QR incluidos. En iPhone y iPad, la casilla explica qué hacer en Safari.",
        "Cuando se publica una nueva versión, un aviso lo indica: «Actualizar» la carga enseguida, «Más tarde» te deja terminar la ronda. La partida en curso se conserva.",
      ],
    },
  },
  {
    date: "2026-11-24",
    title: "Déclarer l'atelier",
    items: [
      "En créant une partie, la case « Déclarer l'atelier en créant la partie » (cochée par défaut) ouvre dans un nouvel onglet le formulaire de l'organisation, déjà rempli (date, édition, nombre de joueurs, code de partie). L'animateur y indique combien de participants viennent de chaque direction. Aucun prénom n'est transmis, et rien ne s'affiche sur l'écran projeté.",
    ],
    en: {
      title: "Log the workshop",
      items: [
        "When creating a game, the “Log this workshop when creating the game” box (ticked by default) opens your organisation's form in a new tab, already filled in (date, edition, number of players, game code). The facilitator enters how many participants come from each department. No first names are sent, and nothing appears on the projected screen.",
      ],
    },
    de: {
      title: "Workshop melden",
      items: [
        "Beim Erstellen eines Spiels öffnet das Kästchen „Workshop beim Erstellen des Spiels melden“ (standardmäßig angekreuzt) das Formular Ihrer Organisation in einem neuen Tab, bereits ausgefüllt (Datum, Edition, Anzahl der Spieler, Spielcode). Die Spielleitung gibt an, wie viele Teilnehmende aus jeder Abteilung kommen. Es werden keine Vornamen übermittelt, und auf dem projizierten Bildschirm erscheint nichts.",
      ],
    },
    it: {
      title: "Registrare il workshop",
      items: [
        "Creando una partita, la casella «Registra il workshop alla creazione della partita» (selezionata per impostazione predefinita) apre in una nuova scheda il modulo della tua organizzazione, già compilato (data, edizione, numero di giocatori, codice della partita). Chi conduce indica quanti partecipanti vengono da ciascuna direzione. Nessun nome viene trasmesso e sullo schermo proiettato non appare nulla.",
      ],
    },
    es: {
      title: "Registrar el taller",
      items: [
        "Al crear una partida, la casilla «Registrar el taller al crear la partida» (marcada por defecto) abre en una nueva pestaña el formulario de tu organización, ya rellenado (fecha, edición, número de jugadores, código de la partida). Quien anima indica cuántos participantes vienen de cada dirección. No se envía ningún nombre y no aparece nada en la pantalla proyectada.",
      ],
    },
  },
  {
    date: "2026-11-24",
    title: "Toutes les cartes à l'écran, parties nommées",
    items: [
      "Mode coopératif : le bouton « Afficher toutes les cartes » montre au groupe les cartes de tous les joueurs sur un même écran, sans les rôles, pour comparer avant de désigner. La manche continue.",
      "Chaque partie peut recevoir un nom à sa création. L'accueil liste toutes les parties enregistrées sur l'appareil (animées ou rejointes), avec leur nom : une nouvelle partie ne remplace plus la précédente.",
      "Deux préparations de partie : « simplifiée » (mode coopératif, 1 undercover) et « avancée » (toutes les options).",
      "Avec 2 undercovers, chacun a désormais sa propre carte : l'option « la même carte pour les deux » disparaît.",
      "Les parties se jouent désormais toujours avec le jeu de base et l'extension : le choix du jeu de cartes disparaît de la création de partie.",
      "En créant une partie, l'animateur voit une estimation de la durée de l'atelier selon le nombre de manches (environ une heure pour 3 à 4 manches).",
      "Après le débrief d'une manche, le bouton « Manche suivante » (ou « Voir les résultats » à la dernière manche) enchaîne directement, sans repasser par l'écran des rôles de la manche terminée.",
      "En fin de partie, « Retour au tableau de bord » devient « Retour à l'accueil » et ramène à l'accueil (parties enregistrées, cartes, aide).",
      "Les consignes parlent d'« appareil » plutôt que de « téléphone » : on peut aussi jouer sur ordinateur.",
    ],
    en: {
      title: "All cards on screen, named games",
      items: [
        "Cooperative mode: the “Show all cards” button shows the group every player's card on a single screen, without roles, to compare before designating someone. The round goes on.",
        "Each game can be given a name when it is created. The home screen lists all the games saved on the device (run or joined), with their name: a new game no longer replaces the previous one.",
        "Two ways to set up a game: “simple” (cooperative mode, 1 undercover) and “advanced” (all options).",
        "With 2 undercovers, each now has their own card: the “same card for both” option is gone.",
        "Games are now always played with the base deck and the expansion: the choice of deck is gone from game creation.",
        "When creating a game, the facilitator sees an estimate of the workshop length based on the number of rounds (about an hour for 3 to 4 rounds).",
        "After a round's debrief, the “Next round” button (or “See the results” after the last round) moves straight on, without going back through the roles screen of the finished round.",
        "At the end of the game, “Back to the dashboard” becomes “Back to home” and returns to the home screen (saved games, cards, help).",
        "Instructions now say “device” rather than “phone”: the game can also be played on a computer.",
      ],
    },
    de: {
      title: "Alle Karten auf dem Bildschirm, benannte Spiele",
      items: [
        "Kooperativer Modus: Die Schaltfläche „Alle Karten anzeigen“ zeigt der Gruppe die Karten aller Spieler auf einem Bildschirm, ohne Rollen, um vor der Wahl zu vergleichen. Die Runde geht weiter.",
        "Jedes Spiel kann beim Erstellen einen Namen erhalten. Die Startseite listet alle auf dem Gerät gespeicherten Spiele (moderiert oder beigetreten) mit ihrem Namen: Ein neues Spiel ersetzt das vorherige nicht mehr.",
        "Zwei Arten der Vorbereitung: „vereinfacht“ (kooperativer Modus, 1 Undercover) und „erweitert“ (alle Optionen).",
        "Mit 2 Undercover hat jeder jetzt seine eigene Karte: Die Option „dieselbe Karte für beide“ entfällt.",
        "Gespielt wird jetzt immer mit dem Grundspiel und der Erweiterung: Die Auswahl der Karten entfällt beim Erstellen eines Spiels.",
        "Beim Erstellen eines Spiels sieht die Spielleitung eine Schätzung der Workshop-Dauer je nach Anzahl der Runden (etwa eine Stunde für 3 bis 4 Runden).",
        "Nach der Nachbesprechung einer Runde geht es mit „Nächste Runde“ (oder „Ergebnisse ansehen“ nach der letzten Runde) direkt weiter, ohne Umweg über den Rollenbildschirm der beendeten Runde.",
        "Am Spielende wird „Zurück zur Übersicht“ zu „Zurück zur Startseite“ und führt zur Startseite (gespeicherte Spiele, Karten, Hilfe).",
        "Die Anleitungen sprechen von „Gerät“ statt „Telefon“: Man kann auch am Computer spielen.",
      ],
    },
    it: {
      title: "Tutte le carte sullo schermo, partite con un nome",
      items: [
        "Modalità cooperativa: il pulsante «Mostra tutte le carte» mostra al gruppo le carte di tutti i giocatori su un'unica schermata, senza i ruoli, per confrontarle prima di designare qualcuno. La manche continua.",
        "Ogni partita può ricevere un nome alla creazione. La home elenca tutte le partite salvate sul dispositivo (condotte o a cui si partecipa), con il loro nome: una nuova partita non sostituisce più la precedente.",
        "Due preparazioni della partita: «semplificata» (modalità cooperativa, 1 undercover) e «avanzata» (tutte le opzioni).",
        "Con 2 undercover, ognuno ha ora la propria carta: l'opzione «la stessa carta per entrambi» scompare.",
        "Le partite si giocano ora sempre con il gioco base e l'espansione: la scelta del mazzo scompare dalla creazione della partita.",
        "Creando una partita, chi conduce vede una stima della durata del workshop in base al numero di manche (circa un'ora per 3-4 manche).",
        "Dopo il debriefing di una manche, il pulsante «Manche successiva» (o «Vedi i risultati» all'ultima manche) prosegue direttamente, senza ripassare dalla schermata dei ruoli della manche finita.",
        "A fine partita, «Torna al pannello» diventa «Torna alla home» e riporta alla home (partite salvate, carte, aiuto).",
        "Le istruzioni parlano di «dispositivo» invece che di «telefono»: si può giocare anche al computer.",
      ],
    },
    es: {
      title: "Todas las cartas en pantalla, partidas con nombre",
      items: [
        "Modo cooperativo: el botón «Mostrar todas las cartas» muestra al grupo las cartas de todos los jugadores en una misma pantalla, sin los roles, para compararlas antes de designar a alguien. La ronda continúa.",
        "Cada partida puede recibir un nombre al crearla. La pantalla de inicio lista todas las partidas guardadas en el dispositivo (dirigidas o a las que se ha unido), con su nombre: una nueva partida ya no sustituye a la anterior.",
        "Dos preparaciones de partida: «simplificada» (modo cooperativo, 1 undercover) y «avanzada» (todas las opciones).",
        "Con 2 undercovers, cada uno tiene ahora su propia carta: desaparece la opción «la misma carta para los dos».",
        "Las partidas se juegan ahora siempre con el juego básico y la expansión: la elección de las cartas desaparece de la creación de la partida.",
        "Al crear una partida, quien dirige ve una estimación de la duración del taller según el número de rondas (alrededor de una hora para 3 a 4 rondas).",
        "Después del debate de una ronda, el botón «Siguiente ronda» (o «Ver los resultados» en la última ronda) continúa directamente, sin volver a la pantalla de roles de la ronda terminada.",
        "Al final de la partida, «Volver al panel» pasa a ser «Volver al inicio» y lleva a la pantalla de inicio (partidas guardadas, cartas, ayuda).",
        "Las instrucciones hablan de «dispositivo» en lugar de «teléfono»: también se puede jugar en un ordenador.",
      ],
    },
  },
  {
    date: "2026-11-23",
    title: "Le jeu en cinq langues",
    items: [
      "Le jeu est désormais disponible en français, anglais, allemand, italien et espagnol : interface, aide et toutes les cartes des deux éditions. Les traductions sont encore à relire.",
      "La langue est celle du téléphone, ou celle du lien ouvert. Pour en changer, utilisez le choix « Langue » en bas de l'accueil, de l'écran « Rejoindre une partie » ou de l'écran de sa carte : il est mémorisé sur ce téléphone.",
      "Dans une même partie, chacun peut jouer dans sa langue : le code de partie et la distribution des cartes ne changent pas.",
      "Les liens et QR codes de l'animateur sont dans sa langue : dans Teams ou une messagerie, leur aperçu (titre, description, image) est traduit.",
      "L'export Excel du catalogue contient aussi les traductions, en colonnes à côté du français, pour les faire relire.",
    ],
    en: {
      title: "The game in five languages",
      items: [
        "The game is now available in French, English, German, Italian and Spanish: interface, help and all the cards of both editions. The translations still need to be reviewed.",
        "The language follows your phone's settings, or the link you opened. To change it, use the “Language” option at the bottom of the home screen, the “Join a game” screen or your card screen: it is remembered on this phone.",
        "Within the same game, everyone can play in their own language: the game code and the cards dealt do not change.",
        "The facilitator's links and QR codes are in their language: in Teams or a messaging app, their preview (title, description, image) is translated.",
        "The catalogue's Excel export also contains the translations, in columns next to the French, so they can be reviewed.",
      ],
    },
    de: {
      title: "Das Spiel in fünf Sprachen",
      items: [
        "Das Spiel ist jetzt auf Französisch, Englisch, Deutsch, Italienisch und Spanisch verfügbar: Oberfläche, Hilfe und alle Karten beider Editionen. Die Übersetzungen müssen noch geprüft werden.",
        "Die Sprache richtet sich nach dem Telefon oder nach dem geöffneten Link. Zum Wechseln nutzen Sie die Auswahl „Sprache“ unten auf der Startseite, auf dem Bildschirm „Spiel beitreten“ oder auf dem Bildschirm Ihrer Karte: Sie wird auf diesem Telefon gespeichert.",
        "Im selben Spiel kann jeder in seiner Sprache spielen: Der Spielcode und die verteilten Karten ändern sich nicht.",
        "Die Links und QR-Codes der Spielleitung sind in ihrer Sprache: In Teams oder einem Messenger ist ihre Vorschau (Titel, Beschreibung, Bild) übersetzt.",
        "Der Excel-Export des Katalogs enthält auch die Übersetzungen, in Spalten neben dem Französischen, damit sie geprüft werden können.",
      ],
    },
    it: {
      title: "Il gioco in cinque lingue",
      items: [
        "Il gioco è ora disponibile in francese, inglese, tedesco, italiano e spagnolo: interfaccia, aiuto e tutte le carte delle due edizioni. Le traduzioni sono ancora da rivedere.",
        "La lingua è quella del telefono, o quella del link aperto. Per cambiarla, usate la scelta «Lingua» in fondo alla home, alla schermata «Entra in una partita» o alla schermata della propria carta: viene memorizzata su questo telefono.",
        "Nella stessa partita, ognuno può giocare nella propria lingua: il codice della partita e la distribuzione delle carte non cambiano.",
        "I link e i QR code di chi conduce sono nella sua lingua: in Teams o in una chat, la loro anteprima (titolo, descrizione, immagine) è tradotta.",
        "L'esportazione Excel del catalogo contiene anche le traduzioni, in colonne accanto al francese, per farle rivedere.",
      ],
    },
    es: {
      title: "El juego en cinco idiomas",
      items: [
        "El juego ya está disponible en francés, inglés, alemán, italiano y español: interfaz, ayuda y todas las cartas de las dos ediciones. Las traducciones aún están por revisar.",
        "El idioma es el del teléfono, o el del enlace abierto. Para cambiarlo, usad la opción «Idioma» al pie de la página de inicio, de la pantalla «Unirse a una partida» o de la pantalla de vuestra carta: se guarda en este teléfono.",
        "En una misma partida, cada uno puede jugar en su idioma: el código de la partida y el reparto de las cartas no cambian.",
        "Los enlaces y códigos QR de quien dirige están en su idioma: en Teams o en una mensajería, su vista previa (título, descripción, imagen) está traducida.",
        "La exportación a Excel del catálogo también contiene las traducciones, en columnas junto al francés, para que se revisen.",
      ],
    },
  },
  {
    date: "2026-11-23",
    title: "Dos de cartes plus lisibles",
    items: [
      "Le titre de la règle d'or est désormais écrit en texte sur le dos des cartes, et non plus dans l'image : il reste net à toutes les tailles d'écran et il est lu par les lecteurs d'écran. Le libellé « Règle d'or » est un peu plus clair, pour mieux ressortir sur le fond.",
      "Les illustrations et les couleurs ne changent pas.",
    ],
    en: {
      title: "Easier-to-read card backs",
      items: [
        "The golden rule's title is now written as text on the card backs, rather than in the image: it stays sharp at every screen size and is read out by screen readers. The “Golden rule” label is slightly lighter, to stand out better against the background.",
        "The illustrations and colours are unchanged.",
      ],
    },
    de: {
      title: "Besser lesbare Kartenrückseiten",
      items: [
        "Der Titel der goldenen Regel steht jetzt als Text auf der Kartenrückseite und nicht mehr im Bild: Er bleibt auf allen Bildschirmgrößen scharf und wird von Screenreadern vorgelesen. Die Beschriftung „Goldene Regel“ ist etwas heller, damit sie sich besser vom Hintergrund abhebt.",
        "Illustrationen und Farben bleiben unverändert.",
      ],
    },
    it: {
      title: "Dorsi delle carte più leggibili",
      items: [
        "Il titolo della regola d'oro è ora scritto come testo sul dorso delle carte, e non più nell'immagine: resta nitido su tutti gli schermi ed è letto dai lettori di schermo. L'etichetta «Regola d'oro» è un po' più chiara, per risaltare meglio sullo sfondo.",
        "Le illustrazioni e i colori non cambiano.",
      ],
    },
    es: {
      title: "Dorsos de las cartas más legibles",
      items: [
        "El título de la regla de oro aparece ahora como texto en el dorso de las cartas, y no en la imagen: se ve nítido en todos los tamaños de pantalla y lo leen los lectores de pantalla. La etiqueta «Regla de oro» es algo más clara, para destacar mejor sobre el fondo.",
        "Las ilustraciones y los colores no cambian.",
      ],
    },
  },
  {
    date: "2026-11-23",
    title: "Afficher la carte d'un joueur",
    items: [
      "Mode coopératif : sur l'écran de l'animateur, le bouton en forme d'œil, à gauche de « Désigner », affiche la carte d'un joueur à tout le groupe, par exemple au vidéoprojecteur pendant qu'il la lit. Son rôle n'est pas révélé.",
      "Le mode compétitif n'a pas ce bouton : chacun y décrit sa carte avec ses mots, et l'afficher trahirait le bluff de l'undercover. La préparation de la partie le précise.",
    ],
  },
  {
    date: "2026-11-23",
    title: "Illustrations des règles d'or remises à leur place",
    items: [
      "Chaque dos de carte montre désormais l'illustration de sa règle d'or : la main qui garde le contrôle pour le contrôle humain, le bouclier pour la sécurité, l'institution reliée à tous les domaines pour la gouvernance, la feuille pour l'impact environnemental, le cercle de personnes pour l'équité et l'inclusion, le cœur pour l'IA au cœur de l'humain. Les titres et les couleurs ne changent pas.",
      "Le mode low-tech suit le même changement.",
    ],
  },
  {
    date: "2026-11-17",
    title: "Aperçu des liens, code plus long, écran animateur allégé",
    items: [
      "Les liens envoyés dans Teams ou une messagerie affichent désormais un aperçu propre : un titre qui dit ce que l'on ouvre (rejoindre une partie, résultats de la partie…) et une image du jeu. Les liens déjà envoyés gardent l'ancien aperçu.",
      "L'écran de l'animateur n'affiche plus le bouton « Distribuer sur ce téléphone », sans objet quand l'écran est projeté.",
      "Le code de partie compte désormais 9 caractères au lieu de 8, pour prévoir de nouvelles éditions spéciales. Les codes des parties en cours ne sont plus valables : créez une nouvelle partie.",
    ],
  },
  {
    date: "2026-11-17",
    title: "Édition Product Owner",
    items: [
      "Les cartes undercover sont plus difficiles à repérer : 6 cartes par règle d'or au lieu de 4, dont 2 faciles, 2 moyennes et 2 difficiles. Dans les cartes difficiles, l'infraction se cache dans un détail et la formulation ressemble à celle d'une bonne pratique.",
      "Les nouvelles cartes undercover font partie de l'extension : le jeu de base garde une carte facile par règle.",
      "Les « civils » deviennent des « équipiers », un terme plus clair pour celles et ceux qui ne connaissent pas le jeu d'origine. L'undercover garde son nom.",
      "Nouvelle édition spéciale pour les Product Owners : mêmes 7 règles d'or, mais des cartes tirées de situations de PO (discovery, backlog, recette, roadmap, parties prenantes).",
      "Une partie en édition spéciale a un thème vert et un badge dans la barre du haut, pour la distinguer d'une session générique.",
      "Le catalogue des cartes propose les deux éditions.",
    ],
  },
  {
    date: "2026-11-06",
    title: "Retours d'utilisateurs",
    items: [
      "La carte se retourne d'une touche, d'un clic ou d'un glissement, et le même geste la cache : plus besoin de garder le doigt appuyé.",
      "Faire glisser le doigt de haut en bas sur la carte fait défiler la page, comme ailleurs sur le site.",
      "L'en-tête de chaque carte affiche le numéro et le titre de sa règle d'or ; l'énoncé de la règle apparaît dans un bandeau distinct.",
      "Deux joueurs ne reçoivent plus jamais la même carte dans une manche.",
      "2 undercovers à partir de 7 joueurs seulement : en dessous, le choix reste visible mais n'est pas disponible.",
      "10 joueurs au maximum. Au-delà de 5 joueurs, le jeu de base et l'extension sont obligatoires : le jeu de base seul n'a pas assez de cartes différentes (4 bonnes pratiques seulement pour la règle 1).",
      "Un second appui sur « ? » referme l'aide et ramène à l'écran précédent.",
      "Nouvelle page « Nouveautés » : ce qui a changé à chaque mise à jour.",
      "Le catalogue des cartes s'exporte en fichier Excel, pour revoir et modifier les textes plus facilement.",
    ],
  },
  {
    date: "2026-10-27",
    title: "Une carte par undercover",
    items: [
      "Avec 2 undercovers, l'animateur choisit s'ils ont la même carte ou une carte différente chacun (avec l'extension).",
      "Les codes de partie créés avant cette version ne sont plus acceptés.",
    ],
  },
  {
    date: "2026-10-26",
    title: "Extension métiers et fin de partie",
    items: [
      "Extension de 88 cartes tirées des métiers administratifs de l'assurance, à valider en atelier : 132 cartes au total.",
      "Les règles d'or reprennent les formulations exactes de la charte ; la page des règles présente l'objectif du jeu.",
      "Catalogue des cartes plus lisible : une section repliable par règle, des cartes de même taille, un filtre jeu de base / extension.",
      "En fin de partie, chaque manche se rouvre pour revoir qui avait quelle carte, y compris les manches non jouées d'une partie terminée plus tôt.",
      "Animations sobres dans l'affichage normal : carte qui se retourne, éventail de l'accueil, score qui progresse, débrief dévoilé dans l'ordre.",
      "Accessibilité du mode low-tech améliorée (contrastes, titres pour les lecteurs d'écran).",
    ],
  },
  {
    date: "2026-10-24",
    title: "Retours des premiers ateliers",
    items: [
      "Fin du chrono bien visible, débat d'une minute par défaut et minuteur de discussion au débrief.",
      "Le rôle d'undercover et le premier joueur tournent d'une manche à l'autre.",
      "Mode compétitif à partir de 4 joueurs ; conseils de bluff pour l'undercover et mission pour les civils.",
      "Questions de débrief propres à chaque règle d'or ; cartes undercover réécrites pour ne plus se repérer d'emblée.",
      "Messages rassurants en cas de désignation à tort, rappel « Manche suivante » côté animateur.",
    ],
  },
  {
    date: "2026-10-22",
    title: "Grand écran",
    items: ["Mise en page adaptée aux grands écrans et au vidéoprojecteur."],
  },
  {
    date: "2026-10-21",
    title: "Modes de jeu et low-tech",
    items: [
      "Modes coopératif (score d'équipe) et compétitif.",
      "Prénoms des joueurs, choix des règles d'or jouées, nombre de manches et minuteur de débat.",
      "Dos de cartes illustrés des 7 règles d'or.",
      "Mode low-tech : affichage sobre et léger, qui consomme moins de données.",
      "Corrections d'accessibilité (WCAG 2.1 AA).",
    ],
  },
  {
    date: "2026-10-20",
    title: "Première version",
    items: ["Le jeu de cartes « IA responsable » se joue sur les appareils des participants, avec un QR code pour rejoindre la partie."],
  },
];

export const LATEST_CHANGE = CHANGELOG[0].date;
