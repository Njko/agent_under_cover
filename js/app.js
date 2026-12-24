import { EDITION_IDS, RULES, rulesOf } from "./cards.js";
import { CHANGELOG, LATEST_CHANGE } from "./changelog.js";
import { DECLARATION_FORM_URL, declarationUrl } from "./declaration.js";
import { createTour } from "./demo.js";
import { ICONS } from "./icons.js";
import { markSubjects } from "./sujets.js";
import { LANGUAGES, cardText, cardTranslations, formatDate, formatDecimal, lang, loadLanguage, pickLanguage, ruleText, t, typo } from "./i18n.js";
import fr from "./i18n/fr.js";
import {
  CODE_LENGTH,
  MIX,
  cardEdition,
  MAX_ROUNDS,
  MIN_PLAYERS,
  MAX_PLAYERS,
  MIN_COMPET_PLAYERS,
  MIN_PLAYERS_TWO_UNDERCOVERS,
  decodeCode,
  dealRound,
  COOP_MAX_POINTS,
  coopFound,
  coopPoints,
  newCode,
  outcome,
  rulePool,
  validateSettings,
  deckShortage,
  wrongGuesses,
} from "./game.js";

const app = document.getElementById("app");
const modal = document.getElementById("modal");

// Issue de chaque manche, stockée en un caractère (elle voyage aussi dans le lien des résultats) :
// coopératif : points obtenus « 0 » à « 3 » ; compétitif : « c » équipiers, « i » undercover ;
// dans les deux modes : « r » rôles révélés sans vainqueur, « s » manche passée.
const RESULT_CODES = { civilians: "c", impostors: "i", revealed: "r" };

function resultLabel(res) {
  if (/^\d$/.test(res)) {
    const pts = Number(res);
    return pts ? t("result.found", { ord: COOP_MAX_POINTS + 1 - pts, pts }) : t("result.foundZero");
  }
  return res && "cirsn".includes(res) ? t(`result.${res}`) : "";
}

function resultClass(res) {
  return /^\d$/.test(res) ? (Number(res) > 0 ? "c" : "i") : res;
}

// Score collectif : total de l'équipe (coopératif) ou manches gagnées par camp (compétitif).
// « rounds » : nombre de manches sur lequel calculer le maximum (toute la partie, ou les manches jouées).
// Manches comptées dans le score : toutes sauf celles jamais jouées (« n », partie terminée plus tôt) et
// celle arrêtée en cours par la fin de partie (« s ») : l'équipe n'est pas pénalisée pour une manche
// qu'elle n'a pas pu finir. Une manche dont l'animateur a révélé les rôles (« r ») compte pour 0.
function countedRounds(results) {
  return Object.values(results).filter((r) => r !== "n" && r !== "s").length;
}

function teamScore(game, results, rounds = countedRounds(results)) {
  const codes = Object.values(results);
  if (game.mode === "coop") {
    return { points: codes.reduce((sum, r) => sum + (/^\d$/.test(r) ? Number(r) : 0), 0), max: rounds * COOP_MAX_POINTS };
  }
  return { civilians: codes.filter((r) => r === "c").length, undercover: codes.filter((r) => r === "i").length };
}

function teamScoreHtml(game, results, big = false) {
  // Pendant la partie, le maximum porte sur toutes les manches prévues ; à la fin, sur les manches jouées.
  const score = teamScore(game, results, big ? countedRounds(results) : game.rounds);
  if (game.mode === "coop") {
    const ratio = score.max ? score.points / score.max : 0;
    const verdict = !score.max ? "" : t(ratio >= 0.8 ? "score.excellent" : ratio >= 0.5 ? "score.good" : "score.tough");
    return `
      <div class="team-score ${big ? "team-score--big" : ""}">
        <p class="${big ? "label" : "visually-hidden"}">${t("score.team")}</p>
        ${big && !score.max ? `<p class="team-score-empty">${t("score.noRounds")}</p>` : `<p class="team-score-value">${t("score.points", { points: score.points, max: score.max })}</p>`}
        ${big && verdict ? `<p>${verdict}</p>` : ""}
      </div>`;
  }
  return `
    <div class="team-score ${big ? "team-score--big" : ""}">
      <p class="${big ? "label" : "visually-hidden"}">${t("score.roundsWon")}</p>
      <p class="team-score-value">${t("score.camps", { civilians: score.civilians, undercover: score.undercover })}</p>
    </div>`;
}

// Vidéoprojecteur, coopératif : le score en piste, comme sur un plateau de jeu. Une case par point
// possible, groupées par manche (3 par manche) ; la manche en cours est entourée. À l'étape
// « Résultat », les points qui viennent d'être gagnés s'allument l'un après l'autre (is-new).
// Pas de total chiffré à l'écran (la piste le montre) ; les lecteurs d'écran lisent le total.
function scoreTrackHtml(game, state, fresh = false) {
  const rounds = Array.from({ length: game.rounds }, (_, i) => {
    const r = i + 1;
    const code = state.results[r];
    const pts = /^\d$/.test(code ?? "") ? Number(code) : 0;
    const pips = Array.from(
      { length: COOP_MAX_POINTS },
      (_, p) => `<span class="score-pip ${p < pts ? "is-on" : ""} ${p < pts && fresh && r === state.round ? "is-new" : ""}"></span>`
    ).join("");
    return `<li class="score-track-round ${r === state.round ? "is-current" : ""} ${code && !/^\d$/.test(code) ? "is-skipped" : ""}">${pips}</li>`;
  }).join("");
  const score = teamScore(game, state.results, game.rounds);
  return `
    <div class="team-score score-track">
      <p class="visually-hidden">${t("score.team")} : ${t("score.points", { points: score.points, max: score.max })}</p>
      <ol class="score-track-rounds" aria-hidden="true">${rounds}</ol>
    </div>`;
}

// Score en pastille, sans titre (lu par les lecteurs d'écran), à côté du titre de la manche (écran de la manche sans mode Présentation).
function scorePillHtml(game, results) {
  const score = teamScore(game, results, game.rounds);
  const value = game.mode === "coop"
    ? t("score.points", { points: score.points, max: score.max })
    : t("score.camps", { civilians: score.civilians, undercover: score.undercover });
  return `<p class="score-pill"><span class="visually-hidden">${t(game.mode === "coop" ? "score.team" : "score.roundsWon")} : </span><span class="team-score-value">${value}</span></p>`;
}

// Issue de la manche selon le mode : en coopératif, gagnée dès que l'équipe a trouvé tous les undercovers.
function roundOutcome(game, deal, designated) {
  if (game.mode === "coop") return coopFound(deal, designated) ? "found" : null;
  return outcome(deal, designated);
}

// --- Utilitaires ----------------------------------------------------------------------------

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v == null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* stockage indisponible (navigation privée) : le jeu fonctionne quand même */
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* rien à effacer */
    }
  },
  keys() {
    try {
      return Object.keys(localStorage);
    } catch {
      return [];
    }
  },
};

// Efface d'un téléphone tout ce qui concerne une partie (animateur ou joueur).
function forgetGame(code) {
  for (const key of store.keys()) {
    if ([`host:${code}`, `names:${code}`, `title:${code}`, `declared:${code}`].includes(key) || key === `teams:${code}` || key.startsWith(`player:${code}:`) || key.startsWith(`notes:${code}:`)) store.remove(key);
  }
  if (store.get("lastPlayer", null)?.code === code) store.remove("lastPlayer");
}

function forgetAllGames() {
  for (const key of store.keys()) {
    if (/^(host|names|player|title|notes|teams):/.test(key) || key === "lastHost" || key === "lastPlayer") store.remove(key);
  }
}

// Nom donné à la partie par l'animateur, pour la retrouver dans la liste de l'accueil (facultatif).
const MAX_TITLE_LENGTH = 40;

function cleanTitle(title) {
  return String(title || "").replace(/[|\n]/g, " ").trim().slice(0, MAX_TITLE_LENGTH);
}

function gameTitle(code) {
  return store.get(`title:${code}`, "");
}

// Une page peut imposer son adresse publique (ex. quand elle est intégrée dans une iframe).
function baseUrl() {
  return window.UNDERCOVER_SHARE_URL || location.href.split("#")[0];
}

// Les liens à partager passent par une page d'entrée (links/<langue>/<page>/, générée par
// scripts/liens-generer.mjs) qui porte l'aperçu du lien (titre, description, image) dans la langue de
// l'animateur ; le fragment, lui, n'est jamais envoyé au serveur.
function entryUrl(page) {
  return `${baseUrl().replace(/[^/]*$/, "")}links/${lang}/${page}/`;
}

// Les prénoms et les résultats voyagent dans les liens (il n'y a pas de serveur pour les partager),
// encodés en base64url pour rester dans des liens courts : lettres, chiffres, - _ ~.
const MAX_NAME_LENGTH = 20;

function cleanName(name) {
  return String(name || "").replace(/[|\n,]/g, " ").trim().slice(0, MAX_NAME_LENGTH);
}

function toBase64Url(text) {
  const bytes = new TextEncoder().encode(text);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(token) {
  const bytes = Uint8Array.from(atob(token.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function nameList(names, players) {
  return Array.from({ length: players }, (_, i) => cleanName(names[i + 1]));
}

// Le nom de la partie suit les prénoms, comme un joueur de plus : les versions précédentes de
// l'application l'ignorent (elles n'affichent que les places de la partie). En grand groupe, une
// marque « * » suit le nom de la partie : le téléphone sait alors qu'il s'agit d'équipes.
const TEAMS_MARK = "*";
function encodeNames(names, players, title = "", teams = false) {
  const list = nameList(names, players);
  const name = cleanTitle(title);
  const tail = teams ? [name, TEAMS_MARK] : name ? [name] : [];
  return list.some(Boolean) || name || teams ? toBase64Url([...list, ...tail].join("|")) : "";
}

function decodeNames(token, players) {
  try {
    const parts = fromBase64Url(token).split("|");
    const names = {};
    parts.slice(0, players).forEach((n, i) => {
      if (cleanName(n)) names[i + 1] = cleanName(n);
    });
    return { names, title: cleanTitle(parts[players]), teams: parts[players + 1] === TEAMS_MARK };
  } catch {
    return { names: {}, title: "", teams: false };
  }
}

function joinUrl(code, seat, names = {}, players = 0, teams = false) {
  const token = encodeNames(names, players, gameTitle(code), teams);
  return `${entryUrl("join")}#join-${code}${seat ? `-${seat}` : ""}${token ? `~${token}` : ""}`;
}

// Lien des résultats : prénoms, scores et issue de chaque manche.
function resultsUrl(code, game, state) {
  const results = Array.from({ length: game.rounds }, (_, i) => (i < playedRounds(state) ? state.results[i + 1] || "s" : "n")).join("");
  const scores = "";
  return `${entryUrl("results")}#results-${code}~${toBase64Url([nameList(state.names, game.players).join("|"), scores, results].join("\n"))}`;
}

function decodeResults(token, players) {
  try {
    const [names, scores, results] = fromBase64Url(token).split("\n");
    const nameMap = {};
    names.split("|").forEach((n, i) => {
      if (cleanName(n)) nameMap[i + 1] = cleanName(n);
    });
    const scoreMap = {};
    scores.split(",").forEach((s, i) => {
      if (i < players) scoreMap[i + 1] = Number(s) || 0;
    });
    return { names: nameMap, scores: scoreMap, results: Object.fromEntries([...results].map((r, i) => [i + 1, r])) };
  } catch {
    return null;
  }
}

// Prénoms connus par le téléphone d'un joueur (reçus via le QR code).
function knownNames(code) {
  return store.get(`names:${code}`, {});
}

// Formulations « équipes » (vous) des écrans d'une partie en grand groupe : variante « <clé>Teams »
// du texte, posée par render() d'après la partie affichée (teamWording).
let teamWording = false;
function tt(key, params) {
  const text = teamWording ? t(`${key}Teams`, params) : key;
  return text === key || text === `${key}Teams` ? t(key, params) : text;
}

// Vocabulaire selon le mode : en compétitif, un joueur cache sa carte, c'est l'undercover ; en coopératif,
// personne ne bluffe, on cherche une carte, « la pratique infiltrée » (clés « …Coop »).
function tm(coop, key, params) {
  return t(coop ? `${key}Coop` : key, params);
}

// Partie en grand groupe (équipes), d'après le lien reçu par ce téléphone, ou l'état de l'animateur.
function isTeamGame(code) {
  return Boolean(store.get(`teams:${code}`, false) || store.get(`host:${code}`, {}).teams);
}

// La bibliothèque QR (21 Ko) n'est téléchargée que lorsqu'un écran affiche un QR code :
// les téléphones des joueurs ne la chargent jamais.
let qrLibrary = null;

function loadQrLibrary() {
  qrLibrary ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "vendor/qrcode.min.js";
    script.onload = resolve;
    script.onerror = () => {
      qrLibrary = null;
      reject();
    };
    document.head.append(script);
  });
  return qrLibrary;
}

function qrSlot(text, label, cell = 6, className = "") {
  return `<div class="qr ${className}" data-qr="${esc(text)}" data-cell="${cell}" role="img" aria-label="${esc(label)}"></div>`;
}

function hydrateQr(root = document) {
  const slots = [...root.querySelectorAll("[data-qr]")].filter((el) => el.dataset.drawn !== el.dataset.qr);
  if (!slots.length) return;
  loadQrLibrary()
    .then(() => {
      for (const el of slots) {
        const qr = window.qrcode(0, "M");
        qr.addData(el.dataset.qr);
        qr.make();
        el.innerHTML = qr.createSvgTag({ cellSize: Number(el.dataset.cell), margin: 2, scalable: true });
        el.dataset.drawn = el.dataset.qr;
      }
    })
    .catch(() => slots.forEach((el) => (el.textContent = t("qr.unavailable"))));
}

// Code affiché en groupes de 4 caractères, plus faciles à lire et à retenir : « ABCD EFGH 2345 ».
function prettyCode(code) {
  return code.match(/.{1,4}/g).join(" ");
}

function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

// Message lu par les lecteurs d'écran sans déplacer le focus (zone aria-live de index.html).
function announce(message) {
  const live = document.getElementById("live");
  if (!live) return;
  live.textContent = "";
  setTimeout(() => (live.textContent = message), 50);
}

// Élément qui avait le focus avant l'ouverture de la modale, pour l'y ramener à la fermeture.
let modalOpener = null;

// Glisser le doigt sur le voile sombre (hors de la boîte) ne fait rien défiler, même sur les anciens iOS
// qui ignorent overflow: hidden sur la page.
modal.addEventListener("touchmove", (e) => {
  if (!e.target.closest(".modal-box")) e.preventDefault();
}, { passive: false });

function setBackgroundInert(on) {
  for (const el of document.querySelectorAll("body > :not(#modal)")) el.inert = on;
  // La page derrière la boîte de dialogue ne défile plus : seul le contenu de la boîte défile. Sur
  // ordinateur, une marge remplace la barre de défilement masquée, pour que la page ne bouge pas.
  const root = document.documentElement;
  if (on === root.classList.contains("modal-open")) return; // boîte déjà ouverte (contenu remplacé)
  if (on) {
    const scrollbar = innerWidth - root.clientWidth;
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
  } else {
    document.body.style.paddingRight = "";
  }
  root.classList.toggle("modal-open", on);
}

// --- Animations -----------------------------------------------------------------------------
// Les animations CSS sont coupées en low-tech et si l'appareil demande moins d'animations ; les effets
// pilotés en JavaScript (compteur de score, cascade) vérifient la même condition.
function motionAllowed() {
  return !isLowTech() && !matchMedia("(prefers-reduced-motion: reduce)").matches;
}

let lastRoute = null; // dernier écran affiché, pour n'animer que les changements d'écran
let justRevealed = null; // { code, seat } du joueur que l'on vient de désigner ou d'éliminer
const scoreSeen = new Map(); // score affiché par partie, pour animer sa progression
let onModalClosed = null;

// Score de l'équipe : si un nombre a augmenté depuis le dernier affichage, il défile jusqu'à sa
// nouvelle valeur et « +N » apparaît. Si une fenêtre est ouverte (résultat d'une désignation),
// l'animation attend sa fermeture pour être vue.
function animateScore(code) {
  const strongs = [...app.querySelectorAll(".team-score-value strong")];
  const values = strongs.map((el) => Number(el.textContent));
  const previous = scoreSeen.get(code);
  scoreSeen.set(code, values);
  if (!previous || previous.length !== values.length || !motionAllowed()) return;
  const gains = values.map((v, i) => v - previous[i]);
  if (!gains.some((g) => g > 0)) return;
  strongs.forEach((el, i) => gains[i] > 0 && (el.textContent = previous[i]));
  const run = () => {
    strongs.forEach((el, i) => {
      if (gains[i] <= 0 || !el.isConnected) return;
      countUp(el, previous[i], values[i]);
      el.classList.add("bump");
      el.insertAdjacentHTML("afterend", `<span class="score-delta" aria-hidden="true">+${gains[i]}</span>`);
      el.nextElementSibling.addEventListener("animationend", (e) => e.target.remove());
    });
  };
  setTimeout(() => (modal.hidden ? run() : (onModalClosed = run)), 0);
}

// Fait défiler un nombre affiché de « from » à « to ».
function countUp(el, from, to, duration = 600) {
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = Math.round(from + (to - from) * t);
    if (t < 1 && el.isConnected) requestAnimationFrame(step);
  };
  el.textContent = from;
  requestAnimationFrame(step);
}

// Fin de partie et résultats : le score de l'équipe monte depuis 0 ; les manches arrivent une à une.
function animateFinalScore() {
  app.querySelectorAll(".results-rounds .recap li").forEach((li, i) => li.style.setProperty("--i", Math.min(i, 16)));
  if (!motionAllowed()) return;
  app.querySelectorAll(".team-score--big .team-score-value strong").forEach((el) => countUp(el, 0, Number(el.textContent), 900));
}

function openModal(html) {
  if (modal.hidden) modalOpener = document.activeElement;
  modal.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true">${html}</div>`;
  // Le premier titre (ou à défaut le premier paragraphe) nomme la boîte de dialogue.
  const title = modal.querySelector("h2, p");
  if (title) {
    title.id = "modal-title";
    modal.firstElementChild.setAttribute("aria-labelledby", "modal-title");
  }
  modal.hidden = false;
  setBackgroundInert(true);
  hydrateQr(modal);
  // Sans défilement : un bouton en bas de la fenêtre (« Continuer ») ne doit pas cacher son début (verdict).
  modal.querySelector("button, a, input")?.focus({ preventScroll: true });
  modal.firstElementChild.scrollTop = 0;
}

function confirmModal(message, okLabel, onConfirm, danger = false) {
  openModal(`
    <p>${esc(message)}</p>
    <div class="actions">
      <button class="btn ${danger ? "btn--danger" : "btn--primary"}" id="confirm-ok">${esc(okLabel)}</button>
      <button class="btn" data-close>${t("common.cancel")}</button>
    </div>`);
  document.getElementById("confirm-ok").onclick = () => {
    closeModal();
    onConfirm();
  };
}

function closeModal(restoreFocus = true) {
  if (modal.hidden) return;
  modal.hidden = true;
  modal.innerHTML = "";
  setBackgroundInert(false);
  // Après un nouveau rendu, l'élément d'origine peut avoir disparu : on se rabat sur le titre de l'écran.
  if (restoreFocus) (modalOpener?.isConnected ? modalOpener : app.querySelector("h1"))?.focus({ preventScroll: true });
  modalOpener = null;
  const then = onModalClosed;
  onModalClosed = null;
  then?.();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target.closest("[data-close]")) closeModal();
});

// label : « host » (l'animation) ou « game » (une partie rejointe).
function confirmForget(code, label) {
  confirmModal(
    t("forget.confirm", { what: t(`forget.${label}`) }),
    t("forget.ok"),
    () => {
      forgetGame(code);
      // Depuis l'accueil, seule la liste des parties change : on ne redessine pas l'écran (l'éventail de
      // cartes se rechargerait, texte puis illustration).
      if (app.dataset.view === "home") refreshSavedGames();
      else go("#/");
    },
    true
  );
}

// Accueil : remplace la liste « Parties en cours » (et le lien « Effacer toutes les parties ») sans
// toucher au reste de l'écran. Le focus va à la corbeille suivante de la liste, sinon au titre.
function refreshSavedGames(message = "home.forgotten") {
  const list = app.querySelector(".resume");
  const index = list ? [...list.querySelectorAll("[data-forget]")].indexOf(document.activeElement) : -1;
  const fresh = document.createElement("template");
  fresh.innerHTML = savedGamesHtml().trim();
  if (fresh.content.firstElementChild) list?.replaceWith(fresh.content.firstElementChild);
  else list?.remove();
  if (!hasSavedData()) document.getElementById("forget-all")?.closest("p")?.remove();
  bindForgetButtons();
  const buttons = [...app.querySelectorAll(".resume [data-forget]")];
  const next = buttons[Math.min(Math.max(index, 0), buttons.length - 1)];
  (next || app.querySelector("h1"))?.focus({ preventScroll: true });
  announce(t(message));
}

function hasSavedData() {
  return store.keys().some((k) => /^(host|names|player|title):/.test(k));
}

function bindForgetButtons() {
  app.querySelectorAll("[data-forget]").forEach((btn) =>
    btn.addEventListener("click", () => confirmForget(btn.dataset.forget, btn.dataset.label))
  );
}

// Mode Mélange : pastille de l'édition d'origine sous le texte de la carte (aide à situer le vocabulaire).
function editionTag(card) {
  const id = cardEdition(card);
  if (document.documentElement.dataset.edition !== MIX || !EDITION_IDS.includes(id)) return "";
  const name = esc(t(`edition.${id}`));
  return `<p class="card-edition" data-card-edition="${id}"><span class="visually-hidden">${t("card.edition", { name })}</span><span aria-hidden="true">${name}</span></p>`;
}

function cardHtml({ ruleId, text, kind = "civilian", label, theme, summary, note, card, medal = false, coop = false }) {
  // card : objet carte de js/cards.js. Le jeu d'origine de la carte (base ou ext) n'est pas affiché.
  // coop : vocabulaire du mode coopératif au pied de la carte (voir tm).
  // L'en-tête nomme la règle d'or (numéro et titre), sur toutes les cartes.
  const rule = RULES.find((r) => r.id === ruleId);
  const ruleTheme = theme ?? (rule ? ruleText(rule, "theme") : "");
  return `
    <article class="card card--rule${ruleId} ${kind === "undercover" ? "card--undercover" : ""}" data-deck="${card?.deck || ""}">
      <header class="card-head">
        <p class="card-rule"><span class="card-rule-num">${t("card.rule", { id: ruleId })}</span><span class="visually-hidden"> : </span><span class="card-rule-title">${esc(ruleTheme)}</span></p>
      </header>
      ${medal && rule ? `<span class="card-medal" aria-hidden="true"><img src="${rule.back.replace(".webp", "-mini.webp")}" alt="" draggable="false"></span>` : ""}
      ${summary ? `<p class="card-summary">${esc(summary)}</p>` : ""}
      <p class="card-text${(text ?? cardText(card)).length > 125 ? " is-long" : ""}">${markSubjects(text ?? cardText(card), lang, esc)}</p>
      ${editionTag(card)}
      ${note ? `<p class="card-note">${note}</p>` : ""}
      ${kind === "undercover" ? `<footer class="card-foot">${tm(coop, "card.undercover")}</footer>` : ""}
      ${label ? `<footer class="card-label">${esc(label)}</footer>` : ""}
    </article>`;
}

// --- Langue ----------------------------------------------------------------------------------
// Proposé sur l'accueil, l'écran « Rejoindre » et l'écran du joueur (où mène le QR code). Le choix est
// mémorisé sur ce téléphone ; la page est rechargée pour tout afficher dans la langue choisie.
function languagePicker() {
  const options = Object.entries(LANGUAGES)
    .map(([code, name]) => `<option value="${code}" lang="${code}" ${code === lang ? "selected" : ""}>${name}</option>`)
    .join("");
  return `<p class="lang-pick"><label for="lang-select">${uiIcon("globe")} ${t("lang.label")}</label><select id="lang-select">${options}</select></p>`;
}

function bindLanguagePicker() {
  document.getElementById("lang-select")?.addEventListener("change", (e) => {
    store.set("lang", e.target.value);
    location.reload();
  });
}

// --- Mode low-tech ---------------------------------------------------------------------------
// Inspiré du site solaire de Low-tech Magazine : police du système, pas de couleurs ni d'effets,
// dessins vectoriels simplifiés intégrés à la page, et les petites illustrations décoratives sont supprimées.

function isLowTech() {
  return document.documentElement.hasAttribute("data-lowtech");
}

function setLowTech(on) {
  document.documentElement.toggleAttribute("data-lowtech", on);
  store.set("lowtech", on);
  syncModeToggle();
  syncTimerStyle();
  render();
}

// --- Mode Présentation (vidéoprojecteur) ------------------------------------------------------
// Sur un écran d'au moins 1024 px, le bouton « Présentation » de la barre du haut agrandit tous les
// textes à 200 %, taille unique du mode (l'interface est dimensionnée en rem ; css/style.css), et passe
// en plein écran. Le choix est mémorisé sur l'appareil (appliqué dès js/boot.js) ; en dessous de 1024 px,
// la feuille de style l'ignore.
function isPresenting() {
  return document.documentElement.hasAttribute("data-present");
}

function setPresenting(on) {
  const root = document.documentElement;
  root.toggleAttribute("data-present", on);
  store.set("present", on);
  if (on) {
    // Plein écran demandé au clic (exigence des navigateurs) ; refusé ou indisponible : on reste en fenêtre.
    if (!document.fullscreenElement) root.requestFullscreen?.().catch(() => {});
  } else if (document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => {});
  }
  syncPresent();
  // L'écran de la manche change de forme (phases du vidéoprojecteur) : on le redessine.
  if (["host", "debrief", "end"].includes(app.dataset.view)) render();
  announce(t(on ? "present.on" : "present.off"));
}

function syncPresent() {
  const on = isPresenting();
  const toggle = document.getElementById("present-toggle");
  toggle.setAttribute("aria-checked", String(on));
  toggle.title = t(on ? "present.exit" : "present.enter");
  // État écrit à côté de l'interrupteur (lisible en low-tech, où le curseur seul est ambigu).
  document.getElementById("present-state").textContent = t(on ? "menu.on" : "menu.off");
}

function syncModeToggle() {
  const btn = document.getElementById("mode-toggle");
  if (!btn) return;
  btn.setAttribute("aria-checked", String(isLowTech()));
  btn.title = t(isLowTech() ? "lowtech.toggleOn" : "lowtech.toggleOff");
  document.getElementById("lowtech-state").textContent = t(isLowTech() ? "menu.on" : "menu.off");
}

// Poids réellement transféré depuis l'ouverture de la page (0 pour ce qui vient du cache).
function paintWeight() {
  const el = document.getElementById("weight");
  if (!el) return;
  if (!isLowTech()) {
    el.hidden = true;
    return;
  }
  const bytes = transferredBytes();
  el.hidden = false;
  el.innerHTML = t("lowtech.weight", { size: formatKo(bytes) });
}

function transferredBytes() {
  return [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")].reduce(
    (sum, e) => sum + (e.transferSize || 0),
    0
  );
}

function formatKo(bytes) {
  return t("unit.ko", { n: formatDecimal(bytes / 1024) });
}

/**
 * Dos de carte. « small » : vignette décorative (supprimée en mode low-tech).
 * Sinon : grande image couleur, ou en low-tech une carte en texte avec un dessin vectoriel simplifié (< 1 Ko).
 */
function backImg(rule, className = "back", { lazy = true, small = false } = {}) {
  const alt = t("back.alt", { id: rule.id, theme: esc(ruleText(rule, "theme")) });
  if (isLowTech()) {
    if (small) return "";
    return `
      <div class="lt-back ${className}" role="img" aria-label="${alt}">
        <svg class="lt-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${ICONS[rule.id]}</svg>
        <span class="lt-back-label">${t("rule.n", { id: rule.id })}</span>
        <strong><span class="rule-name">${esc(ruleText(rule, "theme"))}</span></strong>
        <span class="lt-back-foot">${t("back.foot")}</span>
      </div>`;
  }
  const loading = lazy ? 'loading="lazy"' : "";
  // Illustration sans texte, et le texte de la carte en HTML (traduisible), à l'échelle de la carte.
  // Les vignettes (small) sont toujours accompagnées du nom de la règle en texte : elles sont décoratives.
  const label = small ? 'aria-hidden="true"' : `role="img" aria-label="${alt}"`;
  const [src, w, h] = small ? [rule.back.replace(".webp", "-mini.webp"), 200, 279] : [rule.back, 640, 893];
  return `
    <div class="${className} back-art back--r${rule.id}" ${label}>
      <img src="${src}" width="${w}" height="${h}" draggable="false" ${loading} alt="">
      <span class="back-text" aria-hidden="true">
        <span class="back-label">${t("back.label")}</span>
        <strong><span class="rule-name">${esc(ruleText(rule, "theme"))}</span></strong>
        <span class="back-foot">${t("back.foot")}</span>
      </span>
    </div>`;
}

// Carte secrète : le dos de la carte de la règle d'or la masque. On la retourne en la touchant, en
// cliquant dessus ou en la faisant glisser (le même geste la cache), ou avec le bouton
// « Afficher ma carte », utilisable au clavier et avec un lecteur d'écran.
function secretHtml(rule, front, { hint = true } = {}) {
  return `
    <div class="secret" id="secret">
      <div class="secret-cover secret-cover--back" aria-hidden="true">${backImg(rule, "back", { lazy: false })}</div>
      <div class="secret-content" id="secret-content" tabindex="-1" aria-label="${tt("secret.label")}">${front}</div>
    </div>
    <button type="button" class="btn secret-toggle" id="secret-toggle" aria-pressed="false" aria-controls="secret-content">${tt("secret.show")}</button>
    ${hint ? secretHintHtml() : ""}`;
}

function secretHintHtml() {
  return `<p class="secret-hint"><span class="emoji">${uiIcon("tap")} </span>${tt("secret.hint")}</p>`;
}

// Carte secrète : une touche, un clic ou un glissement horizontal la retourne, un second geste la cache.
// Un glissement vertical fait défiler la page, comme ailleurs (touch-action: pan-y). Seuls deux gestes
// retournent la carte : une touche franche (doigt presque immobile, relâché vite) ou un glissement
// nettement horizontal. Tout le reste est ignoré, en particulier un pouce qui commence à faire défiler.
const TAP_MAX_MOVE = 10; // px
const TAP_MAX_MS = 700;
const SWIPE_MIN = 40; // px
// Le bouton « Afficher ma carte » fait de même au clavier et pour les lecteurs d'écran.
// Carte retournée face cachée dès que la page est masquée (verrouillage, autre application) : au
// retour, elle n'est pas visible par-dessus l'épaule.
let hideSecret = null;
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") hideSecret?.();
});

