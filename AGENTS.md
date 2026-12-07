# Consignes pour les agents de code

Undercover IA responsable est un serious game web, en français, joué sur les téléphones des participants. C'est un **site 100 % statique, sans backend** : HTML, CSS et JavaScript (modules ES), sans framework ni étape de build.

## Commandes

```bash
npm test               # tests du moteur de jeu et de l'export Excel (node --test), à lancer après toute modification de js/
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
| `js/boot.js` | Script classique chargé dans `<head>` : mode low-tech avant le premier affichage |
| `js/app.js` | Écrans, routeur (fragment d'URL `#/…`), minuteur, accessibilité |
| `js/demo.js` | Visite guidée (mode démo) : projecteur et bulle d'explication ; les étapes et la partie de démonstration sont dans `js/app.js` (`startDemo`, route `#/demo`) |
| `js/game.js` | Moteur déterministe : code de partie, distribution, conditions de victoire, scores |
| `js/cards.js` | Textes français (référence) des 7 règles d'or et des cartes de chaque édition (`EDITIONS`) : 146 cartes par édition, 44 du jeu de base (`deck: "base"`, validées) et 102 de l'extension (`deck: "ext"`, à valider) ; les éditions métier `testeur`, `dev` et `ops` ont 84 cartes (8 bonnes pratiques et 4 undercovers par règle) |
| `js/i18n.js`, `js/i18n/` | Langues proposées (`LANGUAGES`) et textes traduits : interface (`<langue>.js`, `fr.js` : référence, fonction `t()`), cartes et règles (`cards-<langue>.js`, par identifiant de carte) |
| `js/changelog.js` | Notes de version (page « Nouveautés ») |
| `js/xlsx.js` | Export Excel des cartes (navigateur et scripts), sans dépendance |
| `js/icons.js` | Dessins SVG du mode low-tech |
| `js/entree.js`, `links/` | Pages d'entrée des liens à partager, par langue (aperçu Teams : titre, description, image `img/apercu-<langue>.png`), **générées** par `npm run liens:generer` : ne les modifiez pas à la main. Elles retiennent la langue du lien et redirigent vers l'application en gardant le fragment |
| `liens/` | Anciennes pages d'entrée (en français), gardées pour les liens déjà partagés |
| `scripts/` | Export Excel des cartes, génération des pages d'entrée, des images d'aperçu, des icônes et des captures d'écran (non servi) |
| `css/style.css` | Styles des deux thèmes (normal et low-tech, clair et sombre) |
| `sw.js` | Service worker (hors ligne) |
| `manifest.webmanifest`, `icons/`, `img/pwa/` | Application installable (PWA) : manifeste, icônes PNG (générées par `scripts/icones.py`), captures d'écran en français (`scripts/captures.mjs`). La tuile « Installer l'application » et le bandeau de mise à jour sont dans `js/app.js` |
| `vendor/qrcode.min.js` | Bibliothèque QR, hébergée localement |
| `tests/` | Tests : moteur, traductions complètes, export Excel, pages d'entrée des liens, manifeste de l'application installable |
| `doc/` | Documentation technique et d'exploitation |
| `Dockerfile`, `deploy/` | Image nginx et manifestes Kubernetes |

## Règles à respecter

### Application non connectée

C'est un engagement documenté dans `doc/fonctionnement-technique.md`. Ne le cassez pas :

