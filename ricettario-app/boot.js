/* Ricettario e Dispensa — standalone app bootstrap.
   Signs the person in with Firebase, then exposes window.claude.use(name) with free adapters
   (Firestore for data, Gemini for optional AI, Web Speech for voice, files for downloads) and loads app.js. */
import { firebaseConfig } from './config.js';

const VERSION = '1.7.0';
const FB_VERSIONS = ['13.4.0', '13.2.0']; // 13.4.0 is the version Firebase's own console gives
let FB = 'https://www.gstatic.com/firebasejs/' + FB_VERSIONS[0] + '/';
const $ = s => document.querySelector(s);
const LS = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k, v){ try { v==null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch(e){} } };
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone===true;

/* ---------- service worker (offline + installable) ---------- */
let swReg = null;
if ('serviceWorker' in navigator && location.protocol!=='file:'){
  navigator.serviceWorker.register('sw.js').then(r => { swReg = r; }).catch(()=>{});
}

/* ---------- install prompt (Android / desktop Chrome & Edge) ---------- */
let bip = null; const bipWaiters = [];
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); bip = e; bipWaiters.splice(0).forEach(f=>f()); });
window.addEventListener('appinstalled', () => { bip = null; });

/* ---------- login screen ---------- */
const gate = $('#gate');
function gateView(kind, msg){
  const box = $('#gate .g-body'); gate.hidden = false;
  const esc = s => String(s||'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  if (kind==='loading'){ box.innerHTML = '<div class="g-spin" role="status" aria-label="Caricamento"></div>'; return; }
  if (kind==='setup'){
    box.innerHTML = '<p class="g-sub">Manca la configurazione di Firebase, che serve per sincronizzare i dati tra i dispositivi.</p>' +
      '<p class="g-note">Apri il file <b>config.js</b> e incolla i dati del tuo progetto Firebase, come spiegato nella guida.</p>' +
      '<button class="g-btn ghost" id="g-local">Prova senza sincronizzazione</button>' +
      '<p class="g-note">In prova i dati restano solo su questo dispositivo.</p>';
    $('#g-local').onclick = () => { LS.set('rd-mode', 'local'); location.reload(); };
    return;
  }
  const showGoogle = !(isIOS && standalone());
  box.innerHTML =
    '<p class="g-sub">Accedi per ritrovare ricette e scorte su tutti i tuoi dispositivi.</p>' +
    '<form id="g-form" novalidate>' +
      '<input class="g-in" id="g-email" type="email" autocomplete="email" placeholder="Email" aria-label="Email" required>' +
      '<input class="g-in" id="g-pass" type="password" autocomplete="current-password" placeholder="Password (almeno 6 caratteri)" aria-label="Password" required minlength="6">' +
      (msg ? '<p class="g-err" role="alert">'+esc(msg)+'</p>' : '') +
      '<button class="g-btn" type="submit" id="g-in">Accedi</button>' +
      '<button class="g-btn ghost" type="button" id="g-new">Crea un account</button>' +
    '</form>' +
    (showGoogle ? '<div class="g-or"><span>oppure</span></div><button class="g-btn ghost" id="g-google"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.8 0-5.3-1.9-6.1-4.5H2.3v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.9 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.3a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.1 1.6l3.1-3.1A11 11 0 0 0 2.3 7.1l3.6 2.8C6.7 7.3 9.2 5.4 12 5.4z"/></svg>Continua con Google</button>' : '') +
    '<button class="g-link" id="g-reset">Password dimenticata?</button>';
  const email = $('#g-email'), pass = $('#g-pass');
  email.value = LS.get('rd-email') || '';
  const busy = on => box.querySelectorAll('button').forEach(b => b.disabled = on);
  const run = async (fn) => { busy(true); try { await fn(); } catch(e){ gateView('login', authMsg(e)); } };
  const check = () => { if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) return 'Scrivi un indirizzo email valido.'; if (pass.value.length<6) return 'La password deve avere almeno 6 caratteri.'; return ''; };
  $('#g-form').onsubmit = e => { e.preventDefault(); const m = check(); if (m) return gateView('login', m); LS.set('rd-email', email.value.trim()); run(() => AUTH.signIn(email.value.trim(), pass.value)); };
  $('#g-new').onclick = () => { const m = check(); if (m) return gateView('login', m); LS.set('rd-email', email.value.trim()); run(() => AUTH.signUp(email.value.trim(), pass.value)); };
  $('#g-reset').onclick = () => { const v = email.value.trim(); if (!/^\S+@\S+\.\S+$/.test(v)) return gateView('login', 'Scrivi prima la tua email, poi tocca "Password dimenticata?".');
    run(async () => { await AUTH.reset(v); gateView('login', 'Ti ho mandato un\'email per scegliere una nuova password (controlla anche lo spam).'); }); };
  const g = $('#g-google'); if (g) g.onclick = () => run(() => AUTH.google());
}
function authMsg(e){
  const c = String(e && e.code || '');
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found')) return 'Email o password non corrette. Se non hai ancora un account, tocca "Crea un account".';
  if (c.includes('email-already-in-use')) return 'Esiste già un account con questa email: tocca "Accedi".';
  if (c.includes('weak-password')) return 'Password troppo debole: usa almeno 6 caratteri.';
  if (c.includes('invalid-email')) return 'Indirizzo email non valido.';
  if (c.includes('network')) return 'Nessuna connessione. Per il primo accesso serve internet.';
  if (c.includes('too-many-requests')) return 'Troppi tentativi: riprova tra qualche minuto.';
  if (c.includes('popup-closed') || c.includes('cancelled-popup')) return '';
  if (c.includes('unauthorized-domain')) return 'Questo indirizzo non è autorizzato in Firebase: aggiungilo in Authentication → Impostazioni → Domini autorizzati.';
  if (c.includes('operation-not-allowed')) return 'Questo metodo di accesso non è attivo in Firebase (Authentication → Metodo di accesso).';
  return 'Accesso non riuscito ('+(c||'errore')+'). Riprova.';
}

