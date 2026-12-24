# Undercover · IA responsable

Serious game inspiré d'**Undercover**, construit à partir du jeu de cartes « IA responsable » (7 règles, 44 cartes), complété par une **extension** de 102 cartes tirées des métiers administratifs de l'assurance (146 cartes au total).
Quatre **éditions spéciales** transposent le jeu à un métier : Product Owner (146 cartes), Testeur, Développeur et Ops (84 cartes chacune).
L'application est **100 % statique** : elle tourne sur GitHub Pages, sans serveur ni base de données, et chaque participant joue sur son téléphone. Elle existe en **cinq langues** (français, anglais, allemand, italien, espagnol), choisies d'après le navigateur ou dans le menu ☰ ; les cartes de toutes les éditions sont traduites.

## Principe du jeu

- L'animateur saisit les **prénoms** des joueurs (3 à 10) : chacun touche son prénom en rejoignant la partie.
- Il choisit l'**édition** (Classique ou une édition spéciale, chacune avec sa couleur) ou un **Mégamix** de plusieurs éditions cochées (chaque carte porte alors une pastille de son édition), le **nombre de manches** et les **règles d'or** jouées (toutes, quelques-unes ou une seule), au hasard ou dans l'ordre.
- À chaque manche, une règle est tirée parmi celles choisies (toutes passent avant qu'une revienne) et annoncée : les cartes apparaissent face cachée avec le dos de la règle.
- Les **équipiers** reçoivent chacun une bonne pratique de cette règle : deux joueurs n'ont jamais la même carte. Les parties se jouent toujours avec le jeu de base et l'extension : le jeu de base seul n'aurait pas assez de cartes différentes au-delà de 5 joueurs (4 bonnes pratiques pour la règle 1).
- L'**undercover** reçoit la carte « UNDERCOVER » de la règle : elle parle du même sujet mais *enfreint* la règle. Deux undercovers sont possibles à partir de 7 joueurs (l'extension compte 4 cartes undercover par règle) : chacun reçoit alors une carte différente. En mode coopératif, l'interface parle de **« pratique infiltrée »** : on démasque une carte, pas une personne. Le mode compétitif et les 2 undercovers se choisissent en préparation « avancée » ; la préparation « simplifiée » joue en coopératif avec 1 pratique infiltrée.
- Deux **modes de jeu**, choisis à la création :
  - **Coopératif** (par défaut) : l'application ne dit pas où se cache la pratique infiltrée (celui qui l'a peut la reconnaître, mais la lit comme les autres). Chacun **lit sa carte à voix haute**, l'équipe débat puis désigne la carte suspecte ; une carte désignée à tort est hors de cause et reste en jeu. **Score d'équipe** : 3 points si la pratique infiltrée est trouvée au premier vote, 2 au deuxième, 1 au troisième, 0 ensuite.
  - **Compétitif** : l'undercover **sait qu'il l'est** en retournant sa carte et bluffe. Chacun peut garder sa carte sous les yeux mais la **décrit avec ses mots**. Vote, élimination ; le score compte les **manches gagnées par chaque camp** (équipiers contre undercover).
- Débat **chronométré** (2 min, avec signal sonore), puis **débrief** : l'app affiche la règle, la carte undercover (la pratique infiltrée), *pourquoi* elle enfreint la règle, des questions de discussion (dont une propre à chaque règle) et un minuteur de discussion (5 min).
- **Fin de partie** : score de l'équipe (ou des deux camps) et récapitulatif des manches sur l'écran de l'animateur, avec un QR code qui transmet les résultats aux téléphones des joueurs. En touchant une manche, on rouvre son débrief : qui avait quelle carte, et pourquoi la carte undercover enfreint la règle. Si l'animateur termine la partie plus tôt, les manches non jouées apparaissent aussi (« Non jouée », hors score) avec les cartes qui auraient été distribuées.
- Chaque partie peut être **supprimée** du téléphone, depuis l'accueil.
- **Visite guidée** : une tuile de l'accueil lance une partie de démonstration (`#/demo`), jamais enregistrée. Un projecteur parcourt la préparation, la manche, la carte d'un joueur, le débrief et les résultats en expliquant chaque élément.
- **Nouveautés** : une page liste ce qui a changé à chaque mise à jour ; l'accueil signale « Nouveau » tant qu'elle n'a pas été ouverte.