function bindSecret() {
  const secret = document.getElementById("secret");
  const toggle = document.getElementById("secret-toggle");
  let revealed = false;
  let start = null;
  const set = (on, focus = false) => {
    revealed = on;
    secret.classList.toggle("revealed", on);
    toggle.setAttribute("aria-pressed", String(on));
    toggle.textContent = tt(on ? "secret.hide" : "secret.show");
    // Le lecteur d'écran lit la carte dès qu'elle est affichée.
    if (on && focus) document.getElementById("secret-content").focus({ preventScroll: true });
  };
  secret.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") e.preventDefault(); // pas de sélection de texte à la souris
    start = { x: e.clientX, y: e.clientY, id: e.pointerId, time: performance.now(), scroll: scrollY };
  });
  secret.addEventListener("pointerup", (e) => {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const tap = Math.hypot(dx, dy) < TAP_MAX_MOVE && performance.now() - start.time < TAP_MAX_MS;
    const swipe = Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > 1.5 * Math.abs(dy);
    const scrolled = Math.abs(scrollY - start.scroll) > 2;
    start = null;
    if (scrolled || !(tap || swipe)) return;
    // Un glissement fait tourner la carte dans le sens du doigt ; une touche, vers la gauche.
    secret.style.setProperty("--flip", swipe && dx > 0 ? -1 : 1);
    set(!revealed);
  });
  hideSecret = () => document.getElementById("secret") === secret && revealed && set(false);
  secret.addEventListener("pointercancel", () => (start = null));
  secret.addEventListener("contextmenu", (e) => e.preventDefault());
  toggle.addEventListener("click", () => {
    secret.style.setProperty("--flip", 1);
    set(!revealed, true);
  });
}

// Carte vue par un joueur. Coopératif : personne ne connaît son rôle. Compétitif : chacun le connaît.
function playerCardHtml(game, deal, me) {
  const { id: ruleId } = deal.rule;
  const [theme, summary] = [ruleText(deal.rule, "theme"), ruleText(deal.rule, "summary")];
  const common = { ruleId, text: cardText(me.card), theme, summary, card: me.card, medal: isHand() };
  if (game.mode === "coop") return cardHtml(common);
  return me.role === "undercover"
    ? cardHtml({ ...common, kind: "undercover", note: tt("play.noteUndercover") })
    : cardHtml({ ...common, note: tt("play.noteCivilian") });
}

// Indication visible sous la carte, même face cachée : elle ne doit pas dépendre du rôle.
function playerHint(game) {
  return tt(game.mode === "coop" ? "play.hintCoop" : "play.hintCompet");
}

function ruleTag(rule) {
  return `<p class="round-theme rule-name round-theme--${rule.id}"><span>${t("rule.n", { id: rule.id })}</span> ${esc(ruleText(rule, "theme"))}</p>
    <p class="rule-summary">${esc(ruleText(rule, "summary"))}</p>`;
}

// --- État de l'hôte (persisté par code de partie) -------------------------------------------

function hostState(code) {
  return { round: 1, eliminated: [], names: {}, scores: {}, finished: null, results: {}, ...store.get(`host:${code}`, {}) };
}

function saveHostState(code, state) {
  // updated : dernière ouverture, pour lister les animations de la plus récente à la plus ancienne.
  store.set(`host:${code}`, { ...state, updated: Date.now() });
}

function playerName(state, seat) {
  return state.names[seat] || t(state.teams ? "team.n" : "player.n", { n: seat });
}

// Grand groupe : les participants jouent en équipes, un téléphone par équipe. Les noms des équipes sont
// proposés par thème (couleurs, fruits…), dans la langue de l'animateur, et restent modifiables.
const TEAM_THEMES = ["colors", "fruits", "animals", "gems"];
function teamNames(theme) {
  return t(`teams.${TEAM_THEMES.includes(theme) ? theme : "colors"}List`).split("|");
}

// Équipe nommée d'après une couleur (« Rouge ») : rang de cette couleur dans la liste, pour teinter sa
// pastille au vidéoprojecteur ; -1 si l'animateur a choisi un autre nom.
function teamColor(state, seat) {
  return state.teams ? teamNames("colors").indexOf(playerName(state, seat)) : -1;
}

// Nombre de manches à afficher dans le récapitulatif : la manche en cours compte si elle est jouée.
function playedRounds(state) {
  return state.results[state.round] ? state.round : state.round - 1;
}

// --- Minuteur de débat (écran animateur) ---------------------------------------------------
// L'état repose sur une heure de fin : il survit aux rafraîchissements de l'écran animateur.

// Deux minuteurs : le débat avant le vote (écran de la manche) et la discussion du débrief.
// Textes : clés timer.<minuteur>.aria, .start, .done (.doneCoop pour le débat coopératif), .announce.
// Durées fixes, sans réglage : 2 minutes de débat (3 en grand groupe), 5 minutes de discussion au débrief.
const TIMER_DURATIONS = { debate: 120, debrief: 300 };
const TEAM_DEBATE_SECONDS = 180;
const timerDuration = (kind) => (kind === "debate" && teamWording ? TEAM_DEBATE_SECONDS : TIMER_DURATIONS[kind]);
const timer = { key: null, kind: "debate", duration: TIMER_DURATIONS.debate, end: null, remaining: 0, interval: null, audio: null };

function timerRemaining() {
  return timer.end ? Math.max(0, timer.end - Date.now()) : timer.remaining;
}

function resetTimer(key) {
  timer.key = key;
  timer.end = null;
  timer.remaining = timer.duration * 1000;
}

// Temps restant affiché par le minuteur : « 1:30 » ou, si l'animateur l'a choisi, « 90 » (secondes seules).
function formatSeconds(ms) {
  const total = Math.ceil(ms / 1000);
  if (timerFormat() === "sec") return String(total);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

// Options du minuteur : style du cadran et affichage en minutes et secondes ou en secondes seules.
// Elles sont dans le menu « Menu » du vidéoprojecteur (mode Présentation).
function timerOptionsHtml() {
  const [style, format] = [timerStyle(), timerFormat()];
  const chip = (attr, value, current, label) => `<button type="button" class="chip" ${attr}="${value}" aria-pressed="${value === current}">${label}</button>`;
  return `
    <div class="timer-options">
      <div class="menu-choice" role="group" aria-label="${t("timerStyle.label")}">
        <span class="switch-label" aria-hidden="true">${t("timerStyle.label")}</span>
        <div class="chips menu-choice-options">
          ${TIMER_STYLES.map((s) => chip("data-timer-style", s, style, t(`timerStyle.${s}`))).join("")}
        </div>
        <small class="menu-choice-note timer-style-note" ${isLowTech() ? "" : "hidden"}>${t("timerStyle.lowtech")}</small>
      </div>
      <div class="menu-choice" role="group" aria-label="${t("timerFormat.label")}">
        <span class="switch-label" aria-hidden="true">${t("timerFormat.label")}</span>
        <div class="chips menu-choice-options">
          ${TIMER_FORMATS.map((f) => chip("data-timer-format", f, format, t(`timerFormat.${f}`))).join("")}
        </div>
      </div>
    </div>`;
}

// locked : débat coopératif avant « Révéler les cartes » ; le minuteur attend les cartes (revealReadCards).
function timerHtml(coop, kind = "debate", { locked = false } = {}) {
  return `
    <section class="timer timer--${kind}" id="timer" aria-label="${t(`timer.${kind}.aria`)}">
      <div class="timer-main">
        <p class="timer-face" id="timer-face" role="timer" aria-live="off"></p>
      </div>
      <p class="timer-done-msg" id="timer-done-msg" hidden>
        <span class="emoji">${uiIcon("clock")} </span>${t(`timer.${kind}.${kind === "debate" && coop ? "doneCoop" : "done"}`)}
      </p>
      <div class="timer-controls">
        <button type="button" class="btn btn--small btn--primary" id="timer-toggle" aria-keyshortcuts="Space" title="${t(locked ? "stage.revealFirst" : "timer.shortcut")}" ${locked ? "disabled" : ""}></button>
        <button type="button" class="btn btn--small btn--ghost" id="timer-reset">${t("timer.reset")}</button>
      </div>
    </section>`;
}

// --- Style du minuteur (options du minuteur) ---------------------------------------
// Trois cadrans au choix, mémorisés sur l'appareil : classique (texte), horloge à flaps façon réveil
// des années 80 et tubes nixie. Le mode low-tech garde toujours le cadran classique (ni dessin ni
// animation). Le texte lisible par les lecteurs d'écran reste celui du cadran classique (formatSeconds).
const TIMER_STYLES = ["classic", "flip", "nixie"];

function timerStyle() {
  const chosen = store.get("timerStyle", "classic");
  return TIMER_STYLES.includes(chosen) ? chosen : "classic";
}

function setTimerStyle(style) {
  store.set("timerStyle", style);
  syncTimerStyle();
  paintTimer();
  announce(t("timerStyle.changed", { name: t(`timerStyle.${style}`) }));
}

function syncTimerStyle() {
  const style = timerStyle();
  document.querySelectorAll("[data-timer-style]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.timerStyle === style)));
  document.querySelectorAll(".timer-style-note").forEach((n) => (n.hidden = !isLowTech()));
}

// --- Affichage du minuteur (options du minuteur) ------------------------------------
// Minutes et secondes (« 1:30 ») ou secondes seules (« 90 »), mémorisé sur l'appareil. Vaut pour
// tous les cadrans, low-tech compris, et pour le texte lu par les lecteurs d'écran.
const TIMER_FORMATS = ["minsec", "sec"];

function timerFormat() {
  const chosen = store.get("timerFormat", "minsec");
  return TIMER_FORMATS.includes(chosen) ? chosen : "minsec";
}

function setTimerFormat(format) {
  store.set("timerFormat", format);
  syncTimerFormat();
  paintTimer();
  announce(t("timerFormat.changed", { name: t(`timerFormat.${format}`) }));
}

function syncTimerFormat() {
  const format = timerFormat();
  document.querySelectorAll("[data-timer-format]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.timerFormat === format)));
}

// Nombre de chiffres du cadran en secondes seules : toujours trois (« 120 », « 600 »), quelle que
// soit la durée. Le cadran garde la même largeur ; en nixie, le tube inutile reste éteint (« 60 »).
function secondsWidth() {
  return 3;
}

// Chiffres affichés par les cadrans à flaps et nixie : minutes et secondes sur deux chiffres
// (« 01 30 »), ou un seul groupe en secondes seules, sans zéro devant (« 90 », « 120 »).
function clockDigits(ms) {
  const total = Math.ceil(ms / 1000);
  if (timerFormat() === "sec") return [String(total)];
  return [String(Math.floor(total / 60)).padStart(2, "0"), String(total % 60).padStart(2, "0")];
}

// Horloge à flaps : une plaquette par paire de chiffres (minutes, secondes), comme sur les réveils
// des années 80 ; en secondes seules, une plaquette par chiffre (« 1 », « 2 », « 0 »), comme sur les
// compteurs à palettes. Chaque plaquette a une moitié haute et une moitié basse ; au changement, le volet
// haut de l'ancienne valeur bascule vers le bas et découvre la nouvelle.
function flipCardHtml(v) {
  return `<span class="flip-card" data-v="${v}">
    <span class="flip-half flip-top"><span>${v}</span></span>
    <span class="flip-half flip-bottom"><span>${v}</span></span>
    <span class="flip-half flip-top flip-leaf-out"><span>${v}</span></span>
    <span class="flip-half flip-bottom flip-leaf-in"><span>${v}</span></span>
  </span>`;
}

function nixieTubeHtml(d) {
  return `<span class="nixie-tube"><span class="nixie-ghost">8</span><span class="nixie-digit">${d}</span></span>`;
}

// Disposition du cadran : style, affichage et, en secondes seules, nombre de chiffres. Le cadran est
// redessiné quand elle change (réglage).
function timerLayout(style) {
  if (style === "classic") return style;
  return timerFormat() === "sec" ? `${style}-sec${secondsWidth()}` : style;
}

function buildTimerFace(face, style, ms) {
  face.dataset.style = timerLayout(style);
  if (style === "classic") {
    face.textContent = formatSeconds(ms);
    return;
  }
  let dial;
  if (timerFormat() === "sec") {
    // Une plaquette ou un tube par chiffre ; les chiffres en trop (« 60 ») restent vides ou éteints.
    const chars = [...clockDigits(ms)[0].padStart(secondsWidth(), " ")];
    dial =
      style === "flip"
        ? `<span class="flip-clock flip-clock--digits">${chars.map(flipCardHtml).join("")}</span>`
        : `<span class="nixie">${chars.map(nixieTubeHtml).join("")}</span>`;
  } else {
    const [min, sec] = clockDigits(ms);
    dial =
      style === "flip"
        ? `<span class="flip-clock">${flipCardHtml(min)}${flipCardHtml(sec)}</span>`
        : `<span class="nixie">${[...min].map(nixieTubeHtml).join("")}<span class="nixie-sep"><i></i><i></i></span>${[...sec].map(nixieTubeHtml).join("")}</span>`;
  }
  face.innerHTML = `<span class="visually-hidden timer-text">${formatSeconds(ms)}</span><span class="timer-dial" aria-hidden="true">${dial}</span>`;
}

function updateFlipCard(card, v) {
  const old = card.dataset.v;
  if (old === v) return;
  card.dataset.v = v;
  const [top, bottom, leafOut, leafIn] = card.querySelectorAll(".flip-half > span");
  if (!motionAllowed()) {
    for (const el of [top, bottom, leafOut, leafIn]) el.textContent = v;
    return;
  }
  // Pendant la bascule : en haut la nouvelle valeur (sous le volet qui tombe), en bas l'ancienne
  // (recouverte par le volet qui arrive).
  top.textContent = v;
  bottom.textContent = old;
  leafOut.textContent = old;
  leafIn.textContent = v;
  card.classList.remove("is-flipping");
  void card.offsetWidth; // relance l'animation
  card.classList.add("is-flipping");
  clearTimeout(card.flipDone);
  card.flipDone = setTimeout(() => {
    bottom.textContent = card.dataset.v;
    card.classList.remove("is-flipping");
  }, 600);
}

function paintTimerFace(face, ms) {
  const style = isLowTech() ? "classic" : timerStyle();
  if (face.dataset.style !== timerLayout(style)) buildTimerFace(face, style, ms);
  if (style === "classic") {
    face.textContent = formatSeconds(ms);
    return;
  }
  face.querySelector(".timer-text").textContent = formatSeconds(ms);
  const digits = clockDigits(ms);
  const chars = timerFormat() === "sec" ? [...digits[0].padStart(secondsWidth(), " ")] : null;
  if (style === "flip") {
    face.querySelectorAll(".flip-card").forEach((card, i) => updateFlipCard(card, chars ? chars[i] : digits[i]));
    return;
  }
  const tubes = chars ? chars.join("") : digits.join("");
  [...tubes].forEach((d, i) => {
    const tube = face.querySelectorAll(".nixie-tube")[i];
    const digit = tube.querySelector(".nixie-digit");
    if (digit.textContent === d) return;
    digit.textContent = d;
    // Bref allumage de la cathode (animation CSS, coupée si l'appareil demande moins d'animations).
    tube.classList.remove("is-lit");
    void tube.offsetWidth;
    tube.classList.add("is-lit");
  });
}

function beep() {
  try {
    const ctx = timer.audio;
    if (!ctx) return;
    [0, 0.35, 0.7].forEach((t) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.25, ctx.currentTime + t);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.3);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + t);
      osc.stop(ctx.currentTime + t + 0.3);
    });
  } catch {
    /* pas de son disponible : l'affichage suffit */
  }
  navigator.vibrate?.([300, 150, 300]);
}

// Écran allumé, seulement pendant qu'un minuteur tourne sur l'écran affiché (animateur) : sans cela, un
// téléphone qui se met en veille au bout de 30 s coupe le signal de fin. Libéré dès que le minuteur
// s'arrête, est mis en pause ou quitte l'écran ; les téléphones des joueurs, sans minuteur, n'en
// demandent jamais. Le navigateur le libère aussi de lui-même quand la page est masquée.
const wakeLock = { sentinel: null, pending: false };

function syncWakeLock(want) {
  if (!("wakeLock" in navigator)) return;
  if (want && !wakeLock.sentinel && !wakeLock.pending && document.visibilityState === "visible") {
    wakeLock.pending = true;
    navigator.wakeLock
      .request("screen")
      .then((sentinel) => {
        wakeLock.sentinel = sentinel;
        sentinel.addEventListener("release", () => {
          if (wakeLock.sentinel === sentinel) wakeLock.sentinel = null;
        });
        // Le minuteur a pu s'arrêter pendant la demande.
        if (!(timer.end && document.getElementById("timer"))) syncWakeLock(false);
      })
      .catch(() => {
        /* refusé (batterie faible, navigateur) : le minuteur marche quand même */
      })
      .finally(() => (wakeLock.pending = false));
  } else if (!want && wakeLock.sentinel) {
    const sentinel = wakeLock.sentinel;
    wakeLock.sentinel = null;
    sentinel.release().catch(() => {});
  }
}

function paintTimer() {
  const el = document.getElementById("timer");
  syncWakeLock(Boolean(el && timer.end));
  if (!el) return;
  const left = timerRemaining();
  if (timer.end && left === 0) {
    timer.end = null;
    timer.remaining = 0;
    syncWakeLock(false);
    beep();
    announce(t(`timer.${timer.kind}.announce`));
  }
  const running = Boolean(timer.end);
  const done = left === 0;
  el.classList.toggle("timer--running", running);
  el.classList.toggle("timer--done", done);
  el.classList.toggle("timer--urgent", running && left <= 10000);
  el.classList.toggle("timer--fancy", !isLowTech() && timerStyle() !== "classic");
  paintTimerFace(document.getElementById("timer-face"), left);
  document.getElementById("timer-done-msg").hidden = !done;
  // Bouton à largeur fixe : tous ses libellés sont empilés, seul le libellé utile est visible
  // (les autres, masqués, ne sont pas lus). Le minuteur ne change donc pas de largeur.
  const toggle = document.getElementById("timer-toggle");
  const labels = ["timer.pause", "timer.restart", "timer.resume", `timer.${timer.kind}.start`];
  const on = running ? 0 : done ? 1 : left < timer.duration * 1000 ? 2 : 3;
  if (!toggle.querySelector(".timer-toggle-labels")) toggle.innerHTML = `<span class="timer-toggle-labels">${labels.map((k) => `<span>${t(k)}</span>`).join("")}</span>`;
  toggle.querySelectorAll(".timer-toggle-labels > span").forEach((s, i) => s.classList.toggle("is-on", i === on));
}

function mountTimer(key, kind = "debate") {
  if (timer.key !== key) {
    timer.kind = kind;
    timer.duration = timerDuration(kind);
    resetTimer(key);
  }
  const el = document.getElementById("timer");
  el.addEventListener("click", (e) => {
    if (e.target.closest("#timer-toggle")) {
      // Le contexte audio doit être créé lors d'un geste de l'utilisateur.
      try {
        timer.audio ??= new (window.AudioContext || window.webkitAudioContext)();
        timer.audio.resume?.();
      } catch {
        /* son indisponible */
      }
      if (timer.end) {
        timer.remaining = timerRemaining();
        timer.end = null;
      } else {
        if (timerRemaining() === 0) timer.remaining = timer.duration * 1000;
        timer.end = Date.now() + timer.remaining;
      }
    }
    if (e.target.id === "timer-reset") resetTimer(key);
    paintTimer();
  });
  clearInterval(timer.interval);
  timer.interval = setInterval(paintTimer, isLowTech() ? 1000 : 250);
  paintTimer();
}

// Barre d'espace : lance ou met en pause le minuteur affiché (télécommande de présentation, clavier),
// sauf si le focus est sur un champ ou un bouton (l'espace y garde son rôle) ou si une fenêtre est ouverte.
document.addEventListener("keydown", (e) => {
  if (e.key !== " " || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !modal.hidden) return;
  if (e.target.closest?.("input, textarea, select, button, a, [contenteditable], [role='switch']")) return;
  const toggle = document.getElementById("timer-toggle");
  if (!toggle) return;
  e.preventDefault();
  toggle.click();
});

// --- Écrans -----------------------------------------------------------------------------------

// --- Éventail de l'accueil ------------------------------------------------------------------
// Pure décoration, pour le plaisir : masqué aux technologies d'assistance (aria-hidden) et hors du
// parcours clavier. Au survol une carte se soulève (CSS) ; au clic elle est présentée (redressée,
// agrandie, centrée), sans être retournée. Un second clic, un clic ailleurs ou Échap la remet en place.
let unpresentFan = null;

// Ouverture de l'éventail déjà jouée dans cet onglet (sessionStorage : oubliée à la fermeture de l'onglet).
function fanDealt(set = false) {
  try {
    if (set) sessionStorage.setItem("fanDealt", "1");
    return sessionStorage.getItem("fanDealt") === "1";
  } catch {
    return false; // stockage indisponible : l'animation se joue comme avant
  }
}

function bindFan() {
  const fan = app.querySelector(".fan");
  unpresentFan = null;
  if (!fan) return;
  // L'éventail reste invisible tant que ses images ne sont pas décodées (sinon le texte des dos de
  // cartes apparaît avant les illustrations), puis s'ouvre (animation .fan--deal de css/style.css).
  // Au plus 2 s d'attente : sur un réseau lent ou hors ligne, il s'affiche quand même.
  // L'ouverture ne se joue qu'une fois par onglet : un retour à l'accueil ou un rechargement de la page
  // affiche l'éventail déjà ouvert.
  const reveal = () => {
    if (!fan.classList.contains("fan--loading")) return;
    fan.classList.remove("fan--loading");
    if (motionAllowed() && !fanDealt()) fan.classList.add("fan--deal");
    fanDealt(true);
  };
  Promise.allSettled([...fan.querySelectorAll("img")].map((img) => img.decode())).then(reveal);
  setTimeout(reveal, 2000);
  const present = (card) => {
    fan.querySelectorAll(".fan-card").forEach((c) => c.classList.toggle("fan-card--presented", c === card));
    fan.classList.toggle("is-presenting", Boolean(card));
    // Agrandie, la vignette serait floue : on charge l'image en taille réelle à la première présentation.
    const img = card?.querySelector('img[src$="-mini.webp"]');
    if (img) img.src = img.getAttribute("src").replace("-mini.webp", ".webp");
  };
  fan.addEventListener("click", (e) => {
    const card = e.target.closest(".fan-card");
    if (card) present(card.classList.contains("fan-card--presented") ? null : card);
  });
  unpresentFan = () => {
    if (!fan.isConnected || !fan.classList.contains("is-presenting")) return false;
    present(null);
    return true;
  };
}

document.addEventListener("click", (e) => {
  if (!e.target.closest?.(".fan-card")) unpresentFan?.();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.hidden) unpresentFan?.();
});

// Parties enregistrées sur ce téléphone : animations (de la plus récente à la plus ancienne), puis
// parties rejointes (la dernière ouverte en tête). Le nom de la partie, s'il y en a un, sert de titre.
function savedGamesHtml() {
  const keys = store.keys();
  const hosted = keys
    .map((k) => k.match(/^host:(\w+)$/)?.[1])
    .filter((code) => code && code !== DEMO_CODE && decodeCode(code))
    .map((code) => ({ code, state: hostState(code) }))
    .sort((a, b) => (b.state.updated || 0) - (a.state.updated || 0));
  const last = store.get("lastPlayer", null);
  const joined = keys
    .map((k) => k.match(/^player:(\w+):(\d+)$/))
    .filter((m) => m && m[1] !== DEMO_CODE && decodeCode(m[1]))
    .map(([, code, seat]) => ({ code, seat: Number(seat) }))
    .sort((a, b) => (b.code === last?.code && b.seat === last?.seat) - (a.code === last?.code && a.seat === last?.seat));
  const item = (href, title, fallback, role, detail, code, label, forgetKey) => `
    <li class="resume-item">
      <a href="${href}">
        <strong>${title ? esc(title) : t(fallback)}</strong>
        <small>${title ? `${t(role)} · ` : ""}${detail}</small>
      </a>
      <button class="icon-btn" data-forget="${code}" data-label="${label}" aria-label="${t(forgetKey, { code: esc(prettyCode(code)) })}">${TRASH_ICON}</button>
    </li>`;
  const items = [
    ...hosted.filter(({ state }) => !state.ended).map(({ code, state }) =>
      item(`#/host/${code}`, gameTitle(code), "home.resumeHost", "home.asHost",
        t("home.hostGame", { code: esc(prettyCode(code)), round: state.round, rounds: decodeCode(code).rounds }), code, "host", "home.forgetHost")
    ),
    ...joined.map(({ code, seat }) =>
      item(`#/play/${code}/${seat}`, gameTitle(code), "home.resumePlayer", "home.asPlayer",
        t("home.playerGame", { code: esc(prettyCode(code)), name: esc(knownNames(code)[seat] || t("player.seat", { n: seat })) }), code, "game", "home.forgetGame")
    ),
  ];
  // Animations arrivées à l'écran de fin : listées à part, le lien ouvre les résultats.
  const ended = hosted
    .filter(({ state }) => state.ended)
    .map(({ code }) =>
      item(`#/end/${code}`, gameTitle(code), "home.resumeHost", "home.asHost", t("home.hostGameEnded", { code: esc(prettyCode(code)) }), code, "host", "home.forgetHost")
    );
  const list = (id, title, entries) =>
    entries.length
      ? `<h2 class="section-title" id="${id}">${t(title)}</h2>
        <ul class="resume-list" aria-labelledby="${id}">${entries.join("")}</ul>`
      : "";
  return items.length || ended.length
    ? `<section class="resume">
        ${list("resume-title", "home.resume", items)}
        ${list("ended-title", "home.ended", ended)}
      </section>`
    : "";
}

// Accueil hors low-tech : la couverture du jeu (css/home.css), sur le tapis des écrans du joueur
// (css/hand.css). Le titre et les deux actions d'abord, le reste en liens.
function homeCoverHtml(newsBadge, forget) {
  // Cartes larges sur grand écran : la vignette de 200 px y serait floue.
  const small = !matchMedia("(min-width: 1024px)").matches;
  return `
    <section class="cover">
      <div class="cover-text">
        <h1${t("home.title").length > 30 ? ' class="is-long"' : ""}>${t("home.title")}</h1>
        <p>${t("home.intro")}</p>
        <div class="actions">
          <a class="btn btn--primary" href="#/host">${t("home.create")}</a>
          <a class="btn" href="#/join">${t("home.join")}</a>
        </div>
      </div>
      <div class="fan fan--loading" aria-hidden="true">
        ${RULES.map((r, i) => `<span class="fan-card fan-${i}">${backImg(r, "fan-back", { lazy: false, small })}</span>`).join("")}
      </div>
    </section>

    ${savedGamesHtml()}

    <div class="cover-foot">
      <nav class="cover-links" aria-label="${t("home.discover")}">
        <a href="#/demo">${t("demo.tile")}</a>
        <a href="#/rules">${t("help.title")}</a>
        <a href="#/cards">${t("cards.title")}</a>
        <a href="#/nouveautes">${t("news.title")}${newsBadge}</a>
        <button type="button" class="link-btn" id="install-tile" ${canInstall() ? "" : "hidden"}>${t("install.title")}</button>
      </nav>
      ${languagePicker()}
      <p class="home-rescue">${t("home.rescue")} <a href="#/reprendre">${t("home.rescueLink")}</a></p>
      ${forget}
    </div>`;
}

function homeLowTechHtml(newsBadge, forget) {
  return `
    <section class="hero">
      <p class="lt-logo" aria-hidden="true">UNDER←COVER</p>
      <h1>${t("home.title")}</h1>
      <p>${t("home.intro")}</p>
    </section>
    <div class="actions">
      <a class="btn btn--primary" href="#/host">${t("home.create")}</a>
      <a class="btn" href="#/join">${t("home.join")}</a>
    </div>

    ${savedGamesHtml()}

    <nav class="tiles" aria-label="${t("home.discover")}">
      <a class="tile tile--demo" href="#/demo">
        ${tileIcon("compass", "demo")}
        <span><strong>${t("demo.tile")}</strong><small>${t("demo.tileHint")}</small></span>
      </a>
      <a class="tile" href="#/rules">
        ${tileIcon("book", "rules")}
        <span><strong>${t("help.title")}</strong><small>${t("home.rulesTile")}</small></span>
      </a>
      <a class="tile" href="#/cards">
        ${tileIcon("cards", "cards")}
        <span><strong>${t("cards.title")}</strong><small>${t("home.cardsTile", { n: countCards("ext") })}</small></span>
      </a>
      <a class="tile" href="#/nouveautes">
        ${tileIcon("sparkle", "news")}
        <span><strong>${t("news.title")}${newsBadge}</strong><small>${t("home.newsTile", { date: formatDate(LATEST_CHANGE) })}</small></span>
      </a>
      <button type="button" class="tile tile--button" id="install-tile" ${canInstall() ? "" : "hidden"}>
        ${tileIcon("install", "install")}
        <span><strong>${t("install.title")}</strong><small>${t("install.tile")}</small></span>
      </button>
      <a class="tile" href="#/lowtech">
        ${tileIcon("leaf", "lowtech")}
        <span><strong>${t("lowtech.title")}</strong><small>${t("home.lowtechTile")}</small></span>
      </a>
    </nav>

    <p class="center-small home-rescue">${t("home.rescue")} <a href="#/reprendre">${t("home.rescueLink")}</a></p>

    ${languagePicker()}
    ${forget}`;
}

function viewHome() {
  const newsBadge = store.get("seenChangelog", "") < LATEST_CHANGE ? ` <span class="badge-new">${t("news.badge")}</span>` : "";
  const forget = hasSavedData()
    ? `<p class="center-small"><button class="link-btn" id="forget-all">${t("home.forgetAll")}</button></p>`
    : "";
  const fresh = !isLowTech();
  if (fresh) setHand(0);
  document.documentElement.toggleAttribute("data-home", fresh);
  app.innerHTML = fresh ? homeCoverHtml(newsBadge, forget) : homeLowTechHtml(newsBadge, forget);

  bindForgetButtons();
  document.getElementById("install-tile").addEventListener("click", installApp);
  document.getElementById("forget-all")?.addEventListener("click", () =>
    confirmModal(
      t("home.forgetAllConfirm"),
      t("home.forgetAllOk"),
      () => {
        forgetAllGames();
        refreshSavedGames("home.forgottenAll");
      },
      true
    )
  );
  bindFan();
  bindLanguagePicker();
}

