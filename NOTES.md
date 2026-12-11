# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- **Relevé de la charte** dans les deux templates fournis : 11 couleurs, 2 polices (Bricolage Grotesque pour les titres, Atkinson Hyperlegible Next pour le texte), 6 tailles de texte (14, 16, 20, 24, 32, 40), une échelle d’espacement (4, 8, 12, 16, 24, 32, 48) et 2 rayons (12 et 999).
- **Collection « Charte »** : 30 variables. Les couleurs sont nommées par rôle (`surface`, `texte`, `accent`, `bordure`…) et non par teinte. Deux alias : `texte-inverse` pointe vers `surface`, `bordure-champ` vers `texte-secondaire`.
- **Tailles nommées s, m, l, xl, 2xl, 3xl** : le 20 px sert à la fois au chapô et aux titres de cartes.
- **10 styles de texte** (H1 à H4, Chapô, Corps, Corps gras, Bouton, Petit, Étiquette), reliés aux variables de taille et de police.
- **Piège de contraste** : la bordure de la charte (`#CFC3AD`) ne fait qu’environ 1,5:1 sur le fond. Les champs de formulaire utilisent donc `bordure-champ` (`#5B564D`, environ 6:1) pour respecter le minimum de 3:1.
- **Valeurs ramenées dans l’échelle** : l’écart de 20 px du menu ouvert, les écarts libellé/champ (6 → 8), les écarts de 10 → 12, le formulaire et la citation (20 → 24), les mentions légales (28 → 32). Rayon des champs 8 → 12 ; case à cocher 4 → 0 pour qu’elle reste carrée et ne ressemble pas à un bouton radio.
- **Difficulté : la bichromie.** En reliant la couleur du dessus des photos à une variable, Figma a remis son mode de fusion sur « Normal » : les photos sont devenues des aplats bruns (retour du prof). Solution : sortir cette couleur dans un calque « teinte » séparé, relié à `image-ombre`, en mode Éclaircir. C’est aussi la structure que je reprendrai en CSS.
- **Après le retour du professeur** : bloc « Infos pratiques » transformé en composant (utilisé sur les deux fiches) ; emplacement du plan d’accès traité (icône, adresse, bouton « Ouvrir l’itinéraire » — pas de lien orange, car l’orange sur le fond beige ne fait que 4,1:1).
- **Carrousel** : cartes de 280 px avec le bord de la suivante visible pour montrer qu’on peut faire défiler, boutons Précédent / Suivant de 48 px (cible tactile ≥ 44 px) dans un composant à deux variantes.
- **Page 404** : « Ce sentier ne mène nulle part. », un formulaire de recherche repris du bloc de filtres de la liste et deux boutons pour repartir (les sorties, l’accueil).

## Le HTML

