// Visite guidée (mode démo) : un projecteur met en lumière un élément de l'écran, avec une bulle
// d'explication. La page derrière est inerte : seule la bulle répond (Précédent, Suivant, Quitter,
// flèches du clavier, Échap). Les étapes (écran, élément, textes) sont décrites dans js/app.js.
//
// Une étape : { route, target, key, before?, noScroll?, cta? }
// - route : fragment d'URL de l'écran à afficher (#/…) ; absent, l'écran ne change pas ;
// - target : sélecteur CSS de l'élément mis en lumière ; absent ou introuvable, la bulle est centrée ;
// - key : textes demo.<key>.title et demo.<key>.text (voir js/i18n/fr.js) ;
// - before() : préparation avant l'affichage (données de la partie de démonstration) ;
// - cta : { label, run } bouton principal de la dernière étape, en plus de « Terminer ».

const PAD = 8; // marge du projecteur autour de l'élément, en px
const GAP = 12; // écart entre la bulle, l'élément et les bords de l'écran, en px

// Rectangle d'un élément à l'écran. Un conteneur en display: contents (colonnes du grand écran, voir
// css/style.css) n'a pas de boîte : on prend celle qui englobe ses enfants.
function rectOf(el) {
  const rects = el.getClientRects().length ? [el.getBoundingClientRect()] : [...el.children].map(rectOf).filter(Boolean);
  if (!rects.length) return null;
  const top = Math.min(...rects.map((r) => r.top));
  const left = Math.min(...rects.map((r) => r.left));
  const bottom = Math.max(...rects.map((r) => r.bottom));
  const right = Math.max(...rects.map((r) => r.right));
  return { top, left, bottom, right, width: right - left, height: bottom - top };
}

