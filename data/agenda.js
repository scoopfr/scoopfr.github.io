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
  "updated": "2026-12-11T08:50:00+01:00",
  "from": "2026-12-11",
  "to": "2026-12-18",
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
        "fin": "2026-12-18",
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
        "id": "bdx-2026-12-11-mccandless",
        "date": "2026-12-11",
        "heure": "18:00",
        "titre": "Conférence de David McCandless (Information is Beautiful), semaine des droits numériques de Bordeaux Métropole",
        "lieu": "Le Garage Moderne",
        "type": "conference",
        "note": "Semaine de rencontres et de débats sur les droits numériques du 7 au 12 décembre.",
        "sources": [
          {
            "name": "French Tech Bordeaux",
            "url": "https://www.frenchtechbordeaux.com/nos-actualites/droits-numeriques-bordeaux-metropole-organise-une-semaine-de-rencontres-et-de-debats-du-7-au-12-decembre-2026"
          }
        ]
      },
      {
        "id": "bdx-2026-12-14-conseil-municipal",
        "date": "2026-12-14",
        "heure": "10:00",
        "titre": "Conseil municipal de Bordeaux (dernière séance de l'année)",
        "lieu": "Hôtel de ville, place Pey-Berland",
        "type": "institution",
        "note": "Séance retransmise en direct sur le site de la Ville à partir de 10 h.",
        "sources": [
          {
            "name": "Ville de Bordeaux (agenda)",
            "url": "https://www.bordeaux.fr/agenda/conseil-municipal"
          },
          {
            "name": "Ville de Bordeaux (séances)",
            "url": "https://www.bordeaux.fr/les-seances-du-conseil-municipal"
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
      }
    ],
    "Paris": [
      {
        "id": "par-2026-12-12-cnews",
        "date": "2026-12-12",
        "heure": "14:00",
        "titre": "Marche nationale « Débranchons CNews »",
        "lieu": "Esplanade des Invalides (parcours pas encore publié)",
        "type": "manifestation",
        "note": "Près de 80 organisations (Attac, NousToutes, SNJ-CGT…) demandent à l'Arcom de retirer son canal TNT à CNews.",
        "sources": [
          {
            "name": "Désarmer Bolloré (organisateurs)",
            "url": "https://desarmerbollore.net/news/cnews-cmort/appel-a-manifester-contre-cnews-le-12-12"
          },
          {
            "name": "Politis",
            "url": "https://www.politis.fr/articles/2026/11/12-decembre-une-marche-nationale-contre-cnews/"
          },
          {
            "name": "Paris Évous",
            "url": "https://paris.evous.fr/citoyen/manifestations/"
          },
          {
            "name": "Actu Alt Plus",
            "url": "https://www.actu-alt-plus.com/idees-solutions/itineraire-manif-paris-ou-trouver-parcours/45971/"
          },
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
          }
        ]
      },
      {
        "id": "par-2026-12-12-psg-pfc",
        "date": "2026-12-12",
        "heure": "17:15",
        "titre": "Ligue 1 : PSG - Paris FC (14e journée), le derby parisien",
        "lieu": "Parc des Princes",
        "type": "sport",
        "sources": [
          {
            "name": "Ligue de football professionnel",
            "url": "https://ligue1.com/fr/articles/l1_article_5979-programmation-tv-de-la-j13-a-la-j18"
          }
        ]
      },
      {
        "id": "par-2026-12-13-greve-ligne-l",
        "date": "2026-12-13",
        "titre": "Appel à la grève des cheminots sur la ligne L du Transilien",
        "lieu": "Ligne L (Saint-Lazare, Versailles, Cergy)",
        "type": "greve",
        "note": "Horaires et ampleur des perturbations non précisés.",
        "sources": [
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
          }
        ]
      },
      {
        "id": "par-2026-12-14-iboda-aphp",
        "date": "2026-12-14",
        "titre": "Action unitaire des infirmiers de bloc opératoire de l'AP-HP",
        "lieu": "Lieu pas encore confirmé",
        "type": "manifestation",
        "sources": [
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
          }
        ]
      },
      {
        "id": "par-2026-12-15-greve-dasco",
        "date": "2026-12-15",
        "titre": "Grève des agents de la DASCO (affaires scolaires) le jour de l'ouverture du Conseil de Paris",
        "lieu": "Lieu pas encore confirmé",
        "type": "greve",
        "note": "Appel du SUPAP-FSU, selon Ma vigilance.",
        "sources": [
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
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
        "id": "par-2026-12-15-logement",
        "date": "2026-12-15",
        "heure": "18:00",
        "titre": "Mobilisation du Collectif des associations pour le logement",
        "lieu": "Au bord du canal Saint-Martin",
        "type": "solidarite",
        "sources": [
          {
            "name": "Collectif des associations pour le logement",
            "url": "https://www.collectif-associations-logement.org/2026/11/27/kit-de-mobilisation-15-decembre-2026/"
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
        "note": "Revendications : hausse de l'indemnité de transport domicile-travail et recrutements sur les postes vacants. Horaires et terminaux touchés non précisés.",
        "sources": [
          {
            "name": "Économie Matin",
            "url": "https://www.economiematin.fr/greve-air-france-transavia-adp-noel-2026"
          },
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
          }
        ]
      },
      {
        "id": "par-2026-12-17-greve-air-france",
        "date": "2026-12-17",
        "fin": "2026-12-26",
        "titre": "Grève des personnels navigants d'Air France et Transavia pour les vacances de Noël",
        "lieu": "Vols au départ des aéroports parisiens (perturbations à préciser)",
        "type": "greve",
        "note": "Préavis des syndicats d'hôtesses et stewards (intersyndicale UNSA PNC-SNPNC FO) et de pilotes (SNPL, SPAF) du 17 au 26 décembre inclus.",
        "sources": [
          {
            "name": "Économie Matin",
            "url": "https://www.economiematin.fr/greve-air-france-transavia-adp-noel-2026"
          },
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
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
      }
    ],
    "Lille": [
      {
        "id": "lil-2026-marche-noel",
        "date": "2026-11-18",
        "fin": "2026-12-18",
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
        "id": "lil-2026-12-11-conseil-mel",
        "date": "2026-12-11",
        "heure": "17:00",
        "titre": "Conseil de la Métropole européenne de Lille (dernière séance de l'année)",
        "lieu": "Siège de la MEL, salle du Conseil",
        "type": "institution",
        "sources": [
          {
            "name": "Métropole européenne de Lille (calendrier institutionnel)",
            "url": "https://lillemetropole.fr/sites/default/files/2026-06/2026_CALENDRIER%20INSTITUTIONNEL%20MEL%202Sem%202026.pdf"
          }
        ]
      },
      {
        "id": "lil-2026-12-15-logement",
        "date": "2026-12-15",
        "heure": "17:00",
        "titre": "Rassemblement pour un accès effectif à l'hébergement et au logement",
        "lieu": "Place de la République",
        "type": "solidarite",
        "sources": [
          {
            "name": "Démosphère Lille",
            "url": "https://lille.demosphere.net/rv/11828"
          }
        ]
      }
    ],
    "Lyon": [
      {
        "id": "lyo-2026-12-09-greve-metropole",
        "date": "2026-12-09",
        "fin": "2026-12-18",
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
        "id": "lyo-2026-12-11-femmes-en-noir",
        "date": "2026-12-11",
        "heure": "17:00",
        "titre": "Veille silencieuse des Femmes en noir (Palestine)",
        "lieu": "Perron de l'Hôtel de Ville, place des Terreaux",
        "type": "manifestation",
        "sources": [
          {
            "name": "Lyon Évous",
            "url": "https://lyon.evous.fr/citoyen/manifestations-a-lyon-greves-et-rassemblements/"
          },
          {
            "name": "Collectif 69 Palestine (agenda de décembre)",
            "url": "https://collectif69palestine.fr/2026/11/agenda-decembre-2026/"
          }
        ]
      },
      {
        "id": "lyo-2026-12-12-palestine",
        "date": "2026-12-12",
        "heure": "15:00",
        "titre": "Rassemblement « Stop génocide » (soutien à la Palestine)",
        "lieu": "Lieu pas encore confirmé",
        "type": "manifestation",
        "sources": [
          {
            "name": "Lyon Évous",
            "url": "https://lyon.evous.fr/citoyen/manifestations-a-lyon-greves-et-rassemblements/"
          },
          {
            "name": "Collectif 69 Palestine (agenda de décembre)",
            "url": "https://collectif69palestine.fr/2026/11/agenda-decembre-2026/"
          }
        ]
      },
      {
        "id": "lyo-2026-12-13-ol-om",
        "date": "2026-12-13",
        "heure": "20:45",
        "titre": "Ligue 1 : OL - OM (14e journée)",
        "lieu": "Groupama Stadium (Décines-Charpieu)",
        "type": "sport",
        "sources": [
          {
            "name": "Ligue de football professionnel",
            "url": "https://ligue1.com/fr/articles/l1_article_5979-programmation-tv-de-la-j13-a-la-j18"
          }
        ]
      },
      {
        "id": "lyo-2026-12-14-tribunal",
        "date": "2026-12-14",
        "heure": "12:30",
        "titre": "Rassemblement de soutien devant le tribunal pour le procès d'un militant pro-palestinien",
        "lieu": "Tribunal, rue Servient (3e)",
        "type": "manifestation",
        "note": "Appel de StopRepression et du Collectif 69 Palestine.",
        "sources": [
          {
            "name": "Collectif 69 Palestine (agenda de décembre)",
            "url": "https://collectif69palestine.fr/2026/11/agenda-decembre-2026/"
          }
        ]
      },
      {
        "id": "lyo-2026-12-15-vescovi",
        "date": "2026-12-15",
        "titre": "Conférence de Thomas Vescovi (AFPS)",
        "lieu": "Bourse du travail, salle de conférence (1er étage)",
        "type": "conference",
        "note": "Horaire non indiqué.",
        "sources": [
          {
            "name": "Collectif 69 Palestine (agenda de décembre)",
            "url": "https://collectif69palestine.fr/2026/11/agenda-decembre-2026/"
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
      }
    ],
    "Marseille": [
      {
        "id": "mrs-2026-proces-rue-aubagne",
        "date": "2026-11-02",
        "fin": "2026-12-18",
        "titre": "Procès en appel des effondrements de la rue d'Aubagne : réquisitoire puis plaidoiries de la défense",
        "lieu": "Tribunal de Marseille",
        "type": "institution",
        "note": "Réquisitoire annoncé le 11 décembre, plaidoiries de la défense la semaine suivante ; procès prévu jusqu'au 19 décembre, décision attendue plus tard.",
        "sources": [
          {
            "name": "Boursorama (AFP)",
            "url": "https://www.boursorama.com/immobilier/actualites/marseille-l-heure-du-requisitoire-au-proces-des-effondrements-de-la-rue-d-aubagne-b911f376336fc501f507d98ffe57d070"
          },
          {
            "name": "Maritima",
            "url": "https://maritima.fr/actualites/justice/marseille/9588/effondrements-de-la-rue-daubagne-a-marseille-proces-en-appel-du-2-novembre-au-19-decembre-2026"
          }
        ]
      },
      {
        "id": "mrs-2026-foire-santons",
        "date": "2026-11-14",
        "fin": "2026-12-18",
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
        "fin": "2026-12-18",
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
        "id": "mrs-2026-12-11-sncf",
        "date": "2026-12-11",
        "fin": "2026-12-14",
        "titre": "Mouvement social local à la SNCF : trains perturbés sur Marseille-Avignon-Port-Bou",
        "lieu": "Ligne Marseille-Avignon-Port-Bou",
        "type": "greve",
        "sources": [
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
          }
        ]
      },
      {
        "id": "mrs-2026-12-12-noel-quartiers",
        "date": "2026-12-12",
        "titre": "Animations de Noël gratuites dans le centre-ville",
        "lieu": "Place Castellane, parvis de l'Opéra, place de Rome, cours Saint-Louis",
        "type": "culture",
        "sources": [
          {
            "name": "Maritima",
            "url": "https://maritima.fr/actualites/loisirs/marseille/16948/noel-2026-a-marseille-feu-dartifice-spectacle-de-drones-marche-et-animations-gratuites-dans-les-quartiers-le-programme-complet"
          }
        ]
      },
      {
        "id": "mrs-2026-12-12-cnews",
        "date": "2026-12-12",
        "heure": "10:00",
        "titre": "Rassemblement « Débranchons CNews »",
        "lieu": "Belle de Mai (lieu exact à confirmer)",
        "type": "manifestation",
        "note": "Rendez-vous marseillais de la journée nationale contre CNews, selon la liste des organisateurs.",
        "sources": [
          {
            "name": "Désarmer Bolloré (organisateurs)",
            "url": "https://desarmerbollore.net/news/cnews-cmort/appel-a-manifester-contre-cnews-le-12-12"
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
      }
    ],
    "Toulouse": [
      {
        "id": "tls-2026-marche-noel",
        "date": "2026-11-26",
        "fin": "2026-12-18",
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
        "id": "tls-2026-12-11-sncf",
        "date": "2026-12-11",
        "fin": "2026-12-14",
        "titre": "Mouvement social local à la SNCF : trains perturbés sur Toulouse-Narbonne",
        "lieu": "Ligne Toulouse-Narbonne",
        "type": "greve",
        "sources": [
          {
            "name": "Ma vigilance (agenda des grèves)",
            "url": "https://mavigilance.fr/agenda/"
          }
        ]
      },
      {
        "id": "tls-2026-12-12-cnews",
        "date": "2026-12-12",
        "heure": "18:00",
        "titre": "Manifestation « Débranchons CNews »",
        "lieu": "Place Jeanne-d'Arc",
        "type": "manifestation",
        "note": "Déclinaison toulousaine de la journée nationale contre CNews.",
        "sources": [
          {
            "name": "Oazis (agenda Toulouse)",
            "url": "https://oazis.app/en/whats-on/toulouse/december-2026"
          }
        ]
      },
      {
        "id": "tls-2026-12-14-reunion-quartier",
        "date": "2026-12-14",
        "heure": "19:00",
        "titre": "Réunion publique de quartier Bonhoure-Guilleméry-Château de l'Hers-Limayrac-Côte Pavée",
        "lieu": "Salle des fêtes de Limayrac",
        "type": "institution",
        "sources": [
          {
            "name": "Oazis (agenda Toulouse)",
            "url": "https://oazis.app/en/whats-on/toulouse/december-2026"
          }
        ]
      }
    ]
  }
};