/* ---------- adapters ---------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
function blobToB64(b){ return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1]); fr.onerror = rej; fr.readAsDataURL(b); }); }
function blobToDataURL(b){ return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result)); fr.onerror = rej; fr.readAsDataURL(b); }); }

function makeDB(F, fs, base){
  const fromCache = m => m.fromCache && navigator.onLine; // offline: the local copy is the best we have, treat it as loaded
  const wrapQ = s => ({ docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })), metadata: { fromCache: fromCache(s.metadata) } });
  // Writes go to the local cache at once and sync in the background; don't hold the app's write queue while offline.
  const settle = p => { p.catch(e => console.warn('sync', e)); return Promise.race([p, sleep(1500)]).catch(e => { throw { code: String(e && e.code || '').includes('permission') ? 'invalid_argument' : 'upstream_error' }; }); };
  const D = ref => ({
    set: data => settle(F.setDoc(ref, data)),
    delete: () => settle(F.deleteDoc(ref)),
    onSnapshot: (next, err) => F.onSnapshot(ref, { includeMetadataChanges: true }, s => next({ exists: s.exists(), data: () => s.data(), metadata: { fromCache: fromCache(s.metadata) } }), err),
  });
  const Q = (ref, isCol) => ({
    orderBy: (f, dir) => Q(F.query(ref, F.orderBy(f, dir)), false),
    limit: n => Q(F.query(ref, F.limit(n)), false),
    onSnapshot: (next, err) => F.onSnapshot(ref, { includeMetadataChanges: true }, s => next(wrapQ(s)), err),
    doc: id => { if (!isCol) throw new Error('doc() on query'); return D(F.doc(ref, id)); },
  });
  return { collection: c => Q(F.collection(fs, ...base, c), true), doc: p => D(F.doc(fs, ...base, ...p.split('/'))) };
}

/* ---------- shared family pantry ----------
   households/{code} = { members:[uid…], names:{uid:email}, owner }. Members read and write households/{code}/…
   instead of users/{uid}/…; personal data stays untouched under users/{uid} and comes back when you leave. */
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej({ code: 'timeout' }), ms))]);
async function resolveFamily(F, fs, uid){
  const key = 'rd-fam-' + uid; let hid = LS.get(key);
  try { const s = await withTimeout(F.getDoc(F.doc(fs, 'users', uid, 'meta', 'family')), 5000); hid = s.exists() ? (s.data().hid || null) : null; LS.set(key, hid); } catch(e){}
  if (!hid) return null;
  try { const h = await withTimeout(F.getDoc(F.doc(fs, 'households', hid)), 5000);
    if (!h.exists() || !(h.data().members || []).includes(uid)){ LS.set(key, null); return null; } return hid; }
  catch(e){ return hid; } // offline: trust the last known family
}
function makeFamily(F, fs, uid, email, hid){
  const ALPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const newCode = () => { const a = crypto.getRandomValues(new Uint8Array(10)); return [...a].map(x => ALPH[x % ALPH.length]).join(''); };
  const meta = () => F.doc(fs, 'users', uid, 'meta', 'family');
  const perm = (e, step) => { const c = String(e && e.code || ''); if (c.includes('permission')) throw { code: 'rules', message: 'Firebase ha rifiutato' + (step ? ' il passaggio «' + step + '»' : '') + ': le regole di Firestore non sono ancora quelle nuove.' }; throw e; };
  async function copy(from, to, cols){
    for (const c of cols){
      const snap = await F.getDocs(F.collection(fs, ...from, c)); const docs = snap.docs;
      for (let i = 0; i < docs.length; i += 40) await Promise.all(docs.slice(i, i + 40).map(d => F.setDoc(F.doc(fs, ...to, c, d.id), d.data())));
    }
  }
  const done = h => { LS.set('rd-fam-' + uid, h); location.reload(); };
  return {
    available: true, code: hid, me: uid, rulesText: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Ogni persona può leggere e scrivere solo i propri dati.
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }

    // Dispensa in famiglia: il codice della famiglia è la "chiave" per entrare.
    match /households/{hid} {
      allow get: if request.auth != null;
      allow create: if request.auth != null && request.resource.data.members == [request.auth.uid];
      allow update: if request.auth != null && (
        request.auth.uid in resource.data.members ||
        (request.resource.data.members == resource.data.members.concat([request.auth.uid]) &&
         request.resource.data.diff(resource.data).affectedKeys().hasOnly(['members', 'names'])));
    }
    // Ricette, scorte e spesa della famiglia: solo per chi ne fa parte.
    match /households/{hid}/{document=**} {
      allow read, write: if request.auth != null &&
        request.auth.uid in get(/databases/$(database)/documents/households/$(hid)).data.members;
    }
  }
}
`, consoleUrl: 'https://console.firebase.google.com/project/' + firebaseConfig.projectId + '/firestore/rules',
    async info(){
      if (!hid) return null;
      const s = await F.getDoc(F.doc(fs, 'households', hid)); if (!s.exists()) return null; const d = s.data();
      return { code: hid, owner: d.owner, members: (d.members || []).map(u => ({ uid: u, email: (d.names || {})[u] || 'Account', me: u === uid })) };
    },
    async create(){
      const h = newCode(); let step = 'creo la famiglia';
      try {
        await F.setDoc(F.doc(fs, 'households', h), { members: [uid], names: { [uid]: email }, owner: uid, created: new Date().toISOString() });
        step = 'copio i tuoi dati'; await copy(['users', uid], ['households', h], ['items', 'recipes', 'lists', 'log']);
        step = 'salvo la tua iscrizione'; await F.setDoc(meta(), { hid: h });
      } catch(e){ perm(e, step); }
      done(h);
    },
    async join(code, bringRecipes){
      const h = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (h.length < 6) throw { code: 'bad', message: 'Il codice non è completo.' };
      try {
        const ref = F.doc(fs, 'households', h); const s = await F.getDoc(ref);
        if (!s.exists()) throw { code: 'bad', message: 'Nessuna famiglia con questo codice.' };
        if (!(s.data().members || []).includes(uid)) await F.updateDoc(ref, { members: F.arrayUnion(uid), ['names.' + uid]: email });
        if (bringRecipes) await copy(['users', uid], ['households', h], ['recipes']);
        await F.setDoc(meta(), { hid: h });
      } catch(e){ if (e && e.code === 'bad') throw e; perm(e, 'entro nella famiglia'); }
      done(h);
    },
    async leave(){
      if (!hid) return;
      try { await F.updateDoc(F.doc(fs, 'households', hid), { members: F.arrayRemove(uid) }); } catch(e){ console.warn(e); }
      await F.deleteDoc(meta()).catch(() => {});
      done(null);
    },
  };
}

/* Photos: Firebase file storage needs a paid plan, so photos are shrunk and kept inside the recipe itself. */
const assetsAdapter = {
  async upload(blob){
    const url = URL.createObjectURL(blob);
    try {
      const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      const k = Math.min(1, 900 / Math.max(im.naturalWidth, im.naturalHeight));
      const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      let q = .74, data = c.toDataURL('image/jpeg', q);
      while (data.length > 600000 && q > .4){ q -= .12; data = c.toDataURL('image/jpeg', q); }
      return { id: 'p' + Date.now().toString(36), url: data, sizeBytes: data.length, contentType: 'image/jpeg' };
    } finally { URL.revokeObjectURL(url); }
  },
  async delete(){ return; },
};

const AI_MODELS = ['gemini-flash-latest', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];
const aiConf = () => ({ key: LS.get('rd-ai-key') || '', model: LS.get('rd-ai-model') || '' });
async function geminiCall(key, model, input, opts = {}){
  const parts = [{ text: typeof input === 'string' ? input : input.map(m => (m.role === 'assistant' ? 'Assistente: ' : '') + m.content).join('\n\n') }];
  for (const b of opts.images || []) parts.push({ inline_data: { mime_type: b.type || 'image/jpeg', data: await blobToB64(b) } });
  const body = JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: opts.json ? { responseMimeType: 'application/json', temperature: .4 } : { temperature: .7 } });
  const list = model ? [model] : [...new Set([LS.get('rd-ai-ok'), ...AI_MODELS].filter(Boolean))];
  let last = null;
  for (const m of list){
    // Free models are often busy (503) or out of quota (429): wait and retry, then move on to the next model.
    for (let attempt = 0; attempt < 3; attempt++){
      let r;
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 150000);
      if (opts.signal) opts.signal.addEventListener('abort', () => ctl.abort(), { once: true });
      try { r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(m) + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body, signal: ctl.signal }); }
      catch(e){ clearTimeout(t); if (opts.signal && opts.signal.aborted) throw { code: 'aborted', message: 'annullato' }; last = { code: 'upstream_error', message: navigator.onLine ? 'tempo scaduto, troppe immagini o connessione lenta' : 'nessuna connessione' }; break; }
      clearTimeout(t);
      const j = await r.json().catch(() => ({}));
      const emsg = (j.error && j.error.message) || ('errore ' + r.status);
      if (r.status === 404){ last = { code: 'upstream_error', message: 'modello ' + m + ' non trovato' }; break; }
      if (r.status === 429){ last = { code: 'rate_limited', message: 'limite gratuito raggiunto, riprova più tardi' }; break; }
      if (r.status >= 500){ last = { code: 'upstream_error', message: 'il servizio di Google è sovraccarico, riprova tra poco' }; await sleep(attempt ? 6000 : 2500); continue; }
      if (r.status === 403 || /API.?KEY|api key/i.test(emsg)) throw { code: 'not_granted', message: emsg };
      if (!r.ok) throw { code: 'upstream_error', message: emsg };
      if (!model) LS.set('rd-ai-ok', m);
      const c = j.candidates && j.candidates[0];
      const text = ((c && c.content && c.content.parts) || []).filter(p => !p.thought).map(p => p.text || '').join('');
      if (!text) throw { code: 'upstream_error', message: c && c.finishReason === 'SAFETY' ? 'contenuto bloccato dai filtri di Google' : 'risposta vuota' };
      if (c.finishReason === 'MAX_TOKENS' && opts.json) throw { code: 'upstream_error', message: 'ricetta troppo lunga in una volta sola: prova con meno immagini' };
      return text;
    }
  }
  throw last || { code: 'upstream_error', message: 'nessun modello disponibile' };
}
function parseJSON(t){
  const s = String(t).replace(/^\s*```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
  try { return JSON.parse(s); } catch(e){}
  const a = s.indexOf('{'), b = s.lastIndexOf('}'); if (a >= 0 && b > a) return JSON.parse(s.slice(a, b + 1));
  throw { code: 'upstream_error', message: 'risposta non valida' };
}
function makeSample(){
  const { key, model } = aiConf(); if (!key) return null;
  const fn = async (input, opts = {}) => { const text = await geminiCall(key, model, input, opts); if (opts.onText) try { opts.onText({ text, delta: text }); } catch(e){} return { text, truncated: false }; };
  fn.json = async (input, opts = {}) => parseJSON(await geminiCall(key, model, input, { ...opts, json: true }));
  fn.limits = async () => ({ images: { maxCount: 6 } });
  return fn;
}

