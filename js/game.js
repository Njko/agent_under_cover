// Moteur du jeu, 100 % déterministe.
//
// Il n'y a pas de serveur : l'hôte génère un « code de partie » qui contient une graine
// aléatoire et les paramètres. Chaque téléphone recalcule localement la même distribution
// à partir de (code, numéro de manche, numéro de joueur). Tous les appareils obtiennent donc
// exactement le même résultat sans jamais communiquer entre eux.

import { EDITION_IDS, RULES, rulesOf } from "./cards.js";
import { t } from "./i18n.js";

const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // 32 symboles, sans 0/O/1/I
export const CODE_LENGTH = 12; // 12 × 5 bits = 60 bits, affichés en 3 groupes de 4
export const MAX_ROUNDS = 16;
export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 10;
// Au-delà de ce nombre de joueurs, le jeu de base n'a pas assez de cartes différentes : l'extension
// est obligatoire.
export const MAX_BASE_PLAYERS = 5;
// Deux undercovers seulement à partir de ce nombre de joueurs.
export const MIN_PLAYERS_TWO_UNDERCOVERS = 7;
export const MIN_COMPET_PLAYERS = 4;

// --- Aléatoire reproductible ------------------------------------------------------------

function hash32(...values) {
  let h = 0x811c9dc5;
  for (const v of values) {
    h ^= v >>> 0;
    h = Math.imul(h, 0x01000193);
    h ^= h >>> 15;
    h = Math.imul(h, 0x2c1b3c6d);
    h ^= h >>> 12;
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(array, rand) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// --- Code de partie -----------------------------------------------------------------------
// Bits : graine (16) | éditions (16) | jeu de cartes (1) | cartes undercover (1) | mode (1) | joueurs-3 (4)
//        | undercovers-1 (1) | règles jouées (7) | ordre des règles (1) | manches-1 (4) | contrôle (8)
// Éditions : un bit par édition de EDITION_IDS (16 au plus). Un seul bit : partie d'une seule édition ;
// plusieurs : mode Mélange (edition = MIX), dont le paquet mêle les cartes des éditions cochées.
// Les valeurs dépassent 53 bits : on calcule en BigInt.

// Identifiant de l'édition d'une partie en mode Mélange.
export const MIX = "melange";

export const MODES = ["coop", "compet"]; // coopératif (par défaut) ou compétitif
// Jeu de cartes : "base" (cartes validées) ou "ext" (jeu de base + extension à valider).
export const DECK_CHOICES = ["base", "ext"];
// Cartes des undercovers quand ils sont deux : la même carte, ou une carte différente chacun
// (possible seulement si la règle en a au moins deux, c'est-à-dire avec l'extension).
export const UC_CARDS = ["same", "distinct"];

const FIELDS = [
  ["seed", 16],
  ["editions", 16],
  ["deck", 1],
  ["ucCards", 1],
  ["mode", 1],
  ["players", 4],
  ["undercovers", 1],
  ["rulesMask", 7],
  ["ordered", 1],
  ["rounds", 4],
];
const CHECK_BITS = 8;

function checksum(payload) {
  // Le sel change avec le format du code : les codes de l'ancien format sont refusés.
  return hash32(Number(payload % 2n ** 32n), Number(payload >> 32n), 0xc0de12) % 2 ** CHECK_BITS;
}

/** Éditions dont les cartes composent le paquet : celle de la partie, ou les éditions cochées du Mélange. */
export function editionsOf({ edition = "classique", editions } = {}) {
  return edition === MIX ? EDITION_IDS.filter((id) => editions?.includes(id)) : [edition];
}

/**
 * Règles du paquet de la partie. En mode Mélange, chaque règle réunit les cartes de toutes les éditions
 * cochées (l'énoncé et la question de débrief sont communs à toutes les éditions).
 */
const mixedRules = new Map();
export function gameRules(settings) {
  const editions = editionsOf(settings);
  if (editions.length === 1) return rulesOf(editions[0]);
  const key = editions.join("+");
  if (!mixedRules.has(key)) mixedRules.set(key, mixRules(editions));
  return mixedRules.get(key);
}

function mixRules(editions) {
  return RULES.map((rule) => {
    const parts = editions.map((id) => rulesOf(id).find((r) => r.id === rule.id));
    return { ...rule, civilians: parts.flatMap((r) => r.civilians), undercovers: parts.flatMap((r) => r.undercovers), parts };
  });
}

/** Édition d'origine d'une carte, d'après son identifiant (« ops:R1-C03 » → « ops »). */
export const cardEdition = (card) => card?.id?.split(":")[0];

// En coopératif, on parle de « pratique infiltrée » plutôt que d'undercover (clés « …Coop »).
const forMode = (mode, key) => (mode === "compet" ? key : `${key}Coop`);

export function validateSettings({ players, undercovers, rules = [1], rounds = 1, mode = "coop", deck = "base", edition = "classique", editions }) {
  if (edition === MIX ? editionsOf({ edition, editions }).length < 2 : !EDITION_IDS.includes(edition)) {
    return t("error.mixEditions");
  }
  if (!Number.isInteger(players) || players < MIN_PLAYERS || players > MAX_PLAYERS) {
    return t("error.players", { min: MIN_PLAYERS, max: MAX_PLAYERS });
  }
  if (undercovers !== 1 && undercovers !== 2) {
    return t(forMode(mode, "error.undercovers"));
  }
  if (players - undercovers < 2) {
    return t(forMode(mode, "error.civilians"));
  }
  if (undercovers === 2 && players < MIN_PLAYERS_TWO_UNDERCOVERS) {
    return t(forMode(mode, "error.twoUndercovers"), { n: MIN_PLAYERS_TWO_UNDERCOVERS });
  }
  if (mode === "compet" && players < MIN_COMPET_PLAYERS) {
    return t("error.compet", { n: MIN_COMPET_PLAYERS });
  }
  if (!rules.length) {
    return t("error.noRule");
  }
  if (deck === "base" && players > MAX_BASE_PLAYERS) {
    return t("error.baseDeck", { n: MAX_BASE_PLAYERS });
  }
  const shortage = deckShortage({ players, undercovers, rules, mode, deck, edition, editions });
  if (shortage) return shortage;
  if (!Number.isInteger(rounds) || rounds < 1 || rounds > MAX_ROUNDS) {
    return t("error.rounds", { max: MAX_ROUNDS });
  }
  return null;
}

/**
 * Deux joueurs ne doivent jamais recevoir la même carte : chaque règle jouée doit avoir au moins une
 * bonne pratique par équipier. Renvoie le message à afficher, ou null s'il y a assez de cartes.
 */
export function deckShortage({ players, undercovers, rules, mode = "coop", deck = "base", edition = "classique", editions }) {
  const civilians = players - undercovers;
  // Une seule édition : le message nomme l'édition et propose le Mégamix (ou moins de joueurs).
  if (edition !== MIX) {
    const chosen = gameRules({ edition }).filter((r) => rules.includes(r.id));
    const available = Math.min(...chosen.map((r) => rulePool(r, deck).civilians.length));
    if (chosen.length && available < civilians) {
      return t("error.editionShortage", { edition: t(`edition.${edition}`), players, available, civilians, max: available + undercovers, mix: t("setup.editionMix") });
    }
    return null;
  }
  for (const rule of gameRules({ edition, editions }).filter((r) => rules.includes(r.id))) {
    const available = rulePool(rule, deck).civilians.length;
    if (available < civilians) return t(forMode(mode, "error.shortage"), { id: rule.id, available, civilians });
  }
  return null;
}

export function encodeCode({ seed, players, undercovers, rules, ordered = false, rounds = 7, mode = "coop", deck = "base", ucCards = "same", edition = "classique", editions }) {
  if (edition !== MIX && !EDITION_IDS.includes(edition)) throw new Error("Édition inconnue.");
  rules = rules ?? RULES.map((r) => r.id);
  const error = validateSettings({ players, undercovers, rules, rounds, mode, deck, edition, editions });
  if (error) throw new Error(error);
  const values = {
    seed: seed % 2 ** 16,
    editions: editionsOf({ edition, editions }).reduce((mask, id) => mask | (1 << EDITION_IDS.indexOf(id)), 0),
    deck: Math.max(0, DECK_CHOICES.indexOf(deck)),
    ucCards: Math.max(0, UC_CARDS.indexOf(ucCards)),
    mode: Math.max(0, MODES.indexOf(mode)),
    players: players - MIN_PLAYERS,
    undercovers: undercovers - 1,
    rulesMask: rules.reduce((mask, id) => mask | (1 << (id - 1)), 0),
    ordered: ordered ? 1 : 0,
    rounds: rounds - 1,
  };
  const payload = FIELDS.reduce((acc, [name, bits]) => (acc << BigInt(bits)) | BigInt(values[name]), 0n);
  let value = (payload << BigInt(CHECK_BITS)) | BigInt(checksum(payload));
  let code = "";
  for (let i = 0; i < CODE_LENGTH; i++) {
    code = ALPHABET[Number(value % 32n)] + code;
    value /= 32n;
  }
  return code;
}

export function normalizeCode(raw) {
  return String(raw || "")
    .toUpperCase()
    .replace(/[\s-]/g, "");
}

export function decodeCode(raw) {
  const code = normalizeCode(raw);
  if (code.length !== CODE_LENGTH) return null;
  let value = 0n;
  for (const ch of code) {
    const idx = ALPHABET.indexOf(ch);
    if (idx < 0) return null;
    value = value * 32n + BigInt(idx);
  }
  let payload = value >> BigInt(CHECK_BITS);
  if (checksum(payload) !== Number(value % 2n ** BigInt(CHECK_BITS))) return null;
  const v = {};
  for (const [name, bits] of [...FIELDS].reverse()) {
    v[name] = Number(payload % 2n ** BigInt(bits));
    payload >>= BigInt(bits);
  }
  const editions = EDITION_IDS.filter((_, i) => v.editions & (1 << i));
  if (!editions.length || v.editions >= 2 ** EDITION_IDS.length) return null;
  const settings = {
    seed: v.seed,
    players: v.players + MIN_PLAYERS,
    undercovers: v.undercovers + 1,
    rules: RULES.map((r) => r.id).filter((id) => v.rulesMask & (1 << (id - 1))),
    ordered: v.ordered === 1,
    rounds: v.rounds + 1,
    mode: MODES[v.mode],
    deck: DECK_CHOICES[v.deck],
    ucCards: UC_CARDS[v.ucCards],
    edition: editions.length > 1 ? MIX : editions[0],
    ...(editions.length > 1 ? { editions } : {}),
  };
  if (validateSettings(settings)) return null;
  return { code, ...settings };
}

export function newCode(settings, random = Math.random) {
  const seed = Math.floor(random() * 2 ** 16);
  return encodeCode({ ...settings, seed });
}

// --- Distribution des cartes --------------------------------------------------------------

export function ruleForRound(game, round) {
  // Les règles choisies sont toutes jouées une fois (dans l'ordre ou au hasard) avant de recommencer.
  const rules = gameRules(game).filter((r) => game.rules.includes(r.id));
  if (game.ordered) return rules[(round - 1) % rules.length];
  const cycle = Math.floor((round - 1) / rules.length);
  const order = shuffle(rules, mulberry32(hash32(game.seed, cycle, 0x52554c45)));
  return order[(round - 1) % rules.length];
}

// Tirage pondéré, sans remise : chaque joueur a un poids divisé par 4 à chaque fois qu'il a déjà
// eu le rôle. Un même joueur peut encore l'avoir deux fois de suite (personne ne peut en déduire
// son rôle), mais c'est rare : le rôle tourne au fil des manches.
const REPEAT_PENALTY = 4;

function weightedPick(candidates, counts, rand) {
  const weights = candidates.map((seat) => REPEAT_PENALTY ** -counts[seat]);
  let x = rand() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < candidates.length; i++) {
    x -= weights[i];
    if (x < 0) return candidates[i];
  }
  return candidates[candidates.length - 1];
}

/** Cartes d'une règle pour le jeu choisi : jeu de base seul, ou jeu de base et extension. */
export function rulePool(rule, deck = "base") {
  const keep = (card) => deck === "ext" || card.deck === "base";
  return { civilians: rule.civilians.filter(keep), undercovers: rule.undercovers.filter(keep) };
}

// Mélange, puis place en tête les cartes les moins distribuées dans les manches précédentes.
function freshFirst(cards, usage, rand) {
  return shuffle(cards, rand).sort((a, b) => (usage.get(a.id) || 0) - (usage.get(b.id) || 0));
}

function singleEditionCards(game, pool, usage, rand) {
  // Une carte undercover par undercover si demandé et si la règle en a assez, sinon la même pour tous.
  const ucDeck = freshFirst(pool.undercovers, usage, rand);
  const ucCount = game.ucCards === "distinct" ? Math.min(game.undercovers, ucDeck.length) : 1;
  return { undercoverCards: ucDeck.slice(0, ucCount), civilianCards: freshFirst(pool.civilians, usage, rand) };
}

/**
 * Mode Mélange : à chaque manche, quelques éditions parmi les éditions cochées (les moins jouées d'abord).
 * Chacune figure sur au moins deux cartes d'équipiers : l'undercover ne se trahit pas par un vocabulaire
 * que personne d'autre n'a. Avec peu d'équipiers, la manche peut ne mêler qu'une ou deux éditions.
 */
function mixedCards(game, rule, usage, rand) {
  const civilians = game.players - game.undercovers;
  const pools = rule.parts.map((part) => ({ edition: cardEdition(part.civilians[0]), ...rulePool(part, game.deck) }));
  const ordered = freshFirst(pools.map((p) => ({ ...p, id: `edition:${p.edition}` })), usage, rand);
  const count = Math.max(1, Math.min(ordered.length, Math.floor(civilians / 2)));
  // Éditions de la manche : les premières, complétées tant qu'elles n'ont pas assez de bonnes pratiques.
  const chosen = ordered.slice(0, count);
  for (const p of ordered.slice(count)) {
    if (chosen.reduce((n, c) => n + c.civilians.length, 0) >= civilians) break;
    chosen.push(p);
  }
  // Répartition des équipiers : 2 par édition, puis le reste tour à tour, sans dépasser le paquet de chacune.
  const share = chosen.map((p) => Math.min(2, p.civilians.length));
  let left = civilians - share.reduce((a, b) => a + b, 0);
  for (let i = 0; left > 0; i = (i + 1) % chosen.length) {
    if (share[i] < chosen[i].civilians.length) {
      share[i]++;
      left--;
    }
  }
  const civilianCards = shuffle(
    chosen.flatMap((p, i) => freshFirst(p.civilians, usage, rand).slice(0, share[i])),
    rand
  );
  // Undercover : une des éditions de la manche qui a au moins deux équipiers.
  const eligible = chosen.filter((p, i) => share[i] >= 2 && p.undercovers.length);
  const ucPool = eligible[Math.floor(rand() * eligible.length)] ?? chosen[0];
  return { undercoverCards: singleEditionCards(game, ucPool, usage, rand).undercoverCards, civilianCards };
}

function dealOne(game, round, ucCounts, starterCounts, usage) {
  const { seed, players, undercovers } = game;
  const rand = mulberry32(hash32(seed, round, 0x6465616c));
  const rule = ruleForRound(game, round);

  // Ordre de départ aléatoire, puis undercovers tirés en tenant compte des manches précédentes.
  let seats = shuffle(
    Array.from({ length: players }, (_, i) => i + 1),
    rand
  );
  const impostors = [];
  for (let k = 0; k < undercovers; k++) {
    const seat = weightedPick(
      seats.filter((s) => !impostors.includes(s)),
      ucCounts,
      rand
    );
    impostors.push(seat);
  }
  seats = [...impostors, ...seats.filter((s) => !impostors.includes(s))];
  const { undercoverCards, civilianCards } = rule.parts
    ? mixedCards(game, rule, usage, rand)
    : singleEditionCards(game, rulePool(rule, game.deck), usage, rand);
  const ucCount = undercoverCards.length;

  const roles = new Array(players + 1);
  let civilianIndex = 0;
  seats.forEach((seat, i) => {
    if (i < undercovers) {
      roles[seat] = { seat, role: "undercover", card: undercoverCards[i % ucCount] };
    } else {
      // validateSettings garantit au moins une carte par équipier : aucune carte n'est donnée deux fois.
      const card = civilianCards[civilianIndex];
      civilianIndex++;
      roles[seat] = { seat, role: "civilian", card };
    }
  });

  // Le premier joueur tourne lui aussi : on évite d'exposer toujours la même personne.
  const starter = weightedPick(
    Array.from({ length: players }, (_, i) => i + 1),
    starterCounts,
    rand
  );

  return { round, rule, roles: roles.slice(1), starter, undercover: undercoverCards[0], undercovers: undercoverCards };
}

/**
 * Calcule la manche complète : règle jouée, rôle et carte de chaque joueur (objet de js/cards.js),
 * cartes undercover distribuées (undercovers, avec leur explication ; undercover est la première),
 * premier joueur.
 * Les joueurs sont numérotés à partir de 1. Les manches précédentes sont recalculées pour
 * répartir le rôle d'undercover et la prise de parole.
 */
export function dealRound(game, round) {
  const ucCounts = new Array(game.players + 1).fill(0);
  const starterCounts = new Array(game.players + 1).fill(0);
  const usage = new Map(); // nombre de distributions de chaque carte (par identifiant)
  let deal;
  for (let r = 1; r <= round; r++) {
    deal = dealOne(game, r, ucCounts, starterCounts, usage);
    for (const role of deal.roles) if (role.role === "undercover") ucCounts[role.seat]++;
    for (const id of new Set(deal.roles.map((role) => role.card.id))) usage.set(id, (usage.get(id) || 0) + 1);
    for (const edition of new Set(deal.roles.map((role) => cardEdition(role.card)))) {
      usage.set(`edition:${edition}`, (usage.get(`edition:${edition}`) || 0) + 1);
    }
    starterCounts[deal.starter]++;
  }
  return deal;
}

// --- Mode coopératif ------------------------------------------------------------------------
// L'équipe désigne des suspects jusqu'à trouver l'undercover : 3 points au premier essai, 2 au
// deuxième, 1 au troisième, 0 ensuite.
export const COOP_MAX_POINTS = 3;

export function coopPoints(wrongGuesses) {
  return Math.max(0, COOP_MAX_POINTS - wrongGuesses);
}

/** Mode coopératif : la manche est gagnée quand tous les undercovers ont été désignés. */
export function coopFound(deal, designatedSeats) {
  return deal.roles.filter((r) => r.role === "undercover").every((r) => designatedSeats.includes(r.seat));
}

export function wrongGuesses(deal, designatedSeats) {
  return designatedSeats.filter((seat) => deal.roles[seat - 1].role !== "undercover").length;
}

// --- Mode compétitif -------------------------------------------------------------------------
export const POINTS = { civilian: 2, undercover: 10 };

/**
 * Points gagnés sur une manche terminée : 2 points par équipier si les équipiers gagnent,
 * 10 points par undercover encore en jeu si les undercovers gagnent.
 */
export function roundPoints(deal, result, eliminatedSeats) {
  const points = {};
  for (const r of deal.roles) {
    const wins =
      (result === "civilians" && r.role === "civilian") ||
      (result === "impostors" && r.role === "undercover" && !eliminatedSeats.includes(r.seat));
    if (wins) points[r.seat] = POINTS[r.role];
  }
  return points;
}

/** Détermine si la manche est terminée à partir des joueurs encore en jeu. */
export function outcome(deal, eliminatedSeats) {
  const alive = deal.roles.filter((r) => !eliminatedSeats.includes(r.seat));
  const impostors = alive.filter((r) => r.role === "undercover").length;
  const civilians = alive.length - impostors;
  if (impostors === 0) return "civilians";
  if (civilians <= 1) return "impostors";
  return null;
}