- **Arborescence** : les pages `.html` à la racine, un dossier par type de ressource (`assets/img`, `assets/icons`, `assets/video`, `assets/fonts`), `css/style.css` (une seule feuille pour tout le site) et `src/js/` pour le JavaScript, comme l’impose le sujet. Chemins écrits depuis la racine (`/assets/…`), donc le site se teste avec Live Server.
- **Textes** : repris à l’identique de `CONTENU.md`, sans les retaper, pour garder les apostrophes et les espaces insécables.
- **Structure** : un seul `<h1>` par page, puis des `<section>` qui commencent par un `<h2>`, sans sauter de niveau. Exemple : « 6 sorties ce printemps » est un `<h2>`, sinon on passerait du `<h1>` aux `<h3>` des cartes. « À prévoir » est un `<h2>` même si la maquette lui donne le style H3 : la balise suit le plan, la taille viendra du CSS.
- **Menu** : `<nav>` nommée par `aria-label`, ouverte avec `popover` + `popovertarget`, sans JavaScript. Le contenu du menu suit la maquette (Accueil, Les sorties, Le club, Contact et adhésion) ; les mentions légales sont dans le pied de page. La page en cours porte `aria-current="page"`, comme le demande la note de la maquette.
- **Fil d’Ariane** : une deuxième `<nav>`, nommée, avec une `<ol>`. Les « / » ne sont pas dans le HTML (un lecteur d’écran les lirait), ils viendront en CSS.
- **Liens ou boutons** : « Voir les prochaines sorties », « S’inscrire », « Adhérer » mènent quelque part, ce sont des `<a class="btn">`. Précédent / Suivant du carrousel et « Filtrer » font quelque chose, ce sont des `<button>`.
- **Cartes** : `<article class="carte">` dans une `<ul>`, date en `<time datetime="…">`. Seules les crêtes et les raquettes ont une fiche : les autres cartes ont un `<a>` sans `href`, pour ne pas créer de lien cassé.
- **Choix balise par balise** : témoignage et citation en `<figure>` + `<blockquote>` + `<figcaption>` ; étapes de la première sortie et du parcours en `<ol>` (l’ordre est l’information) ; équipe et partenaires en `<ul>` ; filtres en `<form method="get">` avec `<fieldset>` et `<legend>`, comme l’indique la note du wireframe (« envoyé par l’adresse de la page »).
- **Écart assumé avec le cours** : le cours conseille des boutons radio en dessous de cinq options ; les filtres restent des listes déroulantes, parce que la maquette et le kit les dessinent ainsi.
- **Classes** : nommage BEM en français (`carte__titre`, `btn--principal`, `etiquette carte__etiquette`), pour le bonus.
- **Vidéo** : `<video controls>` sans lecture automatique, avec un `<track>` de sous-titres, pour respecter la note de la maquette (« ne démarre pas seule, se met en pause, sous-titres »).
- **Formulaire de contact** : chaque champ a le `type` qui ouvre le bon clavier sur téléphone (`email`, `tel`), un `autocomplete` (`name`, `email`, `tel`) pour que le navigateur remplisse à la place du visiteur, et un `textarea` pour le message. Les champs obligatoires (`required`) et le type `email` sont vérifiés par le navigateur, sans JavaScript. La case de consentement est obligatoire.
- **Plan d’accès** : le kit demande « une image à fournir ». J’ai utilisé une capture d’OpenStreetMap, recadrée au format 3/2 et exportée en WebP 780 px, avec l’adresse et un lien « Ouvrir l’itinéraire » en dessous. La licence d’OpenStreetMap (ODbL) impose de créditer ses contributeurs : la mention est dans les mentions légales.
- **Mentions légales** : l’hébergeur (Netlify) est complété avec l’adresse officielle donnée par Netlify. Les crédits reprennent ceux de `CREDITS.md` : chaque photo avec un lien vers son auteur et vers la photo sur Unsplash, la vidéo d’Alex Moliski (Pexels), les polices (licence SIL Open Font License) et les icônes Lucide. Les intitulés internes du kit (« Item 1 », « Fiche 1 · galerie ») sont remplacés par des noms compréhensibles pour un visiteur.
- **Page 404** : textes de la maquette. Tous les chemins partent de la racine (`/assets/…`, `/css/…`) : c’est indispensable ici, car Netlify affiche cette page à n’importe quelle adresse inconnue, même dans un sous-dossier. Le champ de recherche est en `type="search"` (croix d’effacement sur mobile). Pas de fil d’Ariane : la 404 ne fait pas partie de l’arborescence.
- **Logos des partenaires** : les partenaires sont fictifs (« leurs logos sont à dessiner », d’après le kit). Dans Figma, chaque logo associe un picto du kit dans une pastille `accent-doux` et le nom du partenaire en dessous. Dans le code, seul le picto est une image (`alt` vide, car décoratif) ; le nom est un vrai texte (`<p>`). C’est plus léger qu’un SVG avec le texte vectorisé (environ 20 Ko par logo) et le nom reste lisible par un lecteur d’écran, traduisible et agrandissable. La pastille viendra du CSS.

## Le CSS

