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
    const n = needOf(ing, factor); const it = findItem(ing.name, idx);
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
      const n = needOf(ing, factor); if (!n) continue;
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
  const out = [ ltitle('Menù', h('button',{class:'circ', 'aria-label':'Riempi i pasti vuoti', title:'Riempi i pasti vuoti', onclick:autoFillWeek}, icon('sparkle','sm'))), ...notes() ];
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
  out.push(h('div',{class:'group', style:'margin-top:10px'}, h('button',{class:'cell', style:'color:var(--accent);font-weight:600', onclick:()=>pickDayFor(id)}, icon('cal','sm'), 'Metti nel menù della settimana')));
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
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{ if (!m.media || matchMedia(m.media).matches) m.content = bg || m.content; });
}
applyTheme(LSX.get('rd-theme'));

/* ---------- settings rows for the new features ---------- */
function featureSettings(){
  const cur = LSX.get('rd-theme') || 'azzurro'; const on = notifOn();
  return [ h('div',{class:'sec-h'}, h('b',{},'Aspetto e avvisi')),
    h('div',{class:'group'},
      h('div',{class:'cell'}, h('span',{class:'grow'}, h('span',{class:'t'},'Colore dell\'app'), h('span',{class:'s'}, THEMES.find(x=>x[0]===cur)[1])),
        h('div',{class:'swatches', role:'radiogroup', 'aria-label':'Colore dell\'app'}, THEMES.map(([k,l,c])=>h('button',{class:'sw', role:'radio', 'aria-checked':String(cur===k), 'aria-label':l, title:l, style:'--c:'+c, onclick:()=>{ LSX.set('rd-theme', k==='azzurro'?null:k); withTransition(()=>{ applyTheme(k); render(); }); vibe(8); }})))),
      h('label',{class:'cell', style:'cursor:pointer'}, h('span',{class:'grow'}, h('span',{class:'t'},'Avvisi scadenze'), h('span',{class:'s'}, on ? 'Ti avviso una volta al giorno se qualcosa scade entro 2 giorni' : 'Una notifica quando qualcosa sta per scadere')),
        h('input',{type:'checkbox', class:'switch', checked:on, onchange:e=>enableNotifications(e.target.checked)}))),
    h('div',{class:'sec-f'}, 'Su Android gli avvisi arrivano anche ad app chiusa (con l\'app installata). Su iPhone, con l\'app sulla schermata Home, arrivano quando la apri.') ];
}

