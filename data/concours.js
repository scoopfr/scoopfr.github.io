/* =========================================================
   Scoop — données structurées pour « Mes concours »
   Les textes détaillés (diplôme, épreuves, oraux) restent dans data/prepa.js.
   Ici : seulement ce qu'il faut pour FILTRER et CALCULER (niveau, frais, région, dates).
   Les dates (MM-JJ) viennent de la session 2026 (L'Etudiant, 16 mars 2026), sauf mention
   `confirmed: true` (dates 2027 publiées par l'école). Elles se recalent chaque année : à reconfirmer.
   ========================================================= */
window.SCOOP_CONCOURS = {
  levels: [
    { id: 'bac', label: 'Le bac', sub: 'Terminale ou bachelier·ère' },
    { id: 'b2', label: 'Bac+2', sub: 'L2, BTS, DUT…' },
    { id: 'b3', label: 'Bac+3', sub: 'Licence, BUT 3, bachelor' },
    { id: 'b5', label: 'Bac+4/5 ou plus', sub: 'Master, école, reconversion' }
  ],
  regions: [
    { id: 'idf', label: 'Île-de-France' }, { id: 'hdf', label: 'Hauts-de-France' }, { id: 'ge', label: 'Grand Est' },
    { id: 'bre', label: 'Bretagne' }, { id: 'cvl', label: 'Centre-Val de Loire' }, { id: 'naq', label: 'Nouvelle-Aquitaine' },
    { id: 'occ', label: 'Occitanie' }, { id: 'ara', label: 'Auvergne-Rhône-Alpes' }, { id: 'paca', label: 'Provence-Alpes-Côte d\'Azur' }
  ],
  // Envies : elles servent à personnaliser ton plan et l'entretien avec le jury (pas à écarter une école)
  wishes: ['Presse écrite', 'Radio', 'Télévision', 'Vidéo & web', 'Reportage', 'Enquête', 'Data & numérique', 'International', 'Sport', 'Culture', 'Photo', 'Presse locale', 'Politique', 'Société & social', 'Environnement'],

  // entry : bac (post-bac, Parcoursup) | b2 (bac+2 accepté) | b3 (bac+3 attendu)
  // open / close : MM-JJ (open vide = date d'ouverture non connue). dossier : épreuve principale sur dossier.
  schools: {
    'CELSA':      { open: '01-06', close: '02-02', fee: 70,  entry: 'b3',  region: 'idf',  dossier: false },
    'CY Cergy':   { open: '01-27', close: '03-01', fee: 30,  entry: 'b3',  region: 'idf',  dossier: false, approx: true },
    'CFJ':        { open: '',      close: '02-15', fee: 299, entry: 'b3',  region: 'idf',  dossier: true, confirmed: true,
                    note: 'Dates 2027 publiées par l’école (cfjparis.com, Inscriptions & Calendrier) : ouverture des candidatures en décembre 2026 (jour non précisé), clôture le 15 février 2027 à 12 h, dossier d’admissibilité avant le 18 février 2027 à 16 h, oraux à distance de mi-avril à fin mai.',
                    scholarship: 'Réduction de 50 % des frais pour les boursiers (selon Diplomeo)' },
    'CUEJ':       { open: '01-06', close: '01-29', fee: 99,  entry: 'b3',  region: 'ge',   dossier: false },
    'EJC Cannes': { open: '01-19', close: '03-12', fee: 0,   entry: 'bac', region: 'paca', dossier: true, platform: 'Parcoursup' },
    'EJCAM':      { open: '01-06', close: '02-03', fee: 76,  entry: 'b3',  region: 'paca', dossier: false, confirmed: true,
                    note: 'Dates 2027 publiées par l’école (ejcam.univ-amu.fr, Candidater en master journalisme) : inscriptions du 6 janvier (10 h) au 3 février 2027 (12 h), admissibilité du 22 février au 17 mars, oraux à distance du 31 mai au 2 juin 2027.' },
    'EJDG':       { open: '01-14', close: '03-05', fee: 50,  entry: 'b3',  region: 'ara',  dossier: false },
    'EJT':        { open: '01-19', close: '03-27', fee: 100, entry: 'b2',  region: 'occ',  dossier: false },
    'EPJT':       { open: '01-04', close: '01-31', fee: 0,   entry: 'b3',  region: 'cvl',  dossier: true, confirmed: true,
                    note: 'Dates 2027 publiées par l’école (epjt.fr/le-master) : inscriptions à partir du 4 janvier 2027, dossier d’admissibilité jusqu’au 31 janvier, résultats le 5 avril, entretiens en présentiel du 3 au 28 mai 2027. Sélection gratuite.' },
    'ESJ Lille':  { open: '11-16', close: '02-04', fee: 290, entry: 'b3',  region: 'hdf',  dossier: false, confirmed: true,
                    note: 'Dates 2027 publiées par l\'école : inscriptions du 16 novembre 2026 au 4 février 2027, dossier du 18 au 25 février, épreuves en mai.',
                    scholarship: 'Prépa égalité des chances gratuite pour les boursiers en L3 (frais de concours pris en charge)' },
    'IFP':        { open: '01-12', close: '02-25', fee: 80,  entry: 'b3',  region: 'idf',  dossier: false },
    'IJBA':       { open: '01-12', close: '03-02', fee: 75,  entry: 'b3',  region: 'naq',  dossier: false },
    'IPJ':        { open: '12-15', close: '02-15', fee: 256, entry: 'b3',  region: 'idf',  dossier: false, confirmed: true,
                    note: 'Dates 2027 (prévisionnelles) publiées par l’école (ipj.eu/concours) : inscriptions du 15 décembre 2026 au 15 février 2027 à 10 h, épreuves d’admissibilité jusqu’au 17 février à 10 h, oral du 19 avril au 5 mai 2027.' },
    'IUT Lannion':{ open: '01-19', close: '03-12', fee: 0,   entry: 'bac', region: 'bre',  dossier: true, platform: 'Parcoursup' },
    'Sciences Po':{ open: '',      close: '01-08', fee: 150, entry: 'b3',  region: 'idf',  dossier: true, confirmed: true,
                    note: 'Dates rentrée 2027 publiées par l\'école : dossier créé avant le 16 décembre 2026, validé avant le 8 janvier 2027 ; entretiens fin avril.' },
    'Metz':       { open: '02-17', close: '03-16', fee: 0,   entry: 'b3',  region: 'ge',   dossier: true, platform: 'Mon Master' }
  },

  // Aides pour les boursier·ères (chaque ligne a sa source)
  // Portes ouvertes (JPO) : dates vérifiées le 14 décembre 2026 sur les sites des écoles ou d'universités.
  // mode : 'sur place' | 'en ligne' | 'hybride' | '' (format non précisé). Vérifié par scripts/check-jpo.js.
  jpoUpdated: '2026-12-14',
  jpo: {
    "CELSA": [
      {
        "date": "2027-01-09",
        "heure": "10h - 17h",
        "mode": "sur place",
        "titre": "Journée portes ouvertes (licence et masters, dont le master journalisme)",
        "lieu": "77 rue de Villiers, Neuilly-sur-Seine",
        "note": "La page « Salons » du CELSA indique 10 h - 18 h.",
        "url": "https://www.celsa.fr/actualites/le-celsa-reintroduit-lepreuve-ecrite-en-presentiel-pour-son-concours-dentree-en-licence-3-information-communication/",
        "source": "CELSA"
      }
    ],
    "CUEJ": [
      {
        "date": "2027-02-04",
        "fin": "2027-02-05",
        "heure": "9h - 17h",
        "mode": "sur place",
        "titre": "Journées des universités et des formations post-bac (stand du Cuej)",
        "lieu": "Strasbourg (infos sur ju-strasbourg.fr)",
        "url": "https://cuej.unistra.fr/en/agenda/journees-des-universites-des-formations-post-bac/",
        "source": "Cuej"
      },
      {
        "date": "2027-02-13",
        "heure": "11h - 16h",
        "mode": "sur place",
        "titre": "Journée portes ouvertes : présentation du master et du concours, visite des locaux",
        "lieu": "Bâtiment Escarpe, 11 rue du Maréchal-Juin, Strasbourg (2e étage)",
        "url": "https://cuej.unistra.fr/agenda/journee-portes-ouvertes-au-cuej/",
        "source": "Cuej"
      }
    ],
    "EJC Cannes": [
      {
        "date": "2027-01-20",
        "fin": "2027-01-27",
        "mode": "sur place",
        "titre": "Journées portes ouvertes d'Université Côte d'Azur (dont l'IUT, campus de Cannes)",
        "lieu": "Campus Georges-Méliès, Cannes",
        "note": "Le jour précis du campus de Cannes n'est pas encore publié : à vérifier sur le site de l'IUT.",
        "url": "https://newsroom.univ-cotedazur.fr/evenements/agenda",
        "source": "Université Côte d'Azur"
      }
    ],
    "EJDG": [
      {
        "date": "2027-01-26",
        "heure": "8h - 17h",
        "mode": "sur place",
        "titre": "Journée du lycéen de l'Université Grenoble Alpes",
        "lieu": "Campus de Saint-Martin-d'Hères",
        "note": "Journée de toute l'université, pensée pour les lycéens ; l'EJDG recrute en master.",
        "url": "https://www.onisep.fr/ressources/structures-enseignement/auvergne-rhone-alpes/isere/ecole-de-journalisme-de-grenoble-universite-grenoble-alpes",
        "source": "Onisep"
      }
    ],
    "EPJT": [
      {
        "date": "2027-02-13",
        "mode": "sur place",
        "titre": "Portes ouvertes de l'Université de Tours",
        "note": "En 2026, l'EPJT y avait ajouté une conférence en ligne. Programme 2027 publié mi-janvier.",
        "url": "https://jpo.univ-tours.fr/",
        "source": "Université de Tours"
      }
    ],
    "ESJ Lille": [
      {
        "date": "2026-12-12",
        "heure": "9h - 13h15",
        "mode": "en ligne",
        "titre": "Portes ouvertes virtuelles (webinaires sur Zoom)",
        "url": "https://www.onisep.fr/ressources/structures-enseignement/hauts-de-france/nord/ecole-superieure-de-journalisme-de-lille-universite-de-lille",
        "source": "Onisep"
      },
      {
        "date": "2027-01-30",
        "heure": "9h - 17h",
        "mode": "sur place",
        "titre": "Journée portes ouvertes (conférences sur le master, l'Académie post-bac et les licences pro)",
        "lieu": "50 rue Gauthier-de-Châtillon, Lille",
        "url": "https://esj-lille.fr/2026/09/07/rencontrons-nous/",
        "source": "ESJ Lille"
      }
    ],
    "IFP": [
      {
        "date": "2027-02-17",
        "fin": "2027-02-18",
        "mode": "sur place",
        "titre": "Forum des formations : deux jours pour découvrir les masters de l'université",
        "lieu": "Université Paris-Panthéon-Assas",
        "url": "https://ifp.assas-universite.fr/fr",
        "source": "IFP"
      },
      {
        "date": "2027-02-27",
        "heure": "9h - 17h",
        "mode": "sur place",
        "titre": "Journée portes ouvertes du centre Assas",
        "lieu": "92 rue d'Assas, Paris 6e",
        "note": "Présentations en amphithéâtre sur inscription, stands en accès libre.",
        "url": "https://www.assas-universite.fr/fr/evenements/journee-portes-ouvertes-centre-assas",
        "source": "Université Paris-Panthéon-Assas"
      }
    ],
    "IPJ": [
      {
        "date": "2027-01-30",
        "mode": "sur place",
        "titre": "Journée portes ouvertes (avec visite des futurs locaux de la porte Dauphine)",
        "note": "En 2026, la matinée était en ligne et l'après-midi sur place : vérifie le format 2027 à l'inscription.",
        "url": "https://ipj.eu/",
        "source": "IPJ Dauphine-PSL"
      },
      {
        "date": "2027-02-01",
        "fin": "2027-02-04",
        "heure": "17h30 - 19h30",
        "mode": "",
        "titre": "Journées des masters de Dauphine-PSL",
        "note": "Format (en ligne ou sur place) non précisé.",
        "url": "https://dauphine.psl.eu/formations/masters/journalisme-ipj-dauphine",
        "source": "Université Paris Dauphine-PSL"
      }
    ],
    "IUT Lannion": [
      {
        "date": "2027-02-13",
        "heure": "9h - 17h",
        "mode": "sur place",
        "titre": "Journée portes ouvertes du campus de Lannion (IUT et Enssat)",
        "lieu": "Rue Édouard-Branly, Lannion",
        "note": "Les conférences sur le BUT journalisme de l'an dernier sont en replay sur portesouvertes.univ-rennes.fr.",
        "url": "https://iut-lannion.univ-rennes.fr/",
        "source": "IUT de Lannion"
      }
    ],
    "Metz": [
      {
        "date": "2027-01-16",
        "fin": "2027-02-13",
        "mode": "sur place",
        "titre": "Journées portes ouvertes de l'Université de Lorraine",
        "note": "Temps forts les 6 et 13 février ; le jour du master journalisme (campus du Saulcy) n'est pas encore précisé.",
        "url": "https://www.univ-lorraine.fr/bienvenue-a-luniversite-de-lorraine/journees-portes-ouvertes/",
        "source": "Université de Lorraine"
      }
    ]
  },
  jpoMissing: {
    "CFJ": "Les portes ouvertes ont eu lieu le 28 novembre 2026 ; pas d'autre date annoncée.",
    "CY Cergy": "Date 2027 pas encore publiée (en 2026 : samedi 7 février, sur place à Gennevilliers).",
    "EJCAM": "Date 2027 pas encore publiée (en 2026 : 11 février).",
    "EJT": "Date 2027 pas encore publiée sur le site de l'école.",
    "IJBA": "Date 2027 « à venir » selon l'Université Bordeaux Montaigne.",
    "Sciences Po": "Pas de portes ouvertes : l'école organise des webinaires d'information pour les candidats (dates sur sa page Master journalisme)."
  },

  aides: [
    { title: 'Prépa égalité des chances de l\'ESJ Lille', text: 'Gratuite, réservée aux étudiant·es boursier·ères inscrit·es en L3 ; l\'école prend en charge les frais de concours et de déplacement (d\'après l\'Onisep).', url: 'https://www.onisep.fr/ressources/structures-enseignement/hauts-de-france/nord/ecole-superieure-de-journalisme-de-lille-universite-de-lille/classe-preparatoire-egalite-des-chances-aux-concours-des-ecoles-de-journalisme', source: 'Onisep' },
    { title: 'La Chance, pour la diversité dans les médias', text: 'Une association qui propose un accompagnement gratuit aux boursier·ères qui préparent les concours (mentorat par des journalistes, dans plusieurs grandes villes).', url: 'https://www.letudiant.fr/etudes/ecoles-specialisees/mixite-sociale-la-chance-pour-la-diversite-dans-les-medias-a-l-assaut-des-ecoles-de-journalisme.html', source: 'L\'Etudiant' },
    { title: 'Frais de concours réduits', text: 'Le CFJ accorde 50 % de réduction aux boursier·ères (selon Diplomeo). Demande toujours le tarif boursier à chaque école avant de payer.', url: 'https://diplomeo.com/actualite-concours_ecoles_journalisme', source: 'Diplomeo' }
  ]
};
