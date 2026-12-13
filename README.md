# Scoop 🗞️ · l'actu en s'amusant

> **En une phrase** : Scoop est une appli gratuite qui, chaque jour, transforme l'actualité en petites leçons et en quiz (comme une appli de langues), pour préparer les concours des écoles de journalisme.

- **L'appli en ligne** : https://scoopfr.github.io/
- **Le code** : https://github.com/scoopfr/scoopfr.github.io (ce dépôt)
- **Dernière mise à jour de ce document** : 26 novembre 2026, version **v73** de l'appli.

Ce document a deux parties :
1. **Pour tout le monde** : à quoi sert l'appli, comment elle marche, sans jargon.
2. **Pour reprendre le projet** (un développeur ou un nouveau Claude) : où est quoi dans le code, les règles à respecter et où on en est.

---

## Partie 1 · Pour tout le monde

### À quoi ça sert ?

Pour entrer dans une école de journalisme (CFJ, ESJ Lille, IPJ, CELSA…), il faut réussir un concours. On y est interrogé sur l'**actualité**, la **culture générale** et l'**écriture journalistique**. Scoop aide à s'y préparer **un peu chaque jour, en s'amusant** :

- **L'actu du jour, résumée** : une dizaine d'infos importantes, expliquées simplement. Chacune est vérifiée par **au moins deux médias différents**, avec les liens.
- **Des quiz** sur ces infos : choix multiples, vrai ou faux, réponses à taper, remises en ordre, associations.
  - **Une question change de formulation à chaque fois** qu'on rouvre un test, pour qu'on réponde parce qu'on a compris l'info, pas par habitude. Quand toutes ses formulations ont servi, il faut taper la réponse.
  - Une courte phrase au-dessus de chaque question rappelle de quoi on parle, **sans jamais donner la réponse**.
- **L'actu en vidéo**, façon Shorts : une vidéo d'une rédaction, puis **le résumé de l'info dont elle parle**, 5 fois de suite, puis un quiz sur ces 5 infos.
- **De l'entraînement à l'écriture** : écrire un titre, un chapô ou une attaque à partir d'un dossier (la dépêche et les articles de plusieurs rédactions), puis comparer avec une proposition. La zone d'écriture s'arrête à la limite donnée par la consigne.
- **De la culture générale**, un **glossaire**, le **mot du jour** et une **recommandation** (film, série, docu, podcast) en écho à l'actu.
- **La préparation aux concours** : fiches des écoles, annales, simulation d'oral.
- **Le côté jeu** : points d'expérience (XP), série de jours d'affilée 🔥, niveaux, objectif quotidien, rappels par notification.

### Comment l'installer ?

- **Sur Android** : ouvre le lien dans Chrome, puis choisis « Installer l'application ».
- **Sur iPhone** : ouvre le lien dans Safari, puis touche Partager et « Sur l'écran d'accueil ».
- **Sur ordinateur** : il suffit d'ouvrir le lien.

Chacun peut créer un compte (pseudo et mot de passe, sans e-mail, progression chiffrée) pour la retrouver sur ses appareils : projet Supabase gratuit, `scripts/sync.sql`, `data/sync-config.js`, code dans `js/sync.js`. L'appli marche aussi sans connexion. La progression est enregistrée **sur l'appareil**, sans compte. Pour la changer d'appareil, va dans Profil, puis Exporter et Importer.

### Qui écrit l'actu chaque jour ?

L'actu se met à jour **5 fois par jour** (7 h, 11 h, 14 h, 18 h et 21 h, heure de Paris). Trois « équipes » se relaient, de la meilleure à la plus sûre :

1. **Un assistant IA (Claude)** lit les titres de nombreux médias et rédige l'édition. Il ne garde que les infos confirmées par au moins deux rédactions, puis écrit les quiz et les vérifie.
2. **Un second Claude, de secours**, passe une heure plus tard, seulement si le premier n'a rien publié.
3. **Un programme sans IA**, de dernier recours, prend le relais si aucun des deux n'a rien publié. Il n'écrit rien lui-même : il cite mot pour mot les résumés des médias, et ses questions sont justes par construction.

