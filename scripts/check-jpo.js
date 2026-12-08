#!/usr/bin/env node
/* Vérifie les portes ouvertes de data/concours.js (jpo, jpoMissing) : node scripts/check-jpo.js
   Affiche OK, ou la liste des erreurs. */
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
const sb = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'data', 'concours.js'), 'utf8'), sb);
const C = sb.window.SCOOP_CONCOURS, errors = [], E = m => errors.push(m);
const D = /^\d{4}-\d{2}-\d{2}$/, MODES = ['sur place', 'en ligne', 'hybride', ''];
if (!C || !C.schools) E('SCOOP_CONCOURS.schools absent');
else {
  const J = C.jpo || {}, M = C.jpoMissing || {};
  if (!D.test(C.jpoUpdated || '')) E('`jpoUpdated` doit être une date AAAA-MM-JJ');
  Object.keys(C.schools).forEach(s => { if (!J[s] && !M[s]) E(`${s} : ni portes ouvertes (jpo) ni explication (jpoMissing)`); });
  Object.keys(J).concat(Object.keys(M)).forEach(s => { if (!C.schools[s]) E(`${s} : école inconnue (clé de schools attendue)`); });
  Object.entries(J).forEach(([s, list]) => {
    if (!Array.isArray(list) || !list.length) { E(`${s} : jpo doit être une liste non vide`); return; }
    list.forEach((j, i) => {
      const w = `${s} n°${i + 1}`;
      if (!D.test(j.date || '')) E(`${w} : date AAAA-MM-JJ`);
      if (j.fin && (!D.test(j.fin) || j.fin < j.date)) E(`${w} : fin invalide`);
      if (!MODES.includes(j.mode)) E(`${w} : mode parmi « sur place », « en ligne », « hybride » ou ''`);
      if (!j.titre) E(`${w} : titre manquant`);
      if (!/^https?:\/\//.test(j.url || '') || !j.source) E(`${w} : source { source, url } obligatoire`);
    });
  });
}
if (errors.length) { errors.forEach(e => console.log('ERREUR : ' + e)); console.log('ÉCHEC'); process.exit(1); }
console.log('OK');
