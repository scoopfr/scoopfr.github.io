# Scoop : sujet du QCM blanc de la semaine (chaque lundi)

Consigne de la tâche planifiée « Scoop : QCM blanc de la semaine ». Tu écris `data/qcm-semaine.js` : un sujet de QCM
commun à tous les élèves, comme le QCM d'actualité des concours des écoles de journalisme, sur l'actu de la semaine écoulée.
L'app le propose dans S'entraîner › Cours et fiches › QCM blanc (« 📅 Sujet de la semaine »). Réponds en français.

## 0. Faut-il travailler ?

1. `git checkout main && git pull --rebase`.
2. Date du jour à Paris : `TZ=Europe/Paris date +%F`. `semaine` = le lundi de la semaine en cours (aujourd'hui si on est lundi).
   `du` = le lundi précédent, `au` = le dimanche d'hier (semaine écoulée, 7 jours).
3. Si `data/qcm-semaine.js` existe et que son `semaine` vaut déjà ce lundi, **arrête-toi** : « Sujet déjà publié ».

## 1. La matière : les éditions de la semaine, rien d'autre

- Lis les éditions `data/days/<date>.js` de `du` à `au` (celles qui existent) : `stories` (titre, texte, `why`, `sources`), `memo`, `word`, `glossary`.
- **Aucune invention, aucun fait de mémoire** : chaque question et sa bonne réponse se vérifient dans le texte d'une édition de la semaine.
  Tes connaissances ne servent qu'à écrire de bons **distracteurs** (mauvaises réponses plausibles), jamais la bonne réponse.

## 2. Le sujet

- **40 questions**, `duree: 30` (minutes).
- **Environ 30 questions d'actu** (`dom: 'actu'`) : faits précis de la semaine. Qui ? Quoi ? Où ? Combien ? Quelle institution ? Quel pays ? Quelle décision ?
  Équilibre les rubriques comme un vrai QCM : politique française, international (au moins 8), Europe, économie, sciences et climat, **médias (au moins 3)**, société, culture et sport.
  Couvre **tous les jours** de la semaine et **au plus 3 questions par sujet**.
- **Environ 10 questions de contexte** : la notion, l'institution ou le repère historique qui éclaire une info de la semaine
  (ex. « Que permet l'article 49.3 ? »). `dom: 'fond'` pour institutions, droit, médias, langue ; `dom: 'culture'` pour histoire, géographie, arts, sciences.
  La réponse doit figurer dans un `why`, un `word`, un `glossary` ou un texte des éditions de la semaine.
- Écris comme le QCM d'un concours : une question **autonome** (compréhensible sans le brief : nomme les personnes, les pays, les dates),
  neutre, sans piège de formulation ni double négation. **Pas** de « quelle rédaction a publié ce titre ? », **pas** de vrai/faux,
  **pas** de « toutes les réponses » ni « aucune des réponses » (les choix sont mélangés par l'app).
- **4 choix**, une seule réponse exacte. Les 3 distracteurs sont de **même nature** que la bonne réponse (4 noms de ministres, 4 pays voisins, 4 chiffres du même ordre…),
  plausibles mais **sans ambiguïté** faux. Ne déforme jamais qui a dit ou fait quoi.
- `x` : 1 ou 2 phrases qui expliquent la bonne réponse et redonnent le contexte (ce que l'élève doit retenir).

## 3. Format

```js
/* Scoop — QCM blanc de la semaine (écrit par la routine du lundi, consigne scripts/QCM_HEBDO_PROMPT.md) */
window.SCOOP_QCM_SEMAINE = {
  semaine: 'AAAA-MM-JJ', du: 'AAAA-MM-JJ', au: 'AAAA-MM-JJ', updated: 'AAAA-MM-JJTHH:MM:00+01:00', duree: 30,
  questions: [
    { dom: 'actu', date: 'AAAA-MM-JJ', q: '…?', c: ['bonne réponse', 'distracteur', 'distracteur', 'distracteur'], a: 0, x: '…',
      sources: [{ name: 'Le Monde', url: 'https://…' }, { name: 'franceinfo', url: 'https://…' }] },
    { dom: 'fond', q: '…?', c: [ … ], a: 0, x: '…', sources: [ … ] }
  ]
};
```
- `date` (obligatoire pour `actu`) : la date de l'édition où se trouve le fait.
- `sources` : recopie celles de l'info de l'édition (au moins 2 rédactions différentes pour une question d'actu, avec leurs URL).
- `a` : index de la bonne réponse. Tu peux toujours mettre la bonne réponse en premier (`a: 0`) : l'app mélange les choix.

## 4. Vérifier et publier

1. `node scripts/check-qcm.js` doit afficher `OK`. Sinon corrige, ne publie jamais un sujet en échec.
2. Relis chaque question une dernière fois en face de l'édition : la bonne réponse est-elle **exactement** celle du texte ? Un distracteur pourrait-il être juste aussi ? Corrige ou remplace la question.
3. `git add data/qcm-semaine.js && git -c user.name=Scoop -c user.email=190466635+nicolaschaix34@users.noreply.github.com commit -m "QCM blanc de la semaine du <semaine>"`, puis `git pull --rebase` et `git push origin main`.
4. Réponds en une ou deux phrases : nombre de questions, répartition par domaine, semaine couverte.