- **Polices** : 4 fichiers `.woff2` (Bricolage Grotesque 600 et 800, Atkinson Hyperlegible Next 400 et 700), sous-ensemble `latin` seulement, 68 Ko en tout, récupérés sur Fontsource comme le conseille le cours. Un `@font-face` par graisse, avec `font-display: swap` pour que le texte s’affiche tout de suite avec la police de secours. Chaque pile se termine par `system-ui, sans-serif`.
- **Variables** : les mêmes noms que la collection « Charte » de Figma, traduits en CSS (`couleur/accent` → `--couleur-accent`, `espace/16` → `--espace-16`). Les alias de Figma restent des alias : `--couleur-texte-inverse: var(--couleur-surface)`.
- **Unités** : `rem` pour les tailles de texte et les espacements (ils suivent la taille de texte choisie par le visiteur), `px` pour les rayons et les bordures, comme le recommande le cours.
- **Bases** : `box-sizing: border-box` partout, le style « Corps » posé sur `body` (il descend par héritage), `img, video { max-width: 100%; height: auto; }`, et les titres `h1`, `h2`, `h3` réglés selon les styles H1, H2 et H4 de la maquette, avec `text-wrap: balance`.
- **Focus et mouvement** : un anneau `:focus-visible` (pour le clavier seulement) et une variable de durée que `prefers-reduced-motion` met à 0.
- **En-tête** : `display: flex` avec `justify-content: space-between` (logo à gauche, bouton à droite), 64 px de haut, filet `--couleur-bordure` en bas. Le bouton menu fait 48 × 48 px.
- **Menu** : le panneau `popover` est réglé pour couvrir tout l’écran sur fond vert sombre, comme l’état « menu ouvert » de la maquette. Les liens ont le style H2 ; un rembourrage de 8 px en haut et en bas donne une cible de plus de 44 px. La page courante est repérée par `[aria-current="page"]` : couleur claire et soulignée, pour ne pas reposer sur la couleur seule.
- **Icônes colorées** : une icône insérée avec `<img>` garde la couleur de son fichier. J’ai donc exporté depuis Figma des variantes colorées (`logo-boussole-accent.svg`, `fermer-clair.svg`).
- **Écart avec la maquette** : dans la maquette, le menu ouvert répète le logo en haut à gauche. Je ne l’ai pas ajouté dans le HTML du menu : un lecteur d’écran l’aurait annoncé deux fois.
- **Pied de page** : une colonne flex avec 24 px entre les blocs, comme le composant Figma. Le club, l’adresse et la permanence sont regroupés dans un `<div class="pied__coordonnees">` (4 px entre les lignes) ; j’ai ajouté ce conteneur au HTML parce que, sans lui, ces trois lignes auraient pris l’écart de 24 px des autres blocs. Le filet clair est une bordure haute sur la navigation du pied de page. Icônes claires exportées depuis Figma (`logo-boussole-clair`, `courriel-clair`, `telephone-clair`).
- **Écart assumé** : dans la maquette, les liens du pied de page sont séparés de 12 px et ne font que 25 px de haut. Je leur ai donné une hauteur minimale de 44 px (cible tactile) : la liste est un peu plus aérée que sur la maquette.
- **Étiquette et boutons** : deux blocs réutilisables. Les boutons ont 48 px de haut ; leurs états (`:hover`, `:active`) bougent le dessin (`transform`) sans changer de couleur, pour ne pas ajouter de couleur hors charte. La transition utilise la variable de durée, coupée par `prefers-reduced-motion`. Flèche crème (`fleche-clair.svg`) sur les boutons orange.
- **Accroche** : une colonne flex avec 16 px d’écart, comme dans la maquette ; le bouton garde sa taille grâce à `align-self: flex-start`.
- **Carte de sortie** : un seul bloc `.carte` pour l’accueil, la page Sorties et les fiches. Fond clair, filet `--couleur-bordure`, coins de 12 px, `overflow: hidden` pour que la photo suive les coins. Dans la carte, la photo reprend le format de la maquette (310 × 176, soit 16/9). Contenu en colonne avec 8 px d’écart, date et dénivelé en style « Petit » gris, avec les icônes grises exportées de Figma (`calendrier-secondaire`, `denivele-secondaire`). Le titre est un lien : seul le lien est cliquable, pas toute la carte. La carte des étangs n’a pas de page : son lien sans `href` n’est pas souligné au survol.
- **Sections de l’accueil** : chaque section est une colonne flex avec 48 px de marge en haut et en bas et 24 px sur les côtés, comme les cadres de la maquette. « Les prochaines sorties » a le fond `--couleur-surface-alt` ; 24 px entre ses éléments, 16 px dans l’adhésion.
- **Étapes numérotées** : je garde la liste ordonnée `<ol>` (l’ordre a un sens) et je stylise son numéro avec `::marker` : style H2, couleur `--couleur-accent`. Ce sélecteur n’est pas dans les diapos ; il est récent et sert à ne pas écrire les chiffres à la main dans le HTML. La marge gauche de 48 px laisse la place du numéro et de l’écart de 16 px de la maquette.
- **Gabarit des pages intérieures** : toutes les pages sauf l’accueil reçoivent `class="page"` sur `<main>` : une colonne avec 24 px entre les blocs et les marges du cadre « contenu » de la maquette (16 px en haut, 24 px sur les côtés, 48 px en bas). L’accueil n’en a pas, parce que ses sections ont des fonds pleine largeur.
- **Fil d’Ariane** : liste en ligne, style « Petit » en gris ; la barre oblique entre deux niveaux est ajoutée en CSS (`::before`), elle n’est pas dans le HTML.
- **Champs de formulaire** : un bloc `.champ` réutilisé sur Sorties, Contact et la 404. Étiquette en gras, saisie de 48 px de haut, bordure foncée `--couleur-bordure-champ` (la bordure claire de la charte n’atteignait pas le contraste de 3:1 demandé pour un champ), `font: inherit` pour que les champs prennent la police du site.
- **Filtres** : un bloc sur fond `--couleur-surface-alt`. Le cadre par défaut du `fieldset` est retiré, mais la `legend` reste, parce qu’elle donne son nom au groupe de champs.
- **Fiche de sortie** : `<main class="page page--fiche">` reprend le gabarit des pages, avec 32 px entre les blocs comme dans la maquette (modificateur BEM `--fiche`). Les deux fiches ont exactement les mêmes classes : un seul CSS sert aux deux.
- **Infos pratiques** : le composant Figma devient une liste sur fond `--couleur-surface-alt`, 24 px de marge intérieure ; chaque intitulé a le style « Étiquette » en gris, chaque valeur le style « Corps gras ».
- **« À prévoir »** : c’est un `h2` dans le HTML (une section de même niveau que « Le parcours »), mais la maquette lui donne le style H3 : je garde la bonne hiérarchie et je change seulement l’apparence en CSS.
- **Galerie** : deux photos carrées côte à côte (`aspect-ratio: 1 / 1`), 8 px entre elles, toujours en bichromie.
- **Le club** : même gabarit `.page`. La vidéo prend toute la largeur, coins de 12 px, fond sombre tant qu’elle n’est pas chargée (`preload="none"`). La citation reprend la logique du témoignage de l’accueil (fond sombre, marges par défaut de `figure` et `blockquote` retirées). L’équipe est une liste : nom en gras, rôle en « Petit » gris.
- **Partenaires** : deux logos par ligne avec `flex-wrap` (chaque logo fait au moins 8 rem, donc deux tiennent sur 312 px). La pastille ronde de la maquette est faite en CSS sur l’image du picto : 40 px, fond `--couleur-accent-doux`, `padding` de 9 px ; `object-fit: contain` évite de déformer les pictos qui ne sont pas carrés.
- **Contact** : le formulaire réutilise le bloc `.champ` (24 px entre les champs, comme dans la maquette). L’aide sous le courriel est en « Petit » gris. Le message ne s’agrandit qu’en hauteur (`resize: vertical`). La case de consentement fait 24 px et prend l’orange de la charte avec `accent-color` (propriété récente, hors diapos : sans elle, la case cochée serait bleue).
- **Nous trouver** : icônes de 16 px calées sur la première ligne. Les liens courriel et téléphone sont en couleur texte et soulignés, comme dans la maquette. J’ai vérifié le contraste de l’orange des liens : 4,84:1 sur `--couleur-surface` (ça passe), mais seulement 4,22:1 sur `--couleur-surface-alt` : pas de lien orange sur le fond alterné.
- **Plan d’accès** : l’encart de la maquette (fond alterné, contenu centré, 24 px de marge intérieure), avec en plus la capture OpenStreetMap en haut, coins de 12 px.
- **Mentions légales** : `<main class="page page--mentions">`, avec 32 px entre les rubriques comme dans la maquette (même règle que la fiche). Chaque rubrique est une `<section>` : titre H2, puis texte à 12 px. La liste des crédits garde ses puces.
- **Page 404** : `<main class="page page--erreur">`, 32 px entre les blocs comme dans la maquette. L’encart de recherche reprend la présentation des filtres de Sorties (fond alterné, 16 px de marge intérieure) ; son titre reste un `h2` pour la hiérarchie, avec l’apparence « Corps gras » de la maquette. Le texte d’exemple du champ est en gris (`::placeholder`), lisible à 6:1. Les deux liens de secours sont des boutons secondaires empilés à 12 px.
- **Témoignage** : un `<figure>` sur fond vert sombre, 48 px de marge haute et basse, 16 px entre la citation et l’auteur. Le navigateur met par défaut des marges sur `figure` et `blockquote` (le texte était décalé vers la droite) : je les remets à 0. Citation en Bricolage Grotesque 600, 24 px, couleur crème ; auteur en gras, couleur `--couleur-accent-doux`.
- **Organisation** : en attendant le carrousel (prévu jeudi par le sujet), les cartes de l’accueil s’affichent l’une sous l’autre, comme sur la page Sorties. Je fais la mise en page du carrousel et son JavaScript en même temps demain, pour ne pas refaire le travail deux fois.

