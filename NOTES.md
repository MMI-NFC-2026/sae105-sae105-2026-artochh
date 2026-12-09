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

## Le CSS

## Le défi de ma charte

## L’accessibilité

## Le poids des pages

## Le JavaScript

## L’IA

Outil : Claude (modèle Claude Opus 5.5), connecté à mon fichier Figma.

**Pour la maquette**
- Ce que j’ai fait moi-même : le relevé de la charte, la création des variables et des styles de texte, la liaison des couleurs des templates, les choix de noms, d’alias et de valeurs à ramener dans l’échelle, la vérification de chaque écran.
- Ce que l’IA a fait : l’analyse du sujet et du kit, la comparaison avec mon relevé, l'application des réglages des portées des variables, la liaison des styles aux variables, la liaison des rayons et espacements, la déclinaison de certains wireframes, aide pour la page 404 (texte essentielement), aide pour les boutons du carrousel, aide à la correction de la bichromie, aide pour le composant « Infos pratiques » et le traitement du plan d’accès.
- Ce que j’ai vérifié : chaque écran dans Figma, le respect de la charte (aucune couleur ni taille ajoutée), les contrastes et les noms des cadres.

**Pour le code**
- Le code est écrit avec Claude. Les techniques utilisées proviennent exclusivement des cours d’intégration (R111), de développement web (R112), d’hébergement (R113) et de celles données dans le sujet.
- Chaque fichier porte en commentaire le modèle et le prompt utilisés.
- L’ensemble du code est relu par moi, puis validé ou contesté.
