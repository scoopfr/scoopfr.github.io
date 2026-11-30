/* =========================================================
   Scoop — Prépa « qui fait la différence » (v62)
   1. Mon calendrier : échéances des concours choisis (Mes concours), phase de l'année, plan de la semaine
   2. Sujets de fond : les infos d'un même sujet sur 14 jours, regroupées (chronologie, acteurs, questions de jury)
   4. Épreuve blanche de la semaine : 20 questions sur l'actu des 7 derniers jours, score suivi semaine après semaine
   5. Mon dossier : les pièces du dossier de candidature, avec brouillon conservé et contrôles automatiques
   6. Tableau de bord : actualité, culture générale, écriture, oral, calculés sur tes vraies réponses
   Tout est tiré des éditions vérifiées, des annales publiques et des dates de data/concours.js : rien d'inventé.
   ========================================================= */
(window.SCOOP_MODULES = window.SCOOP_MODULES || []).push(ctx => {
  'use strict';
  const { $, esc, rich, shuffle, norm, frDate, TODAY, parseYmd, addDays, ymd } = ctx;
  const P = ctx.PREPA, AN = window.SCOOP_ANNALES, CC = window.SCOOP_CONCOURS;
  const S = () => ctx.S;
  const DAY = 864e5;
  const daysTo = d => Math.round((d - parseYmd(TODAY)) / DAY);
  const fmtShort = d => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  const plain = t => String(t || '').replace(/\*\*|\*/g, '');

  // ============================================================ 6. COMPÉTENCES (résultats réels)
  const SK = { actu: ['📰', 'Actualité'], culture: ['🧠', 'Culture générale'], ecriture: ['✍️', 'Écriture'], oral: ['🎤', 'Oral'] };
  const skills = () => { const s = S(); s.skills = s.skills || {}; Object.keys(SK).forEach(k => { s.skills[k] = s.skills[k] || []; }); return s.skills; };
  function bucketOf(it, key) {
    const ex = (it && it.ex) || {}, k = String(key || ''), q = String(ex.q || '');
    if (ex.t === 'write') return /^🎤/.test(q) || /^(oral|train:oral)/.test(k) ? 'oral' : 'ecriture';
    if (/^(cgmix|unit|cg|train:savoirs)/.test(k)) return 'culture';
    if (/^ecr/.test(k)) return 'ecriture';
    if (/^(day|story|mem|rappel|fond|blanc|feed|review|quick)/.test(k) || /^(day|mem|auto|blanc):/.test(String(it && it.id))) return 'actu';
    return 'culture';
  }
  ctx.onAnswer((ok, src, it, key) => {
    if (!it || it.retry) return;   // seule la première tentative compte
    const b = bucketOf(it, key), sk = skills();
    sk[b].push(ok ? 1 : 0); if (sk[b].length > 40) sk[b].shift();
    // épreuve blanche : score de la semaine
    if (/^blanc:/.test(String(key || ''))) {
      const w = String(key).split(':')[1], s = S(); s.blanc = s.blanc || {};
      const r = (s.blanc[w] = s.blanc[w] || { n: 0, ok: 0 }); r.n++; if (ok) r.ok++; r.at = TODAY;
    }
    ctx.save();
  });
  const pct = a => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 100) : null);
  const NEXT = { actu: ['Faire le quiz du jour', '#/day'], culture: ['Quiz Culture G', 'start:cgmix'], ecriture: ['Un atelier d\'écriture', '#/learn/prepa/ecriture'], oral: ['Simulation d\'entretien', '#/learn/prepa/oral'] };
  function dashboard() {
    const sk = skills();
    const rows = Object.keys(SK).map(k => ({ k, v: pct(sk[k]), n: sk[k].length }));
    // point faible : jamais travaillé, ou le plus bas des domaines travaillés (5 réponses au moins)
    const weak = rows.find(r => r.n === 0) || rows.filter(r => r.n >= 5).sort((a, b) => a.v - b.v)[0];
    const go = weak ? NEXT[weak.k] : null;
    const link = g => g[1].startsWith('start:') ? `<button class="btn small primary" data-start="${esc(g[1].slice(6))}">${esc(g[0])}</button>` : `<a class="btn small primary" href="${esc(g[1])}">${esc(g[0])}</a>`;
    return `<div class="card pp-dash"><div class="kicker">Mon niveau, sur mes vraies réponses</div>
      ${rows.map(r => `<div class="pp-sk"><span class="pp-skl">${SK[r.k][0]} ${SK[r.k][1]}</span><span class="pp-bar"><i style="width:${r.v == null ? 0 : r.v}%"></i></span><b>${r.v == null ? '—' : r.v + ' %'}</b><small>${r.n ? r.n + ' rép.' : 'pas encore'}</small></div>`).join('')}
      ${weak ? `<div class="pp-reco">🎯 <span>${weak.n === 0 ? `Tu n'as pas encore travaillé <b>${esc(SK[weak.k][1].toLowerCase())}</b>` : `Ton point faible : <b>${esc(SK[weak.k][1].toLowerCase())}</b> (${weak.v} %)`}.</span>${link(go)}</div>` : ''}
      <p class="pp-note">Calculé sur tes 40 dernières réponses par domaine (première tentative seulement).</p></div>`;
  }

  // ============================================================ 1. MON CALENDRIER
  // Phase de l'année : ce qui compte maintenant, d'après le calendrier réel des concours (inscriptions de novembre à mars,
  // dossiers et écrits de janvier à mars, oraux d'avril à juin)
  function phase() {
    const m = parseYmd(TODAY).getMonth() + 1;
    if (m >= 11 || m === 1) return { id: 'dossier', t: 'Inscriptions et dossiers', d: 'Les inscriptions ouvrent et les premiers dossiers sont à rendre (Sciences Po dès janvier). Priorité : ton dossier, et l\'actu de fond.', plan: [['📁 Avancer une pièce de mon dossier', '#/learn/prepa/dossier'], ['🗂️ Revoir un grand sujet du moment', '#/learn/prepa/fond'], ['📰 Quiz du jour', '#/day']] };
    if (m <= 3) return { id: 'ecrits', t: 'Dossiers et écrits', d: 'Derniers dossiers et épreuves écrites (synthèse de dépêches au CELSA, écrits de l\'IJBA, de CY Cergy…). Priorité : l\'entraînement en temps limité.', plan: [['⏱️ Examen blanc de la semaine', 'start:blanc'], ['🧩 Synthèse de dépêches', 'start:train:synth'], ['📁 Finir mon dossier', '#/learn/prepa/dossier']] };
    if (m <= 6) return { id: 'oraux', t: 'Oraux', d: 'Saison des oraux : actualité des derniers mois, motivation, culture. Priorité : les grands sujets du moment et la prise de parole.', plan: [['🎤 Simulation d\'entretien', '#/learn/prepa/oral'], ['🗂️ Grands sujets du moment', '#/learn/prepa/fond'], ['⏱️ Examen blanc', 'start:blanc']] };
    return { id: 'fond', t: 'Culture et actu de fond', d: 'Avant les inscriptions : installer l\'habitude de l\'actu et la culture générale, choisir tes écoles.', plan: [['🔎 Choisir mes écoles', '#/learn/prepa/concours'], ['🧠 Quiz Culture G', 'start:cgmix'], ['📰 Quiz du jour', '#/day']] };
  }
  function deadlines() {
    if (!ctx.concours || !CC) return [];
    const rows = ctx.concours.evaluate().filter(r => r.on && r.st && r.st.s);
    const out = [];
    rows.forEach(r => {
      const d = CC.schools[r.s.short] || {}, conf = !!d.confirmed;
      if (r.st.code === 'soon' && r.st.s.open) out.push({ date: r.st.s.open, school: r.s.short, what: 'ouverture des inscriptions', conf });
      out.push({ date: r.st.s.close, school: r.s.short, what: 'clôture des inscriptions', conf, written: r.s.written, oral: r.s.oral });
    });
    return out.filter(x => daysTo(x.date) >= 0).sort((a, b) => a.date - b.date);
  }
  const btn = ([label, href]) => href.startsWith('start:') ? `<button class="pp-do" data-start="${esc(href.slice(6))}">${label}</button>` : `<a class="pp-do" href="${esc(href)}">${label}</a>`;
  function calendar() {
    const ph = phase(), dl = deadlines();
    return `<div class="card pp-cal"><div class="kicker">Mon calendrier</div>
      <h3 class="pp-h">Phase actuelle : ${esc(ph.t)}</h3><p class="pp-p">${esc(ph.d)}</p>
      <div class="pp-plan"><b>Cette semaine</b>${ph.plan.map(btn).join('')}</div>
      ${dl.length ? `<div class="pp-dl"><b>Mes prochaines échéances</b><ul>${dl.slice(0, 6).map(x => { const n = daysTo(x.date); return `<li class="${n <= 21 ? 'hot' : ''}"><span class="pp-d">${esc(fmtShort(x.date))}</span><span><b>${esc(x.school)}</b> · ${esc(x.what)} · <i>dans ${n} j</i>${x.conf ? '' : ' <small title="Date de la session précédente">(à confirmer)</small>'}${x.written ? `<br><small>Écrits / dossier : ${esc(x.written)}</small>` : ''}</span></li>`; }).join('')}</ul></div>`
        : `<p class="pp-p">👉 <a href="#/learn/prepa/concours">Choisis tes écoles</a> : tes échéances s'afficheront ici, avec un rappel trois semaines avant.</p>`}
      <p class="pp-note">Dates « à confirmer » : celles de la session précédente, en attendant que l'école publie les nouvelles (vérification automatique chaque mois).</p></div>`;
  }
  // « Ta prochaine action » de l'accueil : une échéance dans les 21 jours
  ctx.addAction(() => {
    const x = deadlines().find(d => daysTo(d.date) <= 21);
    return x ? { ico: '⏰', title: `${x.school} : ${x.what}`, sub: `le ${fmtShort(x.date)}, dans ${daysTo(x.date)} jours${x.conf ? '' : ' (date à confirmer)'}`, href: '#/learn/prepa/concours' } : null;
  });

  // ============================================================ 2. SUJETS DE FOND
  const STOP = new Set('dans pour avec sans sous chez apres avant cette leur leurs plus moins entre contre vers selon depuis encore deja alors aussi tres tous toute toutes elle elles nous vous sont etre fait faire ainsi mais donc comme quand nouveau nouvelle nouveaux nouvelles premier premiere deux trois apres lundi mardi mercredi jeudi vendredi samedi dimanche janvier fevrier mars avril juin juillet aout septembre octobre novembre decembre annee annees france francais francaise monde pays president presidente gouvernement ministre cour cours appel proces justice tribunal juge juges jugement condamne condamnee paris guerre milliards millions euros dollars affaire'.split(' '));   // mots de procédure ou trop larges : « cour d'appel de Paris » reliait Depardieu et Sarkozy
  const toks = t => new Set(norm(t).split(' ').filter(w => w.length >= 4 && !STOP.has(w) && !/^\d+$/.test(w)));
  const propers = t => { const out = new Set(); String(t || '').split(/\s+/).slice(1).forEach(w => { if (/^[A-ZÉÈÀÂÎÔÛÇ][\p{L}’'-]{2,}/u.test(w)) norm(w).split(' ').forEach(x => { if (x.length >= 4 && !STOP.has(x)) out.add(x); }); }); return out; };
  let FOND = null;
  async function computeFond() {
    const days = await ctx.loadDays(14);
    const items = [];
    days.forEach(day => day.stories.forEach((s, i) => items.push({ day, s, i, date: day.date, t: toks(`${s.title} ${s.sujet || ''}`), p: propers(`${s.title} ${s.sujet || ''}`) })));
    const df = {}; items.forEach(x => x.t.forEach(w => { df[w] = (df[w] || 0) + 1; }));
    const rare = Math.max(4, Math.round(items.length * 0.06));
    const par = items.map((_, k) => k), find = k => (par[k] === k ? k : (par[k] = find(par[k])));
    for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++) {
      if (items[a].date === items[b].date) continue;
      let n = 0, np = 0;
      items[a].t.forEach(w => { if (items[b].t.has(w) && df[w] <= rare) { n++; if (items[a].p.has(w) && items[b].p.has(w)) np++; } });
      if ((n >= 2 && np >= 1) || np >= 2) par[find(a)] = find(b);
    }
    const groups = {};
    items.forEach((x, k) => { (groups[find(k)] = groups[find(k)] || []).push(x); });
    FOND = Object.values(groups).filter(g => new Set(g.map(x => x.date)).size >= 2)
      .map(g => {
        g.sort((a, b) => a.date.localeCompare(b.date) || a.i - b.i);
        const cnt = {}; g.forEach(x => x.p.forEach(w => { cnt[w] = (cnt[w] || 0) + 1; }));
        const id = `${g[0].date}-${g[0].i}`;
        return { id, items: g, last: g[g.length - 1], first: g[0], keys: Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).slice(0, 6), tag: g[g.length - 1].s.tag };
      })
      .sort((a, b) => b.last.date.localeCompare(a.last.date) || b.items.length - a.items.length);
    return FOND;
  }
  // acteurs : noms propres (2 à 3 mots à majuscule) cités au moins deux fois dans le sujet
  const NAME_RX = /[A-ZÉÈÀ][\p{L}'’-]+(?:\s+(?:de |d'|d’|du |la |le )?[A-ZÉÈÀ][\p{L}'’-]+){1,2}/gu;
  const BADN = /^(Le|La|Les|Un|Une|Des|Selon|Après|Avant|Depuis|Mais|Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche|Cour|Conseil|Assemblée)\b/;
  function actors(g) {
    const c = {};
    g.items.forEach(x => (plain(x.s.text).match(NAME_RX) || []).forEach(n => { if (!BADN.test(n)) c[n] = (c[n] || 0) + 1; }));
    return Object.keys(c).filter(n => c[n] >= 2).sort((a, b) => c[b] - c[a]).slice(0, 8);
  }
  const subjName = g => g.last.s.title;   // le titre (explicite) de la dernière info, pas le « sujet » volontairement flou des quiz
  function fondCard(g) {
    const a = actors(g), d1 = frDate(g.first.date, { day: 'numeric', month: 'long' }), d2 = frDate(g.last.date, { day: 'numeric', month: 'long' });
    return `<details class="card pp-fond"><summary><span class="tag">${esc(g.tag)}</span><b>${esc(subjName(g))}</b><small>${g.items.length} infos · du ${esc(d1)} au ${esc(d2)}</small></summary>
      <h4>📅 Chronologie</h4><ol class="pp-tl">${g.items.map(x => `<li><span class="pp-d">${esc(frDate(x.date, { day: 'numeric', month: 'short' }))}</span><span><a href="#/day/${esc(x.date)}/story-${x.i}">${esc(x.s.title)}</a></span></li>`).join('')}</ol>
      ${a.length ? `<h4>👥 Acteurs cités</h4><p class="pp-p">${a.map(esc).join(' · ')}</p>` : ''}
      <h4>📌 Où on en est</h4><p class="pp-p">${rich(g.last.s.text)}</p>
      ${g.last.s.why ? `<p class="pp-p"><b>💡 Pourquoi c'est important :</b> ${rich(g.last.s.why)}</p>` : ''}
      <h4>🎤 Ce qu'un jury pourrait te demander</h4><ul class="pp-qs">
        <li>Pouvez-vous nous résumer ce sujet en une minute ?</li>
        <li>Qu'est-ce qui a changé entre le ${esc(d1)} et le ${esc(d2)} ?</li>
        <li>${a.length >= 2 ? `Quelles sont les positions de ${esc(a[0])} et de ${esc(a[1])} ?` : 'Quels sont les acteurs, et que veulent-ils ?'}</li>
        <li>Quelle suite attendre, et que faudra-t-il surveiller ?</li>
        <li>Comment les médias ont-ils traité ce sujet ? Quelle source primaire consulter ?</li></ul>
      <p class="pp-note"><b>Trame de réponse :</b> le dernier fait daté → l'origine (le ${esc(d1)}) → deux acteurs et leurs positions → l'enjeu et la suite. Tout se trouve dans les infos ci-dessus.</p>
      <div class="pp-plan"><button class="pp-do" data-start="fond:${esc(g.id)}">🧠 Me tester sur ce sujet</button></div></details>`;
  }
  ctx.addPrepaTab('fond', '🗂️', 'Grands sujets', () => {
    setTimeout(async () => { const el = $('#pp-fond'); if (!el) return; const list = FOND || await computeFond(); el.innerHTML = list.length ? list.slice(0, 15).map(fondCard).join('') : '<p class="muted">Pas encore assez d\'éditions pour suivre un sujet sur plusieurs jours.</p>'; }, 0);
    return `<div class="card an-intro"><h3>🗂️ Les grands sujets du moment</h3><p>À l'oral, le jury ne demande pas un chiffre du jour : il te fait parler d'un <b>sujet qui dure</b>. Ici, les infos des 14 derniers jours sont regroupées par sujet, avec la chronologie, les acteurs et les questions qu'un jury pourrait poser. Tout vient des éditions vérifiées.</p></div><div id="pp-fond"><p class="muted">Je regroupe les infos…</p></div>`;
  }, 'concours');
  ctx.addLesson('fond', (key, id) => {
    const g = (FOND || []).find(x => x.id === id); if (!g) return null;
    const ks = new Set(g.keys), dates = new Set(g.items.map(x => x.date)), items = [];
    dates.forEach(date => {
      const day = ctx.DAYS[date]; if (!day) return;
      day.lessons.forEach((l, li) => l.exercises.forEach((ex, ei) => {
        if (!((ex.t === 'qcm' && ex.c.length <= 4) || ex.t === 'vf' || ex.t === 'input')) return;
        const t = toks(`${ex.q} ${ex.t === 'qcm' ? ex.c[ex.a] : ''} ${ex.x || ''}`); let n = 0; t.forEach(w => { if (ks.has(w)) n++; });
        if (n >= 1 && g.items.some(x => x.date === date && [...toks(`${x.s.title} ${x.s.text}`)].filter(w => t.has(w)).length >= 2)) items.push({ ex, id: `day:${date}:${li}:${ei}` });
      }));
    });
    if (!items.length) return null;
    const pick = shuffle(items).slice(0, 10);
    return { key, mode: 'drill', title: subjName(g).slice(0, 46), color: '#7B61FF', context: 'Grand sujet du moment', exercises: pick.map(p => p.ex), ids: pick.map(p => p.id) };
  });

  // ============================================================ 4. ÉPREUVE BLANCHE DE LA SEMAINE
  const weekId = () => { const d = parseYmd(TODAY), w = (d.getDay() + 6) % 7; return ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() - w)); };
  ctx.addLesson('blanc', key => {
    const w = (String(key).split(':')[1]) || weekId(), from = addDays(TODAY, -6), pool = [];
    Object.keys(ctx.DAYS).filter(d => d >= from && d <= TODAY).forEach(date => ctx.DAYS[date].lessons.forEach((l, li) => l.exercises.forEach((ex, ei) => {
      if ((ex.t === 'qcm' && ex.c.length <= 4) || ex.t === 'vf' || ex.t === 'input') pool.push({ ex, id: `blanc:${w}:day:${date}:${li}:${ei}` });
    })));
    if (pool.length < 8) return null;
    const pick = shuffle(pool).slice(0, 20);
    return { key: `blanc:${w}`, mode: 'drill', title: 'Examen blanc de la semaine', color: '#1D3557', context: `Semaine du ${frDate(w, { day: 'numeric', month: 'long' })} · ${pick.length} questions, sans aide`, exercises: pick.map(p => p.ex), ids: pick.map(p => p.id) };
  });
  function blancCard() {
    const s = S(), h = s.blanc || {}, w = weekId(), cur = h[w];
    const hist = Object.keys(h).sort().slice(-6);
    return `<div class="card pp-blanc"><div class="kicker">Examen blanc de la semaine</div>
      <p class="pp-p"><b>20 questions</b> sur l'actu des 7 derniers jours, d'une traite, comme le jour J. Ton score sur 20 est gardé semaine après semaine.</p>
      ${hist.length ? `<div class="pp-hist">${hist.map(k => `<span class="${k === w ? 'cur' : ''}"><b>${h[k].n >= 15 ? Math.round(h[k].ok / h[k].n * 20) + '/20' : h[k].ok + '/' + h[k].n}</b><small>${esc(frDate(k, { day: 'numeric', month: 'short' }))}</small></span>`).join('')}</div>` : ''}
      <div class="pp-plan"><button class="pp-do primary" data-start="blanc:${esc(w)}">⏱️ ${cur ? 'Refaire' : 'Passer'} l'épreuve de la semaine</button>
        <button class="pp-do" data-start="train:synth">🧩 + Synthèse de dépêches</button><a class="pp-do" href="#/learn/prepa/oral">🎤 + Question d'oral</a></div></div>`;
  }
  ctx.addTrainItem(() => ({ k: 'blanc', o: 3, ico: '⏱️', title: 'Examen blanc de la semaine', sub: '20 questions sur les 7 derniers jours · note sur 20', start: `blanc:${weekId()}` }));

  // ============================================================ 5. MON DOSSIER
  const CLICHES = ['une page se tourne', 'sans précédent', 'à l\'heure où', 'force est de constater', 'il va sans dire', 'plus que jamais', 'dans un monde où', 'de nos jours', 'depuis la nuit des temps'];
  const QUALITES = ['curieux', 'curieuse', 'rigoureux', 'rigoureuse', 'motivé', 'motivée', 'passionné', 'passionnée', 'dynamique', 'sérieux', 'sérieuse', 'organisé', 'organisée', 'créatif', 'créative'];
  const noCliche = { l: 'Aucune formule toute faite (« une page se tourne », « de nos jours »…)', test: (u, raw) => !CLICHES.some(c => String(raw).toLowerCase().includes(c)) };
  const collecte = () => { const y = (AN && AN.cfj && AN.cfj[0]) || null; return y ? `${y.collecte} (sujet de collecte du CFJ ${y.year})` : 'un thème libre'; };
  const weekStory = () => {
    const d = ctx.currentDay(); if (!d) return null;
    const l = d.stories.filter(s => ['Société', 'Économie', 'Climat', 'Culture', 'Sport'].includes(s.tag));
    return l.length ? l[parseYmd(weekId()).getDate() % l.length] : null;
  };
  const PIECES = {
    reportage: () => {
      const st = weekStory();
      return { t: 'write', max: 3500, draftKey: 'dossier-reportage', q: '📁 Reportage du dossier · 3 500 signes maximum',
        src: `Consigne d'origine (CFJ, épreuve de collecte) : collecter des informations **au contact direct de tes sources** et rédiger **3 500 signes maximum**, avec un **titre**, ton **angle** (ta question de départ) et tes **sources citées**.\n\nThème d'entraînement : ${collecte()}.${st ? ` Piste tirée de l'actu : « ${st.title} » : que devient ce sujet près de chez toi ?` : ''}\n\nÉcris d'abord ton titre sur la première ligne, ton angle (une question) sur la deuxième, puis ton texte.`,
        model: '**Structure attendue :** un titre informatif · un angle formulé en question · une attaque concrète (une scène, une personne) · les faits, attribués à leurs sources (« selon… », « explique… ») · au moins trois sources variées (une personne concernée, un responsable, un expert) · une chute.',
        crit: ['Mon angle est une vraie question, pas un thème', 'J\'ai rencontré ou joint mes sources moi-même', 'Chaque fait est attribué à une source', 'Je reste sous 3 500 signes'],
        facts: [
          { l: 'Un titre court sur la première ligne', test: (u, raw) => { const f = String(raw).trim().split('\n')[0] || ''; return f.length >= 8 && f.length <= 100; } },
          { l: 'Un angle formulé en question (un « ? » au début du texte)', test: (u, raw) => /\?/.test(String(raw).slice(0, 500)) },
          { l: 'Au moins 3 sources citées (« selon », « explique », « raconte », guillemets…)', test: (u, raw) => (String(raw).match(/\b(selon|explique|expliquent|raconte|racontent|confie|précise|indique|affirme|estime|d’après|d'après)\b|«/gi) || []).length >= 3 },
          { l: 'Au moins un chiffre ou une date', test: (u, raw) => /\d/.test(raw) },
          { l: 'Assez développé (1 500 signes au moins)', test: (u, raw) => String(raw).length >= 1500 },
          noCliche
        ] };
    },
    autoportrait: () => ({ t: 'write', draftKey: 'dossier-autoportrait', q: '📁 Autoportrait (épreuve emblématique de l\'IFP)',
      src: 'Présente-toi à travers **des faits, pas des adjectifs** : une scène, un détail qui surprend, ce que cela dit de toi et ce que cela apporte au métier.\n\nVérifie la longueur demandée par l\'école cette année : elle peut changer d\'une session à l\'autre.',
      model: '**Structure :** une scène précise (lieu, moment) · un détail concret et inattendu · ce que tu en as compris · le lien avec le journalisme (curiosité, écoute, rigueur), montré et non affirmé.',
      crit: ['Je raconte une scène, pas une liste de qualités', 'Il y a un détail que personne d\'autre ne pourrait écrire', 'Le lien avec le journalisme est montré', 'Le texte est relu, sans faute'],
      facts: [
        { l: 'Écrit à la première personne', test: (u, raw) => /\b(je|j['’]|moi)\b/i.test(raw) },
        { l: 'Pas une liste de qualités (« curieux, rigoureux, motivé »…)', test: (u, raw) => QUALITES.filter(q => new RegExp(`\\b${q}\\b`, 'i').test(raw)).length < 3 },
        { l: 'Au moins un détail précis (chiffre, date, lieu, nom)', test: (u, raw) => /\d/.test(raw) || /\s[A-ZÉÈÀ][\p{L}]{2,}/u.test(String(raw).slice(1)) },
        noCliche
      ] }),
    motivation: () => ({ t: 'write', draftKey: 'dossier-motivation', q: '📁 Lettre de motivation',
      src: 'Pourquoi cette école, pourquoi ce métier, pourquoi maintenant ? Appuie chaque affirmation sur **une expérience précise** (stage, média étudiant, reportage, rencontre).\n\nVérifie la longueur et le format demandés par chaque école : ils diffèrent.',
      model: '**Structure :** une accroche tirée d\'une expérience · ce que tu as déjà fait (preuves) · ce que tu veux apprendre dans CETTE école (ses ateliers, ses spécialités, son réseau) · ton projet de journaliste, concret.',
      crit: ['Je cite l\'école et ce qu\'elle a de particulier', 'Chaque qualité est prouvée par un exemple', 'Mon projet est concret (média, format, sujet)', 'Pas de phrase qui pourrait servir pour n\'importe quelle école'],
      facts: [
        { l: 'Le nom d\'une école est cité', test: (u, raw) => (P && P.schools || []).some(s => String(raw).includes(s.short)) },
        { l: 'Au moins une expérience datée ou chiffrée', test: (u, raw) => /\d/.test(raw) },
        { l: 'Un média ou un format visé (presse, radio, télé, vidéo, podcast, web, enquête, reportage…)', test: (u, raw) => /\b(presse|radio|télé|télévision|vidéo|podcast|web|enquête|reportage|locale|data|photo)\b/i.test(raw) },
        noCliche
      ] }),
    projet: () => ({ t: 'write', draftKey: 'dossier-projet', q: '📁 Question sur le projet professionnel',
      src: 'Quel journaliste veux-tu être dans cinq ans, et pour quel public ? Réponds de façon **concrète** : un média, un format, un type de sujet, et ce que tu fais déjà pour y arriver.',
      model: '**Structure :** le poste visé (média, format) · le public et les sujets · ce que tu fais déjà (preuves) · ce que la formation t\'apportera précisément.',
      crit: ['Un média ou un format précis', 'Un public identifié', 'Des preuves de ce que je fais déjà', 'Un lien clair avec la formation'],
      facts: [
        { l: 'Un média ou un format précis', test: (u, raw) => /\b(presse|radio|télé|télévision|vidéo|podcast|web|enquête|reportage|locale|data|photo|agence)\b/i.test(raw) },
        { l: 'Une preuve concrète (chiffre, date, nom de média)', test: (u, raw) => /\d/.test(raw) || /\s[A-ZÉÈÀ][\p{L}]{2,}/u.test(String(raw).slice(1)) },
        noCliche
      ] })
  };
  const PIECE_INFO = { reportage: ['🗞️', 'Reportage', 'CFJ : collecte de 3 500 signes, titre, angle, sources'], autoportrait: ['🪞', 'Autoportrait', 'IFP : des faits, pas des adjectifs'], motivation: ['✉️', 'Lettre de motivation', 'pour chaque école'], projet: ['🧭', 'Projet professionnel', 'question posée dans plusieurs dossiers'] };
  ctx.addLesson('dossier', (key, piece) => {
    const f = PIECES[piece]; if (!f) return null;
    return { key, mode: 'drill', title: PIECE_INFO[piece][1], color: '#264653', context: 'Mon dossier de candidature', exercises: [f()] };
  });
  ctx.addPrepaTab('dossier', '📁', 'Mon dossier', () => {
    const draft = k => { try { return (localStorage.getItem('scoop.draft.dossier-' + k) || '').length; } catch (e) { return 0; } };
    return `<div class="card an-intro"><h3>📁 Mon dossier de candidature</h3><p>Dans la plupart des écoles, <b>le dossier fait la première sélection</b>. Travaille chaque pièce ici : ton brouillon est gardé sur ton appareil, et des contrôles automatiques vérifient ce que les jurys attendent (titre, angle, sources, faits plutôt qu'adjectifs, pas de formules toutes faites).</p></div>
      <div class="list">${Object.keys(PIECES).map(k => { const [ico, t, d] = PIECE_INFO[k], n = draft(k); return `<button class="card pp-piece" data-start="dossier:${k}"><span class="pp-pico">${ico}</span><span><b>${t}</b><small>${esc(d)}</small></span><span class="pp-pst">${n ? `${n} signes écrits` : 'à commencer'}</span></button>`; }).join('')}</div>
      <p class="pp-note">Les consignes exactes changent chaque année : vérifie-les sur le site de chaque école. Celle du reportage reprend l'épreuve de collecte publiée par le CFJ (annales 2020-2024).</p>`;
  }, 'concours');

  // ============================================================ PLAN : calendrier + tableau de bord + épreuve blanche en tête
  ctx.prependPrepaTab('plan', () => calendar() + dashboard());   // l'épreuve blanche est dans « Réviser »
  ctx.blancCard = blancCard;
});
