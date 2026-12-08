import { test } from "node:test";
import assert from "node:assert/strict";
import { EDITIONS, EDITION_IDS, RULES } from "../js/cards.js";
import { MIX, cardEdition, editionsOf, MAX_BASE_PLAYERS, MAX_PLAYERS, MIN_PLAYERS_TWO_UNDERCOVERS, MIN_COMPET_PLAYERS, validateSettings, coopFound, rulePool, coopPoints, decodeCode, dealRound, encodeCode, newCode, outcome, roundPoints, ruleForRound, wrongGuesses } from "../js/game.js";

const base = { seed: 4242, players: 5, undercovers: 1 };

test("chaque règle a ses cartes civiles et undercover, un dos et ses textes", () => {
  assert.equal(RULES.length, 7);
  for (const r of RULES) {
    assert.ok(r.theme && r.back && r.summary && r.question, `règle ${r.id}`);
    for (const deck of ["base", "ext"]) {
      const pool = rulePool(r, deck);
      assert.ok(pool.civilians.length >= 4, `règle ${r.id}, ${deck}`);
      assert.ok(pool.undercovers.length >= 1, `règle ${r.id}, ${deck}`);
    }
    for (const c of [...r.civilians, ...r.undercovers]) {
      assert.ok(["base", "ext"].includes(c.deck) && c.text, `règle ${r.id} : ${c.text}`);
      if (c.deck === "ext") assert.ok(c.job, `métier manquant : ${c.text}`);
    }
    for (const u of r.undercovers) assert.ok(u.why, `explication manquante : ${u.text}`);
  }
  // Les textes évoluent (import Excel) : on vérifie ce dont le jeu a besoin, pas un nombre exact.
  // Avec l'extension, chaque règle doit fournir une carte différente à chaque civil d'une partie à 10.
  for (const r of RULES) {
    assert.ok(rulePool(r, "ext").civilians.length >= MAX_PLAYERS - 1, `règle ${r.id} : pas assez de cartes pour ${MAX_PLAYERS} joueurs`);
  }
  const texts = RULES.flatMap((r) => r.civilians.concat(r.undercovers).map((c) => c.text));
  assert.equal(new Set(texts).size, texts.length, "chaque carte est unique");
});

test("chaque carte a un identifiant unique, préfixé par son édition", () => {
  const ids = [];
  for (const [edition, { rules }] of Object.entries(EDITIONS)) {
    for (const r of rules) {
      r.civilians.forEach((c, i) => assert.equal(c.id, `${edition}:R${r.id}-C${String(i + 1).padStart(2, "0")}`));
      r.undercovers.forEach((c, i) => assert.equal(c.id, `${edition}:R${r.id}-U${String(i + 1).padStart(2, "0")}`));
      ids.push(...r.civilians.concat(r.undercovers).map((c) => c.id));
    }
  }
  assert.equal(new Set(ids).size, ids.length);
});

test("le code encode et décode les paramètres", () => {
  for (let players = 3; players <= MAX_PLAYERS; players++) {
    for (const undercovers of [1, 2]) {
      if (players - undercovers < 2 || (undercovers === 2 && players < MIN_PLAYERS_TWO_UNDERCOVERS)) continue;
      for (const rounds of [1, 5, 16]) {
        for (const mode of players < 4 ? ["coop"] : ["coop", "compet"]) {
          const seed = (players * 7919 + undercovers * 31 + rounds) % 2 ** 16;
          const rules = [1, 3, 7];
          // Jeu de base quand il suffit (au plus 5 joueurs, assez de cartes), sinon l'extension.
          const deck = rounds === 5 || validateSettings({ players, undercovers, rules, deck: "base" }) ? "ext" : "base";
          const ucCards = rounds === 16 ? "distinct" : "same";
          const code = encodeCode({ seed, players, undercovers, rules, ordered: true, rounds, mode, deck, ucCards });
          assert.match(code, /^[2-9A-HJ-NP-Z]{12}$/);
          assert.deepEqual(decodeCode(code), { code, seed, players, undercovers, rules, ordered: true, rounds, mode, deck, ucCards, edition: "classique" });
        }
        if (validateSettings({ players, undercovers, rules: RULES.map((r) => r.id) })) continue;
        const code = encodeCode({ seed: 1, players, undercovers, rounds });
        assert.equal(decodeCode(code).mode, "coop", "coopératif par défaut");
        assert.equal(decodeCode(code).deck, "base", "jeu de base par défaut");
        assert.equal(decodeCode(code).ucCards, "same", "même carte pour les undercovers par défaut");
        assert.equal(decodeCode(code.toLowerCase().replace(/(....)/, "$1 ")).code, code);
      }
    }
  }
});

