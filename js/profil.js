/* =========================================================
   Scoop — « Quel journaliste es-tu ? » + mission de la semaine
   - Test : 12 mises en situation (pas d'adjectifs) → un profil principal et un secondaire, un support, un thème.
     Outil d'orientation, pas un test psychologique validé : l'app le dit.
   - Mission de la semaine (leçon « mission:<lundi> ») : une production selon le profil, sur une info vérifiée
     de l'édition (dossier : dépêche + articles), avec brouillon gardé et vérifications automatiques.
     Une semaine sur quatre, la mission sort de la zone de confort (les concours attendent de la polyvalence).
   Données : S.jprof = { at, scores, main, second, support, theme } · S.jmissions = { <lundi>: date }
   ========================================================= */
(window.SCOOP_MODULES = window.SCOOP_MODULES || []).push(ctx => {
  'use strict';
  const { $, esc, rich, frDate, TODAY, parseYmd, ymd } = ctx;
  const S = () => ctx.S;

  // ------------------------------------------------------------ les 6 profils
  const PROF = {
    terrain: { ico: '🥾', name: 'Reporter de terrain', line: 'Tu vas voir, tu écoutes, tu racontes ce que tu as vu.', does: 'Reportages, témoignages, ambiances : tu pars là où ça se passe et tu fais parler les gens concernés.', formats: 'Reportage, témoignage, carnet de route, duplex.', work: 'Varier tes sources (une personne concernée, un responsable, un expert) et toujours vérifier ce qu\'on te dit.', oral: 'Pourquoi le terrain plutôt que le bureau ? Racontez une rencontre qui vous a marqué.' },
    enquete: { ico: '🔎', name: 'Enquêteur·rice', line: 'Tu veux savoir ce qu\'on ne dit pas, preuves à l\'appui.', does: 'Enquêtes, révélations, investigations : tu remontes les pistes, tu cherches les documents et les sources primaires.', formats: 'Enquête, révélation, fact-checking, long format.', work: 'Distinguer ce qui est établi de ce qui reste à prouver, et protéger tes sources.', oral: 'Sur quel sujet aimeriez-vous enquêter, et par où commenceriez-vous ?' },
    decrypt: { ico: '📊', name: 'Décrypteur·rice', line: 'Tu rends clair ce qui est compliqué.', does: 'Explications, chiffres, « ce qu\'il faut comprendre » : tu aides le public à saisir un mécanisme.', formats: 'Décryptage, questions-réponses, infographie, data.', work: 'Toujours sourcer un chiffre, et dire aussi ce qu\'on ne sait pas.', oral: 'Expliquez-nous en une minute un sujet compliqué de l\'actualité.' },
    recit: { ico: '🖋️', name: 'Conteur·se', line: 'Tu racontes des histoires vraies à hauteur d\'humain.', does: 'Portraits, récits, longs formats : tu fais comprendre l\'actu à travers des personnes.', formats: 'Portrait, récit, grand format, podcast narratif.', work: 'Ne jamais romancer : chaque détail doit être vrai et vérifiable.', oral: 'Quel portrait aimeriez-vous écrire, et pourquoi cette personne ?' },
    chaud: { ico: '⚡', name: 'Journaliste d\'actu chaude', line: 'Tu aimes l\'info qui tombe et la course contre la montre.', does: 'Desk, brèves, direct, alertes : tu vérifies vite et tu publies juste.', formats: 'Brève, direct, alerte, flash, revue de presse.', work: 'La vitesse sans l\'erreur : attribuer chaque information, corriger vite.', oral: 'Une info tombe sans confirmation : que faites-vous ?' },
    special: { ico: '🎯', name: 'Spécialiste', line: 'Tu connais un domaine par cœur et tu veux le suivre de près.', does: 'Rubrique spécialisée (sport, culture, sciences, international…) : analyses, chroniques, suivi d\'un secteur.', formats: 'Chronique, analyse, critique, interview d\'expert.', work: 'Rester journaliste dans ta spécialité : vérifier, garder ta distance avec les acteurs du milieu.', oral: 'Pourquoi ce domaine, et comment éviter d\'en devenir le porte-parole ?' }
  };
  const SUPPORT = { ecrit: '📝 Écrit', son: '🎙️ Son (radio, podcast)', image: '📷 Image (photo)', video: '🎬 Vidéo' };
  const FORMATS = { ecrit: '📝 Écrit', son: '🎙️ Podcast / audio', video: '🎬 Vidéo', image: '📷 Photo', revue: '📰 Revue de presse' };
  // profil modifiable : plusieurs types et plusieurs formats (le test fait une première proposition, l'élève la change)
  const norm = p => { if (!p) return p; if (!Array.isArray(p.types) || !p.types.length) p.types = [p.main, p.second].filter(Boolean); if (!Array.isArray(p.formats) || !p.formats.length) p.formats = [p.support || 'ecrit']; return p; };
  const THEMES = { politique: ['🏛️ Politique', ['Politique']], international: ['🌍 International', ['Monde', 'Europe']], societe: ['👥 Société', ['Société', 'Justice']], economie: ['💶 Économie', ['Économie']], culture: ['🎭 Culture et médias', ['Culture', 'Médias']], sport: ['⚽ Sport', ['Sport']], sciences: ['🔬 Sciences et environnement', ['Sciences', 'Climat']] };

  // ------------------------------------------------------------ les 12 situations
  // chaque réponse : [texte, profil ou { support | theme }]
  const Q = [
    ['Une usine ferme dans ta ville à 18 h. Que fais-tu en premier ?', [['Je vais devant l\'usine parler aux salariés.', 'terrain'], ['Je cherche les comptes de l\'entreprise et les aides publiques reçues.', 'enquete'], ['J\'explique en 5 points pourquoi les usines ferment dans la région.', 'decrypt'], ['Je raconte l\'histoire d\'une famille touchée.', 'recit']]],
    ['Ta journée de travail idéale ?', [['Partir à l\'aube sur un événement.', 'terrain'], ['Fouiller des archives et des documents.', 'enquete'], ['Traiter en direct les infos qui tombent.', 'chaud'], ['Suivre de près un seul domaine que tu connais par cœur.', 'special']]],
    ['L\'article que tu lis jusqu\'au bout ?', [['Un grand reportage au bout du monde.', 'terrain'], ['Une révélation qui fait tomber quelqu\'un.', 'enquete'], ['« Comprendre en 3 minutes » un sujet compliqué.', 'decrypt'], ['Le portrait d\'une personne inconnue.', 'recit']]],
    ['On te donne une semaine entière pour un seul sujet. Tu…', [['… remontes la piste d\'un document.', 'enquete'], ['… rencontres dix personnes concernées.', 'terrain'], ['… écris le long récit d\'une vie.', 'recit'], ['… deviens incollable sur le sujet.', 'special']]],
    ['Ce qui t\'agace le plus dans l\'actu ?', [['Qu\'on ne voie jamais les gens concernés.', 'terrain'], ['Qu\'on ne sache pas qui paie ou qui cache quoi.', 'enquete'], ['Que personne ne comprenne les chiffres.', 'decrypt'], ['Qu\'on arrive après tout le monde sur l\'info.', 'chaud']]],
    ['Une info tombe, sans confirmation officielle. Tu…', [['… vérifies vite et publies dès que c\'est sûr.', 'chaud'], ['… creuses plusieurs jours avant d\'écrire.', 'enquete'], ['… expliques ce qu\'on sait et ce qu\'on ignore.', 'decrypt'], ['… pars chercher des témoins.', 'terrain']]],
    ['Ton outil préféré ?', [['Un carnet et de bonnes chaussures.', 'terrain'], ['Un tableur et des données.', 'decrypt'], ['Un téléphone plein de contacts.', 'enquete'], ['Une plume, pour bien raconter.', 'recit']]],
    ['Le format que tu aimerais signer ?', [['Une brève publiée la première.', 'chaud'], ['Un grand format de 30 000 signes.', 'recit'], ['Une explication avec graphiques.', 'decrypt'], ['Une chronique de spécialiste.', 'special']]],
    ['Sujet imposé : « les jeunes et le logement ». Tu…', [['… suis une étudiante pendant sa recherche.', 'recit'], ['… compares loyers, aides et chiffres.', 'decrypt'], ['… enquêtes sur des marchands de sommeil.', 'enquete'], ['… passes une soirée dans une résidence étudiante.', 'terrain']]],
    ['Face à la pression, tu préfères…', [['… l\'adrénaline du bouclage.', 'chaud'], ['… le temps de bien raconter.', 'recit'], ['… être celui à qui on demande d\'expliquer.', 'decrypt'], ['… être reconnu comme expert d\'un domaine.', 'special']]],
    ['Ton support préféré ?', Object.keys(SUPPORT).map(k => [SUPPORT[k], { support: k }])],
    ['Le thème qui te fait vibrer ?', Object.keys(THEMES).map(k => [THEMES[k][0], { theme: k }])]
  ];

  // ------------------------------------------------------------ calcul du profil
  function compute(ans) {
    const sc = {}; Object.keys(PROF).forEach(k => { sc[k] = 0; });
    let support = 'ecrit', theme = 'societe';
    ans.forEach((a, i) => { const v = Q[i] && Q[i][1][a] && Q[i][1][a][1]; if (!v) return; if (typeof v === 'string') sc[v]++; else if (v.support) support = v.support; else if (v.theme) theme = v.theme; });
    // la spécialité compte double si le thème est choisi (elle n'apparaît que dans 4 situations)
    const order = Object.keys(sc).sort((a, b) => sc[b] - sc[a]);
    const total = Object.values(sc).reduce((x, y) => x + y, 0) || 1;
    return { at: TODAY, scores: sc, pct: Object.fromEntries(order.map(k => [k, Math.round(sc[k] / total * 100)])), main: order[0], second: order[1], support, theme };
  }

  // ------------------------------------------------------------ page du test
  let T = null;   // { i, ans }
  const route = '#/quel-journaliste';
  function viewResult(p) {
    p = norm(p);
    const m = PROF[p.types[0]] || PROF[p.main], s2 = PROF[p.second];
    return `<div class="kicker">Ton profil de journaliste</div>
      <div class="card jt-res"><div class="jt-big">${m.ico}</div><h1 class="jt-name">${esc(m.name)}</h1><p class="jt-line">${esc(m.line)}</p>
        <p class="jt-also">Et aussi : <b>${s2.ico} ${esc(s2.name)}</b> · ${esc(SUPPORT[p.support])} · ${esc(THEMES[p.theme][0])}</p></div>
      <div class="card"><h3 class="pp-h">Ce que tu ferais</h3><p class="pp-p">${esc(m.does)}</p>
        <h3 class="pp-h">Les formats</h3><p class="pp-p">${esc(m.formats)}</p>
        <h3 class="pp-h">À travailler</h3><p class="pp-p">${esc(m.work)}</p>
        <h3 class="pp-h">🎤 Question de jury à préparer</h3><p class="pp-p">« ${esc(m.oral)} »</p></div>
      <div class="card"><h3 class="pp-h">Ta répartition</h3>${Object.keys(p.pct).map(k => `<div class="pp-sk"><span class="pp-skl">${PROF[k].ico} ${esc(PROF[k].name)}</span><span class="pp-bar"><i style="width:${p.pct[k]}%"></i></span><b>${p.pct[k]} %</b><small></small></div>`).join('')}</div>
      <div class="card"><h3 class="pp-h">📝 Mes missions de la semaine <small class="muted">(3 au choix)</small></h3>${missionsBlock()}</div>
      <div class="card"><h3 class="pp-h">✏️ Modifier mon profil</h3><p class="pp-p">Tu n'es pas enfermé dans un type : coche tous ceux que tu veux essayer, et tous les formats que tu veux pratiquer. Tes missions tournent entre eux.</p>
        <h4 class="jt-h4">Mes types de journalisme</h4><div class="cc-chips">${Object.keys(PROF).map(k => `<button type="button" class="cc-chip ${p.types.includes(k) ? 'on' : ''}" data-jtype="${k}" aria-pressed="${p.types.includes(k)}">${PROF[k].ico} ${esc(PROF[k].name)}</button>`).join('')}</div>
        <h4 class="jt-h4">Mes formats</h4><div class="cc-chips">${Object.keys(FORMATS).map(k => `<button type="button" class="cc-chip ${p.formats.includes(k) ? 'on' : ''}" data-jfmt="${k}" aria-pressed="${p.formats.includes(k)}">${esc(FORMATS[k])}</button>`).join('')}</div></div>
      <div class="pp-plan"><button class="pp-do" data-jt-redo>↺ Refaire le test</button></div>
      <p class="pp-note">Un outil d'orientation, pas un test psychologique : il montre une tendance, qui peut changer. Refais-le dans quelques mois. Profil calculé le ${esc(frDate(p.at, { day: 'numeric', month: 'long' }))}.</p>`;
  }
  function viewQuestion() {
    const [q, opts] = Q[T.i];
    return `<div class="kicker">Quel journaliste es-tu ? · ${T.i + 1}/${Q.length}</div>
      <div class="jt-prog"><i style="width:${Math.round(T.i / Q.length * 100)}%"></i></div>
      <h1 class="jt-q">${esc(q)}</h1>
      <div class="jt-opts">${opts.map(([t], k) => `<button class="jt-opt" data-jt="${k}">${esc(t)}</button>`).join('')}</div>
      ${T.i ? '<button class="jt-back" data-jt-back>← Question précédente</button>' : ''}`;
  }
  function viewTest() {
    const p = S().jprof;
    if (!T && p) return viewResult(p);
    if (!T) T = { i: 0, ans: [] };
    return viewQuestion();
  }
  ctx.addRoute('quel-journaliste', () => `<div class="jt">${viewTest()}</div>`);
  const redraw = html => { const el = $('.jt'); if (el) { el.innerHTML = html; window.scrollTo(0, 0); } };
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-jt]');
    if (o && T) {
      T.ans[T.i] = +o.dataset.jt; T.i++;
      if (T.i >= Q.length) { const p = compute(T.ans); S().jprof = p; ctx.save(); T = null; redraw(viewResult(p)); ctx.sfx && ctx.sfx.end && ctx.sfx.end(); }
      else redraw(viewQuestion());
      return;
    }
    if (e.target.closest('[data-jt-back]') && T && T.i > 0) { T.i--; redraw(viewQuestion()); return; }
    // modifier ses types et ses formats (au moins un de chaque reste coché)
    const ty = e.target.closest('[data-jtype]'), fm = e.target.closest('[data-jfmt]');
    if ((ty || fm) && S().jprof) {
      const p = norm(S().jprof), key = ty ? 'types' : 'formats', v = ty ? ty.dataset.jtype : fm.dataset.jfmt;
      const has = p[key].includes(v);
      if (has && p[key].length === 1) return;
      p[key] = has ? p[key].filter(x => x !== v) : [...p[key], v];
      ctx.save(); const y = window.scrollY; redraw(viewResult(p)); window.scrollTo(0, y); return;
    }
    if (e.target.closest('[data-jt-redo]')) { T = { i: 0, ans: [] }; if (location.hash !== route) location.hash = route; else redraw(viewQuestion()); }
  });

  // ------------------------------------------------------------ mission de la semaine
  const weekId = () => { const d = parseYmd(TODAY), w = (d.getDay() + 6) % 7; return ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() - w)); };
  const weekNo = w => Math.floor(parseYmd(w).getTime() / (7 * 864e5));
  const OPP = { terrain: 'decrypt', enquete: 'chaud', decrypt: 'terrain', recit: 'chaud', chaud: 'recit', special: 'terrain' };
  const CLICHES = ['une page se tourne', 'sans précédent', 'à l\'heure où', 'force est de constater', 'il va sans dire', 'plus que jamais', 'de nos jours'];
  const noCliche = { l: 'Aucune formule toute faite', test: (u, raw) => !CLICHES.some(c => String(raw).toLowerCase().includes(c)) };
  const sourced = n => ({ l: `Au moins ${n} information${n > 1 ? 's' : ''} attribuée${n > 1 ? 's' : ''} (« selon », « explique », guillemets…)`, test: (u, raw) => (String(raw).match(/\b(selon|explique|raconte|confie|précise|indique|affirme|d’après|d'après)\b|«/gi) || []).length >= n });
  const hasNum = { l: 'Au moins un chiffre ou une date', test: (u, raw) => /\d/.test(raw) };
  // Un reportage de terrain doit pouvoir se faire près de chez soi : on ne prend que des infos qui ont des effets
  // concrets en France (pas « Kim Jong-un en visite en Chine »). Le thème choisi passe en premier quand c'est possible.
  const LOCAL_TAGS = ['Société', 'Économie', 'Climat', 'Culture', 'Sport', 'Justice', 'Politique', 'Sciences'];
  const PISTES = {
    'Société': 'une association, un service public, des habitants concernés', 'Économie': 'une entreprise, des salariés, des commerçants, un syndicat',
    'Climat': 'un agriculteur, une collectivité, une association environnementale', 'Culture': 'un lieu culturel, des artistes, des spectateurs',
    'Sport': 'un club amateur, des licenciés, des supporters, un éducateur sportif', 'Justice': 'un avocat, une association d\'aide aux victimes, des habitants concernés',
    'Politique': 'des élus locaux, des militants, des électeurs', 'Sciences': 'un laboratoire, des chercheurs, des étudiants'
  };
  function pickStory(p, w, prof, off = 0) {
    const d = ctx.currentDay(); if (!d) return null;
    const tags = THEMES[p.theme] ? THEMES[p.theme][1] : [];
    let pool = d.stories, why = '';
    if (prof === 'terrain') {
      const local = d.stories.filter(s => LOCAL_TAGS.includes(s.tag) && /France|français|française|Paris|Assemblée|Sénat|région|ville|commune|départ/i.test(`${s.title} ${s.text}`) || ['Société', 'Économie', 'Climat', 'Culture', 'Sport'].includes(s.tag));
      const themed = local.filter(s => tags.includes(s.tag));
      pool = themed.length ? themed : local.length ? local : d.stories;
      if (!themed.length && local.length) why = `Ton thème (${THEMES[p.theme][0].replace(/^\S+\s/, '')}) se prête mal au terrain cette semaine : voici une info que tu peux aller couvrir près de chez toi.`;
    } else if (prof === 'revue') {
      const rich3 = d.stories.filter(s => (s.sources || []).length >= 3);
      const themed = rich3.filter(s => tags.includes(s.tag));
      pool = themed.length ? themed : rich3.length ? rich3 : d.stories;
    } else {
      const themed = d.stories.filter(s => tags.includes(s.tag));
      pool = themed.length ? themed : d.stories;
    }
    const s = pool[(weekNo(w) + off) % pool.length] || null;
    return s ? { s, why } : null;
  }
  // production selon le profil (texte écrit) ; le support la transforme ensuite (audio, vidéo, photo)
  const MISSION = {
    terrain: s => ({ name: 'Reportage', max: 3500, consigne: `Rédige un **reportage** sur **l'angle local** de cette info : qui, près de chez toi, la vit ou peut en parler ? Pistes : ${PISTES[s.tag] || 'une association, un professionnel, des habitants concernés'}. Un titre sur la 1re ligne, ton angle en question sur la 2e, puis ton texte (3 500 signes maximum). Rencontre ou appelle **3 personnes** : une personne concernée, un responsable, un expert.`, facts: [{ l: 'Un angle formulé en question au début', test: (u, raw) => /\?/.test(String(raw).slice(0, 400)) }, sourced(3), hasNum, noCliche], crit: ['J\'ai rencontré ou joint mes sources moi-même', 'Chaque fait est attribué', 'Mon angle est une vraie question', 'Mes sources sont variées'] }),
    enquete: s => ({ name: 'Note d\'enquête', max: 2500, consigne: `Rédige une **note d'enquête** (2 500 signes maximum) en trois parties : **Ce qui est établi** (avec les sources de l'info), **Ce qui reste à prouver**, **Mes pistes** (documents à demander, source primaire à consulter, personnes à interroger).`, facts: [{ l: 'Les trois parties : établi / à prouver / pistes', test: (u, raw) => /établi/i.test(raw) && /prouver/i.test(raw) && /piste/i.test(raw) }, sourced(2), { l: 'Un document ou une source primaire cité', test: (u, raw) => /\b(document|rapport|décision|arrêt|communiqué|source primaire|registre|compte)\b/i.test(raw) }, noCliche], crit: ['Je sépare clairement le prouvé du supposé', 'Mes pistes sont concrètes et réalisables', 'Je n\'accuse personne sans preuve', 'Je cite la source primaire à consulter'] }),
    decrypt: s => ({ name: 'Décryptage', max: 2500, consigne: `Rédige un **« Ce qu'il faut comprendre »** en **5 questions-réponses** (2 500 signes maximum) : chaque question sur une ligne, suivie d'une réponse courte, avec au moins un chiffre-clé sourcé.`, facts: [{ l: 'Au moins 5 questions', test: (u, raw) => (String(raw).match(/\?/g) || []).length >= 5 }, hasNum, sourced(1), noCliche], crit: ['Un lecteur pressé comprend l\'essentiel', 'Chaque chiffre a sa source', 'Je dis aussi ce qu\'on ne sait pas', 'Pas de jargon sans explication'] }),
    recit: s => ({ name: 'Portrait', max: 2500, consigne: `Écris le **portrait** d'un acteur de cette info (2 500 signes maximum), uniquement à partir de **faits vérifiés** (le dossier ci-contre, et ce que tu as recueilli toi-même) : une scène d'ouverture, un détail concret, ce que cette personne fait dans l'actu.`, facts: [{ l: 'Un nom propre (la personne du portrait)', test: (u, raw) => /\s[A-ZÉÈÀ][\p{L}]{2,}/u.test(String(raw).slice(1)) }, hasNum, sourced(1), noCliche], crit: ['Rien n\'est inventé ni romancé', 'Une scène ouvre le portrait', 'Un détail que personne d\'autre n\'a', 'Le lien avec l\'actu est clair'] }),
    chaud: s => ({ name: 'Brève en 20 minutes', max: 600, consigne: `Rédige en **20 minutes chrono** une **brève** de 600 signes maximum : l'essentiel dans la première phrase (qui, quoi, où, quand), chaque information attribuée à sa source.`, facts: [sourced(1), hasNum, { l: 'Une première phrase courte (moins de 200 signes)', test: (u, raw) => (String(raw).split(/[.!?]/)[0] || '').length <= 200 }, noCliche], crit: ['L\'essentiel est dans la première phrase', 'Tout est attribué', 'Rien n\'est extrapolé', 'J\'ai tenu les 20 minutes'] }),
    special: s => ({ name: 'Chronique', max: 2000, consigne: `Écris une **chronique de spécialiste** (2 000 signes maximum) : un titre, un fait vérifié de l'actu, puis ton analyse argumentée. Sépare bien les faits (sourcés) de ton avis.`, facts: [{ l: 'Un titre sur la première ligne', test: (u, raw) => { const f = String(raw).trim().split('\n')[0] || ''; return f.length >= 8 && f.length <= 100; } }, sourced(1), hasNum, noCliche], crit: ['Les faits sont séparés de l\'avis', 'Mon avis est argumenté', 'Je garde ma distance avec les acteurs', 'Un lecteur non spécialiste suit'] })
  };
  // le support transforme la production : script audio, script vidéo vertical, série photo
  const noLen = c => c.replace(/\s*\((?:[\d\s\u00a0\u202f]+) signes maximum\)/g, '').replace(/ de [\d\s\u00a0\u202f]+ signes maximum/g, '');
  const SUPPORT_FMT = {
    son: m => ({ ...m, name: `${m.name} en audio`, max: 1300, consigne: `${noLen(m.consigne)}\n\n**Version audio** : Écris le texte à dire au micro, 1 min 30 maximum (environ 1 300 signes), en phrases courtes. Enregistre-toi ensuite.`, facts: [...m.facts.filter(f => f !== noCliche), { l: 'Des phrases courtes, faciles à dire (20 mots en moyenne au plus)', test: (u, raw) => { const p = String(raw).split(/[.!?]+/).filter(x => x.trim()); const w = String(raw).split(/\s+/).filter(Boolean).length; return p.length && w / p.length <= 20; } }, noCliche] }),
    video: m => ({ ...m, name: `${m.name} en vidéo verticale`, max: 1200, consigne: `${noLen(m.consigne)}\n\n**Version vidéo verticale (60 secondes)** : Écris un découpage d'au moins 5 plans, une ligne par plan : « PLAN 1 : ce qu'on voit / ce qu'on entend ou lit à l'écran ».`, facts: [...m.facts.filter(f => f.l.indexOf('question') < 0), { l: 'Au moins 5 plans (« PLAN 1 », « PLAN 2 »…)', test: (u, raw) => (String(raw).match(/plan\s*\d/gi) || []).length >= 5 }] }),
    image: m => ({ ...m, name: `${m.name} en photos`, max: 1500, consigne: `${noLen(m.consigne)}\n\n**Version photo** : Écris les légendes d'une série de **5 photos**, une par ligne (« Photo 1 : … »), chacune avec qui, quoi, où, quand.`, facts: [{ l: '5 légendes (« Photo 1 » à « Photo 5 »)', test: (u, raw) => (String(raw).match(/photo\s*\d/gi) || []).length >= 5 }, hasNum, noCliche] })
  };
  // revue de presse : comparer comment plusieurs rédactions traitent la même info (le dossier en donne les articles)
  const REVUE = st => ({ name: 'Revue de presse', max: 2000, consigne: `Rédige une **revue de presse** (2 000 signes maximum) : compare comment **au moins 3 rédactions** du dossier traitent cette info (leur titre, leur angle, ce qu'elles mettent en avant ou laissent de côté), puis dis en une phrase ce que tu en retiens.`,
    facts: [{ l: 'Au moins 3 rédactions citées', test: (u, raw) => (st.sources || []).filter(x => x && x.name && String(raw).toLowerCase().includes(String(x.name).toLowerCase().split(' (')[0])).length >= 3 }, { l: 'Une comparaison (titre, angle, « met en avant », « insiste »…)', test: (u, raw) => /\b(titre|angle|met en avant|mettent en avant|insiste|privilégie|choisit|alors que|tandis que)\b/i.test(raw) }, noCliche],
    crit: ['Je compare, je ne résume pas trois fois', 'Chaque rédaction est nommée', 'Je reste factuel sur ce que fait chaque média', 'Ma conclusion est courte et argumentée'] });
  // Les propositions de la semaine : 3 missions différentes, qui tournent entre les types et les formats choisis.
  // Une semaine sur quatre, la 3e sort de la zone de confort (un type que tu n'as pas coché).
  function proposals(w) {
    const p = norm(S().jprof); if (!p) return [];
    const n = weekNo(w), rot = (a, k) => a.map((_, j) => a[(j + k) % a.length]);
    // 3 formats différents chaque semaine (ils tournent d'une semaine à l'autre), et les types tournent aussi
    const fmts = rot(p.formats, n % p.formats.length), types = rot(p.types, n % p.types.length);
    const PHOTO_OK = ['terrain', 'recit'];   // une série photo raconte un reportage ou un portrait, pas un décryptage
    const out = [];
    for (let k = 0; out.length < 3 && k < Math.max(3, fmts.length) * 2; k++) {
      const f = fmts[k % fmts.length];
      let t = f === 'revue' ? 'revue' : types[(k + out.length) % types.length];
      if (f === 'image' && !PHOTO_OK.includes(t)) { t = types.find(x => PHOTO_OK.includes(x)); if (!t) continue; }
      if (out.some(o => o.type === t && o.fmt === f)) continue;
      if (k < fmts.length && out.some(o => o.fmt === f)) continue;   // d'abord un format différent par mission
      out.push({ type: t, fmt: f });
    }
    if (!out.length) out.push({ type: p.types[0] || p.main, fmt: 'ecrit' });
    // une semaine sur quatre, la 3e mission sort de la zone de confort (un type que tu n'as pas coché)
    if (n % 4 === 3) {
      const other = [OPP[p.types[0]], ...Object.keys(PROF)].find(t => t && !p.types.includes(t));
      const f = p.formats.find(x => x !== 'revue' && x !== 'image') || 'ecrit';
      if (other) out[Math.min(2, out.length)] = { type: other, fmt: f, out: true };
    }
    return out.slice(0, 3);
  }
  function mission(w, i = 0) {
    const p = norm(S().jprof); if (!p) return null;
    const c = proposals(w)[i]; if (!c) return null;
    const pk = pickStory(p, w, c.type, i); if (!pk) return null;
    const s = pk.s;
    let m = c.type === 'revue' ? REVUE(s) : MISSION[c.type](s);
    if (c.type !== 'revue' && SUPPORT_FMT[c.fmt]) m = SUPPORT_FMT[c.fmt](m);
    if (pk.why) m = { ...m, consigne: `${pk.why} ${m.consigne}` };   // même paragraphe que la consigne (sinon il passerait dans la dépêche)
    return { prof: c.type, fmt: c.fmt, out: !!c.out, s, m, i };
  }
  const label = x => x.prof === 'revue' ? `${FORMATS.revue}` : `${PROF[x.prof].ico} ${PROF[x.prof].name} · ${FORMATS[x.fmt]}`;
  ctx.addLesson('mission', (key, w, i) => {
    w = w || weekId(); i = +i || 0;
    const x = mission(w, i); if (!x) return null;
    const { m, s, prof, out } = x;
    const does = prof === 'revue' ? 'Montrer comment les médias traitent une même info : leurs choix, leurs angles, leurs silences.' : `${PROF[prof].does} ${PROF[prof].work}`;
    return { key: `mission:${w}:${i}`, mode: 'drill', title: `Mission : ${m.name}`, color: '#E76F51', context: `${label(x)}${out ? ' · hors de ta zone de confort' : ''} · semaine du ${frDate(w, { day: 'numeric', month: 'long' })}`,
      exercises: [{ t: 'write', story: s, max: m.max, draftKey: `mission-${w}-${i}`, q: `📝 Mission de la semaine · ${m.name}`, src: `Dépêche :\n\n${String(s.text || '').replace(/\*\*/g, '')}\n\n${m.consigne}`,
        model: `**Ce qu'on attend :** ${does}`, crit: m.crit, facts: m.facts }] };
  });
  ctx.onAnswer((ok, src, it, key) => {
    if (!/^mission:/.test(String(key || ''))) return;
    const [, w, i] = String(key).split(':'), s = S(); s.jmissions = s.jmissions || {};
    const d = s.jmissions[w]; s.jmissions[w] = Array.isArray(d) ? [...new Set([...d, +i || 0])] : [+i || 0]; ctx.save();
  });
  const doneList = w => { const d = (S().jmissions || {})[w]; return Array.isArray(d) ? d : d ? [0] : []; };
  function missionsBlock() {
    const w = weekId(), list = proposals(w).map((_, i) => mission(w, i)).filter(Boolean), done = doneList(w);
    if (!list.length) return '<p class="pp-p">Tes missions arrivent avec la prochaine édition.</p>';
    return `<div class="jt-missions">${list.map(x => `<button class="jt-mis ${done.includes(x.i) ? 'done' : ''}" data-start="mission:${esc(w)}:${x.i}"><span class="jt-mt"><small>${esc(label(x))}${x.out ? ' · hors zone de confort' : ''}</small><b>${done.includes(x.i) ? '✓ ' : ''}${esc(x.m.name)}</b><i>sur « ${esc(x.s.title.length > 70 ? x.s.title.slice(0, 68) + '…' : x.s.title)} »</i></span><span class="hub-go">▶</span></button>`).join('')}</div>`;
  }

  // ------------------------------------------------------------ bloc de l'accueil
  ctx.addHomeBlock(() => {
    const p = norm(S().jprof);
    if (!p) return `<a class="jt-home" href="${route}"><span class="jt-hico">🧭</span><span><small>Nouveau · 3 minutes</small><b>Quel journaliste es-tu ?</b><i>12 situations pour découvrir ton type de journalisme, puis des missions chaque semaine.</i></span><span class="hub-go">›</span></a>`;
    const w = weekId(), list = proposals(w), x = mission(w, 0), done = doneList(w), m = PROF[p.types[0]] || PROF[p.main];
    return `<div class="jt-home on"><span class="jt-hico">${m.ico}</span><span><small><a href="${route}">Mon profil : ${esc(p.types.map(t => PROF[t] ? PROF[t].name : '').filter(Boolean).join(', '))} ›</a></small>
      <b>${x ? `Mission de la semaine : ${esc(x.m.name)}` : 'Tes missions arrivent avec la prochaine édition'}</b>
      <i>${x ? `${done.length ? `✓ ${done.length} faite${done.length > 1 ? 's' : ''} · ` : ''}<a href="${route}">${list.length} missions au choix cette semaine ›</a>` : ''}</i></span>
      ${x ? `<button class="jt-go" data-start="mission:${esc(w)}:0">${done.includes(0) ? '↺' : '▶'}</button>` : ''}</div>`;
  });
});
