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
  "updated": "2026-12-20T09:20:00+01:00",
  "from": "2026-12-20",
  "to": "2026-12-27",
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
        "fin": "2026-12-27",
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
        "note": "Grève lancée le 13 décembre, reconduite jusqu'au lundi 21 décembre selon les syndicats (SUD-Rail, CGT, Unsa, CFDT, FO) ; « aucune date de retour à un trafic normal n'a été fixée au-delà du lundi 21 décembre ». Un train sur deux en moyenne samedi 19 et dimanche 20 selon IDFM ; prévisions de lundi attendues dimanche vers 17 h (liste des trains maintenus sur transilien.com). Motif : le transfert de 800 cheminots à la filiale SNCF Voyageurs Cœur Ouest ; les syndicats rejettent le calendrier de réunions proposé (mi-janvier, début février, mars).",
        "sources": [
          {
            "name": "DéplacementsPros (18 décembre)",
            "url": "https://www.deplacementspros.com/transport/ligne-l-rer-a-la-greve-reconduite-jusqu-au-lundi-21-decembre"
          },
          {
            "name": "Jean-Marc Morandini (AFP)",
            "url": "https://www.jeanmarcmorandini.com/article-660321-transports-en-ile-de-france-la-greve-reconduite-jusqu-a-lundi-des-perturbations-a-prevoir-en-banlieue-ouest-de-paris-les-details-ici.html"
          },
          {
            "name": "Stéphane Larue (17 décembre, mis à jour le 19)",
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
      }
    ],
    "Lille": [
      {
        "id": "lil-2026-marche-noel",
        "date": "2026-11-18",
        "fin": "2026-12-27",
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
        "id": "lil-2026-12-20-pietonnisation",
        "date": "2026-12-20",
        "heure": "14:00",
        "titre": "Centre-ville de Lille réservé aux piétons (dernier dimanche avant Noël)",
        "lieu": "Centre-ville de Lille (périmètre non détaillé)",
        "type": "autre",
        "note": "De 14 h à 20 h. Aucune manifestation n'était confirmée à Lille pour ce dimanche selon Lille Évous.",
        "sources": [
          {
            "name": "Lille Évous",
            "url": "https://lille.evous.fr/citoyen/manifestations-greves-et-rassemblements/"
          }
        ]
      }
    ],
    "Lyon": [
      {
        "id": "lyo-2026-12-09-greve-metropole",
        "date": "2026-12-09",
        "fin": "2026-12-27",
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
        "id": "lyo-2026-12-09-rue-grenette",
        "date": "2026-12-09",
        "fin": "2026-12-27",
        "titre": "Rue Grenette : arrêté du maire interdisant le retour des voitures jusqu'au 2 janvier, bras de fer avec la Métropole",
        "lieu": "Rue Grenette (2e arrondissement)",
        "type": "institution",
        "note": "Arrêté signé le 9 décembre par Grégory Doucet, valable jusqu'au 2 janvier ; la Métropole (Véronique Sarselli) voulait rouvrir l'axe aux voitures. Selon Lyon Mag (17 décembre), deux recours ont été rejetés et l'interdiction est maintenue jusqu'au 2 janvier.",
        "sources": [
          {
            "name": "Stéphane Larue (10 décembre)",
            "url": "https://stephanelarue.com/rue-grenette-a-lyon-le-maire-interdit-le-retour-des-voitures-jusquau-2-janvier/"
          },
          {
            "name": "Lyon Mag",
            "url": "https://www.lyonmag.com/article/155357/rue-grenette-a-lyon-gregory-doucet-oppose-un-arrete-au-retour-des-voitures"
          },
          {
            "name": "Lyon Mag (fil du 19 décembre : recours rejetés)",
            "url": "https://www.lyonmag.com/tags/31799/19-decembre"
          },
          {
            "name": "Ville de Lyon",
            "url": "https://www.lyon.fr/node/952775"
          }
        ]
      },
      {
        "id": "lyo-2026-12-14-preavis-tcl",
        "date": "2026-12-14",
        "fin": "2026-12-27",
        "titre": "Préavis de grève CGT sur le réseau TCL (métros, funiculaires) jusqu'au 31 décembre",
        "lieu": "Réseau TCL (métro exploité par RATP Dev Lyon)",
        "type": "greve",
        "note": "« Le préavis court jusqu'au jeudi 31 décembre : d'autres journées perturbées restent possibles pendant les fêtes. » Les journées touchées sont annoncées la veille sur tcl.fr ; aucune perturbation précise n'est annoncée à ce jour pour la semaine du 21 décembre. La CGT TCL Mode lourd réclame 200 euros brut de plus par mois.",
        "sources": [
          {
            "name": "Stéphane Larue (14 décembre)",
            "url": "https://stephanelarue.com/greve-tcl-a-lyon-mardi-metros-coupes-jusqua-22h-preavis-cgt-jusquau-31-decembre/"
          },
          {
            "name": "Économie Matin (12 décembre)",
            "url": "https://www.economiematin.fr/lyon-greve-tcl-14-decembre-2026-tramways-metro"
          }
        ]
      }
    ],
    "Marseille": [
      {
        "id": "mrs-2026-foire-santons",
        "date": "2026-11-14",
        "fin": "2026-12-27",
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
        "fin": "2026-12-27",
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
        "fin": "2026-12-27",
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
      }
    ]
  }
};
