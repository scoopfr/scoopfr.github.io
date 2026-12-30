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
  "updated": "2026-12-30T09:05:00+01:00",
  "from": "2026-12-30",
  "to": "2027-01-06",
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
        "id": "bdx-2026-12-31-improvidence",
        "date": "2026-12-31",
        "fin": "2027-01-01",
        "titre": "« Le Réveillon de l'Improvidence », spectacle d'improvisation",
        "lieu": "Théâtre Improvidence, Bordeaux",
        "type": "culture",
        "note": "Heure et prix non indiqués dans la source.",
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
        "note": "Sept séances selon JDS : 1er janvier à 17 h, 2 janvier à 14 h et 19 h, puis 14 h du 3 au 6 janvier. De 69 à 165 € selon les catégories.",
        "sources": [
          {
            "name": "JDS Bordeaux (24 décembre)",
            "url": "https://www.jds.fr/bordeaux/agenda/10-idees-sympa-pour-ce-week-end-de-noel-a-bordeaux-du-25-au-27-decembre-2026-1908258_A"
          }
        ],
        "heure": "17:00"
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
        "fin": "2027-01-04",
        "titre": "RER B interrompu entre Antony et Le Guichet (Orsay) après un incendie à Massy-Palaiseau",
        "lieu": "RER B, entre Antony et Le Guichet (bus de remplacement avec changement à Massy-Palaiseau)",
        "type": "autre",
        "note": "Incendie le 19 décembre dans un local technique de la gare de Massy-Palaiseau. Selon la RATP (mise à jour du 26 décembre, 20 h), la circulation « ne pourra pas reprendre en début de semaine prochaine », aucune date de reprise n'est annoncée et un nouveau point sera fait en début de semaine ; la reprise se fera d'abord avec une offre réduite, la remise en état complète prendra « plusieurs semaines ». Stéphane Larue (mise à jour du 25 décembre) évoquait une reprise « au plus tôt » le lundi 28 décembre, d'après France 3 : information dépassée par l'annonce de la RATP. Bus de remplacement entre La Croix-de-Berny et Le Guichet avec changement à Massy-Palaiseau (toutes les 5 à 6 minutes en heure de pointe, 10 à 15 minutes en heure creuse) ; Orlyval sans surcoût depuis Antony pour les passes Navigo. La date de fin indiquée ici n'est que celle de la fenêtre de l'agenda.",
        "sources": [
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
        "id": "par-2026-12-27-greve-opera",
        "date": "2026-12-27",
        "fin": "2026-12-31",
        "titre": "Grève à l'Opéra de Paris (Sud Spectacle) : préavis jusqu'au 31 décembre",
        "lieu": "Opéra national de Paris (Palais Garnier et Opéra Bastille)",
        "type": "greve",
        "note": "L'Opéra prévient que « les spectacles sont susceptibles d'être impactés » jusqu'au 31 décembre. 11 représentations annulées depuis le 27 novembre selon Stéphane Larue (21 décembre). Les représentations de « Turandot » étaient prévues jusqu'au 27 décembre selon The Violin Channel. Les sources ne disent pas si le préavis est prolongé après le 31 décembre. Selon Sortir à Paris (mise à jour du 22 décembre), « Rituels » (Bastille) et « Pulsations » (Garnier) restent programmés les 28, 29, 30 et 31 décembre puis le 2 janvier, « prévus mais non garantis » ; pertes estimées à 3,6 millions d'euros par la direction, qui chiffre les grévistes à 2 à 5 % du personnel.",
        "sources": [
          {
            "name": "Opéra national de Paris",
            "url": "https://www.operadeparis.fr/info/message-aux-spectateurs-de-turandot"
          },
          {
            "name": "Stéphane Larue",
            "url": "https://stephanelarue.com/opera-de-paris-la-greve-touche-une-neuvieme-journee-11-spectacles-annules/"
          },
          {
            "name": "Sortir à Paris",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/360011-things-to-do-in-paris-on-thursday-december-31-2026-outings-and-events-of-the-day"
          },
          {
            "name": "The Violin Channel",
            "url": "https://theviolinchannel.com/opera-de-paris-cancels-turandot-after-further-strike-action/"
          },
          {
            "name": "Sortir à Paris (grève à l'Opéra, 22 décembre)",
            "url": "https://www.sortiraparis.com/de/nachricht/in-paris/articles/362105-streik-an-der-pariser-oper-reihenweise-absagen-im-palais-garnier-und-in-der-opera-bastille"
          }
        ]
      },
      {
        "id": "par-2026-odyssee-lumineuse",
        "date": "2026-12-28",
        "fin": "2027-01-04",
        "titre": "« L'Odyssée lumineuse », parcours illuminé",
        "lieu": "Parc floral de Paris (bois de Vincennes, 12e)",
        "type": "culture",
        "note": "Du 14 novembre 2026 au 24 janvier 2027 selon Sortir à Paris ; horaires non précisés dans la source.",
        "sources": [
          {
            "name": "Sortir à Paris",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/361690-what-to-do-in-paris-on-friday-january-1-2027-events-and-outings-on-the-day"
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
        "id": "par-2026-12-30-ordinary-hero",
        "date": "2026-12-30",
        "titre": "Projection gratuite de « Ordinary Hero » (VOSTFR)",
        "lieu": "Centre culturel de Chine à Paris",
        "type": "culture",
        "note": "Réservation obligatoire ; horaire non précisé dans la source.",
        "sources": [
          {
            "name": "Sortir à Paris (30 décembre)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/360009-what-to-do-in-paris-on-wednesday-december-30-2026-outings-and-events-of-the-day"
          }
        ]
      },
      {
        "id": "par-2026-12-30-choeurs-saint-sulpice",
        "date": "2026-12-30",
        "heure": "15:00",
        "titre": "Concert gratuit de chœurs américains (chants de Noël, musique sacrée, spirituals)",
        "lieu": "Église Saint-Sulpice (6e), entrée libre",
        "type": "culture",
        "note": "Près de 50 chanteurs. Article signalé comme sponsorisé par Sortir à Paris.",
        "sources": [
          {
            "name": "Sortir à Paris (30 décembre)",
            "url": "https://www.sortiraparis.com/en/news/in-paris/guides/360009-what-to-do-in-paris-on-wednesday-december-30-2026-outings-and-events-of-the-day"
          }
        ]
      },
      {
        "id": "par-2026-12-31-champs-elysees",
        "date": "2026-12-31",
        "heure": "23:50",
        "titre": "Nouvel An sur les Champs-Élysées : vidéo-mapping sur l'Arc de Triomphe et feu d'artifice « Paris infini »",
        "lieu": "Avenue des Champs-Élysées et place de l'Étoile (8e), accès dès 19 h, gratuit",
        "type": "culture",
        "note": "Premier réveillon du maire Emmanuel Grégoire. Vers 23 h 50, spectacle en cinq actes projeté sur l'Arc de Triomphe (voix de Marina Viotti), puis compte à rebours et feu d'artifice. Avenue fermée à la circulation ; certaines stations de métro fermées (liste non vérifiée ici). Diffusion en direct sur France 2.",
        "sources": [
          {
            "name": "Time Out Paris (10 décembre)",
            "url": "https://www.timeout.fr/paris/actualites/dix-minutes-de-feu-dartifice-et-un-arc-de-triomphe-metamorphose-voila-ce-qui-vous-attend-sur-les-champs-elysees-le-31-decembre-121026"
          },
          {
            "name": "Sortir à Paris (mis à jour le 21 décembre)",
            "url": "https://www.sortiraparis.com/en/news/christmas-and-holidays/articles/68304-new-year-s-eve-2027-on-the-champs-elysees-fireworks-and-projection-mapping-at-the-arc-de-triomphe"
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
        "id": "par-2027-01-06-soldes",
        "date": "2027-01-06",
        "titre": "Début des soldes d'hiver (jusqu'au 2 février)",
        "lieu": "Commerces de Paris et de presque toute la France",
        "type": "autre",
        "note": "Du mercredi 6 janvier au mardi 2 février selon The Local ; dès le 4 janvier dans quatre départements frontaliers de l'Est.",
        "sources": [
          {
            "name": "The Local",
            "url": "https://www.thelocal.fr/20261222/what-changes-in-france-in-2027"
          }
        ]
      }
    ],
    "Lille": [
      {
        "id": "lil-2026-marche-noel",
        "date": "2026-11-18",
        "fin": "2026-12-30",
        "titre": "Marché de Noël",
        "lieu": "Place Rihour (jusqu'au 30 décembre, entrée libre)",
        "type": "culture",
        "note": "Lundi-jeudi et dimanche 11 h - 20 h 30, vendredi-samedi 11 h - 22 h ; fermeture à 18 h le 24 décembre, fermé le 25. Selon JDS : le 26 décembre 11 h - 22 h, le 27 décembre 11 h - 20 h 30.",
        "sources": [
          {
            "name": "JDS Lille (24 décembre)",
            "url": "https://www.jds.fr/lille/agenda/9-idees-sorties-pour-ce-week-end-de-noel-a-lille-du-25-au-27-decembre-2026-1908253_A"
          },
          {
            "name": "Lille Addict (21-27 décembre)",
            "url": "https://lilleaddict.fr/actus-lille/que-faire-a-lille-et-aux-alentours-du-21-au-27-decembre-2026.html"
          },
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
        "note": "Exposition en cours, jusqu'au 8 janvier selon les deux pages d'Info-Lux (3 janvier selon la fiche suivie jusqu'ici : à vérifier). Info-Lux (article Nouvel An, d'après lille3000) donne le 3 janvier, mercredi-dimanche 11 h - 18 h, ouvert les 31 décembre et 1er janvier.",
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
        "id": "lil-2026-12-31-pere-noel-ordure",
        "date": "2026-12-31",
        "titre": "« Le père Noël est une ordure » au Théâtre Sébastopol",
        "lieu": "Théâtre Sébastopol, Lille",
        "type": "culture",
        "note": "Horaire et prix non précisés dans la source.",
        "sources": [
          {
            "name": "Info-Lux",
            "url": "https://www.info-lux.com/que-faire-a-lille-ce-mois-ci-agenda-evenements/pays/france/haut-de-france/nord/lille/"
          }
        ]
      },
      {
        "id": "lil-2026-12-31-metro-nuit",
        "date": "2026-12-31",
        "fin": "2027-01-01",
        "titre": "Nuit du réveillon : métro Ilévia toute la nuit",
        "lieu": "Réseau Ilévia (métro, tramways R et T)",
        "type": "autre",
        "note": "Selon Info-Lux (d'après Ilévia) : métro et tramways toute la nuit du 31 décembre au 1er janvier, bus de nuit N1 hors service.",
        "sources": [
          {
            "name": "Info-Lux (Nouvel An à Lille)",
            "url": "https://www.info-lux.com/que-faire-nouvel-an-lille/pays/france/haut-de-france/nord/lille/"
          }
        ]
      },
      {
        "id": "lil-2026-12-31-saint-so",
        "date": "2026-12-31",
        "heure": "21:00",
        "titre": "Soirée gratuite du Nouvel An (house et techno) à la gare Saint-Sauveur",
        "lieu": "Bistrot de St So, 17 boulevard Jean-Baptiste-Lebas",
        "type": "culture",
        "note": "Entrée gratuite, organisée par La Bonne Fête et System-D. Aucun feu d'artifice annoncé à Lille selon la source.",
        "sources": [
          {
            "name": "Évous (Nouvel An 2027 en France)",
            "url": "https://www.evous.fr/Guides-France/nouvel-an-en-France-les-meilleurs-reveillons-villes-par-villes/"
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
      }
    ],
    "Lyon": [
      {
        "id": "lyo-2026-12-09-greve-metropole",
        "date": "2026-12-09",
        "fin": "2026-12-31",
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
        "note": "Depuis le 14 décembre, « grève perlée reconductible » de la CGT avec interruptions quotidiennes sur les métros et funiculaires. Selon DéplacementsPros (21 décembre), un préavis couvrant janvier 2027 a déjà été déposé et la perturbation durera « au moins » jusqu'à fin janvier ; préavis CGT jusqu'au 31 décembre selon Stéphane Larue. Revendication : 200 euros brut de plus par mois (la CGT refuse l'accord NAO à 0,9 %) ; prochaines NAO en février 2027. Créneaux des 28 au 31 décembre non publiés dans nos sources : ils sont annoncés la veille sur tcl.fr. Métro C hors service pour panne technique, sans lien avec la grève (reprise pas attendue avant fin mars selon DéplacementsPros). Selon DéplacementsPros (21 décembre), un préavis couvre janvier : vigilance « jusqu'au moins fin janvier 2027 ». Revendication : 200 € bruts par mois (la CGT refuse l'accord NAO à 0,9 %). Ligne C hors service pour panne technique, pas avant fin mars.",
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
            "name": "DéplacementsPros",
            "url": "https://www.deplacementspros.com/transport/greve-tcl-a-lyon-le-metro-perturbe-jusqu-a-fin-janvier"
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
        "id": "lyo-2026-12-22-coup-fatal",
        "date": "2026-12-22",
        "fin": "2026-12-31",
        "titre": "« Coup Fatal », show-concert",
        "lieu": "Théâtre des Célestins",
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
        "id": "lyo-2026-12-29-antichambre",
        "date": "2026-12-29",
        "fin": "2026-12-31",
        "titre": "« Antichambre » (Stereoptik), dès 8 ans",
        "lieu": "Théâtre des Célestins",
        "type": "culture",
        "note": "Horaires non précisés dans la source.",
        "sources": [
          {
            "name": "Ville de Lyon",
            "url": "https://www.lyon.fr/actualite/culture/les-vacances-de-noel-cote-culture"
          }
        ]
      },
      {
        "id": "lyo-2026-12-30-soierie-vivante",
        "date": "2026-12-30",
        "fin": "2026-12-31",
        "titre": "Séances de tissage de Noël (dès 7 ans)",
        "lieu": "Soierie Vivante, Lyon (Croix-Rousse)",
        "type": "culture",
        "note": "Horaires non précisés dans la source.",
        "sources": [
          {
            "name": "ONlyon Tourisme",
            "url": "https://www.visiterlyon.com/sortir/l-agenda/bon-plan/que-faire-pendant-les-vacances-de-noel-a-lyon"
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
        "id": "mrs-2026-12-30-hockey-spartiates-nice",
        "date": "2026-12-30",
        "titre": "Hockey sur glace : Spartiates de Marseille - Nice",
        "lieu": "Marseille 10e (adresse non précisée dans la source)",
        "type": "sport",
        "note": "Horaire non précisé ; l'agenda de l'office de tourisme couvre la période du 19 décembre 2026 au 4 janvier 2027.",
        "sources": [
          {
            "name": "Office de tourisme de Marseille (vacances de Noël)",
            "url": "https://www.marseille-tourisme.com/vivez-marseille-blog/le-blog-marseille-a-la-carte/idees-de-sorties-pour-les-vacances-de-noel-a-marseille/"
          }
        ]
      },
      {
        "id": "mrs-2026-12-30-borely",
        "date": "2026-12-30",
        "titre": "Visite en famille « Les routes de l'exotisme »",
        "lieu": "Musée Borély (8e)",
        "type": "culture",
        "note": "Horaire non précisé dans la source.",
        "sources": [
          {
            "name": "Marseille Tourisme",
            "url": "https://www.marseille-tourisme.com/vivez-marseille-blog/le-blog-marseille-a-la-carte/idees-de-sorties-pour-les-vacances-de-noel-a-marseille/"
          }
        ]
      },
      {
        "id": "mrs-2026-12-30-cantini",
        "date": "2026-12-30",
        "titre": "Balade contée « Se souvenir des contours »",
        "lieu": "Musée Cantini (6e)",
        "type": "culture",
        "note": "Horaire non précisé dans la source.",
        "sources": [
          {
            "name": "Marseille Tourisme",
            "url": "https://www.marseille-tourisme.com/vivez-marseille-blog/le-blog-marseille-a-la-carte/idees-de-sorties-pour-les-vacances-de-noel-a-marseille/"
          }
        ]
      },
      {
        "id": "mrs-2026-12-31-friche-belle-de-mai",
        "date": "2026-12-31",
        "titre": "Réveillon à la Friche la Belle de Mai : 8 heures de musique non-stop",
        "lieu": "Friche la Belle de Mai, 41 rue Jobin (3e)",
        "type": "culture",
        "note": "« New Year XXL Act II », entrée 31,99 € selon Le Bonbon ; horaire non indiqué. Aucun feu d'artifice annoncé à Marseille pour le réveillon selon Médiaterranée (27 décembre).",
        "sources": [
          {
            "name": "Marseille Tourisme (mis à jour le 22 décembre)",
            "url": "https://www.marseille-tourisme.com/vivez-marseille-blog/le-blog-marseille-a-la-carte/ou-feter-le-jour-de-lan/"
          },
          {
            "name": "Fréquence Sud",
            "url": "https://www.frequence-sud.fr/art-107567-drones_et_feu_d_artifice_sur_le_vieux-port__rendez-vous_le_dimanche_20_decembre_a_19h_a_marseille_marseille"
          },
          {
            "name": "Le Bonbon Marseille",
            "url": "https://lebonbon.fr/marseille/news/nouvel-an-2027-a-marseille-8-meilleures-soirees-31-decembre/"
          },
          {
            "name": "Médiaterranée",
            "url": "https://www.mediaterranee.com/2772026-ou-voir-un-feu-dartifice-pres-de-marseille-le-soir-du-31-decembre.html"
          }
        ]
      },
      {
        "id": "mrs-2026-12-31-perichole",
        "date": "2026-12-31",
        "heure": "20:00",
        "titre": "« La Périchole » (Offenbach) pour le réveillon",
        "lieu": "Opéra de Marseille, 2 rue Molière (1er)",
        "type": "culture",
        "note": "Prix non indiqué dans la source.",
        "sources": [
          {
            "name": "Marseille Tourisme (où fêter le Nouvel An, mis à jour le 22 décembre)",
            "url": "https://www.marseille-tourisme.com/vivez-marseille-blog/le-blog-marseille-a-la-carte/ou-feter-le-jour-de-lan/"
          }
        ]
      },
      {
        "id": "mrs-2026-12-31-palais-bourse",
        "date": "2026-12-31",
        "heure": "20:00",
        "titre": "Réveillon : soirée disco au Palais de la Bourse",
        "lieu": "Palais de la Bourse (1er)",
        "type": "culture",
        "note": "Avec le Cabaret-Théâtre L'étoile bleue ; prix non indiqué dans la source.",
        "sources": [
          {
            "name": "Stéphane Larue (réveillon à Marseille, 18 décembre)",
            "url": "https://stephanelarue.com/reveillon-du-nouvel-an-2026-a-marseille-les-soirees-et-sorties-du-31-decembre/"
          }
        ]
      },
      {
        "id": "mrs-2026-12-31-station-des-amis",
        "date": "2026-12-31",
        "heure": "20:00",
        "titre": "Réveillon avec DJ et food trucks à La Station des Amis",
        "lieu": "La Station des Amis, Pointe-Rouge (8e)",
        "type": "culture",
        "note": "De 20 h à 6 h selon Le Bonbon (30 à 35 €).",
        "sources": [
          {
            "name": "Le Bonbon Marseille",
            "url": "https://lebonbon.fr/marseille/news/nouvel-an-2027-a-marseille-8-meilleures-soirees-31-decembre/"
          }
        ]
      },
      {
        "id": "mrs-2026-12-31-frequence-rnb",
        "date": "2026-12-31",
        "heure": "22:00",
        "titre": "« R&B 31 Party » pour le réveillon",
        "lieu": "Fréquence, 31-33 rue d'Endoume (7e)",
        "type": "culture",
        "note": "De 22 h à 2 h, entrée 15 €.",
        "sources": [
          {
            "name": "Le Bonbon Marseille",
            "url": "https://lebonbon.fr/marseille/news/nouvel-an-2027-a-marseille-8-meilleures-soirees-31-decembre/"
          }
        ]
      },
      {
        "id": "mrs-2026-12-31-chapiteau",
        "date": "2026-12-31",
        "heure": "22:00",
        "titre": "Réveillon « Fête vos jeux » au Chapiteau",
        "lieu": "Le Chapiteau (3e)",
        "type": "culture",
        "note": "De 22 h à 7 h, à partir de 26 € selon Le Bonbon.",
        "sources": [
          {
            "name": "Le Bonbon Marseille",
            "url": "https://lebonbon.fr/marseille/news/nouvel-an-2027-a-marseille-8-meilleures-soirees-31-decembre/"
          }
        ]
      },
      {
        "id": "mrs-2027-01-04-imperial-heritage-ballet",
        "date": "2027-01-04",
        "heure": "20:00",
        "titre": "Imperial Heritage Ballet",
        "lieu": "Le Cepac Silo, 35 quai du Lazaret (2e)",
        "type": "culture",
        "note": "De 33 à 58 € selon l'office de tourisme ; programme non détaillé.",
        "sources": [
          {
            "name": "Marseille Tourisme",
            "url": "https://www.marseille-tourisme.com/de/erleben-sie-marseille/veranstaltungskalender-fuer-marseille/imperial-heritage-ballet-marseille-2eme-de-6476499/"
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
        "id": "tls-2026-serge-pey",
        "date": "2026-12-23",
        "fin": "2026-12-31",
        "titre": "Exposition « Serge Pey : la parole des bâtons »",
        "lieu": "Bibliothèque d'étude et du patrimoine",
        "type": "culture",
        "note": "En cours, jusqu'au 31 décembre ; date d'ouverture non reprise ici.",
        "sources": [
          {
            "name": "Toulouse Tourisme (agenda)",
            "url": "https://www.toulouse-tourisme.com/sortir-a-toulouse/"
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
        "id": "tls-2026-12-29-jeux-aquatiques",
        "date": "2026-12-29",
        "fin": "2026-12-30",
        "heure": "10:00",
        "titre": "Jeux aquatiques gonflables dans les piscines municipales",
        "lieu": "Piscine Alban-Minville (29 et 30 décembre, 10 h - 16 h 30) et piscine Alex-Jany (29 décembre, 14 h - 16 h)",
        "type": "autre",
        "sources": [
          {
            "name": "Toulouse Métropole",
            "url": "https://metropole.toulouse.fr/actualites/le-plein-de-sorties-pour-les-vacances-de-noel"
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
        "id": "tls-2026-12-31-tisseo-nuit",
        "date": "2026-12-31",
        "fin": "2027-01-01",
        "titre": "Nuit du réveillon : métros A et B toute la nuit",
        "lieu": "Réseau Tisséo",
        "type": "autre",
        "note": "Selon Évous : métros A et B toute la nuit, tram T1 jusque vers 2 h, Linéo et bus jusque vers 1 h.",
        "sources": [
          {
            "name": "Évous (Nouvel An 2027 en France)",
            "url": "https://www.evous.fr/Guides-France/nouvel-an-en-France-les-meilleurs-reveillons-villes-par-villes/"
          }
        ]
      },
      {
        "id": "tls-2026-12-31-bikini",
        "date": "2026-12-31",
        "titre": "Réveillon du Nouvel An au Bikini (concert)",
        "lieu": "Le Bikini, Ramonville-Saint-Agne",
        "type": "culture",
        "note": "Horaire et prix non précisés dans la source.",
        "sources": [
          {
            "name": "Toulouse Tourisme",
            "url": "https://www.toulouse-tourisme.com/agenda/reveillon-du-nouvel-an-au-bikini/"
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
      }
    ]
  }
};