Une vérification automatique contrôle chaque édition. **Une édition qui ne passe pas la vérification n'est jamais publiée.**

### Ce qui ne coûte rien

Tout est gratuit : l'hébergement (GitHub Pages), les automatismes (GitHub Actions) et les notifications (Cloudflare, offre gratuite). Seuls les assistants Claude dépendent des abonnements Claude du propriétaire. Quand ils n'ont plus de crédits, le programme sans IA prend le relais.

---

## Partie 2 · Pour reprendre le projet

> **Nouveau Claude : lis d'abord [`CLAUDE.md`](CLAUDE.md).** Il contient les règles non négociables. Ce README sert de carte du projet.

### Démarrer en 3 étapes

1. `git pull` avant toute chose : des automatismes publient plusieurs fois par jour.
2. **Lancer l'appli en local** : `.claude/launch.json`, configuration « scoop », port 8080 (à défaut, `scripts/serve.ps1`). Ouvre ensuite http://localhost:8080/.
3. **Pas de Node sur le PC Windows**, mais Python est installé. Pour valider une édition sans Node : charge `scripts/check-edition.js` dans la page, puis lance `ScoopCheck(window.SCOOP_DAYS['AAAA-MM-JJ'])` (le résultat doit avoir `ok: true`).

### Comment l'appli est faite

C'est une **PWA statique** : du HTML, du CSS et du JavaScript, sans framework, sans compilation et sans serveur d'application. GitHub Pages sert directement la branche `main`. Toutes les données sont des fichiers `.js` qui remplissent des variables globales (`window.SCOOP_…`). La progression de l'élève est dans le `localStorage` du navigateur, sous la clé `scoop.v1`.

```
index.html               page unique : barre de navigation, chargement des scripts (avec ?v=NN)
sw.js                    service worker : cache hors ligne (VERSION = 'scoop-vNN'), notifications push
manifest.webmanifest     identité de l'appli installable
css/style.css            tout le style (thème clair et sombre)

js/app.js                LE MOTEUR (environ 2 200 lignes), en 4 grandes parties :
  ├─ accueil et barre du haut (renderChrome, l. ~213)
  ├─ onglet Actu : fil des dernières 24 h, édition du jour
  ├─ moteur de leçon (l. ~965) : lessonFromKey, orderByStory (questions groupées par info),
  │    startLesson, showEx, variantize (rotation des formulations), answerOk (correction tolérante),
  │    RENDER = les 7 types d'exercices : qcm, vf, input, order, match, write, qcmfree
  └─ le Fil vidéo façon Shorts (l. ~1527)
  Les modules ci-dessous s'y branchent via window.SCOOP_MODULES et une API ctx
  (addLesson, addRoute, addTrainItem, onAnswer, loadDays…).

js/memoire.js            fiches « Rappel » auto (👤 Qui ? 📅 Quand ? 🔢 Combien ?) + révision espacée
js/savoir.js             glossaire, recherche, noms et dates, jauge de connaissance
js/ecriture.js           atelier d'écriture (titre, chapô, attaque, brève, angle)
js/concours.js           « Mes concours » : écoles filtrées selon le profil de l'élève
js/annales.js            vraies annales + entraînements aux écrits et aux oraux
js/jury-local.js         simulation d'oral sans IA (moteur à règles, hors ligne)
js/oral.js, js/ai.js     oral avec une IA externe (clé API fournie par l'élève, facultatif)
js/alertes.js            rappels : bandeau d'accueil, notifications
js/alertes-core.js       choix du rappel, partagé entre l'appli et sw.js

data/days/AAAA-MM-JJ.js  UNE ÉDITION PAR JOUR (voir le format plus bas)
data/days/index.js       liste des éditions, la plus récente en premier
data/live/               vidéos du Fil, rafraîchies par GitHub Actions
data/units.js            parcours concours permanent (format des exercices documenté en tête)
data/culture.js, culture2.js   culture générale permanente
data/glossaire.js        définitions de base
data/prepa.js, concours.js, annales.js   écoles, épreuves, dates, sources publiques
data/push-config.js      adresse du serveur de notifications
```

