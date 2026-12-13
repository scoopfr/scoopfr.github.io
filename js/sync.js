/* =========================================================
   Scoop — Synchronisation de la progression entre appareils (ordinateur, téléphone…)
   - Un « code de synchronisation » secret remplace le compte : ni e-mail, ni mot de passe.
   - La progression est CHIFFRÉE sur l'appareil avant l'envoi (la clé vient du code) : le serveur ne peut pas la lire.
   - Fusion à trois (dernière version commune, cet appareil, le serveur) : ce qui est fait de chaque côté s'additionne.
   - Serveur : Supabase (data/sync-config.js + scripts/sync.sql). Sans configuration, rien ne s'affiche.
   Les réglages propres à un appareil (thème, son, mode éco, rappels, statistiques) et la clé d'IA ne sont jamais envoyés.
   ========================================================= */
(window.SCOOP_MODULES = window.SCOOP_MODULES || []).push(ctx => {
  'use strict';
  const { $, esc } = ctx;
  const CFG = () => window.SCOOP_SYNC || {};
  const ready = () => !!(CFG().url && CFG().key && window.crypto && crypto.subtle);
  const CODE_KEY = 'scoop.sync.code', BASE_KEY = 'scoop.sync.base', AT_KEY = 'scoop.sync.at', DRAFT = 'scoop.draft.';
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { /* stockage plein ou bloqué */ } };

  // ---------- code ----------
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // 32 signes sans I, O, 0, 1 : 20 signes = 100 bits
  const newCode = () => [...crypto.getRandomValues(new Uint8Array(20))].map(b => ABC[b & 31]).join('');
  const cleanCode = s => { const c = String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return c.length === 20 && [...c].every(x => ABC.includes(x)) ? c : ''; };
  const pretty = c => c.match(/.{1,5}/g).join('-');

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
  window.addEventListener('scoop:reset', () => { set(CODE_KEY, null); set(BASE_KEY, null); set(AT_KEY, null); });
  window.addEventListener('scoop:import', () => set(BASE_KEY, null));
  ctx.onReady(() => { sync(); });

  async function link(code) {   // rejoindre une progression existante avec son code
    if (!await pull(code)) throw new Error('Code inconnu : vérifie-le sur ton autre appareil.');
    set(CODE_KEY, code); set(BASE_KEY, null);
    await sync();
    if (lastError) throw new Error(lastError);
  }

  // ---------- écran (Profil) ----------
  function inner() {
    const code = get(CODE_KEY), at = +get(AT_KEY);
    if (!code) return `<p class="muted" style="font-size:14px;margin-bottom:12px">Retrouve la même progression sur ton ordinateur et ton téléphone. Pas d'e-mail ni de mot de passe : un code secret, et tes données sont chiffrées.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn small blue" data-sync="on">Activer sur cet appareil</button></div>
      <p class="muted" style="font-size:14px;margin:14px 0 6px">Déjà activée ailleurs ? Colle le code de l'autre appareil :</p>
      <div class="form-row"><input data-sync-code placeholder="XXXXX-XXXXX-XXXXX-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Code de synchronisation"><button class="btn small ghost" data-sync="join">Relier</button></div>`;
    return `<p style="font-size:14px;margin-bottom:6px">✅ Synchronisation active${at ? ` · dernière à ${new Date(at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : ''}</p>
      <p class="muted" style="font-size:14px">Ton code (garde-le en lieu sûr : qui l'a peut lire et modifier ta progression) :</p>
      <p class="sync-code">${esc(pretty(code))}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn small blue" data-sync="copy">Copier le lien pour l'autre appareil</button><button class="btn small ghost" data-sync="now">Synchroniser maintenant</button><button class="btn small danger" data-sync="off">Arrêter sur cet appareil</button></div>`;
  }
  function paint(msg) {
    const el = $('#sync-box'); if (!el) return;
    if (document.activeElement && el.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
    el.innerHTML = inner() + `<p class="muted" style="font-size:13px;margin-top:10px" role="status">${esc(msg || lastError)}</p>`;
  }
  const block = () => ready() ? `<h2 class="section-title" style="font-size:22px">📱💻 Synchroniser mes appareils</h2><div class="card" id="sync-box">${inner()}</div>` : '';
  ctx.addProfileTop(block);
  document.addEventListener('click', async e => {
    const b = e.target.closest && e.target.closest('[data-sync]'); if (!b) return;
    const act = b.dataset.sync;
    if (act === 'on') { set(CODE_KEY, newCode()); set(BASE_KEY, null); paint('Envoi…'); await sync(); paint(); }
    else if (act === 'now') { paint('Synchronisation…'); await sync(); paint(); }
    else if (act === 'off') { if (confirm('Arrêter la synchronisation sur cet appareil ? Ta progression reste ici et sur les autres appareils.')) { set(CODE_KEY, null); set(BASE_KEY, null); set(AT_KEY, null); paint(); } }
    else if (act === 'copy') {
      const url = `${location.origin}${location.pathname}#/sync/${get(CODE_KEY)}`;
      try { await navigator.clipboard.writeText(url); paint('Lien copié : envoie-le-toi, puis ouvre-le sur l\'autre appareil. Ne le partage avec personne.'); } catch (err) { paint('Copie impossible : recopie le code à la main.'); }
    } else if (act === 'join') {
      const code = cleanCode($('[data-sync-code]').value);
      if (!code) { $('#sync-box [role=status]').textContent = 'Ce code est incomplet : 20 lettres et chiffres.'; return; }
      b.disabled = true; b.blur();
      try { await link(code); paint('Appareils reliés : ta progression est réunie.'); ctx.renderChrome(); } catch (err) { b.disabled = false; $('#sync-box [role=status]').textContent = err.message; }
    }
  });
  // lien « #/sync/CODE » ouvert sur le second appareil
  ctx.addRoute('sync', async arg => {
    const code = cleanCode(arg);
    history.replaceState(null, '', '#/sync');   // le code ne reste pas dans l'adresse
    if (!arg) return `<div class="empty"><p><a class="btn primary" href="#/profile">Voir la synchronisation</a></p></div>`;
    let msg = 'Ce lien de synchronisation n\'est pas valide.';
    if (code && ready() && confirm('Relier cet appareil à ta progression Scoop ? Les deux seront réunies.')) {
      try { await link(code); msg = '✅ Appareils reliés : ta progression est réunie.'; } catch (err) { msg = err.message; }
    } else if (code) msg = 'Appareil non relié.';
    ctx.renderChrome();
    return `<div class="empty"><div class="big">📱💻</div><h2>${esc(msg)}</h2><p style="margin-top:16px"><a class="btn primary" href="#/home">Continuer</a> <a class="btn ghost" href="#/profile">Voir la synchronisation</a></p></div>`;
  });
  window.__scoopSync = { merge, sync, link };   // pour les tests
});
