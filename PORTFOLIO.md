# Portfolio — SAÉ 105 « Produire un site web »

Arthis Rouby, MMI 1A2 — Les Semelles du Lomont (kit 23, charte « Artisanal chaleureux »)

## Mon positionnement

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | Fait seul | Historique des commits : un commit par étape et par page (HTML le mercredi matin, CSS page par page le jeudi), tickets fermés par `closes #2` et `closes #3`. Validateur W3C passé après chaque page. Live Server pour tester en local avant l’unique mise en ligne. |
| AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Je sais l’expliquer | `cretes-du-lomont.html`, ligne 70 : les infos pratiques en liste `<ul>` ; ligne 121 : « À prévoir » reste un `h2` pour la hiérarchie, seul le CSS lui donne l’allure d’un H3. Fil d’Ariane en `<nav>` + `<ol>` (ligne 49). `css/style.css`, ligne 462 : la bichromie (`mix-blend-mode`) sur un conteneur coloré. |
| AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | `src/js/visionneuse.js`, lignes 34 et 47 : la grande image lue dans `data-full-img` (`dataset.fullImg`) puis ouverte avec `showModal()`, technique reprise de mon TP lightbox de R112. `src/js/carrousel.js`, ligne 33 : `scrollBy` sur une piste en `scroll-snap`. `src/js/menu.js`, ligne 23 : blocage du défilement quand le menu est ouvert. |
| AC14.04 · Mettre en ligne une application Web en utilisant une solution d’hébergement standard | Fait avec aide | Site publié sur Netlify depuis le dépôt GitHub, sur mon domaine en HTTPS : https://sae105.arthisrouby.fr (CNAME chez Infomaniak, certificat Let’s Encrypt). Formulaire géré par Netlify Forms (`contact.html`, ligne 60), page 404 servie automatiquement. |

## Ma trace

**Le moment** : le vendredi 11 décembre, entre 14 h 30 et 15 h 40, pendant la mise en ligne. Le site était déjà publié sur son adresse netlify.app, mais mon nom de domaine `arthisrouby.fr` restait en « Pending DNS verification » et le HTTPS ne s’activait pas.

**Pourquoi ce moment** : c’est la seule étape de la semaine que je ne pouvais pas tester en local. J’ai d’abord voulu pointer le domaine nu vers Netlify avec un enregistrement A (une adresse IP), mais le Manager d’Infomaniak ne l’enregistrait pas, puis il est tombé en panne. Pendant l’attente, j’ai compris pourquoi mon enseignant m’avait repris sur cette méthode : une IP en dur dépend d’un seul serveur, alors qu’un CNAME suit l’adresse Netlify du site. Comme un CNAME ne peut pas se mettre sur le domaine nu, j’ai créé le sous-domaine `sae105.arthisrouby.fr` avec un CNAME vers `sae105-arthisrouby.netlify.app` ; Netlify a vérifié le DNS et créé le certificat HTTPS (Let’s Encrypt), puis j’ai mis la nouvelle adresse à jour dans le README, les commentaires JS et la recherche de la 404. Ce que je ferais autrement : configurer le domaine avant la semaine, comme le demandait le sujet, et partir directement sur un sous-domaine en CNAME.

**La composante essentielle** : Méthodologie. Face au blocage, j’ai cherché la cause avant de changer de méthode, j’ai choisi la solution conforme aux bonnes pratiques d’hébergement (un CNAME plutôt qu’une IP en dur), je l’ai documentée dans `NOTES.md` et j’ai gardé un site fonctionnel pour le rendu.
