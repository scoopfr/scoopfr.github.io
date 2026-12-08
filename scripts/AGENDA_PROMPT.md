# Scoop : mise à jour de l'agenda des villes (chaque matin)

Consigne de la tâche planifiée « Scoop : agenda des villes » (tous les matins, après l'édition de 7 h).
Le fichier mis à jour est `data/agenda.js`, affiché dans le Profil (« Cette semaine à… »). Réponds en français.

## 0. Faut-il travailler ?

1. `git checkout main && git pull --rebase` (le dépôt peut être cloné en HEAD détaché).
2. Date du jour à Paris : `TZ=Europe/Paris date +%F`.
3. Si `updated` dans `data/agenda.js` commence déjà par la date du jour, **arrête-toi** : « Agenda déjà à jour ».

## 1. Mettre à jour

- **Fenêtre glissante** : `from` = aujourd'hui, `to` = aujourd'hui + 7 jours.
- **Retire** les événements terminés (`fin`, ou `date` s'il n'y a pas de `fin`, avant aujourd'hui).
- **Revérifie** ceux qui restent : horaire, lieu, annulation, report.
- **Ajoute** ceux des 7 prochains jours, surtout ceux du nouveau jour J+7, et ceux qui manquent si l'agenda a pris du retard.
- **Villes** : celles de `villes` (Paris, Bordeaux, Lille, Lyon, Marseille, Toulouse). Pour chacune, cherche sur le web :
  - **manifestations et rassemblements** (appels des syndicats et des collectifs, agendas de manifestations, préfecture) ;
  - **grèves** qui touchent la ville (transports, écoles, hôpitaux…) ;
  - **institutions** : conseil municipal ou métropolitain, procès très suivis, visites officielles ;
  - **conférences et débats publics** ;
  - grands événements **culturels et sportifs**.
  Commence par les sources officielles (site de la ville, de la préfecture, de l'organisateur), puis la presse locale (Le Parisien, Sud Ouest, La Voix du Nord, Le Progrès, La Provence, La Dépêche, 20 Minutes…).
- **4 à 12 événements par ville et par semaine** : les plus utiles à un futur journaliste (ce qu'on pourrait couvrir), pas les sorties de loisir sans enjeu.

## 2. Règles non négociables

- **Chaque événement a au moins une source avec son URL**, vue dans un résultat de recherche ou une page réellement ouverte.
- **Jamais d'événement, d'horaire ou de lieu inventé ou deviné.** Si les sources divergent (horaire, lieu, parcours), garde l'événement et écris l'écart dans `note`. Si le lieu n'est pas encore connu, écris « lieu pas encore confirmé ».
- Ne touche qu'à `data/agenda.js` (et, le lundi, aux champs `jpo`, `jpoMissing` et `jpoUpdated` de `data/concours.js`).

## 3. Format

`{ id, date: 'AAAA-MM-JJ', fin?: 'AAAA-MM-JJ', heure?: 'HH:MM', titre, lieu, type, note?, sources: [{ name, url }] }`
- `id` stable d'un jour à l'autre : `<ville en 3 lettres>-<date>-<mot-clé>` (ex. `lyo-2026-12-10-greve-tcl`).
- `type` parmi : manifestation, greve, institution, conference, culture, sport, solidarite, autre.
- Un événement de plusieurs jours commencé avant aujourd'hui reste (avec `fin` ≥ aujourd'hui) : garde sa `date` de début.

## 3 bis. Le lundi seulement : portes ouvertes des écoles

Dans `data/concours.js`, `jpo` liste les portes ouvertes (sur place ou en ligne) des 16 écoles, et `jpoMissing` explique pourquoi une école n'en a pas.
- Cherche les dates publiées depuis la dernière vérification, surtout pour les écoles de `jpoMissing` et celles où le jour ou le format est encore « à confirmer ».
- Une date ne s'ajoute qu'avec une source (site de l'école, de son université, ou Onisep). `mode` : 'sur place', 'en ligne', 'hybride', ou '' si le format n'est pas dit. Ne devine jamais un format.
- Laisse les dates passées (l'app les masque). Mets `jpoUpdated` à la date du jour.
- `node scripts/check-jpo.js` doit afficher `OK`, puis commite aussi `data/concours.js` (message « Agenda et portes ouvertes du <date> »).

## 4. Publier

1. Mets `updated` à l'heure de ta mise à jour (`AAAA-MM-JJTHH:MM:00+01:00`), `from` et `to` à jour.
2. `node scripts/check-agenda.js` doit afficher `OK`. Sinon corrige, ne publie jamais un agenda en échec.
3. `git add data/agenda.js && git -c user.name=Scoop -c user.email=190466635+nicolaschaix34@users.noreply.github.com commit -m "Agenda des villes du <date>"`, puis `git pull --rebase` et `git push origin main`.
4. Réponds en une ou deux phrases : nombre d'événements par ville, et ce qui a été retiré ou ajouté.
