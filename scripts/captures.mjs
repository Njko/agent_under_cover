// Captures d'écran de l'application installable (champ « screenshots » de manifest.webmanifest),
// affichées par Android et Chrome dans la fenêtre d'installation. En français, avec une partie
// d'exemple (prénoms fictifs) :
//
// - img/pwa/accueil.jpg, img/pwa/carte.jpg, img/pwa/animateur.jpg : téléphone (390 × 844, écran 2x) ;
// - img/pwa/projection.jpg : grand écran (1280 × 800), tableau de bord de l'animateur projeté.
//
// À relancer après un changement visible de ces écrans :
//
//     npm run captures
//
// Outil nécessaire, sans dépendance ajoutée au projet : Playwright et son Chromium
// (par exemple `npm install -g playwright && npx playwright install chromium`).

import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { execSync } from "node:child_process";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = fileURLToPath(new URL("..", import.meta.url));
const SORTIE = join(RACINE, "img", "pwa");

// Playwright installé dans le projet ou globalement (npm install -g).
function chargerPlaywright() {
  try {
    return createRequire(import.meta.url)("playwright");
  } catch {
    const global = execSync("npm root -g").toString().trim();
    return createRequire(join(global, "noop.js"))("playwright");
  }
}
const { chromium } = chargerPlaywright();

// Petit serveur statique local : le service worker et les modules ES exigent HTTP.
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};
const serveur = createServer(async (req, res) => {
  let chemin = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^([/\\])+/, "");
  if (chemin === "" || chemin.endsWith("/")) chemin += "index.html";
  try {
    const contenu = await readFile(join(RACINE, chemin));
    res.writeHead(200, { "Content-Type": TYPES[extname(chemin)] || "application/octet-stream" });
    res.end(contenu);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => serveur.listen(0, "127.0.0.1", ok));
const BASE = `http://127.0.0.1:${serveur.address().port}/`;

await mkdir(SORTIE, { recursive: true });
const navigateur = await chromium.launch();
const options = { locale: "fr-FR", colorScheme: "light", reducedMotion: "reduce", serviceWorkers: "block" };

async function capture(page, nom) {
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(SORTIE, nom), type: "jpeg", quality: 82 });
  console.log(`img/pwa/${nom}`);
}

// Crée une partie d'exemple depuis l'écran de l'animateur et renvoie son code.
async function creerPartie(page) {
  await page.goto(`${BASE}#/host`);
  await page.waitForSelector("#setup");
  await page.fill("#game-title", "Atelier IA responsable");
  for (const [i, nom] of ["Camille", "Léo", "Inès", "Hugo", "Manon"].entries()) await page.fill(`#name-${i + 1}`, nom);
  await page.uncheck("input[name=declare]");
  await page.click("#setup button[type=submit]");
  await page.waitForURL(/#\/host\/\w+/);
  return page.url().split("#/host/")[1];
}

// Téléphone
{
  const contexte = await navigateur.newContext({ ...options, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await contexte.newPage();
  await page.goto(BASE);
  await page.waitForSelector(".tiles");
  await capture(page, "accueil.jpg");

  const code = await creerPartie(page);
  await page.waitForSelector(".host-main, .host-side");
  await capture(page, "animateur.jpg");

  await page.goto(`${BASE}#/play/${code}/2`);
  await page.click("#secret-toggle");
  await page.waitForSelector("#secret.revealed");
  await page.waitForTimeout(300);
  await capture(page, "carte.jpg");
  await contexte.close();
}

// Grand écran
{
  const contexte = await navigateur.newContext({ ...options, viewport: { width: 1280, height: 800 } });
  const page = await contexte.newPage();
  await creerPartie(page);
  await page.waitForSelector(".host-main, .host-side");
  await capture(page, "projection.jpg");
  await contexte.close();
}

await navigateur.close();
serveur.close();
