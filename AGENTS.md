# Consignes pour les agents de code

Undercover IA responsable est un serious game web, joué sur les téléphones des participants, l'animateur pouvant projeter son écran. L'interface existe en cinq langues (français de référence, anglais, allemand, italien, espagnol). C'est un **site 100 % statique, sans backend** : HTML, CSS et JavaScript (modules ES), sans framework, sans dépendance npm ni étape de build. Il est publié sur GitHub Pages depuis `main`.

## Commandes

```bash
npm test               # tous les tests (node --test, Node 18+) : à lancer après toute modification de js/
npm run cartes:export  # classeur Excel des cartes (même fichier que le bouton du catalogue)
npm run liens:generer  # pages d'entrée des liens, par langue (links/), après un changement de textes link.* ou de langue
npm run apercu         # images d'aperçu des liens par langue (img/apercu-<langue>.png ; Python + Pillow)
npm run icones         # icônes PNG de l'application installée (icons/) et logo de l'aperçu des liens (scripts/apercu-logo.png) ; Python + Pillow, si le logo (icons/logo.svg) change
npm run captures       # captures d'écran du manifeste (img/pwa/ ; Playwright), si ces écrans changent
npm start              # serveur local : http://localhost:8000
npm run docker:build   # image Docker
npm run docker:run     # conteneur durci : http://localhost:8080
npm run k8s:render     # rendu Kustomize des manifestes Kubernetes
```

## Structure