// Pictogrammes de l'interface (trait de 2, 24 × 24, couleur du texte) : remplacent les emojis, dont
// l'aspect change d'un appareil à l'autre. Décoratifs (aria-hidden) et masqués en low-tech.
const UI_ICONS = {
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.2 9.5"/>',
  clock: '<circle cx="12" cy="13" r="8"/><path d="M12 8.5V13l3 2M4.5 4 2 6.5M19.5 4 22 6.5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
  book: '<path d="M3 5.5c3-1.6 6-1.6 9 0v14c-3-1.6-6-1.6-9 0z"/><path d="M21 5.5c-3-1.6-6-1.6-9 0v14c3-1.6 6-1.6 9 0z"/>',
  cards: '<rect x="3.5" y="7" width="10.5" height="14" rx="2"/><path d="M9 4.2 10.4 3.6a2 2 0 0 1 1.6 0l7.6 3.2a2 2 0 0 1 1 2.6L17 18"/>',
  sparkle: '<path d="M11 3.5 12.9 9 18.5 11 12.9 13 11 18.5 9.1 13 3.5 11 9.1 9z"/><path d="M18.5 15.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z"/>',
  install: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3M10.5 18.5h3"/>',
  leaf: '<path d="M5 19C5 10 11 5 20 5c0 9-5 14.5-14 14.5"/><path d="M5 19c3-4 6-6.5 9.5-8.5"/>',
  mic: '<rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  phone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18h2"/>',
  tap: '<path d="M9.5 12V5a1.5 1.5 0 0 1 3 0v6"/><path d="M12.5 10.5a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.9-2.6L4.3 15.5a1.5 1.5 0 0 1 2.4-1.8l2.8 2.8"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z"/>',
  trophy: '<path d="M8 3.5h8V9a4 4 0 0 1-8 0z"/><path d="M8 5.5H5a3 3 0 0 0 3 4.5M16 5.5h3a3 3 0 0 1-3 4.5M12 13v4M8.5 20.5h7M10 17h4v3.5h-4z"/>',
  shuffle: '<path d="M3 7h3.5c3 0 4.5 1.5 6 5s3 5 6 5H21M3 17h3.5c1.6 0 2.7-.4 3.6-1.3M13.9 8.3C14.8 7.4 15.9 7 17.5 7H21"/><path d="m18 4 3 3-3 3M18 14l3 3-3 3"/>',
  mask: '<path d="M2.5 11c1.2-3.5 5.5-4.5 9.5-2.3 4-2.2 8.3-1.2 9.5 2.3.3 3.6-3.4 6-6.6 3.8-1.6-1.1-4.2-1.1-5.8 0-3.2 2.2-6.9-.2-6.6-3.8z"/><path d="M6.5 11.5h2.5M15 11.5h2.5"/>',
};
const uiIcon = (name, cls = "ui-icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI_ICONS[name]}</svg>`;
// Pictogramme d'une tuile de l'accueil : trait blanc sur une pastille de couleur.
const tileIcon = (name, color) => `<span class="tile-icon tile-icon--${color}" aria-hidden="true">${uiIcon(name)}</span>`;

const TRASH_ICON = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>`;

// Pictogrammes de l'aide (décoratifs, masqués en low-tech) : trait blanc sur la pastille colorée.
const HELP_ICONS = {
  join: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v7h-7"/>',
  read: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  debate: '<path d="M4 5h11v8H8l-4 3z"/><path d="M15 9h5v8l-3-2h-6v-2"/>',
  designate: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  debrief: '<path d="M12 3a7 7 0 0 0-4 12.7V19h8v-3.3A7 7 0 0 0 12 3zM10 22h4"/>',
};
const helpIcon = (name) =>
  `<span class="help-pic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${HELP_ICONS[name]}</svg></span>`;

// Écran « Comment jouer ? » : l'objectif en tête, la partie en 4 étapes, un bloc isolé pour préparer
// l'atelier, puis les modes de jeu, les points et le débrief. Sommaire : pastilles sur mobile, colonne
// collante sur grand écran (lien actif selon la section visible).
function viewRules() {
  // Typographie française : t() pose déjà les espaces insécables avant « : ; ! ? ».
  const ht = t;
  const players = { min: MIN_PLAYERS, max: MAX_PLAYERS };
  const steps = [
    { icon: "join", rule: 1, who: "help.whoAll" },
    { icon: "read", rule: 4, who: "help.whoAll" },
    { icon: "debate", rule: 6, who: "help.whoTeam" },
    { icon: "designate", rule: 0, who: "help.whoHost" },
  ];
  const sections = [
    ["help-goal", "help.tocGoal"],
    ["help-steps", "help.stepsTitle"],
    ["help-prep", "help.prepTitle"],
    ["help-modes", "help.modesTitle"],
    ["help-points", "help.pointsTitle"],
    ["help-debrief", "help.debriefTitle"],
  ];
  const tocLinks = (cls) => sections.map(([id, key]) => `<a class="${cls}" href="#${id}" data-goto="${id}">${ht(key)}</a>`).join("");
  app.innerHTML = `
    <div class="help">
      <section class="help-hero" id="help-goal" aria-labelledby="help-title">
        <div>
          <p class="help-kicker">${ht("help.title")}</p>
          <h1 id="help-title">${ht("help.goalTitle")}</h1>
          <p class="help-goal">${ht("help.goalText")}</p>
        </div>
        <div>
          <h2 class="visually-hidden">${ht("help.learnTitle")}</h2>
          <ol class="help-learn">
            <li><span>${ht("help.learn1")}</span></li>
            <li><span>${ht("help.learn2")}</span></li>
            <li><span>${ht("help.learn3")}</span></li>
          </ol>
          <ul class="help-facts">
            <li>${ht("help.factPlayers", players)}</li>
            <li>${ht("help.factRound")}</li>
            <li>${ht("help.factPhone")}</li>
          </ul>
        </div>
      </section>

      <nav class="help-chips" aria-label="${ht("help.toc")}">${tocLinks("help-chip")}</nav>

      <div class="help-layout">
        <nav class="help-toc" aria-label="${ht("help.toc")}">
          <p class="help-toc-title" aria-hidden="true">${ht("help.toc")}</p>
          ${tocLinks("help-toc-link")}
        </nav>

        <div class="help-main">
          <section id="help-steps" aria-labelledby="help-steps-title">
            <h2 class="help-h2" id="help-steps-title" tabindex="-1">${ht("help.stepsTitle")}</h2>
            <p class="help-lead">${ht("help.stepsLead")}</p>
            <ol class="help-steps">
              ${steps
                .map(
                  (step, i) => `
              <li class="help-step help-step--${step.rule ? `r${step.rule}` : "alert"}">
                ${helpIcon(step.icon)}
                <div>
                  <h3><small>${ht("help.step", { n: i + 1 })}</small>${ht(`help.step${i + 1}Title`)}</h3>
                  <p>${ht(`help.step${i + 1}Text`)}</p>
                  <span class="help-who">${ht(step.who)}</span>
                </div>
              </li>`
                )
                .join("")}
            </ol>
          </section>

          <section class="help-prep" id="help-prep" aria-labelledby="help-prep-title">
            <div class="help-prep-head">
              <p class="help-tag">${ht("help.prepTag")}</p>
              <h2 class="help-h2" id="help-prep-title" tabindex="-1">${ht("help.prepTitle")}</h2>
              <ul class="help-needs">
                <li><strong>${ht("help.needPlayersValue", players)}</strong>${ht("help.needPlayers")}</li>
                <li><strong>${ht("help.needScreenValue")}</strong>${ht("help.needScreen")}</li>
                <li><strong>${ht("help.needTimeValue")}</strong>${ht("help.needTime")}</li>
                <li><strong>${ht("help.needAccountValue")}</strong>${ht("help.needAccount")}</li>
              </ul>
            </div>
            <ol class="help-check">
              ${[1, 2, 3, 4].map((n) => `<li><strong>${ht(`help.prep${n}Title`)}</strong><span>${ht(`help.prep${n}`)}</span></li>`).join("")}
            </ol>
            <p class="help-cta"><a class="btn btn--primary" href="#/host">${ht("help.prepCta")}</a></p>
          </section>

          <section id="help-modes" aria-labelledby="help-modes-title">
            <h2 class="help-h2" id="help-modes-title" tabindex="-1">${ht("help.modesTitle")}</h2>
            <p class="help-lead">${ht("help.modesLead")}</p>
            <div class="help-modes">
              <article class="help-mode help-mode--coop">
                <header><h3>${ht("help.coopTitle")} <span class="help-badge">${ht("help.recommended")}</span></h3><p>${ht("help.coopSub")}</p></header>
                <ul>${[1, 2, 3, 4].map((n) => `<li>${ht(`help.coop${n}`)}</li>`).join("")}</ul>
              </article>
              <article class="help-mode help-mode--compet">
                <header><h3>${ht("help.competTitle")}</h3><p>${ht("help.competSub", { n: MIN_COMPET_PLAYERS })}</p></header>
                <ul>${[1, 2, 3, 4].map((n) => `<li>${ht(`help.compet${n}`)}</li>`).join("")}</ul>
              </article>
            </div>
          </section>

          <div class="help-bottom">
            <section id="help-points" aria-labelledby="help-points-title">
              <h2 class="help-h2" id="help-points-title" tabindex="-1">${ht("help.pointsTitle")}</h2>
              <p class="help-lead">${ht("help.pointsLead")}</p>
              <ul class="help-points">
                ${[
                  [3, "help.vote1"],
                  [2, "help.vote2"],
                  [1, "help.vote3"],
                  [0, "help.voteLater"],
                ]
                  .map(([points, key]) => `<li><strong>${points}</strong><span>${ht(key)}</span></li>`)
                  .join("")}
              </ul>
              <p class="help-note">${ht("help.competScore")}</p>
              <details class="help-more"><summary>${ht("help.endTitle")}</summary><p>${ht("help.endText")}</p></details>
            </section>
            <section id="help-debrief" aria-labelledby="help-debrief-title">
              <h2 class="help-h2" id="help-debrief-title" tabindex="-1">${ht("help.debriefTitle")}</h2>
              <div class="help-debrief">${helpIcon("debrief")}<p>${ht("help.debriefText")}</p></div>
              <details class="help-more"><summary>${ht("help.rotationTitle")}</summary><p>${ht("help.rotationText")}</p></details>
            </section>
          </div>

          <p class="help-close"><button class="btn" id="back">${ht("help.close")}</button></p>
        </div>
      </div>
    </div>`;

  document.getElementById("back").onclick = closeHelp;
  // Liens du sommaire : défilement vers la section, sans passer par le routeur (fragment #/…).
  app.querySelectorAll("[data-goto]").forEach((link) =>
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const section = document.getElementById(link.dataset.goto);
      section.scrollIntoView({ behavior: motionAllowed() ? "smooth" : "auto", block: "start" });
      (section.querySelector("[tabindex='-1']") || section.querySelector("h1"))?.focus({ preventScroll: true });
    })
  );
  // Sommaire de grand écran : le lien de la section visible est mis en évidence.
  const tocLinks2 = [...app.querySelectorAll(".help-toc-link")];
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!visible) return;
      tocLinks2.forEach((a) => a.toggleAttribute("aria-current", a.dataset.goto === visible.target.id));
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );
  sections.forEach(([id]) => observer.observe(document.getElementById(id)));
}

// --- Notes de version ---------------------------------------------------------------------------

// Notes de version regroupées par date de mise en ligne (une rubrique par jour, la plus récente en tête).
function changelogByDate() {
  const days = [];
  for (const release of CHANGELOG) {
    if (days.at(-1)?.date === release.date) days.at(-1).releases.push(release);
    else days.push({ date: release.date, releases: [release] });
  }
  return days;
}

function viewChangelog() {
  // Une fois la page vue, l'accueil ne signale plus « Nouveau » jusqu'à la prochaine mise à jour.
  store.set("seenChangelog", LATEST_CHANGE);
  app.innerHTML = `
    <section class="prose">
      <h1>${t("news.title")}</h1>
      <p>${t("news.intro")}</p>
      ${changelogByDate()
        .map(
          ({ date, releases }) => `
        <h2>${formatDate(date)}</h2>
        <ul>${releases
          .map((release) => {
            // Texte dans la langue active s'il existe (release.en…), sinon en français. Le sujet de la
            // note introduit son premier point.
            const { title, items } = release[lang] || release;
            return items
              .map((raw, i) => {
                const item = typo(esc(raw));
                return `<li>${i === 0 ? t("news.item", { title: typo(esc(title)), text: item }) : item}</li>`;
              })
              .join("");
          })
          .join("")}</ul>`
        )
        .join("")}
      <p><a class="btn" href="#/">${t("common.backHome")}</a></p>
    </section>`;
}

// Aide (« ? » de l'en-tête) : un second appui la referme et ramène à l'écran d'où on l'a ouverte.
let helpFromApp = false;

function closeHelp() {
  if (helpFromApp) history.back();
  else go("#/");
}

function syncHelpButton() {
  const help = document.querySelector(".topbar-help");
  const open = app.dataset.view === "rules";
  help.classList.toggle("topbar-help--open", open);
  help.setAttribute("aria-label", t(open ? "help.close" : "help.title"));
  help.title = t(open ? "help.close" : "help.title");
}

document.addEventListener("click", (e) => {
  if (e.target.closest?.(".topbar-help") && app.dataset.view === "rules") {
    e.preventDefault();
    closeHelp();
  }
});

// Mesures faites sur cette application (Chrome, profil iPhone 13, fichiers compressés comme sur GitHub Pages).
const WEIGHT_TABLE = [
  ["lowtech.rowJoin", 292, 137, 52],
  ["lowtech.rowHost", 292, 116, 60],
  ["lowtech.rowCards", 262, 277, 52],
];

function viewLowTech() {
  app.innerHTML = `
    <section class="prose">
      ${t("lowtech.html", {
        rows: WEIGHT_TABLE.map(
          ([label, before, normal, low]) =>
            `<tr><th scope="row">${t(label)}</th><td>${t("unit.ko", { n: before })}</td><td>${t("unit.ko", { n: normal })}</td><td><strong>${t("unit.ko", { n: low })}</strong></td></tr>`
        ).join(""),
        size: formatKo(transferredBytes()),
      })}
      <p><button class="btn" id="back">${t("common.back")}</button></p>
    </section>`;
  document.getElementById("back").onclick = () => (history.length > 1 ? history.back() : go("#/"));
}

// Nombre de cartes d'un jeu (« base » ou « ext » : jeu de base et extension).
function countCards(deck, edition = "classique") {
  return rulesOf(edition).reduce((n, r) => {
    const pool = rulePool(r, deck);
    return n + pool.civilians.length + pool.undercovers.length;
  }, 0);
}

