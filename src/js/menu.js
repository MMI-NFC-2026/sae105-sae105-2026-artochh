/*
  Les Semelles du Lomont — menu principal
  Code écrit avec Claude (Anthropic), modèle Claude Opus 5.5.
  Les techniques utilisées proviennent exclusivement des cours d’hébergement (R113),
  de développement web (R112), d’intégration (R111) et de celles fournies dans le sujet.
  L’ensemble du code est relu par Arthis Rouby, puis validé ou confronté.
*/

// *** MENU ***
// Pages : toutes les pages du site, de https://sae105.arthisrouby.fr/ à https://sae105.arthisrouby.fr/404.html (menu de l’en-tête)
// Le menu s’ouvre et se ferme sans JavaScript (attribut popover, vu en R111 TP 3) :
// bouton menu, croix, touche Échap, retour du focus sur le bouton.
// Le JavaScript ajoute le blocage du défilement de la page pendant que le menu est ouvert.
// Sources :
// - cours R112, TP lightbox : querySelector, addEventListener, ?.
// - évènement toggle : https://developer.mozilla.org/fr/docs/Web/API/HTMLElement/toggle_event
// - classList.toggle : https://developer.mozilla.org/fr/docs/Web/API/Element/classList

const menu = document.querySelector("#menu");

// À l’ouverture, la page derrière ne défile plus ; à la fermeture, elle défile de nouveau
menu?.addEventListener("toggle", (evt) => {
  document.body.classList.toggle("sans-defilement", evt.newState === "open");
});
