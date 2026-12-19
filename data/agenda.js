/* =========================================================
   Scoop — Agenda de la semaine, ville par ville (onglet Profil)
   Mis à jour CHAQUE MATIN par la routine (scripts/DAILY_PROMPT.md, « Agenda des villes ») :
   fenêtre glissante d'aujourd'hui à J+7, événements passés retirés, nouveaux ajoutés, horaires revérifiés.
   Règles : chaque événement a au moins une source avec son URL (organisateur, ville, préfecture, média local),
   jamais d'événement inventé ; quand les sources divergent (horaire, lieu), on le dit dans `note`.
   Format d'un événement :
     { id, date: 'AAAA-MM-JJ', fin?: 'AAAA-MM-JJ', heure?: 'HH:MM', titre, lieu, type, note?, sources: [{ name, url }] }
   type : manifestation | greve | institution | conference | culture | sport | solidarite | autre
   ========================================================= */
window.SCOOP_AGENDA = {
  "updated": "2026-12-19T08:49:00+01:00",
  "from": "2026-12-19",
  "to": "2026-12-26",
  "villes": [
    "Paris",
    "Bordeaux",
    "Lille",
    "Lyon",
    "Marseille",
    "Toulouse"
  ],
  "events": {
    "Bordeaux": [
      {
        "id": "bdx-2026-marche-noel",
        "date": "2026-11-30",
        "fin": "2026-12-24",
        "heure": "11:00",
        "titre": "Marché de Noël",
        "lieu": "Place des Quinconces (tous les jours, 11 h - 21 h, jusqu'au 27 décembre)",
        "type": "culture",
        "sources": [
          {
            "name": "Ville de Bordeaux",
            "url": "https://www.bordeaux.fr/agenda/marche-de-noel-de-bordeaux"
          }
        ]
      },
      {
        "id": "bdx-2026-12-19-quai-richelieu",
        "date": "2026-12-19",
        "heure": "14:30",
        "titre": "Rassemblement des gilets jaunes (« acte X »)",
        "lieu": "Quai Richelieu",
        "type": "manifestation",
        "note": "Point recensé sur la carte participative des gilets jaunes, que l'agenda Oazis ne vérifie pas. La préfète de la Gironde interdit toute manifestation dans un large périmètre du centre de Bordeaux samedi : confirmer avant de s'y rendre.",
        "sources": [
          {
            "name": "Oazis (agenda Bordeaux)",
            "url": "https://oazis.app/en/event/manifestation-samedi-19-decembre-2026-a-bordeaux-gilets-bordeaux-2026-12-19-2"
          }
        ]
      },
      {
        "id": "bdx-2026-12-19-victoire",
        "date": "2026-12-19",
        "heure": "20:00",
        "titre": "Rassemblement des gilets jaunes (« acte X »)",
        "lieu": "Place de la Victoire",
        "type": "manifestation",
        "note": "Point recensé sur la carte participative des gilets jaunes, que l'agenda Oazis ne vérifie pas. La préfète de la Gironde interdit toute manifestation dans un large périmètre du centre de Bordeaux samedi : confirmer avant de s'y rendre.",
        "sources": [
          {
            "name": "Oazis (agenda Bordeaux)",
            "url": "https://oazis.app/evenements/manifestation-samedi-19-decembre-2026-a-bordeaux-gilets-bordeaux"
          }
        ]
      },
      {
        "id": "bdx-2026-12-19-gilets-jaunes",
        "date": "2026-12-19",
        "titre": "Rassemblement des gilets jaunes",
        "lieu": "Port de Bordeaux (bassins à flot)",
        "type": "manifestation",
        "note": "Horaire non indiqué.",
        "sources": [
          {
            "name": "Oazis (agenda Bordeaux)",
            "url": "https://oazis.app/en/event/rassemblement-samedi-19-decembre-2026-a-bordeaux-gilets-bordeaux-2026-12-19"
          }
        ]
      },
      {
        "id": "bdx-2026-12-19-interdiction",
        "date": "2026-12-19",
        "fin": "2026-12-20",
        "titre": "Manifestations interdites dans un large périmètre du centre de Bordeaux, couvre-feu pour les mineurs non accompagnés",
        "lieu": "Centre de Bordeaux (périmètre précis non détaillé dans la presse)",
        "type": "institution",
        "note": "Arrêté de la préfète de la Gironde : le trajet syndical de la place de la Victoire aux allées de Tourny tombe sous l'interdiction. Couvre-feu pour les mineurs non accompagnés de 20 h à 6 h, de vendredi à dimanche. Interdiction des manifestations dans les centres-villes et près des zones commerciales jusqu'à dimanche.",
        "sources": [
          {
            "name": "Stéphane Larue (18 décembre)",
            "url": "https://stephanelarue.com/macron-reunit-un-conseil-de-defense-paris-lyon-et-bordeaux-interdisent-les-corteges/"
          }
        ]
      },
      {
        "id": "bdx-2026-12-20-tbm-gratuit",
        "date": "2026-12-20",
        "titre": "Transports en commun TBM gratuits pour le dernier dimanche avant Noël",
        "lieu": "Réseau TBM de Bordeaux Métropole (bus, tram, Bato, Flex')",
        "type": "autre",
        "note": "Gratuité les dimanches 13 et 20 décembre, vélos exclus.",
        "sources": [
          {
            "name": "Économie Matin",
            "url": "https://www.economiematin.fr/bordeaux-tbm-transports-gratuits-13-20-decembre-2026"
          },
          {
            "name": "Le Bonbon Bordeaux",
            "url": "https://lebonbon.fr/bordeaux/news/bordeaux-transports-commun-deviennent-gratuits-decembre-favoriser-acces-centre-ville-noel/"
          }
        ]
      }
    ],
    "Paris": [
      {
        "id": "par-2026-12-13-greve-ligne-l",
        "date": "2026-12-13",
        "fin": "2026-12-21",
        "titre": "Grève sur la ligne L du Transilien (Saint-Lazare)",
        "lieu": "Ligne L (gare Saint-Lazare et ouest de l'Île-de-France)",
        "type": "greve",
        "note": "Grève lancée le 13 décembre, prolongée jusqu'au lundi 21 décembre selon les syndicats ; aucune date de retour à la normale n'est fixée au-delà. Un train sur deux en moyenne vendredi 18 ; aucune prévision publiée jeudi soir pour samedi, dimanche et lundi (liste des trains maintenus vers 17 h la veille sur transilien.com). RER A réduit samedi entre Nanterre-Préfecture et Cergy-le-Haut ou Poissy. Motif : le passage de la ligne sous SNCF Voyageurs Cœur Ouest.",
        "sources": [
          {
            "name": "Stéphane Larue (17 décembre)",
            "url": "https://stephanelarue.com/greve-ligne-l-un-train-sur-deux-vendredi-larret-de-travail-court-jusqua-lundi/"
          },
          {
            "name": "Sortir à Paris (18 décembre)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/articles/360927-december-19-protest-in-paris-where-and-what-to-expect-this-saturday"
          },
          {
            "name": "DéplacementsPros (16 décembre)",
            "url": "https://www.deplacementspros.com/transport/ligne-l-rer-a-le-point-sur-les-perturbations-jusqu-a-la-fin-de-semaine"
          },
          {
            "name": "Stéphane Larue (16 décembre)",
            "url": "https://stephanelarue.com/greve-ligne-l-les-cheminots-la-prolongent-jusqua-vendredi-les-trajets-de-secours/"
          },
          {
            "name": "Sortir à Paris (15 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/articles/361174-greve-ligne-l-et-rer-a-quel-trafic-ce-mardi-15-et-mercredi-16-decembre"
          },
          {
            "name": "Économie Matin",
            "url": "https://www.economiematin.fr/transilien-ligne-l-greve-13-14-decembre-2026-horaires"
          }
        ]
      },
      {
        "id": "par-2026-12-17-greve-adp",
        "date": "2026-12-17",
        "fin": "2026-12-20",
        "titre": "Aéroports de Paris (Roissy et Orly) : le préavis CGT et FO du 17 au 20 décembre est retiré selon Sortir à Paris",
        "lieu": "Aéroports de Roissy-Charles-de-Gaulle et d'Orly",
        "type": "greve",
        "note": "Sortir à Paris (mis à jour le 18 décembre au soir) indique que le préavis de grève à Roissy et Orly a été retiré ; des titres d'articles plus anciens le disaient maintenu « jusqu'à dimanche » : vérifier avant de partir. Revendications initiales : +20 % sur l'indemnité de transport, prime carburant de 1 000 euros, recrutements. Les pilotes d'Air France avaient déjà levé leur préavis du 17 au 26 décembre.",
        "sources": [
          {
            "name": "Sortir à Paris (18 décembre)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/articles/360927-december-19-protest-in-paris-where-and-what-to-expect-this-saturday"
          },
          {
            "name": "Air Journal",
            "url": "https://www.air-journal.fr/2026-12-13-air-france-les-pilotes-levent-leur-preavis-de-greve-de-noel-mais-la-menace-persiste-chez-aeroports-de-paris-5280704.html"
          },
          {
            "name": "Ulysse",
            "url": "https://ulysse.com/news/une-greve-de-dix-jours-evitee-chez-air-france-mais-le-premier-week-end-des-vacances-reste-sous-tension"
          },
          {
            "name": "Économie Matin (levée du préavis d'Air France)",
            "url": "https://www.economiematin.fr/air-france-levee-preavis-pilotes-noel-12-decembre-2026"
          },
          {
            "name": "AirHelp (15 décembre)",
            "url": "https://www.airhelp.fr/actualites-vols/greve-du-personnel-aeroport-paris-cdg-orly-14122026/"
          }
        ]
      },
      {
        "id": "par-2026-12-19-interdictions",
        "date": "2026-12-19",
        "fin": "2026-12-20",
        "heure": "06:00",
        "titre": "Arrêté de la préfecture de police : rassemblements non déclarés interdits dans plusieurs secteurs de Paris (6 h - 22 h)",
        "lieu": "Plusieurs secteurs, dont les abords du Palais-Bourbon et des Invalides",
        "type": "institution",
        "note": "Arrêté pris jeudi 17 décembre, valable samedi 19 et dimanche 20 de 6 h à 22 h. Des appels à des rassemblements non déclarés circulent pour Bastille, Concorde, Alma et le quai d'Orsay. Le ministre de l'Intérieur maintient le dispositif dimanche en raison d'appels à rassemblement.",
        "sources": [
          {
            "name": "Sortir à Paris (18 décembre)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/articles/360927-december-19-protest-in-paris-where-and-what-to-expect-this-saturday"
          },
          {
            "name": "Public Sénat (17 décembre)",
            "url": "https://www.publicsenat.fr/actualites/societe/on-sera-intraitable-le-dispositif-policier-prevu-pour-les-mobilisations-du-19-decembre"
          }
        ]
      },
      {
        "id": "par-2026-12-19-mobilisation",
        "date": "2026-12-19",
        "titre": "Nouvelle journée de mobilisation des gilets jaunes, avec des organisations étudiantes et lycéennes (premier jour des vacances de Noël)",
        "lieu": "Rassemblement statique proposé par la préfecture cours de Vincennes (12e), entre la rue des Pyrénées et les boulevards Soult et Davout ; parcours République-Nation interdit",
        "type": "manifestation",
        "note": "Le tribunal administratif de Paris a rejeté vendredi 18 décembre le recours en référé des organisateurs (Unef, CGT Paris, lycéens, étudiants, coordination des gilets jaunes) : le défilé République-Nation, prévu à 14 h, reste interdit. Un recours devant le Conseil d'État est possible mais pourrait ne pas être jugé à temps. Rassemblement statique proposé cours de Vincennes, entre la rue des Pyrénées et les boulevards Soult et Davout (voies exclues) : horaire non confirmé par la préfecture. 21 stations et gares fermées samedi à la demande de la préfecture de police, dont 11 toute la journée (Hôtel de Ville, Cité, Invalides, Champs-Élysées - Clemenceau, Assemblée nationale…) et 9 à partir de 10 h (dont Châtelet et Les Halles) ; Nation, Porte de Vincennes et République restent ouvertes pour l'instant. 70 000 policiers et gendarmes en France, dispositif maintenu dimanche. Appellent : CGT Paris, Solidaires, UFSE-CGT, Unef, Interfac, Union étudiante, coordination lycéenne ; pas la CFDT ni FO. Vigilance jaune vent (tempête Diane). Participer à une manifestation interdite expose à une amende de 135 euros.",
        "sources": [
          {
            "name": "Sortir à Paris (18 décembre)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/articles/360927-december-19-protest-in-paris-where-and-what-to-expect-this-saturday"
          },
          {
            "name": "Public Sénat (17 décembre)",
            "url": "https://www.publicsenat.fr/actualites/societe/on-sera-intraitable-le-dispositif-policier-prevu-pour-les-mobilisations-du-19-decembre"
          },
          {
            "name": "Stéphane Larue (18 décembre)",
            "url": "https://stephanelarue.com/macron-reunit-un-conseil-de-defense-paris-lyon-et-bordeaux-interdisent-les-corteges/"
          },
          {
            "name": "Parlons politique (17 décembre)",
            "url": "https://www.parlons-politique.fr/actualite-nationale/manifestation-du-19-decembre-pourquoi-le-parcours-parisien-change-et-ce-que-cela-implique-pour-les-participants_33330/"
          },
          {
            "name": "BFMTV via Yahoo Actualités (17 décembre)",
            "url": "https://fr.news.yahoo.com/manifestation-19-d%C3%A9cembre-%C3%A0-paris-135855267.html"
          },
          {
            "name": "France 3 Paris Île-de-France",
            "url": "https://france3-regions.franceinfo.fr/paris-ile-de-france/paris/manifestations-du-19-decembre-la-prefecture-interdit-le-parcours-entre-republique-et-nation-un-rassemblement-statique-propose-3467927.html"
          },
          {
            "name": "CNews (17 décembre)",
            "url": "https://www.cnews.fr/france/2026-12-17/mobilisation-du-19-decembre-le-parcours-republique-nation-interdit-paris-un"
          },
          {
            "name": "Noovo (AFP)",
            "url": "https://www.noovo.info/nouvelles/international/article/colere-sociale-nombreux-appels-a-manifester-en-france-le-19-decembre/"
          },
          {
            "name": "ICI Paris",
            "url": "https://www.ici.fr/ile-de-france/paris-75/paris/mobilisation-du-19-decembre-a-paris-les-organisateurs-veulent-defiler-entre-la-place-de-la-republique-et-nation-6278720"
          }
        ]
      }
    ],
    "Lille": [
      {
        "id": "lil-2026-marche-noel",
        "date": "2026-11-18",
        "fin": "2026-12-24",
        "titre": "Marché de Noël",
        "lieu": "Place Rihour (jusqu'au 30 décembre, entrée libre)",
        "type": "culture",
        "note": "Centre-ville réservé aux piétons de 14 h à 20 h les 12 et 13 décembre, selon la Ville.",
        "sources": [
          {
            "name": "Festival en France",
            "url": "https://www.festivalenfrance.com/festival/marche-de-noel-de-lille"
          },
          {
            "name": "JDS Lille",
            "url": "https://www.jds.fr/lille/manifestations/marche-de-noel/marche-de-noel-de-lille-180131_A"
          }
        ]
      },
      {
        "id": "lil-2026-12-19-republique",
        "date": "2026-12-19",
        "heure": "13:30",
        "titre": "Rassemblement des gilets jaunes (« acte X »)",
        "lieu": "Place de la République",
        "type": "manifestation",
        "note": "13 h 30 selon la liste Oazis, « horaire à confirmer » sur la fiche de l'événement. Point recensé sur la carte participative des gilets jaunes, que l'agenda Oazis ne vérifie pas : confirmer avant de s'y rendre.",
        "sources": [
          {
            "name": "Oazis (fiche)",
            "url": "https://oazis.app/en/event/manifestation-samedi-19-decembre-2026-a-lille-gilets-jaunes-lille-2026-12-19-3"
          },
          {
            "name": "Oazis (agenda engagé Lille)",
            "url": "https://oazis.app/sorties/lille/engage"
          }
        ]
      },
      {
        "id": "lil-2026-12-19-handicap",
        "date": "2026-12-19",
        "heure": "14:00",
        "titre": "« Lille Handicap - Égalité et Dignité » (droits des personnes handicapées)",
        "lieu": "Palais des Beaux-Arts, salle Valmy",
        "type": "conference",
        "sources": [
          {
            "name": "Oazis (agenda engagé Lille)",
            "url": "https://oazis.app/sorties/lille/engage"
          }
        ]
      },
      {
        "id": "lil-2026-12-19-grand-place",
        "date": "2026-12-19",
        "titre": "Rassemblement des gilets jaunes",
        "lieu": "Grand-Place (place du Général-de-Gaulle)",
        "type": "manifestation",
        "note": "Horaire encore à confirmer. Point recensé sur la carte participative des gilets jaunes, que l'agenda Oazis ne vérifie pas : confirmer avant de s'y rendre.",
        "sources": [
          {
            "name": "Oazis (agenda Lille)",
            "url": "https://oazis.app/en/event/manifestation-samedi-19-decembre-2026-a-lille-gilets-jaunes-lille-2026-12-19-4"
          }
        ]
      }
    ],
    "Lyon": [
      {
        "id": "lyo-2026-12-09-greve-metropole",
        "date": "2026-12-09",
        "fin": "2026-12-24",
        "titre": "Préavis de grève à la Métropole de Lyon",
        "lieu": "Services de la Métropole (services touchés à confirmer)",
        "type": "greve",
        "note": "Préavis UFICT-CGT courant jusqu'au 31 décembre.",
        "sources": [
          {
            "name": "Lyon Évous",
            "url": "https://lyon.evous.fr/citoyen/manifestations-a-lyon-greves-et-rassemblements/"
          }
        ]
      },
      {
        "id": "lyo-2026-12-19-interdiction",
        "date": "2026-12-19",
        "heure": "05:00",
        "titre": "Arrêté préfectoral : manifestations et rassemblements revendicatifs interdits dans une partie de Lyon (5 h - 22 h)",
        "lieu": "Partie de Lyon définie par l'arrêté du préfet du Rhône (périmètre non détaillé dans la presse)",
        "type": "institution",
        "note": "Également interdits dans le Rhône : artifices, carburant en jerrican, port d'armes et d'équipements de protection. La CCI et la CMA ont mis en place une cellule de crise ; les commerçants sont invités à baisser le rideau.",
        "sources": [
          {
            "name": "Lyon Mag (17 décembre, mis à jour le 19)",
            "url": "https://www.lyonmag.com/article/155512/lyon-menaces-pillages-manifestations-interdites-dispositif-policier-massif-attend-ville-samedi"
          },
          {
            "name": "Stéphane Larue (18 décembre)",
            "url": "https://stephanelarue.com/macron-reunit-un-conseil-de-defense-paris-lyon-et-bordeaux-interdisent-les-corteges/"
          }
        ]
      },
      {
        "id": "lyo-2026-12-19-blocage-autoroute",
        "date": "2026-12-19",
        "heure": "09:00",
        "titre": "Blocage de l'autoroute annoncé dans le cadre de la mobilisation du 19 décembre",
        "lieu": "Autoroute non précisée (lieu pas encore confirmé)",
        "type": "manifestation",
        "sources": [
          {
            "name": "Sud Radio (14 décembre)",
            "url": "https://www.sudradio.fr/sud-radio/mobilisations-du-samedi-19-decembre-une-journee-de-tenebres-avant-noel"
          }
        ]
      },
      {
        "id": "lyo-2026-12-19-noel-du-peuple",
        "date": "2026-12-19",
        "heure": "14:00",
        "titre": "Rassemblement « Noël du peuple » (appel national à manifester et à bloquer les centres commerciaux)",
        "lieu": "Place Bellecour",
        "type": "manifestation",
        "note": "Le préfet du Rhône a pris un arrêté interdisant toute manifestation, tout cortège ou rassemblement revendicatif sur la voie publique dans une partie de Lyon samedi, de 5 h à 22 h (périmètre exact non détaillé dans la presse ; vérifier si la place Bellecour en fait partie). Les services de l'État attendent jusqu'à 15 000 personnes ; plusieurs centaines de policiers et gendarmes mobilisés ; restrictions possibles dans les transports. Selon Lyon Mag (15 décembre), la tenue du rassemblement et son horaire restaient à confirmer.",
        "sources": [
          {
            "name": "Lyon Mag",
            "url": "https://www.lyonmag.com/article/155462/noel-du-peuple-de-nouveaux-appels-a-manifester-a-lyon-pour-le-19-decembre-dernier-samedi-avant-les-fetes"
          },
          {
            "name": "Lyon Mag (17 décembre)",
            "url": "https://www.lyonmag.com/article/155512/lyon-menaces-pillages-manifestations-interdites-dispositif-policier-massif-attend-ville-samedi"
          },
          {
            "name": "Stéphane Larue (18 décembre)",
            "url": "https://stephanelarue.com/macron-reunit-un-conseil-de-defense-paris-lyon-et-bordeaux-interdisent-les-corteges/"
          }
        ]
      },
      {
        "id": "lyo-2026-12-19-gilets-jaunes",
        "date": "2026-12-19",
        "titre": "Rassemblement des gilets jaunes",
        "lieu": "Rond-point au croisement de la Grande Rue de la Guillotière et de la rue du Docteur-Crestin",
        "type": "manifestation",
        "note": "Horaire non indiqué.",
        "sources": [
          {
            "name": "Oazis (agenda Lyon)",
            "url": "https://oazis.app/es/evento/rassemblement-samedi-19-decembre-2026-a-lyon-gilets-jaunes"
          }
        ]
      }
    ],
    "Marseille": [
      {
        "id": "mrs-2026-foire-santons",
        "date": "2026-11-14",
        "fin": "2026-12-24",
        "titre": "Foire aux santons",
        "lieu": "Quai du Port, Vieux-Port (jusqu'au 3 janvier, entrée libre)",
        "type": "culture",
        "sources": [
          {
            "name": "My Provence",
            "url": "https://www.myprovence.fr/agenda/marche-de-noel/marseille/le-noel-marseillais"
          },
          {
            "name": "Fréquence Sud",
            "url": "https://www.frequence-sud.fr/art-24100-les_festivites_de_noel_a_marseille_marseille"
          }
        ]
      },
      {
        "id": "mrs-2026-marche-noel",
        "date": "2026-11-28",
        "fin": "2026-12-24",
        "titre": "Marché de Noël",
        "lieu": "Quai de la Fraternité, Vieux-Port (jusqu'au 3 janvier, entrée libre)",
        "type": "culture",
        "sources": [
          {
            "name": "Médiaterranée",
            "url": "https://www.mediaterranee.com/2862026-marseille-installe-son-marche-de-noel-gratuit-sur-le-vieux-port.html"
          },
          {
            "name": "Fréquence Sud",
            "url": "https://www.frequence-sud.fr/art-24100-les_festivites_de_noel_a_marseille_marseille"
          }
        ]
      },
      {
        "id": "mrs-2026-12-19-vieux-port",
        "date": "2026-12-19",
        "heure": "05:30",
        "titre": "Blocage annoncé par les gilets jaunes",
        "lieu": "Vieux-Port",
        "type": "manifestation",
        "note": "Point recensé sur la carte participative des gilets jaunes, que l'agenda Oazis ne vérifie pas : confirmer avant de s'y rendre.",
        "sources": [
          {
            "name": "Oazis (agenda engagé Marseille)",
            "url": "https://oazis.app/sorties/marseille/engage"
          }
        ]
      },
      {
        "id": "mrs-2026-12-19-prado",
        "date": "2026-12-19",
        "heure": "08:00",
        "titre": "Manifestation des gilets jaunes (journée du 19 décembre)",
        "lieu": "Avenue du Prado",
        "type": "manifestation",
        "note": "Sud Radio annonce la manifestation sans horaire ; 8 h selon la liste Oazis.",
        "sources": [
          {
            "name": "Sud Radio (14 décembre)",
            "url": "https://www.sudradio.fr/sud-radio/mobilisations-du-samedi-19-decembre-une-journee-de-tenebres-avant-noel"
          },
          {
            "name": "Oazis (agenda engagé Marseille)",
            "url": "https://oazis.app/sorties/marseille/engage"
          }
        ]
      },
      {
        "id": "mrs-2026-12-19-rassemblements-14h",
        "date": "2026-12-19",
        "heure": "14:00",
        "titre": "Rassemblements de la coordination des gilets jaunes (« quatre rassemblements » annoncés à 14 h)",
        "lieu": "Vieux-Port, Réformés, place Jean-Jaurès, la Plaine, place Castellane",
        "type": "manifestation",
        "note": "Made in Marseille annonce quatre rassemblements à 14 h mais cite cinq lieux. FO et la CFDT ne participeraient pas ; la CGT ne s'était pas prononcée le 17 décembre. Aucune interdiction préfectorale signalée ; restrictions de circulation à préciser. Réseau RTM à 2 euros en illimité samedi 19 et dimanche 20.",
        "sources": [
          {
            "name": "Made in Marseille (17 décembre)",
            "url": "https://madeinmarseille.net/actualite/216685-manifestations-et-blocages-a-marseille-a-quoi-sattendre-ce-samedi-19-decembre/"
          },
          {
            "name": "Stéphane Larue (18 décembre)",
            "url": "https://stephanelarue.com/macron-reunit-un-conseil-de-defense-paris-lyon-et-bordeaux-interdisent-les-corteges/"
          }
        ]
      },
      {
        "id": "mrs-2026-12-20-palestine",
        "date": "2026-12-20",
        "heure": "14:00",
        "titre": "Rassemblement de soutien à la Palestine",
        "lieu": "Porte d'Aix",
        "type": "manifestation",
        "sources": [
          {
            "name": "Oazis (agenda engagé Marseille)",
            "url": "https://oazis.app/sorties/marseille/engage"
          }
        ]
      },
      {
        "id": "mrs-2026-12-20-porte-aix",
        "date": "2026-12-20",
        "titre": "Rassemblement des gilets jaunes",
        "lieu": "Porte d'Aix",
        "type": "manifestation",
        "note": "Horaire à confirmer. Point recensé sur la carte participative des gilets jaunes, que l'agenda Oazis ne vérifie pas : confirmer avant de s'y rendre.",
        "sources": [
          {
            "name": "Oazis (agenda Marseille)",
            "url": "https://oazis.app/en/event/manifestation-dimanche-20-decembre-2026-a-marseille-gilets"
          }
        ]
      }
    ],
    "Toulouse": [
      {
        "id": "tls-2026-marche-noel",
        "date": "2026-11-26",
        "fin": "2026-12-24",
        "titre": "Marché de Noël",
        "lieu": "Place du Capitole, square Charles-de-Gaulle, allées Jean-Jaurès (jusqu'au 27 décembre)",
        "type": "culture",
        "sources": [
          {
            "name": "Le Bonbon Toulouse",
            "url": "https://lebonbon.fr/toulouse/news/dates-marche-noel-toulouse-2026/"
          },
          {
            "name": "Toulouse Métropole",
            "url": "https://metropole.toulouse.fr/actualites/les-marches-et-villages-de-noel-toulouse"
          }
        ]
      },
      {
        "id": "tls-2026-12-19-cortege-antiraciste",
        "date": "2026-12-19",
        "heure": "14:00",
        "titre": "« Acte VIII » : cortège antiraciste",
        "lieu": "Lieu pas encore confirmé",
        "type": "manifestation",
        "sources": [
          {
            "name": "Oazis (agenda Toulouse)",
            "url": "https://oazis.app/en/event/toulouse-acte-viii-cortege-antiraciste"
          }
        ]
      },
      {
        "id": "tls-2026-12-19-parades-noel",
        "date": "2026-12-19",
        "heure": "18:00",
        "titre": "Parades des vacances de Noël : quatre déambulations gratuites dans le centre-ville",
        "lieu": "Départs place de l'Estrapade, place Arnaud-Bernard, parvis du Castelet et place de la Charte-des-libertés-communales",
        "type": "culture",
        "note": "De 18 h à 19 h 45 selon les parcours ; arrivées place Saint-Sernin, rue d'Alsace-Lorraine, place Saint-Étienne.",
        "sources": [
          {
            "name": "Toulouse Métropole (agenda)",
            "url": "https://metropole.toulouse.fr/agenda/parades-des-vacances-de-noel"
          },
          {
            "name": "Le Bonbon Toulouse",
            "url": "https://www.lebonbon.fr/toulouse/good-news/quatre-grandes-parades-lumineuses-gratuites-vont-traverser-toulouse-ce-samedi/"
          }
        ]
      },
      {
        "id": "tls-2026-12-19-jean-jaures",
        "date": "2026-12-19",
        "titre": "Manifestation des gilets jaunes (journée du 19 décembre)",
        "lieu": "Métro Jean-Jaurès",
        "type": "manifestation",
        "note": "Horaire non indiqué. Point recensé sur la carte participative des gilets jaunes, que l'agenda Oazis ne vérifie pas : confirmer avant de s'y rendre.",
        "sources": [
          {
            "name": "Oazis (agenda Toulouse)",
            "url": "https://oazis.app/en/event/manifestation-samedi-19-decembre-2026-a-toulouse-gilets"
          }
        ]
      },
      {
        "id": "tls-2026-12-19-matabiau",
        "date": "2026-12-19",
        "titre": "Rassemblement des gilets jaunes",
        "lieu": "Gare Toulouse-Matabiau",
        "type": "manifestation",
        "note": "Horaire non indiqué. Point recensé sur la carte participative des gilets jaunes, que l'agenda Oazis ne vérifie pas : confirmer avant de s'y rendre.",
        "sources": [
          {
            "name": "Oazis (agenda Toulouse)",
            "url": "https://oazis.app/en/event/rassemblement-samedi-19-decembre-2026-a-toulouse-gilets-toulouse"
          }
        ]
      }
    ]
  }
};