test("les paramètres invalides sont refusés", () => {
  assert.throws(() => encodeCode({ ...base, rules: [] }));
  assert.throws(() => encodeCode({ ...base, rounds: 0 }));
  assert.throws(() => encodeCode({ ...base, rounds: 17 }));
  assert.throws(() => encodeCode({ ...base, players: 3, undercovers: 2 }));
});

test("un code mal saisi est rejeté", () => {
  const code = encodeCode(base);
  let rejected = 0;
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  for (const ch of alphabet) {
    const typo = ch + code.slice(1);
    if (typo !== code && decodeCode(typo) === null) rejected++;
  }
  assert.ok(rejected >= 29, `seulement ${rejected} fautes de frappe détectées`);
  assert.equal(decodeCode("ABC"), null);
  assert.equal(decodeCode("0OI1!!0O"), null);
});

test("la distribution est identique sur tous les appareils et respecte les rôles et le jeu choisi", () => {
  for (const deck of ["base", "ext"]) {
    // Jeu de base : 5 joueurs au plus, donc 1 undercover ; extension : 7 joueurs dont 2 undercovers.
    const [players, undercovers] = deck === "base" ? [5, 1] : [7, 2];
    const code = newCode({ players, undercovers, rounds: 10, deck });
    const game = decodeCode(code);
    for (let round = 1; round <= 10; round++) {
      const a = dealRound(game, round);
      assert.deepEqual(a, dealRound(decodeCode(code), round));
      assert.equal(a.roles.filter((r) => r.role === "undercover").length, undercovers);
      assert.equal(a.roles.filter((r) => r.role === "civilian").length, players - undercovers);
      const pool = rulePool(a.rule, deck);
      assert.ok(pool.undercovers.includes(a.undercover));
      for (const r of a.roles) {
        if (r.role === "undercover") assert.equal(r.card, a.undercover);
        else assert.ok(pool.civilians.includes(r.card));
      }
      assert.ok(a.starter >= 1 && a.starter <= players);
    }
  }
});

test("avec l'extension, une règle qui revient change de carte undercover", () => {
  for (let seed = 0; seed < 50; seed++) {
    const game = decodeCode(encodeCode({ ...base, seed, rules: [3], rounds: 4, deck: "ext" }));
    const texts = Array.from({ length: 4 }, (_, i) => dealRound(game, i + 1).undercover.text);
    const expected = Math.min(4, rulePool(RULES[2], "ext").undercovers.length);
    assert.equal(new Set(texts).size, expected, `graine ${seed}`);
  }
});

test("les codes de l'ancien format sont refusés", () => {
  // Codes valides avant l'ajout du choix du jeu de cartes (graine sur 16 bits).
  let accepted = 0;
  // 22P539YAG : code à 9 caractères, valide avant le passage à 12 caractères (mode Mélange).
  for (const old of ["224SJA37", "22P539YAG"]) if (decodeCode(old)) accepted++;
  assert.equal(accepted, 0);
});

test("les civils reçoivent des cartes différentes tant que possible", () => {
  const game = decodeCode(encodeCode({ ...base, seed: 42 }));
  for (let round = 1; round <= 7; round++) {
    const cards = dealRound(game, round).roles.filter((r) => r.role === "civilian").map((r) => r.card.text);
    assert.equal(new Set(cards).size, cards.length);
  }
});

test("les 7 règles sont jouées une fois chacune avant de se répéter", () => {
  const game = decodeCode(encodeCode({ ...base, seed: 999 }));
  const ids = Array.from({ length: 7 }, (_, i) => ruleForRound(game, i + 1).id);
  assert.deepEqual([...ids].sort(), [1, 2, 3, 4, 5, 6, 7]);
});

test("seules les règles choisies sont jouées, dans l'ordre si demandé", () => {
  const random = decodeCode(encodeCode({ ...base, rules: [2, 4, 6] }));
  const ids = Array.from({ length: 9 }, (_, i) => ruleForRound(random, i + 1).id);
  assert.ok(ids.every((id) => [2, 4, 6].includes(id)));
  assert.deepEqual([...ids.slice(0, 3)].sort(), [2, 4, 6]);

  const ordered = decodeCode(encodeCode({ ...base, rules: [6, 2, 4], ordered: true }));
  assert.deepEqual(Array.from({ length: 4 }, (_, i) => ruleForRound(ordered, i + 1).id), [2, 4, 6, 2]);

  const single = decodeCode(encodeCode({ ...base, rules: [3] }));
  for (let round = 1; round <= 3; round++) assert.equal(dealRound(single, round).rule.id, 3);
});