## La demande du client (ticket #2)

- **La demande** : Pierre Jacquot souhaite pouvoir expliquer les trois niveaux sur la page des sorties, entre l'introduction et les filtres.
- **La présentation** : un bloc par niveau plutôt qu’un tableau. Un tableau de quatre colonnes ne tient pas sur un écran de 360 px ; les blocs se lisent de haut en bas, comme les cartes. Chaque bloc reprend l’étiquette de niveau des cartes, pour que le visiteur fasse le lien entre une sortie et l’explication de son niveau.
- **Le HTML** : une `<section>` avec un `h2` « Nos niveaux », puis une liste de trois niveaux. Le nom du niveau est un `h3` (il annonce ce qui suit) avec l’apparence de l’étiquette ; les trois informations sont une liste, chacune avec une icône décorative (`alt=""`) puisque le texte dit tout.
- **Le CSS** : le même cadre que la carte de sortie (fond clair, filet, coins de 12 px), le texte en style « Corps » et en couleur normale pour un bon contraste, des icônes de 20 px.
- **La clôture** : le commit qui intègre la demande contient `closes #2`, ce qui ferme le ticket sur GitHub.

## La demande du client (ticket #3)

- **La demande** : Romain Bobillier veut que chaque photo des deux fiches (la grande et celles de la galerie) s’ouvre en grand par-dessus la page, avec des boutons « précédente », « suivante » et « fermer », et la légende sous la photo quand elle en a une. Je l’ai d’abord reportée dans la maquette (un cadre « cretes-du-lomont — photo agrandie », état ouvert), puis dans le site.
- **La maquette** : fond `couleur/surface-sombre` plein écran comme le menu ouvert, bouton fermer rond en haut à droite, photo en bichromie au centre avec sa légende, puis les instances du composant « Bouton carrousel » et un compteur en bas.
- **Le HTML** : chaque photo devient un vrai `<button>` (il s’ouvre à la souris, au doigt et au clavier) avec un `aria-label` « Agrandir la photo : … » et l’adresse de la grande image dans `data-full-img`, comme dans le TP lightbox. La visionneuse est un `<dialog>` placé une fois en bas de chaque fiche.
- **Le JavaScript** (`src/js/visionneuse.js`) reprend le TP lightbox (`showModal`, `close`, `dataset`) et ajoute la navigation : précédente / suivante (après la dernière photo, on revient à la première), la légende reprise du `<figcaption>` quand il existe, le compteur annoncé aux lecteurs d’écran (`aria-live`), et le blocage du défilement de la page comme pour le menu.
- **Revenir au même endroit** : `showModal` ne fait pas défiler la page, et à la fermeture (bouton ou Échap) le navigateur remet le focus sur la photo qu’on avait ouverte.
- **Le CSS** : la visionneuse couvre l’écran, `::backdrop` sombre, animation d’ouverture en `@keyframes` (coupée par `prefers-reduced-motion`), la photo garde son format d’origine (`aspect-ratio: auto`) et reste en bichromie. Les boutons précédente / suivante partagent les règles des boutons du carrousel.
- **Les images** : la fiche affiche la photo en 2× de sa taille (624 ou 304 px) ; la visionneuse charge une version `-grand.webp` de 720 px, seulement quand on l’ouvre.
- **La clôture** : le commit contient `closes #3`.