/* ---------- smoother transitions ---------- */
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function withTransition(fn){ if (document.startViewTransition && !reduceMotion()) document.startViewTransition(fn); else fn(); }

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
  const v = S.view==='menu'?vMenu():S.view==='scorte'?vPantry():S.view==='spesa'?vShop():S.view==='statistiche'?vStats():vRecipes();
  main.replaceChildren(...v);
  if (keep){ const el=document.getElementById(keep); if (el){ el.focus({preventScroll:true}); try{ if(pos!=null) el.setSelectionRange(pos,pos);}catch(e){} } }
  document.getElementById('fabRoot').replaceChildren(S.view==='scorte' ? h('button',{class:'fab', onclick:()=>openScan()}, icon('scan'), 'Scansiona') : '');
  updateSplash(); updateBadge(); drawTimerDock(); scheduleExpiryCheck();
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
    h('div',{class:'cover', style:'--h:'+(HUE[r.category]??210)}, src?h('img',{src, alt:'', loading:'lazy'}):icon(CICON[r.category]||'fork'),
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
    (!S.f.cat || r.category===S.f.cat) && (S.f.show!=='can' || r.st.missing===0) && (S.f.show!=='fav' || r.favorite));
  const out = [ ltitle('Ricette',
      h('button',{class:'circ', 'aria-label':'Cerca per ingredienti', title:'Cerca per ingredienti', onclick:()=>openIngSearch()}, icon('search','sm')),
      h('button',{class:'circ', 'aria-label':'Importa una ricetta da foto o testo', title:'Importa da foto o testo', onclick:()=>openImport()}, icon('camera','sm')),
      h('button',{class:'circ solid', 'aria-label':'Nuova ricetta', onclick:()=>openRecipeEditor()}, icon('plus','sm'))), ...notes() ];
  const ac = alertCard(all); if (ac) out.push(ac);
  out.push(h('button',{class:'ai', onclick:()=>openIdeas()}, h('span',{class:'badge'}, icon('sparkle')),
    h('span',{style:'display:grid;gap:2px;min-width:0'}, h('span',{class:'t'},'Cosa cucino oggi?'), h('span',{class:'s'}, 'Idee con quello che hai, partendo da ciò che sta per scadere')), icon('chev','chev')));
  if (!all.length){ out.push(emptyBox('fork','Il ricettario è vuoto','Aggiungi la prima ricetta, oppure importala da una foto del libro di cucina.',
      h('button',{class:'btn fill', onclick:()=>openRecipeEditor()}, icon('plus','sm'),'Nuova ricetta'), h('button',{class:'btn', onclick:()=>openImport()}, icon('camera','sm'),'Importa'))); return out; }
  const canN = all.filter(r=>r.st.missing===0).length, favN = all.filter(r=>r.favorite).length;
  out.push(h('div',{class:'stack'},
    h('div',{class:'search'}, icon('search'), h('input',{type:'search', id:'rq', placeholder:'Cerca ricette o ingredienti', value:S.f.q, 'aria-label':'Cerca ricette', oninput:e=>{S.f.q=e.target.value; render();}})),
    h('div',{class:'seg', role:'group', 'aria-label':'Mostra'},
      [['all','Tutte · '+all.length],['can','Posso farle · '+canN],['fav','Preferite · '+favN]].map(([k,l])=>h('button',{'aria-pressed':String(S.f.show===k), onclick:()=>{S.f.show=k; render();}}, l))),
    cats.length>1 ? h('div',{class:'chips'}, h('button',{class:'chip', 'aria-pressed':String(!S.f.cat), onclick:()=>{S.f.cat=''; render();}},'Tutte'),
      cats.map(c=>h('button',{class:'chip', 'aria-pressed':String(S.f.cat===c), onclick:()=>{S.f.cat=S.f.cat===c?'':c; render();}}, c))) : null));
  if (!list.length) out.push(emptyBox('search','Nessun risultato', S.f.show==='fav'?'Tocca la stella in una ricetta per aggiungerla alle preferite.':'Nessuna ricetta corrisponde ai filtri.'));
  else out.push(h('div',{class:'grid'}, list.map(recipeCard)));
  return out;
}

