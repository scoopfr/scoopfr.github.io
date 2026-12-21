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
  "updated": "2026-12-21T09:20:00+01:00",
  "from": "2026-12-21",
  "to": "2026-12-28",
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
          },
          {
            "name": "Ville de Bordeaux (programme de Noël)",
            "url": "https://www.bordeaux.fr/agenda/bordeaux-fete-noel-cest-tout-un-programme"
          },
          {
            "name": "Bouger à Bordeaux (21-27 décembre)",
            "url": "https://www.bougerabordeaux.com/actu/news/ou-bouger-bordeaux-21-27-decembre-2026/"
          }
        ],
        "note": "Horaires : 11 h - 21 h selon la fiche de la Ville citée jusqu'ici, 11 h - 22 h selon le programme « Bordeaux fête Noël » : à vérifier. Ouvert le 25 décembre dès 11 h."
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
          }
        ]
      },
      {
        "id": "bdx-2026-12-21-sonarela",
        "date": "2026-12-21",
        "heure": "18:00",
        "titre": "« Sonarela : Dans les yeux de Mozart », création en première mondiale",
        "lieu": "Théâtre Femina, 10 rue de Grassi (séances à 18 h et 20 h)",
        "type": "culture",
        "sources": [
          {
            "name": "Bouger à Bordeaux (21-27 décembre)",
            "url": "https://www.bougerabordeaux.com/actu/news/ou-bouger-bordeaux-21-27-decembre-2026/"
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
        "note": "Grève lancée le 13 décembre par SUD-Rail, CGT, Unsa, CFDT et FO, reconduite jusqu'au lundi 21 décembre inclus ; le préavis n'a pas de date de fin et une assemblée générale devait décider lundi 21 au matin de la suite : rien n'était tranché à 7 h 47 selon Sortir à Paris. Lundi 21 : un train sur deux en moyenne (deux sur trois aux heures de pointe) sur la ligne L, trois trains sur quatre sur le RER A entre Nanterre-Préfecture et Cergy-le-Haut / Poissy ; selon le communiqué repris par Sortir à Paris, « le trafic restera perturbé le mardi 22 décembre » sur le RER A. Prévisions du lendemain publiées chaque soir vers 17 h. Motif : le transfert d'environ 800 cheminots à la filiale SNCF Voyageurs Cœur Ouest.",
        "sources": [
          {
            "name": "Sortir à Paris (21 décembre, 7 h 47)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/articles/361174-greve-ligne-l-et-rer-a-quel-trafic-ce-lundi-21-decembre-et-apres"
          },
          {
            "name": "Sortir à Paris (perturbations du 21 au 27 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/articles/291320-metro-rer-les-perturbations-a-paris-et-ile-de-france-cette-semaine-du-21-au-27-decembre-2026"
          },
          {
            "name": "Sortir à Paris (info trafic du 21 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/articles/229644-transports-paris-metro-rer-trains"
          },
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
          }
        ]
      },
      {
        "id": "par-2026-12-19-rer-b-antony-orsay",
        "date": "2026-12-19",
        "fin": "2026-12-28",
        "titre": "RER B interrompu entre Antony et Orsay-Ville après un incendie à Massy-Palaiseau",
        "lieu": "RER B, entre Antony et Orsay-Ville (bus de remplacement)",
        "type": "autre",
        "note": "Incendie le 19 décembre dans un local technique de Massy-Palaiseau ; interruption « jusqu'à nouvel avis », sans date de reprise annoncée (la date de fin indiquée ici n'est que celle de la fenêtre de l'agenda). Par ailleurs, en semaine dès 22 h 45, le RER B est coupé entre Châtelet-Les Halles et Aéroport CDG 2 / Mitry-Claye jusqu'au 31 décembre.",
        "sources": [
          {
            "name": "Sortir à Paris (info trafic du 21 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/articles/229644-transports-paris-metro-rer-trains"
          },
          {
            "name": "Sortir à Paris (perturbations du 21 au 27 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/articles/291320-metro-rer-les-perturbations-a-paris-et-ile-de-france-cette-semaine-du-21-au-27-decembre-2026"
          }
        ]
      },
      {
        "id": "par-2026-12-21-rer-vacances",
        "date": "2026-12-21",
        "fin": "2026-12-28",
        "titre": "Vacances de Noël : offre réduite sur les RER D et E, coupures de soirée sur les RER C et D et les lignes J et R",
        "lieu": "Réseau RER et Transilien d'Île-de-France",
        "type": "autre",
        "note": "RER D : deux trains sur trois du 21 au 31 décembre sur plusieurs branches, coupures de soirée vers Creil, Corbeil et Melun du 21 au 24. RER E : un train sur deux de 9 h à 16 h en semaine du 21 décembre au 3 janvier. RER C coupé en soirée entre Austerlitz et Dourdan les 25 et 27 décembre. Bison Futé annonce des départs chargés jusqu'au jeudi 24 décembre.",
        "sources": [
          {
            "name": "Sortir à Paris (perturbations du 21 au 27 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/articles/291320-metro-rer-les-perturbations-a-paris-et-ile-de-france-cette-semaine-du-21-au-27-decembre-2026"
          },
          {
            "name": "Sortir à Paris (info trafic du 21 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/articles/229644-transports-paris-metro-rer-trains"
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
        "id": "par-2026-12-27-corrida-houilles",
        "date": "2026-12-27",
        "titre": "Corrida de Houilles (courses de 5 et 10 km)",
        "lieu": "Houilles (Yvelines), lieu de départ non précisé dans la source",
        "type": "sport",
        "note": "Inscriptions closes selon Sortir à Paris.",
        "sources": [
          {
            "name": "Sortir à Paris (semaine du 21 au 27 décembre)",
            "url": "https://www.sortiraparis.com/actualites/a-paris/guides/53380-que-faire-cette-semaine-a-paris-du-21-au-27-decembre-2026-les-sorties-incontournables"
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
        "note": "Lundi-jeudi et dimanche 11 h - 20 h 30, vendredi-samedi 11 h - 22 h ; fermeture à 18 h le 24 décembre, fermé le 25.",
        "sources": [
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
        "id": "lil-2026-12-21-collecte-glaneurs",
        "date": "2026-12-21",
        "fin": "2026-12-24",
        "titre": "Collecte solidaire de Noël au profit des bénéficiaires de la Tente des Glaneurs",
        "lieu": "La Nouvelle Aventure, 356 rue Léon-Gambetta (fermé le mercredi)",
        "type": "solidarite",
        "sources": [
          {
            "name": "Lille Addict (21-27 décembre)",
            "url": "https://lilleaddict.fr/actus-lille/que-faire-a-lille-et-aux-alentours-du-21-au-27-decembre-2026.html"
          },
          {
            "name": "Ville de Lille",
            "url": "https://www.lille.fr/Evenements/Collecte-solidaire-au-profit-des-beneficiaires-de-la-Tente-des-Glaneurs"
          }
        ]
      },
      {
        "id": "lil-2026-eclats-du-rire",
        "date": "2026-12-21",
        "fin": "2027-01-03",
        "heure": "11:00",
        "titre": "Exposition « Éclats du rire ! » (lille3000) : 154 œuvres de 103 artistes",
        "lieu": "Tripostal, 22 avenue Willy-Brandt (11 h - 18 h)",
        "type": "culture",
        "note": "Exposition en cours, date de début non précisée dans la source.",
        "sources": [
          {
            "name": "Lille Addict (21-27 décembre)",
            "url": "https://lilleaddict.fr/actus-lille/que-faire-a-lille-et-aux-alentours-du-21-au-27-decembre-2026.html"
          }
        ]
      },
      {
        "id": "lil-2026-12-21-veillee-chti",
        "date": "2026-12-21",
        "heure": "18:30",
        "titre": "Veillée de Noël en ch'ti : lectures de textes contemporains en picard",
        "lieu": "Église Saint-Benoît-Labre, 1 rue Colmar (18 h 30 - 19 h 30)",
        "type": "culture",
        "sources": [
          {
            "name": "Ville de Lille",
            "url": "https://www.lille.fr/Evenements/Veillee-de-noel-en-ch-ti-2026"
          }
        ]
      },
      {
        "id": "lil-2026-12-22-volley-tlm-toulouse",
        "date": "2026-12-22",
        "heure": "20:00",
        "titre": "Volley-ball, Ligue A (12e journée) : Tourcoing (TLM) - Toulouse",
        "lieu": "Complexe Léo-Lagrange, 9 allée de Coubertin, Tourcoing",
        "type": "sport",
        "sources": [
          {
            "name": "Lille Addict (21-27 décembre)",
            "url": "https://lilleaddict.fr/actus-lille/que-faire-a-lille-et-aux-alentours-du-21-au-27-decembre-2026.html"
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
        "fin": "2026-12-31",
        "titre": "Préavis de grève CGT sur le réseau TCL (métros, funiculaires) jusqu'au 31 décembre",
        "lieu": "Réseau TCL (métro exploité par RATP Dev Lyon)",
        "type": "greve",
        "note": "« Le préavis court jusqu'au jeudi 31 décembre : d'autres journées perturbées restent possibles pendant les fêtes. » Manifs en direct signale une grève des TCL le lundi 21 décembre (mise à jour à 7 h), sans détail des lignes touchées : vérifier sur tcl.fr, où les journées perturbées sont annoncées la veille. La CGT TCL Mode lourd réclame 200 euros brut de plus par mois.",
        "sources": [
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
          }
        ]
      },
      {
        "id": "lyo-2026-12-21-maraude-noel",
        "date": "2026-12-21",
        "heure": "15:00",
        "titre": "Maraude de Noël auprès des sans-abri",
        "lieu": "Départ : Nouvelle Acropole Lyon, 7 place Antoine-Vollon (2e)",
        "type": "solidarite",
        "sources": [
          {
            "name": "Vamos Eventos (fiche)",
            "url": "https://www.vamoseventos.com/event/maraude-de-noel-pour-les-sans-abris-fab6bb90-a3d9-4a25-b3f5-57f69efdf554"
          },
          {
            "name": "Vamos Eventos (semaine du 21 décembre)",
            "url": "https://www.vamoseventos.com/lyon/semaine/2026-12-21"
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
          }
        ],
        "note": "Tous les jours 10 h - 20 h, jusqu'à 21 h les vendredis et samedis."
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
          }
        ]
      },
      {
        "id": "mrs-2026-village-noel-palais",
        "date": "2026-12-19",
        "fin": "2026-12-26",
        "titre": "Village de Noël au Palais Longchamp, nocturne du solstice le 21 décembre",
        "lieu": "Plateau du parc Longchamp (4e)",
        "type": "culture",
        "note": "Fermé le 25 décembre. Lundi 21, nocturne jusqu'à 19 h pour voir le soleil couchant s'aligner avec le Palais Longchamp. Horaires d'ouverture non précisés. Le feu d'artifice et le spectacle de drones du week-end précédent ont été annulés (pluie et vent), sans nouvelle date connue.",
        "sources": [
          {
            "name": "Fréquence Sud",
            "url": "https://www.frequence-sud.fr/art-24100-les_festivites_de_noel_a_marseille__marche_de_noel__patinoire__feu_d_artifice_et_drones____decouvrez_le_programme_2026_marseille"
          }
        ]
      },
      {
        "id": "mrs-2026-12-23-noel-solidaire",
        "date": "2026-12-23",
        "heure": "19:00",
        "titre": "« Noël solidaire : cette année, ne passez pas Noël seul ! »",
        "lieu": "Salle des Associations (adresse à confirmer)",
        "type": "solidarite",
        "note": "L'agenda Oazis affiche deux annonces du même titre pour le 23 : l'une à 19 h, l'autre sans horaire avec « Boulevard de la République » et « Place des États-Généraux » : lieu et horaire à confirmer.",
        "sources": [
          {
            "name": "Oazis (agenda engagé Marseille)",
            "url": "https://oazis.app/sorties/marseille/engage"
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
          },
          {
            "name": "Toulouse Évous",
            "url": "https://toulouse.evous.fr/fetes-et-festivals/le-grand-marche-de-noel/"
          },
          {
            "name": "Toulouse Tourisme",
            "url": "https://www.toulouse-tourisme.com/noel-a-toulouse/les-marches-de-noel/"
          }
        ],
        "note": "10 h 30 - 21 h, jusqu'à 22 h les vendredis et samedis ; le 24 décembre 10 h 30 - 19 h, le 25 décembre 14 h - 21 h. Horaires du 24 sur les allées Jean-Jaurès divergents : 11 h - 17 h selon Toulouse Évous, 10 h 30 - 19 h selon l'office de tourisme."
      },
      {
        "id": "tls-2026-allees-enchantees",
        "date": "2026-11-28",
        "fin": "2026-12-23",
        "titre": "Les Allées enchantées, marché artisanal et solidaire",
        "lieu": "Allées Jules-Guesde (dimanche-jeudi 11 h - 19 h 30, vendredi-samedi 11 h - 21 h)",
        "type": "solidarite",
        "sources": [
          {
            "name": "Toulouse Évous",
            "url": "https://toulouse.evous.fr/fetes-et-festivals/le-grand-marche-de-noel/"
          }
        ]
      },
      {
        "id": "tls-2026-12-27-stade-toulousain-toulon",
        "date": "2026-12-27",
        "heure": "21:05",
        "titre": "Top 14 (13e journée) : Stade toulousain - RC Toulon",
        "lieu": "Stadium de Toulouse (et non Ernest-Wallon)",
        "type": "sport",
        "sources": [
          {
            "name": "Actu Alt Plus (Boxing Day du Top 14)",
            "url": "https://www.actu-alt-plus.com/le-cri-joyeux/boxing-day-2026-top-14-programme-horaires-chaine/48687/"
          }
        ]
      }
    ]
  }
};