## La mise en ligne

- **Hébergement** : Netlify, relié au dépôt GitHub, publié une seule fois le vendredi après-midi (chaque commit relié consomme des crédits). Pas de build : le site est servi depuis la racine du dépôt, ce qui fait marcher les chemins absolus (`/assets/…`, `/css/…`).
- **Nom de domaine** : le site est servi sur le sous-domaine `sae105.arthisrouby.fr` (domaine `arthisrouby.fr` chez Infomaniak). Dans la zone DNS d’Infomaniak : un enregistrement CNAME `sae105` vers l’adresse Netlify du site (`sae105-arthisrouby.netlify.app`). Un CNAME ne peut pas se mettre sur le domaine nu, d’où le choix d’un sous-domaine, la méthode recommandée par Netlify avec un DNS externe. Netlify a ensuite créé le certificat HTTPS (Let’s Encrypt).
- **Difficulté** : le Manager d’Infomaniak ne répondait plus pendant une partie de l’après-midi ; j’ai attendu son retour pour créer le CNAME.
- **Page 404** : le fichier `404.html` à la racine ; Netlify le renvoie tout seul pour toute adresse qui n’existe pas.
- **Formulaire de contact** : `name="contact"` et `data-netlify="true"` sur le `<form>` ; Netlify le détecte à la publication et range les messages dans l’onglet Forms, sans serveur à écrire.
- **Recherche de la 404** : le formulaire envoie le mot-clé à DuckDuckGo (`action="https://duckduckgo.com/"`), avec un champ caché `sites` qui limite les résultats à `sae105.arthisrouby.fr`. Un site statique n’a pas de moteur de recherche à lui ; cette solution marche dès que le site est indexé.

