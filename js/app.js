/* =========================================================
   Scoop — moteur de l'application
   Données : data/units.js (parcours concours, permanent)
             data/days/index.js + data/days/AAAA-MM-JJ.js (éditions quotidiennes)
   Progression : localStorage (clé "scoop.v1")
   ========================================================= */
'use strict';
(() => {
  // ---------- Utilitaires ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’'`\-–—_.,;:!?«»"()]/g, ' ').replace(/\s+/g, ' ').trim();
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); };
  const frDate = (s, o = { weekday: 'long', day: 'numeric', month: 'long' }) => parseYmd(s).toLocaleDateString('fr-FR', o);
  const TODAY = ymd(new Date());
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  // ---------- État persistant ----------
  const STORE = 'scoop.v1';
  const DEFAULT = {
    xp: 0, streak: 0, best: 0, last: null, daily: {}, lessons: {}, review: [], saved: [], prepa: {}, qseen: {},
    stats: { answered: 0, correct: 0, lessons: 0 },
    settings: { name: '', goal: 50, exam: '', sound: true, theme: 'auto', freeText: false, eco: null, alerts: false, alertHour: 18 }
  };
  // Mode éco : choix explicite, sinon automatique quand le navigateur est en « économie de données »
  const ecoMode = () => S.settings.eco === true || (S.settings.eco == null && !!(navigator.connection && navigator.connection.saveData));
  const clone = o => JSON.parse(JSON.stringify(o));
  function merge(a, b) {
    for (const k in b) {
      if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) merge(a[k], b[k]);
      else a[k] = b[k];
    }
    return a;
  }
  function load() {
    try { const raw = localStorage.getItem(STORE); if (raw) return merge(clone(DEFAULT), JSON.parse(raw)); } catch (e) { /* stockage indisponible */ }
    return clone(DEFAULT);
  }
  let S = load();
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* ignore */ } };

  const streakNow = () => (S.last === TODAY || S.last === addDays(TODAY, -1)) ? S.streak : 0;
  const todayXp = () => S.daily[TODAY] || 0;
  function markActive() {
    if (S.last === TODAY) return;
    S.streak = S.last === addDays(TODAY, -1) ? S.streak + 1 : 1;
    S.last = TODAY;
    S.best = Math.max(S.best, S.streak);
  }
  function addXp(n) { S.xp += n; S.daily[TODAY] = (S.daily[TODAY] || 0) + n; }

  const LEVELS = [
    [0, 'Stagiaire'], [100, 'Pigiste'], [300, 'Localier'], [600, 'Rédacteur·rice'], [1000, 'Reporter'],
    [1600, 'Grand reporter'], [2500, "Chef d'édition"], [4000, 'Rédac’ chef'], [6000, 'Prix Albert-Londres']
  ];
  function level(xp = S.xp) {
    let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
    const [base, name] = LEVELS[i]; const next = LEVELS[i + 1];
    return { n: i + 1, name, base, next: next ? next[0] : null, nextName: next ? next[1] : null, pct: next ? (xp - base) / (next[0] - base) : 1 };
  }

  // ---------- Thème ----------
  function applyTheme() {
    const t = S.settings.theme;
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
    else delete document.documentElement.dataset.theme;
  }
  applyTheme();

  // ---------- Son ----------
  let actx = null;
  function tone(freqs, type = 'sine', dur = 0.12, gap = 0.09, vol = 0.12) {
    if (!S.settings.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended' && actx.resume) actx.resume(); // iPhone : l'audio démarre « suspendu »
      freqs.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + i * gap;
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
      });
    } catch (e) { /* audio indisponible */ }
  }
  const sfx = {
    ok: () => tone([660, 990], 'sine', 0.16),
    ko: () => tone([196, 165], 'square', 0.16, 0.11, 0.05),
    tick: () => tone([520], 'sine', 0.05, 0, 0.05),
    pair: () => tone([740], 'triangle', 0.09, 0, 0.08),
    end: () => tone([523, 659, 784, 1047], 'triangle', 0.22, 0.12, 0.1)
  };

  // ---------- Confettis ----------
  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = $('#confetti'), ctx = c.getContext('2d'), dpr = window.devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    const cols = ['#E63946', '#FFC93C', '#2BA84A', '#3A86FF', '#1B1B1F', '#F4A261'];
    const P = Array.from({ length: 160 }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .35,
      vx: (Math.random() - .5) * 16, vy: -Math.random() * 14 - 4, s: 6 + Math.random() * 6,
      r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[Math.floor(Math.random() * cols.length)]
    }));
    const t0 = performance.now();
    (function frame(t) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      P.forEach(p => { p.vy += .45; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66); ctx.restore(); });
      if (t - t0 < 2600) requestAnimationFrame(frame); else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })(t0);
  }

  // ---------- Données ----------
  const UNITS = window.SCOOP_UNITS || [];
  const CULTURE = window.SCOOP_CULTURE || [];
  const PREPA = window.SCOOP_PREPA || null;
  const PREPA_UNITS = window.SCOOP_PREPA_UNITS || [];
  const findUnit = id => UNITS.find(x => x.id === id) || CULTURE.find(x => x.id === id) || PREPA_UNITS.find(x => x.id === id);
  const DAYS = {};
  let INDEX = [];        // [{date, title}] du plus récent au plus ancien
  let CURRENT = null;    // date de l'édition affichée par défaut

  function loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = src; s.onload = () => { s.remove(); res(); }; s.onerror = () => { s.remove(); rej(new Error(src)); };
      document.head.appendChild(s);
    });
  }
  async function getDay(date) {
    if (!date || !DATE_RE.test(date)) return null;
    if (DAYS[date]) return DAYS[date];
    // les éditions anciennes ne changent presque jamais : sans ?t=, le navigateur les revalide au lieu de tout retélécharger
    const fresh = INDEX.findIndex(d => d.date === date) < 3;
    try { await loadScript(`data/days/${date}.js${fresh ? `?t=${Date.now()}` : ''}`); } catch (e) { return null; }
    const d = (window.SCOOP_DAYS || {})[date];
    if (d) { (d.stories || []).forEach(s => { s.tag = rubrique(s); }); d.tagColors = Object.assign({}, TAG_COLOR, d.tagColors || {}); DAYS[date] = d; }
    return d || null;
  }
  // Rubriques : une liste fixe, dans cet ordre (sommaire), et un rangement sûr. Les synonymes sont ramenés à la
  // rubrique (« International » → Monde, « France » → Société) et une info de sport va en Sport, quelle que soit
  // l'étiquette de l'édition (« OM-Auxerre » était rangé dans Société).
  const RUBRIQUES = ['Politique', 'Europe', 'Monde', 'Économie', 'Justice', 'Société', 'Médias', 'Culture', 'Sport', 'Climat', 'Sciences'];
  const TAG_ALIAS = { international: 'Monde', monde: 'Monde', france: 'Société', societe: 'Société', 'société': 'Société', sports: 'Sport', sport: 'Sport', environnement: 'Climat', ecologie: 'Climat', science: 'Sciences', sciences: 'Sciences', espace: 'Sciences', sante: 'Société', 'santé': 'Société', economie: 'Économie', 'économie': 'Économie', media: 'Médias', medias: 'Médias', 'médias': 'Médias' };
  const TAG_COLOR = { 'Politique': '#3A86FF', 'Europe': '#4361EE', 'Monde': '#2A9D8F', 'Économie': '#D9A20F', 'Justice': '#9D4EDD', 'Société': '#E76F51', 'Médias': '#E63946', 'Culture': '#F15BB5', 'Sport': '#2BA84A', 'Climat': '#52B788', 'Sciences': '#00B4D8' };
  const SPORT_RX = /\b(football|rugby|tennis|basket|handball|cyclisme|athlétisme|natation|ski|boxe|judo|formule 1|F1|Ligue 1|Ligue des champions|Coupe du monde|CAN \d{4}|Euro \d{4}|JO\b|Jeux olympiques|XV de France|OM|PSG|OL|Vélodrome|Parc des Princes|Roland-Garros|Tour de France|match|championnat|sélectionneur|entraîneur|buteur)\b/;
  function rubrique(s) {
    const raw = String(s.tag || '').trim(), k = raw.toLowerCase();
    let t = RUBRIQUES.includes(raw) ? raw : (TAG_ALIAS[k] || TAG_ALIAS[k.normalize('NFD').replace(/[\u0300-\u036f]/g, '')] || raw || 'Société');
    // le sport l'emporte quand le titre parle d'un club, d'un championnat ou d'une compétition (sauf rubrique Justice / Politique explicite)
    if (t !== 'Sport' && !['Justice', 'Politique'].includes(t) && SPORT_RX.test(String(s.title || ''))) t = 'Sport';
    return t;
  }

  // ---------- Clés de leçons ----------
  // "unit:<id>:<i>"  |  "day:<date>:<i>"  |  "review"
  function lessonFromKey(key) {
    const [kind, a, b] = key.split(':');
    if (kind === 'unit') {
      const u = findUnit(a); const l = u && u.lessons[+b];
      if (!l) return null;
      return { key, mode: 'unit', title: l.title, color: u.color, exercises: l.exercises, context: u.title };
    }
    if (kind === 'day') {
      const d = DAYS[a]; const l = d && d.lessons[+b];
      if (!l) return null;
      let exs = l.exercises;
      // chaque leçon du jour finit par un exercice d'écriture bâti sur une info de l'édition (si la rédaction n'en a pas mis)
      if (EXT.dayWrite && !exs.some(e => e.t === 'write')) { try { exs = exs.concat(EXT.dayWrite(d, +b) || []); } catch (e) { /* module */ } }
      const ord = orderByStory(d, exs, +b);
      return { key, mode: 'day', date: a, title: l.title, color: '#E63946', exercises: ord.map(o => o.ex), ids: ord.map(o => `${key}:${o.i}`), ctx: ord.map(o => o.ctx),
        context: `Édition du ${frDate(a)}`, bonus: a === TODAY ? 20 : 0 };
    }
    if (kind === 'oral' && PREPA) {
      // Simulateur d'oral : 5 questions de jury au hasard, en exercices d'écriture auto-évalués
      const pick = shuffle(PREPA.oral).slice(0, 5);
      return {
        key, mode: 'drill', title: 'Simulateur d\'oral', color: '#E63946', context: 'Prépa concours',
        exercises: pick.map(o => ({ t: 'write', q: `🎤 Le jury : « ${o.q} »`, src: 'Note les grandes lignes de ta réponse (ou réponds à voix haute, puis résume-la ici). Vise environ 2 minutes à l\'oral.', model: o.tip, crit: o.keys }))
      };
    }
    if (kind === 'cgmix') {
      const pool = CULTURE.flatMap(u => u.lessons.flatMap((l, li) => l.exercises.map((ex, ei) => ({ ex, id: `unit:${u.id}:${li}:${ei}` }))));
      const pick = shuffle(pool).slice(0, 10);
      if (!pick.length) return null;
      // au moins un exercice rédigé dans le lot (si le catalogue en contient)
      if (!pick.some(p => p.ex.t === 'write')) { const w = shuffle(pool.filter(p => p.ex.t === 'write'))[0]; if (w) pick[pick.length - 1] = w; }
      return { key, mode: 'review', title: 'Quiz Culture G', color: '#9D4EDD', exercises: pick.map(p => p.ex), ids: pick.map(p => p.id), context: 'Culture G' };
    }
    if (EXT.lessons[kind]) return EXT.lessons[kind](key, a, b);   // leçons fournies par les modules (annales, entraînements)
    if (kind === 'review') {
      // une question d'actu est reprise dans sa version actuelle de l'édition : si elle a été corrigée depuis
      // (ex. les « 750 000 Rohingyas » du 26/11), l'élève ne révise jamais l'ancienne version fausse
      const fresh = i => { const m = String(i.id).match(/^day:(\d{4}-\d{2}-\d{2}):(\d+):(\d+)$/), d = m && DAYS[m[1]]; const ex = d && d.lessons[+m[2]] && d.lessons[+m[2]].exercises[+m[3]]; return ex && ex.t === i.ex.t ? { ...i, ex } : i; };
      const items = shuffle(S.review).slice(0, 10).map(fresh);
      if (!items.length) return null;
      const ctxOf = i => {   // question d'actu : son sujet (sans réponse), comme dans la leçon du jour
        const m = String(i.id).match(/^day:(\d{4}-\d{2}-\d{2}):(\d+):/), d = m && DAYS[m[1]];
        return d ? orderByStory(d, [i.ex], +m[2])[0].ctx : null;
      };
      return { key, mode: 'review', title: 'Révisions', color: '#3A86FF', exercises: items.map(i => i.ex), ids: items.map(i => i.id), ctx: items.map(ctxOf), context: 'À revoir' };
    }
    return null;
  }
  // Rattache chaque question à l'info qu'elle concerne, puis range la leçon info par info :
  // d'abord les questions de la 1re info, puis de la 2e… ; les associations (plusieurs infos) ensuite ; l'écriture à la fin.
  // Rattachement pondéré : un mot présent dans une seule info compte plein, un mot présent dans 4 infos compte 1/4
  // (« La BCE fixe les taux… des 21 pays » avait été rattachée aux Rohingyas par deux mots banals, dont « pays »).
  // Un « ⚡ Flash » ne porte que sur les infos qu'il a ajoutées (day.updates, dans l'ordre des Flash).
  function orderByStory(day, exs, li) {
    const st = (day && day.stories) || [];
    const toks = t => new Set(norm(t).split(' ').filter(w => w.length >= 4 && !FREE_STOP.has(w)));
    const stTok = st.map(x => toks(`${x.title} ${x.sujet || ''} ${x.text}`));
    const df = {}; stTok.forEach(t => t.forEach(w => { df[w] = (df[w] || 0) + 1; }));
    let only = null;
    const L_ = day && day.lessons && li != null ? day.lessons[li] : null;
    if (L_ && /^⚡/.test(L_.title || '')) {
      const nth = day.lessons.slice(0, li).filter(l => /^⚡/.test(l.title || '')).length, u = (day.updates || [])[nth];
      if (u && Array.isArray(u.stories) && u.stories.length) only = new Set(u.stories);
    }
    const which = ex => {
      const txt = [ex.q, ...(ex.c || []), ...(Array.isArray(ex.a) ? ex.a : []), ...(ex.items || []), ...[].concat(...(ex.pairs || [])), ex.src || '', ex.x || ''].join(' ');
      const t = toks(txt); let best = -1, bs = 0;
      stTok.forEach((set, i) => { if (only && !only.has(i)) return; let sc = 0; t.forEach(w => { if (set.has(w)) sc += 1 / df[w]; }); if (sc > bs) { bs = sc; best = i; } });
      return bs >= 1.5 ? best : -1;
    };
    const rows = exs.map((ex, i) => {
      // atelier : jamais le titre de l'info en tête (c'est souvent la réponse attendue) ; le dossier est affiché dans l'exercice
      if (ex.t === 'write') { const k = which(ex); return { ex, i, rank: 3, s: k, ctx: { kind: 'write', label: '', tag: k >= 0 ? st[k].tag : '', n: k, date: day && day.date } }; }
      if (ex.t === 'match') return { ex, i, rank: 2, s: 999, ctx: { kind: 'recap', label: 'Récap : plusieurs infos du jour', tag: '' } };
      const k = which(ex);
      return { ex, i, rank: k >= 0 ? 1 : 2, s: k >= 0 ? k : 998, ctx: k >= 0 ? { kind: 'story', label: storyHint(day, k), tag: st[k].tag, n: k, date: day && day.date } : { kind: 'recap', label: 'Les infos du jour', tag: '' } };
    });
    return rows.sort((x, y) => x.rank - y.rank || x.s - y.s || x.i - y.i);
  }
  // Contexte affiché au-dessus d'une question : situer l'info SANS donner de réponse.
  // 1. le « sujet » rédigé et relu pour ça (story.sujet), contrôlé par check-edition.js ;
  // 2. à défaut (anciennes éditions, secours sans IA) : le titre de l'info, dont on masque chaque nom et chaque chiffre
  //    qui figure dans une bonne réponse du jour ; s'il ne reste presque rien de lisible, seule la rubrique s'affiche.
  // Sans « sujet » rédigé, rien d'autre que la rubrique : un titre, même à trous, donnait encore la réponse
  // (« Colombie : tous les otages libérés après l'assaut » au-dessus du vrai/faux sur… la libération des otages).
  function storyHint(day, k) {
    const s = day && day.stories && day.stories[k];
    return s && s.sujet ? s.sujet : '';
  }
  // Dernier garde-fou, question par question (dans la formulation affichée) : l'indication disparaît
  // si elle contient un mot ou un chiffre de la bonne réponse absent de la question,
  // ou, pour un vrai/faux, si elle reprend l'affirmation (3 mots-clés communs, ou un chiffre de part et d'autre).
  function safeLabel(label, v, ex) {
    if (!label || !ex) return label || '';
    const tk = t => new Set(norm(t || '').split(' ').filter(w => /\d/.test(w) || (w.length >= 3 && !FREE_STOP.has(w))));
    const lab = tk(label), num = set => [...set].some(w => /\d/.test(w));
    const asked = tk(`${(v && v.q) || ex.q} ${(v && v.src) || ''}`);
    const good = ex.t === 'qcm' ? [ex.c && ex.c[ex.a]] : ex.t === 'input' ? ex.a : ex.t === 'order' ? ex.items : [];
    const goodTk = tk((good || []).join(' '));
    for (const w of lab) if (goodTk.has(w) && !asked.has(w)) return '';
    const statement = v && v.t === 'vf' ? v.q : v && v.t === 'write' && ex.t === 'vf' ? v.src : ex.t === 'vf' && !v ? ex.q : '';
    if (statement) {
      const st = tk(statement); let n = 0; for (const w of lab) if (st.has(w)) n++;
      if (n >= 3 || (num(lab) && num(st))) return '';
    }
    return label;
  }
  const lessonState = key => S.lessons[key] || null;
  const starStr = n => '★'.repeat(n) + '☆'.repeat(3 - n);

  // ---------- Barre du haut + rail ----------
  function renderChrome() {
    const st = streakNow(), goal = S.settings.goal, tx = todayXp(), done = tx >= goal;
    $('#topbar').innerHTML = `
      <a class="tb-logo" href="#/home"><span class="tb-name">scoop<span>.</span></span><small class="tb-base">l'actu en s'amusant</small></a>
      <div class="tb-stats">
        <span class="tb-stat ${st ? '' : 'off'}" title="Série">🔥 ${st}</span>
        <span class="tb-stat" title="XP total"><b class="xp-tag">XP</b> ${S.xp}</span>
        <span class="tb-stat ${done ? '' : 'off'}" title="Objectif du jour">🎯 ${Math.min(tx, goal)}/${goal}</span>
      </div>`;

    const lv = level(), R = 32, C = 2 * Math.PI * R, pct = Math.min(1, tx / goal);
    let exam = '';
    if (S.settings.exam && DATE_RE.test(S.settings.exam)) {
      const days = Math.round((parseYmd(S.settings.exam) - parseYmd(TODAY)) / 864e5);
      exam = days >= 0
        ? `<div class="card"><div class="kicker">Compte à rebours</div><div class="countdown">J-${days}</div><p class="muted" style="font-size:14px;margin-top:6px">avant le concours du ${esc(frDate(S.settings.exam, { day: 'numeric', month: 'long', year: 'numeric' }))}</p></div>`
        : `<div class="card"><div class="kicker">Concours</div><p style="margin-top:6px">La date est passée. Bonne chance pour les résultats !</p></div>`;
    } else {
      exam = `<div class="card"><div class="kicker">Concours</div><p style="margin:6px 0 12px;font-size:14px" class="muted">Indique la date de ton concours pour afficher un compte à rebours.</p><a class="btn small ghost" href="#/profile">Définir la date</a></div>`;
    }
    const rv = S.review.length;
    $('#rail').innerHTML = `
      <div class="stat-row">
        <div class="stat-chip ${st ? '' : 'off'}" title="Jours d'affilée">🔥 ${st}</div>
        <div class="stat-chip" title="XP total"><b class="xp-tag">XP</b> ${S.xp}</div>
        <div class="stat-chip" title="Niveau">🎖️ ${lv.n}</div>
      </div>
      <div class="card">
        <div class="ring-wrap">
          <svg class="ring" viewBox="0 0 76 76" aria-hidden="true"><circle class="bg" cx="38" cy="38" r="${R}"/><circle class="fg" cx="38" cy="38" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}" transform="rotate(-90 38 38)"/><text x="38" y="44" text-anchor="middle" font-size="20">${done ? '✅' : '🎯'}</text></svg>
          <div><h4>Objectif du jour</h4><p class="muted" style="font-size:14px">${Math.min(tx, goal)} / ${goal} XP${done ? ' · bravo !' : ''}</p></div>
        </div>
      </div>
      <div class="card">
        <div class="kicker">Niveau ${lv.n}</div>
        <div class="level-name" style="margin-top:6px">${esc(lv.name)}</div>
        <div class="bar"><i style="width:${Math.round(lv.pct * 100)}%"></i></div>
        <p class="muted" style="font-size:13px;margin-top:6px">${lv.next ? `${lv.next - S.xp} XP avant « ${esc(lv.nextName)} »` : 'Niveau maximum atteint'}</p>
      </div>
      ${exam}
      <div class="card">
        <div class="kicker" style="color:var(--blue)">À revoir</div>
        <p style="margin:6px 0 12px;font-size:14px" class="muted">${rv ? `${rv} question${rv > 1 ? 's' : ''} ratée${rv > 1 ? 's' : ''} t'attend${rv > 1 ? 'ent' : ''}.` : 'Aucune erreur en attente. Impeccable.'}</p>
        ${rv ? `<button class="btn small blue" data-start="review">Réviser</button>` : ''}
      </div>`;
    const badge = $('#review-badge'); badge.hidden = !rv; badge.textContent = rv;
  }

  // ---------- Vues ----------
  function lessonCards(date, day) {
    return `<div class="lesson-cards">${day.lessons.map((l, i) => {
      const k = `day:${date}:${i}`, st = lessonState(k);
      return `<button class="lcard ${st ? 'done' : ''}" data-start="${k}">
        <span class="lc-ico">${esc(l.icon || '📰')}</span>
        <span><span class="lc-title">${esc(l.title)}</span><br><span class="lc-sub">${l.exercises.length} exercices${l.desc ? ' · ' + esc(l.desc) : ''}</span></span>
        <span class="lc-end">${st ? starStr(st.stars) : 'Commencer ›'}</span>
      </button>`;
    }).join('')}</div>`;
  }
  // Sources d'une info : nouveau format `sources: [{name, url}]`, ou ancien `source` + `link`
  function storySources(s) {
    if (Array.isArray(s.sources) && s.sources.length) return s.sources.filter(x => x && x.name);
    return String(s.source || '').split(',').map(n => n.trim()).filter(Boolean).map((name, i) => ({ name, url: i === 0 ? s.link : '' }));
  }
  // ---------- Dossiers : les infos d'un même sujet (data/dossiers.js) ----------
  const DOSSIERS = () => window.SCOOP_DOSSIERS || [];
  const dossierOf = (date, i) => DOSSIERS().find(d => d.infos.length > 1 && d.infos.includes(`${date}:${i}`));
  const storyHref = ref => { const [date, i] = ref.split(':'); return `#/day/${date}/story-${i}`; };
  async function episodes(d) {   // du plus ancien au plus récent
    const eps = await Promise.all(d.infos.map(async ref => { const [date, i] = ref.split(':'); const day = await getDay(date); return day && day.stories[+i] ? { ref, date, i: +i, day, s: day.stories[+i] } : null; }));
    return eps.filter(Boolean).sort((a, b) => a.date.localeCompare(b.date) || storyTs(a.day, a.i) - storyTs(b.day, b.i));
  }
  function dossierBlock(date, i) {
    const d = dossierOf(date, i);
    return d ? `<p class="dossier-link"><a href="${storyHref(`${date}:${i}`)}">🗂️ Dossier « ${esc(d.titre)} » · ${d.infos.length} infos · voir la frise ›</a></p>` : '';
  }
  // Frise en haut d'une info : on la fait glisser (ou on glisse le doigt sur l'info) pour passer à la suivante
  async function friseBlock(date, i) {
    const d = dossierOf(date, i); if (!d) return { top: '', bottom: '' };
    const eps = await episodes(d), k = eps.findIndex(e => e.ref === `${date}:${i}`); if (k < 0 || eps.length < 2) return { top: '', bottom: '' };
    const before = new Set(); eps.slice(0, k).forEach(e => storySources(e.s).forEach(x => before.add(x.name)));
    const neu = k ? storySources(eps[k].s).map(x => x.name).filter(n => !before.has(n)) : [];
    const top = `<div class="frise-wrap" data-frise="${esc(d.id)}">
      <div class="frise-head"><b>🗂️ ${esc(d.titre)}</b><span>${k + 1} / ${eps.length}</span></div>
      <div class="frise">${eps.map((e, n) => `<button class="frise-item ${n === k ? 'on' : ''}" data-ep="${esc(e.ref)}" ${n === k ? 'aria-current="true"' : ''}><time>${esc(frDate(e.date, { day: 'numeric', month: 'short' }))}</time><span>${esc(e.s.title)}</span></button>`).join('')}</div>
      <div class="frise-nav"><button data-ep="${k ? esc(eps[k - 1].ref) : ''}" ${k ? '' : 'disabled'}>‹ Avant</button><button data-ep="${k < eps.length - 1 ? esc(eps[k + 1].ref) : ''}" ${k < eps.length - 1 ? '' : 'disabled'}>Après ›</button></div>
    </div>`;
    const bottom = `${neu.length ? `<p class="dossier-new">➕ Nouvelles sources dans ce dossier : ${esc(neu.join(', '))}</p>` : ''}
      <p class="act-sub"><button class="btn small blue" data-start="sujet:${esc(d.id)}">🧠 Me tester sur ce dossier</button> <a class="btn small ghost" href="#/dossiers">Tous les dossiers</a></p>`;
    return { top, bottom };
  }
  // on remplace l'adresse : « retour » ramène à la recherche ou à la liste, pas à chaque info feuilletée
  function goEpisode(ref) { if (!ref) return; history.replaceState(null, '', storyHref(ref)); route(); }
  function bindFrise(el) {
    const wrap = $('.frise-wrap', el); if (!wrap) return;
    const bar = $('#topbar'); wrap.style.top = bar && bar.offsetHeight ? bar.offsetHeight + 'px' : '0px';
    const rail = $('.frise', wrap), on = $('.frise-item.on', wrap);
    const mid = c => c.offsetLeft + c.offsetWidth / 2;
    rail.scrollLeft = mid(on) - rail.clientWidth / 2;
    let touched = false, held = false, timer = 0;
    const settle = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!touched || held || !rail.isConnected) return;
        const c = rail.scrollLeft + rail.clientWidth / 2;
        const near = $$('.frise-item', rail).reduce((a, b) => Math.abs(mid(b) - c) < Math.abs(mid(a) - c) ? b : a);
        if (near !== on) goEpisode(near.dataset.ep);
      }, 250);
    };
    rail.addEventListener('touchstart', () => { touched = held = true; }, { passive: true });
    ['touchend', 'touchcancel'].forEach(n => rail.addEventListener(n, () => { held = false; settle(); }, { passive: true }));
    rail.addEventListener('wheel', () => { touched = true; }, { passive: true });
    rail.addEventListener('scroll', settle, { passive: true });
    wrap.addEventListener('click', e => { const b = e.target.closest('[data-ep]'); if (b) goEpisode(b.dataset.ep); });
  }
  // glisser le doigt sur l'info : vers la gauche = la suite, vers la droite = l'épisode précédent
  let swipe = null;
  document.addEventListener('touchstart', e => {
    const ok = e.touches.length === 1 && $('.frise-wrap') && e.target.closest && e.target.closest('.stories.solo') && !e.target.closest('input, .frise-wrap');
    swipe = ok ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (!swipe) return;
    const dx = e.changedTouches[0].clientX - swipe.x, dy = e.changedTouches[0].clientY - swipe.y; swipe = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < 1.6 * Math.abs(dy)) return;
    const b = $$('.frise-nav button')[dx < 0 ? 1 : 0]; if (b && !b.disabled) goEpisode(b.dataset.ep);
  }, { passive: true });
  async function viewDossiers() {
    const list = (await Promise.all(DOSSIERS().filter(d => d.infos.length > 1).map(async d => ({ d, eps: await episodes(d) })))).filter(x => x.eps.length > 1)
      .sort((a, b) => b.eps[b.eps.length - 1].date.localeCompare(a.eps[a.eps.length - 1].date) || b.eps.length - a.eps.length);
    const day = x => frDate(x.date, { day: 'numeric', month: 'short' });
    return searchBar() + `<div class="kicker">Actu</div><h1 class="act-title">Les dossiers</h1>
      <p class="muted act-sub">${list.length} sujets à suivre et à préparer pour l'oral · le plus récemment mis à jour en haut</p>
      <div class="list">${list.map(({ d, eps }) => { const last = eps[eps.length - 1]; return `<a class="card dossier-card" href="${storyHref(last.ref)}"><b>🗂️ ${esc(d.titre)}</b><small>${eps.length} infos · du ${esc(day(eps[0]))} au ${esc(day(last))}</small><span>${esc(last.s.title)}</span></a>`; }).join('')}</div>`;
  }
  function sourcesBlock(s, date, idx) {
    const list = storySources(s), ok = list.length >= 2, prim = primarySources(s, date, idx);
    return `<div class="story-foot">
      <span class="verif ${ok ? 'ok' : ''}">${ok ? `✓ Recoupé par ${list.length} sources` : 'Source unique'}</span>
      ${prim.length ? '<span class="verif prim-ok">📜 Source primaire</span>' : ''}
      ${list.map(x => x.url && /^https?:\/\//.test(x.url) ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)} ↗</a>` : `<span>${esc(x.name)}</span>`).join('')}
      ${list.some(x => x.ajout) ? `<span class="dossier-new">➕ Ajouté dans la journée : ${list.filter(x => x.ajout).map(x => `${esc(x.name)} (${fmtHour(x.ajout)})`).join(', ')}</span>` : ''}
    </div>${primaryBlock(s, prim, date, idx)}${dossierBlock(date, idx)}`;
  }
  // Dossier d'un atelier d'écriture : la consigne d'un côté, la matière de l'autre (la dépêche, puis l'article
  // de chaque rédaction qui a couvert l'info : son titre, son chapeau, le lien). Jamais le titre de l'info en tête :
  // pour un exercice « trouve le titre », c'était la réponse. null si l'exercice ne porte pas sur une info.
  const CONSIGNE_RX = /(^|[\s.])(Rédige|Écris|Résume|Propose|Réponds|Tu dois|Trouve)\b/;
  function writeDossier(ex) {
    const stories = (Array.isArray(ex.stories) ? ex.stories : ex.story ? [ex.story] : []).filter(Boolean);
    if (!stories.length) return null;
    const head = String(ex.q || '').replace(/\s*[·:]\s*«[^»]*»\s*$/, '').trim();
    const askTitle = /titre/i.test(head + ' ' + (ex.src || '').split(/\n\s*\n/).filter(p => CONSIGNE_RX.test(p)).join(' '));
    const consigne = [], material = [];
    String(ex.src || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).forEach(p => {
      if (/^(Dépêche|Notes du reporter)\s*:$/i.test(p)) return;   // simple intitulé
      if (CONSIGNE_RX.test(p) && /\*\*/.test(p)) consigne.push(p.replace(/^(Voici la dépêche\.|Le sujet est posé\.)\s*/, ''));
      else material.push(p);
    });
    const plainTxt = t => String(t || '').replace(/\*\*|\*/g, '');
    const depeche = material.length ? material.join('\n\n') : stories.map(s => plainTxt(s.text)).join('\n\n');
    const arts = stories.flatMap(s => storySources(s));
    const withText = arts.filter(a => a.extrait);
    const card = a => `<article class="wr-doc"><div class="wr-src">${esc(a.name)}${a.url && /^https?:\/\//.test(a.url) ? ` <a href="${esc(a.url)}" target="_blank" rel="noopener">article ↗</a>` : ''}</div>
      ${a.titre && !askTitle ? `<p class="wr-t">${esc(a.titre)}</p>` : ''}<p>${esc(a.extrait)}</p></article>`;
    const html = `<div class="wr-lab">📂 Le dossier</div>
      <article class="wr-doc wr-main"><div class="wr-src">📰 La dépêche${stories.length > 1 ? 's' : ''} Scoop · recoupée${stories.length > 1 ? 's' : ''} par ${arts.length} article${arts.length > 1 ? 's' : ''}</div><p>${rich(depeche)}</p></article>
      ${withText.length ? `<div class="wr-lab">🗞️ Ce qu'écrivent les rédactions</div>${withText.map(card).join('')}` : ''}
      ${arts.length > withText.length ? `<div class="wr-more">${withText.length ? 'Autres articles : ' : 'Les articles : '}${arts.filter(a => !a.extrait).map(a => a.url && /^https?:\/\//.test(a.url) ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.name)} ↗</a>` : esc(a.name)).join(' · ')}</div>` : ''}`;
    return { head, consigne: consigne.join(' '), html };
  }
  // mots à taper pour chercher le document d'origine : noms propres et chiffres du titre
  const KW_STOP = new Set('Le La Les Un Une Des Du De Au Aux En Dans Sur Pour Par Avec Sans Selon Après Avant Mort Retour Fin Premier Première Nouveau Nouvelle Procès Annonce'.split(' '));
  function storyKeywords(s) {
    const words = String(s.title || '').replace(/[«»"“”:;,!?()]/g, ' ').replace(/\b[LDld][’']/g, '').split(/\s+/).filter(Boolean);
    let kw = words.filter(w => /^[A-ZÉÈÀ0-9]/.test(w) && w.length >= 3 && !KW_STOP.has(w));
    if (kw.length < 2) kw = kw.concat(words.filter(w => w.length >= 7 && !kw.includes(w)));
    return [...new Set(kw)].slice(0, 3);
  }

  // ---------- Sources primaires ----------
  // Primaire = document ou institution d'origine (texte de loi, décision, communiqué, rapport, données).
  // 1) celles que l'édition indique (`primary: [{ name, url }]`) ; 2) celles repérées automatiquement :
  // un lien de `sources` qui pointe vers un site officiel est lui-même une source primaire.
  const OFFICIAL = /(^|\.)(gouv\.fr|gov|gov\.uk|europa\.eu|un\.org|who\.int|imf\.org|worldbank\.org|oecd\.org|insee\.fr|banque-france\.fr|elysee\.fr|assemblee-nationale\.fr|senat\.fr|conseil-constitutionnel\.fr|conseil-etat\.fr|courdecassation\.fr|ccomptes\.fr|cnil\.fr|arcom\.fr|ipcc\.ch|unfccc\.int|icc-cpi\.int|icj-cij\.org|echr\.coe\.int|nato\.int)$/i;
  const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  // 3 origines : `primary` écrit dans l'édition, lien officiel parmi les `sources`, et rapprochement automatique
  // avec les publications officielles du jour (data/live/primary.js, mis à jour chaque heure : ONU, Commission européenne, OMS, Conseil constitutionnel)
  function primarySources(s, date, idx) {
    const out = [], seen = new Set();
    const add = (x, kind) => { if (x && x.url && /^https?:\/\//.test(x.url) && !seen.has(x.url)) { seen.add(x.url); out.push({ name: x.name || hostOf(x.url), url: x.url, title: x.title || '', kind }); } };
    (Array.isArray(s.primary) ? s.primary : []).forEach(x => add(x, 'edition'));
    storySources(s).filter(x => OFFICIAL.test(hostOf(x.url))).forEach(x => add(x, 'site'));
    const lp = window.SCOOP_PRIMARY;
    if (lp && lp.items && date != null && idx != null) (lp.items[`${date}:${idx}`] || []).forEach(x => add(x, 'match'));
    return out;
  }
  // Source primaire d'une QUESTION : le document d'origine vérifié (champ `primary` de l'édition, ou site officiel cité
  // parmi les sources). Les rapprochements automatiques (« match ») sont exclus : trop d'erreurs (un discours de
  // von der Leyen relié au débat Philippe-Lisnard). À défaut, une recherche sur les sites officiels de la rubrique,
  // avec les mots du sujet (pas du titre, qui contient souvent la réponse).
  function questionPrimary(s, date, idx) {
    const docs = primarySources(s, date, idx).filter(x => x.kind !== 'match');
    const kw = storyKeywords({ title: s.sujet || s.title });
    const trail = TRAIL[s.tag] || [['data.gouv.fr', 'data.gouv.fr'], ['sites de l\'État', 'gouv.fr']];
    const search = `https://www.google.com/search?q=${encodeURIComponent(`${(kw.length ? kw : [s.sujet || s.title]).join(' ')} (${trail.map(t => 'site:' + t[1]).join(' OR ')})`)}`;
    return { docs, search, trail };
  }
  // avant la réponse : un lien neutre (aucun nom d'institution, qui pourrait être la réponse)
  function primaryAsk(s, date, idx) {
    if (!s) return '';
    const p = questionPrimary(s, date, idx);
    return p.docs.length
      ? `<div class="ex-prim">📜 <a href="${esc(p.docs[0].url)}" target="_blank" rel="noopener">Lire la source primaire ↗</a>${p.docs.slice(1, 3).map((d, k) => ` · <a href="${esc(d.url)}" target="_blank" rel="noopener">document ${k + 2} ↗</a>`).join('')}<small>Le document d'origine : cherche la réponse dedans.</small></div>`
      : `<div class="ex-prim">📜 <a href="${esc(p.search)}" target="_blank" rel="noopener">Chercher la source primaire ↗</a><small>Pas encore de document d'origine lié : recherche sur les sites officiels.</small></div>`;
  }
  // après la réponse : le document nommé
  function primaryAfter(s, date, idx) {
    if (!s) return '';
    const p = questionPrimary(s, date, idx);
    return p.docs.length ? `<p class="ans-src">📜 Source primaire : ${p.docs.map(d => `<a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.title || d.name)} ↗</a>`).join(' · ')}</p>` : '';
  }
  // Pistes : portails officiels selon la rubrique (à vérifier : ce ne sont pas des liens vers le document exact)
  // Par rubrique : [nom du site, domaine pour la recherche, ce qu'on y trouve]
  const TRAIL = {
    'Politique': [['Légifrance', 'legifrance.gouv.fr', 'lois, décrets, Journal officiel'], ['Assemblée nationale', 'assemblee-nationale.fr', 'textes, débats, comptes rendus'], ['Sénat', 'senat.fr', 'textes, débats'], ['Élysée', 'elysee.fr', 'discours, communiqués du président']],
    'Justice': [['Cour de cassation', 'courdecassation.fr', 'arrêts, communiqués'], ['Conseil constitutionnel', 'conseil-constitutionnel.fr', 'décisions'], ['Conseil d\'État', 'conseil-etat.fr', 'décisions'], ['Légifrance', 'legifrance.gouv.fr', 'jurisprudence et textes'], ['Ministère de la Justice', 'justice.gouv.fr', 'communiqués']],
    'Économie': [['INSEE', 'insee.fr', 'chiffres officiels'], ['Banque de France', 'banque-france.fr', 'notes de conjoncture, statistiques'], ['Cour des comptes', 'ccomptes.fr', 'rapports'], ['Eurostat', 'ec.europa.eu/eurostat', 'statistiques européennes'], ['Ministère de l\'Économie', 'economie.gouv.fr', 'communiqués']],
    'Europe': [['Commission européenne', 'ec.europa.eu', 'communiqués, propositions'], ['Parlement européen', 'europarl.europa.eu', 'textes, votes'], ['Conseil de l\'UE', 'consilium.europa.eu', 'décisions'], ['EUR-Lex', 'eur-lex.europa.eu', 'textes juridiques de l\'UE']],
    'Monde': [['ONU', 'un.org', 'rapports, résolutions'], ['Actualités de l\'ONU', 'news.un.org', 'communiqués'], ['Cour pénale internationale', 'icc-cpi.int', 'décisions'], ['Cour internationale de justice', 'icj-cij.org', 'arrêts']],
    'Climat': [['GIEC', 'ipcc.ch', 'rapports'], ['Convention climat de l\'ONU', 'unfccc.int', 'décisions des COP'], ['Copernicus', 'climate.copernicus.eu', 'données climatiques']],
    'Médias': [['Arcom', 'arcom.fr', 'décisions, rapports'], ['Reporters sans frontières', 'rsf.org', 'classement, rapports'], ['Conseil de déontologie (CDJM)', 'cdjm.org', 'avis']],
    'Société': [['INSEE', 'insee.fr', 'chiffres officiels'], ['Défenseur des droits', 'defenseurdesdroits.fr', 'rapports, décisions'], ['data.gouv.fr', 'data.gouv.fr', 'jeux de données'], ['DREES', 'drees.solidarites-sante.gouv.fr', 'études santé et social']],
    'Culture': [['Ministère de la Culture', 'culture.gouv.fr', 'communiqués'], ['data.gouv.fr', 'data.gouv.fr', 'jeux de données']]
  };
  const DOCS = { 'Politique': 'un texte de loi, un décret, un discours, un compte rendu de débat', 'Justice': 'une décision ou un arrêt, un communiqué du parquet ou du ministère', 'Économie': 'des chiffres officiels, un rapport, un communiqué d\'entreprise ou de ministère', 'Europe': 'un communiqué de la Commission, un texte législatif', 'Monde': 'un rapport ou un communiqué d\'une institution internationale', 'Climat': 'le texte de la décision ou le rapport scientifique', 'Médias': 'une décision de régulateur, un rapport', 'Société': 'une étude ou des chiffres officiels', 'Culture': 'un communiqué ou des données officielles' };
  const gSite = (kw, domain, extra = '') => `https://www.google.com/search?q=${encodeURIComponent(`${kw.join(' ')}${extra} site:${domain}`)}`;
  // Images libres (Wikimedia Commons) : auteur et licence toujours affichés. L'image illustre un NOM PROPRE (portrait, lieu),
  // pas l'événement lui-même ; la légende le précise. Sélection automatique et prudente (scripts/update_images.py).
  function storyImage(date, i, compact) {
    const im = window.SCOOP_IMAGES && window.SCOOP_IMAGES[`${date}:${i}`];
    if (!im || !/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(im.url || '')) return '';
    const lic = im.licenseUrl && /^https?:\/\//.test(im.licenseUrl) ? `<a href="${esc(im.licenseUrl)}" target="_blank" rel="noopener">${esc(im.license)}</a>` : esc(im.license);
    return `<figure class="story-img ${compact ? 'compact' : ''}"><img src="${esc(im.url)}" alt="${esc(im.kw || '')}" loading="lazy" decoding="async" ${im.w ? `width="${+im.w}" height="${+im.h}"` : ''}>
      <figcaption>Illustration : ${esc(im.kw || '')}. Photo : ${esc(im.author)} · ${lic} · <a href="${esc(im.source)}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure>`;
  }
  // exposé pour les entraînements (js/annales.js) : mêmes mots et mêmes liens que sous chaque info
  window.__scoopPrimary = { OFFICIAL, TRAIL, DOCS, gSite, storyKeywords, hostOf, primarySources: (s, d, i) => primarySources(s, d, i) };
  // Prises de parole officielles liées à l'info (data/live/voices.js, si l'accès à X est activé) : un RECOUPEMENT, jamais une source seule
  function voicesBlock(date, idx) {
    const vo = (window.SCOOP_VOICES && window.SCOOP_VOICES.items && window.SCOOP_VOICES.items[`${date}:${idx}`]) || [];
    const ok = vo.filter(v => v && /^https:\/\/(x|twitter)\.com\//.test(v.url || ''));
    if (!ok.length) return '';
    return `<div class="voices"><b>🗣️ Recoupement : prises de parole officielles</b><ul>${ok.map(v => `<li><a href="${esc(v.url)}" target="_blank" rel="noopener"><b>${esc(v.who)}</b> · ${esc(v.date)} ↗</a><br><small>${esc(v.text)}</small></li>`).join('')}</ul></div>`;
  }
  function primaryBlock(s, prim, date, idx) {
    const trail = TRAIL[s.tag] || [['data.gouv.fr', 'data.gouv.fr', 'jeux de données'], ['sites de l\'État', 'gouv.fr', 'communiqués']];
    const kw = storyKeywords(s), kind = { edition: 'document indiqué par la rédaction', site: 'site officiel cité parmi les sources', match: 'publication officielle du jour, liée par mots-clés : vérifie qu\'elle correspond' };
    return `<details class="prim" ${prim.length ? 'open' : ''}><summary>📜 ${prim.length ? 'Source primaire' : 'Retrouver la source primaire'}</summary>
      ${prim.length ? `<ul class="prim-list">${prim.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title || x.name)} ↗</a><br><small>${esc(x.name)} · ${esc(kind[x.kind] || '')}</small></li>`).join('')}</ul>` : '<p class="prim-note">Aucun document d\'origine n\'est encore lié à cette info. Voici comment le retrouver :</p>'}
      <ol class="prim-steps">
        <li><b>Tape ces mots</b> : ${kw.length ? kw.map(k => `<mark>${esc(k)}</mark>`).join(' ') : '<i>les noms et chiffres de l\'info</i>'}</li>
        <li><b>Cherche</b> ${esc(DOCS[s.tag] || 'un communiqué ou un document officiel')}.</li>
        <li><b>Va chez l\'auteur du document</b> (un clic lance la recherche sur son site) :</li>
      </ol>
      <div class="prim-trail">${trail.map(([n, d, what]) => `<a href="${esc(gSite(kw.length ? kw : [s.title], d))}" target="_blank" rel="noopener" title="${esc(what)}">${esc(n)}<small>${esc(what)}</small></a>`).join('')}</div>
      <p class="prim-note"><b>4. Vérifie</b> : la date, l'auteur (une institution), et que le texte dit bien ce que l'article rapporte. Puis cite-le : « selon le communiqué du… du… ». <a href="#/learn/prepa/methode">Fiche méthode</a></p>
      ${voicesBlock(date, idx)}
      <p class="prim-note">🗣️ <b>Recouper avec la parole officielle</b> : <a href="https://x.com/search?q=${encodeURIComponent(kw.join(' '))}&f=live" target="_blank" rel="noopener">ce que disent les personnes concernées sur X</a> (un compte X peut être demandé).</p></details>`;
  }
  const wordCard = w => w ? `<div class="word"><div class="kicker">Le mot du jour</div><h3>${esc(w.term)}</h3><p>${linkTerms(rich(w.def), w.term)}</p></div>` : '';

  const CREDIT = `<p class="credit">conçu par <b>by.naufrage</b></p>`;

  // =========================================================
  //   ACCUEIL façon réseau : stories, UNE action claire, quêtes du jour, à la une
  // =========================================================
  // Quêtes du jour : de petits objectifs qui donnent envie de rester (et un bonus d'XP à la clé)
  const QUESTS = [['v', '🎬', 'Regarder 3 vidéos', 3], ['ok', '✅', 'Réussir 5 questions', 5], ['l', '🏁', 'Terminer 1 leçon', 1]];
  function questState() { if (!S.quest || S.quest.d !== TODAY) S.quest = { d: TODAY, v: 0, ok: 0, l: 0, done: {} }; return S.quest; }
  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('on')); setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 300); }, 2600);
  }
  function quest(kind, n = 1) {
    const q = questState(); q[kind] = (q[kind] || 0) + n;
    QUESTS.forEach(([k, ico, label, goal]) => {
      if (q[k] >= goal && !q.done[k]) { q.done[k] = true; addXp(10); sfx.end(); toast(`${ico} Quête réussie : ${label} · +10 XP`); if (QUESTS.every(x => q.done[x[0]])) { setTimeout(confetti, 400); toast('🎉 Les 3 quêtes du jour sont faites !'); } }
    });
    save(); renderChrome();
  }
  const TAG_ICON = { 'Politique': '🏛️', 'Monde': '🌍', 'Justice': '⚖️', 'Économie': '💶', 'Climat': '🌡️', 'Europe': '🇪🇺', 'Médias': '📰', 'Société': '👥', 'Culture': '🎭', 'Sport': '⚽', 'Sciences': '🔬' };
  const ringSvg = (v, goal, ico) => { const R = 22, C = 2 * Math.PI * R, p = Math.min(1, v / Math.max(1, goal)); return `<svg class="hm-ring" viewBox="0 0 56 56" aria-hidden="true"><circle class="bg" cx="28" cy="28" r="${R}"/><circle class="fg" cx="28" cy="28" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}" transform="rotate(-90 28 28)"/><text x="28" y="34" text-anchor="middle" font-size="18">${ico}</text></svg>`; };

  // LA prochaine chose à faire : une seule grosse action, choisie pour toi
  function nextAction(tl) {
    const day = CURRENT && DAYS[CURRENT];
    if (day) {
      const nv = newFeedVideos(CURRENT, day).length, nu = tl.filter(x => !isRead(x.day.date, x.i)).length;
      if (nv) return { ico: '🎬', title: "Regarder l'actu en vidéo", sub: `${nv} vidéo${nv > 1 ? 's' : ''} + ${nv > 1 ? 'leurs résumés' : 'son résumé'}, puis un quiz · ${Math.max(2, nv)} min`, href: `#/feed/${CURRENT}` };
      const li = day.lessons.findIndex((_, i) => !lessonState(`day:${CURRENT}:${i}`));
      if (li >= 0) return { ico: '🧠', title: li === 0 ? 'Quiz du jour' : 'Continuer le quiz', sub: `${day.lessons[li].exercises.length} questions · ~4 min`, start: `day:${CURRENT}:${li}` };
    }
    for (const f of EXT.actions) { try { const a = f(); if (a) return a; } catch (e) { /* module */ } }
    const nxt = nextLesson(UNITS);
    if (nxt) return { ico: nxt.lesson.icon || '🧭', title: nxt.lesson.title, sub: `Parcours concours · ${nxt.unit.title}`, start: nxt.key };
    return { ico: '🧠', title: 'Quiz Culture G', sub: '10 questions · 3 min', start: 'cgmix' };
  }

  // ---------- « En écho à l'actu » : film, série, docu ou podcast, ajouté à la mise à jour de 17 h (day.reco) ----------
  const RECO_TYPES = { film: ['🎬', 'Film'], 'série': ['📺', 'Série'], docu: ['🎞️', 'Documentaire'], podcast: ['🎧', 'Podcast'] };
  function recoBlock(day) {
    const list = [].concat((day && day.reco) || []).filter(r => r && r.title && RECO_TYPES[r.type]);
    if (!list.length) return '';
    return `<div class="sec-head"><h2>🍿 En écho à l'actu</h2></div><div class="reco-list">${list.map(r => {
      const [ico, label] = RECO_TYPES[r.type], st = Number.isInteger(r.story) && day.stories[r.story];
      const find = 'https://duckduckgo.com/?q=' + encodeURIComponent(`${r.title} ${r.by || ''} ${label}`.trim());
      return `<article class="reco"><span class="reco-ico" aria-hidden="true">${ico}</span><div class="reco-body">
        <small>${esc(label)}${r.year ? ' · ' + esc(String(r.year)) : ''}${r.by ? ' · ' + esc(r.by) : ''}</small>
        <b>${esc(r.title)}</b>
        <p>${rich(r.why || '')}</p>
        <div class="reco-links">${st ? `<a href="#/day/${esc(day.date)}/story-${r.story}">📰 L'info : ${esc(st.title.length > 60 ? st.title.slice(0, 58) + '…' : st.title)}</a>` : ''}<a href="${esc(find)}" target="_blank" rel="noopener">🔎 Où le trouver</a></div></div></article>`;
    }).join('')}</div>`;
  }

  function viewHome() {
    const day = CURRENT && DAYS[CURRENT], tl = timeline(24), st = streakNow(), goal = S.settings.goal, tx = todayXp(), q = questState();
    const act = nextAction(tl), left = Math.max(0, goal - tx);
    let html = searchBar() + `<header class="hm-top"><div><div class="hm-hi">${S.settings.name ? `Salut ${esc(S.settings.name)}` : 'Salut'} 👋</div>
        <div class="hm-sub">${st ? `🔥 ${st} jour${st > 1 ? 's' : ''} d'affilée` : '🔥 Lance ta série aujourd\'hui'} · ${left ? `encore ${left} XP pour ton objectif` : '🎯 objectif du jour atteint'}</div></div>
        ${ringSvg(tx, goal, left ? '🎯' : '✅')}</header>`;
    html += EXT.home.map(f => { try { return f() || ''; } catch (e) { return ''; } }).join('');   // rappels et blocs des modules
    if (day && CURRENT !== TODAY && !tl.length) html += `<div class="banner">⏳ <span>L'édition d'aujourd'hui n'est pas encore en kiosque. Voici la dernière, celle du <b>${esc(frDate(CURRENT))}</b>.</span></div>`;

    // UNE grosse action
    html += `<${act.href ? 'a href="' + esc(act.href) + '"' : 'button data-start="' + esc(act.start || '') + '"'} class="cta-card"><span class="cta-ico">${act.ico}</span><span class="cta-txt"><small>Ta prochaine action</small><b>${esc(act.title)}</b><em>${esc(act.sub)}</em></span><span class="cta-go">▶</span></${act.href ? 'a' : 'button'}>`;

    // 1) LES NEWS : les infos les plus récentes, en grand, avec leur image
    if (tl.length) html += `<div class="sec-head"><h2>📰 L'actu</h2><a href="#/day">Tout voir ›</a></div><div class="peek-list big">${tl.slice(0, 4).map(({ day: d, s, i }) => {
      const im = window.SCOOP_IMAGES && window.SCOOP_IMAGES[sKey(d.date, i)], ok = im && /^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(im.url || '');
      return `<a class="peek ${isRead(d.date, i) ? 'read' : ''}" href="#/day/${d.date}/story-${i}" style="--tag:${esc(s.color || (d.tagColors || {})[s.tag] || '#E63946')}">${ok ? `<img src="${esc(im.url)}" alt="" loading="lazy" decoding="async">` : `<span class="peek-ico">${TAG_ICON[s.tag] || '📌'}</span>`}<span class="peek-t"><small>${esc(s.tag)} · ${esc(agoTs(storyTs(d, i)))}${isRead(d.date, i) ? '' : ' · <em class="peek-new">nouveau</em>'}</small><b>${esc(s.title)}</b></span></a>`;
    }).join('')}</div>`;

    // 1 bis) la reco culturelle du jour (arrive à la mise à jour de 17 h)
    html += recoBlock(day);

    // 2) LES QUIZ : les entraînements à faire maintenant, en cartes bien visibles
    html += DOSSIERS_LINK;
    html += `<div class="sec-head"><h2>🧠 Les quiz</h2><a href="#/learn">Tous ›</a></div>${trainGrid(['daily', 'quick', 'mem', 'rappel'])}`;

    // 3) quêtes du jour (discrètes), puis l'accès aux autres parties, chacune avec ce qu'on y fait
    const nq = QUESTS.filter(x => q.done[x[0]]).length;
    html += `<section class="quests compact"><div class="q-head"><b>Quêtes du jour</b><span>${nq}/3</span></div>${QUESTS.map(([k, ico, label, g]) => `<div class="quest ${q.done[k] ? 'done' : ''}"><span class="q-ico">${q.done[k] ? '✓' : ico}</span><span class="q-label">${esc(label)}</span><span class="q-bar"><i style="width:${Math.min(100, (q[k] || 0) / g * 100)}%"></i></span><span class="q-n">${Math.min(q[k] || 0, g)}/${g}</span></div>`).join('')}</section>
      <div class="explore small">
      <a class="ex-tile" href="#/feed"><span>🎬</span><b>Actu en vidéo</b><small>Regarder · 3 min</small></a>
      <a class="ex-tile" href="#/learn/prepa"><span>🎯</span><b>Concours</b><small>Écoles, dates, annales</small></a></div>`;
    return html;
  }

  // ---------- Mises à jour de la journée (toutes les 3 h) ----------
  // heure d'ajout d'une info (« 13:00 ») si elle vient d'une mise à jour, sinon ''
  function storyAddedAt(day, i) {
    const u = (day && day.updates || []).find(x => x && Array.isArray(x.stories) && x.stories.includes(i));
    return u ? u.at : '';
  }
  const fmtHour = at => at ? `${parseInt(at, 10)} h${at.slice(3) !== '00' ? at.slice(3) : ''}` : '';
  const lastUpdate = day => { const u = (day && day.updates || []).slice(-1)[0]; return u ? `à ${fmtHour(u.at)}` : ''; };
  const newBadge = (day, i) => " " + readBadge(day, i);   // « nouveau » tant que non lu, puis l'heure de mise à jour
  // à la une de l'accueil : les ajouts les plus récents d'abord, puis les infos du matin
  function heroStories(day) {
    const all = day.stories.map((s, i) => ({ s, i }));
    const added = all.filter(x => storyAddedAt(day, x.i)).reverse();
    return [...added, ...all.filter(x => !storyAddedAt(day, x.i))].slice(0, 4);
  }

  // Prochaine leçon à faire dans une liste d'unités (la première non terminée et débloquée)
  function nextLesson(units) {
    for (const u of units) for (let i = 0; i < u.lessons.length; i++) {
      const key = `unit:${u.id}:${i}`;
      if (!lessonState(key) && (i === 0 || lessonState(`unit:${u.id}:${i - 1}`))) return { key, unit: u, lesson: u.lessons[i] };
    }
    return null;
  }

  // ---------- Recherche : en haut des pages où l'on cherche (accueil, actu, entraînement) ----------
  const searchBar = (q = '') => `<form class="searchbar" role="search" data-search><span aria-hidden="true">🔎</span><input type="search" name="q" value="${esc(q)}" placeholder="Chercher une info, un quiz, un mot…" aria-label="Rechercher une info, un quiz ou un mot" autocomplete="off" enterkeyhint="search"></form>`;

  // ---------- Entraînements : tout ce qui sert à réviser, en gros boutons clairs ----------
  // item = { k, o (ordre), ico, title, sub, start | href, hot } ; les modules en ajoutent via ctx.addTrainItem
  function trainItems() {
    const out = [], day = CURRENT && DAYS[CURRENT], rv = S.review.length;
    if (day) {
      const li = day.lessons.findIndex((_, i) => !lessonState(`day:${CURRENT}:${i}`));
      if (li >= 0) out.push({ k: 'daily', o: 1, hot: true, ico: '📰', title: li === 0 ? 'Quiz du jour' : 'Continuer le quiz du jour', sub: `${day.lessons[li].exercises.length} questions sur l'actu · ~4 min`, start: `day:${CURRENT}:${li}` });
    }
    out.push({ k: 'quick', o: 2, ico: '⚡', title: 'Quiz Culture G', sub: '10 questions au hasard, tous thèmes · 3 min', start: 'cgmix' });
    if (rv) out.push({ k: 'review', o: 5, ico: '🔁', title: 'Refaire mes erreurs', sub: `${rv} question${rv > 1 ? 's' : ''} ratée${rv > 1 ? 's' : ''}`, start: 'review' });
    EXT.train.forEach(f => { try { const it = f(); if (it) out.push(it); } catch (e) { /* module */ } });
    return out.sort((a, b) => a.o - b.o);
  }
  const trainCard = it => `<${it.href ? 'a href="' + esc(it.href) + '"' : 'button data-start="' + esc(it.start || '') + '"'} class="train-card ${it.hot ? 'hot' : ''}"><span class="tc-ico">${it.ico}</span><span class="tc-t"><b>${esc(it.title)}</b><small>${esc(it.sub || '')}</small></span><span class="tc-go">${it.hot ? '▶' : '›'}</span></${it.href ? 'a' : 'button'}>`;
  const trainGrid = keys => { const l = trainItems().filter(x => !keys || keys.includes(x.k)); return l.length ? `<div class="train-grid">${l.map(trainCard).join('')}</div>` : ''; };
  function viewTrain() {
    const items = trainItems(), by = k => items.find(x => x.k === k);
    const groups = [
      ['Quiz et révisions', ['daily', 'quick', 'mem', 'rappel', 'review']],
      ['Entretien', ['oral']],
      ['Comprendre', ['glossaire']]
    ];
    return searchBar() + `<div class="kicker">S'entraîner</div><h1 class="act-title">Choisis ton entraînement</h1>` +
      groups.map(([t, ks]) => { const l = ks.map(by).filter(Boolean); return l.length ? `<div class="sec-head"><h2>${t}</h2></div><div class="train-grid">${l.map(trainCard).join('')}</div>` : ''; }).join('');
  }

  // ---------- Onglet « S'entraîner » : 4 espaces, un objectif chacun ----------
  //  ⚡ Réviser       : les quiz courts du quotidien (quiz du jour, épreuve blanche, culture G, noms et dates, rappel, erreurs)
  //  📚 Apprendre     : le fond (sujets de fond, QCM blanc type concours, fondamentaux, culture G, glossaire, fiches méthode et métier)
  //  ✍️ S'exercer     : les épreuves (écriture, synthèse, oral, annales, source primaire)
  //  🎯 Mes concours  : l'organisation (plan et calendrier, choix des écoles, dossier, fiches des écoles, conseils)
  // Les anciennes adresses (#/learn/entrainement, /concours, /revoir, /prepa/<onglet>) restent valides.
  const LEARN_SECTIONS = [['reviser', '⚡', 'Quiz rapides'], ['apprendre', '📚', 'Cours et fiches'], ['exercer', '✍️', 'Écrit et oral'], ['objectif', '🎯', 'Mes candidatures']];
  const PREPA_SECTION = { plan: 'objectif', concours: 'objectif', dossier: 'objectif', ecoles: 'objectif', conseils: 'apprendre', plus: 'objectif',
    fond: 'apprendre', methode: 'apprendre', metier: 'apprendre', quiz: 'apprendre', ecriture: 'exercer', annales: 'exercer', oral: 'exercer' };
  // une ligne qui dit à quoi sert chaque espace, sous les 4 onglets
  const SECTION_LINE = {
    reviser: 'Des quiz de 2 à 5 minutes pour garder l\'actu en tête, chaque jour.',
    apprendre: 'Comprendre en profondeur : les sujets qui durent, les cours de base et les fiches.',
    exercer: 'S\'entraîner aux vraies épreuves des concours : à l\'écrit et à l\'oral.',
    objectif: 'Organiser ta candidature : ton planning, tes écoles, ton dossier.'
  };
  const learnNav = (on, line = true) => `<nav class="l-tabs l-tabs4" aria-label="Espaces d'entraînement">${LEARN_SECTIONS.map(([id, ico, label]) => `<a class="l-tab ${id === on ? 'on' : ''}" href="#/learn/${id}">${ico} ${esc(label)}</a>`).join('')}</nav>${line ? `<p class="l-line">${esc(SECTION_LINE[on] || '')}</p>` : ''}`;
  // Un espace = UNE action mise en avant (celle à faire maintenant) + des tuiles compactes, chacune avec une ligne d'explication
  const act = (to, inner, cls) => to.startsWith('start:') ? `<button class="${cls}" data-start="${esc(to.slice(6))}">${inner}</button>` : `<a class="${cls}" href="${esc(to)}">${inner}</a>`;
  const hub = (hero, tiles) => (hero ? act(hero[3], `<span class="hub-ico">${hero[0]}</span><span class="hub-t"><small>Commence par</small><b>${esc(hero[1])}</b><i>${esc(hero[2])}</i></span><span class="hub-go">▶</span>`, 'hub-hero') : '')
    + `<div class="hub-tiles">${tiles.filter(Boolean).map(([ico, title, badge, to, line]) => act(to, `<span class="hub-ico">${ico}</span><b>${esc(title)}</b>${line ? `<small>${esc(line)}</small>` : ''}${badge ? `<em>${esc(badge)}</em>` : ''}`, 'hub-tile')).join('')}</div>`;
  function viewLearn(sub, arg) {
    // anciennes adresses → nouvel espace
    const OLD = { entrainement: 'reviser', revoir: 'reviser' };
    if (OLD[sub] && sub !== 'revoir') sub = OLD[sub];
    const section = sub === 'prepa' ? (PREPA_SECTION[arg] || 'objectif') : sub === 'revoir' ? 'reviser' : ['concours', 'fondamentaux', 'culture'].includes(sub) ? 'apprendre' : LEARN_SECTIONS.some(t => t[0] === sub) ? sub : 'reviser';
    try { localStorage.setItem('scoop.learnTab', section); } catch (e) { /* ignore */ }
    // sur une page intérieure (prépa, cours, erreurs), seule la ligne de la page s'affiche, pas celle de l'espace
    const inner = sub === 'prepa' || ['revoir', 'culture', 'concours', 'fondamentaux', 'objectif'].includes(sub);
    const nav = learnNav(section, !inner);
    if (sub === 'prepa') return nav + viewPrepa(arg);
    if (sub === 'revoir') return nav + `<p class="l-back"><a href="#/learn/reviser">← Quiz rapides</a></p>` + viewReview();
    if (sub === 'culture') return nav + `<p class="l-back"><a href="#/learn/apprendre">← Cours et fiches</a></p>` + viewCulture();
    if (sub === 'concours' || sub === 'fondamentaux') return nav + `<p class="l-back"><a href="#/learn/apprendre">← Cours et fiches</a></p><div class="kicker">Cours de base</div>
      <h1 class="l-h1">Ce que les concours attendent</h1>
      <p class="muted">Institutions, Europe et monde, médias, déontologie, écriture, langue, économie. Les leçons se débloquent dans l'ordre.</p>
      ${unitsPath(UNITS)}`;
    const items = trainItems(), get = k => items.find(i => i.k === k), to = x => (x.start ? 'start:' + x.start : x.href);
    const rv = S.review.length;
    if (section === 'reviser') {
      const d = get('daily'), b = get('blanc'), m = get('mem');
      const hero = d ? ['📰', d.title, d.sub, to(d)] : b ? ['⏱️', b.title, b.sub, to(b)] : null;
      return nav + hub(hero, [
        d && b ? ['⏱️', 'Examen blanc', '', to(b), '20 questions sur la semaine, notées sur 20'] : null,
        rv ? ['🔁', 'Mes erreurs', String(rv), '#/learn/revoir', 'Refaire les questions ratées'] : null,
        ['🧠', 'Culture G', '', 'start:cgmix', '10 questions au hasard, tous thèmes'],
        m ? ['🧩', 'Noms et dates', m.hot ? 'à revoir' : '', to(m), 'Mémoriser qui, quand, combien'] : null,
        get('rappel') ? ['📅', 'Jours précédents', '', to(get('rappel')), 'L\'actu des jours passés, pour ne pas l\'oublier'] : null
      ]);
    }
    if (section === 'apprendre') return nav + hub(['🗂️', 'Les grands sujets du moment', 'Chaque sujet résumé : dates, acteurs, questions de jury', '#/learn/prepa/fond'], [
      ['📝', 'QCM blanc type concours', 'nouveau', '#/qcm', 'Épreuve chronométrée, corrigé et erreurs à la fin'],
      ['🏛️', 'Cours de base', '', '#/learn/fondamentaux', 'Institutions, médias, déontologie : leçon par leçon'],
      ['🧠', 'Cours de culture G', '', '#/learn/culture', 'Histoire, géo, arts, sciences : leçon par leçon'],
      ['🧭', 'Fiches méthode', '', '#/learn/prepa/methode', 'Comment réussir chaque épreuve'],
      ['📡', 'Le métier', '', '#/learn/prepa/metier', 'Salaires, emploi, réalités du journalisme']
    ]);
    if (section === 'exercer') return nav + hub(['✍️', 'Écrire un article', 'Titre, chapô, attaque : un exercice sur l\'actu du jour', '#/learn/prepa/ecriture'], [
      ['🧩', 'Synthèse de dépêches', '', 'start:train:synth', 'Résumer plusieurs dépêches en titre et chapô'],
      ['🎤', 'Simulation d\'entretien', '', '#/learn/prepa/oral', 'Répondre aux questions d\'un jury'],
      ['📰', 'Raconter l\'actu à l\'oral', '', 'start:train:oral', 'Présenter 5 infos du jour, comme à l\'oral'],
      ['📚', 'Sujets réels des concours', '', '#/learn/prepa/annales', 'Les sujets et questions des années passées']
    ]);
    return nav + viewPrepa('plan');   // « Mes concours » s'ouvre sur le plan
  }

  // Parcours d'unités en chemin (réutilisé par le parcours concours et la Culture G)
  function unitsPath(units) {
    let html = '';
    const offs = [0, 46, 72, 46, 0, -46, -72, -46];
    units.forEach((u, ui) => {
      const doneCount = u.lessons.filter((_, i) => lessonState(`unit:${u.id}:${i}`)).length;
      let firstOpen = u.lessons.findIndex((_, i) => !lessonState(`unit:${u.id}:${i}`));
      html += `<section class="unit" style="--u:${esc(u.color)}">
        <div class="unit-head">
          <div><div class="unit-kicker">Unité ${ui + 1}</div><h3>${esc(u.icon)} ${esc(u.title)}</h3><p>${esc(u.subtitle)}</p><div class="unit-progress">${doneCount}/${u.lessons.length} leçons</div></div>
          <button class="guide-btn" data-guide="${esc(u.id)}">📖 Fiche</button>
        </div>
        <div class="path">${u.lessons.map((l, i) => {
          const k = `unit:${u.id}:${i}`, st = lessonState(k), locked = !st && i > 0 && !lessonState(`unit:${u.id}:${i - 1}`);
          const cur = i === firstOpen;
          const cls = st ? 'done' : locked ? 'locked' : cur ? 'current' : '';
          return `<div class="node-wrap" style="--x:${offs[(i + ui * 2) % offs.length]}px">
            ${cur ? '<div class="bubble">COMMENCER</div>' : ''}
            <button class="node ${cls}" data-start="${k}" ${locked ? 'disabled' : ''} aria-label="${esc(l.title)}${locked ? ' (verrouillée)' : ''}">${st ? '★' : locked ? '🔒' : esc(l.icon || '▶')}</button>
            <div class="node-label">${esc(l.title)}${st ? `<span class="node-stars">${starStr(st.stars)}</span>` : ''}</div>
          </div>`;
        }).join('')}</div>
      </section>`;
    });
    return html;
  }

  function viewCulture() {
    const all = CULTURE.flatMap(u => u.lessons.map((_, i) => `unit:${u.id}:${i}`));
    const done = all.filter(k => lessonState(k)).length;
    const nq = CULTURE.reduce((n, u) => n + u.lessons.reduce((m, l) => m + l.exercises.length, 0), 0);
    return `<div class="kicker" style="color:#9D4EDD">Culture générale</div>
      <h1 style="font-size:34px;margin:8px 0 6px">Culture G</h1>
      <p class="muted">Histoire, géographie, arts, sciences, idées, institutions, médias, économie, Europe, culture et sport : le socle de l'épreuve de culture générale et du QCM d'actualité. ${CULTURE.length} thèmes, ${nq} questions, ${done}/${all.length} leçons terminées.</p>
      <button class="cg-quick" data-start="cgmix">
        <span class="cg-quick-ico">⚡</span>
        <span><b>Quiz Culture G</b><br><small>10 questions de culture générale tirées au hasard, tous thèmes mélangés</small></span>
        <span class="cg-quick-go">▶</span>
      </button>
      ${unitsPath(CULTURE)}`;
  }

  // ---------- Prépa concours ----------
  const PREPA_MAIN = new Set(['plan', 'concours', 'dossier', 'fond', 'ecoles', 'annales', 'ecriture', 'oral', 'plus']);   // les autres sont dans « Plus »
  const PREPA_TABS = [['plan', '🗺️', 'Mon planning'], ['ecoles', '🏫', 'Fiches des écoles'], ['methode', '🧭', 'Fiches méthode'], ['oral', '🎤', 'Oral'], ['metier', '📡', 'Le métier'], ['conseils', '💬', 'Conseils des jurys'], ['quiz', '❓', 'Quiz'], ['plus', '⋯', 'Plus']];
  const EXT = { tabs: {}, top: {}, lessons: {}, routes: {}, onAnswer: [], gloss: null, ready: [], home: [], storyBar: null, actions: [], train: [], dayWrite: null, profile: [], actu: [], profileTop: [] };   // onglets, blocs et leçons ajoutés par les modules
  const srcLinks = list => (list && list.length) ? `<div class="p-src">Sources : ${list.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} ↗</a>`).join(' · ')}</div>` : '';

  function viewPrepa(tab) {
    if (!PREPA) return `<div class="empty"><h2>Prépa indisponible</h2></div>`;
    tab = PREPA_TABS.some(t => t[0] === tab) ? tab : 'plan';
    const checks = (S.prepa && S.prepa.checks) || {};
    const nDone = PREPA.checklist.filter(c => checks[c.id]).length;
    // sous-menu : seulement les onglets de l'espace en cours (Mes concours / Apprendre / S'exercer), pas les 9 à la fois
    const sec = PREPA_SECTION[tab] || 'objectif';
    const SEC_TABS = { objectif: ['plan', 'concours', 'dossier'], apprendre: ['fond', 'methode', 'metier', 'conseils', 'quiz'], exercer: ['ecriture', 'oral', 'annales'] }[sec];
    const SEC_LABEL = { objectif: 'Mes candidatures', apprendre: 'Cours et fiches', exercer: 'Écrit et oral' }[sec];
    let html = `${sec !== 'objectif' ? `<p class="l-back"><a href="#/learn/${sec}">← ${SEC_LABEL}</a></p>` : ''}
      <nav class="p-tabs" aria-label="Rubriques : ${esc(SEC_LABEL)}">${SEC_TABS.map(id => PREPA_TABS.find(t => t[0] === id)).filter(Boolean).map(([id, ico, label]) => `<a class="p-tab ${id === tab ? 'on' : ''}" href="#/learn/prepa/${id}">${ico} ${label}</a>`).join('')}</nav>
      <p class="l-line">${esc({ plan: 'Où tu en es : la phase de l\'année, tes prochaines échéances et ton niveau par domaine.', concours: 'Les écoles qui te correspondent, leurs dates d\'inscription et leurs frais.', dossier: 'Les pièces de ton dossier de candidature, avec brouillon gardé et vérifications.', ecoles: 'Les 16 écoles reconnues : diplôme, épreuves, dates, frais.', fond: 'Les infos des 14 derniers jours regroupées par sujet, pour préparer l\'oral.', methode: 'Les méthodes pour réussir chaque type d\'épreuve.', metier: 'Ce qu\'il faut savoir du métier de journaliste aujourd\'hui.', conseils: 'Ce que disent les jurys et les anciens candidats.', quiz: 'Vérifie ce que tu sais des écoles, du métier et des méthodes.', ecriture: 'Des exercices d\'écriture journalistique sur l\'actu du jour.', oral: 'Les questions d\'un jury, pour t\'entraîner à l\'oral.', annales: 'Les vrais sujets et les épreuves, école par école.', plus: '' }[tab] || '')}</p>
      ${tab === 'plan' ? `<p class="muted p-upd">Infos vérifiées le ${esc(PREPA.updated)}, sources à chaque bloc.</p>` : ''}`;
    if (tab === 'plus') html += `<div class="explore" style="margin-top:16px">${[['methode', '🧭', 'Méthode', 'Les fiches pour réussir'], ['metier', '📡', 'Le métier', 'Chiffres et réalités'], ['conseils', '💬', 'Conseils', 'Ce que disent les jurys'], ['quiz', '🧠', 'Quiz prépa', 'Teste tes connaissances']].map(([id, ico, t, d]) => `<a class="ex-tile" href="#/learn/prepa/${id}"><span>${ico}</span><b>${t}</b><small>${d}</small></a>`).join('')}</div>`;

    if (EXT.top[tab]) html += EXT.top[tab]();
    if (EXT.tabs[tab]) html += EXT.tabs[tab]();
    if (tab === 'plan') {
      let exam = '';
      if (S.settings.exam && DATE_RE.test(S.settings.exam)) {
        const d = Math.round((parseYmd(S.settings.exam) - parseYmd(TODAY)) / 864e5);
        if (d >= 0) exam = `<div class="p-count"><b>J-${d}</b> avant ton premier concours</div>`;
      }
      html += `<div class="card p-hero">
          ${exam || `<p class="muted" style="font-size:14px">Ajoute la date de ton premier concours dans <a href="#/profile">Profil</a> pour afficher le compte à rebours.</p>`}
          <div class="p-progress"><div><b>${nDone}/${PREPA.checklist.length}</b> étapes de ton plan</div><div class="bar"><i style="width:${Math.round(nDone / PREPA.checklist.length * 100)}%"></i></div></div>
        </div>
        <details class="card p-fold"><summary><b>✅ Les étapes de ma prépa</b> <small>${nDone}/${PREPA.checklist.length} faites</small></summary>
          <p class="section-sub">Coche au fur et à mesure : c'est enregistré sur ton appareil.</p>
          <div class="p-checks">${PREPA.checklist.map(c => `<label class="crit p-check ${checks[c.id] ? 'done' : ''}"><input type="checkbox" data-pcheck="${esc(c.id)}" ${checks[c.id] ? 'checked' : ''}><span>${rich(c.text)}</span></label>`).join('')}</div></details>
        <details class="card p-fold"><summary><b>🗓️ Le planning type d'une année de prépa</b></summary>${guideCard(PREPA.guides.find(g => g.id === 'planning'), true)}</details>`;
    }
    if (tab === 'ecoles') {
      html += `<div class="banner">ℹ️ <span>${rich(PREPA.schoolsNote)}</span></div>
        <div class="p-schools">${PREPA.schools.map(s => `
          <details class="p-school">
            <summary><span class="p-sname">${esc(s.short)}</span><span class="p-scity">${esc(s.city)}</span><span class="p-sfee">${esc(s.fee)}</span></summary>
            <div class="p-sbody">
              <div class="p-sfull">${esc(s.name)}</div>
              <dl>
                <dt>Diplôme</dt><dd>${esc(s.diploma)}</dd>
                <dt>Niveau d'entrée</dt><dd>${esc(s.level)}</dd>
                <dt>Inscriptions 2026</dt><dd>${esc(s.reg)}</dd>
                <dt>Écrits / dossier</dt><dd>${esc(s.written)}</dd>
                <dt>Oraux 2026</dt><dd>${esc(s.oral)}</dd>
                <dt>Frais de concours</dt><dd>${esc(s.fee)}</dd>
              </dl>
              ${s.note ? `<p class="p-snote">💡 ${rich(s.note)}</p>` : ''}
            </div>
          </details>`).join('')}</div>
        ${srcLinks(PREPA.schoolsSources)}`;
    }
    if (tab === 'methode') {
      html += PREPA.guides.filter(g => !['oral', 'planning'].includes(g.id)).map(g => guideCard(g)).join('');
    }
    if (tab === 'oral') {
      html += `<button class="cg-quick" data-start="oral" style="background:linear-gradient(120deg,#E63946,#F4A261);box-shadow:0 5px 0 #B92B37">
          <span class="cg-quick-ico">🎤</span><span><b>Lancer le simulateur d'oral</b><br><small>5 questions de jury au hasard, une proposition de réponse et une auto-évaluation</small></span><span class="cg-quick-go">▶</span></button>
        ${guideCard(PREPA.guides.find(g => g.id === 'oral'), true)}
        <h2 class="section-title" style="font-size:22px">Les questions qui reviennent</h2>
        <div class="list">${PREPA.oral.map(o => `
          <details class="p-q"><summary>${esc(o.q)}</summary><div class="p-qbody"><p>${rich(o.tip)}</p><ul>${o.keys.map(k => `<li>${esc(k)}</li>`).join('')}</ul></div></details>`).join('')}</div>`;
    }
    if (tab === 'metier') {
      html += `<p class="section-sub" style="margin-top:18px">Des chiffres récents pour argumenter à l'oral et à l'écrit, chacun avec sa source.</p>
        <div class="p-metier">${PREPA.metier.map(m => `
          <div class="card p-mcard"><div class="p-mico">${m.icon}</div><div><h4>${esc(m.title)}</h4><p>${rich(m.text)}</p>
          <div class="p-src"><a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.source)} ↗</a></div></div></div>`).join('')}</div>`;
    }
    if (tab === 'conseils') {
      html += `<div class="banner">🔎 <span>${rich(PREPA.voicesNote)}</span></div>
        <div class="list">${PREPA.voices.map(v => `
          <div class="card p-voice"><div class="p-vwho">${esc(v.who)}</div><div class="p-vrole">${esc(v.role)}</div>
          <ul>${v.points.map(p => `<li>${rich(p)}</li>`).join('')}</ul>
          <div class="p-src"><a href="${esc(v.url)}" target="_blank" rel="noopener">Lire la source ↗</a></div></div>`).join('')}</div>`;
    }
    if (tab === 'quiz') {
      html += `<p class="section-sub" style="margin-top:18px">Teste tes connaissances sur les écoles, le métier et la méthode. Les leçons se débloquent dans l'ordre.</p>${unitsPath(PREPA_UNITS)}`;
    }
    return html;
  }

  function guideCard(g, open) {
    if (!g) return '';
    return `<details class="card p-guide" ${open ? 'open' : ''}><summary><span class="p-gico">${g.icon}</span>${esc(g.title)}</summary>
      <ul>${g.points.map(p => `<li>${rich(p)}</li>`).join('')}</ul>${srcLinks(g.sources)}</details>`;
  }


  // =========================================================
  //   ACTU : le fil des 24 dernières heures, la plus récente en haut
  // =========================================================
  const EDITION_AT = '07:00';   // les infos du matin sont publiées vers 7 h ; les autres portent l'heure de leur mise à jour
  const storyAt = (day, i) => storyAddedAt(day, i) || EDITION_AT;
  const storyTs = (day, i) => { const [h, m] = storyAt(day, i).split(':').map(Number); const d = parseYmd(day.date); d.setHours(h, m, 0, 0); return d.getTime(); };
  const sKey = (date, i) => `${date}:${i}`;
  const isRead = (date, i) => !!((S.read || {})[sKey(date, i)]) || !!seenStore().s[sKey(date, i)];
  function markRead(date, i) {
    S.read = S.read || {};
    if (S.read[sKey(date, i)]) return;
    S.read[sKey(date, i)] = Date.now();
    const lim = Date.now() - 10 * 864e5; Object.keys(S.read).forEach(k => { if (S.read[k] < lim) delete S.read[k]; });
    save();
  }
  const agoTs = ts => { const m = Math.round((Date.now() - ts) / 60000); return m < 2 ? 'à l\'instant' : m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : 'hier'; };
  // les infos publiées depuis moins de 24 h, de la plus récente à la plus ancienne ; au-delà, elles sortent de cette page (archives, recherche)
  function timeline(hours = 24) {
    const out = [];
    Object.values(DAYS).forEach(day => day.stories.forEach((s, i) => { const ts = storyTs(day, i); if (Date.now() - ts <= hours * 36e5 && ts - Date.now() < 6 * 36e5) out.push({ day, s, i, ts }); }));
    return out.sort((a, b) => b.ts - a.ts || a.day.date.localeCompare(b.day.date) || a.i - b.i);
  }
  // « nouveau » tant que l'info n'est pas lue ; ensuite, son heure de mise à jour
  const readBadge = (day, i) => isRead(day.date, i)
    ? `<span class="upd-time">🕒 mis à jour ${esc(fmtHour(storyAt(day, i)))}</span>`
    : `<span class="new-badge">NOUVEAU · ${esc(fmtHour(storyAt(day, i)))}</span>`;

  // Estimation personnelle, info par info : « à combien je pense avoir retenu cette info »
  function retainBlock(date, i) {
    const v = (S.retain || {})[sKey(date, i)];
    return `<label class="retain"><span class="retain-l">Je pense avoir retenu <b data-retain-val>${v == null ? '— %' : v + ' %'}</b></span>
      <input type="range" min="0" max="100" step="5" value="${v == null ? 50 : v}" class="${v == null ? 'unset' : ''}" data-retain="${sKey(date, i)}" aria-label="Part de cette info que je pense avoir retenue">
      <span class="retain-hint">${v == null ? 'Glisse pour estimer' : ''}</span></label>`;
  }
  document.addEventListener('input', e => {
    const r = e.target.closest && e.target.closest('[data-retain]'); if (!r) return;
    S.retain = S.retain || {}; S.retain[r.dataset.retain] = +r.value;
    r.classList.remove('unset');
    const lab = r.parentElement.querySelector('[data-retain-val]'); if (lab) lab.textContent = r.value + ' %';
    const hint = r.parentElement.querySelector('.retain-hint'); if (hint) hint.textContent = '';
    const chip = document.querySelector(`.toc-chip[data-sk="${r.dataset.retain}"] .toc-pct`); if (chip) chip.textContent = r.value + ' %';
    refreshGaps(r.closest('.s-card'));
    clearTimeout(r._t); r._t = setTimeout(save, 400);
  });
  // écart entre ce que tu pensais retenir et ce que les quiz mesurent vraiment
  function gapMsg(est, real) {
    const d = est - real;
    return d >= 15 ? `Tu te surestimes de ${d} points` : d <= -15 ? `Tu te sous-estimes de ${-d} points` : 'Estimation juste ✓';
  }
  function refreshGaps(scope) {
    $$('.real-gap[data-real]', scope || document).forEach(g => {
      const card = g.closest('.s-card'), key = card && card.dataset.s, est = (S.retain || {})[key];
      g.textContent = est == null ? 'Place ton estimation pour comparer' : gapMsg(est, +g.dataset.real);
      g.classList.toggle('off', est != null && Math.abs(est - +g.dataset.real) >= 15);
    });
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-story-toggle]'); if (!t) return;
    const card = t.closest('.s-card'), open = card.classList.toggle('open');
    t.textContent = open ? 'Réduire ↑' : 'Lire la suite ↓';
    if (open) {
      const [date, i] = card.dataset.s.split(':'); markRead(date, +i);
      card.classList.add('read');
      const b = $('.new-badge', card); if (b) { const h = b.textContent.replace('NOUVEAU · ', ''); b.outerHTML = `<span class="upd-time">🕒 mis à jour ${esc(h)}</span>`; }
      const chip = document.querySelector(`.toc-chip[data-sk="${card.dataset.s}"]`); if (chip) chip.classList.add('read');
    }
  });

  // Coups de cœur : une pastille sur chaque info ; même liste que le bouton du fil vidéo (S.saved), affichée dans les archives
  const favBtn = (date, i) => { const on = S.saved.some(x => x.key === `${date}:${i}`); return `<button class="s-fav ${on ? 'on' : ''}" data-fav="${esc(date)}:${i}" aria-pressed="${on}" aria-label="${on ? 'Retirer de mes coups de cœur' : 'Ajouter à mes coups de cœur'}" title="Coup de cœur">${on ? '❤️' : '🤍'}</button>`; };
  function toggleFav(date, i) {
    const d = DAYS[date], s = d && d.stories[i]; if (!s) return false;
    const key = `${date}:${i}`, at = S.saved.findIndex(x => x.key === key);
    if (at >= 0) S.saved.splice(at, 1);
    else { const l = storySources(s); S.saved.push({ key, date, title: s.title, tag: s.tag, source: l.map(x => x.name).join(', '), link: (l.find(x => x.url) || {}).url || '' }); }
    save(); return at < 0;
  }
  function storyCard(day, s, i) {
    const date = day.date, col = esc(s.color || (day.tagColors || {})[s.tag] || '#E63946'), rd = isRead(date, i);
    return `<article class="story s-card ${rd ? 'read' : ''}" id="s-${date}-${i}" data-s="${sKey(date, i)}" style="--tag:${col}">
      <header class="s-head"><span class="tag">${esc(s.tag)}</span>${readBadge(day, i)}<span class="s-ago">${esc(agoTs(storyTs(day, i)))}</span>${favBtn(date, i)}</header>
      ${storyImage(date, i)}
      <h3><a class="s-link" href="#/day/${esc(date)}/story-${i}">${esc(s.title)}</a></h3>
      <div class="s-body"><p class="s-text">${linkTerms(rich(s.text))}</p>
        <div class="s-more">${s.why ? `<div class="why"><b>💡 Bon à savoir :</b> ${linkTerms(rich(s.why))}</div>` : ''}${sourcesBlock(s, date, i)}<p class="report-row">${reportLink(s.title, `Édition du ${date}, info n° ${i + 1} : « ${s.title} »`)}</p></div></div>
      <div class="s-actions"><button class="s-toggle" data-story-toggle>Lire la suite ↓</button><button class="s-quick" data-start="story:${esc(date)}:${i}">🧠 Me tester</button></div>
      <div class="s-self">${retainBlock(date, i)}
      ${EXT.storyBar ? EXT.storyBar(date, i) : ''}</div>
    </article>`;
  }
  // Sommaire rangé par rubrique (Politique, Monde, Économie…) : replié par défaut pour ne pas encombrer l'écran,
  // la ligne de résumé montre déjà les rubriques et leur nombre d'infos
  const tocChip = ({ day, s, i }) => {
    const v = (S.retain || {})[sKey(day.date, i)];
    return `<button class="toc-chip ${isRead(day.date, i) ? 'read' : ''} ${S.saved.some(x => x.key === sKey(day.date, i)) ? 'fav' : ''}" data-scroll="s-${day.date}-${i}" data-sk="${sKey(day.date, i)}" style="--tag:${esc(s.color || (day.tagColors || {})[s.tag] || '#E63946')}"><i></i><span>${esc(s.title.length > 46 ? s.title.slice(0, 44) + '…' : s.title)}</span><b class="toc-pct">${v == null ? '' : v + ' %'}</b>${EXT.storyBar ? EXT.storyBar(day.date, i, true) : ''}</button>`;
  };
  const tocChips = items => {
    const groups = new Map();
    // rubriques dans un ordre fixe (Politique, Europe, Monde, Économie…), pas dans l'ordre d'arrivée des infos
    [...items].sort((a, b) => (RUBRIQUES.indexOf(a.s.tag) + 1 || 99) - (RUBRIQUES.indexOf(b.s.tag) + 1 || 99)).forEach(it => { const t = it.s.tag || 'Autres'; if (!groups.has(t)) groups.set(t, []); groups.get(t).push(it); });
    const color = it => it.s.color || (it.day.tagColors || {})[it.s.tag] || '#E63946';
    return `<nav class="toc" id="toc" aria-label="Sommaire par rubrique"><details class="toc-box">
      <summary><span class="toc-h">📑 Sommaire</span>${[...groups].map(([t, l]) => `<span class="toc-tag" style="--tag:${esc(color(l[0]))}">${TAG_ICON[t] || '📌'} ${esc(t)} <b>${l.length}</b></span>`).join('')}</summary>
      ${[...groups].map(([t, l]) => `<div class="toc-group" style="--tag:${esc(color(l[0]))}"><div class="toc-gh">${TAG_ICON[t] || '📌'} ${esc(t)}</div><div class="toc-list">${l.map(tocChip).join('')}</div></div>`).join('')}
    </details></nav>`;
  };

  const DOSSIERS_LINK = '<a class="card dossier-card" href="#/dossiers"><b>🗂️ Les dossiers</b><small>Chaque sujet avec sa frise chronologique, pour comprendre et préparer l\'oral</small></a>';
  async function viewDay(date, only) {
    // sans date : le fil des 24 dernières heures ; avec une date : l'édition complète de ce jour (archives)
    if (!date) {
      const tl = timeline(24), cur = CURRENT && DAYS[CURRENT];
      if (!tl.length) {
        if (!CURRENT) return `<div class="empty"><div class="big">🗞️</div><h2>Aucune info pour l'instant</h2><p class="muted">La première édition apparaîtra après la mise à jour quotidienne.</p></div>`;
        return viewDay(CURRENT);
      }
      const unread = tl.filter(x => !isRead(x.day.date, x.i)).length;
      return searchBar() + `<div class="kicker">Actu</div><h1 class="act-title">Les dernières 24 heures</h1>
        <p class="muted act-sub">${tl.length} info${tl.length > 1 ? 's' : ''}${unread ? ` · <b>${unread} à lire</b>` : ' · tout est lu'} · la plus récente en haut · <a href="#archives" data-scroll="archives">archives</a></p>
        ${DOSSIERS_LINK}
        ${tocChips(tl)}
        ${EXT.actu.map(f => { try { return f() || ''; } catch (e) { return ''; } }).join('')}
        <div class="stories">${tl.map(({ day, s, i }) => storyCard(day, s, i)).join('')}</div>
        ${cur ? `<h2 class="section-title" id="teste-toi">Teste-toi</h2>${lessonCards(cur.date, cur)}${trainGrid(["mem", "rappel", "quick"])}` : ''}
        ${cur && cur.word ? wordCard(cur.word) : ''}
        <section id="archives" class="actu-archives">${viewArchive()}</section>`;
    }
    const day = await getDay(date);
    if (!day) return `<div class="empty"><div class="big">🕳️</div><h2>Édition introuvable</h2><p class="muted">Pas d'édition pour le ${esc(date)}.</p><p style="margin-top:16px"><a class="btn ghost" href="#/archive">Voir les archives</a></p></div>`;
    // lien vers UNE info (recherche, accueil, chronologie…) : elle seule, déjà dépliée
    const one = /^story-\d+$/.test(only || '') ? +only.slice(6) : -1;
    if (day.stories[one]) {
      const f = await friseBlock(date, one);
      return (f.top || searchBar()) + `<div class="kicker">Édition du ${esc(frDate(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}</div>
      <div class="stories solo">${storyCard(day, day.stories[one], one)}</div>${f.bottom}
      <p class="act-sub"><a class="btn small ghost" href="#/day/${esc(date)}">Voir toutes les infos de ce jour</a></p>`;
    }
    const items = day.stories.map((s, i) => ({ day, s, i, ts: storyTs(day, i) })).sort((a, b) => b.ts - a.ts || a.i - b.i);
    return searchBar() + `<div class="kicker">Édition du ${esc(frDate(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}</div>
      <h1 class="act-title">${esc(day.title)}</h1>
      ${day.intro ? `<p class="lede">${linkTerms(rich(day.intro))}</p>` : ''}
      <p class="act-sub"><a class="btn small ghost" href="#/day">← Dernières 24 heures</a></p>
      ${tocChips(items)}
      <div class="stories">${items.map(({ s, i }) => storyCard(day, s, i)).join('')}</div>
      ${day.memo && day.memo.length ? `<div class="card memo"><div class="kicker">À retenir</div><ul>${day.memo.map(m => `<li>${linkTerms(rich(m))}</li>`).join('')}</ul></div>` : ''}
      <h2 class="section-title" id="teste-toi">Teste-toi</h2>${lessonCards(date, day)}${trainGrid(["mem", "rappel", "quick"])}
      ${wordCard(day.word)}
      <section id="archives" class="actu-archives">${viewArchive()}</section>`;
  }

  function viewReview() {
    const n = S.review.length;
    if (!n) return `<div class="empty"><div class="big">🧹</div><h2>Rien à revoir</h2><p class="muted">Chaque question ratée atterrit ici. Tu la réussis en révision, elle disparaît.</p><p style="margin-top:18px"><a class="btn primary" href="#/home">Retour au parcours</a></p></div>`;
    return `<div class="kicker" style="color:var(--blue)">Révisions</div>
      <h1 style="font-size:34px;margin:8px 0 6px">${n} question${n > 1 ? 's' : ''} à revoir</h1>
      <p class="muted">Les séries de révision tirent jusqu'à 10 questions au hasard. Une bonne réponse retire la question de la pile.</p>
      <p style="margin:18px 0 24px"><button class="btn blue" data-start="review">🔁 Lancer une révision</button></p>
      <div class="list">${S.review.slice().reverse().map(r => `
        <div class="card" style="padding:14px 16px"><div class="muted" style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.08em">${esc(r.from || '')}</div><div style="font-weight:600;margin-top:4px">${rich(r.ex.q)}</div></div>`).join('')}
      </div>`;
  }

  function viewArchive() {
    if (!INDEX.length) return `<div class="empty"><div class="big">🗂️</div><h2>Archives vides</h2><p class="muted">Les éditions s'accumuleront ici, jour après jour.</p></div>`;
    const saved = S.saved.slice().reverse();
    return `${saved.length ? `<div class="kicker">❤️ Mes coups de cœur</div><h1 style="font-size:28px;margin:8px 0 14px">Les infos que tu as gardées</h1>
      <div class="list" style="margin-bottom:34px">${saved.map(s => `
        <div class="card" style="padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
          <div style="flex:1;min-width:0"><div class="muted" style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.08em">${esc(s.tag)} · ${esc(frDate(s.date, { day: 'numeric', month: 'short' }))} · ${esc(s.source)}</div>
          <div style="font-weight:700;margin-top:4px">${esc(s.title)}</div>
          <div style="margin-top:6px;font-size:14px"><a href="#/day/${esc(s.date)}">Voir l'édition</a>${s.link ? ` · <a href="${esc(s.link)}" target="_blank" rel="noopener">Article ↗</a>` : ''}</div></div>
          <button class="icon-btn" data-unsave="${esc(s.key)}" aria-label="Retirer">✕</button>
        </div>`).join('')}</div>` : ''}
      <div class="kicker">Archives</div><h1 style="font-size:34px;margin:8px 0 20px">Toutes les éditions</h1>
      <div class="list">${INDEX.map(({ date, title, lessons }) => {
        const n = lessons || 3; let done = 0;
        for (let i = 0; i < n; i++) if (lessonState(`day:${date}:${i}`)) done++;
        return `<a class="lcard ${done >= n ? 'done' : ''}" href="#/day/${date}" style="text-decoration:none">
          <span class="lc-ico">${done >= n ? '✅' : '📰'}</span>
          <span><span class="lc-title">${esc(frDate(date, { weekday: 'long', day: 'numeric', month: 'long' }))}</span><br><span class="lc-sub">${esc(title || '')}</span></span>
          <span class="lc-end">${done}/${n}</span></a>`;
      }).join('')}</div>`;
  }

  function viewProfile() {
    const acc = S.stats.answered ? Math.round(S.stats.correct / S.stats.answered * 100) : 0;
    const lv = level();
    const week = [...Array(7)].map((_, i) => addDays(TODAY, i - 6));
    const max = Math.max(S.settings.goal, ...week.map(d => S.daily[d] || 0));
    return `<div class="kicker">Profil</div>
      <h1 style="font-size:34px;margin:8px 0 4px">${esc(S.settings.name || 'Futur·e journaliste')}</h1>
      <p class="muted">${esc(lv.name)} · niveau ${lv.n} · ${S.xp} XP</p>
      <p style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn small ghost" href="#/archive">❤️ Mes coups de cœur${S.saved.length ? ` (${S.saved.length})` : ''}</a><a class="btn small ghost" href="#/learn/prepa">🎯 Ma prépa</a></p>
      ${EXT.account ? EXT.account() : ''}

      <div class="grid2" style="margin-top:20px">
        <div class="card"><div class="big-num">🔥 ${streakNow()}</div><div class="muted" style="font-size:13px">jours d'affilée (record : ${S.best})</div></div>
        <div class="card"><div class="big-num">${acc}%</div><div class="muted" style="font-size:13px">de bonnes réponses</div></div>
        <div class="card"><div class="big-num">${S.stats.lessons}</div><div class="muted" style="font-size:13px">leçons terminées</div></div>
        <div class="card"><div class="big-num">${S.stats.answered}</div><div class="muted" style="font-size:13px">questions répondues</div></div>
      </div>

      <div class="card" style="margin-top:12px"><h4>Mes XP de la semaine</h4>
        <div class="week">${week.map(d => { const v = S.daily[d] || 0; return `<div class="col"><div class="b ${v >= S.settings.goal ? 'hit' : ''}" style="height:${Math.round(v / max * 90)}%" title="${v} XP"></div><div class="d">${esc(frDate(d, { weekday: 'short' }).slice(0, 3))}</div></div>`; }).join('')}</div>
      </div>

      ${EXT.profileTop.map(f => { try { return f() || ''; } catch (e) { return ''; } }).join('')}

      <h2 class="section-title" style="font-size:22px">Réglages</h2>
      <div class="card">
        <div class="form-row"><label for="f-name">Prénom</label><input id="f-name" value="${esc(S.settings.name)}" placeholder="Ton prénom" maxlength="40"></div>
        <div class="form-row"><label for="f-exam">Date de ton concours</label><input id="f-exam" type="date" value="${esc(S.settings.exam)}"></div>
        <div class="form-row"><label for="f-goal">Objectif quotidien</label>
          <select id="f-goal">${[[30, 'Tranquille · 30 XP'], [50, 'Régulier · 50 XP'], [100, 'Sérieux · 100 XP'], [150, 'Intense · 150 XP']].map(([v, l]) => `<option value="${v}" ${S.settings.goal === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="form-row"><label for="f-theme">Thème</label>
          <select id="f-theme">${[['auto', 'Automatique'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) => `<option value="${v}" ${S.settings.theme === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <label class="toggle"><span style="font-weight:700;font-size:14px">Effets sonores</span><input id="f-sound" type="checkbox" ${S.settings.sound ? 'checked' : ''}></label>
        <label class="toggle" style="margin-top:14px"><span><span style="font-weight:700;font-size:14px">🌱 Mode éco</span><br><small class="muted">Les vidéos du fil ne se lancent pas toutes seules : tu touches ▶ pour les voir. Beaucoup moins de données et de batterie. Activé d'office si ton téléphone est en économie de données.</small></span><input id="f-eco" type="checkbox" ${ecoMode() ? 'checked' : ''}></label>
        ${GOATCOUNTER ? `<label class="toggle" style="margin-top:14px"><span><span style="font-weight:700;font-size:14px">📊 Statistiques anonymes</span><br><small class="muted">Compte seulement les visites et les leçons terminées, sans cookie ni donnée personnelle. Tu peux les couper à tout moment.</small></span><input id="f-stats" type="checkbox" ${S.settings.stats !== false ? 'checked' : ''}></label>` : ''}
        <label class="toggle" style="margin-top:14px"><span><span style="font-weight:700;font-size:14px">⌨️ Mode réponse libre</span><br><small class="muted">Tu tapes la réponse au lieu de choisir parmi des propositions. Aussi activable pendant un quiz (bouton en haut).</small></span><input id="f-free" type="checkbox" ${S.settings.freeText ? 'checked' : ''}></label>
      </div>

      ${EXT.profile.map(([v]) => { try { return v(); } catch (e) { return ''; } }).join('')}

      <h2 class="section-title" style="font-size:22px">Ma progression</h2>
      <div class="card">
        <p class="muted" style="font-size:14px;margin-bottom:14px">La progression est enregistrée dans ce navigateur. Exporte-la pour la transférer sur un autre appareil.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn small ghost" id="b-export">⬇ Exporter</button>
          <label class="btn small ghost" for="b-import">⬆ Importer</label><input id="b-import" type="file" accept="application/json" hidden>
          <button class="btn small danger" id="b-reset">Réinitialiser</button>
        </div>
      </div>`;
  }
  function bindProfile() {
    const upd = () => { save(); renderChrome(); };
    $('#f-name').oninput = e => { S.settings.name = e.target.value.slice(0, 40); upd(); };
    $('#f-exam').onchange = e => { S.settings.exam = e.target.value; upd(); };
    $('#f-goal').onchange = e => { S.settings.goal = +e.target.value; upd(); };
    $('#f-theme').onchange = e => { S.settings.theme = e.target.value; applyTheme(); upd(); };
    $('#f-sound').onchange = e => { S.settings.sound = e.target.checked; upd(); };
    $('#f-free').onchange = e => { S.settings.freeText = e.target.checked; upd(); };
    $('#f-eco').onchange = e => { S.settings.eco = e.target.checked; upd(); };
    if ($('#f-stats')) $('#f-stats').onchange = e => { S.settings.stats = e.target.checked; upd(); if (e.target.checked) initStats(); };
    $('#b-export').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
      a.download = `scoop-progression-${TODAY}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    $('#b-import').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { const o = JSON.parse(t); if (typeof o.xp !== 'number') throw new Error(); S = merge(clone(DEFAULT), o); save(); window.dispatchEvent(new Event('scoop:import')); applyTheme(); route(); })
        .catch(() => alert("Ce fichier n'est pas une sauvegarde Scoop valide."));
    };
    $('#b-reset').onclick = () => { if (confirm('Effacer toute ta progression ? Cette action est définitive.')) { window.dispatchEvent(new Event('scoop:reset')); S = clone(DEFAULT); save(); applyTheme(); route(); } };
  }

  // ---------- Routeur ----------
  async function route() {
    // ancre dans la page (#archives…) : ce n'est pas une page, on ne bouge pas (sauf au tout premier affichage)
    if (location.hash && !location.hash.startsWith('#/') && $('#view') && $('#view').innerHTML.trim()) return;
    const parts = (location.hash || '#/home').slice(2).split('/');
    let view = parts[0] || 'home', arg = parts[1], arg2 = parts[2];
    // anciens liens (avant la navigation à 5 onglets) → onglet « Apprendre »
    if (view === 'culture') { view = 'learn'; arg = 'culture'; }
    else if (view === 'prepa') { view = 'learn'; arg2 = arg; arg = 'prepa'; }
    else if (view === 'review') { view = 'learn'; arg = 'revoir'; }
    if (view === 'learn' && !arg) arg = 'entrainement';   // « S'entraîner » ouvre toujours le hub des entraînements
    if (view !== 'feed' && F) closeFeed();
    // leçon ouverte (#/lesson/<clé>) : après une actualisation, on remet la page d'origine dessous et on rouvre la leçon
    if (view === 'lesson') {
      if (L) return;
      let back = '#/home'; try { back = sessionStorage.getItem('scoop.lessonBack') || back; } catch (e) { /* ignore */ }
      const key = decodeURIComponent(arg || '');
      try { history.replaceState(null, '', /^#\/lesson\//.test(back) ? '#/home' : back); } catch (e) { /* ignore */ }
      await route();
      if (key && lessonFromKey(key)) startLesson(key);
      return;
    }
    const navKey = view === 'archive' || view === 'dossiers' ? 'day' : view;
    $$('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.nav === navKey));
    if (view === 'feed') {
      // le fil s'ouvre par-dessus l'accueil ; le bouton « retour » du téléphone le referme
      if (!$('#view').innerHTML.trim() || !$('.hero, .unit', $('#view'))) { $('#view').innerHTML = viewHome(); window.__scoopReady = true; }
      await openFeed(arg, false, arg2);
      return;
    }
    renderChrome();
    const el = $('#view');
    let html;
    switch (view) {
      case 'day': html = await viewDay(arg, arg2); break;
      case 'learn': html = viewLearn(arg, arg2); break;
      case 'archive': html = viewArchive(); break;
      case 'dossiers': html = await viewDossiers(); break;
      case 'profile': html = viewProfile(); break;
      default: html = EXT.routes[view] ? await EXT.routes[view](arg, arg2) : viewHome();
    }
    el.innerHTML = (view === 'home' || view === 'profile' ? '<div data-install-slot></div>' : '') + html + CREDIT;
    refreshGaps(el);
    window.__scoopReady = true;
    refreshInstall();
    if (view === 'profile') { bindProfile(); EXT.profile.forEach(([, b]) => { try { b(); } catch (e) { /* module */ } }); }
    const solo = $('.stories.solo [data-story-toggle]', el);
    if (solo) solo.click();   // dépliée et comptée comme lue
    bindFrise(el);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('submit', e => {   // barre de recherche du haut
    const f = e.target.closest && e.target.closest('[data-search]'); if (!f) return;
    e.preventDefault(); const q = f.q.value.trim(); if (q) location.hash = '#/search/' + encodeURIComponent(q);
  });

  // ---------- Fiche d'unité ----------
  function openGuide(id) {
    const u = findUnit(id); if (!u) return;
    $('#modal-inner').innerHTML = `
      <div class="modal-head"><div class="kicker" style="color:${esc(u.color)}">Fiche de révision</div><button class="icon-btn" data-close aria-label="Fermer">✕</button></div>
      <h2>${esc(u.icon)} ${esc(u.title)}</h2>
      <ul>${(u.guide || []).map(g => `<li>${rich(g)}</li>`).join('')}</ul>
      <button class="btn primary block" data-close>Compris</button>`;
    const m = $('#modal');
    if (typeof m.showModal === 'function') m.showModal(); else m.setAttribute('open', ''); // vieux navigateurs
  }

  // ---------- Délégation des clics ----------
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-start]');
    if (s && !s.disabled) { e.preventDefault(); startLesson(s.dataset.start); return; }
    const g = e.target.closest('[data-guide]');
    if (g) { openGuide(g.dataset.guide); return; }
    const fv = e.target.closest('[data-fav]');
    if (fv) { e.preventDefault(); const [d, k] = [fv.dataset.fav.slice(0, 10), +fv.dataset.fav.slice(11)]; const on = toggleFav(d, k); fv.classList.toggle('on', on); fv.setAttribute('aria-pressed', on); fv.textContent = on ? '❤️' : '🤍'; fv.classList.remove('pop'); void fv.offsetWidth; fv.classList.add('pop'); if (on) sfx.tick(); const chip = document.querySelector(`.toc-chip[data-sk="${fv.dataset.fav}"]`); if (chip) chip.classList.toggle('fav', on); return; }
    const sc = e.target.closest('[data-scroll]');
    // défilement dans la page : on bloque le lien « #archives », qui changeait l'adresse et renvoyait à l'accueil
    if (sc) { e.preventDefault(); const t = document.getElementById(sc.dataset.scroll); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const pc = e.target.closest('[data-pcheck]');
    if (pc) {
      S.prepa = S.prepa || {}; S.prepa.checks = S.prepa.checks || {};
      S.prepa.checks[pc.dataset.pcheck] = pc.checked; save();
      pc.closest('.p-check').classList.toggle('done', pc.checked);
      if (pc.checked) sfx.pair();
      const n = PREPA.checklist.filter(c => S.prepa.checks[c.id]).length, prog = $('.p-progress');
      if (prog) { $('b', prog).textContent = `${n}/${PREPA.checklist.length}`; $('i', prog).style.width = `${Math.round(n / PREPA.checklist.length * 100)}%`; }
      return;
    }
    const u = e.target.closest('[data-unsave]');
    if (u) { S.saved = S.saved.filter(x => x.key !== u.dataset.unsave); save(); route(); return; }
    if (e.target.closest('[data-close]') || e.target === $('#modal')) { const m = $('#modal'); if (typeof m.close === 'function') m.close(); else m.removeAttribute('open'); }
  });

  // =========================================================
  //   MOTEUR DE LEÇON
  // =========================================================
  let L = null;
  const PRAISE = ['Excellent !', 'Bien vu !', 'Parfait !', 'Scoop !', 'Exact !', 'Bravo !', 'Info vérifiée !', 'Impeccable !'];

  function startLesson(key) {
    const cfg = lessonFromKey(key);
    if (!cfg) return;
    let items = cfg.exercises.map((ex, i) => ({ ex, id: cfg.ids ? cfg.ids[i] : `${key}:${i}`, retry: false, ctx: cfg.ctx ? cfg.ctx[i] : null }));
    // un test se rouvre toujours ; hors leçon du jour (rangée info par info), les questions aux formulations encore jamais vues passent en premier
    if (cfg.mode !== 'day') items = [...items.filter(x => !usedUp(x.ex, x.id)), ...items.filter(x => usedUp(x.ex, x.id))];
    L = { cfg, queue: items, pos: 0, total: items.length, resolved: 0, firstOk: 0, xp: 0, combo: 0, maxCombo: 0, t0: Date.now(), state: 'answer', check: null };
    // l'adresse dit quelle leçon est ouverte : une actualisation (ou le « tirer pour rafraîchir » du téléphone)
    // rouvre cette leçon au lieu de renvoyer à l'accueil ; la page d'où l'on vient est gardée pour la fermeture
    const here = location.hash || '#/home';
    if (!/^#\/lesson\//.test(here)) { try { sessionStorage.setItem('scoop.lessonBack', here); } catch (e) { /* ignore */ } }
    try { history.replaceState(null, '', '#/lesson/' + encodeURIComponent(key)); } catch (e) { /* ignore */ }
    document.body.classList.add('in-lesson');
    $('#lesson').hidden = false;
    track('/event/debut/' + String(key).split(':')[0], 'Leçon ouverte : ' + String(key).split(':')[0], true);   // quel type de leçon on ouvre (day, story, mem, rappel, review…)
    refreshModeToggle();
    // le bouton Texte/Choix n'a de sens que s'il y a des QCM dans la leçon
    $('#mode-toggle').hidden = !cfg.exercises.some(ex => ex.t === 'qcm');
    $('#lesson').style.setProperty('--u', cfg.color);
    if (document.activeElement) document.activeElement.blur();
    showEx();
  }

  function closeLesson(force) {
    if (!L) return;
    if (!force && L.state !== 'end' && L.resolved > 0 && !confirm('Quitter la leçon ? Les XP de cette leçon seront perdus.')) return;
    save();
    L = null;
    $('#lesson').hidden = true;
    document.body.classList.remove('in-lesson');
    if (/^#\/lesson\//.test(location.hash)) {
      let back = '#/home'; try { back = sessionStorage.getItem('scoop.lessonBack') || back; } catch (e) { /* ignore */ }
      try { history.replaceState(null, '', back); } catch (e) { /* ignore */ }
    }
    route();
  }

  function updateProgress() {
    const p = L.total ? L.resolved / L.total : 0;
    $('#progress-fill').style.width = `${Math.max(p * 100, 2)}%`;
    // compteur sur le nombre réel de questions ; une question ratée qui revient affiche « 2e chance »
    const qc = $('#qcount');
    if (qc) {
      const cur = L.queue[L.pos];
      qc.textContent = L.state === 'end' || !cur ? '' : cur.retry ? '2e chance' : `${L.queue.slice(0, L.pos + 1).filter(x => !x.retry).length}/${L.total}`;
    }
    const c = $('#combo');
    if (L.combo >= 3) { c.hidden = false; c.textContent = `🔥 ${L.combo} d'affilée`; c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; }
    else c.hidden = true;
  }

  function setBar(mode, title = '', sol = '', text = '', icon = '') {
    const bar = $('#checkbar');
    bar.className = 'checkbar ' + mode;
    $('#fb-title').textContent = title;
    $('#fb-sol').innerHTML = sol;
    $('#fb-text').innerHTML = text;
    $('#fb-icon').textContent = icon;
    const btn = $('#check');
    if (mode === 'idle') { btn.textContent = 'Valider'; btn.disabled = true; btn.className = 'btn primary'; }
    else if (mode === 'ok') { btn.textContent = 'Continuer'; btn.disabled = false; btn.className = 'btn green'; }
    else if (mode === 'ko') { btn.textContent = 'Continuer'; btn.disabled = false; btn.className = 'btn danger'; }
    else if (mode === 'info') { btn.textContent = 'Continuer'; btn.disabled = false; btn.className = 'btn green'; }
    else if (mode === 'end') { btn.textContent = 'Continuer'; btn.disabled = false; btn.className = 'btn primary'; }
    $('#override').hidden = true; L && (L.overrideCtx = null);
  }

  function showEx() {
    const it = L.queue[L.pos];
    updateProgress();
    // Conteneur neuf à chaque exercice : sinon les écouteurs de clic des exercices précédents
    // (association, remise en ordre) restent attachés et interceptent les clics du suivant.
    const old = $('#ex'), body = old.cloneNode(false);
    old.replaceWith(body);
    body.className = 'ex'; void body.offsetWidth; body.classList.add('anim');
    body.innerHTML = '';
    L.state = 'answer';
    setBar('idle');
    if (!it.v) it.v = variantize(it);   // reformulation / réponse rédigée selon le nombre de passages
    const render = RENDER[it.v.t];
    if (!render) { L.resolved++; next(); return; }
    // atelier d'écriture d'une leçon d'actu : on lui joint l'info visée, pour afficher son dossier (dépêche + articles)
    const shownV = it.v.t === 'write' && it.ctx && it.ctx.kind === 'write' && !it.v.story && !it.v.stories && itStory(it) ? { ...it.v, story: itStory(it) } : it.v;
    L.check = render(shownV, body, ready => { if (L && L.state === 'answer') $('#check').disabled = !ready; });
    if (it.ctx) {
      const c = it.ctx, col = (L.cfg.date && DAYS[L.cfg.date] && (DAYS[L.cfg.date].tagColors || {})[c.tag]) || 'var(--red)';
      const head = c.kind === 'story' ? `📰 Info${c.tag ? ' · ' + esc(c.tag) : ''}` : c.kind === 'write' ? '✍️ À toi d’écrire' : '🧩 Récap';
      const prev = L.queue[L.pos - 1], fresh = !prev || !prev.ctx || prev.ctx.label !== c.label;
      // la rubrique + le sujet (jamais le titre brut : « Reporters sans frontières demande à l'Arcom… » au-dessus de « Quelle ONG… ? » donnait la réponse)
      const label = c.kind === 'story' ? [c.pre, safeLabel(c.label, it.v, it.ex)].filter(Boolean).join(' · ') : c.label;
      body.insertAdjacentHTML('afterbegin', `<div class="ex-ctx ${fresh ? 'fresh' : ''}" style="--ctx:${esc(col)}"><small>${head}</small>${label ? `<span>${esc(label)}</span>` : ''}</div>`);
    }
    // la source primaire de l'info, dans chaque question d'actu (lien neutre : aucune réponse dans le libellé)
    const pst = itStory(it);
    if (pst) { const chip = $('.ex-ctx', body), ph = primaryAsk(pst, it.ctx.date, it.ctx.n); if (chip) chip.insertAdjacentHTML('afterend', ph); else body.insertAdjacentHTML('afterbegin', ph); }
    if (it.retry) body.insertAdjacentHTML('afterbegin', '<div class="retry-tag">↻ Deuxième chance</div>');
    $('.lesson-body').scrollTop = 0;
  }

  // ok, mode de la leçon, question, clé de la leçon (« day:… », « cgmix », « blanc:… »…) : les modules classent les résultats par compétence
  function answered(ok, src, it, key) { EXT.onAnswer.forEach(f => { try { f(ok, src, it, key); } catch (e) { /* module */ } }); if (ok) quest('ok'); }
  const linkTerms = (h, skip) => (EXT.gloss ? EXT.gloss(h, skip) : h);
  // « Signaler une erreur » : ouvre un ticket GitHub pré-rempli (page, édition, texte concerné ; aucune donnée personnelle)
  const reportLink = (sujet, detail) => {
    const clean = s => String(s).replace(/\*\*|\*/g, '');
    const url = 'https://github.com/scoopfr/scoopfr.github.io/issues/new?title=' + encodeURIComponent('Erreur signalée : ' + clean(sujet).slice(0, 90))
      + '&body=' + encodeURIComponent(clean(detail) + '\n\nPage : ' + location.href + '\n\nCe qui est faux ou imprécis (et la source qui le montre) :\n');
    return `<a class="report" href="${esc(url)}" target="_blank" rel="noopener">⚑ Signaler une erreur</a>`;
  };   // glossaire : les mots juridiques ou techniques deviennent cliquables
  // L'info qu'une question concerne (repérée par orderByStory ou le module mémoire), pour citer ses sources
  function itStory(it) {
    const c = it && it.ctx, d = c && c.date && DAYS[c.date];
    return d && c.n != null && c.n >= 0 ? d.stories[c.n] || null : null;
  }
  // Sources de la réponse : chaque rédaction qui a publié l'info, avec le lien vers son article
  function answerSources(s) {
    const list = s ? storySources(s) : [];
    if (!list.length) return '';
    return `<p class="ans-src">📎 Sources : ${list.map(x => x.url && /^https?:\/\//.test(x.url) ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)} ↗</a>` : esc(x.name)).join(' · ')}</p>`;
  }
  const answerRefs = it => { const s = itStory(it); return s ? primaryAfter(s, it.ctx.date, it.ctx.n) + answerSources(s) : ''; };
  function grade(it, ok, sol, free) {
    S.stats.answered++; answered(ok, L.cfg.mode, it, L.cfg.key);
    if (!it.retry || it.again) bumpSeen(it.ex);
    const shown = (it.v && it.v.t === 'vf') ? it.v : it.ex;   // un vrai/faux reformulé a sa propre réponse et sa propre explication
    const expl = shown.x ? linkTerms(rich(shown.x)) : '';
    if (ok) {
      S.stats.correct++;
      L.combo++; L.maxCombo = Math.max(L.maxCombo, L.combo);
      let g = it.retry ? 5 : 10;
      if (L.combo % 5 === 0) g += 5;
      L.xp += g;
      if (!it.retry) L.firstOk++;
      L.resolved++;
      if (L.cfg.mode === 'review') S.review = S.review.filter(r => r.id !== it.id);
      sfx.ok();
      setBar('ok', PRAISE[Math.floor(Math.random() * PRAISE.length)], '', expl, '✓');
    } else {
      L.combo = 0;
      if (!it.retry) {
        // 2e chance : pour l'actu, avec la formulation suivante (la plus ancienne si toutes ont servi, et alors à taper)
        L.queue.push(isNews(it.id) ? { ...it, retry: true, again: true, v: null } : { ...it, retry: true });
        if (!S.review.some(r => r.id === it.id)) S.review.push({ id: it.id, ex: it.ex, from: L.cfg.context, at: TODAY });
        if (S.review.length > 300) S.review.shift();
      } else L.resolved++;
      sfx.ko();
      setBar('ko', 'Pas tout à fait…', sol ? rich(sol) : '', expl, '✕');
      // réponse libre jugée fausse : tu peux la compter juste si c'était la bonne, mal formulée
      if (free) { L.overrideCtx = { it }; $('#override').hidden = false; }
    }
    $('#fb-text').insertAdjacentHTML('beforeend', answerRefs(it));
    const asked = (it.v && it.v.q) || it.ex.q;
    $('#fb-text').insertAdjacentHTML('beforeend', `<p class="report-row">${reportLink(asked, `Question de quiz (${(L.cfg && L.cfg.context) || 'entraînement'}) : ${asked}\n${solutionOf(shown)}`)}</p>`);
    L.state = 'feedback';
    $('#ex').classList.add('locked');
    updateProgress();
  }

  // « J'avais juste » : annule l'échec d'une réponse libre (2e chance retirée, sortie de « À revoir »)
  function overrideAnswer() {
    const c = L && L.overrideCtx; if (!c || L.state !== 'feedback') return;
    const it = c.it;
    if (!it.retry) {
      const qi = L.queue.findIndex((q, i) => i > L.pos && q.id === it.id && q.retry);
      if (qi > -1) L.queue.splice(qi, 1);
      L.firstOk++; L.resolved++;
    }
    S.review = S.review.filter(r => r.id !== it.id);
    S.stats.correct++;
    L.combo++; L.maxCombo = Math.max(L.maxCombo, L.combo);
    L.xp += it.retry ? 5 : 10;
    sfx.ok();
    setBar('ok', 'Compté juste 👍', '', (it.ex.x ? linkTerms(rich(it.ex.x)) : '') + answerRefs(it), '✓');
    L.state = 'feedback';
    updateProgress(); save();
  }

  // Bascule « réponse libre » ↔ « choix », à tout moment (s'applique tout de suite à la question en cours)
  function toggleFreeMode() {
    S.settings.freeText = !S.settings.freeText; save();
    refreshModeToggle();
    if (L && L.state === 'answer' && L.queue[L.pos] && L.queue[L.pos].ex.t === 'qcm') showEx();
  }
  function refreshModeToggle() {
    const b = $('#mode-toggle'); if (!b) return;
    const on = !!S.settings.freeText;
    b.setAttribute('aria-pressed', on);
    b.innerHTML = on ? '⌨️ <span>Texte</span>' : '☑️ <span>Choix</span>';
    b.title = on ? 'Mode réponse libre activé : touche pour revenir aux choix' : 'Mode choix : touche pour répondre en tapant';
  }

  function onCheck() {
    if (!L) return;
    if (L.state === 'answer') {
      const it = L.queue[L.pos];
      const r = L.check && L.check();
      if (!r) return;
      if (r.self) {
        L.state = 'self'; L.self = r;
        setBar('info', 'Compare avec la proposition', '', 'Coche honnêtement les critères respectés, puis continue.', '✍️');
        $('#fb-icon').style.background = 'var(--card)';
        return;
      }
      grade(it, r.ok, r.sol, r.free);
    } else if (L.state === 'self') {
      const n = L.self.count(), tot = L.self.total;
      S.stats.answered++;
      if (!L.queue[L.pos].retry || L.queue[L.pos].again) bumpSeen(L.queue[L.pos].ex);
      if (n >= Math.ceil(tot / 2)) { S.stats.correct++; L.firstOk++; }
      answered(n >= Math.ceil(tot / 2), L.cfg.mode, L.queue[L.pos], L.cfg.key);   // l'écriture compte aussi dans les résultats (tableau de bord)
      L.xp += 5 + n * 3;
      L.resolved++;
      sfx.ok();
      next();
    } else if (L.state === 'feedback') next();
    else if (L.state === 'end') closeLesson(true);
  }

  function onSkip() {
    if (!L || L.state !== 'answer') return;
    const it = L.queue[L.pos];
    const e = it.v || it.ex;
    if (e.t === 'write') { if (!it.retry || it.again) bumpSeen(it.ex); L.resolved++; next(); return; }
    grade(it, false, solutionOf(e.t === 'vf' ? e : it.ex));
    // révèle la solution visuellement pour les QCM
    if (e.t === 'qcm' || e.t === 'vf') {
      const a = e.t === 'vf' ? (e.a ? 0 : 1) : e.a;
      $$('.choice', $('#ex')).forEach(b => { if (+b.dataset.i === a) b.classList.add('right'); });
    }
  }

  function next() {
    L.pos++;
    if (L.pos >= L.queue.length) endLesson(); else showEx();
  }

  function endLesson() {
    const acc = L.total ? Math.round(L.firstOk / L.total * 100) : 100;
    const stars = acc >= 90 ? 3 : acc >= 70 ? 2 : 1;
    const cfg = L.cfg;
    let bonus = 10 + (cfg.bonus || 0);
    const prev = cfg.mode !== 'review' ? lessonState(cfg.key) : null;
    if (prev) bonus = 5; // rejouer rapporte moins
    L.xp += bonus;
    const before = level().n, goalBefore = todayXp() >= S.settings.goal;
    addXp(L.xp); markActive();
    S.stats.lessons++; quest('l');
    track('/event/lecon-terminee', 'Leçon terminée', true);
    track('/event/fin/' + String(L.cfg.key || '').split(':')[0], 'Leçon terminée : ' + String(L.cfg.key || '').split(':')[0], true);
    if (cfg.mode !== 'review') S.lessons[cfg.key] = { stars: Math.max(stars, prev ? prev.stars : 0), at: TODAY };
    save();
    const lvUp = level().n > before, goalNow = !goalBefore && todayXp() >= S.settings.goal;
    const secs = Math.round((Date.now() - L.t0) / 1000);
    L.state = 'end';
    $('#progress-fill').style.width = '100%';
    $('#combo').hidden = true;
    const extra = [
      lvUp ? `🎖️ Nouveau niveau : <b>${esc(level().name)}</b>` : '',
      goalNow ? '🎯 Objectif du jour atteint !' : '',
      cfg.bonus && !prev ? `📰 +${cfg.bonus} XP bonus « édition du jour »` : ''
    ].filter(Boolean);
    $('#ex').className = 'ex anim';
    $('#ex').innerHTML = `<div class="end">
      <div class="end-emoji">${stars === 3 ? '🏆' : stars === 2 ? '🗞️' : '💪'}</div>
      <h2>${stars === 3 ? 'Une perfection !' : stars === 2 ? 'Leçon bouclée !' : 'Leçon terminée'}</h2>
      <p class="muted">${esc(cfg.title)} · ${esc(cfg.context)}</p>
      <div class="end-stars">${'★'.repeat(stars)}<span class="off">${'★'.repeat(3 - stars)}</span></div>
      <div class="tiles">
        <div class="tile-stat" style="--c:#D9A20F"><div class="ts-h">XP gagnés</div><div class="ts-v">+${L.xp}</div></div>
        <div class="tile-stat" style="--c:#2BA84A"><div class="ts-h">Précision</div><div class="ts-v">${acc}%</div></div>
        <div class="tile-stat" style="--c:#3A86FF"><div class="ts-h">Temps</div><div class="ts-v">${Math.floor(secs / 60)}:${pad(secs % 60)}</div></div>
      </div>
      ${extra.length ? `<div class="card" style="margin-top:16px;text-align:left;display:grid;gap:6px">${extra.map(x => `<div>${x}</div>`).join('')}</div>` : ''}
      <p class="muted" style="margin-top:16px">🔥 Série : ${streakNow()} jour${streakNow() > 1 ? 's' : ''}</p>
    </div>`;
    setBar('end');
    sfx.end();
    if (stars >= 2) confetti();
  }

  $('#check').addEventListener('click', onCheck);
  $('#override').addEventListener('click', overrideAnswer);
  $('#mode-toggle').addEventListener('click', toggleFreeMode);
  $('#skip').addEventListener('click', onSkip);
  $('#lesson-close').addEventListener('click', () => closeLesson(false));
  document.addEventListener('keydown', e => {
    if (!L) return;
    const tag = e.target.tagName;
    if (e.key === 'Escape') { closeLesson(false); return; }
    if (e.key === 'Enter') {
      if (tag === 'TEXTAREA' && !(e.ctrlKey || e.metaKey) && L.state === 'answer') return;
      // un bouton focalisé DANS la leçon agit normalement ; ailleurs (page derrière), on ignore
      if (tag === 'BUTTON' && e.target.closest('#lesson') && e.target.id !== 'check') return;
      e.preventDefault();
      if (!$('#check').disabled) onCheck();
      return;
    }
    if (L.state === 'answer' && /^[1-9]$/.test(e.key) && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      const b = $$('.choice', $('#ex'))[+e.key - 1]; if (b) b.click();
    }
  });

  // ---------- Variété des questions ----------
  // Chaque question est comptée (S.qseen). 1re fois : formulation d'origine. Ensuite : reformulée (cadre de phrase, QCM → vrai/faux,
  // « exact/inexact »). À partir de 3 passages : plus de choix, il faut taper la réponse.
  const TEXT_AFTER = 3, WRITE_AFTER = 5;
  const qHash = ex => { const t = norm(ex.q || ''); let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return 'q' + (h >>> 0).toString(36); };
  const seenCount = ex => (S.qseen && S.qseen[qHash(ex)]) || 0;
  function bumpSeen(ex) {
    if (!ex || !ex.q) return;
    S.qseen = S.qseen || {};
    const k = qHash(ex), n = seenCount(ex) + 1; delete S.qseen[k]; S.qseen[k] = n;   // la plus récente passe en dernier
    const ks = Object.keys(S.qseen); if (ks.length > 2500) ks.slice(0, ks.length - 2500).forEach(x => delete S.qseen[x]);
  }
  const FRAMES = ['{q}'];   // la question telle qu'elle a été écrite et relue (plus de « Teste-toi : », « Rappel : »…)
  const VF_STYLES = [{ heading: 'Vrai ou faux ?', w: ['Vrai', 'Faux'], label: 'Vrai ou faux' }];
  const pickOne = a => a[Math.floor(Math.random() * a.length)];
  const framed = q => pickOne(FRAMES).replace('{q}', q);
  // À chaque réouverture, la formulation SUIVANTE (rotation, pas de hasard) : on répond parce qu'on a compris l'info,
  // pas parce qu'on reconnaît la phrase. Les variantes sont écrites et relues dans l'édition, jamais fabriquées par l'app :
  //   qcm / input : qv: ['autre formulation', …] (même réponse) ;
  //   vf          : vv: [{ q: 'autre affirmation', a: true|false, x: 'explication' }, …] (la réponse peut s'inverser).
  // Les choix des QCM sont mélangés à chaque fois ; la 2e chance garde la formulation de la 1re tentative (it.v recopié).
  // (Plus de conversion QCM → « Réponse proposée : X » ni de « Explique en une ou deux phrases » : elles donnaient des phrases absurdes.)
  const turn = (list, n) => list[n % list.length];
  // Questions d'actu (id « day:… ») : on parcourt TOUTES les formulations écrites avant d'en revoir une (test, Fil, 2e chance).
  // Un test se rouvre toujours : quand toutes ont servi, le cycle recommence par la plus ancienne, mais sans choix (réponse à taper).
  const wordings = ex => ex.t === 'vf' ? 1 + (ex.vv || []).length : (ex.t === 'qcm' || ex.t === 'input') ? 1 + (ex.qv || []).length : Infinity;
  const isNews = id => /^day:/.test(String(id || ''));
  const usedUp = (ex, id) => isNews(id) && seenCount(ex) >= wordings(ex);
  function flashOf(ex) {   // le Fil : la formulation suivante, toujours avec des choix
    const n = seenCount(ex);
    if (ex.t === 'vf') { const v = turn([{ q: ex.q, a: ex.a, x: ex.x }, ...(ex.vv || [])], n); return { ...ex, q: v.q, a: v.a, x: v.x || ex.x }; }
    return { ...ex, q: turn([ex.q, ...(ex.qv || [])], n) };
  }
  function variantize(it) {
    const ex = it.ex, n = seenCount(ex);
    const w = wordings(ex);
    // 3e formulation, puis tout nouveau cycle : réponse à taper ; toujours dans le test d'une info que tu estimes retenue à 100 %
    // en mode « Choix » (quiz globaux), l'élève garde toujours ses choix : la réponse à taper n'arrive qu'en mode « Texte »
    const typed = !!(L && L.cfg && L.cfg.typedOnly) || (!!S.settings.freeText && (n >= TEXT_AFTER || (w !== Infinity && (n >= w || (n >= 2 && w >= 3)))));
    if (ex.t === 'qcm' && Array.isArray(ex.c) && ex.c[ex.a] != null) {
      const q = framed(turn([ex.q, ...(ex.qv || [])], n));
      if (typed && typeable(ex)) return { ...ex, q, t: 'qcmfree', again: true };   // on tape la réponse (si elle est courte)
      return { ...ex, q };
    } else if (ex.t === 'vf') {
      const alt = turn([{ q: ex.q, a: ex.a, x: ex.x }, ...(ex.vv || [])], n);
      const v = { ...ex, q: alt.q, a: alt.a, x: alt.x || ex.x };
      if (typed) return { t: 'write', max: 200, q: '✍️ Vrai ou faux ? Tranche, puis justifie en une phrase (200 signes maximum)', src: v.q, placeholder: 'Vrai ou faux, et pourquoi… (Ctrl+Entrée pour valider)',
        model: `**${v.a ? 'Vrai' : 'Faux'}.** ${v.x || ''}`, crit: ['J\'ai tranché clairement : vrai ou faux', 'Ma justification s\'appuie sur un fait précis', 'Je n\'ai rien inventé'], rows: 3 };
      return n >= 1 ? { ...v, ...pickOne(VF_STYLES) } : v;
    } else if (ex.t === 'input') {
      return { ...ex, q: framed(turn([ex.q, ...(ex.qv || [])], n)) };
    }
    return ex;
  }

  // ---------- Solutions (texte) ----------
  function solutionOf(ex) {
    switch (ex.t) {
      case 'qcm': return `Réponse : ${ex.c[ex.a]}`;
      case 'vf': return `Réponse : ${ex.a ? 'Vrai' : 'Faux'}`;
      case 'input': return `Réponse attendue : ${ex.a[0]}`;
      case 'order': return `Bon ordre : ${ex.items.map((s, i) => `${i + 1}. ${s}`).join(' · ')}`;
      case 'match': return `Paires : ${ex.pairs.map(p => `${p[0]} → ${p[1]}`).join(' · ')}`;
      default: return '';
    }
  }

  // ---------- Types d'exercices ----------
  // Chaque fonction affiche l'exercice et renvoie check() → {ok, sol} | {self:true,...} | null (pas prêt)
  function qcmCore(ex, el, ready, opts = {}) {
    const idx = opts.noShuffle ? ex.c.map((_, i) => i) : shuffle(ex.c.map((_, i) => i));
    el.innerHTML = `<div class="ex-type">${esc(opts.label || 'Choisis la bonne réponse')}</div>
      ${opts.statement ? `<h2 class="ex-q" style="margin-bottom:14px">${esc(opts.heading || 'Vrai ou faux ?')}</h2><div class="statement">${rich(ex.q)}</div>` : `<h2 class="ex-q">${linkTerms(rich(ex.q), ex.c.join(' '))}</h2>`}
      <div class="choices ${opts.two ? 'two' : ''}">${idx.map((ci, k) => `<button class="choice" data-i="${ci}">${opts.two ? '' : `<span class="key">${k + 1}</span>`}<span>${rich(ex.c[ci])}</span></button>`).join('')}</div>`;
    let sel = null;
    $$('.choice', el).forEach(b => b.addEventListener('click', () => {
      if (el.classList.contains('locked')) return;
      $$('.choice', el).forEach(x => x.classList.remove('sel'));
      b.classList.add('sel'); sel = +b.dataset.i; ready(true); sfx.tick();
    }));
    return () => {
      if (sel === null) return null;
      const ok = sel === ex.a;
      $$('.choice', el).forEach(b => { const i = +b.dataset.i; b.classList.remove('sel'); if (i === ex.a) b.classList.add('right'); else if (i === sel) b.classList.add('wrong'); });
      return { ok, sol: ok ? '' : `Réponse : ${ex.c[ex.a]}` };
    };
  }

  // ---------- Mode réponse libre : correction tolérante ----------
  function lev(a, b) {
    if (a === b) return 0; if (!a.length) return b.length; if (!b.length) return a.length;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  const simil = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);
  const FREE_STOP = new Set('le la les un une des du de au aux et ou en dans sur pour par avec sans sous son sa ses leur leurs qui que dont est sont plus pas'.split(' '));
  // Nombres écrits en lettres → chiffres, des deux côtés : « huit » = « 8 », « soixante et une » = « 61 »,
  // « quatre-vingt-dix » = « 90 », « deux mille » = « 2000 ». « un/une » seuls restent des articles.
  const NUMW = { zero: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, vingts: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60, cent: 100, cents: 100, mille: 1000 };
  function numify(t) {
    const w = String(t).split(' '), out = [];
    for (let i = 0; i < w.length; i++) {
      if (!(w[i] in NUMW) || ((w[i] === 'un' || w[i] === 'une') && !(w[i + 1] in NUMW && !['un', 'une'].includes(w[i + 1])))) { out.push(w[i]); continue; }
      let total = 0, cur = 0, j = i;
      for (; j < w.length; j++) {
        const x = w[j];
        if (x === 'et' && j > i && w[j + 1] in NUMW) continue;
        if (!(x in NUMW)) break;
        const v = NUMW[x];
        if (v === 100) cur = (cur || 1) * 100;
        else if (v === 1000) { total += (cur || 1) * 1000; cur = 0; }
        else if (v === 20 && cur % 100 === 4) cur += 76;   // quatre-vingt(s)
        else cur += v;
      }
      out.push(String(total + cur)); i = j - 1;
    }
    return out.join(' ');
  }
  function answerOk(user, expected) {
    const u = numify(norm(user)).replace(/(\d) (\d{3})\b/g, '$1$2'), x = numify(norm(expected)).replace(/(\d) (\d{3})\b/g, '$1$2');
    if (!u) return false;
    if (u === x) return true;
    // les nombres (dates, chiffres) doivent être exacts
    const dx = x.match(/\d+/g) || [], du = u.match(/\d+/g) || [];
    if (dx.length && !dx.every(d => du.includes(d))) return false;
    // réponse attendue = un nombre : le bon nombre suffit (« 61h », « 61 heures », « le 29 »), sans autre nombre en trop
    if (dx.length && /^[\d\s.,%]+$/.test(x) && du.length === dx.length) return true;
    if (simil(u, x) >= 0.8) return true;                       // faute de frappe sur l'ensemble
    const keyX = x.split(' ').filter(w => (w.length >= 4 || /\d/.test(w)) && !FREE_STOP.has(w));
    const wordsU = u.split(' ');
    const hit = w => wordsU.some(v => v === w || (w.length >= 5 && v.length >= 4 && simil(v, w) >= 0.75));
    const hits = keyX.filter(hit);
    if (keyX.length && hits.length / keyX.length >= 0.6) return true; // l'essentiel des mots-clés
    // nom propre : le nom de famille suffit (« Lecornu » pour « Sébastien Lecornu »)
    const words = expected.trim().split(/\s+/);
    if (words.length >= 2 && words.length <= 3 && words.every(w => /^[A-ZÀ-Ý]/.test(w))) return hit(norm(words[words.length - 1]));
    return false;
  }
  // On ne fait taper que des réponses courtes : un nom, un lieu, un nombre, une date (4 mots au plus).
  // Une phrase entière (« Qu'Eisenkot soit le premier à occuper le poste de Premier ministre ») garde ses choix :
  // la taper au mot près est impossible, et « Gadi Eisenkot » était compté faux.
  const typeable = ex => { const a = String((ex.c || [])[ex.a] || '').trim(); return a.length > 0 && a.length <= 40 && a.split(/\s+/).length <= 4; };
  function qcmFree(ex, el, ready) {
    const expected = ex.c[ex.a];
    el.innerHTML = `<div class="ex-type">⌨️ Réponse libre${ex.again ? ' · tu connais cette question, plus de choix' : ''}</div><h2 class="ex-q">${linkTerms(rich(ex.q), ex.c.join(' '))}</h2>
      <input class="text-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Tape ta réponse…" aria-label="Ta réponse">
      <p class="hint">💡 Pas besoin du mot pour mot : accents, majuscules et petites fautes sont tolérés. Pour un nom, le nom de famille suffit.</p>`;
    const inp = $('input', el);
    inp.addEventListener('input', () => ready(inp.value.trim().length > 0));
    setTimeout(() => inp.focus(), 60);
    return () => {
      const v = inp.value.trim(); if (!v) return null;
      const ok = answerOk(v, expected);
      inp.classList.add(ok ? 'right' : 'wrong'); inp.disabled = true;
      if (ok && norm(v) !== norm(expected)) el.insertAdjacentHTML('beforeend', `<p class="hint">Réponse complète : <b>${rich(expected)}</b></p>`);
      return { ok, sol: ok ? '' : `Réponse attendue : ${expected}`, free: true };
    };
  }

  const RENDER = {
    qcm: (ex, el, ready) => S.settings.freeText && typeable(ex) ? qcmFree(ex, el, ready) : qcmCore(ex, el, ready),

    vf: (ex, el, ready) => qcmCore({ q: ex.q, c: ex.w || ['Vrai', 'Faux'], a: ex.a ? 0 : 1 }, el, ready, { noShuffle: true, statement: true, two: true, label: ex.label || 'Vrai ou faux', heading: ex.heading }),

    qcmfree: (ex, el, ready) => qcmFree(ex, el, ready),   // QCM déjà vu plusieurs fois : réponse tapée

    input(ex, el, ready) {
      el.innerHTML = `<div class="ex-type">Réponds en quelques mots</div><h2 class="ex-q">${linkTerms(rich(ex.q), (ex.a || []).join(' '))}</h2>
        <input class="text-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
        ${ex.hint ? `<p class="hint">💡 ${rich(ex.hint)}</p>` : ''}`;
      const inp = $('input', el);
      inp.addEventListener('input', () => ready(inp.value.trim().length > 0));
      setTimeout(() => inp.focus(), 60);
      return () => {
        const v = norm(inp.value); if (!v) return null;
        // même correction tolérante que la réponse libre : accents, petites fautes, mot en moins (« Garnier » pour « Romain Garnier »),
        // mais les chiffres doivent être exacts ; si c'est juste mais incomplet, on affiche la réponse complète
        const exact = ex.a.some(a => norm(a) === v);
        const ok = exact || ex.a.some(a => answerOk(inp.value, a));
        inp.classList.add(ok ? 'right' : 'wrong'); inp.disabled = true;
        if (ok && !exact) el.insertAdjacentHTML('beforeend', `<p class="hint">Juste ! Réponse complète : <b>${rich(ex.a[0])}</b></p>`);
        return { ok, sol: ok ? '' : `Réponse attendue : ${ex.a[0]}`, free: true };   // « J'avais juste » reste possible
      };
    },

    order(ex, el, ready) {
      const n = ex.items.length;
      let bank = shuffle([...Array(n).keys()]);
      for (let t = 0; t < 5 && bank.every((v, i) => v === i); t++) bank = shuffle(bank);
      const ans = [];
      el.innerHTML = `<div class="ex-type">Remets dans l'ordre</div><h2 class="ex-q">${rich(ex.q)}</h2><ol class="order-ans"></ol><div class="order-bank"></div>`;
      const ansEl = $('.order-ans', el), bankEl = $('.order-bank', el);
      const draw = () => {
        ansEl.innerHTML = ans.length ? ans.map(i => `<li><button class="chip" data-a="${i}">${rich(ex.items[i])}</button></li>`).join('') : `<li class="placeholder">Touche les éléments dans le bon ordre</li>`;
        bankEl.innerHTML = bank.map(i => `<button class="chip ${ans.includes(i) ? 'used' : ''}" data-b="${i}" ${ans.includes(i) ? 'tabindex="-1"' : ''}>${rich(ex.items[i])}</button>`).join('');
        ready(ans.length === n);
      };
      el.addEventListener('click', e => {
        if (el.classList.contains('locked')) return;
        const b = e.target.closest('[data-b]'), a = e.target.closest('[data-a]');
        if (b && !ans.includes(+b.dataset.b)) { ans.push(+b.dataset.b); sfx.tick(); draw(); }
        else if (a) { ans.splice(ans.indexOf(+a.dataset.a), 1); draw(); }
      });
      draw();
      return () => {
        if (ans.length !== n) return null;
        const ok = ans.every((v, k) => v === k);
        $$('li', ansEl).forEach((li, k) => li.classList.add(ans[k] === k ? 'right' : 'wrong'));
        return { ok, sol: ok ? '' : `Bon ordre : ${ex.items.map((s, i) => `${i + 1}. ${s}`).join(' · ')}` };
      };
    },

    // Association par glisser-déposer : on tire une case d'un côté vers une case de l'autre côté pour les lier.
    // Un simple toucher sur deux cases (une de chaque côté) marche aussi, ainsi que le clavier (Entrée).
    match(ex, el, ready) {
      const n = ex.pairs.length, Ls = shuffle([...Array(n).keys()]), Rs = shuffle([...Array(n).keys()]);
      const PC = ['#3A86FF', '#9D4EDD', '#F4A261', '#0FA3B1', '#D6336C', '#2B9348', '#E63946', '#8E44AD'];
      el.innerHTML = `<div class="ex-type">Associe les paires</div><h2 class="ex-q">${rich(ex.q || 'Relie chaque élément à sa correspondance')}</h2>
        <p class="hint" style="margin:-6px 0 12px">👆 Glisse une case vers sa correspondance de l'autre côté pour les lier.</p>
        <div class="match"><svg class="match-lines" aria-hidden="true"></svg>
        <div class="col">${Ls.map(i => `<button class="tile" data-s="l" data-i="${i}">${rich(ex.pairs[i][0])}</button>`).join('')}</div>
        <div class="col">${Rs.map(i => `<button class="tile" data-s="r" data-i="${i}">${rich(ex.pairs[i][1])}</button>`).join('')}</div></div>`;
      const box = $('.match', el), svg = $('.match-lines', el);
      let sel = null, errors = 0, matched = 0, busy = false, drag = null;
      const links = [];   // paires validées : { a, b, color }
      const anchor = t => { const r = t.getBoundingClientRect(), c = box.getBoundingClientRect(); return { x: (t.dataset.s === 'l' ? r.right : r.left) - c.left, y: r.top + r.height / 2 - c.top }; };
      const line = (p, q, color, dashed) => `<path d="M${p.x},${p.y} C${(p.x + q.x) / 2},${p.y} ${(p.x + q.x) / 2},${q.y} ${q.x},${q.y}" stroke="${color}" ${dashed ? 'stroke-dasharray="6 6"' : ''}/>`;
      const redraw = () => {
        let h = links.map(l => line(anchor(l.a), anchor(l.b), l.color)).join('');
        if (drag && drag.moved) h += line(drag.from, drag.to, '#3A86FF', true);
        svg.innerHTML = h;
      };
      window.addEventListener('resize', redraw);
      const tryPair = (a, b) => {
        if (a.dataset.s === b.dataset.s) return false;
        if (a.dataset.i === b.dataset.i) {
          const color = PC[matched % PC.length]; matched++;
          [a, b].forEach(t => { t.classList.remove('sel'); t.classList.add('ok'); t.style.setProperty('--pc', color); });
          links.push({ a, b, color }); redraw(); sfx.pair();
          if (matched === n) ready(true);
        } else {
          errors++; busy = true; a.classList.add('bad'); b.classList.add('bad'); sfx.ko();
          setTimeout(() => { a.classList.remove('bad'); b.classList.remove('bad'); busy = false; }, 450);
        }
        return true;
      };
      const free = t => t && !t.classList.contains('ok') && !busy && !el.classList.contains('locked');
      const pick = t => {   // sélection par toucher / clavier
        if (!free(t)) return;
        if (!sel || sel.dataset.s === t.dataset.s) { if (sel) sel.classList.remove('sel'); sel = sel === t ? null : t; if (sel) sel.classList.add('sel'); return; }
        const a = sel; sel = null; a.classList.remove('sel'); tryPair(a, t);
      };
      el.addEventListener('click', e => { const t = e.target.closest('.tile'); if (t && e.detail === 0) pick(t); });   // détail 0 = clavier
      const overTile = (x, y, from) => {
        from.style.pointerEvents = 'none';
        const t = document.elementFromPoint(x, y), tile = t && t.closest && t.closest('.tile');
        from.style.pointerEvents = '';
        return tile && box.contains(tile) && tile.dataset.s !== from.dataset.s && free(tile) ? tile : null;
      };
      el.addEventListener('pointerdown', e => {
        const t = e.target.closest('.tile'); if (!t || !free(t) || (e.pointerType === 'mouse' && e.button !== 0)) return;
        drag = { t, id: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false, from: anchor(t), to: anchor(t), over: null };
      });
      el.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
        if (!drag.moved) {
          if (Math.hypot(dx, dy) < 8) return;
          drag.moved = true; drag.t.classList.add('dragging');
          try { drag.t.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
          if (sel) { sel.classList.remove('sel'); sel = null; }
        }
        e.preventDefault();
        drag.t.style.transform = `translate(${dx}px,${dy}px)`;
        const c = box.getBoundingClientRect(), r = drag.t.getBoundingClientRect();
        drag.to = { x: (drag.t.dataset.s === 'l' ? r.right : r.left) - c.left, y: r.top + r.height / 2 - c.top };
        const o = overTile(e.clientX, e.clientY, drag.t);
        if (drag.over !== o) { if (drag.over) drag.over.classList.remove('over'); drag.over = o; if (o) o.classList.add('over'); }
        redraw();
      });
      const end = e => {
        if (!drag || e.pointerId !== drag.id) return;
        const d = drag; drag = null;
        if (d.over) d.over.classList.remove('over');
        if (!d.moved) { if (e.type === 'pointerup') pick(d.t); return; }   // simple toucher
        d.t.classList.remove('dragging');
        const target = e.type === 'pointerup' ? overTile(e.clientX, e.clientY, d.t) : null;
        d.t.style.transform = '';          // la case revient à sa place (le trait reste si la paire est juste)
        if (target) tryPair(d.t, target);
        redraw(); setTimeout(redraw, 260);   // 2e tracé une fois la case revenue à sa place
      };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
      return () => matched === n ? { ok: errors === 0, sol: errors ? `${errors} erreur${errors > 1 ? 's' : ''} d'association en cours de route.` : '' } : null;
    },

    write(ex, el, ready) {
      // limite chiffrée lue dans la consigne quand l'exercice ne la donne pas (« 12 mots maximum », « 300 signes max »)
      const said = `${ex.q || ''} ${String(ex.src || '').split(/\n\s*\n/).filter(p => CONSIGNE_RX.test(p)).join(' ')}`;
      const mW = said.match(/(\d+)\s*mots\s*(?:au\s*)?max/i), mS = said.match(/(\d[\d\s ]*)\s*signes\s*max/i);
      if (!ex.max && !mW && mS) ex = { ...ex, max: +mS[1].replace(/\D/g, '') };
      const maxW = !ex.max && mW ? +mW[1] : 0;
      const d = writeDossier(ex);
      const links = Array.isArray(ex.links) && ex.links.length ? `<div class="prim-trail ex-links">${ex.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name)}<small>${esc(l.what || '')}</small></a>`).join('')}</div>` : '';
      const area = `<textarea class="text-area" rows="${ex.rows || (ex.max && ex.max <= 100 ? 2 : 4)}" ${ex.max ? `maxlength="${ex.max}"` : ''} placeholder="${esc(ex.placeholder || 'Écris ta proposition… (Ctrl+Entrée pour valider)')}" aria-label="Ta proposition"></textarea>`;
      if (d) {
        // tout sur un écran : la consigne en haut, le dossier (dépêche + articles des rédactions) et la zone d'écriture côte à côte
        el.classList.add('ex-wide');
        el.innerHTML = `<div class="ex-type">✍️ Atelier d'écriture</div>
          <div class="wr-task"><h2 class="wr-head">${rich(d.head)}${/max/i.test(d.head) ? '' : ex.max ?` <span class="wr-max">${ex.max} signes max</span>` : maxW ? ` <span class="wr-max">${maxW} mots max</span>` : ''}</h2>${d.consigne ? `<p class="wr-consigne">${rich(d.consigne)}</p>` : ''}</div>
          <div class="wr-grid">
            <section class="wr-dossier" aria-label="Le dossier">${d.html}</section>
            <div class="wr-pane">${links}${area}<div class="self"></div></div>
          </div>`;
      } else {
        el.innerHTML = `<div class="ex-type">✍️ Atelier d'écriture</div><h2 class="ex-q">${rich(ex.q)}</h2>
          ${ex.src ? `<blockquote class="src">${rich(ex.src)}</blockquote>` : ''}
          ${links}${area}
          <div class="self"></div>`;
      }
      const ta = $('textarea', el), selfEl = $('.self', el);
      // limite de signes (ex.max) : imposée par la consigne, la zone n'accepte rien au-delà (maxlength)
      let counter = null;
      if (ex.max || maxW) { ta.insertAdjacentHTML('afterend', `<div class="sign-count"></div>`); counter = $('.sign-count', el); }
      const words = t => (t.match(/\S+/g) || []).length;
      let lastOk = '';
      // limite en mots : toute frappe ou tout collage qui ferait commencer un mot de trop est refusé
      if (maxW) ta.addEventListener('beforeinput', e => {
        if (!/^insert/.test(e.inputType || '')) return;
        const data = e.data != null ? e.data : (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');
        const next = ta.value.slice(0, ta.selectionStart) + (data || '') + ta.value.slice(ta.selectionEnd);
        if (words(next) <= maxW) return;
        e.preventDefault();
        // collage (ou saisie de plusieurs caractères d'un coup) : on garde les mots autorisés, on coupe le reste
        if ((data || '').length > 1) {
          const m = next.match(new RegExp(`^\\s*(?:\\S+\\s+){${maxW - 1}}\\S+`));
          if (m) { ta.value = lastOk = m[0]; ta.setSelectionRange(m[0].length, m[0].length); ta.dispatchEvent(new Event('input')); }
        }
      });
      // brouillon conservé (pièces du dossier de candidature) : rien n'est perdu en quittant la page
      if (ex.draftKey) {
        try { const d = localStorage.getItem('scoop.draft.' + ex.draftKey); if (d) { ta.value = ex.max ? d.slice(0, ex.max) : d; ready(ta.value.trim().length >= 3); } } catch (e) { /* ignore */ }
        ta.addEventListener('input', () => { try { localStorage.setItem('scoop.draft.' + ex.draftKey, ta.value); } catch (e) { /* ignore */ } });
      }
      const upCount = () => {
        if (!counter) return;
        // limite en mots : au-delà du dernier mot autorisé, la saisie est coupée (frappe ou collage)
        // (filet si le navigateur n'a pas pu refuser la frappe, ex. clavier Android) : retour au dernier texte valide
        if (maxW) {
          if (words(ta.value) > maxW) { const at = Math.min(ta.selectionStart, lastOk.length); ta.value = lastOk; try { ta.setSelectionRange(at, at); } catch (e) { /* ignore */ } }
          else lastOk = ta.value;
        }
        const n = maxW ? words(ta.value) : ta.value.length, lim = maxW || ex.max, unit = maxW ? 'mots' : 'signes', full = n >= lim;
        counter.textContent = `${n} / ${lim} ${unit}${full ? ' · limite atteinte' : ''}`;
        counter.classList.toggle('over', full);
      };
      upCount();
      ta.addEventListener('input', () => { ready(ta.value.trim().length >= 3); upCount(); });
      setTimeout(() => ta.focus(), 60);
      return () => {
        if (ta.value.trim().length < 3) return null;
        ta.disabled = true;
        // éléments clés du dossier (ex.facts : [{ l, test(texteNormalisé) }]) : repérage automatique dans ta version
        let facts = '';
        if (Array.isArray(ex.facts) && ex.facts.length) {
          const u = norm(ta.value).replace(/(\d) (\d)/g, '$1$2'), got = ex.facts.map(f => [f, f.test(u, ta.value)]);
          facts = `<div class="facts"><div class="crit-label">Éléments clés repérés dans ta version : ${got.filter(g => g[1]).length}/${got.length}</div>
            ${got.map(([f, ok]) => `<div class="fact ${ok ? 'ok' : 'no'}">${ok ? '✓' : '✕'} ${esc(f.l)}</div>`).join('')}
            <p class="hint">Repérage par mots-clés : un ✕ peut aussi signaler une reformulation. Relis le dossier pour vérifier.</p></div>`;
        }
        selfEl.innerHTML = `${facts}<div class="model"><div class="model-label">Proposition de la rédaction</div><p>${rich(ex.model)}</p></div>
          <div class="crit-label">Ta version respecte-t-elle…</div>
          ${ex.crit.map(c => `<label class="crit"><input type="checkbox"><span>${rich(c)}</span></label>`).join('')}`;
        selfEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return { self: true, count: () => $$('input:checked', selfEl).length, total: ex.crit.length };
      };
    }
  };

  // =========================================================
  //   LE FIL : format vertical type Shorts
  //   vidéos de rédactions + cartes infos + questions flash
  // =========================================================
  let F = null, feedObs = null, feedSoundPref = false;
  const YT_ID = /^[\w-]{6,20}$/;
  const ytThumb = (id, q = 'hq') => `https://i.ytimg.com/vi/${id}/${q}default.jpg`;   // mq = 320x180 (léger), hq = 480x360
  const savedKey = (date, i) => `${date}:${i}`;
  const isSaved = (date, i) => S.saved.some(s => s.key === savedKey(date, i));

  // ---------- Mémoire de ce qui a déjà été vu dans le fil ----------
  // S.seen = { v: {idVidéo: date}, s: {"date:index": date}, q: {idQuestion: date} } — purgé après 14 jours
  function seenStore() {
    S.seen = S.seen || {}; ['v', 's', 'q', 'vt'].forEach(k => { S.seen[k] = S.seen[k] || {}; });
    return S.seen;
  }
  (function pruneSeen() {
    const st = seenStore(), limit = Date.now() - 14 * 864e5;
    ['v', 's', 'q'].forEach(k => Object.keys(st[k]).forEach(id => { if (st[k][id] < limit) { delete st[k][id]; if (k === 'v') delete st.vt[id]; } }));
  })();

  // Mots-clés d'un titre, pour repérer deux vidéos sur le même sujet
  const FEED_STOP = new Set('le la les un une des du de au aux et ou en dans sur pour par avec sans sous chez apres avant ce cette ces son sa ses leur leurs qui que dont est sont ont fait plus moins pas ne se il elle ils elles on comme mais aussi tres tout tous entre contre vers selon depuis encore deja alors quand comment pourquoi quel quelle voici video'.split(' '));
  const feedTok = s => new Set(String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length >= 4 && !FEED_STOP.has(w)));
  const sameTopic = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n >= 2; };
  // Une vidéo n'est suivie d'un résumé que si elle parle VRAIMENT de cette info : au moins 2 mots-clés
  // en commun entre le titre de la vidéo et le titre (ou le sujet) de l'info. Le texte complet ne compte pas :
  // « Législatives en Espagne » était relié à tort à « Abrego Garcia quitte le pays pour l'Espagne ».
  const VID_ALIAS = { ukrainien: 'ukraine', ukrainienne: 'ukraine', ukrainiens: 'ukraine', ukrainiennes: 'ukraine', russe: 'russie', russes: 'russie', libyen: 'libye', libyens: 'libye', israelien: 'israel', israelienne: 'israel', americain: 'etats', americaine: 'etats', americains: 'etats', bateaux: 'navires', navire: 'navires', liberation: 'liberes', libere: 'liberes', liberee: 'liberes', liberees: 'liberes', espagnol: 'espagne', espagnole: 'espagne', espagnols: 'espagne' };
  // mots trop courants pour prouver que deux titres parlent du même fait (« Miss France » n'est pas « la France entre en récession »)
  // les mots d'élection non plus : « Marine Le Pen » + « présidentielle » + « campagne » ne disent pas de quel fait on parle
  // (« Si je perds, ce sera ma dernière campagne » suivait le résumé sur sa visite à Meloni)
  const VID_STOP = new Set('deux trois quatre cinq sept huit neuf premier premiere premiers premieres dernier derniere derniers annee annees jour jours fois mois semaine heures personnes presidentielle presidentielles campagne election elections sera'.split(' '));
  const VID_GENERIC = new Set('france francais francaise francaises europe europeen europeenne europeens paris monde etats'.split(' '));
  const vidTok = s => {
    const t = new Set([...feedTok(s)].map(w => VID_ALIAS[w] || w).filter(w => !VID_STOP.has(w)));
    (String(s || '').match(/\b[A-Z]{3}\b/g) || []).forEach(a => t.add(a.toLowerCase()));   // sigles : CAN, RSF, BYD, CIJ…
    return t;
  };
  // noms propres et sigles du titre de la vidéo (mot à majuscule qui n'ouvre pas le titre)
  const vidProper = s => { const t = new Set(); String(s || '').split(/\s+/).slice(1).forEach(w => { if (/^[A-ZÉÈÀÂÎÔÛÇ]/.test(w)) vidTok(w).forEach(x => { if (!VID_GENERIC.has(x)) t.add(x); }); }); (String(s || '').match(/\b[A-Z]{3}\b/g) || []).forEach(a => t.add(a.toLowerCase())); return t; };
  // score retenu : 3 mots-clés communs, ou 2 dont au moins un nom propre ; sinon 0
  // (« Espace : premier astronaute pakistanais… mission » n'a que « espace » et « mission » en commun avec la mission Hera)
  const vidScore = (v, s) => {
    const a = vidTok(v.title), b = vidTok(`${s.title} ${s.sujet || ''}`), p = vidProper(v.title);
    let n = 0, prop = false; for (const x of a) if (b.has(x)) { n++; if (p.has(x)) prop = true; }
    return n >= 3 || (n === 2 && prop) ? n : 0;
  };

  // Toutes les vidéos disponibles : celles choisies par la rédaction le matin, puis le flux mis à jour toutes les heures
  function feedVideoPool(date, day, live) {
    const out = [], ids = new Set();
    const add = (v, story) => {
      if (!v || !YT_ID.test(v.id || '') || ids.has(v.id)) return;
      ids.add(v.id); out.push({ id: v.id, source: v.source, title: v.title, published: v.published || null, story: Number.isInteger(story) && day.stories[story] ? story : null });
    };
    (day.shorts || []).forEach(v => add(v, v && v.story));
    if (live && Array.isArray(live.videos)) live.videos.forEach(v => add(v, live.date === date ? v.story : null));
    return out;
  }

  // Le fil = des paires « vidéo → son résumé », 5 de suite, puis un quiz sur ces 5 infos, et ainsi de suite.
  // Jamais de résumé sans vidéo, jamais de vidéo sans résumé. Ce qui a déjà été vu ne revient pas (sauf « Tout revoir »).
  function buildFeed(date, day, live, showAll) {
    const seen = seenStore(), colors = day.tagColors || {};
    const color = s => s.color || colors[s.tag] || '#E63946';
    const isNewV = v => showAll || !seen.v[v.id];

    // chaque vidéo va à l'info dont elle parle vraiment (lien proposé par la rédaction ou par le flux, revérifié ici,
    // sinon la meilleure info au sens des mots-clés) ; une vidéo qui ne parle d'aucune info du jour n'est pas montrée
    const byStory = {};
    feedVideoPool(date, day, live).forEach(v => {
      let k = v.story != null && vidScore(v, day.stories[v.story]) >= 2 ? v.story : -1;
      if (k < 0) { let bs = 1; day.stories.forEach((s, i) => { const sc = vidScore(v, s); if (sc > bs) { bs = sc; k = i; } }); }
      if (k >= 0) (byStory[k] = byStory[k] || []).push(v);
    });

    // une paire par info : la première vidéo pas encore vue ; une info déjà résumée dans le fil ne revient pas
    const pairs = [];
    day.stories.forEach((s, i) => {
      if (!showAll && seen.s[`${date}:${i}`]) return;
      const v = (byStory[i] || []).find(isNewV);
      if (v) pairs.push({ i, s, v, color: color(s) });
    });

    const seq = [{ type: 'intro' }];
    for (let b = 0, k = 0; k < pairs.length; b++, k += FEED_BLOCK) {
      const grp = pairs.slice(k, k + FEED_BLOCK);
      grp.forEach(p => {
        seq.push({ type: 'video', v: p.v, story: p.i, s: p.s, color: p.color });
        seq.push({ type: 'story', s: p.s, i: p.i, color: p.color });
      });
      const qs = blockQuiz(date, day, grp, showAll);
      qs.forEach((q, n) => seq.push({ type: 'quiz', ex: flashOf(q.ex), orig: q.ex, id: q.id, story: q.story, block: b, n: n + 1, of: qs.length }));
    }
    seq.push({ type: 'end' });
    return seq;
  }

  const FEED_BLOCK = 5;   // nombre de sujets (vidéo + résumé) avant un quiz
  const plain = t => String(t || '').replace(/\*\*|\*/g, '');
  // Une question par sujet du bloc : d'abord une question des leçons du jour qui porte sur cette info,
  // sinon une question automatique « quelle info correspond à ce résumé ? ».
  function blockQuiz(date, day, grp, showAll) {
    const seen = seenStore();
    const stTok = day.stories.map(s => feedTok(`${s.title} ${s.text} ${s.why || ''}`));
    const df = {}; stTok.forEach(t => t.forEach(w => { df[w] = (df[w] || 0) + 1; }));
    const cand = [];
    day.lessons.forEach((l, li) => l.exercises.forEach((ex, ei) => {
      if (!((ex.t === 'qcm' && ex.c.length <= 4) || ex.t === 'vf')) return;
      const id = `day:${date}:${li}:${ei}`;
      if (!showAll && seen.q[id]) return;
      const tk = feedTok(`${ex.q} ${ex.t === 'qcm' ? ex.c[ex.a] : ''} ${ex.x || ''}`);
      let best = -1, bs = 0;
      stTok.forEach((st, si) => { let sc = 0; tk.forEach(w => { if (st.has(w)) sc += 1 / df[w]; }); if (sc > bs) { bs = sc; best = si; } });
      if (best >= 0 && bs >= 1.5) cand.push({ ex, id, story: best, score: bs });
    }));
    const used = new Set(), out = [];
    grp.forEach(sub => {
      const c = cand.filter(x => x.story === sub.i && !used.has(x.id)).sort((a, b) => b.score - a.score)[0];
      if (c) { used.add(c.id); out.push({ ex: c.ex, id: c.id, story: sub.i }); return; }
      const txt = plain(sub.s.text), m1 = txt.match(/^.*?[.!?](?=\s|$)/), first = (m1 ? m1[0] : txt).slice(0, 230);
      const others = shuffle(day.stories.filter((_, j) => j !== sub.i)).slice(0, 3).map(s => s.title);
      if (others.length < 2) return;
      const choices = shuffle([sub.s.title, ...others]);
      out.push({ id: `auto:${date}:${sub.i}`, story: sub.i, ex: { t: 'qcm', q: `Quelle info correspond à ce résumé ? « ${first} »`, c: choices, a: choices.indexOf(sub.s.title), x: `C'était : ${sub.s.title}.` } });
    });
    return out;
  }

  // Nombre de vidéos pas encore vues (pour l'accroche de l'accueil)
  function newFeedVideos(date, day) {
    return buildFeed(date, day, window.SCOOP_LIVE, false).filter(x => x.type === 'video').map(x => x.v);
  }
  const ago = iso => {
    const m = Math.round((Date.now() - Date.parse(iso)) / 60000);
    if (!isFinite(m) || m < 0) return '';
    return m < 2 ? 'à l\'instant' : m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : `il y a ${Math.round(m / 1440)} j`;
  };

  function feedCard(it, k, date, day) {
    if (it.type === 'intro') {
      const vids = F.seq.filter(x => x.type === 'video'), srcs = [...new Set(vids.map(x => x.v.source))];
      const nq = F.seq.filter(x => x.type === 'quiz').length;
      const live = window.SCOOP_LIVE, upd = live && live.updated ? ago(live.updated) : '';
      if (!vids.length) {
        return `<section class="fcard f-intro" data-k="${k}"><div class="f-inner">
          <div class="f-kick">L'actu en vidéo du ${esc(frDate(date))}</div>
          <h1>${F.all ? 'Pas encore de vidéo' : 'Tu es à jour 🎉'}</h1>
          <p class="f-sources" style="font-size:16px;margin-top:14px">${F.all ? 'Aucune vidéo ne traite encore des infos de cette édition.' : 'Tu as déjà vu toutes les vidéos sur les infos du moment.'} Les vidéos sont mises à jour toutes les heures${upd ? ` (dernière mise à jour ${esc(upd)})` : ''}. Reviens un peu plus tard !</p>
          <div class="f-endbtns" style="margin-top:24px">${F.all ? '' : '<button class="btn primary" data-feed-replay>↺ Tout revoir</button>'}<button class="btn ghost f-ghost" data-feed-close>Retour à l'accueil</button></div>
        </div></section>`;
      }
      return `<section class="fcard f-intro" data-k="${k}"><div class="f-inner">
        <div class="f-kick">L'actu en vidéo du ${esc(frDate(date))}${F.all ? ' · tout revoir' : ''}</div>
        <h1>${vids.length} vidéo${vids.length > 1 ? 's' : ''} ${F.all ? 'au total' : 'pour toi'}</h1>
        <ul class="f-counts">
          <li>De ${srcs.length} rédaction${srcs.length > 1 ? 's' : ''}, chacune sur une info du jour</li>
          <li>Chaque vidéo est suivie de son <b>résumé</b>, recoupé par plusieurs médias</li>
          ${nq ? `<li>Toutes les ${FEED_BLOCK} vidéos, un <b>quiz</b> sur ce que tu viens de voir (+5 XP par question)</li>` : ''}
        </ul>
        ${upd ? `<p class="f-sources">🔄 Vidéos mises à jour ${esc(upd)} · toutes les heures</p>` : ''}
        ${srcs.length ? `<p class="f-sources">${srcs.map(esc).join(' · ')}</p>` : ''}
        <div class="f-hint"><span>↑</span>Swipe pour commencer</div>
      </div></section>`;
    }
    if (it.type === 'story') {
      const s = it.s, sv = isSaved(date, it.i);
      return `<section class="fcard f-story" data-k="${k}" style="--c:${esc(it.color)}">
        <div class="f-inner">
          <div class="f-kick">📝 Le résumé de cette vidéo</div>
          <span class="f-tag">${esc(s.tag)}</span>${newBadge(F.day, it.i)}
          ${storyImage(F.date, it.i, true)}
          <h2>${esc(s.title)}</h2>
          <p>${linkTerms(rich(s.text))}</p>
          ${s.why ? `<div class="f-why"><b>💡 Bon à savoir :</b> ${linkTerms(rich(s.why))}</div>` : ''}
          ${(() => { const p = primarySources(s, F.date, it.i); return p.length ? `<div class="f-src f-prim">📜 Source primaire : ${p.map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)} ↗</a>`).join(' · ')}</div>` : ''; })()}
          <div class="f-src">${(() => { const l = storySources(s); return l.length >= 2 ? `✓ Recoupé par ${l.length} sources : ${l.map(x => esc(x.name)).join(' · ')}` : `Source : ${esc(l.map(x => x.name).join(', '))}`; })()}</div>
        </div>
        <div class="f-rail">
          <button class="f-act ${sv ? 'on' : ''}" data-save="${it.i}" aria-pressed="${sv}"><span>${sv ? '❤️' : '🤍'}</span><small>Coup de cœur</small></button>
          ${(() => { const u = (storySources(s).find(x => x.url) || {}).url; return u ? `<a class="f-act" href="${esc(u)}" target="_blank" rel="noopener"><span>↗</span><small>Source</small></a>` : ''; })()}
        </div>
      </section>`;
    }
    if (it.type === 'video') {
      const v = it.v, st = it.s || null;
      const srcList = st ? storySources(st) : [], sv = st ? isSaved(date, it.story) : false;
      return `<section class="fcard f-video ${st ? 'f-merged' : ''}" data-k="${k}" data-vid="${esc(v.id)}" ${st ? `style="--c:${esc(it.color)}"` : ''}>
        <div class="f-player"><img src="${ytThumb(v.id)}" alt="" loading="lazy"><div class="f-play" aria-hidden="true">▶</div>
          <!-- Calque tactile : garde le swipe vertical actif (sur iPhone, le lecteur YouTube « avale » les gestes) -->
          <button class="f-tap" data-tap aria-label="Mettre en pause ou relancer la vidéo (double-tap à gauche ou à droite : reculer ou avancer de 5 secondes)"><span class="f-tapicon" aria-hidden="true"></span></button>
          <span class="f-ripple" aria-hidden="true"></span>
        </div>
        <div class="f-meta">
          <!-- Commandes du lecteur : lecture, barre de progression à faire glisser, son, commandes YouTube -->
          <div class="f-ctrl">
            <button class="f-pp" data-pp aria-label="Lecture ou pause">⏸</button>
            <span class="f-time" data-cur>0:00</span>
            <input class="f-seek" type="range" min="0" max="60" step="0.1" value="0" data-seek aria-label="Se déplacer dans la vidéo">
            <span class="f-time" data-dur>–:––</span>
            <button class="f-sound" data-sound aria-label="Activer ou couper le son">${F && F.sound ? '🔊' : '🔇'}</button>
            <button class="f-native" data-native aria-pressed="false" aria-label="Utiliser les commandes du lecteur YouTube">🎛️</button>
          </div>
          <div class="f-meta-top"><span class="f-chan">▶ ${esc(v.source)}</span>
            <span class="f-tools"><a class="f-yt" href="https://www.youtube.com/shorts/${esc(v.id)}" target="_blank" rel="noopener">YouTube ↗</a></span></div>
          ${st ? `<h3 class="f-headline">${esc(st.title)}${newBadge(F.day, it.story)}</h3>` : `<h3>${esc(v.title)}</h3>`}
          <div class="f-swipe">${st ? '<b>Swipe ↑ : le résumé de cette vidéo</b> · ' : ''}Touche : pause · double-tap ◀ ▶ : ±5 s</div>
        </div>
      </section>`;
    }
    if (it.type === 'quiz') {
      const ex = it.ex, vf = ex.t === 'vf';
      const choices = vf ? [['Vrai', 0], ['Faux', 1]] : shuffle(ex.c.map((c, i) => [c, i]));
      return `<section class="fcard f-quiz" data-k="${k}"><div class="f-inner">
        <div class="f-kick">${it.block != null ? `🧠 Quiz · ce que tu viens de voir · ${it.n}/${it.of}` : '⚡ Question flash'} · +5 XP</div>
        <h2>${vf ? 'Vrai ou faux ?' : rich(ex.q)}</h2>
        ${vf ? `<blockquote class="f-state">${rich(ex.q)}</blockquote>` : ''}
        ${it.story != null ? primaryAsk(F.day.stories[it.story], F.date, it.story) : ''}
        <div class="f-choices ${vf ? 'two' : ''}">${choices.map(([c, i]) => `<button class="f-choice" data-c="${i}">${rich(c)}</button>`).join('')}</div>
        <div class="f-expl" hidden></div>
      </div></section>`;
    }
    return `<section class="fcard f-end" data-k="${k}"><div class="f-inner">
      <div class="f-big">🎉</div>
      <h1>Tu es à jour !</h1>
      <p class="f-endstats" id="f-endstats"></p>
      <div class="f-endbtns">
        <button class="btn primary" data-feed-test>▶ Faire le test du jour</button>
        <button class="btn ghost f-ghost" data-feed-replay>↺ Tout revoir</button>
        <button class="btn ghost f-ghost" data-feed-close>Retour à l'accueil</button>
      </div>
      <p class="f-sources" style="margin-top:14px">Les vidéos se renouvellent toutes les heures : celles que tu as vues ne reviendront pas.</p>
    </div></section>`;
  }

  // Charge la liste de vidéos mise à jour toutes les heures (data/live/shorts.js)
  async function loadLive() {
    try { await loadScript(`data/live/shorts.js?t=${Date.now()}`); } catch (e) { /* pas encore de flux : on garde les vidéos du matin */ }
    try { await loadScript(`data/live/primary.js?t=${Date.now()}`); } catch (e) { /* pas encore de rapprochement officiel */ }
    try { await loadScript(`data/live/images.js?t=${Date.now()}`); } catch (e) { /* pas encore d'images */ }
    try { await loadScript(`data/live/voices.js?t=${Date.now()}`); } catch (e) { /* accès à X non activé */ }
    return window.SCOOP_LIVE || null;
  }

  async function openFeed(date, showAll, start) {
    date = date && DATE_RE.test(date) ? date : CURRENT;
    const day = await getDay(date);
    if (!day) { location.hash = '#/home'; return; }
    if (F && F.date === date && !showAll) return;
    if (F) { $$('.fcard', $('#f-track')).forEach(stopVideo); }
    const live = await loadLive();
    F = { date, day, seq: [], xp: 0, answered: 0, right: 0, videos: new Set(), active: -1, done: false, sound: feedSoundPref, all: !!showAll };
    F.seq = buildFeed(date, day, live, !!showAll);
    // depuis les « stories » de l'accueil : on ouvre le fil directement sur l'info touchée
    const startI = start != null && /^\d+$/.test(String(start)) ? +start : null;
    let jump = -1;
    if (startI != null) {
      const find = seq => seq.findIndex(x => (x.type === 'story' && x.i === startI) || (x.type === 'video' && x.story === startI));
      jump = find(F.seq);
      if (jump < 0) { F.all = true; F.seq = buildFeed(date, day, live, true); jump = find(F.seq); }
    }
    const track = $('#f-track');
    track.innerHTML = F.seq.map((it, k) => feedCard(it, k, date, day)).join('');
    $('#feed').hidden = false;
    document.body.classList.add('in-lesson');
    $('#f-xp').textContent = 'XP 0';
    track.scrollTop = 0;
    if (document.activeElement) document.activeElement.blur();
    if (feedObs) feedObs.disconnect();
    feedObs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) feedActivate(+e.target.dataset.k); });
    }, { root: track, threshold: 0.6 });
    $$('.fcard', track).forEach(c => feedObs.observe(c));
    if (jump > 0) { const c = $(`.fcard[data-k="${jump}"]`, track); if (c) track.scrollTop = c.offsetTop; feedActivate(jump); }
    else feedActivate(0);
  }

  // Envoie une commande au lecteur YouTube intégré (API iframe)
  function ytCmd(card, func, args = []) {
    const ifr = card && $('iframe', card);
    if (!ifr || !ifr.contentWindow) return;
    try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*'); } catch (e) { /* lecteur pas prêt */ }
  }

  // Monte le lecteur YouTube d'une carte. muted=false demande la lecture avec le son
  // (autorisé par le navigateur juste après un toucher sur la page). start = seconde de reprise.
  function mountVideo(card, v, { muted = true, start = 0 } = {}) {
    const old = $('iframe', card); if (old) old.remove();
    const id = v.id, origin = encodeURIComponent(location.origin);
    $('.f-player', card).insertAdjacentHTML('afterbegin',
      `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=${muted ? 1 : 0}&playsinline=1&loop=1&playlist=${id}&rel=0&modestbranding=1&enablejsapi=1&origin=${origin}${start > 0 ? `&start=${start}` : ''}" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`);
    const ifr = $('iframe', card);
    delete card.dataset.state; card.dataset.muted = muted ? '1' : '0';
    // demande au lecteur de nous envoyer son état (lecture, pause, muet, temps écoulé)
    const listen = () => { try { ifr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id, channel: 'widget' }), '*'); } catch (e) { /* ignore */ } };
    ifr.addEventListener('load', () => { listen(); setTimeout(listen, 600); setTimeout(listen, 1500); }, { once: true });
    card.classList.add('playing');
    card.classList.remove('paused', 'needs-tap');
  }

  // Messages du lecteur YouTube → état réel de la vidéo sur la carte
  window.addEventListener('message', e => {
    if (!F || !/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
    let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
    if (!d || !d.event) return;
    const card = $$('.f-video.playing', $('#f-track')).find(c => { const f = $('iframe', c); return f && f.contentWindow === e.source; });
    if (!card) return;
    const info = d.info, setState = s => {
      card.dataset.state = s;
      if (+s === 1) card.classList.remove('paused', 'needs-tap', 'sound-loading');   // en lecture
      if (+s === 2) card.classList.add('paused');                  // en pause
      const pp = $('[data-pp]', card); if (pp) pp.textContent = +s === 1 ? '⏸' : '▶';
    };
    // vidéo refusée par le lecteur intégré (limite d'âge, intégration bloquée, vidéo retirée : codes 100, 101, 150…) :
    // on ne la remontre plus et on passe au résumé qui suit, sans laisser l'élève devant un écran d'erreur
    if (d.event === 'onError') {
      const k = +card.dataset.k, it = F.seq[k];
      if (it && it.v) { const st = seenStore(); st.v[it.v.id] = Date.now(); save(); }
      stopVideo(card); card.classList.add('f-unavailable');
      $('.f-player', card).insertAdjacentHTML('beforeend', '<div class="f-unav">Cette vidéo n’est pas lisible ici (restriction de YouTube).<br>On passe au résumé…</div>');
      setTimeout(() => { if (F && F.active === k) { const nx = $(`.fcard[data-k="${k + 1}"]`, $('#f-track')); if (nx) $('#f-track').scrollTo({ top: nx.offsetTop, behavior: 'smooth' }); } }, 1400);
      return;
    }
    if (d.event === 'onStateChange') setState(info);
    if ((d.event === 'infoDelivery' || d.event === 'initialDelivery') && info && typeof info === 'object') {
      if ('playerState' in info) setState(info.playerState);
      if ('duration' in info && info.duration > 0) card.dataset.dur = info.duration;
      if ('currentTime' in info) { card.dataset.time = info.currentTime; updateSeek(card); }
      if ('muted' in info) {
        card.dataset.muted = info.muted ? '1' : '0';
        // son changé depuis le bouton haut-parleur de YouTube : notre bouton 🔊 suit
        const active = card.dataset.k === String(F.active), soundNow = !info.muted;
        if (active && card.dataset.state === '1' && soundNow !== F.sound) {
          F.sound = soundNow; feedSoundPref = soundNow;
          $$('[data-sound]', $('#f-track')).forEach(b => { b.textContent = soundNow ? '🔊' : '🔇'; });
          if (soundNow) card.classList.remove('needs-tap', 'sound-blocked');
        }
      }
    }
  });

  // ---------- Commandes du lecteur ----------
  const mmss = s => { s = Math.max(0, Math.floor(+s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  // met à jour la barre de progression (sauf pendant que tu la fais glisser)
  function updateSeek(card) {
    const seek = $('[data-seek]', card); if (!seek || card._dragging) return;
    const dur = +card.dataset.dur || 0, cur = +card.dataset.time || 0;
    if (dur > 0) { seek.max = dur; $('[data-dur]', card).textContent = mmss(dur); }
    seek.value = cur;
    $('[data-cur]', card).textContent = mmss(cur);
    seek.style.setProperty('--p', `${dur > 0 ? Math.min(100, cur / dur * 100) : 0}%`);
  }
  function seekTo(card, sec) {
    const dur = +card.dataset.dur || Infinity;
    sec = Math.max(0, Math.min(sec, dur - 0.5));
    ytCmd(card, 'seekTo', [sec, true]);
    card.dataset.time = sec; card._dragging = false; updateSeek(card);
  }
  function togglePlay(card) {
    if (!card || !card.classList.contains('playing')) return;
    const isPlaying = card.dataset.state ? card.dataset.state === '1' : !card.classList.contains('paused');
    card.classList.toggle('paused', isPlaying);
    const pp = $('[data-pp]', card); if (pp) pp.textContent = isPlaying ? '▶' : '⏸';
    ytCmd(card, isPlaying ? 'pauseVideo' : 'playVideo');
  }
  function ripple(card, txt, side) {
    const r = $('.f-ripple', card); if (!r) return;
    r.textContent = txt; r.className = `f-ripple show ${side < 0 ? 'left' : 'right'}`;
    clearTimeout(r._t); r._t = setTimeout(() => { r.className = 'f-ripple'; }, 650);
  }

  // Active le son sans mettre la vidéo en pause
  function soundOn(card) {
    if (!card || !card.classList.contains('playing')) return;
    const it = F.seq[+card.dataset.k]; if (!it) return;
    const t0 = Math.floor(+card.dataset.time || 0);
    // iPhone (Safari) : le son ne peut être activé QUE par un toucher dans le lecteur.
    // On ne touche donc pas à la vidéo (sinon Safari la met en pause) : on montre où toucher.
    if (document.documentElement.classList.contains('is-ios')) { card.classList.add('needs-tap'); return; }
    // 1. Voie rapide : remettre le son sans recharger (instantané quand le navigateur l'accepte)
    card.classList.add('sound-loading');
    ytCmd(card, 'unMute'); ytCmd(card, 'setVolume', [100]); ytCmd(card, 'playVideo');
    setTimeout(() => {
      if (!F || !card.isConnected || !card.classList.contains('playing')) return;
      if (card.dataset.state === '1' && card.dataset.muted === '0') { card.classList.remove('sound-loading'); return; }
      // 2. Le navigateur a mis en pause : on relance aussitôt avec le son, à la même seconde
      //    (ton toucher sur 🔊 vient d'autoriser la lecture sonore)
      mountVideo(card, it.v, { muted: false, start: t0 });
      const ifr = $('iframe', card);
      ifr.addEventListener('load', () => setTimeout(() => {
        if (F && card.isConnected && card.classList.contains('playing') && card.dataset.state !== '1') {
          card.classList.remove('sound-loading'); card.classList.add('needs-tap'); // dernier recours : toucher ▶
        }
      }, 3000), { once: true });
    }, 500);
  }

  function stopVideo(card) {
    const ifr = card && $('iframe', card);
    if (ifr) ifr.remove();
    if (card) card.classList.remove('playing');
  }

  function feedActivate(k) {
    if (!F || F.active === k) return;
    const track = $('#f-track');
    stopVideo($(`.fcard[data-k="${F.active}"]`, track));
    F.active = k;
    $('#f-prog').style.width = `${Math.round((k / Math.max(1, F.seq.length - 1)) * 100)}%`;
    const card = $(`.fcard[data-k="${k}"]`, track), it = F.seq[k];
    if (!card || !it) return;
    clearTimeout(F.seenTimer);
    if (it.type === 'story') { seenStore().s[`${F.date}:${it.i}`] = Date.now(); save(); }
    if (it.type === 'video') {
      const id = it.v.id;
      F.videos.add(id);
      // vue au bout de 3 secondes à l'écran : elle ne reviendra plus dans le fil
      F.seenTimer = setTimeout(() => {
        if (!F || F.active !== k) return;
        // l'info reliée n'est « vue » qu'une fois son résumé affiché (carte suivante)
        const st = seenStore(), firstTime = !st.v[id]; st.v[id] = Date.now(); st.vt[id] = [...feedTok(it.v.title)].slice(0, 12).join(' ');
        save();
        if (firstTime) quest('v');
      }, 3000);
      // Lecture automatique en muet (règle des navigateurs, iPhone compris) ; le bouton 🔊 active le son.
      // enablejsapi permet de piloter le lecteur (pause, son) depuis notre calque tactile.
      // Son déjà activé : on tente la lecture directement avec le son (le swipe compte comme un geste).
      // Si le navigateur refuse, on repasse en muet pour que la vidéo démarre quand même.
      const ios = document.documentElement.classList.contains('is-ios');
      // mode éco : pas de lecture automatique (on ne charge le lecteur YouTube que si tu touches ▶)
      if (ecoMode()) { card.classList.add('eco-wait'); return; }
      mountVideo(card, it.v, { muted: !F.sound || ios });
      if (F.sound && !ios) setTimeout(() => {
        if (!F || F.active !== k || !card.classList.contains('playing')) return;
        if (card.dataset.state !== '1') { mountVideo(card, it.v, { muted: true }); card.classList.add('sound-blocked'); }
      }, 2500);
    }
    if (it.type === 'end') finishFeed();
  }

  function finishFeed() {
    const key = `feed:${F.date}`;
    if (!F.done && !S.lessons[key]) {
      F.done = true; F.xp += 10; addXp(10); markActive();
      S.lessons[key] = { stars: 3, at: TODAY };
      save();
    }
    $('#f-xp').textContent = `XP ${F.xp}`;
    const nq = F.seq.filter(x => x.type === 'quiz').length;
    const el = $('#f-endstats');
    if (el) el.innerHTML = `${F.videos.size} vidéo${F.videos.size > 1 ? 's' : ''} vue${F.videos.size > 1 ? 's' : ''} · ${F.right}/${nq} bonnes réponses · <b>+${F.xp} XP</b><br>🔥 Série : ${streakNow()} jour${streakNow() > 1 ? 's' : ''}`;
    const next = F.day.lessons.findIndex((_, i) => !lessonState(`day:${F.date}:${i}`));
    const b = $('[data-feed-test]');
    if (b) { if (next < 0) b.textContent = '✓ Tests du jour bouclés'; b.dataset.next = next; b.disabled = next < 0; }
  }

  function closeFeed() {
    if (!F) return;
    $$('.fcard', $('#f-track')).forEach(stopVideo);
    if (feedObs) feedObs.disconnect();
    $('#f-track').innerHTML = '';
    $('#feed').hidden = true;
    if (!L) document.body.classList.remove('in-lesson');
    F = null;
    renderChrome();
  }

  function answerFlash(btn) {
    const card = btn.closest('.f-quiz'); if (!card || card.classList.contains('answered')) return;
    const it = F.seq[+card.dataset.k], ex = it.ex;
    const good = ex.t === 'vf' ? (ex.a ? 0 : 1) : ex.a, pick = +btn.dataset.c, ok = pick === good;
    card.classList.add('answered');
    $$('.f-choice', card).forEach(b => { const c = +b.dataset.c; if (c === good) b.classList.add('right'); else if (c === pick) b.classList.add('wrong'); });
    S.stats.answered++; F.answered++; answered(ok, 'feed', it, 'feed');
    seenStore().q[it.id] = Date.now();
    bumpSeen(it.orig || ex);   // cette formulation a servi : la prochaine fois, une autre
    if (ok) { S.stats.correct++; F.right++; F.xp += 5; addXp(5); sfx.ok(); }
    else {
      sfx.ko();
      if (!S.review.some(r => r.id === it.id)) S.review.push({ id: it.id, ex: it.orig || ex, from: `Fil du ${frDate(F.date)}`, at: TODAY });
    }
    markActive(); save();
    $('#f-xp').textContent = `XP ${F.xp}`;
    const ex_ = $('.f-expl', card);
    let score = '';
    if (it.block != null) {
      F.blk = F.blk || {}; const b = F.blk[it.block] = F.blk[it.block] || { right: 0 };
      if (ok) b.right++;
      if (it.n === it.of) score = `<br><b>🏁 Score du quiz : ${b.right}/${it.of}</b>`;
    }
    ex_.innerHTML = `<b>${ok ? '✓ Bien vu !' : '✕ Raté, la question part dans « À revoir ».'}</b>${ex.x ? ' ' + linkTerms(rich(ex.x)) : ''}${it.story != null ? primaryAfter(F.day.stories[it.story], F.date, it.story) + answerSources(F.day.stories[it.story]) : ''}${score}`;
    ex_.hidden = false;
  }

  function toggleSave(i) {
    const s = F.day.stories[i], key = savedKey(F.date, i);
    const at = S.saved.findIndex(x => x.key === key);
    if (at >= 0) S.saved.splice(at, 1);
    else { const l = storySources(s); S.saved.push({ key, date: F.date, title: s.title, tag: s.tag, source: l.map(x => x.name).join(', '), link: (l.find(x => x.url) || {}).url || '' }); }
    save();
    const b = $(`[data-save="${i}"]`, $('#f-track')), on = at < 0;
    if (b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? '❤️' : '🤍'; }
    if (on) sfx.pair();
  }

  $('#f-close').addEventListener('click', () => { location.hash = '#/home'; });
  // barre de progression : on suit le doigt, puis on saute à la position au relâchement
  $('#f-track').addEventListener('input', e => {
    const s = e.target.closest('[data-seek]'); if (!s) return;
    const card = s.closest('.f-video'); card._dragging = true;
    $('[data-cur]', card).textContent = mmss(s.value);
    s.style.setProperty('--p', `${+s.max > 0 ? s.value / s.max * 100 : 0}%`);
  });
  $('#f-track').addEventListener('change', e => {
    const s = e.target.closest('[data-seek]'); if (!s) return;
    seekTo(s.closest('.f-video'), +s.value);
  });
  $('#f-track').addEventListener('click', e => {
    const tap = e.target.closest('[data-tap]');
    if (tap) { // toucher : pause / lecture · double-tap sur un côté : -5 s / +5 s
      const card = tap.closest('.f-video'); if (!card || !card.classList.contains('playing')) return;
      const rect = tap.getBoundingClientRect(), x = e.clientX - rect.left, now = Date.now();
      const side = x < rect.width / 3 ? -1 : x > rect.width * 2 / 3 ? 1 : 0;
      const last = F.lastTap;
      if (side && last && last.k === card.dataset.k && last.side === side && now - last.t < 320) {
        clearTimeout(F.tapTimer); F.lastTap = null;
        seekTo(card, (+card.dataset.time || 0) + side * 5);
        ripple(card, side < 0 ? '⏪ 5 s' : '5 s ⏩', side);
        return;
      }
      F.lastTap = { t: now, side, k: card.dataset.k };
      clearTimeout(F.tapTimer);
      // sur les côtés, on attend un éventuel 2e toucher avant de mettre en pause
      F.tapTimer = setTimeout(() => togglePlay(card), side ? 300 : 0);
      return;
    }
    // vidéo pas encore chargée (mode éco, ou lecture automatique bloquée) : toucher ▶ la lance
    const idle = e.target.closest('.f-player');
    if (idle) {
      const card = idle.closest('.f-video'), it = card && F.seq[+card.dataset.k];
      if (card && it && !card.classList.contains('playing')) { card.classList.remove('eco-wait'); mountVideo(card, it.v, { muted: !F.sound || document.documentElement.classList.contains('is-ios') }); return; }
    }
    const pp = e.target.closest('[data-pp]');
    if (pp) { togglePlay(pp.closest('.f-video')); return; }
    const nat = e.target.closest('[data-native]');
    if (nat) { // libère le lecteur YouTube : toutes ses commandes deviennent touchables
      const card = nat.closest('.f-video'), on = !card.classList.contains('native');
      card.classList.toggle('native', on); nat.setAttribute('aria-pressed', on);
      return;
    }
    const snd = e.target.closest('[data-sound]');
    if (snd) { // son activé / coupé, mémorisé pour les vidéos suivantes
      F.sound = !F.sound; feedSoundPref = F.sound;
      $$('[data-sound]', $('#f-track')).forEach(b => { b.textContent = F.sound ? '🔊' : '🔇'; });
      const card = snd.closest('.f-video');
      if (card) card.classList.remove('sound-blocked');
      if (F.sound) soundOn(card);
      else ytCmd(card, 'mute');   // couper le son ne met jamais en pause
      return;
    }
    const sh = e.target.closest('[data-sheet]');
    if (sh) { // ouvre / ferme « L'essentiel » sur la carte vidéo
      const card = sh.closest('.f-video'), sheet = card && $('.f-sheet', card);
      if (sheet) { sheet.hidden = !sheet.hidden; card.classList.toggle('sheet-open', !sheet.hidden); }
      return;
    }
    if (e.target.closest('[data-feed-replay]')) { openFeed(F.date, true); return; }
    const c = e.target.closest('.f-choice'); if (c) { answerFlash(c); return; }
    const s = e.target.closest('[data-save]'); if (s) { toggleSave(+s.dataset.save); return; }
    if (e.target.closest('[data-feed-close]')) { location.hash = '#/home'; return; }
    const t = e.target.closest('[data-feed-test]');
    if (t && !t.disabled) { const k = `day:${F.date}:${t.dataset.next}`; location.hash = '#/home'; setTimeout(() => startLesson(k), 50); }
  });
  document.addEventListener('keydown', e => {
    if (!F || L) return;
    const track = $('#f-track');
    if (e.key === 'Escape') { location.hash = '#/home'; return; }
    if (['ArrowDown', 'PageDown', 'j', ' '].includes(e.key)) { e.preventDefault(); track.scrollBy({ top: track.clientHeight, behavior: 'smooth' }); }
    if (['ArrowUp', 'PageUp', 'k'].includes(e.key)) { e.preventDefault(); track.scrollBy({ top: -track.clientHeight, behavior: 'smooth' }); }
  });

  // ---------- Appli installable (PWA) ----------
  let installEvt = null;
  const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  // iPhone : marque l'appli installée pour réserver la place de l'encoche et de l'heure
  if (isStandalone()) document.documentElement.classList.add('is-standalone');
  if (isIOSDevice()) document.documentElement.classList.add('is-ios');
  function isIOSDevice() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; refreshInstall(); });
  window.addEventListener('appinstalled', () => { installEvt = null; refreshInstall(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {}));
  }
  function installCard() {
    if (isStandalone() || !location.protocol.startsWith('http')) return '';
    if (installEvt) return `<div class="card install"><div class="install-ico">📲</div><div><h4>Installe Scoop sur ton téléphone</h4><p class="muted" style="font-size:14px">Une icône sur l'écran d'accueil, plein écran, et ça marche hors ligne.</p></div><button class="btn small primary" id="b-install">Installer</button></div>`;
    if (isIOS()) return `<div class="card install"><div class="install-ico">📲</div><div><h4>Installe Scoop sur ton iPhone</h4><p class="muted" style="font-size:14px">Dans Safari, touche <b>Partager</b> <span aria-hidden="true">⬆️</span>, puis <b>« Sur l'écran d'accueil »</b>.</p></div></div>`;
    return '';
  }
  function refreshInstall() {
    $$('[data-install-slot]').forEach(el => { el.innerHTML = installCard(); });
  }
  document.addEventListener('click', async e => {
    if (!e.target.closest('#b-install') || !installEvt) return;
    installEvt.prompt();
    try { await installEvt.userChoice; } catch (_) { /* ignore */ }
    installEvt = null; refreshInstall();
  });

  // ---------- Modules (simulateur d'entretien IA, recherche de concours…) ----------
  // Chaque module (js/ai.js, js/oral.js, js/concours.js) s'enregistre dans window.SCOOP_MODULES
  // et reçoit cette « boîte à outils ».
  const ctx = {
    $, $$, esc, rich, shuffle, norm, pad, ymd, parseYmd, addDays, frDate, TODAY, DATE_RE, sfx, confetti,
    get S() { return S; }, save, addXp, markActive, renderChrome, route, level,
    PREPA, UNITS, startLesson: k => startLesson(k), usedUp: (ex, id) => usedUp(ex, id), storyHint: (day, k) => storyHint(day, k),
    currentDay: () => (CURRENT && DAYS[CURRENT]) || null,
    // ajoute un onglet à la Prépa (après l'onglet `after`) ; view() renvoie le HTML
    addPrepaTab(id, ico, label, view, after) {
      const at = Math.max(0, PREPA_TABS.findIndex(t => t[0] === after)) + 1;
      PREPA_TABS.splice(at, 0, [id, ico, label]); EXT.tabs[id] = view;
    },
    // HTML ajouté EN HAUT d'un onglet existant
    prependPrepaTab(id, view) { EXT.top[id] = view; },
    // leçon « kind:… » : fn(key, a, b) renvoie { key, mode, title, color, context, exercises }
    addLesson(kind, fn) { EXT.lessons[kind] = fn; },
    addRoute(name, fn) { EXT.routes[name] = fn; },
    onReady(fn) { EXT.ready.push(fn); },            // une fois les éditions chargées
    addHomeBlock(fn) { EXT.home.push(fn); },        // bloc HTML ajouté sur l'accueil
    addActuBlock(fn) { EXT.actu.push(fn); },        // bloc HTML ajouté en haut de l'Actu (sous le sommaire)
    addProfileTop(fn) { EXT.profileTop.push(fn); }, // bloc HTML en haut du Profil (avant les réglages)
    setAccountBlock(fn) { EXT.account = fn; },     // carte du compte, tout en haut du Profil
    onAnswer(fn) { EXT.onAnswer.push(fn); },
    setGlossLinker(fn) { EXT.gloss = fn; },
    setStoryBar(fn) { EXT.storyBar = fn; },         // ligne « me tester » affichée sous chaque info
    addAction(fn) { EXT.actions.push(fn); },
    addProfileBlock(view, bind) { EXT.profile.push([view, bind]); },   // bloc de réglages ajouté au profil
    setDayWriter(fn) { EXT.dayWrite = fn; },       // fn(day, indexLeçon) → exercices d'écriture ajoutés à la leçon du jour
    addTrainItem(fn) { EXT.train.push(fn); },       // carte d'entraînement : fn() → { k, o, ico, title, sub, start|href, hot } ou null        // propose « la prochaine action » de l'accueil
    get INDEX() { return INDEX; }, DAYS, getDay, get CURRENT() { return CURRENT; },
    // charge les n dernières éditions (recherche, mémoire, rappels)
    async loadDays(n = 14) { return (await Promise.all(INDEX.slice(0, n).map(d => getDay(d.date)))).filter(Boolean); }
  };
  (window.SCOOP_MODULES || []).forEach(m => { try { m(ctx); } catch (e) { console.error('Module Scoop :', e); } });

  // ---------- Accès anticipé : écran d'accueil + code ----------
  // Le code est un simple portail d'accueil (il est lisible dans le code de la page) : il sert à l'effet « accès privé »
  // et à compter les entrées, pas à protéger quoi que ce soit. À changer ici.
  const ACCESS_CODE = 'SCOOP2027';
  const INSTAGRAM = 'by.naufrage';
  const GOATCOUNTER = 'scoopfr';      // code GoatCounter (ex. 'scoop' pour scoop.goatcounter.com). Vide = aucune statistique.
  const ACCESS_KEY = 'scoop.access';
  const hasAccess = () => { try { return localStorage.getItem(ACCESS_KEY) === '1'; } catch (e) { return true; } };   // stockage bloqué : on n'enferme personne
  const grantAccess = () => { try { localStorage.setItem(ACCESS_KEY, '1'); } catch (e) { /* ignore */ } };
  const alreadyUser = () => S.xp > 0 || S.stats.answered > 0 || !!S.last;   // les utilisateurs existants entrent directement

  // Statistiques anonymes (GoatCounter : sans cookie, sans donnée personnelle). Seulement des visites et des événements.
  let gcLoaded = false;
  // page suivie : rubrique + sous-page (« /learn/prepa », « /learn/culture »…), sans les dates ni les numéros d'info
  // (« /day/edition » pour une édition passée) ; une ancre dans la page (#archives) n'est pas une page
  function pagePath() {
    const h = location.hash || '#/home';
    if (!h.startsWith('#/')) return null;
    const [v, a] = h.slice(2).split('/');
    if (!v) return '/home';
    if (['day', 'feed'].includes(v)) return a ? `/${v}/edition` : `/${v}`;
    if (['search', 'lesson'].includes(v)) return `/${v}`;
    return a ? `/${v}/${decodeURIComponent(a).replace(/[^\w-]/g, '').slice(0, 30)}` : `/${v}`;
  }
  function track(path, title, event) {
    if (!path && !pagePath()) return;
    try { if (gcLoaded && window.goatcounter && window.goatcounter.count && S.settings.stats !== false) window.goatcounter.count({ path: path || pagePath(), title: title || '', event: !!event }); } catch (e) { /* ignore */ }
  }
  function initStats() {
    if (!GOATCOUNTER || gcLoaded || S.settings.stats === false || !hasAccess()) return;
    window.goatcounter = { no_onload: true, endpoint: `https://${GOATCOUNTER}.goatcounter.com/count` };
    const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js';
    s.onload = () => { gcLoaded = true; track(); };
    document.head.appendChild(s);
  }
  window.addEventListener('hashchange', () => track());

  function showWelcome(done) {
    window.__scoopReady = true;
    const el = document.createElement('section');
    el.id = 'welcome'; el.className = 'welcome'; el.setAttribute('aria-label', 'Bienvenue sur Scoop');
    el.innerHTML = `<div class="wl-inner">
      <span class="wl-badge">Accès anticipé</span>
      <div class="wl-logo"><span class="wl-mark">S</span><span class="wl-word">scoop<i>.</i></span></div>
      <h1 class="wl-line">S'informer en s'amusant.</h1>
      <p class="wl-sub">L'actu du jour en leçons, et le concours des écoles de journalisme en ligne de mire.</p>
      <form class="wl-form" novalidate>
        <label for="wl-code">Ton code d'accès</label>
        <input id="wl-code" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE" maxlength="40">
        <p class="wl-err" role="alert" hidden>Ce code n'est pas bon. Demande-le en message privé sur Instagram.</p>
        <button class="wl-btn" type="submit">Entrer</button>
      </form>
      <p class="wl-dm">Pas encore de code ? Scoop est en accès anticipé : écris-moi en <b>message privé</b> sur Instagram pour l'obtenir.</p>
      <a class="wl-insta" href="https://www.instagram.com/${INSTAGRAM}/" target="_blank" rel="noopener">📩 @${INSTAGRAM} sur Instagram</a>
      ${GOATCOUNTER ? `<label class="wl-stats"><input type="checkbox" id="wl-stats" checked><span>Compter ma visite dans les statistiques anonymes (aucune donnée personnelle, pas de cookie).</span></label>` : ''}
      <p class="wl-credit">conçu par <b>by.naufrage</b></p>
    </div>`;
    document.body.appendChild(el);
    document.body.classList.add('in-welcome');
    const form = $('form', el), inp = $('#wl-code', el), err = $('.wl-err', el);
    setTimeout(() => inp.focus(), 80);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const v = inp.value.toUpperCase().replace(/\s+/g, '');
      if (v === ACCESS_CODE) {
        grantAccess();
        const cb = $('#wl-stats', el); if (cb) { S.settings.stats = cb.checked; save(); }
        el.classList.add('out'); document.body.classList.remove('in-welcome');
        setTimeout(() => el.remove(), 350);
        sfx.end(); done(); track('/event/acces-code-ok', 'Entrée avec le code', true);
      } else {
        err.hidden = false; form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); sfx.ko(); inp.select();
      }
    });
    inp.addEventListener('input', () => { err.hidden = true; });
  }

  // ---------- Démarrage ----------
  async function init() {
    try { await loadScript(`data/days/index.js?t=${Date.now()}`); } catch (e) { /* pas encore d'édition */ }
    INDEX = (window.SCOOP_DAYS_INDEX || [])
      .map(d => typeof d === 'string' ? { date: d } : d)
      .filter(d => d && DATE_RE.test(d.date))
      .sort((a, b) => b.date.localeCompare(a.date));
    CURRENT = (INDEX.find(d => d.date <= TODAY) || INDEX[INDEX.length - 1] || {}).date || null;
    if (CURRENT) await getDay(CURRENT);
    await loadLive();
    if (!hasAccess() && alreadyUser()) grantAccess();   // anciens utilisateurs : pas d'écran de code
    if (hasAccess()) { initStats(); route(); }
    else showWelcome(() => { initStats(); route(); });
    EXT.ready.forEach(f => { Promise.resolve().then(f).catch(e => console.error('Module Scoop :', e)); });
  }
  init();
})();
