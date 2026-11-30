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
  updated: '2026-11-30T14:30:00+01:00',
  from: '2026-11-30',
  to: '2026-12-07',
  // villes suivies par la routine (l'élève en choisit une dans son Profil)
  villes: ['Paris', 'Bordeaux', 'Lille', 'Lyon', 'Marseille', 'Toulouse'],
  events: {
    'Bordeaux': [
      { id: 'bdx-2026-12-01-mobilisation', date: '2026-12-01', heure: '12:30', titre: 'Mobilisation pour les salaires : rassemblement intersyndical', lieu: 'Place de la Bourse, puis marche vers le rectorat', type: 'manifestation',
        note: 'Horaire de l\'appel intersyndical relayé par le SNES-FSU (12 h 30) ; l\'UD FO 33 annonce 14 h 30 au même endroit. À vérifier la veille.',
        sources: [{ name: 'SNES-FSU Bordeaux', url: 'https://bordeaux.snes.edu/1er-decembre-maintenir-la-pression-sur-les-revendications-salariales.html' }, { name: 'FO Gironde', url: 'https://33.force-ouvriere.org/manifestation-mardi-1er-decembre-a-14h30-place-de-la-bourse-a-bordeaux' }] },
      { id: 'bdx-2026-12-04-noel', date: '2026-12-04', titre: 'Soirée d\'ouverture des festivités de Noël', lieu: 'Place de la Bourse et place Pey-Berland', type: 'culture',
        sources: [{ name: 'Ville de Bordeaux', url: 'https://www.bordeaux.fr/agenda/bordeaux-fete-noel-cest-tout-un-programme' }] },
      { id: 'bdx-2026-marche-noel', date: '2026-11-30', fin: '2026-12-07', heure: '11:00', titre: 'Marché de Noël', lieu: 'Place des Quinconces (tous les jours, 11 h - 21 h, jusqu\'au 27 décembre)', type: 'culture',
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
    'Lille': [], 'Lyon': [], 'Marseille': [], 'Toulouse': []
  }
};
