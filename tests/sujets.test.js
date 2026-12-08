import { test } from "node:test";
import assert from "node:assert/strict";
import { EDITIONS } from "../js/cards.js";
import { LANGUAGES } from "../js/i18n.js";
import { SUJETS, findSubjects, markSubjects } from "../js/sujets.js";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const curly = (s) => s.replace(/(?<=\p{L})'(?=\p{L})/gu, "’");
const words = (text, lang) => findSubjects(text, lang).map(({ kind, start, end }) => `${kind}:${text.slice(start, end)}`);

async function cardTexts(lang) {
  const all = Object.values(EDITIONS).flatMap(({ rules }) => rules.flatMap((r) => [...r.civilians, ...r.undercovers]));
  if (lang === "fr") return all.map((c) => curly(c.text));
  const { default: content } = await import(`../js/i18n/cards-${lang}.js`);
  return all.map((c) => curly(content.cards[c.id].text));
}

test("chaque langue de l'interface a son vocabulaire « qui fait quoi »", () => {
  assert.deepEqual(Object.keys(SUJETS).sort(), Object.keys(LANGUAGES).sort());
});

test("personnes et IA sont repérées, avec article élidé et pluriel", () => {
  assert.deepEqual(words("Un modèle recommande des fraudes potentielles. L’expert fraude décide de lancer ou non une investigation.", "fr"), [
    "ia:modèle",
    "humain:L’expert fraude",
  ]);
  assert.deepEqual(words("GitHub Copilot corrige le calcul. Les développeurs fusionnent le correctif.", "fr"), [
    "ia:GitHub Copilot",
    "humain:développeurs",
  ]);
  assert.deepEqual(words("Der Sachbearbeiter prüft den Vorschlag des KI-Assistenten.", "de"), ["humain:Sachbearbeiter", "ia:KI-Assistenten"]);
  // « ai » (préposition italienne) n'est pas l'IA.
  assert.deepEqual(words("L’IA risponde ai clienti.", "it"), ["ia:L’IA", "humain:clienti"]);
});

test("un mot ambigu est tranché par son contexte : « un assistant RH » est une IA, « l'assistante RH » une personne", () => {
  assert.deepEqual(words("Les collaborateurs discutent avec un assistant RH.", "fr"), ["humain:collaborateurs", "ia:assistant RH"]);
  assert.deepEqual(words("L’assistante RH consacre le temps gagné.", "fr"), ["humain:L’assistante RH"]);
  assert.deepEqual(words("Employees chat with an HR assistant. The HR assistant spends the time saved.", "en"), [
    "humain:Employees",
    "ia:HR assistant",
    "humain:HR assistant",
  ]);
  assert.deepEqual(words("Un assistente HR risponde. L’assistente HR dedica il tempo.", "it"), ["ia:assistente HR", "humain:L’assistente HR"]);
});

test("les mots qui ne désignent pas un acteur restent simples", () => {
  assert.deepEqual(words("La formation à l’IA responsable reprend le modèle de lettre validé.", "fr"), []);
  assert.deepEqual(words("Le SIAM et les assurances.", "fr"), []);
});

test("le texte est échappé, les acteurs balisés", () => {
  assert.equal(
    markSubjects("L’équipe compare <script> & l’IA.", "fr", esc),
    '<span class="sujet sujet--humain">L’équipe</span> compare &lt;script&gt; &amp; <span class="sujet sujet--ia">l’IA</span>.'
  );
  assert.equal(markSubjects("Texte <b>", "xx", esc), "Texte &lt;b&gt;", "langue sans vocabulaire : texte simple");
});

// Une carte sans acteur repéré est permise (phrase au passif), mais elles doivent rester rares :
// sinon un métier ou un outil des cartes manque au vocabulaire de js/sujets.js.
for (const lang of Object.keys(LANGUAGES)) {
  test(`${lang} : un acteur est repéré sur au moins 97 % des cartes`, async () => {
    const texts = await cardTexts(lang);
    const without = texts.filter((t) => findSubjects(t, lang).length === 0);
    assert.ok(without.length <= texts.length * 0.03, `${without.length} cartes sans acteur :\n${without.slice(0, 20).join("\n")}`);
  });
}