## Le défi de ma charte

Charte « Artisanal chaleureux » : des photos en bichromie aux couleurs de la charte. Outils indiqués par le sujet : `filter: grayscale()`, `mix-blend-mode`, conteneur coloré.

- **Même structure que dans Figma** : le conteneur `.bichromie` a le fond clair (`--couleur-accent-doux`) ; la photo passe en noir et blanc (`filter: grayscale(1) contrast(1.45)`) et se multiplie avec ce fond (`mix-blend-mode: multiply`) ; un pseudo-élément `::after` pose la teinte sombre (`--couleur-image-ombre`) en `mix-blend-mode: lighten`. Le contraste renforcé garde la photo lisible : c’était le reproche fait à la maquette (aplat brun).
- **Recadrage** : les photos n’ont pas toutes le même format (certaines sont verticales). Le conteneur a un rapport fixe de 3/2 (`aspect-ratio`) et la photo le remplit sans se déformer (`object-fit: cover`). Ces deux propriétés ne sont pas dans les diapos, mais sans elles les cartes n’auraient pas toutes la même hauteur.
- **Le piège d’accessibilité** : la photo reste une information ; chaque image garde son `alt`, et la bichromie ne doit jamais la rendre illisible.

## L’accessibilité

- **Textes alternatifs** : écrits à partir des descriptions de `CONTENU.md`. Les pictos à côté d’un texte ont un `alt` vide ; une icône seule dans un bouton a un `alt` qui dit sa fonction (« Ouvrir le menu », « Sortie précédente »).
- **Formulaires** : chaque champ a son `<label>` relié par `for` / `id`.
- **Sous-titres** : la vidéo n’a pas de son ; les sous-titres le signalent (« [Vidéo sans paroles] ») et décrivent la scène.
- **Aide sous un champ** : la phrase « Pour vous répondre — jamais transmis. » est reliée au champ courriel par `aria-describedby`, pour qu’un lecteur d’écran la lise avec le champ (le HTML seul ne sait pas faire ce lien).
- **Focus sur fond sombre** : l’anneau orange ne fait qu’environ 2,6:1 sur le vert sombre ; dans le menu, il passe en `--couleur-accent-doux` pour rester visible.