test("conditions de victoire et points", () => {
  const game = decodeCode(encodeCode({ ...base, players: 4 }));
  const deal = dealRound(game, 1);
  const uc = deal.roles.find((r) => r.role === "undercover").seat;
  const civ = deal.roles.filter((r) => r.role === "civilian").map((r) => r.seat);
  assert.equal(outcome(deal, []), null);
  assert.equal(outcome(deal, [uc]), "civilians");
  assert.equal(outcome(deal, [civ[0]]), null);
  assert.equal(outcome(deal, [civ[0], civ[1]]), "impostors");

  assert.deepEqual(roundPoints(deal, "civilians", [uc]), Object.fromEntries(civ.map((s) => [s, 2])));
  assert.deepEqual(roundPoints(deal, "impostors", [civ[0], civ[1]]), { [uc]: 10 });
  assert.deepEqual(roundPoints(deal, "revealed", []), {});
});

test("mode coopératif : barème 3/2/1/0 selon les erreurs de désignation", () => {
  assert.deepEqual([0, 1, 2, 3, 4].map(coopPoints), [3, 2, 1, 0, 0]);
  const game = decodeCode(encodeCode({ ...base, players: 7, undercovers: 2, deck: "ext" }));
  const deal = dealRound(game, 1);
  const ucs = deal.roles.filter((r) => r.role === "undercover").map((r) => r.seat);
  const civ = deal.roles.find((r) => r.role === "civilian").seat;
  assert.equal(coopFound(deal, [ucs[0]]), false);
  assert.equal(coopFound(deal, [ucs[0], civ, ucs[1]]), true);
  assert.equal(wrongGuesses(deal, [ucs[0], civ, ucs[1]]), 1);
});

test("le compétitif demande au moins 4 joueurs", () => {
  assert.equal(MIN_COMPET_PLAYERS, 4);
  assert.throws(() => encodeCode({ ...base, players: 3, mode: "compet" }));
  assert.ok(encodeCode({ ...base, players: 3, mode: "coop" }));
  assert.ok(encodeCode({ ...base, players: 4, mode: "compet" }));
});

test("le rôle d'undercover et la prise de parole tournent d'une manche à l'autre", () => {
  // Sur de nombreuses parties de 4 joueurs en 5 manches, compare au tirage uniforme.
  let repeats = 0, transitions = 0, sameStarter = 0, heavy = 0, games = 0;
  for (let seed = 0; seed < 2000; seed++) {
    const game = decodeCode(encodeCode({ seed, players: 4, undercovers: 1, rounds: 5, mode: "compet" }));
    const counts = [0, 0, 0, 0, 0];
    let prevUc = null, prevStarter = null;
    for (let round = 1; round <= 5; round++) {
      const deal = dealRound(game, round);
      const uc = deal.roles.find((r) => r.role === "undercover").seat;
      counts[uc]++;
      if (prevUc !== null) {
        transitions++;
        if (uc === prevUc) repeats++;
        if (deal.starter === prevStarter) sameStarter++;
      }
      prevUc = uc;
      prevStarter = deal.starter;
    }
    games++;
    if (Math.max(...counts) >= 4) heavy++;
  }
  // Tirage uniforme : 25 % de répétitions. Ici, rares mais possibles (pas de déduction certaine).
  assert.ok(repeats / transitions < 0.12, `répétitions undercover : ${repeats / transitions}`);
  assert.ok(repeats > 0, "un joueur peut encore être undercover deux fois de suite");
  assert.ok(sameStarter / transitions < 0.12, `répétitions premier joueur : ${sameStarter / transitions}`);
  assert.ok(heavy / games < 0.005, `undercover 4 fois sur 5 : ${heavy / games}`);
});

test("la distribution tient compte des manches précédentes de façon déterministe", () => {
  const game = decodeCode(encodeCode({ seed: 99, players: 7, undercovers: 2, rounds: 8, deck: "ext" }));
  for (let round = 1; round <= 8; round++) {
    const deal = dealRound(game, round);
    assert.deepEqual(deal, dealRound(game, round));
    assert.equal(deal.roles.filter((r) => r.role === "undercover").length, 2);
  }
});