### Le contenu d'une édition (`data/days/AAAA-MM-JJ.js`)

```js
window.SCOOP_DAYS['2026-11-26'] = {
  date, title, intro,
  word: { term, def },               // mot du jour
  glossary: [...],                   // termes expliqués
  stories: [                         // 20 infos au maximum
    { tag: 'Politique', title, text /* **gras** autorisé */, why /* « Bon à savoir » concours */,
      sujet,                         // affiché au-dessus des questions : situe l'info SANS donner de réponse
      sources: [{ name, url }, …] }  // 2 rédactions différentes au minimum
  ],
  memo: [...],                       // l'essentiel en une ligne par info
  lessons: [{ title, exercises: [    // les quiz du jour, chaque question avec 4 autres formulations :
    { t: 'qcm', q, c, a, x, qv: [...] },                // qcm et input : qv = 4 autres questions, même réponse
    { t: 'vf', q, a, x, vv: [{ q, a, x }, …] }          // vf : vv = 4 autres affirmations, dont 2 de réponse inverse
  ] }],
  updates: [...],                    // mises à jour de la journée (11 h, 14 h…)
  reco: {...},                       // film, série, docu ou podcast en écho à l'actu (ajouté vers 17-18 h)
  shorts: [...]
};
```

Les règles de rédaction (questions, glossaire, reco, mises à jour) sont dans [`scripts/DAILY_PROMPT.md`](scripts/DAILY_PROMPT.md). Le contrôle automatique est [`scripts/check-edition.js`](scripts/check-edition.js).

### La publication automatique de l'actu

Le détail complet est dans [`docs/EDITION_AUTOMATIQUE.md`](docs/EDITION_AUTOMATIQUE.md).