## Le poids des pages

Règle du cours : WebP pour les photos, export 2× plus grand que l’affichage, compression forte, moins de 200 Ko de médias par page.

Première version : toutes les photos en 780 px (cartes, fiches) ou 400 px (galerie), qualité 45, pour 391 Ko. En relisant la règle du cours, ce n’était pas exactement 2× ; l’export depuis Figma ne marchait pas (le filtre de bichromie gênait). Je les ai refaites depuis les originaux JPEG **au double de leur taille d’affichage** sur un écran de 360 px.

| Photo | Affichée à | Original (JPEG) | WebP 2× (qualité 50) |
|---|---|---|---|
| accroche | 312 px de large | 407 Ko | 15 Ko (624 px) |
| item-1-les-cretes-du-lomont | 312 px | 308 Ko | 22 Ko (624 px) |
| item-2-raquettes | 312 px | 535 Ko | 49 Ko (624 px) |
| item-3-le-tour-des-etangs | 312 px | 961 Ko | 60 Ko (624 px) |
| item-4-le-belvedere-de-la-roche | 312 px | 306 Ko | 27 Ko (624 px) |
| item-5-balade-nocturne | 312 px | 89 Ko | 4 Ko (624 px) |
| item-6-les-gorges-du-doubs | 312 px | 648 Ko | 33 Ko (624 px) |
| fiche-1-galerie-1 | carré de 152 px | 1 031 Ko | 35 Ko (304 px de petit côté) |
| fiche-1-galerie-2 | carré de 152 px | 1 145 Ko | 12 Ko (304 px) |
| fiche-2-galerie-1 | carré de 152 px | 752 Ko | 25 Ko (304 px) |
| fiche-2-galerie-2 | carré de 152 px | 369 Ko | 9 Ko (304 px) |
| **Total** | | **6,4 Mo** | **291 Ko** (au lieu de 391 Ko) |