function viewCards(edition) {
  if (!EDITION_IDS.includes(edition)) edition = "classique";
  applyEdition(edition);
  const rules = rulesOf(edition);
  const opened = new Set(store.get("cardsOpen", []));
  app.innerHTML = `
    <section class="catalog">
      <h1>${t("cards.title")}</h1>
      <div class="chips" role="group" aria-label="${t("setup.edition")}">
        ${EDITION_IDS.map((id) => `<a class="chip" href="#/cards/${id}" aria-current="${id === edition}">${esc(t(`edition.${id}`))}</a>`).join("")}
      </div>
      <div class="catalog-actions">
        <button type="button" class="btn btn--small" id="toggle-all"></button>
        <button type="button" class="btn btn--small" id="export-xlsx" aria-describedby="export-xlsx-hint">${t("cards.export")}</button>
      </div>
      <p class="hint" id="export-xlsx-hint">${t("cards.exportHint")}</p>
      ${rules.map((r) => {
        const { civilians, undercovers } = r;
        return `
        <section class="rule-section" data-rule="${r.id}">
          <h2 class="rule-head">
            <button type="button" class="rule-toggle" aria-expanded="${opened.has(r.id)}" aria-controls="rule-panel-${r.id}">
              ${backImg(r, "back back--thumb", { small: true })}
              <span class="rule-section-title">
                <span class="rule-title">${t("rule.n", { id: r.id })}<span class="rule-sep"> · </span><span class="rule-name">${esc(ruleText(r, "theme"))}</span></span>
                <small>${t("cards.civilianCount", { n: civilians.length })} · ${t("cards.undercoverCount", { n: undercovers.length })}</small>
              </span>
            </button>
          </h2>
          <div class="rule-panel" id="rule-panel-${r.id}" ${opened.has(r.id) ? "" : "hidden"}>
          <p class="rule-summary">${esc(ruleText(r, "summary"))}</p>
          <h3 class="cards-sub">${t("cards.civilians")}</h3>
          <div class="grid">
            ${
              // Dos illustré posé sur un fond de sa couleur, à la taille exacte d'une carte : l'image garde
              // ses proportions, centrée (voir .back-plate dans css/style.css).
              isLowTech() ? backImg(r, "back back--grid") : `<div class="back-plate back--r${r.id}">${backImg(r, "back back--grid")}</div>`
            }
            ${civilians.map((c) => cardHtml({ ruleId: r.id, card: c })).join("")}
          </div>
          <h3 class="cards-sub">${t("cards.undercovers")}</h3>
          <div class="grid">
            ${undercovers
              .map(
                (u) => `<div class="uc-pair">
                  ${cardHtml({ ruleId: r.id, card: u, kind: "undercover", coop: true })}
                  <p class="why"><strong>${t("card.why")}</strong> ${esc(cardText(u, "why"))}</p>
                </div>`
              )
              .join("")}
          </div>
          </div>
        </section>`;
      }).join("")}
      <p><a class="btn" href="#/">${t("common.back")}</a></p>
    </section>`;

  const toggles = [...app.querySelectorAll(".rule-toggle")];
  const isOpen = (t) => t.getAttribute("aria-expanded") === "true";
  const setOpen = (t, open) => {
    const panel = document.getElementById(t.getAttribute("aria-controls"));
    if (open && panel.hidden && motionAllowed()) {
      // Cascade rapide : chaque carte arrive 20 ms après la précédente (plafonnée à 20 cartes).
      panel.querySelectorAll(".grid").forEach((grid) => [...grid.children].forEach((el, i) => el.style.setProperty("--i", Math.min(i, 20))));
      panel.classList.add("panel-enter");
      setTimeout(() => panel.classList.remove("panel-enter"), 1000);
    }
    t.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
  };
  // Bandeau des éditions qui défile sur téléphone : l'édition affichée reste visible.
  const current = app.querySelector('.catalog > .chips [aria-current="true"]');
  if (current) current.parentElement.scrollLeft = current.offsetLeft - current.parentElement.offsetLeft - 16;
  const toggleAll = document.getElementById("toggle-all");
  const syncToggleAll = () => {
    toggleAll.textContent = t(toggles.every(isOpen) ? "cards.collapseAll" : "cards.expandAll");
    store.set("cardsOpen", toggles.filter(isOpen).map((t) => Number(t.closest(".rule-section").dataset.rule)));
  };
  toggleAll.onclick = () => {
    const open = !toggles.every(isOpen);
    toggles.forEach((t) => setOpen(t, open));
    syncToggleAll();
  };
  toggles.forEach((t) =>
    t.addEventListener("click", () => {
      setOpen(t, !isOpen(t));
      syncToggleAll();
    })
  );
  syncToggleAll();

  // Export Excel : le module n'est chargé qu'au clic ; le fichier est créé sur l'appareil, sans réseau.
  document.getElementById("export-xlsx").onclick = async (e) => {
    const button = e.currentTarget;
    button.disabled = true;
    try {
      const { buildXlsx, cardsWorkbook } = await import("./xlsx.js");
      // Le classeur reste en français (langue de référence), avec les traductions en colonnes.
      const workbook = cardsWorkbook(rules, await cardTranslations(), fr[`edition.${edition}`]);
      const blob = new Blob([buildXlsx(workbook)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `cartes-undercover-ia-responsable${edition === "classique" ? "" : `-${edition}`}.xlsx`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      announce(t("cards.exported"));
    } finally {
      button.disabled = false;
    }
  };

  equalizeCards();
}

// Catalogue : toutes les cartes (et les dos) prennent la hauteur de la carte la plus haute, c'est-à-dire
// celle dont le texte est le plus long. Recalculé quand la largeur ou la taille du texte change.
let equalizeFrame = 0;
function equalizeCards() {
  if (app.dataset.view !== "cards") return window.removeEventListener("resize", onCatalogResize);
  app.style.removeProperty("--card-h");
  // Les sections repliées ne sont pas mises en page : on les ouvre le temps de la mesure, sans rendu
  // intermédiaire (tout se passe dans la même tâche).
  const closed = [...app.querySelectorAll(".rule-panel[hidden]")];
  closed.forEach((panel) => (panel.hidden = false));
  const cards = [...app.querySelectorAll(".grid .card")];
  const heights = cards.map((card) => card.getBoundingClientRect().height);
  if (heights.length) {
    // Même hauteur de carte dans toutes les éditions : celle de la plus haute carte, toutes éditions
    // confondues (même langue, même largeur), pour que le catalogue ne change pas d'aspect d'une
    // édition à l'autre.
    const others = otherEditionsCardHeight(cards[0].getBoundingClientRect().width);
    app.style.setProperty("--card-h", `${Math.ceil(Math.max(...heights, others))}px`);
  }
  closed.forEach((panel) => (panel.hidden = true));
  window.addEventListener("resize", onCatalogResize);
}

// Hauteur de la plus haute carte des autres éditions que celle affichée, à la largeur donnée et dans
// la langue affichée : leurs cartes (texte et en-tête de règle comptent tous deux) sont mises en page
// hors écran, puis retirées.
function otherEditionsCardHeight(width) {
  const shown = document.documentElement.dataset.edition || "classique";
  const candidates = EDITION_IDS.filter((id) => id !== shown).flatMap((id) => rulesOf(id)).flatMap((rule) => [
    ...rule.civilians.map((card) => ({ rule, card, kind: "civilian" })),
    ...rule.undercovers.map((card) => ({ rule, card, kind: "undercover" })),
  ]);
  const probe = document.createElement("div");
  probe.className = "grid card-probe";
  probe.setAttribute("aria-hidden", "true");
  probe.style.gridTemplateColumns = `${width}px`;
  probe.innerHTML = candidates.map(({ rule, card, kind }) => cardHtml({ ruleId: rule.id, card, kind })).join("");
  app.append(probe);
  const height = Math.max(0, ...[...probe.children].map((card) => card.getBoundingClientRect().height));
  probe.remove();
  return height;
}

function onCatalogResize() {
  cancelAnimationFrame(equalizeFrame);
  equalizeFrame = requestAnimationFrame(equalizeCards);
}

// Durée d'atelier, en gros : aux premiers essais, une équipe qui découvre le jeu fait 3 à 4 manches en
// une heure (lecture des cartes, débrief de chaque manche et débrief final compris), soit ~15 min par manche.
function workshopDuration(rounds) {
  const minutes = Math.max(30, rounds * 15);
  const [h, m] = [Math.floor(minutes / 60), minutes % 60];
  return !h ? t("unit.minutes", { n: m }) : m ? t("unit.hoursMinutes", { h, m }) : t("unit.hours", { h });
}

function viewHostSetup() {
  const prefs = {
    players: 5,
    undercovers: 1,
    rules: RULES.map((r) => r.id),
    ordered: false,
    rounds: 5,
    mode: "coop",
    edition: "classique",
    setup: "simple",
    names: {},
    size: "small",
    teamTheme: "colors",
    ...store.get("hostPrefs", {}),
  };
  if (!TEAM_THEMES.includes(prefs.teamTheme)) prefs.teamTheme = "colors";
  if (prefs.edition !== MIX && !EDITION_IDS.includes(prefs.edition)) prefs.edition = "classique";
  // Mode Mélange : éditions cochées (toutes par défaut) ; « Une édition » retrouve la dernière choisie.
  const mixPicked = (prefs.editions || EDITION_IDS).filter((id) => EDITION_IDS.includes(id));
  const single = prefs.edition === MIX ? (EDITION_IDS.includes(prefs.single) ? prefs.single : "classique") : prefs.edition;
  // Réglages enregistrés avec une ancienne limite (jusqu'à 18 joueurs) : ramenés à la limite actuelle.
  prefs.players = Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, Number(prefs.players) || MIN_PLAYERS));
  // Les prénoms de la partie précédente ne sont pas repris d'office : une nouvelle équipe
  // risquerait de jouer sous les prénoms de la précédente. Un bouton permet de les reprendre.
  const lastNames = Object.keys(prefs.names)
    .sort((a, b) => a - b)
    .map((seat) => cleanName(prefs.names[seat]))
    .filter(Boolean);
  // Hors low-tech, « Préparez la table » (css/setup.css) : le nécessaire d'abord, les règles d'or en cartes.
  const fresh = !isLowTech();
  document.documentElement.toggleAttribute("data-setup", fresh);
  const part = {
    title: `
        <label class="fs-title" for="game-title"><span>${t("setup.gameTitle")}</span>
          <input id="game-title" name="title" class="name" maxlength="${MAX_TITLE_LENGTH}" autocomplete="off" placeholder="${t("setup.gameTitlePlaceholder")}" aria-describedby="game-title-hint">
          <small class="hint" id="game-title-hint">${t("setup.gameTitleHint")}</small>
        </label>`,
    size: `
        <fieldset class="fs-size">
          <legend>${t("setup.size")}</legend>
          ${["small", "large"]
            .map(
              (id) => `
          <label class="radio mode-pick"><input type="radio" name="size" value="${id}" ${(prefs.size === "large") === (id === "large") ? "checked" : ""}>
            <span><strong>${t(`setup.size${id === "large" ? "Large" : "Small"}`)}</strong><br><small>${t(`setup.size${id === "large" ? "Large" : "Small"}${fresh ? "Short" : "Hint"}`)}</small></span></label>`
            )
            .join("")}
        </fieldset>`,
    setup: `
        <fieldset class="fs-setup">
          <legend>${t("setup.setup")}</legend>
          ${["simple", "advanced"]
            .map(
              (id) => `
          <label class="radio mode-pick"><input type="radio" name="setup" value="${id}" ${prefs.setup === id ? "checked" : ""}>
            <span><strong>${t(`setup.${id}`)}</strong><br><small>${t(`setup.${id}Hint`)}</small></span></label>`
            )
            .join("")}
        </fieldset>`,
    edition: `
        <fieldset class="fs-edition" data-mix="${prefs.edition === MIX}">
          <legend>${t("setup.edition")}</legend>
          <div class="edition-switch">
            <label><input type="radio" name="editionMode" value="one" ${prefs.edition !== MIX ? "checked" : ""}><span>${t("setup.editionOne")}</span></label>
            <label><input type="radio" name="editionMode" value="mix" ${prefs.edition === MIX ? "checked" : ""}><span>${uiIcon("shuffle")}${t("setup.editionMix")}</span></label>
          </div>
          <p class="check-count edition-count"><span id="edition-count" aria-live="polite"></span>
            <button type="button" class="link-btn" id="edition-toggle-all"></button></p>
          <div class="edition-grid edition-grid--one" role="radiogroup" aria-label="${t("setup.editionOne")}">
            ${EDITION_IDS.map(
              (id) => `
            <label class="edition-tile" data-tile-edition="${id}"><input type="radio" name="edition" value="${id}" ${single === id ? "checked" : ""}>
              <span class="edition-dot" aria-hidden="true"></span><span>${esc(t(`edition.${id}`))}</span></label>`
            ).join("")}
          </div>
          <div class="edition-grid edition-grid--mix" role="group" aria-label="${t("setup.editionMix")}">
            ${EDITION_IDS.map(
              (id) => `
            <label class="edition-tile" data-tile-edition="${id}"><input type="checkbox" name="editions" value="${id}" ${mixPicked.includes(id) ? "checked" : ""}>
              <span class="edition-dot" aria-hidden="true"></span><span>${esc(t(`edition.${id}`))}</span></label>`
            ).join("")}
          </div>
          <p class="hint" id="edition-hint"></p>
        </fieldset>`,
    mode: `
        <fieldset class="fs-mode">
          <legend>${t("setup.mode")}</legend>
          <label class="radio mode-pick"><input type="radio" name="mode" value="coop" ${prefs.mode !== "compet" ? "checked" : ""}>
            <span>${t("setup.coop")}<br><small>${t(fresh ? "setup.coopShort" : "setup.coopHint")}</small></span></label>
          <label class="radio mode-pick"><input type="radio" name="mode" value="compet" ${prefs.mode === "compet" ? "checked" : ""}>
            <span>${t("setup.compet")}<br><small>${t(fresh ? "setup.competShort" : "setup.competHint", { n: MIN_COMPET_PLAYERS })}</small></span></label>
        </fieldset>`,
    players: `
        <fieldset class="fs-players">
          <legend id="players-legend">${t("setup.players")}</legend>
          <div class="stepper" data-target="players">
            <button type="button" data-step="-1" id="players-less" aria-label="${t("setup.playersLess")}">−</button>
            <input id="players" name="players" type="number" inputmode="numeric" min="${MIN_PLAYERS}" max="${MAX_PLAYERS}" value="${prefs.players}" aria-label="${t("setup.playersCount")}" aria-describedby="players-hint">
            <button type="button" data-step="1" id="players-more" aria-label="${t("setup.playersMore")}">+</button>
          </div>
          <p class="hint" id="players-hint">${t("setup.playersHint")}</p>
          <div class="team-themes" id="team-themes" role="radiogroup" aria-label="${t("setup.teamTheme")}">
            ${TEAM_THEMES.map(
              (id) => `<label class="team-theme"><input type="radio" name="teamTheme" value="${id}" ${prefs.teamTheme === id ? "checked" : ""}><span>${t(`teams.${id}`)}</span></label>`
            ).join("")}
          </div>
          <ol class="name-list" id="name-list"></ol>
          ${
            lastNames.length
              ? `<div class="reuse-names" id="reuse-names">
                  <button type="button" class="btn btn--small" id="reuse-names-btn" aria-describedby="reuse-names-list">${t("setup.reuseNames")}</button>
                  <p class="small" id="reuse-names-list">${esc(lastNames.join(", "))}</p>
                </div>`
              : ""
          }
        </fieldset>`,
    rounds: `
        <fieldset class="fs-rounds">
          <legend>${t("setup.rounds")}</legend>
          <div class="stepper" data-target="rounds">
            <button type="button" data-step="-1" aria-label="${t("setup.roundsLess")}">−</button>
            <input id="rounds" name="rounds" type="number" inputmode="numeric" min="1" max="${MAX_ROUNDS}" value="${prefs.rounds}" aria-label="${t("setup.roundsCount")}">
            <button type="button" data-step="1" aria-label="${t("setup.roundsMore")}">+</button>
          </div>
          <p class="hint" id="rounds-duration" aria-live="polite"></p>
          ${fresh ? "" : `<p class="hint">${t("setup.roundsHint")}</p>`}
        </fieldset>`,
    rules: `
        <fieldset class="fs-rules fs-rules--collapsed">
          <legend>${t("setup.rules")}</legend>
          ${/* Petits écrans : choix replié en une ligne de résumé, déplié à la demande. */ ""}
          <div class="rules-summary">
            <p id="rules-summary-text"></p>
            <button type="button" class="btn btn--small" id="rules-customize" aria-expanded="false" aria-controls="rules-detail">${t("setup.rulesCustomize")}</button>
          </div>
          <div class="rules-detail" id="rules-detail">
          ${/* Même ligne que pour les éditions du Mélange : compteur et un seul bouton Tout cocher / Tout décocher. */ ""}
          <p class="check-count"><span id="rules-count" aria-live="polite"></span>
            <button type="button" class="link-btn" id="rules-toggle-all"></button></p>
          <div class="rule-picks">
            ${RULES.map(
              (r) => `
              <label class="check rule-pick">
                <input type="checkbox" name="rules" value="${r.id}" ${prefs.rules.includes(r.id) ? "checked" : ""}>
                ${backImg(r, "back back--thumb", { small: true })}
                <span><strong>${t("rule.n", { id: r.id })}</strong><br><span class="rule-name">${esc(ruleText(r, "theme"))}</span></span>
              </label>`
            ).join("")}
          </div>
          <label class="radio"><input type="radio" name="ordered" value="0" ${!prefs.ordered ? "checked" : ""}> <span>${t("setup.random")}</span></label>
          <label class="radio"><input type="radio" name="ordered" value="1" ${prefs.ordered ? "checked" : ""}> <span>${t("setup.ordered")}</span></label>
          </div>
          <p class="rules-hint" id="rules-hint" aria-live="polite"></p>
        </fieldset>`,
    undercovers: `
        <fieldset class="fs-undercovers">
          <legend>${tm(prefs.mode !== "compet", "setup.undercovers")}</legend>
          <label class="radio"><input type="radio" name="undercovers" value="1" ${prefs.undercovers === 1 ? "checked" : ""}> <span>${tm(prefs.mode !== "compet", "setup.oneUndercover")}</span></label>
          <label class="radio"><input type="radio" name="undercovers" value="2" ${prefs.undercovers === 2 ? "checked" : ""}> <span>${tm(prefs.mode !== "compet", "setup.twoUndercovers", { n: MIN_PLAYERS_TWO_UNDERCOVERS })}</span></label>
        </fieldset>`,
  };
  const pick = (...names) => names.map((name) => part[name]).join("\n");
  app.innerHTML = `
    <section>
      ${fresh ? `<div class="setup-head"><h1>${t("setup.table")}</h1><a class="btn btn--small" href="#/">${t("common.close")}</a></div>` : `<h1>${t("setup.title")}</h1>`}
      <form id="setup" class="form">
        ${
          fresh
            ? `<div class="setup-col">${pick("size", "players", "rounds", "setup", "mode", "undercovers")}</div>
               <div class="setup-col">${pick("rules", "edition", "title")}</div>`
            : pick("title", "size", "setup", "edition", "mode", "players", "rounds", "rules", "undercovers")
        }

        <p class="error" id="setup-error" role="alert"></p>
        ${/* Pied du formulaire : la case de déclaration reste collée au bouton de validation, visible en bas
             de l'écran sur grand écran et en mode Présentation (elle se perdait sous le formulaire). */ ""}
        <div class="setup-foot">
          ${
            // Toujours proposée, application installée comprise (exigence : la déclaration ne doit jamais
            // disparaître). Installée, le formulaire s'ouvre dans le navigateur de l'appareil ; le lien
            // reste aussi sur l'écran de fin (needsDeclareLink), au cas où il aurait été refermé.
            DECLARATION_FORM_URL
              ? `<div class="declare-pick">
                  <label class="check"><input type="checkbox" name="declare" aria-describedby="declare-hint" ${store.get("declare", false) ? "checked" : ""}> <span>${t("setup.declare")}</span></label>
                  <p class="hint" id="declare-hint">${t(isStandalone() ? "setup.declareHintApp" : "setup.declareHint")}</p>
                </div>`
              : ""
          }
          <button class="btn btn--primary" type="submit">${t("setup.submit")}</button>
        </div>
      </form>
    </section>`;

  const form = document.getElementById("setup");
  const nameListEl = document.getElementById("name-list");
  const typedNames = {};
  // Grand groupe : noms des équipes du thème choisi, modifiables (une retouche est perdue au changement de thème).
  const large = () => form.elements.size.value === "large";
  const teamTheme = () => form.elements.teamTheme.value;
  let typedTeams = {};
  const fillTeams = () => {
    typedTeams = Object.fromEntries(teamNames(teamTheme()).map((name, i) => [i + 1, name]));
  };
  fillTeams();
  const currentNames = () => (large() ? typedTeams : typedNames);

  const renderNames = () => {
    const count = Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, Number(form.elements.players.value) || MIN_PLAYERS));
    const names = currentNames();
    const [placeholder, label] = large() ? ["team.n", "team.nameLabel"] : ["player.n", "player.nameLabel"];
    nameListEl.innerHTML = Array.from(
      { length: count },
      (_, i) => `
        <li><input id="name-${i + 1}" class="name-input" data-seat="${i + 1}" maxlength="${MAX_NAME_LENGTH}" autocomplete="off"
          placeholder="${t(placeholder, { n: i + 1 })}" value="${esc(names[i + 1] || "")}" aria-label="${t(label, { n: i + 1 })}"></li>`
    ).join("");
  };
  nameListEl.addEventListener("input", (e) => {
    if (e.target.dataset.seat) currentNames()[e.target.dataset.seat] = e.target.value;
  });
  // Taille de l'atelier : joueurs ou équipes (textes, noms proposés, thème).
  const syncSize = () => {
    const teams = large();
    form.querySelector(".fs-players").dataset.teams = teams;
    document.getElementById("players-legend").textContent = t(teams ? "setup.teams" : "setup.players");
    document.getElementById("players-hint").textContent = t(`setup.${teams ? "teams" : "players"}${fresh ? "Short" : "Hint"}`, { min: MIN_PLAYERS, max: MAX_PLAYERS });
    document.getElementById("players-less").setAttribute("aria-label", t(teams ? "setup.teamsLess" : "setup.playersLess"));
    document.getElementById("players-more").setAttribute("aria-label", t(teams ? "setup.teamsMore" : "setup.playersMore"));
    form.elements.players.setAttribute("aria-label", t(teams ? "setup.teamsCount" : "setup.playersCount"));
    document.getElementById("team-themes").hidden = !teams;
    const reuse = document.getElementById("reuse-names");
    if (reuse) reuse.hidden = teams;
    renderNames();
  };
  form.querySelector(".fs-size").addEventListener("change", syncSize);
  document.getElementById("team-themes").addEventListener("change", () => {
    fillTeams();
    renderNames();
  });

  // Boutons − / + désactivés à la limite (minimum ou maximum atteint). Si le bouton qui vient d'être
  // désactivé avait le focus, il passe à l'autre bouton pour ne pas être perdu au clavier.
  const syncSteppers = () => {
    for (const stepper of form.querySelectorAll(".stepper")) {
      const input = form.elements[stepper.dataset.target];
      const value = Number(input.value);
      for (const btn of stepper.querySelectorAll("[data-step]")) {
        const off = Number(btn.dataset.step) < 0 ? value <= Number(input.min) : value >= Number(input.max);
        if (off && document.activeElement === btn) stepper.querySelector(`[data-step]:not([data-step="${btn.dataset.step}"])`).focus();
        btn.disabled = off;
      }
    }
  };
  form.addEventListener("click", (e) => {
    const step = e.target.closest("[data-step]");
    if (step) {
      const input = form.elements[step.closest(".stepper").dataset.target];
      input.value = Math.min(Number(input.max), Math.max(Number(input.min), Number(input.value) + Number(step.dataset.step)));
      if (input.name === "players") renderNames();
      syncSteppers();
    }
    if (e.target.closest("#rules-toggle-all")) {
      const boxes = form.querySelectorAll('input[name="rules"]');
      const all = [...boxes].some((c) => !c.checked);
      boxes.forEach((c) => (c.checked = all));
    }
    syncRulesHint();
    syncUcCards();
  });
  form.elements.players.addEventListener("change", renderNames);
  form.addEventListener("input", (e) => e.target.closest(".stepper") && syncSteppers());
  form.addEventListener("change", (e) => e.target.closest(".stepper") && syncSteppers());
  syncSteppers();

  document.getElementById("reuse-names-btn")?.addEventListener("click", () => {
    Object.assign(typedNames, prefs.names);
    const seats = Object.keys(prefs.names).filter((seat) => cleanName(prefs.names[seat])).map(Number);
    const players = form.elements.players;
    players.value = Math.min(Number(players.max), Math.max(Number(players.value), ...seats));
    renderNames();
    syncSteppers();
    document.getElementById("reuse-names").remove();
    announce(t("setup.namesReused", { names: lastNames.join(", ") }));
    document.getElementById("name-1").focus();
  });

  // Compare le nombre de manches au nombre de règles choisies : toutes ne seront pas forcément jouées.
  const syncRulesHint = () => {
    document.getElementById("rounds-duration").textContent = t(fresh ? "setup.durationShort" : "setup.duration", {
      duration: workshopDuration(Number(form.elements.rounds.value) || 1),
    });
    const hint = document.getElementById("rules-hint");
    const rules = form.querySelectorAll('input[name="rules"]:checked').length;
    const rounds = Number(form.elements.rounds.value) || 0;
    const ordered = form.elements.ordered.value === "1";
    document.getElementById("rules-count").textContent = t("setup.rulesCount", { n: rules, total: RULES.length });
    document.getElementById("rules-toggle-all").textContent = t(rules === RULES.length ? "setup.uncheckAll" : "setup.checkAll");
    document.getElementById("rules-summary-text").textContent = `${t("setup.chosenRules", { n: rules })} · ${t(ordered ? "setup.ordered" : "setup.random")}`;
    hint.textContent =
      !rules || !rounds
        ? ""
        : rounds < rules
          ? t("setup.rulesFewer", {
              rules: t("setup.chosenRules", { n: rules }),
              rounds: t("setup.roundCount", { n: rounds }),
              played: t("setup.played", { n: rounds }),
              how: ordered ? t("setup.playedOrdered", { n: rounds }) : t("setup.playedRandom", { n: rounds }),
              skipped: t("setup.skipped", { n: rules - rounds }),
            })
          : rounds > rules
            ? t("setup.rulesMore", { rounds: t("setup.roundCount", { n: rounds }), rules: t("setup.ruleCount", { n: rules }) })
            : t("setup.rulesEqual");
    hint.classList.toggle("rules-hint--warn", rules > 0 && rounds > 0 && rounds < rules);
  };
  // Préparation simplifiée : mode coopératif et 1 undercover, sans montrer ces choix. La préparation
  // avancée les débloque (les choix faits restent en place quand on repasse en simplifiée).
  const simple = () => form.elements.setup.value === "simple";
  const chosenUndercovers = () => (simple() ? 1 : Number(form.elements.undercovers.value));
  // Undercovers : 2 seulement à partir de 7 joueurs (le choix reste visible, mais indisponible).
  const syncUcCards = () => {
    const players = Number(form.elements.players.value) || MIN_PLAYERS;
    const one = form.querySelector('input[name="undercovers"][value="1"]');
    const two = form.querySelector('input[name="undercovers"][value="2"]');
    two.disabled = players < MIN_PLAYERS_TWO_UNDERCOVERS;
    if (two.disabled && two.checked) one.checked = true;
    form.querySelector(".fs-mode").hidden = simple();
    const field = form.querySelector(".fs-undercovers");
    field.hidden = simple();
    // Le nom des cartes à démasquer suit le mode choisi (undercover ou pratique infiltrée).
    const coop = form.elements.mode.value !== "compet";
    field.querySelector("legend").textContent = tm(coop, "setup.undercovers");
    one.nextElementSibling.innerHTML = tm(coop, "setup.oneUndercover");
    two.nextElementSibling.innerHTML = tm(coop, "setup.twoUndercovers", { n: MIN_PLAYERS_TWO_UNDERCOVERS });
  };
  form.addEventListener("change", syncUcCards);
  syncUcCards();

  document.getElementById("rules-customize").addEventListener("click", (e) => {
    form.querySelector(".fs-rules").classList.remove("fs-rules--collapsed");
    e.currentTarget.setAttribute("aria-expanded", "true");
    form.querySelector('input[name="rules"]').focus();
  });

  // Édition : une seule (boutons radio) ou Mélange (cases à cocher, au moins 2).
  const editionField = form.querySelector(".fs-edition");
  const isMix = () => form.elements.editionMode.value === "mix";
  const mixEditions = () => [...form.querySelectorAll('input[name="editions"]:checked')].map((c) => c.value);
  const chosenEdition = () => (isMix() ? MIX : form.elements.edition.value);
  const syncEdition = () => {
    const mix = isMix();
    editionField.dataset.mix = mix;
    const picked = mixEditions().length;
    document.getElementById("edition-count").textContent = t("setup.editionCount", { n: picked, total: EDITION_IDS.length });
    const toggle = document.getElementById("edition-toggle-all");
    toggle.textContent = t(picked === EDITION_IDS.length ? "setup.uncheckAll" : "setup.checkAll");
    document.getElementById("edition-hint").textContent = t(`setup.editionHint.${chosenEdition()}`);
    applyEdition(chosenEdition(), mixEditions());
  };
  document.getElementById("edition-toggle-all").addEventListener("click", () => {
    const all = mixEditions().length !== EDITION_IDS.length;
    form.querySelectorAll('input[name="editions"]').forEach((c) => (c.checked = all));
    syncEdition();
  });
  editionField.addEventListener("change", syncEdition);
  syncEdition();
  form.elements.players.addEventListener("input", syncUcCards);
  form.addEventListener("input", syncRulesHint);
  form.addEventListener("change", syncRulesHint);
  syncRulesHint();
  syncSize();

  // Erreur de création : l'encart se place en tête de la rubrique à corriger (éditions du Mégamix,
  // règles d'or…), amenée à l'écran, au lieu de rester sous le formulaire, hors de vue.
  const errorEl = document.getElementById("setup-error");
  const errorFields = [
    ["error.mixEditions", ".fs-edition"],
    ["error.noRule", ".fs-rules"],
    ["error.rounds", ".fs-rounds"],
    ["error.compet", ".fs-mode"],
    ["error.twoUndercovers", ".fs-undercovers"],
    ["error.twoUndercoversCoop", ".fs-undercovers"],
    ["error.undercovers", ".fs-undercovers"],
    ["error.undercoversCoop", ".fs-undercovers"],
  ];
  const clearSetupError = () => {
    errorEl.textContent = "";
    form.querySelector(".fs--invalid")?.classList.remove("fs--invalid");
    form.querySelector(".setup-foot").before(errorEl);
  };
  const showSetupError = (error, scroll = true) => {
    clearSetupError();
    const match = errorFields.find(([key]) => t(key, { max: MAX_ROUNDS, n: key === "error.compet" ? MIN_COMPET_PLAYERS : MIN_PLAYERS_TWO_UNDERCOVERS }) === error);
    const field = form.querySelector(match ? match[1] : ".fs-players");
    if (field && !field.hidden) {
      field.classList.add("fs--invalid");
      field.classList.remove("fs-rules--collapsed");
      field.querySelector("legend").after(errorEl);
    }
    errorEl.textContent = error;
    const target = field && !field.hidden ? field : errorEl;
    const { top, bottom } = target.getBoundingClientRect();
    const foot = form.querySelector(".setup-foot").getBoundingClientRect();
    // Déjà entièrement visible (au-dessus du pied collant) : on ne fait pas défiler.
    if (scroll && (top < 0 || errorEl.getBoundingClientRect().bottom > Math.min(innerHeight, foot.top))) {
      target.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  };
  // Dès que les réglages redeviennent valides, l'encart disparaît ; sinon son message suit la correction.
  const recheckSetupError = () => {
    if (!errorEl.textContent) return;
    const error = validateSettings(currentSettings());
    if (!error) clearSetupError();
    else if (error !== errorEl.textContent) showSetupError(error);
  };
  form.addEventListener("change", recheckSetupError);
  form.addEventListener("click", (e) => e.target.closest("#rules-toggle-all, #edition-toggle-all, [data-step]") && recheckSetupError());
  // Une seule édition sans assez de cartes pour ce nombre de joueurs : prévenu tout de suite, sans
  // attendre le bouton de création (qui reste bloqué par validateSettings), et sans faire défiler.
  const syncShortage = () => {
    const shortage = deckShortage(currentSettings());
    if (shortage) {
      if (shortage !== errorEl.textContent) showSetupError(shortage, false);
    } else recheckSetupError();
  };
  form.addEventListener("input", syncShortage);
  form.addEventListener("change", syncShortage);
  form.addEventListener("click", (e) => e.target.closest("#rules-toggle-all, #edition-toggle-all, [data-step]") && syncShortage());

  const currentSettings = () => {
    const undercovers = chosenUndercovers();
    return {
      players: Number(form.elements.players.value),
      undercovers,
      rules: [...form.querySelectorAll('input[name="rules"]:checked')].map((c) => Number(c.value)),
      ordered: form.elements.ordered.value === "1",
      rounds: Number(form.elements.rounds.value),
      mode: simple() ? "coop" : form.elements.mode.value,
      // Jeu de base et extension, toujours : le choix du jeu de cartes a été retiré.
      deck: "ext",
      edition: chosenEdition(),
      ...(isMix() ? { editions: mixEditions() } : {}),
      // Deux undercovers ont toujours chacun leur carte (l'extension, obligatoire à 7 joueurs, en a 4 par règle).
      ucCards: undercovers === 2 ? "distinct" : "same",
    };
  };
  syncShortage();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const settings = currentSettings();
    const error = validateSettings(settings);
    if (error) {
      showSetupError(error);
      return;
    }
    const names = {};
    const typed = currentNames();
    for (let seat = 1; seat <= settings.players; seat++) {
      if (cleanName(typed[seat])) names[seat] = cleanName(typed[seat]);
    }
    // Les choix avancés sont mémorisés tels quels, même si la préparation simplifiée les a ignorés.
    // Les prénoms mémorisés (bouton « Reprendre les prénoms ») restent ceux du dernier petit groupe.
    store.set("hostPrefs", { ...settings, editions: mixEditions(), single: form.elements.edition.value, mode: form.elements.mode.value, undercovers: Number(form.elements.undercovers.value), setup: form.elements.setup.value, names: large() ? prefs.names : typedNames, size: form.elements.size.value, teamTheme: teamTheme() });
    const code = newCode(settings, () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32);
    const title = cleanTitle(form.elements.title.value);
    if (title) store.set(`title:${code}`, title);
    saveHostState(code, { ...hostState(code), names, ...(large() ? { teams: true } : {}) });
    // Déclaration de l'atelier (comptage par direction) : le formulaire de l'organisation s'ouvre dans un
    // nouvel onglet, prérempli avec le code tout juste tiré. Rien ne s'affiche sur l'écran projeté.
    // Choix mémorisé sur l'appareil : l'animateur qui déclare ses ateliers retrouve la case cochée.
    if (form.elements.declare) store.set("declare", form.elements.declare.checked);
    if (form.elements.declare?.checked) {
      store.set(`declared:${code}`, true);
      window.open(declarationUrl(DECLARATION_FORM_URL, { date: new Date(), edition: settings.edition, players: settings.players, code }), "_blank", "noopener");
    }
    go(`#/host/${code}`);
  });
}

function viewHost(code) {
  const game = decodeCode(code);
  if (!game) return viewInvalid(code);
  const state = hostState(code);
  saveHostState(code, state);
  const deal = dealRound(game, state.round);
  const coop = game.mode === "coop";
  const result = state.finished || roundOutcome(game, deal, state.eliminated);
  const lastRound = state.round >= game.rounds;
  const url = joinUrl(code, 0, state.names, game.players, state.teams);
  // Vidéoprojecteur : la manche se déroule en phases, une information à la fois (voir viewHostStage).
  if (isStage()) return viewHostStage(code, game, state, deal, result, url);
  // Grand écran : le minuteur, utile à chaque instant, reste visible dans la colonne de droite, au-dessus
  // du QR code ; sur téléphone, il suit « qui commence ». L'écran est redessiné au passage des 1024 px.
  const wide = matchMedia("(min-width: 1024px)").matches;
  const timer = result ? "" : timerHtml(coop);
  // Manche finie : le débrief (et les résultats à la dernière manche) juste sous le bandeau du résultat,
  // visible sans défiler ; manche en cours : sous la liste des joueurs.
  const actions = `
      <div class="actions actions--host">
        ${result ? `<button class="btn btn--primary" id="debrief">${t("host.debrief")}</button>` : `<button class="btn" id="debrief">${t("host.reveal")}</button>`}
        ${
          // Pas de « Manche suivante » ici : on y passe par le débrief. À la dernière manche,
          // « Voir les résultats » reste en dernier : à droite, ou en bas sur téléphone.
          lastRound ? `<a class="btn" href="#/end/${code}" id="finish">${t("host.results")}</a>` : ""
        }
      </div>`;
  const pencil = `<svg class="player-name-edit" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M4 20h4L19 9l-4-4L4 16v4Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;

  // Pour rejoindre la partie : à droite sur grand écran. Sur téléphone, la manche d'abord ; le QR code suit
  // son titre à la première manche, quand les joueurs arrivent, puis passe en bas. Le low-tech garde le sien en haut.
  const share = `
      <aside class="host-side" aria-label="${t("host.joinAria")}">
      ${wide ? timer : ""}
      <div class="share share--compact">
        ${qrSlot(url, t("host.qr"))}
        <div>
          ${gameTitle(code) ? `<p class="game-title">${esc(gameTitle(code))}</p>` : ""}
          <p class="label">${t("host.code")}</p>
          <p class="code">${esc(prettyCode(code))}</p>
          <button class="btn btn--small" id="copy">${t("host.copy")}</button>
          <button class="btn btn--small" id="seat-qrs">${tt("host.seatQrs")}</button>
        </div>
      </div>
      </aside>`;
  const sharePlace = wide || isLowTech() ? "first" : state.round === 1 && !result && !state.eliminated.length ? "round" : "last";
  setHand(deal.rule.id);

  app.innerHTML = `
    <section class="host">
      ${sharePlace === "first" ? share : ""}
      <div class="host-main">
      <div class="round-bar">
        ${backImg(deal.rule, "back back--round", { lazy: false, small: true })}
        <div>
          <div class="round-title">
            <h1>${t("round.title", { round: state.round, rounds: game.rounds })}</h1>
            ${scorePillHtml(game, state.results)}
          </div>
          ${ruleTag(deal.rule)}
          ${
            // Même encadré à chaque manche : la manche à afficher sur les téléphones.
            result
              ? `<p>${tt("host.showRound", { round: state.round })}</p>`
              : `<p class="round-reminder"><span class="emoji">${uiIcon("phone")} </span>${tt(state.round > 1 ? "host.reminder" : "host.showRound", { round: state.round })}</p>`
          }
        </div>
      </div>
      ${sharePlace === "round" ? share : ""}

      ${
        result
          ? resultBanner(result, "div", state.results[state.round]) + actions
          : `<div class="starter">
              <p><span class="emoji">${uiIcon("mic")} </span>${tt(coop ? "host.starterCoop" : "host.starterCompet", { name: esc(playerName(state, deal.starter)) })}</p>
              <p class="small">${tt(coop ? "host.afterCoop" : "host.afterCompet")}</p>
              ${coop ? `<p class="starter-cards"><button class="btn" id="show-all">${t("host.showRead")}</button></p>` : ""}
            </div>`
      }

      ${wide ? "" : timer}

      <div class="players-head">
        <h2>${t(state.teams ? "setup.teams" : "host.playersTitle")}</h2>
      </div>
      <ul class="players">
        ${deal.roles
          .map((r) => {
            const out = state.eliminated.includes(r.seat);
            const revealed = out || result;
            // Coopératif : une bonne pratique désignée à tort est hors de cause, son joueur reste en jeu.
            // Une seule mention, pour laisser la place au prénom sur un téléphone.
            const role = coop
              ? t(out && r.role === "civilian" ? "host.cleared" : `role.${r.role}Coop`)
              : `${t(`role.${r.role}`)}${out ? ` · ${t("host.eliminated")}` : ""}`;
            return `
            <li class="${out && !coop ? "out" : ""} ${justRevealed?.code === code && justRevealed.seat === r.seat ? "row-just" : ""}">
              <span class="seat">${r.seat}</span>
              <button type="button" class="player-name" data-edit-names><span class="player-name-text">${esc(playerName(state, r.seat))}</span>${pencil}<span class="visually-hidden"> – ${t(state.teams ? "stage.teamNames" : "stage.names")}</span></button>
              ${
                revealed
                  ? `<span class="role role--${r.role}">${role}</span>`
                  : coop
                    ? `<button class="btn btn--small" data-eliminate="${r.seat}">${t("host.designate")}</button>`
                    : `<button class="btn btn--small btn--danger" data-eliminate="${r.seat}">${t("host.eliminate")}</button>`
              }
            </li>`;
          })
          .join("")}
      </ul>

      ${result ? "" : actions}
      ${lastRound ? "" : `<div class="host-foot"><button class="btn btn--small" id="end-now">${t("host.endNow")}</button></div>`}
      ${sharePlace === "last" ? share : ""}
      </div>
    </section>`;

  app.querySelectorAll("[data-edit-names]").forEach((btn) => btn.addEventListener("click", () => editNames(code, game)));
  bindHost(code, game, deal, result, url);
}

// Commandes de l'écran de la manche, partagées par l'affichage en une page et par les phases du
// vidéoprojecteur (viewHostStage) : les éléments absents de l'écran affiché sont ignorés.
function bindHost(code, game, deal, result, url) {
  const state = hostState(code);
  document.getElementById("copy")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(url);
      document.getElementById("copy").textContent = t("common.copied");
      announce(t("host.copiedAnnounce"));
    } catch {
      openModal(`
        <h2>${t("host.shareTitle")}</h2>
        <input class="share-url" id="share-url" readonly value="${esc(url)}" aria-label="${t("host.shareAria")}">
        <button class="btn btn--primary" data-close>${t("common.close")}</button>`);
      document.getElementById("share-url").select();
    }
  });
  document.getElementById("seat-qrs")?.addEventListener("click", () => showSeatQrs(code, game, hostState(code)));
  if (!result && document.getElementById("timer")) mountTimer(`${code}:${state.round}`);
  justRevealed = null;
  animateScore(code);



  // Coopératif : les cartes lues à voix haute, toutes d'un coup et dans l'ordre de parole, pour comparer
  // avant de désigner. Sans rôle, et la manche continue. En compétitif, les afficher trahirait le bluff.
  document.getElementById("show-all")?.addEventListener("click", () => {
    const s = hostState(code);
    openModal(`
      <h2>${t("host.allCardsTitle", { round: s.round })}</h2>
      <p class="small">${t("host.allCardsHint")}</p>
      <div class="all-cards">
        ${speakingOrder(deal).map((seat) => cardHtml({ ruleId: deal.rule.id, card: deal.roles[seat - 1].card, label: playerName(s, seat) })).join("")}
      </div>
      <button class="btn btn--primary" data-close>${t("common.close")}</button>`);
  });

  app.querySelectorAll("[data-eliminate]").forEach((btn) =>
    btn.addEventListener("click", () => eliminate(code, game, deal, Number(btn.dataset.eliminate)))
  );

  document.getElementById("debrief")?.addEventListener("click", () => {
    const s = hostState(code);
    if (s.finished || roundOutcome(game, deal, s.eliminated)) return goDebrief(code, deal);
    confirmModal(t("host.revealConfirm"), t("host.revealOk"), () => {
      closeRound(s, "r");
      saveHostState(code, s);
      go(`#/debrief/${code}`);
    });
  });

  const endGame = () => {
    const s = hostState(code);
    if (!s.finished) closeRound(s, "s");
    saveHostState(code, s);
    go(`#/end/${code}`);
  };
  document.getElementById("finish")?.addEventListener("click", (e) => {
    if (result) return;
    e.preventDefault();
    confirmModal(t("host.finishConfirm"), t("host.results"), endGame);
  });
  document.getElementById("end-now")?.addEventListener("click", () =>
    confirmModal(
      state.round + 1 === game.rounds
        ? t("host.endNowOne", { round: game.rounds })
        : t("host.endNowMany", { from: state.round + 1, to: game.rounds }),
      t("host.endOk"),
      endGame
    )
  );
}

// --- Vidéoprojecteur : écrans en phases -------------------------------------------------------
// En mode Présentation sur grand écran, la manche, le débrief et la fin de partie n'affichent qu'une
// étape à la fois, en très grand, avec une barre d'étapes en bas. Ailleurs (téléphone, fenêtre étroite,
// mode désactivé), ces écrans sont inchangés.
// - Manche : Rejoindre, Tour de parole, Débat, Vote, Résultat. Les phases suivent l'état de la partie :
//   une manche gagnée affiche « Résultat » ; un suspect disculpé (ou un équipier éliminé) ramène au
//   débat (voir eliminate).
// - Débrief : carte undercover et pourquoi elle enfreint la règle, cartes des équipiers, questions.
// - Fin de partie : score, récapitulatif des manches, résultats pour les joueurs (QR code).
// L'étape affichée est mémorisée dans l'état de l'animateur (hostState) : un rechargement la retrouve.
const STAGE_PHASES = ["join", "talk", "debate", "vote", "result"];
const STAGE_DEBRIEF = ["uc", "civ", "talk"];
const STAGE_END = ["score", "rounds", "rules", "share"];

// Écran en phases affiché : { phases, phase, label(p), locked(p), go(p) }. Remis à zéro par render().
let stage = null;

function isStage() {
  // Visite guidée : les écrans habituels, que la visite décrit, même en mode Présentation.
  return !tour.active() && isPresenting() && matchMedia("(min-width: 1024px)").matches;
}

// Écran en phases à l'image de la table (css/table.css) : `data-table` sur <html>. Le low-tech garde
// l'habillage de css/style.css.
function setStage(name) {
  app.dataset.stage = name;
  document.documentElement.removeAttribute("data-hand"); // manche revue au vidéoprojecteur depuis les résultats
  document.documentElement.toggleAttribute("data-table", !isLowTech());
}
// Écrans du joueur (css/hand.css) et de l'animateur hors vidéoprojecteur (css/host.css) : `data-hand` sur <html> porte le numéro de la règle d'or de la manche,
// qui colore le tapis (0 : couleur de l'édition). Le low-tech garde l'habillage de css/style.css.
function setHand(ruleId) {
  if (isLowTech()) return;
  document.documentElement.dataset.hand = ruleId;
  // La barre du navigateur prend la couleur du tapis : l'écran entier devient la table.
  const felt = getComputedStyle(document.documentElement).getPropertyValue("--felt").trim();
  if (felt) document.querySelector('meta[name="theme-color"]').content = felt;
}

