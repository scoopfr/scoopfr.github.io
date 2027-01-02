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
  "updated": "2027-01-02T09:05:00+01:00",
  "from": "2027-01-02",
  "to": "2027-01-09",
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
        "id": "bdx-2026-patinoire-pey-berland",
        "date": "2026-11-27",
        "fin": "2027-01-03",
        "heure": "10:00",
        "titre": "Patinoire de Noël",
        "lieu": "Place Pey-Berland (10 h - 22 h, jusqu'à 23 h le week-end, 5 € la séance)",
        "type": "culture",
        "note": "Ouverte du 27 novembre au 3 janvier selon la Ville de Bordeaux, tous les jours 10 h - 22 h, jusqu'à 23 h le week-end. Tarif : 5 € la séance selon Quoi faire à Bordeaux, payante sans montant indiqué selon la Ville.",
        "sources": [
          {
            "name": "Ville de Bordeaux (programme de Noël)",
            "url": "https://www.bordeaux.fr/agenda/bordeaux-fete-noel-cest-tout-un-programme"
          },
          {
            "name": "Quoi faire à Bordeaux (vacances de Noël 2026)",
            "url": "https://quoifaireabordeaux.com/que-faire-a-bordeaux-vacances-de-noel-2026/"
          }
        ]
      },
      {
        "id": "bdx-2026-nuit-lumieres",
        "date": "2026-12-04",
        "fin": "2027-01-03",
        "heure": "18:30",
        "titre": "« Bordeaux et la Nuit des Lumières », son et lumière sur la place de la Bourse",
        "lieu": "Façade de la place de la Bourse (gratuit, une séance toutes les 15 minutes, 18 h 30 - 22 h 30)",
        "type": "culture",
        "sources": [
          {
            "name": "Ville de Bordeaux (programme de Noël)",
            "url": "https://www.bordeaux.fr/agenda/bordeaux-fete-noel-cest-tout-un-programme"
          },
          {
            "name": "Bouger à Bordeaux (21-27 décembre)",
            "url": "https://www.bougerabordeaux.com/actu/news/ou-bouger-bordeaux-21-27-decembre-2026/"
          },
          {
            "name": "Quoi faire à Bordeaux (vacances de Noël 2026)",
            "url": "https://quoifaireabordeaux.com/que-faire-a-bordeaux-vacances-de-noel-2026/"
          }
        ]
      },
      {
        "id": "bdx-2026-cap-sciences-noel",
        "date": "2026-12-28",
        "fin": "2027-01-03",
        "titre": "Vacances de Noël à Cap Sciences",
        "lieu": "Cap Sciences, Bordeaux",
        "type": "culture",
        "note": "Programme en cours jusqu'au 3 janvier ; horaires non précisés dans la source.",
        "sources": [
          {
            "name": "Ville de Bordeaux (programme de Noël)",
            "url": "https://www.bordeaux.fr/agenda/bordeaux-fete-noel-cest-tout-un-programme"
          }
        ]
      },
      {
        "id": "bdx-2026-guignol-guerin",
        "date": "2026-12-28",
        "fin": "2027-02-10",
        "titre": "« Guignol Guérin » : exposition et marionnettes",
        "lieu": "Hôtel de Ragueneau, Bordeaux",
        "type": "culture",
        "note": "En cours, jusqu'au 10 février ; date d'ouverture et horaires non repris ici.",
        "sources": [
          {
            "name": "Ville de Bordeaux (programme de Noël)",
            "url": "https://www.bordeaux.fr/agenda/bordeaux-fete-noel-cest-tout-un-programme"
          }
        ]
      },
      {
        "id": "bdx-2027-01-01-shen-yun",
        "date": "2027-01-01",
        "fin": "2027-01-06",
        "titre": "Spectacle Shen Yun",
        "lieu": "Arkéa Arena, Floirac",
        "type": "culture",
        "note": "Séances restantes à 14 h les 2, 3, 4, 5 et 6 janvier, plus 19 h le 2 janvier (Infoconcert et JDS). À partir de 69 € (Infoconcert), jusqu'à 165 € selon JDS.",
        "sources": [
          {
            "name": "JDS Bordeaux (24 décembre)",
            "url": "https://www.jds.fr/bordeaux/agenda/10-idees-sympa-pour-ce-week-end-de-noel-a-bordeaux-du-25-au-27-decembre-2026-1908258_A"
          },
          {
            "name": "Infoconcert (Arkéa Arena)",
            "url": "https://www.infoconcert.com/salle/arkea-arena-bordeaux-53144/concerts"
          }
        ],
        "heure": "17:00"
      },
      {
        "id": "bdx-2027-01-07-edgar-moreau",
        "date": "2027-01-07",
        "heure": "20:00",
        "titre": "Concert de l'Orchestre national Bordeaux Aquitaine avec le violoncelliste Edgar Moreau (Berlioz, Dutilleux, Franck)",
        "lieu": "Auditorium de Bordeaux, 8-13 cours Georges-Clemenceau",
        "type": "culture",
        "note": "Direction Joseph Swensen selon JDS ; de 10 à 50 €. Rencontre avec Edgar Moreau la veille, mercredi 6 janvier à 17 h, au Grand-Théâtre (Les Amis de l'ONBA), selon Unidivers et JDS.",
        "sources": [
          {
            "name": "Unidivers",
            "url": "https://unidivers.fr/event/edgar-moreau-auditorium-de-bordeaux-bordeaux-2027-01-07t2000000100/"
          },
          {
            "name": "JDS Bordeaux",
            "url": "https://www.jds.fr/bordeaux/concerts/musique-classique/edgar-moreau-en-concert-avec-l-orchestre-national-bordeaux-aquitaine-a-l-auditorium-de-bordeaux-1672113_A"
          }
        ]
      },
      {
        "id": "bdx-2027-01-09-voix-nouvelles",
        "date": "2027-01-09",
        "heure": "20:00",
        "titre": "Finale régionale du concours Voix Nouvelles (jeunes chanteurs lyriques, organisé par Génération Opéra)",
        "lieu": "Grand-Théâtre, place de la Comédie",
        "type": "culture",
        "note": "20 h - 21 h 30 ; prix non indiqué dans la source.",
        "sources": [
          {
            "name": "Unidivers",
            "url": "https://unidivers.fr/event/concours-voix-nouvelles-grand-theatre-bordeaux-2027-01-09t2000000100/"
          }
        ]
      }
    ],
    "Paris": [
      {
        "id": "par-2026-grand-palais-patinoire",
        "date": "2026-12-12",
        "fin": "2027-01-06",
        "titre": "Patinoire du Grand Palais",
        "lieu": "Grand Palais (8e)",
        "type": "culture",
        "note": "Horaires non précisés dans la source.",
        "sources": [
          {
            "name": "Sortir à Paris (1er janvier 2027, mis à jour le 18 décembre)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/361690-what-to-do-in-paris-on-friday-january-1-2027-events-and-outings-on-the-day"
          }
        ]
      },
      {
        "id": "par-2026-12-19-rer-b-antony-orsay",
        "date": "2026-12-19",
        "fin": "2027-01-09",
        "titre": "RER B interrompu entre Antony et Le Guichet (Orsay) après un incendie à Massy-Palaiseau",
        "lieu": "RER B, entre Antony et Le Guichet (bus de remplacement avec changement à Massy-Palaiseau)",
        "type": "autre",
        "note": "Incendie le 19 décembre dans un local technique de la gare de Massy-Palaiseau. Selon Sortir à Paris (mise à jour du 31 décembre), la RATP ne peut pas s'engager sur une date de réouverture : reprise par étapes, retour à la normale « sur plusieurs semaines ». Bus de remplacement La Croix-de-Berny - Le Guichet avec changement à Massy-Palaiseau. Date de fin ici = fin de la fenêtre, pas une date de reprise annoncée.",
        "sources": [
          {
            "name": "Sortir à Paris (31 décembre)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/articles/361976-rer-b-cut-south-of-paris-what-ratp-says-about-reopening"
          },
          {
            "name": "Bonjour RATP",
            "url": "https://www.bonjour-ratp.fr/actualites/articles/incident-rerb-dec2026/"
          },
          {
            "name": "Stéphane Larue",
            "url": "https://stephanelarue.com/rer-b-les-trains-ne-reviendront-pas-entre-antony-et-orsay-avant-lundi-au-moins/"
          },
          {
            "name": "Stéphane Larue (24 décembre : plusieurs semaines de réparations)",
            "url": "https://stephanelarue.com/rer-b-coupe-a-massy-la-ratp-annonce-plusieurs-semaines-de-reparations/"
          },
          {
            "name": "Stéphane Larue (21 décembre, mis à jour le 23)",
            "url": "https://stephanelarue.com/rer-b-la-coupure-entre-antony-et-orsay-va-encore-durer-plusieurs-jours/"
          },
          {
            "name": "Stéphane Larue (22 décembre)",
            "url": "https://stephanelarue.com/rer-b-coupe-a-massy-vers-roissy-des-bus-remplacent-aussi-les-trains-le-soir/"
          },
          {
            "name": "Sortir à Paris (info trafic du 22 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/articles/229644-transports-paris-metro-rer-trains"
          },
          {
            "name": "Sortir à Paris (perturbations du 21 au 27 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/articles/291320-metro-rer-les-perturbations-a-paris-et-ile-de-france-cette-semaine-du-21-au-27-decembre-2026"
          }
        ]
      },
      {
        "id": "par-2026-marche-noel-tuileries",
        "date": "2026-12-23",
        "fin": "2027-01-03",
        "heure": "11:00",
        "titre": "Marché de Noël des Tuileries",
        "lieu": "Jardin des Tuileries (1er), 11 h - 23 h 45, entrée libre",
        "type": "culture",
        "note": "Fermeture anticipée les 24 et 31 décembre. Date d'ouverture antérieure au 23 décembre, non reprise ici.",
        "sources": [
          {
            "name": "Sortir à Paris (30 décembre)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/360009-what-to-do-in-paris-on-wednesday-december-30-2026-outings-and-events-of-the-day"
          }
        ]
      },
      {
        "id": "par-2026-12-26-festival-merveilleux",
        "date": "2026-12-26",
        "fin": "2027-01-03",
        "titre": "Festival du Merveilleux",
        "lieu": "Musée des Arts forains (Paris 12e)",
        "type": "culture",
        "sources": [
          {
            "name": "Sortir à Paris (semaine du 21 au 27 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/guides/53380-que-faire-cette-semaine-a-paris-du-21-au-27-decembre-2026-les-sorties-incontournables"
          }
        ]
      },
      {
        "id": "par-2026-12-26-simon-superlapin",
        "date": "2026-12-26",
        "fin": "2027-01-03",
        "titre": "Spectacle « Simon Superlapin »",
        "lieu": "Casino de Paris (9e)",
        "type": "culture",
        "note": "Horaires non précisés dans la source.",
        "sources": [
          {
            "name": "Sortir à Paris",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/361690-what-to-do-in-paris-on-friday-january-1-2027-events-and-outings-on-the-day"
          }
        ]
      },
      {
        "id": "par-2026-odyssee-lumineuse",
        "date": "2026-12-28",
        "fin": "2027-01-24",
        "titre": "« L'Odyssée lumineuse », parcours illuminé",
        "lieu": "Parc floral de Paris (bois de Vincennes, 12e)",
        "type": "culture",
        "note": "Du 14 novembre 2026 au 24 janvier 2027 selon Sortir à Paris ; horaires non précisés dans la source.",
        "sources": [
          {
            "name": "Sortir à Paris",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/361690-what-to-do-in-paris-on-friday-january-1-2027-events-and-outings-on-the-day"
          },
          {
            "name": "Sortir à Paris (8 janvier 2027)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/361705-what-to-do-in-paris-on-friday-january-8-2027-the-day-s-outings-and-events"
          }
        ]
      },
      {
        "id": "par-2026-marche-noel-abbesses",
        "date": "2026-12-29",
        "fin": "2027-01-03",
        "heure": "10:00",
        "titre": "Marché de Noël de Montmartre (derniers jours)",
        "lieu": "Place des Abbesses (18e), 10 h - 20 h",
        "type": "culture",
        "note": "Ouvert jusqu'au dimanche 3 janvier ; date d'ouverture non reprise ici.",
        "sources": [
          {
            "name": "Sortir à Paris (janvier 2027)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/196205-what-to-do-in-paris-and-ile-de-france-in-january-2027-your-guide-to-events"
          }
        ]
      },
      {
        "id": "par-2027-01-03-musees-gratuits",
        "date": "2027-01-03",
        "titre": "Musées et monuments gratuits (premier dimanche du mois)",
        "lieu": "Musées et châteaux participants, Paris et Île-de-France",
        "type": "culture",
        "note": "Liste des établissements et horaires non repris ici ; dernier jour des vacances scolaires (19 décembre - 3 janvier).",
        "sources": [
          {
            "name": "Sortir à Paris (janvier 2027)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/196205-what-to-do-in-paris-and-ile-de-france-in-january-2027-your-guide-to-events"
          }
        ]
      },
      {
        "id": "par-2027-01-04-rentree",
        "date": "2027-01-04",
        "titre": "Rentrée scolaire après les vacances de Noël",
        "lieu": "Écoles, collèges et lycées de Paris (zone C) et de toute la France",
        "type": "autre",
        "note": "Lundi 4 janvier selon The Local, qui liste aussi les changements du 1er janvier (budget 2027, gaz +3,9 %, La Poste +6,73 %, malus CO2 durci).",
        "sources": [
          {
            "name": "The Local",
            "url": "https://www.thelocal.fr/20261222/what-changes-in-france-in-2027"
          }
        ]
      },
      {
        "id": "par-2027-01-04-rer-b-travaux-nord",
        "date": "2027-01-04",
        "fin": "2027-03-12",
        "heure": "22:45",
        "titre": "RER B : travaux de soirée au nord (Châtelet - Mitry-Claye - Aéroport CDG)",
        "lieu": "RER B nord, du lundi au vendredi à partir de 22 h 45",
        "type": "autre",
        "note": "Du 4 janvier au 12 mars selon Sortir à Paris ; détail des substitutions non repris ici.",
        "sources": [
          {
            "name": "Sortir à Paris (31 décembre)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/articles/361976-rer-b-cut-south-of-paris-what-ratp-says-about-reopening"
          }
        ]
      },
      {
        "id": "par-2027-01-06-soldes",
        "date": "2027-01-06",
        "titre": "Début des soldes d'hiver (jusqu'au 2 février)",
        "lieu": "Commerces de Paris et de presque toute la France",
        "type": "autre",
        "note": "Du mercredi 6 janvier au mardi 2 février selon The Local ; dès le 4 janvier dans quatre départements frontaliers de l'Est. Sortir à Paris indique une fin le 9 février : écart à vérifier.",
        "sources": [
          {
            "name": "The Local",
            "url": "https://www.thelocal.fr/20261222/what-changes-in-france-in-2027"
          },
          {
            "name": "Sortir à Paris (soldes d'hiver 2027)",
            "url": "https://www.sortiraparis.com/en/what-to-do-in-paris/shopping-fashion/articles/47582-winter-sales-2027-when-do-the-sales-start-in-paris-and-the-ile-de-france-region"
          }
        ]
      },
      {
        "id": "par-2027-01-07-district-13",
        "date": "2027-01-07",
        "fin": "2027-01-10",
        "titre": "District 13 Art Fair 2027 (foire d'art urbain)",
        "lieu": "Hôtel Drouot (9e)",
        "type": "culture",
        "note": "Sortir à Paris donne deux dates de début : du jeudi 7 au dimanche 10 janvier (article sponsorisé) ou du 8 au 10 janvier (autre article). Horaires non précisés.",
        "sources": [
          {
            "name": "Sortir à Paris (8 janvier 2027)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/361705-what-to-do-in-paris-on-friday-january-8-2027-the-day-s-outings-and-events"
          },
          {
            "name": "Sortir à Paris (expositions de janvier 2027)",
            "url": "https://www.sortiraparis.com/arts-culture/exposition/guides/322421-expositions-de-janvier-2027-les-nouveautes-du-mois-pour-bien-commencer-l-annee-a-paris"
          }
        ]
      },
      {
        "id": "par-2027-01-07-elegie-lilas",
        "date": "2027-01-07",
        "titre": "Avant-première et débat : « Élégie pour Les Lilas », avec le réalisateur Alain Kassanda",
        "lieu": "Forum des images (Forum des Halles, 1er)",
        "type": "conference",
        "note": "Discussion après la projection ; heure non précisée dans la source.",
        "sources": [
          {
            "name": "Sortir à Paris",
            "url": "https://www.sortiraparis.com/en/what-to-do-in-paris/cinema-series/articles/362194-elegy-for-the-lilacs-at-the-forum-des-images-preview-screening-and-discussion"
          }
        ]
      },
      {
        "id": "par-2027-01-07-portrait-orchestre",
        "date": "2027-01-07",
        "fin": "2027-01-09",
        "titre": "« Portrait d'orchestre » : Aurélien Bory et l'Orchestre de Paris (Beethoven, sans chef)",
        "lieu": "Philharmonie de Paris (19e)",
        "type": "culture",
        "note": "Horaires non précisés dans la source.",
        "sources": [
          {
            "name": "Sortir à Paris",
            "url": "https://www.sortiraparis.com/en/what-to-see-in-paris/concerts-music-festival/articles/358569-portrait-of-an-orchestra-in-paris-43-musicians-filmed-live"
          }
        ]
      },
      {
        "id": "par-2027-01-08-bains-japonais",
        "date": "2027-01-08",
        "fin": "2027-04-04",
        "titre": "Exposition « Les Bains japonais » de la photographe Françoise Huguier",
        "lieu": "Quai de la Photo (Paris), entrée gratuite",
        "type": "culture",
        "sources": [
          {
            "name": "Sortir à Paris (8 janvier 2027)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/361705-what-to-do-in-paris-on-friday-january-8-2027-the-day-s-outings-and-events"
          },
          {
            "name": "Sortir à Paris (expositions de janvier 2027)",
            "url": "https://www.sortiraparis.com/arts-culture/exposition/guides/322421-expositions-de-janvier-2027-les-nouveautes-du-mois-pour-bien-commencer-l-annee-a-paris"
          }
        ]
      },
      {
        "id": "par-2027-01-08-hexagone-mma",
        "date": "2027-01-08",
        "titre": "Gala de MMA « Hexagone MMA 50 »",
        "lieu": "Zénith Paris – La Villette (19e)",
        "type": "sport",
        "note": "Heure non précisée dans la source ; billets à partir de 39 €.",
        "sources": [
          {
            "name": "Sortir à Paris (8 janvier 2027)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/361705-what-to-do-in-paris-on-friday-january-8-2027-the-day-s-outings-and-events"
          }
        ]
      },
      {
        "id": "par-2027-01-08-hadzihalilovic",
        "date": "2027-01-08",
        "titre": "Rencontre avec la cinéaste Lucile Hadžihalilović (rétrospective), animée par Sarah Yaacoub",
        "lieu": "Forum des images (Forum des Halles, 1er)",
        "type": "conference",
        "note": "Heure non précisée dans la source.",
        "sources": [
          {
            "name": "Sortir à Paris (8 janvier 2027)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/361705-what-to-do-in-paris-on-friday-january-8-2027-the-day-s-outings-and-events"
          }
        ]
      },
      {
        "id": "par-2027-01-09-challenge-vincennes",
        "date": "2027-01-09",
        "fin": "2027-01-10",
        "titre": "Escrime : 46e Challenge de Vincennes (entrée gratuite)",
        "lieu": "Centre sportif Isabelle-Autissier, Vincennes (94)",
        "type": "sport",
        "note": "Horaires non précisés dans la source.",
        "sources": [
          {
            "name": "Sortir à Paris",
            "url": "https://www.sortiraparis.com/en/what-to-do-in-paris/sport-wellness/articles/362320-two-days-of-fencing-to-enjoy-for-free-at-the-46th-vincennes-challenge-94"
          }
        ]
      },
      {
        "id": "par-2027-01-09-lacis-rousse",
        "date": "2027-01-09",
        "fin": "2027-02-21",
        "titre": "Exposition « Lacis » de Georges Rousse (gratuite)",
        "lieu": "Le Bon Marché (7e)",
        "type": "culture",
        "sources": [
          {
            "name": "Sortir à Paris",
            "url": "https://www.sortiraparis.com/en/what-to-visit-in-paris/exhibit-museum/articles/356467-lacis-georges-rousse-shakes-up-perspectives-at-le-bon-marche-with-a-free-immersive-exhibition"
          }
        ]
      }
    ],
    "Lille": [
      {
        "id": "lil-2026-jazz-room-marvin-gaye",
        "date": "2026-12-04",
        "fin": "2027-01-08",
        "titre": "« The Jazz Room » : soirée soul en hommage à Marvin Gaye",
        "lieu": "Bazaar St So, Lille",
        "type": "culture",
        "note": "Du 4 décembre au 8 janvier, dès 21 € ; dates et horaires des séances non précisés.",
        "sources": [
          {
            "name": "Info-Lux",
            "url": "https://www.info-lux.com/que-faire-a-lille-hiver-2026-2027-sorties-expos-concerts/pays/france/haut-de-france/nord/lille/"
          }
        ]
      },
      {
        "id": "lil-2026-jury-experience",
        "date": "2026-12-19",
        "fin": "2027-01-09",
        "titre": "« The Jury Experience : Braquage à 20 millions de dollars », un procès fictif où le public juge",
        "lieu": "Le 1894, Lille",
        "type": "culture",
        "note": "Du 19 décembre au 9 janvier, dès 25 € selon Info-Lux ; horaires non précisés. Le 1894 joue aussi « L'IA meurtrière » (jusqu'au 10 janvier) et « Une sortie en mer fatale » (jusqu'au 24 janvier).",
        "sources": [
          {
            "name": "Info-Lux (hiver 2026-2027)",
            "url": "https://www.info-lux.com/que-faire-a-lille-hiver-2026-2027-sorties-expos-concerts/pays/france/haut-de-france/nord/lille/"
          },
          {
            "name": "Info-Lux",
            "url": "https://www.info-lux.com/que-faire-a-lille-ce-mois-ci-agenda-evenements/pays/france/haut-de-france/nord/lille/"
          }
        ]
      },
      {
        "id": "lil-2026-eclats-du-rire",
        "date": "2026-12-21",
        "fin": "2027-01-08",
        "heure": "11:00",
        "titre": "Exposition « Éclats du rire ! » (lille3000) : 154 œuvres de 103 artistes",
        "lieu": "Tripostal, 22 avenue Willy-Brandt (11 h - 18 h)",
        "type": "culture",
        "note": "Exposition en cours, jusqu'au 8 janvier selon Info-Lux (page hiver 2026-2027 relue le 2 janvier).",
        "sources": [
          {
            "name": "Lille Addict (21-27 décembre)",
            "url": "https://lilleaddict.fr/actus-lille/que-faire-a-lille-et-aux-alentours-du-21-au-27-decembre-2026.html"
          },
          {
            "name": "Info-Lux (hiver 2026-2027)",
            "url": "https://www.info-lux.com/que-faire-a-lille-hiver-2026-2027-sorties-expos-concerts/pays/france/haut-de-france/nord/lille/"
          },
          {
            "name": "Info-Lux",
            "url": "https://www.info-lux.com/que-faire-a-lille-ce-mois-ci-agenda-evenements/pays/france/haut-de-france/nord/lille/"
          },
          {
            "name": "Info-Lux (Nouvel An à Lille)",
            "url": "https://www.info-lux.com/que-faire-nouvel-an-lille/pays/france/haut-de-france/nord/lille/"
          }
        ]
      },
      {
        "id": "lil-2026-12-26-ballet-of-lights",
        "date": "2026-12-26",
        "fin": "2027-01-03",
        "titre": "« Ballet of Lights : La Belle au bois dormant »",
        "lieu": "Théâtre Sébastopol, Lille",
        "type": "culture",
        "note": "Horaires non précisés dans les sources. 60 minutes, dès 5 ans, de 25 à 44 € selon JDS.",
        "sources": [
          {
            "name": "Info-Lux (que faire à Lille cet hiver)",
            "url": "https://www.info-lux.com/que-faire-a-lille-hiver-2026-2027-sorties-expos-concerts/pays/france/haut-de-france/nord/lille/"
          },
          {
            "name": "JDS Lille (24 décembre)",
            "url": "https://www.jds.fr/lille/agenda/9-idees-sorties-pour-ce-week-end-de-noel-a-lille-du-25-au-27-decembre-2026-1908253_A"
          }
        ]
      },
      {
        "id": "lil-2026-luminiscence",
        "date": "2026-12-26",
        "fin": "2027-01-02",
        "titre": "« Luminiscence : l'Odyssée céleste », mapping vidéo et orchestre",
        "lieu": "Cathédrale Notre-Dame-de-la-Treille, Lille",
        "type": "culture",
        "note": "Du 23 décembre au 2 janvier, du mercredi au samedi (séances concernées ici : 26, 30, 31 décembre, 1er et 2 janvier). 45 minutes, dès 15 €. Horaires non précisés dans la source.",
        "sources": [
          {
            "name": "JDS Lille (24 décembre)",
            "url": "https://www.jds.fr/lille/agenda/9-idees-sorties-pour-ce-week-end-de-noel-a-lille-du-25-au-27-decembre-2026-1908253_A"
          }
        ]
      },
      {
        "id": "lil-2026-candlelight-beatles",
        "date": "2026-12-28",
        "fin": "2027-01-03",
        "titre": "Concert « Candlelight » : hommage aux Beatles",
        "lieu": "Hôtel Carlton, Lille",
        "type": "culture",
        "note": "Du 5 décembre au 3 janvier, dès 22 € ; dates et horaires des séances non précisés.",
        "sources": [
          {
            "name": "Info-Lux (hiver 2026-2027)",
            "url": "https://www.info-lux.com/que-faire-a-lille-hiver-2026-2027-sorties-expos-concerts/pays/france/haut-de-france/nord/lille/"
          },
          {
            "name": "Info-Lux",
            "url": "https://www.info-lux.com/que-faire-a-lille-ce-mois-ci-agenda-evenements/pays/france/haut-de-france/nord/lille/"
          }
        ]
      },
      {
        "id": "lil-2026-villa-cavrois",
        "date": "2026-12-30",
        "fin": "2027-01-02",
        "titre": "Villa Cavrois (Mallet-Stevens) : visites jusqu'au 2 janvier",
        "lieu": "Villa Cavrois, Croix",
        "type": "culture",
        "note": "Accès coupe-file proposé jusqu'au 2 janvier, dès 11 € ; horaires non précisés.",
        "sources": [
          {
            "name": "Info-Lux",
            "url": "https://www.info-lux.com/que-faire-a-lille-hiver-2026-2027-sorties-expos-concerts/pays/france/haut-de-france/nord/lille/"
          }
        ]
      },
      {
        "id": "lil-2027-01-02-harry-potter-cine-concert",
        "date": "2027-01-02",
        "fin": "2027-01-03",
        "heure": "20:00",
        "titre": "Ciné-concert « Harry Potter et le Prince de Sang-Mêlé »",
        "lieu": "Zénith de Lille",
        "type": "culture",
        "note": "Samedi 2 janvier à 20 h, dimanche 3 janvier à 16 h ; de 25 à 89 €, avec le Yellow Socks Orchestra.",
        "sources": [
          {
            "name": "Info-Lux (Nouvel An à Lille)",
            "url": "https://www.info-lux.com/que-faire-nouvel-an-lille/pays/france/haut-de-france/nord/lille/"
          }
        ]
      },
      {
        "id": "lil-2027-01-03-casse-noisette",
        "date": "2027-01-03",
        "heure": "15:00",
        "titre": "Ballet « Casse-Noisette »",
        "lieu": "Grand Théâtre du Lille Grand Palais (portes à 13 h 30)",
        "type": "culture",
        "note": "De 35 à 65 €.",
        "sources": [
          {
            "name": "Info-Lux (Nouvel An à Lille)",
            "url": "https://www.info-lux.com/que-faire-nouvel-an-lille/pays/france/haut-de-france/nord/lille/"
          }
        ]
      },
      {
        "id": "lil-2027-01-08-star-trek-commandfest",
        "date": "2027-01-08",
        "fin": "2027-01-10",
        "titre": "« Magic Spotlight : Star Trek » et CommandFest Lille",
        "lieu": "Lille Grand Palais (Paris Hall)",
        "type": "culture",
        "note": "Horaires non indiqués par Lille Grand Palais.",
        "sources": [
          {
            "name": "Lille Grand Palais (agenda)",
            "url": "https://www.lillegrandpalais.com/en/event/casse-noisette-12/"
          }
        ]
      }
    ],
    "Lyon": [
      {
        "id": "lyo-2026-12-09-rue-grenette",
        "date": "2026-12-09",
        "fin": "2027-01-02",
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
        "fin": "2027-01-31",
        "titre": "Grève perlée CGT sur le réseau TCL (métros, funiculaires) : coupures quotidiennes par créneaux",
        "lieu": "Réseau TCL (métro exploité par RATP Dev Lyon)",
        "type": "greve",
        "note": "Depuis le 14 décembre, « grève perlée reconductible » de la CGT avec interruptions quotidiennes sur les métros et funiculaires. Selon DéplacementsPros (21 décembre), un préavis couvrant janvier 2027 a déjà été déposé et la perturbation durera « au moins » jusqu'à fin janvier. Revendication : 200 € bruts de plus par mois (la CGT refuse l'accord NAO à 0,9 %) ; prochaines NAO en février 2027. Le 31 décembre, selon Lyon Mag : interruptions sur les métros A et B, surtout en soirée, circulation normale à partir de 22 h. Les créneaux des jours suivants sont annoncés la veille sur tcl.fr. Métro C hors service pour panne technique, sans lien avec la grève (reprise pas attendue avant fin mars selon DéplacementsPros).",
        "sources": [
          {
            "name": "DéplacementsPros",
            "url": "https://www.deplacementspros.com/transport/greve-tcl-a-lyon-le-metro-perturbe-jusqu-a-fin-janvier"
          },
          {
            "name": "Stéphane Larue (mis à jour le 25 décembre : samedi 26)",
            "url": "https://stephanelarue.com/greve-tcl-samedi-26-le-metro-b-a-larret-de-11-h-10-a-22-h-a-lyon/"
          },
          {
            "name": "Stéphane Larue (mis à jour le 22 décembre)",
            "url": "https://stephanelarue.com/greve-tcl-mercredi-23-le-metro-b-coupe-trois-fois-a-et-d-le-soir/"
          },
          {
            "name": "Stéphane Larue (14 décembre)",
            "url": "https://stephanelarue.com/greve-tcl-a-lyon-mardi-metros-coupes-jusqua-22h-preavis-cgt-jusquau-31-decembre/"
          },
          {
            "name": "Économie Matin (12 décembre)",
            "url": "https://www.economiematin.fr/lyon-greve-tcl-14-decembre-2026-tramways-metro"
          },
          {
            "name": "Manifs en direct (21 décembre)",
            "url": "https://www.manifsendirect.fr/"
          },
          {
            "name": "Lyon Mag (15 décembre)",
            "url": "https://www.lyonmag.com/article/155459/greve-des-tcl-a-lyon-de-nouvelles-perturbations-sur-les-metros-et-funiculaires-ce-mardi"
          },
          {
            "name": "Stéphane Larue (19 décembre)",
            "url": "https://stephanelarue.com/greve-tcl-ratp-dev-renvoie-les-hausses-de-salaire-a-fevrier-metros-coupes-samedi/"
          },
          {
            "name": "Lyon Mag (grève TCL)",
            "url": "https://www.lyonmag.com/tags/10440/greve-tcl"
          }
        ]
      },
      {
        "id": "lyo-2026-fille-madame-angot",
        "date": "2026-12-14",
        "fin": "2027-01-03",
        "titre": "« La Fille de Madame Angot » (opérette de Lecocq)",
        "lieu": "Opéra national de Lyon",
        "type": "culture",
        "note": "Horaires non précisés dans la source.",
        "sources": [
          {
            "name": "Ville de Lyon (carte Lyon Culture)",
            "url": "https://www.lyon.fr/actualite/culture/une-fin-dannee-festive-avec-la-carte-lyon-culture"
          }
        ]
      },
      {
        "id": "lyo-2026-biennale-art-contemporain",
        "date": "2026-12-26",
        "fin": "2027-01-03",
        "titre": "Biennale d'art contemporain de Lyon 2026 (derniers jours)",
        "lieu": "Anciennes usines Fagor, Lyon-Gerland, et autres lieux",
        "type": "culture",
        "note": "En cours, jusqu'au 3 janvier ; date d'ouverture non reprise ici. Horaires non précisés dans la source.",
        "sources": [
          {
            "name": "JDS Lyon (24 décembre)",
            "url": "https://www.jds.fr/lyon/agenda/lyon-notre-selection-de-sorties-du-week-end-de-noel-du-25-au-27-decembre-2026-1908249_A"
          }
        ]
      },
      {
        "id": "lyo-2026-12-28-rikiki-contes",
        "date": "2026-12-28",
        "fin": "2027-01-02",
        "titre": "« Contes d'hiver » (4-10 ans) et « Riquiquis » (1-5 ans)",
        "lieu": "Théâtre Rikiki, Lyon",
        "type": "culture",
        "note": "Horaires non précisés dans les sources.",
        "sources": [
          {
            "name": "Ville de Lyon",
            "url": "https://www.lyon.fr/actualite/culture/les-vacances-de-noel-cote-culture"
          },
          {
            "name": "ONlyon Tourisme",
            "url": "https://www.visiterlyon.com/sortir/l-agenda/bon-plan/que-faire-pendant-les-vacances-de-noel-a-lyon"
          }
        ]
      },
      {
        "id": "lyo-2026-airt-de-famille",
        "date": "2026-12-28",
        "fin": "2027-01-03",
        "titre": "Exposition « Airt de famille »",
        "lieu": "Toits de Perrache, Lyon",
        "type": "culture",
        "note": "En cours, jusqu'au 3 janvier ; dès 3 ans. Horaires non précisés.",
        "sources": [
          {
            "name": "Ville de Lyon",
            "url": "https://www.lyon.fr/actualite/culture/les-vacances-de-noel-cote-culture"
          }
        ]
      },
      {
        "id": "lyo-2027-01-04-voeux-maire",
        "date": "2027-01-04",
        "heure": "18:30",
        "titre": "Vœux du maire de Lyon aux habitants : « Fêtez la nouvelle année à l'hôtel de ville ! »",
        "lieu": "Hôtel de ville, entrée place des Terreaux (1er) ; portes à 17 h 30",
        "type": "institution",
        "note": "Discours du maire traduit en langue des signes, puis animations. Inscription obligatoire : la page indique « Complet ».",
        "sources": [
          {
            "name": "Ville de Lyon",
            "url": "https://www.lyon.fr/evenement/animation/fetez-la-nouvelle-annee-lhotel-de-ville"
          }
        ]
      },
      {
        "id": "lyo-2027-01-09-harry-potter-cine-concert",
        "date": "2027-01-09",
        "heure": "20:00",
        "titre": "Ciné-concert « Harry Potter et le Prince de sang-mêlé »",
        "lieu": "Halle Tony Garnier, 20 place des Docteurs-Charles-et-Christophe-Mérieux (7e)",
        "type": "culture",
        "note": "Plein tarif de 25 à 89 €.",
        "sources": [
          {
            "name": "Only Lyon Tourisme",
            "url": "https://www.visiterlyon.com/sortir/l-agenda/musique-concerts/harry-potter-et-le-prince-de-sang-mele-en-cine-concert"
          }
        ]
      }
    ],
    "Marseille": [
      {
        "id": "mrs-2026-foire-santons",
        "date": "2026-11-14",
        "fin": "2027-01-03",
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
          },
          {
            "name": "Marseille Tourisme (Noël)",
            "url": "https://www.marseille-tourisme.com/vivez-marseille-blog/le-blog-marseille-a-la-carte/animations-noel-marseille/"
          }
        ],
        "note": "Tous les jours 10 h - 19 h, jusqu'à 20 h les vendredis et samedis."
      },
      {
        "id": "mrs-2026-marche-noel",
        "date": "2026-11-28",
        "fin": "2027-01-03",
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
          },
          {
            "name": "Marseille Tourisme (Noël)",
            "url": "https://www.marseille-tourisme.com/vivez-marseille-blog/le-blog-marseille-a-la-carte/animations-noel-marseille/"
          }
        ],
        "note": "Tous les jours, ouverture à 10 h selon Médiaterranée et Fréquence Sud, à 10 h 30 selon Marseille Tourisme ; fermeture à 20 h, 21 h les vendredis et samedis."
      },
      {
        "id": "mrs-2026-patinoire-j4",
        "date": "2026-12-12",
        "fin": "2027-01-03",
        "titre": "Patinoire et piste de luge du J4",
        "lieu": "Esplanade Gisèle-Halimi (J4, 2e)",
        "type": "culture",
        "sources": [
          {
            "name": "Fréquence Sud",
            "url": "https://www.frequence-sud.fr/art-24100-les_festivites_de_noel_a_marseille__marche_de_noel__patinoire__feu_d_artifice_et_drones____decouvrez_le_programme_2026_marseille"
          },
          {
            "name": "Marseille Tourisme (Noël)",
            "url": "https://www.marseille-tourisme.com/vivez-marseille-blog/le-blog-marseille-a-la-carte/animations-noel-marseille/"
          }
        ]
      },
      {
        "id": "mrs-2027-01-04-imperial-heritage-ballet",
        "date": "2027-01-04",
        "heure": "20:00",
        "titre": "« Le Lac des cygnes » par l'Imperial Heritage Ballet",
        "lieu": "Le Cepac Silo, 35 quai du Lazaret (2e)",
        "type": "culture",
        "note": "De 33 à 58 € selon l'office de tourisme ; programme non détaillé.",
        "sources": [
          {
            "name": "Marseille Tourisme",
            "url": "https://www.marseille-tourisme.com/de/erleben-sie-marseille/veranstaltungskalender-fuer-marseille/imperial-heritage-ballet-marseille-2eme-de-6476499/"
          },
          {
            "name": "JDS (Le Cepac Silo)",
            "url": "https://www.jds.fr/marseille/spectacles/danse/le-lac-des-cygnes-imperial-heritage-ballet-1555209_A"
          }
        ]
      },
      {
        "id": "mrs-2027-01-08-verino",
        "date": "2027-01-08",
        "heure": "20:00",
        "titre": "Humour : Vérino, « Rodéo »",
        "lieu": "Le Cepac Silo, 35 quai du Lazaret (2e)",
        "type": "culture",
        "note": "Prix non indiqué dans la source.",
        "sources": [
          {
            "name": "JDS",
            "url": "https://www.jds.fr/marseille/spectacles/humour/verino-rodeo-tournee-1611711_A"
          }
        ]
      },
      {
        "id": "mrs-2027-01-08-monte-cristo-annule",
        "date": "2027-01-08",
        "heure": "20:00",
        "titre": "« Monte Cristo, le spectacle musical » : représentation annoncée annulée",
        "lieu": "Le Dôme, 48 avenue de Saint-Just (4e)",
        "type": "culture",
        "note": "Affiché « Annulé » par Infoconcert ; raison non précisée.",
        "sources": [
          {
            "name": "Infoconcert",
            "url": "https://www.infoconcert.com/concerts/concert-monte-cristo-le-spectacle-musical-marseille-1864485"
          }
        ]
      },
      {
        "id": "mrs-2027-01-09-mariza",
        "date": "2027-01-09",
        "heure": "20:00",
        "titre": "Concert de Mariza (fado)",
        "lieu": "Le Cepac Silo, 35 quai du Lazaret (2e)",
        "type": "culture",
        "note": "Prix non indiqué dans la source.",
        "sources": [
          {
            "name": "JDS",
            "url": "https://www.jds.fr/marseille/concerts/pop-folk/mariza-1513233_A"
          }
        ]
      }
    ],
    "Toulouse": [
      {
        "id": "tls-2026-patinoire-capitole",
        "date": "2026-11-26",
        "fin": "2027-01-03",
        "heure": "10:30",
        "titre": "Patinoire de Noël (250 m²)",
        "lieu": "Place du Capitole (10 h 30 - 21 h, 22 h les vendredis et samedis)",
        "type": "culture",
        "note": "Les 24 et 27 décembre 10 h 30 - 19 h, le 25 décembre 14 h - 21 h. 5 € (3 € moins de 6 ans, 2 € demandeurs d'emploi).",
        "sources": [
          {
            "name": "Toulouse Métropole (animations de Noël)",
            "url": "https://metropole.toulouse.fr/actualites/les-animations-de-noel-toulouse"
          }
        ]
      },
      {
        "id": "tls-2026-cirque-noel",
        "date": "2026-12-23",
        "fin": "2027-01-03",
        "titre": "Cirque de Noël",
        "lieu": "Hippodrome de la Cépière",
        "type": "culture",
        "note": "Selon Toulouse Tourisme, « Grand Cirque de Noël » avec des séances du 28 décembre au 3 janvier (4-12 ans) ; selon la Mairie, du 1er décembre au 15 janvier. Horaires non précisés.",
        "sources": [
          {
            "name": "Toulouse Tourisme",
            "url": "https://www.toulouse-tourisme.com/agenda/grand-cirque-de-noel-de-toulouse/"
          },
          {
            "name": "Mairie de Toulouse",
            "url": "https://metropole.toulouse.fr/actualites/les-animations-de-noel-toulouse"
          },
          {
            "name": "Toulouse Tourisme (agenda)",
            "url": "https://www.toulouse-tourisme.com/sortir-a-toulouse/"
          }
        ]
      },
      {
        "id": "tls-2026-12-30-banquise-emotions",
        "date": "2026-12-30",
        "fin": "2027-01-03",
        "titre": "Conte « La banquise aux émotions » (jeune public)",
        "lieu": "Théâtre de la Violette",
        "type": "culture",
        "note": "Horaires non précisés dans la source.",
        "sources": [
          {
            "name": "Toulouse Métropole (vacances de Noël)",
            "url": "https://metropole.toulouse.fr/actualites/le-plein-de-sorties-pour-les-vacances-de-noel"
          }
        ]
      },
      {
        "id": "tls-2026-12-31-concert-nouvel-an",
        "date": "2026-12-31",
        "fin": "2027-01-02",
        "heure": "20:00",
        "titre": "Concerts du Nouvel An à la Halle aux Grains",
        "lieu": "Halle aux Grains, 1 place Dupuy",
        "type": "culture",
        "note": "31 décembre 20 h - 22 h, 1er janvier 18 h - 20 h, 2 janvier 20 h - 22 h. Tarif adulte de 5 à 68 €.",
        "sources": [
          {
            "name": "Toulouse Tourisme",
            "url": "https://www.toulouse-tourisme.com/agenda/concerts-du-nouvel-an/"
          },
          {
            "name": "Unidivers",
            "url": "https://unidivers.fr/event/concerts-du-nouvel-an-toulouse-haute-garonne-2026-12-31/"
          },
          {
            "name": "Stéphane Larue (réveillon à Toulouse, 18 décembre)",
            "url": "https://stephanelarue.com/reveillon-du-nouvel-an-2026-a-toulouse-les-soirees-et-sorties-du-31-decembre/"
          },
          {
            "name": "Toulouse Métropole (vacances de Noël, mis à jour le 16 décembre)",
            "url": "https://metropole.toulouse.fr/actualites/le-plein-de-sorties-pour-les-vacances-de-noel"
          }
        ]
      },
      {
        "id": "tls-2027-01-03-musees-gratuits",
        "date": "2027-01-03",
        "titre": "Musées et monuments gratuits (premier dimanche du mois)",
        "lieu": "Musées et monuments municipaux de Toulouse",
        "type": "culture",
        "sources": [
          {
            "name": "Toulouse Tourisme",
            "url": "https://www.toulouse-tourisme.com/agenda/les-musees-et-monuments-sont-gratuits/"
          }
        ]
      },
      {
        "id": "tls-2027-01-03-divaddy",
        "date": "2027-01-03",
        "titre": "Le Div'Addy Quartet : soul et gospel",
        "lieu": "Église Saint-Aubin",
        "type": "culture",
        "note": "Horaire et prix non précisés dans la source.",
        "sources": [
          {
            "name": "Toulouse Tourisme",
            "url": "https://www.toulouse-tourisme.com/agenda/le-divaddy-quartet-chants-de-la-musique-soul-et-gospel/"
          }
        ]
      },
      {
        "id": "tls-2027-01-05-one-night-queen",
        "date": "2027-01-05",
        "titre": "« One Night of Queen », concert hommage",
        "lieu": "Zénith Toulouse Métropole",
        "type": "culture",
        "note": "Horaire et prix non précisés dans la source.",
        "sources": [
          {
            "name": "Toulouse Tourisme",
            "url": "https://www.toulouse-tourisme.com/sortir-a-toulouse/"
          }
        ]
      },
      {
        "id": "tls-2027-01-06-voeux-moudenc",
        "date": "2027-01-06",
        "heure": "18:30",
        "titre": "Vœux 2027 du maire Jean-Luc Moudenc aux habitants des quartiers Est (première des dix rencontres)",
        "lieu": "Cité de l'espace, avenue Jean-Gonord",
        "type": "institution",
        "note": "Première d'une tournée de dix rencontres dans les quartiers du 6 au 29 janvier (prochaine le 8 janvier à Lafourguette), « à partir de 18 h 30 », discours interprété en LSF. La Ville précise que les dates peuvent être modifiées.",
        "sources": [
          {
            "name": "Toulouse Métropole (agenda)",
            "url": "https://metropole.toulouse.fr/agenda/voeux-2027-le-maire-votre-rencontre"
          },
          {
            "name": "Toulouse Métropole (actualités)",
            "url": "https://metropole.toulouse.fr/actualites/voeux-le-maire-la-rencontre-des-habitants"
          }
        ]
      },
      {
        "id": "tls-2027-01-07-festival-spirale",
        "date": "2027-01-07",
        "fin": "2027-01-30",
        "titre": "Festival Spirale #4 (concerts : 5 lieux, 7 dates, 25 artistes)",
        "lieu": "Plusieurs lieux de Toulouse (Metronum, Théâtre des Mazades, Espace Boris-Vian, centres commerciaux Saint-Simon et Ernest-Renan)",
        "type": "culture",
        "note": "Du 7 au 30 janvier selon Toulouse Tourisme, qui ne détaille ni les dates de chaque concert ni les horaires.",
        "sources": [
          {
            "name": "Toulouse Tourisme",
            "url": "https://www.toulouse-tourisme.com/en/agenda/festival-spirale-4/"
          }
        ]
      },
      {
        "id": "tls-2027-01-07-therapie-macron",
        "date": "2027-01-07",
        "heure": "20:00",
        "titre": "Théâtre : « La Thérapie d'Emmanuel Macron »",
        "lieu": "Théâtre Sorano, 35 allées Jules-Guesde",
        "type": "culture",
        "note": "De 9 à 25 € selon Unidivers. La fiche donne aussi d'autres dates jusqu'au 8 ou au 9 janvier : dates suivantes à confirmer.",
        "sources": [
          {
            "name": "Unidivers",
            "url": "https://unidivers.fr/event/la-therapie-demmanuel-macron-toulouse-haute-garonne-2027-01-07/"
          }
        ]
      },
      {
        "id": "tls-2027-01-08-voeux-lafourguette",
        "date": "2027-01-08",
        "heure": "18:30",
        "titre": "Vœux 2027 du maire Jean-Luc Moudenc aux habitants des quartiers Sud",
        "lieu": "Salle des fêtes de Lafourguette, 28 rue de Gironis",
        "type": "institution",
        "note": "18 h 30 - 20 h 30, entrée gratuite. Prochaine rencontre le 11 janvier au gymnase de Lardenne.",
        "sources": [
          {
            "name": "Mairie de Toulouse",
            "url": "https://metropole.toulouse.fr/agenda/voeux-2027-le-maire-votre-rencontre-0"
          }
        ]
      }
    ]
  }
};