function makeDictation(){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return null;
  const cb = { p: [], f: [], s: [] }; let rec = null;
  const emit = (k, v) => cb[k].forEach(f => { try { f(v); } catch(e){} });
  return {
    onPartial: f => { cb.p.push(f); return () => {}; }, onFinal: f => { cb.f.push(f); return () => {}; }, onState: f => { cb.s.push(f); return () => {}; },
    start(){
      return new Promise((res, rej) => {
        let started = false, reason = 'stopped';
        try { rec = new SR(); } catch(e){ rej({ code: 'unavailable' }); return; }
        rec.lang = 'it-IT'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
        rec.onstart = () => { started = true; emit('s', { state: 'listening' }); res(); };
        rec.onresult = e => { let interim = ''; for (let i = e.resultIndex; i < e.results.length; i++){ const r = e.results[i]; if (r.isFinal) emit('f', { text: r[0].transcript.trim() }); else interim += r[0].transcript; } if (interim) emit('p', { text: interim.trim() }); };
        rec.onerror = e => { reason = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'not_granted' : (e.error === 'no-speech' || e.error === 'aborted') ? 'stopped' : 'upstream_error'; if (!started) rej({ code: reason }); };
        rec.onend = () => { rec = null; if (started) emit('s', { state: 'idle', reason }); };
        try { rec.start(); } catch(e){ rej({ code: 'upstream_error' }); }
      });
    },
    async stop(){ if (rec) try { rec.stop(); } catch(e){} },
  };
}