- **Pas de requête vers un autre domaine :** ni CDN, ni police web, ni API, ni analytics, ni traceur. Une dépendance tierce doit être copiée dans `vendor/`.
- **Pas d'envoi de données :** pas de `POST`, pas de backend. L'état de jeu reste dans `localStorage` et dans le fragment d'URL des liens et QR codes.
- **CSP stricte :** pas de `<script>` ni d'attribut `style="…"` écrits dans le HTML, pas de gestionnaire `on…=""`. Ajoutez le code dans un fichier `.js` et les styles dans `css/style.css`. Modifier `el.style.x` en JavaScript reste autorisé.
- **Deux copies de la CSP :** si vous la changez, mettez à jour `index.html` (balise meta) **et** `deploy/nginx/default.conf` (en-tête HTTP), puis la documentation. Relancez ensuite `npm run liens:generer` (les pages de `links/` reprennent la CSP d'`index.html`) et reportez-la dans les anciennes pages de `liens/`.

### Versions et compatibilité

- À **chaque modification** d'un fichier servi, incrémentez `VERSION` dans `sw.js`. Sinon, les téléphones gardent l'ancienne version en cache.
- À chaque mise à jour **visible des joueurs ou de l'animateur**, ajoutez une entrée en tête de `js/changelog.js` (date de mise en ligne, changements du point de vue des joueurs) : c'est la page « Nouveautés ».
- Un nouveau fichier servi doit être ajouté à `ASSETS` dans `sw.js` (s'il fait partie du cœur de l'application) et, s'il est dans un nouveau dossier, au `Dockerfile` et au `.dockerignore`.
- Changer le format du code de partie (`FIELDS` dans `js/game.js`) invalide les parties en cours : signalez-le à l'utilisateur.

### Interface et accessibilité

- **Langue :** les commentaires et les messages de commit sont en **français**.
- **Textes de l'interface :** jamais écrits en dur dans le code. Ajoutez-les à `js/i18n/fr.js` et affichez-les avec `t("clé", { paramètres })` (voir `js/i18n.js`) : pluriels avec une entrée `{ one, other }`, dates avec `formatDate()`. Échappez avec `esc()` les valeurs saisies par l'utilisateur (prénoms) avant de les passer à `t()`. Ajoutez chaque nouveau texte **dans toutes les langues** de `LANGUAGES` (`npm test` le vérifie), et chaque nouvelle entrée de `js/changelog.js` aussi (propriété par langue, par exemple `en: { title, items }`).
- **Textes des cartes :** affichez-les avec `cardText(card)`, `cardText(card, "why")` et `ruleText(rule, "theme")` (ou `summary`, `question`), jamais `card.text` directement. Une carte ajoutée, supprimée ou déplacée dans `js/cards.js` décale les identifiants : mettez à jour `js/i18n/cards-<langue>.js` dans le même commit.
- **Thèmes :** toute nouvelle interface doit fonctionner dans les deux thèmes (normal et low-tech), en clair et en sombre. Les couleurs passent par les variables CSS de `:root`.
- **Accessibilité (WCAG 2.1 AA) :**
  - contraste d'au moins 4,5:1 ;
  - cibles tactiles d'au moins 44 px ;
  - focus visible ;
  - libellés sur tous les champs ;
  - pas de défilement horizontal à 320 px, même avec le texte agrandi à 200 %.
- **Mode low-tech :** pas d'image décorative ni d'animation, police du système.
- **Style du minuteur :** les options du minuteur (`timerOptionsHtml()`, dans le menu « Autres actions » du vidéoprojecteur, en mode Présentation uniquement) proposent trois cadrans (`TIMER_STYLES` dans `js/app.js` : classique, à flaps, nixie), mémorisés dans `localStorage` (`timerStyle`). Le cadran est dessiné par `paintTimerFace()` ; le texte lu par les lecteurs d'écran reste `formatSeconds()`, et le low-tech garde toujours le cadran classique. Les tailles des cadrans sont en `em`, relatives à `.timer-face`. Les mêmes options choisissent l'affichage (`TIMER_FORMATS` : minutes et secondes, ou secondes seules ; `timerFormat` dans `localStorage`), qui vaut pour tous les cadrans, low-tech compris : `formatSeconds()` et `clockDigits()` le suivent.
- **Animations (thème normal) :** courtes et sobres (transform et opacity), regroupées en fin de `css/style.css` sous `@media (prefers-reduced-motion: no-preference)` et `:root:not([data-lowtech])`. Un effet piloté en JavaScript vérifie `motionAllowed()`.
- **Grands écrans (≥ 1024 px, vidéoprojecteur) :** les mises en page en colonnes sont regroupées en fin de `css/style.css` et ciblent l'écran via `#app[data-view="…"]` (posé par `render()`). Les conteneurs de colonnes (`.host-side`, `.host-main`, `.debrief-uc`, `.debrief-civ`, `.results-rounds`) sont en `display: contents` sur mobile : **le rendu mobile ne doit pas changer** quand on retouche le grand écran, et l'ordre du DOM reste celui du mobile.
- **Mode Présentation (grand écran) :** `data-present` sur `<html>` double la taille de base (200 %, taille unique, sans réglage ; plafonnée à 30 lignes sur la hauteur de l'écran), activé depuis le menu « Réglages d'affichage » (bouton burger de la barre du haut, `js/app.js`, appliqué dès `js/boot.js`). Toute taille de texte s'exprime donc en `rem`/`em` (jamais en px) ; les largeurs en px qui contiennent du texte ont un équivalent en rem dans le bloc « Mode Présentation » de `css/style.css`. Dans ce mode, sur grand écran, la manche, le débrief et la fin de partie de l'animateur s'affichent **en phases** (`viewHostStage`, `viewDebriefStage`, `viewEndStage`, section « Vidéoprojecteur » de `js/app.js`, styles `.stage-*`) : une étape à la fois, sans défilement à 1280 × 720 ; ailleurs ces écrans restent inchangés. En coopératif, la phase « Débat » montre les cartes lues face cachée dans l'ordre de parole (`readCardsHtml`, `fitReadCards`, `revealReadCards`) : retournement en 1 s au total, « Disculpé » sous une carte désignée (on désigne à l'étape « Vote »), panorama seulement si elles dépassent la largeur. Le menu « Autres actions » y projette le QR du **guide de l'animateur** (`viewGuide`, route `#/guide/<code>`, sur téléphone) : déroulé de chaque manche en lecture seule, **sans jamais afficher de rôle**. Un changement des étapes ou des raccourcis du vidéoprojecteur se reporte dans ses textes `guide.*`.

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
