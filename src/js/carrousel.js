/*
  Les Semelles du Lomont — carrousel des prochaines sorties
  Code écrit avec Claude (Anthropic), modèle Claude Opus 5.5.
  Les techniques utilisées proviennent exclusivement des cours d’hébergement (R113),
  de développement web (R112), d’intégration (R111) et de celles fournies dans le sujet.
  L’ensemble du code est relu par Arthis Rouby, puis validé ou confronté.
*/

// *** CARROUSEL ***
// Page : https://sae105.arthisrouby.fr/ (accueil), section « Les prochaines sorties »
// Sources :
// - cours R112, TP Carrousel : défilement horizontal en CSS (overflow, scroll-snap, scroll-behavior)
// - scrollBy : https://developer.mozilla.org/fr/docs/Web/API/Element/scrollBy
// - évènement scroll : https://developer.mozilla.org/fr/docs/Web/API/Element/scroll_event
// - offsetLeft : https://developer.mozilla.org/fr/docs/Web/API/HTMLElement/offsetLeft

const piste = document.querySelector(".carrousel__piste");

const items = document.querySelectorAll(".carrousel__item");

const boutonPrecedent = document.querySelector(".carrousel__bouton--precedent");

const boutonSuivant = document.querySelector(".carrousel__bouton--suivant");

const compteur = document.querySelector(".carrousel__compteur");

// Un pas = la largeur d’une carte + l’écart entre deux cartes
function largeurPas() {
  return items[1].offsetLeft - items[0].offsetLeft;
}

// Les boutons font défiler la piste d’une carte (le CSS rend le défilement fluide)
boutonPrecedent?.addEventListener("click", () => piste.scrollBy({ left: -largeurPas() }));

boutonSuivant?.addEventListener("click", () => piste.scrollBy({ left: largeurPas() }));

// Le compteur suit la carte visible, avec les boutons comme au doigt
piste?.addEventListener("scroll", () => {
  const numero = Math.round(piste.scrollLeft / largeurPas()) + 1;
  compteur.textContent = `Sortie ${numero} sur ${items.length}`;
});
