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
  updated: '2026-12-01T12:30:00+01:00',
  from: '2026-12-01',
  to: '2026-12-08',
  // villes suivies par la routine (l'élève en choisit une dans son Profil)
  villes: ['Paris', 'Bordeaux', 'Lille', 'Lyon', 'Marseille', 'Toulouse'],
  events: {
    'Bordeaux': [
      { id: 'bdx-2026-12-01-mobilisation', date: '2026-12-01', heure: '12:30', titre: 'Mobilisation pour les salaires : rassemblement intersyndical', lieu: 'Place de la Bourse, puis marche vers le rectorat', type: 'manifestation',
        note: 'Horaire de l\'appel intersyndical relayé par le SNES-FSU (12 h 30) ; l\'UD FO 33 annonce 14 h 30 au même endroit. À vérifier la veille.',
        sources: [{ name: 'SNES-FSU Bordeaux', url: 'https://bordeaux.snes.edu/1er-decembre-maintenir-la-pression-sur-les-revendications-salariales.html' }, { name: 'FO Gironde', url: 'https://33.force-ouvriere.org/manifestation-mardi-1er-decembre-a-14h30-place-de-la-bourse-a-bordeaux' }] },
      { id: 'bdx-2026-12-04-noel', date: '2026-12-04', titre: 'Soirée d\'ouverture des festivités de Noël', lieu: 'Place de la Bourse et place Pey-Berland', type: 'culture',
        sources: [{ name: 'Ville de Bordeaux', url: 'https://www.bordeaux.fr/agenda/bordeaux-fete-noel-cest-tout-un-programme' }] },
      { id: 'bdx-2026-marche-noel', date: '2026-11-30', fin: '2026-12-08', heure: '11:00', titre: 'Marché de Noël', lieu: 'Place des Quinconces (tous les jours, 11 h - 21 h, jusqu\'au 27 décembre)', type: 'culture',
        sources: [{ name: 'Ville de Bordeaux', url: 'https://www.bordeaux.fr/agenda/marche-de-noel-de-bordeaux' }] }
    ],
    'Paris': [
      { id: 'par-2026-12-01-salaires', date: '2026-12-01', heure: '14:00', titre: 'Manifestation pour les salaires et les pensions', lieu: 'Départ place de la République (parcours vers Nation annoncé, à confirmer)', type: 'manifestation',
        note: 'Appel de la CGT ; la préfecture de police peut modifier le parcours jusqu\'au dernier moment.',
        sources: [{ name: 'Paris Évous', url: 'https://paris.evous.fr/citoyen/manifestations/' }, { name: 'Sortiraparis', url: 'https://www.sortiraparis.com/en/news/in-paris/articles/359706-december-1-demonstration-in-paris-what-is-the-route' }] },
      { id: 'par-2026-12-01-greve-ville', date: '2026-12-01', titre: 'Grève des agents de la Ville de Paris', lieu: 'Services municipaux (fermetures pas encore précisées)', type: 'greve',
        note: 'Préavis déposé par la CGT Ville de Paris pour le 1er décembre.',
        sources: [{ name: 'Paris Évous', url: 'https://paris.evous.fr/citoyen/manifestations/' }] },
      { id: 'par-2026-12-01-sida', date: '2026-12-01', heure: '18:00', titre: 'Marche contre le VIH/sida (Journée mondiale de lutte contre le sida)', lieu: 'De Nation à la place Léon-Blum', type: 'manifestation',
        note: 'Appel des ActupienNEs ; parcours susceptible de modification.',
        sources: [{ name: 'Paris Évous', url: 'https://paris.evous.fr/citoyen/manifestations/' }] },
      { id: 'par-2026-12-05-vie-chere', date: '2026-12-05', heure: '13:00', titre: 'Manifestation contre la vie chère', lieu: 'Lieu pas encore confirmé (rendez-vous 13 h, départ 14 h)', type: 'manifestation',
        sources: [{ name: 'Paris Évous', url: 'https://paris.evous.fr/citoyen/manifestations/' }] }
    ],
    'Lille': [
      { id: 'lil-2026-12-01-salaires', date: '2026-12-01', heure: '14:30', titre: 'Manifestation pour les salaires et les pensions', lieu: 'Porte de Paris', type: 'manifestation',
        note: 'Appel de l\'UD CGT du Nord, dans la journée de grève interprofessionnelle.',
        sources: [{ name: 'UD CGT 59', url: 'https://www.cgt59.fr/manifestation-le-mardi-1-er-decembre-2026-a-14h30-porte-de-paris-a-lille/' }, { name: 'Lille Évous', url: 'https://lille.evous.fr/citoyen/manifestations-greves-et-rassemblements/' }] },
      { id: 'lil-2026-12-05-losc-auxerre', date: '2026-12-05', heure: '17:15', titre: 'Ligue 1 : LOSC - AJ Auxerre (13e journée)', lieu: 'Stade Pierre-Mauroy (Villeneuve-d\'Ascq)', type: 'sport',
        note: 'Une source annonce 17 h, les autres 17 h 15.',
        sources: [{ name: 'Foot Mercato', url: 'https://www.footmercato.net/a1721439946515561767-ligue-1-la-programmation-de-la-13e-a-la-18e-journee' }, { name: 'Ouest-France (Made in Foot)', url: 'https://madeinfoot.ouest-france.fr/infos/article-ligue-1-le-programme-tv-de-la-13eme-journee-de-ligue-1-542869.html' }] },
      { id: 'lil-2026-12-08-forum-libertes', date: '2026-12-08', fin: '2026-12-10', titre: 'Forum des libertés de la LDH : médias et liberté d\'informer', lieu: 'Trois lieux à Lille (programme sur la page d\'inscription)', type: 'conference',
        note: 'Tables rondes sur les médias et la liberté d\'informer, temps fort grand public le 10 décembre.',
        sources: [{ name: 'LDH Lille (HelloAsso)', url: 'https://www.helloasso.com/associations/ligue-des-droits-de-l-homme-section-de-lille/evenements/forum-des-libertes-2026' }] },
      { id: 'lil-2026-marche-noel', date: '2026-11-18', fin: '2026-12-08', titre: 'Marché de Noël', lieu: 'Place Rihour (jusqu\'au 30 décembre, entrée libre)', type: 'culture',
        note: 'Organisé par la Fédération lilloise du commerce avec la Ville ; dates « sous réserve » selon l\'organisateur.',
        sources: [{ name: 'Festival en France', url: 'https://www.festivalenfrance.com/festival/marche-de-noel-de-lille' }, { name: 'JDS Lille', url: 'https://www.jds.fr/lille/manifestations/marche-de-noel/marche-de-noel-de-lille-180131_A' }] }
    ],
    'Lyon': [
      { id: 'lyo-2026-12-01-salaires', date: '2026-12-01', heure: '10:30', titre: 'Grève et manifestation interprofessionnelle (salaires, retraites, services publics)', lieu: 'Départ place Jean-Macé (7e), arrivée préfecture du Rhône (3e)', type: 'manifestation',
        note: 'Appel de l\'intersyndicale et de l\'interfac ; la fonction publique est appelée à la grève par huit syndicats.',
        sources: [{ name: 'Rue89 Lyon', url: 'https://www.rue89lyon.fr/2026/11/30/nouvelle-greve-manifestation-lyon-1er-decembre/' }, { name: 'Lyon Évous', url: 'https://lyon.evous.fr/citoyen/manifestations-a-lyon-greves-et-rassemblements/' }, { name: 'LyonMag', url: 'https://www.lyonmag.com/article/155205/salaires-et-retraites-la-cgt-appelle-a-manifester-ce-mardi-1er-decembre-a-lyon' }] },
      { id: 'lyo-2026-12-01-sida', date: '2026-12-01', heure: '18:30', titre: 'Rassemblement pour la Journée mondiale de lutte contre le sida', lieu: 'Hôtel-Dieu, devant la plaque dédiée aux personnes mortes du sida', type: 'manifestation',
        note: 'Appel des ActupienNEs.',
        sources: [{ name: 'Lyon Évous', url: 'https://lyon.evous.fr/citoyen/manifestations-a-lyon-greves-et-rassemblements/' }] },
      { id: 'lyo-2026-12-04-femmes-en-noir', date: '2026-12-04', heure: '17:00', titre: 'Veille silencieuse des Femmes en noir (Palestine)', lieu: 'Perron de l\'Hôtel de Ville, place des Terreaux', type: 'manifestation',
        sources: [{ name: 'Lyon Évous', url: 'https://lyon.evous.fr/citoyen/manifestations-a-lyon-greves-et-rassemblements/' }] },
      { id: 'lyo-2026-12-05-greve-bus-tcl', date: '2026-12-05', fin: '2026-12-08', titre: 'Grève des bus TCL pendant la Fête des Lumières', lieu: 'Réseau de bus TCL (lignes touchées pas encore précisées)', type: 'greve',
        note: 'Préavis de l\'intersyndicale CGT, UNSA et CFDT de Keolis Bus Lyon du 5 au 8 décembre ; la CGT TCL appelle aussi à la grève le samedi 5.',
        sources: [{ name: 'Lyon Évous', url: 'https://lyon.evous.fr/citoyen/manifestations-a-lyon-greves-et-rassemblements/' }, { name: 'Actu Alt Plus', url: 'https://www.actu-alt-plus.com/idees-solutions/prochaine-greve-tcl-lyon-apres-20-novembre-date/43833/' }] },
      { id: 'lyo-2026-12-05-fete-lumieres', date: '2026-12-05', fin: '2026-12-08', titre: 'Fête des Lumières (27 œuvres, près de 2 millions de visiteurs attendus)', lieu: 'Centre-ville de Lyon (20 sites), périmètre piéton', type: 'culture',
        note: 'Horaires divergents selon les sources : 19 h - 23 h (18 h - 22 h le dimanche) d\'après la page trafic Évous, jusqu\'à minuit selon d\'autres. Passerelles fermées le soir.',
        sources: [{ name: 'Ville de Lyon', url: 'https://www.lyon.fr/node/952681' }, { name: 'LyonMag', url: 'https://www.lyonmag.com/article/154742/fete-des-lumieres-2026-a-lyon-27-oeuvres-pac-man-geant-ia-et-pres-de-2-millions-de-visiteurs-attendus' }, { name: 'Lyon Évous', url: 'https://lyon.evous.fr/citoyen/manifestations-a-lyon-greves-et-rassemblements/' }] }
    ],
    'Marseille': [
      { id: 'mrs-2026-12-01-vie-chere', date: '2026-12-01', heure: '10:30', titre: 'Grève et manifestation contre la vie chère', lieu: 'Départ des Réformés, cortège vers la porte d\'Aix', type: 'manifestation',
        note: 'Appel de l\'intersyndicale et de syndicats lycéens et étudiants. RTM : service presque normal, légères perturbations du tram entre 17 h et 19 h.',
        sources: [{ name: 'Beloud (actu.fr)', url: 'https://www.beloud.com/news/150132178' }, { name: 'ICI Provence', url: 'https://www.ici.fr/provence-alpes-cote-d-azur/bouches-du-rhone-13/greve-du-1er-decembre-a-quoi-s-attendre-en-provence-4809006?at_locale=56' }] },
      { id: 'mrs-2026-12-05-om-nice', date: '2026-12-05', titre: 'Ligue 1 : OM - OGC Nice (13e journée)', lieu: 'Orange Vélodrome', type: 'sport',
        note: 'Plusieurs sites donnent le samedi 5 décembre ; un autre résumé de la programmation cite le dimanche 6 à 20 h 45. Date et heure à vérifier sur om.fr.',
        sources: [{ name: 'Foot Mercato', url: 'https://www.footmercato.net/a1721439946515561767-ligue-1-la-programmation-de-la-13e-a-la-18e-journee' }, { name: 'Ouest-France (Made in Foot)', url: 'https://madeinfoot.ouest-france.fr/infos/article-ligue-1-le-programme-tv-de-la-13eme-journee-de-ligue-1-542869.html' }] },
      { id: 'mrs-2026-foire-santons', date: '2026-11-14', fin: '2026-12-08', titre: 'Foire aux santons (224e édition)', lieu: 'Quai du Port, face à l\'Hôtel de Ville (jusqu\'au 3 janvier, entrée libre)', type: 'culture',
        note: 'Horaires 2026 pas encore confirmés.',
        sources: [{ name: 'Made in Marseille', url: 'https://madeinmarseille.net/?p=214534' }, { name: 'Festival en France', url: 'https://www.festivalenfrance.com/festival/foire-aux-santons-de-marseille' }] },
      { id: 'mrs-2026-marche-noel', date: '2026-11-28', fin: '2026-12-08', titre: 'Marché de Noël des artisans', lieu: 'Quai de la Fraternité, Vieux-Port', type: 'culture',
        note: 'Une autre source annonce une ouverture le 21 novembre en bas de la Canebière, sans confirmation officielle.',
        sources: [{ name: 'Indigo Neo', url: 'https://blog.indigoneo.fr/parking-marche-noel-marseille/' }, { name: 'Festival en France', url: 'https://www.festivalenfrance.com/festival/marche-de-noel-de-marseille' }] }
    ],
    'Toulouse': [
      { id: 'tls-2026-12-01-rectorat', date: '2026-12-01', heure: '11:00', titre: 'Rassemblement pour le recrutement d\'enseignants remplaçants', lieu: 'Rectorat de Toulouse', type: 'manifestation',
        note: 'Appel du SNUDI-FO 31.',
        sources: [{ name: 'Toulouse Évous', url: 'https://toulouse.evous.fr/citoyen/manifestations-greves-et-rassemblements/' }] },
      { id: 'tls-2026-12-01-salaires', date: '2026-12-01', heure: '14:00', titre: 'Manifestation intersyndicale pour les salaires et les services publics', lieu: 'Départ place Jean-Jaurès, vers Saint-Cyprien', type: 'manifestation',
        note: 'Bus Tisséo déviés dès 13 h 30 (L1, L9, 23, 70, navette Aéroport).',
        sources: [{ name: 'Toulouse Évous', url: 'https://toulouse.evous.fr/citoyen/manifestations-greves-et-rassemblements/' }, { name: 'Le Journal toulousain', url: 'https://www.lejournaltoulousain.fr/occitanie/haute-garonne/toulouse/greve-1er-decembre-voici-ou-quand-manifestations-auront-lieu-haute-garonne-405568/' }, { name: 'ICI Occitanie', url: 'https://www.ici.fr/occitanie/haute-garonne-31/toulouse/manque-d-enseignants-et-salaires-en-berne-nouvelle-manifestation-de-la-fonction-publique-le-1er-decembre-a-toulouse-8726340' }] },
      { id: 'tls-2026-12-01-sida', date: '2026-12-01', heure: '18:30', titre: 'Manifestation pour la Journée mondiale de lutte contre le sida', lieu: 'Jean-Jaurès', type: 'manifestation',
        note: 'Appel d\'Act Up Sud-Ouest (prévention, accès aux soins).',
        sources: [{ name: 'Toulouse Évous', url: 'https://toulouse.evous.fr/citoyen/manifestations-greves-et-rassemblements/' }] },
      { id: 'tls-2026-12-02-ecoles', date: '2026-12-02', heure: '17:30', titre: 'Rassemblement contre la fermeture de trois écoles', lieu: 'Place Jean-Jaurès', type: 'manifestation',
        sources: [{ name: 'Toulouse Évous', url: 'https://toulouse.evous.fr/citoyen/manifestations-greves-et-rassemblements/' }, { name: 'ICI Occitanie', url: 'https://www.ici.fr/occitanie/haute-garonne-31/toulouse/manque-d-enseignants-et-salaires-en-berne-nouvelle-manifestation-de-la-fonction-publique-le-1er-decembre-a-toulouse-8726340' }] },
      { id: 'tls-2026-12-04-agriparade', date: '2026-12-04', heure: '16:00', titre: 'Agriparade', lieu: 'Centre-ville (Riquet, Bachelier, Jean-Jaurès non desservis par la L1 de 16 h à 23 h 30)', type: 'autre',
        note: 'Seules les perturbations Tisséo sont connues ; organisateur et parcours pas encore précisés.',
        sources: [{ name: 'Toulouse Évous', url: 'https://toulouse.evous.fr/citoyen/manifestations-greves-et-rassemblements/' }] },
      { id: 'tls-2026-12-04-tfc-psg', date: '2026-12-04', heure: '20:45', titre: 'Ligue 1 : Toulouse FC - Paris Saint-Germain (13e journée)', lieu: 'Stadium de Toulouse', type: 'sport',
        sources: [{ name: 'Foot Mercato', url: 'https://www.footmercato.net/a1721439946515561767-ligue-1-la-programmation-de-la-13e-a-la-18e-journee' }, { name: 'Paris Fans', url: 'https://www.parisfans.fr/l-1/ligue-1-le-programme-de-diffusion-de-la-13e-journee-toulouse-psg-le-4-decembre-926021.html' }] },
      { id: 'tls-2026-marche-noel', date: '2026-11-26', fin: '2026-12-08', titre: 'Marché de Noël', lieu: 'Place du Capitole, square Charles-de-Gaulle, allées Jean-Jaurès (jusqu\'au 27 décembre)', type: 'culture',
        note: 'Horaires 2026 pas encore publiés.',
        sources: [{ name: 'Le Bonbon Toulouse', url: 'https://lebonbon.fr/toulouse/news/dates-marche-noel-toulouse-2026/' }, { name: 'Toulouse Métropole', url: 'https://metropole.toulouse.fr/actualites/les-marches-et-villages-de-noel-toulouse' }] }
    ]
  }
};