function isHand() {
  return document.documentElement.hasAttribute("data-hand");
}

function isTable() {
  return document.documentElement.hasAttribute("data-table");
}

function stagePhase(state, result) {
  if (result) return "result";
  return STAGE_PHASES.includes(state.phase) && state.phase !== "result" ? state.phase : "join";
}

// Mémorise l'étape (clé de hostState) et redessine l'écran.
function saveStagePhase(code, key, value, label) {
  const s = hostState(code);
  if (JSON.stringify(s[key]) === JSON.stringify(value)) return;
  s[key] = value;
  saveHostState(code, s);
  const before = morphSnapshot();
  render();
  morphFrom(before);
  announce(t("stage.announce", { name: label }));
}

// Passage d'une phase à l'autre au vidéoprojecteur : une caméra filme la table. Au Tour de parole, elle
// la filme d'en haut ; au Débat, elle bascule de biais (--tilt) et découvre ce qui était caché derrière
// la table (minuteur, puis titre du vote, puis verdict), qui monte de derrière son bord du fond. La table
// ne change jamais de taille. La règle d'or (petite carte, nom, énoncé : data-morph) glisse du centre de
// la table vers l'en-tête, et inversement. Sans animation en low-tech ou si l'appareil en demande moins.
const MORPH_MS = 750;
const TILT_MS = 900;
function morphSnapshot() {
  if (!app.dataset.stage || !motionAllowed()) return null;
  const rect = (el) => el && el.getBoundingClientRect();
  const parts = {};
  app.querySelectorAll("[data-morph]").forEach((el) => (parts[el.dataset.morph] = { box: rect(el), color: getComputedStyle(el).color, font: parseFloat(getComputedStyle(el).fontSize) }));
  const play = app.querySelector(".play");
  const back = app.querySelector(".play-back");
  return { parts, tilted: play ? play.classList.contains("play--tilted") : null, back, top: back?.textContent.trim() };
}
function morphFrom(before) {
  if (!before || !app.dataset.stage) return;
  const play = app.querySelector(".play");
  const table = play?.querySelector(".play-table");
  const tilted = !!play?.classList.contains("play--tilted");
  const turn = table && before.tilted !== null && before.tilted !== tilted;
  if (turn) {
    const angle = getComputedStyle(table).getPropertyValue("--table-tilt").trim() || "40deg";
    const [from, to] = tilted ? ["0deg", angle] : [angle, "0deg"];
    table.animate([{ "--tilt": from }, { "--tilt": to }], { duration: TILT_MS, easing: "cubic-bezier(0.45, 0, 0.2, 1)" });
    if (tilted) followHorizon(play, TILT_MS);
  }
  // Ce qui est derrière la table monte de derrière son bord, une fois la caméra basculée. D'une étape
  // à l'autre sans bouger la caméra (Débat → Vote → Résultat), l'ancien contenu (minuteur, titre)
  // redescend d'abord derrière la table : rien ne disparaît d'un coup.
  const back = play?.querySelector(".play-back");
  const changed = back && before.top !== back.textContent.trim();
  if (tilted && (turn || changed)) {
    let delay = turn ? TILT_MS * 0.5 : 0;
    if (!turn && before.back) {
      const ghost = document.createElement("div");
      ghost.className = "play-back-ghost";
      ghost.setAttribute("aria-hidden", "true");
      ghost.append(...[...before.back.children].filter((el) => !el.classList.contains("visually-hidden")));
      ghost.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      back.append(ghost);
      ghost.animate([{ transform: "none" }, { transform: "translateY(130%)" }], { duration: 350, easing: "cubic-bezier(0.5, 0, 0.8, 0.4)", fill: "forwards" }).finished.then(
        () => ghost.remove(),
        () => ghost.remove()
      );
      delay = 250;
    }
    back.querySelectorAll(":scope > :not(.visually-hidden, .play-back-ghost)").forEach((el) =>
      el.animate([{ transform: "translateY(130%)" }, { transform: "none" }], { duration: 500, delay, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" })
    );
  }
  let moved = false;
  app.querySelectorAll("[data-morph]").forEach((el) => {
    const from = before.parts[el.dataset.morph];
    if (!from) return;
    const to = el.getBoundingClientRect();
    if (!to.width || !from.box.width) return;
    const dx = from.box.left - to.left, dy = from.box.top - to.top;
    // Même taille qu'avant : celle du texte, ou de la carte.
    const k = el.dataset.morph === "card" ? from.box.width / to.width : from.font / (parseFloat(getComputedStyle(el).fontSize) || from.font);
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    // Au-dessus de la table pendant le trajet, puis retour au style de la feuille de styles.
    Object.assign(el.style, { transformOrigin: "0 0", position: "relative", zIndex: "7" });
    const color = getComputedStyle(el).color;
    const done = () => Object.assign(el.style, { transformOrigin: "", position: "", zIndex: "" });
    el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${k})`, color: from.color },
        { transform: "none", color },
      ],
      { duration: MORPH_MS, easing: "cubic-bezier(0.3, 0, 0.2, 1)" }
    ).finished.then(done, done);
    moved = true;
  });
  // Au retour vers le Tour de parole, la règle redescend au centre de la table : le reste du centre
  // (joueur qui commence, consigne) et le bouton « Révéler les cartes » apparaissent ensuite.
  if (!moved && !turn) return;
  app.querySelectorAll(".play-center").forEach((el) => (el.style.animation = "none"));
  app
    .querySelectorAll(".play :is(.play-reveal, .play-center > :not(div), .play-center > div:not([data-morph]) > :not([data-morph]))")
    .forEach((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: TILT_MS * 0.7, fill: "backwards" }));
}

// Étape précédente ou suivante (flèches, Page précédente / suivante des télécommandes de présentation).
// Après la dernière étape, la flèche suivante enchaîne sur l'écran d'après (ctl.after) : débrief après
// « Résultat », manche suivante après « Discussion ». Une télécommande suffit ainsi pour toute la partie.
function stepStage(direction) {
  if (!stage || performance.now() < verdictEnd) return;
  const i = stage.phases.indexOf(stage.phase) + direction;
  if (i >= 0 && i < stage.phases.length && !stage.locked(stage.phases[i])) stage.go(stage.phases[i]);
  else if (i === stage.phases.length && stage.after) stage.after();
}

// La barre du haut disparaît quand l'écran devient la table : ses commandes passent dans le menu.
function tableMenuHtml(more) {
  if (!isTable()) return "";
  return `
    <hr>
    <a class="btn btn--small" href="#/rules">${t("help.title")}</a>
    <button class="btn btn--small" data-shell="mode-toggle">${t("menu.lowtech")}</button>
    <button class="btn btn--small" data-shell="present-toggle">${t("present.exit")}</button>
    ${more.includes('href="#/"') ? "" : `<a class="btn btn--small" href="#/">${t("common.home")}</a>`}`;
}

// Barre du bas : étape précédente, étapes, étape suivante, action principale et menu.
function stageNavHtml(ctl, { main = "", more = "" } = {}) {
  const i = ctl.phases.indexOf(ctl.phase);
  const blocked = (j) => (j === ctl.phases.length && ctl.after ? false : j < 0 || j >= ctl.phases.length || ctl.locked(ctl.phases[j]));
  return `
    <nav class="stage-nav" aria-label="${t("stage.nav")}">
      <button class="btn btn--small stage-step" id="stage-prev" ${blocked(i - 1) ? "disabled" : ""}>
        <span aria-hidden="true">←</span> <span class="visually-hidden">${t("stage.prev")}</span></button>
      <ol class="stage-steps">
        ${ctl.phases
          .map(
            (p, n) => `<li><button class="stage-dot" data-phase="${p}" title="${(ctl.locked(p) && ctl.hint?.(p)) || ctl.label(p)}" ${p === ctl.phase ? 'aria-current="step"' : ""} ${ctl.locked(p) ? "disabled" : ""}>
              <span class="stage-dot-n" aria-hidden="true">${n + 1}</span> <span class="stage-dot-label">${ctl.label(p)}</span></button></li>`
          )
          .join("")}
      </ol>
      <button class="btn btn--small stage-step" id="stage-next" ${blocked(i + 1) ? "disabled" : ""}>
        <span class="visually-hidden">${t("stage.next")}</span> <span aria-hidden="true">→</span></button>
      <div class="stage-end">
        ${main}
        ${
          more
            ? `<details class="stage-more">
                <summary class="btn btn--small">${t("stage.more")}</summary>
                <div class="stage-more-menu">${more}${tableMenuHtml(more)}</div>
              </details>`
            : ""
        }
      </div>
    </nav>`;
}

// Barre du bas sur une seule ligne : si elle déborde (petit écran, langue aux mots longs), seules
// l'étape en cours garde son libellé ; les autres n'affichent que leur point (libellé en infobulle
// et pour les lecteurs d'écran).
function fitStageNav() {
  const nav = app.querySelector(".stage-nav");
  if (!nav) return;
  nav.classList.remove("is-compact");
  nav.classList.toggle("is-compact", nav.scrollWidth > nav.clientWidth + 1);
}
addEventListener("resize", fitStageNav);

// Changement d'étape sur le même écran : le gros point glisse le long du fil de l'ancienne étape à la
// nouvelle, pendant que le nom de l'ancienne s'efface et que celui de la nouvelle apparaît.
// Sans animation en low-tech ou si l'appareil demande moins d'animations.
let lastStageStep = null; // { screen, phase } : dernière étape affichée
function glideStageDot(ctl) {
  const prev = lastStageStep;
  lastStageStep = { screen: location.hash, phase: ctl.phase };
  if (!prev || prev.screen !== location.hash || prev.phase === ctl.phase || !motionAllowed()) return;
  const from = app.querySelector(`.stage-dot[data-phase="${prev.phase}"]`);
  const to = app.querySelector(".stage-dot[aria-current]");
  if (!from || !to) return;
  // Point de départ : la barre telle qu'elle était, sans transition. Le point passe par-dessus les noms.
  from.classList.add("was-current");
  to.classList.add("not-yet");
  const dot = to.querySelector(".stage-dot-n");
  const x = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
  const dx = x(from.querySelector(".stage-dot-n")) - x(dot);
  requestAnimationFrame(() => {
    from.classList.remove("was-current");
    to.classList.remove("not-yet");
    dot.animate([{ transform: `translateX(${dx}px)`, scale: 1 }, { transform: "none" }], { duration: 450, easing: "cubic-bezier(0.3, 0, 0.2, 1)" });
  });
}

function bindStageNav(ctl) {
  stage = ctl;
  fitStageNav();
  glideStageDot(ctl);
  app.querySelectorAll("[data-phase]").forEach((btn) => btn.addEventListener("click", () => ctl.go(btn.dataset.phase)));
  app.querySelectorAll("[data-shell]").forEach((btn) => btn.addEventListener("click", () => document.getElementById(btn.dataset.shell).click()));
  document.getElementById("stage-prev").addEventListener("click", () => stepStage(-1));
  document.getElementById("stage-next").addEventListener("click", () => stepStage(1));
}

// Menu de l'animateur : se referme par Échap, par un clic ailleurs ou une fois l'action choisie.
document.addEventListener("click", (e) => {
  const open = app.querySelector(".stage-more[open]");
  if (open && (!open.contains(e.target) || e.target.closest(".stage-more-menu .btn"))) open.open = false;
});
document.addEventListener("keydown", (e) => {
  const open = app.querySelector(".stage-more[open]");
  if (e.key === "Escape" && open && modal.hidden) {
    open.open = false;
    open.querySelector("summary").focus();
  }
});

document.addEventListener("keydown", (e) => {
  if (!stage || !modal.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!document.getElementById("settings-menu").hidden) return;
  if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
  // Panorama de cartes sélectionné : les flèches le font défiler ; Page précédente / suivante changent d'étape.
  if (e.target.closest?.(".stage-cards--panorama, .read-cards.is-panorama") && e.key.startsWith("Arrow")) return;
  const direction = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key];
  if (!direction) return;
  e.preventDefault();
  stepStage(direction);
});

// Panorama à la souris : on attrape les cartes et on les fait glisser, comme au doigt sur un écran
// tactile (le toucher garde le défilement natif), sans sélection de texte ni délai. Actif seulement si la classe
// « active » est sur la liste (panorama qui déborde).
function dragScroll(list, active) {
  let start = null;
  let dragged = false; // un glissement vient de se terminer : le clic qui suit n'est pas un clic
  list.addEventListener("dragstart", (e) => e.preventDefault());
  list.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !list.classList.contains(active)) return;
    start = { x: e.clientX, left: list.scrollLeft, moved: false, id: e.pointerId };
    dragged = false;
  });
  list.addEventListener("pointermove", (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    if (!start.moved && Math.abs(dx) < 4) return;
    // La capture ne commence qu'au premier vrai glissement : un simple clic atteint toujours les
    // boutons posés sur les cartes (désigner au vote).
    if (!start.moved) list.setPointerCapture(start.id);
    start.moved = true;
    list.classList.add("is-dragging");
    list.scrollLeft = start.left - dx;
  });
  list.addEventListener(
    "click",
    (e) => {
      if (!dragged) return;
      dragged = false;
      e.preventDefault();
      e.stopPropagation();
    },
    true
  );
  const end = () => {
    if (!start) return;
    dragged = start.moved;
    start = null;
    list.classList.remove("is-dragging");
  };
  list.addEventListener("pointerup", end);
  list.addEventListener("pointercancel", end);
}

// Cartes de la scène (débrief) : si elles dépassent la hauteur de l'écran, elles passent côte à côte
// sur une seule ligne, en panorama (défilement horizontal uniquement), sans réduire leur texte.
// La molette fait défiler le panorama ; il est atteignable au clavier (zone focalisable).
function fitStageCards() {
  const body = app.querySelector(".stage-body");
  const list = body?.querySelector(".stage-cards");
  if (!list) return;
  const panorama = list.classList.contains("stage-cards--panorama");
  list.classList.remove("stage-cards--panorama");
  const overflows = body.scrollHeight > body.clientHeight + 1;
  list.classList.toggle("stage-cards--panorama", overflows);
  if (overflows) {
    list.tabIndex = 0;
    list.setAttribute("role", "region");
    list.setAttribute("aria-label", t("stage.panorama"));
  } else {
    list.removeAttribute("tabindex");
    list.removeAttribute("role");
    list.removeAttribute("aria-label");
  }
  if (overflows && !panorama) {
    dragScroll(list, "stage-cards--panorama");
    list.addEventListener(
      "wheel",
      (e) => {
        if (!list.classList.contains("stage-cards--panorama") || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
        e.preventDefault();
        list.scrollLeft += e.deltaY;
      },
      { passive: false }
    );
    // Début et Fin : première et dernière carte.
    list.addEventListener("keydown", (e) => {
      if (!list.classList.contains("stage-cards--panorama") || !["Home", "End"].includes(e.key)) return;
      e.preventDefault();
      list.scrollTo({ left: e.key === "Home" ? 0 : list.scrollWidth, behavior: motionAllowed() ? "smooth" : "auto" });
    });
  }
}
window.addEventListener("resize", () => {
  if (app.dataset.stage === "debrief") fitStageCards();
});

// Colonnes d'une grille de la scène : une ligne jusqu'à « max » éléments, sinon des lignes égales.
function stageCols(list, n, max = 5) {
  const rows = Math.ceil(n / max);
  list?.style.setProperty("--cols", Math.max(1, Math.ceil(n / rows)));
}

// Règle d'or dans l'en-tête de la manche : petite carte, nom et énoncé, rangés à côté de « Manche n / N »
// dès le Débat. Au Tour de parole (et à Rejoindre), la règle est au centre de la table : l'en-tête garde
// sa place, invisible, pour que la table ne change pas de taille d'une étape à l'autre.
function stageHeadRuleHtml(rule, onTable) {
  const morph = (name) => (onTable ? "" : `data-morph="${name}"`);
  return `
    <div class="stage-head-rule ${onTable ? "is-placeholder" : ""}" ${onTable ? 'aria-hidden="true"' : ""}>
      <div class="stage-head-card" ${morph("card")}>${backImg(rule, "back", { small: true, lazy: false })}</div>
      <div class="stage-head-text">
        <p class="round-theme rule-name round-theme--${rule.id}" ${morph("rule")}><span>${t("rule.n", { id: rule.id })}</span> ${esc(ruleText(rule, "theme"))}</p>
        <p class="stage-head-summary" ${morph("summary")}>${esc(ruleText(rule, "summary"))}</p>
      </div>
    </div>`;
}

function viewHostStage(code, game, state, deal, result, url) {
  const coop = game.mode === "coop";
  const phase = stagePhase(state, result);
  const lastRound = state.round >= game.rounds;
  const rule = deal.rule;
  setStage("round");
  const outNames = state.eliminated.map((seat) => esc(playerName(state, seat))).join(", ");

  const body = {
    // Rejoindre et Tour de parole : la même table de jeu que les étapes suivantes, les joueurs déjà
    // assis autour. Au centre, le QR code, puis la règle d'or et le joueur qui commence.
    join: () => {
      const seats = playSeatsHtml(state, deal, { minis: false });
      return `
      <div class="play play--join">
        <div class="play-table play-table--r${rule.id}">
          ${seats.top}
          <div class="play-center stage-join">
            ${qrSlot(url, t("host.qr"), 6, "stage-qr")}
            <div class="stage-join-text">
              ${gameTitle(code) ? `<p class="stage-kicker">${esc(gameTitle(code))}</p>` : ""}
              <h2 class="stage-title">${t(state.round > 1 ? "stage.joinNext" : "stage.join", { round: state.round })}</h2>
              <p class="stage-lead">${tt(state.round > 1 ? "host.reminder" : "stage.joinHint", { round: state.round })}</p>
              <p class="label">${t("host.code")}</p>
              <p class="code stage-code">${esc(prettyCode(code))}</p>
            </div>
          </div>
          ${seats.bottom}
        </div>
      </div>`;
    },
    talk: () => {
      const seats = playSeatsHtml(state, deal, { ranks: true, lit: deal.starter });
      return `
      <div class="play play--talk">
        <div class="play-table play-table--r${rule.id}">
          ${seats.top}
          <div class="play-center stage-talk">
            <div class="stage-back-wrap" data-morph="card">${backImg(rule, "back stage-back", { lazy: false })}</div>
            <div>
              <p class="round-theme rule-name round-theme--${rule.id} stage-rule" data-morph="rule"><span>${t("rule.n", { id: rule.id })}</span> ${esc(ruleText(rule, "theme"))}</p>
              <p class="stage-summary" data-morph="summary">${esc(ruleText(rule, "summary"))}</p>
              <h2 class="stage-title stage-starter"><span class="emoji">${uiIcon("mic")} </span>${t("stage.starts", { name: esc(playerName(state, deal.starter)) })}</h2>
              <p class="stage-lead">${tt(coop ? "stage.talkCoop" : "stage.talkCompet")}</p>
            </div>
          </div>
          ${seats.bottom}
        </div>
      </div>`;
    },
    debate: () =>
      coop
        ? readCardsHtml(state, deal)
        : `
      <div class="stage-debate">
        <h2 class="visually-hidden">${t("stage.phase.debate")}</h2>
        ${timerHtml(coop)}
        <p class="stage-lead">${tt(coop ? "stage.debateCoop" : "stage.debateCompet")}</p>
        ${outNames ? `<p class="stage-out">${t(coop ? "stage.cleared" : "stage.eliminated", { names: outNames })}</p>` : ""}
      </div>`,
    vote: () =>
      coop
        ? readCardsHtml(state, deal, { phase: "vote" })
        : `
      <div class="stage-vote">
        <h2 class="stage-title">${t(coop ? "stage.voteCoop" : "stage.voteCompet")}</h2>
        <p class="stage-lead">${tt("stage.voteHintCompet")}</p>
        <ul class="stage-players">
          ${deal.roles.map((r) => stagePlayer(state, r, coop, false)).join("")}
        </ul>
      </div>`,
    result: () =>
      coop && isTable()
        ? verdictResultHtml(state, deal, result)
        : coop
        ? readCardsHtml(state, deal, { phase: "result", result })
        : `
      <div class="stage-result">
        ${resultBanner(result, "h2", state.results[state.round]).replace('class="banner', 'class="stage-banner banner')}
        <ul class="stage-players stage-players--roles">
          ${deal.roles.map((r) => stagePlayer(state, r, coop, true)).join("")}
        </ul>
        <p><button class="btn btn--primary stage-cta" id="debrief">${t("host.debrief")}</button></p>
      </div>`,
  }[phase]();

  const ctl = {
    phases: STAGE_PHASES,
    phase,
    label: (p) => t(`stage.phase.${p}`),
    // Phases inaccessibles : « Résultat » avant la fin de la manche, les autres une fois la manche jouée.
    // En coopératif, « Vote » attend que les cartes lues soient révélées au Débat : le vote les montre,
    // y passer avant reviendrait à les révéler sans le geste « Révéler les cartes ».
    locked: (p) => (result ? p !== "result" : p === "result" || (p === "vote" && coop && hostState(code).readRevealed !== state.round)),
    hint: (p) => (p === "vote" && !result ? t("stage.revealFirst") : ""),
    go: (p) => saveStagePhase(code, "phase", p, t(`stage.phase.${p}`)),
    after: result ? () => goDebrief(code, deal) : null,
  };

  app.innerHTML = `
    <section class="stage stage--${phase} stage--r${rule.id}">
      <header class="stage-head">
        <h1 data-morph="round">${t("round.title", { round: state.round, rounds: game.rounds })}</h1>
        ${stageHeadRuleHtml(rule, ["join", "talk"].includes(phase))}
        ${coop ? scoreTrackHtml(game, state, phase === "result") : teamScoreHtml(game, state.results)}
      </header>

      <div class="stage-body">${body}</div>

      ${stageNavHtml(ctl, {
        more: `
          <button class="btn btn--small" id="stage-guide">${t("stage.guide")}</button>
          <button class="btn btn--small" id="stage-names">${t(state.teams ? "stage.teamNames" : "stage.names")}</button>
          <button class="btn btn--small" id="seat-qrs">${tt("host.seatQrs")}</button>
          <button class="btn btn--small" id="copy">${t("host.copy")}</button>
          ${!result ? `<button class="btn btn--small" id="debrief">${t("host.reveal")}</button>` : ""}
          ${lastRound ? `<a class="btn btn--small" href="#/end/${code}" id="finish">${t("host.results")}</a>` : `<button class="btn btn--small" id="end-now">${t("host.endNow")}</button>`}
          ${timerOptionsHtml()}`,
      })}
    </section>`;

  app.querySelectorAll(".stage-players").forEach((ul) => stageCols(ul, deal.roles.length));
  document.getElementById("stage-names").addEventListener("click", () => editNames(code, game));
  document.getElementById("stage-guide").addEventListener("click", () => showGuideQr(code, game));
  document.getElementById("reveal-cards")?.addEventListener("click", () => revealReadCards(code));
  fitVerdict(app);
  document.getElementById("verdict-reread")?.addEventListener("click", (e) => {
    const reread = e.currentTarget.getAttribute("aria-pressed") !== "true";
    e.currentTarget.setAttribute("aria-pressed", String(reread));
    app.querySelectorAll(".verdict-card").forEach((card) => turnVerdictCard(card, !reread));
  });
  bindStageNav(ctl);
  bindHost(code, game, deal, result, url);
  fitReadCards(); // après le minuteur, dont le cadran fixe la hauteur de l'en-tête
  // Résultat en panorama : la carte undercover est amenée au milieu de l'écran.
  const list = app.querySelector(".play--result .read-cards.is-panorama");
  const uc = list?.querySelector(".read-card.is-undercover");
  if (uc) list.scrollLeft = uc.offsetLeft - list.offsetLeft - (list.clientWidth - uc.offsetWidth) / 2;
}

// Au vidéoprojecteur, « Résultat » a déjà montré la carte undercover et dit pourquoi elle enfreint la
// règle : le débrief s'ouvre sur les bonnes pratiques. Avec deux undercovers, l'explication de chaque
// carte n'a pas été donnée : il s'ouvre sur les cartes undercover.
function goDebrief(code, deal) {
  if (isTable() && deal.undercovers.length === 1) {
    const s = hostState(code);
    s.stageDebrief = { round: s.round, phase: "civ" };
    saveHostState(code, s);
  }
  go(`#/debrief/${code}`);
}

// --- Verdict : la carte désignée, en grand, que l'on retourne ---------------------------------
// Une carte de deux faces : sa pratique, et ce qu'elle cache (undercover, en rouge, ou hors de cause).
const MASK = `<svg class="verdict-mask" viewBox="0 0 64 34" aria-hidden="true"><path fill-rule="evenodd" fill="currentColor" d="M6 15C8 6 20 4 32 10C44 4 56 6 58 15C58 25 46 29 38 23C35 21 29 21 26 23C18 30 6 25 6 15ZM14 16.5C14 13 18.5 11.5 25 13.5C27 16 26 20 21 20.5C17 21 14 19.5 14 16.5ZM50 16.5C50 13 45.5 11.5 39 13.5C37 16 38 20 43 20.5C47 21 50 19.5 50 16.5Z"/></svg>`;
function verdictCardHtml(rule, r, name, turned) {
  const uc = r.role === "undercover";
  return `
    <div class="verdict-card ${turned ? "is-turned" : ""}">
      <div class="verdict-inner">
        <div class="verdict-front" ${turned ? 'aria-hidden="true"' : ""}>${cardHtml({ ruleId: rule.id, card: r.card, medal: true })}</div>
        <div class="verdict-back verdict-back--${uc ? "uc" : "ok"}" ${turned ? "" : 'aria-hidden="true"'}>${uc ? MASK : uiIcon("check", "verdict-mask")}<strong>${t(uc ? "role.undercoverCoop" : "host.cleared")}</strong></div>
      </div>
      <span class="verdict-name">${esc(name)}</span>
    </div>`;
}
function turnVerdictCard(card, turned) {
  card.classList.toggle("is-turned", turned);
  card.querySelector(".verdict-front").toggleAttribute("aria-hidden", turned);
  if (turned) card.querySelector(".verdict-front").setAttribute("aria-hidden", "true");
  if (turned) card.querySelector(".verdict-back").removeAttribute("aria-hidden");
  else card.querySelector(".verdict-back").setAttribute("aria-hidden", "true");
}

// Texte réduit tant qu'il déborde de la carte.
function fitVerdict(root) {
  root.querySelectorAll(".verdict-front .card-text").forEach((el) => {
    let size = parseFloat(getComputedStyle(el).fontSize);
    const min = size * 0.6;
    while (size > min && el.scrollHeight > el.clientHeight + 1) el.style.fontSize = `${(size -= 1)}px`;
  });
}

// Étape « Résultat » : la carte undercover retournée, les points gagnés et pourquoi elle enfreint la règle.
function verdictResultHtml(state, deal, result) {
  const ucs = deal.roles.filter((r) => r.role === "undercover");
  const found = result === "found";
  const points = found ? Number(state.results[state.round]) || 0 : 0;
  return `
    <div class="verdict verdict--result ${ucs.length > 1 ? "verdict--pair" : ""}">
      <div class="verdict-cards">${ucs.map((r) => verdictCardHtml(deal.rule, r, playerName(state, r.seat), true)).join("")}</div>
      <div class="verdict-side">
        <h2 class="verdict-title">${t(found ? "verdict.found" : "verdict.revealed", { n: ucs.length })}</h2>
        ${found ? `<p class="verdict-points">${tokensHtml(points, COOP_MAX_POINTS)}<span>${t(`verdict.points${points}`)}</span></p>` : ""}
        ${ucs.length === 1 ? `<p class="verdict-text">${esc(cardText(ucs[0].card, "why"))}</p>` : ""}
        <div class="verdict-actions">
          <button class="btn btn--primary" id="debrief">${t(ucs.length === 1 ? "verdict.practices" : "host.debrief")}</button>
          <button class="btn" id="verdict-reread" aria-pressed="false">${t("verdict.reread", { n: ucs.length })}</button>
        </div>
      </div>
    </div>`;
}

// Jetons de points : dorés s'ils sont gagnés, en creux sinon. Décoratifs : le total est écrit à côté.
function tokensHtml(on, total) {
  return `<span class="tokens" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<span class="token ${i < on ? "is-on" : ""}"></span>`).join("")}</span>`;
}

// Vote au vidéoprojecteur : la carte touchée vient en grand au centre ; l'équipe confirme en la
// retournant. L'écran ne change pas pendant ce temps : l'en-tête, le cadre et la barre d'étapes de la
// manche restent en place dessous (.is-verdict), seuls la carte et le texte à côté évoluent.
const VERDICT_MS = 900; // durée du retournement (css/table.css)
let verdictEnd = 0; // jusque-là, la touche « suivant » de la télécommande est ignorée
function openVerdict(code, game, deal, seat) {
  const r = deal.roles[seat - 1];
  const name = playerName(hostState(code), seat);
  const under = app.querySelector(".stage");
  openModal(`
    <div class="verdict stage--r${deal.rule.id}">
      <div class="verdict-cards">${verdictCardHtml(deal.rule, r, name, false)}</div>
      <div class="verdict-side">
        <h2 class="verdict-title">${tt("verdict.title")}</h2>
        <p class="verdict-text">${t("verdict.lead")}</p>
        <div class="verdict-actions">
          <button class="btn btn--primary" id="verdict-turn">${t("verdict.turn")}</button>
          <button class="btn" data-close>${t("verdict.other")}</button>
        </div>
      </div>
    </div>`);
  under.classList.add("stage--result", "is-verdict");
  onModalClosed = () => under.classList.remove("stage--result", "is-verdict");
  fitVerdict(modal);
  const box = modal.querySelector(".verdict");
  document.getElementById("verdict-turn").onclick = () => {
    const state = hostState(code);
    if (state.finished || state.eliminated.includes(seat)) return closeModal();
    const result = designate(code, game, deal, seat, state);
    const card = box.querySelector(".verdict-card");
    const side = box.querySelector(".verdict-side");
    verdictEnd = performance.now() + VERDICT_MS;
    if (result) {
      // Undercover : l'écran « Résultat » prend place tout de suite, et la carte s'y retourne.
      const from = card.getBoundingClientRect();
      onModalClosed = null;
      closeModal(false);
      render();
      document.getElementById("debrief")?.focus({ preventScroll: true });
      announce(app.querySelector(".verdict-side").textContent.replace(/\s+/g, " ").trim());
      if (motionAllowed()) arriveVerdict(deal, seat, from, side);
      return;
    }
    // Sinon la manche continue : l'écran du dessous se met à jour à la fermeture (bouton ou Échap).
    onModalClosed = render;
    const uc = r.role === "undercover";
    const old = side.cloneNode(true);
    side.innerHTML = `
      <h2 class="verdict-title">${t(uc ? "verdict.found" : "verdict.cleared", { n: 1 })}</h2>
      <p class="verdict-text">${clearedText(deal, hostState(code), r, name)}</p>
      <div class="verdict-actions"><button class="btn btn--primary" data-close>${t("verdict.resume")}</button></div>`;
    side.querySelector("button").focus({ preventScroll: true });
    announce(side.textContent.replace(/\s+/g, " ").trim());
    turnVerdictCard(card, true);
    if (motionAllowed()) swapVerdictSide(side, old);
  };
}

// Le texte précédent s'efface pendant que la carte tourne ; le nouveau arrive avec la face découverte.
function swapVerdictSide(side, old) {
  const box = document.createElement("div");
  box.className = "verdict-side verdict-side--old";
  box.setAttribute("aria-hidden", "true");
  box.inert = true;
  box.innerHTML = old.innerHTML;
  box.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  side.after(box);
  box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, easing: "ease-out", fill: "forwards" }).finished.catch(() => {}).then(() => box.remove());
  side.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 250, easing: "ease-out", fill: "backwards" });
}

// Écran « Résultat » juste après la désignation : la carte part de sa position dans la fenêtre du verdict,
// côté pratique, et se retourne. Avec deux undercovers, elle rejoint sa place à côté de l'autre.
function arriveVerdict(deal, seat, from, old) {
  const cards = [...app.querySelectorAll(".verdict-card")];
  const card = cards[deal.roles.filter((r) => r.role === "undercover").findIndex((r) => r.seat === seat)];
  if (!card) return;
  // D'abord : coupe l'apparition habituelle des étapes, qui ferait clignoter la carte et fausserait sa position.
  app.querySelector(".stage").classList.add("is-arriving");
  const to = card.getBoundingClientRect();
  const opts = { duration: VERDICT_MS, easing: "cubic-bezier(0.3, 0.1, 0.2, 1)", fill: "backwards" };
  if (Math.abs(from.width - to.width) > 1 || Math.abs(from.left - to.left) > 1 || Math.abs(from.top - to.top) > 1) {
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    card.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${from.width / to.width})` }, { transform: "none" }], opts);
  }
  const inner = card.querySelector(".verdict-inner");
  inner.animate([{ transform: "rotateY(0deg) rotate(0deg)" }, { transform: getComputedStyle(inner).getPropertyValue("--turned") }], opts);
  cards.filter((c) => c !== card).forEach((c) => c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 400, fill: "backwards" }));
  swapVerdictSide(app.querySelector(".verdict-side"), old);
}
// Télécommande de présentation : « suivant » appuie sur le bouton mis en avant de la scène du verdict.
document.addEventListener("keydown", (e) => {
  if (!["ArrowRight", "PageDown"].includes(e.key) || modal.hidden || e.repeat || performance.now() < verdictEnd) return;
  const main = modal.querySelector(".verdict .btn--primary");
  if (!main) return;
  e.preventDefault();
  main.click();
});

