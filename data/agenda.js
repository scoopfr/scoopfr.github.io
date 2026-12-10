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
  "updated": "2026-12-10T09:10:00+01:00",
  "from": "2026-12-10",
  "to": "2026-12-17",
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
        "fin": "2026-12-17",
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
        "id": "bdx-2026-12-10-gilets-jaunes",
        "date": "2026-12-10",
        "heure": "12:00",
        "titre": "Rassemblement des gilets jaunes",
        "lieu": "Place de la Victoire",
        "type": "manifestation",
        "note": "Annonce relayée par une seule plateforme d'agenda militant : à confirmer.",
        "sources": [
          {
            "name": "Oazis (Mobilisation gilets jaunes)",
            "url": "https://oazis.app/en/event/manifestation-jeudi-10-decembre-2026-a-bordeaux-gilets"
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
      }
    ],
    "Paris": [
      {
        "id": "par-2026-12-10-assos",
        "date": "2026-12-10",
        "heure": "19:00",
        "titre": "Assemblée des salariés du secteur associatif face à l'austérité",
        "lieu": "Bourse du travail, 3 rue du Château-d'Eau (10e)",
        "type": "conference",
        "sources": [
          {
            "name": "Paris Évous",
            "url": "https://paris.evous.fr/citoyen/manifestations/"
          }
        ]
      },
      {
        "id": "par-2026-12-10-cgt-senat",
        "date": "2026-12-10",
        "titre": "Action de la CGT au Sénat pour la nationalisation d'ArcelorMittal",
        "lieu": "Sénat, jardin du Luxembourg (horaire et lieu précis non annoncés)",
        "type": "manifestation",
        "sources": [
          {
            "name": "Paris Évous",
            "url": "https://paris.evous.fr/citoyen/manifestations/"
          },
          {
            "name": "Actu Alt Plus",
            "url": "https://www.actu-alt-plus.com/idees-solutions/manifestation-a-venir-en-france-dates-decembre-2026/45976/"
          }
        ]
      },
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
        "note": "Revendications : hausse de l'indemnité de transport domicile-travail et recrutements sur les postes vacants. Horaires et terminaux touchés non précisés.",
        "sources": [
          {
            "name": "Économie Matin",
            "url": "https://www.economiematin.fr/greve-air-france-transavia-adp-noel-2026"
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
          }
        ]
      }
    ],
    "Lille": [
      {
        "id": "lil-2026-marche-noel",
        "date": "2026-11-18",
        "fin": "2026-12-17",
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
        "id": "lil-2026-12-08-forum-libertes",
        "date": "2026-12-08",
        "fin": "2026-12-10",
        "titre": "Forum des libertés de la LDH : médias et liberté d'informer",
        "lieu": "Trois lieux à Lille (programme sur la page d'inscription)",
        "type": "conference",
        "note": "Tables rondes « Être journaliste » (8 décembre) et sur l'audiovisuel public (9 décembre), temps fort grand public le 10.",
        "sources": [
          {
            "name": "LDH Lille (HelloAsso)",
            "url": "https://www.helloasso.com/associations/ligue-des-droits-de-l-homme-section-de-lille/evenements/forum-des-libertes-2026"
          },
          {
            "name": "Manifs.fr",
            "url": "https://www.manifs.fr/"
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
      }
    ],
    "Lyon": [
      {
        "id": "lyo-2026-12-09-greve-metropole",
        "date": "2026-12-09",
        "fin": "2026-12-17",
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
          }
        ]
      },
      {
        "id": "lyo-2026-12-12-palestine",
        "date": "2026-12-12",
        "heure": "15:00",
        "titre": "Rassemblement de soutien à la Palestine (Collectif 69)",
        "lieu": "Lieu pas encore confirmé",
        "type": "manifestation",
        "sources": [
          {
            "name": "Lyon Évous",
            "url": "https://lyon.evous.fr/citoyen/manifestations-a-lyon-greves-et-rassemblements/"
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
      }
    ],
    "Marseille": [
      {
        "id": "mrs-2026-foire-santons",
        "date": "2026-11-14",
        "fin": "2026-12-17",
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
        "fin": "2026-12-17",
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
        "id": "mrs-2026-12-16-greve-rtm",
        "date": "2026-12-16",
        "fin": "2026-12-17",
        "titre": "RTM : l'appel à la grève des 16 et 17 décembre est reporté, le préavis reste déposé",
        "lieu": "Réseau de la RTM (métro, tram, bus)",
        "type": "greve",
        "note": "L'intersyndicale (CGT, CFDT, CFE-CGC, FO) a reporté son appel le 9 décembre après des négociations sur la situation financière de la RTM ; selon FO, « le préavis de grève reste pour l'heure maintenu ».",
        "sources": [
          {
            "name": "Marsactu (report de l'appel)",
            "url": "https://marsactu.fr/bref/pas-de-greve-a-la-rtm-les-16-et-17-decembre-prochains/"
          },
          {
            "name": "Marsactu (appel initial)",
            "url": "https://marsactu.fr/bref/une-intersyndicale-de-la-rtm-lance-un-appel-a-la-greve-le-16-et-17-decembre/"
          }
        ]
      }
    ],
    "Toulouse": [
      {
        "id": "tls-2026-marche-noel",
        "date": "2026-11-26",
        "fin": "2026-12-17",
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
        "id": "tls-2026-12-10-palestine",
        "date": "2026-12-10",
        "heure": "18:30",
        "titre": "Déambulation pour la Palestine",
        "lieu": "Départ du métro Saint-Michel Marcel-Langer, Grande-Rue Saint-Michel",
        "type": "manifestation",
        "note": "Annonce du comité de soutien Palestine 31, relayée par Démosphère Toulouse.",
        "sources": [
          {
            "name": "Actu Alt Plus",
            "url": "https://www.actu-alt-plus.com/idees-solutions/prochaine-manifestation-toulouse-decembre-2026/46816/"
          }
        ]
      },
      {
        "id": "tls-2026-12-10-geologie",
        "date": "2026-12-10",
        "heure": "18:30",
        "titre": "Conférence « Géologie de la couleur : des saphirs du Louvre aux roches du Colorado »",
        "lieu": "Muséum de Toulouse",
        "type": "conference",
        "sources": [
          {
            "name": "Toulouse Métropole",
            "url": "https://metropole.toulouse.fr/agenda/geologie-de-la-couleur-des-saphirs-du-louvre-aux-roches-du-colorado"
          }
        ]
      }
    ]
  }
};
