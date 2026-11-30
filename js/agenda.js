/* =========================================================
   Scoop — « Cette semaine à… » : l'agenda de la ville choisie, dans le Profil
   Données : data/agenda.js (fenêtre glissante aujourd'hui → J+7, mise à jour chaque matin par la routine).
   L'élève choisit sa ville et coche les événements qui l'intéressent (à couvrir, à suivre) : S.agenda.
   ========================================================= */
(window.SCOOP_MODULES = window.SCOOP_MODULES || []).push(ctx => {
  'use strict';
  const { $, esc, frDate, TODAY, addDays } = ctx;
  const S = () => { const s = ctx.S; s.agenda = s.agenda || { city: '', checked: {} }; s.agenda.checked = s.agenda.checked || {}; return s.agenda; };
  const ICO = { manifestation: '📣', greve: '✊', institution: '🏛️', conference: '🎤', culture: '🎭', sport: '⚽', solidarite: '🤝', autre: '📌' };
  let loaded = false, loading = null;
  // le fichier change chaque matin : on le recharge à chaque ouverture de l'Actu (pas de cache)
  const load = () => loading || (loading = new Promise(res => {
    const sc = document.createElement('script'); sc.src = `data/agenda.js?t=${Date.now()}`;
    sc.onload = () => { loaded = true; res(window.SCOOP_AGENDA || null); }; sc.onerror = () => res(null);
    document.head.appendChild(sc);
  }));
  // les cases cochées de plus de 14 jours sont oubliées
  (function prune() { const c = S().checked, lim = addDays(TODAY, -14); Object.keys(c).forEach(k => { if (c[k] < lim) delete c[k]; }); })();

  const dayLabel = d => d === TODAY ? 'Aujourd\'hui' : d === addDays(TODAY, 1) ? 'Demain' : frDate(d, { weekday: 'long', day: 'numeric', month: 'long' });
  function eventsFor(A, city) {
    const list = (A.events && A.events[city]) || [], end = addDays(TODAY, 7), byDay = {};
    for (let i = 0; i <= 7; i++) byDay[addDays(TODAY, i)] = [];
    list.forEach(e => {
      const from = e.date, to = e.fin || e.date;
      if (to < TODAY || from > end) return;
      if (e.fin) { const d = from < TODAY ? TODAY : from; byDay[d] && byDay[d].push({ ...e, multi: true }); }   // un événement sur plusieurs jours : affiché une fois, au premier jour visible
      else if (byDay[from]) byDay[from].push(e);
    });
    Object.values(byDay).forEach(l => l.sort((a, b) => String(a.heure || '99').localeCompare(String(b.heure || '99'))));
    return byDay;
  }
  const row = e => {
    const on = !!S().checked[e.id];
    return `<label class="ag-ev ${on ? 'on' : ''}"><input type="checkbox" data-ag-check="${esc(e.id)}" ${on ? 'checked' : ''}>
      <span class="ag-ico">${ICO[e.type] || '📌'}</span>
      <span class="ag-t"><b>${e.heure ? `<span class="ag-h">${esc(e.heure.replace(/:00$/, ' h').replace(':', ' h '))}</span> ` : ''}${esc(e.titre)}</b>
        <small>${esc(e.lieu || '')}${e.multi && e.fin ? ` · jusqu'au ${esc(frDate(e.fin, { day: 'numeric', month: 'long' }))}` : ''}</small>
        ${e.note ? `<small class="ag-note">⚠️ ${esc(e.note)}</small>` : ''}
        <small class="ag-src">${(e.sources || []).map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)} ↗</a>`).join(' · ')}</small></span></label>`;
  };
  function render(A) {
    const st = S(), villes = (A && A.villes) || [];
    if (!A || !villes.length) return '<p class="muted">L\'agenda arrive avec la mise à jour de demain matin.</p>';
    const city = villes.includes(st.city) ? st.city : villes[0];
    const byDay = eventsFor(A, city), days = Object.keys(byDay), total = days.reduce((n, d) => n + byDay[d].length, 0);
    const mine = days.flatMap(d => byDay[d].filter(e => st.checked[e.id]).map(e => ({ ...e, d })));
    const dayBlock = d => byDay[d].length ? `<div class="ag-day"><div class="ag-dh">${esc(dayLabel(d))}</div>${byDay[d].map(row).join('')}</div>` : '';
    const first = days.slice(0, 2), rest = days.slice(2);
    return `<div class="ag-head"><b>📅 Cette semaine à</b><select data-ag-city aria-label="Choisir la ville">${villes.map(v => `<option ${v === city ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></div>
      ${mine.length ? `<p class="ag-mine">✓ Tu suis <b>${mine.length}</b> événement${mine.length > 1 ? 's' : ''} cette semaine : ${mine.map(e => `${esc(e.titre)} (${esc(dayLabel(e.d).toLowerCase())})`).join(' · ')}</p>` : ''}
      ${total ? first.map(dayBlock).join('') + (rest.some(d => byDay[d].length) ? `<details class="ag-more"><summary>Voir la suite de la semaine (${rest.reduce((n, d) => n + byDay[d].length, 0)})</summary>${rest.map(dayBlock).join('')}</details>` : '')
        : `<p class="muted">Pas encore d'événement repéré à ${esc(city)} cette semaine : la mise à jour de chaque matin complète l'agenda.</p>`}
      <p class="ag-foot">Coche ce que tu veux couvrir ou suivre. Mis à jour chaque matin pour les 7 jours à venir${A.updated ? ` (dernière mise à jour : ${esc(frDate(String(A.updated).slice(0, 10), { day: 'numeric', month: 'long' }))})` : ''}. Horaires et parcours peuvent changer : vérifie la veille auprès de la source.</p>`;
  }
  const fill = async () => { const el = $('#ag-slot'); if (!el) return; const A = await load(); const el2 = $('#ag-slot'); if (el2) el2.innerHTML = render(A); };
  // dans le Profil (déplacé depuis l'Actu à la demande de l'utilisateur, v71)
  ctx.addProfileTop(() => { loading = null; setTimeout(fill, 0); return '<section class="card ag" id="ag-slot"><p class="muted">Chargement de l\'agenda…</p></section>'; });

  document.addEventListener('change', e => {
    const c = e.target.closest('[data-ag-check]');
    if (c) { const st = S(); if (c.checked) st.checked[c.dataset.agCheck] = TODAY; else delete st.checked[c.dataset.agCheck]; ctx.save(); const el = $('#ag-slot'); if (el && window.SCOOP_AGENDA) { const open = !!$('.ag-more[open]', el); el.innerHTML = render(window.SCOOP_AGENDA); if (open && $('.ag-more', el)) $('.ag-more', el).open = true; } return; }
    const v = e.target.closest('[data-ag-city]');
    if (v) { S().city = v.value; ctx.save(); const el = $('#ag-slot'); if (el && window.SCOOP_AGENDA) el.innerHTML = render(window.SCOOP_AGENDA); }
  });
});
