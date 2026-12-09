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
    date: "2026-12-09",
    title: "Débrief : à vous de raconter",
    items: [
      "Les questions du débrief invitent à partager des expériences plutôt qu'à analyser : une invitation courte par règle d'or (« Racontez une fois où quelqu'un a relu, ou aurait dû relire, ce que l'IA avait produit »), puis : avez-vous vécu une situation qui ressemble à ces cartes, comment cela pourrait-il se passer avec davantage d'IA dans vos outils, quelle bonne pratique aimeriez-vous voir chez vous.",
    ],
    en: {
      title: "Debrief: your turn to share",
      items: [
        "The debrief questions now invite people to share experiences rather than analyse: one short prompt per golden rule (\"Tell us about a time someone reviewed, or should have reviewed, what the AI had produced\"), then: have you experienced a situation like these cards, how could this play out with more AI in your tools, which good practice would you like to see where you work.",
      ],
    },
    de: {
      title: "Nachbesprechung: Jetzt erzählen Sie",
      items: [
        "Die Fragen der Nachbesprechung laden dazu ein, Erfahrungen zu teilen, statt zu analysieren: ein kurzer Impuls pro goldener Regel („Erzählen Sie von einem Fall, in dem jemand geprüft hat – oder hätte prüfen sollen –, was die KI erzeugt hatte“), dann: Haben Sie eine Situation wie auf diesen Karten erlebt, wie könnte das mit mehr KI in Ihren Tools aussehen, welche gute Praxis würden Sie gern bei Ihnen sehen.",
      ],
    },
    it: {
      title: "Debriefing: tocca a voi raccontare",
      items: [
        "Le domande del debriefing invitano a condividere esperienze più che ad analizzare: un invito breve per regola d'oro («Raccontate una volta in cui qualcuno ha riletto, o avrebbe dovuto rileggere, ciò che l'IA aveva prodotto»), poi: avete vissuto una situazione simile a queste carte, come potrebbe andare con più IA nei vostri strumenti, quale buona pratica vorreste vedere da voi.",
      ],
    },
    es: {
      title: "Debate final: os toca contar",
      items: [
        "Las preguntas del debate final invitan a compartir experiencias más que a analizar: una invitación corta por regla de oro («Contad una vez en que alguien revisó, o debería haber revisado, lo que la IA había producido»), y luego: ¿habéis vivido una situación parecida a estas cartas?, ¿cómo podría ser con más IA en vuestras herramientas?, ¿qué buena práctica os gustaría ver en vuestro caso?",
      ],
    },
  },
  {
    date: "2026-12-09",
    title: "Vidéoprojecteur : une caméra filme la table",
    items: [
      "La table ne change plus de taille d'une étape à l'autre : au Débat, la caméra bascule pour la filmer de biais et découvre le minuteur caché derrière elle ; au Vote, le titre prend sa place. La règle d'or se range, avec sa petite carte, à côté du numéro de la manche.",
      "Les cartes révélées sont plus grandes et lisibles de loin : on en voit au moins cinq d'un coup, les suivantes défilent.",
    ],
    en: {
      title: "Projector: a camera films the table",
      items: [
        "The table no longer changes size from one step to the next: at the Debate, the camera tilts to film it at an angle and reveals the timer hidden behind it; at the Vote, the title takes its place. The golden rule moves, with its small card, next to the round number.",
        "Revealed cards are larger and readable from afar: at least five show at once, the next ones scroll.",
      ],
    },
    de: {
      title: "Beamer: eine Kamera filmt den Tisch",
      items: [
        "Der Tisch ändert seine Größe nicht mehr von Schritt zu Schritt: In der Diskussion kippt die Kamera, filmt ihn schräg und zeigt den dahinter versteckten Timer; bei der Abstimmung nimmt der Titel seinen Platz ein. Die goldene Regel rückt mit ihrer kleinen Karte neben die Rundennummer.",
        "Aufgedeckte Karten sind größer und von Weitem lesbar: Mindestens fünf sind gleichzeitig zu sehen, die weiteren lassen sich durchblättern.",
      ],
    },
    it: {
      title: "Proiettore: una telecamera riprende il tavolo",
      items: [
        "Il tavolo non cambia più dimensione da una fase all'altra: al Dibattito la telecamera si inclina per riprenderlo di sbieco e scopre il timer nascosto dietro; al Voto il titolo ne prende il posto. La regola d'oro si sposta, con la sua piccola carta, accanto al numero del turno.",
        "Le carte rivelate sono più grandi e leggibili da lontano: se ne vedono almeno cinque insieme, le successive scorrono.",
      ],
    },
    es: {
      title: "Proyector: una cámara filma la mesa",
      items: [
        "La mesa ya no cambia de tamaño de una etapa a otra: en el Debate, la cámara se inclina para filmarla de lado y descubre el temporizador escondido detrás; en la Votación, el título ocupa su lugar. La regla de oro se coloca, con su pequeña carta, junto al número de la ronda.",
        "Las cartas reveladas son más grandes y legibles de lejos: se ven al menos cinco a la vez, las siguientes se desplazan.",
      ],
    },
  },
  {
    date: "2026-12-09",
    title: "Noms des règles d'or",
    items: ["Les noms des règles d'or ne sont plus jamais coupés au milieu d'un mot, sur les cartes comme dans le reste du jeu."],
    en: { title: "Golden rule names", items: ["Golden rule names are never split in the middle of a word any more, on the cards or anywhere else in the game."] },
    de: { title: "Namen der goldenen Regeln", items: ["Die Namen der goldenen Regeln werden nicht mehr mitten im Wort getrennt, weder auf den Karten noch sonst im Spiel."] },
    it: { title: "Nomi delle regole d'oro", items: ["I nomi delle regole d'oro non vengono più spezzati a metà parola, né sulle carte né nel resto del gioco."] },
    es: { title: "Nombres de las reglas de oro", items: ["Los nombres de las reglas de oro ya no se cortan en mitad de una palabra, ni en las cartas ni en el resto del juego."] },
  },
  {
    date: "2026-12-08",
    title: "Vidéoprojecteur : la manche sur une table de jeu",
    items: [
      "La barre des étapes se fait discrète : un fil de points aux noms en gris clair, où l'étape en cours ressort, et des flèches estompées qui réapparaissent quand la souris s'en approche. Les passages d'une étape à l'autre sont aussi plus doux : la table reste en place.",
      "Sur le téléphone de chaque joueur : son rang dans l'ordre de parole, et un carnet « Mes soupçons » (Fiable, ? ou Louche pour chaque autre joueur) qui reste sur son téléphone.",
      "Dès « Rejoindre », la manche se joue autour d'une table : les joueurs y sont assis, le QR code est posé au centre, puis au tour de parole chacun a sa carte face cachée devant lui et la place de celui qui commence s'allume.",
      "En mode coopératif, la phase Débat montre une table aux couleurs de la règle d'or : chaque joueur y est assis dans l'ordre de parole, sa carte posée devant lui. « Révéler les cartes » les fait glisser au milieu de la table, puis les retourne.",
      "Au vote, on désigne le suspect en touchant sa carte. Au résultat, la carte undercover ressort en rouge, les autres s'estompent, et les points s'allument sur une piste de score, manche par manche.",
    ],
    en: {
      title: "Projector: the round on a game table",
      items: [
        "The step bar steps back: a thread of dots with light grey names where the current step stands out, and faded arrows that come back when the mouse gets close. Moving from one step to the next is smoother too: the table stays in place.",
        "On each player's phone: their place in the speaking order, and a “My suspicions” notebook (Trusted, ? or Shady for each other player) that stays on their phone.",
        "From “Join” onwards, the round is played around a table: the players sit there, the QR code lies in the middle, then during the reading turn each player has their card face down in front of them and the first speaker's seat lights up.",
        "In cooperative mode, the Debate phase shows a table in the colours of the golden rule: each player sits there in speaking order, with their card in front of them. “Reveal the cards” slides them to the middle of the table, then turns them over.",
        "At the vote, you accuse a suspect by tapping their card. At the result, the undercover card stands out in red, the others fade, and the points light up on a score track, round by round.",
      ],
    },
    de: {
      title: "Beamer: die Runde an einem Spieltisch",
      items: [
        "Die Schrittleiste nimmt sich zurück: eine Linie aus Punkten mit hellgrauen Namen, bei der der aktuelle Schritt hervortritt, und verblasste Pfeile, die wieder erscheinen, wenn die Maus in die Nähe kommt. Auch die Übergänge zwischen den Schritten sind sanfter: Der Tisch bleibt an seinem Platz.",
        "Auf dem Handy jeder Person: ihre Position in der Redereihenfolge und ein Notizbuch „Mein Verdacht“ (Glaubwürdig, ? oder Verdächtig für jede andere Person), das auf dem Handy bleibt.",
        "Ab „Beitreten“ wird die Runde an einem Tisch gespielt: Die Personen sitzen dort, der QR-Code liegt in der Mitte, dann hat beim Vorlesen jede ihre Karte verdeckt vor sich, und der Platz der Person, die beginnt, leuchtet auf.",
        "Im kooperativen Modus zeigt die Phase Debatte einen Tisch in den Farben der goldenen Regel: Jede Person sitzt dort in der Redereihenfolge, ihre Karte vor sich. „Karten aufdecken“ schiebt sie in die Tischmitte und dreht sie dann um.",
        "Bei der Abstimmung benennt man die verdächtige Person, indem man ihre Karte antippt. Beim Ergebnis hebt sich die Undercover-Karte rot hervor, die anderen verblassen, und die Punkte leuchten Runde für Runde auf einer Punkteleiste auf.",
      ],
    },
    it: {
      title: "Videoproiettore: la manche su un tavolo da gioco",
      items: [
        "La barra delle fasi si fa discreta: un filo di punti con i nomi in grigio chiaro, dove la fase in corso risalta, e frecce attenuate che ricompaiono quando il mouse si avvicina. Anche i passaggi da una fase all'altra sono più morbidi: il tavolo resta al suo posto.",
        "Sul telefono di ogni giocatore: la sua posizione nell'ordine di parola e un taccuino «I miei sospetti» (Affidabile, ? o Sospetto per ogni altro giocatore) che resta sul suo telefono.",
        "Da «Unisciti», la manche si gioca attorno a un tavolo: i giocatori vi sono seduti, il QR code è al centro, poi durante il giro di parola ognuno ha la sua carta coperta davanti e il posto di chi inizia si illumina.",
        "In modalità cooperativa, la fase Dibattito mostra un tavolo nei colori della regola d'oro: ogni giocatore vi siede nell'ordine di parola, con la sua carta davanti. «Rivela le carte» le fa scivolare al centro del tavolo, poi le gira.",
        "Al voto, si indica il sospettato toccando la sua carta. Al risultato, la carta undercover risalta in rosso, le altre sbiadiscono e i punti si accendono su una pista del punteggio, manche dopo manche.",
      ],
    },
    es: {
      title: "Videoproyector: la ronda en una mesa de juego",
      items: [
        "La barra de etapas se vuelve discreta: un hilo de puntos con los nombres en gris claro, donde la etapa actual destaca, y flechas atenuadas que reaparecen cuando el ratón se acerca. Los pasos de una etapa a otra también son más suaves: la mesa se queda en su sitio.",
        "En el teléfono de cada jugador: su posición en el orden de palabra y un cuaderno «Mis sospechas» (Fiable, ? o Sospechoso para cada otro jugador) que se queda en su teléfono.",
        "Desde «Unirse», la ronda se juega alrededor de una mesa: los jugadores están sentados, el código QR está en el centro, y en el turno de palabra cada uno tiene su carta boca abajo delante y el sitio de quien empieza se ilumina.",
        "En modo cooperativo, la fase Debate muestra una mesa con los colores de la regla de oro: cada jugador se sienta en el orden de palabra, con su carta delante. «Revelar las cartas» las desliza al centro de la mesa y luego les da la vuelta.",
        "En la votación, se señala al sospechoso tocando su carta. En el resultado, la carta undercover destaca en rojo, las demás se atenúan y los puntos se encienden en una pista de puntuación, ronda a ronda.",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Mode Mégamix et code de partie en 3 groupes",
    items: [
      "Nouveau mode Mégamix : cochez plusieurs éditions (choix en tuiles), chaque manche mêle leurs cartes, avec une pastille pour l'édition de chaque carte et une barre du haut aux couleurs des éditions cochées.",
      "Le code de partie passe à 12 caractères, en 3 groupes de 4, plus faciles à lire. Les parties créées avant cette mise à jour sont à recréer.",
    ],
    en: {
      title: "Mix mode and a game code in 3 groups",
      items: [
        "New Mix mode: tick several editions (picked as tiles), each round mixes their cards, with a badge for each card's edition and a top bar in the colours of the ticked editions.",
        "The game code now has 12 characters, in 3 groups of 4, easier to read. Games created before this update must be created again.",
      ],
    },
    de: {
      title: "Mischmodus und Spielcode in 3 Gruppen",
      items: [
        "Neuer Mischmodus: Kreuzen Sie mehrere Editionen an (Auswahl in Kacheln), jede Runde mischt ihre Karten, mit einem Etikett für die Edition jeder Karte und einer oberen Leiste in den Farben der angekreuzten Editionen.",
        "Der Spielcode hat jetzt 12 Zeichen in 3 Vierergruppen, leichter zu lesen. Vor diesem Update erstellte Spiele müssen neu erstellt werden.",
      ],
    },
    it: {
      title: "Modalità Mix e codice di gioco in 3 gruppi",
      items: [
        "Nuova modalità Mix: spunta più edizioni (scelta a riquadri), ogni manche ne mescola le carte, con un'etichetta per l'edizione di ogni carta e la barra in alto nei colori delle edizioni spuntate.",
        "Il codice di gioco passa a 12 caratteri, in 3 gruppi di 4, più facili da leggere. Le partite create prima di questo aggiornamento vanno ricreate.",
      ],
    },
    es: {
      title: "Modo Mezcla y código de partida en 3 grupos",
      items: [
        "Nuevo modo Mezcla: marca varias ediciones (elección en mosaicos), cada ronda mezcla sus cartas, con una etiqueta para la edición de cada carta y la barra superior en los colores de las ediciones marcadas.",
        "El código de partida pasa a 12 caracteres, en 3 grupos de 4, más fáciles de leer. Las partidas creadas antes de esta actualización deben crearse de nuevo.",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Fin de manche et fin de partie",
    items: [
      "Arrêter la partie pendant une manche ne fait plus baisser le score : la manche interrompue est hors score.",
      "Au vidéoprojecteur, la flèche suivante (ou la télécommande) enchaîne résultat, débrief et manche suivante, et le verdict n'est plus annoncé deux fois.",
      "Nouvelle étape « À retenir » en fin de partie, avec les règles d'or travaillées, aussi dans les résultats des joueurs.",
    ],
    en: {
      title: "End of round and end of game",
      items: [
        "Stopping the game during a round no longer lowers the score: the interrupted round is not scored.",
        "On the projector, the next arrow (or the clicker) goes from the result to the debrief and on to the next round, and the verdict is no longer announced twice.",
        "A new “Takeaways” step at the end of the game lists the golden rules practised, also in the players' results.",
      ],
    },
    de: {
      title: "Rundenende und Spielende",
      items: [
        "Wird das Spiel während einer Runde beendet, sinkt die Punktzahl nicht mehr: Die abgebrochene Runde wird nicht gewertet.",
        "Am Beamer führt der Pfeil nach rechts (oder der Presenter) vom Ergebnis zur Nachbesprechung und weiter zur nächsten Runde, und das Ergebnis wird nicht mehr zweimal angekündigt.",
        "Ein neuer Schritt „Zum Mitnehmen“ am Spielende zeigt die geübten goldenen Regeln, auch in den Ergebnissen der Spielenden.",
      ],
    },
    it: {
      title: "Fine della manche e fine della partita",
      items: [
        "Terminare la partita durante una manche non abbassa più il punteggio: la manche interrotta è fuori punteggio.",
        "Al videoproiettore, la freccia avanti (o il telecomando) porta dal risultato al debriefing e poi alla manche successiva, e il verdetto non viene più annunciato due volte.",
        "Un nuovo passaggio « Da ricordare » a fine partita elenca le regole d'oro affrontate, anche nei risultati dei giocatori.",
      ],
    },
    es: {
      title: "Fin de ronda y fin de partida",
      items: [
        "Terminar la partida durante una ronda ya no baja la puntuación: la ronda interrumpida no se puntúa.",
        "En el proyector, la flecha siguiente (o el mando) lleva del resultado al debriefing y luego a la ronda siguiente, y el veredicto ya no se anuncia dos veces.",
        "Un nuevo paso « Para recordar » al final de la partida muestra las reglas de oro trabajadas, también en los resultados de los jugadores.",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Création de partie plus claire",
    items: [
      "La case « Déclarer l'atelier » est proposée partout, application installée comprise, reste visible à côté du bouton de création et se souvient du dernier choix ; laissée décochée, l'écran de fin propose le formulaire.",
      "Un réglage à corriger s'affiche en tête de la rubrique concernée, entourée de rouge, au lieu de rester sous le formulaire.",
        "Les boutons − et + du nombre de joueurs et de manches se grisent quand le minimum ou le maximum est atteint.",
        "Une édition qui n'a pas assez de cartes pour le nombre de joueurs le signale tout de suite et empêche de créer la partie ; le Mégamix lève la limite.",
    ],
    en: {
      title: "Clearer game creation",
      items: [
        "The “Log this workshop” box is offered everywhere, installed app included, stays visible next to the create button and remembers your last choice; left unticked, the end screen offers the form.",
        "A setting to fix is shown at the top of the section concerned, outlined in red, instead of below the form.",
        "The − and + buttons for the number of players and rounds are greyed out once the minimum or maximum is reached.",
        "An edition without enough cards for the number of players says so straight away and prevents creating the game; Mix lifts the limit.",
      ],
    },
    de: {
      title: "Übersichtlicheres Erstellen des Spiels",
      items: [
        "Das Kästchen „Workshop melden“ wird überall angeboten, auch in der installierten App, bleibt neben der Schaltfläche zum Erstellen sichtbar und merkt sich die letzte Wahl; nicht angekreuzt, bietet der Endbildschirm das Formular an.",
        "Eine zu korrigierende Einstellung wird oben im betroffenen, rot umrandeten Abschnitt angezeigt statt unter dem Formular.",
        "Die Schaltflächen − und + für die Anzahl der Spieler und Runden werden ausgegraut, sobald das Minimum oder Maximum erreicht ist.",
        "Eine Edition, die nicht genug Karten für die Spielerzahl hat, meldet dies sofort und verhindert das Erstellen des Spiels; die Mischung hebt die Grenze auf.",
      ],
    },
    it: {
      title: "Creazione della partita più chiara",
      items: [
        "La casella « Registra il workshop » è proposta ovunque, app installata compresa, resta visibile accanto al pulsante di creazione e ricorda l'ultima scelta; se non spuntata, la schermata finale propone il modulo.",
        "Un'impostazione da correggere appare in cima alla sezione interessata, bordata di rosso, invece che sotto il modulo.",
        "I pulsanti − e + del numero di giocatori e di manche diventano grigi quando si raggiunge il minimo o il massimo.",
        "Un'edizione che non ha abbastanza carte per il numero di giocatori lo segnala subito e impedisce di creare la partita; il Mix toglie il limite.",
      ],
    },
    es: {
      title: "Creación de partida más clara",
      items: [
        "La casilla « Registrar el taller » se ofrece en todas partes, aplicación instalada incluida, queda visible junto al botón de creación y recuerda la última elección; sin marcar, la pantalla final propone el formulario.",
        "Un ajuste por corregir aparece al principio de la sección correspondiente, enmarcada en rojo, en lugar de debajo del formulario.",
        "Los botones − y + del número de jugadores y de rondas se atenúan al alcanzar el mínimo o el máximo.",
        "Una edición sin suficientes cartas para el número de jugadores lo indica enseguida e impide crear la partida; la Mezcla quita el límite.",
      ],
    },
  },
  {
    date: "2026-12-08",
    title: "Cartes plus lisibles",
    items: [
      "Les personnes et les IA qui agissent sont en gras (personnes soulignées d'un trait, IA en pointillés), les mots ne sont plus coupés en fin de ligne, et « Hors de cause » remplace « disculpé ».",
    ],
    en: {
      title: "Easier-to-read cards",
      items: [
        "The people and the AI taking action are in bold (people underlined with a solid line, AI with a dotted line), and words are no longer split at the end of a line.",
      ],
    },
    de: {
      title: "Besser lesbare Karten",
      items: [
        "Die handelnden Personen und KI sind fett (Personen durchgehend unterstrichen, KI gepunktet), und Wörter werden am Zeilenende nicht mehr getrennt.",
      ],
    },
    it: {
      title: "Carte più leggibili",
      items: [
        "Le persone e le IA che agiscono sono in grassetto (persone sottolineate con una linea continua, IA a puntini), le parole non vengono più spezzate a fine riga e « Fuori sospetto » sostituisce « scagionato ».",
      ],
    },
    es: {
      title: "Cartas más legibles",
      items: [
        "Las personas y las IA que actúan aparecen en negrita (personas subrayadas con una línea continua, IA con puntos), las palabras ya no se cortan al final de la línea y « Fuera de sospecha » sustituye a « exculpado ».",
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
