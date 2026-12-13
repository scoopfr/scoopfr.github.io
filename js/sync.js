/* =========================================================
   Scoop — Comptes : chacun retrouve sa progression sur tous ses appareils
   - Pseudo + mot de passe, sans e-mail. Le mot de passe ne quitte JAMAIS l'appareil : on en tire une clé secrète
     (PBKDF2) qui désigne et chiffre la progression. Le serveur ne peut ni la lire ni retrouver un mot de passe
     (donc pas de « mot de passe oublié » : la progression reste sur les appareils connectés).
   - Fusion à trois (dernière version commune, cet appareil, le serveur) : ce qui est fait de chaque côté s'additionne.
   - Serveur : Supabase (data/sync-config.js + scripts/sync.sql). Sans configuration, rien ne s'affiche.
   Les réglages propres à un appareil (thème, son, mode éco, rappels, statistiques) et la clé d'IA ne sont jamais envoyés.
   ========================================================= */
(window.SCOOP_MODULES = window.SCOOP_MODULES || []).push(ctx => {
  'use strict';
  const { $, esc } = ctx;
  const CFG = () => window.SCOOP_SYNC || {};
  const ready = () => !!(CFG().url && CFG().key && window.crypto && crypto.subtle);
  const CODE_KEY = 'scoop.sync.code', USER_KEY = 'scoop.sync.user', BASE_KEY = 'scoop.sync.base', AT_KEY = 'scoop.sync.at', DRAFT = 'scoop.draft.';
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { /* stockage plein ou bloqué */ } };

  // ---------- identifiants ----------
  const PSEUDO_RX = /^[a-z0-9._-]{3,24}$/;
  const cleanPseudo = s => String(s || '').trim().toLowerCase();
  async function secretOf(pseudo, password) {   // lent exprès : deviner un mot de passe coûte cher
    const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.normalize('NFC')), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('scoop:' + pseudo), iterations: 600000 }, k, 256);
    return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
  }

  // ---------- chiffrement ----------
  const enc = new TextEncoder(), dec = new TextDecoder();
  const sha = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s)));
  const rowId = async code => [...await sha('scoop-id:' + code)].map(b => b.toString(16).padStart(2, '0')).join('');
  const aes = async code => crypto.subtle.importKey('raw', await sha('scoop-key:' + code), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const pipe = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
  const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function seal(code, doc) {
    let bytes = enc.encode(JSON.stringify(doc)), tag = 'p';
    if (window.CompressionStream) { bytes = await pipe(bytes, new CompressionStream('gzip')); tag = 'g'; }
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const out = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aes(code), bytes));
    return `${tag}:${b64(iv)}:${b64(out)}`;
  }
  async function open(code, data) {
    const [tag, iv, body] = data.split(':');
    let bytes = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, await aes(code), unb64(body)));
    if (tag === 'g') bytes = await pipe(bytes, new DecompressionStream('gzip'));
    return JSON.parse(dec.decode(bytes));
  }

  // ---------- serveur ----------
  async function rpc(name, args) {
    const { url, key } = CFG(), headers = { 'Content-Type': 'application/json', apikey: key };
    if (key.startsWith('eyJ')) headers.Authorization = 'Bearer ' + key;   // ancienne clé « anon »
    const r = await fetch(`${url.replace(/\/+$/, '')}/rest/v1/rpc/${name}`, { method: 'POST', headers, body: JSON.stringify(args), cache: 'no-store' });
    if (!r.ok) throw new Error('serveur ' + r.status);
    return r.json();
  }
  const pull = async code => (await rpc('scoop_get', { p_id: await rowId(code) }))[0] || null;

  // ---------- fusion ----------
  const same = (a, b) => JSON.stringify(sorted(a)) === JSON.stringify(sorted(b));
  const sorted = v => Array.isArray(v) ? v.map(sorted) : v && typeof v === 'object' ? Object.keys(v).sort().reduce((o, k) => (o[k] = sorted(v[k]), o), {}) : v;
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const counter = p => p === 's.xp' || p.startsWith('s.stats.') || p.startsWith('s.daily.');   // ce qui s'additionne
  const idOf = x => x && typeof x === 'object' ? String(x.id || x.key || JSON.stringify(sorted(x))) : null;
  // b = dernière version commune (undefined au premier lien), l = cet appareil, r = serveur
  function mix(b, l, r, p) {
    if (same(l, r)) return l;
    if (b !== undefined && same(l, b)) return r;
    if (b !== undefined && same(r, b)) return l;
    if (l === undefined) return r;
    if (r === undefined) return l;
    if (l === null || l === '') return r;   // une valeur vide n'efface jamais une valeur remplie (premier lien)
    if (r === null || r === '') return l;
    // au premier lien, un appareil neuf ne doit pas effacer le prénom, la date du concours… : la progression existante l'emporte
    if (b === undefined && p.startsWith('s.settings.') && r !== '') return r;
    if (typeof l === 'number' && typeof r === 'number') {
      if (counter(p)) return typeof b === 'number' ? l + r - b : Math.max(l, r);
      return p.startsWith('s.retain.') ? l : Math.max(l, r);
    }
    if (Array.isArray(l) && Array.isArray(r)) {
      if (![...l, ...r].every(x => x && typeof x === 'object')) return r.length > l.length ? r : l;   // historiques 0/1
      const inB = new Map((Array.isArray(b) ? b : []).map(x => [idOf(x), x])), L = new Map(l.map(x => [idOf(x), x])), R = new Map(r.map(x => [idOf(x), x]));
      return [...new Set([...R.keys(), ...L.keys()])]
        .filter(k => !(inB.has(k) && (!L.has(k) || !R.has(k))))   // retiré d'un côté : il reste retiré
        .map(k => mix(inB.get(k), L.get(k), R.get(k), p + '[]'));
    }
    if (isObj(l) && isObj(r)) {
      const out = {};
      new Set([...Object.keys(l), ...Object.keys(r)]).forEach(k => { const v = mix(isObj(b) ? b[k] : undefined, l[k], r[k], p ? `${p}.${k}` : k); if (v !== undefined) out[k] = v; });
      return out;
    }
    return p === 's.last' ? (String(l) > String(r) ? l : r) : l;
  }
  function merge(base, local, remote) {
    const out = mix(base, local, remote, '');
    // la série de jours suit le dernier jour d'activité
    const a = local.s, c = remote.s;
    if (out.s && a && c) out.s.streak = a.last === c.last ? Math.max(a.streak || 0, c.streak || 0) : String(a.last || '') > String(c.last || '') ? a.streak : c.streak;
    return JSON.parse(JSON.stringify(out));
  }

  // ---------- état local ----------
  const LOCAL_SETTINGS = ['theme', 'sound', 'eco', 'alerts', 'alertHour', 'stats'], LOCAL_TOP = ['alerts', 'alertHideDay'];
  function localDoc() {
    const s = JSON.parse(JSON.stringify(ctx.S));
    LOCAL_TOP.forEach(k => delete s[k]);
    if (s.settings) LOCAL_SETTINGS.forEach(k => delete s.settings[k]);
    const drafts = {};
    try { Object.keys(localStorage).filter(k => k.startsWith(DRAFT)).forEach(k => { drafts[k.slice(DRAFT.length)] = localStorage.getItem(k); }); } catch (e) { /* ignore */ }
    return { s, drafts };
  }
  function apply(doc) {
    const s = ctx.S, keep = {}, prefs = {};
    LOCAL_TOP.forEach(k => { if (k in s) keep[k] = s[k]; });
    LOCAL_SETTINGS.forEach(k => { if (s.settings && k in s.settings) prefs[k] = s.settings[k]; });
    Object.keys(s).forEach(k => delete s[k]);
    Object.assign(s, JSON.parse(JSON.stringify(doc.s)), keep);   // même objet : tous les écrans gardent leur référence
    s.settings = Object.assign({}, s.settings, prefs);
    Object.entries(doc.drafts || {}).forEach(([k, v]) => set(DRAFT + k, v));
    ctx.save();
  }
  function readBase() {
    try {
      const b = JSON.parse(get(BASE_KEY));
      // les XP ne baissent jamais : s'ils ont baissé, les données de l'appareil ont été perdues → rien n'est supprimé
      return b && (ctx.S.xp || 0) >= (b.s.xp || 0) ? b : undefined;
    } catch (e) { return undefined; }
  }

  // ---------- synchronisation ----------
  let busy = null, lastError = '', lastRun = 0;
  const inLesson = () => document.body.classList.contains('in-lesson');
  function sync() {
    if (busy) return busy;
    const code = get(CODE_KEY);
    if (!code || !ready() || inLesson() || !navigator.onLine) return Promise.resolve(false);
    busy = (async () => {
      let changedHere = false;
      try {
        for (let n = 0; n < 3; n++) {
          const row = await pull(code), remote = row ? await open(code, row.data) : null;
          if (get(CODE_KEY) !== code || inLesson()) return false;
          // aucune attente entre la lecture de l'appareil et l'écriture : rien de fait pendant ce temps n'est perdu
          const local = localDoc(), merged = remote ? merge(readBase(), local, remote) : local;
          if (!same(merged, local)) { apply(merged); changedHere = true; }
          if (!remote || !same(merged, remote)) {
            const rev = await rpc('scoop_put', { p_id: await rowId(code), p_data: await seal(code, merged), p_rev: row ? row.rev : 0 });
            if (rev < 0) continue;   // l'autre appareil a écrit entre-temps : on recommence
          }
          set(BASE_KEY, JSON.stringify(merged)); set(AT_KEY, String(Date.now())); lastError = '';
          break;
        }
      } catch (e) { lastError = 'La synchronisation n\'a pas abouti (' + e.message + '). Nouvel essai automatique.'; }
      lastRun = Date.now();
      return changedHere;
    })().then(changed => { busy = null; if (changed) refresh(); paint(); return changed; });
    return busy;
  }
  function refresh() {
    ctx.renderChrome();
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName);
    if (!inLesson() && !typing && /^(#\/(home|profile|memoire))?$/.test(location.hash)) ctx.route();
  }
  const changed = () => { const b = get(BASE_KEY); return !b || !same(localDoc(), JSON.parse(b)); };
  setInterval(() => { if (get(CODE_KEY) && !document.hidden && (Date.now() - lastRun > 120000 || (Date.now() - lastRun > 20000 && changed()))) sync(); }, 10000);
  document.addEventListener('visibilitychange', () => { if (get(CODE_KEY)) sync(); });   // en quittant comme en revenant
  window.addEventListener('online', () => sync());
  // « Réinitialiser » n'efface que cet appareil : on le détache pour ne pas vider la copie des autres
  const forget = () => [CODE_KEY, USER_KEY, BASE_KEY, AT_KEY].forEach(k => set(k, null));
  window.addEventListener('scoop:reset', forget);
  window.addEventListener('scoop:import', () => set(BASE_KEY, null));
  ctx.onReady(() => { sync(); });

  // ---------- compte ----------
  async function register(pseudo, password) {
    const secret = await secretOf(pseudo, password), doc = localDoc();   // la progression de cet appareil devient celle du compte
    const res = await rpc('scoop_register', { p_pseudo: pseudo, p_id: await rowId(secret), p_data: await seal(secret, doc) });
    if (res !== 'ok') throw new Error('Ce pseudo est déjà pris : choisis-en un autre, ou connecte-toi.');
    set(CODE_KEY, secret); set(USER_KEY, pseudo); set(BASE_KEY, JSON.stringify(doc)); set(AT_KEY, String(Date.now()));
  }
  async function login(pseudo, password) {
    const secret = await secretOf(pseudo, password);
    if (!await pull(secret)) throw new Error('Pseudo ou mot de passe incorrect.');
    set(CODE_KEY, secret); set(USER_KEY, pseudo); set(BASE_KEY, null);
    await sync();
    if (lastError) throw new Error(lastError);
  }
  // se déconnecter vide l'appareil : la personne suivante ne récupère pas la progression d'une autre
  async function logout() {
    await sync();
    const saved = !lastError && navigator.onLine && !changed();
    const msg = saved ? 'Te déconnecter ? Ta progression est enregistrée dans ton compte ; elle sera retirée de cet appareil.'
      : '⚠️ Les derniers changements ne sont PAS encore enregistrés dans ton compte. Te déconnecter quand même et les perdre ?';
    if (!confirm(msg)) return;
    forget();
    try { ['scoop.v1', 'scoop.ai', ...Object.keys(localStorage).filter(k => k.startsWith(DRAFT))].forEach(k => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
    location.hash = '#/profile'; location.reload();
  }

  // ---------- écran (Profil) ----------
  let mode = 'register';
  function inner() {
    const user = get(USER_KEY), at = +get(AT_KEY);
    if (user && get(CODE_KEY)) return `<p style="font-size:15px;margin-bottom:6px">👤 Connecté·e : <b>${esc(user)}</b></p>
      <p class="muted" style="font-size:14px;margin-bottom:12px">Ta progression te suit sur tous les appareils où tu te connectes${at ? ` · enregistrée à ${new Date(at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : ''}.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn small blue" data-sync="now">Synchroniser maintenant</button><button class="btn small ghost" data-sync="out">Se déconnecter</button></div>`;
    const reg = mode === 'register';
    return `<div class="acc-tabs"><button class="btn small ${reg ? 'blue' : 'ghost'}" data-sync="tab-register">Créer un compte</button><button class="btn small ${reg ? 'ghost' : 'blue'}" data-sync="tab-login">Se connecter</button></div>
      <form class="acc-form" data-account>
        <label>Pseudo<input name="username" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" required placeholder="3 à 24 lettres ou chiffres"></label>
        <label>Mot de passe<input name="password" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" required placeholder="${reg ? '8 caractères au moins' : ''}"></label>
        ${reg ? '<label>Mot de passe, encore une fois<input name="confirm" type="password" autocomplete="new-password" required></label>' : ''}
        <button class="btn primary" type="submit">${reg ? 'Créer mon compte' : 'Me connecter'}</button>
      </form>
      ${reg ? '<p class="muted" style="font-size:13px;margin-top:10px">Pas d\'e-mail demandé, et ta progression est chiffrée. En contrepartie, un mot de passe oublié ne peut pas être récupéré : note-le.</p>' : ''}`;
  }
  function paint(msg) {
    const el = $('#sync-box'); if (!el) return;
    if (msg === undefined && el.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
    el.innerHTML = inner() + `<p class="muted acc-msg" style="font-size:14px;margin-top:10px" role="status">${esc(msg || lastError)}</p>`;
  }
  const say = m => { const s = $('#sync-box [role=status]'); if (s) s.textContent = m; };
  const block = () => ready() ? `<h2 class="section-title" style="font-size:22px">👤 Mon compte</h2><div class="card" id="sync-box">${inner()}<p class="muted acc-msg" role="status"></p></div>` : '';
  ctx.setAccountBlock(block);
  ctx.addHomeBlock(() => ready() && !get(USER_KEY) ? '<a class="card dossier-card" href="#/profile"><b>👤 Créer un compte ou se connecter</b><small>Pour retrouver ta progression sur ton téléphone et ton ordinateur</small></a>' : '');
  document.addEventListener('submit', async e => {
    const f = e.target.closest && e.target.closest('[data-account]'); if (!f) return;
    e.preventDefault();
    const pseudo = cleanPseudo(f.username.value), password = f.password.value, btn = f.querySelector('[type=submit]');
    if (!PSEUDO_RX.test(pseudo)) return say('Pseudo : 3 à 24 caractères, lettres sans accent, chiffres, point, tiret.');
    if (mode === 'register' && password.length < 8) return say('Mot de passe : au moins 8 caractères.');
    if (mode === 'register' && f.confirm.value !== password) return say('Les deux mots de passe ne sont pas identiques.');
    btn.disabled = true; say('Un instant…');
    try {
      await (mode === 'register' ? register : login)(pseudo, password);
      paint(mode === 'register' ? '✅ Compte créé. Connecte-toi avec le même pseudo sur ton autre appareil.' : '✅ Connecté·e : ta progression est là.');
      ctx.renderChrome();
    } catch (err) { btn.disabled = false; say(/^serveur|fetch/i.test(err.message) ? 'Le serveur ne répond pas. Vérifie ta connexion et réessaie.' : err.message); }
  });
  document.addEventListener('click', async e => {
    const b = e.target.closest && e.target.closest('[data-sync]'); if (!b) return;
    const act = b.dataset.sync;
    if (act === 'tab-register' || act === 'tab-login') { mode = act.slice(4); paint(''); }
    else if (act === 'now') { say('Synchronisation…'); await sync(); paint(''); }
    else if (act === 'out') await logout();
  });
  window.__scoopSync = { merge, sync, register, login };   // pour les tests
});
