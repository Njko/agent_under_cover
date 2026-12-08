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
  }
  // Ancien réglage « Qui fait quoi » (menu ☰) : l'affichage est désormais toujours actif.
  localStorage.removeItem("who");
  // Ancien réglage de la taille du texte (125 à 200 %) : le mode Présentation est désormais toujours à 200 %.
  localStorage.removeItem("presentScale");
} catch (e) {
  /* stockage indisponible : affichage normal */
}