function vPantry(){
  const all = Object.entries(S.items).map(([id,it])=>({id,...it})).sort((a,b)=>a.name.localeCompare(b.name,'it'));
  const soon = all.filter(i=>itemFlag(i)==='warn'), gone = all.filter(i=>itemFlag(i)==='bad'), low = all.filter(isLow);
  const q = norm(S.pq);
  const list = all.filter(i=>(!q || norm(i.name).includes(q) || norm(i.brand).includes(q)) &&
    (!S.pf || (S.pf==='soon'&&itemFlag(i)==='warn') || (S.pf==='gone'&&itemFlag(i)==='bad') || (S.pf==='low'&&isLow(i))));
  const out = [ ltitle('Scorte', h('button',{class:'circ', 'aria-label':'Aggiungi a voce o scrivendo', title:'Aggiungi a voce', onclick:()=>openVoiceAdd()}, icon('mic','sm')), h('button',{class:'circ solid', 'aria-label':'Aggiungi ingrediente', onclick:()=>openItemEditor()}, icon('plus','sm'))), ...notes() ];
  if (!all.length){ out.push(emptyBox('box','La dispensa è vuota','Scansiona il codice a barre di un prodotto: lo riconosco e leggo anche la scadenza.',
    h('button',{class:'btn fill', onclick:()=>openScan()}, icon('scan','sm'),'Scansiona'), h('button',{class:'btn', onclick:()=>openItemEditor()},'Aggiungi a mano'))); return out; }
  const w = (key, n, label, cls, kick) => h('button',{class:'widget '+cls, 'aria-pressed':String(S.pf===key), onclick:()=>{ S.pf = S.pf===key?'':key; render(); }}, h('span',{class:'k'}, kick), h('span',{class:'n'}, n), h('span',{class:'l'}, label));
  out.push(h('div',{class:'widgets'},
    w('gone', gone.length, gone.length===1?'prodotto scaduto':'prodotti scaduti', gone.length?'bad':'plain', 'Scaduti'),
    w('soon', soon.length, 'entro 3 giorni', soon.length?'warn':'plain', 'In scadenza'),
    w('low', low.length, 'sotto la scorta', low.length?'warn':'plain', 'Da ricomprare')));
  out.push(h('div',{class:'stack', style:'margin-top:12px'}, h('div',{class:'search'}, icon('search'), h('input',{type:'search', id:'pq', placeholder:'Cerca ingrediente o marca', value:S.pq, 'aria-label':'Cerca ingrediente', oninput:e=>{S.pq=e.target.value; render();}})), h('div',{class:'seg', role:'group', 'aria-label':'Ordina'}, [['place','Per luogo'],['exp','Per scadenza']].map(([k,l])=>h('button',{'aria-pressed':String((S.psort||'place')===k), onclick:()=>{S.psort=k; render();}}, l)))));
  if (!list.length){ out.push(emptyBox('search','Nessun risultato','Nessun ingrediente corrisponde.')); return out; }
  if (S.psort==='exp'){
    const key = i => nearest(i.lots||[]) || '9999';
    const sorted = list.slice().sort((a,b)=>key(a)<key(b)?-1:key(a)>key(b)?1:a.name.localeCompare(b.name,'it'));
    out.push(h('div',{class:'sec-h'}, h('span',{},'Prima quelli che scadono'), h('span',{}, sorted.length)), h('div',{class:'group withico'}, sorted.map(i=>pRow(i,true))));
    return out;
  }
  for (const place of PLACES){
    const items = list.filter(i=>(i.place||'Dispensa')===place); if (!items.length) continue;
    out.push(h('div',{class:'sec-h'}, h('span',{}, place), h('span',{}, items.length)), h('div',{class:'group withico'}, items.map(i=>pRow(i))));
  }
  return out;
}
function pRow(it, showExp){
  const t = total(it), sl = sealed(it), op = opened(it), f = itemFlag(it), e = expInfo(nearest(it.lots||[]));
  const parts = [];
  if (!it.leftover && sl.length) parts.push(sl.length+(sl.length===1?' chiusa':' chiuse'));
  if (!it.leftover && op.length) parts.push(fmt(sum(op),it.unit)+' aperti');
  if (it.leftover) parts.push('Avanzo da finire');
  return h('button',{class:'cell', onclick:()=>openItem(it.id)},
    h('span',{class:'ico', style:'--h:'+hueOf(it.name), 'aria-hidden':'true'}, it.leftover ? icon('pot','sm') : it.name.trim().charAt(0).toUpperCase()),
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
  const out = [ ltitle('Spesa'), ...notes() ];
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
  out.push(h('div',{class:'sec-h'}, h('b',{},'I tuoi dati')));
  out.push(h('div',{class:'group withico'},
    h('button',{class:'cell', onclick:backup}, h('span',{class:'ico', style:'--h:208'}, icon('download','sm')), h('span',{class:'grow'}, h('span',{class:'t'},'Scarica un backup'), h('span',{class:'s'}, downloads?'Ricette, scorte e spesa in un file da conservare':'Non disponibile in questa vista')), icon('chev','chev')),
    h('input',{type:'file', accept:'.json,application/json', hidden:true, id:'bk-file', onchange:e=>{ const f=e.target.files&&e.target.files[0]; if (f) restore(f); e.target.value=''; }}),
    h('button',{class:'cell', onclick:()=>document.getElementById('bk-file').click()}, h('span',{class:'ico', style:'--h:190'}, icon('upload','sm')), h('span',{class:'grow'}, h('span',{class:'t'},'Ripristina da un backup'), h('span',{class:'s'},'Scegli un file salvato in precedenza')), icon('chev','chev'))));
  out.push(...featureSettings(), ...settingsSection());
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
        if (L.qb){ q='q.b.'; }
        else {
          q = fmt(L.n.q, L.n.base);
          if (L.none) sline = h('span',{class:'s bad'},'Non è in dispensa');
          else if (L.mismatch) sline = h('span',{class:'s warn'},'In dispensa è segnato in '+L.it.unit);
          else if (L.short>1e-9) sline = h('span',{class:'s bad'},'Ne hai '+fmt(L.avail,L.n.base)+', ne mancano '+fmt(L.short,L.n.base));
          else { const f=itemFlag(L.it); sline = h('span',{class:'s '+(f==='warn'?'warn':'ok')}, 'Disponibile · '+(L.it.fuzzy?L.it.name+' · ':'')+fmt(L.avail,L.n.base)+(f==='warn'?' · in scadenza':'')); }
        }
        return h('div',{class:'cell ing'}, h('div',{class:'grow'}, h('span',{class:'t'}, L.ing.name), sline||null), h('span',{class:'q'}, q));
      }) : h('div',{class:'cell'}, h('span',{class:'s'},'Nessun ingrediente inserito.'))),
      ...nutBlock(id, r, s),
      steps.length?h('div',{class:'sec-h'}, h('span',{},'Preparazione')):null,
      steps.length?h('div',{class:'group'}, h('ol',{class:'steps'}, steps.map(t=>{ const ins=stepIngs(t, st.lines), m=stepMinutes(t);
        return h('li',{}, h('span',{}, t, (ins.length||m) ? h('span',{class:'schips'}, m?h('span',{class:'schip t'}, icon('timer','sm'), nf.format(m)+' min'):null, ins.map(L=>h('span',{class:'schip'}, L.ing.name+' · '+(L.qb?'q.b.':fmt(L.n.q,L.n.base))))) : null)); }))):null,
      ...journalBlock(id, r)
    ];
  }});
}

