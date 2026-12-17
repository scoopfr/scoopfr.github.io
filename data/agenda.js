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
  "updated": "2026-12-17T09:00:00+01:00",
  "from": "2026-12-17",
  "to": "2026-12-24",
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
        "id": "bdx-2026-12-17-ia-meriadeck",
        "date": "2026-12-17",
        "heure": "14:00",
        "titre": "Discussion « Les Illectroniques anonymes » sur l'intelligence artificielle",
        "lieu": "Bibliothèque Mériadeck",
        "type": "conference",
        "sources": [
          {
            "name": "Oazis (agenda Bordeaux)",
            "url": "https://oazis.app/en/whats-on/bordeaux/december-2026"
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
        "note": "Point recensé sur la carte participative des gilets jaunes, que l'agenda Oazis ne vérifie pas : confirmer avant de s'y rendre.",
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
        "note": "Point recensé sur la carte participative des gilets jaunes, que l'agenda Oazis ne vérifie pas : confirmer avant de s'y rendre.",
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
        "fin": "2026-12-18",
        "titre": "Grève sur la ligne L du Transilien (Saint-Lazare)",
        "lieu": "Ligne L (gare Saint-Lazare et ouest de l'Île-de-France)",
        "type": "greve",
        "note": "Grève lancée le 13 décembre, reconduite jusqu'au vendredi 18 décembre au soir selon un délégué SUD-Rail cité par l'AFP ; préavis reconductible, la suite se décidera à la veille des vacances. Trafic du RER A réduit sur les branches de Cergy et Poissy (situation au 15 décembre).",
        "sources": [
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
        "id": "par-2026-12-15-conseil-paris",
        "date": "2026-12-15",
        "fin": "2026-12-18",
        "heure": "09:00",
        "titre": "Conseil de Paris, séance de décembre (en partie consacrée au budget 2027)",
        "lieu": "Hôtel de Ville (accueil du public au 5, rue de Lobau)",
        "type": "institution",
        "note": "La Ville indique que la séance de décembre est en partie réservée au budget de l'année suivante.",
        "sources": [
          {
            "name": "Ville de Paris",
            "url": "https://www.paris.fr/pages/seances-du-conseil-de-paris-184"
          }
        ]
      },
      {
        "id": "par-2026-12-17-greve-adp",
        "date": "2026-12-17",
        "fin": "2026-12-20",
        "titre": "Mobilisation CGT et FO à Aéroports de Paris (Roissy et Orly)",
        "lieu": "Aéroports de Roissy-Charles-de-Gaulle et d'Orly",
        "type": "greve",
        "note": "Préavis CGT et FO pour tous les salariés du groupe, du jeudi 17 décembre 5 h au dimanche 20 décembre minuit. Revendications : +20 % sur l'indemnité de transport, prime carburant de 1 000 euros, recrutements. Selon Air Journal (13 décembre), aucune annulation de vol annoncée ; les précédentes actions ont surtout allongé les files d'attente. Les pilotes d'Air France (SPAF, SNPL) ont levé leur préavis du 17 au 26 décembre ; Économie Matin indique que les syndicats d'hôtesses et stewards l'ont levé aussi, ce qu'Air Journal ne confirmait pas encore. AirHelp (mis à jour le 15 décembre) confirme que la CGT et FO maintiennent leur préavis ; contrôleurs aériens et personnel navigant ne sont pas concernés.",
        "sources": [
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
        "id": "par-2026-12-18-migrants",
        "date": "2026-12-18",
        "titre": "Journée internationale des migrants : la CGT appelle à manifester pour les titres de séjour",
        "lieu": "Lieu pas encore confirmé",
        "type": "manifestation",
        "note": "Appel national ; lieux et horaires non précisés.",
        "sources": [
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
          }
        ]
      },
      {
        "id": "par-2026-12-19-mobilisation",
        "date": "2026-12-19",
        "titre": "Nouvelle journée de mobilisation des gilets jaunes, avec des organisations étudiantes et lycéennes (premier jour des vacances de Noël)",
        "lieu": "Lieu pas encore confirmé (rassemblements et blocages annoncés à Paris et en Île-de-France)",
        "type": "manifestation",
        "note": "Appels nés surtout sur les réseaux sociaux ; la coordination des gilets jaunes annonce un « acte X » (« Noël pour tous et toutes »), dans les centres-villes et sur les ronds-points ; l'Union syndicale Solidaires s'y associe, les grandes confédérations n'appellent pas à la grève générale. Plus de 1 100 actions annoncées en France (blocages de dépôts pétroliers, ports, péages). Parcours et horaires parisiens pas encore annoncés. Selon Sud Radio (14 décembre), une trentaine de points de rendez-vous sont listés à Paris, avec des blocages annoncés dès 6 h 30 dans le Quartier latin et à la Bastille ; parcours autorisés et fermetures de stations de métro pas encore connus. L'interdiction des rassemblements devant 16 lycées parisiens (14-18 décembre) a été suspendue par la justice selon le fil de Sud Radio du 15 décembre. Selon ICI (France Bleu), les organisateurs veulent défiler entre la place de la République et Nation ; Sortir à Paris (mis à jour le 16 décembre) indique qu'aucun parcours officiel n'est encore connu, que rien n'indique que les rassemblements soient déclarés (arrêtés de la préfecture de police attendus) et qu'aucune fermeture de station n'est annoncée. L'UFSE-CGT (agents de l'État) a rejoint l'appel le 15 décembre ; la CFDT et FO ne participent pas.",
        "sources": [
          {
            "name": "Sortir à Paris",
            "url": "https://www.sortiraparis.com/en/news/in-paris/articles/360927-december-19-protest-yellow-vests-and-high-school-students-mobilize-again"
          },
          {
            "name": "Noovo (AFP)",
            "url": "https://www.noovo.info/nouvelles/international/article/colere-sociale-nombreux-appels-a-manifester-en-france-le-19-decembre/"
          },
          {
            "name": "Sud Radio",
            "url": "https://www.sudradio.fr/sud-radio/manifestations-du-19-decembre-les-autorites-redoutent-un-regain-de-violence"
          },
          {
            "name": "Sud Radio (14 décembre)",
            "url": "https://www.sudradio.fr/sud-radio/mobilisations-du-samedi-19-decembre-une-journee-de-tenebres-avant-noel"
          },
          {
            "name": "ICI Paris",
            "url": "https://www.ici.fr/ile-de-france/paris-75/paris/mobilisation-du-19-decembre-a-paris-les-organisateurs-veulent-defiler-entre-la-place-de-la-republique-et-nation-6278720"
          },
          {
            "name": "Sortir à Paris (16 décembre)",
            "url": "https://sortiraparis.com/actualites/a-paris/articles/360927-manifestation-du-19-decembre-a-quoi-s-attendre-a-paris"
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
        "id": "lyo-2026-12-18-femmes-en-noir",
        "date": "2026-12-18",
        "heure": "17:00",
        "titre": "Veille silencieuse des Femmes en noir (Palestine)",
        "lieu": "Perron de l'Hôtel de Ville, place des Terreaux",
        "type": "manifestation",
        "sources": [
          {
            "name": "Collectif 69 Palestine (agenda de décembre)",
            "url": "https://collectif69palestine.fr/2026/11/agenda-decembre-2026/"
          }
        ]
      },
      {
        "id": "lyo-2026-12-18-migrants",
        "date": "2026-12-18",
        "heure": "18:00",
        "titre": "Manifestation pour le droit des étrangers (journée internationale des migrants)",
        "lieu": "Place Bellecour",
        "type": "manifestation",
        "note": "Appel du collectif Réfugiés migrants 69.",
        "sources": [
          {
            "name": "Collectif 69 Palestine (agenda de décembre)",
            "url": "https://collectif69palestine.fr/2026/11/agenda-decembre-2026/"
          },
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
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
        "note": "Selon Lyon Mag (15 décembre, mis à jour le 17), la tenue du rassemblement et son horaire « restent toutefois à confirmer » ; il n'est pas exclu qu'aucune déclaration ne soit déposée en préfecture.",
        "sources": [
          {
            "name": "Lyon Mag",
            "url": "https://www.lyonmag.com/article/155462/noel-du-peuple-de-nouveaux-appels-a-manifester-a-lyon-pour-le-19-decembre-dernier-samedi-avant-les-fetes"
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
        "id": "mrs-2026-proces-rue-aubagne",
        "date": "2026-11-02",
        "fin": "2026-12-19",
        "titre": "Procès en appel des effondrements de la rue d'Aubagne : réquisitoire puis plaidoiries de la défense",
        "lieu": "Tribunal de Marseille",
        "type": "institution",
        "note": "Le 11 décembre, l'avocat général a requis notamment deux ans ferme contre l'ex-adjoint Julien Ruas et trois ans ferme contre Xavier Cachard ; plaidoiries de la défense cette semaine, fin des débats prévue le 19 décembre, puis la cour fixera la date de sa décision. Stéphane Larue situe le procès devant la cour d'appel d'Aix-en-Provence.",
        "sources": [
          {
            "name": "Boursorama (AFP)",
            "url": "https://www.boursorama.com/immobilier/actualites/marseille-l-heure-du-requisitoire-au-proces-des-effondrements-de-la-rue-d-aubagne-b911f376336fc501f507d98ffe57d070"
          },
          {
            "name": "Maritima",
            "url": "https://maritima.fr/actualites/justice/marseille/9588/effondrements-de-la-rue-daubagne-a-marseille-proces-en-appel-du-2-novembre-au-19-decembre-2026"
          },
          {
            "name": "Stéphane Larue (11 décembre)",
            "url": "https://stephanelarue.com/rue-daubagne-le-parquet-general-reclame-deux-ans-ferme-contre-lex-adjoint-julien-ruas/"
          }
        ]
      },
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
        "id": "mrs-2026-12-16-greve-rtm",
        "date": "2026-12-16",
        "fin": "2026-12-17",
        "titre": "RTM : l'appel à la grève des 16 et 17 décembre est reporté, le préavis reste déposé",
        "lieu": "Réseau de la RTM (métro, tram, bus)",
        "type": "greve",
        "note": "L'intersyndicale (CGT, CFDT, CFE-CGC, FO) a reporté son appel le 9 décembre après des négociations sur la situation financière de la RTM ; selon FO, « le préavis de grève reste pour l'heure maintenu ». L'agenda Ma vigilance mentionne encore la grève des 16 et 17 décembre : vérifier la veille.",
        "sources": [
          {
            "name": "Marsactu (report de l'appel)",
            "url": "https://marsactu.fr/bref/pas-de-greve-a-la-rtm-les-16-et-17-decembre-prochains/"
          },
          {
            "name": "Marsactu (appel initial)",
            "url": "https://marsactu.fr/bref/une-intersyndicale-de-la-rtm-lance-un-appel-a-la-greve-le-16-et-17-decembre/"
          },
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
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
        "id": "tls-2026-12-18-farandole-lucioles",
        "date": "2026-12-18",
        "heure": "16:30",
        "titre": "Farandole des lucioles (fête de quartier gratuite)",
        "lieu": "Jardin Serveyrolles, 12 rue Charles-Garnier",
        "type": "culture",
        "sources": [
          {
            "name": "Toulouse Métropole (agenda)",
            "url": "https://metropole.toulouse.fr/agenda/farandole-des-lucioles-1"
          }
        ]
      },
      {
        "id": "tls-2026-12-18-concert-noel-saint-sernin",
        "date": "2026-12-18",
        "heure": "20:00",
        "titre": "Concert de Noël de la Maîtrise de Toulouse",
        "lieu": "Basilique Saint-Sernin, 7 place Saint-Sernin",
        "type": "culture",
        "note": "Entrée gratuite sur réservation, complet selon l'agenda de la Métropole.",
        "sources": [
          {
            "name": "Toulouse Métropole (agenda)",
            "url": "https://metropole.toulouse.fr/agenda/concert-de-noel"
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
