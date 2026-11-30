#!/usr/bin/env node
/* Vérifie data/agenda.js (agenda des villes) : node scripts/check-agenda.js
   Affiche OK, ou la liste des erreurs. Utilisable aussi dans le navigateur : ScoopCheckAgenda(window.SCOOP_AGENDA). */
(function () {
  'use strict';
  const TYPES = ['manifestation', 'greve', 'institution', 'conference', 'culture', 'sport', 'solidarite', 'autre'];
  const D = /^\d{4}-\d{2}-\d{2}$/;
  function check(A, today) {
    const errors = [], warnings = [], E = m => errors.push(m), W = m => warnings.push(m);
    if (!A || typeof A !== 'object') return { ok: false, errors: ['SCOOP_AGENDA absent'], warnings };
    if (!Array.isArray(A.villes) || !A.villes.length) E('`villes` doit lister au moins une ville');
    if (!D.test(A.from || '') || !D.test(A.to || '')) E('`from` et `to` doivent être des dates AAAA-MM-JJ');
    if (today && A.from && A.from > today) W(`\`from\` (${A.from}) est après aujourd'hui (${today})`);
    const ids = new Set();
    (A.villes || []).forEach(v => {
      const list = (A.events || {})[v];
      if (!Array.isArray(list)) { E(`${v} : pas de liste d'événements`); return; }
      if (!list.length) W(`${v} : aucun événement`);
      list.forEach((e, i) => {
        const w = `${v} n°${i + 1} « ${String(e && e.titre || '').slice(0, 40)} »`;
        if (!e || typeof e !== 'object') { E(`${w} : événement invalide`); return; }
        if (!e.id) E(`${w} : id manquant`); else if (ids.has(e.id)) E(`${w} : id en double (${e.id})`); else ids.add(e.id);
        if (!D.test(e.date || '')) E(`${w} : date invalide`);
        if (e.fin && (!D.test(e.fin) || e.fin < e.date)) E(`${w} : fin invalide`);
        if (e.heure && !/^\d{2}:\d{2}$/.test(e.heure)) E(`${w} : heure au format HH:MM`);
        if (!e.titre || !e.lieu) E(`${w} : titre et lieu obligatoires`);
        if (!TYPES.includes(e.type)) E(`${w} : type « ${e.type} » inconnu (${TYPES.join(', ')})`);
        if (!Array.isArray(e.sources) || !e.sources.length || e.sources.some(s => !s || !s.name || !/^https?:\/\//.test(s.url || ''))) E(`${w} : au moins une source { name, url } avec une adresse web`);
        if (today && (e.fin || e.date) < today) E(`${w} : événement passé (à retirer)`);
        if (A.to && e.date > A.to) E(`${w} : après la fin de la fenêtre (${A.to})`);
      });
    });
    return { ok: !errors.length, errors, warnings };
  }
  if (typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs'), vm = require('vm'), path = require('path');
    const sb = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'data', 'agenda.js'), 'utf8'), sb);
    const t = new Date(), today = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    const r = check(sb.window.SCOOP_AGENDA, today);
    r.warnings.forEach(w => console.log('Avertissement : ' + w));
    if (r.ok) console.log('OK'); else { r.errors.forEach(e => console.log('ERREUR : ' + e)); console.log('ÉCHEC'); process.exit(1); }
  } else if (typeof window !== 'undefined') window.ScoopCheckAgenda = check;
})();