| Chemin | Rôle |
| --- | --- |
| `index.html` | Page unique (CSP en balise meta) |
| `js/boot.js` | Script classique chargé dans `<head>` : mode low-tech et mode Présentation avant le premier affichage |
| `js/app.js` | Écrans, routeur (fragment d'URL `#/…`), minuteur, vidéoprojecteur, guide de l'animateur, étapes de la visite guidée, accessibilité |
| `js/demo.js` | Visite guidée (mode démo) : projecteur et bulle d'explication ; les étapes et la partie de démonstration sont dans `js/app.js` (`startDemo`, route `#/demo`) |
| `js/game.js` | Moteur déterministe : code de partie, distribution, conditions de victoire, scores |
| `js/cards.js` | Textes français (référence) des 7 règles d'or et des cartes de chaque édition (`EDITIONS`) : `classique` et `po` ont 146 cartes, 44 du jeu de base (`deck: "base"`, validées) et 102 de l'extension (`deck: "ext"`, à valider) ; les éditions métier `testeur`, `dev` et `ops` ont 84 cartes (8 bonnes pratiques et 4 undercovers par règle) |
| `js/sujets.js` | Vocabulaire « qui fait quoi », par langue : mots qui désignent une personne ou une IA dans le texte des cartes, balisés par `markSubjects()` et toujours affichés en gras, personnes soulignées d'un trait, IA en pointillés (classes `.sujet--humain`, `.sujet--ia`). Un nouveau métier ou outil dans les cartes s'y ajoute, dans chaque langue |
| `js/i18n.js`, `js/i18n/` | Langues proposées (`LANGUAGES`) et textes traduits : interface (`<langue>.js`, `fr.js` : référence, fonction `t()`), cartes et règles de toutes les éditions (`cards-<langue>.js`, par identifiant de carte) |
| `js/changelog.js` | Notes de version (page « Nouveautés ») |
| `js/xlsx.js` | Export Excel des cartes (navigateur et scripts), sans dépendance |
| `js/declaration.js` | Lien vers le formulaire « Déclarer l'atelier » (Microsoft Forms) ; vide, la case disparaît. Voir `doc/formulaire-declaration.md` |
| `js/icons.js` | Dessins SVG du mode low-tech |
| `js/entree.js`, `links/` | Pages d'entrée des liens à partager, par langue (aperçu Teams : titre, description, image `img/apercu-<langue>.png`), **générées** par `npm run liens:generer` : ne les modifiez pas à la main. Elles retiennent la langue du lien et redirigent vers l'application en gardant le fragment |
| `liens/` | Anciennes pages d'entrée (en français), gardées pour les liens déjà partagés |
| `scripts/` | Export Excel des cartes, génération des pages d'entrée, des images d'aperçu, des icônes et des captures d'écran (non servi) |
| `css/style.css` | Styles des deux thèmes (normal et low-tech, clair et sombre), des éditions spéciales, du grand écran et du mode Présentation |
| `css/table.css`, `css/polices/` | Habillage « table » du vidéoprojecteur (hors low-tech) et ses deux polices, hébergées ici (licence SIL OFL) |
| `css/hand.css` | Habillage « main du joueur » des écrans du joueur (hors low-tech) : rejoindre, ma carte, passer le téléphone, résultats ; et du guide de l'animateur |
| `css/host.css` | « La table de l'animateur » : manche, débrief et fin de partie hors vidéoprojecteur, sur ordinateur et téléphone (`data-hand`, sur le tapis de `css/hand.css`, hors low-tech) |
| `css/setup.css` | Habillage « Préparez la table » de la création de partie (hors low-tech) |
| `css/home.css` | Accueil hors low-tech, « la couverture du jeu » (`data-home`, sur le tapis de `css/hand.css`) |
| `css/pages.css` | Habillage « le livret du jeu » de « Comment jouer ? », « Toutes les cartes », « Nouveautés », « Reprendre une partie » et « Pourquoi un Web low-tech ? » (`data-page` posé par `render()`, hors low-tech) |
| `sw.js` | Service worker (hors ligne), `VERSION` du cache |
| `manifest.webmanifest`, `icons/`, `img/pwa/` | Application installable (PWA) : manifeste, icônes PNG (générées par `scripts/icones.py`), captures d'écran en français (`scripts/captures.mjs`). La tuile « Installer l'application » et le bandeau de mise à jour sont dans `js/app.js` |
| `vendor/qrcode.min.js` | Bibliothèque QR, hébergée localement |
| `tests/` | Tests `node --test` : moteur de jeu (`game`), traductions complètes dans toutes les langues (`i18n`), export Excel et cohérence des cartes (`cartes`), pages d'entrée des liens (`liens`), manifeste de l'application installable (`pwa`), lien de déclaration (`declaration`), vocabulaire « qui fait quoi » (`sujets`) |
| `doc/` | Documentation technique et d'exploitation |
| `docs/superpowers/` | Spécifications et plans de travail écrits avec les skills Superpowers (voir « Skills utiles ») |
| `Dockerfile`, `deploy/` | Image nginx et manifestes Kubernetes |

### Routes

Le routeur (`render()` dans `js/app.js`) lit le fragment d'URL : `#/` accueil ; `#/host` création de partie, `#/host/<code>` manche de l'animateur, `#/debrief/<code>[/<manche>]` débrief, `#/end/<code>` fin de partie ; `#/join/<code>/…` et `#/play/<code>/<place>` côté joueur, `#/over/<code>/<place>` fin de partie du joueur (sans rôles), `#/results/<code>/<résultats>` résultats reçus par le QR de l'animateur ; `#/rules` règles ; `#/cards` catalogue « Toutes les cartes » (et export Excel) ; `#/nouveautes` ; `#/lowtech` ; `#/guide/<code>` guide de l'animateur ; `#/reprendre[/<code>]` reprise d'une partie par l'animateur après une panne (code et manche lus par un joueur) ; `#/demo` visite guidée.

## Règles à respecter

### Application non connectée

C'est un engagement documenté dans `doc/fonctionnement-technique.md`. Ne le cassez pas :

- **Pas de requête vers un autre domaine :** ni CDN, ni police web chargée d'ailleurs (celles du vidéoprojecteur sont dans `css/polices/`), ni API, ni analytics, ni traceur. Une dépendance tierce doit être copiée dans `vendor/`.
- **Pas d'envoi de données :** pas de `POST`, pas de backend. L'état de jeu reste dans `localStorage` et dans le fragment d'URL des liens et QR codes.
- **CSP stricte :** pas de `<script>` ni d'attribut `style="…"` écrits dans le HTML, pas de gestionnaire `on…=""`. Ajoutez le code dans un fichier `.js` et les styles dans `css/style.css`. Modifier `el.style.x` en JavaScript reste autorisé.
- **Deux copies de la CSP :** si vous la changez, mettez à jour `index.html` (balise meta) **et** `deploy/nginx/default.conf` (en-tête HTTP), puis la documentation. Relancez ensuite `npm run liens:generer` (les pages de `links/` reprennent la CSP d'`index.html`) et reportez-la dans les anciennes pages de `liens/`.

### Versions et compatibilité

- À **chaque modification** d'un fichier servi, incrémentez `VERSION` dans `sw.js` (`v131`, `v132`…). Sinon, les téléphones gardent l'ancienne version en cache. Le service worker sert le cache d'abord ; le bandeau « Mettre à jour » de `js/app.js` active la nouvelle version, sans jamais interrompre une manche de lui-même.
- À chaque mise à jour **visible des joueurs ou de l'animateur**, ajoutez une entrée en tête de `js/changelog.js` (date de mise en ligne, changements du point de vue des joueurs), **dans les cinq langues** : c'est la page « Nouveautés ». La page regroupe les notes d'un même jour : gardez-les courtes, et fondez une retouche dans la note du jour qu'elle complète plutôt que d'en ajouter une.
- Un nouveau fichier servi doit être ajouté à `ASSETS` dans `sw.js` (s'il fait partie du cœur de l'application) et, s'il est dans un nouveau dossier, au `Dockerfile` et au `.dockerignore`.
- Changer le format du code de partie (`FIELDS` dans `js/game.js`) invalide les parties en cours : signalez-le à l'utilisateur.

### Interface et accessibilité

- **Langue :** les commentaires et les messages de commit sont en **français**.
- **Textes de l'interface :** jamais écrits en dur dans le code. Ajoutez-les à `js/i18n/fr.js` et affichez-les avec `t("clé", { paramètres })` (voir `js/i18n.js`) : pluriels avec une entrée `{ one, other }`, dates avec `formatDate()`. Échappez avec `esc()` les valeurs saisies par l'utilisateur (prénoms) avant de les passer à `t()`. Ajoutez chaque nouveau texte **dans toutes les langues** de `LANGUAGES` (`npm test` le vérifie), et chaque nouvelle entrée de `js/changelog.js` aussi (propriété par langue, par exemple `en: { title, items }`).
- **Vocabulaire des deux modes :** en compétitif, un joueur cache sa carte, c'est l'« undercover ». En coopératif, on démasque une carte, pas une personne : « la pratique infiltrée » (en : *rogue practice*, de : *eingeschleuste Praxis*, it : *pratica infiltrata*, es : *práctica infiltrada*), jamais « undercover » (`npm test` le vérifie). Un texte commun aux deux modes a une variante `<clé>Coop`, choisie par `tm(coop, clé)` dans `js/app.js` et `forMode()` dans `js/game.js`. Le catalogue des cartes suit le coopératif, mode par défaut. Le code, l'export Excel et le nom du jeu gardent `undercover`.
- **Textes des cartes :** affichez-les avec `cardText(card)`, `cardText(card, "why")` et `ruleText(rule, "theme")` (ou `summary`, `question`), jamais `card.text` directement. Une carte ajoutée, supprimée ou déplacée dans `js/cards.js` décale les identifiants : mettez à jour `js/i18n/cards-<langue>.js` dans le même commit.
- **Thèmes :** toute nouvelle interface doit fonctionner dans les deux thèmes (normal et low-tech), en clair et en sombre. Les couleurs passent par les variables CSS de `:root`.
- **Éditions spéciales :** chaque édition (PO, Testeur, Développeur, Ops) a sa couleur, posée par `:root[data-edition="…"]` dans `css/style.css` et reprise par `EDITION_THEME_COLORS` (couleur de la barre du navigateur) dans `js/app.js`. Une nouvelle édition demande : ses règles dans `EDITIONS` (`js/cards.js`), sa description et sa couleur (contraste vérifié dans les quatre thèmes), ses cartes traduites dans chaque `js/i18n/cards-<langue>.js`, son suffixe dans l'export Excel et sa couleur `--ed` (tuile du choix d'édition et pastille du Mégamix) dans `css/style.css`. Ajoutez-la toujours à la fin de `EDITIONS` : le code de partie stocke les éditions en masque de 16 bits (16 éditions au plus).
- **Mode Mégamix** (« Mix » en anglais, `melange` dans le code) **:** `edition: "melange"` et `editions: [...]` dans les réglages ; `gameRules()` (`js/game.js`) réunit les cartes des éditions cochées règle par règle, `mixedCards()` choisit à chaque manche quelques éditions qui figurent chacune sur au moins deux cartes d'équipiers.
- **Accessibilité (WCAG 2.1 AA) :**
  - contraste d'au moins 4,5:1 ;
  - cibles tactiles d'au moins 44 px ;
  - focus visible ;
  - libellés sur tous les champs ;
  - pas de défilement horizontal à 320 px, même avec le texte agrandi à 200 %.
- **Mode low-tech :** pas d'image décorative ni d'animation, police du système.
- **Animations (thème normal) :** courtes et sobres (transform et opacity), regroupées en fin de `css/style.css` sous `@media (prefers-reduced-motion: no-preference)` et `:root:not([data-lowtech])`. Un effet piloté en JavaScript vérifie `motionAllowed()`.
- **Grands écrans (≥ 1024 px) :** les mises en page en colonnes sont regroupées en fin de `css/style.css` et ciblent l'écran via `#app[data-view="…"]` (posé par `render()`). Les conteneurs de colonnes (`.host-side`, `.host-main`, `.debrief-uc`, `.debrief-civ`, `.results-rounds`) sont en `display: contents` sur mobile : **le rendu mobile ne doit pas changer** quand on retouche le grand écran, et l'ordre du DOM reste celui du mobile.

### Vidéoprojecteur : mode Présentation

- **Activation :** interrupteur « Mode Présentation » du menu « Réglages d'affichage » (bouton ☰ de la barre du haut), à partir de 1024 px de large. `data-present` sur `<html>` (posé dès `js/boot.js`) double la taille de base : 200 %, taille unique sans réglage, plafonnée à 30 lignes sur la hauteur de l'écran. Toute taille de texte s'exprime donc en `rem`/`em` (jamais en px) ; les largeurs en px qui contiennent du texte ont un équivalent en rem dans le bloc « Mode Présentation » de `css/style.css`.
- **Écrans en étapes :** dans ce mode, sur grand écran, la manche, le débrief et la fin de partie de l'animateur s'affichent une étape à la fois, sans défilement à 1280 × 720 (`viewHostStage`, `viewDebriefStage`, `viewEndStage`, section « Vidéoprojecteur » de `js/app.js`, styles `.stage-*`). Étapes : `STAGE_PHASES` (Rejoindre, Tour de parole, Débat, Vote, Résultat), `STAGE_DEBRIEF` (Carte undercover, Pourquoi, Bonnes pratiques, Discussion), `STAGE_END` (Score, Manches, À retenir, Résultats ; sur la table, un seul écran de résultats, `tableEndHtml`, puis Manches). Ailleurs, ces écrans restent inchangés.
- **« L'écran devient la table » :** hors low-tech, `setStage()` pose `data-table` sur `<html>` et `css/table.css` habille ces écrans (`isTable()` en JavaScript) : tapis plein écran à la couleur de la règle (`.stage--r<n>`), double filet du dos de carte, cartes en papier avec médaillon. L'or marque les points et qui parle, le rouge seulement l'undercover. Mêmes couleurs en clair et en sombre. La barre du haut est masquée : ses commandes passent dans « Menu » (`tableMenuHtml`). Le low-tech garde l'habillage de `css/style.css` : vérifiez les deux.
- **« La main du joueur » :** hors low-tech, `setHand(règle)` pose `data-hand` sur `<html>` pour les écrans `join`, `play`, `over`, `pass` et `results`, et `css/hand.css` les habille (`isHand()` en JavaScript), sur téléphone comme sur ordinateur. Mêmes principes que la table ; la barre du navigateur prend la couleur du tapis. Sur l'écran de la carte, « Mes soupçons » s'ouvre en volet pour que la carte et son bouton tiennent sur un écran ; en low-tech, la liste reste dans la page.
- **« La table de l'animateur » :** hors low-tech et hors vidéoprojecteur, `viewHost`, `viewDebrief` (`setHand(règle)`) et `viewEnd` (`setHand(0)`) posent aussi `data-hand` ; `css/host.css` ajoute la mise en place de l'animateur (minuteur sur le tapis, chevalets des joueurs, QR code sur papier) et la carte retournée dans la fenêtre du verdict. Sur téléphone, le bloc du QR code suit le titre de la manche 1, puis passe en bas de l'écran (`sharePlace`).
- **« Préparez la table » :** hors low-tech, `viewHostSetup()` pose `data-setup` sur `<html>` et range les rubriques (`part`) en deux colonnes : le nécessaire à gauche, les règles d'or en cartes à droite. Le low-tech garde l'ordre et les textes complets d'origine. Une nouvelle rubrique doit être ajoutée aux deux listes `pick(…)`.
- **« La couverture du jeu » :** hors low-tech, `viewHome()` pose `data-home` et `setHand(0)` sur `<html>` : `css/hand.css` donne le tapis, le cadre et les boutons, `css/home.css` la mise en page (`homeCoverHtml`). Le low-tech garde ses tuiles (`homeLowTechHtml`) : un nouveau lien d'accueil doit être ajouté aux deux.
- **Verdict (coopératif, table) :** toucher une carte au Vote ouvre `openVerdict` (carte en grand, « Retourner la carte »). L'écran ne doit pas sauter : l'en-tête, le cadre et la barre d'étapes de la manche restent dessous (`.is-verdict`). Undercover trouvé : l'étape Résultat (`verdictResultHtml`) prend place dès le clic, et la carte s'y retourne pendant que le texte change (`arriveVerdict`). Sinon, retour au débat. La touche « suivant » d'une télécommande appuie sur le bouton principal. Avec un seul undercover, le débrief s'ouvre ensuite sur les bonnes pratiques (`goDebrief`), l'explication étant déjà donnée.
- **Barre d'étapes :** en bas de l'écran (`stageNavHtml`, `bindStageNav`) : étape précédente, fil discret des étapes (des points et leurs noms en gris, un point creux pour une étape pas encore accessible ; l'étape en cours ressort ; au changement d'étape le point glisse, `glideStageDot`), flèches estompées qui réapparaissent au survol ou au clavier (toujours visibles sur écran tactile), étape suivante, action principale et menu « Menu ». Les flèches gauche et droite et les touches Page précédente / suivante des télécommandes de présentation changent d'étape (`stepStage`). L'étape est mémorisée dans l'état de l'animateur (`saveStagePhase`) et annoncée aux lecteurs d'écran.
- **Menu (manche) :** QR du guide de l'animateur, modifier les prénoms, QR par joueur, copier le lien, débrief, fin de partie, et les **options du minuteur** (`timerOptionsHtml()`), qui n'existent que là (plus dans le menu ☰ ni sous le cadran).
- **Minuteur :** trois cadrans (`TIMER_STYLES` : classique, à flaps, nixie ; `timerStyle` dans `localStorage`) dessinés par `paintTimerFace()`, de largeur fixe ; le low-tech garde toujours le cadran classique. L'affichage (`TIMER_FORMATS` : minutes et secondes, ou secondes seules sur 3 chiffres ; `timerFormat`) vaut pour tous les cadrans, low-tech compris : `formatSeconds()` (texte lu par les lecteurs d'écran) et `clockDigits()` le suivent. Les tailles des cadrans sont en `em`, relatives à `.timer-face`. À la fin : « Temps écoulé ! ».
- **Table de jeu :** « Rejoindre » et « Tour de parole » (les deux modes) montrent déjà la table (`.play`, `.play-table`, places de `playSeatsHtml` : QR code puis règle d'or au centre, rang de parole et place du premier joueur allumée au tour de parole).
- **Cartes lues (coopératif) :** la phase « Débat » montre une **table de jeu** à la couleur de la règle d'or (`.play-table`) : les joueurs assis dans l'ordre de parole (en bas de gauche à droite, puis en haut de droite à gauche), chacun avec sa carte face cachée devant lui (`readCardsHtml`, `fitReadCards`, `revealReadCards`). « Révéler les cartes », au centre de la table, fait glisser les cartes au milieu (les places s'effacent), puis les retourne en 1 s au total. En coopératif, « Vote » et « Résultat » gardent la même table, cartes face visible : on désigne en touchant une carte (`.read-card-pick`, `data-eliminate`), et au résultat la carte undercover ressort en rouge, les autres s'assombrissent ; le score s'affiche en piste (`scoreTrackHtml`, 3 cases par manche) dans l'en-tête ; « Hors de cause » s'affiche sous une carte désignée (on désigne à l'étape « Vote », pas sous les cartes). Si elles dépassent la largeur, elles passent en **panorama** horizontal bord à bord : défilement à la molette, au clavier (flèches quand le panorama a le focus), au doigt, ou en les attrapant à la souris ; la barre de défilement est masquée.
- **Guide de l'animateur :** le menu « Menu » projette un QR vers `#/guide/<code>` (`viewGuide`), à ouvrir sur le téléphone de l'animateur : déroulé de chaque manche en lecture seule, **sans jamais afficher de rôle**. Un changement des étapes ou des raccourcis du vidéoprojecteur se reporte dans ses textes `guide.*`.

### Visite guidée

La tuile « Visite guidée » de l'accueil ouvre `#/demo` : une partie de démonstration, jamais enregistrée, parcourue par un projecteur et une bulle (`js/demo.js`). Les étapes (`startDemo` dans `js/app.js`) visent des éléments par sélecteur CSS : **si vous modifiez un écran, vérifiez que chaque étape trouve encore sa cible**, en téléphone et sur grand écran.

### Captures d'écran pour validation

Toute modification visible se montre à l'utilisateur en captures avant d'être publiée. Utilisez Playwright (déjà disponible ou `npm install -g playwright`), sans l'ajouter au projet :

- contexte en `locale: "fr-FR"` (sinon l'application peut choisir une autre langue), `serviceWorkers: "block"` et `reducedMotion: "reduce"` pour des images stables (sauf pour montrer une animation) ;
- servez les fichiers du dépôt sans serveur avec `page.route("**/*", …)` qui répond par le fichier local (`route.fulfill({ path, contentType })`), ou avec le petit serveur de `scripts/captures.mjs` ;
- formats habituels : téléphone 390 × 844 (`deviceScaleFactor: 2`), ordinateur 1280 × 800, vidéoprojecteur 1280 × 720 en mode Présentation ; en clair, et en sombre ou en low-tech si le changement les touche ;
- ne commitez pas ces captures (seules celles de `img/pwa/` font partie de l'application).

## Importer un classeur Excel de cartes

Les textes des cartes se modifient dans Excel : le bouton « Exporter en Excel » du catalogue (ou `npm run cartes:export -- fichier.xlsx [classique|po|testeur|dev|ops]`) produit le classeur d'une édition, avec ses traductions en colonnes. L'équipe le modifie, puis demande à un agent de reporter les modifications. **Il n'y a pas de script d'import : c'est vous qui mettez à jour `js/cards.js` (français, référence) et `js/i18n/cards-<langue>.js` (traductions).** Ces fichiers restent la source de données, publiée par un commit sur `main`.

### Le classeur

- **Édition** : nommée dans la première ligne de l'onglet « Mode d'emploi » (et dans le nom du fichier exporté : `-po`, `-testeur`, `-dev` ou `-ops` pour les éditions spéciales). Demandez-la si elle manque : les identifiants sont les mêmes d'une édition à l'autre.
- **Onglet « Cartes »** : une ligne par carte. Colonnes : `Identifiant`, `Règle` (1 à 7), `Type` (`Équipier` ou `Undercover`), `Métier` (`job`), `Texte de la carte`, `Pourquoi elle enfreint la règle (undercover)`, `Difficulté (undercover)` (`Facile`, `Moyenne`, `Difficile` = `level` `easy`, `medium`, `hard`). Les colonnes `Thème` et `Longueur du texte` sont indicatives (la longueur est une formule) : ne les reportez pas. À droite, les traductions : `Texte EN`, `Pourquoi EN (undercover)`, puis DE, IT et ES.
- **Onglet « Règles »** : `Règle`, `Thème (dos de carte)`, `Énoncé de la charte`, `Question de débrief`, qui correspondent à `theme`, `summary` et `question` dans `js/cards.js`, puis `Thème EN`, `Énoncé EN`, `Question EN`… pour chaque langue (`rules` dans `js/i18n/cards-<langue>.js`).
- **Jeu d'origine** (`deck` : `base` ou `ext`) : il n'apparaît ni dans l'application ni dans le classeur. Une carte existante garde le sien ; une nouvelle carte reçoit `deck: "ext"`. Pour valider une carte (`ext` → `base`), l'utilisateur le demande directement : modifiez `js/cards.js`.
- **Identifiants** : `R<règle>-C<nn>` pour la *n*-ième carte de `civilians`, `R<règle>-U<nn>` pour la *n*-ième de `undercovers` (`cardId` dans `js/cards.js`), **selon l'ordre de `js/cards.js` au moment de l'export**. Dans `js/i18n/cards-<langue>.js`, la clé est précédée de l'édition : `classique:R1-C03`, `po:R2-U01`, `testeur:R3-U02`. Une ligne sans identifiant est une nouvelle carte ; une carte absente du classeur a été supprimée. Les traductions d'une ligne suivent toujours la carte de cette ligne.
- Le classeur réenregistré par Excel est une archive compressée avec textes partagés : lisez-le avec l'outil dont vous disposez (par exemple `openpyxl` en Python), sans ajouter de dépendance au projet.

### Procédure

1. **Vérifier la base de l'export** : si `js/cards.js` a changé depuis l'export (`git log -- js/cards.js`), les identifiants peuvent ne plus correspondre. Retrouvez alors les cartes par leur texte d'origine (exportez la version de l'époque avec `git show`) ou demandez à l'utilisateur.
2. **Lister les changements avant d'écrire** : textes et explications modifiés, cartes ajoutées, supprimées ou déplacées, énoncés et questions des règles, traductions modifiées. Montrez cette liste à l'utilisateur ; demandez confirmation pour toute suppression et pour tout changement de `theme` (le nom de la règle d'or, affiché au dos des cartes).
3. **Contrôler le classeur**, et signaler chaque anomalie avec son numéro de ligne plutôt que de la corriger en silence :
   - règle et type connus, texte non vide ;
   - une explication (`why`) pour chaque carte undercover ;
   - aucun texte en double (deux joueurs ne doivent jamais recevoir la même carte) ;
   - de quoi jouer : pour chaque règle, au moins 4 bonnes pratiques et une carte undercover dans le jeu de base (parties jusqu'à `MAX_BASE_PLAYERS` = 5 joueurs), et au moins 9 bonnes pratiques avec l'extension (parties à 10 joueurs) ;
   - longueur conseillée de 100 à 170 caractères, la même pour les cartes civiles et undercover : signalez les écarts sans les bloquer ;
   - traductions : une cellule vide (nouvelle carte, nouvelle explication) ou un texte français modifié dont la traduction n'a pas bougé sur la même ligne, à signaler comme traduction à proposer ou à revoir ; aucun texte en double dans une même langue ; une traduction nettement plus longue que les autres langues se remarque aussi en partie.
4. **Mettre à jour `js/cards.js`** en gardant sa structure : objets `{ deck, job?, text }` pour les cartes civiles, `{ deck, job?, level, text, why }` pour les cartes undercover, `job` si la colonne `Métier` est remplie, `deck` conservé (`"ext"` pour une nouvelle carte), ordre des lignes du classeur. Ne touchez ni à `back` ni à l'en-tête du fichier.
5. **Mettre à jour les traductions** `js/i18n/cards-<langue>.js` (en, de, it, es) à partir des colonnes de chaque langue : cartes dans l'ordre des lignes du classeur, avec leur **nouvel** identifiant (une carte ajoutée, supprimée ou déplacée décale les suivantes), règles depuis l'onglet « Règles ». Toute carte doit être traduite (`npm test` le vérifie) : pour une cellule vide, proposez une traduction et listez-la à l'utilisateur comme à faire relire.
6. **Vérifier et publier** : `npm test` (il contrôle notamment l'unicité des textes, le nombre de cartes par règle et que chaque carte est traduite dans chaque langue), réexportez le classeur pour comparer avec le fichier reçu, incrémentez `VERSION` dans `sw.js`, ajoutez une entrée à `js/changelog.js` (dans toutes les langues) si le changement est visible des joueurs, puis faites un commit en français qui résume les modifications.

Ajouter, supprimer ou déplacer une carte change la distribution des parties en cours (les identifiants se décalent) : signalez-le à l'utilisateur. Modifier seulement un texte ou une traduction ne la change pas.

## Déploiement

- **GitHub Pages :** sert la branche `main` à la racine.
- **Image Docker :** construite, testée et publiée sur `ghcr.io/njko/agent_under_cover` par `.github/workflows/docker-image.yml`. Voir `doc/docker.md`.
- **Kubernetes :** manifestes Kustomize dans `deploy/kubernetes/`, avec Pod Security `restricted` et une NetworkPolicy sans aucune sortie. Voir `doc/kubernetes.md`.

## Skills utiles

Des skills (format *Agent Skills* : un dossier avec un `SKILL.md`, lu par Claude Code, Codex, Cursor…) aident à faire évoluer ce projet. Ce sont des sources tierces : lisez un skill avant de l'installer, et gardez la priorité aux règles de ce fichier (pas de dépendance, pas de requête externe, CSP). Liste commentée dans le [README](README.md#forker-et-faire-évoluer-le-projet).