- **Grandes versions pour les photos agrandies (ticket #3)** : les 6 photos des fiches ont une version `-grand.webp` de 720 px de large (2× un écran de 360 px), qualité 45 : de 21 à 181 Ko. Elles ne sont téléchargées que si l’on ouvre la photo, donc elles ne comptent pas dans le poids de la page au chargement.
- **Plan d’accès** : capture d’OpenStreetMap recadrée en 780 × 520, WebP qualité 60 (et non 45 comme les photos, pour garder les noms de rues lisibles) : 20 Ko.
- **Vidéo** (Alex Moliski, Pexels) : fournie en 4K, 60 images/s, 24,5 Mo pour 6 secondes. Réduite en 960 × 540, 30 images/s, sans piste son : 0,6 Mo.
- Les originaux sont gardés à part (`assets/img/jpg/`, `assets/video/original/`) et ne sont chargés par aucune page.
- **Difficulté** : les fichiers déposés par l’IA contenaient des métadonnées de provenance (environ 8 Ko par icône). J’ai réexporté les icônes moi-même depuis Figma : environ 200 à 400 octets chacune.

## Le JavaScript

### Le menu principal (`src/js/menu.js`)

- **Ce que ça fait** : le bouton « Ouvrir le menu » déploie un panneau plein écran ; la croix, la touche Échap ou un lien le referment. Pendant qu’il est ouvert, la page derrière ne défile plus.
- **Le HTML fait l’essentiel** : le menu est un `popover` ouvert par un bouton `popovertarget`. Sans une ligne de JavaScript, il s’ouvre et se ferme au clavier, la touche Échap marche, le focus revient sur le bouton à la fermeture, et le navigateur indique au lecteur d’écran si le menu est ouvert ou fermé.
- **Le JavaScript** ajoute ce que le HTML ne sait pas faire : il écoute l’évènement `toggle` du menu et pose ou retire la classe `sans-defilement` sur `<body>` (`overflow: hidden`). Même écriture que mon TP R112 (`querySelector`, `addEventListener`, `?.`, script en `type="module"`).
- **La transition** : à l’ouverture, le panneau descend de 1 rem en apparaissant (`@keyframes`, comme l’animation de la lightbox du TP R112). Sa durée est la variable `--duree-mouvement`, remise à 0 par `prefers-reduced-motion`.
- **Commentaire** : en tête du fichier, la page concernée et les sources, comme le demande R112.

### Le carrousel de l’accueil (`src/js/carrousel.js`)

- **Ce que ça fait** : les trois prochaines sorties défilent à l’horizontale. Les boutons « précédent » et « suivant » avancent d’une carte ; le compteur « Sortie 1 sur 3 » suit la carte visible.
- **Le CSS fait l’essentiel** (technique du TP Carrousel de R112) : la piste est une ligne flex avec `overflow-x: auto`, `scroll-snap-type: x mandatory` (elle s’arrête toujours au début d’une carte) et `scroll-behavior: smooth`. Sans JavaScript, le carrousel marche encore : on fait défiler au doigt ou au pavé tactile.
- **Le JavaScript** reprend la méthode de mon TP R112 (`querySelector`, `addEventListener`, `?.`, script en `type="module"`) : un clic appelle `scrollBy` d’une largeur de carte (calculée avec `offsetLeft`, donc juste même si la taille du texte change) ; l’évènement `scroll` met à jour le compteur.
- **Accessibilité** : les boutons sont de vrais `<button>` avec un texte alternatif (« Sortie précédente », « Sortie suivante »), atteignables au clavier ; le compteur a `aria-live="polite"`, pour qu’un lecteur d’écran annonce la nouvelle position ; le défilement animé est coupé par `prefers-reduced-motion`.
- **Commentaire** : en tête du fichier, la page concernée et les sources (cours R112 et MDN), comme le demande R112. Le commentaire donne l’adresse complète de la page en ligne (https://sae105.arthisrouby.fr/…).

## L’IA

Outil : Claude (modèle Claude Opus 5.5), connecté à mon fichier Figma.

**Pour la maquette**
- Ce que j’ai fait moi-même : le relevé de la charte, la création des variables et des styles de texte, la liaison des couleurs des templates, les choix de noms, d’alias et de valeurs à ramener dans l’échelle, la vérification de chaque écran.
- Ce que l’IA a fait : l’analyse du sujet et du kit, la comparaison avec mon relevé, l'application des réglages des portées des variables, la liaison des styles aux variables, la liaison des rayons et espacements, la déclinaison de certains wireframes, aide pour la page 404 (texte essentielement), aide pour les boutons du carrousel, aide à la correction de la bichromie, aide pour le composant « Infos pratiques » et le traitement du plan d’accès.
- Ce que j’ai vérifié : chaque écran dans Figma, le respect de la charte (aucune couleur ni taille ajoutée), les contrastes et les noms des cadres.

**Pour le code**
- Le code est écrit avec Claude. Les techniques utilisées proviennent exclusivement des cours d’intégration (R111), de développement web (R112), d’hébergement (R113) et de celles données dans le sujet.
- Chaque fichier porte en commentaire le modèle et le prompt utilisés.
- Fichiers préparés avec l’IA : la conversion des photos en WebP et de la vidéo, le fichier de sous-titres, l’export des icônes (réexportées ensuite par moi). Les réglages (tailles, qualité) suivent la règle du cours.
- L’ensemble du code est relu par moi, puis validé ou contesté.