const downloadsAdapter = {
  async save({ filename, data }){
    const type = /\.json$/i.test(filename) ? 'application/json' : /\.csv$/i.test(filename) ? 'text/csv' : 'text/plain';
    const blob = data instanceof Blob ? data : new Blob([data], { type: type + ';charset=utf-8' });
    const mobile = isIOS || /android/i.test(navigator.userAgent);
    if (mobile && navigator.canShare){
      const file = new File([blob], filename, { type });
      if (navigator.canShare({ files: [file] })){
        try { await navigator.share({ files: [file], title: filename }); return; }
        catch(e){ if (e && e.name === 'AbortError') throw { code: 'declined' }; }
      }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  },
};

function iosGuide(){
  const d = document.createElement('div'); d.className = 'ios-guide'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Installa su iPhone');
  d.innerHTML = '<div class="ig-card"><h2>Installa su iPhone</h2><ol>' +
    '<li>Apri questa pagina con <b>Safari</b>.</li>' +
    '<li>Tocca il tasto <b>Condividi</b> <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg> in basso.</li>' +
    '<li>Scegli <b>Aggiungi alla schermata Home</b>, poi <b>Aggiungi</b>.</li></ol>' +
    '<p>L\'app comparirà con la sua icona e si aprirà a schermo intero, senza barre di Safari.</p><button class="g-btn">Ho capito</button></div>';
  d.onclick = e => { if (e.target === d || e.target.tagName === 'BUTTON') d.remove(); };
  document.body.append(d);
}
const desktopAdapter = {
  install: {
    async state(){
      if (standalone()) return 'installed';
      if (isIOS) return 'available';
      if (!bip) await Promise.race([new Promise(r => bipWaiters.push(r)), sleep(3000)]);
      return bip ? 'available' : 'unavailable';
    },
    async request(){
      if (isIOS && !standalone()){ iosGuide(); return 'dismissed'; }
      if (!bip) return 'unavailable';
      const e = bip; bip = null; await e.prompt(); const c = await e.userChoice.catch(() => ({ outcome: 'dismissed' }));
      return c.outcome === 'accepted' ? 'installed' : 'dismissed';
    },
  },
  app: { dock: {
    async setIcon(){},
    async setBadge(t){ try { if (!navigator.setAppBadge) return; if (t) await navigator.setAppBadge(Number(t) || undefined); else await navigator.clearAppBadge(); } catch(e){} },
  } },
};

/* ---------- start ---------- */
let appLoaded = false;
function startApp(db, email, signOut, family){
  window.RD = {
    version: VERSION, email: () => email, family: family || null,
    signOut,
    ai: aiConf,
    setAI(key, model){ LS.set('rd-ai-key', key || null); LS.set('rd-ai-model', model || null); LS.set('rd-ai-ok', null); },
    async testAI(key, model){ const t = await geminiCall(key, model, 'Rispondi solo con JSON {"ok":true}', { json: true }); parseJSON(t); },
    async update(){
      try { if (swReg) await swReg.update(); const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch(e){}
      location.reload();
    },
  };
  const caps = { db, sample: makeSample(), assets: assetsAdapter, downloads: downloadsAdapter, dictation: makeDictation(), desktop: desktopAdapter };
  window.claude = { use: async name => (name in caps ? caps[name] : null) };
  gate.hidden = true;
  if (appLoaded) return; appLoaded = true;
  const s = document.createElement('script'); s.src = 'app.js?v=' + VERSION; document.body.append(s);
}

const AUTH = {};
async function main(){
  const configured = firebaseConfig && firebaseConfig.apiKey && firebaseConfig.projectId;
  if (configured && LS.get('rd-mode') === 'local') LS.set('rd-mode', null); // Firebase is set up now: leave trial mode
  if (LS.get('rd-mode') === 'local' || !configured){
    if (!configured && LS.get('rd-mode') !== 'local'){ gateView('setup'); return; }
    startApp(null, 'Solo su questo dispositivo', () => { LS.set('rd-mode', null); location.reload(); });
    return;
  }
  gateView('loading');
  const fatal = (msg, e) => { console.error(e); gate.hidden = false; $('#gate .g-body').innerHTML = '<p class="g-sub">' + msg + '</p><p class="g-note">Dettaglio: ' + String(e && (e.code || e.message) || e).replace(/[<>&]/g, '') + '</p><button class="g-btn" onclick="location.reload()">Riprova</button>'; };
  let A, au, F, lastErr;
  for (const v of FB_VERSIONS){
    const base = 'https://www.gstatic.com/firebasejs/' + v + '/';
    try { const m = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]); A = m[0].initializeApp; au = m[1]; F = m[2]; FB = base; break; }
    catch(e){ lastErr = e; }
  }
  if (!A) return fatal('Non riesco a caricare Firebase. Per il primo avvio serve internet.', lastErr);
  let app, auth;
  try { app = A(firebaseConfig); auth = au.getAuth(app); auth.languageCode = 'it'; }
  catch(e){ return fatal('La configurazione di Firebase in config.js non è valida.', e); }
  let fs;
  try { fs = F.initializeFirestore(app, { ignoreUndefinedProperties: true, localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) }); }
  catch(e){ fs = F.getFirestore(app); }
  AUTH.signIn = (e, p) => au.signInWithEmailAndPassword(auth, e, p);
  AUTH.signUp = (e, p) => au.createUserWithEmailAndPassword(auth, e, p);
  AUTH.reset = e => au.sendPasswordResetEmail(auth, e);
  AUTH.google = () => au.signInWithPopup(auth, new au.GoogleAuthProvider());
  au.onAuthStateChanged(auth, async user => {
    if (!user){ if (appLoaded){ location.reload(); return; } gateView('login'); return; }
    const hid = await resolveFamily(F, fs, user.uid);
    startApp(makeDB(F, fs, hid ? ['households', hid] : ['users', user.uid]), user.email || 'Account', () => au.signOut(auth), makeFamily(F, fs, user.uid, user.email || 'Account', hid));
  });
}
main();