test("deux undercovers : même carte, ou une carte chacun si la règle en a assez", () => {
  for (let seed = 0; seed < 40; seed++) {
    const settings = { seed, players: 7, undercovers: 2, rounds: 7 };
    const cardsOf = (deal) => deal.roles.filter((r) => r.role === "undercover").map((r) => r.card.text);
    // Par défaut : la même carte pour les deux (7 joueurs et plus : toujours avec l'extension).
    const same = dealRound(decodeCode(encodeCode({ ...settings, deck: "ext" })), 1);
    assert.equal(new Set(cardsOf(same)).size, 1);
    assert.equal(same.undercovers.length, 1);
    // Une carte chacun avec l'extension (4 cartes undercover par règle).
    const ext = decodeCode(encodeCode({ ...settings, deck: "ext", ucCards: "distinct" }));
    for (let round = 1; round <= 7; round++) {
      const deal = dealRound(ext, round);
      const cards = cardsOf(deal);
      assert.equal(new Set(cards).size, 2, `graine ${seed}, manche ${round}`);
      assert.deepEqual(deal.undercovers.map((u) => u.text).sort(), [...cards].sort());
      assert.ok(deal.undercovers.every((u) => u.why));
    }
  }
});

test("deux joueurs ne reçoivent jamais la même carte", () => {
  const allRules = RULES.map((r) => r.id);
  let games = 0;
  for (let players = 3; players <= MAX_PLAYERS; players++) {
    for (const undercovers of [1, 2]) {
      for (const deck of ["base", "ext"]) {
        for (const ucCards of ["same", "distinct"]) {
          if (validateSettings({ players, undercovers, rules: allRules, deck })) continue;
          for (let seed = 0; seed < 12; seed++) {
            const game = decodeCode(encodeCode({ seed: seed * 101 + players, players, undercovers, rounds: 14, deck, ucCards }));
            for (let round = 1; round <= 14; round++) {
              const civilians = dealRound(game, round).roles.filter((r) => r.role === "civilian").map((r) => r.card.text);
              assert.equal(new Set(civilians).size, civilians.length, `${players} joueurs, ${deck}, manche ${round}`);
            }
            games++;
          }
        }
      }
    }
  }
  assert.ok(games > 200);
});

test("10 joueurs au plus, et l'extension est obligatoire au-delà de 5 joueurs", () => {
  assert.equal(MAX_PLAYERS, 10);
  assert.equal(MAX_BASE_PLAYERS, 5);
  assert.throws(() => encodeCode({ ...base, players: 11, deck: "ext" }));
  assert.ok(encodeCode({ ...base, players: 10, deck: "ext" }));
  assert.throws(() => encodeCode({ ...base, players: 6, deck: "base" }), /Au-delà de 5 joueurs/);
  assert.ok(encodeCode({ ...base, players: 6, deck: "ext" }));
  // Jusqu'à 5 joueurs, le jeu de base suffit pour toutes les règles, même avec 1 seul undercover.
  const allRules = RULES.map((r) => r.id);
  for (let players = 3; players <= 5; players++) assert.equal(validateSettings({ players, undercovers: 1, rules: allRules, deck: "base" }), null);
});

test("deux undercovers à partir de 7 joueurs seulement", () => {
  assert.equal(MIN_PLAYERS_TWO_UNDERCOVERS, 7);
  assert.throws(() => encodeCode({ ...base, players: 6, undercovers: 2, deck: "ext" }), /à partir de 7 joueurs/);
  assert.ok(encodeCode({ ...base, players: 7, undercovers: 2, deck: "ext" }));
});

test("édition PO : stockée dans le code, mêmes règles, mêmes effectifs que l'édition générique, cartes différentes", () => {
  const po = decodeCode(encodeCode({ ...base, edition: "po", rules: [1, 2, 3, 4, 5, 6, 7] }));
  assert.equal(po.edition, "po");
  assert.equal(decodeCode(encodeCode(base)).edition, "classique");
  assert.throws(() => encodeCode({ ...base, edition: "inconnue" }));
  for (const [i, rule] of EDITIONS.po.rules.entries()) {
    const gen = EDITIONS.classique.rules[i];
    for (const deck of ["base", "ext"]) {
      const a = rulePool(rule, deck);
      const b = rulePool(gen, deck);
      assert.equal(a.civilians.length, b.civilians.length, `règle ${rule.id}, ${deck} : civils`);
      assert.equal(a.undercovers.length, b.undercovers.length, `règle ${rule.id}, ${deck} : undercovers`);
    }
    assert.ok(rule.undercovers.every((u) => u.why), `règle ${rule.id} : chaque undercover a son explication`);
  }
  const deal = dealRound(po, 1);
  assert.ok(EDITIONS.po.rules.some((r) => r.undercovers.includes(deal.roles.find((x) => x.role === "undercover").card)));
});