function cookPlans(id, servings){
  const r = S.recipes[id]; const factor = servings/(num(r.servings)||1); const idx = itemIndex(); const plans = []; const skipped = [];
  for (const ing of r.ingredients||[]){
    const n = needOf(ing, factor); if (!n) continue;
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
  cookState = {id, servings, i:-1, got:{}, steps:steps.length?steps:['Prepara gli ingredienti e cucina come preferisci.'], timers:TIMERS, showIng:false};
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
  const qty = L => L.qb ? 'q.b.' : fmt(L.n.q, L.n.base);
  const lines = st.lines; const allGot = lines.length>0 && lines.every((L,k)=>c.got[k]);
  const mid = prep ? [
      h('div',{class:'num'},'Prima di iniziare'),
      h('p',{class:'txt'},'Prepara gli ingredienti'),
      h('div',{class:'exp', style:'font-size:.95rem'}, r.name+' · '+c.servings+(c.servings===1?' porzione':' porzioni')+' · spunta quello che hai già sul piano di lavoro'),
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
      h('button',{class:'btn sm', onclick:closeCook},'Esci'),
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
      h('div',{class:'zones'},
        h('div',{class:'zone'}, h('span',{class:'z'},'Magazzino'), h('span',{class:'v'}, sl.length? sl.length+(sl.length===1?' chiusa':' chiuse') : '—')),
        h('div',{class:'zone'}, h('span',{class:'z'},'In uso'), h('span',{class:'v'}, op.length? fmt(sum(op),it.unit) : '—'))),
      ...panel,
      s.mode ? null : h('div',{class:'actgrid'},
        h('button',{class:'btn on', onclick:()=>{s.mode='add'; drawSheet();}}, icon('plus'),'Aggiungi'),
        h('button',{class:'btn', disabled:!sl.length, onclick:()=>openPack(id)}, icon('box'),'Apri una'),
        h('button',{class:'btn', disabled:t<=0, onclick:()=>{s.mode='use'; drawSheet();}}, icon('pot'),'Usa'),
        h('button',{class:'btn', disabled:!(it.lots||[]).length, onclick:()=>finishPack(id)}, icon('trash'),'Finita')),
      expired.length ? h('button',{class:'btn red big', style:'background:var(--red-bg)', onclick:()=>toss(id, expired.map(l=>l.id))}, icon('trash','sm'), 'Butta '+(expired.length===1?'il prodotto scaduto':'i '+expired.length+' prodotti scaduti')) : null,
      (it.lots||[]).length ? [h('div',{class:'sec-h'}, h('span',{},'Confezioni')), h('div',{class:'group lots'}, op.map(l=>lotCell(l,'aperta')), sl.map(l=>lotCell(l,'chiusa')))] : null,
      (it.barcodes||[]).length ? h('div',{class:'sec-f'}, 'Codici a barre: ', it.barcodes.map((c,i)=>[i?' ':'', h('span',{class:'code'}, c)])) : null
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
  for (let i=0;i<n;i++) c.lots.push({id:uid(), state:'sealed', qty:size, expiry:exp||''});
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
        ingredients:(r.ingredients||[]).filter(x=>x&&x.name).map(x=>({name:String(x.name).trim(), qty:x.unit==='qb'?'':num(x.qty), unit:['g','kg','ml','l','pz','qb'].includes(x.unit)?x.unit:'g'})),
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
        h('span',{style:'font-size:.88rem'}, maxImg()>1 ? 'Anche scritta a mano, o fino a '+maxImg()+' screenshot di un sito' : 'Anche scritta a mano, o uno screenshot di un sito')),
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
        unit:['g','ml','pz'].includes(x.unit)?x.unit:'g', size:num(x.size)||(x.unit==='pz'?1:0), place:PLACES.includes(x.place)?x.place:'Dispensa',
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
    h('textarea',{class:'area', id:'sh-text', readonly:true, style:'min-height:220px;font-size:.92rem', 'aria-label':'Testo della ricetta'}, text),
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
      if (o.plan && typeof o.plan==='object'){ S.plan = {planned:o.plan.planned||[], extra:o.plan.extra||[], checked:o.plan.checked||{}, week:o.plan.week||{}}; savePlan(); }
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
    const r = await fetch('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields=product_name,product_name_it,generic_name_it,brands,quantity,product_quantity,product_quantity_unit', {signal:ctl.signal});
    if (!r.ok) return null; const j = await r.json(); const p = j && j.status===1 && j.product; if (!p) return null;
    const name = String(p.product_name_it || p.product_name || p.generic_name_it || '').trim(); if (!name) return null;
    let qty = Number(p.product_quantity)||0, unit = String(p.product_quantity_unit||'').toLowerCase();
    if (!qty || !unit){ const m = String(p.quantity||'').toLowerCase().replace(',','.').match(/([\d.]+)\s*(kg|g|gr|ml|cl|l|lt)\b/); if (m){ qty = Number(m[1]); unit = m[2]; } }
    if (unit==='kg'){ qty*=1000; unit='g'; } else if (unit==='gr') unit='g'; else if (unit==='l' || unit==='lt'){ qty*=1000; unit='ml'; } else if (unit==='cl'){ qty*=10; unit='ml'; }
    if (!['g','ml'].includes(unit)){ unit = 'pz'; qty = qty || 1; }
    return { name: name.charAt(0).toUpperCase()+name.slice(1), brand: String(p.brands||'').split(',')[0].trim(), qty: Math.round(qty*10)/10, unit };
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
      st.expBusy ? h('span',{class:'status', style:'font-size:.88rem;font-weight:500'}, h('span',{class:'spin'}),'Leggo la scadenza dalla foto…')
      : h('span',{class:'s', style:'flex:1'}, st.expiry && st.expSrc ? (st.expSrc==='codice'?'Letta dal codice a barre':'Letta dalla foto dall’AI')+': controlla che sia giusta' : (st.expNote || 'La data è su un altro lato? Fotografala.')),
      canAsk() && sampleImages && !st.expBusy ? h('button',{class:'btn sm tint', onclick:()=>document.getElementById('sc-exp').click()}, icon('camera','sm'),'Foto scadenza') : null)];
  openSheet({live:false, kind:'scan', title:'Scansiona', cleanup(){ ctl.dead=true; if (st.img) URL.revokeObjectURL(st.img); }, build(){
    const fileIn = h('input',{type:'file', accept:'image/*', capture:'environment', hidden:true, id:'sc-file', onchange:e=>{ const f=e.target.files&&e.target.files[0]; if (f) go(f); e.target.value=''; }});
    const expIn = h('input',{type:'file', accept:'image/*', capture:'environment', hidden:true, id:'sc-exp', onchange:e=>{ const f=e.target.files&&e.target.files[0]; if (f){ st.expNote=''; readExpiry(f); } e.target.value=''; }});
    const out = [ navbar('Scansiona'), fileIn, expIn ];
    if (st.phase==='idle' || st.phase==='found' || st.phase==='new'){
      out.push(h('button',{class:'drop', onclick:()=>fileIn.click(), ondragover:e=>e.preventDefault(), ondrop:e=>{ e.preventDefault(); const f=e.dataTransfer.files[0]; if(f) go(f); }},
        h('span',{class:'ic'}, icon('scan')), h('b',{}, st.phase==='idle'?'Fotografa il codice a barre':'Scansiona un altro prodotto'), h('span',{style:'font-size:.88rem'},'Se nella foto si vede anche la scadenza, la leggo io')));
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
      const d = st.draft = st.draft || {name:g.name||'', brand:g.brand||'', size:num(g.qty)||'', unit:['g','ml','pz'].includes(g.unit)?g.unit:'g', place:PLACES.includes(g.place)?g.place:'Dispensa', openDays:Math.round(num(g.openDays))||''};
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
          h('div',{class:'frow'}, h('label',{for:'sn-place'},'Dove'), h('select',{id:'sn-place', onchange:e=>{d.place=e.target.value;}}, PLACES.map(p=>h('option',{value:p, selected:d.place===p}, p)))),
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
            c.barcodes = [...new Set([...(c.barcodes||[]), ...(st.code?[st.code]:[])])]; if (!c.brand && d.brand.trim()) c.brand = d.brand.trim(); if (!num(c.openDays) && num(d.openDays)) c.openDays = Math.round(num(d.openDays)); S.items[id] = c; }
          else { id = uid(); S.items[id] = {name, brand:d.brand.trim(), unit:d.unit, packSize:size, min:0, place:d.place, openDays:Math.round(num(d.openDays)), barcodes:st.code?[st.code]:[], lots:[]}; }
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
        h('div',{class:'frow'}, h('label',{for:'i-place'},'Dove lo tieni'), h('select',{id:'i-place', onchange:e=>{d.place=e.target.value;}}, PLACES.map(p=>h('option',{value:p, selected:d.place===p}, p)))),
        h('div',{class:'frow'}, h('label',{for:'i-unit'},'Unità'), h('select',{id:'i-unit', onchange:e=>{d.unit=e.target.value; drawSheet();}}, [['g','grammi'],['ml','millilitri'],['pz','pezzi']].map(([v,t])=>h('option',{value:v, selected:d.unit===v}, t)))),
        h('div',{class:'frow'}, h('label',{for:'i-pack'},'Confezione da ('+d.unit+')'), h('input',{type:'number', id:'i-pack', min:'0', step:'any', value:String(d.packSize||''), placeholder:'Es. 1000', oninput:e=>{d.packSize=num(e.target.value);}})),
        h('div',{class:'frow'}, h('label',{for:'i-min'},'Scorta minima'), h('input',{type:'number', id:'i-min', min:'0', step:'any', value:String(d.min||''), placeholder:'Nessuna', oninput:e=>{d.min=num(e.target.value);}})),
        h('div',{class:'frow'}, h('label',{for:'i-od'},'Aperto dura (giorni)'), h('input',{type:'number', id:'i-od', min:'0', step:'1', value:String(d.openDays||''), placeholder:'—', oninput:e=>{d.openDays=num(e.target.value);}}))),
      h('div',{class:'sec-f'},'Sotto la scorta minima l\'ingrediente finisce da solo nella lista della spesa. "Aperto dura" accorcia la scadenza quando apri una confezione (es. latte: 3 giorni).'),
      h('div',{class:'sec-h'}, h('span',{},'Confezioni · '+lots.length)),
      h('div',{class:'group'},
        lots.length ? [h('div',{class:'lotrow', style:'font-size:.72rem;color:var(--ink2);text-transform:uppercase;letter-spacing:.03em;font-weight:600'}, h('span',{},'Stato'), h('span',{},'Quantità'), h('span',{},'Scadenza'), h('span',{})), ...lots.map(lotRow)] : h('div',{class:'cell'}, h('span',{class:'s'},'Nessuna confezione: risulta esaurito.')),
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
        if (it){ const sel=e.target.parentNode.querySelector('select'); const ok={g:['g','kg'],ml:['ml','l'],pz:['pz']}[it.unit]||[]; if(!ok.includes(ing.unit)&&ing.unit!=='qb'){ ing.unit=it.unit; sel.value=it.unit; } }
      }}),
      h('input',{type:'number', min:'0', step:'any', placeholder:'Qtà', 'aria-label':'Quantità', value:String(ing.qty??''), oninput:e=>{ing.qty=e.target.value;}}),
      h('select',{'aria-label':'Unità', onchange:e=>{ing.unit=e.target.value;}}, ['g','kg','ml','l','pz','qb'].map(u=>h('option',{value:u, selected:ing.unit===u}, u==='qb'?'q.b.':u))),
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
const BRAND_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9AD3FA"/><stop offset="1" stop-color="#3F8FD6"/></linearGradient></defs><rect width="64" height="64" rx="14.5" fill="url(#lg2)"/><path d="M13 33h38a19 19 0 0 1-38 0z" fill="#fff"/><path d="M10 33h44" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M33 28c0-8.5 6-14 15-14 0 8.5-6 14-15 14z" fill="#FFE27A"/><path d="M34 27.5c2.5-5 6-8.5 10.5-10.5" stroke="#3F8FD6" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M24 27c-1.6-3.6.2-6.6 2.6-8.6M18.5 27.5c-1-2.4 0-4.4 1.6-5.8" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/></svg>';
let splash = null;
function greet(){ const x=new Date().getHours(); return x<6?'Buonanotte':x<13?'Buongiorno':x<18?'Buon pomeriggio':'Buonasera'; }
function showSplash(){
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
function hideSplash(){ if (!splash) return; const s = splash; splash = null; s.classList.add('out'); setTimeout(()=>s.remove(), 470); }

let tt; function toast(t){ const r=document.getElementById('toastRoot'); r.replaceChildren(h('div',{class:'toast', role:'status'}, t)); clearTimeout(tt); tt=setTimeout(()=>r.replaceChildren(),2600); }

/* ---------- routing & boot ---------- */
const VIEWS = ['ricette','menu','scorte','spesa','statistiche'];
let enterT; function route(){ if (/^#ricetta=/.test(location.hash)) openSharedFromHash(); const v=(location.hash||'').slice(1); S.view=VIEWS.includes(v)?v:'ricette'; main.classList.add('enter'); render(); window.scrollTo(0,0); clearTimeout(enterT); enterT=setTimeout(()=>main.classList.remove('enter'), 600); }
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
  db.doc('lists/spesa').onSnapshot(snap=>{ const d=snap.exists?clone(snap.data()):{}; S.plan={planned:d.planned||[], extra:d.extra||[], checked:d.checked||{}, week:d.week||{}}; if(!snap.metadata.fromCache) S.loaded.plan=true; check(); render(); }, fail);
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