| Étape | Où | Fichiers |
|---|---|---|
| Récupérer les titres du jour (flux RSS) | routine Claude | `scripts/fetch_news.py` produit `scripts/news-today.txt` |
| Ne garder que les sujets nouveaux | routine Claude | `scripts/new_topics.py AAAA-MM-JJ` (s'arrête sur « RIEN DE NOUVEAU »), `scripts/topics-seen.txt` |
| Rédiger l'édition ou la mise à jour | routine Claude **principale** (autre compte Claude) | `scripts/DAILY_PROMPT.md` |
| Ne rien faire si la principale est passée | routine Claude **de secours** (compte Nico2), 1 h après | `scripts/deja_fait.py 70`, `scripts/passages.txt` |
| Secours **sans IA**, 1 h 45 après | GitHub Actions | `.github/workflows/edition-secours.yml` lance `scripts/edition_secours.py` (s'appuie sur `scripts/auto_edition.py`) |
| Contrôler chaque édition poussée | GitHub Actions | `.github/workflows/verif-edition.yml` |
| Vidéos du Fil (toutes les heures, de jour) | GitHub Actions | `.github/workflows/videos.yml` lance `scripts/update-live.mjs` |
| Illustrations et sources officielles (facultatif) | scripts | `scripts/update_images.py`, `update_primary.py` ; `update_voices.py` est désactivé (API X payante) |

### Notifications

Elles passent par un **Cloudflare Worker gratuit** (`server/worker.js`, mode d'emploi dans [`server/README.md`](server/README.md)), à l'adresse `https://scoop-push.nicolas-chaix.workers.dev`. Il envoie **2 rappels par jour** : à la sortie de l'édition du jour (entre 7 h et 12 h), puis à 18 h. Le texte du rappel est composé sur l'appareil, par `sw.js` et `js/alertes-core.js`.

### Vraie appli iOS et Android

Le projet est préparé mais n'est pas publié : les comptes développeur sont payants, et le propriétaire **ne veut rien payer**. Voir [`docs/APP_IOS_ANDROID.md`](docs/APP_IOS_ANDROID.md), le dossier `native/` (Capacitor) et `.well-known/assetlinks.json`.

### Règles à ne jamais enfreindre

1. **Rien d'inventé.** Chaque fait vient des titres récupérés et est confirmé par **au moins 2 rédactions**, avec leurs URL.
2. **Chaque question se résout en lisant le brief du jour.** Elle a une seule bonne réponse et ne doit pas **inverser les rôles** (qui accuse, qui est accusé, qui envoie, qui reçoit).
3. **Aucune question fabriquée par l'app sans preuve qu'elle est juste.** Leçon du 26/11 : une fiche automatique a demandé « 👤 Qui ? » à propos d'un **navire**. Avant d'ajouter une génération automatique, teste ce qu'elle produit sur toutes les éditions.
4. **Un quiz ne donne jamais sa réponse, et ne répète pas ses phrases.** Au-dessus d'une question, on affiche le `sujet` de l'info, jamais son titre. Chaque question a 5 formulations, qui passent toutes avant qu'une seule revienne.
5. **Ne pas modifier en direct en production.** Teste en local, relis, puis publie. Ne publie jamais une édition en échec.
6. **À chaque modification du code**, augmente `?v=NN` dans `index.html` (toutes les occurrences) **et** `VERSION` dans `sw.js`. Sinon, les téléphones gardent l'ancienne version en cache.
7. **Commits** avec l'adresse `190466635+nicolaschaix34@users.noreply.github.com` (l'adresse personnelle reste privée). **Ne jamais pousser** vers l'ancien dépôt `nicolaschaix34/scoop` (remote `ancien`).
8. **Jamais de clé, de jeton ni de mot de passe** tapé ou copié par Claude : le propriétaire le fait lui-même. **Pas de service payant.**
9. Toujours répondre **en français**, de façon claire et sans jargon.

### Pièges connus

- Sur Windows, les heredocs de Bash abîment les `\` : écris les scripts avec l'outil d'écriture de fichiers.
- Avec `Set-Content`, PowerShell 5.1 change l'encodage et les fins de ligne : passe par Python (`newline=''`) pour un remplacement de texte.
- L'API publique de GitHub limite le nombre de requêtes : pour savoir si un push est arrivé, utilise `git ls-remote`.
- Pas de `gh` sur le PC. Pour lancer un workflow à la main, passe par le navigateur (GitHub, Actions, Run workflow).
- Après une modification, le navigateur de test peut garder l'ancien code en cache, même avec le même `?v=`. Avant de conclure qu'un correctif ne marche pas, désinscris le service worker et vide les caches.
- Une question fabriquée par l'app qui cite un texte d'édition de secours (« franceinfo : « … » ») ne doit pas demander quelle rédaction l'a publié : la phrase est déjà attribuée.
- Fil vidéo : un nom de personnalité et des mots d'élection (« présidentielle », « campagne ») ne prouvent pas qu'une vidéo parle de la même info.

- Sources ajoutées le 13/12/2026 : la routine cloud n'y accède que si leurs domaines sont autorisés dans son environnement (humanite.fr, feeds.leparisien.fr, bfmtv.com, huffingtonpost.fr, latribune.fr, publicsenat.fr, lcp.fr, information.tv5monde.com, rts.ch, rss.rtbf.be, ledevoir.com, feeds.npr.org, feeds.elpais.com). Un flux bloqué ne gêne pas les autres ; le secours GitHub Actions les lit tous.
- Dossiers (`data/dossiers.js`) : ils relient les infos d'une même actu depuis le 24/11 ; le secours sans IA ne les remplit pas, la routine suivante rattrape.

### Où on en est (01/12/2026, v73)

**Fait récemment :**
- v44 : plus de reformulation « Explique en une ou deux phrases ».
- v45 : quiz plus clairs. Les questions sont regroupées par info, avec un repère « 📰 Info » et un compteur.
- v46 : les réponses à taper sont corrigées avec tolérance (formulation, unité, petite faute), sauf les chiffres, qui doivent être exacts.
- v47 :
  - « Qui ? » ne porte plus que sur une vraie personne (`PERSON_CUE` dans `js/memoire.js`) ;
  - la carte « Cette réponse est-elle juste ? Réponse proposée : X » est supprimée ;
  - les anciennes fiches « Qui ? » enregistrées sont purgées (`mem.v = 3`).
- v48 : **la formulation change à chaque fois qu'on rouvre un test**. Elle tourne entre l'originale et 2 variantes écrites dans l'édition (`qv` pour qcm et input, `vv` pour vf, dont une affirmation de vérité inverse). Les choix sont mélangés et, après 3 passages, il faut taper la réponse. `check-edition.js` contrôle ces variantes, et `DAILY_PROMPT.md` les rend obligatoires.
- v49 : pour une question d'actu (id `day:…`), **toutes les formulations passent avant qu'une seule revienne**, en test, dans le Fil ou en 2e chance. Les questions aux formulations jamais vues sont posées en premier. **Un test se rouvre toujours** : quand tout a servi, le cycle recommence par la formulation la plus ancienne, sans choix (réponse à taper). Voir `usedUp` et `variantize` dans `js/app.js`. `DAILY_PROMPT.md` demande 4 variantes par question. Les fiches « Noms, dates et chiffres » de `memoire.js` restent des fiches de révision, qui reviennent par nature.
- v50 : le titre de l'info n'apparaît plus au-dessus des questions, car il donnait la réponse.
- v51 : **un sujet au-dessus de chaque question situe l'info sans donner la réponse**. Il apparaît dans les leçons, les tests d'une info, le Rappel (avec la date) et les révisions.
  - Le sujet est rédigé dans l'édition (`sujet`).
  - À défaut, l'app n'affiche que la rubrique (depuis la v52 : le titre, même à trous, donnait encore des réponses).
  - `check-edition.js` refuse un sujet qui contient une bonne réponse ou qui recopie le titre.
- v52 :
  - **le fil vidéo ne montre que des paires « vidéo → résumé de son info »**, 5 paires puis un quiz sur ces 5 infos. Plus de résumé seul (« L'essentiel ») ni de vidéo sans résumé. Une vidéo n'est associée à une info que si son titre partage avec le titre (ou le `sujet`) de l'info 3 mots-clés, ou 2 dont un nom propre ou un sigle (`vidScore` dans `js/app.js`, même règle dans `scripts/update-live.mjs`). Sur le 25/11, l'ancienne règle avait fait 3 erreurs sur 11 (législatives espagnoles reliées au départ d'Abrego Garcia pour l'Espagne, etc.) ;
  - **garde-fou question par question** (`safeLabel`) : le sujet disparaît s'il contient un mot ou un chiffre de la bonne réponse absent de la question, ou s'il reprend un vrai/faux (3 mots-clés communs, ou des chiffres de part et d'autre) ;
  - les éditions du 24 et du 25/11 ont reçu un sujet par info, relu question par question.
- v53 :
  - **les sources s'affichent avec la réponse** de chaque question (leçons, Rappel, révisions, quiz du fil), avec un lien vers chaque article ;
  - **ateliers d'écriture sur un seul écran** : la consigne en haut (jamais le titre de l'info, qui était la réponse d'un exercice « titre »), puis le dossier et la zone d'écriture côte à côte (l'un sous l'autre sur téléphone). Le dossier contient la dépêche et, pour chaque rédaction, le titre et le chapeau de son article. Voir `writeDossier` et `RENDER.write` dans `js/app.js` ;
  - `scripts/sources_extraits.py <date>` ajoute `titre` et `extrait` (chapeau RSS publié par le média) aux `sources`, à partir de `news-today.txt`. La routine le lance avant la vérification, et le secours sans IA aussi. Les éditions du 24 et du 25/11 n'en ont pas (revue de presse plus disponible) : leurs ateliers listent seulement les liens ;
  - **limite physique** : `max` (signes) devient un `maxlength`. Une limite en mots écrite dans la consigne (« 12 mots maximum ») bloque la frappe au mot suivant et coupe un collage trop long. Les ateliers « questions », « angle » et la justification d'un vrai/faux ont maintenant une limite chiffrée.
- v54 : quand l'élève place « Je pense avoir retenu » à **100 %** sous une info, le test de cette info (« Me tester ») ne pose plus que des questions **à réponse tapée** (QCM sans choix, champs à remplir, vrai/faux à justifier par écrit). Les quiz globaux ne changent pas : l'élève y garde le bouton « Choix ». Voir `typedOnly` dans `js/memoire.js` et `variantize` dans `js/app.js`.
- v55 : **chaque question d'actu affiche sa source primaire**. Si l'info a un document d'origine vérifié (champ `primary` de l'édition, ou site officiel parmi les `sources`), un lien « Lire la source primaire » ; sinon un lien de recherche sur les sites officiels de la rubrique. Le libellé est neutre avant la réponse (le nom de l'institution peut être la réponse), puis le document est nommé avec la correction. Les rapprochements automatiques de `data/live/primary.js` ne sont pas utilisés dans les questions : sur le 25/11, ils reliaient par exemple un discours de von der Leyen au débat Philippe-Lisnard. Voir `questionPrimary`, `primaryAsk` et `primaryAfter` dans `js/app.js`. Documents vérifiés ajoutés : ONS (Royaume-Uni), ministère de l'Éducation (Goncourt des lycéens), ONU Info (CIJ et Rohingyas, féminicides du 24/11).
- v73 : **coups de cœur** : une pastille 🤍/❤️ sur chaque info de l'Actu (`favBtn`, `toggleFav`), même liste que le bouton du fil vidéo (`S.saved`), affichée dans « ❤️ Mes coups de cœur » (archives, lien depuis le Profil) ; un petit cœur marque aussi l'info dans le sommaire.
- v71 : l'agenda de la semaine est déplacé de l'Actu vers le **Profil** (en haut, avant les réglages ; `ctx.addProfileTop`).
- v70 : **agenda de la semaine par ville** dans l'Actu (« Cette semaine à… », `js/agenda.js`, données `data/agenda.js`) : manifestations, grèves, institutions, conférences, culture et sport d'aujourd'hui à J+7, avec sources et écarts signalés ; l'élève choisit sa ville et coche ce qu'il suit (`S.agenda`). Mis à jour chaque matin par la routine (étape 9 de `DAILY_PROMPT.md`, vérifié par `node scripts/check-agenda.js`) ; les événements passés disparaissent d'eux-mêmes côté app. Villes suivies : Paris, Bordeaux, Lille, Lyon, Marseille, Toulouse (Paris et Bordeaux remplies le 30/11, les autres à la première mise à jour du matin).
- v69 : profil de journaliste **modifiable** (plusieurs types et plusieurs formats cochés : `S.jprof.types`, `S.jprof.formats`), nouveau format **revue de presse** (comparer au moins 3 rédactions du dossier), et **3 missions au choix** chaque semaine (`mission:<lundi>:<n>`), avec 3 formats différents qui tournent d'une semaine à l'autre ; la photo seulement pour un reportage ou un portrait.
- v68 : mission de terrain faisable : un reportage ne porte que sur une info qui a des effets concrets en France (pas « Kim Jong-un en visite en Chine », signalé par capture), avec des pistes de sources selon la rubrique (`LOCAL_TAGS`, `PISTES` dans `js/profil.js`) et une phrase qui explique quand le thème choisi ne s'y prête pas.
- v67 : **« Quel journaliste es-tu ? »** sur l'accueil (`js/profil.js`, page `#/quel-journaliste`) : 12 mises en situation → profil principal et secondaire parmi 6 (reporter de terrain, enquêteur·rice, décrypteur·rice, conteur·se, actu chaude, spécialiste), support et thème préférés (`S.jprof`). Puis une **mission de la semaine** (`mission:<lundi>`) selon le profil et le support (reportage à angle local, note d'enquête, décryptage en 5 questions, portrait, brève en 20 min, chronique ; version audio, vidéo verticale ou photo), sur une info vérifiée de l'édition, avec dossier, brouillon et vérifications ; une semaine sur quatre hors de la zone de confort. Présenté comme un outil d'orientation, pas un test psychologique.
- v66 : une ligne d'explication par espace (`SECTION_LINE`), par tuile et par page de la prépa, une seule à la fois.
- v65 : S'entraîner désencombré : chaque espace = une action mise en avant (« Commence par… ») + 4 ou 5 tuiles compactes sur deux colonnes (`hub()` dans `js/app.js`), un écran sans défilement ; « Mes candidatures » réduit à 3 onglets (planning, écoles, dossier ; conseils des jurys rangés dans Cours et fiches) ; « Choisir mes écoles » : profil replié une fois rempli, seules les écoles choisies affichées, détails et aides repliés (7 → 3 écrans).
- v64 : titres plus explicites : espaces « Quiz rapides », « Cours et fiches », « Écrit et oral », « Mes candidatures » ; cartes nommées par ce qu'on y fait (« Les grands sujets du moment », « Examen blanc de la semaine », « Simulation d'entretien », « Choisir mes écoles », « Mon planning »…).
- v63 : **S'entraîner réorganisé en 4 espaces** (`LEARN_SECTIONS`, `PREPA_SECTION` dans `js/app.js`) : ⚡ Réviser (quiz du jour, épreuve blanche, erreurs, culture G, noms et dates, rappel), 📚 Apprendre (sujets de fond, glossaire, fondamentaux, culture G, méthode, métier), ✍️ S'exercer (écriture, synthèse, entretien, oral d'actualité, annales), 🎯 Mes concours (plan, choix des écoles, dossier, écoles, conseils). Un seul sous-menu, celui de l'espace en cours ; les anciennes adresses restent valides ; page Plan allégée (étapes et planning repliés).
- v62 : **prépa orientée concours** (`js/prepa-plus.js`) :
  - **Mon calendrier** (en tête de Prépa > Plan) : phase de l'année, plan de la semaine, échéances des concours choisis dans « Mes concours », rappel sur l'accueil 21 jours avant ; dates « à confirmer » tant que l'école n'a pas publié la nouvelle session. Tâche planifiée locale `scoop-dates-concours` (le 1er du mois) : vérifie les pages officielles et ne met à jour qu'avec une source officielle ;
  - **Sujets de fond** (Prépa > Sujets de fond) : les infos des 14 derniers jours regroupées par sujet (mots rares en commun, noms propres), avec chronologie, acteurs cités, questions de jury, trame de réponse et un test (`fond:<id>`) ;
  - **Épreuve blanche de la semaine** (`blanc:<lundi>`) : 20 questions des 7 derniers jours, score par semaine ;
  - **Mon dossier** (Prépa > Mon dossier) : reportage (consigne de collecte du CFJ, 3 500 signes), autoportrait, lettre de motivation, projet professionnel ; brouillon conservé (`draftKey`) et contrôles automatiques (titre, angle en question, sources citées, faits plutôt qu'adjectifs, clichés) ;
  - **Tableau de bord** : actualité, culture générale, écriture, oral sur les 40 dernières réponses (`S.skills`, rempli par `onAnswer(ok, mode, question, clé)`), avec le point faible et l'action conseillée ;
  - questions sur le **pourquoi** : `DAILY_PROMPT.md` en demande un tiers au moins et au plus la moitié sur un chiffre ou une date ; `check-edition.js` le signale (les éditions du 28 au 30/11 en avaient 0 ou 1).
- v61 : **rubriques fixes** (Politique, Europe, Monde, Économie, Justice, Société, Médias, Culture, Sport, Climat, Sciences ; `rubrique()` dans `js/app.js`) : synonymes ramenés (« International » → Monde), le sport toujours en Sport (« OM-Auxerre » était dans Société, à cause de la règle de `auto_edition.py`), sommaire dans cet ordre. `check-edition.js` refuse toute autre rubrique ; `DAILY_PROMPT.md`, `auto_edition.py` et `edition_secours.py` alignés. Rubriques des éditions du 25 au 29/11 corrigées.
- v59 : le lien « archives » de l'Actu (`href="#archives"`) changeait l'adresse et renvoyait à l'accueil (GoatCounter comptait une page « /rchives ») ; une ancre n'est plus traitée comme une page. Statistiques plus fines (`pagePath` : rubrique + sous-page, sans dates) et événements `/event/debut/<type>` et `/event/fin/<type>` pour savoir quels entraînements servent.
- v58 : sommaire de l'Actu rangé par rubrique (replié) ; une leçon ouverte est dans l'adresse (`#/lesson/<clé>`), donc une actualisation la rouvre au lieu de renvoyer à l'accueil ; nombres acceptés en chiffres ou en lettres (`numify`) ; le test d'une info a au moins 3 questions différentes (fiches tirées du texte, question « quelle rédaction ») ; cartes de l'Actu allégées (estimation et résultat seulement carte dépliée, `content-visibility`).
- v57 (8 erreurs signalées par captures d'écran, via le dossier Drive « Scoop · captures à corriger » et la tâche planifiée `scoop-captures-drive`) :
  - fil vidéo : « France », « deux », « première »… ne prouvent plus un même sujet (un Short sur Miss France suivait le résumé sur la récession) ; une vidéo refusée par le lecteur YouTube (limite d'âge…) est sautée ;
  - cartes automatiques (`js/memoire.js`) : nombres décimaux lus en entier (« 5,8 millions » donnait « 7,5 ,8 millions ») ; une phrase à trous doit se comprendre seule (« Sa famille… a annoncé son décès …… » : de qui ?) ;
  - rattachement question → info pondéré par la rareté des mots, et un « ⚡ Flash » ne vise que ses infos (une question sur la BCE était classée dans les Rohingyas) ;
  - mode « Choix » : plus jamais de réponse à taper forcée ; on ne fait taper que les réponses courtes (4 mots au plus) ;
  - `order` chronologique sans dates dans les éléments (refusé par `check-edition.js`) ; reformulations qui gardent le type de réponse des choix.
- L'édition du 26/11 a été rédigée et relue à la main, puis complétée par la mise à jour de 11 h, relue elle aussi. Ses 28 questions ont 5 formulations chacune, et ses 13 infos ont un sujet.
- Architecture de publication sur 3 niveaux en place.

**Pistes ouvertes :**
- L'issue GitHub #1 (rôles inversés dans une ancienne édition faite par une IA gratuite) est corrigée sur le fond par les règles de `DAILY_PROMPT.md`. Elle reste à fermer.
- Surveiller la qualité des éditions de la routine principale. En cas d'erreur signalée par un élève, corriger l'édition **et** ajouter la règle qui l'aurait évitée dans `DAILY_PROMPT.md`.
- Les applis des stores restent en attente (payantes).
