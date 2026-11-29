// Application installable : manifeste valide, fichiers présents et dimensions des images conformes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const racine = new URL("../", import.meta.url);
const manifeste = JSON.parse(readFileSync(new URL("manifest.webmanifest", racine), "utf8"));

// Dimensions d'une image PNG (en-tête IHDR) ou JPEG (marqueur SOF).
function dimensions(chemin) {
  const b = readFileSync(new URL(chemin, racine));
  if (b.readUInt32BE(0) === 0x89504e47) return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`;
  assert.equal(b.readUInt16BE(0), 0xffd8, `${chemin} : ni PNG ni JPEG`);
  for (let i = 2; i < b.length; ) {
    const marqueur = b.readUInt16BE(i);
    if (marqueur >= 0xffc0 && marqueur <= 0xffc3) return `${b.readUInt16BE(i + 7)}x${b.readUInt16BE(i + 5)}`;
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error(`${chemin} : dimensions introuvables`);
}

test("le manifeste a les champs requis pour l'installation", () => {
  for (const champ of ["id", "name", "short_name", "start_url", "scope", "display", "theme_color", "background_color"]) {
    assert.ok(manifeste[champ], `champ ${champ} manquant`);
  }
  assert.equal(manifeste.display, "standalone");
  const tailles = manifeste.icons.filter((i) => i.type === "image/png" && i.purpose === "any").map((i) => i.sizes);
  assert.ok(tailles.includes("192x192") && tailles.includes("512x512"), "icônes PNG 192 et 512 nécessaires");
  assert.ok(manifeste.icons.some((i) => i.purpose === "maskable"), "icône maskable nécessaire");
});

test("chaque image du manifeste existe, à la taille annoncée", () => {
  const images = [...manifeste.icons, ...manifeste.screenshots, ...manifeste.shortcuts.flatMap((s) => s.icons ?? [])];
  for (const image of images) {
    assert.ok(existsSync(new URL(image.src, racine)), `${image.src} introuvable`);
    if (image.sizes !== "any") assert.equal(dimensions(image.src), image.sizes, image.src);
  }
  assert.equal(dimensions("icons/apple-touch-icon.png"), "180x180");
});

test("captures d'écran : téléphone et grand écran, avec une légende", () => {
  const formats = new Set(manifeste.screenshots.map((s) => s.form_factor));
  assert.ok(formats.has("narrow") && formats.has("wide"));
  for (const s of manifeste.screenshots) assert.ok(s.label, `${s.src} : légende manquante`);
});

test("les raccourcis ouvrent des écrans de l'application", () => {
  for (const s of manifeste.shortcuts) assert.match(s.url, /^\.\/#\/(host|join)$/, s.name);
});
