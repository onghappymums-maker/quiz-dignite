# Matrimoine · Quiz Dignité

Section consacrée aux héroïnes africaines, en français et en anglais.

## Contenu du dossier

| Fichier | Rôle |
| --- | --- |
| `Matrimoine.jsx` | L'écran complet : accueil, quiz de personnalité, résultat, jeu « Qui suis-je ? », bibliothèque, fiches, lecture à voix haute, mini-quiz, passeport |
| `MatrimoineExtras.jsx` | Le code de sauvegarde du passeport, l'image de partage, le certificat, la frise, le mode enseignant et les sources |
| `Matrimoine.css` | Le style (rose et rouge Happy Mum's, #F40D39) |
| `matrimoineData.js` | Les 15 questions, les 6 familles, les 45 héroïnes et le calcul du résultat |
| `matrimoineData.en.js` | Tous les textes ci-dessus en anglais |
| `fiches/` | Les 45 fiches complètes : `fr-1` à `fr-5` en français, `en-1` à `en-5` en anglais, `contexte.js` (contexte historique FR/EN et niveau de fiabilité de chaque récit) et `sources.js` (2 à 4 sources par héroïne, et l'année repère utilisée par la frise) |
| `portraits/` | 45 portraits WebP (400 × 400) et `index.js` qui les relie aux héroïnes |

## Installation dans le projet React/Vite

1. Copier tout le dossier `matrimoine/` dans `src/components/`.
2. Ajouter les polices dans `index.html` (dans `<head>`) :
   ```html
   <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
   ```
3. Afficher la section là où vous voulez (route, onglet, bouton) :
   ```jsx
   import Matrimoine from "./components/matrimoine/Matrimoine";

   <Matrimoine lang={langue} />   // langue = "fr" ou "en"
   ```
   Brancher `lang` sur le sélecteur de langue existant de Quiz Dignité.
4. `npm run build`, puis déployer comme d'habitude.

Aucune dépendance à installer : seulement React.

## Règles de fonctionnement

- **Quiz** : questions 1 à 9 pour la famille, questions 10 à 15 pour l'héroïne. En cas d'égalité entre familles, on garde celle dont une héroïne correspond le mieux aux réponses 10 à 15, puis un tirage stable (mêmes réponses = même résultat). Sur 300 000 parties simulées, chaque famille sort entre 16 et 17 % du temps, et les 45 héroïnes sont toutes atteignables.
- **Passeport** : toutes les fiches se lisent librement. Une héroïne entre dans le passeport quand elle sort au quiz de personnalité, quand elle est trouvée au « Qui suis-je ? » ou quand son mini-quiz est réussi à 3/3. Les cartes affichent 🔒 « À découvrir » ou ✓ « Dans ton passeport ».
- **Badge** « Gardienne du matrimoine africain » à 20 héroïnes découvertes.
- Les découvertes sont gardées sur le téléphone (localStorage, clé `matrimoine_decouvertes`).
- Chaque fiche commence par **le contexte historique** (l'époque et le monde autour de l'héroïne), puis l'enfance, le déclic, le combat, le moment décisif et l'héritage.
- Chaque fiche affiche son **niveau de fiabilité** : 📜 faits documentés (41 héroïnes), 📜🗣️ faits et tradition orale (Kahina, Amina de Zazzau, Sarraounia), 🗣️ récit de la tradition orale (Reine Pokou). Pour changer un niveau, modifier `STATUT` dans `fiches/contexte.js`.

## Jeu « Qui suis-je ? »

- 10 héroïnes mystère par partie, 4 choix à chaque fois (dont 2 de la même famille, pour corser).
- 3 indices : la famille et l'époque, puis le résumé (avec le nom masqué), puis le pays.
- 3 points si elle trouve au 1er indice, 2 au 2e, 1 au 3e. Une bonne réponse ajoute l'héroïne au passeport.
- Le meilleur score est gardé sur le téléphone (clé `matrimoine_quisuisje_record`).

## Écouter l'histoire

- Le bouton « Écouter son histoire » lit la fiche avec la voix intégrée au téléphone (FR ou EN), et surligne le passage en cours.
- Pour utiliser plutôt des voix ElevenLabs : déposer les MP3 dans `public/audio/fr/` et `public/audio/en/` (ex. `nzinga.mp3`), puis les déclarer dans `AUDIO` en haut de `Matrimoine.jsx` :
  ```js
  export const AUDIO = { fr: { nzinga: "/audio/fr/nzinga.mp3" }, en: {} };
  ```
  Une héroïne qui a un MP3 est lue avec ce fichier, les autres avec la voix du téléphone.

## Sauvegarde du passeport

Le passeport est gardé dans le téléphone (localStorage). Pour ne rien perdre en changeant de téléphone ou de navigateur, l'accueil propose « Sauvegarder mon passeport » :

- « Voir mon code » affiche un code de 21 caractères (ex. `2GFSQMH-MGYBCKT-UTAC4KD`) qui contient les héroïnes découvertes, les mini-quiz réussis et le record du « Qui suis-je ? ».
- Sur l'autre téléphone, on colle le code et on appuie sur « Restaurer ». Le code s'ajoute à ce qui existe déjà, rien n'est effacé.
- Le code n'utilise ni 0, O, 1, I ni L pour éviter les confusions, et un signe de contrôle repère les fautes de frappe.
- Important : l'ordre des héroïnes dans `matrimoineData.js` sert à fabriquer le code. Pour ajouter une héroïne, l'ajouter **à la fin** de la liste, sinon les anciens codes ne marcheront plus. Le code actuel prévoit 45 héroïnes : au-delà, il faudra l’allonger (constante `PAYLOAD` dans `MatrimoineExtras.jsx`).

## Partage et certificat

- Sur l'écran de résultat, « Partager mon image » fabrique une image 1080 × 1920 (format story) avec le portrait, le nom, la famille et quizdignite.org. Sur téléphone, la feuille de partage s'ouvre (WhatsApp, Instagram, TikTok…). Sinon, l'image est téléchargée. « Partager le texte » garde l'ancien partage en texte.
- À partir de 20 héroïnes, le passeport affiche « Mon certificat de Gardienne ». On écrit son nom, puis on télécharge l'image (A4 paysage, 300 ppp) ou on choisit « Imprimer ou enregistrer en PDF ».

## Bibliothèque : recherche, filtres, frise

- Barre de recherche (nom ou pays, sans tenir compte des accents), filtre par pays, par époque et par famille.
- Bouton « Frise » : les héroïnes classées dans le temps, de Hatchepsout à aujourd'hui, regroupées en 5 périodes. L'année repère de chaque héroïne est dans `fiches/sources.js` (`ANNEE`).

## Mode enseignant

Bouton « Mode enseignant » dans la bibliothèque (le choix est retenu). Sur chaque fiche : texte plus grand, 4 ou 5 questions de discussion, les réponses du mini-quiz et un bouton « Imprimer la fiche ». À l'impression, seuls la fiche et ses sources sortent sur papier (pas les menus de l'appli).

## Sources

Chaque fiche se termine par ses sources (Wikipédia FR et EN, Britannica, Prix Nobel, South African History Online, OMC…). Pour en ajouter : `fiches/sources.js`, liste `SOURCES`, sous la forme `{ label: "Nom du site", url: "https://…" }`.

## Ajouter plus tard

- **Portraits** : les 45 héroïnes ont un portrait. Pour en changer un : déposer `id.webp` dans `portraits/` (ex. `taytu.webp`) et ajouter deux lignes dans `portraits/index.js` (l'import et le nom dans `PORTRAITS`). Sans portrait, les initiales s'affichent.
- Kahina, Lalla Fatma N'Soumer et Ndatè Yalla n'ont pas de portrait d'époque fiable : ce sont des illustrations (peinture ou gravure du XIXe siècle).
- **Citations** : ajouter `citation: "..."` (et `citation_en: "..."`) à une héroïne, uniquement si la citation est vérifiée.

## Accessibilité

- Couleurs vérifiées : tous les textes atteignent un contraste d'au moins 4,5:1 (WCAG AA). Le rouge des boutons et des textes est `#D10A33` ; le rouge du logo `#F40D39` reste réservé aux éléments décoratifs (barre de progression).
- Barres de progression annoncées aux lecteurs d'écran, réponses sélectionnées signalées, résultats et indices lus automatiquement (zones `aria-live`).
- Contour visible au clavier sur tous les boutons.
- Animations désactivées pour les personnes qui ont choisi « réduire les animations » sur leur téléphone.
