/* =========================================================
   Scoop — QCM blanc type concours (v74)
   Une vraie épreuve blanche, comme le QCM des concours des écoles de journalisme :
   - sujet tiré des questions vérifiées de Scoop : actualité (éditions des 30 derniers jours),
     culture générale, institutions, médias et langue ;
   - chronomètre, aucune correction pendant l'épreuve, on peut changer ses réponses,
     passer une question, la marquer pour y revenir ; la copie est ramassée à la fin du temps ;
   - barème au choix : sans points négatifs, ou −0,5 par mauvaise réponse ;
   - corrigé complet à la fin : note sur 20, résultat par domaine, chaque question avec
     ta réponse, la bonne réponse et l'explication ; les erreurs vont dans « Mes erreurs ».
   - « Sujet de la semaine » : un sujet commun écrit chaque lundi par une routine (data/qcm-semaine.js,
     consigne scripts/QCM_HEBDO_PROMPT.md, vérifié par scripts/check-qcm.js) sur l'actu des 7 derniers jours.
   Adresse : #/qcm (tuile dans S'entraîner › Cours et fiches).
   ========================================================= */
(window.SCOOP_MODULES = window.SCOOP_MODULES || []).push(ctx => {
  'use strict';
  const { $, esc, rich, shuffle, frDate, TODAY, addDays } = ctx;
  const S = () => ctx.S;
  const LETTERS = 'ABCDE';
  const FORMATS = {
    court: { n: 20, min: 15, label: 'Court', sub: '20 questions · 15 min' },
    standard: { n: 40, min: 30, label: 'Standard', sub: '40 questions · 30 min' },
    long: { n: 60, min: 45, label: 'Complet', sub: '60 questions · 45 min' }
  };
  const DOMAINS = { actu: ['📰', 'Actualité'], culture: ['🧠', 'Culture générale'], fond: ['🏛️', 'Institutions, médias et langue'] };
  const MIXES = {
    mixte: { label: 'Mixte, comme au concours', sub: 'Moitié actu, moitié culture G, institutions et langue', w: { actu: 0.5, culture: 0.3, fond: 0.2 } },
    actu: { label: 'Actualité seulement', sub: 'Les éditions Scoop des 30 derniers jours', w: { actu: 1 } },
    culture: { label: 'Culture G et fondamentaux', sub: 'Histoire, arts, sciences, institutions, médias, langue', w: { culture: 0.6, fond: 0.4 } }
  };
  const PENALTY = 0.5;
  // questions qui n'ont de sens qu'avec le texte de l'info sous les yeux
  const NEEDS_TEXT = /\b(ce brief|cette info|ci-dessus|ce texte|cet article|cette dépêche|le brief)\b/i;
  // « quelle rédaction a publié ce titre ? » : utile pour lire la presse, pas une question de QCM de concours (qui porte sur les faits)
  const TITLE_Q = /(rédaction|média|journal|site) a (publié|titré)|a publié (le|ce) titre|qui titre|quel titre/i;

  const st = () => { const s = S(); s.qcmb = s.qcmb || { cur: null, hist: [], pref: {} }; s.qcmb.hist = s.qcmb.hist || []; s.qcmb.pref = s.qcmb.pref || {}; return s.qcmb; };
  const save = () => ctx.save();
  // sujet de la semaine (chargé à part, sans cache, comme l'agenda)
  let SEM = null, semLoaded = null;
  const loadSem = () => semLoaded || (semLoaded = new Promise(res => {
    const sc = document.createElement('script'); sc.src = `data/qcm-semaine.js?t=${Date.now()}`;
    sc.onload = () => { sc.remove(); const s = window.SCOOP_QCM_SEMAINE; SEM = s && Array.isArray(s.questions) && s.questions.length >= 10 ? s : null; res(SEM); };
    sc.onerror = () => { sc.remove(); res(null); };
    document.head.appendChild(sc);
  }));
  const dm = d => frDate(d, { day: 'numeric', month: 'long' }).replace(/^1 /, '1er ');
  const semDates = () => SEM ? `du ${dm(SEM.du)} au ${dm(SEM.au)}` : '';
  let view = { i: 0, filter: 'erreurs', confirm: false, result: null };   // état d'affichage (non enregistré)
  let timer = null;

  // ---------------------------------------------------------- Le sujet
  const okQcm = ex => ex && ex.t === 'qcm' && Array.isArray(ex.c) && ex.c.length >= 3 && ex.c.length <= 5 && Number.isInteger(ex.a) && ex.c[ex.a] != null && !NEEDS_TEXT.test(ex.q || '') && !TITLE_Q.test(ex.q || '');
  const okVf = ex => ex && ex.t === 'vf' && typeof ex.a === 'boolean' && !NEEDS_TEXT.test(ex.q || '') && !TITLE_Q.test(ex.q || '');
  // une question de l'épreuve : énoncé, choix mélangés, index de la bonne réponse, explication, origine
  function toItem(ex, dom, from, id) {
    if (okVf(ex)) return { id, dom, from, q: ex.q, c: ['Vrai', 'Faux'], a: ex.a ? 0 : 1, x: ex.x || '', vf: true, ex };
    const order = shuffle(ex.c.map((_, k) => k));
    return { id, dom, from, q: ex.q, c: order.map(k => ex.c[k]), a: order.indexOf(ex.a), x: ex.x || '', ex };
  }
  async function pools() {
    const out = { actu: [], culture: [], fond: [] };
    const from = addDays(TODAY, -30);
    const dates = (ctx.INDEX || []).map(d => d.date).filter(d => d <= TODAY && d >= from);
    const days = await Promise.all(dates.map(d => ctx.getDay(d).catch(() => null)));
    days.forEach((day, k) => {
      if (!day) return;
      const date = dates[k];
      (day.lessons || []).forEach((l, li) => (l.exercises || []).forEach((ex, ei) => {
        if (okQcm(ex) || okVf(ex)) out.actu.push(toItem(ex, 'actu', `Actu du ${frDate(date, { day: 'numeric', month: 'long' })}`, `qcmb:day:${date}:${li}:${ei}`));
      }));
    });
    const add = (units, dom) => (units || []).forEach(u => (u.lessons || []).forEach((l, li) => (l.exercises || []).forEach((ex, ei) => {
      if (okQcm(ex) || okVf(ex)) out[dom].push(toItem(ex, dom, u.title, `qcmb:unit:${u.id}:${li}:${ei}`));
    })));
    add(window.SCOOP_CULTURE, 'culture');
    add(ctx.UNITS, 'fond');
    // pas deux fois la même question (même énoncé)
    const seen = new Set();
    Object.keys(out).forEach(d => { out[d] = shuffle(out[d]).filter(it => { const k = String(it.q).toLowerCase().replace(/\W+/g, ''); if (seen.has(k)) return false; seen.add(k); return true; }); });
    return out;
  }
  // le sujet : on préfère les vrais QCM à 4 choix (au plus un quart de vrai/faux), répartis selon le dosage
  function compose(pool, mix, n) {
    const w = MIXES[mix].w, doms = Object.keys(w);
    const want = {}; let left = n;
    doms.forEach((d, k) => { want[d] = k === doms.length - 1 ? left : Math.round(n * w[d]); left -= want[d]; });
    const pick = [];
    const take = (d, k) => {
      const l = pool[d]; const q = l.filter(x => !x.vf), v = l.filter(x => x.vf);
      const nv = Math.min(v.length, Math.floor(k / 4)), nq = Math.min(q.length, k - nv);
      const got = q.slice(0, nq).concat(v.slice(0, Math.min(v.length, k - nq)));
      pool[d] = l.filter(x => !got.includes(x));
      return got;
    };
    doms.forEach(d => pick.push(...take(d, want[d])));
    // un domaine trop pauvre : on complète avec les autres domaines du dosage
    for (const d of doms) { if (pick.length >= n) break; pick.push(...take(d, n - pick.length)); }
    return shuffle(pick).slice(0, n);
  }

  async function start(fmt, mix, neg) {
    const F = FORMATS[fmt] || FORMATS.standard;
    let items, minutes = F.min;
    if (mix === 'semaine' && SEM) {
      items = shuffle(SEM.questions.map((x, k) => toItem({ t: 'qcm', q: x.q, c: x.c, a: x.a, x: x.x }, DOMAINS[x.dom] ? x.dom : 'actu',
        x.date ? `Actu du ${frDate(x.date, { day: 'numeric', month: 'long' })}` : 'Sujet de la semaine', `qcmb:sem:${SEM.semaine}:${k}`)));
      items.forEach((it, k) => { it.src = (SEM.questions.find(x => x.q === it.q) || {}).sources || []; });
      minutes = SEM.duree || Math.round(items.length * 0.75); fmt = 'semaine';
    } else {
      if (mix === 'semaine') mix = 'mixte';
      items = compose(await pools(), MIXES[mix] ? mix : 'mixte', F.n);
    }
    if (items.length < 10) { alertBox('Pas assez de questions pour composer une épreuve. Reviens après la prochaine édition.'); return; }
    const now = Date.now();
    const q = st();
    q.cur = { fmt, mix, neg: !!neg, items, ans: items.map(() => null), flag: items.map(() => false), start: now, end: now + Math.round(minutes * 60e3 * (fmt === 'semaine' ? 1 : items.length / F.n)), at: TODAY, sem: fmt === 'semaine' ? SEM.semaine : null };
    q.pref = { fmt, mix, neg: !!neg };
    save();
    view = { i: 0, filter: 'erreurs', confirm: false, result: null };
    render();
  }

  // ---------------------------------------------------------- Correction
  function grade(cur, timeUp) {
    const r = { ok: 0, ko: 0, blank: 0, n: cur.items.length, dom: {}, timeUp: !!timeUp };
    cur.items.forEach((it, k) => {
      const a = cur.ans[k], d = (r.dom[it.dom] = r.dom[it.dom] || { n: 0, ok: 0 });
      d.n++;
      if (a == null) r.blank++;
      else if (a === it.a) { r.ok++; d.ok++; }
      else r.ko++;
    });
    r.points = r.ok - (cur.neg ? PENALTY * r.ko : 0);
    r.note = Math.max(0, Math.round(r.points / r.n * 20 * 10) / 10);
    r.dur = Math.min(Date.now(), cur.end) - cur.start;
    return r;
  }
  function submit(timeUp) {
    const q = st(), cur = q.cur; if (!cur) return;
    const r = grade(cur, timeUp);
    // carnet d'erreurs : questions fausses ET sans réponse
    const s = S();
    cur.items.forEach((it, k) => {
      if (cur.ans[k] === it.a) return;
      if (!s.review.some(x => x.id === it.id)) s.review.push({ id: it.id, ex: it.ex, from: `QCM blanc du ${frDate(TODAY, { day: 'numeric', month: 'long' })}`, at: TODAY });
    });
    while (s.review.length > 300) s.review.shift();
    // « Mon niveau » (Mes candidatures › planning) : les réponses comptent comme les quiz
    if (s.skills) cur.items.forEach((it, k) => {
      const b = it.dom === 'actu' ? 'actu' : 'culture';
      if (!s.skills[b]) return;
      s.skills[b].push(cur.ans[k] === it.a ? 1 : 0); if (s.skills[b].length > 40) s.skills[b].shift();
    });
    ctx.addXp(r.ok * 2); ctx.markActive();
    q.hist.push({ at: TODAY, sem: cur.sem || null, fmt: cur.fmt, mix: cur.mix, neg: cur.neg, n: r.n, ok: r.ok, ko: r.ko, blank: r.blank, note: r.note, dur: r.dur });
    if (q.hist.length > 30) q.hist.shift();
    q.last = { cur, r };   // le dernier corrigé reste consultable
    q.cur = null;
    save();
    view = { i: 0, filter: r.ko + r.blank ? 'erreurs' : 'toutes', confirm: false, result: true };
    try { ctx.sfx.end(); } catch (e) { /* son coupé */ }
    if (r.note >= 14) try { ctx.confetti(); } catch (e) { /* ignore */ }
    try { ctx.renderChrome(); } catch (e) { /* ignore */ }
    render();
  }

  // ---------------------------------------------------------- Affichage
  const mmss = ms => { const t = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const noteStr = n => String(n).replace('.', ',');
  const back = `<p class="l-back"><a href="#/learn/apprendre">← Cours et fiches</a></p>`;
  function alertBox(msg) { const el = $('#qb-root'); if (el) el.insertAdjacentHTML('afterbegin', `<div class="banner">ℹ️ <span>${esc(msg)}</span></div>`); }

  function viewSetup() {
    const q = st(), p = q.pref, fmt = FORMATS[p.fmt] ? p.fmt : 'standard';
    const mix = SEM && (p.mix === 'semaine' || !p.mix) ? 'semaine' : MIXES[p.mix] ? p.mix : 'mixte';
    const semDone = SEM ? q.hist.filter(h => h.sem === SEM.semaine) : [];
    const hist = q.hist.slice(-8);
    const best = q.hist.length ? Math.max(...q.hist.map(h => h.note)) : null;
    const radio = (name, key, val, on, t, sub) => `<label class="qb-opt ${on ? 'on' : ''}"><input type="radio" name="${name}" value="${esc(val)}" ${on ? 'checked' : ''}><span><b>${esc(t)}</b><small>${esc(sub)}</small></span></label>`;
    return `${back}<div class="kicker">Épreuve blanche</div>
      <h1 class="l-h1">QCM blanc type concours</h1>
      <p class="muted">Comme le jour J : un chronomètre, aucune correction pendant l'épreuve, et le corrigé complet à la fin. Tu peux changer tes réponses, passer une question et y revenir jusqu'à ce que tu rendes ta copie.</p>
      ${q.cur ? `<div class="card qb-resume"><div><b>⏱️ Une épreuve est en cours</b><small>${q.cur.ans.filter(a => a != null).length}/${q.cur.items.length} réponses · il reste ${mmss(q.cur.end - Date.now())}</small></div><button class="btn small primary" data-qb="resume">Reprendre</button></div>` : ''}
      <form class="card qb-setup" id="qb-form">
        <h3>Durée</h3>
        <div class="qb-opts qb-fmts ${mix === 'semaine' ? 'off' : ''}">${Object.entries(FORMATS).map(([k, f]) => radio('fmt', 'fmt', k, k === fmt, f.label, f.sub)).join('')}</div>
        <h3>Programme</h3>
        <div class="qb-opts">${SEM ? radio('mix', 'mix', 'semaine', mix === 'semaine', '📅 Sujet de la semaine', `${SEM.questions.length} questions sur l'actu ${semDates()} · ${SEM.duree || Math.round(SEM.questions.length * 0.75)} min · durée fixe${semDone.length ? ` · déjà passé : ${noteStr(semDone[semDone.length - 1].note)}/20` : ''}`) : ''}${Object.entries(MIXES).map(([k, m]) => radio('mix', 'mix', k, k === mix, m.label, m.sub)).join('')}</div>
        <h3>Barème</h3>
        <label class="qb-neg"><input type="checkbox" name="neg" ${p.neg ? 'checked' : ''}><span><b>Points négatifs</b><small>+1 par bonne réponse, −${noteStr(PENALTY)} par mauvaise, 0 sans réponse. Certains QCM de concours pénalisent les réponses au hasard : entraîne-toi à ne répondre que si tu sais.</small></span></label>
        <ul class="qb-rules">
          <li>Les réponses ne s'affichent <b>qu'à la fin</b>.</li>
          <li>À la fin du temps, la copie est <b>ramassée automatiquement</b>.</li>
          <li>Tes erreurs sont ajoutées à <b>Mes erreurs</b> pour les retravailler.</li>
        </ul>
        <button class="btn primary block" type="submit" ${q.cur ? 'disabled' : ''}>Commencer l'épreuve</button>
        ${q.cur ? `<p class="qb-small">Termine ou abandonne l'épreuve en cours pour en commencer une autre. <button type="button" class="qb-link" data-qb="abandon">Abandonner</button></p>` : ''}
      </form>
      ${q.last ? `<button class="btn ghost block qb-lastbtn" data-qb="last">📋 Revoir mon dernier corrigé (${noteStr(q.last.r.note)}/20)</button>` : ''}
      ${hist.length ? `<div class="card qb-histcard"><h3>Mes notes${best != null ? ` <small>meilleure : ${noteStr(best)}/20</small>` : ''}</h3>
        <div class="pp-hist">${hist.map(h => `<span><b>${noteStr(h.note)}</b><small>${esc(frDate(h.at, { day: 'numeric', month: 'short' }))} · ${h.sem ? 'semaine' : h.n + ' q.'}${h.neg ? ' · −' : ''}</small></span>`).join('')}</div></div>` : ''}`;
  }

  function viewExam() {
    const cur = st().cur, n = cur.items.length, i = Math.min(Math.max(view.i, 0), n - 1), it = cur.items[i], a = cur.ans[i];
    const answered = cur.ans.filter(x => x != null).length, blank = n - answered;
    const left = cur.end - Date.now();
    return `<div class="qb-exam" id="qb-exam">
      <div class="qb-bar">
        <span class="qb-timer ${left < 120e3 ? 'urgent' : ''}" id="qb-timer" role="timer" aria-label="Temps restant">⏱️ ${mmss(left)}</span>
        <span class="qb-count">${answered}/${n} réponses</span>
        <button class="btn small primary" data-qb="ask-submit">Rendre ma copie</button>
      </div>
      ${view.confirm ? `<div class="card qb-confirm" role="alertdialog" aria-label="Rendre la copie">
        <p><b>Rendre ta copie maintenant ?</b><br>${blank ? `Il reste <b>${blank} question${blank > 1 ? 's' : ''} sans réponse</b>${cur.neg ? ' (0 point chacune, pas de pénalité)' : ''}.` : 'Tu as répondu à toutes les questions.'}${cur.flag.some(Boolean) ? ` ${cur.flag.filter(Boolean).length} question(s) marquée(s) 🚩.` : ''} Tu ne pourras plus modifier tes réponses.</p>
        <div class="qb-row"><button class="btn small ghost" data-qb="cancel-submit">Continuer l'épreuve</button><button class="btn small primary" data-qb="submit">Rendre ma copie</button></div></div>` : ''}
      <div class="card qb-q">
        <div class="qb-qhead"><span>Question ${i + 1} sur ${n}</span><span class="qb-dom">${DOMAINS[it.dom][0]} ${esc(DOMAINS[it.dom][1])}</span></div>
        <h2 class="qb-qt">${rich(it.q)}</h2>
        <div class="qb-choices" role="radiogroup" aria-label="Réponses">${it.c.map((c, k) => `<button class="qb-ch ${a === k ? 'sel' : ''}" role="radio" aria-checked="${a === k}" data-qb="pick" data-k="${k}"><span class="qb-l">${LETTERS[k]}</span><span>${rich(c)}</span></button>`).join('')}</div>
        <div class="qb-row qb-tools">
          <button class="qb-link" data-qb="flag">${cur.flag[i] ? '🚩 Marquée : enlever' : '🏳️ Marquer pour y revenir'}</button>
          ${a != null ? `<button class="qb-link" data-qb="clear">Effacer ma réponse</button>` : ''}
        </div>
        <div class="qb-row qb-nav">
          <button class="btn small ghost" data-qb="prev" ${i === 0 ? 'disabled' : ''}>← Précédente</button>
          ${i < n - 1 ? `<button class="btn small blue" data-qb="next">Suivante →</button>` : `<button class="btn small primary" data-qb="ask-submit">Terminer</button>`}
        </div>
      </div>
      <div class="card qb-grid-card">
        <div class="qb-legend"><span><i class="qb-sq done"></i> répondue</span><span><i class="qb-sq"></i> sans réponse</span><span><i class="qb-sq flag"></i> marquée</span></div>
        <div class="qb-grid">${cur.items.map((_, k) => `<button class="qb-sq ${cur.ans[k] != null ? 'done' : ''} ${cur.flag[k] ? 'flag' : ''} ${k === i ? 'cur' : ''}" data-qb="go" data-k="${k}" aria-label="Question ${k + 1}${cur.ans[k] != null ? ', répondue' : ''}${cur.flag[k] ? ', marquée' : ''}">${k + 1}</button>`).join('')}</div>
      </div>
      <p class="qb-small">Astuce clavier : A à ${LETTERS[Math.max(...cur.items.map(x => x.c.length)) - 1]} pour répondre, ← → pour changer de question.</p>
    </div>`;
  }

  function viewResult() {
    const { cur, r } = st().last, n = r.n;
    const mention = r.note >= 16 ? 'Excellent : niveau admissible sur ce QCM.' : r.note >= 12 ? 'Bon résultat : continue à travailler tes points faibles.' : r.note >= 8 ? 'C\'est un début : reprends tes erreurs ci-dessous, une par une.' : 'Ne te décourage pas : le QCM se gagne par la veille quotidienne. Reprends le corrigé.';
    const prev = st().hist.slice(0, -1).filter(h => h.mix === cur.mix).pop();
    const diff = prev ? Math.round((r.note - prev.note) * 10) / 10 : null;
    const F = { toutes: 'Toutes', erreurs: 'Fausses', blanc: 'Sans réponse', justes: 'Justes', marquees: '🚩 Marquées' };
    const cnt = { toutes: n, erreurs: r.ko, blanc: r.blank, justes: r.ok, marquees: cur.flag.filter(Boolean).length };
    const keep = k => { const a = cur.ans[k], it = cur.items[k]; return view.filter === 'toutes' || (view.filter === 'erreurs' && a != null && a !== it.a) || (view.filter === 'blanc' && a == null) || (view.filter === 'justes' && a === it.a) || (view.filter === 'marquees' && cur.flag[k]); };
    const list = cur.items.map((it, k) => {
      if (!keep(k)) return '';
      const a = cur.ans[k], ok = a === it.a, st8 = a == null ? 'blank' : ok ? 'ok' : 'ko';
      const pts = a == null ? '0' : ok ? '+1' : cur.neg ? `−${noteStr(PENALTY)}` : '0';
      return `<div class="card qb-cor ${st8}">
        <div class="qb-qhead"><span>Q${k + 1} · ${DOMAINS[it.dom][0]} ${esc(it.from)}${cur.flag[k] ? ' · 🚩' : ''}</span><b class="qb-pts">${pts}</b></div>
        <p class="qb-cq">${rich(it.q)}</p>
        <ul class="qb-cl">${it.c.map((c, j) => `<li class="${j === it.a ? 'good' : ''} ${j === a && !ok ? 'bad' : ''}"><span class="qb-l">${LETTERS[j]}</span><span>${rich(c)}</span>${j === it.a ? '<em>bonne réponse</em>' : j === a ? '<em>ta réponse</em>' : ''}</li>`).join('')}</ul>
        ${a == null ? `<p class="qb-blank">Pas de réponse.</p>` : ''}
        ${it.x ? `<p class="qb-x">💡 ${rich(it.x)}</p>` : ''}
        ${it.src && it.src.length ? `<p class="qb-src">Sources : ${it.src.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} ↗</a>`).join(' · ')}</p>` : ''}
      </div>`;
    }).join('');
    return `${back}<div class="kicker">Corrigé · QCM blanc</div>
      <div class="card qb-score">
        ${r.timeUp ? `<p class="qb-timeup">⏰ Temps écoulé : ta copie a été ramassée.</p>` : ''}
        <div class="qb-note"><b>${noteStr(r.note)}</b><span>/20</span></div>
        <p class="qb-mention">${esc(mention)}${diff != null ? ` <span class="${diff >= 0 ? 'up' : 'down'}">${diff >= 0 ? '▲ +' : '▼ '}${noteStr(diff)} depuis la dernière fois</span>` : ''}</p>
        <div class="qb-stats">
          <span class="ok"><b>${r.ok}</b><small>justes</small></span>
          <span class="ko"><b>${r.ko}</b><small>fausses</small></span>
          <span><b>${r.blank}</b><small>sans réponse</small></span>
          <span><b>${mmss(r.dur)}</b><small>temps utilisé</small></span>
        </div>
        <p class="qb-small">${n} questions · ${cur.neg ? `+1 / −${noteStr(PENALTY)} / 0` : 'sans points négatifs'} · ${noteStr(Math.round(r.points * 10) / 10).replace('-', '−')} point${Math.abs(r.points) > 1 ? 's' : ''} sur ${n}</p>
        <div class="qb-doms">${Object.keys(DOMAINS).filter(d => r.dom[d]).map(d => { const v = r.dom[d], p = Math.round(v.ok / v.n * 100); return `<div class="pp-sk"><span class="pp-skl">${DOMAINS[d][0]} ${esc(DOMAINS[d][1])}</span><span class="pp-bar"><i style="width:${p}%"></i></span><b>${v.ok}/${v.n}</b></div>`; }).join('')}</div>
        ${r.ko + r.blank ? `<p class="qb-small">📌 Les ${r.ko + r.blank} questions fausses ou sans réponse sont dans <a href="#/learn/revoir">Mes erreurs</a>.</p>` : ''}
        <div class="qb-row"><button class="btn small primary" data-qb="again">Nouveau QCM blanc</button>${r.ko + r.blank ? `<a class="btn small ghost" href="#/learn/revoir">Refaire mes erreurs</a>` : ''}</div>
      </div>
      <h2 class="qb-h2">Le corrigé, question par question</h2>
      <nav class="p-tabs qb-filters" aria-label="Filtrer le corrigé">${Object.keys(F).filter(k => cnt[k] || k === 'toutes').map(k => `<button class="p-tab ${view.filter === k ? 'on' : ''}" data-qb="filter" data-f="${k}">${F[k]} (${cnt[k]})</button>`).join('')}</nav>
      ${list || `<p class="muted">Aucune question dans cette catégorie.</p>`}`;
  }

  function render() {
    const root = $('#qb-root'); if (!root) return;
    const q = st();
    if (q.cur && Date.now() >= q.cur.end) { submit(true); return; }
    root.innerHTML = q.cur && view.result !== 'setup' ? viewExam() : view.result === true && q.last ? viewResult() : viewSetup();
    tick();
  }
  function tick() {
    clearInterval(timer); timer = null;
    if (!st().cur || !$('#qb-exam')) return;
    timer = setInterval(() => {
      const cur = st().cur, el = $('#qb-timer');
      if (!cur || !el) { clearInterval(timer); timer = null; return; }
      const left = cur.end - Date.now();
      if (left <= 0) { clearInterval(timer); timer = null; submit(true); return; }
      el.textContent = `⏱️ ${mmss(left)}`; el.classList.toggle('urgent', left < 120e3);
    }, 500);
  }

  // ---------------------------------------------------------- Actions
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-qb]'); if (!b || !$('#qb-root')) return;
    const q = st(), cur = q.cur, act = b.dataset.qb, k = Number(b.dataset.k);
    e.preventDefault();
    if (act === 'pick' && cur) { cur.ans[view.i] = cur.ans[view.i] === k ? null : k; save(); }
    else if (act === 'clear' && cur) { cur.ans[view.i] = null; save(); }
    else if (act === 'flag' && cur) { cur.flag[view.i] = !cur.flag[view.i]; save(); }
    else if (act === 'prev') view.i = Math.max(0, view.i - 1);
    else if (act === 'next' && cur) view.i = Math.min(cur.items.length - 1, view.i + 1);
    else if (act === 'go') view.i = k;
    else if (act === 'ask-submit') view.confirm = true;
    else if (act === 'cancel-submit') view.confirm = false;
    else if (act === 'submit') { submit(false); window.scrollTo(0, 0); return; }
    else if (act === 'resume') view.result = null;
    else if (act === 'abandon') { if (cur) { q.cur = null; save(); } view.result = 'setup'; }
    else if (act === 'last') view.result = true;
    else if (act === 'again') { view.result = 'setup'; render(); window.scrollTo(0, 0); return; }
    else if (act === 'filter') view.filter = b.dataset.f;
    else return;
    if (['next', 'prev', 'go'].includes(act)) view.confirm = false;
    render();
    if (['next', 'prev', 'go', 'ask-submit'].includes(act)) { const el = $(act === 'ask-submit' ? '.qb-confirm' : '.qb-q'); if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  });
  document.addEventListener('submit', e => {
    if (e.target.id !== 'qb-form') return;
    e.preventDefault(); e.stopPropagation();
    const f = new FormData(e.target), btn = $('button[type=submit]', e.target);
    if (btn) { btn.disabled = true; btn.textContent = 'Préparation du sujet…'; }
    start(f.get('fmt'), f.get('mix'), f.get('neg') === 'on').then(() => window.scrollTo(0, 0));
  }, true);
  document.addEventListener('change', e => {   // option choisie : encadré mis à jour sans tout redessiner
    const inp = e.target.closest('#qb-form input[type=radio]'); if (!inp) return;
    document.querySelectorAll(`#qb-form input[name="${inp.name}"]`).forEach(x => x.closest('.qb-opt').classList.toggle('on', x.checked));
    if (inp.name === 'mix') { const f = $('.qb-fmts'); if (f) f.classList.toggle('off', inp.value === 'semaine'); }
  });
  document.addEventListener('keydown', e => {
    const cur = st().cur; if (!cur || !$('#qb-exam') || e.ctrlKey || e.metaKey || e.altKey || /input|textarea|select/i.test((e.target.tagName || ''))) return;
    const it = cur.items[view.i], key = e.key.toUpperCase(), li = LETTERS.indexOf(key);
    if (li >= 0 && key.length === 1 && li < it.c.length) { cur.ans[view.i] = cur.ans[view.i] === li ? null : li; save(); render(); }
    else if (e.key === 'ArrowRight' && view.i < cur.items.length - 1) { view.i++; view.confirm = false; render(); }
    else if (e.key === 'ArrowLeft' && view.i > 0) { view.i--; view.confirm = false; render(); }
  });

  // ---------------------------------------------------------- Page #/qcm
  ctx.addRoute('qcm', async () => {
    await loadSem();
    setTimeout(() => {
      document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.nav === 'learn'));
      if (view.result !== true || !st().last) view.result = null;
      render();
    }, 0);
    return `<div id="qb-root" class="qb"><div class="empty"><h2>Chargement…</h2></div></div>`;
  });
  window.addEventListener('hashchange', () => { if (!/^#\/qcm/.test(location.hash)) { clearInterval(timer); timer = null; if (view.result === true) view.result = null; } });
});