export function createTour({ t, go }) {
  let steps = [];
  let index = 0;
  let root = null;
  let hole = null;
  let pop = null;
  let target = null;
  let expected = null; // fragment d'URL attendu : un autre (bouton Retour du navigateur) arrête la visite
  let onExit = null;
  let token = 0; // étape en cours d'affichage : une étape plus récente annule la précédente
  let frame = 0;

  const active = () => root !== null;

  function build() {
    root = document.createElement("div");
    root.className = "tour";
    root.id = "tour";
    root.innerHTML = `
      <div class="tour-hole" aria-hidden="true"></div>
      <div class="tour-pop" role="dialog" aria-modal="true" aria-labelledby="tour-title">
        <div aria-live="polite">
          <p class="tour-count label" id="tour-count"></p>
          <h2 id="tour-title" tabindex="-1"></h2>
          <p class="tour-text" id="tour-text"></p>
        </div>
        <div class="tour-actions">
          <button type="button" class="btn btn--small" data-tour="prev">${t("demo.prev")}</button>
          <button type="button" class="btn btn--small" data-tour="cta" hidden></button>
          <button type="button" class="btn btn--small btn--primary" data-tour="next"></button>
        </div>
        <p class="tour-quit"><button type="button" class="link-btn" data-tour="quit">${t("demo.quit")}</button></p>
      </div>`;
    hole = root.querySelector(".tour-hole");
    pop = root.querySelector(".tour-pop");
    document.body.append(root);
    setInert(true);
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", onResize);
    addEventListener("hashchange", onHash);
  }

  function setInert(on) {
    for (const el of document.querySelectorAll("body > :not(#tour)")) el.inert = on;
  }

  function onClick(e) {
    const action = e.target.closest("[data-tour]")?.dataset.tour;
    if (action === "prev") show(index - 1);
    else if (action === "next") index < steps.length - 1 ? show(index + 1) : stop(true);
    else if (action === "quit") stop(true);
    else if (action === "cta") stop(true, steps[index].cta.run);
  }

  function onKey(e) {
    if (e.key === "Escape") stop(true);
    else if (e.key === "ArrowRight" && index < steps.length - 1) show(index + 1);
    else if (e.key === "ArrowLeft" && index > 0) show(index - 1);
    else return;
    e.preventDefault();
  }

  function onHash() {
    if (location.hash !== expected) stop(false);
  }

  function onResize() {
    if (target) scrollToTarget();
    schedule();
  }

  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(place);
  }

  /** Lance la visite. options.onExit(navigate) : appelé à la fin ; navigate vaut false si l'utilisateur a quitté l'écran par lui-même. */
  function start(list, options = {}) {
    if (active()) stop(false);
    steps = list;
    onExit = options.onExit || null;
    build();
    show(0);
  }

  // Fin de la visite. navigate : la visite ramène elle-même à l'écran voulu (then, sinon l'accueil).
  function stop(navigate, then) {
    if (!active()) return;
    token++;
    cancelAnimationFrame(frame);
    removeEventListener("scroll", schedule);
    removeEventListener("resize", onResize);
    removeEventListener("hashchange", onHash);
    setInert(false);
    root.remove();
    root = hole = pop = target = null;
    const exit = onExit;
    onExit = null;
    exit?.(navigate);
    if (navigate) (then || (() => go("#/")))();
  }

  async function show(i) {
    if (!active() || i < 0 || i >= steps.length) return;
    const mine = ++token;
    index = i;
    const step = steps[i];
    step.before?.();
    if (step.route) {
      expected = step.route;
      // Écran déjà affiché : pas de nouveau rendu, qui relancerait ses animations (éventail de l'accueil).
      if (location.hash !== step.route) go(step.route);
    } else expected = location.hash;
    target = step.target ? await waitFor(step.target, mine) : null;
    if (mine !== token) return;

    root.querySelector("#tour-count").textContent = t("demo.count", { n: i + 1, total: steps.length });
    root.querySelector("#tour-title").textContent = t(`demo.${step.key}.title`);
    root.querySelector("#tour-text").innerHTML = t(`demo.${step.key}.text`);
    const last = i === steps.length - 1;
    root.querySelector('[data-tour="prev"]').disabled = i === 0;
    root.querySelector('[data-tour="next"]').textContent = last ? t("demo.done") : t("demo.next");
    root.querySelector('[data-tour="next"]').classList.toggle("btn--primary", !step.cta);
    const cta = root.querySelector('[data-tour="cta"]');
    cta.hidden = !step.cta;
    cta.classList.toggle("btn--primary", Boolean(step.cta));
    if (step.cta) cta.textContent = step.cta.label();
    root.classList.toggle("tour--plain", !target);
    root.querySelector('[data-tour="quit"]').parentElement.hidden = last;

    if (target && !step.noScroll) scrollToTarget();
    place();
    // Les éléments qui apparaissent en glissant (débrief, fin de partie) ont fini de bouger.
    setTimeout(() => mine === token && schedule(), 1000);
    (step.cta ? cta : root.querySelector('[data-tour="next"]')).focus({ preventScroll: true });
  }

  // Attend que l'écran demandé soit affiché (le routeur réagit au changement de fragment).
  function waitFor(selector, mine) {
    return new Promise((resolve) => {
      const until = performance.now() + 1500;
      const look = () => {
        if (mine !== token) return resolve(null);
        const el = document.querySelector(selector);
        if (el && rectOf(el)) return resolve(el);
        if (performance.now() > until) return resolve(null);
        requestAnimationFrame(look);
      };
      look();
    });
  }

  function topLimit() {
    return (document.querySelector(".topbar")?.getBoundingClientRect().bottom || 0) + GAP;
  }

  // Fait défiler la page pour montrer l'élément et, si possible, la bulle juste en dessous.
  function scrollToTarget() {
    const rect = rectOf(target);
    if (!rect) return;
    const top = topLimit();
    const room = innerHeight - GAP - top;
    const block = rect.height + PAD * 2 + GAP + pop.offsetHeight;
    const wanted = block <= room ? top + PAD + (room - block) / 2 : top + PAD;
    window.scrollBy({ top: rect.top - wanted, behavior: "instant" });
  }

  // Place le projecteur sur l'élément et la bulle en dessous, au-dessus, ou en bas de l'écran.
  function place() {
    if (!active()) return;
    const vw = document.documentElement.clientWidth;
    const vh = innerHeight;
    const popW = pop.offsetWidth;
    const popH = pop.offsetHeight;
    const r = target?.isConnected ? rectOf(target) : null;
    if (!r) {
      hole.hidden = true;
      Object.assign(pop.style, { left: `${Math.max(GAP, (vw - popW) / 2)}px`, top: `${Math.max(GAP, (vh - popH) / 2)}px` });
      return;
    }
    const box = { top: r.top - PAD, left: Math.max(4, r.left - PAD), right: Math.min(vw - 4, r.right + PAD), bottom: r.bottom + PAD };
    hole.hidden = false;
    Object.assign(hole.style, {
      top: `${box.top}px`,
      left: `${box.left}px`,
      width: `${box.right - box.left}px`,
      height: `${box.bottom - box.top}px`,
    });
    const below = box.bottom + GAP;
    const above = box.top - GAP - popH;
    const y = below + popH <= vh - GAP ? below : above >= GAP ? above : vh - GAP - popH;
    const x = Math.min(Math.max(GAP, (box.left + box.right) / 2 - popW / 2), vw - GAP - popW);
    Object.assign(pop.style, { left: `${Math.max(GAP, x)}px`, top: `${Math.max(GAP, y)}px` });
  }

  return { start, stop: () => stop(true), active };
}
