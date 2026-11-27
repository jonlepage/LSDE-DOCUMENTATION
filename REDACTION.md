# Règles de rédaction et de révision — documentation V2

Lecteur : un développeur ou un narrative designer qui cherche une réponse précise. Il ne lit pas, il
balaie. Chaque phrase doit lui servir ; sinon elle part.

## 1. Style

- **Titre de page = un nom, d'un à trois mots**, sans article ni verbe : « Arbre des clés », « Doublage »,
  « FAQ ». C'est lui qui fait le menu latéral (modèle : Unity, VS Code). Jamais une phrase.
- **Une phrase apprend ce que l'écran ne montre pas**, sinon elle part. Se lit à la relecture, ne se
  compte pas. Partent : redire un libellé ou ce que l'image montre, rassurer (« fonctionne pareil »),
  un encadré qui répète un tableau, un « Voir » vers une section de la même page, une ligne de
  tableau qui reformule le nom du filtre.
- **Juste milieu : une phrase courte et complète qui dit ce qu'est l'élément.** « L'âge de la note
  depuis sa création. » Ni le mot seul (« Âge. »), qui fait deviner, ni l'enrobage (« représente
  l'âge de la note depuis sa création au début du projet »). Pas de style télégraphique à deux-points
  enchaînés (« Crochet vert : prêt. Case : actif. »).
- Documentation professionnelle. Pas d'histoire, pas de mise en scène, pas de ton pour débutants.
- Phrase courte : 25 mots au plus. Paragraphe : 3 phrases au plus.
- Présent de l'indicatif ou impératif. « Cliquez », « LSDE crée ».
- Une information, une seule fois sur la page.
- Interdits : adjectifs vendeurs (puissant, intuitif, facilement), remplissage (« il est important
  de noter », « n'hésitez pas », « en effet », « ainsi »), antithèse « ce n'est pas X, c'est Y »,
  tiret cadratin dans une phrase.
- Le « pourquoi » interne du logiciel n'entre que s'il change ce que fait le lecteur.

## 2. Mots

- **Un élément d'interface est un `<Ui i18n="clé">`** : la clé du dictionnaire de LSDE, le libellé
  français exact dans le texte, `en=` pour l'anglais des captures. Bouton sans texte : le début de
  son infobulle, avant « — », « : » ou « ( ». `npm run review` compare les deux libellés à la valeur
  de CETTE clé.
- Glossaire imposé : clé, dossier, espace de noms (« Domaine » dans la fenêtre de création), langue
  de référence, prise, scène, bloc, **connexion** (jamais « fil »), **LLM** (jamais « IA », sauf dans
  un libellé de LSDE).
- **Rien de la démo dans le texte**, ni dans les légendes ni dans les exemples : ni ses noms, ni ses
  textes, ni ses chemins. Exemples génériques (`menu.options.audio`). Les captures montrent la démo,
  le texte reste valable pour n'importe quel projet.

## 3. Vérité

- **Un geste décrit a été joué dans l'instance** pendant la séance de captures. Ce qui ne peut pas se
  jouer (facturé, service externe) est lu dans le code. Les documents de conception de LSDE2 disent
  quoi vérifier, jamais ce qui est vrai.
- Rien d'inachevé : un bouton grisé, une fonction « à venir » ne sont pas documentés.
- Chaque page écrite porte `verified: <version de LSDE>` dans son frontmatter.

## 4. Images

- Vue de la fenêtre entière : une disposition officielle (W, B, V, S). Le raccourci du panneau dans
  la barre du haut est éclairé s'il existe.
- Interface en anglais. Numéros sans chevauchement ; ils peuvent sortir de l'image.
- **Légende : une information vraie que le texte ne donne pas, ou pas de légende.** Toute capture a
  un `alt` ou une légende.

## 5. Gabarit de page

Une ligne d'ouverture (ce que c'est, où ça se règle) · sections du geste le plus courant au plus
rare, chacune faite d'étapes, de tableaux, de légendes ou de puces · « Pages liées ».
Pas d'encadré « En bref » ni « À savoir » qui répète la page ; un encadré `warning` seulement pour
une perte de données ou un piège réel. Titre de section : un nom, comme le titre de page.

## 6. Révision, avant de rendre une page — dans cet ordre, toujours

1. `npm run review -- <page>` : zéro erreur, zéro avertissement (libellés, glossaire, démo, verbosité,
   légendes, zones, numéros).
2. Relire chaque phrase : est-elle utile ? vraie ? peut-elle être plus courte ? Couper.
3. Relire chaque légende : informative et vraie, sinon la retirer.
4. Rendre la page (Edge sans fenêtre) et regarder chaque capture.
5. `npm run typecheck && npm run build`.

## 7. Traduire une page

Le français fait foi : une page traduite dit la même chose, ni plus ni moins, au même niveau de
détail (règle du juste milieu, § 1). Lecteur : un développeur.

- **Même fichier, même structure** : `docs-v2/<langue>/<section>/<slug>.md`, mêmes composants, mêmes
  `id` de capture, mêmes numéros de zone, mêmes ancres `{#…}` (elles ne se traduisent jamais : un lien
  `#create` doit marcher dans toutes les langues). Les liens internes passent de `/fr/` à `/<langue>/`.
- **Un `<Ui>` cite le libellé exact de LSDE dans la langue de la page** (`LSDE2/src/locales/<langue>.json`,
  même clé `i18n`), et garde `en=`. Une page en anglais retire `en=`. LSDE n'existe ni en hindi ni en
  arabe : ces pages citent le libellé anglais, sans `en=`.
- **Le jargon de développeur reste en anglais quand c'est l'usage dans la langue** : JSON, namespace,
  regex, build, commit, prompt, token, plugin, runtime. On ne traduit ni le code, ni les noms de
  fichiers, ni les identifiants, ni les noms de produits.
- **Le vocabulaire est celui de l'interface de LSDE dans cette langue** (clé, dossier, prise, fiche,
  bloc, connexion) : on le relève dans le dictionnaire avant d'écrire, et on le garde d'une page à
  l'autre.
- **Titres** : un nom d'un à trois mots, comme en français. `description` : 155 caractères au plus.
- **Deux passes** : traduire, puis relire chaque page à côté du français (sens, termes, libellés,
  liens), puis `npm run review -- --lang=<langue>` à zéro.