## Comment ça marche sans serveur ?

GitHub Pages ne sert que des fichiers statiques : les téléphones ne peuvent pas échanger de données entre eux.
L'app utilise donc une **distribution déterministe** :

1. L'animateur crée une partie. L'app génère un **code de 12 caractères** (ex. `PAXJ 29W6 ZT8G`) qui contient une graine aléatoire et les paramètres (édition ou mélange d'éditions, mode de jeu, jeu de cartes, nombre de joueurs, undercovers et leurs cartes, règles jouées, ordre, nombre de manches), plus une somme de contrôle contre les fautes de frappe.
2. Les joueurs scannent le **QR code** et touchent **leur prénom** : les prénoms sont inclus dans le lien du QR code. Avec le code saisi à la main, ils choisissent leur numéro.
3. Chaque téléphone recalcule seul, à partir de *(code, manche, numéro)*, exactement la même distribution que celle de l'animateur. Aucune donnée ne circule.
4. Pour la manche suivante, l'animateur et les joueurs appuient sur « Manche suivante » : pas besoin de rescanner.

Le téléphone de l'animateur sert de tableau de bord : premier joueur à parler, éliminations (avec révélation du rôle), détection de la victoire, scores et débrief.

Une fois chargée, l'app fonctionne **hors ligne** (service worker) et peut être **installée** comme une application (voir ci-dessous).

> Le code permet en théorie de retrouver toutes les cartes : comme pour un jeu de cartes physique, on compte sur le fair-play des joueurs.

L'application n'envoie aucune donnée : pas de backend, pas de cookie, pas de traceur, et une politique de sécurité (CSP) interdit au navigateur de contacter un autre site. Le détail et les vérifications sont dans [doc/fonctionnement-technique.md](doc/fonctionnement-technique.md).

## Installer l'application

Undercover est une *Progressive Web App* : elle s'installe sur l'écran d'accueil d'un téléphone, d'une tablette ou d'un ordinateur, sans passer par un magasin d'applications.

- **Android, Chrome et Edge (ordinateur) :** tuile « Installer l'application » sur l'accueil, ou menu du navigateur « Installer l'application ».
- **iPhone et iPad :** dans Safari, bouton *Partager* puis *Sur l'écran d'accueil* ; la tuile de l'accueil rappelle ces étapes.

Installée, l'application s'ouvre en plein écran, avec deux raccourcis (appui long sur l'icône) : « Créer une partie » et « Rejoindre une partie ». Elle précharge les images des cartes et la bibliothèque QR pour fonctionner entièrement sans réseau. Quand une nouvelle version est publiée, un bandeau propose « Mettre à jour » ou « Plus tard » : la mise à jour n'interrompt jamais une manche d'elle-même.

Limites, propres à iOS :

- l'application installée a son **propre espace de stockage** : une partie commencée dans Safari n'y apparaît pas (et inversement) ;
- scanner un QR code avec l'appareil photo ouvre la partie **dans Safari**, pas dans l'application installée. Pour jouer dans l'application, saisissez le code de partie dans « Rejoindre une partie ».

## Mode low-tech

L'interrupteur **Mode low-tech** du menu *Réglages d'affichage* (bouton ☰ en haut à gauche) bascule vers un affichage inspiré du [site solaire de Low-tech Magazine](https://solar.lowtechmagazine.com/) : police du système, deux encres (papier et noir, noir pur en thème sombre pour les écrans OLED), aucune ombre, couleur ni animation, dos de cartes rendus en texte avec un **dessin simplifié au trait** de chaque illustration (`js/icons.js`, SVG de moins de 1 Ko intégré à la page, qui prend la couleur du thème), images décoratives supprimées. Le choix est mémorisé ; il est activé d'office quand le téléphone est en mode « économie de données ». Une page « Pourquoi un Web low-tech ? » explique la démarche, et un indicateur affiche les données transférées.

Optimisations valables dans les deux modes : vignettes de 200 px (`-mini.webp`) pour les petits affichages, bibliothèque QR hébergée avec le site, minifiée et chargée seulement sur les écrans qui affichent un QR code, logo intégré au HTML, préchargement hors ligne limité au cœur de l'application.

Données transférées lors d'une première visite (fichiers compressés comme sur GitHub Pages) :

| Parcours | Avant | Normal | Low-tech |
| --- | ---: | ---: | ---: |
| Rejoindre une partie et voir sa carte | 292 Ko | 137 Ko | 52 Ko |
| Créer une partie et afficher le QR code | 292 Ko | 116 Ko | 60 Ko |
| Parcourir les 132 cartes | 262 Ko | 277 Ko | 52 Ko |

Les illustrations ont d'abord été tramées en 4 gris, comme sur Low-tech Magazine : légères (3 Ko) mais peu lisibles à petite taille. Elles sont désormais redessinées au trait en SVG : plus nettes, adaptées au thème sombre, et sans aucun téléchargement d'image.

## Grand écran et vidéoprojecteur

L'animateur présente le jeu depuis son ordinateur, souvent projeté. À partir de 1024 px, les écrans passent en colonnes pour exploiter toute la largeur. Le mobile reste inchangé.

| Écran | Mise en page |
| --- | --- |
| Accueil | Écran partagé : éventail et titre à gauche, actions à droite |
| Création de partie | Deux colonnes : réglages à gauche, règles d'or à droite ; bouton « Générer » toujours visible |
| Tableau de bord | Vue présentateur : règle et joueurs (en deux colonnes) à gauche ; minuteur en haut à droite et QR code compact, fixes à droite ; score en pastille ; prénoms modifiables (crayon) |
| Débrief | Carte undercover face aux cartes des équipiers |
| Fin de partie | Score en grand et QR code des résultats à gauche, manches à droite |
| Règles, pages joueur | Largeur de lecture limitée, centrée |

Le texte grossit légèrement sur grand écran (17 px, puis 18 px à partir de 1600 px) pour rester lisible du fond de la salle.

### Mode Présentation

Pour un vidéoprojecteur, l'interrupteur **Mode Présentation** du menu *Réglages d'affichage* (bouton ☰ en haut à gauche ; à partir de 1024 px de large, jamais sur téléphone) :

- agrandit tous les textes à 200 % (taille unique, sans réglage ; sur un écran peu haut comme un vidéoprojecteur 1280 × 720, la taille est réduite pour que l'écran de la manche tienne sans défiler) ;
- passe en plein écran (Échap rend la fenêtre, le mode reste actif) et donne toute la largeur au contenu ;
- s'applique à tous les écrans (tableau de bord, débrief, fin de partie, règles, catalogue) et reste mémorisé sur l'ordinateur ; désactiver l'interrupteur revient à l'affichage normal.

La manche, le débrief et la fin de partie s'affichent alors **en étapes**, une à la fois, sans défilement :

| Écran | Étapes |
| --- | --- |
| Manche | Rejoindre (QR code), Tour de parole, Débat (minuteur), Vote, Résultat |
| Débrief | Carte undercover, Pourquoi, Bonnes pratiques, Discussion |
| Fin de partie | Résultats (score, règles d'or travaillées, QR code pour les téléphones), Manches |

- **L'écran est la table** (hors mode low-tech) : tapis plein écran à la couleur de la règle d'or. Au Vote en coopératif, touchez la carte désignée : elle s'affiche en grand, et l'équipe la retourne pour savoir si c'est la pratique infiltrée.
- **Barre d'étapes** en bas de l'écran : étape précédente, fil discret des étapes en gris clair (l'étape en cours ressort, les flèches réapparaissent au survol de la souris), étape suivante, action principale et bouton **« Menu »** (en haut à droite). Les flèches du clavier et les touches Page précédente / suivante d'une télécommande de présentation changent aussi d'étape.
- **Menu** (manche) : guide de l'animateur, modification des prénoms, QR par joueur, lien de la partie, débrief, fin de partie, et les **options du minuteur** : style du cadran (classique, horloge à flaps ou tubes nixie) et affichage (minutes et secondes, ou secondes seules). Ces options n'existent que là.
- **Cartes lues** (mode coopératif) : à l'étape Débat, les cartes apparaissent face cachée dans l'ordre de parole ; « Révéler les cartes » les retourne toutes en une seconde. Un équipier désigné à tort est marqué « Hors de cause » sous sa carte. Quand elles dépassent la largeur de l'écran, elles défilent en **panorama** bord à bord : molette, flèches, doigt ou souris (on attrape les cartes et on les fait glisser).
- **Guide de l'animateur** : un QR code projeté ouvre sur le téléphone de l'animateur le déroulé de chaque manche (`#/guide/<code>`), en lecture seule : étapes, raccourcis du vidéoprojecteur, question de débrief de la règle. Il n'affiche **jamais aucun rôle**, et peut donc rester sous les yeux de tous.

## Accessibilité

Audit WCAG 2.1 AA réalisé sur les deux thèmes (normal et low-tech, clair et sombre) : scan axe-core sur 13 écrans × 4 thèmes sans violation, puis tests manuels.

- **Animations** (thème normal) : courtes (0,2 à 0,4 s) et limitées aux moments clés : retournement de la carte secrète, fondu au changement d'écran, éventail de l'accueil qui s'ouvre (au survol une carte se soulève, au clic elle est présentée en grand ; l'éventail est purement décoratif, masqué aux lecteurs d'écran et hors du parcours clavier), rôle révélé et score qui progresse après une désignation, débrief dévoilé dans l'ordre (carte undercover, explication, cartes des équipiers), score final qui monte depuis 0, dépliage du catalogue. Elles sont coupées en mode low-tech et quand l'appareil demande de limiter les animations (`prefers-reduced-motion`).
- **Carte secrète** : elle se retourne d'une touche, d'un clic ou d'un glissement (le même geste la cache) ; un bouton « Afficher ma carte » (clavier, lecteur d'écran) fait de même et place le focus sur la carte.
- **Modales** : nom accessible, page derrière inerte, fermeture par Échap, focus rendu à l'élément d'origine.
- **Changement d'écran** : titre de l'onglet mis à jour et focus placé sur le titre de l'écran.
- **Contrastes** ≥ 4,5:1 dans les 4 thèmes (couleurs d'état déclinées par thème), focus clavier visible, cibles tactiles de 44 px minimum.
- **Reflow** : aucun défilement horizontal à 320 px, y compris avec un texte agrandi à 200 %.
- **Annonces** (fin du minuteur, lien copié) via une zone `aria-live` ; QR codes nommés, émojis et vignettes décoratifs masqués aux lecteurs d'écran.

Reste à faire : un test avec de vrais lecteurs d'écran (VoiceOver sur iPhone, TalkBack sur Android).

## Documentation

| Document | Contenu |
| --- | --- |
| [Fonctionnement technique](doc/fonctionnement-technique.md) | Architecture, données échangées et stockées, garanties (CSP, NetworkPolicy) : pourquoi l'application n'est pas connectée |
| [Formulaire « Déclarer l'atelier »](doc/formulaire-declaration.md) | Créer le formulaire Microsoft Forms qui compte les participants par direction, et le relier à l'application |
| [Image Docker](doc/docker.md) | Construire, lancer et publier l'image nginx de l'application |
| [Kubernetes](doc/kubernetes.md) | Déployer l'image dans un cluster : manifestes, sécurité du pod, ingress, opérations |

## Déploiement

### GitHub Pages (version actuelle)

1. Fusionner cette branche dans `main`.
2. Dans le dépôt : **Settings → Pages → Build and deployment → Source : Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. L'app est disponible sur `https://<compte>.github.io/<dépôt>/`.

### Autres hébergements : Docker et Kubernetes

L'application est aussi livrée sous forme d'**image Docker** (nginx sans root, lecture seule, en-têtes de sécurité). Elle est publiée sur `ghcr.io/njko/agent_under_cover` par le workflow GitHub Actions, avec des **manifestes Kubernetes** prêts à l'emploi :

```bash
npm run docker:build && npm run docker:run   # http://localhost:8080
kubectl apply -k deploy/kubernetes           # après avoir adapté l'ingress (domaine, TLS)
```

Tout autre serveur de fichiers statiques convient aussi (Azure Static Web Apps, S3 + CloudFront, Netlify…) : il suffit de servir les fichiers du dépôt en HTTPS. Voir [doc/docker.md](doc/docker.md) et [doc/kubernetes.md](doc/kubernetes.md).

## Modifier les cartes

Tout le contenu français (texte de référence) est dans [`js/cards.js`](js/cards.js), édition par édition (`EDITIONS` : `classique`, `po`, `testeur`, `dev`, `ops`) : nom de chaque règle d'or (`theme`, repris du dos des cartes), énoncé de la règle (`summary`, formulation exacte de la charte), question de débrief (`question`), image du dos (`back`), cartes des équipiers (`civilians`) et cartes undercover avec leur explication (`undercovers`, `why`).

Chaque carte indique son jeu :

- `deck: "base"` : **jeu de base**, les cartes du jeu imprimé, validées (44 au départ) ;
- `deck: "ext"` : **extension**, cartes à valider en atelier (88 au départ, 102 avec les cartes undercover plus subtiles), avec le métier dont la situation est tirée (`job`).

Les parties se jouent toujours avec le jeu de base et l'extension (le choix a été retiré de la création de partie). L'application ne mentionne plus cette distinction : le catalogue « Toutes les cartes » et le débrief montrent toutes les cartes de la même façon. Elle reste seulement dans les données (`deck` de chaque carte dans `js/cards.js`, absent de l'export Excel) : une fois une carte validée, passez son `deck` à `"base"`.

### Modifier les textes dans Excel

Le bouton **« Exporter en Excel »** du catalogue (ou `npm run cartes:export -- fichier.xlsx [classique|po|testeur|dev|ops]`) produit le classeur `.xlsx` d'une édition, sans aucune dépendance (`js/xlsx.js`) : un onglet « Cartes » (une ligne par carte : identifiant, règle, type, métier, texte, explication, difficulté, longueur du texte, puis les traductions en colonnes), un onglet « Règles » (thème, énoncé, question de débrief) et un mode d'emploi. On y modifie les textes, ajoute une ligne pour une nouvelle carte (identifiant vide) ou supprime une ligne pour retirer une carte, puis on enregistre au format `.xlsx`.

Le classeur modifié est reporté dans `js/cards.js` par un **agent de code** (Claude Code, Codex…), à qui on le transmet avec la demande : il liste les modifications, vérifie le classeur, met à jour le fichier et publie. La procédure qu'il suit est décrite dans [AGENTS.md](AGENTS.md#importer-un-classeur-excel-de-cartes).

Les traductions sont dans `js/i18n/cards-<langue>.js`, rangées par identifiant de carte (`testeur:R3-U02`, par exemple) : toute carte ajoutée doit y être traduite, `npm test` le vérifie.

Les dos de cartes sont dans [`img/dos/`](img/dos) (WebP 640 px, coins transparents).
Après une modification, incrémentez `VERSION` dans `sw.js` pour que les téléphones récupèrent la nouvelle version (et republiez l'image Docker si vous l'utilisez).

## Développement

Aucune dépendance à installer : Node 18 ou plus pour les tests et les scripts, Python 3 pour le serveur local. Pillow (Python) et Playwright ne servent qu'aux scripts d'images.

```bash
npm start              # serveur local sur http://localhost:8000
npm test               # tous les tests (node --test)
npm run cartes:export  # classeur Excel des cartes d'une édition
npm run liens:generer  # pages d'entrée des liens à partager, par langue (links/)
npm run apercu         # images d'aperçu des liens, par langue (Python + Pillow)
npm run icones         # icônes PNG de l'application installée (Python + Pillow)
npm run captures       # captures d'écran du manifeste, en français (Playwright)
npm run docker:build   # image Docker undercover:local
npm run docker:run     # conteneur durci sur http://localhost:8080
npm run k8s:render     # manifestes Kubernetes rendus par Kustomize
```

Les tests (`tests/`, `node --test`) couvrent le moteur de jeu (distribution, codes, victoire, scores), la cohérence des cartes et l'export Excel, la présence de chaque texte et de chaque carte dans toutes les langues, les pages d'entrée des liens, le manifeste de l'application installable et le lien de déclaration.

**Versionnage** : à chaque modification d'un fichier servi, incrémentez `VERSION` dans [`sw.js`](sw.js) (`v131`, `v132`…). Le service worker garde l'application en cache pour le hors ligne : sans nouvelle version, les téléphones gardent l'ancienne. Les changements visibles des joueurs s'annoncent dans [`js/changelog.js`](js/changelog.js) (page « Nouveautés »), dans les cinq langues.

**Captures** : avant de publier un changement visible, on le vérifie en captures d'écran avec Playwright, en locale `fr-FR`, les fichiers du dépôt servis par `page.route` (ou par le serveur de `scripts/captures.mjs`), en téléphone (390 × 844), ordinateur (1280 × 800) et vidéoprojecteur (1280 × 720, mode Présentation). Détails dans [AGENTS.md](AGENTS.md#captures-décran-pour-validation).

Les consignes pour les agents de code (Claude Code, Codex…) sont dans [AGENTS.md](AGENTS.md) : règles de l'application non connectée, versions, traductions, accessibilité, vidéoprojecteur, import d'un classeur Excel.

Structure :

| Fichier | Rôle |
| --- | --- |
| `index.html`, `css/style.css`, `css/table.css`, `css/hand.css`, `css/host.css`, `css/setup.css`, `css/home.css`, `css/pages.css` | Page unique, design mobile-first, CSP en balise meta |
| `js/boot.js` | Applique le mode low-tech et le mode Présentation avant le premier affichage |
| `js/app.js` | Écrans (accueil, animateur, joueur, débrief, fin de partie, règles, catalogue, guide de l'animateur), vidéoprojecteur en étapes, minuteur |
| `js/demo.js` | Visite guidée : projecteur et bulle d'explication |
| `js/game.js` | Moteur déterministe : code de partie, distribution, conditions de victoire |
| `js/cards.js` | Contenu du jeu en français, par édition |
| `js/i18n.js`, `js/i18n/` | Langues, textes de l'interface (`fr.js`, `en.js`…) et traductions des cartes (`cards-en.js`…) |
| `js/changelog.js` | Notes de version (page « Nouveautés ») |
| `js/xlsx.js` | Export Excel des cartes, chargé à la demande |
| `js/declaration.js` | Lien vers le formulaire « Déclarer l'atelier » (vide : pas de case) |
| `js/entree.js`, `links/`, `liens/` | Pages d'entrée des liens partagés, par langue (générées) |
| `scripts/` | Export Excel, pages d'entrée, images d'aperçu, icônes et captures (Node et Python, non servi) |
| `img/dos/regle-N.webp`, `-mini.webp` | Dos des cartes : grand format et vignette |
| `js/icons.js` | Dessins simplifiés des 7 illustrations (mode low-tech) |
| `vendor/qrcode.min.js` | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 (MIT), minifié, chargé à la demande |
| `sw.js`, `manifest.webmanifest` | Fonctionnement hors ligne / installation (Progressive Web App) |
| `icons/`, `img/pwa/` | Icônes de l'application installée et captures d'écran du manifeste (générées par `npm run icones` et `npm run captures`) |
| `tests/` | Tests `node --test` |
| `doc/` | Documentation technique et d'exploitation |
| `docs/superpowers/` | Spécifications et plans de travail |
| `Dockerfile`, `.dockerignore`, `deploy/nginx/default.conf` | Image Docker et configuration nginx |
| `deploy/kubernetes/` | Manifestes Kubernetes (Kustomize) |
| `.github/workflows/docker-image.yml` | Construction, test et publication de l'image sur ghcr.io |

## Forker et faire évoluer le projet

1. **Forkez** le dépôt, puis activez GitHub Pages sur la branche `main` de votre fork (voir [Déploiement](#déploiement)).
2. **Adaptez le contenu** : cartes dans `js/cards.js` et leurs traductions (le plus simple : exporter le classeur Excel, le modifier, puis le confier à un agent de code), textes de l'interface dans `js/i18n/`.
3. **Videz ou remplacez** `DECLARATION_FORM_URL` dans `js/declaration.js` : il pointe vers le formulaire de l'organisation d'origine.
4. Gardez les engagements de l'application : aucune requête vers un autre site, aucune dépendance, CSP stricte (voir [doc/fonctionnement-technique.md](doc/fonctionnement-technique.md)).
5. Avec un agent de code, faites-lui lire [AGENTS.md](AGENTS.md) : il y trouve les règles et les procédures du projet.

### Skills utiles pour un agent de code

Les *skills* (format [Agent Skills](https://github.com/anthropics/skills) : un dossier avec un fichier `SKILL.md`) apprennent une méthode à Claude Code, et à d'autres agents (Codex, Cursor…). Ceux-ci correspondent aux besoins du projet. Ce sont des sources tierces, non maintenues ici : lisez un skill avant de l'installer. Les règles d'[AGENTS.md](AGENTS.md) restent prioritaires, notamment aucune dépendance ajoutée à l'application.

| Besoin | Skill | Source | Installation dans Claude Code |
| --- | --- | --- | --- |
| Méthode de travail : cadrer une idée, écrire un plan, développer par les tests, déboguer | **Superpowers** (`brainstorming`, `writing-plans`, `test-driven-development`, `systematic-debugging`) ; déjà utilisé pour `docs/superpowers/` | [obra/superpowers](https://github.com/obra/superpowers) · [fiche de l'extension](https://claude.com/plugins/superpowers) | `/plugin install superpowers@claude-plugins-official` |
| Tester l'application dans un navigateur, captures d'écran, journaux de la console | **webapp-testing** (Playwright) | [anthropics/skills, `skills/webapp-testing`](https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md) | `/plugin marketplace add anthropics/skills` puis `/plugin install example-skills@anthropic-agent-skills` |
| Design d'interface : direction visuelle, typographie, éviter les mises en page génériques | **frontend-design** | [anthropics/skills, `skills/frontend-design`](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | idem (`example-skills`) |
| Relire ou produire les classeurs Excel des cartes | **xlsx** | [anthropics/skills, `skills/xlsx`](https://github.com/anthropics/skills/blob/main/skills/xlsx/SKILL.md) | `/plugin install document-skills@anthropic-agent-skills` |
| Écrire un skill propre au projet (par exemple : « importer un classeur de cartes ») | **skill-creator** | [anthropics/skills, `skills/skill-creator`](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) | idem (`example-skills`) |
| Accessibilité : audit WCAG d'une page, corrections, écarts introduits par un changement | **AccessLint** (`accessibility-scan`, `accessibility-inspect`, `accessibility-audit`, `accessibility-fix`, `accessibility-diff`), MIT | [AccessLint/skills](https://github.com/AccessLint/skills) | `claude plugin marketplace add accesslint/skills` puis `claude plugin install accesslint@accesslint` |
| Qualité web : accessibilité (WCAG 2.2), performance, Core Web Vitals, bonnes pratiques | **web-quality-skills** (`accessibility`, `performance`, `core-web-vitals`, `best-practices`, `web-quality-audit`), MIT | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | `/plugin marketplace add addyosmani/web-quality-skills` puis `/plugin install web-quality-skills@addy-web-quality-skills` |
| Traductions : clés manquantes, textes écrits en dur, pseudo-langue pour tester les mises en page | **i18n-localization** (scripts Python sans dépendance ; pensé pour des fichiers JSON, à adapter à nos fichiers `.js`), MIT | [alirezarezvani/claude-skills, `engineering/skills/i18n-localization`](https://github.com/alirezarezvani/claude-skills/blob/main/engineering/skills/i18n-localization/SKILL.md) | `/plugin marketplace add alirezarezvani/claude-skills` puis `/plugin install engineering-skills@claude-code-skills` |

Pour la PWA (service worker, manifeste, hors ligne), les skills publiés que nous avons trouvés sont génériques et supposent souvent un outil de build : les règles de [AGENTS.md](AGENTS.md#versions-et-compatibilité) et les tests `tests/pwa.test.js` couvrent mieux ce projet. Annuaires pour en chercher d'autres : [skills.sh](https://skills.sh/), [tessl.io](https://tessl.io/registry).
