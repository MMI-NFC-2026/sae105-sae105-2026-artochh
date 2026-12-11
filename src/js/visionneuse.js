/*
  Les Semelles du Lomont — photos agrandies des fiches (ticket #3)
  Code écrit avec Claude (Anthropic), modèle Claude Opus 5.5.
  Les techniques utilisées proviennent exclusivement des cours d’hébergement (R113),
  de développement web (R112), d’intégration (R111) et de celles fournies dans le sujet.
  L’ensemble du code est relu par Arthis Rouby, puis validé ou confronté.
*/

// *** VISIONNEUSE ***
// Pages : https://sae105.arthisrouby.fr/cretes-du-lomont.html et https://sae105.arthisrouby.fr/raquettes-ballon-alsace.html
// (photo de la fiche et photos de la galerie)
// Sources :
// - cours R112, TP lightbox : <dialog>, showModal(), close(), attribut data-full-img lu par dataset
// - showModal : https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal
// - dataset : https://developer.mozilla.org/fr/docs/Web/API/HTMLElement/dataset
// - closest : https://developer.mozilla.org/fr/docs/Web/API/Element/closest

const visionneuse = document.querySelector("#visionneuse");

const image = document.querySelector(".visionneuse__image");

const legende = document.querySelector(".visionneuse__legende");

const compteur = document.querySelector(".visionneuse__compteur");

const photos = document.querySelectorAll("[data-full-img]");

let position = 0;

// Affiche la photo numéro « numero » ; après la dernière, on revient à la première
function afficher(numero) {
  position = (numero + photos.length) % photos.length;
  const photo = photos[position];
  image.src = photo.dataset.fullImg;
  image.alt = photo.querySelector("img").alt;
  // La légende vient du <figcaption> de la photo, quand elle en a une
  const texte = photo.closest("figure")?.querySelector("figcaption")?.textContent ?? "";
  legende.textContent = texte;
  legende.hidden = texte === "";
  compteur.textContent = `Photo ${position + 1} sur ${photos.length}`;
}

// Un clic (ou Entrée) sur une photo de la fiche l’ouvre en grand, par-dessus la page
photos.forEach((photo, numero) => {
  photo.addEventListener("click", () => {
    afficher(numero);
    visionneuse.showModal();
    document.body.classList.add("sans-defilement");
  });
});

document.querySelector(".visionneuse__bouton--precedent")?.addEventListener("click", () => afficher(position - 1));

document.querySelector(".visionneuse__bouton--suivant")?.addEventListener("click", () => afficher(position + 1));

document.querySelector(".visionneuse__fermer")?.addEventListener("click", () => visionneuse.close());

// À la fermeture (bouton ou touche Échap), la page défile de nouveau ;
// le navigateur remet le focus sur la photo ouverte : on revient au même endroit de la fiche
visionneuse?.addEventListener("close", () => document.body.classList.remove("sans-defilement"));