// QR du guide, distinct de celui des joueurs : l'animateur le scanne avec son téléphone.
function showGuideQr(code, game) {
  openModal(`
    <h2>${t("stage.guide")}</h2>
    ${qrSlot(guideUrl(code, hostState(code).names, game.players), t("stage.guideQr"), 8, "qr--big")}
    <p class="small">${t("stage.guideHint")}</p>
    <div class="actions"><button class="btn btn--primary" data-close>${t("common.close")}</button></div>`);
}

// Prénoms modifiables pendant la partie (vidéoprojecteur) : ils sont intégrés aux QR codes, comme
// depuis la liste des joueurs de l'écran habituel.
function editNames(code, game) {
  const s = hostState(code);
  const [placeholder, label] = s.teams ? ["team.n", "team.nameLabel"] : ["player.n", "player.nameLabel"];
  openModal(`
    <h2>${t(s.teams ? "stage.teamNames" : "stage.names")}</h2>
    <form id="names-form" class="names-form">
      <ol class="name-list">
        ${Array.from(
          { length: game.players },
          (_, i) => `<li><input class="name-input" name="${i + 1}" maxlength="${MAX_NAME_LENGTH}" autocomplete="off"
            value="${esc(s.names[i + 1] || "")}" placeholder="${t(placeholder, { n: i + 1 })}" aria-label="${t(label, { n: i + 1 })}"></li>`
        ).join("")}
      </ol>
      <div class="actions">
        <button class="btn btn--primary" type="submit">${t("stage.namesSave")}</button>
        <button class="btn" type="button" data-close>${t("common.cancel")}</button>
      </div>
    </form>`);
  document.getElementById("names-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const state = hostState(code);
    for (const input of e.target.querySelectorAll("input")) {
      const name = cleanName(input.value);
      if (name) state.names[input.name] = name;
      else delete state.names[input.name];
    }
    saveHostState(code, state);
    closeModal(false);
    render();
    announce(t(state.teams ? "stage.teamNamesSaved" : "stage.namesSaved"));
  });
}

// Débrief au vidéoprojecteur, cartes undercover et cartes des équipiers : la même table de jeu, vue de
// biais, que pendant le Débat et le Vote. Le titre de l'étape est derrière la table (play-back), les
// cartes sont posées à plat par-dessus, face visible, avec le nom de qui les avait (read-cards,
// fitReadCards). La carte undercover est entourée de rouge, comme au Résultat, avec à sa droite un
// encart qui dit pourquoi elle enfreint la règle. Plusieurs undercovers : carte, encart, carte,
// encart… en panorama.
function debriefTableHtml(rule, title, cards, { coop, note = "" }) {
  const items = cards
    .map(
      ({ card, label, uc, why }) => `
        <li class="read-card is-flipped ${uc ? "is-undercover" : ""}">
          <div class="flip"><div class="flip-inner">
            <div class="flip-face flip-back" aria-hidden="true">${backImg(rule, "back", { lazy: false })}</div>
            <div class="flip-face flip-front">${cardHtml({ ruleId: rule.id, card, label, medal: isTable() })}</div>
          </div></div>
          ${uc ? `<span class="read-card-tag">${tm(coop, "role.undercover")}</span>` : ""}
        </li>
        ${why ? `<li class="read-why"><p class="why"><strong class="read-why-title">${t("card.why")}</strong> ${esc(why)}</p></li>` : ""}`
    )
    .join("");
  return `
    <div class="stage-debate stage-debate--cards play play--tilted play--debrief">
      <div class="play-back"><div class="play-top">${note}<h2 class="play-title">${title}</h2></div></div>
      <div class="play-table play-table--r${rule.id} is-revealed"><span class="play-far" aria-hidden="true"></span></div>
      <ul class="read-cards is-revealed" aria-label="${title}">${items}</ul>
    </div>`;
}

// Débrief au vidéoprojecteur : une étape à la fois (voir l'en-tête de cette section).
function viewDebriefStage(code, game, deal, shown, { label, holders, distributed, action, unplayed, review }) {
  const rule = deal.rule;
  const s = hostState(code);
  // Partie terminée : on revoit les cartes, sans l'étape Discussion.
  const phases = review ? STAGE_DEBRIEF.filter((p) => p !== "talk") : STAGE_DEBRIEF;
  const phase = s.stageDebrief?.round === shown && phases.includes(s.stageDebrief.phase) ? s.stageDebrief.phase : "uc";
  const stepLabel = (p) => (p === "uc" ? tm(game.mode === "coop", "stage.debrief.uc") : t(`stage.debrief.${p}`));
  setStage("debrief");

  const body = {
    uc: () =>
      debriefTableHtml(
        rule,
        tm(game.mode === "coop", "debrief.undercovers", { n: deal.undercovers.length }),
        deal.undercovers.map((u) => ({ card: u, label: holders(u), uc: true, why: cardText(u, "why") })),
        { coop: game.mode === "coop", note: unplayed ? `<p class="stage-out">${t("debrief.unplayedNote")}</p>` : "" }
      ),
    civ: () => debriefTableHtml(rule, tm(game.mode === "coop", "debrief.civilians"), distributed.map((c) => ({ card: c, label: holders(c) })), { coop: game.mode === "coop" }),
    talk: () => `
      <div class="stage-questions">
        <div>
          <h2 class="stage-title">${t("debrief.questions")}</h2>
          <p class="stage-question">${esc(ruleText(rule, "question"))}</p>
          <ul class="stage-more-questions">
            <li>${t("debrief.q2")}</li>
            <li>${t("debrief.q4")}</li>
          </ul>
        </div>
        ${timerHtml(game.mode === "coop", "debrief")}
      </div>`,
  }[phase]();

  const ctl = {
    phases,
    phase,
    label: stepLabel,
    locked: () => false,
    go: (p) => saveStagePhase(code, "stageDebrief", { round: shown, phase: p }, stepLabel(p)),
    after: () => app.querySelector(".stage-end .stage-main")?.click(),
  };

  app.innerHTML = `
    <section class="stage stage--debrief-${phase} stage--r${rule.id}">
      <header class="stage-head">
        <h1>${t("round.title", { round: shown, rounds: game.rounds })} <span class="stage-head-step">${t(unplayed ? "debrief.unplayed" : "debrief.label")}</span></h1>
        ${stageHeadRuleHtml(rule, false)}
        ${game.mode === "coop" ? scoreTrackHtml(game, s) : teamScoreHtml(game, s.results)}
      </header>
      <div class="stage-body">${body}</div>
      ${
        // L'action qui quitte le débrief n'est mise en avant qu'à la dernière étape : avant, un clic
        // distrait sauterait la discussion.
        stageNavHtml(ctl, { main: action(phase === phases.at(-1)), more: timerOptionsHtml() })
      }
    </section>`;

  fitReadCards();
  if (phase === "talk") mountTimer(`debrief:${code}:${shown}`, "debrief");
  bindStageNav(ctl);
  document.getElementById("debrief-next")?.addEventListener("click", () => startNextRound(code, game));
}

// Fin de partie en un écran, sur la table : le score en jetons, les règles d'or travaillées en cartes et le
// QR code des résultats.
function tableEndHtml(code, game, results, shareUrl) {
  const score = teamScore(game, results);
  const coop = game.mode === "coop";
  const found = Object.values(results).filter((r) => /^[1-9]$/.test(r)).length;
  const ratio = score.max ? score.points / score.max : 0;
  const rules = playedRules(game, results);
  return `
    <div class="table-end">
      <div class="table-end-main">
        <h2 class="verdict-title">${coop && found ? t("verdict.found", { n: found }) : t("end.title")}</h2>
        ${
          !coop
            ? `<p class="verdict-points"><span>${t("score.camps", { civilians: score.civilians, undercover: score.undercover })}</span></p>`
            : score.max
              ? `<p class="verdict-points">${tokensHtml(score.points, score.max)}<span>${t("score.points", { points: score.points, max: score.max })}</span></p>
                 <p class="verdict-text">${t(ratio >= 0.8 ? "score.excellent" : ratio >= 0.5 ? "score.good" : "score.tough")}</p>`
              : `<p class="verdict-text">${t("score.noRounds")}</p>`
        }
        ${
          rules.length
            ? `<ul class="table-end-rules table-end-rules--${rules.length > 2 ? "many" : "few"}" aria-label="${t("end.takeaways")}">
                ${rules
                  .map((rule) =>
                    rules.length > 2
                      ? `<li>${backImg(rule, "back", { lazy: false })}</li>`
                      : `<li>${backImg(rule, "back", { small: true, lazy: false })}<div><strong class="rule-name">${esc(ruleText(rule, "theme"))}</strong><p>${esc(ruleText(rule, "summary"))}</p></div></li>`
                  )
                  .join("")}
              </ul>`
            : ""
        }
        <div class="verdict-actions">
          <a class="btn btn--primary" href="#/host">${t("setup.title")}</a>
          ${
            needsDeclareLink(code)
              ? `<a class="btn" href="${esc(declarationUrl(DECLARATION_FORM_URL, { date: new Date(), edition: game.edition, players: game.players, code }))}" target="_blank" rel="noopener noreferrer">${t("end.declare")}</a>`
              : ""
          }
        </div>
      </div>
      <div class="table-end-share">
        ${qrSlot(shareUrl, t("end.qr"), 6, "stage-qr")}
        <h3>${t("end.share")}</h3>
        <p>${t("end.shareHint")}</p>
      </div>
    </div>`;
}

// Fin de partie au vidéoprojecteur : score, récapitulatif des manches, puis QR code des résultats.
function viewEndStage(code, game, state, results, shareUrl) {
  setStage("end"); // avant tout : isTable() en dépend
  // Aucune manche jouée : rien à retenir, l'étape disparaît plutôt que de montrer un écran vide.
  // Sur la table, « Score » réunit le score, les règles travaillées et le QR code en un seul écran.
  const phases = isTable() ? ["score", "rounds"] : STAGE_END.filter((p) => p !== "rules" || takeawaysHtml(game, results));
  const phase = phases.includes(state.stageEnd) ? state.stageEnd : "score";
  const body = {
    score: () => isTable() ? tableEndHtml(code, game, results, shareUrl) : `<div class="stage-score">${teamScoreHtml(game, results, true)}</div>`,
    // Au vidéoprojecteur, personne ne touche l'écran : pas d'indication « Touchez une manche ».
    rounds: () => `<div class="stage-rounds">${recapHtml(game, state.names, results, null, (round) => `#/debrief/${code}/${round}`, false)}</div>`,
    rules: () => `<div class="stage-takeaways">${takeawaysHtml(game, results)}</div>`,
    share: () => `
      <div class="stage-join">
        ${qrSlot(shareUrl, t("end.qr"), 6, "stage-qr")}
        <div>
          <h2 class="stage-title">${t("end.share")}</h2>
          <p class="stage-lead">${t("end.shareHint")}</p>
        </div>
      </div>`,
  }[phase]();

  const ctl = {
    phases,
    phase,
    label: (p) => t(isTable() && p === "score" ? "stage.end.share" : `stage.end.${p}`),
    locked: () => false,
    go: (p) => saveStagePhase(code, "stageEnd", p, t(`stage.end.${p}`)),
  };

  app.innerHTML = `
    <section class="stage stage--end-${phase}">
      <header class="stage-head">
        <h1>${t("end.title")}</h1>
        <p class="label">${t("end.game", { code: esc(prettyCode(code)) })}</p>
      </header>
      <div class="stage-body">${body}</div>
      ${stageNavHtml(ctl, {
        // Pas d'action principale : « Nouvelle partie » effacerait l'écran avant que les joueurs aient
        // scanné le QR code des résultats (dernière étape). Elle reste dans « Menu ».
        more: `
          <a class="btn btn--small" href="#/host">${t("setup.title")}</a>
          <button class="btn btn--small" id="copy-results">${t("end.copy")}</button>
          ${
            needsDeclareLink(code)
              ? `<a class="btn btn--small" href="${esc(declarationUrl(DECLARATION_FORM_URL, { date: new Date(), edition: game.edition, players: game.players, code }))}"
                  target="_blank" rel="noopener noreferrer">${t("end.declare")}</a>`
              : ""
          }
          <a class="btn btn--small" href="#/">${t("common.backHome")}</a>`,
      })}
    </section>`;
  bindStageNav(ctl);
}

// Ordre de parole : le joueur qui commence, puis les places suivantes (retour à la place 1 après la dernière).
function speakingOrder(deal) {
  const n = deal.roles.length;
  return Array.from({ length: n }, (_, i) => ((deal.starter - 1 + i) % n) + 1);
}

// Places autour de la table de jeu (vidéoprojecteur), dans l'ordre de parole : en bas de gauche à
// droite, puis en haut de droite à gauche. Décoratives (les prénoms figurent aussi ailleurs à l'écran),
// donc masquées aux lecteurs d'écran. data-order : rang dans l'ordre de parole, pour retrouver la carte
// de chacun. Options : cartes posées face cachée (minis), rang affiché (ranks), joueur mis en avant
// (lit : numéro de place).
function playSeatsHtml(state, deal, { minis = true, ranks = false, lit = 0 } = {}) {
  const order = speakingOrder(deal);
  const color = (seatNo) => (teamColor(state, seatNo) < 0 ? "" : `data-team-color="${teamColor(state, seatNo)}"`);
  const seat = (seatNo, i) => `
    <li class="play-seat ${state.eliminated.includes(seatNo) ? "is-out" : ""} ${seatNo === lit ? "is-lit" : ""}" data-order="${i}" ${color(seatNo)}>
      <span class="play-seat-name">${ranks ? `<span class="play-seat-rank">${i + 1}</span>` : ""}${esc(playerName(state, seatNo))}</span>
      ${minis ? `<span class="play-mini play-mini--tilt${i % 4}">${backImg(deal.rule, "back", { small: true })}</span>` : ""}
    </li>`;
  const half = Math.ceil(order.length / 2);
  return {
    top: `<ol class="play-seats play-seats--top" aria-hidden="true">${order.slice(half).map((s, i) => seat(s, half + i)).join("")}</ol>`,
    bottom: `<ol class="play-seats play-seats--bottom" aria-hidden="true">${order.slice(0, half).map((s, i) => seat(s, i)).join("")}</ol>`,
  };
}

// Vidéoprojecteur, mode coopératif, phase « Débat » : une table de jeu, à la couleur de la règle d'or,
// sous un minuteur compact. Les joueurs y sont assis dans l'ordre de parole (en bas de gauche à droite,
// puis en haut de droite à gauche), chacun avec sa carte lue posée face cachée devant lui. « Révéler les
// cartes » (au centre de la table) les fait glisser au milieu, côte à côte dans l'ordre de parole, puis
// les retourne (revealReadCards). Sous une carte désignée, « Disculpé » (on désigne dans la phase
// « Vote »). Si elles ne tiennent pas sur la largeur, elles défilent en panorama (fitReadCards).
function readCardsHtml(state, deal, { phase = "debate", result = null } = {}) {
  const debate = phase === "debate";
  const revealed = !debate || state.readRevealed === state.round;
  const rule = deal.rule;
  const order = speakingOrder(deal);
  const cards = order
    .map((seat) => {
      const r = deal.roles[seat - 1];
      const out = state.eliminated.includes(seat);
      // Résultat : la carte undercover est rouge et désignée comme telle, les autres s'estompent.
      const uc = phase === "result" && r.role === "undercover";
      const name = esc(playerName(state, seat));
      return `
        <li class="read-card ${revealed ? "is-flipped" : ""} ${phase === "result" ? (uc ? "is-undercover" : "is-civilian") : ""} ${out ? "is-out" : ""}">
          <div class="flip"><div class="flip-inner">
            <div class="flip-face flip-back" ${revealed ? 'aria-hidden="true"' : ""}>${backImg(rule, "back", { lazy: false })}</div>
            <div class="flip-face flip-front" ${revealed ? "" : 'aria-hidden="true"'}>${cardHtml({ ruleId: rule.id, card: r.card, label: playerName(state, seat), medal: isTable() })}</div>
          </div></div>
          ${uc ? `<span class="read-card-tag">${t("role.undercoverCoop")}</span>` : ""}
          ${
            // Vote : on désigne en touchant la carte (bouton posé sur toute la carte).
            phase === "vote" && !out
              ? `<button class="read-card-pick" data-eliminate="${seat}" aria-label="${t("stage.designateAria", { name })}"></button>`
              : ""
          }
          ${
            // Dès qu'un joueur est hors de cause, chaque carte réserve la ligne de la mention : toutes
            // restent alignées au milieu de la table.
            out
              ? `<p class="read-card-foot"><span class="stage-status">${t(r.role === "undercover" ? "host.unmasked" : "host.cleared")}</span></p>`
              : state.eliminated.length
                ? '<p class="read-card-foot" aria-hidden="true"></p>'
                : ""
          }
        </li>`;
    })
    .join("");
  const top = {
    debate: () => `<h2 class="visually-hidden">${t("stage.phase.debate")}</h2>
      <div class="stage-debate-top">${timerHtml(true, "debate", { locked: !revealed })}</div>`,
    vote: () => `<div class="play-top">
        <h2 class="play-title">${t("stage.voteCoop")}</h2>
      </div>`,
    result: () => `<div class="play-top">
        ${resultBanner(result, "h2", state.results[state.round]).replace('class="banner', 'class="stage-banner banner')}
        <button class="btn btn--primary" id="debrief">${t("host.debrief")}</button>
      </div>`,
  }[phase]();
  // La table, vue de biais (play--tilted) : ce qui était caché derrière elle (minuteur, titre du vote,
  // verdict) apparaît au-dessus de son bord du fond (play-back). Les cartes lues sont posées à plat
  // par-dessus la table, en panorama (read-cards).
  const seats = debate ? playSeatsHtml(state, deal) : { top: "", bottom: "" };
  return `
    <div class="stage-debate stage-debate--cards play play--tilted play--${phase}">
      <div class="play-back">${top}</div>
      <div class="play-table play-table--r${rule.id} ${revealed ? "is-revealed" : ""}">
        <span class="play-far" aria-hidden="true"></span>
        ${seats.top}
        ${revealed ? "" : `<button class="btn btn--primary play-reveal" id="reveal-cards">${t("stage.revealCards")}</button>`}
        ${seats.bottom}
      </div>
      <ul class="read-cards ${revealed ? "is-revealed" : ""}" aria-label="${t("stage.readCards")}">${cards}</ul>
    </div>`;
}

// Caméra basculée : bord du fond de la table à l'écran (--horizon, haut de ce qui est derrière la
// table) et haut des cartes posées par-dessus (--cards-top). Calculé pour l'angle final, et non mesuré :
// pendant le mouvement de caméra, followHorizon suit le bord image par image.
function fitPlay() {
  const play = app.querySelector(".play--tilted");
  const table = play?.querySelector(".play-table");
  if (!table) return;
  const cs = getComputedStyle(play);
  const P = parseFloat(cs.perspective) || 1e6;
  const y0 = parseFloat(cs.perspectiveOrigin.split(" ")[1]) || 0;
  const a = (parseFloat(getComputedStyle(table).getPropertyValue("--table-tilt")) * Math.PI) / 180 || 0;
  const H = table.offsetHeight, T = table.offsetTop;
  const y = y0 + (T + H - H * Math.cos(a) - y0) * (P / (P + H * Math.sin(a)));
  play.style.setProperty("--horizon", `${Math.max(0, y)}px`);
  play.style.setProperty("--cards-top", `${Math.max(0, y - 8)}px`);
}
function followHorizon(play, ms) {
  const far = play.querySelector(".play-far");
  if (!far) return;
  const end = performance.now() + ms;
  const step = () => {
    if (!play.isConnected) return;
    if (performance.now() >= end) return fitPlay();
    play.style.setProperty("--horizon", `${Math.max(0, far.getBoundingClientRect().top - play.getBoundingClientRect().top)}px`);
    requestAnimationFrame(step);
  };
  step();
}