test("6 cartes undercover par règle (4 dans les éditions métier), chacune avec sa difficulté, et le jeu de base ne garde qu'une facile", () => {
  for (const [edition, { rules }] of Object.entries(EDITIONS)) {
    for (const rule of rules) {
      const levels = (cards) => ["easy", "medium", "hard"].map((l) => cards.filter((u) => u.level === l).length);
      assert.equal(rule.undercovers.length, ["classique", "po"].includes(edition) ? 6 : 4, `${edition}, règle ${rule.id}`);
      assert.equal(levels(rule.undercovers).reduce((a, b) => a + b), rule.undercovers.length, `${edition}, règle ${rule.id} : difficulté connue`);
      assert.deepEqual(levels(rulePool(rule, "base").undercovers), [1, 0, 0], `${edition}, règle ${rule.id} : jeu de base`);
    }
  }
});

test("mode Mélange : le code retient les éditions cochées", () => {
  const editions = ["po", "dev", "ops"];
  const game = decodeCode(encodeCode({ ...base, edition: MIX, editions: ["ops", "po", "dev"] }));
  assert.equal(game.edition, MIX);
  assert.deepEqual(game.editions, editions);
  assert.deepEqual(editionsOf(game), editions);
  // Une seule édition cochée : ce n'est pas un mélange.
  assert.throws(() => encodeCode({ ...base, edition: MIX, editions: ["po"] }));
  assert.equal(decodeCode(encodeCode({ ...base, edition: "dev" })).editions, undefined);
});

test("mode Mélange : chaque édition d'une manche figure sur au moins deux cartes d'équipiers", () => {
  const all = EDITION_IDS;
  for (const players of [4, 5, 6, 8, 10]) {
    for (const undercovers of players >= 7 ? [1, 2] : [1]) {
      for (const seed of [1, 99, 4242]) {
        const game = decodeCode(encodeCode({ ...base, seed, players, undercovers, deck: "ext", rounds: 16, edition: MIX, editions: all, ucCards: "distinct" }));
        const seen = new Set();
        for (let round = 1; round <= 16; round++) {
          const deal = dealRound(game, round);
          const civilians = deal.roles.filter((r) => r.role === "civilian");
          assert.equal(new Set(civilians.map((r) => r.card.id)).size, civilians.length, "jamais deux fois la même carte");
          const count = {};
          for (const r of civilians) count[cardEdition(r.card)] = (count[cardEdition(r.card)] || 0) + 1;
          for (const u of deal.undercovers) assert.ok(count[cardEdition(u)] >= 2, `undercover ${u.id} : son édition est sur 2 cartes d'équipiers`);
          if (civilians.length >= 2) for (const n of Object.values(count)) assert.ok(n >= 2, "chaque édition sur au moins 2 cartes");
          for (const r of deal.roles) {
            assert.ok(r.card.id.endsWith(`:R${deal.rule.id}-${r.role === "undercover" ? "U" : "C"}${r.card.id.slice(-2)}`));
            seen.add(cardEdition(r.card));
          }
        }
        assert.ok(seen.size >= Math.min(all.length, 3), `${players} joueurs : le mélange varie d'une manche à l'autre`);
      }
    }
  }
});

test("une seule édition sans assez de cartes : message qui nomme l'édition et propose le Mégamix", () => {
  const rules = RULES.map((r) => r.id);
  const error = validateSettings({ players: 10, undercovers: 1, rules, deck: "ext", edition: "testeur" });
  assert.match(error, /Testeur/);
  assert.match(error, /Mégamix/);
  assert.match(error, /9 joueurs au plus/);
  // Même nombre de joueurs : deux undercovers, ou le Mégamix, suffisent.
  assert.equal(validateSettings({ players: 10, undercovers: 2, rules, deck: "ext", edition: "testeur" }), null);
  assert.equal(validateSettings({ players: 10, undercovers: 1, rules, deck: "ext", edition: MIX, editions: ["testeur", "dev"] }), null);
  assert.equal(validateSettings({ players: 10, undercovers: 1, rules, deck: "ext", edition: "classique" }), null);
});
