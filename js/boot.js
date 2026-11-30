// Applique le mode low-tech avant le premier affichage (évite un flash de l'autre thème) :
// choix mémorisé sur ce téléphone, sinon option « économie de données » du navigateur. Applique aussi
// le mode Présentation mémorisé (taille des textes sur grand écran).
// Script classique (non module) chargé de manière bloquante dans <head>.
try {
  var lowtech = localStorage.getItem("lowtech");
  if (lowtech === "true" || (lowtech === null && navigator.connection && navigator.connection.saveData)) {
    document.documentElement.setAttribute("data-lowtech", "");
  }
  // Mode Présentation (vidéoprojecteur) : textes agrandis, sans effet en dessous de 1024 px de large.
  if (localStorage.getItem("present") === "true") {
    document.documentElement.setAttribute("data-present", "");
    var scale = Number(localStorage.getItem("presentScale"));
    if ([1.25, 1.5, 1.75, 2].indexOf(scale) >= 0) document.documentElement.style.setProperty("--present-scale", String(scale));
  }
} catch (e) {
  /* stockage indisponible : affichage normal */
}