// Taille des cartes, posées à plat par-dessus la table : toutes si elles tiennent sur la largeur ;
// sinon une taille qui laisse voir 5 cartes entières et le début de la 6e, et le panorama défile pour
// les suivantes. Jamais plus haut que la place sous le minuteur ; le texte de chaque carte se réduit
// pour tenir dans la carte.
const WHY_W = 1.5;
function fitReadCards() {
  fitPlay();
  const list = app.querySelector(".read-cards");
  if (!list) return;
  const items = [...list.children];
  const foot = list.querySelector(".read-card-foot");
  const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
  const pad = parseFloat(getComputedStyle(list).paddingTop) + parseFloat(getComputedStyle(list).paddingBottom);
  const maxH = Math.max(120, list.clientHeight - pad - (foot?.offsetHeight || 0) - gap / 2);
  const side = Math.max(24, innerWidth * 0.03); // marge de la page, de chaque côté
  // Débrief : une ou deux cartes seulement (undercover) gardent la taille des cartes de la manche.
  // Encart « pourquoi » : WHY_W fois la largeur d'une carte.
  const units = items.reduce((u, el) => u + (el.classList.contains("read-why") ? WHY_W : 1), 0);
  const n = list.closest(".play--debrief") ? Math.max(units, 5) : units;
  const fitW = (list.clientWidth - 2 * side - (items.length - 1) * gap) / n;
  const fiveW = (list.clientWidth - side - 5 * gap) / 5.35;
  // Sur la table, la face est un peu plus haute que le dos : plus de place pour le texte.
  const ratio = isTable() ? 1.62 : 893 / 640;
  const w = isTable() ? Math.min(maxH / 1.3, Math.max(fitW, fiveW)) : Math.min(maxH / ratio, Math.max(fitW, fiveW));
  const h = Math.min(maxH, w * ratio);
  list.style.setProperty("--card-h", `${h}px`);
  list.style.setProperty("--card-w", `${w}px`);
  const overflows = units * w + (items.length - 1) * gap > list.clientWidth - 2 * side + 1;
  list.classList.toggle("is-panorama", overflows);
  if (overflows) {
    list.tabIndex = 0;
    list.setAttribute("role", "region");
  } else {
    list.removeAttribute("tabindex");
    list.removeAttribute("role");
    list.scrollLeft = 0;
  }
  // Texte des cartes : une même taille pour toutes, à l'échelle de la carte (au moins 1 rem), réduite
  // jusqu'à 0,45 rem tant qu'une carte déborde.
  const cards = [...list.querySelectorAll(".flip-front .card")];
  let size = Math.max(1, (w * (isTable() ? 0.088 : 0.075)) / (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16));
  const whys = [...list.querySelectorAll(".read-why .why")];
  const apply = () => {
    cards.forEach((card) => (card.querySelector(".card-text").style.fontSize = `${size}rem`));
    whys.forEach((why) => (why.style.fontSize = `${size}rem`));
  };
  apply();
  // Sur la table, le prénom dépasse du bas de la carte : on mesure le texte, pas la carte.
  const boxes = isTable() ? cards.map((card) => card.querySelector(".card-text")) : cards;
  while (size > 0.45 && [...boxes, ...whys].some((el) => el.scrollHeight > el.clientHeight + 1)) {
    size -= 0.05;
    apply();
  }
  if (!list.dataset.bound) {
    list.dataset.bound = "1";
    dragScroll(list, "is-panorama");
    list.addEventListener(
      "wheel",
      (e) => {
        if (!list.classList.contains("is-panorama") || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
        e.preventDefault();
        list.scrollLeft += e.deltaY;
      },
      { passive: false }
    );
    list.addEventListener("keydown", (e) => {
      if (!list.classList.contains("is-panorama") || !["Home", "End"].includes(e.key)) return;
      e.preventDefault();
      list.scrollTo({ left: e.key === "Home" ? 0 : list.scrollWidth, behavior: motionAllowed() ? "smooth" : "auto" });
    });
  }
}
window.addEventListener("resize", () => {
  if (app.querySelector(".read-cards")) fitReadCards();
});

// Révélation : les cartes quittent la place de chaque joueur et glissent au milieu de la table (0,65 s,
// départs étalés sur 0,35 s), puis se retournent l'une après l'autre : 1 s pour l'ensemble, quel que
// soit le nombre de cartes (0,4 s par carte, départs répartis sur le reste). Sans animation en
// low-tech ou si l'appareil demande moins d'animations.
const FLIP_TOTAL = 1000;
const FLIP_ONE = 400;
const SLIDE_ONE = 650;
const SLIDE_SPREAD = 350;
function revealReadCards(code) {
  const s = hostState(code);
  s.readRevealed = s.round;
  saveHostState(code, s);
  const table = app.querySelector(".play-table");
  const list = app.querySelector(".read-cards");
  const items = [...list.children];
  // Position de départ de chaque carte : la carte posée devant son joueur, avant que la table change.
  const minis = [...app.querySelectorAll(".play-seat")].sort((a, b) => a.dataset.order - b.dataset.order).map((el) => el.querySelector(".play-mini"));
  const from = minis.map((m) => m.getBoundingClientRect());
  const tilt = minis.map((m) => getComputedStyle(m).rotate);
  table.classList.add("is-revealed");
  list.classList.add("is-revealed");
  document.getElementById("reveal-cards")?.remove();
  // Le vote devient accessible (barre du bas et flèche suivante).
  const vote = app.querySelector('.stage-dot[data-phase="vote"]');
  if (vote) {
    vote.disabled = false;
    vote.title = stage.label("vote");
  }
  const next = document.getElementById("stage-next");
  if (next) next.disabled = false;
  // Le minuteur du débat se lance aussi seulement une fois les cartes révélées.
  const toggle = document.getElementById("timer-toggle");
  if (toggle) {
    toggle.disabled = false;
    toggle.title = t("timer.shortcut");
  }
  fitReadCards();
  const flip = (item) => {
    item.classList.add("is-flipped");
    item.querySelector(".flip-back").setAttribute("aria-hidden", "true");
    item.querySelector(".flip-front").removeAttribute("aria-hidden");
  };
  if (motionAllowed()) {
    const slideStep = items.length > 1 ? SLIDE_SPREAD / (items.length - 1) : 0;
    const flipStep = items.length > 1 ? (FLIP_TOTAL - FLIP_ONE) / (items.length - 1) : 0;
    const panorama = list.classList.contains("is-panorama");
    // Hors panorama, les cartes en vol dépassent de la rangée : elle ne les coupe pas pendant le trajet.
    if (!panorama) list.style.overflow = "visible";
    // Les premières parties arrivent les premières : une carte encore en vol passe derrière celles déjà posées.
    items.forEach((item, i) => {
      item.style.position = "relative";
      item.style.zIndex = items.length - i;
    });
    const flights = items.map((item, i) => {
      const card = item.querySelector(".flip");
      const a = from[i];
      const b = card.getBoundingClientRect();
      if (!a?.width || !b.width) return Promise.resolve();
      const dx = a.left + a.width / 2 - (b.left + b.width / 2);
      const dy = a.top + a.height / 2 - (b.top + b.height / 2);
      const rot = tilt[i] && tilt[i] !== "none" ? tilt[i] : "0deg";
      return card.animate(
        [{ transform: `translate(${dx}px, ${dy}px) rotate(${rot}) scale(${a.width / b.width})` }, { transform: "none" }],
        { duration: SLIDE_ONE, delay: i * slideStep, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" }
      ).finished.catch(() => {});
    });
    Promise.all(flights).then(() => {
      list.style.overflow = "";
      items.forEach((item) => (item.style.position = item.style.zIndex = ""));
      items.forEach((item, i) => setTimeout(() => flip(item), i * flipStep));
    });
  } else items.forEach(flip);
  // Le focus passe au minuteur : c'est la suite logique (lancer le débat).
  document.getElementById("timer-toggle")?.focus();
  announce(t("stage.cardsRevealed"));
}

// Joueur de la phase « Vote » (bouton : désigner ou éliminer) ou de la phase « Résultat » (rôle révélé).
function stagePlayer(state, r, coop, revealed) {
  const out = state.eliminated.includes(r.seat);
  const name = esc(playerName(state, r.seat));
  const status = out ? t(coop ? (r.role === "undercover" ? "host.unmasked" : "host.cleared") : "host.eliminated") : "";
  const seat = `<span class="seat" aria-hidden="true">${r.seat}</span>`;
  if (revealed || out) {
    const role = revealed ? `<span class="role role--${r.role}">${tm(coop, `role.${r.role}`)}</span>` : "";
    return `<li class="stage-player stage-player--out ${out && !coop ? "out" : ""}">${seat}<span class="stage-player-name">${name}</span>${role}${status ? `<span class="stage-status">${status}</span>` : ""}</li>`;
  }
  return `<li class="stage-player">
      <button class="stage-player-btn" data-eliminate="${r.seat}" aria-label="${t(coop ? "stage.designateAria" : "stage.eliminateAria", { name })}">${seat}<span class="stage-player-name">${name}</span></button>
    </li>`;
}

// Une manche interrompue sans vainqueur est marquée « révélée » (sans points).
function closeRound(s, mark) {
  if (!s.results[s.round]) s.results[s.round] = mark;
  if (!s.finished) s.finished = "revealed";
}

// Passe à la manche suivante et affiche l'écran de l'animateur, depuis l'animation ou le débrief.
// replaceState : le retour arrière ne ramène pas au débrief, qui montrerait la nouvelle manche.
function startNextRound(code, game) {
  const s = hostState(code);
  closeRound(s, "s");
  s.round += 1;
  s.eliminated = [];
  s.finished = null;
  delete s.phase; // vidéoprojecteur : la nouvelle manche commence par la phase « Rejoindre »
  delete s.ended; // partie reprise après l'écran de fin
  saveHostState(code, s);
  history.replaceState(null, "", `#/host/${code}`);
  render();
  // L'encadré de l'écran indique déjà la manche à afficher sur les téléphones : pas de fenêtre en plus.
  announce(t("round.plain", { round: s.round, rounds: game.rounds }));
}

function resultBanner(result, tag = "p", code = "") {
  const pts = Number(code);
  const [icon, text] =
    result === "found"
      ? ["trophy", t("banner.found", { n: pts })]
      : result === "civilians"
      ? ["trophy", t("banner.civilians")]
      : result === "impostors"
        ? ["mask", t("banner.impostors")]
        : ["", t("banner.revealed")];
  return `<${tag} class="banner banner--${result === "civilians" || result === "found" ? "win" : "lose"}">${icon ? `<span class="emoji">${uiIcon(icon)} </span>` : ""}${text}</${tag}>`;
}

// Enregistre la désignation d'un joueur ; renvoie l'issue de la manche, ou null si elle continue.
function designate(code, game, deal, seat, state) {
  state.eliminated.push(seat);
  justRevealed = { code, seat };
  const result = roundOutcome(game, deal, state.eliminated);
  if (result) {
    state.finished = result;
    state.results[state.round] = game.mode === "coop" ? String(coopPoints(wrongGuesses(deal, state.eliminated))) : RESULT_CODES[result];
  } else if (isStage()) {
    // Vidéoprojecteur : la manche continue, retour au débat avec un minuteur remis à zéro.
    state.phase = "debate";
    timer.key = null;
  }
  saveHostState(code, state);
  return result;
}

// Coopératif, la manche continue : un undercover trouvé et un autre à trouver, ou un joueur hors de cause.
function clearedText(deal, state, player, name) {
  if (player.role === "undercover") return t("elim.oneLeft");
  const errors = wrongGuesses(deal, state.eliminated);
  return errors >= COOP_MAX_POINTS ? t("elim.cleared", { name: esc(name) }) : t("elim.clearedWorth", { name: esc(name), n: coopPoints(errors) });
}

// Compétitif : le joueur éliminé quitte la manche. Coopératif : l'équipe désigne un suspect ;
// s'il n'a pas la carte undercover, il est hors de cause et reste en jeu.
function eliminate(code, game, deal, seat) {
  if (isTable() && game.mode === "coop") return openVerdict(code, game, deal, seat);
  const state = hostState(code);
  const player = deal.roles[seat - 1];
  const name = playerName(state, seat);
  const coop = game.mode === "coop";

  openModal(
    coop
      ? `
    <h2>${t("elim.designateTitle", { name: esc(name) })}</h2>
    <p>${t("elim.designateText", { name: esc(name) })}</p>
    <div class="actions">
      <button class="btn btn--primary" id="do-eliminate">${t("host.designate")}</button>
      <button class="btn" data-close>${t("common.cancel")}</button>
    </div>`
      : `
    <h2>${t("elim.eliminateTitle", { name: esc(name) })}</h2>
    <p>${t("elim.eliminateText")}</p>
    <div class="actions">
      <button class="btn btn--danger" id="do-eliminate">${t("host.eliminate")}</button>
      <button class="btn" data-close>${t("common.cancel")}</button>
    </div>`
  );

  document.getElementById("do-eliminate").onclick = () => {
    const result = designate(code, game, deal, seat, state);
    render();
    // Vidéoprojecteur : l'étape « Résultat » annonce déjà le verdict ; une fenêtre le répéterait.
    if (result && isStage()) {
      closeModal(false);
      const text = document.createElement("div");
      text.innerHTML = resultBanner(result, "p", state.results[state.round]);
      announce(text.textContent.trim());
      return;
    }
    // Téléphone et écran habituel : le bandeau du résultat et le bouton du débrief, à l'écran au retour.
    if (result) app.querySelector(".banner")?.scrollIntoView({ block: "center" });
    const next = coop ? clearedText(deal, state, player, name) : t("elim.continue");
    openModal(`
      <p class="label">${t(coop ? "elim.had" : "elim.was", { name: esc(name) })}</p>
      <p class="role-reveal role--${player.role}">${t(coop ? (player.role === "undercover" ? "elim.undercoverCard" : "elim.goodPractice") : `role.${player.role}`)}</p>
      ${result ? resultBanner(result, "p", state.results[state.round]) : `<p>${next}</p>`}
      <button class="btn btn--primary" data-close>${t("common.continue")}</button>`);
  };
}

function showSeatQrs(code, game, state) {
  const seats = Array.from({ length: game.players }, (_, i) => i + 1);
  let index = 0;
  const show = () => {
    const seat = seats[index];
    openModal(`
      <p class="label">${t("qr.turnOf")}</p>
      <h2>${esc(playerName(state, seat))}</h2>
      ${qrSlot(joinUrl(code, seat, state.names, game.players, state.teams), t("qr.seatLabel", { name: playerName(state, seat) }), 8, "qr--big")}
      <p class="small">${tt("qr.seatHint")}</p>
      <div class="actions">
        <button class="btn" id="qr-prev" ${index === 0 ? "disabled" : ""}>${tt("qr.prev")}</button>
        <button class="btn btn--primary" id="qr-next">${tt(index === seats.length - 1 ? "qr.done" : "qr.next")}</button>
      </div>`);
    document.getElementById("qr-prev").onclick = () => {
      index--;
      show();
    };
    document.getElementById("qr-next").onclick = () => {
      if (index === seats.length - 1) return closeModal();
      index++;
      show();
    };
  };
  show();
}

/**
 * Débrief d'une manche : qui avait quelle carte, pourquoi l'undercover enfreint la règle, questions.
 * Sans option : manche en cours de l'animateur. Avec round : revue d'une manche depuis la fin de partie
 * (animateur) ou depuis les résultats reçus par QR code (joueur : names et back fournis, pas de minuteur).
 */
function viewDebrief(code, { round, names, back, mySeat = null, unplayed = false } = {}) {
  const game = decodeCode(code);
  if (!game) return viewInvalid(code);
  app.dataset.view = "debrief"; // mise en page grand écran du débrief, quel que soit le lien d'accès
  const state = hostState(code);
  const shown = round >= 1 && round <= game.rounds ? round : state.round;
  const deal = dealRound(game, shown);
  const rule = deal.rule;
  const label = (seat) => {
    const name = names ? names[seat] || t("player.n", { n: seat }) : playerName(state, seat);
    return seat === mySeat ? t("player.you", { name }) : name;
  };
  const holders = (card) =>
    deal.roles
      .filter((r) => r.card === card)
      .map((r) => label(r.seat))
      .join(", ");
  const distributed = rule.civilians.filter((c) => holders(c));
  // Revue après la partie (écran de fin ou résultats reçus par QR) : les cartes seulement, sans la discussion.
  const review = Boolean(names) || Boolean(state.ended);
  // Débrief de la manche en cours : on enchaîne sur la manche suivante (ou les résultats), sans
  // repasser par l'écran d'animation de la manche terminée.
  const action = (small = "", primary = true) => {
    const cls = `btn ${primary ? "btn--primary" : ""} ${small}`;
    return back || round
      ? `<a class="${cls}" href="${back ? back[0] : `#/end/${code}`}">${back ? back[1] : t("debrief.backResults")}</a>`
      : shown >= game.rounds
        ? `<a class="${cls}" href="#/end/${code}">${t("host.results")}</a>`
        : `<button class="${cls}" id="debrief-next">${t("round.next")}</button>`;
  };
  // Vidéoprojecteur (animateur) : le débrief en étapes. Les joueurs (names) gardent l'écran habituel.
  if (!names && isStage()) return viewDebriefStage(code, game, deal, shown, { label, holders, distributed, action: (primary) => action("btn--small stage-main", primary), unplayed, review });
  setHand(rule.id);

  app.innerHTML = `
    <section>
      <div class="debrief-head">
        ${backImg(rule, "back back--round", { lazy: false, small: true })}
        <div>
          <p class="label">${t("round.plain", { round: shown, rounds: game.rounds })} · ${t(unplayed ? "debrief.unplayed" : "debrief.label")}</p>
          <h1><span class="debrief-num">${t("rule.n", { id: rule.id })}<span class="debrief-sep"> · </span></span><span class="rule-name">${esc(ruleText(rule, "theme"))}</span></h1>
          <p class="rule-summary">${esc(ruleText(rule, "summary"))}</p>
        </div>
      </div>

      ${unplayed ? `<p class="hint unplayed-note">${t("debrief.unplayedNote")}</p>` : ""}
      <div class="debrief-uc ${deal.undercovers.length > 1 ? "debrief-uc--multi" : ""}">
      <h2>${tm(game.mode === "coop", "debrief.undercovers", { n: deal.undercovers.length })}</h2>
      ${deal.undercovers
        .map(
          (u) => `${cardHtml({ ruleId: rule.id, card: u, kind: "undercover", label: holders(u), coop: game.mode === "coop" })}
      <p class="why"><strong>${t("card.why")}</strong> ${esc(cardText(u, "why"))}</p>`
        )
        .join("")}
      </div>

      <div class="debrief-civ">
      <h2>${tm(game.mode === "coop", "debrief.civilians")}</h2>
      <div class="grid">
        ${distributed.map((c) => cardHtml({ ruleId: rule.id, card: c, label: holders(c) })).join("")}
      </div>
      </div>

      ${
        review
          ? ""
          : `<div class="debrief-talk">
      <h2>${t("debrief.questions")}</h2>
      ${timerHtml(game.mode === "coop", "debrief")}
      <ul class="questions">
        <li><strong>${esc(ruleText(rule, "question"))}</strong></li>
        <li>${t("debrief.q2")}</li>
        <li>${t("debrief.q4")}</li>
      </ul>
      </div>`
      }

      <div class="actions">${action()}</div>
    </section>`;
  app.querySelectorAll(".debrief-civ .grid > .card").forEach((card, i) => card.style.setProperty("--i", Math.min(i, 16)));
  if (!review) mountTimer(`debrief:${code}:${shown}`, "debrief");
  document.getElementById("debrief-next")?.addEventListener("click", () => startNextRound(code, game));
}

// Classement et récapitulatif des manches, partagés par l'écran animateur et les téléphones.
// roundHref(round) : lien vers le débrief de la manche (qui avait quelle carte).
function resultsHtml(game, names, results, mySeat, roundHref) {
  return teamScoreHtml(game, results, true) + recapHtml(game, names, results, mySeat, roundHref);
}

// Récapitulatif des manches (thème, undercover, résultat), avec un lien vers le débrief de chacune.
function recapHtml(game, names, results, mySeat, roundHref, hint = true) {
  const label = (seat) => names[seat] || t("player.n", { n: seat });
  const rounds = Object.keys(results).map(Number).sort((a, b) => a - b);

  return `
    ${
      rounds.length
        ? `<div class="results-rounds">
          <h2 class="section-title">${t("results.rounds")}</h2>
          ${roundHref && hint ? `<p class="hint">${t("results.hint")}</p>` : ""}
          <ol class="recap">
            ${rounds
              .map((round) => {
                const deal = dealRound(game, round);
                const undercovers = deal.roles
                  .filter((r) => r.role === "undercover")
                  .map((r) => (r.seat === mySeat ? t("player.you", { name: label(r.seat) }) : label(r.seat)));
                const res = results[round];
                return `
                <li class="${roundHref ? "recap-item--link" : ""}">
                  ${backImg(deal.rule, "back back--thumb", { small: true })}
                  <div>
                    <p class="recap-title">${
                      roundHref
                        ? `<a class="recap-link" href="${roundHref(round)}">${t("round.n", { round })} · <span class="rule-name">${esc(ruleText(deal.rule, "theme"))}</span></a>`
                        : `${t("round.n", { round })} · <span class="rule-name">${esc(ruleText(deal.rule, "theme"))}</span>`
                    }</p>
                    <p class="small">${
                      res === "n" ? t("results.unplayed") : tm(game.mode === "coop", "results.undercover", { names: esc(undercovers.join(", ")) })
                    }</p>
                  </div>
                  <span class="result result--${resultClass(res)}">${resultLabel(res)}</span>
                </li>`;
              })
              .join("")}
          </ol>
          </div>`
        : ""
    }`;
}

// À retenir : les règles d'or travaillées pendant les manches jouées (sans doublon), énoncé compris.
function playedRules(game, results) {
  const rules = [];
  for (const [round, res] of Object.entries(results)) {
    const rule = dealRound(game, Number(round)).rule;
    if (!"ns".includes(res) && !rules.includes(rule)) rules.push(rule); // ni manche non jouée, ni interrompue
  }
  return rules.sort((a, b) => a.id - b.id);
}
function takeawaysHtml(game, results) {
  const rules = playedRules(game, results);
  if (!rules.length) return "";
  return `
    <div class="takeaways">
      <h2 class="section-title">${t("end.takeaways")}</h2>
      <p class="hint">${t("end.takeawaysLead", { n: rules.length })}</p>
      <ul class="takeaways-list">
        ${rules
          .map((rule) => `<li>${backImg(rule, "back back--thumb", { small: true })}<div>${ruleTag(rule)}</div></li>`)
          .join("")}
      </ul>
    </div>`;
}

// Lien de déclaration de l'atelier sur l'écran de fin : quand elle n'a pas été ouverte à la création.
function needsDeclareLink(code) {
  return Boolean(DECLARATION_FORM_URL) && (isStandalone() || !store.get(`declared:${code}`, false));
}

function viewEnd(code) {
  const game = decodeCode(code);
  if (!game) return viewInvalid(code);
  const state = hostState(code);
  // Partie terminée : l'accueil la range dans « Parties terminées » (voir savedGamesHtml).
  // Revoir une manche depuis la fin repart toujours de sa carte undercover, pas de l'étape quittée.
  if (store.get(`host:${code}`, null) && (!state.ended || state.stageDebrief)) {
    state.ended = true;
    delete state.stageDebrief;
    saveHostState(code, state);
  }
  // Partie terminée plus tôt : les manches jamais jouées restent consultables (« Non jouée », hors score).
  const results = Object.fromEntries(
    Array.from({ length: game.rounds }, (_, i) => [i + 1, i < playedRounds(state) ? state.results[i + 1] || "s" : "n"])
  );
  const shareUrl = resultsUrl(code, game, state);

  if (!isStage()) setHand(0);
  if (isStage()) viewEndStage(code, game, state, results, shareUrl);
  else app.innerHTML = `
    <section class="end">
      <p class="label center-text">${t("end.game", { code: esc(prettyCode(code)) })}</p>
      <h1 class="center-text">${t("end.title")}</h1>
      ${resultsHtml(game, state.names, results, null, (round) => `#/debrief/${code}/${round}`)}
      ${takeawaysHtml(game, results)}

      <div class="share share--results">
        ${qrSlot(shareUrl, t("end.qr"))}
        <div>
          <p class="label">${t("end.share")}</p>
          <p>${t("end.shareHint")}</p>
          <button class="btn btn--small" id="copy-results">${t("end.copy")}</button>
        </div>
      </div>
      ${
        // Déclaration de l'atelier pas ouverte à la création de la partie (application installée, ou case
        // laissée décochée) : l'animateur l'ouvre ici, quand il le décide.
        needsDeclareLink(code)
          ? `<div class="share share--declare">
              <div>
                <p class="label">${t("end.declare")}</p>
                <p id="declare-end-hint">${t("end.declareHint")}</p>
              </div>
              <a class="btn btn--small" href="${esc(declarationUrl(DECLARATION_FORM_URL, { date: new Date(), edition: game.edition, players: game.players, code }))}"
                target="_blank" rel="noopener noreferrer" aria-describedby="declare-end-hint">${t("end.declareOpen")}</a>
            </div>`
          : ""
      }

      <div class="actions">
        <a class="btn btn--primary" href="#/host">${t("setup.title")}</a>
        <a class="btn" href="#/">${t("common.backHome")}</a>
      </div>
    </section>`;
  document.getElementById("copy-results").addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      e.target.textContent = t("common.copied");
      announce(t("end.copiedAnnounce"));
    } catch {
      openModal(`
        <h2>${t("end.link")}</h2>
        <input class="share-url" id="share-url" readonly value="${esc(shareUrl)}" aria-label="${t("end.link")}">
        <button class="btn btn--primary" data-close>${t("common.close")}</button>`);
      document.getElementById("share-url").select();
    }
  });
  animateFinalScore();
}

function viewResults(code, token, round) {
  const game = decodeCode(code);
  const data = game && token && decodeResults(token, game.players);
  if (!game || !data) return viewInvalid(code);
  const me = store.get("lastPlayer", null);
  const mySeat = me?.code === game.code ? me.seat : null;
  const resultsHref = `#results-${game.code}~${token}`;
  // Revue d'une manche jouée : même écran que le débrief, avec les prénoms reçus par QR code.
  if (round && data.results[round]) {
    return viewDebrief(game.code, { round, names: data.names, mySeat, back: [resultsHref, t("debrief.backResults")], unplayed: data.results[round] === "n" });
  }

  app.innerHTML = `
    <section class="end">
      <p class="label center-text">${t("end.game", { code: esc(prettyCode(game.code)) })}</p>
      <h1 class="center-text">${t("results.title")}</h1>
      ${resultsHtml(game, data.names, data.results, mySeat, (r) => `${resultsHref}~${r}`)}
      ${takeawaysHtml(game, data.results)}
      <div class="actions">
        <a class="btn btn--primary" href="#/">${t("common.home")}</a>
        <a class="btn" href="#/cards">${t("results.allCards")}</a>
      </div>
    </section>`;
  animateFinalScore();
}

// --- Guide de l'animateur (téléphone) ----------------------------------------------------
// Ouverte par le QR « Guide de l'animateur » du vidéoprojecteur. Lecture seule : le code de partie
// suffit à recalculer la règle et le premier joueur de chaque manche, sans échange réseau. Les rôles
// ne sont jamais affichés (l'animateur joue parfois, et son téléphone peut être vu).
function guideUrl(code, names, players) {
  const token = encodeNames(names, players, gameTitle(code));
  return `${entryUrl("guide")}#/guide/${code}${token ? `/${token}` : ""}`;
}

function viewGuide(code, token) {
  const game = decodeCode(code);
  if (!game) return viewInvalid(code);
  const fromLink = token ? decodeNames(token, game.players) : { names: {}, title: "" };
  if (fromLink.title) store.set(`title:${game.code}`, fromLink.title);
  const names = { ...knownNames(game.code), ...hostState(game.code).names, ...fromLink.names };
  const nameOf = (seat) => names[seat] || t("player.n", { n: seat });
  const key = `guide:${game.code}`;
  const round = Math.min(game.rounds, Math.max(1, store.get(key, 1)));
  const deal = dealRound(game, round);
  const rule = deal.rule;
  const coop = game.mode === "coop";
  const mode = coop ? "coop" : "compet";
  const last = round >= game.rounds;
  const title = gameTitle(game.code);
  setHand(rule.id); // le téléphone de l'animateur prend la couleur de la manche, comme celui des joueurs
  const steps = [
    t("guide.step.join", { round }),
    t(`guide.step.talk.${mode}`, { name: esc(nameOf(deal.starter)) }),
    t(`guide.step.debate.${mode}`),
    t(`guide.step.vote.${mode}`),
    t("guide.step.result"),
    tm(coop, "guide.step.debrief"),
    t(last ? "guide.step.end" : "guide.step.next"),
  ];

  app.innerHTML = `
    <section class="guide">
      <h1>${t("guide.title")}</h1>
      <p class="small">${title ? `${esc(title)} · ` : ""}${esc(prettyCode(game.code))} · ${t(`guide.mode.${mode}`)} · ${t("guide.players", { n: game.players })}</p>
      <p class="hint">${t("guide.intro")}</p>

      <div class="round-switch">
        <button class="btn btn--small" id="prev" ${round <= 1 ? "disabled" : ""} aria-label="${t("guide.prevRound")}">←</button>
        <strong>${t("round.title", { round, rounds: game.rounds })}</strong>
        <button class="btn btn--small" id="next" ${last ? "disabled" : ""} aria-label="${t("guide.nextRound")}">→</button>
      </div>

      <div class="guide-rule">
        ${backImg(rule, "back guide-back", { small: true })}
        <div>${ruleTag(rule)}</div>
      </div>

      <h2>${t("guide.steps")}</h2>
      <ol class="guide-steps">${steps.map((step) => `<li><span>${step}</span></li>`).join("")}</ol>

      <h2>${t("guide.question")}</h2>
      <p class="guide-question">${esc(ruleText(rule, "question"))}</p>

      <h2>${t("guide.keys")}</h2>
      <ul class="guide-keys">
        <li>${t("guide.key.present")}</li>
        <li>${t("guide.key.arrows")}</li>
        <li>${t("guide.key.space")}</li>
        <li>${t("guide.key.more")}</li>
      </ul>

      <details class="guide-names">
        <summary>${t("guide.playersList")}</summary>
        <ol>${Array.from({ length: game.players }, (_, i) => `<li>${esc(nameOf(i + 1))}</li>`).join("")}</ol>
      </details>
      ${languagePicker()}
    </section>`;

  bindLanguagePicker();
  const move = (step) => {
    store.set(key, round + step);
    render();
    document.getElementById(step < 0 ? "prev" : "next")?.focus();
  };
  document.getElementById("prev").addEventListener("click", () => move(-1));
  document.getElementById("next").addEventListener("click", () => move(1));
}

function viewJoin(prefill, seatPrefill, namesToken) {
  const game = prefill ? decodeCode(prefill) : null;
  if (game && namesToken) {
    const { names, title, teams } = decodeNames(namesToken, game.players);
    store.set(`names:${game.code}`, names);
    if (teams) store.set(`teams:${game.code}`, true);
    else store.remove(`teams:${game.code}`);
    if (title) store.set(`title:${game.code}`, title);
  }
  if (game && seatPrefill && seatPrefill >= 1 && seatPrefill <= game.players) {
    return go(`#/play/${game.code}/${seatPrefill}`);
  }
  const hand = isHand();
  app.innerHTML = `
    <section class="join">
      <h1 id="join-title">${t(hand ? "join.table" : "join.title")}</h1>
      <p class="hint" id="join-scan">${t("join.scan")}</p>
      ${hand ? `<div class="hand-fan" aria-hidden="true">${[6, 5, 4].map((id) => backImg(RULES.find((r) => r.id === id), "back", { small: true, lazy: false })).join("")}</div>` : ""}
      <form id="join" class="form">
        <label>${t("host.code")}
          <input id="join-code" name="code" class="code-input" autocomplete="off" autocapitalize="characters" maxlength="${CODE_LENGTH + 2}" placeholder="ABCD EFGH 2345" value="${esc(game ? prettyCode(game.code) : prefill || "")}">
        </label>
        <p class="hint" id="join-left"></p>
        <div id="seats"></div>
        <p class="error" id="join-error" role="alert"></p>
        <button class="btn btn--primary" id="join-submit">${t("join.submit")}</button>
      </form>
      ${languagePicker()}
    </section>`;
  bindLanguagePicker();

  const form = document.getElementById("join");
  const seatsEl = document.getElementById("seats");
  const errorEl = document.getElementById("join-error");
  const scanEl = document.getElementById("join-scan");
  const submitEl = document.getElementById("join-submit");
  const leftEl = document.getElementById("join-left");
  const titleEl = document.getElementById("join-title");

  const update = () => {
    const raw = form.elements.code.value;
    const g = decodeCode(raw);
    errorEl.textContent = "";
    // Code reconnu : le choix de la place remplace le rappel du QR code et le bouton.
    scanEl.hidden = submitEl.hidden = Boolean(g);
    form.parentElement.classList.toggle("is-known", Boolean(g));
    const typed = raw.replace(/\s/g, "").length;
    leftEl.textContent = !g && typed && typed < CODE_LENGTH ? t("join.remaining", { n: CODE_LENGTH - typed }) : "";
    if (!g) {
      seatsEl.innerHTML = "";
      if (hand) titleEl.textContent = t("join.table");
      if (typed >= CODE_LENGTH) errorEl.textContent = t("join.invalid");
      return;
    }
    const names = knownNames(g.code);
    const hasNames = Object.keys(names).length > 0;
    const teams = isTeamGame(g.code);
    const question = t(hasNames ? (teams ? "join.whichTeam" : "join.who") : "join.whichSeat");
    if (hand) titleEl.textContent = question; // la question devient le titre de l'écran
    seatsEl.innerHTML = `
      ${hand ? "" : `<p class="label">${question}</p>`}
      <div class="seat-grid ${hasNames ? "seat-grid--names" : ""}">
        ${Array.from(
          { length: g.players },
          (_, i) => `
          <a class="seat-btn" href="#/play/${g.code}/${i + 1}">
            ${names[i + 1] ? `<span>${esc(names[i + 1])}</span><small>${t(teams ? "team.seat" : "player.seat", { n: i + 1 })}</small>` : i + 1}
          </a>`
        ).join("")}
      </div>
      <p class="hint">${t(hasNames ? (teams ? "join.tapTeam" : "join.tapName") : "join.pickSeat")}</p>`;
  };
  form.elements.code.addEventListener("input", update);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    update();
    const first = seatsEl.querySelector(".seat-btn");
    if (first) return first.focus();
    if (!errorEl.textContent) errorEl.textContent = t("join.incomplete", { n: CODE_LENGTH });
    form.elements.code.focus();
  });
  update();
}

// --- Reprendre une partie après une panne -------------------------------------------------
// L'appareil de l'animateur tombe en panne ou son navigateur perd tout : un joueur lui lit à voix haute
// le code et la manche (encadré sous sa carte), l'animateur les tape sur son nouvel appareil. Le code
// suffit à retrouver les réglages et exactement les mêmes cartes ; les points des manches jouées, que
// seul l'ancien appareil connaissait, se ressaisissent de mémoire (« ? » : manche hors score, « s »).

function rescueHtml(game, round) {
  return `
    <details class="rescue">
      <summary>${tt("rescue.toggle")}</summary>
      <div class="rescue-panel">
        <p class="hint">${tt("rescue.hint")}</p>
        <p class="label">${t("rescue.code")}</p>
        <p class="code rescue-code">${esc(prettyCode(game.code))}</p>
        <p class="label">${t("rescue.round")}</p>
        <p class="rescue-round">${t("rescue.of", { round, rounds: game.rounds })}</p>
        <p class="hint">${tt("rescue.where")}</p>
      </div>
    </details>`;
}

function gameSummary(game) {
  const edition = game.edition === MIX ? `${t("edition.melange")} (${game.editions.map((e) => t(`edition.${e}`)).join(", ")})` : t(`edition.${game.edition}`);
  return [edition, t(`guide.mode.${game.mode}`), t("guide.players", { n: game.players }), t("resume.rounds", { n: game.rounds })].join(" · ");
}

