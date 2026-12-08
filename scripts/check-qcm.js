#!/usr/bin/env node
/* Vérifie data/qcm-semaine.js (sujet du QCM blanc de la semaine) : node scripts/check-qcm.js
   Affiche OK, ou la liste des erreurs. Consigne : scripts/QCM_HEBDO_PROMPT.md */
(function () {
  'use strict';
  const D = /^\d{4}-\d{2}-\d{2}$/;
  const DOMS = ['actu', 'culture', 'fond'];
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\W+/g, ' ').trim();
  function check(Q, days) {
    const errors = [], warnings = [], E = m => errors.push(m), W = m => warnings.push(m);
    if (!Q || typeof Q !== 'object') return { ok: false, errors: ['SCOOP_QCM_SEMAINE absent'], warnings };
    ['semaine', 'du', 'au'].forEach(k => { if (!D.test(Q[k] || '')) E(`\`${k}\` doit être une date AAAA-MM-JJ`); });
    if (Q.du && Q.au && Q.du > Q.au) E('`du` est après `au`');
    if (!Number.isInteger(Q.duree) || Q.duree < 10 || Q.duree > 90) E('`duree` : nombre de minutes entre 10 et 90');
    const L = Q.questions;
    if (!Array.isArray(L)) return { ok: false, errors: errors.concat('`questions` doit être un tableau'), warnings };
    if (L.length < 30 || L.length > 60) E(`${L.length} questions : il en faut entre 30 et 60`);
    const seen = new Set(); let nActu = 0;
    L.forEach((x, i) => {
      const w = `Q${i + 1} « ${String(x && x.q || '').slice(0, 50)} »`;
      if (!x || typeof x !== 'object') { E(`${w} : question invalide`); return; }
      if (!x.q || String(x.q).length < 15) E(`${w} : énoncé manquant ou trop court`);
      const k = norm(x.q); if (seen.has(k)) E(`${w} : question en double`); seen.add(k);
      if (!Array.isArray(x.c) || x.c.length !== 4) E(`${w} : exactement 4 choix`);
      else {
        if (x.c.some(c => !String(c || '').trim())) E(`${w} : choix vide`);
        if (new Set(x.c.map(norm)).size !== 4) E(`${w} : deux choix identiques`);
        if (/toutes les r[ée]ponses|aucune des r[ée]ponses/i.test(x.c.join(' '))) E(`${w} : pas de « toutes / aucune des réponses » (les choix sont mélangés)`);
      }
      if (!Number.isInteger(x.a) || x.a < 0 || x.a > 3) E(`${w} : \`a\` = index de la bonne réponse (0 à 3)`);
      if (!x.x || String(x.x).length < 20) E(`${w} : explication \`x\` manquante`);
      if (!DOMS.includes(x.dom)) E(`${w} : \`dom\` parmi ${DOMS.join(', ')}`);
      if (x.dom === 'actu') {
        nActu++;
        if (!D.test(x.date || '')) E(`${w} : \`date\` de l'édition obligatoire pour une question d'actu`);
        else if (Q.du && Q.au && (x.date < Q.du || x.date > Q.au)) E(`${w} : date ${x.date} hors de la semaine`);
        else if (days && !days.has(x.date)) E(`${w} : aucune édition data/days/${x.date}.js`);
      }
      if (!Array.isArray(x.sources) || !x.sources.length || x.sources.some(s => !s || !s.name || !/^https?:\/\//.test(s.url || ''))) E(`${w} : au moins une source { name, url }`);
      else if (x.dom === 'actu' && new Set(x.sources.map(s => s.name)).size < 2) E(`${w} : une question d'actu cite au moins 2 rédactions différentes`);
      if (/\b(ce brief|cette info|ci-dessus|cet article)\b/i.test(x.q || '')) E(`${w} : la question doit se comprendre seule`);
    });
    if (L.length && nActu / L.length < 0.6) W(`seulement ${nActu} questions d'actu sur ${L.length} (au moins 60 % attendu)`);
    if (L.length && L.every(x => x.a === 0)) W('toutes les bonnes réponses sont en A : sans gravité (l\'app mélange les choix)');
    return { ok: !errors.length, errors, warnings };
  }
  if (typeof module !== 'undefined' && require.main === module) {
    const fs = require('fs'), vm = require('vm'), path = require('path');
    const root = path.join(__dirname, '..'), file = path.join(root, 'data', 'qcm-semaine.js');
    if (!fs.existsSync(file)) { console.log('ERREUR : data/qcm-semaine.js absent'); console.log('ÉCHEC'); process.exit(1); }
    const sb = { window: {} }; vm.runInNewContext(fs.readFileSync(file, 'utf8'), sb);
    const days = new Set(fs.readdirSync(path.join(root, 'data', 'days')).filter(f => D.test(f.slice(0, 10))).map(f => f.slice(0, 10)));
    const r = check(sb.window.SCOOP_QCM_SEMAINE, days);
    r.warnings.forEach(w => console.log('Avertissement : ' + w));
    if (r.ok) console.log('OK'); else { r.errors.forEach(e => console.log('ERREUR : ' + e)); console.log('ÉCHEC'); process.exit(1); }
  } else if (typeof window !== 'undefined') window.ScoopCheckQcm = check;
})();
