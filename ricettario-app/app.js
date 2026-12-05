(() => {
/* ---------- helpers ---------- */
function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs||{})){
    if (v==null || v===false) continue;
    if (k==='class') el.className=v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k==='value') el.value=v;
    else if (k==='checked') el.checked=!!v;
    else if (k==='disabled') el.disabled=!!v;
    else el.setAttribute(k, v===true?'':String(v));
  }
  for (const c of kids.flat(Infinity)){ if (c==null||c===false) continue; el.append(c instanceof Node?c:String(c)); }
  return el;
}
const ICONS = {
  speaker:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>', cart:'<path d="M3 4h2.2l2.3 11h10.2l2-8H6.4"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="16.5" cy="19.5" r="1.4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>', chev:'<path d="m9 5 7 7-7 7"/>', back:'<path d="m15 5-7 7 7 7"/>',
  scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 8v8M11 8v8M14 8v8M17 8v8"/>',
  camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>', box:'<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
  sparkle:'<path d="M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7z"/><path d="M19 15c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5z"/>',
  star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  pot:'<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M2 11h20M9 7c-.6-1.2 0-2.2.8-3M13 7c-.6-1.2 0-2.2.8-3"/>',
  fork:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2.2 1-3.5 3.5-3.5 6.5V14H17"/>',
  photo:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 8"/>',
  doc:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  play:'<path d="M7 4.5v15l12-7.5z"/>', timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-6 15-15 14z"/><path d="M5 19c3-6 7-9 11-10"/>',
  cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', list:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  up:'<path d="m6 15 6-6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  share:'<path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>',
  download:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', upload:'<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
  cake:'<path d="M4 20h16M5 20v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7"/><path d="M5 15c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0M12 11V7M12 4.5v.01"/>',
  cup:'<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3c-.6 1 .6 2 0 3M12 3c-.6 1 .6 2 0 3"/>',
  fish:'<path d="M2.5 12c3-4.5 7-6 11-5s6 3 7.5 5c-1.5 2-3.5 4-7.5 5s-8-.5-11-5z"/><path d="M16.5 10.5v.01M7 9.5c1 1.5 1 3.5 0 5"/>',
  cheese:'<path d="M3 17 12 6l9 6v5z"/><path d="M3 17h18M8 14.5v.01M14 14v.01M17.5 15.5v.01"/>',
  bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-1.5 1-2 1-3M12 7c0-1.5 1-2 1-3M16 7c0-1.5 1-2 1-3"/>'
};
const icon = (n, cls) => { const s=document.createElementNS('http://www.w3.org/2000/svg','svg'); s.setAttribute('class','i'+(cls?' '+cls:'')); s.setAttribute('viewBox','0 0 24 24'); s.setAttribute('aria-hidden','true'); s.innerHTML=ICONS[n]; return s; };
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const norm = s => String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
const clone = o => JSON.parse(JSON.stringify(o||{}));
const num = v => { const n = parseFloat(String(v??'').replace(',','.')); return isFinite(n)?n:0; };
const nf = new Intl.NumberFormat('it-IT',{maximumFractionDigits:1});
const nf2 = new Intl.NumberFormat('it-IT',{maximumFractionDigits:2});
const UNITS = {g:['g',1], kg:['g',1000], ml:['ml',1], l:['ml',1000], pz:['pz',1]};
const RCATS = ['Antipasti','Primi','Secondi','Contorni','Dolci','Colazione','Altro'];
const CICON = {Antipasti:'cheese', Primi:'bowl', Secondi:'fish', Contorni:'leaf', Dolci:'cake', Colazione:'cup', Altro:'fork'};
const HUE = {Antipasti:196, Primi:208, Secondi:222, Contorni:182, Dolci:236, Colazione:190, Altro:214};
const PLACES = ['Dispensa','Frigo','Freezer'];
const hueOf = s => { let x=0; for (const c of norm(s)) x=(x*31+c.charCodeAt(0))%997; return 180 + x%60; };
const todayISO = () => { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };

function fmt(q, unit){
  q = Math.max(0, q);
  if (unit==='g' && q>=1000) return nf2.format(q/1000)+' kg';
  if (unit==='ml' && q>=1000) return nf2.format(q/1000)+' l';
  if (unit==='pz') return nf.format(q)+' pz';
  return nf.format(q)+' '+unit;
}
function daysUntil(s){ if(!s) return null; const [y,m,d]=s.split('-').map(Number); const t=new Date(); t.setHours(0,0,0,0); return Math.round((new Date(y,m-1,d)-t)/86400000); }
function fdate(s){ const d=daysUntil(s); return new Date(s+'T00:00').toLocaleDateString('it-IT',{day:'numeric',month:'short',year:Math.abs(d)>300?'numeric':undefined}); }
function expInfo(s){
  const d = daysUntil(s); if (d==null) return null;
  if (d<0) return {cls:'bad', text:'Scaduto il '+fdate(s)};
  if (d===0) return {cls:'warn', text:'Scade oggi'};
  if (d===1) return {cls:'warn', text:'Scade domani'};
  if (d<=3) return {cls:'warn', text:'Scade tra '+d+' giorni'};
  return {cls:'', text:'Scade il '+fdate(s)};
}
function byExpiry(a,b){ const x=a.expiry||'9999', y=b.expiry||'9999'; return x<y?-1:x>y?1:0; }
function splitSteps(t){ if (Array.isArray(t)) return t.filter(Boolean); return String(t||'').split(/\n+/).map(s=>s.replace(/^\s*\d+[.)]\s*/,'').trim()).filter(Boolean); }
const photoSrc = r => r && r.photoUrl && !String(r.photoUrl).startsWith('/_blob/') ? r.photoUrl : '';

/* ---------- state & store ---------- */
const S = { items:{}, recipes:{}, plan:{planned:[],extra:[],checked:{}}, log:[], view:'ricette',
  f:{q:'',cat:'',show:'all'}, pq:'', pf:'', sheet:null, mode:'loading', ideas:null, loaded:{items:false,recipes:false,plan:false} };
let db = null, sample = null, sampleImages = false, sampleMaxImages = 1, assets = null, downloads = null; const chains = {};
function queue(key, fn){ const p=(chains[key]||Promise.resolve()).then(fn); chains[key]=p.catch(()=>{}); return p; }
function errMsg(e){ const c=e&&e.code;
  if (c==='quota_exceeded') return 'Spazio esaurito: elimina qualche voce e riprova.';
  if (c==='invalid_argument') return 'Non hai i permessi per modificare questi dati.';
  return 'Salvataggio non riuscito. Riprova tra poco.'; }
function local(){ try{ localStorage.setItem('rd-local', JSON.stringify({items:S.items,recipes:S.recipes,plan:S.plan,log:S.log.slice(0,400)})); }catch(e){} }
function put(col, id, data){
  if (col==='items') S.items[id]=data; else if (col==='recipes') S.recipes[id]=data; else S.plan=data;
  render(); refreshSheet();
  if (!db){ local(); return Promise.resolve(); }
  return queue(col+'/'+id, ()=>db.collection(col).doc(id).set(data)).catch(e=>toast(errMsg(e)));
}
function del(col, id){
  if (col==='items') delete S.items[id]; else delete S.recipes[id];
  render(); refreshSheet();
  if (!db){ local(); return Promise.resolve(); }
  return queue(col+'/'+id, ()=>db.collection(col).doc(id).delete()).catch(e=>toast(errMsg(e)));
}
function logEvent(e){
  const id = uid(); const doc = {...e, at:new Date().toISOString()};
  S.log = [{id,...doc}, ...S.log];
  if (!db){ local(); return; }
  db.collection('log').doc(id).set(doc).catch(()=>{});
}
const savePlan = () => put('lists','spesa', clone(S.plan));

/* ---------- domain ---------- */
function itemIndex(){ const m={}; for (const [id,it] of Object.entries(S.items)) m[norm(it.name)]={id,...it}; return m; }
const codeKey = c => String(c||'').replace(/\D/g,'').replace(/^0+/,'');
function byBarcode(code){ const k=codeKey(code); if(!k) return null; for (const [id,it] of Object.entries(S.items)) if ((it.barcodes||[]).some(b=>codeKey(b)===k)) return {id,...it}; return null; }
const total = it => (it.lots||[]).reduce((a,l)=>a+num(l.qty),0);
const sealed = it => (it.lots||[]).filter(l=>l.state==='sealed');
const opened = it => (it.lots||[]).filter(l=>l.state!=='sealed');
const sum = lots => lots.reduce((a,l)=>a+num(l.qty),0);
function nearest(lots){ return lots.filter(l=>l.expiry).sort(byExpiry)[0]?.expiry || ''; }
function itemFlag(it){ const d=daysUntil(nearest(it.lots||[])); if(d==null) return null; if(d<0) return 'bad'; if(d<=3) return 'warn'; return null; }
const isLow = it => num(it.min)>0 && total(it)<num(it.min);
/* Flexible matching: "Farina" finds "Farina 00", "uovo" finds "Uova", "Pomodori pelati" finds "Pelati". */
const STOP = new Set(['di','del','della','dello','dei','delle','e','al','alla','allo','ai','in','con','per','da','il','la','lo','le','i','gli','un','una','uno','tipo']);
const wcache = new Map();
function words(s){ const k=norm(s); if (wcache.has(k)) return wcache.get(k);
  const w=k.replace(/[^a-z0-9àèéìòù ]/g,' ').split(' ').filter(x=>x && !STOP.has(x)).map(x=>x.length>3?x.replace(/[aeiouàèéìòù]$/,''):x);
  if (wcache.size>3000) wcache.clear(); wcache.set(k,w); return w; }
function findItem(name, idx){
  const ex = idx[norm(name)]; if (ex && !ex.leftover) return ex;
  const a = words(name); if (!a.length) return null; let best=null, bs=-1e9;
  for (const it of Object.values(idx)){ if (it.leftover) continue; const b = words(it.name); if (!b.length) continue;
    if (!a.every(w=>b.includes(w)) && !b.every(w=>a.includes(w))) continue;
    const score = (total(it)>0?100:0) - Math.abs(a.length-b.length); if (score>bs){ bs=score; best=it; } }
  return best ? {...best, fuzzy:true} : null;
}
function stepIngs(text, lines){ const tw = words(text); return lines.filter(L=>{ const w=words(L.ing.name); return w.length && tw.includes(w[0]); }); }
/* When a pack is opened, its expiry becomes "today + days it lasts once open", if sooner. */
function openExp(it, lot){ const d = Math.round(num(it.openDays)); if (!d) return lot.expiry||'';
  const t=new Date(); t.setDate(t.getDate()+d); const lim = t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
  return !lot.expiry || lim<lot.expiry ? lim : lot.expiry; }

/* Take `need` from an ingredient: open packs first (soonest expiry), then open sealed packs from storage. */
function consume(it, need){
  const lots = clone(it.lots||[]).sort((a,b)=>((a.state==='sealed')-(b.state==='sealed')) || byExpiry(a,b));
  let rem = need, openedN = 0, rescued = false; const out=[];
  for (const l of lots){
    if (rem<=1e-9){ out.push(l); continue; }
    const take = Math.min(num(l.qty), rem); rem -= take;
    if (take>0 && l.expiry){ const d=daysUntil(l.expiry); if (d!=null && d>=0 && d<=3) rescued = true; }
    if (l.state==='sealed') openedN++;
    const left = num(l.qty)-take;
    if (left>1e-9) out.push({...l, state:'open', expiry:l.state==='sealed'?openExp(it,l):(l.expiry||''), qty:Math.round(left*1000)/1000});
  }
  return {lots:out, opened:openedN, short:Math.max(0,rem), used:need-Math.max(0,rem), rescued};
}
function needOf(ing, factor){
  if (ing.unit==='qb' || !UNITS[ing.unit]) return null;
  const [base, k] = UNITS[ing.unit]; return {base, q:num(ing.qty)*k*factor};
}
function recipeStatus(r, servings){
  const idx = itemIndex(); const factor = servings/(num(r.servings)||1);
  let missing = 0, expiring = false; const lines=[], missingNames=[];
  for (const ing of r.ingredients||[]){
    const n = needOf(ing, factor); if (isAlways(ing.name)){ lines.push({ing, it:null, n, always:true, qb:!n}); continue; } const it = findItem(ing.name, idx);
    const line = {ing, it, n};
    if (!n){ line.qb=true; lines.push(line); continue; }
    if (!it){ line.short=n.q; line.none=true; missing++; missingNames.push(ing.name); lines.push(line); continue; }
    if (it.unit!==n.base){ line.mismatch=true; missing++; missingNames.push(ing.name); lines.push(line); continue; }
    line.avail = total(it); line.short = Math.max(0, n.q-line.avail);
    if (line.short>1e-9){ missing++; missingNames.push(ing.name); }
    if (itemFlag(it)==='warn') expiring = true;
    lines.push(line);
  }
  return {lines, missing, expiring, missingNames};
}
function statusDot(st){
  if (st.missing===0) return h('span',{class:'dotok'},'Puoi farla');
  const n = st.missingNames||[];
  return h('span',{class:st.missing>2?'dotbad':'dotwarn'}, st.missing<=2 && n.length ? 'Manca: '+n.join(', ') : 'Mancano '+st.missing+' ingredienti');
}
function shoppingLines(){
  const idx = itemIndex(); const need = {};
  for (const p of [...(S.plan.planned||[]), ...weekPlanned()]){
    const r = S.recipes[p.id]; if (!r) continue;
    const factor = num(p.servings)/(num(r.servings)||1);
    for (const ing of r.ingredients||[]){
      const n = needOf(ing, factor); if (!n || isAlways(ing.name)) continue;
      const key = norm(ing.name)+'|'+n.base;
      need[key] = need[key] || {name:ing.name.trim(), unit:n.base, q:0, from:new Set()};
      need[key].q += n.q; need[key].from.add(r.name);
    }
  }
  const lines = [];
  for (const [key, x] of Object.entries(need)){
    const it = findItem(x.name, idx);
    const avail = it && it.unit===x.unit ? total(it) : 0;
    const short = x.q - avail;
    if (short>1e-9) lines.push({key:'r:'+key, name:it?it.name:x.name, unit:x.unit, short, itemId:it&&it.id, why:'Per '+[...x.from].join(', ')});
  }
  const listed = new Set(lines.map(l=>norm(l.name)));
  for (const [id,it] of Object.entries(S.items)){
    if (isLow(it) && !listed.has(norm(it.name))) lines.push({key:'m:'+id, name:it.name, unit:it.unit, short:num(it.min)-total(it), itemId:id, why:'Sotto la scorta minima di '+fmt(num(it.min),it.unit)});
  }
  return lines.sort((a,b)=>a.name.localeCompare(b.name,'it'));
}


/* =====================================================================
   New features: weekly menu, search by ingredients, share links,
   scanning extras, better timers, cooking diary, expiry notifications,
   colour themes, smoother transitions.
   ===================================================================== */
const LSX = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k, v){ try { v==null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch(e){} } };
const pad2 = n => String(n).padStart(2,'0');
const isoOf = d => d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const vibe = p => { try { navigator.vibrate && navigator.vibrate(p); } catch(e){} };

/* ---------- weekly menu ---------- */
const MEALS = [['pranzo','Pranzo'],['cena','Cena']];
function weekDays(off){ const d = new Date(); d.setHours(12,0,0,0); const dow = (d.getDay()+6)%7; d.setDate(d.getDate()-dow+off*7); return [...Array(7)].map((_,i)=>{ const x = new Date(d); x.setDate(d.getDate()+i); return x; }); }
function weekPlanned(){
  const w = S.plan.week || {}; const t = todayISO(); const lim = new Date(); lim.setDate(lim.getDate()+14); const max = isoOf(lim); const out = [];
  for (const [iso, day] of Object.entries(w)){ if (iso < t || iso > max || !day) continue; for (const [m] of MEALS){ const e = day[m]; if (e && !e.done && S.recipes[e.id]) out.push({id:e.id, servings:num(e.servings)||num(S.recipes[e.id].servings)||1}); } }
  return out;
}
function setSlot(iso, meal, val){
  const w = clone(S.plan.week || {}); const day = {...(w[iso]||{})};
  if (val) day[meal] = val; else delete day[meal];
  if (Object.keys(day).length) w[iso] = day; else delete w[iso];
  // keep the menu small: drop days older than 3 weeks
  const old = new Date(); old.setDate(old.getDate()-21); const cut = isoOf(old); for (const k of Object.keys(w)) if (k < cut) delete w[k];
  S.plan.week = w; savePlan();
}
function rankRecipes(){
  return Object.entries(S.recipes).map(([id,r])=>({id, r, st:recipeStatus(r, num(r.servings)||1)}))
    .sort((a,b)=> (a.st.missing-b.st.missing) || ((b.st.expiring?1:0)-(a.st.expiring?1:0)) || a.r.name.localeCompare(b.r.name,'it'));
}
function vMenu(){
  const off = S.wk || 0; const days = weekDays(off); const t = todayISO(); const w = S.plan.week || {};
  const fmtD = d => d.toLocaleDateString('it-IT',{day:'numeric', month:'short'});
  const n = days.reduce((a,d)=>a+MEALS.filter(([m])=>w[isoOf(d)] && w[isoOf(d)][m] && S.recipes[w[isoOf(d)][m].id]).length, 0);
  const out = [ ltitle('Menù', h('button',{class:'circ'+(VT()?' hot':''), 'aria-label':'Voto della famiglia', title:'Voto della famiglia', onclick:()=>openVote()}, thumbIcon()), h('button',{class:'circ', 'aria-label':'Riempi i pasti vuoti', title:'Riempi i pasti vuoti', onclick:autoFillWeek}, icon('sparkle','sm')), h('button',{class:'circ', 'aria-label':'Condividi il menù come immagine', title:'Condividi il menù come immagine', onclick:openMenuShare}, icon('share','sm'))), ...notes() ];
  out.push(h('div',{class:'wknav'},
    h('button',{class:'circ', 'aria-label':'Settimana prima', onclick:()=>{ S.wk = off-1; render(); }}, h('span',{style:'display:grid;transform:scaleX(-1)'}, icon('chev','sm'))),
    h('div',{class:'wkt'}, h('b',{}, off===0?'Questa settimana':off===1?'Prossima settimana':off===-1?'Settimana scorsa':'Settimana'), h('span',{}, fmtD(days[0])+' – '+fmtD(days[6])+' · '+n+(n===1?' pasto':' pasti'))),
    h('button',{class:'circ', 'aria-label':'Settimana dopo', onclick:()=>{ S.wk = off+1; render(); }}, icon('chev','sm'))));
  if (!Object.keys(S.recipes).length){ out.push(emptyBox('cal','Prima aggiungi qualche ricetta','Poi qui scegli cosa mangiare a pranzo e a cena, e la lista della spesa si prepara da sola.', h('button',{class:'btn fill', onclick:()=>{ location.hash='ricette'; }},'Vai alle ricette'))); return out; }
  out.push(h('div',{class:'mweek'}, days.map(d=>{
    const iso = isoOf(d); const past = iso < t;
    return h('section',{class:'mday'+(iso===t?' today':'')+(past?' past':'')},
      h('header',{}, h('b',{}, d.toLocaleDateString('it-IT',{weekday:'long'})), h('span',{}, iso===t?'Oggi':fmtD(d))),
      MEALS.map(([m,label])=>{
        const e = w[iso] && w[iso][m]; const r = e && S.recipes[e.id];
        if (!r) return h('button',{class:'mslot empty', onclick:()=>pickForSlot(iso, m)}, icon('plus','sm'), label);
        const st = recipeStatus(r, num(e.servings)||1); const src = photoSrc(r);
        return h('button',{class:'mslot'+(e.done?' done':''), onclick:()=>openSlot(iso, m)},
          h('span',{class:'mth', style:'--h:'+(HUE[r.category]??210)}, src?h('img',{src, alt:''}):icon(CICON[r.category]||'fork','sm')),
          h('span',{class:'mtx'}, h('span',{class:'ml'}, label+(e.done?' · fatto':'')), h('span',{class:'mn'}, r.name), h('span',{class:'ms'}, (num(e.servings)||1)+' porz. · ', st.missing===0?h('span',{class:'dotok'},'hai tutto'):h('span',{class:'dotwarn'},'manca '+st.missing))));
      }));
  })));
  out.push(h('div',{class:'sec-f'}, 'Quello che manca per i pasti da oggi in poi finisce da solo nella ', h('a',{href:'#spesa'},'lista della spesa'), '. Quando cucini un piatto con "Scala le scorte" lo segno come fatto.'));
  return out;
}
function pickForSlot(iso, meal){
  const st = {q:''};
  const d = new Date(iso+'T12:00'); const title = MEALS.find(x=>x[0]===meal)[1]+' · '+d.toLocaleDateString('it-IT',{weekday:'long', day:'numeric'});
  openSheet({live:true, title:'Scegli ricetta', build(){
    const q = norm(st.q); const list = rankRecipes().filter(x=>!q || norm(x.r.name).includes(q) || (x.r.ingredients||[]).some(i=>norm(i.name).includes(q)));
    return [ navbar('Scegli la ricetta', lnk('Annulla', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{}, title), h('div',{class:'rmeta'}, h('span',{},'Prima quelle che puoi già fare'))),
      h('div',{class:'search'}, icon('search'), h('input',{type:'search', id:'mp-q', placeholder:'Cerca ricetta o ingrediente', value:st.q, oninput:e=>{ st.q=e.target.value; drawSheet(); }})),
      list.length ? h('div',{class:'group withico'}, list.map(x=>h('button',{class:'cell', onclick:()=>{ setSlot(iso, meal, {id:x.id, servings:num(x.r.servings)||2}); closeSheet(); toast(x.r.name+' nel menù'); }},
        h('span',{class:'ico', style:'--h:'+(HUE[x.r.category]??210)}, icon(CICON[x.r.category]||'fork','sm')),
        h('span',{class:'grow'}, h('span',{class:'t'}, x.r.name), h('span',{class:'s'}, statusDot(x.st))), icon('chev','chev')))) : h('div',{class:'sec-f'},'Nessuna ricetta trovata.') ];
  }});
}
function openSlot(iso, meal){
  openSheet({live:true, title:'Pasto', build(){
    const e = S.plan.week && S.plan.week[iso] && S.plan.week[iso][meal]; const r = e && S.recipes[e.id]; if (!r) return null;
    const sv = num(e.servings)||1; const st = recipeStatus(r, sv);
    const set = v => setSlot(iso, meal, {...e, servings:Math.max(1, v)});
    return [ navbar(MEALS.find(x=>x[0]===meal)[1], lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{}, r.name), h('div',{class:'rmeta'}, h('span',{}, new Date(iso+'T12:00').toLocaleDateString('it-IT',{weekday:'long', day:'numeric', month:'long'})))),
      h('div',{class:'group'},
        h('div',{class:'cell'}, h('div',{class:'grow'}, h('span',{class:'t'},'Porzioni')), h('div',{class:'stepper'}, h('button',{'aria-label':'Meno', onclick:()=>set(sv-1)},'−'), h('output',{}, sv), h('button',{'aria-label':'Più', onclick:()=>set(sv+1)},'+'))),
        h('div',{class:'cell'}, h('div',{class:'grow'}, statusDot(st)))),
      h('div',{class:'actgrid'},
        h('button',{class:'btn on', onclick:()=>openDetail(e.id, sv)}, icon('doc'),'Apri la ricetta'),
        h('button',{class:'btn', onclick:()=>pickForSlot(iso, meal)}, icon('edit'),'Cambia'),
        h('button',{class:'btn', onclick:()=>{ setSlot(iso, meal, {...e, done:!e.done}); }}, icon('pot'), e.done?'Non ancora fatto':'Segna come fatto'),
        h('button',{class:'btn', style:'color:var(--red)', onclick:()=>{ setSlot(iso, meal, null); closeSheet(); toast('Tolto dal menù'); }}, icon('trash'),'Togli')) ];
  }});
}
function autoFillWeek(){
  const days = weekDays(S.wk||0); const t = todayISO(); const w = S.plan.week || {};
  const empty = []; for (const d of days){ const iso = isoOf(d); if (iso < t) continue; for (const [m] of MEALS) if (!(w[iso] && w[iso][m] && S.recipes[w[iso][m].id])) empty.push([iso, m]); }
  const ranked = rankRecipes(); if (!ranked.length){ toast('Prima aggiungi qualche ricetta'); return; }
  if (!empty.length){ toast(days.every(d=>isoOf(d)<t) ? 'Questa settimana è già passata' : 'La settimana è già piena'); return; }
  const used = new Set(days.flatMap(d=>MEALS.map(([m])=>w[isoOf(d)] && w[isoOf(d)][m] && w[isoOf(d)][m].id).filter(Boolean)));
  let k = 0; const next = () => { const fresh = ranked.filter(x=>!used.has(x.id)); const x = (fresh.length?fresh:ranked)[fresh.length?0:(k++ % ranked.length)]; used.add(x.id); return x; };
  const nw = clone(w); for (const [iso, m] of empty){ const x = next(); nw[iso] = {...(nw[iso]||{}), [m]:{id:x.id, servings:num(x.r.servings)||2}}; }
  S.plan.week = nw; savePlan(); vibe(10);
  toast('Ho riempito '+empty.length+(empty.length===1?' pasto':' pasti')+': prima le ricette che puoi già fare');
}

/* ---------- search by ingredients ---------- */
function openIngSearch(){
  const st = {sel:[], q:''};
  openSheet({live:true, title:'Cerca per ingredienti', build(){
    const names = new Map();
    for (const it of Object.values(S.items)) if (!it.leftover && total(it) > 0) names.set(norm(it.name), {n:it.name, have:true});
    for (const r of Object.values(S.recipes)) for (const i of r.ingredients||[]){ const k = norm(i.name); if (k && !names.has(k)) names.set(k, {n:i.name.trim(), have:false}); }
    const q = norm(st.q);
    const all = [...names.values()].filter(x=>!q || norm(x.n).includes(q)).sort((a,b)=>(b.have-a.have) || a.n.localeCompare(b.n,'it'));
    const match = (ing, sel) => { const a = norm(ing), b = norm(sel); return a.includes(b) || b.includes(a) || words(a).some(w=>words(b).includes(w)); };
    const res = st.sel.length ? Object.entries(S.recipes).map(([id,r])=>{ const hit = st.sel.filter(s=>(r.ingredients||[]).some(i=>match(i.name, s))); return {id, r, hit}; })
      .filter(x=>x.hit.length).sort((a,b)=>(b.hit.length-a.hit.length) || a.r.name.localeCompare(b.r.name,'it')) : [];
    const toggle = n => { st.sel = st.sel.includes(n) ? st.sel.filter(x=>x!==n) : [...st.sel, n]; vibe(5); drawSheet(); };
    return [ navbar('Cerca per ingredienti', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Cosa vuoi usare?'), h('div',{class:'rmeta'}, h('span',{}, 'Scegli 2 o 3 ingredienti: ti mostro le ricette che li usano'))),
      st.sel.length ? h('div',{class:'chips'}, st.sel.map(n=>h('button',{class:'chip', 'aria-pressed':'true', onclick:()=>toggle(n)}, n, ' ×'))) : null,
      h('div',{class:'search'}, icon('search'), h('input',{type:'search', id:'is-q', placeholder:'Filtra gli ingredienti', value:st.q, oninput:e=>{ st.q=e.target.value; drawSheet(); }})),
      h('div',{class:'chips ingpick'}, all.slice(0, 60).map(x=>st.sel.includes(x.n)?null:h('button',{class:'chip'+(x.have?' have':''), onclick:()=>toggle(x.n)}, x.n))),
      h('div',{class:'sec-f', style:'margin-top:0'}, 'In evidenza quelli che hai in dispensa.'),
      st.sel.length ? h('div',{class:'sec-h'}, h('span',{}, res.length ? res.length+(res.length===1?' ricetta':' ricette') : 'Nessuna ricetta li usa')) : null,
      res.length ? h('div',{class:'group'}, res.map(x=>h('button',{class:'cell', onclick:()=>openDetail(x.id)},
        h('span',{class:'grow'}, h('span',{class:'t'}, x.r.name), h('span',{class:'s'}, (x.hit.length===st.sel.length ? 'Li usa tutti' : 'Ne usa '+x.hit.length+' su '+st.sel.length)+' · '+x.hit.join(', '))),
        icon('chev','chev')))) : null ];
  }});
}

/* ---------- share a recipe with a link ---------- */
const b64u = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i+0x8000)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
const unb64u = s => { const b = atob(s.replace(/-/g,'+').replace(/_/g,'/')); const u = new Uint8Array(b.length); for (let i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; };
async function streamBytes(bytes, T){ const s = new Blob([bytes]).stream().pipeThrough(new T('deflate-raw')); return new Uint8Array(await new Response(s).arrayBuffer()); }
async function shareLink(r){
  const data = {n:r.name, c:r.category||'', s:num(r.servings)||1, m:num(r.minutes)||0, i:(r.ingredients||[]).map(x=>[x.name, x.qty ?? x.q ?? '', x.unit||'']), p:splitSteps(r.steps), t:r.tags||[]};
  const raw = new TextEncoder().encode(JSON.stringify(data));
  let enc;
  try { enc = 'z' + b64u(await streamBytes(raw, CompressionStream)); } catch(e){ enc = 'j' + b64u(raw); }
  return location.origin + location.pathname + '#ricetta=' + enc;
}
async function readShared(enc){
  const bytes = unb64u(enc.slice(1));
  const out = enc[0]==='z' ? await streamBytes(bytes, DecompressionStream) : bytes;
  return JSON.parse(new TextDecoder().decode(out));
}
async function openSharedFromHash(){
  const m = location.hash.match(/^#ricetta=([A-Za-z0-9_-]+)/); if (!m) return false;
  try { history.replaceState(null, '', location.pathname + '#ricette'); } catch(e){}
  let d; try { d = await readShared(m[1]); } catch(e){ toast('Il link della ricetta non è valido o è incompleto'); return true; }
  const r = {name:String(d.n||'Ricetta'), category:RCATS.includes(d.c)?d.c:'Altro', servings:num(d.s)||1, minutes:num(d.m)||0,
    ingredients:(d.i||[]).map(x=>({name:String(x[0]||''), qty:x[1]===''?'':num(x[1]), unit:String(x[2]||'')})).filter(x=>x.name), steps:(d.p||[]).map(String).join('\n'), tags:(d.t||[]).map(String)};
  const show = () => openSheet({live:false, title:'Ricetta ricevuta', build(){ return [
    navbar('Ricetta ricevuta', lnk('Chiudi', closeSheet)),
    h('div',{class:'sh-title'}, h('h2',{}, r.name), h('div',{class:'rmeta'}, h('span',{}, r.category), r.minutes?h('span',{}, icon('clock'), r.minutes+' min'):null, h('span',{}, icon('users'), r.servings+' porzioni'))),
    h('div',{class:'note', style:'margin:0'}, h('span',{}, 'Qualcuno ti ha mandato questa ricetta. Salvala per trovarla nel tuo ricettario.')),
    h('div',{class:'sec-h'}, h('span',{},'Ingredienti')),
    h('div',{class:'group'}, r.ingredients.map(i=>h('div',{class:'cell'}, h('span',{class:'grow t'}, i.name), h('span',{class:'q'}, i.qty!==''?fmt(i.qty, i.unit||'pz'):'q.b.')))),
    h('div',{class:'sec-h'}, h('span',{},'Preparazione')),
    h('div',{class:'group'}, h('ol',{class:'steps'}, splitSteps(r.steps).map(t=>h('li',{}, h('span',{}, t))))),
    h('button',{class:'btn fill big', onclick:()=>{ const id = uid(); put('recipes', id, r); closeSheet(); toast('Salvata nel tuo ricettario'); setTimeout(()=>openDetail(id), 300); }}, icon('plus','sm'),'Salva nel mio ricettario') ]; }});
  const go = () => { if (typeof splash!=='undefined' && splash) return setTimeout(go, 400); show(); }; setTimeout(go, 700);
  return true;
}

/* ---------- scanning extras ---------- */
function scanBeep(){ vibe(40); try { actx = actx || new (window.AudioContext||window.webkitAudioContext)(); const o=actx.createOscillator(), g=actx.createGain(); o.type='sine'; o.frequency.value=1320; g.gain.setValueAtTime(.0001,actx.currentTime); g.gain.exponentialRampToValueAtTime(.18,actx.currentTime+.01); g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+.12); o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime+.13); } catch(e){} }
function finishPack(id){
  const it = clone(S.items[id]); if (!it) return;
  const lots = (it.lots||[]).slice(); const open = lots.filter(l=>l.state!=='sealed').sort(byExpiry); const seal = lots.filter(l=>l.state==='sealed').sort(byExpiry);
  const lot = open[0] || seal[0]; if (!lot){ toast('Non ce n\'è più in dispensa'); return; }
  it.lots = lots.filter(l=>l.id!==lot.id); put('items', id, it);
  logEvent({type:'use', name:it.name, qty:num(lot.qty), unit:it.unit});
  vibe(15); toast(it.name+': tolta una confezione'+(total(it)>0?' · ne restano '+fmt(total(it), it.unit):' · finito'));
}
function quickExp(inputId, after){
  const set = days => { const d = new Date(); d.setDate(d.getDate()+days); const v = isoOf(d); const el = document.getElementById(inputId); if (el){ el.value = v; el.dispatchEvent(new Event('input', {bubbles:true})); el.dispatchEvent(new Event('change', {bubbles:true})); } if (after) after(v); vibe(5); };
  return h('div',{class:'cell qexp'}, h('span',{class:'s'},'Veloce:'), [['+3 g',3],['+1 sett.',7],['+1 mese',30],['+3 mesi',91],['+1 anno',365]].map(([l,d])=>h('button',{type:'button', class:'chip', onclick:()=>set(d)}, l)));
}

/* ---------- better timers (they keep running outside cooking mode) ---------- */
const TIMERS = [];
function timerLeft(t){ return Math.max(0, t.paused ? t.left : t.end - Date.now()); }
function fmtLeft(ms){ const s = Math.ceil(ms/1000); const hh = Math.floor(s/3600), mm = Math.floor(s%3600/60), ss = s%60; return (hh?hh+':'+pad2(mm):mm)+':'+pad2(ss); }
function addTimer(label, mins){
  TIMERS.push({id:uid(), label, end:Date.now()+mins*60000, done:false, paused:false, left:0});
  try { actx = actx || new (window.AudioContext||window.webkitAudioContext)(); } catch(e){}
  try { if (window.Notification && Notification.permission==='default') Notification.requestPermission(); } catch(e){}
  vibe(10); if (cookState) drawCook(); drawTimerDock();
}
function timerDone(t){
  beep(); setTimeout(beep, 450); setTimeout(beep, 900); vibe([300,150,300,150,300]); toast('Timer finito: '+t.label);
  if (document.hidden) notify('Timer finito', t.label, 'rd-timer-'+t.id);
}
function updateTimers(){
  document.querySelectorAll('[data-timer]').forEach(el=>{ const t = TIMERS.find(x=>x.id===el.dataset.timer); if (!t) return; const b = el.querySelector('b'); if (b) b.textContent = t.done ? 'Fatto!' : fmtLeft(timerLeft(t)); });
}
setInterval(()=>{
  let changed = false;
  for (const t of TIMERS) if (!t.done && !t.paused && Date.now() >= t.end){ t.done = true; changed = true; timerDone(t); }
  updateTimers(); if (changed){ if (cookState) drawCook(); drawTimerDock(); }
}, 500);
function timerChip(t){
  const redraw = () => { if (cookState) drawCook(); drawTimerDock(); };
  return h('div',{class:'timer'+(t.done?' ring':'')+(t.paused?' paused':''), 'data-timer':t.id},
    icon('timer','sm'), h('span',{class:'tl'}, t.label), h('b',{}, t.done?'Fatto!':fmtLeft(timerLeft(t))),
    t.done ? null : h('button',{class:'tb', 'aria-label':t.paused?'Riprendi':'Pausa', onclick:()=>{ if (t.paused){ t.end = Date.now()+t.left; t.paused=false; } else { t.left = t.end-Date.now(); t.paused=true; } redraw(); }}, t.paused?'▶':'❚❚'),
    t.done ? null : h('button',{class:'tb', 'aria-label':'Un minuto in più', onclick:()=>{ if (t.paused) t.left += 60000; else t.end += 60000; updateTimers(); }}, '+1'),
    h('button',{class:'tb', 'aria-label':'Togli il timer', onclick:()=>{ TIMERS.splice(TIMERS.indexOf(t), 1); redraw(); }}, '×'));
}
function timerPicker(c, stepLabel){
  if (!c.pickT) return h('button',{class:'btn', onclick:()=>{ c.pickT = true; drawCook(); }}, icon('plus','sm'),'Timer');
  return h('div',{class:'tpick'}, h('span',{class:'s'},'Quanti minuti?'), [1,3,5,8,10,15,20,30,45,60].map(m=>h('button',{class:'chip', onclick:()=>{ c.pickT = false; addTimer(stepLabel+' · '+m+' min', m); }}, String(m))), h('button',{class:'chip', onclick:()=>{ c.pickT=false; drawCook(); }}, '×'));
}
function drawTimerDock(){
  let dock = document.getElementById('timerDock');
  if (!dock){ dock = document.createElement('div'); dock.id = 'timerDock'; dock.className = 'tdock'; document.body.append(dock); }
  if (cookState || !TIMERS.length){ dock.replaceChildren(); dock.hidden = true; return; }
  dock.hidden = false; dock.replaceChildren(...TIMERS.map(timerChip));
}

/* ---------- cooking diary ---------- */
async function smallPhoto(file){
  const url = URL.createObjectURL(file);
  try { const im = await new Promise((res, rej)=>{ const i = new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=url; });
    const k = Math.min(1, 560/Math.max(im.naturalWidth, im.naturalHeight)); const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth*k); c.height = Math.round(im.naturalHeight*k);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .62); } finally { URL.revokeObjectURL(url); }
}
function stars(n, size){ return h('span',{class:'stars', style:size?'font-size:'+size:'' , 'aria-label':n+' stelle su 5'}, [1,2,3,4,5].map(i=>h('span',{class:i<=n?'on':''},'★'))); }
function avgStars(r){ const j = (r.journal||[]).filter(e=>e.stars); return j.length ? Math.round(j.reduce((a,e)=>a+e.stars,0)/j.length*10)/10 : 0; }
function openJournal(id, fromCook){
  const st = {stars:0, note:'', photo:'', busy:false};
  openSheet({live:true, title:'Diario', build(){
    const r = S.recipes[id]; if (!r) return null;
    return [ navbar('Diario del piatto', lnk(fromCook?'Salta':'Annulla', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{}, fromCook?'Com\'è venuto?':'Aggiungi al diario'), h('div',{class:'rmeta'}, h('span',{}, r.name))),
      h('div',{class:'starpick', role:'radiogroup', 'aria-label':'Voto'}, [1,2,3,4,5].map(i=>h('button',{class:i<=st.stars?'on':'', role:'radio', 'aria-checked':String(st.stars===i), 'aria-label':i+(i===1?' stella':' stelle'), onclick:()=>{ st.stars=i; vibe(6); drawSheet(); }},'★'))),
      h('textarea',{class:'area', id:'jn-note', placeholder:'Note: cosa cambiare la prossima volta, con chi l\'hai mangiato…', style:'min-height:110px', oninput:e=>{ st.note=e.target.value; }}, st.note),
      st.photo ? h('div',{class:'hero-img', style:'height:200px'}, h('img',{src:st.photo, alt:'Foto del piatto'})) : null,
      h('label',{class:'btn', style:'cursor:pointer'}, icon('camera','sm'), st.busy?'Preparo la foto…':(st.photo?'Cambia foto':'Aggiungi una foto'),
        h('input',{type:'file', accept:'image/*', hidden:true, onchange:async e=>{ const f = e.target.files[0]; if (!f) return; st.busy=true; drawSheet(); try { st.photo = await smallPhoto(f); } catch(err){ toast('Non riesco a leggere la foto'); } st.busy=false; drawSheet(); }})),
      h('button',{class:'btn fill big', disabled:!st.stars && !st.note.trim() && !st.photo, onclick:()=>{
        const c = clone(r); c.journal = [{at:new Date().toISOString(), stars:st.stars, note:st.note.trim(), photo:st.photo}, ...(r.journal||[])].slice(0, 25).map((e,k)=>k<6?e:{...e, photo:''});
        put('recipes', id, c); closeSheet(); toast('Salvato nel diario'); }}, 'Salva nel diario') ];
  }});
}
function journalBlock(id, r){
  const j = r.journal || [];
  const out = [ h('div',{class:'sec-h'}, h('span',{}, 'Diario'), j.length ? h('span',{}, avgStars(r) ? '★ '+nf.format(avgStars(r))+' · ' : '', j.length+(j.length===1?' volta':' volte')) : null) ];
  out.push(h('div',{class:'group'},
    j.slice(0, 6).map((e, k)=>h('div',{class:'cell jentry'},
      e.photo ? h('img',{class:'jph', src:e.photo, alt:''}) : null,
      h('div',{class:'grow'}, h('span',{class:'t'}, new Date(e.at).toLocaleDateString('it-IT',{day:'numeric', month:'long', year:'numeric'}), ' ', e.stars?stars(e.stars, '.85rem'):null), e.note?h('span',{class:'s', style:'white-space:pre-wrap'}, e.note):null),
      h('button',{class:'btn sm plain red', 'aria-label':'Elimina questa nota', onclick:()=>{ const c = clone(r); c.journal = j.filter((_,i)=>i!==k); put('recipes', id, c); }}, icon('trash','sm')))),
    h('button',{class:'cell', style:'color:var(--accent);font-weight:600', onclick:()=>openJournal(id)}, icon('plus','sm'), j.length?'Aggiungi una nota':'Scrivi com\'è venuto: voto, note e foto')));
  out.push(h('div',{class:'group', style:'margin-top:10px'}, h('button',{class:'cell', style:'color:var(--accent);font-weight:600', onclick:()=>pickDayFor(id)}, icon('cal','sm'), 'Metti nel menù della settimana'),
    h('button',{class:'cell', onclick:()=>openCollections(id)}, h('span',{style:'color:var(--accent);display:grid'}, icon('star','sm')), h('span',{class:'grow'}, h('span',{class:'t', style:'color:var(--accent);font-weight:600'},'Cartelle'), (r.cols||[]).length?h('span',{class:'s'}, r.cols.join(', ')):null)),
    h('button',{class:'cell', style:'color:var(--accent);font-weight:600', onclick:openConverter}, icon('list','sm'), 'Converti misure (tazze, once…)')));
  return out;
}
function pickDayFor(id){
  const r = S.recipes[id]; if (!r) return; const st = {off:0};
  openSheet({live:true, title:'Nel menù', build(){
    const days = weekDays(st.off).filter(d=>isoOf(d) >= todayISO()); const w = S.plan.week || {};
    return [ navbar('Metti nel menù', lnk('Indietro', ()=>openDetail(id))),
      h('div',{class:'sh-title'}, h('h2',{}, r.name), h('div',{class:'rmeta'}, h('span',{}, st.off ? 'Prossima settimana' : 'Questa settimana'))),
      h('div',{class:'group'}, days.map(d=>{ const iso = isoOf(d); return h('div',{class:'cell'}, h('span',{class:'grow t', style:'text-transform:capitalize'}, d.toLocaleDateString('it-IT',{weekday:'long', day:'numeric'})),
        MEALS.map(([m,l])=>{ const e = w[iso] && w[iso][m]; const mine = e && e.id===id; return h('button',{class:'chip', 'aria-pressed':String(!!mine), title:e && S.recipes[e.id] && !mine ? 'Al posto di '+S.recipes[e.id].name : '', onclick:()=>{ setSlot(iso, m, mine?null:{id, servings:num(r.servings)||2}); vibe(6); if (!mine) toast('Aggiunta: '+l.toLowerCase()+' di '+d.toLocaleDateString('it-IT',{weekday:'long'})); }}, l+(e && !mine && S.recipes[e.id] ? ' •' : '')); })); })),
      h('button',{class:'btn', onclick:()=>{ st.off = st.off ? 0 : 1; drawSheet(); }}, st.off ? 'Torna a questa settimana' : 'Prossima settimana') ];
  }});
}
/* After cooking: mark the menu entry as done and offer the diary. */
const _logEventBase = logEvent;
logEvent = function(e){
  _logEventBase(e);
  if (e && e.type==='cook' && e.recipeId){
    const w = S.plan.week || {}; const t = todayISO();
    const hit = Object.keys(w).filter(k=>k<=t).sort().reverse().map(k=>[k, MEALS.map(([m])=>m).find(m=>w[k][m] && w[k][m].id===e.recipeId && !w[k][m].done)]).find(x=>x[1]);
    if (hit) setSlot(hit[0], hit[1], {...w[hit[0]][hit[1]], done:true});
    setTimeout(()=>{ if (!S.sheet) openJournal(e.recipeId, true); }, 650);
  }
};

/* ---------- expiry notifications ---------- */
async function notify(title, body, tag){
  try {
    if (!window.Notification || Notification.permission !== 'granted') return false;
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    const opt = {body, tag, icon:'icons/icon-192.png', badge:'icons/icon-192.png', renotify:true, data:{url:location.pathname}};
    if (reg) await reg.showNotification(title, opt); else new Notification(title, opt);
    return true;
  } catch(e){ return false; }
}
function expiringSoon(){
  const out = [];
  for (const it of Object.values(S.items)){ const e = nearest(it.lots||[]); if (!e) continue; const d = daysUntil(e); if (d <= 2) out.push({name:it.name, d}); }
  return out.sort((a,b)=>a.d-b.d);
}
const notifOn = () => LSX.get('rd-notify')==='1' && window.Notification && Notification.permission==='granted';
async function expiryCheck(){
  // hand the dates to the service worker so Android can remind you even with the app closed
  try { const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); const list = Object.values(S.items).map(it=>({n:it.name, e:nearest(it.lots||[])})).filter(x=>x.e);
    if (reg && reg.active) reg.active.postMessage({type:'rd-exp', list, on:notifOn()}); } catch(e){}
  if (!notifOn() || LSX.get('rd-notified')===todayISO()) return;
  const due = expiringSoon(); if (!due.length) return;
  const when = d => d<0?'scaduto':d===0?'oggi':d===1?'domani':'tra 2 giorni';
  if (await notify(due.length===1 ? due[0].name+' scade '+when(due[0].d) : due.length+' prodotti in scadenza', due.slice(0,4).map(x=>x.name+' ('+when(x.d)+')').join(', ')+(due.length>4?'…':''), 'rd-exp')) LSX.set('rd-notified', todayISO());
}
async function enableNotifications(on){
  if (!on){ LSX.set('rd-notify', null); render(); toast('Avvisi scadenze spenti'); return; }
  if (!window.Notification){ toast(/iphone|ipad/i.test(navigator.userAgent) ? 'Su iPhone gli avvisi funzionano solo con l\'app aggiunta alla schermata Home' : 'Questo browser non supporta gli avvisi'); return; }
  const p = await Notification.requestPermission();
  if (p !== 'granted'){ toast('Permesso negato: puoi riattivarlo dalle impostazioni del telefono'); return; }
  LSX.set('rd-notify', '1'); LSX.set('rd-notified', null);
  try { const reg = await navigator.serviceWorker.getRegistration(); if (reg && 'periodicSync' in reg) await reg.periodicSync.register('rd-exp', {minInterval: 12*60*60*1000}); } catch(e){}
  render(); await notify('Avvisi attivi', 'Ti avviso quando qualcosa sta per scadere.', 'rd-test'); expiryCheck();
}
let expT; function scheduleExpiryCheck(){ clearTimeout(expT); expT = setTimeout(expiryCheck, 2500); }

/* ---------- colour themes ---------- */
const THEMES = [['azzurro','Azzurro','#5AA6E6'],['salvia','Salvia','#6FAF84'],['cipria','Cipria','#E28FA3'],['lavanda','Lavanda','#9A86DD']];
function applyTheme(t){
  if (t && t!=='azzurro') document.documentElement.dataset.accent = t; else delete document.documentElement.dataset.accent;
  const x = t && t!=='azzurro' ? '-'+t : ''; const set = (sel, v) => { const el = document.querySelector(sel); if (el && el.getAttribute('href') !== v) el.setAttribute('href', v); };
  set('link[rel=manifest]', 'manifest'+x+'.webmanifest'); set('link[rel=apple-touch-icon]', 'icons/apple-touch-icon'+x+'.png'); set('link[rel=icon]', 'icons/favicon-32'+x+'.png');
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{ if (!m.media || matchMedia(m.media).matches) m.content = bg || m.content; });
}
applyTheme(LSX.get('rd-theme'));

/* ---------- settings rows for the new features ---------- */
function featureSettings(){
  const cur = LSX.get('rd-theme') || 'azzurro'; const on = notifOn();
  return [ h('div',{class:'sec-h'}, h('b',{},'Aspetto e avvisi')),
    h('div',{class:'group'},
      appearanceExtra(),
      h('div',{class:'cell colcell'}, h('span',{class:'grow'}, h('span',{class:'t'},'Colore dell\'app'), h('span',{class:'s'}, (THEMES.find(x=>x[0]===cur)||THEMES[0])[1])),
        h('div',{class:'swatches', role:'radiogroup', 'aria-label':'Colore dell\'app'}, THEMES.map(([k,l,c])=>h('button',{class:'sw', role:'radio', 'aria-checked':String(cur===k), 'aria-label':l, title:l, style:'--c:'+c, onclick:()=>{ LSX.set('rd-theme', k==='azzurro'?null:k); withTransition(()=>{ applyTheme(k); render(); }); vibe(8); }})))),
      h('button',{class:'cell', onclick:()=>openWhatsNew(true)}, h('span',{class:'grow'}, h('span',{class:'t'},'Novità e aggiornamenti'), h('span',{class:'s'},'Cosa è cambiato in ogni versione')), icon('chev','chev')),
      h('button',{class:'cell', onclick:()=>openGuide(0)}, h('span',{class:'grow'}, h('span',{class:'t'},'Guida all\'uso'), h('span',{class:'s'},'Giro interattivo con prove da toccare')), icon('chev','chev')),
      h('button',{class:'cell', onclick:openSeasonBg}, h('span',{class:'grow'}, h('span',{class:'t'},'Sfondo di stagione'), h('span',{class:'s'}, (SEASONS.find(x=>x[0]===seasonPref())||SEASONS[0])[1])), icon('chev','chev')),
      h('button',{class:'cell', onclick:openPlaces}, h('span',{class:'grow'}, h('span',{class:'t'},'Ripiani e zone'), h('span',{class:'s'}, placesList().join(', '))), icon('chev','chev')),
      h('button',{class:'cell', onclick:openAlways}, h('span',{class:'grow'}, h('span',{class:'t'},'Sempre disponibili'), h('span',{class:'s'}, alwaysList().join(', ') || 'Nessuno')), icon('chev','chev')),
      h('label',{class:'cell', style:'cursor:pointer'}, h('span',{class:'grow'}, h('span',{class:'t'},'Avvisi scadenze'), h('span',{class:'s'}, on ? 'Ti avviso una volta al giorno se qualcosa scade entro 2 giorni' : 'Una notifica quando qualcosa sta per scadere')),
        h('input',{type:'checkbox', class:'switch', checked:on, onchange:e=>enableNotifications(e.target.checked)}))),
    h('div',{class:'sec-f'}, 'Su Android gli avvisi arrivano anche ad app chiusa (con l\'app installata). Su iPhone, con l\'app sulla schermata Home, arrivano quando la apri.') ];
}

/* ---------- smoother transitions ---------- */
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function withTransition(fn){ if (document.startViewTransition && !reduceMotion()) document.startViewTransition(fn); else fn(); }

/* ---------- ingredients you always have (water…) ---------- */
const alwaysList = () => Array.isArray(S.plan.always) ? S.plan.always : ['Acqua'];
function isAlways(name){ const n = norm(name); return !!n && alwaysList().some(x=>{ const a = norm(x); return a && (n===a || n.startsWith(a+' ')); }); }
function setAlways(list){ S.plan.always = [...new Set(list.map(x=>String(x).trim()).filter(Boolean))]; savePlan(); }
function openAlways(){
  const add = () => { const el = document.getElementById('al-new'); const v = el && el.value.trim(); if (!v) return; if (!isAlways(v)) setAlways([...alwaysList(), v.charAt(0).toUpperCase()+v.slice(1)]); el.value = ''; vibe(6); };
  openSheet({live:true, title:'Sempre disponibili', build(){
    const list = alwaysList(); const sugg = ['Acqua','Sale','Pepe','Olio','Ghiaccio','Acqua calda'].filter(x=>!isAlways(x));
    return [ navbar('Sempre disponibili', lnk('Fatto', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Ce l\'hai sempre'), h('div',{class:'rmeta'}, h('span',{},'Non li devi mettere in dispensa: nelle ricette non risultano mai mancanti, non vanno nella spesa e non vengono scalati.'))),
      h('div',{class:'group'},
        list.map(x=>h('div',{class:'cell'}, h('span',{class:'grow t'}, x), h('button',{class:'btn sm plain red', 'aria-label':'Togli '+x, onclick:()=>setAlways(list.filter(y=>y!==x))}, icon('trash','sm')))),
        h('div',{class:'cell'}, h('span',{style:'color:var(--accent);display:grid'}, icon('plus')),
          h('input',{type:'text', id:'al-new', placeholder:'Aggiungi (es. sale)', 'aria-label':'Aggiungi ingrediente sempre disponibile', style:'flex:1;border:0;background:transparent;outline:0;padding:6px 0;min-width:0', onkeydown:e=>{ if (e.key==='Enter') add(); }}),
          h('button',{class:'btn sm', onclick:add},'Aggiungi'))),
      sugg.length ? h('div',{class:'sec-h'}, h('span',{},'Suggeriti')) : null,
      sugg.length ? h('div',{class:'chips wrap'}, sugg.map(x=>h('button',{class:'chip', onclick:()=>{ setAlways([...list, x]); vibe(6); }}, '+ '+x))) : null,
      h('div',{class:'sec-f'}, 'Vale anche per le varianti: "Acqua" copre "acqua tiepida" o "acqua fredda".') ];
  }});
}


/* =====================================================================
   v1.3: product photos, automatic covers, list/grid views, more colours,
   hands-free cooking with read-aloud, family pantry, supermarket mode,
   low-stock alerts, freezer, expiry calendar, collections, seasonal
   recipes, unit conversion.
   ===================================================================== */

/* ---------- unit conversion (cups, spoons, ounces…) ---------- */
const XUNITS = {
  cucchiaio:{ml:15, label:'cucchiaio', plural:'cucchiai'}, cucchiaino:{ml:5, label:'cucchiaino', plural:'cucchiaini'},
  tazza:{ml:240, label:'tazza', plural:'tazze'}, bicchiere:{ml:200, label:'bicchiere', plural:'bicchieri'},
  floz:{ml:29.57, label:'fl oz', plural:'fl oz'}, oz:{g:28.35, label:'oz', plural:'oz'}, lb:{g:453.6, label:'lb', plural:'lb'}
};
/* grams per millilitre for common solids, so "1 tazza di farina" becomes grams */
const DENSITY = [[/farina|fecola|amido|maizena/,0.53],[/zucchero a velo|cacao/,0.5],[/zucchero|sale/,0.85],[/burro|margarina/,0.95],[/riso/,0.8],[/avena|fiocchi/,0.36],
  [/parmigiano|grana|formaggio grattugiato/,0.4],[/pangrattato/,0.45],[/mandorle|nocciole|noci|frutta secca/,0.6],[/cioccolato/,0.7],[/miele/,1.4],[/yogurt|panna|ricotta|mascarpone/,1.0],[/lenticchie|ceci|fagioli|legumi/,0.8],[/uvetta/,0.65],[/cocco/,0.35],[/semola/,0.65],[/lievito|bicarbonato/,0.8]];
const densityOf = name => { const n = norm(name); const d = DENSITY.find(([re])=>re.test(n)); return d ? d[1] : 0; };
const _needOfBase = needOf;
needOf = function(ing, factor){
  const x = XUNITS[ing.unit];
  if (!x) return _needOfBase(ing, factor);
  const q = num(ing.qty) * factor; if (!q) return null;
  const from = nf.format(Math.round(q*100)/100)+' '+(Math.abs(q-1)<1e-9 ? x.label : x.plural);
  if (x.g) return {base:'g', q:q*x.g, from};
  const d = densityOf(ing.name);
  return d ? {base:'g', q:Math.round(q*x.ml*d), from} : {base:'ml', q:q*x.ml, from};
};
const qtyText = n => n.from ? n.from+' ≈ '+fmt(n.q, n.base) : fmt(n.q, n.base);
function openConverter(){
  const st = {q:'1', u:'tazza', ing:''};
  openSheet({live:true, title:'Converti misure', build(){
    const ings = {name:st.ing, unit:st.u, qty:st.q}; const n = needOf(ings, 1);
    const units = [['tazza','tazze'],['cucchiaio','cucchiai'],['cucchiaino','cucchiaini'],['bicchiere','bicchieri'],['oz','once (oz)'],['lb','libbre (lb)'],['floz','once liquide (fl oz)']];
    return [ navbar('Converti misure', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Da tazze e once a grammi'), h('div',{class:'rmeta'}, h('span',{},'Per le ricette straniere o della nonna'))),
      h('div',{class:'group'},
        h('div',{class:'frow'}, h('label',{for:'cv-q'},'Quantità'), h('input',{type:'number', id:'cv-q', min:'0', step:'any', value:st.q, inputmode:'decimal', oninput:e=>{ st.q=e.target.value; drawSheet(); }})),
        h('div',{class:'frow'}, h('label',{for:'cv-u'},'Misura'), h('select',{id:'cv-u', onchange:e=>{ st.u=e.target.value; drawSheet(); }}, units.map(([v,t])=>h('option',{value:v, selected:st.u===v}, t)))),
        h('div',{class:'frow'}, h('label',{for:'cv-i'},'Ingrediente'), h('input',{type:'text', id:'cv-i', value:st.ing, placeholder:'Es. farina (facoltativo)', oninput:e=>{ st.ing=e.target.value; drawSheet(); }}))),
      h('div',{class:'convres'}, n ? h('b',{}, '≈ '+fmt(n.q, n.base)) : h('b',{},'—'), n && n.base==='ml' && XUNITS[st.u].ml ? h('span',{}, 'Scrivi l\'ingrediente per avere i grammi (farina, zucchero, burro, riso…)') : null),
      h('div',{class:'sec-f'},'Nelle ricette puoi usare direttamente tazze, cucchiai, once e libbre: le converto io in grammi o millilitri per controllare la dispensa e fare la spesa.') ];
  }});
}

/* ---------- automatic covers for recipes without a photo ---------- */
function seedOf(s){ let x = 7; for (const ch of String(s)) x = (x*31 + ch.charCodeAt(0)) >>> 0; return x; }
function coverArt(r, big){
  const s = seedOf(r.name||''); const hh = HUE[r.category] ?? 210;
  return h('div',{class:'art p'+(s%4)+(big?' big':''), style:'--h:'+hh+';--h2:'+((hh+28+(s%40))%360)+';--rot:'+(s%360)+'deg', 'aria-hidden':'true'},
    h('span',{class:'artic'}, icon(CICON[r.category]||'fork')), h('span',{class:'artn'}, (r.name||'').trim().split(/\s+/).slice(0,3).join(' ')));
}

/* ---------- list / grid views ---------- */
const viewPref = k => LSX.get('rd-view-'+k) || (k==='r' ? 'grid' : 'list');
function viewToggle(k){
  const cur = viewPref(k); const set = v => { LSX.set('rd-view-'+k, v); vibe(5); withTransition(render); };
  return h('div',{class:'vtoggle', role:'group', 'aria-label':'Vista'},
    h('button',{'aria-pressed':String(cur==='grid'), 'aria-label':'Vista a griglia', title:'Griglia', onclick:()=>set('grid')}, h('span',{class:'vg'}, h('i'),h('i'),h('i'),h('i'))),
    h('button',{'aria-pressed':String(cur==='list'), 'aria-label':'Vista a elenco', title:'Elenco', onclick:()=>set('list')}, h('span',{class:'vl'}, h('i'),h('i'),h('i'))));
}

/* ---------- product photos from Open Food Facts ---------- */
const offImg = p => String(p.image_front_small_url || p.image_small_url || p.image_front_url || '').replace(/^http:/, 'https:');
function itemThumb(it){ return it.img && /^https:\/\//.test(it.img) ? h('img',{class:'pimg', src:it.img, alt:'', loading:'lazy', referrerpolicy:'no-referrer', onerror:e=>{ e.target.remove(); }}) : null; }
let photoFill = 0;
async function fillPhotos(){
  // quietly find a photo for products that have a barcode but no picture yet (a few per session)
  if (photoFill > 6 || !navigator.onLine) return;
  const todo = Object.entries(S.items).filter(([,it])=>!it.img && !it.imgTried && (it.barcodes||[]).length).slice(0, 3);
  for (const [id, it] of todo){
    photoFill++;
    try { const r = await fetch('https://world.openfoodfacts.org/api/v2/product/'+String(it.barcodes[0]).replace(/\D/g,'')+'.json?fields=image_front_small_url,image_small_url,image_front_url');
      const j = r.ok ? await r.json() : null; const img = j && j.product ? offImg(j.product) : '';
      const c = clone(S.items[id]); if (!c) continue; if (img) c.img = img; else c.imgTried = true; put('items', id, c); } catch(e){ break; }
  }
}

/* ---------- more colours + light/dark choice ---------- */
THEMES.push(['pesca','Pesca','#F2A774'],['menta','Menta','#4FBFB0'],['ciliegia','Ciliegia','#D9505E'],['sole','Sole','#E5B53A'],['grafite','Grafite','#6F7C8C']);
const DARKS = [['auto','Automatico'],['light','Chiaro'],['dark','Scuro']];
function applyDark(v){ if (v==='light' || v==='dark') document.documentElement.dataset.theme = v; else delete document.documentElement.dataset.theme; applyTheme(LSX.get('rd-theme')); }
applyDark(LSX.get('rd-dark'));
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ()=>applyTheme(LSX.get('rd-theme'))); } catch(e){}

/* ---------- hands-free cooking + read aloud ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, recOn = false, recFails = 0, speakingUntil = 0;
function speak(text){
  try { if (!window.speechSynthesis) return; speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'it-IT'; u.rate = 1;
    const v = speechSynthesis.getVoices().find(v=>/^it/i.test(v.lang)); if (v) u.voice = v;
    speakingUntil = Date.now() + 60000; u.onend = u.onerror = () => { speakingUntil = Date.now() + 500; };
    speechSynthesis.speak(u); } catch(e){}
}
function speakStep(){
  const c = cookState; if (!c) return; const r = S.recipes[c.id]; if (!r) return;
  if (c.i < 0){ const st = recipeStatus(r, c.servings); speak('Prepara: '+st.lines.map(L=>L.ing.name+(L.qb?'':' '+qtySpoken(L))).join(', ')+'. Quando sei pronto dì avanti.'); return; }
  speak('Passaggio '+(c.i+1)+' di '+c.steps.length+'. '+c.steps[c.i]+(c.i===c.steps.length-1 ? '. È l\'ultimo passaggio.' : ''));
}
function qtySpoken(L){ if (!L.n) return ''; if (L.n.from) return L.n.from; const q = L.n.q; return L.n.base==='g' ? (q>=1000 ? nf2.format(q/1000)+' chili' : nf.format(Math.round(q))+' grammi') : L.n.base==='ml' ? (q>=1000 ? nf2.format(q/1000)+' litri' : nf.format(Math.round(q))+' millilitri') : nf.format(q)+(q===1?' pezzo':' pezzi'); }
const NUMW = {un:1,uno:1,una:1,due:2,tre:3,quattro:4,cinque:5,sei:6,sette:7,otto:8,nove:9,dieci:10,undici:11,dodici:12,quindici:15,venti:20,venticinque:25,trenta:30,quaranta:40,quarantacinque:45,cinquanta:50,sessanta:60,novanta:90};
function voiceCommand(raw){
  const t = norm(raw); const c = cookState; if (!c || Date.now() < speakingUntil) return;
  const say = m => { if (c.read) speak(m); else toast(m); };
  const last = c.i === c.steps.length-1;
  if (/\b(stop|basta|smetti)\b/.test(t)){ handsFree(false); return; }
  if (/\b(esci|chiudi)\b/.test(t)){ closeCook(); return; }
  if (/\bfinit[oa]\b/.test(t) && last){ const id=c.id, sv=c.servings; closeCook(); openCook(id, sv); return; }
  if (/\b(avanti|prossimo|successivo|next|vai)\b/.test(t)){ if (last) say('È l\'ultimo passaggio. Dì finito per chiudere.'); else cookGo(1); return; }
  if (/\b(indietro|precedente|torna)\b/.test(t)){ if (c.i>-1) cookGo(-1); return; }
  if (/\b(ripeti|rileggi|leggi|cosa devo fare)\b/.test(t)){ speakStep(); return; }
  if (/\bquanto manca\b/.test(t)){ const tm = TIMERS.filter(x=>!x.done).sort((a,b)=>timerLeft(a)-timerLeft(b))[0]; say(tm ? 'Mancano '+fmtLeft(timerLeft(tm)).replace(':',' minuti e ')+' secondi' : 'Nessun timer attivo'); return; }
  if (/\bingredienti\b/.test(t)){ const st = recipeStatus(S.recipes[c.id], c.servings); speak(st.lines.map(L=>L.ing.name+(L.qb?'':' '+qtySpoken(L))).join(', ')); return; }
  if (/\b(timer|sveglia|conta)\b/.test(t)){
    let m = 0; const d = t.match(/(\d+)\s*(minut|min)/); if (d) m = num(d[1]);
    if (!m){ const w = t.match(/\b([a-z]+)\s+minut/); if (w && NUMW[w[1]]) m = NUMW[w[1]]; }
    if (!m && /mezz.?ora/.test(t)) m = 30; if (!m && /\bun.?ora\b/.test(t)) m = 60;
    if (!m && c.i>=0) m = stepMinutes(c.steps[c.i]);
    if (!m){ say('Quanti minuti? Per esempio: timer dieci minuti'); return; }
    addTimer(c.i>=0 ? 'Passaggio '+(c.i+1) : 'Timer', m); say('Timer di '+m+(m===1?' minuto':' minuti')+' avviato'); return;
  }
}
function handsFree(on){
  const c = cookState;
  if (!on){ recOn = false; try { rec && rec.abort(); } catch(e){} rec = null; if (c){ c.voice = false; drawCook(); } return; }
  if (!SR){ toast('Su questo dispositivo i comandi a voce non sono disponibili: usa la lettura ad alta voce'); return; }
  recOn = true; recFails = 0; if (c){ c.voice = true; drawCook(); }
  const start = () => {
    if (!recOn || !cookState) return;
    rec = new SR(); rec.lang = 'it-IT'; rec.continuous = true; rec.interimResults = false;
    rec.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) voiceCommand(e.results[i][0].transcript); recFails = 0; };
    rec.onerror = e => { if (e.error==='not-allowed' || e.error==='service-not-allowed'){ toast('Permesso del microfono negato'); handsFree(false); } };
    rec.onend = () => { if (recOn && cookState && recFails++ < 30) setTimeout(start, 300); };
    try { rec.start(); } catch(e){}
  };
  start(); toast('Ti ascolto: dì "avanti", "indietro", "ripeti", "timer 10 minuti"…');
}
function voiceButtons(c){
  return [
    h('button',{class:'btn sm'+(c.read?' on':''), 'aria-pressed':String(!!c.read), 'aria-label':'Leggi ad alta voce', title:'Leggi ad alta voce', onclick:()=>{ c.read = !c.read; LSX.set('rd-read', c.read?'1':null); if (c.read) speakStep(); else try { speechSynthesis.cancel(); } catch(e){} drawCook(); }}, icon('speaker','sm')),
    h('button',{class:'btn sm'+(c.voice?' on rec':''), 'aria-pressed':String(!!c.voice), 'aria-label':'Comandi a voce', title:'Comandi a voce (mani libere)', onclick:()=>handsFree(!c.voice)}, icon('mic','sm'))];
}
const _cookGoBase = cookGo;
cookGo = function(d){ _cookGoBase(d); if (cookState && cookState.read) setTimeout(speakStep, 120); };
const _closeCookRawBase = closeCookRaw;
closeCookRaw = function(){ handsFree(false); try { speechSynthesis.cancel(); } catch(e){} return _closeCookRawBase(); };

/* ---------- low stock: shopping list + alerts ---------- */
let lowT; function lowCheckSoon(){ clearTimeout(lowT); lowT = setTimeout(lowCheck, 1500); }
function lowCheck(){
  if (S.mode==='loading') return;
  const low = Object.values(S.items).filter(isLow).map(it=>it.name); const key = 'rd-low-seen';
  let seen = []; try { seen = JSON.parse(LSX.get(key) || '[]'); } catch(e){}
  const fresh = low.filter(n=>!seen.includes(n));
  LSX.set(key, JSON.stringify(low));
  if (!fresh.length) return;
  toast((fresh.length===1 ? fresh[0]+' sta finendo' : fresh.length+' prodotti stanno finendo')+': l\'ho messo nella spesa');
  if (notifOn()) notify(fresh.length===1 ? fresh[0]+' sta finendo' : 'Prodotti quasi finiti', fresh.slice(0,5).join(', ')+' · già nella lista della spesa', 'rd-low');
}

/* ---------- freezer ---------- */
const FREEZE_M = [[1,'1 mese'],[3,'3 mesi'],[6,'6 mesi'],[12,'1 anno']];
function freezeItem(id, months){
  const it = clone(S.items[id]); if (!it) return; const t = todayISO(); const d = new Date(); d.setMonth(d.getMonth()+months); const lim = isoOf(d);
  it.place = 'Freezer'; it.lots = (it.lots||[]).map(l=>l.frozen ? l : {...l, frozen:t, expiry:lim, before:l.expiry||''}); put('items', id, it);
  toast(it.name+' in freezer: da consumare entro '+fdate(lim)); vibe(10);
}
function thawItem(id){
  const it = clone(S.items[id]); if (!it) return; const d = new Date(); d.setDate(d.getDate()+2);
  it.place = 'Frigo'; it.lots = (it.lots||[]).map(l=>{ if (!l.frozen) return l; const {frozen, before, ...rest} = l; return {...rest, state:'open', expiry:isoOf(d)}; }); put('items', id, it);
  toast(it.name+' scongelato: in frigo, da finire entro 2 giorni');
}
function freezerBlock(id, it, s){
  const frozen = (it.lots||[]).filter(l=>l.frozen).sort((a,b)=>a.frozen<b.frozen?-1:1);
  const out = [];
  if (frozen.length) out.push(h('div',{class:'sec-f', style:'margin-top:-4px'}, '❄ In freezer dal '+fdate(frozen[0].frozen)+' · '+Math.max(0, -daysUntil(frozen[0].frozen))+' giorni'));
  if (!(it.lots||[]).length) return out;
  if (s.mode==='freeze') out.push(h('div',{class:'group'}, h('div',{class:'cell'}, h('span',{class:'grow t'},'Quanto può restare in freezer?')),
    h('div',{class:'cell qexp'}, FREEZE_M.map(([m,l])=>h('button',{class:'chip', onclick:()=>{ s.mode=null; freezeItem(id, m); }}, l)), h('button',{class:'chip', onclick:()=>{ s.mode=null; drawSheet(); }},'Annulla'))));
  else out.push(h('div',{class:'group'}, frozen.length
    ? h('button',{class:'cell', style:'color:var(--accent);font-weight:600', onclick:()=>thawItem(id)}, h('span',{}, '☀'), 'Scongela (passa in frigo, 2 giorni)')
    : h('button',{class:'cell', style:'color:var(--accent);font-weight:600', onclick:()=>{ s.mode='freeze'; drawSheet(); }}, h('span',{}, '❄'), 'Metti in freezer')));
  return out;
}

/* ---------- expiry calendar ---------- */
function openCalendar(){
  const st = {off:0, sel:''};
  openSheet({live:true, title:'Calendario scadenze', build(){
    const base = new Date(); base.setDate(1); base.setMonth(base.getMonth()+st.off);
    const y = base.getFullYear(), m = base.getMonth(); const first = (new Date(y, m, 1).getDay()+6)%7; const days = new Date(y, m+1, 0).getDate();
    const by = {};
    for (const [id, it] of Object.entries(S.items)) for (const l of it.lots||[]) if (l.expiry){ (by[l.expiry] = by[l.expiry] || []).push({id, it, l}); }
    const t = todayISO();
    const cells = []; for (let i=0;i<first;i++) cells.push(h('span',{class:'cd empty'}));
    for (let d=1; d<=days; d++){ const iso = y+'-'+pad2(m+1)+'-'+pad2(d); const list = by[iso]||[]; const dd = daysUntil(iso);
      cells.push(h('button',{class:'cd'+(iso===t?' today':'')+(st.sel===iso?' sel':'')+(list.length?(dd<0?' bad':dd<=3?' warn':' has'):''), 'aria-label':d+(list.length?', '+list.length+' in scadenza':''), onclick:()=>{ st.sel = st.sel===iso?'':iso; drawSheet(); }},
        h('span',{}, d), list.length ? h('i',{}, list.length>1?list.length:'') : null)); }
    const sel = st.sel && (by[st.sel]||[]);
    const upcoming = Object.keys(by).filter(k=>k>=t).sort().slice(0, 8);
    const row = x => h('button',{class:'cell', onclick:()=>openItem(x.id)}, h('span',{class:'grow'}, h('span',{class:'t'}, (x.l.frozen?'❄ ':'')+x.it.name), h('span',{class:'s'}, fmt(num(x.l.qty), x.it.unit)+' · '+(x.l.state==='sealed'?'chiusa':'aperta'))), icon('chev','chev'));
    return [ navbar('Calendario', lnk('Chiudi', closeSheet)),
      h('div',{class:'wknav'}, h('button',{class:'circ', 'aria-label':'Mese prima', onclick:()=>{ st.off--; st.sel=''; drawSheet(); }}, h('span',{style:'display:grid;transform:scaleX(-1)'}, icon('chev','sm'))),
        h('div',{class:'wkt'}, h('b',{style:'text-transform:capitalize'}, base.toLocaleDateString('it-IT',{month:'long', year:'numeric'}))),
        h('button',{class:'circ', 'aria-label':'Mese dopo', onclick:()=>{ st.off++; st.sel=''; drawSheet(); }}, icon('chev','sm'))),
      h('div',{class:'cal'}, ['L','M','M','G','V','S','D'].map(x=>h('span',{class:'cw'}, x)), cells),
      h('div',{class:'callegend'}, h('span',{class:'warn'},'entro 3 giorni'), h('span',{class:'has'},'più avanti'), h('span',{class:'bad'},'scaduti')),
      sel ? h('div',{class:'sec-h'}, h('span',{}, 'Scadono il '+fdate(st.sel))) : null,
      sel ? (sel.length ? h('div',{class:'group'}, sel.map(row)) : h('div',{class:'sec-f'},'Niente in scadenza in questo giorno.')) : null,
      !sel && upcoming.length ? h('div',{class:'sec-h'}, h('span',{},'Prossime scadenze')) : null,
      !sel && upcoming.length ? h('div',{class:'group'}, upcoming.flatMap(k=>by[k].map(x=>h('button',{class:'cell', onclick:()=>openItem(x.id)}, h('span',{class:'grow'}, h('span',{class:'t'}, (x.l.frozen?'❄ ':'')+x.it.name), h('span',{class:'s'}, fmt(num(x.l.qty), x.it.unit))), h('span',{class:'exp '+(expInfo(k)||{}).cls}, fdate(k)))))) : null ];
  }});
}

/* ---------- supermarket mode ---------- */
const AISLES = ['Frutta e verdura','Pane e forno','Latte, uova e formaggi','Carne e pesce','Pasta, riso e cereali','Scatolame e conserve','Olio, sale e spezie','Colazione e dolci','Surgelati','Bevande','Casa e igiene','Altro'];
const AISLE_RE = [
  [0,/insalat|lattug|rucol|pomodor|zucchin|melanzan|peperon|carot|cipoll|aglio|patat|spinac|bietol|cavol|broccol|carciof|finocch|sedan|porr|zucca|funghi|asparag|piselli fresch|fagiolin|basilic|prezzemol|rosmarin|salvia|menta|limon|aranc|mandarin|mel[ae]\b|per[ae]\b|banan|fragol|kiwi|uva\b|pesch|albicocc|ciliegi|anguri|melon|frutt|verdur|avocado|zenzero/],
  [1,/\bpane|panin|pancarr|piadin|grissin|cracker|focacc|fette biscott|pan grattato|pangrattato|lievito/],
  [2,/latte|yogurt|burro|panna|formagg|mozzarell|ricotta|mascarpone|parmigian|grana|pecorin|stracchin|uova|uovo|gorgonzola|scamorza|fontina|provola/],
  [3,/carne|pollo|tacchino|manzo|maiale|vitello|salsicc|macinat|prosciutt|salame|speck|pancett|bresaola|mortadell|wurstel|pesce|salmone|tonno fresco|merluzz|gamber|cozze|vongol|calamar/],
  [4,/pasta|spaghett|penne|fusill|rigaton|lasagn|riso|farro|orzo|couscous|quinoa|farina|semola|polenta|gnocchi/],
  [5,/passata|pelati|polpa|concentrato|tonno|legumi|ceci|fagioli|lenticchi|mais|olive|capperi|sottoli|sottaceti|sugo|pesto/],
  [6,/olio|aceto|sale\b|pepe|spezi|origano|curry|paprika|cannella|noce moscata|dado|brodo|zafferano/],
  [7,/zucchero|miele|marmellat|nutella|crema spalm|cacao|cioccolat|biscott|cereali|fette|caff[eè]|t[eè]\b|tisan|merendin|torta|vanigli/],
  [8,/surgelat|gelato|bastoncin|congelat/],
  [9,/acqua|vino|birra|succo|bibit|coca|aranciata|spremut/],
  [10,/detersiv|sapone|shampoo|dentifric|carta|scottex|sacchett|spugn|ammorbident|candeggin|pannolin|fazzolett|alluminio|pellicola/]];
function aisleOf(name, itemId){
  const ov = (S.plan.aisles||{})[norm(name)]; if (ov && AISLES.includes(ov)) return ov;
  const it = itemId && S.items[itemId]; if (it && it.place==='Freezer') return 'Surgelati';
  const n = norm(name); const hit = AISLE_RE.find(([,re])=>re.test(n)); return AISLES[hit ? hit[0] : 11];
}
let shopWake = null;
let shopPrev = null;
const shopMe = () => { try { const e = window.RD && RD.email && RD.email(); if (!e) return ''; const w = String(e).split('@')[0].split(/[._-]+/)[0]; return w ? w.charAt(0).toUpperCase()+w.slice(1) : ''; } catch(e){ return ''; } };
const shopFam = () => !!(window.RD && RD.family && RD.family.available && RD.family.code);
function shopWatch(rows){
  const cur = {}; for (const r of rows) if (r.done) cur[r.key] = (r.by && r.by.n) || '';
  if (shopPrev){ const me = shopMe(); const fresh = rows.filter(r=>r.done && !(r.key in shopPrev) && r.by && r.by.n && r.by.n!==me);
    if (fresh.length) toast(fresh[0].by.n+' ha preso: '+fresh[0].name+(fresh.length>1?' e altri '+(fresh.length-1):'')); }
  shopPrev = cur;
}
function openShopMode(){
  shopPrev = null;
  let root = document.getElementById('shopRoot'); if (!root){ root = document.createElement('div'); root.id = 'shopRoot'; document.body.append(root); }
  try { navigator.wakeLock && navigator.wakeLock.request('screen').then(w=>{ shopWake = w; }).catch(()=>{}); } catch(e){}
  navPush(); S.shopMode = true; drawShop();
}
function closeShopMode(fromPop){
  S.shopMode = false; const root = document.getElementById('shopRoot'); if (root) root.replaceChildren();
  try { shopWake && shopWake.release(); } catch(e){} shopWake = null;
  if (!fromPop) navPop(); render();
}
addEventListener('popstate', ()=>{ if (S.shopMode) closeShopMode(true); });
function drawShop(){
  const root = document.getElementById('shopRoot'); if (!root || !S.shopMode) return;
  const checked = S.plan.checked||{}; const extra = S.plan.extra||[];
  const rows = [...shoppingLines().map(l=>({key:l.key, name:l.name, qty:fmt(Math.ceil(l.short), l.unit), aisle:aisleOf(l.name, l.itemId), done:!!checked[l.key], by:(S.plan.by||{})[l.key], line:l})),
    ...extra.map(x=>({key:'x:'+x.id, name:x.text, qty:'', aisle:aisleOf(x.text), done:x.done, by:x.by, extra:x}))];
  shopWatch(rows);
  const toggle = r => { vibe(8); const me = shopFam() ? shopMe() : ''; const stamp = (!r.done && me) ? {n:me, t:Date.now()} : null;
    if (r.extra) S.plan.extra = extra.map(y=>y.id===r.extra.id?{...y, done:!y.done, by:stamp}:y); else { S.plan.checked = {...checked, [r.key]:!r.done}; const by = {...(S.plan.by||{})}; if (stamp) by[r.key] = stamp; else delete by[r.key]; S.plan.by = by; } savePlan(); drawShop(); };
  const setAisle = (r, a) => { S.plan.aisles = {...(S.plan.aisles||{}), [norm(r.name)]:a}; savePlan(); drawShop(); };
  const todo = rows.filter(r=>!r.done), got = rows.filter(r=>r.done);
  const groups = AISLES.map(a=>[a, todo.filter(r=>r.aisle===a)]).filter(([,l])=>l.length);
  const row = r => h('div',{class:'srow'+(r.done?' done':'')},
    h('button',{class:'sbig', 'aria-pressed':String(r.done), 'aria-label':(r.done?'Togli dal carrello: ':'Nel carrello: ')+r.name, onclick:()=>toggle(r)}, r.done ? '✓' : ''),
    h('button',{class:'stext', onclick:()=>toggle(r)}, h('b',{}, r.name), r.qty ? h('span',{}, r.qty) : null, (r.done && r.by && r.by.n && shopFam()) ? h('span',{class:'sby'}, 'Preso da '+r.by.n) : null),
    r.done ? null : h('select',{class:'saisle', 'aria-label':'Reparto di '+r.name, onchange:e=>setAisle(r, e.target.value)}, AISLES.map(a=>h('option',{value:a, selected:a===r.aisle}, a))));
  const stockable = got.filter(r=>r.line && r.line.itemId && S.items[r.line.itemId] && num(S.items[r.line.itemId].packSize)>0);
  const finish = () => {
    let n = 0; const ck = {...(S.plan.checked||{})};
    for (const r of stockable){ const it = S.items[r.line.itemId]; const pack = num(it.packSize); const k = Math.max(1, Math.ceil(r.line.short/pack)); addPacks(r.line.itemId, k, pack, ''); delete ck[r.key]; n++; }
    S.plan.checked = ck; S.plan.extra = (S.plan.extra||[]).filter(x=>!x.done); savePlan();
    closeShopMode(); toast(n ? n+(n===1?' prodotto messo':' prodotti messi')+' in dispensa. Le scadenze puoi aggiungerle dopo.' : 'Spesa finita!');
  };
  root.replaceChildren(h('div',{class:'cook shop', role:'dialog', 'aria-modal':'true', 'aria-label':'Modalità supermercato'},
    h('div',{class:'top'}, h('button',{class:'btn sm', onclick:()=>closeShopMode()},'Esci'),
      h('div',{class:'shopprog'}, h('b',{}, got.length+' di '+rows.length+(shopFam()?' · in famiglia, aggiornata in tempo reale':'')), h('div',{class:'track'}, h('i',{style:'width:'+(rows.length?Math.round(got.length/rows.length*100):0)+'%'})))),
    h('div',{class:'mid'},
      h('h2',{class:'shoph'}, 'Al supermercato'),
      !rows.length ? h('p',{class:'sec-f'},'La lista è vuota: niente da comprare!') : null,
      groups.map(([a, l])=>h('section',{class:'sgroup'}, h('div',{class:'sec-h'}, h('span',{}, a), h('span',{}, l.length)), l.map(row))),
      got.length ? h('section',{class:'sgroup'}, h('div',{class:'sec-h'}, h('span',{},'Nel carrello'), h('span',{}, got.length)), got.map(row)) : null),
    h('div',{class:'bottom'}, h('button',{class:'btn fill big', disabled:!got.length, onclick:finish}, stockable.length ? 'Fine spesa: metti in dispensa ('+stockable.length+')' : 'Fine spesa'))));
}

/* ---------- collections ---------- */
const allCollections = () => [...new Set(Object.values(S.recipes).flatMap(r=>r.cols||[]))].sort((a,b)=>a.localeCompare(b,'it'));
function openCollections(id){
  openSheet({live:true, title:'Raccolte', build(){
    const r = S.recipes[id]; if (!r) return null; const mine = r.cols||[]; const all = [...new Set([...allCollections(), 'Da provare', 'Veloci', 'Feste'])].sort((a,b)=>a.localeCompare(b,'it'));
    const set = list => { const c = clone(r); c.cols = [...new Set(list)]; put('recipes', id, c); vibe(6); };
    const add = () => { const el = document.getElementById('col-new'); const v = el && el.value.trim(); if (!v) return; set([...mine, v.charAt(0).toUpperCase()+v.slice(1)]); el.value=''; };
    return [ navbar('Raccolte', lnk('Indietro', ()=>openDetail(id))),
      h('div',{class:'sh-title'}, h('h2',{}, r.name), h('div',{class:'rmeta'}, h('span',{},'Mettila in una o più raccolte: le ritrovi in Ricette'))),
      h('div',{class:'group'}, all.map(cn=>h('label',{class:'cell', style:'cursor:pointer'}, h('input',{type:'checkbox', class:'check', checked:mine.includes(cn), onchange:e=>set(e.target.checked?[...mine, cn]:mine.filter(x=>x!==cn))}), h('span',{class:'grow t'}, cn))),
        h('div',{class:'cell'}, h('span',{style:'color:var(--accent);display:grid'}, icon('plus')),
          h('input',{type:'text', id:'col-new', placeholder:'Nuova raccolta (es. Natale)', 'aria-label':'Nuova raccolta', style:'flex:1;border:0;background:transparent;outline:0;padding:6px 0;min-width:0', onkeydown:e=>{ if (e.key==='Enter') add(); }}),
          h('button',{class:'btn sm', onclick:add},'Crea'))) ];
  }});
}
function collectionChips(){
  const cols = allCollections(); if (!cols.length) return null;
  return h('div',{class:'chips colchips'}, h('span',{class:'chiplab'}, icon('star','sm')), cols.map(cn=>h('button',{class:'chip', 'aria-pressed':String(S.f.col===cn), onclick:()=>{ S.f.col = S.f.col===cn?'':cn; render(); }}, cn)));
}

/* ---------- seasonal produce (Italy) ---------- */
const SEASON = [
  'arance,mandarini,kiwi,mele,pere,cavolo,cavolfiore,broccoli,carciofi,finocchi,radicchio,porri,zucca,spinaci,cime di rapa',
  'arance,mandarini,limoni,kiwi,mele,pere,cavolo,cavolfiore,broccoli,carciofi,finocchi,radicchio,porri,spinaci,cime di rapa',
  'arance,limoni,kiwi,mele,pere,carciofi,asparagi,spinaci,finocchi,porri,cavolfiore,bietole,piselli',
  'fragole,kiwi,mele,limoni,asparagi,piselli,fave,carciofi,spinaci,lattuga,bietole,cipollotti',
  'fragole,ciliegie,nespole,asparagi,piselli,fave,zucchine,lattuga,rucola,carote,patate novelle',
  'ciliegie,albicocche,pesche,fragole,meloni,zucchine,pomodori,melanzane,peperoni,fagiolini,cetrioli,basilico',
  'pesche,albicocche,anguria,meloni,prugne,mirtilli,pomodori,melanzane,peperoni,zucchine,fagiolini,basilico',
  'fichi,pesche,anguria,meloni,prugne,more,pomodori,melanzane,peperoni,zucchine,mais,basilico',
  'fichi,uva,pere,mele,prugne,pomodori,melanzane,peperoni,zucca,funghi,fagioli,porri',
  'uva,mele,pere,cachi,melagrana,castagne,zucca,funghi,cavolfiore,broccoli,radicchio,spinaci',
  'castagne,cachi,melagrana,mele,pere,kiwi,mandarini,zucca,cavolo,cavolfiore,broccoli,carciofi,finocchi,radicchio,funghi',
  'arance,mandarini,clementine,kiwi,mele,pere,melagrana,cachi,cavolo,cavolfiore,broccoli,carciofi,finocchi,radicchio,zucca,cime di rapa,porri'
].map(s=>s.split(','));
function stemRe(p){ const w = norm(p).split(' '); return new RegExp('\\b'+w.map((x,i)=>i===w.length-1 && x.length>4 ? x.slice(0,-1)+'[a-z]?' : x).join(' ')+'\\b'); }
function seasonal(){
  const month = new Date().getMonth(); const list = SEASON[month];
  const res = Object.entries(S.recipes).map(([id,r])=>{ const hit = list.filter(p=>(r.ingredients||[]).some(i=>stemRe(p).test(norm(i.name))) || stemRe(p).test(norm(r.name))); return {id, r, hit}; }).filter(x=>x.hit.length).sort((a,b)=>b.hit.length-a.hit.length);
  return {month, list, res};
}
function seasonCard(){
  const {month, list, res} = seasonal(); const mName = new Date(2026, month, 1).toLocaleDateString('it-IT',{month:'long'});
  return h('button',{class:'season', onclick:openSeason},
    h('span',{class:'leafic'}, icon('leaf')),
    h('span',{style:'display:grid;gap:2px;min-width:0'}, h('span',{class:'t'}, 'Di stagione a '+mName), h('span',{class:'s'}, list.slice(0,5).join(', ')+'…'+(res.length?' · '+res.length+(res.length===1?' ricetta tua':' ricette tue'):''))),
    icon('chev','chev'));
}
function openSeason(){
  const st = {phase:'idle', ideas:null, err:''};
  openSheet({live:true, title:'Di stagione', build(){
    const {month, list, res} = seasonal(); const mName = new Date(2026, month, 1).toLocaleDateString('it-IT',{month:'long'});
    const ask = async () => {
      if (!canAsk()){ st.err = 'Per le idee serve l’Assistente AI: attivalo in Statistiche.'; drawSheet(); return; }
      st.phase='loading'; st.err=''; drawSheet();
      try { const r = await sample.json('Sei uno chef italiano. Siamo a '+mName+'. Frutta e verdura di stagione: '+list.join(', ')+'. Ricette già nel ricettario (non riproporle): '+(Object.values(S.recipes).map(r=>r.name).join(', ')||'nessuna')+'.\nProponi 3 piatti semplici e diversi con ingredienti di stagione. Rispondi SOLO con JSON: {"ideas":[{"name":"...","why":"una frase","category":"una tra '+RCATS.join(', ')+'","minutes":numero,"servings":numero,"ingredients":[{"name":"...","qty":numero,"unit":"g|ml|pz|qb"}],"steps":["..."]}]}', {modelTier:'default'});
        st.ideas = (r && Array.isArray(r.ideas)) ? r.ideas.slice(0,3) : []; st.phase = 'done'; if (!st.ideas.length) throw new Error('empty'); }
      catch(e){ st.phase='idle'; st.err = askErr(e); }
      if (S.sheet && S.sheet.title==='Di stagione') drawSheet();
    };
    const saveIdea = idea => { const id = uid(); put('recipes', id, {name:String(idea.name||'Ricetta'), category:RCATS.includes(idea.category)?idea.category:'Altro', servings:num(idea.servings)||2, minutes:num(idea.minutes)||0, tags:['stagione'],
      ingredients:(idea.ingredients||[]).filter(x=>x&&x.name).map(x=>({name:String(x.name).trim(), qty:x.unit==='qb'?0:num(x.qty), unit:['g','ml','pz','qb'].includes(x.unit)?x.unit:'g'})), steps:(idea.steps||[]).map(String).join('\n')}); toast('Salvata nel ricettario'); setTimeout(()=>openDetail(id), 250); };
    return [ navbar('Di stagione', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{}, 'Il meglio di '+mName), h('div',{class:'rmeta'}, h('span',{},'Frutta e verdura di stagione in Italia: costano meno e sono più buone'))),
      h('div',{class:'chips wrap'}, list.map(p=>h('span',{class:'chip have'}, p))),
      h('div',{class:'sec-h'}, h('span',{}, res.length ? 'Dal tuo ricettario' : 'Nessuna tua ricetta li usa ancora')),
      res.length ? h('div',{class:'group'}, res.slice(0,10).map(x=>h('button',{class:'cell', onclick:()=>openDetail(x.id)}, h('span',{class:'grow'}, h('span',{class:'t'}, x.r.name), h('span',{class:'s'}, 'Usa '+x.hit.join(', '))), icon('chev','chev')))) : null,
      h('div',{class:'sec-h'}, h('span',{},'Idee nuove con l\'AI')),
      st.ideas && st.ideas.length ? h('div',{class:'group'}, st.ideas.map(i=>h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'t'}, i.name), h('span',{class:'s'}, i.why||'')), h('button',{class:'btn sm tint', onclick:()=>saveIdea(i)},'Salva')))) : null,
      st.err ? h('div',{class:'note', style:'margin:0'}, h('span',{}, st.err)) : null,
      h('button',{class:'btn', disabled:st.phase==='loading', onclick:ask}, icon('sparkle','sm'), st.phase==='loading' ? 'Penso a qualche idea…' : st.ideas ? 'Altre idee' : 'Proponimi 3 piatti di stagione') ];
  }});
}

/* ---------- family pantry ---------- */
function familySettings(){
  const F = window.RD && RD.family; if (!F || !F.available) return [];
  const cell = (t, s, fn, chev=true) => h('button',{class:'cell', onclick:fn}, h('span',{class:'grow'}, h('span',{class:'t'}, t), s?h('span',{class:'s'}, s):null), chev?icon('chev','chev'):null);
  return [ h('div',{class:'sec-h'}, h('b',{},'Famiglia')),
    h('div',{class:'group'}, F.code
      ? cell('Dispensa in famiglia', 'Codice '+F.code+' · ricette, scorte e spesa condivise', openFamily)
      : cell('Dispensa in famiglia', 'Condividi ricette, scorte e spesa con chi vive con te', openFamily)),
  ];
}
function rulesHelp(F, st){
  if (!st.rules) return null;
  const copyRules = () => { (navigator.clipboard ? navigator.clipboard.writeText(F.rulesText) : Promise.reject()).then(()=>toast('Regole copiate')).catch(()=>toast('Non riesco a copiare: apri il file firestore.rules')); };
  return h('div',{class:'gd-say', style:'width:100%;box-sizing:border-box'}, h('b',{}, 'Come si risolve (1 minuto)'),
    h('ol',{class:'gd-ol'}, h('li',{},'Tocca «Copia le regole».'), h('li',{},'Tocca «Apri Firebase»: si apre Firestore → Regole.'), h('li',{},'Seleziona tutto il testo, incolla e premi «Pubblica».'), h('li',{},'Torna qui e riprova a creare la famiglia.')),
    h('div',{class:'gd-row'}, h('button',{class:'btn fill sm', onclick:copyRules}, 'Copia le regole'), h('a',{class:'btn tint sm', href:F.consoleUrl, target:'_blank', rel:'noopener'}, 'Apri Firebase')));
}
function openFamily(pre){
  const F = RD.family; const st = {busy:false, err:'', info:null, code: typeof pre==='string' ? pre : '', bring:true, confirm:false};
  if (F.code) F.info().then(i=>{ st.info = i; if (S.sheet && S.sheet.title==='Famiglia') drawSheet(); }).catch(()=>{});
  const run = async fn => { st.busy = true; st.err = ''; drawSheet(); try { await fn(); } catch(e){ st.busy = false; st.err = (e && e.message) || 'Non ci sono riuscito. Controlla la connessione.'; st.rules = !!(e && e.code==='rules'); drawSheet(); } };
  const link = () => location.origin + location.pathname + '#famiglia=' + F.code;
  openSheet({live:true, title:'Famiglia', build(){
    if (F.code) return [ navbar('Famiglia', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Dispensa in famiglia'), h('div',{class:'rmeta'}, h('span',{},'Ricette, scorte, spesa e menù sono condivisi e si aggiornano in tempo reale'))),
      h('div',{class:'famcode'}, h('span',{},'Codice della famiglia'), h('b',{}, F.code)),
      h('div',{class:'actgrid'},
        h('button',{class:'btn on', onclick:()=>{ const u = link(); if (navigator.share) navigator.share({title:'Ricettario e Dispensa', text:'Entra nella nostra dispensa di famiglia: codice '+F.code, url:u}).catch(()=>{}); else (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('Link copiato')).catch(()=>toast('Codice: '+F.code)); }}, icon('share'),'Invita'),
        h('button',{class:'btn', onclick:()=>{ (navigator.clipboard?navigator.clipboard.writeText(F.code):Promise.reject()).then(()=>toast('Codice copiato')).catch(()=>{}); }}, icon('doc'),'Copia codice')),
      h('div',{class:'sec-h'}, h('span',{},'Chi ne fa parte')),
      h('div',{class:'group'}, st.info ? st.info.members.map(m=>h('div',{class:'cell'}, h('span',{class:'ico', style:'--h:'+hueOf(m.email)}, m.email.charAt(0).toUpperCase()), h('span',{class:'grow t'}, m.email+(m.me?' (tu)':'')))) : h('div',{class:'cell'}, h('span',{class:'s'},'Carico…'))),
      h('div',{class:'sec-f'},'Chi vuole entrare: crea il suo account nell\'app, poi Statistiche → Famiglia → "Entra con un codice", oppure apre il link di invito.'),
      st.err ? h('div',{class:'note', style:'margin:0'}, h('span',{}, st.err)) : null, rulesHelp(F, st),
      st.confirm
        ? h('div',{class:'actions'}, h('button',{class:'btn', style:'flex:1', onclick:()=>{ st.confirm=false; drawSheet(); }},'Annulla'), h('button',{class:'btn red', style:'flex:1', disabled:st.busy, onclick:()=>run(()=>F.leave())}, st.busy?'Esco…':'Sì, esci'))
        : h('button',{class:'btn', style:'color:var(--red)', onclick:()=>{ st.confirm=true; drawSheet(); }},'Esci dalla famiglia'),
      st.confirm ? h('div',{class:'sec-f'},'Tornerai ai tuoi dati personali di prima. La famiglia e i suoi dati restano agli altri.') : null ];
    return [ navbar('Famiglia', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Dispensa in famiglia'), h('div',{class:'rmeta'}, h('span',{},'Più persone, ognuna col suo account, vedono e modificano le stesse ricette, scorte, spesa e menù'))),
      h('div',{class:'sec-h'}, h('span',{},'Hai un codice?')),
      h('div',{class:'group'},
        h('div',{class:'frow'}, h('label',{for:'fam-code'},'Codice'), h('input',{type:'text', id:'fam-code', value:st.code, placeholder:'Es. K7PQ2M9XAB', autocapitalize:'characters', style:'text-transform:uppercase', oninput:e=>{ st.code=e.target.value; }})),
        h('label',{class:'cell', style:'cursor:pointer'}, h('input',{type:'checkbox', class:'check', checked:st.bring, onchange:e=>{ st.bring=e.target.checked; }}), h('span',{class:'grow'}, h('span',{class:'t'},'Porta anche le mie ricette'), h('span',{class:'s'},'Le tue scorte restano tue: in famiglia usi quelle comuni')))),
      h('button',{class:'btn fill big', disabled:st.busy, onclick:()=>run(()=>F.join(document.getElementById('fam-code').value, st.bring))}, st.busy?'Entro…':'Entra nella famiglia'),
      h('div',{class:'sec-h'}, h('span',{},'Oppure')),
      h('button',{class:'btn', disabled:st.busy, onclick:()=>run(()=>F.create())}, icon('plus','sm'), 'Crea una famiglia con i miei dati'),
      h('div',{class:'sec-f'},'Copio ricette, scorte, spesa e storico nella famiglia, poi ti do un codice da mandare agli altri. I tuoi dati personali restano salvati: se esci dalla famiglia li ritrovi.'),
      st.err ? h('div',{class:'note', style:'margin:0'}, h('span',{}, st.err)) : null, rulesHelp(F, st) ];
  }});
}
function familyFromHash(){
  const m = location.hash.match(/^#famiglia=([A-Za-z0-9]+)/); if (!m) return false;
  try { history.replaceState(null, '', location.pathname + '#statistiche'); } catch(e){}
  const go = () => { if (typeof splash!=='undefined' && splash) return setTimeout(go, 400);
    if (!(window.RD && RD.family && RD.family.available)){ toast('La dispensa in famiglia funziona solo con un account'); return; }
    if (RD.family.code === m[1].toUpperCase()){ toast('Sei già in questa famiglia'); return; }
    openFamily(m[1].toUpperCase()); };
  setTimeout(go, 700); return true;
}

/* ---------- appearance settings additions ---------- */
function appearanceExtra(){
  const cur = LSX.get('rd-dark') || 'auto';
  return h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'t'},'Tema'), h('span',{class:'s'}, cur==='auto'?'Segue il telefono':cur==='dark'?'Sempre scuro':'Sempre chiaro')),
    h('div',{class:'seg mini', role:'group', 'aria-label':'Tema'}, DARKS.map(([k,l])=>h('button',{'aria-pressed':String(cur===k), onclick:()=>{ LSX.set('rd-dark', k==='auto'?null:k); withTransition(()=>{ applyDark(k); render(); }); vibe(6); }}, l))));
}

/* ================= v1.4 ================= */
const cssv = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const addDaysISO = n => { const d = new Date(); d.setDate(d.getDate()+n); return isoOf(d); };

/* ---------- ripiani e zone tue ---------- */
function placesList(){ const c = Array.isArray(S.plan.places) ? S.plan.places : []; return [...PLACES, ...c.filter(p=>p && !PLACES.includes(p))]; }
function placesFor(cur){ const l = placesList(); return cur && !l.includes(cur) ? [...l, cur] : l; }
function allPlaces(list){ const l = placesList(); for (const i of list){ const p = i.place||'Dispensa'; if (!l.includes(p)) l.push(p); } return l; }
function openPlaces(){
  const st = {v:''};
  openSheet({live:true, title:'Ripiani e zone', build(){
    const mine = Array.isArray(S.plan.places) ? S.plan.places : [];
    const add = () => { const v = st.v.trim().replace(/\s+/g,' ').slice(0,28); if (!v) return; if (placesList().some(p=>norm(p)===norm(v))){ toast('Esiste già'); return; } S.plan.places = [...mine, v]; st.v=''; savePlan(); toast('Aggiunto: '+v); };
    const usage = p => Object.values(S.items).filter(i=>(i.place||'Dispensa')===p).length;
    return [ navbar('Ripiani e zone', lnk('Fine', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Ripiani e zone'), h('div',{class:'rmeta'}, h('span',{},'Cantina, balcone, secondo frigo, cassetto dei dolci…'))),
      h('div',{class:'group'},
        PLACES.map(p=>h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'t'}, p), h('span',{class:'s'}, usage(p)+' prodotti · sempre presente')))),
        mine.map(p=>h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'t'}, p), h('span',{class:'s'}, usage(p)+' prodotti')),
          h('button',{class:'btn sm plain red', 'aria-label':'Togli '+p, onclick:()=>{
            const n = usage(p);
            const go = () => { for (const [id,it] of Object.entries(S.items)) if ((it.place||'Dispensa')===p){ const c = clone(it); c.place='Dispensa'; put('items', id, c); } S.plan.places = mine.filter(x=>x!==p); savePlan(); };
            if (n) confirmBox('Togliere "'+p+'"?', n+(n===1?' prodotto torna':' prodotti tornano')+' in Dispensa.', ()=>{ go(); closeSheet(); openPlaces(); }); else go(); }}, icon('trash','sm'))))),
      h('div',{class:'group'}, h('div',{class:'frow'}, h('label',{for:'pl-n'},'Nuova zona'), h('input',{type:'text', id:'pl-n', value:st.v, placeholder:'Es. Cantina', maxlength:'28', autocomplete:'off', oninput:e=>{ st.v=e.target.value; }, onkeydown:e=>{ if (e.key==='Enter'){ e.preventDefault(); add(); } }}))),
      h('button',{class:'btn fill big', onclick:add}, icon('plus','sm'),'Aggiungi la zona'),
      h('div',{class:'sec-f'}, 'Le zone nuove compaiono quando aggiungi o modifichi un prodotto, e nell\'elenco delle scorte diventano un gruppo a parte.') ];
  }});
}

/* ---------- foto dello scontrino ---------- */
async function askReceipt(files){
  const names = Object.values(S.items).map(i=>i.name).slice(0,200).join(', ') || '(nessuno)';
  const prompt = 'Sei l\'assistente di un\'app per la dispensa. Oggi è '+todayISO()+'. Le foto mostrano lo scontrino (anche in più parti) di un supermercato italiano.\n' +
    'Elenca SOLO i prodotti alimentari (e bevande) acquistati: salta sacchetti, sconti, resto, totale, buoni, punti, prodotti per la casa o la persona.\n' +
    'Rispondi SOLO con JSON: {"store":"nome del negozio o stringa vuota","total":totale in euro o 0,"items":[{...}]} dove ogni elemento ha:\n' +
    '"name": nome generico dell\'ingrediente in italiano, scritto per esteso (es. "LATTE P.S. INT 1L" diventa "Latte parzialmente scremato", "PASS.POM." diventa "Passata di pomodoro");\n' +
    '"qty": contenuto netto di UNA confezione come numero (kg→g, l→ml; leggilo dal nome, altrimenti stima il formato più comune), 0 se non sai;\n' +
    '"unit": "g", "ml" oppure "pz";\n' +
    '"packs": quante confezioni sono state acquistate (quantità della riga, minimo 1);\n' +
    '"price": prezzo totale della riga in euro, 0 se non leggibile;\n' +
    '"place": "Dispensa", "Frigo" o "Freezer";\n' +
    '"shelfDays": tra quanti giorni scade tipicamente da chiuso e acquistato oggi (latte fresco 7, insalata 4, carne fresca 3, formaggi freschi 10, uova 21); 0 se dura molto (pasta, riso, scatolame).\n' +
    'Ingredienti già in dispensa: '+names+'. Se un prodotto corrisponde a uno di questi usa esattamente quel nome.';
  const imgs = []; for (const f of files.slice(0,3)) imgs.push(await shrink(f, 1800));
  return await sample.json(prompt, {images:imgs, modelTier:'default'});
}
function openReceipt(){
  const st = {phase:'pick', rows:[], store:'', total:0, err:'', msg:''};
  const read = async files => {
    if (!files.length) return;
    st.phase='reading'; drawSheet();
    try {
      const r = await askReceipt(files); const list = Array.isArray(r && r.items) ? r.items : [];
      const idx = itemIndex();
      st.rows = list.filter(x=>x && String(x.name||'').trim()).slice(0,80).map(x=>{
        const unit = ['g','ml','pz'].includes(x.unit) ? x.unit : 'pz'; const m = findItem(String(x.name), idx); const okM = m && m.unit===unit ? m : null;
        const qty = num(x.qty) || (unit==='pz' ? 1 : (okM ? num(okM.packSize) : 0)) || '';
        const sd = Math.round(num(x.shelfDays));
        return {on:true, name:String(x.name).trim().slice(0,60), qty, unit, packs:Math.max(1, Math.round(num(x.packs))||1), place:placesList().includes(x.place)?x.place:(okM?okM.place||'Dispensa':'Dispensa'), exp:sd>0?addDaysISO(sd):'', price:num(x.price), match:okM?okM.id:null}; });
      st.store = String(r && r.store || '').slice(0,40); st.total = num(r && r.total);
      st.phase = st.rows.length ? 'review' : 'empty';
    } catch(e){ st.phase='error'; st.err = askErr(e); }
    drawSheet();
  };
  const addAll = () => {
    const rows = st.rows.filter(r=>r.on && r.name.trim()); if (!rows.length){ toast('Niente da aggiungere'); return; }
    let nNew = 0, nOld = 0, spent = 0;
    for (const r of rows){
      const size = num(r.qty) || (r.unit==='pz' ? 1 : 0); if (size<=0){ toast('Manca il contenuto di "'+r.name+'"'); return; }
    }
    for (const r of rows){
      const size = num(r.qty) || 1; let id = r.match && S.items[r.match] ? r.match : null;
      if (!id){ const f = findItem(r.name, itemIndex()); if (f && f.unit===r.unit && !f.leftover) id = f.id; }
      if (id){ if (r.place && S.items[id].place!==r.place){ const c = clone(S.items[id]); c.place = r.place; put('items', id, c); } nOld++; }
      else { id = uid(); put('items', id, {name:r.name.trim(), brand:'', unit:r.unit, packSize:size, min:0, place:r.place||'Dispensa', openDays:0, barcodes:[], img:'', lots:[]}); nNew++; }
      addPacks(id, r.packs, size, r.exp);
      if (r.price>0){ spent += r.price; logEvent({type:'buy', name:r.name.trim(), price:Math.round(r.price*100)/100}); }
    }
    closeSheet(); toast(rows.length+(rows.length===1?' prodotto messo':' prodotti messi')+' in dispensa'+(nNew?' · '+nNew+(nNew===1?' nuovo':' nuovi'):''));
  };
  openSheet({live:false, kind:'receipt', title:'Scontrino', build(){
    const out = [ navbar('Scontrino', lnk('Annulla', closeSheet)), h('div',{class:'sh-title'}, h('h2',{},'Dallo scontrino alla dispensa')) ];
    const file = h('input',{type:'file', accept:'image/*', multiple:true, hidden:true, id:'rc-file', onchange:e=>{ const f=[...(e.target.files||[])]; e.target.value=''; read(f); }});
    if (st.phase==='pick' || st.phase==='empty' || st.phase==='error'){
      out.push(h('p',{style:'margin:0;color:var(--ink2)'}, 'Fotografa lo scontrino della spesa (anche in più foto se è lungo): leggo i prodotti, ti faccio controllare quantità e scadenze e li metto in dispensa tutti insieme.'));
      if (st.phase==='empty') out.push(h('div',{class:'note warn',style:'margin:0'}, h('span',{},'Non ho trovato prodotti nella foto. Riprova con uno scatto più vicino e ben illuminato.')));
      if (st.phase==='error') out.push(h('div',{class:'note warn',style:'margin:0'}, h('span',{}, st.err)));
      out.push(file, canAsk() ? h('button',{class:'btn fill big', onclick:()=>document.getElementById('rc-file').click()}, icon('scan','sm'), 'Fotografa o scegli lo scontrino')
        : h('div',{class:'note warn',style:'margin:0'}, h('span',{},'Per leggere lo scontrino serve l\'Assistente AI (gratis): '), h('button',{class:'btn sm', onclick:openAISettings},'Accendilo')));
      out.push(h('div',{class:'sec-f'},'Controlla sempre l\'elenco prima di confermare: i nomi abbreviati dello scontrino a volte vanno corretti.'));
    }
    if (st.phase==='reading') out.push(h('div',{class:'status'}, h('span',{class:'spin'}), 'Leggo lo scontrino… ci vuole qualche secondo'));
    if (st.phase==='review'){
      const on = st.rows.filter(r=>r.on).length; const sum = st.rows.filter(r=>r.on).reduce((a,r)=>a+r.price,0);
      out.push(h('div',{class:'rmeta'}, st.store?h('span',{},st.store):null, h('span',{}, st.rows.length+(st.rows.length===1?' prodotto':' prodotti')), st.total?h('span',{},'Totale '+nf.format(st.total)+' €'):null));
      out.push(h('div',{class:'rcl'}, st.rows.map((r,k)=>h('div',{class:'rcrow'+(r.on?'':' off')},
        h('div',{class:'rctop'}, h('input',{type:'checkbox', class:'check', checked:r.on, 'aria-label':'Includi '+r.name, onchange:e=>{ r.on=e.target.checked; drawSheet(); }}),
          h('input',{type:'text', class:'rcname', value:r.name, 'aria-label':'Nome', oninput:e=>{ r.name=e.target.value; r.match=null; }}),
          h('span',{class:'tag '+(r.match?'ok':'plain')}, r.match?'in dispensa':'nuovo')),
        h('div',{class:'rcgrid'},
          h('label',{}, h('span',{},'Conf.'), h('input',{type:'number', min:'1', step:'1', inputmode:'numeric', value:String(r.packs), oninput:e=>{ r.packs=Math.max(1,Math.round(num(e.target.value))||1); }})),
          h('label',{}, h('span',{},'Contenuto'), h('input',{type:'number', min:'0', step:'any', inputmode:'decimal', value:String(r.qty), placeholder:'?', oninput:e=>{ r.qty=e.target.value; }})),
          h('label',{}, h('span',{},'Unità'), h('select',{onchange:e=>{ r.unit=e.target.value; r.match=null; }}, ['g','ml','pz'].map(u=>h('option',{value:u, selected:r.unit===u}, u)))),
          h('label',{}, h('span',{},'Dove'), h('select',{onchange:e=>{ r.place=e.target.value; }}, placesFor(r.place).map(p=>h('option',{value:p, selected:r.place===p}, p)))),
          h('label',{class:'wide'}, h('span',{},'Scadenza'), h('input',{type:'date', value:r.exp, oninput:e=>{ r.exp=e.target.value; }})),
          h('label',{}, h('span',{},'Prezzo €'), h('input',{type:'number', min:'0', step:'0.01', inputmode:'decimal', value:r.price?String(r.price):'', oninput:e=>{ r.price=num(e.target.value); }})))))));
      out.push(h('button',{class:'btn fill big', onclick:addAll}, icon('box','sm'), 'Metti in dispensa'+(on?' ('+on+')':'')));
      out.push(file, h('button',{class:'btn big', onclick:()=>{ st.phase='pick'; st.rows=[]; drawSheet(); }},'Rifai con un\'altra foto'));
      out.push(h('div',{class:'sec-f'},'Le scadenze sono stime tipiche da correggere con quelle scritte sulla confezione. I prezzi servono solo per le statistiche.'));
    }
    return out;
  }});
}

/* ---------- chiedi allo chef ---------- */
const CHEF = {key:'', msgs:[], busy:false, err:''};
function chefKey(ctx){ return ctx.recipe ? 'r:'+ctx.recipe : ctx.item ? 'i:'+ctx.item : 'g'; }
function chefChips(ctx){
  if (ctx.recipe) return ['Alternative per gli ingredienti','Come la conservo e quanto dura?','Posso congelarla? Come la scongelo?','Versione senza glutine','Versione senza lattosio','Che vino o bevanda abbino?','Come la scaldo senza seccarla?','Come la rendo più leggera?'];
  if (ctx.item) return ['Come lo conservo al meglio?','Quanto dura una volta aperto?','Posso congelarlo?','Alternative se finisce','Come capisco se è andato a male?','Idee per usarlo prima che scada'];
  return ['Alternative a un ingrediente che mi manca','Come conservo gli avanzi?','Quanto dura in frigo il cibo cotto?','Cosa posso congelare?','Cosa cucino con quello che scade?','Ho esagerato col sale: come rimedio?','Piatto senza glutine o lattosio?','Che vino abbino a una cena di pesce?'];
}
function chefContext(ctx){
  let s = '';
  if (ctx.recipe && S.recipes[ctx.recipe]){ const r = S.recipes[ctx.recipe];
    s += 'RICETTA IN QUESTIONE: '+r.name+(r.category?' ('+r.category+')':'')+', per '+(num(r.servings)||1)+' porzioni.\nIngredienti: '+(r.ingredients||[]).map(i=>i.name+(i.qty?' '+i.qty+(i.unit&&i.unit!=='qb'?' '+i.unit:''):'')).join('; ')+'.\n';
    const steps = splitSteps(r.steps); if (steps.length) s += 'Passaggi: '+steps.map((t,i)=>(i+1)+') '+t).join(' ').slice(0,1500)+'\n';
    if (ctx.step!=null && ctx.step>=0 && steps[ctx.step]) s += 'Sto cucinando ora il passaggio '+(ctx.step+1)+': '+steps[ctx.step]+'\n'; }
  if (ctx.item && S.items[ctx.item]){ const it = S.items[ctx.item]; const e = nearest(it.lots||[]);
    s += 'PRODOTTO IN QUESTIONE: '+it.name+(it.brand?' ('+it.brand+')':'')+', tenuto in: '+(it.place||'Dispensa')+', quantità '+fmt(total(it),it.unit)+(e?', scade il '+e:'')+'.\n'; }
  const pan = pantrySummary().split('\n').slice(0,45).join('\n');
  return s+'\nDISPENSA DI CASA (usala per proporre alternative con ciò che c\'è davvero):\n'+pan;
}
async function chefAsk(ctx, text){
  CHEF.msgs.push({role:'user', content:text}); CHEF.busy=true; CHEF.err=''; drawSheet();
  const sys = 'Sei "lo chef di casa": un cuoco italiano esperto, pratico e cordiale che aiuta in cucina. Rispondi sempre in italiano, in modo chiaro e senza giri di parole (circa 120-220 parole, più lungo solo se serve).\n' +
    'REGOLE: (1) Quando ti chiedono ALTERNATIVE o sostituzioni, dai sempre 3-5 opzioni concrete, ciascuna con la quantità equivalente e come cambia il risultato (sapore, consistenza), mettendo per prime quelle che l\'utente ha già in dispensa. ' +
    '(2) Quando parli di CONSERVAZIONE indica sempre: dove tenerlo (dispensa, frigo, freezer), in che contenitore, quanto dura da aperto o da cotto, se si può congelare e come scongelarlo, e i segnali che è andato a male. ' +
    '(3) Su sicurezza alimentare sii prudente e dillo chiaramente se un cibo è a rischio (riso, uova, pesce crudo, carne). ' +
    '(4) Usa elenchi puntati con "- " e **grassetto** per le parole chiave. (5) Non inventare: se non sei sicuro, dillo.\n\n' + chefContext(ctx);
  const hist = CHEF.msgs.slice(-12).map(m=>({role:m.role, content:m.content}));
  hist[0] = {role:'user', content: sys + '\n\nConversazione:\n' + (hist[0].role==='user' ? 'Utente: '+hist[0].content : hist[0].content)};
  try {
    const r = await sample(hist.length===1 ? hist[0].content : hist.map((m,i)=>i===0?m:{role:m.role, content:m.content}), {cache:false, modelTier:'default'});
    CHEF.msgs.push({role:'assistant', content:String(r && r.text || '').trim() || 'Non ho una risposta, riprova.'});
  } catch(e){ CHEF.err = askErr(e); }
  CHEF.busy=false; drawSheet();
}
function mdLite(text){
  const inline = s => { const parts = String(s).split(/(\*\*[^*]+\*\*)/g); return parts.map(p=>/^\*\*[^*]+\*\*$/.test(p) ? h('b',{}, p.slice(2,-2)) : p.replace(/\*(?=\S)([^*]+)\*/g,'$1')); };
  const out = []; let list = null;
  for (const raw of String(text).split('\n')){
    const line = raw.trim(); if (!line){ list = null; continue; }
    const m = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (m){ if (!list){ list = h('ul',{}); out.push(list); } list.append(h('li',{}, ...inline(m[1]))); }
    else { list = null; out.push(h('p',{}, ...inline(line.replace(/^#+\s*/,'')))); }
  }
  return out;
}
function openChef(ctx){
  ctx = ctx || {}; const key = chefKey(ctx); if (CHEF.key!==key){ CHEF.key=key; CHEF.msgs=[]; CHEF.err=''; }
  let draft = '';
  const send = t => { t = String(t||'').trim(); if (!t || CHEF.busy) return; draft=''; chefAsk(ctx, t); };
  const subject = ctx.recipe && S.recipes[ctx.recipe] ? S.recipes[ctx.recipe].name : ctx.item && S.items[ctx.item] ? S.items[ctx.item].name : '';
  openSheet({live:true, kind:'chef', title:'Chiedi allo chef', build(){
    const out = [ navbar('Chiedi allo chef', h('span',{}), h('div',{class:'actions',style:'gap:8px'}, CHEF.msgs.length?h('button',{class:'btn sm plain', onclick:()=>{ CHEF.msgs=[]; CHEF.err=''; drawSheet(); }},'Nuova chat'):null, h('button',{class:'x','aria-label':'Chiudi', onclick:closeSheet}, icon('x')))),
      h('div',{class:'sh-title'}, h('h2',{},'Chiedi allo chef'), h('div',{class:'rmeta'}, subject?h('span',{}, subject):h('span',{},'Alternative, conservazione, abbinamenti…'))) ];
    if (!canAsk()){ out.push(h('div',{class:'note warn',style:'margin:0'}, h('span',{},'Lo chef è un\'AI: per parlarci accendi l\'Assistente AI (gratis).'), h('button',{class:'btn sm', onclick:openAISettings},'Accendi'))); return out; }
    if (!CHEF.msgs.length) out.push(h('div',{class:'chefhi'}, h('span',{class:'ci'}, icon('sparkle')), h('div',{}, h('b',{}, subject ? 'Cosa vuoi sapere su '+subject+'?' : 'Cosa vuoi sapere?'), h('span',{}, 'Ti rispondo con alternative pratiche e consigli di conservazione, guardando anche cosa hai in dispensa.'))));
    out.push(h('div',{class:'chat'}, CHEF.msgs.map(m=>h('div',{class:'msg '+(m.role==='user'?'me':'bot')}, m.role==='user' ? m.content : mdLite(m.content))),
      CHEF.busy ? h('div',{class:'msg bot typing'}, h('i'),h('i'),h('i')) : null,
      CHEF.err ? h('div',{class:'msg bot err'}, CHEF.err) : null, h('span',{id:'chef-end'})));
    out.push(h('div',{class:'chefchips'}, chefChips(ctx).filter(c=>!CHEF.msgs.some(m=>m.content===c)).map(c=>h('button',{class:'chip', disabled:CHEF.busy, onclick:()=>send(c)}, c))));
    out.push(h('form',{class:'chefin', onsubmit:e=>{ e.preventDefault(); send(draft); }},
      h('input',{type:'text', id:'chef-q', placeholder:'Scrivi la tua domanda…', autocomplete:'off', enterkeyhint:'send', value:draft, oninput:e=>{ draft=e.target.value; }}),
      h('button',{class:'btn fill', type:'submit', disabled:CHEF.busy, 'aria-label':'Invia'}, icon('chev','sm'))));
    setTimeout(()=>{ const el = document.getElementById('chef-end'); if (el && CHEF.msgs.length) el.scrollIntoView({block:'end'}); }, 30);
    return out;
  }});
}
function chefCell(ctx, label, sub){
  return h('button',{class:'cell chefcell', onclick:()=>openChef(ctx)}, h('span',{class:'ico', style:'--h:200'}, icon('sparkle','sm')),
    h('span',{class:'grow'}, h('span',{class:'t'}, label||'Chiedi allo chef'), h('span',{class:'s'}, sub||'Alternative e consigli di conservazione')), icon('chev','chev'));
}
const _jbBase = journalBlock;
journalBlock = function(id, r){ return [ ...ratingsBlock(id, r), h('div',{class:'sec-h'}, h('span',{},'Chef')), h('div',{class:'group withico'}, chefCell({recipe:id}, 'Chiedi allo chef su questa ricetta', 'Alternative agli ingredienti, conservazione, abbinamenti')), ..._jbBase(id, r) ]; };
const _vbBase = voiceButtons;
voiceButtons = function(c){ return [ ..._vbBase(c), h('button',{class:'btn sm', 'aria-label':'Chiedi allo chef', title:'Chiedi allo chef', onclick:()=>openChef({recipe:c.id, step:c.i})}, icon('sparkle','sm')) ]; };

/* ---------- voti in famiglia ---------- */
const myRKey = () => String((window.RD && RD.email && RD.email()) || 'io').toLowerCase().replace(/[.#$\/\[\]@]/g,'_');
const myRName = () => { const e = (window.RD && RD.email && RD.email()) || ''; const n = e ? e.split('@')[0] : 'Tu'; return n.charAt(0).toUpperCase()+n.slice(1); };
avgStars = function(r){ const v = [...(r.journal||[]).map(e=>e.stars), ...Object.values(r.ratings||{}).map(x=>x && x.s)].filter(x=>x>0); return v.length ? Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10 : 0; };
function ratingsBlock(id, r){
  const rt = r.ratings || {}; const me = myRKey(); const mine = rt[me] ? rt[me].s : 0; const others = Object.entries(rt).filter(([k,v])=>k!==me && v && v.s);
  const setR = n => { const c = clone(r); c.ratings = {...(c.ratings||{})}; if (n===mine) delete c.ratings[me]; else c.ratings[me] = {s:n, n:myRName()}; put('recipes', id, c); vibe(8); };
  const all = Object.values(rt).filter(x=>x && x.s);
  return [ h('div',{class:'sec-h'}, h('span',{}, window.RD && RD.family ? 'Voti di casa' : 'Il tuo voto'), all.length>1 ? h('span',{}, '★ '+nf.format(Math.round(all.reduce((a,x)=>a+x.s,0)/all.length*10)/10)+' di media') : null),
    h('div',{class:'group'},
      h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'t'}, myRName()+' (tu)'), h('span',{class:'s'}, mine ? 'Tocca di nuovo la stessa stella per toglierlo' : 'Quanto ti piace?')),
        h('div',{class:'starpick sm', role:'radiogroup', 'aria-label':'Il tuo voto'}, [1,2,3,4,5].map(i=>h('button',{class:i<=mine?'on':'', role:'radio', 'aria-checked':String(mine===i), 'aria-label':i+(i===1?' stella':' stelle'), onclick:()=>setR(i)},'★')))),
      others.map(([k,v])=>h('div',{class:'cell'}, h('span',{class:'grow t'}, v.n||'Famiglia'), stars(v.s, '1rem')))) ];
}
const _colChips = collectionChips;
collectionChips = function(){
  const any = Object.values(S.recipes).some(r=>avgStars(r)>=4); const base = _colChips(); if (!any) return base;
  return [ h('div',{class:'chips colchips'}, h('span',{class:'chiplab'}, icon('star','sm')), h('button',{class:'chip', 'aria-pressed':String(!!S.f.fav), onclick:()=>{ S.f.fav = !S.f.fav; render(); }}, 'Preferiti di casa (4★ e più)')), base ];
};

/* ---------- schermata Oggi ---------- */
function vOggi(){
  const hr = new Date().getHours(); const hello = hr<5 ? 'Buonanotte' : hr<12 ? 'Buongiorno' : hr<18 ? 'Buon pomeriggio' : 'Buonasera';
  const t = todayISO(); const day = (S.plan.week||{})[t] || {};
  const out = [ ltitle(hello, h('button',{class:'circ', 'aria-label':'Timer', title:'Timer', onclick:()=>openTimers()}, icon('timer','sm'))), ...notes(), timerCard(), ...(guideSeen() ? [] : [guideCard()]), ...[voteCard(), backupCard()].filter(Boolean) ];
  const recipes = Object.keys(S.recipes).length, items = Object.values(S.items);
  if (!recipes && !items.length){
    out.push(emptyBox('pot','Benvenuto nel tuo Ricettario','Comincia dalle ricette o dalla dispensa: poi qui trovi ogni giorno cosa cucinare e cosa sta per scadere.', h('button',{class:'btn fill', onclick:()=>{ location.hash='ricette'; }},'Aggiungi una ricetta'), h('button',{class:'btn', onclick:()=>{ location.hash='scorte'; }},'Riempi la dispensa')));
    return out;
  }
  const soon = items.filter(i=>{ const d = daysUntil(nearest(i.lots||[])); return total(i)>0 && d!=null && d<=3; }).sort((a,b)=>byExpiry({expiry:nearest(a.lots)},{expiry:nearest(b.lots)}));
  const meals = MEALS.filter(([m])=>day[m] && S.recipes[day[m].id] && !day[m].done).length;
  const todo = shoppingLines().filter(l=>!(S.plan.checked||{})[l.key]).length + (S.plan.extra||[]).filter(e=>!e.done).length;
  const low = items.filter(isLow).length;
  const bits = [meals ? meals+(meals===1?' pasto da fare':' pasti da fare') : 'Nessun pasto programmato', soon.length ? soon.length+(soon.length===1?' prodotto in scadenza':' prodotti in scadenza') : 'niente in scadenza'];
  out.push(h('div',{class:'oggihero'}, h('span',{class:'oh-t'}, bits.join(' · ')), h('span',{class:'oh-s'}, new Date().toLocaleDateString('it-IT',{day:'numeric', month:'long'}))));
  // a tavola oggi
  out.push(h('div',{class:'sec-h'}, h('b',{},'A tavola oggi'), h('a',{href:'#menu'},'Menù')));
  out.push(h('div',{class:'otoday'}, MEALS.map(([m,label])=>{
    const e = day[m]; const r = e && S.recipes[e.id];
    if (!r) return h('button',{class:'oslot empty', onclick:()=>pickForSlot(t, m)}, h('span',{class:'ol'}, label), h('span',{class:'on'}, icon('plus','sm'), 'Scegli la ricetta'));
    const sv = num(e.servings)||num(r.servings)||1; const st = recipeStatus(r, sv); const src = photoSrc(r);
    return h('div',{class:'oslot'+(e.done?' done':'')},
      h('button',{class:'ocard', onclick:()=>openSlot(t, m)}, h('span',{class:'mth', style:'--h:'+(HUE[r.category]??210)}, src?h('img',{src, alt:''}):icon(CICON[r.category]||'fork','sm')),
        h('span',{class:'mtx'}, h('span',{class:'ml'}, label+(e.done?' · fatto':'')), h('span',{class:'mn'}, r.name), h('span',{class:'ms'}, sv+' porz. · ', st.missing===0?h('span',{class:'dotok'},'hai tutto'):h('span',{class:'dotwarn'},'manca '+st.missing)))),
      e.done ? null : h('button',{class:'btn sm on', onclick:()=>openCookMode(e.id, sv)}, icon('play','sm'),'Cucina'));
  })));
  // in scadenza
  out.push(h('div',{class:'sec-h'}, h('b',{},'Da usare presto'), soon.length?h('span',{}, soon.length):null));
  if (soon.length){
    out.push(h('div',{class:'ochips'}, soon.slice(0,12).map(it=>{ const e = expInfo(nearest(it.lots)); return h('button',{class:'ochip '+(e?e.cls:''), onclick:()=>openItem(it.id)}, h('span',{class:'n'}, it.name), h('span',{class:'d'}, e?e.text:'')); })));
    out.push(h('button',{class:'ai', onclick:openIdeas}, h('span',{class:'badge'}, icon('sparkle')), h('span',{style:'display:grid;gap:2px;min-width:0'}, h('span',{class:'t'},'Cosa cucino con questi?'), h('span',{class:'s'},'Idee che partono da ciò che sta per scadere')), icon('chev','chev')));
  } else out.push(h('div',{class:'sec-f',style:'margin-top:0'},'Tutto sotto controllo: niente scade nei prossimi 3 giorni.'));
  // scorciatoie
  out.push(h('div',{class:'sec-h'}, h('b',{},'Scorciatoie')));
  const tile = (ic, t1, t2, fn, hue) => h('button',{class:'otile', style:'--h:'+hue, onclick:fn}, h('span',{class:'oi'}, icon(ic)), h('span',{class:'ot'}, t1), h('span',{class:'os'}, t2));
  out.push(h('div',{class:'otiles'},
    tile('sparkle','Chiedi allo chef','Alternative e conservazione', ()=>openChef({}), 200),
    tile('doc','Scontrino','Foto → dispensa', openReceipt, 30),
    tile('cart','Spesa', todo ? todo+(todo===1?' cosa da comprare':' cose da comprare') : 'Lista vuota', ()=>{ location.hash='spesa'; }, 140),
    tile('box','Scorte', low ? low+(low===1?' prodotto in esaurimento':' prodotti in esaurimento') : items.length+' prodotti', ()=>{ location.hash='scorte'; }, 260)));
  if (recipes) out.push(seasonCard());
  const fav = Object.entries(S.recipes).map(([id,r])=>({id,r,a:avgStars(r)})).filter(x=>x.a>=4).sort((a,b)=>b.a-a.a).slice(0,8);
  if (fav.length){ out.push(h('div',{class:'sec-h'}, h('b',{},'Preferiti di casa')));
    out.push(h('div',{class:'ochips'}, fav.map(x=>h('button',{class:'ochip', onclick:()=>openDetail(x.id)}, h('span',{class:'n'}, x.r.name), h('span',{class:'d'}, '★ '+nf.format(x.a)))))); }
  return out;
}

/* ---------- statistiche: grafici ---------- */
const MONTHS3 = ['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
function statsCharts(){
  const out = []; const now = new Date();
  const months = [...Array(6)].map((_,i)=>{ const d = new Date(now.getFullYear(), now.getMonth()-5+i, 1); return {k:d.getFullYear()+'-'+pad2(d.getMonth()+1), l:MONTHS3[d.getMonth()], cook:0, saved:0, waste:0}; });
  const byK = Object.fromEntries(months.map(m=>[m.k,m]));
  for (const e of S.log){ const m = byK[String(e.at||'').slice(0,7)]; if (!m) continue; if (e.type==='cook') m.cook++; else if (e.type==='waste') m.waste += num(e.count)||1; else if (e.type==='use' && e.rescued) m.saved++; }
  const max = Math.max(4, ...months.flatMap(m=>[m.cook,m.saved,m.waste]));
  const W = 340, H = 168, L = 8, B = 24, T = 10, gw = (W-L*2)/6, bw = Math.min(14, gw/4);
  const ns = 'http://www.w3.org/2000/svg'; const el = (n, a, ...k) => { const e = document.createElementNS(ns, n); for (const [x,y] of Object.entries(a||{})) e.setAttribute(x, y); e.append(...k.filter(Boolean)); return e; };
  const svg = el('svg',{viewBox:'0 0 '+W+' '+H, class:'chart', role:'img', 'aria-label':'Piatti cucinati, prodotti salvati e buttati negli ultimi 6 mesi'});
  for (let i=0;i<=3;i++){ const y = T + (H-B-T)*i/3; svg.append(el('line',{x1:L, x2:W-L, y1:y, y2:y, class:'gl'})); }
  months.forEach((m,i)=>{
    const x0 = L + gw*i + gw/2 - bw*1.6;
    [['cook','c1'],['saved','c2'],['waste','c3']].forEach(([k,c],j)=>{ const v = m[k]; const hh = Math.max(v?3:0, (H-B-T)*v/max); const x = x0 + j*(bw+2);
      svg.append(el('rect',{x, y:H-B-hh, width:bw, height:hh, rx:Math.min(4,bw/2), class:'bar '+c}, el('title',{}, m.l+': '+v+' '+(k==='cook'?'cucinati':k==='saved'?'salvati':'buttati')))); });
    svg.append(el('text',{x:L+gw*i+gw/2, y:H-7, 'text-anchor':'middle', class:'ax'}, m.l));
  });
  const tot = months.reduce((a,m)=>a+m.cook+m.saved+m.waste,0);
  out.push(h('div',{class:'sec-h'}, h('span',{},'Ultimi 6 mesi')));
  out.push(h('div',{class:'group chartbox'}, tot ? svg : h('div',{class:'sec-f',style:'margin:0'},'Qui comparirà il grafico man mano che cucini e usi le scorte.'),
    tot ? h('div',{class:'legend'}, h('span',{}, h('i',{class:'c1'}),'Cucinati'), h('span',{}, h('i',{class:'c2'}),'Salvati'), h('span',{}, h('i',{class:'c3'}),'Buttati')) : null));
  // salvati vs buttati
  const sv = S.log.filter(e=>e.type==='use' && e.rescued).length, ws = S.log.filter(e=>e.type==='waste').reduce((a,e)=>a+(num(e.count)||1),0);
  if (sv+ws){
    const pct = Math.round(sv/(sv+ws)*100); const R = 38, C = 2*Math.PI*R; const d = el('svg',{viewBox:'0 0 100 100', class:'donut', role:'img', 'aria-label':pct+'% salvati'},
      el('circle',{cx:50, cy:50, r:R, class:'dtrack'}), el('circle',{cx:50, cy:50, r:R, class:'darc', 'stroke-dasharray':(C*pct/100)+' '+C, transform:'rotate(-90 50 50)'}), el('text',{x:50, y:55, 'text-anchor':'middle', class:'dv'}, pct+'%'));
    out.push(h('div',{class:'sec-h'}, h('span',{},'Quanto sprechi')));
    out.push(h('div',{class:'group donutbox'}, d, h('div',{class:'dtx'}, h('b',{}, pct>=70?'Ottimo lavoro':pct>=40?'Si può migliorare':'Attenzione agli sprechi'), h('span',{}, sv+(sv===1?' prodotto usato':' prodotti usati')+' prima di scadere, '+ws+(ws===1?' buttato':' buttati')+'.'))));
  }
  // calendario cucina: ultime 12 settimane
  const cnt = {}; for (const e of S.log){ if (e.type!=='cook') continue; const k = isoOf(new Date(e.at)); cnt[k] = (cnt[k]||0)+1; }
  const start = new Date(); start.setHours(12,0,0,0); const dow = (start.getDay()+6)%7; start.setDate(start.getDate()-dow-7*11);
  const cells = []; let maxc = 0, days = 0; for (let w=0; w<12; w++) for (let d=0; d<7; d++){ const x = new Date(start); x.setDate(start.getDate()+w*7+d); const k = isoOf(x); const c = cnt[k]||0; maxc = Math.max(maxc,c); if (c) days++; cells.push({w,d,k,c,f:k>todayISO()}); }
  if (maxc){
    const hs = el('svg',{viewBox:'0 0 '+(12*18+22)+' '+(7*18+2), class:'heat', role:'img', 'aria-label':'Giorni in cui hai cucinato'});
    ['L','M','M','G','V','S','D'].forEach((l,i)=>hs.append(el('text',{x:6, y:i*18+13, 'text-anchor':'middle', class:'ax'}, l)));
    for (const c of cells) hs.append(el('rect',{x:14+c.w*18, y:c.d*18+1, width:15, height:15, rx:4, class:'hc'+(c.f?' fut':''), style:c.c?'opacity:'+(0.35+0.65*Math.min(1,c.c/Math.max(2,maxc))):'' , 'data-on':c.c?'1':'0'}, el('title',{}, fdate(c.k)+(c.c?': '+c.c+(c.c===1?' piatto':' piatti'):''))));
    out.push(h('div',{class:'sec-h'}, h('span',{},'Quando cucini'), h('span',{}, days+(days===1?' giorno':' giorni')+' in 12 settimane')));
    out.push(h('div',{class:'group chartbox'}, hs));
  }
  const spent = S.log.filter(e=>e.type==='buy' && String(e.at).slice(0,7)===months[5].k).reduce((a,e)=>a+num(e.price),0);
  if (spent>0) out.push(h('div',{class:'sec-f',style:'margin-top:8px'}, 'Spesa registrata dagli scontrini questo mese: '+nf.format(Math.round(spent*100)/100)+' €.'));
  return out;
}

/* ---------- menù come immagine ---------- */
function menuCanvas(){
  const off = S.wk||0; const days = weekDays(off); const w = S.plan.week||{};
  const c1 = cssv('--b1')||'#9AD3FA', c2 = cssv('--b2')||'#3F8FD6'; const acc = cssv('--accent')||'#2A74B3';
  const W = 1080, H = 1500; const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  const FF = '-apple-system, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
  const rr = (x,y,wd,ht,r) => { g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+wd,y,x+wd,y+ht,r); g.arcTo(x+wd,y+ht,x,y+ht,r); g.arcTo(x,y+ht,x,y,r); g.arcTo(x,y,x+wd,y,r); g.closePath(); };
  const fit = (t, mw) => { t = String(t); if (g.measureText(t).width <= mw) return t; while (t.length>1 && g.measureText(t+'…').width > mw) t = t.slice(0,-1); return t.trimEnd()+'…'; };
  g.fillStyle = '#FBF9F5'; g.fillRect(0,0,W,H);
  const grd = g.createLinearGradient(0,0,W,330); grd.addColorStop(0,c1); grd.addColorStop(1,c2); g.fillStyle = grd; g.fillRect(0,0,W,330);
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(W-60,40,230,0,7); g.fill(); g.beginPath(); g.arc(120,330,160,0,7); g.fill();
  g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.font = '800 84px '+FF; g.fillText('Menù della settimana', 64, 168);
  const f = d => d.toLocaleDateString('it-IT',{day:'numeric', month:'long'});
  g.font = '600 36px '+FF; g.fillStyle = 'rgba(255,255,255,.92)'; g.fillText(f(days[0])+' – '+f(days[6]), 66, 230);
  const rowH = 148, y0 = 268; const today = todayISO();
  days.forEach((d,i)=>{
    const iso = isoOf(d); const y = y0 + i*(rowH+12);
    g.save(); g.shadowColor = 'rgba(30,40,60,.10)'; g.shadowBlur = 26; g.shadowOffsetY = 8; g.fillStyle = '#fff'; rr(40,y,W-80,rowH,34); g.fill(); g.restore();
    if (iso===today){ g.strokeStyle = c2; g.lineWidth = 4; rr(40,y,W-80,rowH,34); g.stroke(); }
    g.fillStyle = acc; g.font = '800 36px '+FF; const wd = d.toLocaleDateString('it-IT',{weekday:'long'}); g.fillText(wd.charAt(0).toUpperCase()+wd.slice(1), 78, y+62);
    g.fillStyle = '#8A8F98'; g.font = '600 28px '+FF; g.fillText(d.toLocaleDateString('it-IT',{day:'numeric', month:'short'}), 78, y+104);
    MEALS.forEach(([m,label],k)=>{ const e = w[iso] && w[iso][m]; const r = e && S.recipes[e.id]; const yy = y + 54 + k*50;
      g.font = '700 22px '+FF; g.fillStyle = '#9AA0A8'; g.fillText(label.toUpperCase(), 380, yy-6+ (k?0:0));
      g.font = (r?'600':'500')+' 30px '+FF; g.fillStyle = r ? '#1D2330' : '#C3C7CE'; g.fillText(fit(r?r.name:'—', 480), 510, yy);
    });
  });
  g.fillStyle = '#9AA0A8'; g.font = '600 28px '+FF; g.textAlign = 'center'; g.fillText('Ricettario e Dispensa', W/2, H-34); g.textAlign = 'left';
  return cv;
}
function openMenuShare(){
  const cv = menuCanvas(); const url = cv.toDataURL('image/png'); const name = 'menu-settimana-'+todayISO()+'.png';
  const blob = () => new Promise(res=>cv.toBlob(res,'image/png'));
  openSheet({live:false, title:'Condividi il menù', build(){
    return [ navbar('Condividi il menù', lnk('Chiudi', closeSheet)), h('div',{class:'sh-title'}, h('h2',{},'Il menù della settimana')),
      h('img',{class:'menuprev', src:url, alt:'Anteprima del menù'}),
      h('div',{class:'actions'},
        h('button',{class:'btn fill', style:'flex:1', onclick:async()=>{ const b = await blob(); const file = new File([b], name, {type:'image/png'});
          try { if (navigator.canShare && navigator.canShare({files:[file]})) await navigator.share({files:[file], title:'Menù della settimana'}); else if (downloads) await downloads.save({filename:name, data:b}); else throw 0; } catch(e){ if (e && e.name!=='AbortError' && e.code!=='declined') toast('Non riesco a condividere: prova a salvare l\'immagine'); } }}, icon('share','sm'),'Condividi'),
        h('button',{class:'btn', style:'flex:1', onclick:async()=>{ const b = await blob(); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 4000); toast('Immagine salvata'); }}, icon('download','sm'),'Salva')) ];
  }});
}

/* ---------- sfondi di stagione ---------- */
const SEASONS = [['auto','Automatico','Cambia da solo con le stagioni'],['inverno','Inverno','Neve che scende piano'],['primavera','Primavera','Petali di ciliegio'],['estate','Estate','Luci calde e sole'],['autunno','Autunno','Foglie che cadono'],['off','Spento','Nessuna animazione']];
const seasonPref = () => LSX.get('rd-season') || 'auto';
const seasonNow = () => { const m = new Date().getMonth(); return m===11||m<2 ? 'inverno' : m<5 ? 'primavera' : m<8 ? 'estate' : 'autunno'; };
const seasonActive = () => { const p = seasonPref(); return p==='off' ? null : p==='auto' ? seasonNow() : p; };
const BG = {ex:null, cv:null, ctx:null, parts:[], raf:0, last:0, kind:null, sprites:{}, w:0, h:0, dpr:1};
function spriteFor(kind, i, dark){
  const key = kind+i+(dark?'d':'l'); if (BG.sprites[key]) return BG.sprites[key];
  const S2 = 96, c = document.createElement('canvas'); c.width = c.height = S2; const g = c.getContext('2d'); g.translate(S2/2, S2/2);
  if (kind==='inverno'){
    const rg = g.createRadialGradient(0,0,0,0,0,S2/2); const edge = dark ? '190,215,255' : '86,138,212';
    rg.addColorStop(0,'rgba(255,255,255,1)'); rg.addColorStop(.34,'rgba(255,255,255,1)'); rg.addColorStop(.46,'rgba('+edge+','+(dark?'.55':'.6')+')'); rg.addColorStop(.7,'rgba('+edge+','+(dark?'.2':'.22')+')'); rg.addColorStop(1,'rgba('+edge+',0)');
    g.fillStyle = rg; g.beginPath(); g.arc(0,0,S2/2,0,7); g.fill();
    if (i%3===0){ g.strokeStyle = dark ? 'rgba(255,255,255,.95)' : 'rgba(70,120,200,.85)'; g.lineWidth = 3.4; g.lineCap = 'round'; for (let k=0;k<6;k++){ g.save(); g.rotate(k*Math.PI/3); g.beginPath(); g.moveTo(0,0); g.lineTo(0,-34); g.moveTo(0,-20); g.lineTo(8,-27); g.moveTo(0,-20); g.lineTo(-8,-27); g.stroke(); g.restore(); } g.strokeStyle = 'rgba('+edge+',.35)'; g.lineWidth = 1; g.beginPath(); g.arc(0,0,36,0,7); g.stroke(); }
  } else if (kind==='primavera'){
    const cols = [['#FFC9DA','#FF9DBB'],['#FFE1EA','#FFB7CC'],['#FFFFFF','#FFD3E0'],['#FFB5CB','#F58AAD']][i%4];
    const lg = g.createLinearGradient(0,-38,0,38); lg.addColorStop(0,cols[0]); lg.addColorStop(1,cols[1]); g.fillStyle = lg;
    g.beginPath(); g.moveTo(0,-38); g.bezierCurveTo(30,-30,34,18,0,38); g.bezierCurveTo(-34,18,-30,-30,0,-38); g.fill();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-6,-8,6,15,.3,0,7); g.fill();
    g.strokeStyle = 'rgba(214,90,130,.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0,-30); g.lineTo(0,30); g.stroke();
  } else if (kind==='estate'){
    const warm = i%3===0 ? '255,196,86' : i%3===1 ? '255,226,140' : '255,160,92'; const rg = g.createRadialGradient(0,0,0,0,0,S2/2);
    if (dark){ rg.addColorStop(0,'rgba(255,240,170,.95)'); rg.addColorStop(.18,'rgba('+warm+',.7)'); rg.addColorStop(1,'rgba('+warm+',0)'); }
    else { rg.addColorStop(0,'rgba('+warm+',.55)'); rg.addColorStop(.7,'rgba('+warm+',.28)'); rg.addColorStop(.92,'rgba('+warm+',.4)'); rg.addColorStop(1,'rgba('+warm+',0)'); }
    g.fillStyle = rg; g.beginPath(); g.arc(0,0,S2/2,0,7); g.fill();
  } else if (kind==='autunno'){
    const cols = [['#E4572E','#B83A1B'],['#F4A640','#D9822B'],['#D1495B','#9F2B3D'],['#C98A2E','#8F5A16'],['#E87B35','#B5521A']][i%5];
    const lg = g.createLinearGradient(-30,-40,30,40); lg.addColorStop(0,cols[0]); lg.addColorStop(1,cols[1]); g.fillStyle = lg;
    g.beginPath(); g.moveTo(0,-42);
    g.bezierCurveTo(10,-34,12,-26,22,-30); g.bezierCurveTo(20,-18,26,-10,36,-10); g.bezierCurveTo(26,-2,26,6,30,16);
    g.bezierCurveTo(18,14,10,18,2,30); g.lineTo(0,42); g.lineTo(-2,30);
    g.bezierCurveTo(-10,18,-18,14,-30,16); g.bezierCurveTo(-26,6,-26,-2,-36,-10); g.bezierCurveTo(-26,-10,-20,-18,-22,-30); g.bezierCurveTo(-12,-26,-10,-34,0,-42); g.fill();
    g.strokeStyle = 'rgba(90,35,10,.4)'; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(0,-30); g.lineTo(0,44); g.moveTo(0,-6); g.lineTo(20,-16); g.moveTo(0,-6); g.lineTo(-20,-16); g.moveTo(0,10); g.lineTo(16,6); g.moveTo(0,10); g.lineTo(-16,6); g.stroke();
  }
  return BG.sprites[key] = c;
}
function bgSpawn(initial){
  const kind = BG.kind, w = BG.w, h = BG.h; const n = Math.round(Math.min(48, Math.max(28, w*h/12000)));
  const base = () => { const z = Math.random(); const p = {z, x:Math.random()*w, y:initial ? Math.random()*h : -60, ph:Math.random()*6.28, rot:Math.random()*6.28, spr:Math.floor(Math.random()*5)};
    if (kind==='inverno'){ p.s = 9 + z*z*28; p.vy = 16 + z*46; p.vx = -4 + Math.random()*8; p.a = .55 + z*.4; p.sw = 10 + Math.random()*22; p.vr = (Math.random()-.5)*.6; }
    else if (kind==='primavera'){ p.s = 14 + z*18; p.vy = 18 + z*30; p.vx = 10 + Math.random()*22; p.a = .5 + z*.35; p.sw = 20 + Math.random()*30; p.vr = (Math.random()-.5)*1.8; }
    else if (kind==='estate'){ p.s = 16 + z*z*64; p.vy = -(5 + z*14); p.vx = (Math.random()-.5)*9; p.a = .3 + z*.45; p.sw = 12 + Math.random()*16; p.vr = 0; p.y = initial ? Math.random()*h : h+80; }
    else { p.s = 16 + z*20; p.vy = 26 + z*40; p.vx = -10 + Math.random()*26; p.a = .6 + z*.3; p.sw = 26 + Math.random()*34; p.vr = (Math.random()-.5)*1.6; }
    return p; };
  BG.parts = [...Array(n)].map(()=>base()); BG.make = base;
}
const SEASON_DOT = {auto:'conic-gradient(#93c5fd,#fbcfe8,#fde68a,#fdba74,#93c5fd)', inverno:'linear-gradient(135deg,#e0f0ff,#7fb2f0)', primavera:'linear-gradient(135deg,#ffe4ee,#ff9dbb)', estate:'linear-gradient(135deg,#fff3b0,#ffa94d)', autunno:'linear-gradient(135deg,#ffc27a,#c8452a)', off:'linear-gradient(135deg,#e5e7eb,#9ca3af)'};
function bgExtras(){
  const w = BG.w, h = BG.h, k = BG.kind; BG.ex = {fl:[], po:[], bf:[]};
  if (k==='estate') for (let i=0;i<14;i++) BG.ex.fl.push({x:Math.random()*w, y:h*(.3+Math.random()*.7), vx:0, vy:0, ph:Math.random()*6.28, s:14+Math.random()*14});
  if (k==='primavera'){ for (let i=0;i<16;i++) BG.ex.po.push({x:Math.random()*w, y:Math.random()*h, ph:Math.random()*6.28, s:3+Math.random()*4, v:6+Math.random()*10});
    for (let i=0;i<2;i++) BG.ex.bf.push({x:-60-i*w*.5, y:h*(.25+Math.random()*.5), ph:Math.random()*6.28, s:15+Math.random()*7, hue:i?'#FFB86B':'#FF9DBB', sp:28+Math.random()*14}); }
}
function drawButterfly(g, b, t, dark){
  const flap = .25 + .75*Math.abs(Math.sin(t*8+b.ph)); g.save(); g.translate(b.x, b.y); g.rotate(Math.sin(t*1.7+b.ph)*.35 + .1);
  g.globalAlpha = dark ? .85 : .8; g.fillStyle = b.hue;
  for (const sgn of [-1,1]){ g.save(); g.scale(sgn*flap, 1);
    g.beginPath(); g.ellipse(b.s*.55, -b.s*.3, b.s*.55, b.s*.75, -.5, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(b.s*.5, b.s*.5, b.s*.32, b.s*.46, .5, 0, 7); g.fill(); g.fillStyle = b.hue; g.restore(); }
  g.fillStyle = dark ? '#3a2a30' : '#6b4a55'; g.beginPath(); g.ellipse(0,0,b.s*.07,b.s*.5,0,0,7); g.fill(); g.restore(); g.globalAlpha = 1;
}
function bgAtmos(g, t, dark, w, h){
  const k = BG.kind;
  if (k==='estate'){
    const ox = w*.92, oy = -h*.06, R = Math.max(w,h)*(.62+.03*Math.sin(t/3));
    const sg = g.createRadialGradient(ox,oy,0,ox,oy,R);
    sg.addColorStop(0, dark?'rgba(255,205,120,.26)':'rgba(255,210,120,.5)'); sg.addColorStop(.4, dark?'rgba(255,170,80,.08)':'rgba(255,190,100,.16)'); sg.addColorStop(1,'rgba(255,190,100,0)'); g.fillStyle = sg; g.fillRect(0,0,w,h);
    g.save(); g.translate(ox, oy); const L = Math.hypot(w,h)*1.1; const rg = g.createLinearGradient(0,0,L,0);
    rg.addColorStop(0, dark?'rgba(255,215,140,.16)':'rgba(255,220,140,.3)'); rg.addColorStop(1,'rgba(255,220,140,0)'); g.fillStyle = rg;
    for (let i=0;i<8;i++){ g.save(); g.rotate(1.62 + i*.17 + Math.sin(t*.2+i*1.3)*.035); const a = .035 + .02*Math.sin(t*.5+i); g.globalAlpha = .7 + .3*Math.sin(t*.5+i); g.beginPath(); g.moveTo(0,0); g.lineTo(L,-L*a); g.lineTo(L,L*a); g.closePath(); g.fill(); g.restore(); }
    g.restore(); g.globalAlpha = 1;
  } else if (k==='inverno'){
    const month = new Date().getMonth(), day = new Date().getDate(); const lights = seasonPref()==='inverno' || month===11 || (month===0 && day<7);
    if (dark){ for (let i=0;i<3;i++){ const y0 = h*(.12+i*.1); const ag = g.createLinearGradient(0,y0-h*.1,0,y0+h*.12); const c = ['120,255,200','110,170,255','190,130,255'][i];
      ag.addColorStop(0,'rgba('+c+',0)'); ag.addColorStop(.5,'rgba('+c+','+(.07+.03*Math.sin(t*.3+i*2))+')'); ag.addColorStop(1,'rgba('+c+',0)'); g.fillStyle = ag; g.beginPath(); g.moveTo(0,y0);
      for (let x=0;x<=w;x+=24) g.lineTo(x, y0 + Math.sin(x/w*5 + t*.25 + i*1.7)*h*.04); g.lineTo(w,y0+h*.2); g.lineTo(0,y0+h*.2); g.closePath(); g.fill(); } }
    else { const fg = g.createLinearGradient(0,0,0,h*.4); fg.addColorStop(0,'rgba(170,205,245,.22)'); fg.addColorStop(1,'rgba(170,205,245,0)'); g.fillStyle = fg; g.fillRect(0,0,w,h*.4); }
    if (lights){ const n = Math.max(8, Math.round(w/46)); const cols = ['255,214,120','255,150,150','150,220,255','170,240,170']; g.lineWidth = 1.2; g.strokeStyle = dark?'rgba(255,255,255,.14)':'rgba(60,90,140,.2)';
      g.beginPath(); for (let i=0;i<=n;i++){ const x = i*w/n, y = 4 + Math.sin(i*Math.PI)*0 + 8*Math.abs(Math.sin(i/n*Math.PI*2.5)); i?g.lineTo(x,y):g.moveTo(x,y); } g.stroke();
      for (let i=1;i<n;i++){ const x = i*w/n, y = 4 + 8*Math.abs(Math.sin(i/n*Math.PI*2.5)) + 4, c = cols[i%4], tw = .55 + .45*Math.sin(t*1.6 + i*1.9);
        const lg = g.createRadialGradient(x,y,0,x,y,13); lg.addColorStop(0,'rgba('+c+','+(.95*tw)+')'); lg.addColorStop(.3,'rgba('+c+','+(.45*tw)+')'); lg.addColorStop(1,'rgba('+c+',0)'); g.fillStyle = lg; g.fillRect(x-13,y-13,26,26); } }
  } else if (k==='primavera'){
    const sg = g.createRadialGradient(w*.08,-h*.05,0,w*.08,-h*.05,Math.max(w,h)*.7); sg.addColorStop(0, dark?'rgba(255,170,200,.14)':'rgba(255,190,215,.34)'); sg.addColorStop(1,'rgba(255,190,215,0)'); g.fillStyle = sg; g.fillRect(0,0,w,h);
    for (const p of BG.ex.po){ p.y -= p.v*.02; p.x += Math.sin(t*.7+p.ph)*.15; if (p.y < -10){ p.y = h+10; p.x = Math.random()*w; } const a = (.25+.75*Math.abs(Math.sin(t*1.4+p.ph)))*(dark?.8:.7); g.globalAlpha = a; g.strokeStyle = dark?'#fff3c4':'#f0b44c'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(p.x-p.s,p.y); g.lineTo(p.x+p.s,p.y); g.moveTo(p.x,p.y-p.s); g.lineTo(p.x,p.y+p.s); g.stroke(); }
    g.globalAlpha = 1;
  } else if (k==='autunno'){
    const mg = g.createLinearGradient(0,h,0,h*.55); mg.addColorStop(0, dark?'rgba(230,130,50,.16)':'rgba(240,150,70,.26)'); mg.addColorStop(1,'rgba(240,150,70,0)'); g.fillStyle = mg; g.fillRect(0,h*.55,w,h*.45);
    const ag = g.createRadialGradient(w*.1,-h*.05,0,w*.1,-h*.05,Math.max(w,h)*.6); ag.addColorStop(0, dark?'rgba(255,170,80,.12)':'rgba(255,190,100,.26)'); ag.addColorStop(1,'rgba(255,190,100,0)'); g.fillStyle = ag; g.fillRect(0,0,w,h);
  }
}
function bgFrame(ts){
  const g = BG.ctx; if (!g || !BG.kind) return; const dt = Math.min(.05, (ts-(BG.last||ts))/1000); BG.last = ts; const w = BG.w, h = BG.h, t = ts/1000;
  const dark = isDarkNow(); g.clearRect(0,0,w,h);
  bgAtmos(g, t, dark, w, h);
  const wind = (Math.sin(t/6)*12 + Math.sin(t/2.3)*5) * (BG.kind==='estate'?0:1);
  for (let i=0;i<BG.parts.length;i++){ const p = BG.parts[i]; p.ph += dt*(0.6+p.z*.8);
    p.y += p.vy*dt; p.x += (p.vx + wind*(.3+p.z) + Math.sin(p.ph)*p.sw*.5)*dt; p.rot += (p.vr + wind*.01)*dt;
    if (BG.kind==='estate'){ if (p.y < -p.s) { BG.parts[i] = BG.make(); continue; } }
    else if (p.y > h+50 || p.x > w+60 || p.x < -60){ const q = BG.make(); if (p.x > w+60) q.x = -20; else if (p.x < -60) q.x = w+20; BG.parts[i] = q; continue; }
    const spr = spriteFor(BG.kind, p.spr, dark); let a = p.a;
    if (BG.kind==='estate') a *= .6 + .4*Math.sin(p.ph*1.3);
    g.globalAlpha = Math.max(0,Math.min(1,a)); g.save(); g.translate(p.x, p.y);
    if (BG.kind==='primavera' || BG.kind==='autunno'){ g.rotate(p.rot); g.scale(1, Math.max(.25, Math.abs(Math.cos(p.ph*1.2)))); }
    else if (BG.kind==='inverno') g.rotate(p.rot);
    g.drawImage(spr, -p.s/2, -p.s/2, p.s, p.s); g.restore(); }
  g.globalAlpha = 1;
  if (BG.ex){
    for (const f of BG.ex.fl){ f.vx += (Math.random()-.5)*30*dt; f.vy += (Math.random()-.5)*30*dt; f.vx *= .98; f.vy *= .98; f.x += f.vx*dt; f.y += f.vy*dt; if (f.x<-20) f.x=w+10; if (f.x>w+20) f.x=-10; if (f.y<h*.25) f.vy+=20*dt; if (f.y>h+10) f.y=h*.4;
      const a = (.3+.7*Math.max(0,Math.sin(t*1.1+f.ph)))*(dark?1:.55); const rg = g.createRadialGradient(f.x,f.y,0,f.x,f.y,f.s); rg.addColorStop(0,'rgba(255,250,170,'+a+')'); rg.addColorStop(.25,'rgba(230,255,140,'+(a*.45)+')'); rg.addColorStop(1,'rgba(230,255,140,0)'); g.fillStyle = rg; g.fillRect(f.x-f.s,f.y-f.s,f.s*2,f.s*2); }
    for (const b of BG.ex.bf){ b.x += b.sp*dt; b.y += Math.sin(t*1.3+b.ph)*18*dt; if (b.x > w+80){ b.x = -70; b.y = h*(.2+Math.random()*.55); } if (b.x > -40) drawButterfly(g, b, t, dark); }
  }
  BG.raf = requestAnimationFrame(bgFrame);
}
const isDarkNow = () => { const t = document.documentElement.dataset.theme; return t==='dark' || (t!=='light' && matchMedia('(prefers-color-scheme: dark)').matches); };
function bgSize(){ if (!BG.cv) return; BG.dpr = Math.min(2, window.devicePixelRatio||1); BG.w = innerWidth; BG.h = innerHeight; BG.cv.width = Math.round(BG.w*BG.dpr); BG.cv.height = Math.round(BG.h*BG.dpr); BG.ctx.setTransform(BG.dpr,0,0,BG.dpr,0,0); }
function applySeason(){
  const kind = seasonActive(); cancelAnimationFrame(BG.raf); BG.raf = 0; BG.last = 0;
  if (!kind){ if (BG.cv) BG.cv.remove(); BG.cv = null; BG.ctx = null; BG.kind = null; document.documentElement.removeAttribute('data-season'); return; }
  if (!BG.cv){ BG.cv = document.createElement('canvas'); BG.cv.id = 'seasonCv'; BG.cv.setAttribute('aria-hidden','true'); document.body.append(BG.cv); BG.ctx = BG.cv.getContext('2d'); }
  document.documentElement.dataset.season = kind; BG.kind = kind; BG.sprites = {}; bgSize(); bgSpawn(true); bgExtras();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches){ BG.parts.forEach(p=>{ p.vy=0; p.vx=0; p.vr=0; }); bgFrame(performance.now()); cancelAnimationFrame(BG.raf); BG.raf = 0; return; }
  if (!document.hidden) BG.raf = requestAnimationFrame(bgFrame);
}
addEventListener('resize', ()=>{ if (BG.cv){ bgSize(); bgSpawn(true); bgExtras(); } });
document.addEventListener('visibilitychange', ()=>{ if (!BG.kind) return; if (document.hidden){ cancelAnimationFrame(BG.raf); BG.raf = 0; } else if (!BG.raf && !matchMedia('(prefers-reduced-motion: reduce)').matches){ BG.last = 0; BG.raf = requestAnimationFrame(bgFrame); } });
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ()=>{ BG.sprites = {}; }); } catch(e){}
function openSeasonBg(){
  openSheet({live:true, title:'Sfondo di stagione', build(){
    const cur = seasonPref();
    return [ navbar('Sfondo di stagione', lnk('Fine', closeSheet)), h('div',{class:'sh-title'}, h('h2',{},'Sfondo di stagione')),
      h('div',{class:'group'}, SEASONS.map(([k,l,d])=>h('button',{class:'cell', role:'radio', 'aria-checked':String(cur===k), onclick:()=>{ LSX.set('rd-season', k==='auto'?null:k); BG.sprites = {}; applySeason(); drawSheet(); render(); }},
        h('span',{class:'ssw', style:'background:'+SEASON_DOT[k]}), h('span',{class:'grow'}, h('span',{class:'t'}, l+(k==='auto'?' · ora '+seasonNow():'')), h('span',{class:'s'}, d)), cur===k?h('span',{class:'tag ok'},'Scelto'):null))),
      h('div',{class:'sec-f'}, 'Un leggero effetto stagionale (neve e luci, petali e farfalle, sole e lucciole, foglie e vento). Si ferma da solo quando l\'app è in secondo piano e non parte se hai attivato "Riduci movimento" nel telefono.') ];
  }});
}
setTimeout(applySeason, 400);

/* ================= v1.4.1: guida interattiva ================= */
const GD_KEY = 'rd-guide-seen';
function guideSeen(){ return !!LSX.get(GD_KEY); }
function guideCard(){
  if (guideSeen()) return null;
  return h('div',{class:'gdcard'},
    h('span',{class:'gdc-ic'}, icon('sparkle')),
    h('div',{class:'gdc-t'}, h('b',{},'Nuovo qui? Fai il giro guidato'), h('span',{},'Due minuti, con prove da toccare: ricette, dispensa, spesa, menù, colori e icona.')),
    h('div',{class:'gdc-b'}, h('button',{class:'btn fill sm', onclick:()=>openGuideTour(0)},'Fai il giro'), h('button',{class:'btn plain sm', onclick:()=>{ LSX.set(GD_KEY,'1'); render(); }},'Più tardi')));
}

const GD_TABS = [
  ['oggi','Oggi','Il riepilogo della giornata: i pasti da fare, cosa sta per scadere, i timer attivi e cosa comprare.'],
  ['ricette','Ricette','Il tuo ricettario. Cerca, filtra per ingrediente, importa con l\'AI, da un link o scrivi a mano.'],
  ['menu','Menù','La settimana a colpo d\'occhio. Scegli le ricette per ogni giorno e condividi il menù come immagine.'],
  ['scorte','Scorte','Cosa hai in casa: dispensa, frigo, freezer e le tue zone. Con scadenze, scanner e scontrino.'],
  ['spesa','Spesa','La lista si compila da sola da ciò che manca per le ricette e per il menù. Modalità supermercato inclusa.'],
  ['statistiche','Statistiche','Quanto cucini e quanto spreco eviti, più tutte le impostazioni dell\'app.']
];
const GD_RECIPE_WAYS = [
  ['Importa con l\'AI','Fotografi una pagina o incolli il testo: leggo titolo, ingredienti e passaggi per te.'],
  ['Da un link','Incolli l\'indirizzo di una ricetta online o ricevi un link condiviso da un amico: si apre e la salvi.'],
  ['Scrivi a mano','Il modo classico: titolo, ingredienti con quantità, passaggi, foto. Puoi sempre correggere dopo.']
];
const GD_SHOP = ['Pomodori pelati','Basilico','Parmigiano','Pasta'];
const GD_DAYS = ['Lun','Mar','Mer','Gio','Ven','Sab','Dom'];
const GD_DISHES = ['Pasta al pomodoro','Frittata','Risotto','Pizza','Insalata'];
const GD_CHEF = [
  ['Posso sostituirlo?','Burro → olio d\'oliva (usane 20% in meno). Panna → yogurt greco o latte con un po\' di farina. Uova → una banana schiacciata nei dolci.'],
  ['Come lo conservo?','In frigo nel contenitore chiuso, sul ripiano centrale. Prima di congelare dividi in porzioni: dura 2–3 mesi.'],
  ['Quanto dura aperto?','Di solito 3–4 giorni in frigo. Se cambia odore o colore, meglio non rischiare.'],
  ['Senza lattosio?','Usa latte e yogurt delattosati; il parmigiano stagionato è già quasi privo di lattosio.']
];
const GD_PLATFORMS = {
  iphone:['iPhone / iPad','Apri il sito con Safari','Tocca Condividi (il quadrato con la freccia)','Scegli "Aggiungi alla schermata Home"','Tocca Aggiungi: la pentola è sulla Home'],
  android:['Android','Apri il sito con Chrome','Tocca i tre puntini in alto a destra','Scegli "Installa app" (o "Aggiungi a schermata Home")','Conferma: l\'icona appare nel cassetto e sulla Home'],
  pc:['Computer','Apri il sito con Chrome o Edge','Cerca l\'icona di installazione a destra nella barra degli indirizzi','Clicca "Installa"','L\'app si apre in una finestra tutta sua, con la sua icona']
};

function gdSvgTab(v){ const s = document.querySelector('.tab[data-v="'+v+'"] svg'); return s ? s.cloneNode(true) : icon('pot'); }
function gdTile(k){ return h('div',{class:'gd-tile'}, k); }
function gdNote(t){ return h('div',{class:'gd-tip'}, icon('sparkle','sm'), h('span',{}, t)); }
function gdGo(label, hash){ return h('button',{class:'btn tint', onclick:()=>{ closeSheet(); location.hash = hash; }}, label); }

function openGuideTour(start){
  const st = {i:Math.max(0,start||0), tab:'oggi', stars:0, way:0, pack:{opened:false, used:0}, shop:{}, days:{}, tl:10, run:false, iv:null, chef:-1, plat:'iphone', voice:false};
  const stop = () => { if (st.iv){ clearInterval(st.iv); st.iv = null; } st.run = false; };
  const STEPS = [
    {k:'Benvenuto', t:'Il giro in sei schede', lead:'In basso trovi le sei schede dell\'app. Toccale per capire a cosa servono.', vis(){
      const d = GD_TABS.find(x=>x[0]===st.tab);
      return [ h('div',{class:'gd-tabs', role:'tablist'}, GD_TABS.map(([v,l])=>h('button',{class:'gd-tab', role:'tab', 'aria-selected':String(st.tab===v), onclick:()=>{ st.tab = v; drawSheet(); }}, gdSvgTab(v), h('span',{}, l)))),
        h('div',{class:'gd-say', key:st.tab}, h('b',{}, d[1]), h('p',{}, d[2]), h('button',{class:'btn tint sm', onclick:()=>{ closeSheet(); location.hash = d[0]; }}, 'Vai a '+d[1])) ]; }},
    {k:'Ricette', t:'Il tuo ricettario', lead:'Tre modi per aggiungere una ricetta. Toccali per vedere come funzionano. Poi dai tu le stelle a una ricetta di prova.', vis(){
      const w = GD_RECIPE_WAYS[st.way];
      return [ h('div',{class:'gd-rcard'}, h('div',{class:'gd-rph'}, icon('pot')), h('div',{class:'gd-rtx'}, h('b',{},'Pasta al pomodoro'), h('span',{},'20 min · 2 persone'),
          h('div',{class:'gd-stars', role:'group', 'aria-label':'Il tuo voto'}, [1,2,3,4,5].map(n=>h('button',{class:st.stars>=n?'on':'', 'aria-label':n+' stelle', onclick:()=>{ st.stars = st.stars===n?0:n; vibe(8); drawSheet(); }}, '★'))),
          h('span',{class:'gd-ok'}, st.stars ? 'Il tuo voto: '+st.stars+'/5. In famiglia ognuno ha il suo.' : 'Tocca le stelle per votare'))),
        h('div',{class:'gd-seg'}, GD_RECIPE_WAYS.map(([l],k)=>h('button',{'aria-pressed':String(st.way===k), onclick:()=>{ st.way=k; drawSheet(); }}, l))),
        h('div',{class:'gd-say', key:'w'+st.way}, h('p',{}, w[1])),
        gdNote('Dentro una ricetta il pallino colorato dice se hai tutti gli ingredienti in dispensa.'), gdGo('Apri le ricette','ricette') ]; }},
    {k:'Scorte', t:'La dispensa che sa cosa hai', lead:'Prova a usare un prodotto: la dispensa tiene il conto di confezioni chiuse e aperte.', vis(){
      const p = st.pack; const left = Math.max(0, (p.opened?500:0) - p.used); const closed = p.opened?1:2;
      return [ h('div',{class:'gd-item'}, h('span',{class:'gd-avatar'},'L'), h('div',{class:'gd-itx'}, h('b',{},'Latte'), h('span',{}, closed+(closed===1?' chiusa':' chiuse')+(p.opened?' · '+left+' ml aperti':'')+(p.opened?' · scade tra 4 giorni':'')),
          h('div',{class:'gd-bar'}, h('i',{style:'width:'+(p.opened?Math.round(left/5):100)+'%'})))),
        h('div',{class:'gd-row'},
          h('button',{class:'btn tint', disabled:p.opened, onclick:()=>{ p.opened=true; vibe(10); drawSheet(); }}, 'Apri una confezione'),
          h('button',{class:'btn tint', disabled:!p.opened||left<=0, onclick:()=>{ p.used += 100; vibe(8); drawSheet(); }}, 'Usa 100 ml'),
          h('button',{class:'btn plain', onclick:()=>{ st.pack={opened:false, used:0}; drawSheet(); }}, 'Ricomincia')),
        h('div',{class:'gd-chips'}, ['Scanner codice a barre','Foto dello scontrino','Freezer','Zone tue','Scorta minima'].map(x=>h('span',{class:'gd-chip'}, x))),
        gdNote('Dallo scanner o dallo scontrino aggiungi tutta la spesa in pochi secondi, con le scadenze stimate.'), gdGo('Apri le scorte','scorte') ]; }},
    {k:'Spesa', t:'La lista si scrive da sola', lead:'Le cose che mancano per le tue ricette e il menù finiscono qui. Spunta mentre fai la spesa.', vis(){
      const done = GD_SHOP.filter(x=>st.shop[x]).length;
      return [ h('div',{class:'gd-list'}, GD_SHOP.map(x=>h('button',{class:'gd-li'+(st.shop[x]?' done':''), onclick:()=>{ st.shop[x]=!st.shop[x]; vibe(8); drawSheet(); }}, h('span',{class:'gd-ck'}, st.shop[x]?icon('plus','sm'):null), h('span',{}, x)))),
        h('div',{class:'gd-say', key:'s'+done}, h('p',{}, done===GD_SHOP.length ? 'Fatto! A fine spesa tutto passa in dispensa con un tocco, con le scadenze.' : done+' su '+GD_SHOP.length+' nel carrello. Spunta tutto per vedere cosa succede.')),
        gdNote('La modalità supermercato ordina i prodotti per reparto e tiene lo schermo acceso.'), gdGo('Apri la spesa','spesa') ]; }},
    {k:'Menù', t:'Pianifica la settimana', lead:'Tocca un giorno per assegnare una ricetta (tocca ancora per cambiarla, tienilo premuto per toglierla).', vis(){
      const n = Object.keys(st.days).length;
      return [ h('div',{class:'gd-week'}, GD_DAYS.map(d=>{ const k = st.days[d]; return h('button',{class:'gd-day'+(k!=null?' set':''), 'aria-label':d+(k!=null?': '+GD_DISHES[k]:': vuoto'),
          onclick:()=>{ st.days[d] = k==null?0:(k+1)%GD_DISHES.length; vibe(8); drawSheet(); },
          oncontextmenu:e=>{ e.preventDefault(); delete st.days[d]; drawSheet(); }}, h('span',{class:'gd-dn'}, d), h('span',{class:'gd-dd'}, k!=null?GD_DISHES[k]:'+')); })),
        h('div',{class:'gd-say', key:'m'+n}, h('p',{}, n ? n+(n===1?' giorno pianificato':' giorni pianificati')+'. La schermata Oggi mostrerà il pasto di oggi, pronto da cucinare.' : 'Nessun giorno ancora. Anche "Riempi la settimana" lo fa da solo, usando prima ciò che sta per scadere.'))
        , gdNote('Con la famiglia potete votare il menù prima di fissarlo (il pulsante con il pollice) e condividerlo come immagine.'), gdGo('Apri il menù','menu') ]; }},
    {k:'Cucina', t:'Cucina senza toccare lo schermo', lead:'Nella modalità cucina vedi un passaggio per volta, con timer e lettura ad alta voce. Prova un timer.', vis(){
      const C = 2*Math.PI*34, off = C*(1-st.tl/10);
      const ring = h('span',{class:'gd-ring'}); ring.innerHTML = '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" class="bg"/><circle id="gd-arc" cx="40" cy="40" r="34" class="arc" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C-off).toFixed(1)+'"/></svg>';
      ring.append(h('b',{id:'gd-tn'}, st.tl>0?String(st.tl):'✓'));
      return [ h('div',{class:'gd-timer'}, ring, h('div',{class:'gd-tx'}, h('b',{}, st.tl>0?(st.run?'In corso…':'Timer di prova: 10 secondi'):'Pronto! Così ti avvisa'), h('span',{}, 'Nelle ricette hai timer veri da minuti, con suono e notifica.'))),
        h('div',{class:'gd-row'}, h('button',{class:'btn tint', onclick:()=>{ stop(); st.tl=10; st.run=true; drawSheet();
            st.iv = setInterval(()=>{ st.tl--; const a=document.getElementById('gd-arc'), n=document.getElementById('gd-tn'); if (a) a.setAttribute('stroke-dashoffset', (C-C*(1-Math.max(0,st.tl)/10)).toFixed(1)); if (n) n.textContent = st.tl>0?String(st.tl):'✓'; if (st.tl<=0){ stop(); try{ beep(); }catch(e){} vibe(30); drawSheet(); } }, 1000); }}, st.run?'Riparti':'Avvia'),
          h('button',{class:'btn tint', onclick:()=>{ try{ speak('Taglia le cipolle a fettine sottili e falle appassire in padella.'); }catch(e){} st.voice=true; drawSheet(); }}, icon('speaker','sm'), 'Ascolta un passaggio')),
        st.voice ? h('div',{class:'gd-say'}, h('p',{}, 'Se non senti nulla controlla il volume e che il telefono non sia in silenzioso.')) : null,
        gdNote('Su iPhone i comandi a voce non funzionano nell\'app installata, ma la lettura sì.') ]; }},
    {k:'Chef', t:'Chiedi allo chef', lead:'Una chat con l\'AI che conosce la tua dispensa. Tocca una domanda per vedere che risposte dà.', vis(){
      return [ h('div',{class:'gd-chat'}, GD_CHEF.map(([q],k)=>h('button',{class:'gd-q'+(st.chef===k?' on':''), onclick:()=>{ st.chef = st.chef===k?-1:k; drawSheet(); }}, q)),
          st.chef>=0 ? [ h('div',{class:'gd-bub me'}, GD_CHEF[st.chef][0]), h('div',{class:'gd-bub ai', key:'c'+st.chef}, GD_CHEF[st.chef][1]) ] : h('div',{class:'gd-bub ai'}, 'Chiedimi sostituzioni, conservazione, durata, congelamento, abbinamenti…')),
        gdNote('Lo trovi nelle ricette e nei prodotti: lì sa già di cosa parli. Serve l\'Assistente AI acceso nelle impostazioni.'),
        h('button',{class:'btn tint', onclick:()=>{ closeSheet(); openChef({}); }}, 'Prova lo chef') ]; }},
    {k:'Colori', t:'Rendila tua', lead:'Cambia davvero il colore dell\'app: lo vedi subito. Poi scegli chiaro o scuro e uno sfondo di stagione.', vis(){
      const cur = LSX.get('rd-theme') || 'azzurro'; const dk = LSX.get('rd-dark') || 'auto';
      return [ h('div',{class:'swatches gd-sw', role:'radiogroup', 'aria-label':'Colore dell\'app'}, THEMES.map(([k,l,c])=>h('button',{class:'sw', role:'radio', 'aria-checked':String(cur===k), 'aria-label':l, title:l, style:'--c:'+c, onclick:()=>{ LSX.set('rd-theme', k==='azzurro'?null:k); withTransition(()=>{ applyTheme(k); render(); drawSheet(); }); vibe(8); }}))),
        h('div',{class:'gd-say'}, h('b',{}, (THEMES.find(x=>x[0]===cur)||THEMES[0])[1]), h('p',{}, 'Cambiano i colori, lo sfondo, il logo e la barra del telefono.')),
        h('div',{class:'gd-seg'}, DARKS.map(([k,l])=>h('button',{'aria-pressed':String(dk===k), onclick:()=>{ LSX.set('rd-dark', k==='auto'?null:k); withTransition(()=>{ applyDark(k); drawSheet(); }); }}, l))),
        h('button',{class:'btn tint', onclick:openSeasonBg}, 'Scegli lo sfondo di stagione') ]; }},
    {k:'Famiglia', t:'Insieme e su più dispositivi', lead:'Con l\'accesso, ricette e scorte sono su tutti i tuoi dispositivi. Con la famiglia le condividi con chi vive con te.', vis(){
      const dev = t => h('span',{class:'gd-dev'}, icon(t)); const mk = (a,b,c)=>h('div',{class:'gd-sync'}, dev(a), h('i',{class:'gd-ln'}), h('span',{class:'gd-cloud'},'Cloud'), h('i',{class:'gd-ln'}), dev(c));
      return [ h('div',{class:'gd-diagram'}, h('div',{class:'gd-sync'}, h('span',{class:'gd-dev'},'Telefono'), h('i',{class:'gd-ln'}), h('span',{class:'gd-cloud'},'Cloud'), h('i',{class:'gd-ln'}), h('span',{class:'gd-dev'},'Computer'))),
        h('div',{class:'gd-steps'}, ['Crei la famiglia: ricevi un codice','Lo mandi a chi vuoi','Chi lo inserisce vede le stesse scorte e ricette'].map((x,k)=>h('div',{class:'gd-st'}, h('b',{}, String(k+1)), h('span',{}, x)))),
        gdNote('Le regole di sicurezza Firestore devono essere pubblicate (c\'è scritto nella guida di installazione). Senza accesso l\'app funziona, ma i dati restano solo su questo dispositivo.'),
        h('button',{class:'btn tint', onclick:()=>{ closeSheet(); openFamily(); }}, 'Apri famiglia') ]; }},
    {k:'Icona', t:'L\'icona sulla Home', lead:'Per aprire l\'app con un tocco la installi: diventa un\'icona vera, senza barra del browser.', vis(){
      const tile = h('span',{class:'gd-ico'}); tile.innerHTML = BRAND_SVG;
      const pl = GD_PLATFORMS[st.plat];
      return [ h('div',{class:'gd-home'}, tile, h('div',{class:'gd-hx'}, h('b',{},'Ricettario'), h('span',{}, 'Colore: '+(THEMES.find(x=>x[0]===(LSX.get('rd-theme')||'azzurro'))||THEMES[0])[1]))),
        h('div',{class:'gd-seg'}, Object.entries(GD_PLATFORMS).map(([k,v])=>h('button',{'aria-pressed':String(st.plat===k), onclick:()=>{ st.plat=k; drawSheet(); }}, v[0]))),
        h('ol',{class:'gd-ol', key:st.plat}, pl.slice(1).map(x=>h('li',{}, x))),
        gdNote('L\'icona prende il colore che hai scelto nel momento in cui installi. Per cambiarlo dopo, cancella l\'icona e reinstalla: i telefoni non permettono di ricolorarla da dentro l\'app.') ]; }},
    {k:'Fine', t:'Pronto: prima settimana', lead:'Cinque piccole cose per iniziare. Si spuntano da sole quando le fai.', vis(){
      const hasR = Object.keys(S.recipes).length>0, hasI = Object.keys(S.items).length>0, hasP = Object.keys(S.plan.week||{}).length>0, col = !!LSX.get('rd-theme') || !!LSX.get('rd-dark'), shop = (S.plan.extra||[]).length>0 || shoppingLines().length>0;
      const L = [[hasR,'Aggiungi la prima ricetta','ricette'],[hasI,'Metti un prodotto in dispensa','scorte'],[hasP,'Pianifica un giorno nel menù','menu'],[shop,'Guarda la lista della spesa','spesa'],[col,'Scegli il tuo colore',null]];
      const n = L.filter(x=>x[0]).length;
      return [ h('div',{class:'gd-prog'}, h('i',{style:'width:'+(n*20)+'%'})), h('div',{class:'gd-todo'}, L.map(([ok,l,v])=>h('button',{class:'gd-td'+(ok?' done':''), onclick:()=>{ if (v){ closeSheet(); location.hash=v; } else { st.i = 7; drawSheet(); } }}, h('span',{class:'gd-ck'}, ok?icon('plus','sm'):null), h('span',{}, l)))),
        h('div',{class:'gd-say'}, h('p',{}, n===5 ? 'Bravissimo, sai già usare tutto!' : n+' su 5 fatte. Puoi riaprire questa guida quando vuoi da Statistiche → Guida all\'uso.')) ]; }}
  ];
  openSheet({live:false, title:'Guida', cleanup:stop, build(){
    const S_ = STEPS[st.i]; const last = st.i===STEPS.length-1;
    const go = d => { stop(); st.i = Math.min(STEPS.length-1, Math.max(0, st.i+d)); drawSheet(); const sh = document.querySelector('.sheet'); if (sh) sh.scrollTop = 0; };
    return [ navbar('Guida', lnk('Chiudi', ()=>{ LSX.set(GD_KEY,'1'); closeSheet(); render(); })),
      h('div',{class:'gd-dots', role:'tablist', 'aria-label':'Passi'}, STEPS.map((x,k)=>h('button',{class:'gd-dot'+(k===st.i?' on':k<st.i?' past':''), role:'tab', 'aria-selected':String(k===st.i), 'aria-label':'Passo '+(k+1)+': '+x.k, onclick:()=>{ stop(); st.i=k; drawSheet(); }}))),
      h('div',{class:'gd-step', key:'st'+st.i},
        h('div',{class:'gd-kick'}, 'Passo '+(st.i+1)+' di '+STEPS.length+' · '+S_.k),
        h('h2',{}, S_.t), h('p',{class:'gd-lead'}, S_.lead),
        h('div',{class:'gd-vis'}, S_.vis())),
      h('div',{class:'gd-nav'}, h('button',{class:'btn', disabled:st.i===0, onclick:()=>go(-1)}, 'Indietro'),
        last ? h('button',{class:'btn fill', onclick:()=>{ LSX.set(GD_KEY,'1'); closeSheet(); render(); }}, 'Fine') : h('button',{class:'btn fill', onclick:()=>go(1)}, 'Avanti')) ];
  }});
}

/* ================= v1.5: voto del menù + backup completo ================= */
function svgEl(html){ const s = document.createElement('span'); s.style.display = 'inline-grid'; s.innerHTML = html; return s; }
const THUMB = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>';
const thumbIcon = down => { const e = svgEl(THUMB); if (down) e.style.transform = 'rotate(180deg)'; return e; };

/* ---------- voto del menù ---------- */
const VT = () => (S.plan && S.plan.vote && S.plan.vote.c) ? S.plan.vote : null;
const slotKey = (iso, meal) => iso+'|'+meal;
const voteStats = m => { let up = 0, down = 0; for (const v of Object.values(m||{})){ if (v>0) up++; else if (v<0) down++; } return {up, down, score:up-down}; };
function voteWeekOff(v){ const d0 = weekDays(0)[0]; return Math.round((new Date(v.wk+'T12:00') - d0) / (7*864e5)); }
function voteSet(fn){ const v = clone(VT() || {wk:isoOf(weekDays(S.wk||0)[0]), c:{}, n:{}}); v.n = v.n || {}; const em = (window.RD && RD.email && RD.email()) || ''; v.n[myRKey()] = em.includes('@') ? myRName() : 'Io'; fn(v); S.plan.vote = v; savePlan(); }
function voteStart(off){ S.plan.vote = {wk:isoOf(weekDays(off)[0]), c:{}, n:{}}; savePlan(); }
function voteToggle(slot, rid, val){ voteSet(v=>{ const m = (v.c[slot] = v.c[slot]||{}); const c = (m[rid] = m[rid]||{}); const k = myRKey(); if (c[k]===val) delete c[k]; else c[k] = val; }); }
function voteAdd(slot, rid){ voteSet(v=>{ const m = (v.c[slot] = v.c[slot]||{}); if (!m[rid]) m[rid] = {[myRKey()]:1}; }); }
function voteRemove(slot, rid){ voteSet(v=>{ if (v.c[slot]){ delete v.c[slot][rid]; if (!Object.keys(v.c[slot]).length) delete v.c[slot]; } }); }
function voteRows(v){
  const out = []; for (const [slot, cands] of Object.entries(v.c||{})){ const [iso, meal] = slot.split('|'); const list = Object.entries(cands).filter(([rid])=>S.recipes[rid]).map(([rid, votes], i)=>({rid, votes, i, ...voteStats(votes)}));
    list.sort((a,b)=> b.score-a.score || b.up-a.up || a.i-b.i); out.push({slot, iso, meal, list}); }
  return out;
}
function voteWinners(v){ return voteRows(v).filter(r=>r.list.length && r.list[0].score>0).map(r=>({iso:r.iso, meal:r.meal, rid:r.list[0].rid})); }
function votePending(){ const v = VT(); if (!v) return 0; const t = todayISO(); const k = myRKey(); let n = 0;
  for (const r of voteRows(v)){ if (r.iso < t) continue; for (const c of r.list) if (c.votes[k]==null) n++; } return n; }
function voteCard(){
  const v = VT(); if (!v) return null; const n = votePending(); if (!n) return null;
  return h('div',{class:'gdcard'}, h('span',{class:'gdc-ic'}, thumbIcon()),
    h('div',{class:'gdc-t'}, h('b',{},'Si vota il menù della settimana'), h('span',{}, 'Mancano '+n+(n===1?' tuo voto':' tuoi voti')+'. Poi si fissa il menù.')),
    h('div',{class:'gdc-b'}, h('button',{class:'btn fill sm', onclick:()=>openVote()},'Vota ora')));
}
function pickCandidate(slot){
  const [iso, meal] = slot.split('|'); const st = {q:''}; const v0 = VT();
  const title = MEALS.find(x=>x[0]===meal)[1]+' · '+new Date(iso+'T12:00').toLocaleDateString('it-IT',{weekday:'long', day:'numeric'});
  openSheet({live:true, title:'Proponi', build(){
    const q = norm(st.q); const have = (v0 && VT() && VT().c[slot]) || {};
    const list = rankRecipes().filter(x=>!have[x.id] && (!q || norm(x.r.name).includes(q) || (x.r.ingredients||[]).some(i=>norm(i.name).includes(q))));
    return [ navbar('Proponi una ricetta', lnk('Indietro', ()=>openVote())),
      h('div',{class:'sh-title'}, h('h2',{}, title), h('div',{class:'rmeta'}, h('span',{},'Verrà aggiunta alle proposte: poi si vota'))),
      h('div',{class:'search'}, icon('search'), h('input',{type:'search', id:'vp-q', placeholder:'Cerca ricetta o ingrediente', value:st.q, oninput:e=>{ st.q=e.target.value; drawSheet(); }})),
      list.length ? h('div',{class:'group withico'}, list.map(x=>h('button',{class:'cell', onclick:()=>{ voteAdd(slot, x.id); toast(x.r.name+' proposta'); openVote(); }},
        h('span',{class:'ico', style:'--h:'+(HUE[x.r.category]??210)}, icon(CICON[x.r.category]||'fork','sm')),
        h('span',{class:'grow'}, h('span',{class:'t'}, x.r.name), h('span',{class:'s'}, statusDot(x.st))), icon('chev','chev')))) : h('div',{class:'sec-f'},'Nessuna ricetta da proporre.') ];
  }});
}
function askConfirm(title, msg, label, ok, red){
  openSheet({live:false, title:'Conferma', build(){ return [ navbar('', lnk('Annulla', ()=>openVote())),
    h('div',{class:'sh-title'}, h('h2',{}, title)), h('p',{style:'margin:0;color:var(--ink2)'}, msg),
    h('div',{class:'actions'}, h('button',{class:'btn big', style:'flex:1', onclick:()=>openVote()},'Indietro'),
      h('button',{class:'btn big fill', style:'flex:1'+(red?';background:var(--red)':''), onclick:ok}, label)) ]; }});
}
function openVote(){
  const st = {};
  openSheet({live:true, title:'Voto del menù', build(){
    const v = VT(); const me = myRKey();
    if (!v) return [ navbar('Voto del menù', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Decidete il menù insieme'), h('div',{class:'rmeta'}, h('span',{},'Si propongono alcune ricette per ogni pasto, tutti votano con il pollice, poi con un tocco si fissa il menù della settimana.'))),
      h('div',{class:'gd-steps'}, ['Proponi 2-3 ricette per pranzo e cena','Ognuno vota: pollice su o giù','Fissa il menù: vincono le più votate'].map((x,k)=>h('div',{class:'gd-st'}, h('b',{}, String(k+1)), h('span',{}, x)))),
      !Object.keys(S.recipes).length ? h('div',{class:'sec-f'},'Prima aggiungi qualche ricetta.') : h('div',{class:'actgrid'},
        h('button',{class:'btn on', onclick:()=>{ voteStart(0); }}, 'Questa settimana'), h('button',{class:'btn', onclick:()=>{ voteStart(1); }}, 'Prossima settimana')),
      h('div',{class:'sec-f'},'In famiglia ognuno vede le proposte e vota dal suo telefono, in tempo reale. Se due persone votano nello stesso istante, controlla che il tuo voto sia rimasto.') ];
    const days = weekDays(voteWeekOff(v)); const t = todayISO(); const rows = voteRows(v); const bySlot = {}; for (const r of rows) bySlot[r.slot] = r;
    const fmtD = d => d.toLocaleDateString('it-IT',{day:'numeric', month:'short'}); const names = v.n || {};
    const nameOf = k => k===me ? 'Tu' : (names[k] || k);
    const total = rows.reduce((a,r)=>a+r.list.length, 0), mine = rows.reduce((a,r)=>a+r.list.filter(c=>c.votes[me]!=null).length, 0);
    const win = voteWinners(v); const week = S.plan.week || {};
    const out = [ navbar('Voto del menù', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Voto del menù'), h('div',{class:'rmeta'}, h('span',{}, fmtD(days[0])+' – '+fmtD(days[6])+' · '+total+(total===1?' proposta':' proposte')+' · hai votato '+mine))) ];
    for (const d of days){ const iso = isoOf(d); if (iso < t) continue;
      out.push(h('section',{class:'vt-day'}, h('h3',{}, d.toLocaleDateString('it-IT',{weekday:'long', day:'numeric'})),
        MEALS.map(([m, ml])=>{ const slot = slotKey(iso, m); const r = bySlot[slot]; const cur = week[iso] && week[iso][m] && S.recipes[week[iso][m].id];
          return h('div',{class:'vt-slot'}, h('div',{class:'vt-sh'}, h('b',{}, ml), cur ? h('span',{class:'vt-cur'}, 'Ora: '+cur.name) : null,
              h('button',{class:'btn tint sm', onclick:()=>pickCandidate(slot)}, icon('plus','sm'), 'Proponi')),
            r && r.list.length ? r.list.map((c, i)=>{ const rec = S.recipes[c.rid]; const my = c.votes[me]; const ups = Object.entries(c.votes).filter(([,x])=>x>0).map(([k])=>nameOf(k));
              return h('div',{class:'vt-c'+(i===0 && c.score>0?' lead':'')}, h('div',{class:'vt-n'}, h('b',{}, rec.name), h('span',{}, (c.score>0?'+':'')+c.score+(ups.length?' · '+ups.join(', '):'')+(c.down?' · '+c.down+(c.down===1?' contrario':' contrari'):''))),
                h('div',{class:'vt-b'}, h('button',{class:'vt-btn up', 'aria-pressed':String(my===1), 'aria-label':'Mi piace '+rec.name, onclick:()=>voteToggle(slot, c.rid, 1)}, thumbIcon()),
                  h('button',{class:'vt-btn down', 'aria-pressed':String(my===-1), 'aria-label':'Non mi piace '+rec.name, onclick:()=>voteToggle(slot, c.rid, -1)}, thumbIcon(true)),
                  h('button',{class:'vt-x', 'aria-label':'Togli la proposta '+rec.name, onclick:()=>voteRemove(slot, c.rid)}, '×'))); })
            : h('div',{class:'vt-empty'}, 'Nessuna proposta'));
        })));
    }
    out.push(h('div',{class:'gd-nav'}, h('button',{class:'btn', onclick:()=>askConfirm('Annullare la votazione?','Le proposte e i voti vengono cancellati. Il menù resta com\'è.', 'Sì, annulla', ()=>{ delete S.plan.vote; savePlan(); closeSheet(); toast('Votazione annullata'); }, true)}, 'Annulla votazione'),
      h('button',{class:'btn fill', disabled:!win.length, onclick:()=>askConfirm('Fissare il menù?', win.length+(win.length===1?' pasto entra':' pasti entrano')+' nel menù con la ricetta più votata. Sostituiscono i pasti già scelti per quegli slot.', 'Fissa il menù', ()=>{
        const nw = clone(S.plan.week || {}); for (const w of win){ const rec = S.recipes[w.rid]; nw[w.iso] = {...(nw[w.iso]||{}), [w.meal]:{id:w.rid, servings:num(rec.servings)||2}}; }
        const off = voteWeekOff(v); S.plan.week = nw; delete S.plan.vote; savePlan(); S.wk = off; closeSheet(); location.hash = 'menu'; render(); toast('Menù fissato: '+win.length+(win.length===1?' pasto':' pasti')); })}, win.length ? 'Fissa il menù ('+win.length+')' : 'Servono voti')));
    return out;
  }});
}

/* ---------- backup completo ---------- */
const BK_KEYS = ['rd-theme','rd-dark','rd-season','rd-view-r','rd-view-p','rd-notify'];
function lastBackupText(){ const t = LSX.get('rd-last-backup'); if (!t) return 'Mai fatto: consigliato ogni tanto'; const d = Math.floor((Date.now()-new Date(t))/864e5); return 'Ultimo backup: '+(d<=0?'oggi':d===1?'ieri':d+' giorni fa'); }
function backupObject(){ const settings = {}; for (const k of BK_KEYS){ const v = LSX.get(k); if (v!=null) settings[k] = v; }
  return {app:'ricettario-dispensa', version:2, at:new Date().toISOString(), items:S.items, recipes:S.recipes, plan:S.plan, log:S.log.slice(0,500), settings}; }
function saveFile(name, data, okMsg){
  if (!downloads){ toast('Da questa vista non posso salvare file: apri il Ricettario dal browser'); return Promise.resolve(false); }
  return downloads.save({filename:name, data}).then(()=>{ toast(okMsg); return true; }).catch(e=>{ if (!e || e.code!=='declined') toast('Non sono riuscito a salvare il file'); return false; });
}
function backupV2(){ saveFile('ricettario-backup-'+todayISO()+'.json', JSON.stringify(backupObject(), null, 1), 'Backup salvato').then(ok=>{ if (ok){ LSX.set('rd-last-backup', new Date().toISOString()); render(); } }); }
const csvCell = x => { const s = String(x==null?'':x); return /[;"\n]/.test(s) ? '"'+s.replace(/"/g,'""')+'"' : s; };
function exportItemsCSV(){
  const rows = [['Prodotto','Quantità','Unità','Dove','Scadenza più vicina','Confezioni','Scorta minima']];
  for (const it of Object.values(S.items).sort((a,b)=>a.name.localeCompare(b.name,'it'))){ const lots = it.lots||[]; rows.push([it.name, String(+total(it).toFixed(2)).replace('.',','), it.unit||'', it.place||'', nearest(lots)||'', lots.length, it.min||'']); }
  saveFile('ricettario-scorte-'+todayISO()+'.csv', '﻿'+rows.map(r=>r.map(csvCell).join(';')).join('\r\n'), 'Scorte esportate (si apre con Excel o Fogli)');
}
function exportRecipesText(){
  const list = Object.values(S.recipes).sort((a,b)=>a.name.localeCompare(b.name,'it')); if (!list.length){ toast('Non ci sono ricette da esportare'); return; }
  saveFile('ricettario-ricette-'+todayISO()+'.txt', list.map(r=>recipeText(r, num(r.servings)||2)).join('\n\n----------------------------------------\n\n'), list.length+(list.length===1?' ricetta esportata':' ricette esportate'));
}
async function restoreV2(file){
  let o; try { o = JSON.parse(await file.text()); } catch(e){ toast('Questo file non è un backup valido'); return; }
  if (!o || o.app!=='ricettario-dispensa' || typeof o.items!=='object' || typeof o.recipes!=='object'){ toast('Questo file non è un backup del Ricettario'); return; }
  const ni = Object.keys(o.items||{}).length, nr = Object.keys(o.recipes||{}).length, nl = Array.isArray(o.log) ? o.log.length : 0, ns = o.settings ? Object.keys(o.settings).length : 0;
  openSheet({live:false, title:'Ripristina', build(){ return [
    navbar('Ripristina backup', lnk('Annulla', closeSheet)),
    h('div',{class:'sh-title'}, h('h2',{},'Ripristinare il backup?'), h('div',{class:'rmeta'}, h('span',{}, 'Del '+(o.at?new Date(o.at).toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'}):'—')))),
    h('div',{class:'group'}, h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'t'}, nr+(nr===1?' ricetta':' ricette')+' e '+ni+(ni===1?' prodotto':' prodotti')), h('span',{class:'s'}, (nl?nl+' voci del diario':'Nessun diario')+(ns?' · colori e preferenze':'')+(o.plan?' · menù e spesa':'')))),
      h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'s'},'Le voci uguali vengono sostituite con quelle del backup. Quello che hai adesso e non è nel backup resta dov\'è.')))),
    h('button',{class:'btn fill big', onclick:()=>{
      for (const [id,it] of Object.entries(o.items||{})) if (it && it.name) put('items', id, it);
      for (const [id,r] of Object.entries(o.recipes||{})) if (r && r.name) put('recipes', id, r);
      if (o.plan && typeof o.plan==='object'){ S.plan = {...o.plan, planned:o.plan.planned||[], extra:o.plan.extra||[], checked:o.plan.checked||{}, week:o.plan.week||{}}; savePlan(); }
      if (Array.isArray(o.log)){ const have = new Set(S.log.map(e=>e.id)); const add = o.log.filter(e=>e && e.id && e.at && !have.has(e.id)).slice(0,500);
        if (add.length){ S.log = [...add, ...S.log].sort((a,b)=>a.at<b.at?1:-1); if (!db) local(); else add.forEach(e=>{ const {id, ...rest} = e; db.collection('log').doc(id).set(rest).catch(()=>{}); }); } }
      if (o.settings && typeof o.settings==='object'){ for (const k of BK_KEYS) if (k in o.settings) LSX.set(k, String(o.settings[k])); try { applyTheme(LSX.get('rd-theme')||'azzurro'); applyDark(LSX.get('rd-dark')||'auto'); applySeason(); } catch(e){} }
      LSX.set('rd-last-backup', new Date().toISOString()); closeSheet(); render(); toast('Backup ripristinato'); }},'Ripristina'),
  ]; }});
}
function dataSection(){
  return [ h('div',{class:'sec-h'}, h('b',{},'I tuoi dati')),
    h('div',{class:'group withico'},
      h('button',{class:'cell', onclick:backupV2}, h('span',{class:'ico', style:'--h:208'}, icon('download','sm')), h('span',{class:'grow'}, h('span',{class:'t'},'Scarica un backup completo'), h('span',{class:'s'}, lastBackupText())), icon('chev','chev')),
      h('input',{type:'file', accept:'.json,application/json', hidden:true, id:'bk-file', onchange:e=>{ const f=e.target.files&&e.target.files[0]; if (f) restoreV2(f); e.target.value=''; }}),
      h('button',{class:'cell', onclick:()=>document.getElementById('bk-file').click()}, h('span',{class:'ico', style:'--h:190'}, icon('upload','sm')), h('span',{class:'grow'}, h('span',{class:'t'},'Ripristina da un backup'), h('span',{class:'s'},'Scegli un file salvato in precedenza')), icon('chev','chev')),
      h('button',{class:'cell', onclick:exportItemsCSV}, h('span',{class:'ico', style:'--h:150'}, icon('box','sm')), h('span',{class:'grow'}, h('span',{class:'t'},'Esporta le scorte'), h('span',{class:'s'},'File CSV per Excel o Fogli Google')), icon('chev','chev')),
      h('button',{class:'cell', onclick:exportRecipesText}, h('span',{class:'ico', style:'--h:30'}, icon('doc','sm')), h('span',{class:'grow'}, h('span',{class:'t'},'Esporta tutte le ricette'), h('span',{class:'s'},'Un file di testo leggibile ovunque')), icon('chev','chev'))),
    h('div',{class:'sec-f'},'Il backup contiene ricette, scorte, menù, spesa, diario, colori e preferenze. Non contiene la password né la chiave segreta dell\'AI.') ];
}
function backupCard(){
  const n = Object.keys(S.items).length + Object.keys(S.recipes).length; if (n < 8) return null;
  const last = LSX.get('rd-last-backup'); const sn = LSX.get('rd-bk-snooze');
  if (last && Date.now()-new Date(last) < 30*864e5) return null; if (sn && Date.now()-new Date(sn) < 7*864e5) return null;
  return h('div',{class:'gdcard'}, h('span',{class:'gdc-ic'}, icon('download')),
    h('div',{class:'gdc-t'}, h('b',{},'Un backup ogni tanto'), h('span',{}, last ? lastBackupText()+'. Salva una copia dei tuoi dati.' : 'Non hai ancora una copia dei tuoi dati. Ci vuole un tocco.')),
    h('div',{class:'gdc-b'}, h('button',{class:'btn fill sm', onclick:backupV2},'Scarica ora'), h('button',{class:'btn plain sm', onclick:()=>{ LSX.set('rd-bk-snooze', new Date().toISOString()); render(); }},'Tra una settimana')));
}

/* ---------- v1.7: timer multipli con suoneria, cartelle ---------- */
ICONS.folder = '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>';
ICONS.bellring = '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0M3 9a9 9 0 0 1 3-5M21 9a9 9 0 0 0-3-5"/>';

/* ---- suoni ---- */
const SOUNDS = [['campanello','Campanello','Due note limpide'],['dolce','Dolce','Tre note che salgono'],['arpa','Arpa','Una scala veloce'],['gong','Gong','Suono profondo e lungo'],['sveglia','Sveglia','Bip bip bip'],['allarme','Allarme forte','Per cucine rumorose']];
const soundPref = () => { const v = LSX.get('rd-sound'); return SOUNDS.some(s=>s[0]===v) ? v : 'campanello'; };
const VOLS = [['basso','Basso',.35],['medio','Medio',.7],['alto','Alto',1]];
const volPref = () => { const v = LSX.get('rd-vol'); return VOLS.some(x=>x[0]===v) ? v : 'alto'; };
const volGain = () => (VOLS.find(x=>x[0]===volPref())||VOLS[2])[2];
const vibPref = () => LSX.get('rd-vib') !== '0';
function tone(freq, at, dur, type, vol){
  try {
    actx = actx || new (window.AudioContext||window.webkitAudioContext)(); if (actx.state==='suspended') actx.resume();
    const o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + at; const v = Math.max(.02, vol*volGain());
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0+.02); g.gain.exponentialRampToValueAtTime(.0001, t0+dur);
    o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0+dur+.05);
  } catch(e){}
}
function playSound(kind){
  if (kind==='dolce'){ tone(523,0,.5,'sine',.3); tone(659,.22,.5,'sine',.3); tone(784,.44,.8,'sine',.3); }
  else if (kind==='arpa'){ [392,494,587,784,988,1175].forEach((f,i)=>tone(f, i*.11, .55, 'triangle', .28)); }
  else if (kind==='gong'){ tone(110,0,2.4,'sine',.55); tone(220,0,2,'sine',.3); tone(331,.01,1.4,'triangle',.14); }
  else if (kind==='sveglia'){ for (let g=0;g<3;g++) for (let i=0;i<4;i++) tone(1760, g*.7+i*.11, .07, 'square', .16); }
  else if (kind==='allarme'){ for (let i=0;i<4;i++){ tone(i%2?988:740, i*.18, .16, 'square', .22); } }
  else { tone(1320,0,.9,'sine',.3); tone(880,.02,1.1,'sine',.3); tone(1320,.55,.9,'sine',.22); }
}
document.addEventListener('pointerdown', ()=>{ try { actx = actx || new (window.AudioContext||window.webkitAudioContext)(); if (actx.state==='suspended') actx.resume(); } catch(e){} }, {passive:true});

/* ---- timer: dati, salvataggio, suoneria ---- */
function saveTimers(){ LSX.set('rd-timers', TIMERS.length ? JSON.stringify(TIMERS.map(t=>({id:t.id,label:t.label,end:t.end,done:t.done,paused:t.paused,left:t.left,total:t.total||0,ringing:false}))) : null); }
(function restoreTimers(){
  try {
    const a = JSON.parse(LSX.get('rd-timers')||'[]'); if (!Array.isArray(a)) return;
    for (const t of a.slice(0,12)){ if (!t || !t.id) continue; const x = {id:String(t.id), label:String(t.label||'Timer').slice(0,60), end:+t.end||0, done:!!t.done, paused:!!t.paused, left:+t.left||0, total:+t.total||0};
      if (!x.done && !x.paused && x.end <= Date.now()){ x.done = true; x.ringing = true; x.ringStart = Date.now(); }
      TIMERS.push(x); }
  } catch(e){}
})();
let ringIv = null;
function ringNow(){
  const now = Date.now();
  for (const t of TIMERS) if (t.ringing && now - (t.ringStart||now) > 120000) t.ringing = false;
  if (!TIMERS.some(t=>t.ringing)){ ringSync(); return; }
  playSound(soundPref()); if (vibPref()) vibe([400,150,400,150,400]);
}
function ringSync(){
  const any = TIMERS.some(t=>t.ringing);
  if (any && !ringIv){ ringNow(); ringIv = setInterval(ringNow, 2400); }
  if (!any && ringIv){ clearInterval(ringIv); ringIv = null; }
  drawAlarm();
}
function drawAlarm(){
  let root = document.getElementById('alarmRoot');
  if (!root){ root = document.createElement('div'); root.id = 'alarmRoot'; document.body.append(root); }
  const rs = TIMERS.filter(t=>t.ringing);
  root.replaceChildren(...rs.map(t=>h('div',{class:'alarm', role:'alertdialog', 'aria-label':'Timer finito: '+t.label},
    h('span',{class:'al-ic'}, icon('bellring')),
    h('div',{class:'al-tx'}, h('b',{}, t.label), h('span',{}, 'Il tempo è scaduto')),
    h('button',{class:'btn', onclick:()=>{ t.done = false; t.ringing = false; t.end = Date.now()+5*60000; t.total = 300000; saveTimers(); ringSync(); drawTimerDock(); }}, '+5 min'),
    h('button',{class:'btn fill', onclick:()=>{ clearTimer(t); }}, 'Ferma'))));
}
function clearTimer(t){ const i = TIMERS.indexOf(t); if (i>=0) TIMERS.splice(i,1); cancelSched(t); saveTimers(); ringSync(); if (cookState) drawCook(); drawTimerDock(); if (S.sheet && S.sheet.kind==='timers') drawSheet(); if (S.view==='oggi') render(); }

/* ---- notifiche di sistema (anche a schermo spento, se il telefono lo permette) ---- */
async function schedNotif(t){
  try {
    if (!('TimestampTrigger' in window) || !window.Notification || Notification.permission!=='granted') return;
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (!reg) return;
    await reg.showNotification('Timer finito', {tag:'rd-timer-'+t.id, body:t.label, icon:'icons/icon-192.png', badge:'icons/icon-192.png', requireInteraction:true, vibrate:[400,150,400,150,400], showTrigger:new TimestampTrigger(t.end), data:{url:location.pathname}});
  } catch(e){}
}
async function cancelSched(t){
  try { const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (!reg) return; const ns = await reg.getNotifications({tag:'rd-timer-'+t.id, includeTriggered:true}); ns.forEach(n=>n.close()); } catch(e){}
}
async function notifyTimer(t){
  try {
    if (!window.Notification || Notification.permission!=='granted') return;
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    const opt = {body:t.label+' è pronto', tag:'rd-timer-'+t.id, icon:'icons/icon-192.png', badge:'icons/icon-192.png', renotify:true, requireInteraction:true, vibrate:[400,150,400,150,400], silent:false, data:{url:location.pathname}};
    if (reg) await reg.showNotification('Timer finito', opt); else new Notification('Timer finito', opt);
  } catch(e){}
}

/* ---- funzioni dei timer (sostituiscono quelle di base) ---- */
function addTimer(label, mins){
  const ms = Math.max(1000, Math.round(mins*60000)); const t = {id:uid(), label:String(label||'Timer').slice(0,60), end:Date.now()+ms, done:false, paused:false, left:0, total:ms};
  TIMERS.push(t);
  try { actx = actx || new (window.AudioContext||window.webkitAudioContext)(); if (actx.state==='suspended') actx.resume(); } catch(e){}
  try { if (window.Notification && Notification.permission==='default') Notification.requestPermission(); } catch(e){}
  saveTimers(); schedNotif(t); vibe(10);
  if (cookState) drawCook(); drawTimerDock(); if (S.view==='oggi' && !S.sheet) render();
  return t;
}
function timerDone(t){
  t.ringing = true; t.ringStart = Date.now(); saveTimers(); toast('Timer finito: '+t.label);
  if (document.hidden) notifyTimer(t);
  ringSync();
}
function timerChip(t){
  const redraw = () => { saveTimers(); if (cookState) drawCook(); drawTimerDock(); if (S.sheet && S.sheet.kind==='timers') drawSheet(); };
  return h('div',{class:'timer'+(t.done?' ring':'')+(t.paused?' paused':''), 'data-timer':t.id},
    icon('timer','sm'), h('span',{class:'tl'}, t.label), h('b',{}, t.done?'Fatto!':fmtLeft(timerLeft(t))),
    t.done ? null : h('button',{class:'tb', 'aria-label':(t.paused?'Riprendi ':'Pausa ')+t.label, onclick:()=>{ if (t.paused){ t.end = Date.now()+t.left; t.paused=false; schedNotif(t); } else { t.left = t.end-Date.now(); t.paused=true; cancelSched(t); } redraw(); }}, t.paused?'▶':'❚❚'),
    t.done ? null : h('button',{class:'tb', 'aria-label':'Un minuto in più a '+t.label, onclick:()=>{ if (t.paused) t.left += 60000; else { t.end += 60000; schedNotif(t); } t.total = (t.total||0)+60000; saveTimers(); updateTimers(); }}, '+1'),
    h('button',{class:'tb', 'aria-label':'Togli il timer '+t.label, onclick:()=>{ clearTimer(t); }}, '×'));
}
function drawTimerDock(){
  let dock = document.getElementById('timerDock');
  if (!dock){ dock = document.createElement('div'); dock.id = 'timerDock'; dock.className = 'tdock'; document.body.append(dock); }
  if (cookState || !TIMERS.length){ dock.replaceChildren(); dock.hidden = true; return; }
  dock.hidden = false; dock.replaceChildren(...TIMERS.map(timerChip), h('button',{class:'btn sm', onclick:()=>openTimers()}, icon('plus','sm'), 'Timer'));
}
function timerPicker(c, stepLabel){
  if (!c.pickT) return h('button',{class:'btn', onclick:()=>{ c.pickT = true; drawCook(); }}, icon('plus','sm'),'Timer');
  return h('div',{class:'tpick'}, h('span',{class:'s'},'Quanti minuti?'), [1,3,5,8,10,15,20,30,45,60].map(m=>h('button',{class:'chip', onclick:()=>{ c.pickT = false; addTimer(stepLabel+' · '+m+' min', m); }}, String(m))), h('button',{class:'chip', 'aria-label':'Chiudi', onclick:()=>{ c.pickT=false; drawCook(); }}, '×'));
}

/* ---- finestra "Timer" ---- */
const TIMER_PRESETS = [['Pasta',10],['Uova sode',8],['Riso',15],['Caffè',5],['Tè',4],['Pizza',12],['Forno',30],['Lievitazione',60]];
function updateTimers(){
  document.querySelectorAll('[data-timer]').forEach(el=>{ const t = TIMERS.find(x=>x.id===el.dataset.timer); if (!t) return; const b = el.querySelector('b'); if (b) b.textContent = t.done ? 'Fatto!' : fmtLeft(timerLeft(t));
    const pr = el.querySelector('.tprog i'); if (pr) pr.style.transform = 'scaleX('+(t.done ? 0 : Math.max(0, Math.min(1, timerLeft(t)/(t.total||1))))+')'; });
}
function timerBig(t){
  const redraw = () => { saveTimers(); if (cookState) drawCook(); drawTimerDock(); if (S.sheet && S.sheet.kind==='timers') drawSheet(); };
  const frac = t.done ? 0 : Math.max(0, Math.min(1, timerLeft(t)/(t.total||1)));
  return h('div',{class:'timer big'+(t.done?' ring':'')+(t.paused?' paused':''), 'data-timer':t.id},
    h('div',{class:'tb-top'}, h('span',{class:'tl'}, t.label), h('b',{}, t.done?'Fatto!':fmtLeft(timerLeft(t)))),
    h('div',{class:'tprog', 'aria-hidden':'true'}, h('i',{style:'transform:scaleX('+frac+')'})),
    h('div',{class:'tb-act'},
      t.done ? null : h('button',{class:'btn sm', 'aria-label':(t.paused?'Riprendi ':'Pausa ')+t.label, onclick:()=>{ if (t.paused){ t.end = Date.now()+t.left; t.paused=false; schedNotif(t); } else { t.left = t.end-Date.now(); t.paused=true; cancelSched(t); } redraw(); }}, t.paused?'Riprendi':'Pausa'),
      t.done ? null : h('button',{class:'btn sm', 'aria-label':'Un minuto in più a '+t.label, onclick:()=>{ if (t.paused) t.left += 60000; else { t.end += 60000; schedNotif(t); } t.total = (t.total||0)+60000; saveTimers(); updateTimers(); }}, '+1 min'),
      h('button',{class:'btn sm plain red', 'aria-label':'Togli il timer '+t.label, onclick:()=>{ clearTimer(t); }}, 'Togli')));
}
function openTimers(){
  const st = {label:'', min:10, sec:0};
  openSheet({live:false, kind:'timers', title:'Timer', build(){
    const readForm = () => { const l = document.getElementById('tm-label'), m = document.getElementById('tm-min'), s = document.getElementById('tm-sec'); if (l) st.label = l.value; if (m) st.min = Math.max(0, Math.min(999, Math.floor(+m.value||0))); if (s) st.sec = Math.max(0, Math.min(59, Math.floor(+s.value||0))); };
    const go = (name, mins) => { addTimer(name, mins); vibe(8); drawSheet(); toast('Timer avviato: '+name); };
    const start = () => { readForm(); const total = st.min + st.sec/60; if (total <= 0){ toast('Scegli quanto deve durare'); return; }
      const name = st.label.trim() || ((st.min?st.min+' min':'')+(st.sec?(st.min?' ':'')+st.sec+' s':'')); st.label = ''; go(name, total); };
    const cur = soundPref();
    return [ navbar('Timer', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Timer'), h('div',{class:'rmeta'}, h('span',{}, 'Quanti ne vuoi insieme, ognuno col suo nome'))),
      TIMERS.length ? [ h('div',{class:'sec-h'}, h('span',{}, 'In corso'), h('span',{}, String(TIMERS.length))), h('div',{class:'tlist'}, TIMERS.map(timerBig)) ] : null,
      h('div',{class:'sec-h'}, h('span',{}, 'Avvio rapido')),
      h('div',{class:'tpresets'}, TIMER_PRESETS.map(([n,m])=>h('button',{class:'tpre', type:'button', onclick:()=>go(n, m)}, h('span',{class:'tpn'}, n), h('span',{class:'tpm'}, m+' min')))),
      h('div',{class:'sec-h'}, h('span',{}, 'Timer su misura')),
      h('div',{class:'group'},
        h('div',{class:'frow stackf'}, h('label',{for:'tm-label'},'Nome del timer'), h('input',{type:'text', id:'tm-label', maxlength:40, placeholder:'Es. Torta in forno', value:st.label, oninput:e=>{ st.label = e.target.value; }})),
        h('div',{class:'cell tdur'}, h('div',{class:'frow stackf'}, h('label',{for:'tm-min'},'Minuti'), h('input',{type:'number', inputmode:'numeric', min:0, max:999, id:'tm-min', value:String(st.min)})),
          h('div',{class:'frow stackf'}, h('label',{for:'tm-sec'},'Secondi'), h('input',{type:'number', inputmode:'numeric', min:0, max:59, id:'tm-sec', value:String(st.sec)}))),
        h('div',{class:'cell chiprow scroll'}, [1,3,5,10,15,20,30,45,60,90].map(m=>h('button',{type:'button', class:'chip', 'aria-pressed':String(st.min===m && !st.sec), onclick:()=>{ readForm(); st.min = m; st.sec = 0; drawSheet(); }}, m+' min')))),
      h('button',{class:'btn fill big', onclick:start}, icon('timer','sm'), 'Avvia timer'),
      h('div',{class:'sec-h'}, h('span',{}, 'Suoneria')),
      h('div',{class:'group', role:'radiogroup', 'aria-label':'Suoneria'}, SOUNDS.map(([k,l,d])=>h('div',{class:'cell'},
        h('button',{class:'grow sndrow', role:'radio', 'aria-checked':String(cur===k), onclick:()=>{ LSX.set('rd-sound', k); playSound(k); drawSheet(); }}, h('span',{class:'snd-dot'}), h('span',{class:'sndtx'}, h('span',{class:'t'}, l), h('span',{class:'s'}, d))),
        h('button',{class:'btn sm', 'aria-label':'Ascolta '+l, onclick:()=>playSound(k)}, 'Ascolta')))),
      h('div',{class:'group'},
        h('div',{class:'cell'}, h('span',{class:'grow t'}, 'Volume'), h('div',{class:'seg mini', role:'group', 'aria-label':'Volume'}, VOLS.map(([k,l])=>h('button',{'aria-pressed':String(volPref()===k), onclick:()=>{ LSX.set('rd-vol', k); playSound(soundPref()); drawSheet(); }}, l)))),
        h('label',{class:'cell', style:'cursor:pointer'}, h('input',{type:'checkbox', class:'check', checked:vibPref(), onchange:e=>{ LSX.set('rd-vib', e.target.checked?null:'0'); if (e.target.checked) vibe(200); }}), h('span',{class:'grow'}, h('span',{class:'t'}, 'Vibrazione'), h('span',{class:'s'}, 'Insieme al suono, se il telefono la permette')))),
      h('p',{class:'sec-f'}, 'Alla fine il telefono suona e vibra finché non premi Ferma. Se blocchi lo schermo o passi a un\'altra app, l\'avviso arriva come notifica con suono: dipende dalle impostazioni del telefono (controlla che le notifiche del Ricettario siano attive e il volume alzato).') ];
  }});
}
function timerCard(){
  const n = TIMERS.filter(t=>!t.done).length;
  const next = TIMERS.filter(t=>!t.done && !t.paused).sort((a,b)=>timerLeft(a)-timerLeft(b))[0];
  return h('button',{class:'ai', onclick:()=>openTimers()}, h('span',{class:'badge'}, icon('timer')),
    h('span',{style:'display:grid;gap:2px;min-width:0'}, h('span',{class:'t'}, 'Timer'), h('span',{class:'s'}, n ? n+(n===1?' in corso':' in corso')+(next?' · il prossimo: '+next.label+' tra '+fmtLeft(timerLeft(next)):'') : 'Più timer insieme, con nome e suoneria')), icon('chev','chev'));
}
document.addEventListener('visibilitychange', ()=>{ if (!document.hidden){ updateTimers(); ringSync(); } });
setTimeout(()=>{ if (TIMERS.length){ drawTimerDock(); ringSync(); } }, 1500);

/* ---- cartelle ---- */
const FOLDER_SUGG = ['Dolci','Antipasti','Primi','Secondi','Contorni','Veloci','Feste','Natale','Light','Da provare'];
const FOLDER_HUES = [208,150,32,340,270,12,185,95];
const fmetaLocal = () => { try { const o = JSON.parse(LSX.get('rd-folders')||'{}'); return {list:Array.isArray(o.list)?o.list:[], hue:o.hue&&typeof o.hue==='object'?o.hue:{}}; } catch(e){ return {list:[],hue:{}}; } };
const fmeta = () => { const a = (S.plan && S.plan.folders) || {}; const l = fmetaLocal();
  return {list:[...new Set([...(Array.isArray(a.list)?a.list:[]), ...l.list])], hue:{...l.hue, ...(a.hue&&typeof a.hue==='object'?a.hue:{})}}; };
const fsave = m => { S.plan.folders = {list:m.list, hue:m.hue}; savePlan(); LSX.set('rd-folders', null); };
/* le cartelle vuote e i colori viaggiano con il resto dei dati: anche in famiglia */
setTimeout(()=>{ try { const l = fmetaLocal(); if (S.mode!=='loading' && (l.list.length || Object.keys(l.hue).length)) fsave(fmeta()); } catch(e){} }, 3000);
const folderNames = () => [...new Set([...allCollections(), ...fmeta().list])].sort((a,b)=>a.localeCompare(b,'it'));
const folderHue = n => { const m = fmeta(); if (m.hue[n]!=null) return m.hue[n]; if (HUE[n]!=null) return HUE[n]; let x = 0; for (const c of n) x = (x*31+c.charCodeAt(0))%360; return x; };
const folderCount = n => Object.values(S.recipes).filter(r=>(r.cols||[]).includes(n)).length;
const cap1 = v => { v = String(v||'').trim().slice(0,30); return v.charAt(0).toUpperCase()+v.slice(1); };
function setRecipeFolder(id, name, on){ const r = S.recipes[id]; if (!r) return; const c = clone(r); const cur = c.cols||[]; c.cols = on ? [...new Set([...cur, name])] : cur.filter(x=>x!==name); put('recipes', id, c); }

function folderStrip(){
  const all = Object.values(S.recipes); const cats = RCATS.filter(c=>all.some(r=>r.category===c));
  const items = [ {k:'', label:'Tutte', n:all.length, h:210, on:!S.f.cat && !S.f.col},
    ...cats.map(c=>({k:'cat:'+c, label:c, n:all.filter(r=>r.category===c).length, h:HUE[c]??210, on:S.f.cat===c})),
    ...folderNames().map(c=>({k:'col:'+c, label:c, n:folderCount(c), h:folderHue(c), on:S.f.col===c, custom:true})) ];
  const pick = it => { if (!it.k){ S.f.cat=''; S.f.col=''; } else if (it.k.startsWith('cat:')){ const c = it.k.slice(4); S.f.cat = S.f.cat===c?'':c; S.f.col=''; } else { const c = it.k.slice(4); S.f.col = S.f.col===c?'':c; S.f.cat=''; } render(); };
  return h('section',{class:'fwrap', 'aria-label':'Cartelle'},
    h('div',{class:'sec-h'}, h('span',{}, 'Cartelle'), h('button',{class:'lnk', onclick:()=>openFolders()}, 'Gestisci')),
    h('div',{class:'fstrip', role:'group', 'aria-label':'Filtra per cartella'},
      items.map(it=>h('button',{class:'fcard'+(it.custom?' custom':''), 'aria-pressed':String(it.on), style:'--h:'+it.h, onclick:()=>pick(it)},
        h('span',{class:'fic'}, icon('folder','sm')), h('span',{class:'fn'}, it.label), h('span',{class:'fc'}, it.n+(it.n===1?' ricetta':' ricette')))),
      h('button',{class:'fcard fnew', onclick:()=>openFolders(true)}, h('span',{class:'fic'}, icon('plus','sm')), h('span',{class:'fn'}, 'Nuova cartella'), h('span',{class:'fc'}, 'Dolci, Feste…'))));
}
function collectionChips(){ return folderStrip(); }

function openFolderRecipes(name){
  openSheet({live:true, kind:'folderrec', title:name, build(){
    const rs = Object.entries(S.recipes).map(([id,r])=>({id,...r})).sort((a,b)=>a.name.localeCompare(b.name,'it'));
    return [ navbar(name, lnk('Indietro', ()=>openFolders())),
      h('div',{class:'sh-title'}, h('h2',{}, name), h('div',{class:'rmeta'}, h('span',{}, 'Spunta le ricette da mettere in questa cartella'))),
      rs.length ? h('div',{class:'group'}, rs.map(r=>h('label',{class:'cell', style:'cursor:pointer'}, h('input',{type:'checkbox', class:'check', checked:(r.cols||[]).includes(name), onchange:e=>{ setRecipeFolder(r.id, name, e.target.checked); vibe(6); }}), h('span',{class:'grow'}, h('span',{class:'t'}, r.name), h('span',{class:'s'}, r.category||'Altro'))))) : h('p',{class:'sec-f'}, 'Non hai ancora ricette.') ];
  }});
}
function openFolders(focusNew){
  const st = {edit:null, hue:FOLDER_HUES[0]};
  openSheet({live:true, kind:'folders', title:'Cartelle', build(){
    const names = folderNames(); const exist = new Set(names.map(n=>n.toLowerCase()));
    const create = n => { n = cap1(n); if (!n) return; if (exist.has(n.toLowerCase())){ toast('Esiste già una cartella "'+n+'"'); return; }
      const m = fmeta(); m.list = [...new Set([...m.list, n])]; m.hue[n] = st.hue; fsave(m); const el = document.getElementById('f-new'); if (el) el.value=''; vibe(8); toast('Cartella creata: '+n); render(); drawSheet(); };
    const rename = (old, nu) => { nu = cap1(nu); if (!nu || nu===old){ st.edit = null; drawSheet(); return; } if (exist.has(nu.toLowerCase()) && nu.toLowerCase()!==old.toLowerCase()){ toast('Esiste già una cartella "'+nu+'"'); return; }
      for (const [id,r] of Object.entries(S.recipes)) if ((r.cols||[]).includes(old)){ const c = clone(r); c.cols = [...new Set(c.cols.map(x=>x===old?nu:x))]; put('recipes', id, c); }
      const m = fmeta(); m.list = [...new Set(m.list.map(x=>x===old?nu:x))]; if (m.hue[old]!=null){ m.hue[nu] = m.hue[old]; delete m.hue[old]; } fsave(m); if (S.f.col===old) S.f.col = nu; st.edit = null; render(); drawSheet(); };
    const remove = n => askConfirm('Eliminare la cartella "'+n+'"?', 'Le ricette non vengono eliminate: escono solo da questa cartella.', 'Elimina cartella', ()=>{
      for (const [id,r] of Object.entries(S.recipes)) if ((r.cols||[]).includes(n)) setRecipeFolder(id, n, false);
      const m = fmeta(); m.list = m.list.filter(x=>x!==n); delete m.hue[n]; fsave(m); if (S.f.col===n) S.f.col = ''; toast('Cartella eliminata'); render(); openFolders(); }, true);
    const row = n => st.edit===n
      ? h('div',{class:'cell'}, h('input',{type:'text', id:'f-ren', value:n, maxlength:30, 'aria-label':'Nuovo nome di '+n, style:'flex:1;min-width:0', onkeydown:e=>{ if (e.key==='Enter') rename(n, e.target.value); }}),
          h('button',{class:'btn sm fill', onclick:()=>rename(n, document.getElementById('f-ren').value)}, 'Salva'), h('button',{class:'btn sm', onclick:()=>{ st.edit=null; drawSheet(); }}, 'Annulla'))
      : h('div',{class:'cell frow2', style:'--h:'+folderHue(n)}, h('span',{class:'fic'}, icon('folder','sm')),
          h('button',{class:'grow fopen', onclick:()=>openFolderRecipes(n)}, h('span',{class:'t'}, n), h('span',{class:'s'}, folderCount(n)+(folderCount(n)===1?' ricetta':' ricette')+' · tocca per scegliere')),
          h('button',{class:'btn sm plain', 'aria-label':'Rinomina '+n, onclick:()=>{ st.edit=n; drawSheet(); setTimeout(()=>{ const e = document.getElementById('f-ren'); if (e){ e.focus(); e.select(); } }, 30); }}, icon('edit','sm')),
          h('button',{class:'btn sm plain red', 'aria-label':'Elimina '+n, onclick:()=>remove(n)}, icon('trash','sm')));
    const sugg = FOLDER_SUGG.filter(n=>!exist.has(n.toLowerCase()));
    return [ navbar('Cartelle', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Le tue cartelle'), h('div',{class:'rmeta'}, h('span',{}, 'Raggruppa le ricette come vuoi: Dolci, Feste, Veloci…'))),
      names.length ? h('div',{class:'group'}, names.map(row)) : h('p',{class:'sec-f'}, 'Non hai ancora cartelle personali. Creane una qui sotto, poi spunta le ricette da metterci.'),
      h('div',{class:'sec-h'}, h('span',{}, 'Nuova cartella')),
      h('div',{class:'group'},
        h('div',{class:'frow stackf'}, h('label',{for:'f-new'},'Nome'), h('input',{type:'text', id:'f-new', maxlength:30, placeholder:'Es. Dolci della nonna', onkeydown:e=>{ if (e.key==='Enter') create(e.target.value); }})),
        h('div',{class:'cell chiprow', role:'radiogroup', 'aria-label':'Colore della cartella'}, FOLDER_HUES.map(hu=>h('button',{type:'button', class:'hue', role:'radio', 'aria-checked':String(st.hue===hu), 'aria-label':'Colore '+hu, style:'--h:'+hu, onclick:()=>{ const el = document.getElementById('f-new'); const v = el?el.value:''; st.hue = hu; drawSheet(); const e2 = document.getElementById('f-new'); if (e2) e2.value = v; }}))),
        sugg.length ? h('div',{class:'cell chiprow'}, sugg.map(n=>h('button',{type:'button', class:'chip', onclick:()=>create(n)}, '+ '+n))) : null),
      h('button',{class:'btn fill big', onclick:()=>create((document.getElementById('f-new')||{}).value)}, icon('plus','sm'), 'Crea cartella') ];
  }});
  if (focusNew) setTimeout(()=>{ const e = document.getElementById('f-new'); if (e) e.focus(); }, 250);
}
function openCollections(id){
  openSheet({live:true, title:'Cartelle', build(){
    const r = S.recipes[id]; if (!r) return null; const mine = r.cols||[]; const all = [...new Set([...folderNames(), 'Da provare','Veloci','Feste'])].sort((a,b)=>a.localeCompare(b,'it'));
    const set = list => { const c = clone(r); c.cols = [...new Set(list)]; put('recipes', id, c); vibe(6); };
    const add = () => { const el = document.getElementById('col-new'); const v = el && cap1(el.value); if (!v) return; const m = fmeta(); m.list = [...new Set([...m.list, v])]; fsave(m); set([...mine, v]); el.value=''; };
    return [ navbar('Cartelle', lnk('Indietro', ()=>openDetail(id))),
      h('div',{class:'sh-title'}, h('h2',{}, r.name), h('div',{class:'rmeta'}, h('span',{},'Mettila in una o più cartelle: le ritrovi in Ricette'))),
      h('div',{class:'group'}, all.map(cn=>h('label',{class:'cell', style:'cursor:pointer'}, h('input',{type:'checkbox', class:'check', checked:mine.includes(cn), onchange:e=>set(e.target.checked?[...mine, cn]:mine.filter(x=>x!==cn))}), h('span',{class:'grow t'}, cn))),
        h('div',{class:'cell'}, h('span',{style:'color:var(--accent);display:grid'}, icon('plus')),
          h('input',{type:'text', id:'col-new', placeholder:'Nuova cartella (es. Natale)', 'aria-label':'Nuova cartella', style:'flex:1;border:0;background:transparent;outline:0;padding:6px 0;min-width:0', onkeydown:e=>{ if (e.key==='Enter') add(); }}),
          h('button',{class:'btn sm', onclick:add},'Crea'))) ];
  }});
}

/* ---------- v1.8 Scorte: menu "+" e Foglio per il controllo dispensa ---------- */
const SHEET_COLS = ['Prodotto','Marca','Codice a barre','Quantità per confezione','Unità','Confezioni','Dove','Scadenza','Scorta minima'];
const SHEET_EXAMPLES = [['Esempio: Farina 00','Marca a piacere','8001234567890','1000','g','2','Dispensa','31/12/2027','1000'],['Esempio: Latte','','','1000','ml','1','Frigo','15/12/2026','']];
async function readTextSmart(file){
  const buf = await file.arrayBuffer();
  try { return new TextDecoder('utf-8', {fatal:true}).decode(buf); } catch(e){}
  try { return new TextDecoder('windows-1252').decode(buf); } catch(e){ return new TextDecoder().decode(buf); }
}
async function prepPhoto(file, max){
  max = max || 1600; let src = null, w = 0, h2 = 0;
  try { if (window.createImageBitmap){ src = await createImageBitmap(file, {imageOrientation:'from-image'}); w = src.width; h2 = src.height; } } catch(e){ src = null; }
  if (!src){ try { const li = await loadImg(file); src = li.im; w = src.naturalWidth; h2 = src.naturalHeight; setTimeout(()=>URL.revokeObjectURL(li.url), 5000); } catch(e){ throw new Error('foto'); } }
  const k = Math.min(1, max/Math.max(w, h2)); const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w*k)); c.height = Math.max(1, Math.round(h2*k));
  c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); if (src.close) try { src.close(); } catch(e){}
  const blob = await new Promise(res=>c.toBlob(b=>res(b), 'image/jpeg', .86)); if (!blob) throw new Error('foto'); return blob;
}
function parseCSV(text){
  text = String(text||'').replace(/^﻿/, '');
  const first = text.split(/\r?\n/).find(l=>l.trim()) || '';
  const cnt = c => (first.match(new RegExp(c==='\t'?'\\t':'\\'+c,'g'))||[]).length;
  const sep = cnt(';')>=cnt(',') && cnt(';')>=cnt('\t') ? ';' : (cnt('\t')>cnt(',') ? '\t' : ',');
  const rows = []; let row = [], cur = '', q = false;
  for (let i=0;i<text.length;i++){
    const c = text[i];
    if (q){ if (c==='"'){ if (text[i+1]==='"'){ cur+='"'; i++; } else q=false; } else cur+=c; }
    else if (c==='"') q = true;
    else if (c===sep){ row.push(cur); cur=''; }
    else if (c==='\n' || c==='\r'){ if (c==='\r' && text[i+1]==='\n') i++; row.push(cur); cur=''; if (row.some(x=>x.trim())) rows.push(row); row=[]; }
    else cur+=c;
  }
  row.push(cur); if (row.some(x=>x.trim())) rows.push(row);
  return rows;
}
function parseDateIT(s){
  s = String(s||'').trim(); if (!s) return '';
  if (/^\d{5}(\.\d+)?$/.test(s) && +s>20000 && +s<90000){ const d = new Date(Math.round((+s-25569)*86400000)); return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0'); }
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); let d, mo, y;
  if (m){ y=+m[1]; mo=+m[2]; d=+m[3]; }
  else { m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/); if (!m) return ''; d=+m[1]; mo=+m[2]; y=+m[3]; if (y<100) y+=2000; }
  if (mo<1||mo>12||d<1||d>31) return '';
  return y+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0');
}
function sheetRowsFromTable(rows){
  if (!rows.length) return [];
  const key = s => norm(s).replace(/[^a-z]/g,'');
  let hi = rows.slice(0,12).findIndex(r=>r.some(c=>/^(prodotto|nome|ingrediente)/.test(key(c))));
  if (hi < 0) return null;
  rows = rows.slice(hi);
  const head = rows[0].map(key);
  const col = (...names) => head.findIndex(h=>names.some(n=>h.startsWith(n)));
  const ix = {name:col('prodotto','nome','ingrediente'), brand:col('marca'), code:col('codice','barcode','ean'), qty:col('quantitaperconf','quantit','contenuto','grammatura','peso'), unit:col('unit','um'), packs:col('confezioni','conf','pezzi','numero'), place:col('dove','luogo','posto'), exp:col('scadenza'), min:col('scortaminima','minimo','min')};
  if (ix.name<0) return null;
  const idx = itemIndex(); const out = [];
  for (const r of rows.slice(1)){
    const g = k => ix[k]>=0 ? String(r[ix[k]]||'').trim() : '';
    const name = g('name'); if (!name || /^esempio/i.test(name)) continue;
    let unit = norm(g('unit')).replace(/[^a-z]/g,''); const mult = {kg:1000, l:1000, lt:1000, litro:1000, litri:1000, grammi:1, g:1, gr:1, ml:1, pz:1, pezzi:1, pezzo:1}; 
    let qty = num(g('qty').replace(',','.')); const umap = {kg:'g', g:'g', gr:'g', grammi:'g', l:'ml', lt:'ml', litro:'ml', litri:'ml', ml:'ml', pz:'pz', pezzi:'pz', pezzo:'pz'};
    const u2 = umap[unit] || 'pz'; if (unit && mult[unit]) qty = qty*mult[unit]; unit = u2;
    const code = codeKey(g('code')) ? g('code').replace(/\D/g,'') : '';
    const placeRaw = g('place'); const place = placesList().find(p=>norm(p)===norm(placeRaw)) || 'Dispensa';
    let packs = Math.round(num(g('packs').replace(',','.'))); if (!packs && (qty>0 || g('packs')==='')) packs = 1; 
    const byCode = code ? byBarcode(code) : null; const m = byCode || findItem(name, idx); const okM = m && !m.leftover && m.unit===unit ? m : (byCode||null);
    if (!qty) qty = unit==='pz' ? 1 : (okM ? num(okM.packSize) : 0) || '';
    out.push({on:true, name:name.slice(0,60), brand:g('brand').slice(0,40), code, qty, unit:okM?okM.unit:unit, packs, place:okM&&!placeRaw?okM.place||'Dispensa':place, exp:parseDateIT(g('exp')), min:num(g('min').replace(',','.'))||'', match:okM?okM.id:null});
  }
  return out;
}
async function inflateRaw(u8){
  const ds = new DecompressionStream('deflate-raw'); const w = ds.writable.getWriter(); w.write(u8); w.close();
  return new Uint8Array(await new Response(ds.readable).arrayBuffer());
}
async function readXLSX(file){
  const buf = new Uint8Array(await file.arrayBuffer()); const dv = new DataView(buf.buffer);
  let e = buf.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('zip');
  const n = dv.getUint16(e+10, true); let p = dv.getUint32(e+16, true); const files = {};
  for (let i=0;i<n;i++){
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p+10, true), csz = dv.getUint32(p+20, true), nl = dv.getUint16(p+28, true), xl = dv.getUint16(p+30, true), cl = dv.getUint16(p+32, true), off = dv.getUint32(p+42, true);
    const name = new TextDecoder().decode(buf.subarray(p+46, p+46+nl)); files[name] = {method, csz, off}; p += 46 + nl + xl + cl;
  }
  const get = async name => { const f = files[name]; if (!f) return null; const lh = f.off; const start = lh + 30 + dv.getUint16(lh+26, true) + dv.getUint16(lh+28, true); const raw = buf.subarray(start, start+f.csz);
    return new TextDecoder().decode(f.method===0 ? raw : await inflateRaw(raw)); };
  const sheets = Object.keys(files).filter(k=>/^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort((a,b)=>parseInt(a.match(/\d+/g).pop())-parseInt(b.match(/\d+/g).pop()));
  if (!sheets.length) throw new Error('sheet');
  const parse = x => new DOMParser().parseFromString(x, 'application/xml');
  const sstXml = await get('xl/sharedStrings.xml'); const sst = [];
  if (sstXml) parse(sstXml).querySelectorAll('si').forEach(si=>{ sst.push([...si.querySelectorAll('t')].map(t=>t.textContent).join('')); });
  const doc = parse(await get(sheets[0])); const rows = [];
  const colIx = ref => { let c = 0; for (const ch of ref.replace(/\d+/g,'')) c = c*26 + ch.charCodeAt(0) - 64; return c - 1; };
  doc.querySelectorAll('sheetData row').forEach(r=>{ const row = [];
    r.querySelectorAll('c').forEach(c=>{ const ix = colIx(c.getAttribute('r')||'A1'); const t = c.getAttribute('t'); let v = '';
      if (t==='inlineStr') v = [...c.querySelectorAll('t')].map(x=>x.textContent).join('');
      else { const ve = c.querySelector('v'); v = ve ? ve.textContent : ''; if (t==='s') v = sst[+v] || ''; }
      row[ix] = v; });
    for (let i=0;i<row.length;i++) if (row[i]===undefined) row[i] = '';
    if (row.some(x=>String(x).trim())) rows.push(row); });
  return rows;
}
async function askSheet(files){
  const prompt = 'Le foto mostrano un "foglio per il controllo della dispensa" compilato a mano o stampato da un\'app italiana: una tabella con colonne Prodotto, Marca, Codice a barre, Quantità per confezione, Unità, Confezioni, Dove, Scadenza (gg/mm/aaaa), Scorta minima.\n' +
    'Leggi ogni riga compilata e rispondi SOLO con JSON: {"items":[{"name":"","brand":"","code":"solo cifre del codice a barre o stringa vuota","qty":numero (contenuto di UNA confezione, in g/ml/pz; converti kg e l),"unit":"g"|"ml"|"pz","packs":numero di confezioni (minimo 1),"place":"Dispensa"|"Frigo"|"Freezer","expiry":"AAAA-MM-GG o stringa vuota","min":numero o 0}]}.\n' +
    'Salta le righe vuote e quelle che iniziano con "Esempio". Non inventare quello che non leggi.';
  const imgs = []; for (const f of files.slice(0, Math.max(1, sampleMaxImages||1))) imgs.push(await prepPhoto(f, 2000));
  return await sample.json(prompt, {images:imgs, modelTier:'default'});
}
function sheetPrintHTML(rows){
  const n = rows || 22;
  const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const w = [4,20,12,16,9,6,8,9,11,7];
  const head = ['N.','Prodotto','Marca','Codice a barre','Quantità per conf.','Unità','Conf.','Dove','Scadenza','Min.'];
  const ex = '<tr class="ex"><td class="n">es.</td><td>Farina 00</td><td>Molino</td><td>8001234567890</td><td>1000</td><td>g</td><td>2</td><td>Dispensa</td><td>31/12/2027</td><td>1000</td></tr>';
  const body = ex + Array.from({length:n}, (_,i)=>'<tr><td class="n">'+(i+1)+'</td>'+head.slice(1).map(()=>'<td></td>').join('')+'</tr>').join('');
  return '<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Foglio controllo dispensa</title><style>' +
    '@page{size:A4 landscape;margin:10mm}*{box-sizing:border-box}body{font:12px/1.4 -apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#111;margin:0}' +
    'h1{font-size:20px;margin:0 0 2px}p{margin:0 0 6px;color:#333}.meta{display:flex;gap:24px;margin:6px 0 8px}.meta span{border-bottom:1px solid #111;min-width:200px;display:inline-block}' +
    'table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{border:1px solid #444;padding:0 5px;height:8.4mm;vertical-align:middle;overflow:hidden}th{background:#eee;font-size:10.5px;text-align:left;height:auto;padding:4px 5px}' +
    'td.n{text-align:center;color:#777;font-size:.75rem;background:#f6f6f6}tbody tr:nth-child(even) td:not(.n){background:#fafafa}tr.ex td{color:#888;font-style:italic;background:#fff!important}th{border-bottom:2px solid #111}.tips{font-size:10.5px;color:#444;margin-top:6px}</style></head><body>' +
    '<h1>Foglio per il controllo della dispensa</h1><p>Scrivi un prodotto per riga, in stampatello. Il codice a barre è il numero sotto le righe nere sulla confezione (facoltativo, ma permette di riconoscere il prodotto alla scansione). Quantità per confezione: il contenuto di UNA confezione (es. 500 g, 1 l, 6 pz).</p>' +
    '<div class="meta"><div>Data: <span></span></div><div>Compilato da: <span></span></div></div>' +
    '<table><colgroup>'+w.map(x=>'<col style="width:'+x+'%">').join('')+'</colgroup><thead><tr>'+head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>' +
    '<div class="tips">Unità: g, kg, ml, l oppure pz · Dove: Dispensa, Frigo o Freezer · Scadenza: gg/mm/aaaa · Poi apri Ricettario e Dispensa → Scorte → + → Foglio per controllo dispensa → Carica il foglio (anche con una foto).</div>' +
    '</body></html>';
}
function anchorDownload(href, name){
  const a = document.createElement('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; if (name) a.download = name;
  a.style.display = 'none'; document.body.append(a); a.click(); setTimeout(()=>a.remove(), 500);
}
function printSheet(){ anchorDownload('foglio-dispensa.pdf', 'foglio-dispensa.pdf'); toast('Foglio PDF pronto: stampalo (A4 per il lungo) o compilalo al computer'); }
function downloadSheetCSV(){
  const rows = [SHEET_COLS, ...SHEET_EXAMPLES];
  const data = '\uFEFF'+rows.map(r=>r.map(csvCell).join(';')).join('\r\n');
  try { const url = URL.createObjectURL(new Blob([data], {type:'text/csv;charset=utf-8'})); anchorDownload(url, 'foglio-controllo-dispensa.csv'); setTimeout(()=>URL.revokeObjectURL(url), 20000); toast('Foglio scaricato: aprilo con Excel o Fogli, compilalo e poi caricalo qui'); }
  catch(e){ saveFile('foglio-controllo-dispensa.csv', data, 'Foglio scaricato'); }
}
function openSheetImport(initial, onDone){
  const st = {phase:initial&&initial.length?'ready':'pick', rows:initial||[], err:'', fname:''};
  const fail = msg => { st.phase = 'error'; st.err = msg; drawSheet(); };
  const fromFiles = async files => {
    if (!files.length) return;
    const isImg = f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name||'');
    const isXl = f => /\.xlsx$/i.test(f.name||'') || /spreadsheetml/.test(f.type||'');
    const imgs = files.filter(isImg), xl = files.filter(isXl), txt = files.filter(f=>!isImg(f) && !isXl(f));
    if (!imgs.length && !xl.length && txt.length && /\.(xls|numbers|ods|pdf|docx?)$/i.test(txt[0].name||'')) return fail('Questo tipo di file non lo leggo ancora. Salva il foglio come "CSV" o come "Excel (.xlsx)" oppure scattagli una foto.');
    st.phase = 'reading'; drawSheet();
    try {
      let rows = [];
      if (xl.length){ let t; try { t = await readXLSX(xl[0]); } catch(e){ return fail('Non riesco ad aprire questo file Excel. Salvalo di nuovo come .xlsx o come CSV e riprova.'); }
        const r = sheetRowsFromTable(t); if (r===null) return fail('Non trovo la colonna "Prodotto": usa il foglio che scarichi da qui, senza cambiare le intestazioni.'); rows = r; st.fname = xl[0].name; }
      else if (txt.length){ const t = await readTextSmart(txt[0]); const r = sheetRowsFromTable(parseCSV(t)); if (r===null) return fail('Non trovo la colonna "Prodotto": usa il foglio che scarichi da qui, senza cambiare le intestazioni.'); rows = r; st.fname = txt[0].name; }
      else if (imgs.length){
        const mock = window.__mockSheetAI;
        if (!mock && !canAsk()){ let small; try { small = await prepPhoto(imgs[0], 1600); } catch(e){ return fail('Non riesco ad aprire questa foto (il formato potrebbe essere HEIC). Scattala di nuovo con la fotocamera del telefono o salvala come JPG.'); } const url = URL.createObjectURL(small); openSheetTable(url); toast('AI spenta: trascrivi guardando la foto'); return; }
        if (!mock && !sampleImages) return fail('L\'AI collegata non riesce a leggere le foto. Compila la tabella nell\'app o carica il file digitale.');
        const max = mock ? 3 : Math.max(1, sampleMaxImages||1);
        const r = await (mock || askSheet)(imgs.slice(0, max)); const list = Array.isArray(r&&r.items) ? r.items : [];
        rows = sheetRowsFromTable([SHEET_COLS, ...list.filter(x=>x&&String(x.name||'').trim()).slice(0,150).map(x=>[x.name,x.brand||'',x.code||'',x.qty||'',x.unit||'',x.packs||1,x.place||'',x.expiry||'',x.min||''])]) || [];
        st.fname = imgs.length>max ? 'foto (lette '+max+' su '+imgs.length+')' : 'foto';
      }
      st.rows = rows; st.phase = rows.length ? 'ready' : 'empty';
    } catch(e){ return fail(e && e.message==='foto' ? 'Non riesco ad aprire questa foto (il formato potrebbe essere HEIC). Scattala di nuovo con la fotocamera del telefono o salvala come JPG.' : (typeof askErr==='function' ? askErr(e) : 'Non sono riuscito a leggere il file')); }
    drawSheet();
  };
  const addAll = () => {
    const rows = st.rows.filter(r=>r.on && r.name.trim()); if (!rows.length){ toast('Niente da aggiungere'); return; }
    for (const r of rows){ if (r.packs>0 && !(num(r.qty)>0)){ toast('Manca il contenuto di "'+r.name+'"'); return; } }
    let nNew = 0, nOld = 0;
    for (const r of rows){
      let id = r.match && S.items[r.match] ? r.match : null;
      if (!id && r.code){ const b = byBarcode(r.code); if (b) id = b.id; }
      if (!id){ const f = findItem(r.name, itemIndex()); if (f && f.unit===r.unit && !f.leftover) id = f.id; }
      const size = num(r.qty);
      if (id){ const c = clone(S.items[id]); let ch = false;
        if (r.code && !(c.barcodes||[]).some(b=>codeKey(b)===codeKey(r.code))){ c.barcodes = [...(c.barcodes||[]), r.code]; ch = true; }
        if (r.brand && !c.brand){ c.brand = r.brand; ch = true; }
        if (num(r.min)>0 && num(r.min)!==num(c.min)){ c.min = num(r.min); ch = true; }
        if (r.place && c.place!==r.place && !(c.lots||[]).length){ c.place = r.place; ch = true; }
        if (ch) put('items', id, c); nOld++; }
      else { id = uid(); put('items', id, {name:r.name.trim(), brand:r.brand||'', unit:r.unit, packSize:size||0, min:num(r.min)||0, place:r.place||'Dispensa', openDays:0, barcodes:r.code?[r.code]:[], img:'', lots:[]}); nNew++; }
      if (r.packs>0 && size>0) addPacks(id, r.packs, size, r.exp);
    }
    if (onDone) onDone(); closeSheet(); toast(rows.length+(rows.length===1?' prodotto messo':' prodotti messi')+' in dispensa'+(nNew?' · '+nNew+(nNew===1?' nuovo':' nuovi'):''));
  };
  openSheet({live:false, kind:'foglio-import', title:'Carica foglio', build(){
    const out = [ navbar('Carica il foglio', lnk('Annulla', closeSheet)), h('div',{class:'sh-title'}, h('h2',{},'Carica il foglio compilato')) ];
    const pick = (id, accept, extra, cb) => h('input',{type:'file', accept, ...extra, hidden:true, id, onchange:e=>{ const f=[...(e.target.files||[])]; e.target.value=''; cb(f); }});
    const bigBtn = (id, ic, t, sub, cls) => h('button',{class:'cell chooser '+(cls||''), onclick:()=>document.getElementById(id).click()}, h('span',{class:'fic'}, icon(ic)), h('span',{class:'grow'}, h('span',{class:'t'}, t), h('span',{class:'s'}, sub)), icon('chev','sm'));
    if (st.phase==='pick' || st.phase==='empty' || st.phase==='error'){
      out.push(h('p',{style:'margin:0;color:var(--ink2)'}, 'Scegli come caricare il foglio compilato. Prima di mettere tutto in dispensa ti faccio controllare l\'elenco.'));
      if (st.phase==='empty') out.push(h('div',{class:'note warn',style:'margin:0'}, h('span',{},'Non ho trovato righe compilate. Controlla che i prodotti siano scritti sotto la colonna "Prodotto".')));
      if (st.phase==='error') out.push(h('div',{class:'note warn',style:'margin:0'}, h('span',{}, st.err)));
      out.push(pick('fg-file', '.csv,.tsv,.txt,.xlsx,text/csv,text/plain,text/tab-separated-values,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/octet-stream', {}, fromFiles),
        pick('fg-cam', 'image/*', {capture:'environment'}, fromFiles), pick('fg-img', 'image/*', {multiple:true}, fromFiles),
        h('div',{class:'group'},
          bigBtn('fg-file','doc','File compilato','Excel (.xlsx) o CSV: lo scarichi da qui, lo riempi e lo carichi'),
          bigBtn('fg-cam','photo','Scatta una foto al foglio','Per il foglio stampato e scritto a mano'),
          bigBtn('fg-img','photo','Scegli una foto dalla galleria','Anche più foto, una per pagina')),
        !canAsk() ? h('div',{class:'note warn',style:'margin:0'}, h('span',{}, 'Per far leggere la foto all\'app serve l\'Assistente AI gratuito: su questo dispositivo è spento.'), h('button',{class:'btn sm', onclick:openAISettings}, 'Accendi l\'AI')) : null,
        !canAsk() ? h('p',{class:'sec-f'}, 'Le foto vengono lette dall\'Assistente AI gratuito, che su questo dispositivo è spento: accendilo in Statistiche → Assistente AI. Senza AI, se scegli una foto te la mostro sopra la tabella così la trascrivi a mano. Il file Excel o CSV funziona sempre.') : h('p',{class:'sec-f'}, 'Foto: scrivi in stampatello e inquadra tutto il foglio, con buona luce e senza ombre.'));
    }
    if (st.phase==='reading') out.push(h('div',{class:'status'}, h('span',{class:'spin'}), 'Preparo il file e lo leggo…'));
    if (st.phase==='ready'){
      const on = st.rows.filter(r=>r.on).length;
      out.push(h('div',{class:'rmeta'}, h('span',{}, st.rows.length+(st.rows.length===1?' prodotto':' prodotti')), st.fname?h('span',{},st.fname):null, h('span',{}, st.rows.filter(r=>r.code).length+' con codice a barre')));
      out.push(h('div',{class:'rcl'}, st.rows.map(r=>h('div',{class:'rcrow'+(r.on?'':' off')},
        h('div',{class:'rctop'}, h('input',{type:'checkbox', class:'check', checked:r.on, 'aria-label':'Includi '+r.name, onchange:e=>{ r.on=e.target.checked; drawSheet(); }}),
          h('input',{type:'text', class:'rcname', value:r.name, 'aria-label':'Nome', oninput:e=>{ r.name=e.target.value; r.match=null; }}),
          h('span',{class:'tag '+(r.match?'ok':'plain')}, r.match?'in dispensa':'nuovo')),
        h('div',{class:'rcgrid'},
          h('label',{class:'wide'}, h('span',{},'Codice a barre'), h('input',{type:'text', inputmode:'numeric', value:r.code, oninput:e=>{ r.code=e.target.value.replace(/\D/g,''); }})),
          h('label',{}, h('span',{},'Conf.'), h('input',{type:'number', min:'0', step:'1', inputmode:'numeric', value:String(r.packs), oninput:e=>{ r.packs=Math.max(0,Math.round(num(e.target.value))); }})),
          h('label',{}, h('span',{},'Contenuto'), h('input',{type:'number', min:'0', step:'any', inputmode:'decimal', value:String(r.qty), placeholder:'?', oninput:e=>{ r.qty=e.target.value; }})),
          h('label',{}, h('span',{},'Unità'), h('select',{onchange:e=>{ r.unit=e.target.value; r.match=null; }}, ['g','ml','pz'].map(u=>h('option',{value:u, selected:r.unit===u}, u)))),
          h('label',{}, h('span',{},'Dove'), h('select',{onchange:e=>{ r.place=e.target.value; }}, placesFor(r.place).map(p=>h('option',{value:p, selected:r.place===p}, p)))),
          h('label',{class:'wide'}, h('span',{},'Scadenza'), h('input',{type:'date', value:r.exp, oninput:e=>{ r.exp=e.target.value; }})))))));
      out.push(h('button',{class:'btn fill big', onclick:addAll}, icon('box','sm'), 'Metti in dispensa'+(on?' ('+on+')':'')));
    }
    return out;
  }});
}
function openSheetHub(){
  openSheet({live:false, kind:'foglio', title:'Foglio dispensa', build(){
    const step = (n, title, sub, ...btns) => h('div',{class:'group'}, h('div',{class:'cell'}, h('span',{class:'stepn'}, String(n)), h('span',{class:'grow'}, h('span',{class:'t'}, title), h('span',{class:'s'}, sub))), btns.length ? h('div',{class:'cell btnrow'}, ...btns) : null);
    return [ navbar('Foglio dispensa', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Foglio per il controllo dispensa'), h('div',{class:'rmeta'}, h('span',{}, 'Compila con calma, senza telefono in mano'))),
      h('p',{style:'margin:0;color:var(--ink2)'}, 'Un foglio con tutti i campi, anche il codice a barre: lo compili a casa, poi lo carichi e i prodotti compaiono in dispensa. Il codice a barre serve per riconoscerli subito alla prossima scansione.'),
      step(1, 'Prendi il foglio', 'Compilalo direttamente nell\'app in una tabella, oppure scarica il PDF di una pagina e stampalo, oppure scarica il file Excel e riempilo al computer.',
        h('button',{class:'btn fill', onclick:()=>openSheetTable()}, icon('edit','sm'), 'Compila qui nell\'app (tabella)'), h('button',{class:'btn', onclick:printSheet}, icon('doc','sm'), 'Stampa il foglio (PDF)'), h('button',{class:'btn', onclick:downloadSheetCSV}, icon('download','sm'), 'Scarica digitale (.csv)')),
      step(2, 'Compilalo', 'Un prodotto per riga. Servono solo il nome e la quantità: il resto (marca, codice, scadenza) è facoltativo.'),
      step(3, 'Caricalo', 'Scegli il file compilato, oppure fotografa il foglio stampato: controlli l’elenco e confermi.',
        h('button',{class:'btn fill', onclick:()=>openSheetImport()}, icon('plus','sm'), 'Carica il foglio')) ];
  }});
}
function openPantryChooser(){
  openSheet({live:false, kind:'chooser', title:'Aggiungi', build(){
    const row = (ic, t, s, fn) => h('button',{class:'cell chooser', onclick:fn}, h('span',{class:'fic'}, icon(ic)), h('span',{class:'grow'}, h('span',{class:'t'}, t), h('span',{class:'s'}, s)), icon('chev','sm'));
    return [ navbar('Aggiungi', lnk('Chiudi', closeSheet)), h('div',{class:'sh-title'}, h('h2',{},'Cosa vuoi aggiungere?')),
      h('div',{class:'group'},
        row('plus','Un prodotto','Scrivi nome, quantità e scadenza', ()=>openItemEditor()),
        row('scan','Scansiona un codice a barre','Lo riconosco e leggo anche la scadenza', ()=>openScan()),
        row('mic','A voce','Detta cosa hai comprato', ()=>openVoiceAdd()),
        row('photo','Dallo scontrino','Fotografa lo scontrino della spesa', ()=>openReceipt())),
      h('div',{class:'group'}, row('doc','Foglio per controllo dispensa','Stampa o scarica, compila con calma, poi caricalo', ()=>openSheetHub())) ];
  }});
}

/* ---------- tabella da compilare nell'app ---------- */
const FG_KEY = 'rd-foglio';
const fgBlank = () => ({name:'',brand:'',code:'',qty:'',unit:'g',packs:'1',place:'Dispensa',exp:'',min:''});
function fgLoad(){ try { const r = JSON.parse(LSX.get(FG_KEY)||'null'); if (Array.isArray(r) && r.length) return r.map(x=>({...fgBlank(), ...x})); } catch(e){} return Array.from({length:6}, fgBlank); }
function openFgViewer(url){
  const old = document.getElementById('fgViewer'); if (old) old.remove();
  const v = h('div',{id:'fgViewer', class:'fgviewer', role:'dialog', 'aria-label':'Foto del foglio'},
    h('div',{class:'fgv-bar'}, h('span',{}, 'Scorri la foto con il dito'), h('button',{class:'btn sm', onclick:()=>v.remove()}, 'Chiudi')),
    h('div',{class:'fgv-scroll'}, h('img',{src:url, alt:'Foto del foglio', class:'fgv-img', 'data-z':'2'})),
    h('div',{class:'fgv-zoom'}, h('button',{class:'btn sm', 'aria-label':'Rimpicciolisci', onclick:()=>zoom(-1)}, '−'), h('button',{class:'btn sm', 'aria-label':'Ingrandisci', onclick:()=>zoom(1)}, '+')));
  const zoom = d => { const im = v.querySelector('img'); const z = Math.max(1, Math.min(5, (+im.dataset.z||2) + d)); im.dataset.z = z; im.style.width = (z*100)+'%'; };
  document.body.append(v); zoom(0);
}
function openSheetTable(photoUrl){
  const rows = fgLoad();
  let view = LSX.get('rd-fg-view'); if (view!=='cards' && view!=='table') view = innerWidth < 700 ? 'cards' : 'table';
  const save = () => { try { LSX.set(FG_KEY, rows.some(r=>r.name||r.code||r.qty) ? JSON.stringify(rows) : null); } catch(e){} };
  const filled = () => rows.filter(r=>String(r.name).trim());
  const upd = () => { const c = document.getElementById('fg-cnt'); if (c) c.textContent = String(filled().length); };
  const UN = ['g','kg','ml','l','pz'];
  openSheet({live:false, kind:'foglio-tab', title:'Tabella dispensa', build(){
    const L = (r,i) => ({
      name:['Prodotto', {type:'text', placeholder:i===0?'Es. Farina 00':''}], brand:['Marca',{type:'text'}], code:['Codice a barre',{type:'text', inputmode:'numeric', placeholder:'13 cifre'}],
      qty:['Quantità per confezione',{type:'number', inputmode:'decimal', min:'0', step:'any'}], packs:['Confezioni',{type:'number', inputmode:'numeric', min:'0', step:'1'}],
      exp:['Scadenza',{type:'date'}], min:['Scorta minima',{type:'number', inputmode:'decimal', min:'0', step:'any'}] });
    const inp = (r,i,k) => { const [lab, a] = L(r,i)[k]; return h('input',{...a, 'aria-label':lab+' riga '+(i+1), value:r[k], oninput:e=>{ r[k]=e.target.value; save(); upd(); }}); };
    const sel = (r,i,k,opts,lab) => h('select',{'aria-label':lab+' riga '+(i+1), onchange:e=>{ r[k]=e.target.value; save(); }}, opts.map(o=>h('option',{value:o, selected:r[k]===o}, o)));
    const rm = i => ()=>{ rows.splice(i,1); if (!rows.length) rows.push(fgBlank()); save(); drawSheet(); };
    const table = h('div',{class:'tbl-wrap', role:'region', 'aria-label':'Tabella dei prodotti', tabindex:'0'},
      h('table',{class:'fgtab'}, h('thead',{}, h('tr',{}, ['N.','Prodotto','Marca','Codice a barre','Quantità per conf.','Unità','Conf.','Dove','Scadenza','Scorta min.',''].map(x=>h('th',{scope:'col'}, x)))),
        h('tbody',{}, rows.map((r,i)=>h('tr',{}, h('td',{class:'n'}, String(i+1)), h('td',{}, inp(r,i,'name')), h('td',{}, inp(r,i,'brand')), h('td',{}, inp(r,i,'code')), h('td',{}, inp(r,i,'qty')),
          h('td',{}, sel(r,i,'unit',UN,'Unità')), h('td',{}, inp(r,i,'packs')), h('td',{}, sel(r,i,'place',placesList(),'Dove')), h('td',{}, inp(r,i,'exp')), h('td',{}, inp(r,i,'min')),
          h('td',{}, h('button',{class:'del', 'aria-label':'Togli la riga '+(i+1), onclick:rm(i)}, icon('x'))))))));
    const fld = (lab, el, cls) => h('label',{class:'fgf '+(cls||'')}, h('span',{}, lab), el);
    const cards = h('div',{class:'fgcards'}, rows.map((r,i)=>h('div',{class:'fgcard'},
      h('div',{class:'fgc-h'}, h('b',{}, 'Prodotto '+(i+1)), h('button',{class:'del', 'aria-label':'Togli la riga '+(i+1), onclick:rm(i)}, icon('x'))),
      h('div',{class:'fgc-g'},
        fld('Prodotto', inp(r,i,'name'), 'w2'), fld('Marca', inp(r,i,'brand'), 'w2'), fld('Codice a barre', inp(r,i,'code'), 'w2'),
        fld('Quantità per confezione', inp(r,i,'qty')), fld('Unità', sel(r,i,'unit',UN,'Unità')),
        fld('Confezioni', inp(r,i,'packs')), fld('Dove', sel(r,i,'place',placesList(),'Dove')),
        fld('Scadenza', inp(r,i,'exp')), fld('Scorta minima', inp(r,i,'min'))))));
    return [ navbar('Tabella dispensa', lnk('Indietro', openSheetHub)),
      h('div',{class:'sh-title'}, h('h2',{}, 'Compila la tabella'), h('div',{class:'rmeta'}, h('span',{}, 'Si salva da sola: puoi chiudere e riprendere dopo'), h('span',{}, 'Righe compilate: ', h('b',{id:'fg-cnt'}, String(filled().length))))),
      photoUrl ? h('div',{class:'fgphoto'}, h('img',{src:photoUrl, alt:'Foto del foglio da trascrivere', onclick:()=>openFgViewer(photoUrl)}), h('button',{class:'btn', onclick:()=>openFgViewer(photoUrl)}, 'Apri la foto a schermo intero'), canAsk() ? null : h('div',{class:'note warn',style:'margin:0'}, h('span',{}, 'Per compilare da solo dalla foto serve l\'Assistente AI gratuito, che ora è spento.'), h('button',{class:'btn sm', onclick:openAISettings}, 'Accendi l\'AI')), h('p',{class:'sec-f'}, 'Oppure guarda la foto e scrivi i prodotti qui sotto, poi premi Controlla e metti in dispensa.')) : null,
      h('div',{class:'seg mini', role:'group', 'aria-label':'Come vedere le righe', style:'align-self:start'}, h('button',{'aria-pressed':String(view==='cards'), onclick:()=>{ LSX.set('rd-fg-view','cards'); view='cards'; drawSheet(); }}, 'Schede'), h('button',{'aria-pressed':String(view==='table'), onclick:()=>{ LSX.set('rd-fg-view','table'); view='table'; drawSheet(); }}, 'Tabella')),
      h('p',{style:'margin:0;color:var(--ink2)'}, view==='table' ? 'Un prodotto per riga. Scorri la tabella di lato per vedere tutti i campi. Servono solo Prodotto e Quantità; il resto è facoltativo.' : 'Una scheda per prodotto. Servono solo Prodotto e Quantità; il resto è facoltativo.'),
      view==='table' ? table : cards,
      h('div',{class:'actions'}, h('button',{class:'btn', onclick:()=>{ for (let k=0;k<(view==='cards'?3:5);k++) rows.push(fgBlank()); save(); drawSheet(); }}, icon('plus','sm'), view==='cards' ? 'Aggiungi 3 prodotti' : 'Aggiungi 5 righe'),
        h('button',{class:'btn plain red', onclick:()=>confirmBox('Svuotare la tabella?', 'Cancello tutto quello che hai scritto qui.', ()=>{ LSX.set(FG_KEY, null); openSheetTable(photoUrl); })}, 'Svuota')),
      h('button',{class:'btn fill big', onclick:()=>{
        const list = filled(); if (!list.length){ toast('Scrivi almeno un prodotto'); return; }
        const t = [SHEET_COLS, ...list.map(r=>[r.name,r.brand,r.code,r.qty,r.unit,r.packs,r.place,r.exp,r.min])];
        const parsed = sheetRowsFromTable(t) || [];
        if (!parsed.length){ toast('Non trovo prodotti validi'); return; }
        openSheetImport(parsed, ()=>LSX.set(FG_KEY, null)); }}, icon('box','sm'), 'Controlla e metti in dispensa') ];
  }});
}

/* ================= v1.8: novità per versione, guida nuova, gestione ed eliminazione ================= */
/* COME TENERE AGGIORNATO: a ogni versione 1) aggiungi in cima a RELEASES le novità (per categoria),
   2) aggiungi o aggiorna i capitoli in GUIDE_CH (campo since = versione in cui nasce), 3) alza APP_VERSION
   e VERSION in boot.js / V in sw.js. Il test test10 controlla che siano allineati. */
const APP_VERSION = '1.8.2';
const WN_KEY = 'rd-seen-ver';
const RELEASES = [
  {v:'1.8.2', date:'5 dicembre 2026', title:'Tabella dispensa e novità in un unico posto', items:[
    ['Dispensa','Foglio dispensa: ora puoi compilare una tabella con tutti i campi direttamente nell\'app (si salva da sola) e il foglio stampato è una tabella più ordinata, con riga d\'esempio.','nuovo'],
    ['Dispensa','Foglio dispensa: il tasto Stampa ora scarica un PDF di una pagina con tutte le caselle da compilare, e il download del file Excel funziona su ogni dispositivo.','corretto'],
    ['Guida','La schermata delle novità ora tiene tutte le novità, anche quelle vecchie, in un unico elenco.','migliorato']]},
  {v:'1.8.1', date:'5 dicembre 2026', title:'Novità a ogni aggiornamento, guida rinnovata, elimina ovunque', items:[
    ['Ordine','Ogni cosa che aggiungi si può togliere: "Elimina ricetta" e "Elimina prodotto" dentro le schede, e "Gestisci ed elimina" per toglierne tante insieme.','nuovo'],
    ['Guida','Guida rinnovata: capitoli per argomento, ricerca, novità della versione e pulsanti "Provalo ora" che aprono subito la funzione.','nuovo'],
    ['Guida','Dopo ogni aggiornamento, appena tocchi Inizia, compare questa schermata con le novità divise per categoria. La rivedi in Statistiche → Novità e aggiornamenti.','nuovo'],
    ['Grafica','Testi e pulsanti rifiniti per leggere meglio.','migliorato']]},
  {v:'1.8.0', date:'5 dicembre 2026', title:'Foglio dispensa, timer nuovi e più ordine', items:[
    ['Dispensa','Foglio per il controllo dispensa: stampalo o scaricalo, compilalo con calma (anche con il codice a barre) e caricalo: i prodotti compaiono da soli.','nuovo'],
    ['Dispensa','Il + di Scorte ora è un menu: prodotto, scanner, voce, scontrino o foglio.','migliorato'],
    ['Timer','Schermata timer rifatta: schede grandi con barra di avanzamento, avvii rapidi e timer su misura.','migliorato'],
    ['Timer','Sei suonerie (Campanello, Dolce, Arpa, Gong, Sveglia, Allarme), volume e vibrazione a scelta.','nuovo'],
    ['Famiglia','Le cartelle delle ricette (nomi, colori, cartelle vuote) ora si condividono con la famiglia.','migliorato'],
    ['Grafica','Schermata Inizia uguale su telefono e computer, con l\'app che compare solo dopo.','migliorato'],
    ['Grafica','Guida e impostazioni non più tagliate a destra sui telefoni stretti; testi e pulsanti più leggibili.','corretto'],
    ['App','Le icone colorate sono ora nella cartella giusta: dopo aver reinstallato l\'app compaiono anche sul computer.','corretto']]},
  {v:'1.7.0', date:'4 dicembre 2026', title:'Cartelle e più timer insieme', items:[
    ['Ricette','Cartelle per le ricette (dolci, feste, quello che vuoi) e pagina Ricette più compatta.','nuovo'],
    ['Timer','Più timer in contemporanea, ognuno col suo titolo, con avviso e suono alla fine.','nuovo'],
    ['Ricette','Nei passaggi di una ricetta, il tempo scritto diventa un pulsante che avvia il timer.','nuovo']]},
  {v:'1.6.0', date:'3 dicembre 2026', title:'Spesa condivisa e colori di stagione', items:[
    ['Spesa','Lista della spesa condivisa in tempo reale, con "Preso da" per vedere chi ha messo nel carrello.','nuovo'],
    ['Grafica','Sfondi e colori di stagione, più colore in tutta l\'app.','nuovo'],
    ['Famiglia','Voto del menù in famiglia e backup più completo.','nuovo']]}
];
const WN_CATS = ['Ricette','Dispensa','Spesa','Timer','Famiglia','Ordine','Grafica','Guida','App'];
function wnTagCls(t){ return t==='nuovo' ? 'ok' : t==='corretto' ? 'warn' : 'plain'; }
function wnBody(rel){
  const cats = WN_CATS.filter(c=>rel.items.some(x=>x[0]===c));
  return cats.map(c=>[ h('div',{class:'sec-h'}, h('span',{}, c)),
    h('div',{class:'group wn'}, rel.items.filter(x=>x[0]===c).map(x=>h('div',{class:'cell wn-i'}, h('span',{class:'tag '+wnTagCls(x[2])}, x[2]), h('span',{class:'grow'}, h('span',{class:'t'}, x[1]))))) ]);
}
function openWhatsNew(all){
  openSheet({live:false, kind:'novita', title:'Novità', build(){
    const rel = RELEASES[0];
    const relBlock = (r, first) => [
      h('div',{class:'wn-rel'+(first?' cur':'')}, h('b',{}, (first?'Nuovo nella versione ':'Versione ')+r.v), h('span',{}, r.title+' · '+r.date)),
      ...wnBody(r).flat() ];
    return [ navbar('Novità', lnk('Chiudi', ()=>{ LSX.set(WN_KEY, APP_VERSION); closeSheet(); })),
      h('div',{class:'sh-title'}, h('div',{class:'gd-kick'}, 'Aggiornato alla versione '+rel.v), h('h2',{}, 'Novità del Ricettario'), h('div',{class:'rmeta'}, h('span',{}, RELEASES.reduce((a,r)=>a+r.items.length,0)+' novità in tutto'), h('span',{}, rel.items.length+' in questo aggiornamento'))),
      ...relBlock(rel, true),
      h('div',{class:'wn-sep'}, 'Quello che c\'era già, tutto qui sotto'),
      ...RELEASES.slice(1).flatMap(r=>relBlock(r, false)),
      h('div',{class:'actions', style:'margin-top:16px'}, h('button',{class:'btn', onclick:()=>{ LSX.set(WN_KEY, APP_VERSION); openGuide(0); }}, 'Apri la guida'), h('button',{class:'btn fill', style:'flex:1', onclick:()=>{ LSX.set(WN_KEY, APP_VERSION); closeSheet(); }}, 'Ho capito')) ];
  }});
}
let wnTried = false;
function maybeWhatsNew(){
  try {
    if (wnTried || LSX.get('rd-splash-off')==='1' || LSX.get(WN_KEY)===APP_VERSION || splash || S.sheet) return;
    if (S.mode==='loading'){ setTimeout(maybeWhatsNew, 700); return; }
    wnTried = true;
    const fresh = !LSX.get(WN_KEY) && !Object.keys(S.recipes).length && !Object.keys(S.items).length;
    if (fresh){ LSX.set(WN_KEY, APP_VERSION); return; }
    openWhatsNew(false);
  } catch(e){}
}
setTimeout(maybeWhatsNew, 1800);

/* ---------- eliminare: dentro la scheda e tante insieme ---------- */
function purgeRecipe(id){
  const r = S.recipes[id]; if (!r) return;
  if (assets && r.photoId) assets.delete(r.photoId).catch(()=>{});
  del('recipes', id);
  S.plan.planned = (S.plan.planned||[]).filter(p=>p.id!==id);
  const w = clone(S.plan.week||{});
  for (const d of Object.keys(w)) for (const m of Object.keys(w[d]||{})){ const v = w[d][m]; if (v===id || (v && v.id===id)) delete w[d][m]; }
  for (const d of Object.keys(w)) if (!Object.keys(w[d]).length) delete w[d];
  S.plan.week = w; savePlan();
}
function deleteRecipeAsk(id){
  const r = S.recipes[id]; if (!r) return;
  confirmBox('Eliminare "'+r.name+'"?', 'La ricetta viene tolta dal ricettario, dal menù e dalla lista della spesa.', ()=>{ purgeRecipe(id); closeSheet(); toast('Ricetta eliminata'); });
}
function deleteItemAsk(id){
  const it = S.items[id]; if (!it) return;
  confirmBox('Eliminare "'+it.name+'"?', 'Lo tolgo dalle scorte. Le ricette non vengono toccate.', ()=>{ del('items', id); closeSheet(); toast('Prodotto eliminato'); });
}
const delGroupBtn = (label, fn) => h('div',{class:'group', style:'margin-top:10px'}, h('button',{class:'cell', style:'color:var(--red);justify-content:center', onclick:fn}, icon('trash','sm'), label));
function manageLink(kind){ return h('div',{class:'sec-f'}, h('button',{class:'btn sm plain', onclick:()=>openManage(kind)}, icon('trash','sm'), kind==='recipes' ? 'Gestisci ed elimina ricette' : 'Gestisci ed elimina prodotti')); }
function openManage(kind){
  const isR = kind==='recipes'; const st = {sel:new Set(), q:''};
  const rows = () => Object.entries(isR ? S.recipes : S.items).map(([id,x])=>({id, name:x.name||'?', sub:isR ? (x.category||'') : (x.place||'Dispensa')})).sort((a,b)=>a.name.localeCompare(b.name,'it'));
  openSheet({live:false, kind:'manage', title:'Gestisci', build(){
    const all = rows(), q = norm(st.q), list = all.filter(r=>!q || norm(r.name).includes(q));
    const n = st.sel.size;
    const run = () => confirmBox('Eliminare '+n+(isR?(n===1?' ricetta?':' ricette?'):(n===1?' prodotto?':' prodotti?')), isR ? 'Vengono tolte dal ricettario, dal menù e dalla spesa. Non si può annullare.' : 'Vengono tolti dalle scorte. Le ricette non vengono toccate. Non si può annullare.', ()=>{
      [...st.sel].forEach(id=>{ if (isR) purgeRecipe(id); else del('items', id); }); closeSheet(); toast(n+(n===1?' elemento eliminato':' elementi eliminati')); });
    return [ navbar(isR?'Gestisci ricette':'Gestisci prodotti', lnk('Chiudi', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{}, isR?'Elimina ricette':'Elimina prodotti'), h('div',{class:'rmeta'}, h('span',{}, 'Spunta quelle da togliere'))),
      h('div',{class:'search'}, icon('search'), h('input',{type:'search', id:'mg-q', placeholder:'Cerca', value:st.q, 'aria-label':'Cerca', oninput:e=>{ st.q = e.target.value; const pos = e.target.selectionStart; drawSheet(); const i = document.getElementById('mg-q'); if (i){ i.focus(); try{ i.setSelectionRange(pos,pos); }catch(_){} } }})),
      h('div',{class:'actions'}, h('button',{class:'btn sm', onclick:()=>{ const allOn = list.every(r=>st.sel.has(r.id)); list.forEach(r=>allOn ? st.sel.delete(r.id) : st.sel.add(r.id)); drawSheet(); }}, list.length && list.every(r=>st.sel.has(r.id)) ? 'Deseleziona tutte' : 'Seleziona tutte ('+list.length+')')),
      list.length ? h('div',{class:'group'}, list.map(r=>h('label',{class:'cell', style:'cursor:pointer'}, h('input',{type:'checkbox', class:'check', checked:st.sel.has(r.id), 'aria-label':'Seleziona '+r.name, onchange:e=>{ e.target.checked ? st.sel.add(r.id) : st.sel.delete(r.id); const b = document.getElementById('mg-go'); if (b){ b.disabled = !st.sel.size; b.lastChild.textContent = 'Elimina'+(st.sel.size?' ('+st.sel.size+')':''); } }}), h('span',{class:'grow'}, h('span',{class:'t'}, r.name), r.sub?h('span',{class:'s'}, r.sub):null))))
        : h('div',{class:'sec-f'}, 'Niente da mostrare.'),
      h('button',{class:'btn big', id:'mg-go', style:'background:var(--red);color:#fff', disabled:!n, onclick:run}, icon('trash','sm'), 'Elimina'+(n?' ('+n+')':'')) ];
  }});
}

/* ---------- guida nuova ---------- */
const GUIDE_CH = [
  {id:'inst', cat:'Primi passi', t:'Installare l\'app e cambiare l\'icona', since:'1.0.0', sum:'Icona sulla Home del telefono o del computer, a schermo intero.', steps:['Telefono: apri il sito dal browser e scegli "Aggiungi alla schermata Home" (iPhone) o "Installa app" (Android).','Computer: in Chrome o Edge clicca l\'icona di installazione a destra nella barra degli indirizzi.','L\'icona prende il colore scelto in Statistiche → Colore dell\'app.','Per cambiare l\'icona di un\'app già installata: disinstallala, riaprila dal sito, reinstallala e scegli di nuovo il colore.'], tip:'Per aggiornare l\'app: Statistiche → Aggiorna l\'app.', go:['Apri le impostazioni',()=>{ closeSheet(); location.hash='statistiche'; }]},
  {id:'color', cat:'Primi passi', t:'Colori, chiaro/scuro e sfondi di stagione', since:'1.3.0', sum:'Cambia davvero l\'aspetto dell\'app.', steps:['Vai in Statistiche → Aspetto e avvisi.','Scegli il colore dell\'app: cambiano anche logo e barra del telefono.','Tema: automatico, chiaro o scuro.','Sfondo di stagione: automatico o scegli tu (neve, fiori, foglie…).'], go:['Scegli il colore',()=>{ closeSheet(); location.hash='statistiche'; }]},
  {id:'rec-add', cat:'Ricette', t:'Aggiungere una ricetta', since:'1.0.0', sum:'A mano, da foto con l\'AI o da un link.', steps:['Nella scheda Ricette tocca "Nuova ricetta" per scrivere titolo, ingredienti con quantità e passaggi.','"Importa" legge una foto o un testo (serve l\'Assistente AI gratuito).','Un link condiviso da un amico si apre e lo salvi con un tocco.','Scrivi i tempi nei passaggi ("cuoci 20 minuti"): diventano un pulsante che avvia il timer.'], go:['Nuova ricetta',()=>openRecipeEditor()]},
  {id:'rec-fold', cat:'Ricette', t:'Cartelle per le ricette', since:'1.7.0', sum:'Dolci, feste, veloci: raggruppa come vuoi.', steps:['In Ricette trovi le cartelle in alto: tocca "Nuova" per crearne una.','Apri una cartella e spunta le ricette da metterci dentro.','Tieni premuto o usa la matita per rinominarla, cambiare colore o eliminarla (le ricette restano).','In famiglia le cartelle si condividono insieme alle ricette.'], go:['Vai a Ricette',()=>{ closeSheet(); location.hash='ricette'; }]},
  {id:'rec-del', cat:'Ricette', t:'Modificare o eliminare una ricetta', since:'1.8.0', sum:'Hai una versione nuova? Togli la vecchia in due tocchi.', steps:['Apri la ricetta e tocca "Elimina ricetta" in fondo (ti chiedo conferma).','Per correggerla invece tocca "Modifica" in alto.','Per toglierne tante insieme: in Ricette, in fondo, "Gestisci ed elimina ricette".','Eliminandola sparisce anche dal menù e dalla lista della spesa.'], tip:'Prima di eliminare tante cose puoi fare un backup da Statistiche.', go:['Gestisci le ricette',()=>openManage('recipes')]},
  {id:'pan-add', cat:'Dispensa', t:'Mettere un prodotto in dispensa', since:'1.0.0', sum:'Scanner, voce, scontrino o a mano.', steps:['In Scorte tocca il + : scegli il modo che preferisci.','Scanner: inquadra il codice a barre, riconosco prodotto e scadenza.','A voce: "due latte e un chilo di farina".','Scontrino: una foto e li metto in dispensa tutti insieme (serve l\'Assistente AI).'], go:['Aggiungi ora',()=>openPantryChooser()]},
  {id:'pan-sheet', cat:'Dispensa', t:'Foglio per il controllo dispensa', since:'1.8.0', sum:'Per chi comincia: compili con calma, poi carichi.', steps:['Scorte → + → Foglio per controllo dispensa.','Stampalo oppure scarica il file digitale (si apre con Excel o Fogli).','Scrivi un prodotto per riga: servono nome e quantità; marca, codice a barre e scadenza sono facoltativi.','Carica il file (o una foto del foglio): controlli l\'elenco e confermi. I codici a barre restano salvati per le prossime scansioni.'], tip:'Dopo un foglio compilato, il giro della dispensa si fa subito con lo scanner.', go:['Apri il foglio',()=>openSheetHub()]},
  {id:'pan-exp', cat:'Dispensa', t:'Scadenze, confezioni aperte e freezer', since:'1.2.0', sum:'Ti avviso prima che qualcosa vada a male.', steps:['Ogni confezione ha la sua scadenza.','"Apri una" segna la confezione in uso e accorcia la scadenza.','Il freezer ricorda da quando è congelato.','Attiva gli avvisi in Statistiche per ricevere una notifica.'], go:['Vai alle scorte',()=>{ closeSheet(); location.hash='scorte'; }]},
  {id:'pan-del', cat:'Dispensa', t:'Togliere un prodotto', since:'1.8.0', sum:'Finito, scaduto o inserito per sbaglio.', steps:['Apri il prodotto: "Finita" segna che è finito, "Elimina prodotto" in fondo lo toglie del tutto.','Per toglierne tanti: Scorte, in fondo, "Gestisci ed elimina prodotti".','Singole confezioni si tolgono da Modifica con la X.'], go:['Gestisci i prodotti',()=>openManage('items')]},
  {id:'tim', cat:'Cucina', t:'Timer multipli e suonerie', since:'1.7.0', sum:'Quanti ne vuoi, ognuno col suo nome.', steps:['Tocca l\'icona del timer in alto in Oggi, oppure il tempo scritto in un passaggio.','Scegli un avvio rapido o crea un timer su misura con nome, minuti e secondi.','Ogni timer ha Pausa, +1 min e Togli.','Scegli suoneria, volume e vibrazione nella stessa schermata.','A telefono bloccato l\'avviso arriva come notifica con suono: tieni le notifiche del Ricettario attive e il volume alzato.'], go:['Apri i timer',()=>openTimers()]},
  {id:'cook', cat:'Cucina', t:'Cucina passo passo', since:'1.1.0', sum:'Schermo sempre acceso, un passaggio alla volta.', steps:['Apri una ricetta e tocca "Cucina".','I passaggi si leggono grandi; il timer parte con un tocco.','A fine piatto "Scala le scorte" toglie quello che hai usato.'], go:['Vai a Ricette',()=>{ closeSheet(); location.hash='ricette'; }]},
  {id:'menu', cat:'Spesa e menù', t:'Menù della settimana', since:'1.0.0', sum:'Pianifica i pasti, la spesa si prepara da sola.', steps:['Nella scheda Menù tocca un giorno e scegli la ricetta.','Oggi ti mostra il pasto del giorno, pronto da cucinare.','In famiglia si può votare il menù.','Per togliere un pasto: toccalo e scegli "Togli".'], go:['Apri il menù',()=>{ closeSheet(); location.hash='menu'; }]},
  {id:'shop', cat:'Spesa e menù', t:'Lista della spesa condivisa', since:'1.6.0', sum:'In tempo reale con la famiglia.', steps:['La lista si compila da ciò che manca per ricette e menù; aggiungi anche cose tue.','Modalità supermercato: grandi pulsanti, tocca per mettere nel carrello.','Vedi chi ha preso cosa ("Preso da").','Fine spesa: tutto passa in dispensa con le scadenze.','Per togliere una riga usa il cestino; "Togli i presi" ripulisce il carrello.'], go:['Apri la spesa',()=>{ closeSheet(); location.hash='spesa'; }]},
  {id:'fam', cat:'Famiglia e dati', t:'Famiglia: condividere tutto', since:'1.3.0', sum:'Stesse ricette, scorte e spesa per tutti.', steps:['In Statistiche → Famiglia crei la famiglia e ricevi un codice.','Lo mandi a chi vuoi: chi lo inserisce vede le stesse cose.','Ricette, scorte, menù, spesa e cartelle sono condivisi; i voti restano personali.'], go:['Apri Statistiche',()=>{ closeSheet(); location.hash='statistiche'; }]},
  {id:'bak', cat:'Famiglia e dati', t:'Backup e ripristino', since:'1.5.0', sum:'Per stare tranquilli prima di grandi cambi.', steps:['Statistiche → Scarica un backup crea un file con tutto.','Per tornare indietro: Ripristina e scegli il file.','Le scorte si esportano anche in un foglio (CSV).'], go:['Apri Statistiche',()=>{ closeSheet(); location.hash='statistiche'; }]},
  {id:'ai', cat:'Aiuti', t:'Assistente AI gratuito', since:'1.2.0', sum:'Importa ricette, leggi scontrini e fogli, chiedi allo chef.', steps:['Statistiche → Assistente AI: segui i passaggi per attivarlo gratis.','La chiave resta solo sul tuo dispositivo: non scriverla mai in file condivisi.','Se è spento, tutto il resto dell\'app funziona lo stesso.'], go:['Apri Statistiche',()=>{ closeSheet(); location.hash='statistiche'; }]}
];
const GD_CATS = ['Primi passi','Ricette','Dispensa','Cucina','Spesa e menù','Famiglia e dati','Aiuti'];
const verCmp = (a,b) => { const x=a.split('.').map(Number), y=b.split('.').map(Number); for (let i=0;i<3;i++){ if ((x[i]||0)!==(y[i]||0)) return (x[i]||0)-(y[i]||0); } return 0; };
function isNewCh(c){ return verCmp(c.since, '1.7.0') >= 0; }
function openGuideChapter(id){
  const c = GUIDE_CH.find(x=>x.id===id); if (!c) return openGuide(0);
  openSheet({live:false, kind:'cap', title:c.t, build(){
    return [ navbar('Guida', lnk('Indietro', ()=>openGuide(0, ''))),
      h('div',{class:'sh-title'}, h('div',{class:'gd-kick'}, c.cat+(isNewCh(c)?' · Novità':'')), h('h2',{}, c.t), h('div',{class:'rmeta'}, h('span',{}, c.sum))),
      h('ol',{class:'gd-ol big'}, c.steps.map(s=>h('li',{}, s))),
      c.tip ? gdNote(c.tip) : null,
      c.go ? h('button',{class:'btn fill big', onclick:c.go[1]}, 'Provalo ora: '+c.go[0]) : null,
      h('div',{class:'sec-f'}, 'Capitolo introdotto nella versione '+c.since+'.') ];
  }});
}
function openGuide(start, q0){
  const st = {q: q0||''};
  openSheet({live:false, kind:'guida', title:'Guida', build(){
    const q = norm(st.q); const match = c => !q || norm(c.t+' '+c.sum+' '+c.steps.join(' ')+' '+c.cat).includes(q);
    const row = c => h('button',{class:'cell chooser', onclick:()=>openGuideChapter(c.id)}, h('span',{class:'grow'}, h('span',{class:'t'}, c.t, isNewCh(c)?h('span',{class:'tag ok', style:'margin-left:8px'}, 'nuovo'):null), h('span',{class:'s'}, c.sum)), icon('chev','sm'));
    const found = GUIDE_CH.filter(match);
    return [ navbar('Guida', lnk('Chiudi', ()=>{ LSX.set(GD_KEY,'1'); closeSheet(); render(); })),
      h('div',{class:'sh-title'}, h('h2',{}, 'Guida all\'uso'), h('div',{class:'rmeta'}, h('span',{}, 'Aggiornata alla versione '+APP_VERSION))),
      h('div',{class:'search'}, icon('search'), h('input',{type:'search', id:'gd-q', placeholder:'Cerca nella guida', 'aria-label':'Cerca nella guida', value:st.q, oninput:e=>{ st.q = e.target.value; const pos = e.target.selectionStart; drawSheet(); const i = document.getElementById('gd-q'); if (i){ i.focus(); try{ i.setSelectionRange(pos,pos); }catch(_){} } }})),
      q ? null : [
        h('button',{class:'gd-hero', onclick:()=>openGuideTour(0)}, h('span',{class:'gdc-ic'}, icon('sparkle')), h('span',{class:'gdc-t'}, h('b',{}, 'Giro interattivo'), h('span',{}, 'Due minuti con prove da toccare: ricette, dispensa, spesa, menù, colori.')), icon('chev','sm')),
        h('button',{class:'gd-hero alt', onclick:()=>openWhatsNew(true)}, h('span',{class:'gdc-ic'}, icon('bell')), h('span',{class:'gdc-t'}, h('b',{}, 'Novità della versione '+RELEASES[0].v), h('span',{}, RELEASES[0].title)), icon('chev','sm'))],
      found.length ? GD_CATS.filter(cat=>found.some(c=>c.cat===cat)).map(cat=>[ h('div',{class:'sec-h'}, h('span',{}, cat)), h('div',{class:'group'}, found.filter(c=>c.cat===cat).map(row)) ])
        : h('div',{class:'sec-f'}, 'Nessun argomento trovato. Prova con un\'altra parola.') ];
  }});
}

/* ---------- views ---------- */
const main = document.getElementById('main');
function setBadge(id, n){ const b=document.getElementById(id); b.hidden=!n; b.textContent=n; }
function render(){
  document.querySelectorAll('.tab').forEach(a=>{ if(a.dataset.v===S.view) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  setBadge('b-ricette', 0); setBadge('b-menu', 0); setBadge('b-statistiche', 0);
  setBadge('b-scorte', Object.values(S.items).filter(i=>itemFlag(i)).length);
  setBadge('b-spesa', shoppingLines().filter(l=>!(S.plan.checked||{})[l.key]).length + (S.plan.extra||[]).filter(e=>!e.done).length);
  const ae = document.activeElement;
  const keep = ae && ae.id && main.contains(ae) ? ae.id : null; const pos = keep && ae.selectionStart;
  const v = S.view==='oggi'?vOggi():S.view==='menu'?vMenu():S.view==='scorte'?vPantry():S.view==='spesa'?vShop():S.view==='statistiche'?vStats():vRecipes();
  main.replaceChildren(...v);
  if (keep){ const el=document.getElementById(keep); if (el){ el.focus({preventScroll:true}); try{ if(pos!=null) el.setSelectionRange(pos,pos);}catch(e){} } }
  document.getElementById('fabRoot').replaceChildren(S.view==='scorte' ? h('button',{class:'fab', onclick:()=>openScan()}, icon('scan'), 'Scansiona') : '');
  updateSplash(); updateBadge(); drawTimerDock(); scheduleExpiryCheck(); if (S.shopMode) drawShop(); lowCheckSoon();
}
function notes(){
  const out=[];
  if (S.mode==='loading') out.push(h('div',{class:'note'}, h('span',{class:'spin'}), h('span',{},'Carico i tuoi dati…')));
  if (S.mode==='slow') out.push(h('div',{class:'note warn'}, h('span',{},'Non riesco ancora a raggiungere i dati salvati: quello che vedi potrebbe non essere aggiornato.')));
  if (S.mode==='local') out.push(h('div',{class:'note warn'}, h('span',{},'Modalità prova: i dati restano solo su questo dispositivo. Configura Firebase (vedi la guida) per sincronizzarli.')));
  const ex = Object.values(S.items).some(i=>i.example) || Object.values(S.recipes).some(r=>r.example);
  if (ex) out.push(h('div',{class:'note'}, h('span',{},'Le voci "Esempio" servono a mostrarti l\'app. Quando hai inserito le tue, toglile.'),
    h('button',{class:'btn sm', onclick:removeExamples},'Rimuovi esempi')));
  return out;
}
function removeExamples(){
  for (const [id,it] of Object.entries(S.items)) if (it.example) del('items',id);
  for (const [id,r] of Object.entries(S.recipes)) if (r.example) del('recipes',id);
  S.plan.planned = (S.plan.planned||[]).filter(p=>S.recipes[p.id]); savePlan(); toast('Esempi rimossi');
}
const dateLine = () => new Date().toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
const ltitle = (t, ...acts) => h('header',{class:'ltitle'}, h('div',{}, h('div',{class:'date'}, dateLine()), h('h1',{}, t)), acts.length?h('div',{class:'acts'}, acts):null);
function emptyBox(ic, title, text, ...btns){ return h('div',{class:'empty'}, h('div',{class:'big'}, icon(ic)), h('h3',{}, title), h('p',{}, text), btns.length?h('div',{class:'actions', style:'justify-content:center'}, btns):null); }

function recipeCard(r){
  const src = photoSrc(r);
  return h('button',{class:'rcard', onclick:()=>openDetail(r.id)},
    h('div',{class:'cover', style:'--h:'+(HUE[r.category]??210)}, src?h('img',{src, alt:'', loading:'lazy'}):coverArt(r),
      r.favorite?h('span',{class:'fav', 'aria-label':'Preferita'}, icon('star')):null, r.example?h('span',{class:'ex'},'Esempio'):null),
    h('div',{class:'rbody'},
      h('h3',{}, r.name),
      h('div',{class:'rmeta'}, h('span',{}, r.category||'Altro'), r.minutes?h('span',{}, icon('clock'), r.minutes+' min'):null, avgStars(r)?h('span',{class:'rstar'}, '★ '+nf.format(avgStars(r))):null),
      h('div',{class:'rmeta'}, statusDot(r.st), r.st.expiring?h('span',{class:'tag warn'},'Anti-spreco'):null)));
}
function vRecipes(){
  const all = Object.entries(S.recipes).map(([id,r])=>({id,...r, st:recipeStatus(r, num(r.servings)||1)})).sort((a,b)=>a.name.localeCompare(b.name,'it'));
  const cats = RCATS.filter(c=>all.some(r=>r.category===c));
  const q = norm(S.f.q);
  const list = all.filter(r=>
    (!q || norm(r.name).includes(q) || (r.ingredients||[]).some(i=>norm(i.name).includes(q)) || (r.tags||[]).some(t=>norm(t).includes(q))) &&
    (!S.f.cat || r.category===S.f.cat) && (!S.f.col || (r.cols||[]).includes(S.f.col)) && (!S.f.fav || avgStars(r)>=4) && (S.f.show!=='can' || r.st.missing===0) && (S.f.show!=='fav' || r.favorite));
  const out = [ ltitle('Ricette',
      h('button',{class:'circ', 'aria-label':'Cerca per ingredienti', title:'Cerca per ingredienti', onclick:()=>openIngSearch()}, icon('search','sm')),
      h('button',{class:'circ', 'aria-label':'Importa una ricetta da foto o testo', title:'Importa da foto o testo', onclick:()=>openImport()}, icon('camera','sm')),
      h('button',{class:'circ solid', 'aria-label':'Nuova ricetta', onclick:()=>openRecipeEditor()}, icon('plus','sm'))), ...notes() ];
  const ac = alertCard(all); if (ac) out.push(ac);
  const ideasBtn = (h('button',{class:'ai', onclick:()=>openIdeas()}, h('span',{class:'badge'}, icon('sparkle')),
    h('span',{style:'display:grid;gap:2px;min-width:0'}, h('span',{class:'t'},'Cosa cucino oggi?'), h('span',{class:'s'}, 'Idee con quello che hai, partendo da ciò che sta per scadere')), icon('chev','chev')));
  out.push(h('div',{class:'duo'}, ideasBtn, Object.keys(S.recipes).length ? seasonCard() : null));
  if (!all.length){ out.push(emptyBox('fork','Il ricettario è vuoto','Aggiungi la prima ricetta, oppure importala da una foto del libro di cucina.',
      h('button',{class:'btn fill', onclick:()=>openRecipeEditor()}, icon('plus','sm'),'Nuova ricetta'), h('button',{class:'btn', onclick:()=>openImport()}, icon('camera','sm'),'Importa'))); return out; }
  const canN = all.filter(r=>r.st.missing===0).length, favN = all.filter(r=>r.favorite).length;
  out.push(h('div',{class:'stack'},
    h('div',{class:'search'}, icon('search'), h('input',{type:'search', id:'rq', placeholder:'Cerca ricette o ingredienti', value:S.f.q, 'aria-label':'Cerca ricette', oninput:e=>{S.f.q=e.target.value; render();}})),
    h('div',{class:'segrow'}, h('div',{class:'seg', role:'group', 'aria-label':'Mostra'},
      [['all','Tutte · '+all.length],['can','Posso farle · '+canN],['fav','Preferite · '+favN]].map(([k,l])=>h('button',{'aria-pressed':String(S.f.show===k), onclick:()=>{S.f.show=k; render();}}, l))), viewToggle('r')),
    collectionChips()));
  if (!list.length) out.push(emptyBox('search','Nessun risultato', S.f.show==='fav'?'Tocca la stella in una ricetta per aggiungerla alle preferite.':'Nessuna ricetta corrisponde ai filtri.'));
  else out.push(h('div',{class:'grid'+(viewPref('r')==='list'?' list':'')}, list.map(recipeCard)));
  out.push(manageLink('recipes'));
  return out;
}

function vPantry(){
  const all = Object.entries(S.items).map(([id,it])=>({id,...it})).sort((a,b)=>a.name.localeCompare(b.name,'it'));
  const soon = all.filter(i=>itemFlag(i)==='warn'), gone = all.filter(i=>itemFlag(i)==='bad'), low = all.filter(isLow);
  const q = norm(S.pq);
  const list = all.filter(i=>(!q || norm(i.name).includes(q) || norm(i.brand).includes(q)) &&
    (!S.pf || (S.pf==='soon'&&itemFlag(i)==='warn') || (S.pf==='gone'&&itemFlag(i)==='bad') || (S.pf==='low'&&isLow(i))));
  const out = [ ltitle('Scorte', h('button',{class:'circ', 'aria-label':'Aggiungi a voce o scrivendo', title:'Aggiungi a voce', onclick:()=>openVoiceAdd()}, icon('mic','sm')), h('button',{class:'circ solid', 'aria-label':'Aggiungi alla dispensa', onclick:()=>openPantryChooser()}, icon('plus','sm'))), ...notes() ];
  if (!all.length){ out.push(emptyBox('box','La dispensa è vuota','Scansiona il codice a barre di un prodotto: lo riconosco e leggo anche la scadenza.',
    h('button',{class:'btn fill', onclick:()=>openScan()}, icon('scan','sm'),'Scansiona'), h('button',{class:'btn', onclick:()=>openItemEditor()},'Aggiungi a mano'), h('button',{class:'btn', onclick:()=>openSheetHub()},'Foglio dispensa'))); return out; }
  const w = (key, n, label, cls, kick) => h('button',{class:'widget '+cls, 'aria-pressed':String(S.pf===key), onclick:()=>{ S.pf = S.pf===key?'':key; render(); }}, h('span',{class:'k'}, kick), h('span',{class:'n'}, n), h('span',{class:'l'}, label));
  out.push(h('div',{class:'widgets'},
    w('gone', gone.length, gone.length===1?'prodotto scaduto':'prodotti scaduti', gone.length?'bad':'plain', 'Scaduti'),
    w('soon', soon.length, 'entro 3 giorni', soon.length?'warn':'plain', 'In scadenza'),
    w('low', low.length, 'sotto la scorta', low.length?'warn':'plain', 'Da ricomprare')));
  fillPhotos();
  out.push(h('div',{class:'segrow', style:'margin-top:12px'}, h('button',{class:'btn sm tint', onclick:openCalendar}, icon('cal','sm'),'Calendario scadenze'), h('button',{class:'btn sm tint', onclick:openReceipt}, icon('doc','sm'),'Scontrino'), viewToggle('p')));
  out.push(h('div',{class:'stack', style:'margin-top:12px'}, h('div',{class:'search'}, icon('search'), h('input',{type:'search', id:'pq', placeholder:'Cerca ingrediente o marca', value:S.pq, 'aria-label':'Cerca ingrediente', oninput:e=>{S.pq=e.target.value; render();}})), h('div',{class:'seg', role:'group', 'aria-label':'Ordina'}, [['place','Per luogo'],['exp','Per scadenza']].map(([k,l])=>h('button',{'aria-pressed':String((S.psort||'place')===k), onclick:()=>{S.psort=k; render();}}, l)))));
  if (!list.length){ out.push(emptyBox('search','Nessun risultato','Nessun ingrediente corrisponde.')); return out; }
  if (S.psort==='exp'){
    const key = i => nearest(i.lots||[]) || '9999';
    const sorted = list.slice().sort((a,b)=>key(a)<key(b)?-1:key(a)>key(b)?1:a.name.localeCompare(b.name,'it'));
    out.push(h('div',{class:'sec-h'}, h('span',{},'Prima quelli che scadono'), h('span',{}, sorted.length)), h('div',{class:'group withico'+(viewPref('p')==='grid'?' tiles':'')}, sorted.map(i=>pRow(i,true))));
    return out;
  }
  for (const place of allPlaces(list)){
    const items = list.filter(i=>(i.place||'Dispensa')===place); if (!items.length) continue;
    out.push(h('div',{class:'sec-h'}, h('span',{}, place), h('span',{}, items.length)), h('div',{class:'group withico'+(viewPref('p')==='grid'?' tiles':'')}, items.map(i=>pRow(i))));
  }
  out.push(manageLink('items'));
  return out;
}
function pRow(it, showExp){
  const t = total(it), sl = sealed(it), op = opened(it), f = itemFlag(it), e = expInfo(nearest(it.lots||[]));
  const parts = [];
  if (!it.leftover && sl.length) parts.push(sl.length+(sl.length===1?' chiusa':' chiuse'));
  if (!it.leftover && op.length) parts.push(fmt(sum(op),it.unit)+' aperti');
  if (it.leftover) parts.push('Avanzo da finire');
  if ((it.lots||[]).some(l=>l.frozen)) parts.push('❄ in freezer');
  return h('button',{class:'cell', onclick:()=>openItem(it.id)},
    h('span',{class:'ico', style:'--h:'+hueOf(it.name), 'aria-hidden':'true'}, it.leftover ? icon('pot','sm') : (itemThumb(it) || it.name.trim().charAt(0).toUpperCase())),
    h('span',{class:'grow'},
      h('span',{class:'t'}, it.name, ' ', it.example?h('span',{class:'ex'},'Esempio'):null),
      h('span',{class:'s'}, t>0 ? parts.join(' · ') : 'Esaurito', it.brand?' · '+it.brand:''),
      e && (f || showExp) ? h('span',{class:'exp '+e.cls}, e.text) : null),
    h('span',{class:'r'}, h('span',{style:'color:var(--ink);font-weight:600'}, t>0?fmtI(t,it):'—'), isLow(it)?h('span',{class:'tag plain'},'da ricomprare'):null),
    icon('chev','chev'));
}

function vShop(){
  const lines = shoppingLines(); const checked = S.plan.checked||{};
  const planned = (S.plan.planned||[]).filter(p=>S.recipes[p.id]);
  const extra = S.plan.extra||[];
  const out = [ ltitle('Spesa', h('button',{class:'circ solid', 'aria-label':'Modalità supermercato', title:'Modalità supermercato', onclick:openShopMode}, icon('cart','sm'))), ...notes() ];
  if (lines.length || extra.length) out.push(h('button',{class:'ai', onclick:openShopMode}, h('span',{class:'badge'}, icon('cart')), h('span',{style:'display:grid;gap:2px;min-width:0'}, h('span',{class:'t'},'Modalità supermercato'), h('span',{class:'s'},'Lista per reparti, schermo sempre acceso, a fine spesa va tutto in dispensa')), icon('chev','chev')));
  out.push(h('div',{class:'sec-h'}, h('b',{},'Da comprare'), h('span',{}, lines.filter(l=>!checked[l.key]).length+' voci')));
  out.push(lines.length ? h('div',{class:'group'}, lines.map(l=>h('div',{class:'cell'+(checked[l.key]?' done':'')},
        h('input',{type:'checkbox', class:'check', 'aria-label':'Preso: '+l.name, checked:!!checked[l.key], onchange:e=>{ S.plan.checked={...checked,[l.key]:e.target.checked}; savePlan(); }}),
        h('div',{class:'grow'}, h('span',{class:'t'}, l.name+' · '+fmt(Math.ceil(l.short), l.unit)), h('span',{class:'s'}, l.why)),
        h('button',{class:'btn sm tint', onclick:()=>openBought(l)},'In dispensa'))))
      : emptyBox('leaf','Non ti manca niente','Hai tutto per le ricette in programma e nessun ingrediente è sotto la scorta minima.'));
  const add = () => { const el=document.getElementById('ex-new'); const v=el.value.trim(); if(!v) return; S.plan.extra=[...extra,{id:uid(),text:v,done:false}]; el.value=''; savePlan(); };
  out.push(h('div',{class:'sec-h'}, h('b',{},'Altro')));
  out.push(h('div',{class:'group'},
    extra.map(x=>h('div',{class:'cell'+(x.done?' done':'')},
      h('input',{type:'checkbox', class:'check', 'aria-label':'Preso: '+x.text, checked:x.done, onchange:e=>{ S.plan.extra=extra.map(y=>y.id===x.id?{...y,done:e.target.checked}:y); savePlan(); }}),
      h('div',{class:'grow'}, h('span',{class:'t'}, x.text)),
      h('button',{class:'btn sm plain red', 'aria-label':'Elimina '+x.text, onclick:()=>{ S.plan.extra=extra.filter(y=>y.id!==x.id); savePlan(); }}, icon('trash','sm')))),
    h('div',{class:'cell'}, h('span',{style:'color:var(--accent);display:grid'}, icon('plus')),
      h('input',{type:'text', id:'ex-new', placeholder:'Aggiungi (es. pane, detersivo)', 'aria-label':'Aggiungi alla spesa', style:'flex:1;border:0;background:transparent;outline:0;padding:6px 0;min-width:0', onkeydown:e=>{ if(e.key==='Enter') add(); }}),
      mic('ex-new', text=>{ const parts=text.split(/\s*(?:,|;|\.|\be\b)\s*/i).map(x=>x.trim()).filter(Boolean); if (!parts.length) return; S.plan.extra=[...(S.plan.extra||[]), ...parts.map(t=>({id:uid(), text:t.charAt(0).toUpperCase()+t.slice(1), done:false}))]; const el=document.getElementById('ex-new'); if (el) el.value=''; savePlan(); toast(parts.length===1?'Aggiunto alla spesa':parts.length+' voci aggiunte'); }),
      h('button',{class:'btn sm', onclick:add},'Aggiungi'))));
  if (extra.some(x=>x.done)) out.push(h('div',{class:'sec-f'}, h('button',{class:'btn sm plain', onclick:()=>{S.plan.extra=extra.filter(x=>!x.done); savePlan();}},'Togli quelli presi')));
  { const wp = weekPlanned().length; if (wp) out.push(h('div',{class:'sec-f'}, 'La lista comprende anche '+wp+(wp===1?' pasto':' pasti')+' del ', h('a',{href:'#menu'},'menù della settimana'), '.')); }
  out.push(h('div',{class:'sec-h'}, h('b',{},'In programma')));
  out.push(planned.length ? h('div',{class:'group'}, planned.map(p=>h('div',{class:'cell'},
        h('button',{class:'grow', style:'border:0;background:none;text-align:left;padding:0', onclick:()=>openDetail(p.id)}, h('span',{class:'t'}, S.recipes[p.id].name), h('span',{class:'s'}, p.servings+' porzioni')),
        h('button',{class:'btn sm plain red', 'aria-label':'Togli dal programma', onclick:()=>{S.plan.planned=S.plan.planned.filter(x=>x!==p); savePlan();}}, icon('x','sm')))))
      : h('div',{class:'sec-f', style:'margin-top:-2px'},'Apri una ricetta e tocca "Aggiungi alla spesa": qui sopra comparirà quello che manca.'));
  return out;
}

function vStats(){
  const out = [ ltitle('Statistiche'), ...notes() ];
  const now = new Date(); const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const month = S.log.filter(e=>e.at>=monthStart);
  const waste = S.log.filter(e=>e.type==='waste'), use = S.log.filter(e=>e.type==='use'), cooks = S.log.filter(e=>e.type==='cook');
  const mWaste = month.filter(e=>e.type==='waste'), mCook = month.filter(e=>e.type==='cook'), mRescue = month.filter(e=>e.type==='use' && e.rescued);
  const mName = now.toLocaleDateString('it-IT',{month:'long'});
  out.push(h('div',{class:'sec-h'}, h('b',{},'A '+mName)));
  out.push(h('div',{class:'widgets'},
    h('div',{class:'widget ok'}, h('span',{class:'k'}, icon('leaf','sm'),'Salvati'), h('span',{class:'n'}, mRescue.length), h('span',{class:'l'},'usati prima che scadessero')),
    h('div',{class:'widget '+(mWaste.length?'bad':'plain')}, h('span',{class:'k'}, icon('trash','sm'),'Buttati'), h('span',{class:'n'}, mWaste.length), h('span',{class:'l'},'prodotti scaduti')),
    h('div',{class:'widget plain'}, h('span',{class:'k'}, icon('pot','sm'),'Cucinati'), h('span',{class:'n'}, mCook.length), h('span',{class:'l'}, mCook.length===1?'piatto':'piatti'))));
  out.push(...statsCharts());
  const soonItems = Object.entries(S.items).map(([id,it])=>({id,...it})).filter(i=>{ const d=daysUntil(nearest(i.lots||[])); return d!=null && d>=0 && d<=7; }).sort((a,b)=>byExpiry({expiry:nearest(a.lots)},{expiry:nearest(b.lots)}));
  out.push(h('div',{class:'sec-h'}, h('span',{},'Da usare questa settimana')));
  out.push(soonItems.length ? h('div',{class:'group withico'}, soonItems.map(it=>{ const e=expInfo(nearest(it.lots)); return h('button',{class:'cell', onclick:()=>openItem(it.id)},
      h('span',{class:'ico', style:'--h:'+hueOf(it.name)}, it.name.charAt(0).toUpperCase()), h('span',{class:'grow'}, h('span',{class:'t'}, it.name), h('span',{class:'exp '+e.cls}, e.text)), icon('chev','chev')); }))
    : h('div',{class:'sec-f', style:'margin-top:0'},'Niente in scadenza nei prossimi 7 giorni.'));
  const bars = (rows, cls) => { const max = Math.max(1, ...rows.map(r=>r[1])); return h('div',{class:'group'}, h('div',{class:'bars'}, rows.map(([n,v,label])=>h('div',{class:'brow '+(cls||'')}, h('span',{}, n), h('span',{class:'v'}, label), h('span',{class:'track'}, h('i',{style:'width:'+Math.round(v/max*100)+'%'})))))); };
  const count = (arr, key) => { const m={}; for (const e of arr){ const k=e[key]; if(!k) continue; m[k]=(m[k]||0)+1; } return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,5); };
  out.push(h('div',{class:'sec-h'}, h('span',{},'Ricette più cucinate')));
  const topR = Object.values(S.recipes).filter(r=>num(r.cookedCount)>0).sort((a,b)=>num(b.cookedCount)-num(a.cookedCount)).slice(0,5);
  out.push(topR.length ? bars(topR.map(r=>[r.name, num(r.cookedCount), num(r.cookedCount)+(num(r.cookedCount)===1?' volta':' volte')])) : h('div',{class:'sec-f', style:'margin-top:0'},'Quando cucini una ricetta con "Scala le scorte", la conto qui.'));
  out.push(h('div',{class:'sec-h'}, h('span',{},'Ingredienti più usati')));
  const topU = count(use,'name');
  out.push(topU.length ? bars(topU.map(([n,c])=>[n,c,c+(c===1?' volta':' volte')])) : h('div',{class:'sec-f', style:'margin-top:0'},'Compariranno man mano che cucini o usi le scorte.'));
  out.push(h('div',{class:'sec-h'}, h('span',{},'Più sprecati')));
  const topW = count(waste,'name');
  out.push(topW.length ? bars(topW.map(([n,c])=>[n,c,c+(c===1?' volta':' volte')]), 'bad') : h('div',{class:'sec-f', style:'margin-top:0'},'Ottimo: non hai ancora buttato niente. Quando butti un prodotto scaduto dalla sua scheda, lo segno qui.'));
  if (waste.length) out.push(h('div',{class:'sec-f'}, 'Consiglio: per i prodotti che butti spesso, compra confezioni più piccole o imposta una scorta minima più bassa.'));
  if (installState==='available' || installState==='installed'){
    out.push(h('div',{class:'sec-h'}, h('b',{},'Installa l\'app')));
    out.push(h('div',{class:'group withico'}, h('button',{class:'cell', disabled:installState==='installed', onclick:installApp}, h('span',{class:'ico', style:'--h:212'}, icon('download','sm')),
      h('span',{class:'grow'}, h('span',{class:'t'}, installState==='installed'?'Installata su questo dispositivo':'Installa come app'), h('span',{class:'s'}, installState==='installed'?'La trovi tra le tue app, con la sua icona':'Finestra e icona tutte sue, si apre come un\'app normale')),
      installState==='installed' ? h('span',{class:'tag ok'},'Fatto') : icon('chev','chev'))));
  }
  out.push(...dataSection());
  out.push(...featureSettings(), ...familySettings(), ...settingsSection());
  out.push(h('div',{class:'sec-f'}, 'Totale da quando usi l\'app: '+cooks.length+(cooks.length===1?' piatto cucinato, ':' piatti cucinati, ')+waste.length+(waste.length===1?' prodotto buttato.':' prodotti buttati.')));
  return out;
}

/* ---------- account & AI settings (standalone app) ---------- */
function settingsSection(){
  const RD = window.RD; if (!RD) return [];
  const ai = RD.ai();
  return [
    h('div',{class:'sec-h'}, h('b',{},'Account e impostazioni')),
    h('div',{class:'group withico'},
      h('div',{class:'cell'}, h('span',{class:'ico', style:'--h:214'}, icon('users','sm')), h('span',{class:'grow'}, h('span',{class:'t'}, RD.email() || 'Account'), h('span',{class:'s'}, 'Dati sincronizzati su tutti i tuoi dispositivi')),
        h('button',{class:'btn sm', onclick:()=>{ const prev=S.sheet; openSheet({live:false, title:'Esci', build(){ return [ navbar('', lnk('Annulla', ()=>prev?openSheet(prev):closeSheet())), h('div',{class:'sh-title'}, h('h2',{},'Uscire dall\'account?')), h('p',{style:'margin:0;color:var(--ink2)'},'I dati restano salvati: li ritrovi accedendo di nuovo con lo stesso account.'),
          h('button',{class:'btn fill big', onclick:()=>RD.signOut()},'Esci'), h('button',{class:'btn big', onclick:closeSheet},'Annulla') ]; }}); }}, 'Esci')),
      h('button',{class:'cell', onclick:openAISettings}, h('span',{class:'ico', style:'--h:200'}, icon('sparkle','sm')),
        h('span',{class:'grow'}, h('span',{class:'t'},'Assistente AI'), h('span',{class:'s'}, ai.key ? 'Attivo con Google Gemini' : 'Spento · idee, foto e import ricette')),
        ai.key ? h('span',{class:'tag ok'},'Attivo') : icon('chev','chev')),
      h('button',{class:'cell', onclick:()=>RD.update()}, h('span',{class:'ico', style:'--h:190'}, icon('down','sm')), h('span',{class:'grow'}, h('span',{class:'t'},'Aggiorna l\'app'), h('span',{class:'s'}, 'Versione '+RD.version)), icon('chev','chev'))),
  ];
}
function openAISettings(){
  const RD = window.RD; const cur = RD.ai(); const st = {key:cur.key||'', model:cur.model||'', show:false, busy:false, msg:'', ok:false};
  openSheet({live:false, kind:'ai', title:'Assistente AI', build(){
    return [ navbar('Assistente AI'),
      h('div',{class:'sh-title'}, h('h2',{},'Assistente AI')),
      h('p',{style:'margin:0;color:var(--ink2)'},'Con una chiave gratuita di Google Gemini si accendono: "Cosa cucino oggi?", lettura di prodotti e scadenze dalle foto, importa ricetta da foto o testo, valori nutrizionali e "Migliora i passaggi". Senza chiave tutto il resto funziona lo stesso.'),
      h('div',{class:'group'},
        h('div',{class:'frow stackf'}, h('label',{for:'ai-key'},'Chiave API'), h('input',{type:st.show?'text':'password', id:'ai-key', value:st.key, autocomplete:'off', spellcheck:'false', placeholder:'Incolla qui la chiave (inizia con AIza…)', oninput:e=>{ st.key=e.target.value.trim(); const b=document.getElementById('ai-save'); if (b && !st.busy) b.textContent = st.key ? 'Salva e prova' : 'Salva (AI spenta)'; }})),
        h('label',{class:'cell', style:'cursor:pointer'}, h('input',{type:'checkbox', class:'check', checked:st.show, onchange:e=>{ st.show=e.target.checked; drawSheet(); }}), h('span',{class:'grow'},'Mostra la chiave')),
        h('div',{class:'frow stackf'}, h('label',{for:'ai-model'},'Modello (facoltativo)'), h('input',{type:'text', id:'ai-model', value:st.model, placeholder:'Automatico', spellcheck:'false', oninput:e=>{ st.model=e.target.value.trim(); }}))),
      st.msg ? h('div',{class:'note'+(st.ok?'':' warn'), style:'margin:0'}, h('span',{}, st.msg)) : null,
      h('button',{class:'btn fill big', id:'ai-save', disabled:st.busy, onclick:async()=>{
        if (!st.key){ RD.setAI('', ''); location.reload(); return; }
        st.busy=true; st.msg='Provo la chiave…'; st.ok=true; drawSheet();
        try { await RD.testAI(st.key, st.model); RD.setAI(st.key, st.model); st.msg='Funziona! Ricarico l\'app…'; drawSheet(); setTimeout(()=>location.reload(), 900); }
        catch(e){ st.busy=false; st.ok=false; st.msg = 'La chiave non funziona: '+(e && e.message || 'errore')+'. Controlla di averla copiata tutta.'; drawSheet(); }
      }}, st.busy ? 'Controllo…' : (st.key ? 'Salva e prova' : 'Salva (AI spenta)')),
      cur.key ? h('button',{class:'btn big', onclick:()=>{ RD.setAI('', ''); location.reload(); }},'Spegni l\'AI e cancella la chiave') : null,
      h('div',{class:'sec-h'}, h('span',{},'Come avere la chiave gratis')),
      h('div',{class:'sec-f', style:'margin-top:0'}, '1. Apri aistudio.google.com e accedi con il tuo account Google.', h('br'), '2. Tocca "Get API key", poi "Create API key".', h('br'), '3. Copia la chiave e incollala qui sopra.'),
      h('a',{class:'btn', href:'https://aistudio.google.com/apikey', target:'_blank', rel:'noopener'}, 'Apri Google AI Studio'),
      h('div',{class:'sec-f'}, 'La chiave resta salvata solo su questo dispositivo (va inserita su ognuno). Con il piano gratuito ci sono limiti di richieste al giorno, e Google può usare testi e foto inviati per migliorare i suoi servizi: non mandare foto con dati personali.')
    ];
  }});
}

/* ---------- sheets ---------- */
const root = document.getElementById('sheetRoot');
function openSheet(sheet){ if (!S.sheet && !cookState) navPush(); if (S.sheet && S.sheet.cleanup && S.sheet!==sheet) S.sheet.cleanup(); S.sheet = sheet; drawSheet(true); }
function closeSheet(){ closeSheetRaw(); navPop(); }
function closeSheetRaw(){ if (S.sheet && S.sheet.cleanup) S.sheet.cleanup(); S.sheet=null; root.replaceChildren(); }
function refreshSheet(){ if (S.sheet && S.sheet.live) drawSheet(); }
function drawSheet(fresh){
  const s = S.sheet; if (!s) return; const body = s.build(s);
  if (!body){ closeSheet(); return; }
  const prev = root.querySelector('.sheet'); const top = prev && !fresh ? prev.scrollTop : 0;
  const vals = {}; let focusId = null;
  if (prev && !fresh){ prev.querySelectorAll('input[id],select[id],textarea[id]').forEach(e=>{ if (e.type!=='file') vals[e.id]=e.value; }); if (prev.contains(document.activeElement)) focusId = document.activeElement.id; }
  const sh = h('div',{class:'sheet', role:'dialog', 'aria-modal':'true', 'aria-label':s.title||''}, body);
  const sc = h('div',{class:'scrim', onclick:e=>{ if(e.target===sc) closeSheet(); }}, sh);
  if (!fresh && prev) sh.style.animation='none';
  root.replaceChildren(sc); sh.scrollTop = top;
  for (const [k,v] of Object.entries(vals)){ const el = document.getElementById(k); if (el && sh.contains(el)) el.value = v; }
  if (focusId){ const el=document.getElementById(focusId); if (el && sh.contains(el)) el.focus({preventScroll:true}); }
}
document.addEventListener('keydown', e=>{
  if (e.key==='Escape'){ if (splash) hideSplash(); else if (document.querySelector('.cook')) closeCook(); else if (S.sheet) closeSheet(); }
  if (cookState && (e.key==='ArrowRight'||e.key==='ArrowLeft') && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')) cookGo(e.key==='ArrowRight'?1:-1);
});
/* iOS-style nav bar: left action, title, right action */
function navbar(title, left, right){
  return h('div',{class:'navbar'},
    h('div',{class:'l'}, left||null),
    h('div',{class:'ttl'}, title||''),
    h('div',{class:'rr'}, right || h('button',{class:'x', 'aria-label':'Chiudi', onclick:closeSheet}, icon('x'))));
}
const lnk = (label, fn, bold) => h('button',{class:'lnk'+(bold?' b':''), onclick:fn}, label);

function openDetail(id, sv){
  openSheet({live:true, title:'Ricetta', servings:sv||null, build(s){
    const r = S.recipes[id]; if (!r) return null;
    if (s.servings==null) s.servings = num(r.servings)||1;
    const st = recipeStatus(r, s.servings);
    const setServ = v => { s.servings = Math.max(1, v); drawSheet(); };
    const steps = splitSteps(r.steps); const src = photoSrc(r);
    const favBtn = h('button',{class:'x', 'aria-label':r.favorite?'Togli dalle preferite':'Aggiungi alle preferite', style:r.favorite?'color:var(--star)':'', onclick:()=>{ const c=clone(r); c.favorite=!r.favorite; put('recipes',id,c); toast(c.favorite?'Aggiunta alle preferite':'Tolta dalle preferite'); }}, (()=>{ const i=icon('star'); if (r.favorite){ i.style.fill='var(--star)'; i.style.stroke='var(--star)'; } return i; })());
    return [
      navbar('', lnk('Modifica', ()=>openRecipeEditor(id)), h('div',{class:'actions', style:'gap:8px'}, favBtn, h('button',{class:'x', 'aria-label':'Chiudi', onclick:closeSheet}, icon('x')))),
      src ? h('div',{class:'hero-img'}, h('img',{src, alt:'Foto di '+r.name})) : null,
      h('div',{class:'sh-title'}, h('h2',{}, r.name),
        h('div',{class:'rmeta'}, h('span',{}, r.category||'Altro'), r.minutes?h('span',{}, icon('clock'), r.minutes+' min'):null, num(r.cookedCount)?h('span',{}, icon('pot'), 'Cucinata '+num(r.cookedCount)+(num(r.cookedCount)===1?' volta':' volte')):null, ...(r.tags||[]).map(t=>h('span',{},'#'+t)))),
      h('div',{class:'group'},
        h('div',{class:'cell'}, h('div',{class:'grow'}, h('span',{class:'t'},'Porzioni'), h('span',{class:'s'}, s.servings!==(num(r.servings)||1)?'Dosi ricalcolate (originale '+(num(r.servings)||1)+')':'Dosi della ricetta')),
          h('div',{class:'stepper'}, h('button',{'aria-label':'Meno porzioni', onclick:()=>setServ(s.servings-1)},'−'), h('output',{}, s.servings), h('button',{'aria-label':'Più porzioni', onclick:()=>setServ(s.servings+1)},'+'))),
        h('div',{class:'cell'}, h('div',{class:'grow'}, statusDot(st)), st.expiring?h('span',{class:'tag warn'},'Usa cose in scadenza'):null)),
      h('div',{class:'actgrid'},
        h('button',{class:'btn on', onclick:()=>{ closeSheet(); openCookMode(id, s.servings); }}, icon('play'),'Inizia a cucinare'),
        h('button',{class:'btn', onclick:()=>openCook(id, s.servings)}, icon('box'),'Scala le scorte'),
        h('button',{class:'btn', onclick:()=>{ const pl=(S.plan.planned||[]).filter(p=>p.id!==id); pl.push({id, servings:s.servings}); S.plan.planned=pl; savePlan(); toast('Aggiunta alla spesa'); }}, icon('list'),'Aggiungi alla spesa'),
        h('button',{class:'btn', onclick:()=>openShare(id, s.servings)}, icon('share'),'Condividi')),
      h('div',{class:'sec-h'}, h('span',{},'Ingredienti')),
      h('div',{class:'group'}, st.lines.length? st.lines.map(L=>{
        let q, sline;
        if (L.always){ q = L.n ? fmt(L.n.q, L.n.base) : 'q.b.'; sline = h('span',{class:'s ok'},'Sempre disponibile'); }
        else if (L.qb){ q='q.b.'; }
        else {
          q = qtyText(L.n);
          if (L.none) sline = h('span',{class:'s bad'},'Non è in dispensa · ', h('a',{href:'#', style:'color:var(--accent);font-weight:600', onclick:e=>{ e.preventDefault(); setAlways([...alwaysList(), L.ing.name.trim()]); toast(L.ing.name.trim()+': sempre disponibile'); }},'ce l’ho sempre'));
          else if (L.mismatch) sline = h('span',{class:'s warn'},'In dispensa è segnato in '+L.it.unit);
          else if (L.short>1e-9) sline = h('span',{class:'s bad'},'Ne hai '+fmt(L.avail,L.n.base)+', ne mancano '+fmt(L.short,L.n.base));
          else { const f=itemFlag(L.it); sline = h('span',{class:'s '+(f==='warn'?'warn':'ok')}, 'Disponibile · '+(L.it.fuzzy?L.it.name+' · ':'')+fmt(L.avail,L.n.base)+(f==='warn'?' · in scadenza':'')); }
        }
        return h('div',{class:'cell ing'}, h('div',{class:'grow'}, h('span',{class:'t'}, L.ing.name), sline||null), h('span',{class:'q'}, q));
      }) : h('div',{class:'cell'}, h('span',{class:'s'},'Nessun ingrediente inserito.'))),
      ...nutBlock(id, r, s),
      steps.length?h('div',{class:'sec-h'}, h('span',{},'Preparazione')):null,
      steps.length?h('div',{class:'group'}, h('ol',{class:'steps'}, steps.map(t=>{ const ins=stepIngs(t, st.lines), m=stepMinutes(t);
        return h('li',{}, h('span',{}, t, (ins.length||m) ? h('span',{class:'schips'}, m?h('button',{type:'button', class:'schip t', 'aria-label':'Avvia un timer di '+nf.format(m)+' minuti', onclick:()=>{ addTimer(r.name+' · '+nf.format(m)+' min', m); toast('Timer avviato: '+nf.format(m)+' min'); }}, icon('timer','sm'), nf.format(m)+' min · avvia'):null, ins.map(L=>h('span',{class:'schip'}, L.ing.name+' · '+(L.qb?'q.b.':qtyText(L.n))))) : null)); }))):null,
      ...journalBlock(id, r),
      delGroupBtn('Elimina ricetta', ()=>deleteRecipeAsk(id))
    ];
  }});
}

function cookPlans(id, servings){
  const r = S.recipes[id]; const factor = servings/(num(r.servings)||1); const idx = itemIndex(); const plans = []; const skipped = [];
  for (const ing of r.ingredients||[]){
    const n = needOf(ing, factor); if (!n || isAlways(ing.name)) continue;
    const it = findItem(ing.name, idx);
    if (!it || it.unit!==n.base || total(it)<=0){ skipped.push(ing.name); continue; }
    plans.push({it, n, res:consume(it, n.q)});
  }
  return {plans, skipped};
}
function applyCook(id, plans){
  const r = S.recipes[id];
  for (const p of plans){ const it = clone(S.items[p.it.id]); it.lots = p.res.lots; put('items', p.it.id, it); logEvent({type:'use', name:p.it.name, qty:p.res.used, unit:p.it.unit, rescued:p.res.rescued}); }
  const c = clone(r); c.cookedCount = num(r.cookedCount)+1; c.lastCooked = todayISO(); put('recipes', id, c);
  logEvent({type:'cook', name:r.name, recipeId:id});
  const pl = (S.plan.planned||[]).filter(x=>x.id!==id); if (pl.length!==(S.plan.planned||[]).length){ S.plan.planned=pl; savePlan(); }
}
function openCook(id, servings){
  openSheet({live:false, title:'Scala le scorte', left:0, build(s){
    const r = S.recipes[id]; if (!r) return null;
    const {plans, skipped} = cookPlans(id, servings);
    return [
      navbar('Scala le scorte', lnk('Indietro', ()=>openDetail(id, servings))),
      h('div',{class:'sh-title'}, h('h2',{}, r.name), h('div',{class:'rmeta'}, h('span',{}, icon('users'), servings+' porzioni'))),
      h('div',{class:'sec-h'}, h('span',{},'Cosa cambia nelle scorte')),
      h('div',{class:'group'}, plans.length? plans.map(p=>{
        const leftOpen = sum(p.res.lots.filter(l=>l.state!=='sealed')); const leftSealed = p.res.lots.filter(l=>l.state==='sealed').length;
        const what = p.res.opened ? 'Apro '+p.res.opened+(p.res.opened===1?' confezione':' confezioni')+'. ' : '';
        return h('div',{class:'cell'}, h('div',{class:'grow'}, h('span',{class:'t'}, p.it.name),
            h('span',{class:'s'}, what+'Restano '+(leftOpen?fmt(leftOpen,p.it.unit)+' aperti':'0 aperti')+' e '+leftSealed+(leftSealed===1?' chiusa':' chiuse')+'.'),
            p.res.short>1e-9?h('span',{class:'s bad'},'Ne mancano '+fmt(p.res.short,p.it.unit)+': scalo solo quello che hai.'):null),
          h('span',{class:'q', style:'font-weight:600'}, '−'+fmt(p.res.used,p.it.unit)));
      }) : h('div',{class:'cell'}, h('span',{class:'s'},'Nessun ingrediente da scalare.'))),
      h('div',{class:'sec-f'}, 'Uso prima le confezioni aperte, poi apro quelle chiuse che scadono prima. Quello che avanza resta aperto.'+(skipped.length?' Non scalati (non in dispensa): '+skipped.join(', ')+'.':'')),
      h('div',{class:'sec-h'}, h('span',{},'Avanzi')),
      h('div',{class:'group'}, h('div',{class:'cell'}, h('div',{class:'grow'}, h('span',{class:'t'},'Porzioni avanzate'), h('span',{class:'s'}, s.left?'Le metto in frigo, da finire entro 3 giorni':'Se ne avanza, lo segno nelle scorte')),
        h('div',{class:'stepper'}, h('button',{'aria-label':'Meno porzioni avanzate', onclick:()=>{ s.left=Math.max(0,s.left-1); drawSheet(); }},'−'), h('output',{}, s.left), h('button',{'aria-label':'Più porzioni avanzate', onclick:()=>{ s.left++; drawSheet(); }},'+')))),
      h('button',{class:'btn fill big', disabled:!plans.length && !s.left, onclick:()=>{ if (plans.length) applyCook(id, plans); else { const c=clone(r); c.cookedCount=num(r.cookedCount)+1; c.lastCooked=todayISO(); put('recipes',id,c); logEvent({type:'cook', name:r.name, recipeId:id}); } if (s.left) addLeftover(id, r, s.left); closeSheet(); toast(s.left?'Buon appetito! Avanzi messi in frigo':'Buon appetito! Scorte aggiornate'); }},'Fatto, scala le scorte')
    ];
  }});
}

/* ---------- cooking mode ---------- */
let cookState = null, wake = null, tick = null, actx = null;
function beep(){ try{ actx = actx || new (window.AudioContext||window.webkitAudioContext)(); const o=actx.createOscillator(), g=actx.createGain(); o.frequency.value=880; g.gain.setValueAtTime(.0001,actx.currentTime); g.gain.exponentialRampToValueAtTime(.3,actx.currentTime+.02); g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+.6); o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime+.65); }catch(e){} try{ navigator.vibrate && navigator.vibrate([300,120,300]); }catch(e){} }
function stepMinutes(t){ const m = String(t).match(/(\d+(?:[.,]\d+)?)\s*(?:-|–|a)?\s*(\d+)?\s*(minut[io]|min\b|ore|ora|h\b)/i); if (!m) return 0; const v = num(m[2]||m[1]); return /or|h/i.test(m[3]) ? v*60 : v; }
async function openCookMode(id, servings){
  const r = S.recipes[id]; if (!r) return;
  const steps = splitSteps(r.steps);
  if (!S.sheet) navPush();
  cookState = {id, servings, i:-1, got:{}, steps:steps.length?steps:['Prepara gli ingredienti e cucina come preferisci.'], timers:TIMERS, read:LSX.get('rd-read')==='1', showIng:false};
  try { if (navigator.wakeLock) wake = await navigator.wakeLock.request('screen'); } catch(e){ wake = null; }
  drawTimerDock();
  drawCook();
}
function closeCook(){ closeCookRaw(); navPop(); }
function closeCookRaw(){ cookState=null; clearInterval(tick); try{ wake && wake.release(); }catch(e){} wake=null; document.getElementById('cookRoot').replaceChildren(); drawTimerDock(); }
function cookGo(d){ const c=cookState; if (!c) return; const n=c.i+d; if (n<-1 || n>c.steps.length-1) return; c.i=n; drawCook(); }
/* Cooking mode: step -1 is the "get your ingredients ready" checklist, then one step per screen with timers. */
function drawCook(){
  const c = cookState; if (!c) return; const r = S.recipes[c.id]; if (!r){ closeCook(); return; }
  const st = recipeStatus(r, c.servings); const prep = c.i<0; const last = c.i===c.steps.length-1;
  const txt = prep ? '' : c.steps[c.i]; const mins = prep ? 0 : stepMinutes(txt); const ins = prep ? [] : stepIngs(txt, st.lines);
  const qty = L => L.qb ? 'q.b.' : qtyText(L.n);
  const lines = st.lines; const allGot = lines.length>0 && lines.every((L,k)=>c.got[k]);
  const mid = prep ? [
      h('div',{class:'num'},'Prima di iniziare'),
      h('p',{class:'txt'},'Prepara gli ingredienti'),
      h('div',{class:'exp', style:'font-size:0.875rem'}, r.name+' · '+c.servings+(c.servings===1?' porzione':' porzioni')+' · spunta quello che hai già sul piano di lavoro'),
      lines.length ? h('div',{class:'ingpanel'}, lines.map((L,k)=>h('label',{class:'cell', style:'cursor:pointer'},
        h('input',{type:'checkbox', class:'check', checked:!!c.got[k], onchange:e=>{ c.got[k]=e.target.checked; drawCook(); }}),
        h('span',{class:'grow'}, h('span',{class:'t'}, L.ing.name), (L.none||L.short>1e-9)&&!L.qb ? h('span',{class:'s', style:'color:var(--red)'}, L.none?'Non è in dispensa':'Non ne hai abbastanza') : null),
        h('span',{class:'q', style:'font-weight:600'}, qty(L))))) : null
    ] : [
      c.showIng ? h('div',{class:'ingpanel'}, lines.map(L=>h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'t'}, L.ing.name)), h('span',{class:'q', style:'font-weight:600'}, qty(L))))) : null,
      h('div',{class:'num'}, 'Passaggio '+(c.i+1)+' di '+c.steps.length),
      h('p',{class:'txt'}, txt),
      ins.length ? h('div',{class:'schips'}, ins.map(L=>h('span',{class:'schip'}, L.ing.name+' · '+qty(L)))) : null,
      h('div',{class:'timers'}, mins>0 ? h('button',{class:'btn tint', onclick:()=>addTimer('Passaggio '+(c.i+1), mins)}, icon('timer','sm'), 'Avvia timer '+nf.format(mins)+' min') : null, timerPicker(c, 'Passaggio '+(c.i+1)))
    ];
  const node = h('div',{class:'cook', role:'dialog', 'aria-modal':'true', 'aria-label':'Modalità cucina'},
    h('div',{class:'top'},
      h('div',{class:'cleft'}, h('button',{class:'btn sm', onclick:closeCook},'Esci'), ...voiceButtons(c)),
      h('div',{class:'prog', 'aria-hidden':'true'}, [-1, ...c.steps.map((_,k)=>k)].map(k=>h('i',{class:k<=c.i?'on':''}))),
      prep ? h('span',{style:'width:64px'}) : h('button',{class:'btn sm', 'aria-pressed':String(c.showIng), onclick:()=>{ c.showIng=!c.showIng; drawCook(); }}, c.showIng?'Nascondi':'Ingredienti')),
    h('div',{class:'mid'}, mid,
      TIMERS.length ? h('div',{class:'timers'}, TIMERS.map(timerChip)) : null),
    h('div',{class:'bottom'},
      h('button',{class:'btn big', disabled:prep, onclick:()=>cookGo(-1)},'Indietro'),
      prep ? h('button',{class:'btn fill big', onclick:()=>cookGo(1)}, allGot?'Ho tutto, iniziamo':'Iniziamo')
      : last ? h('button',{class:'btn fill big', onclick:()=>{ const id=c.id, sv=c.servings; closeCook(); openCook(id, sv); }},'Finito!')
      : h('button',{class:'btn fill big', onclick:()=>cookGo(1)},'Avanti')));
  let x0 = null;
  node.addEventListener('touchstart', e=>{ x0 = e.touches[0].clientX; }, {passive:true});
  node.addEventListener('touchend', e=>{ if (x0==null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx)>80) cookGo(dx<0?1:-1); });
  const old = document.querySelector('.cook .mid'); const keep = old ? old.scrollTop : 0;
  if (old) node.style.animation = 'none';
  document.getElementById('cookRoot').replaceChildren(node); updateTimers();
  if (keep) node.querySelector('.mid').scrollTop = keep;
}

/* Item detail: zones and everyday actions */
function openItem(id){
  openSheet({live:true, title:'Ingrediente', mode:null, build(s){
    const it = S.items[id]; if (!it) return null;
    const t = total(it), sl = sealed(it).sort(byExpiry), op = opened(it).sort(byExpiry);
    const expired = (it.lots||[]).filter(l=>{ const d=daysUntil(l.expiry); return d!=null && d<0; });
    const lotCell = (l, zone) => { const e=expInfo(l.expiry); const isExp = e && e.cls==='bad';
      return h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'t'}, fmt(num(l.qty),it.unit)+' · '+zone), h('span',{class:'exp '+(e?e.cls:'')}, e?e.text:'Senza scadenza')),
        isExp ? h('button',{class:'btn sm red', onclick:()=>toss(id, [l.id])}, icon('trash','sm'),'Butta') : null); };
    const panel = [];
    if (s.mode==='add') panel.push(h('div',{class:'group'},
      h('div',{class:'frow'}, h('label',{for:'ia-n'},'Confezioni'), h('input',{type:'number', id:'ia-n', min:'1', step:'1', value:'1', inputmode:'numeric'})),
      h('div',{class:'frow'}, h('label',{for:'ia-s'},'Contenuto ('+it.unit+')'), h('input',{type:'number', id:'ia-s', min:'0', step:'any', value:String(num(it.packSize)||''), inputmode:'decimal'})),
      h('div',{class:'frow'}, h('label',{for:'ia-e'},'Scadenza'), h('input',{type:'date', id:'ia-e'}))),
      h('div',{class:'actions'}, h('button',{class:'btn', style:'flex:1', onclick:()=>{s.mode=null; drawSheet();}},'Annulla'),
        h('button',{class:'btn fill', style:'flex:2', onclick:()=>{ const n=Math.max(1,Math.round(num(document.getElementById('ia-n').value))); const size=num(document.getElementById('ia-s').value); if(size<=0){toast('Indica il contenuto di una confezione');return;}
          s.mode=null; addPacks(id, n, size, document.getElementById('ia-e').value); toast(n+(n===1?' confezione aggiunta':' confezioni aggiunte')); }},'Aggiungi')));
    if (s.mode==='use') panel.push(h('div',{class:'group'},
      h('div',{class:'frow'}, h('label',{for:'iu-q'}, it.leftover?'Porzioni mangiate':'Quantità usata ('+it.unit+')'), h('input',{type:'number', id:'iu-q', min:'0', step:'any', inputmode:'decimal', placeholder:'0'}))),
      h('div',{class:'actions'}, h('button',{class:'btn', style:'flex:1', onclick:()=>{s.mode=null; drawSheet();}},'Annulla'),
        h('button',{class:'btn fill', style:'flex:2', onclick:()=>{ const q=num(document.getElementById('iu-q').value); if(q<=0) return; const res=consume(it,q); const c=clone(it); c.lots=res.lots; s.mode=null; put('items',id,c);
          logEvent({type:'use', name:it.name, qty:res.used, unit:it.unit, rescued:res.rescued});
          toast('Scalati '+fmt(res.used,it.unit)+(res.opened?' · aperta '+res.opened+(res.opened===1?' confezione':' confezioni'):'')); }},'Scala')));
    return [
      navbar('', lnk('Modifica', ()=>openItemEditor(id))),
      h('div',{class:'sh-title'}, h('h2',{}, it.name), h('div',{class:'rmeta'}, h('span',{}, it.place||'Dispensa'), it.brand?h('span',{}, it.brand):null, it.packSize?h('span',{},'Confezione da '+fmt(num(it.packSize),it.unit)):null, num(it.openDays)?h('span',{},'Aperto dura '+num(it.openDays)+' gg'):null, it.example?h('span',{class:'ex'},'Esempio'):null)),
      h('div',{style:'display:flex;align-items:baseline;gap:10px;flex-wrap:wrap'}, h('span',{class:'bigq'}, t>0?fmtI(t,it):'Finito'), t>0?h('span',{class:'exp'},'in totale'):null, isLow(it)?h('span',{class:'tag plain'},'sotto la scorta minima'):null),
      it.img ? h('img',{class:'pbig', src:it.img, alt:'', referrerpolicy:'no-referrer', onerror:e=>{ e.target.remove(); }}) : null,
      h('div',{class:'zones'},
        h('div',{class:'zone'}, h('span',{class:'z'},'Magazzino'), h('span',{class:'v'}, sl.length? sl.length+(sl.length===1?' chiusa':' chiuse') : '—')),
        h('div',{class:'zone'}, h('span',{class:'z'},'In uso'), h('span',{class:'v'}, op.length? fmt(sum(op),it.unit) : '—'))),
      ...panel,
      s.mode && s.mode!=='freeze' ? null : h('div',{class:'actgrid'},
        h('button',{class:'btn on', onclick:()=>{s.mode='add'; drawSheet();}}, icon('plus'),'Aggiungi'),
        h('button',{class:'btn', disabled:!sl.length, onclick:()=>openPack(id)}, icon('box'),'Apri una'),
        h('button',{class:'btn', disabled:t<=0, onclick:()=>{s.mode='use'; drawSheet();}}, icon('pot'),'Usa'),
        h('button',{class:'btn', disabled:!(it.lots||[]).length, onclick:()=>finishPack(id)}, icon('trash'),'Finita')),
      ...(s.mode && s.mode!=='freeze' ? [] : freezerBlock(id, it, s)),
      s.mode ? null : h('div',{class:'group withico'}, chefCell({item:id}, 'Chiedi allo chef', 'Come conservarlo, quanto dura, alternative')),
      expired.length ? h('button',{class:'btn red big', style:'background:var(--red-bg)', onclick:()=>toss(id, expired.map(l=>l.id))}, icon('trash','sm'), 'Butta '+(expired.length===1?'il prodotto scaduto':'i '+expired.length+' prodotti scaduti')) : null,
      (it.lots||[]).length ? [h('div',{class:'sec-h'}, h('span',{},'Confezioni')), h('div',{class:'group lots'}, op.map(l=>lotCell(l,'aperta')), sl.map(l=>lotCell(l,'chiusa')))] : null,
      (it.barcodes||[]).length ? h('div',{class:'sec-f'}, 'Codici a barre: ', it.barcodes.map((c,i)=>[i?' ':'', h('span',{class:'code'}, c)])) : null,
      s.mode ? null : delGroupBtn('Elimina prodotto', ()=>deleteItemAsk(id))
    ];
  }});
}
function toss(id, lotIds){
  const it = S.items[id]; if (!it) return;
  const gone = (it.lots||[]).filter(l=>lotIds.includes(l.id));
  const c = clone(it); c.lots = (c.lots||[]).filter(l=>!lotIds.includes(l.id)); put('items', id, c);
  logEvent({type:'waste', name:it.name, qty:sum(gone), unit:it.unit, count:gone.length});
  toast(gone.length===1?'Buttato: segnato nelle statistiche':'Buttati '+gone.length+': segnati nelle statistiche');
}
function addPacks(id, n, size, exp){
  const c = clone(S.items[id]); c.lots = c.lots||[];
  for (let i=0;i<n;i++) c.lots.push({id:uid(), state:'sealed', qty:size, expiry:exp||'', ...(c.place==='Freezer'?{frozen:todayISO()}:{})});
  if (!num(c.packSize)) c.packSize = size;
  put('items', id, c);
}
function openPack(id){
  const it = clone(S.items[id]); const s = (it.lots||[]).filter(l=>l.state==='sealed').sort(byExpiry)[0]; if (!s) return;
  const before = s.expiry; s.expiry = openExp(it, s); s.state='open'; put('items', id, it);
  toast(s.expiry && s.expiry!==before ? 'Aperta: da finire entro il '+fdate(s.expiry) : 'Confezione aperta: ora è in uso');
}

function openBought(line){
  openSheet({live:false, title:'Metti in dispensa', build(){
    const it = line.itemId && S.items[line.itemId];
    const pack = it && num(it.packSize);
    const sugg = pack ? Math.max(1, Math.ceil(line.short/pack)) : 1;
    const save = () => {
      const n = Math.max(1, Math.round(num(document.getElementById('b-n').value))); const size = num(document.getElementById('b-s').value); const exp = document.getElementById('b-e').value;
      if (size<=0){ toast('Indica il contenuto di una confezione'); return; }
      let id = line.itemId;
      if (!it){ id = uid(); S.items[id] = {name:line.name, unit:line.unit, packSize:size, min:0, place:'Dispensa', lots:[]}; }
      addPacks(id, n, size, exp);
      const ck = {...(S.plan.checked||{})}; delete ck[line.key]; S.plan.checked = ck; savePlan();
      closeSheet(); toast(line.name+' aggiunto in dispensa');
    };
    return [ navbar('In dispensa', lnk('Annulla', closeSheet), lnk('Aggiungi', save, true)),
      h('div',{class:'sh-title'}, h('h2',{}, line.name)),
      h('div',{class:'group'},
        h('div',{class:'frow'}, h('label',{for:'b-n'},'Confezioni'), h('input',{type:'number', id:'b-n', min:'1', step:'1', value:String(sugg)})),
        h('div',{class:'frow'}, h('label',{for:'b-s'},'Contenuto ('+line.unit+')'), h('input',{type:'number', id:'b-s', min:'0', step:'any', value:pack?String(pack):String(Math.ceil(line.short))})),
        h('div',{class:'frow'}, h('label',{for:'b-e'},'Scadenza'), h('input',{type:'date', id:'b-e'}))),
      h('div',{class:'sec-f'},'Le confezioni chiuse vanno nel magazzino.')];
  }});
}

/* ---------- L’AI helpers ---------- */
const canAsk = () => !!sample;
const askErr = e => e && e.code==='not_granted' ? 'La chiave dell’AI non è valida: controllala in Statistiche → Assistente AI.' : e && e.code==='rate_limited' ? 'Troppe richieste all’AI: riprova tra poco.' : 'L’AI non ha risposto'+(e && e.message ? ': '+e.message : '')+'. Riprova.';
async function shrink(file, max){
  try{ const {im,url} = await loadImg(file); const c = toCanvas(im, 0, max||1600); URL.revokeObjectURL(url);
    return await new Promise(res=>c.toBlob(b=>res(b||file),'image/jpeg',.85)); } catch(e){ return file; }
}
function pantrySummary(){
  return Object.values(S.items).filter(i=>total(i)>0).map(i=>{ const e=nearest(i.lots||[]); const d=daysUntil(e);
    return '- '+i.name+': '+fmt(total(i),i.unit)+(d!=null?(d<0?' (SCADUTO)':d<=3?' (SCADE TRA '+d+' GIORNI)':' (scade il '+e+')'):''); }).join('\n') || '(dispensa vuota)';
}

/* ---------- Cosa cucino oggi ---------- */
function openIdeas(){
  const st = {phase: S.ideas ? 'done' : 'idle', err:''};
  const run = async (more) => {
    if (!canAsk()){ st.err='Le idee dell’AI sono spente: attiva l’Assistente AI in Statistiche.'; drawSheet(); return; }
    st.phase='loading'; st.err=''; drawSheet();
    const own = Object.values(S.recipes).map(r=>r.name).join(', ') || '(nessuna)';
    const prompt = 'Sei uno chef italiano che aiuta a non sprecare cibo. Oggi è '+todayISO()+'.\n' +
      'Ecco la dispensa (nome: quantità totale, scadenza):\n'+pantrySummary()+'\n' +
      'Ricette già nel ricettario (non riproporle): '+own+'\n' +
      'Proponi 3 piatti semplici e diversi tra loro da cucinare oggi usando soprattutto quello che c\'è, dando priorità agli ingredienti che scadono prima. Puoi dare per scontati sale, pepe, olio, acqua.' + (more?' Proponi idee DIVERSE da queste: '+(S.ideas||[]).map(x=>x.name).join(', ')+'.':'') + '\n' +
      'Rispondi SOLO con JSON: {"ideas":[{"name":"...","why":"una frase su perché (es. usa il latte che scade domani)","category":"una tra '+RCATS.join(', ')+'","minutes":numero,"servings":numero,"ingredients":[{"name":"...","qty":numero,"unit":"g|ml|pz|qb"}],"steps":["passaggio 1","passaggio 2"]}]}.\n' +
      'Per gli ingredienti presenti in dispensa usa ESATTAMENTE lo stesso nome. Converti kg in g e litri in ml.';
    try { const res = await sample.json(prompt, {modelTier:'default'}); const ideas = (res && Array.isArray(res.ideas)) ? res.ideas.slice(0,3) : [];
      if (!ideas.length) throw new Error('empty'); S.ideas = ideas; st.phase='done'; }
    catch(e){ st.phase = S.ideas ? 'done' : 'idle'; st.err = askErr(e); }
    if (S.sheet && S.sheet.kind==='ideas') drawSheet();
  };
  const local = () => Object.entries(S.recipes).map(([id,r])=>({id,...r, st:recipeStatus(r,num(r.servings)||1)})).filter(r=>r.st.missing===0).sort((a,b)=>(b.st.expiring-a.st.expiring)||a.name.localeCompare(b.name,'it')).slice(0,4);
  openSheet({live:false, kind:'ideas', title:'Cosa cucino oggi?', build(){
    const mine = local();
    const out = [ navbar('Cosa cucino oggi?'),
      h('div',{class:'sh-title'}, h('h2',{},'Cosa cucino oggi?'), h('div',{class:'rmeta'}, h('span',{}, 'Partendo da quello che sta per scadere'))) ];
    if (mine.length){
      out.push(h('div',{class:'sec-h'}, h('span',{},'Dal tuo ricettario, pronte da fare')));
      out.push(h('div',{class:'group'}, mine.map(r=>h('button',{class:'cell', onclick:()=>openDetail(r.id)}, h('span',{class:'grow'}, h('span',{class:'t'}, r.name), h('span',{class:'s'}, r.st.expiring?'Usa ingredienti in scadenza':'Hai tutto in casa')), r.st.expiring?h('span',{class:'tag warn'},'Anti-spreco'):null, icon('chev','chev')))));
    }
    const near = Object.entries(S.recipes).map(([id,r])=>({id,...r, st:recipeStatus(r,num(r.servings)||1)})).filter(r=>r.st.missing>0 && r.st.missing<=2).slice(0,4);
    if (near.length){
      out.push(h('div',{class:'sec-h'}, h('span',{},'Ti manca poco')));
      out.push(h('div',{class:'group'}, near.map(r=>h('div',{class:'cell'},
        h('button',{class:'grow', style:'border:0;background:none;text-align:left;padding:0', onclick:()=>openDetail(r.id)}, h('span',{class:'t'}, r.name), h('span',{class:'s'}, 'Manca: '+r.st.missingNames.join(', '))),
        h('button',{class:'btn sm tint', onclick:()=>{ const pl=(S.plan.planned||[]).filter(p=>p.id!==r.id); pl.push({id:r.id, servings:num(r.servings)||1}); S.plan.planned=pl; savePlan(); toast('Quello che manca è nella spesa'); }},'In spesa')))));
    }
    out.push(h('div',{class:'sec-h'}, h('span',{},'Idee nuove di L’AI')));
    if (st.err) out.push(h('div',{class:'note warn', style:'margin:0'}, h('span',{}, st.err)));
    if (st.phase==='loading') out.push(h('div',{class:'idea'}, h('div',{class:'status'}, h('span',{class:'spin'}),'L’AI sta guardando la tua dispensa…')));
    if (st.phase==='idle') out.push(h('div',{class:'idea'}, h('p',{},'L’AI guarda cosa hai e cosa scade prima, e ti propone 3 piatti da fare oggi.'), h('button',{class:'btn fill big', disabled:!canAsk(), onclick:()=>run(false)}, icon('sparkle','sm'),'Dammi 3 idee')));
    if (st.phase==='done' && S.ideas){
      for (const idea of S.ideas){
        const tmp = {servings:num(idea.servings)||2, ingredients:(idea.ingredients||[]).map(x=>({name:String(x.name||''), qty:num(x.qty), unit:['g','ml','pz','qb','kg','l'].includes(x.unit)?x.unit:'g'}))};
        const ist = recipeStatus(tmp, tmp.servings);
        out.push(h('div',{class:'idea'},
          h('div',{style:'display:flex;gap:8px;align-items:center;flex-wrap:wrap'}, h('span',{class:'aitag'}, icon('sparkle'),'Idea'), ist.missing===0?h('span',{class:'dotok'},'Hai tutto'):h('span',{class:'dotwarn'}, 'Mancano '+ist.missing), idea.minutes?h('span',{class:'exp'}, num(idea.minutes)+' min'):null),
          h('h3',{}, String(idea.name||'Idea')), idea.why?h('p',{}, String(idea.why)):null,
          h('p',{}, tmp.ingredients.map(x=>x.name).filter(Boolean).join(' · ')),
          h('div',{class:'actions'}, h('button',{class:'btn tint', onclick:()=>{ const id=saveIdea(idea); toast('Salvata nel ricettario'); openDetail(id); }}, icon('plus','sm'),'Salva e apri'))));
      }
      out.push(h('button',{class:'btn big', disabled:!canAsk(), onclick:()=>run(true)}, icon('sparkle','sm'),'Altre idee'));
    }
    return out;
  }});
}
function saveIdea(idea){
  const id = uid();
  const r = { name:String(idea.name||'Nuova ricetta').trim(), category:RCATS.includes(idea.category)?idea.category:'Altro', tags:['idea di claude'],
    servings:Math.max(1,Math.round(num(idea.servings))||2), minutes:Math.round(num(idea.minutes))||0,
    ingredients:(idea.ingredients||[]).filter(x=>x&&x.name).map(x=>({name:String(x.name).trim(), qty:x.unit==='qb'?0:num(x.qty), unit:['g','ml','pz','qb','kg','l'].includes(x.unit)?x.unit:'g'})),
    steps:(Array.isArray(idea.steps)?idea.steps:splitSteps(idea.steps)).map(String).join('\n') };
  put('recipes', id, r); return id;
}

/* ---------- Import recipe (photos, screenshots or text) ---------- */
function openImport(){
  const st = {phase:'idle', err:'', files:[], urls:[], text:''};
  const isLink = t => /^\s*https?:\/\/\S+\s*$/i.test(t);
  const maxImg = () => Math.max(1, sampleMaxImages||1);
  const run = async () => {
    if (!canAsk()){ st.err='L\'importazione con l’AI è spenta: attiva l’Assistente AI in Statistiche.'; drawSheet(); return; }
    const text = (document.getElementById('im-text')||{}).value||''; st.text = text;
    if (!st.files.length && !text.trim()){ st.err='Aggiungi una foto o incolla il testo della ricetta.'; drawSheet(); return; }
    if (!st.files.length && isLink(text)){ st.err='link'; drawSheet(); return; }
    st.phase='loading'; st.err=''; drawSheet();
    const names = Object.values(S.items).filter(i=>!i.leftover).map(i=>i.name).join(', ') || '(nessuno)';
    const src = st.files.length>1 ? 'dalle '+st.files.length+' immagini (sono parti della stessa ricetta, nell\'ordine dato: per esempio screenshot di una pagina web)' : st.files.length ? 'dalla foto' : 'dal testo qui sotto';
    const prompt = 'Estrai la ricetta '+src+' e rispondi SOLO con JSON:\n' +
      '{"name":"...","category":"una tra '+RCATS.join(', ')+'","tags":["max 3 tag brevi"],"servings":numero,"minutes":numero,"ingredients":[{"name":"...","qty":numero,"unit":"g|kg|ml|l|pz|qb"}],"steps":["passaggio 1","..."]}\n' +
      'Regole: nomi degli ingredienti in italiano e generici; se un ingrediente è tra quelli in dispensa usa ESATTAMENTE quel nome ('+names+'). Cucchiaio ≈ 15 g o ml, cucchiaino ≈ 5, bicchiere ≈ 200 ml, "q.b." → unit "qb" e qty 0. Uova, spicchi, foglie → "pz". Se le porzioni non sono indicate stima un numero ragionevole. Ignora pubblicità, commenti e menu del sito. Scrivi i passaggi in italiano, uno per elemento, con i tempi in minuti (es. "per 10 minuti").' +
      (text.trim()?'\n\nTesto:\n'+text.slice(0,12000):'');
    try {
      const opts = {modelTier:'default'}; if (st.files.length) opts.images = await Promise.all(st.files.map(f=>shrink(f, 2000)));
      const r = await sample.json(prompt, opts);
      if (!r || !r.name) throw new Error('empty');
      closeSheet();
      openRecipeEditor(null, { name:String(r.name).trim(), category:RCATS.includes(r.category)?r.category:'Altro', tags:Array.isArray(r.tags)?r.tags.map(String).slice(0,3):[], servings:Math.max(1,Math.round(num(r.servings))||2), minutes:Math.round(num(r.minutes))||'',
        ingredients:(r.ingredients||[]).filter(x=>x&&x.name).map(x=>({name:String(x.name).trim(), qty:x.unit==='qb'?'':num(x.qty), unit:['g','kg','ml','l','pz','qb'].includes(x.unit)||XUNITS[x.unit]?x.unit:'g'})),
        steps:(Array.isArray(r.steps)?r.steps:splitSteps(r.steps)).map(String).join('\n'), _imported:true });
    } catch(e){ st.phase='idle'; st.err = e && e.message==='empty' ? 'Non ho trovato una ricetta: prova con una foto più nitida.' : askErr(e); if (S.sheet && S.sheet.kind==='import') drawSheet(); }
  };
  const addFiles = list => { for (const f of list){ if (st.files.length>=maxImg()) { toast('Al massimo '+maxImg()+(maxImg()===1?' immagine':' immagini')); break; } st.files.push(f); st.urls.push(URL.createObjectURL(f)); } st.err=''; drawSheet(); };
  openSheet({live:false, kind:'import', title:'Importa ricetta', cleanup(){ st.urls.forEach(u=>URL.revokeObjectURL(u)); }, build(){
    const fileIn = h('input',{type:'file', accept:'image/*', multiple:maxImg()>1, hidden:true, id:'im-file', onchange:e=>{ addFiles([...(e.target.files||[])]); e.target.value=''; }});
    const full = st.files.length>=maxImg();
    return [ navbar('Importa ricetta', lnk('Annulla', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Importa una ricetta'), h('div',{class:'rmeta'}, h('span',{},'Da una foto, da screenshot di un sito o da un testo'))),
      fileIn,
      st.files.length ? h('div',{class:'thumbs'}, st.urls.map((u,i)=>h('div',{class:'thumb'}, h('img',{src:u, alt:'Immagine '+(i+1)}), h('button',{'aria-label':'Togli immagine '+(i+1), onclick:()=>{ URL.revokeObjectURL(u); st.files.splice(i,1); st.urls.splice(i,1); drawSheet(); }}, icon('x'))))) : null,
      full ? null : h('button',{class:'drop', onclick:()=>fileIn.click()}, h('span',{class:'ic'}, icon('camera')), h('b',{}, st.files.length?'Aggiungi un\'altra immagine':'Fotografa la ricetta'),
        h('span',{style:'font-size:0.875rem'}, maxImg()>1 ? 'Anche scritta a mano, o fino a '+maxImg()+' screenshot di un sito' : 'Anche scritta a mano, o uno screenshot di un sito')),
      h('div',{class:'sec-h'}, h('span',{},'Oppure incolla o detta il testo'), mic('im-text')),
      h('textarea',{class:'area', id:'im-text', placeholder:'Incolla qui la ricetta copiata da un sito o da un messaggio…'}, st.text||''),
      st.err==='link' ? h('div',{class:'note warn', style:'margin:0'}, h('span',{},'Da qui non posso aprire i siti. Apri il link, poi copia il testo della ricetta e incollalo qui sopra, oppure fai degli screenshot della pagina e aggiungili come immagini.'))
        : st.err ? h('div',{class:'note warn', style:'margin:0'}, h('span',{}, st.err)) : null,
      st.phase==='loading' ? h('div',{class:'status'}, h('span',{class:'spin'}),'L’AI sta leggendo la ricetta…')
        : h('button',{class:'btn fill big', disabled:!canAsk(), onclick:run}, icon('sparkle','sm'),'Leggi la ricetta'),
      h('div',{class:'sec-f'}, canAsk() ? 'Ricetta trovata su un sito? Copia il testo dalla pagina e incollalo, oppure fai degli screenshot: i link da soli non posso aprirli.' : 'Per questa funzione accendi l’Assistente AI (gratis): Statistiche → Assistente AI.')
    ];
  }});
}

/* ---------- dictation ---------- */
let dict = null, dictCtl = null;
function setupDict(d){
  dict = d; if (!d) return;
  const field = () => dictCtl && document.getElementById(dictCtl.elId);
  d.onPartial(e=>{ const el=field(); if (el) el.value = (dictCtl.base+' '+e.text).trim(); });
  d.onFinal(e=>{ if (!dictCtl) return; dictCtl.base = (dictCtl.base+' '+e.text).trim(); const el=field(); if (el) el.value = dictCtl.base; });
  d.onState(({state, reason})=>{
    document.querySelectorAll('.mic').forEach(b=>b.classList.toggle('on', state!=='idle' && !!dictCtl && b.dataset.for===dictCtl.elId));
    if (state!=='idle' || !dictCtl) return;
    const c = dictCtl; dictCtl = null;
    if (reason==='unavailable'){ dict = null; render(); refreshSheet(); return; }
    if (reason==='not_granted') toast('Il microfono non è consentito per questa app');
    else if (reason==='rate_limited') toast('Microfono occupato: riprova tra poco');
    else if (reason==='upstream_error') toast('Dettatura non riuscita: riprova');
    if (c.done && c.base) c.done(c.base);
  });
}
function mic(elId, done){
  if (!dict) return null;
  return h('button',{type:'button', class:'mic', 'data-for':elId, 'aria-label':'Detta a voce', title:'Detta a voce', onclick:()=>{
    if (dictCtl){ dict.stop().catch(()=>{}); return; }
    const el = document.getElementById(elId);
    dictCtl = {elId, base: el ? el.value.trim() : '', done};
    dict.start().catch(e=>{
      dictCtl = null; document.querySelectorAll('.mic').forEach(b=>b.classList.remove('on'));
      const c = e && e.code;
      if (c==='unavailable'){ dict = null; render(); refreshSheet(); }
      else if (c==='not_granted') toast('Il microfono non è consentito per questa app');
      else if (c && c!=='stopped' && c!=='dismissed') toast('Dettatura non riuscita: riprova');
    });
  }}, icon('mic'));
}

/* ---------- add products by voice or text ---------- */
function openVoiceAdd(){
  const st = {phase:'idle', err:'', rows:null, text:''};
  const parse = async () => {
    const text = (document.getElementById('vo-text')||{}).value||''; st.text = text;
    if (!text.trim()){ st.err='Scrivi o detta cosa hai comprato.'; drawSheet(); return; }
    if (!canAsk()){ st.err='Per questa funzione accendi l’Assistente AI (gratis): Statistiche → Assistente AI.'; drawSheet(); return; }
    st.phase='loading'; st.err=''; drawSheet();
    const names = Object.values(S.items).filter(i=>!i.leftover).map(i=>i.name+' ('+i.unit+')').join(', ') || '(nessuno)';
    const prompt = 'Oggi è '+todayISO()+'. In un\'app per la dispensa di casa, l\'utente ha detto cosa ha comprato: "'+text.slice(0,2000).replace(/"/g,"'")+'".\n' +
      'Trasformalo in un elenco di prodotti. Rispondi SOLO con JSON: {"items":[{"name":"nome generico in italiano","packs":numero di confezioni,"size":contenuto di UNA confezione come numero,"unit":"g|ml|pz","place":"Dispensa|Frigo|Freezer","openDays":giorni di durata dopo l\'apertura oppure 0,"expiry":"YYYY-MM-DD se l\'ha detta, altrimenti stringa vuota"}]}\n' +
      'Regole: converti kg in g e litri in ml; "due litri di latte" sono 2 confezioni da 1000 ml; frutta, uova e simili in pezzi ("6 uova" = 1 confezione da 6 pz); se non dice la dimensione usa la confezione più comune in Italia. ' +
      'Prodotti già in dispensa (se è lo stesso prodotto usa esattamente quel nome e quell\'unità): '+names;
    try {
      const r = await sample.json(prompt, {modelTier:'default'});
      const rows = (r && Array.isArray(r.items) ? r.items : []).filter(x=>x && x.name).map(x=>({ on:true, name:String(x.name).trim(), packs:Math.max(1,Math.round(num(x.packs))||1),
        unit:['g','ml','pz'].includes(x.unit)?x.unit:'g', size:num(x.size)||(x.unit==='pz'?1:0), place:placesList().includes(x.place)?x.place:'Dispensa',
        openDays:Math.round(num(x.openDays))||0, expiry:/^\d{4}-\d{2}-\d{2}$/.test(String(x.expiry||''))?x.expiry:'' }));
      if (!rows.length) throw new Error('empty');
      st.rows = rows; st.phase = 'review';
    } catch(e){ st.phase='idle'; st.err = e && e.message==='empty' ? 'Non ho capito nessun prodotto: riprova con più dettagli.' : askErr(e); }
    if (S.sheet && S.sheet.kind==='voice') drawSheet();
  };
  const save = () => {
    const idx = itemIndex(); let n = 0;
    for (const r of st.rows.filter(r=>r.on && r.size>0)){
      let m = idx[norm(r.name)]; if (!m || m.leftover){ const f = findItem(r.name, idx); m = f && f.unit===r.unit ? f : null; }
      let id;
      if (m && m.unit===r.unit) id = m.id;
      else { id = uid(); S.items[id] = {name:r.name, brand:'', unit:r.unit, packSize:r.size, min:0, place:r.place, openDays:r.openDays, barcodes:[], lots:[]}; idx[norm(r.name)] = {id, ...S.items[id]}; }
      addPacks(id, r.packs, r.size, r.expiry); n++;
    }
    closeSheet(); toast(n ? (n===1?'1 prodotto aggiunto in dispensa':n+' prodotti aggiunti in dispensa') : 'Niente da aggiungere');
  };
  openSheet({live:false, kind:'voice', title:'Aggiungi a voce', build(){
    const out = [ navbar('Aggiungi prodotti', lnk('Annulla', closeSheet)),
      h('div',{class:'sh-title'}, h('h2',{},'Cosa hai comprato?'), h('div',{class:'rmeta'}, h('span',{}, dict ? 'Tocca il microfono e parla, oppure scrivi' : 'Scrivilo come lo diresti a voce'))) ];
    if (st.phase!=='review'){
      out.push(h('div',{class:'voicebox'},
        h('textarea',{class:'area', id:'vo-text', placeholder:'Es. due litri di latte, un chilo di farina 00, 6 uova e due vasetti di yogurt'}, st.text||''),
        dict ? h('div',{class:'actions', style:'align-items:center'}, mic('vo-text', ()=>parse()), h('span',{class:'exp'},'Quando smetti di parlare leggo io l\'elenco')) : null));
      if (st.err) out.push(h('div',{class:'note warn', style:'margin:0'}, h('span',{}, st.err)));
      out.push(st.phase==='loading' ? h('div',{class:'status'}, h('span',{class:'spin'}),'L’AI sta preparando l\'elenco…')
        : h('button',{class:'btn fill big', disabled:!canAsk(), onclick:parse}, icon('sparkle','sm'),'Prepara l\'elenco'));
    } else {
      out.push(h('div',{class:'sec-h'}, h('span',{},'Controlla e conferma')));
      out.push(h('div',{class:'group'}, st.rows.map(r=>h('label',{class:'cell', style:'cursor:pointer'},
        h('input',{type:'checkbox', class:'check', checked:r.on, onchange:e=>{ r.on=e.target.checked; drawSheet(); }}),
        h('span',{class:'grow'}, h('span',{class:'t'}, r.name),
          h('span',{class:'s'}, (r.packs>1?r.packs+' × ':'')+(r.size>0?fmt(r.size,r.unit):'quantità da indicare')+' · '+r.place+(r.expiry?' · scade il '+fdate(r.expiry):''))),
        itemIndex()[norm(r.name)] ? h('span',{class:'tag plain'},'già in dispensa') : h('span',{class:'tag ok'},'nuovo')))));
      out.push(h('button',{class:'btn fill big', disabled:!st.rows.some(r=>r.on && r.size>0), onclick:save},'Metti in dispensa'),
        h('button',{class:'btn big', onclick:()=>{ st.phase='idle'; drawSheet(); }},'Modifica il testo'));
      out.push(h('div',{class:'sec-f'},'Le confezioni vanno nel magazzino. Le scadenze le puoi aggiungere dopo dalla scheda del prodotto.'));
    }
    return out;
  }});
}

/* ---------- leftovers ---------- */
const ymd = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fmtI = (q, it) => it && it.leftover ? nf.format(q)+(Math.abs(q-1)<1e-9?' porzione':' porzioni') : fmt(q, it.unit);
function addLeftover(recipeId, r, n){
  const name = 'Avanzi · '+r.name; const t = new Date(); t.setDate(t.getDate()+3);
  const lot = {id:uid(), state:'open', qty:n, expiry:ymd(t)};
  const ex = Object.entries(S.items).find(([,i])=>i.leftover && norm(i.name)===norm(name));
  if (ex){ const c = clone(ex[1]); c.lots = [...(c.lots||[]), lot]; put('items', ex[0], c); }
  else put('items', uid(), {name, brand:'', unit:'pz', packSize:1, min:0, place:'Frigo', openDays:0, leftover:true, recipeId, barcodes:[], lots:[lot]});
}

/* ---------- nutrition ---------- */
const nutSig = r => JSON.stringify([num(r.servings), (r.ingredients||[]).map(i=>[norm(i.name), num(i.qty), i.unit])]);
async function calcNut(id, s){
  const r = S.recipes[id]; if (!r || !canAsk()) return;
  s.nutBusy = true; drawSheet();
  const ings = (r.ingredients||[]).map(i=>'- '+i.name+(i.unit==='qb'?' q.b.':' '+i.qty+' '+i.unit)).join('\n') || '(nessuno)';
  const prompt = 'Stima i valori nutrizionali PER PORZIONE della ricetta "'+r.name+'", che è per '+(num(r.servings)||1)+' porzioni. Usa valori medi delle tabelle nutrizionali (CREA, USDA); ignora sale e acqua; per "q.b." considera una piccola quantità tipica.\n' +
    'Ingredienti totali:\n'+ings+'\nRispondi SOLO con JSON: {"kcal":numero,"protein":grammi,"carbs":grammi,"fat":grammi,"fiber":grammi,"note":"una frase breve in italiano, es. Piatto ricco di carboidrati, ottimo prima dello sport"}';
  try {
    const n = await sample.json(prompt, {modelTier:'default'});
    if (!n || !num(n.kcal)) throw new Error('empty');
    const c = clone(S.recipes[id]);
    c.nutrition = {kcal:Math.round(num(n.kcal)), protein:num(n.protein), carbs:num(n.carbs), fat:num(n.fat), fiber:num(n.fiber), note:String(n.note||'').slice(0,200), sig:nutSig(c)};
    s.nutBusy = false; put('recipes', id, c);
  } catch(e){ s.nutBusy = false; toast(e && e.message==='empty' ? 'L’AI non è riuscita a stimarli' : askErr(e)); if (S.sheet===s) drawSheet(); }
}
function nutBlock(id, r, s){
  const nut = r.nutrition; const fresh = nut && nut.sig===nutSig(r);
  return [
    h('div',{class:'sec-h'}, h('span',{},'Valori nutrizionali · a porzione'), nut?h('span',{class:'aitag'}, icon('sparkle'),'Stima'):null),
    nut ? h('div',{class:'nut'}, [['kcal','Calorie','kcal'],['protein','Proteine','g'],['carbs','Carboidrati','g'],['fat','Grassi','g']].map(([k,l,u])=>h('div',{class:'zone'}, h('span',{class:'z'}, l), h('span',{class:'v'}, nf.format(Math.round(num(nut[k])))+' '+u)))) : null,
    nut && (nut.note || nut.fiber) ? h('div',{class:'sec-f', style:'margin-top:0'}, [nut.fiber?'Fibre '+nf.format(nut.fiber)+' g.':'', nut.note||''].filter(Boolean).join(' ')) : null,
    (!nut || !fresh) ? h('button',{class:'btn tint', style:'justify-self:start', disabled:!canAsk()||s.nutBusy, onclick:()=>calcNut(id, s)}, s.nutBusy?h('span',{class:'spin'}):icon('sparkle','sm'), s.nutBusy?'Sto calcolando…':nut?'Gli ingredienti sono cambiati: ricalcola':'Calcola con l’AI') : null
  ];
}

/* ---------- share & backup ---------- */
function recipeText(r, servings){
  const f = servings/(num(r.servings)||1);
  const ings = (r.ingredients||[]).map(i=>{ const n = needOf(i, f); return '• '+i.name+' — '+(n?fmt(n.q,n.base):'q.b.'); });
  const steps = splitSteps(r.steps).map((t,k)=>(k+1)+'. '+t);
  return [r.name.toUpperCase(), [r.category, servings+(servings===1?' porzione':' porzioni'), r.minutes?r.minutes+' min':''].filter(Boolean).join(' · '), '',
    'INGREDIENTI', ...ings, '', steps.length?'PREPARAZIONE':'', ...steps].join('\n').trim();
}
function openShare(id, servings){
  const r = S.recipes[id]; if (!r) return; const text = recipeText(r, servings);
  const fname = norm(r.name).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'ricetta';
  openSheet({live:false, title:'Condividi', build(){ return [
    navbar('Condividi ricetta', lnk('Indietro', ()=>openDetail(id, servings))),
    h('div',{class:'sh-title'}, h('h2',{}, r.name), h('div',{class:'rmeta'}, h('span',{}, servings+' porzioni'))),
    h('textarea',{class:'area', id:'sh-text', readonly:true, style:'min-height:220px;font-size:0.875rem', 'aria-label':'Testo della ricetta'}, text),
    h('div',{class:'actgrid'},
      navigator.share ? h('button',{class:'btn on', onclick:()=>{ navigator.share({title:r.name, text}).catch(e=>{ if (!e || e.name!=='AbortError') toast('Condivisione non disponibile qui: usa Copia'); }); }}, icon('share'),'Condividi…') : null,
      h('button',{class:'btn'+(navigator.share?'':' on'), onclick:()=>{ const ta=document.getElementById('sh-text'); (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(()=>toast('Copiata: incollala in un messaggio')).catch(()=>{ ta.focus(); ta.select(); toast('Testo selezionato: copialo'); }); }}, icon('doc'),'Copia testo'),
      h('button',{class:'btn', onclick:async()=>{ let url; try { url = await shareLink(r); } catch(e){ toast('Non riesco a creare il link'); return; } if (navigator.share) navigator.share({title:r.name, text:r.name+': aprila per salvarla nel tuo Ricettario', url}).catch(()=>{}); else (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(()=>toast('Link copiato: mandalo a chi vuoi')).catch(()=>toast('Non riesco a copiare il link')); }}, icon('share'),'Link per un amico'),
      downloads ? h('button',{class:'btn', onclick:()=>{ downloads.save({filename:fname+'.txt', data:text}).then(()=>toast('File salvato')).catch(e=>{ if (e && e.code!=='declined') toast('Non sono riuscito a salvare il file'); }); }}, icon('download'),'Scarica file') : null)
  ]; }});
}
function backup(){
  if (!downloads){ toast('Da qui non posso salvare file'); return; }
  const data = JSON.stringify({app:'ricettario-dispensa', version:1, at:new Date().toISOString(), items:S.items, recipes:S.recipes, plan:S.plan}, null, 1);
  downloads.save({filename:'ricettario-backup-'+todayISO()+'.json', data}).then(()=>toast('Backup salvato')).catch(e=>{
    const c = e && e.code; if (c==='declined') return;
    toast(c==='host_unavailable' ? 'Da questa app non posso salvare file: apri il Ricettario dal browser' : 'Backup non riuscito'); });
}
async function restore(file){
  let o; try { o = JSON.parse(await file.text()); } catch(e){ toast('Questo file non è un backup valido'); return; }
  if (!o || o.app!=='ricettario-dispensa' || typeof o.items!=='object' || typeof o.recipes!=='object'){ toast('Questo file non è un backup del Ricettario'); return; }
  const ni = Object.keys(o.items||{}).length, nr = Object.keys(o.recipes||{}).length;
  openSheet({live:false, title:'Ripristina', build(){ return [
    navbar('Ripristina backup', lnk('Annulla', closeSheet)),
    h('div',{class:'sh-title'}, h('h2',{},'Ripristinare il backup?'), h('div',{class:'rmeta'}, h('span',{}, 'Del '+(o.at?new Date(o.at).toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'}):'—')))),
    h('div',{class:'group'}, h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'t'}, nr+(nr===1?' ricetta':' ricette')+' e '+ni+(ni===1?' prodotto':' prodotti')), h('span',{class:'s'},'Le voci uguali vengono sostituite con quelle del backup, le altre restano.')))),
    h('button',{class:'btn fill big', onclick:()=>{
      for (const [id,it] of Object.entries(o.items||{})) if (it && it.name) put('items', id, it);
      for (const [id,r] of Object.entries(o.recipes||{})) if (r && r.name) put('recipes', id, r);
      if (o.plan && typeof o.plan==='object'){ S.plan = {...o.plan, planned:o.plan.planned||[], extra:o.plan.extra||[], checked:o.plan.checked||{}, week:o.plan.week||{}}; savePlan(); }
      closeSheet(); toast('Backup ripristinato'); }},'Ripristina'),
  ]; }});
}

/* ---------- expiry alerts ---------- */
function alerts(){
  return Object.entries(S.items).map(([id,it])=>({id,...it, d:daysUntil(nearest(it.lots||[]))}))
    .filter(i=>i.d!=null && i.d<=2 && total(i)>0).sort((a,b)=>a.d-b.d || a.name.localeCompare(b.name,'it'));
}
const dLabel = d => d<0?'scaduto':d===0?'oggi':d===1?'domani':'tra '+d+' gg';
function alertCard(recipes){
  const al = alerts(); if (!al.length) return null;
  const sugg = recipes.filter(r=>r.st.missing===0 && r.st.expiring)[0];
  const bad = al.some(i=>i.d<0);
  return h('div',{class:'alert'+(bad?' bad':'')},
    h('div',{class:'ah'}, h('span',{class:'aic'}, icon('bell')),
      h('div',{class:'grow', style:'display:grid'}, h('b',{}, bad?'Controlla la dispensa':'Da usare presto'), h('span',{class:'s'}, bad?'Qualcosa è già scaduto':'Usali prima che scadano'))),
    h('div',{class:'chips', style:'flex-wrap:wrap'}, al.slice(0,8).map(i=>h('button',{class:'chip '+(i.d<0?'bad':'warn'), onclick:()=>openItem(i.id)}, (i.leftover?i.name.replace(/^Avanzi · /,'Avanzi di '):i.name)+' · '+dLabel(i.d)))),
    h('div',{class:'actions'},
      sugg ? h('button',{class:'btn sm tint', onclick:()=>openDetail(sugg.id)}, icon('pot','sm'),'Prova: '+sugg.name) : null,
      h('button',{class:'btn sm', onclick:()=>openIdeas()}, icon('sparkle','sm'),'Idee per usarli')));
}

/* ---------- barcode scanning ---------- */
let zxingP = null;
function loadZXing(){
  if (window.ZXing) return Promise.resolve(window.ZXing);
  if (!zxingP) zxingP = new Promise((res, rej) => { const sc=document.createElement('script'); sc.src='https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js'; sc.onload=()=>window.ZXing?res(window.ZXing):rej(new Error('zxing')); sc.onerror=()=>{ zxingP=null; rej(new Error('zxing')); }; document.head.append(sc); });
  return zxingP;
}
function loadImg(file){ return new Promise((res, rej)=>{ const url=URL.createObjectURL(file); const im=new Image(); im.onload=()=>res({im,url}); im.onerror=()=>{ URL.revokeObjectURL(url); rej(new Error('img')); }; im.src=url; }); }
function toCanvas(im, rot, maxSide){
  const k = Math.min(1, maxSide/Math.max(im.naturalWidth, im.naturalHeight));
  const w = Math.round(im.naturalWidth*k), hgt = Math.round(im.naturalHeight*k);
  const c = document.createElement('canvas'); const ctx = c.getContext('2d');
  if (rot){ c.width=hgt; c.height=w; ctx.translate(hgt/2,w/2); ctx.rotate(Math.PI/2); ctx.drawImage(im,-w/2,-hgt/2,w,hgt); }
  else { c.width=w; c.height=hgt; ctx.drawImage(im,0,0,w,hgt); }
  return c;
}
async function decodeBarcode(im){
  if ('BarcodeDetector' in window){
    try { const det = new window.BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e','code_128','data_matrix','qr_code']}); const r = await det.detect(im); if (r && r[0]) return r[0].rawValue; } catch(e){}
  }
  let Z; try { Z = await loadZXing(); } catch(e){ return null; }
  const hints = new Map(); hints.set(Z.DecodeHintType.TRY_HARDER, true);
  hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.EAN_13, Z.BarcodeFormat.EAN_8, Z.BarcodeFormat.UPC_A, Z.BarcodeFormat.UPC_E, Z.BarcodeFormat.CODE_128, Z.BarcodeFormat.DATA_MATRIX, Z.BarcodeFormat.QR_CODE]);
  const reader = new Z.MultiFormatReader(); reader.setHints(hints);
  for (const [rot, side] of [[0,1600],[1,1600],[0,900],[1,900]]){
    try { const c = toCanvas(im, rot, side); const bmp = new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(c))); return reader.decode(bmp).getText(); } catch(e){ try{ reader.reset(); }catch(_){} }
  }
  return null;
}
/* GS1 codes (DataMatrix / GS1-128) can carry the product code (01) and the expiry date (17 = YYMMDD). Plain EAN codes carry no date. */
function parseGS1(raw){
  const s = String(raw||'').replace(/^\]\w\d/,'').replace(/[()]/g,'');
  const m01 = s.match(/^01(\d{14})/);
  if (!m01) return {code:String(raw||'').replace(/\D/g,''), expiry:''};
  const rest = s.slice(16); const m17 = rest.match(/(?:^|\x1d|\D)?17(\d{2})(\d{2})(\d{2})/);
  let expiry = '';
  if (m17){ const y=2000+Number(m17[1]), mo=Number(m17[2]); let d=Number(m17[3]); if (mo>=1 && mo<=12){ if (!d) d=new Date(y,mo,0).getDate(); expiry = y+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0'); } }
  return {code:m01[1].replace(/^0/,''), expiry};
}
async function askProduct(file){
  const names = Object.values(S.items).map(i=>i.name).slice(0,200).join(', ') || '(nessuno)';
  const prompt = 'Sei l\'assistente di un\'app per la dispensa di casa. Oggi è '+todayISO()+'. La foto mostra un prodotto alimentare confezionato, il suo codice a barre o la data di scadenza.\n' +
    'Rispondi SOLO con un oggetto JSON con queste chiavi:\n' +
    '"barcode": le cifre del codice a barre se leggibili, altrimenti "";\n' +
    '"name": il nome generico dell\'ingrediente in italiano, come lo scriverebbe chi cucina (es. "Farina 00", "Latte intero", "Passata di pomodoro"), oppure "";\n' +
    '"brand": la marca, o "";\n' +
    '"qty": il contenuto netto di UNA confezione come numero (converti kg in g e l in ml), o 0;\n' +
    '"unit": "g", "ml" oppure "pz";\n' +
    '"place": "Dispensa", "Frigo" o "Freezer", dove si conserva prima di aprirlo;\n' +
    '"openDays": per quanti giorni si conserva una volta aperto (es. latte fresco 3, passata 5, yogurt 2, affettati 3); 0 se non cambia (pasta, farina, zucchero);\n' +
    '"expiry": la data di scadenza stampata ("da consumarsi entro", "preferibilmente entro", "scad.", "exp") nel formato YYYY-MM-DD, oppure "" se non è visibile. Se c\'è solo mese e anno usa l\'ultimo giorno del mese; anno a due cifre = 20xx.\n' +
    'Ingredienti già in dispensa: ' + names + '. Se il prodotto è uno di questi, usa esattamente quel nome.';
  return await sample.json(prompt, {images:[await shrink(file, 1600)]});
}
async function askExpiry(file){
  const prompt = 'Oggi è '+todayISO()+'. Nella foto c\'è la confezione di un prodotto alimentare. Trova la data di scadenza stampata (cerca scritte come "da consumarsi entro", "da consumarsi preferibilmente entro", "scad.", "TMC", "exp", "best before", oppure una data isolata come 12/03/27 o 03 2027).\n' +
    'Rispondi SOLO con JSON: {"expiry":"YYYY-MM-DD oppure stringa vuota se non la trovi"}. Se c\'è solo mese e anno usa l\'ultimo giorno del mese; anno a due cifre = 20xx. Non confondere con la data di produzione o il lotto.';
  const r = await sample.json(prompt, {images:[await shrink(file, 1600)]});
  const e = String(r && r.expiry || ''); return /^\d{4}-\d{2}-\d{2}$/.test(e) ? e : '';
}

/* Open Food Facts: free product database, no key needed. Returns a guess for the "new product" form, or null. */
async function offLookup(code){
  code = String(code||'').replace(/\D/g,''); if (code.length<8 || !navigator.onLine) return null;
  const ctl = new AbortController(); const t = setTimeout(()=>ctl.abort(), 8000);
  try {
    const r = await fetch('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields=product_name,product_name_it,generic_name_it,brands,quantity,product_quantity,product_quantity_unit,image_front_small_url,image_small_url,image_front_url', {signal:ctl.signal});
    if (!r.ok) return null; const j = await r.json(); const p = j && j.status===1 && j.product; if (!p) return null;
    const name = String(p.product_name_it || p.product_name || p.generic_name_it || '').trim(); if (!name) return null;
    let qty = Number(p.product_quantity)||0, unit = String(p.product_quantity_unit||'').toLowerCase();
    if (!qty || !unit){ const m = String(p.quantity||'').toLowerCase().replace(',','.').match(/([\d.]+)\s*(kg|g|gr|ml|cl|l|lt)\b/); if (m){ qty = Number(m[1]); unit = m[2]; } }
    if (unit==='kg'){ qty*=1000; unit='g'; } else if (unit==='gr') unit='g'; else if (unit==='l' || unit==='lt'){ qty*=1000; unit='ml'; } else if (unit==='cl'){ qty*=10; unit='ml'; }
    if (!['g','ml'].includes(unit)){ unit = 'pz'; qty = qty || 1; }
    return { name: name.charAt(0).toUpperCase()+name.slice(1), brand: String(p.brands||'').split(',')[0].trim(), qty: Math.round(qty*10)/10, unit, img: offImg(p) };
  } catch(e){ return null; } finally { clearTimeout(t); }
}

function openScan(){
  const st = {phase:'idle', code:'', img:null, found:null, guess:null, err:'', viaClaude:false, expiry:'', expSrc:'', expBusy:false, draft:null};
  let ctl = {dead:false};
  const setExp = (e, src) => { st.expiry = e; st.expSrc = src; ['sf-e','sn-e'].forEach(id=>{ const el=document.getElementById(id); if (el) el.value = e; }); };
  const readExpiry = async (file) => {
    if (!canAsk() || !sampleImages) return;
    const me = ctl; st.expBusy = true; drawSheet();
    try { const e = await askExpiry(file); if (me.dead) return; st.expBusy=false; if (e){ setExp(e, 'foto'); } else st.expNote = 'Non ho trovato la scadenza nella foto.'; }
    catch(err){ if (me.dead) return; st.expBusy=false; st.expNote = askErr(err); }
    if (S.sheet && S.sheet.kind==='scan') drawSheet();
  };
  const go = async (file) => {
    ctl.dead = true; ctl = {dead:false}; const me = ctl;
    if (st.img) URL.revokeObjectURL(st.img);
    Object.assign(st, {phase:'reading', err:'', found:null, guess:null, code:'', viaClaude:false, viaOff:false, expiry:'', expSrc:'', expNote:'', expBusy:false, draft:null});
    let im; try { const r = await loadImg(file); im=r.im; st.img=r.url; } catch(e){ st.phase='idle'; st.err='Non riesco ad aprire questa immagine.'; drawSheet(); return; }
    drawSheet();
    const raw = await decodeBarcode(im); if (me.dead) return;
    if (raw){ scanBeep(); const g = parseGS1(raw); st.code = g.code; if (g.expiry) setExp(g.expiry, 'codice'); const f = byBarcode(g.code);
      if (f){ st.found=f.id; st.phase='found'; drawSheet(); if (!st.expiry) readExpiry(file); return; }
      st.phase='off'; drawSheet(); const o = await offLookup(g.code); if (me.dead) return;
      if (o){ st.guess=o; st.viaOff=true; st.phase='new'; drawSheet(); if (!st.expiry) readExpiry(file); return; } }
    if (canAsk() && sampleImages){
      st.phase='claude'; drawSheet();
      try {
        const g = await askProduct(file); if (me.dead) return;
        const bc = String(g.barcode||'').replace(/\D/g,'');
        const ex = /^\d{4}-\d{2}-\d{2}$/.test(String(g.expiry||'')) ? g.expiry : '';
        if (ex && !st.expiry) setExp(ex, 'foto');
        if (!st.code && bc){ st.code = bc; const f = byBarcode(bc); if (f){ st.found=f.id; st.phase='found'; drawSheet(); return; } }
        st.guess = g; st.viaClaude = true;
      } catch(e){ if (me.dead) return; st.err = askErr(e)+' Compila tu i dati.'; }
    } else if (!raw){ st.err = 'Non ho trovato un codice a barre leggibile. Riprova con una foto più vicina e a fuoco, oppure scrivi il codice.'; }
    st.phase='new'; drawSheet();
  };
  const lookup = () => {
    const el = document.getElementById('sc-code'); const code = String(el.value||'').replace(/\D/g,''); if (!code) return;
    const g = parseGS1(code); st.code = g.code; st.err=''; st.guess=null; st.draft=null; if (g.expiry) setExp(g.expiry,'codice');
    const f = byBarcode(g.code); if (f){ st.found=f.id; st.phase='found'; drawSheet(); return; }
    st.phase='off'; drawSheet(); const me = ctl;
    offLookup(g.code).then(o=>{ if (me.dead || st.phase!=='off') return; if (o){ st.guess=o; st.viaOff=true; } st.phase='new'; drawSheet(); });
  };
  const expRow = (id) => [
    h('div',{class:'frow'}, h('label',{for:id},'Scadenza'), h('input',{type:'date', id, value:st.expiry})),
    quickExp(id, v=>{ st.expiry=v; st.expSrc=''; st.expNote=''; }),
    h('div',{class:'cell', style:'min-height:40px'},
      st.expBusy ? h('span',{class:'status', style:'font-size:0.875rem;font-weight:500'}, h('span',{class:'spin'}),'Leggo la scadenza dalla foto…')
      : h('span',{class:'s', style:'flex:1'}, st.expiry && st.expSrc ? (st.expSrc==='codice'?'Letta dal codice a barre':'Letta dalla foto dall’AI')+': controlla che sia giusta' : (st.expNote || 'La data è su un altro lato? Fotografala.')),
      canAsk() && sampleImages && !st.expBusy ? h('button',{class:'btn sm tint', onclick:()=>document.getElementById('sc-exp').click()}, icon('camera','sm'),'Foto scadenza') : null)];
  openSheet({live:false, kind:'scan', title:'Scansiona', cleanup(){ ctl.dead=true; if (st.img) URL.revokeObjectURL(st.img); }, build(){
    const fileIn = h('input',{type:'file', accept:'image/*', capture:'environment', hidden:true, id:'sc-file', onchange:e=>{ const f=e.target.files&&e.target.files[0]; if (f) go(f); e.target.value=''; }});
    const expIn = h('input',{type:'file', accept:'image/*', capture:'environment', hidden:true, id:'sc-exp', onchange:e=>{ const f=e.target.files&&e.target.files[0]; if (f){ st.expNote=''; readExpiry(f); } e.target.value=''; }});
    const out = [ navbar('Scansiona'), fileIn, expIn ];
    if (st.phase==='idle' || st.phase==='found' || st.phase==='new'){
      out.push(h('button',{class:'drop', onclick:()=>fileIn.click(), ondragover:e=>e.preventDefault(), ondrop:e=>{ e.preventDefault(); const f=e.dataTransfer.files[0]; if(f) go(f); }},
        h('span',{class:'ic'}, icon('scan')), h('b',{}, st.phase==='idle'?'Fotografa il codice a barre':'Scansiona un altro prodotto'), h('span',{style:'font-size:0.875rem'},'Se nella foto si vede anche la scadenza, la leggo io')));
    }
    if (st.img && st.phase!=='idle') out.push(h('img',{class:'preview', src:st.img, alt:'Foto del prodotto'}));
    if (st.phase==='reading') out.push(h('div',{class:'status'}, h('span',{class:'spin'}),'Leggo il codice a barre…'));
    if (st.phase==='off') out.push(h('div',{class:'status'}, h('span',{class:'spin'}),'Cerco il prodotto su Open Food Facts…'));
    if (st.phase==='claude') out.push(h('div',{class:'status'}, h('span',{class:'spin'}),'Prodotto nuovo: L’AI lo sta riconoscendo…'));
    if (st.err) out.push(h('div',{class:'note warn', style:'margin:0'}, h('span',{}, st.err)));
    if (st.phase==='idle') out.push(
      h('div',{class:'sec-h'}, h('span',{},'Oppure scrivi il codice')),
      h('div',{class:'group'}, h('div',{class:'cell'},
        h('input',{type:'text', id:'sc-code', inputmode:'numeric', placeholder:'Es. 8001234567890', 'aria-label':'Codice a barre', style:'flex:1;border:0;background:transparent;outline:0;padding:6px 0;min-width:0', onkeydown:e=>{ if(e.key==='Enter') lookup(); }}),
        h('button',{class:'btn sm', onclick:lookup},'Cerca'))),
      h('div',{class:'sec-f'},'Funziona anche con un lettore di codici a barre collegato al computer.'));
    if (st.phase==='found'){
      const it = S.items[st.found];
      if (it) out.push(
        h('div',{class:'group withico'}, h('div',{class:'cell'}, h('span',{class:'ico', style:'--h:'+hueOf(it.name)}, it.name.charAt(0).toUpperCase()),
          h('span',{class:'grow'}, h('span',{class:'t'}, it.name), h('span',{class:'s'}, 'Riconosciuto · ora ne hai '+fmt(total(it),it.unit))), h('span',{class:'tag ok'},'Trovato'))),
        h('div',{class:'group'},
          h('div',{class:'frow'}, h('label',{for:'sf-n'},'Confezioni'), h('input',{type:'number', id:'sf-n', min:'1', step:'1', value:'1'})),
          ...expRow('sf-e')),
        h('button',{class:'btn fill big', onclick:()=>{ const size=num(it.packSize); if(size<=0){ openItem(st.found); return; } const n=Math.max(1,Math.round(num(document.getElementById('sf-n').value)));
          addPacks(st.found,n,size,document.getElementById('sf-e').value); toast(it.name+': '+n+(n===1?' confezione':' confezioni')+' in magazzino'); Object.assign(st,{phase:'idle',found:null,expiry:'',expSrc:'',expNote:''}); drawSheet(); }}, 'Aggiungi al magazzino'),
        h('div',{class:'actions'}, h('button',{class:'btn', style:'flex:1', disabled:!sealed(it).length, onclick:()=>{ openPack(st.found); st.phase='idle'; drawSheet(); }},'Aprine una'), h('button',{class:'btn', style:'flex:1', disabled:!(it.lots||[]).length, onclick:()=>{ finishPack(st.found); st.phase='idle'; drawSheet(); }},'Finita una'), h('button',{class:'btn', style:'flex:1', onclick:()=>openItem(st.found)},'Dettagli')));
    }
    if (st.phase==='new'){
      const g = st.guess || {}; const names = Object.values(S.items).map(i=>i.name).sort((a,b)=>a.localeCompare(b,'it'));
      const d = st.draft = st.draft || {name:g.name||'', brand:g.brand||'', size:num(g.qty)||'', unit:['g','ml','pz'].includes(g.unit)?g.unit:'g', place:placesList().includes(g.place)?g.place:'Dispensa', openDays:Math.round(num(g.openDays))||''};
      const match = itemIndex()[norm(d.name)];
      const hint = () => { const m=itemIndex()[norm(d.name)]; return m ? 'Già in dispensa: lo aggiungo a "'+m.name+'"' : 'Creo un nuovo ingrediente'; };
      out.push(
        h('div',{style:'display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:0 4px'}, h('b',{}, st.viaClaude||st.viaOff?'Ecco cosa ho riconosciuto':'Prodotto nuovo'), st.viaClaude?h('span',{class:'aitag'}, icon('sparkle'),'AI'):st.viaOff?h('span',{class:'aitag'},'Open Food Facts'):null, st.code?h('span',{class:'code'}, st.code):null),
        h('datalist',{id:'dl-scan'}, names.map(n=>h('option',{value:n}))),
        h('div',{class:'group'},
          h('div',{class:'frow stackf'}, h('label',{for:'sn-name'},'Ingrediente'), h('input',{type:'text', id:'sn-name', list:'dl-scan', value:d.name, placeholder:'Es. Farina 00', oninput:e=>{ d.name=e.target.value; const el=document.getElementById('sn-hint'); if(el) el.textContent=hint(); }})),
          h('div',{class:'frow'}, h('label',{for:'sn-brand'},'Marca'), h('input',{type:'text', id:'sn-brand', value:d.brand, placeholder:'Facoltativa', oninput:e=>{d.brand=e.target.value;}})),
          h('div',{class:'frow'}, h('label',{for:'sn-size'},'Contenuto'), h('input',{type:'number', id:'sn-size', min:'0', step:'any', value:String(d.size), placeholder:'Es. 500', oninput:e=>{d.size=e.target.value;}})),
          h('div',{class:'frow'}, h('label',{for:'sn-unit'},'Unità'), h('select',{id:'sn-unit', onchange:e=>{d.unit=e.target.value;}}, [['g','grammi'],['ml','millilitri'],['pz','pezzi']].map(([v,t])=>h('option',{value:v, selected:d.unit===v}, t)))),
          h('div',{class:'frow'}, h('label',{for:'sn-place'},'Dove'), h('select',{id:'sn-place', onchange:e=>{d.place=e.target.value;}}, placesFor(d.place).map(p=>h('option',{value:p, selected:d.place===p}, p)))),
          h('div',{class:'frow'}, h('label',{for:'sn-od'},'Aperto dura (giorni)'), h('input',{type:'number', id:'sn-od', min:'0', step:'1', value:String(d.openDays), placeholder:'—', oninput:e=>{d.openDays=e.target.value;}})),
          h('div',{class:'frow'}, h('label',{for:'sn-n'},'Confezioni'), h('input',{type:'number', id:'sn-n', min:'1', step:'1', value:'1'})),
          ...expRow('sn-e')),
        h('div',{class:'sec-f', id:'sn-hint', style:'margin-top:-6px'}, match ? 'Già in dispensa: lo aggiungo a "'+match.name+'"' : 'Creo un nuovo ingrediente'),
        h('button',{class:'btn fill big', onclick:()=>{
          const name = d.name.trim(); if (!name){ toast('Scrivi il nome dell\'ingrediente'); return; }
          const size = num(d.size); if (size<=0){ toast('Indica il contenuto di una confezione'); return; }
          const n = Math.max(1, Math.round(num(document.getElementById('sn-n').value))); const exp = document.getElementById('sn-e').value;
          const m = itemIndex()[norm(name)]; let id;
          if (m){ id = m.id; const c = clone(S.items[id]);
            if (c.unit!==d.unit){ toast(m.name+' è segnato in '+c.unit+': correggi l\'unità'); return; }
            c.barcodes = [...new Set([...(c.barcodes||[]), ...(st.code?[st.code]:[])])]; if (!c.brand && d.brand.trim()) c.brand = d.brand.trim(); if (!num(c.openDays) && num(d.openDays)) c.openDays = Math.round(num(d.openDays)); if (!c.img && st.guess && st.guess.img) c.img = st.guess.img; S.items[id] = c; }
          else { id = uid(); S.items[id] = {name, brand:d.brand.trim(), unit:d.unit, packSize:size, min:0, place:d.place, openDays:Math.round(num(d.openDays)), barcodes:st.code?[st.code]:[], img:(st.guess&&st.guess.img)||'', lots:[]}; }
          addPacks(id, n, size, exp);
          toast(name+': '+n+(n===1?' confezione':' confezioni')+' in magazzino'); Object.assign(st,{phase:'idle',guess:null,draft:null,code:'',expiry:'',expSrc:'',expNote:''}); drawSheet();
        }}, 'Salva e metti in magazzino'));
    }
    return out;
  }});
}

/* ---------- editors ---------- */
function openItemEditor(id){
  const d = id ? clone(S.items[id]) : {name:'', brand:'', unit:'g', packSize:'', min:'', openDays:'', place:'Dispensa', lots:[], barcodes:[]};
  d.lots = d.lots||[]; d.barcodes = d.barcodes||[]; d.place = d.place||'Dispensa';
  const save = () => {
    const name=String(d.name||'').trim(); if(!name){ toast('Dai un nome all\'ingrediente'); return; }
    const dup=itemIndex()[norm(name)]; if(dup && dup.id!==id){ toast('Esiste già un ingrediente con questo nome'); return; }
    const out={name, brand:String(d.brand||'').trim(), unit:d.unit, packSize:num(d.packSize), min:num(d.min), openDays:Math.round(num(d.openDays)), place:d.place, barcodes:d.barcodes,
      lots:d.lots.filter(l=>num(l.qty)>0).map(l=>({id:l.id||uid(), state:l.state==='sealed'?'sealed':'open', qty:num(l.qty), expiry:l.expiry||''}))};
    if (d.example) out.example = true;
    const nid = id||uid(); put('items', nid, out); toast('Salvato'); openItem(nid);
  };
  openSheet({live:false, title:'Ingrediente', build(){
    const lots = d.lots.slice().sort((a,b)=>((a.state==='sealed')-(b.state==='sealed')) || byExpiry(a,b));
    const lotRow = l => h('div',{class:'lotrow'},
      h('select',{'aria-label':'Zona', onchange:e=>{l.state=e.target.value;}}, h('option',{value:'sealed', selected:l.state==='sealed'},'Chiusa'), h('option',{value:'open', selected:l.state!=='sealed'},'Aperta')),
      h('input',{type:'number', min:'0', step:'any', 'aria-label':'Quantità', value:String(l.qty), oninput:e=>{l.qty=num(e.target.value);}}),
      h('input',{type:'date', 'aria-label':'Scadenza', value:l.expiry||'', oninput:e=>{l.expiry=e.target.value;}}),
      h('button',{class:'del', 'aria-label':'Elimina confezione', onclick:()=>{ d.lots=d.lots.filter(x=>x!==l); drawSheet(); }}, icon('x')));
    return [ navbar(id?'Modifica':'Nuovo ingrediente', lnk('Annulla', ()=>id?openItem(id):closeSheet()), lnk(id?'Fine':'Salva', save, true)),
      h('div',{class:'group'},
        h('div',{class:'frow stackf'}, h('label',{for:'i-name'},'Nome'), h('input',{type:'text', id:'i-name', value:d.name, placeholder:'Es. Farina 00', oninput:e=>{d.name=e.target.value;}})),
        h('div',{class:'frow'}, h('label',{for:'i-brand'},'Marca'), h('input',{type:'text', id:'i-brand', value:d.brand||'', placeholder:'Facoltativa', oninput:e=>{d.brand=e.target.value;}})),
        h('div',{class:'frow'}, h('label',{for:'i-place'},'Dove lo tieni'), h('select',{id:'i-place', onchange:e=>{d.place=e.target.value;}}, placesFor(d.place).map(p=>h('option',{value:p, selected:d.place===p}, p)))),
        h('div',{class:'frow'}, h('label',{for:'i-unit'},'Unità'), h('select',{id:'i-unit', onchange:e=>{d.unit=e.target.value; drawSheet();}}, [['g','grammi'],['ml','millilitri'],['pz','pezzi']].map(([v,t])=>h('option',{value:v, selected:d.unit===v}, t)))),
        h('div',{class:'frow'}, h('label',{for:'i-pack'},'Confezione da ('+d.unit+')'), h('input',{type:'number', id:'i-pack', min:'0', step:'any', value:String(d.packSize||''), placeholder:'Es. 1000', oninput:e=>{d.packSize=num(e.target.value);}})),
        h('div',{class:'frow'}, h('label',{for:'i-min'},'Scorta minima'), h('input',{type:'number', id:'i-min', min:'0', step:'any', value:String(d.min||''), placeholder:'Nessuna', oninput:e=>{d.min=num(e.target.value);}})),
        h('div',{class:'frow'}, h('label',{for:'i-od'},'Aperto dura (giorni)'), h('input',{type:'number', id:'i-od', min:'0', step:'1', value:String(d.openDays||''), placeholder:'—', oninput:e=>{d.openDays=num(e.target.value);}}))),
      h('div',{class:'sec-f'},'Sotto la scorta minima l\'ingrediente finisce da solo nella lista della spesa. "Aperto dura" accorcia la scadenza quando apri una confezione (es. latte: 3 giorni).'),
      h('div',{class:'sec-h'}, h('span',{},'Confezioni · '+lots.length)),
      h('div',{class:'group'},
        lots.length ? [h('div',{class:'lotrow', style:'font-size:0.75rem;color:var(--ink2);text-transform:uppercase;letter-spacing:.03em;font-weight:600'}, h('span',{},'Stato'), h('span',{},'Quantità'), h('span',{},'Scadenza'), h('span',{})), ...lots.map(lotRow)] : h('div',{class:'cell'}, h('span',{class:'s'},'Nessuna confezione: risulta esaurito.')),
        h('button',{class:'cell', style:'color:var(--accent)', onclick:()=>{ d.lots.push({id:uid(), state:'sealed', qty:num(d.packSize)||0, expiry:''}); drawSheet(); }}, icon('plus'), h('span',{class:'t'},'Aggiungi confezione'))),
      d.barcodes.length ? [h('div',{class:'sec-h'}, h('span',{},'Codici a barre')), h('div',{class:'group'}, d.barcodes.map(c=>h('div',{class:'cell'}, h('span',{class:'code', style:'flex:1;background:none;padding:0'}, c), h('button',{class:'btn sm plain red', onclick:()=>{ d.barcodes=d.barcodes.filter(x=>x!==c); drawSheet(); }},'Scollega'))))] : null,
      id ? h('div',{class:'group', style:'margin-top:10px'}, h('button',{class:'cell', style:'color:var(--red);justify-content:center', onclick:()=>confirmBox('Eliminare '+(d.name||'questo ingrediente')+'?', 'Lo tolgo dalle scorte. Le ricette non vengono toccate.', ()=>{ del('items',id); closeSheet(); toast('Ingrediente eliminato'); })},'Elimina ingrediente')) : null
    ];
  }});
}

function openRecipeEditor(id, preset){
  const base = id ? clone(S.recipes[id]) : (preset || {name:'', category:'Primi', tags:[], servings:2, minutes:'', ingredients:[{name:'',qty:'',unit:'g'}], steps:''});
  const d = base; d.tagText = (d.tags||[]).join(', '); d.ingredients = d.ingredients||[];
  d.stepList = splitSteps(d.steps).map(t=>({t})); if (!d.stepList.length) d.stepList = [{t:''}];
  let improving = false, prevSteps = null;
  let newPhoto = preset && preset._photo || null, newPhotoUrl = newPhoto ? URL.createObjectURL(newPhoto) : '', removePhoto = false, saving = false;
  const names = Object.values(S.items).map(i=>i.name).sort((a,b)=>a.localeCompare(b,'it'));
  const save = async () => {
    if (saving) return;
    const name=String(d.name||'').trim(); if(!name){ toast('Dai un nome alla ricetta'); return; }
    const out={name, category:d.category, tags:[...new Set(d.tagText.split(',').map(t=>t.trim().toLowerCase().replace(/^#/,'')).filter(Boolean))],
      servings:Math.max(1,Math.round(num(d.servings))||1), minutes:Math.round(num(d.minutes))||0,
      ingredients:d.ingredients.filter(i=>String(i.name).trim()).map(i=>({name:String(i.name).trim(), qty:i.unit==='qb'?0:num(i.qty), unit:i.unit})), steps:d.stepList.map(s=>String(s.t).trim()).filter(Boolean).join('\n')};
    for (const k of ['example','favorite','cookedCount','lastCooked','photoId','photoUrl','nutrition']) if (d[k]!=null && d[k]!=='') out[k]=d[k];
    if (removePhoto){ if (assets && d.photoId) assets.delete(d.photoId).catch(()=>{}); delete out.photoId; delete out.photoUrl; }
    if (newPhoto){
      if (!assets){ toast('Il salvataggio delle foto non è disponibile qui'); }
      else { saving = true; drawSheet();
        try { const blob = await shrink(newPhoto, 1400); const res = await assets.upload(blob, {type:'image/jpeg'});
          if (d.photoId) assets.delete(d.photoId).catch(()=>{});
          out.photoId = res.id; out.photoUrl = res.url; }
        catch(e){ saving=false; toast(e && e.code==='too_large' ? 'Foto troppo grande' : 'Non sono riuscito a caricare la foto'); drawSheet(); return; } }
    }
    const nid=id||uid(); if (newPhotoUrl) URL.revokeObjectURL(newPhotoUrl); put('recipes', nid, out); toast('Ricetta salvata'); openDetail(nid);
  };
  const improve = async () => {
    if (!canAsk() || improving) return; improving = true; drawSheet();
    const ings = d.ingredients.filter(i=>String(i.name).trim()).map(i=>'- '+i.name+(i.unit==='qb'?' q.b.':' '+i.qty+' '+i.unit)).join('\n') || '(non indicati)';
    const cur = d.stepList.map(s=>String(s.t).trim()).filter(Boolean).join('\n');
    const prompt = 'Riscrivi il procedimento di questa ricetta ("'+(d.name||'ricetta')+'", '+(num(d.servings)||2)+' porzioni) in passaggi chiari, uno per azione, in italiano semplice. ' +
      'Nel testo indica la quantità di un ingrediente quando lo usi, i tempi in minuti scritti come "per 10 minuti", il fuoco (basso, medio, alto) e come capire quando è pronto. ' +
      'Non aggiungere ingredienti oltre a sale, pepe, olio e acqua. Massimo 12 passaggi.\nIngredienti:\n'+ings+'\nProcedimento attuale:\n'+(cur||'(vuoto: scrivilo tu)')+'\nRispondi SOLO con JSON: {"steps":["...","..."]}';
    try { const r = await sample.json(prompt, {modelTier:'default'}); const list = Array.isArray(r&&r.steps) ? r.steps.map(String).map(s=>s.trim()).filter(Boolean) : [];
      if (!list.length) throw new Error('empty'); prevSteps = d.stepList; d.stepList = list.map(t=>({t})); toast('Procedimento migliorato: controllalo'); }
    catch(e){ toast(e && e.message==='empty' ? 'L’AI non ha proposto passaggi' : askErr(e)); }
    improving = false; if (S.sheet && S.sheet.kind==='redit') drawSheet();
  };
  const moveStep = (i, j) => { const a = d.stepList; [a[i], a[j]] = [a[j], a[i]]; drawSheet(); };
  openSheet({live:false, kind:'redit', title:'Ricetta', build(){
    const ingRow = (ing) => h('div',{class:'ingrow'},
      h('input',{type:'text', list:'dl-items', placeholder:'Ingrediente', 'aria-label':'Ingrediente', value:ing.name, oninput:e=>{
        ing.name=e.target.value; const it=itemIndex()[norm(ing.name)];
        if (it){ const sel=e.target.parentNode.querySelector('select'); const ok={g:['g','kg'],ml:['ml','l'],pz:['pz']}[it.unit]||[]; if(!ok.includes(ing.unit)&&ing.unit!=='qb'&&!XUNITS[ing.unit]){ ing.unit=it.unit; sel.value=it.unit; } }
      }}),
      h('input',{type:'number', min:'0', step:'any', placeholder:'Qtà', 'aria-label':'Quantità', value:String(ing.qty??''), oninput:e=>{ing.qty=e.target.value;}}),
      h('select',{'aria-label':'Unità', onchange:e=>{ing.unit=e.target.value;}}, ['g','kg','ml','l','pz','qb','cucchiaio','cucchiaino','tazza','bicchiere','oz','lb','floz'].map(u=>h('option',{value:u, selected:ing.unit===u}, u==='qb'?'q.b.':XUNITS[u]?XUNITS[u].label:u))),
      h('button',{class:'del', 'aria-label':'Togli ingrediente', onclick:()=>{ d.ingredients=d.ingredients.filter(x=>x!==ing); drawSheet(); }}, icon('x')));
    const curPhoto = newPhotoUrl || (!removePhoto && photoSrc(d)) || '';
    const photoIn = h('input',{type:'file', accept:'image/*', hidden:true, id:'r-photo', onchange:e=>{ const f=e.target.files&&e.target.files[0]; if (f){ if (newPhotoUrl) URL.revokeObjectURL(newPhotoUrl); newPhoto=f; newPhotoUrl=URL.createObjectURL(f); removePhoto=false; drawSheet(); } e.target.value=''; }});
    return [ navbar(id?'Modifica ricetta':'Nuova ricetta', lnk('Annulla', ()=>{ if (newPhotoUrl) URL.revokeObjectURL(newPhotoUrl); id?openDetail(id):closeSheet(); }), saving ? h('span',{class:'spin'}) : lnk('Salva', save, true)),
      preset && preset._imported ? h('div',{class:'note', style:'margin:0'}, h('span',{class:'aitag'}, icon('sparkle'),'AI'), h('span',{},'Ho letto la ricetta: controlla dosi e passaggi, poi salva.')) : null,
      h('datalist',{id:'dl-items'}, names.map(n=>h('option',{value:n}))),
      photoIn,
      curPhoto ? h('div',{class:'hero-img'}, h('img',{src:curPhoto, alt:'Foto del piatto'})) : null,
      h('div',{class:'actions'}, h('button',{class:'btn tint', onclick:()=>photoIn.click()}, icon('photo','sm'), curPhoto?'Cambia foto':'Aggiungi foto del piatto'), curPhoto?h('button',{class:'btn plain red', onclick:()=>{ if (newPhotoUrl) URL.revokeObjectURL(newPhotoUrl); newPhoto=null; newPhotoUrl=''; removePhoto=true; drawSheet(); }},'Rimuovi'):null),
      h('div',{class:'group'},
        h('div',{class:'frow stackf'}, h('label',{for:'r-name'},'Nome'), h('input',{type:'text', id:'r-name', value:d.name, placeholder:'Es. Pasta alla norma', oninput:e=>{d.name=e.target.value;}})),
        h('div',{class:'frow'}, h('label',{for:'r-cat'},'Categoria'), h('select',{id:'r-cat', onchange:e=>{d.category=e.target.value;}}, RCATS.map(c=>h('option',{value:c, selected:d.category===c}, c)))),
        h('div',{class:'frow'}, h('label',{for:'r-serv'},'Porzioni'), h('input',{type:'number', id:'r-serv', min:'1', step:'1', value:String(d.servings), oninput:e=>{d.servings=e.target.value;}})),
        h('div',{class:'frow'}, h('label',{for:'r-min'},'Tempo (min)'), h('input',{type:'number', id:'r-min', min:'0', step:'1', value:String(d.minutes||''), placeholder:'—', oninput:e=>{d.minutes=e.target.value;}})),
        h('div',{class:'frow'}, h('label',{for:'r-tags'},'Tag'), h('input',{type:'text', id:'r-tags', value:d.tagText, placeholder:'veloce, vegetariano', oninput:e=>{d.tagText=e.target.value;}}))),
      h('div',{class:'sec-h'}, h('span',{},'Ingredienti')),
      h('div',{class:'group'}, d.ingredients.map(ingRow),
        h('button',{class:'cell', style:'color:var(--accent)', onclick:()=>{ d.ingredients.push({name:'',qty:'',unit:'g'}); drawSheet(); setTimeout(()=>{ const all=root.querySelectorAll('.ingrow input[type=text]'); all[all.length-1]?.focus(); }); }}, icon('plus'), h('span',{class:'t'},'Aggiungi ingrediente'))),
      h('div',{class:'sec-f'},'Scegli il nome dall\'elenco per collegarlo alla dispensa. "q.b." non viene scalato.'),
      h('div',{class:'sec-h'}, h('span',{},'Preparazione')),
      h('div',{class:'group'}, d.stepList.map((s,i)=>h('div',{class:'steprow'},
          h('span',{class:'sn'}, i+1),
          h('textarea',{rows:'2', 'aria-label':'Passaggio '+(i+1), placeholder:i?'Passaggio successivo…':'Es. Porta a bollore l\'acqua salata', oninput:e=>{ s.t=e.target.value; }}, s.t),
          h('div',{class:'sbtn'},
            h('button',{'aria-label':'Sposta su', disabled:i===0, onclick:()=>moveStep(i,i-1)}, icon('up')),
            h('button',{'aria-label':'Sposta giù', disabled:i===d.stepList.length-1, onclick:()=>moveStep(i,i+1)}, icon('down')),
            h('button',{'aria-label':'Elimina passaggio '+(i+1), onclick:()=>{ d.stepList.splice(i,1); if (!d.stepList.length) d.stepList=[{t:''}]; drawSheet(); }}, icon('trash','sm'))))),
        h('button',{class:'cell', style:'color:var(--accent)', onclick:()=>{ d.stepList.push({t:''}); drawSheet(); setTimeout(()=>{ const a=root.querySelectorAll('.steprow textarea'); a[a.length-1]?.focus(); }); }}, icon('plus'), h('span',{class:'t'},'Aggiungi passaggio'))),
      h('div',{class:'actions', style:'align-items:center'},
        h('button',{class:'btn tint', disabled:!canAsk()||improving, onclick:improve}, improving?h('span',{class:'spin'}):icon('sparkle','sm'), improving?'L’AI sta riscrivendo…':'Migliora con l’AI'),
        prevSteps ? h('button',{class:'btn plain', onclick:()=>{ d.stepList = prevSteps; prevSteps = null; drawSheet(); }},'Ripristina com\'era') : null),
      h('div',{class:'sec-f'},'Scrivi i tempi (es. "cuoci per 10 minuti"): in modalità cucina compare il timer. "Migliora con l’AI" rende i passaggi più chiari, con dosi, fuoco e tempi.'),
      id ? h('div',{class:'group', style:'margin-top:10px'}, h('button',{class:'cell', style:'color:var(--red);justify-content:center', onclick:()=>confirmBox('Eliminare "'+(d.name||'')+'"?', 'La ricetta verrà tolta dal ricettario.', ()=>{ if (assets && d.photoId) assets.delete(d.photoId).catch(()=>{}); del('recipes',id); S.plan.planned=(S.plan.planned||[]).filter(p=>p.id!==id); savePlan(); closeSheet(); toast('Ricetta eliminata'); })},'Elimina ricetta')) : null
    ];
  }});
}

function confirmBox(title, msg, ok){
  const prev = S.sheet;
  openSheet({live:false, title:'Conferma', build(){ return [ navbar('', lnk('Annulla', ()=>openSheet(prev))), h('div',{class:'sh-title'}, h('h2',{}, title)), h('p',{style:'margin:0;color:var(--ink2)'}, msg),
    h('button',{class:'btn big', style:'background:var(--red);color:#fff', onclick:ok},'Elimina'), h('button',{class:'btn big', onclick:()=>openSheet(prev)},'Annulla') ]; }});
}

/* ---------- welcome screen ---------- */
const BRAND_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="bspa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--b1)"/><stop offset="1" style="stop-color:var(--b2)"/></linearGradient><radialGradient id="bspb" cx=".25" cy=".15" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="bspc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#EAF2FA"/></linearGradient></defs><rect width="64" height="64" rx="14.5" style="fill:url(#bspa)"/><rect width="64" height="64" rx="14.5" fill="url(#bspb)"/><g><ellipse cx="32" cy="51.5" rx="17" ry="2.6" fill="#000" opacity=".13"/><path d="M13.6 33.2h-2.4a2.9 2.9 0 0 0 0 5.8h2.4M50.4 33.2h2.4a2.9 2.9 0 0 1 0 5.8h-2.4" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M13.5 30.5h37v8.5c0 6.4-5.1 11.5-11.5 11.5H25c-6.4 0-11.5-5.1-11.5-11.5z" fill="url(#bspc)"/><path d="M19 40.5c3.5 3.6 8 5.4 13 5.4" style="stroke:var(--b2)" stroke-width="2" fill="none" stroke-linecap="round" opacity=".28"/><path d="M12 28.6c0-5.6 9-9.6 20-9.6s20 4 20 9.6c0 .9-.7 1.6-1.6 1.6H13.6c-.9 0-1.6-.7-1.6-1.6z" fill="#fff"/><circle cx="32" cy="17.6" r="2.9" fill="#fff"/><path d="M33.6 16.4c1.2-6.8 6.4-10.6 13.6-10.4-.6 7-5.6 11-13.6 10.4z" fill="#fff"/><path d="M34.6 15.6c2.8-3.6 5.8-5.8 9.2-7" style="stroke:var(--b2)" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/><path d="M21.5 15.5c-1.6-2.4-.2-4.6 1.4-5.8M16.8 18.4c-1-1.6-.2-3 .9-3.9" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/></g></svg>';
let splash = null;
function greet(){ const x=new Date().getHours(); return x<6?'Buonanotte':x<13?'Buongiorno':x<18?'Buon pomeriggio':'Buonasera'; }
function showSplash(){
  try { if (localStorage.getItem('rd-splash-off')==='1' || sessionStorage.getItem('rd-splash-seen')==='1') return; sessionStorage.setItem('rd-splash-seen','1'); } catch(e){}
  document.documentElement.classList.add('splash-on');
  const logo = h('span',{class:'logo'}); logo.innerHTML = BRAND_SVG;
  const bubs = [[14,8,90,0],[78,14,60,2],[8,70,120,4],[82,72,80,1],[48,90,50,3],[60,4,40,5]].map(([x,y,s,d])=>h('span',{class:'bub', style:'left:'+x+'%;top:'+y+'%;width:'+s+'px;height:'+s+'px;animation-delay:-'+d+'s'}));
  splash = h('div',{class:'splash', role:'dialog', 'aria-modal':'true', 'aria-label':'Benvenuto'}, bubs,
    h('div',{class:'card'}, logo, h('div',{class:'hi'}, greet()+'!'), h('h1',{},'Ricettario e Dispensa'),
      h('p',{},'Cucina con quello che hai e non sprecare niente.'),
      h('div',{class:'mini', id:'sp-mini'}),
      h('div',{class:'sp-al', id:'sp-al', hidden:true}),
      h('button',{class:'go', onclick:hideSplash},'Inizia'),
      h('button',{class:'btn plain', id:'sp-inst', hidden:installState!=='available', onclick:installApp}, icon('download','sm'),'Installa come app sul computer')));
  document.body.append(splash); updateSplash();
  setTimeout(()=>{ const b = splash && splash.querySelector('.go'); if (b) b.focus({preventScroll:true}); }, 60);
}
/* ---------- desktop app ---------- */
let desk = null, installState = 'unavailable', lastBadge = null;
function installApp(){
  if (!desk || !desk.install) return;
  desk.install.request().then(r=>{
    if (r==='installed'){ installState='installed'; toast('Installazione avviata: troverai il Ricettario tra le tue app'); render(); }
    else if (r==='failed') toast('Installazione non riuscita, riprova');
  }).catch(()=>toast('Installazione non disponibile qui'));
}
function drawIcon(){
  return new Promise(res=>{ const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 512, 512); res(c.toDataURL('image/png')); };
    im.onerror = () => res(null); im.src = 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(BRAND_SVG.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" ')); });
}
function setupDesk(d){
  desk = d; if (!d) return;
  if (d.app && d.app.dock) drawIcon().then(u=>{ if (u) d.app.dock.setIcon(u).catch(()=>{}); });
  if (d.install) d.install.state().then(st=>{ installState = st; const b=document.getElementById('sp-inst'); if (b) b.hidden = st!=='available'; if (S.view==='statistiche') render(); }).catch(()=>{});
}
function updateBadge(){
  if (!desk || !desk.app || !desk.app.dock) return;
  const n = alerts().length; const t = n ? String(n) : '';
  if (t!==lastBadge){ lastBadge = t; desk.app.dock.setBadge(t).catch(()=>{}); }
}
function updateSplash(){
  const m = splash && splash.querySelector('#sp-mini'); if (!m) return;
  const wait = S.mode==='loading';
  const ready = Object.values(S.recipes).filter(r=>recipeStatus(r,num(r.servings)||1).missing===0).length;
  const soon = Object.values(S.items).filter(i=>itemFlag(i)).length;
  const prod = Object.values(S.items).filter(i=>total(i)>0).length;
  m.replaceChildren(...[[Object.keys(S.recipes).length, (Object.keys(S.recipes).length===1?'ricetta':'ricette')+(ready?' · '+ready+(ready===1?' pronta':' pronte'):'')],[soon,'da usare presto'],[prod, prod===1?'prodotto':'prodotti']].map(([n,l])=>h('div',{}, h('b',{}, wait?'…':n), h('span',{}, l))));
  const al = alerts(), box = splash.querySelector('#sp-al'); if (box){ box.hidden = !al.length || wait; box.replaceChildren(h('span',{class:'aic'}, icon('bell','sm')), h('span',{}, h('b',{},'Da usare presto: '), al.slice(0,3).map(i=>i.leftover?i.name.replace(/^Avanzi · /,'avanzi di '):i.name).join(', ')+(al.length>3?' e altri '+(al.length-3):''))); }
}
function hideSplash(){ document.documentElement.classList.remove('splash-on'); if (!splash) return; const s = splash; splash = null; s.classList.add('out'); setTimeout(()=>s.remove(), 470); setTimeout(maybeWhatsNew, 900); }

let tt; function toast(t){ const r=document.getElementById('toastRoot'); r.replaceChildren(h('div',{class:'toast', role:'status'}, t)); clearTimeout(tt); tt=setTimeout(()=>r.replaceChildren(),2600); }

/* ---------- routing & boot ---------- */
const VIEWS = ['oggi','ricette','menu','scorte','spesa','statistiche'];
let enterT; function route(){ if (/^#ricetta=/.test(location.hash)) openSharedFromHash(); if (/^#famiglia=/.test(location.hash)) familyFromHash(); const v=(location.hash||'').slice(1); S.view=VIEWS.includes(v)?v:'oggi'; main.classList.add('enter'); render(); window.scrollTo(0,0); clearTimeout(enterT); enterT=setTimeout(()=>main.classList.remove('enter'), 600); }
window.addEventListener('hashchange', route);
route();
showSplash();

let slow;
function check(){ if (S.loaded.items && S.loaded.recipes && S.loaded.plan){ S.mode='online'; clearTimeout(slow); render(); } }
(async () => {
  const cl = window.claude;
  if (cl && cl.use){
    cl.use('sample').then(async s => { sample = s; if (s){ try { const l = await s.limits(); sampleImages = !!(l && l.images); sampleMaxImages = (l && l.images && l.images.maxCount) || 1; } catch(e){ sampleImages = false; } } if (S.sheet) drawSheet(); }).catch(()=>{});
    cl.use('assets').then(a => { assets = a; }).catch(()=>{});
    cl.use('downloads').then(d => { downloads = d; if (S.view==='statistiche') render(); }).catch(()=>{});
    cl.use('desktop').then(setupDesk).catch(()=>{});
    cl.use('dictation').then(d => { setupDict(d); render(); refreshSheet(); }).catch(()=>{});
  }
  try { db = cl && cl.use ? await cl.use('db') : null; } catch(e){ db=null; }
  if (!db){
    try{ const raw=localStorage.getItem('rd-local'); if(raw){ const o=JSON.parse(raw); S.items=o.items||{}; S.recipes=o.recipes||{}; S.plan=o.plan||S.plan; S.log=o.log||[]; } }catch(e){}
    S.mode='local'; render(); return;
  }
  slow = setTimeout(()=>{ if (S.mode==='loading'){ S.mode='slow'; render(); } }, 10000);
  const fail = () => { clearTimeout(slow); S.mode='slow'; render(); };
  db.collection('items').onSnapshot(snap=>{ const o={}; snap.docs.forEach(d=>{ o[d.id]=d.data(); }); S.items=o; if(!snap.metadata.fromCache) S.loaded.items=true; check(); render(); refreshSheet(); }, fail);
  db.collection('recipes').onSnapshot(snap=>{ const o={}; snap.docs.forEach(d=>{ o[d.id]=d.data(); }); S.recipes=o; if(!snap.metadata.fromCache) S.loaded.recipes=true; check(); render(); refreshSheet(); if (cookState) drawCook(); }, fail);
  db.doc('lists/spesa').onSnapshot(snap=>{ const d=snap.exists?clone(snap.data()):{}; S.plan={...d, planned:d.planned||[], extra:d.extra||[], checked:d.checked||{}, week:d.week||{}}; if(!snap.metadata.fromCache) S.loaded.plan=true; check(); render(); }, fail);
  let logQ = db.collection('log'); try { logQ = logQ.orderBy('at','desc').limit(800); } catch(e){}
  logQ.onSnapshot(snap=>{ S.log = snap.docs.map(d=>({id:d.id, ...d.data()})).sort((a,b)=>a.at<b.at?1:-1); if (S.view==='statistiche') render(); }, ()=>{});
})();

/* ---------- phone comfort ---------- */
/* Back button / back swipe closes the open sheet or cooking mode instead of leaving the page. */
let navSkip = false;
function navPush(){ if (!(history.state && history.state.rdNav)) try { history.pushState({ rdNav: 1 }, ''); } catch(e){} }
function navPop(){ setTimeout(() => { if (!S.sheet && !cookState && history.state && history.state.rdNav){ navSkip = true; history.back(); } }, 0); }
window.addEventListener('popstate', () => {
  if (navSkip){ navSkip = false; return; }
  if (cookState){ cookState && closeCookRaw(); return; }
  if (S.sheet) closeSheetRaw();
});
/* Drag a sheet down from its top to close it (phones). */
function sheetDrag(){
  const sh = document.querySelector('#sheetRoot .sheet, .scrim .sheet'); if (!sh || sh.dataset.drag) return; sh.dataset.drag = '1';
  let y0 = null, dy = 0, ok = false;
  sh.addEventListener('touchstart', e => { if (innerWidth > 899) return; const t = e.target; ok = sh.scrollTop <= 0 && !t.closest('input,textarea,select,[contenteditable],.timers'); y0 = ok ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
  sh.addEventListener('touchmove', e => { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (dy > 0 && sh.scrollTop <= 0){ sh.style.transition = 'none'; sh.style.transform = 'translateY(' + dy + 'px)'; } else if (dy < 0){ y0 = null; sh.style.transform = ''; } }, { passive: true });
  sh.addEventListener('touchend', () => { if (y0 == null) return; y0 = null; sh.style.transition = 'transform .22s ease'; if (dy > 110){ sh.style.transform = 'translateY(100%)'; setTimeout(closeSheet, 180); } else sh.style.transform = ''; });
}
new MutationObserver(sheetDrag).observe(document.getElementById('sheetRoot') || document.body, { childList: true, subtree: false });
/* Tap the tab you're already on: scroll back to the top. */
document.querySelectorAll('.tab').forEach(a => a.addEventListener('click', e => {
  if (a.dataset.v === S.view){ e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  try { navigator.vibrate && navigator.vibrate(6); } catch(err){}
}));
/* The floating Scan button steps aside while you scroll down the list. */
let lastY = scrollY;
addEventListener('scroll', () => { const f = document.querySelector('.fab'); const y = scrollY; if (f) f.classList.toggle('away', y > lastY + 4 && y > 120); if (Math.abs(y - lastY) > 4) lastY = y; }, { passive: true });

})();