function viewResume(prefill) {
  const first = prefill ? decodeCode(prefill) : null;
  app.innerHTML = `
    <section class="resume">
      <h1>${t("resume.title")}</h1>
      <p class="hint">${t("resume.intro")}</p>
      <form id="resume" class="form">
        <label>${t("host.code")}
          <input id="resume-code" name="code" class="code-input" autocomplete="off" autocapitalize="characters" maxlength="${CODE_LENGTH + 2}" placeholder="ABCD EFGH 2345" value="${esc(first ? prettyCode(first.code) : prefill || "")}">
        </label>
        <p class="error" id="resume-error" role="alert"></p>
        <div id="resume-details"></div>
      </form>
    </section>`;

  const form = document.getElementById("resume");
  const details = document.getElementById("resume-details");
  const errorEl = document.getElementById("resume-error");
  let game = null;
  const picked = {}; // manche → résultat choisi (chiffre, « c », « i » ou « s »)

  const choices = () => (game.mode === "coop" ? Array.from({ length: COOP_MAX_POINTS + 1 }, (_, i) => String(i)) : ["c", "i"]).concat("s");
  const choiceLabel = (v) => (v === "s" ? "?" : v === "c" ? t("resume.winC") : v === "i" ? t("resume.winI") : v);

  const renderRounds = () => {
    const round = Number(form.elements.round.value);
    details.querySelector(".resume-submit").textContent = t("resume.submit", { round });
    const box = details.querySelector(".fs-resume-points");
    box.hidden = round <= 1;
    box.querySelector(".resume-points").innerHTML = Array.from({ length: round - 1 }, (_, i) => {
      const r = i + 1;
      const value = picked[r] ?? "s";
      return `<div class="resume-row" role="radiogroup" aria-labelledby="resume-r${r}">
          <span class="resume-row-name" id="resume-r${r}">${t("round.n", { round: r })}</span>
          ${choices()
            .map((v) => `<button type="button" class="chip" data-round="${r}" data-value="${v}" aria-pressed="${v === value}" ${v === "s" ? `aria-label="${t("resume.unknown")}"` : ""}>${choiceLabel(v)}</button>`)
            .join("")}
        </div>`;
    }).join("");
    const minus = details.querySelector('[data-step="-1"]');
    const plus = details.querySelector('[data-step="1"]');
    minus.disabled = round <= 1;
    plus.disabled = round >= game.rounds;
  };

  const update = () => {
    const raw = form.elements.code.value;
    const g = decodeCode(raw);
    errorEl.textContent = "";
    if (!g) {
      game = null;
      details.innerHTML = "";
      if (raw.replace(/\s/g, "").length >= CODE_LENGTH) errorEl.textContent = t("resume.invalid");
      return;
    }
    if (game?.code === g.code) return;
    game = g;
    for (const key of Object.keys(picked)) delete picked[key];
    const saved = store.get(`host:${g.code}`, null);
    details.innerHTML = `
      <p class="hint resume-found">${t("resume.found", { summary: esc(gameSummary(g)) })}</p>
      ${saved ? `<p class="resume-existing">${t("resume.existing", { round: hostState(g.code).round })} <a href="#/host/${g.code}">${t("resume.open")}</a></p>` : ""}
      <fieldset>
        <legend>${t("resume.round")}</legend>
        <div class="stepper" data-target="round">
          <button type="button" data-step="-1" aria-label="${t("resume.roundLess")}">−</button>
          <input id="resume-round" name="round" type="number" inputmode="numeric" min="1" max="${g.rounds}" value="1" aria-label="${t("resume.round")}">
          <button type="button" data-step="1" aria-label="${t("resume.roundMore")}">+</button>
        </div>
        <p class="hint">${t("resume.roundHint")}</p>
      </fieldset>
      <fieldset class="fs-resume-points" hidden>
        <legend>${t(g.mode === "coop" ? "resume.points" : "resume.outcomes")}</legend>
        <p class="hint">${t("resume.pointsHint")}</p>
        <div class="resume-points"></div>
      </fieldset>
      <p class="hint">${t("resume.names")}</p>
      <button type="submit" class="btn btn--primary resume-submit"></button>`;
    renderRounds();
  };

  form.elements.code.addEventListener("input", update);
  form.addEventListener("input", (e) => {
    if (e.target.name !== "round" || !game) return;
    const value = Math.round(Number(e.target.value));
    if (value >= 1 && value <= game.rounds) renderRounds();
  });
  form.addEventListener("click", (e) => {
    const step = e.target.closest("[data-step]");
    if (step && game) {
      const input = form.elements.round;
      input.value = Math.min(game.rounds, Math.max(1, Number(input.value) + Number(step.dataset.step)));
      renderRounds();
      // Le bouton qui vient d'être désactivé perdrait le focus : il passe à l'autre.
      if (step.disabled) details.querySelector(`[data-step="${-Number(step.dataset.step)}"]`).focus();
    }
    const chip = e.target.closest(".chip[data-round]");
    if (chip) {
      picked[chip.dataset.round] = chip.dataset.value;
      for (const c of chip.parentElement.querySelectorAll(".chip")) c.setAttribute("aria-pressed", String(c === chip));
    }
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!game) return;
    const round = Math.min(game.rounds, Math.max(1, Math.round(Number(form.elements.round.value)) || 1));
    const results = {};
    for (let r = 1; r < round; r++) results[r] = picked[r] ?? "s";
    // Un nouvel état remplace celui qui resterait sur cet appareil ; le nom de la partie, s'il y en a un, est gardé.
    saveHostState(game.code, { round, eliminated: [], names: {}, scores: {}, finished: null, results });
    go(`#/host/${game.code}`);
  });
  update();
  if (!first) form.elements.code.focus();
}

// Écran du joueur : son rang dans l'ordre de parole (le même qu'au vidéoprojecteur).
function speakingTurnHtml(game, deal, seat) {
  const order = speakingOrder(deal);
  const rank = order.indexOf(seat);
  const names = knownNames(game.code);
  const nameOf = (s) => esc(names[s] || t("player.n", { n: s }));
  return `<p class="speak-turn"><span class="speak-turn-rank" aria-hidden="true">${rank + 1}</span>
    <span>${rank === 0 ? tt("play.turnFirst") : tt("play.turnAfter", { rank: rank + 1, name: nameOf(order[rank - 1]) })}</span></p>`;
}

// Carnet « Mes soupçons » : pour chaque autre joueur, Fiable, ? ou Louche. Il reste sur ce téléphone
// (localStorage, une page par manche), n'est envoyé nulle part et n'apparaît sur aucun autre écran.
const NOTE_VALUES = ["ok", "unsure", "sus"];
function notesListHtml(game, deal, seat, round) {
  const names = knownNames(game.code);
  const notes = store.get(`notes:${game.code}:${seat}:${round}`, {});
  const others = speakingOrder(deal).filter((s) => s !== seat);
  return `
      <p class="hint">${tt("notes.hint")}</p>
      <ul class="notes-list">
        ${others
          .map((s) => {
            const name = esc(names[s] || t("player.n", { n: s }));
            const value = NOTE_VALUES.includes(notes[s]) ? notes[s] : "unsure";
            return `<li class="note">
              <span class="note-name" id="note-${s}">${name}</span>
              <div class="note-seg" role="radiogroup" aria-labelledby="note-${s}">
                ${NOTE_VALUES.map(
                  (v) => `<label class="note-opt note-opt--${v}"><input type="radio" name="note-${s}" value="${v}" data-seat="${s}" ${v === value ? "checked" : ""}>
                    <span ${v === "unsure" ? 'aria-hidden="true"' : ""}>${t(`notes.${v}`)}</span>${v === "unsure" ? `<span class="visually-hidden">${t("notes.unsureLabel")}</span>` : ""}</label>`
                ).join("")}
              </div>
            </li>`;
          })
          .join("")}
      </ul>`;
}

// Écran de base : la liste est dans la page. Écran « main du joueur » : un bouton l'ouvre en volet,
// pour que la carte et ses boutons tiennent sur un écran.
function notesHtml(game, deal, seat, round) {
  if (isHand()) return `<button type="button" class="btn notes-open" id="notes-open" aria-haspopup="dialog">${tt("notes.title")}</button>`;
  return `
    <section class="notes" aria-labelledby="notes-title">
      <h2 id="notes-title">${tt("notes.title")}</h2>${notesListHtml(game, deal, seat, round)}
    </section>`;
}

function bindNotes(game, deal, seat, round) {
  const key = `notes:${game.code}:${seat}:${round}`;
  document.getElementById("notes-open")?.addEventListener("click", () => {
    hideSecret?.(); // la carte ne reste pas visible derrière le volet
    openModal(`
      <div class="notes">
        <h2>${tt("notes.title")}</h2>${notesListHtml(game, deal, seat, round)}
      </div>
      <button class="btn btn--primary" data-close>${t("common.close")}</button>`);
    listen(modal.querySelector(".notes"));
  });
  listen(app.querySelector(".notes"));

  function listen(el) {
    el?.addEventListener("change", (e) => {
      const input = e.target.closest("input[data-seat]");
      if (!input) return;
      const notes = store.get(key, {});
      if (input.value === "unsure") delete notes[input.dataset.seat];
      else notes[input.dataset.seat] = input.value;
      store.set(key, notes);
    });
  }
}

function viewPlay(code, seat) {
  const game = decodeCode(code);
  if (!game || !(seat >= 1 && seat <= game.players)) return viewInvalid(code);
  const key = `player:${game.code}:${seat}`;
  const round = Math.min(game.rounds, store.get(key, 1));
  store.set(key, round); // la partie apparaît dans la liste de l'accueil
  store.set("lastPlayer", { code: game.code, seat });
  const title = gameTitle(game.code);
  const deal = dealRound(game, round);
  const me = deal.roles[seat - 1];
  const myName = knownNames(game.code)[seat];
  const last = round >= game.rounds;
  setHand(deal.rule.id);
  const hand = isHand();

  app.innerHTML = `
    <section class="play">
      <div class="play-head">
        <h1>${myName ? `${esc(myName)} <small class="small">${t(isTeamGame(game.code) ? "team.seat" : "player.seat", { n: seat })}</small>` : t(isTeamGame(game.code) ? "team.n" : "player.n", { n: seat })}</h1>
        <strong>${t("round.title", { round, rounds: game.rounds })}</strong>
      </div>
      ${
        myName
          ? ""
          : `<p class="hint seat-check">${t("play.seatCheck", { n: seat })} <a href="#join-${game.code}">${t("play.changeSeat")}</a></p>`
      }
      ${speakingTurnHtml(game, deal, seat)}
      ${secretHtml(deal.rule, playerCardHtml(game, deal, me), { hint: !hand })}
      ${hand ? notesHtml(game, deal, seat, round) : ""}

      <div class="round-switch">
        <button class="btn btn--small" id="prev" ${round <= 1 ? "disabled" : ""} aria-label="${t("play.prevRound")}">←</button>
        <strong>${t("round.title", { round, rounds: game.rounds })}</strong>
        ${
          last
            ? `<a class="btn btn--small" href="#/over/${game.code}/${seat}">${t("play.end")}</a>`
            : `<button class="btn btn--small" id="next">${t("play.next")}</button>`
        }
      </div>
      <p class="small play-code">${title ? `${esc(title)} · ` : ""}${esc(prettyCode(game.code))}</p>

      ${hand ? secretHintHtml() : ""}
      <p class="hint">${playerHint(game)}</p>
      ${hand ? "" : notesHtml(game, deal, seat, round)}
      ${rescueHtml(game, round)}
      ${languagePicker()}
    </section>`;

  bindSecret();
  bindNotes(game, deal, seat, round);
  bindLanguagePicker();
  document.getElementById("prev").onclick = () => {
    store.set(key, Math.max(1, round - 1));
    render();
  };
  document.getElementById("next")?.addEventListener("click", () => {
    store.set(key, round + 1);
    render();
  });
}

// Fin de partie côté joueur. Les rôles ne sont pas affichés ici : le joueur a pu y arriver avant la
// fin réelle de la partie. Seuls les résultats de l'animateur (QR code) révèlent les manches jouées.
function viewOver(code, seat) {
  const game = decodeCode(code);
  if (!game || !(seat >= 1 && seat <= game.players)) return viewInvalid(code);
  const myName = knownNames(game.code)[seat];

  app.innerHTML = `
    <section class="end">
      <h1 class="center-text">${myName ? t("over.titleName", { name: esc(myName) }) : t("over.title")}</h1>
      <p class="center-text">${tt(game.mode === "coop" ? "over.textCoop" : "over.textCompet")}</p>
      <p class="hint center-text">${tt("over.notOver")}</p>

      <div class="actions">
        <a class="btn btn--primary" href="#/play/${game.code}/${seat}">${tt("over.cards")}</a>
        <a class="btn" href="#/">${t("common.home")}</a>
      </div>
    </section>`;
}

function viewPass(code) {
  const game = decodeCode(code);
  if (!game) return viewInvalid(code);
  const state = hostState(code);
  const deal = dealRound(game, state.round);
  let seat = 1;
  setHand(deal.rule.id);

  const step = () => {
    if (seat > game.players) {
      app.innerHTML = `
        <section class="center">
          <h1>${t("pass.doneTitle")}</h1>
          <p>${t("pass.doneText")}</p>
          <a class="btn btn--primary" href="#/host/${code}">${t("pass.toHost")}</a>
        </section>`;
      announceView();
      return;
    }
    const me = deal.roles[seat - 1];
    app.innerHTML = `
      <section class="center pass">
        <p class="label">${t("round.plain", { round: state.round, rounds: game.rounds })} · ${t("pass.label")}</p>
        <h1>${esc(playerName(state, seat))}</h1>
        <p>${t("pass.text")}</p>
        ${speakingTurnHtml(game, deal, seat)}
      ${secretHtml(deal.rule, playerCardHtml(game, deal, me))}
        <p class="hint">${playerHint(game)}</p>
        <button class="btn btn--primary" id="next-seat">${t("pass.next")}</button>
      </section>`;
    bindSecret();
    announceView();
    document.getElementById("next-seat").onclick = () => {
      seat++;
      step();
    };
  };
  step();
}

function viewInvalid(code) {
  setHand(0);
  app.innerHTML = `
    <section class="center">
      <h1>${t("invalid.title")}</h1>
      <p>${t("invalid.text", { code: esc(code || "") })}</p>
      <a class="btn btn--primary" href="#/join">${t("invalid.enter")}</a>
    </section>`;
}

// --- Routeur --------------------------------------------------------------------------------

// Titre de l'onglet = titre de l'écran ; le focus va sur ce titre pour que le lecteur d'écran l'annonce.
let firstRender = true;
function announceView() {
  const h1 = app.querySelector("h1");
  const name = h1?.textContent.replace(/\s+/g, " ").trim();
  document.title = name ? `${name} – ${t("app.name")}` : t("app.name");
  // Un réglage du menu d'affichage (low-tech) redessine l'écran : le focus reste alors dans le menu.
  if (h1 && !firstRender && !document.activeElement?.closest("#settings-menu:not([hidden])")) {
    h1.tabIndex = -1;
    h1.focus({ preventScroll: true });
  }
  firstRender = false;
}

// --- Visite guidée (mode démo) -----------------------------------------------------------------
// Pour l'animateur qui n'a jamais joué : un projecteur parcourt l'accueil, la création d'une partie,
// la manche, la carte d'un joueur, le débrief et la fin de partie, sur une partie de démonstration.
// Rien n'est envoyé (la création n'est pas validée : pas de déclaration de l'atelier) et la partie de
// démonstration, cachée de la liste de l'accueil, est effacée de l'appareil à la fin de la visite.
const DEMO_SETTINGS = {
  players: 5, undercovers: 1, rules: RULES.map((r) => r.id), ordered: false, rounds: 3,
  mode: "coop", deck: "ext", edition: "classique", ucCards: "same",
};
const DEMO_CODE = newCode(DEMO_SETTINGS, () => 0.4242);
const DEMO_NAMES = { 1: "Alex", 2: "Sam", 3: "Lou", 4: "Max", 5: "Noa" };
const tour = createTour({ t, go });

// Partie de démonstration : « play », la première manche en cours ; « end », la partie terminée.
function demoState(phase) {
  const base = { round: 1, eliminated: [], names: { ...DEMO_NAMES }, scores: {}, finished: null, results: {} };
  saveHostState(DEMO_CODE, phase === "end" ? { ...base, round: 3, finished: "found", results: { 1: "3", 2: "2", 3: "3" }, ended: true } : base);
  store.set(`names:${DEMO_CODE}`, DEMO_NAMES);
  store.set(`title:${DEMO_CODE}`, t("demo.gameTitle"));
}

function startDemo() {
  const host = `#/host/${DEMO_CODE}`;
  const play = () => demoState("play");
  const steps = [
    { route: "#/", key: "welcome" },
    { route: "#/", target: ".actions .btn--primary", key: "create" },
    { route: "#/", target: '.actions a[href="#/join"]', key: "join" },
    { route: "#/", target: ':is(.tiles, .cover-links) a[href="#/rules"]', key: "rules" },
    { route: "#/", target: ':is(.tiles, .cover-links) a[href="#/cards"]', key: "cards" },
    { route: "#/host", target: ".fs-setup", key: "setup" },
    { route: "#/host", target: ".fs-players", key: "players" },
    { route: "#/host", target: ".fs-rounds", key: "rounds" },
    { route: "#/host", target: ".fs-rules", key: "pickRules" },
    ...(DECLARATION_FORM_URL ? [{ route: "#/host", target: ".declare-pick", key: "declare" }] : []),
    { route: "#/host", target: '#setup button[type="submit"]', key: "submit" },
    { route: host, target: ".share", key: "share", before: play },
    { route: host, target: ".round-bar", key: "round", before: play },
    { route: host, target: ".starter", key: "starter", before: play },
    { route: host, target: "#timer", key: "timer", before: play },
    { route: host, target: ".players", key: "designate", before: play },
    { route: host, target: "#debrief", key: "reveal", before: play },
    { route: host, target: "#menu-toggle", key: "present", noScroll: true, before: play },
    { route: `#/play/${DEMO_CODE}/2`, target: "#secret", key: "player", before: play },
    { route: `#/debrief/${DEMO_CODE}`, target: ".debrief-uc", key: "debriefUc", before: play },
    { route: `#/debrief/${DEMO_CODE}`, target: ".debrief-talk", key: "debriefTalk", before: play },
    { route: `#/end/${DEMO_CODE}`, target: ".end .team-score", key: "end", before: () => demoState("end") },
    { route: "#/", target: ".actions .btn--primary", key: "finish", cta: { label: () => t("demo.ctaCreate"), run: () => go("#/host") } },
  ];
  // La carte d'un joueur (viewPlay) retient la dernière partie rejointe : on rétablit la vraie à la fin.
  const lastPlayer = store.get("lastPlayer", null);
  play();
  tour.start(steps, {
    onExit: () => {
      forgetGame(DEMO_CODE);
      if (lastPlayer) store.set("lastPlayer", lastPlayer);
    },
  });
}

// Édition spéciale : `data-edition` sur <html> change le thème (voir css/style.css) et le badge de
// la barre du haut. L'édition d'une partie vient de son code ; hors partie, c'est l'édition générique.
// Couleur de la barre de chaque édition spéciale (même valeur que --bar dans css/style.css).
const EDITION_THEME_COLORS = { classique: "#00008f", po: "#0b5f55", testeur: "#5b21b6", dev: "#9a3412", ops: "#831843" };
// Mode Mélange : la barre du haut combine les couleurs des éditions cochées, en dégradé.
function applyEdition(id, editions = []) {
  const colors = editions.map((e) => EDITION_THEME_COLORS[e]).filter(Boolean);
  if (id === MIX && colors.length > 1) document.documentElement.style.setProperty("--mix-bar", `linear-gradient(90deg, ${colors.join(", ")})`);
  else document.documentElement.style.removeProperty("--mix-bar");
  const special = id && id !== "classique";
  if (special) document.documentElement.dataset.edition = id;
  else delete document.documentElement.dataset.edition;
  const badge = document.getElementById("edition-badge");
  badge.hidden = !special;
  badge.textContent = special ? t(`edition.${id}`) : "";
  badge.classList.toggle("edition-badge--mix", id === MIX);
  document.querySelector('meta[name="theme-color"]').content = (special && (EDITION_THEME_COLORS[id] || colors[0])) || "#00008f";
}

/** Édition à afficher et, en mode Mélange, éditions cochées : [édition, éditions]. */
function editionOf(route, code) {
  if (route === "host" && !code) {
    const prefs = store.get("hostPrefs", {});
    return [prefs.edition, prefs.editions];
  }
  const inGame = ["host", "debrief", "end", "results", "join", "play", "over", "pass", "guide"].includes(route);
  const game = inGame ? decodeCode(code) : null;
  return [game?.edition, game?.editions];
}

function render() {
  closeModal(false);
  const viewName = location.hash.replace(/^#\/?/, "").split(/[/~-]/)[0] || "home";
  app.dataset.view = viewName === "host" && !location.hash.split("/")[2] ? "setup" : viewName;
  clearInterval(timer.interval);
  syncWakeLock(false); // repris par mountTimer si le nouvel écran a un minuteur qui tourne
  delete app.dataset.stage; // posé par les écrans en phases du vidéoprojecteur (setStage)
  document.documentElement.removeAttribute("data-table");
  document.documentElement.removeAttribute("data-hand");
  document.documentElement.removeAttribute("data-setup");
  document.documentElement.removeAttribute("data-home");
  document.documentElement.removeAttribute("data-page");
  stage = null;
  const hash = location.hash.replace(/^#/, "");
  const join = hash.match(/^join-([A-Za-z0-9]+)(?:-(\d+))?(?:~([A-Za-z0-9_-]+))?$/);
  const results = hash.match(/^results-([A-Za-z0-9]+)~([A-Za-z0-9_-]+)(?:~(\d+))?$/);
  const [, route = "", a, b, c] = join
    ? ["", "join", join[1], join[2], join[3]]
    : results
      ? ["", "results", results[1], results[2], results[3]]
      : hash.split("/");
  applyEdition(...editionOf(route, a));
  const shown = ["host", "debrief", "end", "play", "over", "pass", "guide"].includes(route) && a ? decodeCode(a) : null;
  teamWording = Boolean(shown && isTeamGame(shown.code));
  if (["join", "play", "over", "pass", "results"].includes(route)) setHand(0);
  // Pages à lire (css/pages.css), hors low-tech : le livret du jeu.
  if (["rules", "cards", "nouveautes", "reprendre", "lowtech"].includes(route) && !isLowTech()) document.documentElement.dataset.page = route;
  switch (route) {
    case "host":
      a ? viewHost(a) : viewHostSetup();
      break;
    case "debrief": {
      const round = Number(b) || undefined;
      viewDebrief(a, { round, unplayed: Boolean(round) && round > playedRounds(hostState(a)) });
      break;
    }
    case "end":
      viewEnd(a);
      break;
    case "results":
      viewResults(a, b, Number(c) || undefined);
      break;
    case "join":
      viewJoin(a, Number(b), c);
      break;
    case "play":
      viewPlay(a, Number(b));
      break;
    case "reprendre":
      viewResume(a);
      break;
    case "over":
      viewOver(a, Number(b));
      break;
    case "pass":
      viewPass(a);
      break;
    case "guide":
      viewGuide(a, b);
      break;
    case "rules":
      viewRules();
      break;
    case "cards":
      viewCards(a);
      break;
    case "lowtech":
      viewLowTech();
      break;
    case "nouveautes":
      viewChangelog();
      break;
    case "demo":
      // Lien de la visite guidée (tuile de l'accueil) : la visite part de l'accueil.
      history.replaceState(null, "", "#/");
      app.dataset.view = "home"; // mise en page grand écran de l'accueil
      viewHome();
      setTimeout(startDemo);
      break;
    default:
      viewHome();
  }
  hydrateQr(app);
  // Fondu d'entrée uniquement quand on change d'écran (pas à chaque mise à jour du même écran).
  const routeKey = location.hash.replace(/~[A-Za-z0-9_-]{8,}/, "");
  // Aide ouverte depuis un écran de l'application : la refermer revient en arrière dans l'historique.
  if (app.dataset.view === "rules" && routeKey !== lastRoute) helpFromApp = lastRoute !== null;
  syncHelpButton();
  if (routeKey !== lastRoute) {
    app.classList.remove("view-enter");
    void app.offsetWidth; // relance l'animation
    app.classList.add("view-enter");
  }
  lastRoute = routeKey;
  window.scrollTo(0, 0);
  announceView();
  paintWeight();
  setTimeout(paintWeight, 1500);
}

// Textes fixes de index.html (barre du haut), dans la langue de l'interface.
function localizeShell() {
  document.getElementById("lowtech-label").textContent = t("menu.lowtech");
  const menuToggle = document.getElementById("menu-toggle");
  menuToggle.setAttribute("aria-label", t("menu.label"));
  menuToggle.title = t("menu.label");
  document.querySelector(".brand").setAttribute("aria-label", t("common.home"));
  document.querySelector(".brand small").textContent = t("app.tagline");
  document.getElementById("present-label").textContent = t("present.label");
  syncPresent();
}

await loadLanguage(pickLanguage(store.get("lang", null), store.get("linkLang", null), navigator.languages || [navigator.language]));
document.documentElement.lang = lang;
localizeShell();
document.getElementById("mode-toggle")?.addEventListener("click", () => setLowTech(!isLowTech()));

// Menu « Réglages d'affichage » (bouton burger en haut à gauche) : low-tech et mode Présentation. Il se referme par le bouton, Échap, un clic ailleurs, la sortie du focus ou un
// changement d'écran ; ses réglages s'appliquent sans le fermer.
// Hauteur réelle de la barre du haut (collante) : décalage des éléments collants et des ancres.
new ResizeObserver(([entry]) => {
  document.documentElement.style.setProperty("--topbar-h", `${Math.round(entry.target.offsetHeight)}px`);
}).observe(document.querySelector(".topbar"));

const menuToggle = document.getElementById("menu-toggle");
const settingsMenu = document.getElementById("settings-menu");
function setMenu(open, restoreFocus = false) {
  // Le focus ne reste pas sur un bouton masqué : il revient au burger (Échap) ou quitte le menu.
  if (!open && settingsMenu.contains(document.activeElement) && !restoreFocus) document.activeElement.blur();
  settingsMenu.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  if (open) settingsMenu.querySelector("button")?.focus();
  else if (restoreFocus) menuToggle.focus();
}
menuToggle.addEventListener("click", () => setMenu(settingsMenu.hidden));
document.addEventListener("click", (e) => {
  if (!settingsMenu.hidden && !e.target.closest(".topbar-start")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !settingsMenu.hidden) setMenu(false, true);
});
document.querySelector(".topbar-start").addEventListener("focusout", (e) => {
  if (!settingsMenu.hidden && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(false);
});
window.addEventListener("hashchange", () => setMenu(false));
document.getElementById("present-toggle").addEventListener("click", () => setPresenting(!isPresenting()));
// Options du minuteur : menu « Menu » du vidéoprojecteur.
app.addEventListener("click", (e) => {
  const style = e.target.closest("[data-timer-style]");
  if (style) setTimerStyle(style.dataset.timerStyle);
  const format = e.target.closest("[data-timer-format]");
  if (format) setTimerFormat(format.dataset.timerFormat);
});
// Passage du seuil des 1024 px en mode Présentation : l'écran de la manche passe en phases (ou en sort).
matchMedia("(min-width: 1024px)").addEventListener("change", () => {
  // L'écran de la manche place aussi son minuteur selon la largeur (colonne de droite ou sous « qui commence »).
  if (!modal.hidden) return;
  if (app.dataset.view === "host" || (isPresenting() && ["debrief", "end"].includes(app.dataset.view))) render();
});
// La taille appliquée dépend de la hauteur de l'écran (plafond) : le menu la suit.
window.addEventListener("resize", () => {
  if (isPresenting()) syncPresent();
});
window.addEventListener("load", paintWeight);
// Retour visuel à l'appui : la classe .is-pressed reste au moins 150 ms, même pour un toucher très
// bref (l'état :active seul est souvent invisible sur mobile). L'écouteur « touchstart » active
// aussi :active sur Safari iPhone.
const PRESSABLE = ".btn, .chip, .seat-btn, .tile, .resume-item a, .stepper button, .icon-btn, .mode-toggle, .topbar-help, .menu-toggle, .present-step, .link-btn";
document.addEventListener("touchstart", () => {}, { passive: true });
document.addEventListener("pointerdown", (e) => {
  const el = e.target.closest(PRESSABLE);
  if (!el || el.disabled) return;
  const since = Date.now();
  el.classList.add("is-pressed");
  const release = () => {
    setTimeout(() => el.classList.remove("is-pressed"), Math.max(0, 150 - (Date.now() - since)));
    document.removeEventListener("pointerup", release);
    document.removeEventListener("pointercancel", release);
  };
  document.addEventListener("pointerup", release);
  document.addEventListener("pointercancel", release);
});
// Invitation d'installation gardée (voir « Application installable » plus bas) : déclarée avant le
// premier affichage, que la tuile de l'accueil consulte.
let installPrompt = null;
window.addEventListener("hashchange", render);
syncModeToggle();
render();

// --- Application installable (PWA) -----------------------------------------------------------
// Chrome, Edge et Android proposent l'installation par l'événement beforeinstallprompt : on le garde
// pour le bouton de la tuile « Installer l'application ». iPhone et iPad n'ont pas cet événement : la
// tuile y explique le geste « Partager → Sur l'écran d'accueil ». Une fois installée (ou ouverte en
// mode installé), la tuile disparaît.
function isStandalone() {
  return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
}

function isAppleMobile() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function canInstall() {
  return !isStandalone() && (installPrompt !== null || isAppleMobile());
}

function syncInstallTile() {
  const tile = document.getElementById("install-tile");
  if (tile) tile.hidden = !canInstall();
}

async function installApp() {
  if (installPrompt) {
    const prompt = installPrompt;
    installPrompt = null; // l'événement ne sert qu'une fois
    prompt.prompt();
    await prompt.userChoice.catch(() => null);
    syncInstallTile();
    return;
  }
  openModal(`
    <h2>${t("install.iosTitle")}</h2>
    <ol class="install-steps">
      <li>${t("install.iosStep1")} <svg class="install-share" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 11v9h14v-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></li>
      <li>${t("install.iosStep2")}</li>
    </ol>
    <p class="hint">${t("install.iosNote")}</p>
    <button class="btn btn--primary" data-close>${t("common.close")}</button>`);
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault(); // pas de bandeau du navigateur : la tuile de l'accueil propose l'installation
  installPrompt = e;
  syncInstallTile();
});
window.addEventListener("appinstalled", () => {
  installPrompt = null;
  syncInstallTile();
  announce(t("install.done"));
});

// Nouvelle version : le service worker la récupère et prend la main ; un bandeau propose de recharger
// la page, sans l'imposer (la partie en cours, enregistrée sur l'appareil, est conservée).
function showUpdateBanner() {
  if (document.getElementById("update-banner")) return;
  const banner = document.createElement("div");
  banner.id = "update-banner";
  banner.className = "update-banner";
  banner.setAttribute("role", "status");
  banner.innerHTML = `
    <p>${t("update.available")}</p>
    <div class="update-actions">
      <button type="button" class="btn btn--small btn--primary" id="update-reload">${t("update.reload")}</button>
      <button type="button" class="btn btn--small" id="update-later">${t("update.later")}</button>
    </div>`;
  document.body.append(banner);
  document.body.classList.add("has-update-banner");
  // La page garde en bas une marge de la hauteur du bandeau, pour que rien ne reste caché dessous.
  const resize = new ResizeObserver(() => {
    document.body.style.setProperty("--update-banner-height", `${banner.offsetHeight}px`);
  });
  resize.observe(banner);
  document.getElementById("update-reload").onclick = () => location.reload();
  document.getElementById("update-later").onclick = () => {
    resize.disconnect();
    banner.remove();
    document.body.classList.remove("has-update-banner");
    document.body.style.removeProperty("--update-banner-height");
  };
}

// Application installée : on garde aussi en cache, une fois, ce qui n'est chargé qu'à la demande
// (bibliothèque QR de l'animateur, dos de cartes hors mode low-tech), pour jouer sans réseau.
function warmOfflineCache() {
  const files = ["vendor/qrcode.min.js"];
  if (!isLowTech()) {
    for (const rule of RULES) files.push(rule.back, rule.back.replace(".webp", "-mini.webp"));
  }
  for (const file of files) fetch(file).catch(() => {});
}

// Service worker : sur un site sécurisé (HTTPS, ou localhost pour les essais).
if ("serviceWorker" in navigator && window.isSecureContext) {
  // Le premier contrôleur d'une première visite n'est pas une mise à jour : pas de bandeau ; les
  // suivants (nouvelle version publiée pendant que la page est ouverte) le sont.
  let hasController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hasController) showUpdateBanner();
    hasController = true;
  });
  navigator.serviceWorker
    .register("sw.js")
    .then((registration) => {
      // Une application installée reste ouverte longtemps : on cherche une mise à jour à chaque retour
      // au premier plan, et toutes les heures.
      const check = () => registration.update().catch(() => {});
      document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && check());
      setInterval(check, 60 * 60 * 1000);
      if (isStandalone()) navigator.serviceWorker.ready.then(() => setTimeout(warmOfflineCache, 3000));
    })
    .catch(() => {});
}
