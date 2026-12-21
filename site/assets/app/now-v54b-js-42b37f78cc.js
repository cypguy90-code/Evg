/* Écran « Maintenant » (V54) : programme vivant, rempli par le groupe (sauf Thomas).
   Données : tree.league.prog (evg/v2, via mwUpdate). Aucune autre écriture. */
(()=>{
const TZ='Europe/Paris';
const DAYS=[['ven','Vendredi 26','2027-02-26'],['sam','Samedi 27','2027-02-27'],['dim','Dimanche 28','2027-02-28']];
const BASE={ven:['🧳 On pose les valises à Saragosse','Le soir, on se met le beat. Avec modération… non, on rigole.'],
 sam:['🏎️ Karting : SOBRIÉTÉ OBLIGATOIRE','Celui qui vomit dans son casque paie la tournée. Ensuite on enchaîne fort.'],
 dim:['🕶️ Dimanche : survie et lunettes noires','Café, photo au Pilar si tout le monde est vivant, puis retour au bercail.']};
const START=new Date('2027-02-26T15:00:00+01:00'),END=new Date('2027-02-28T15:00:00+01:00');
const SUG=[
 ['🍤','El Tubo','Bars à tapas','Ruelles à tapas du centre, le QG du vendredi soir.','gratuit (hors tapas)','El Tubo Zaragoza'],
 ['🍻','Calle del Temple','Bars','La rue des bars de Saragosse, ça chauffe tard.','payant','Calle del Temple Zaragoza'],
 ['🦑','Bodeguilla de Santa Cruz','Bar à tapas','Petit bar à vins et tapas près d\'El Tubo.','payant','Bodeguilla de Santa Cruz Zaragoza'],
 ['🍄','El Champi','Bar à tapas','La brochette de champignons culte d\'El Tubo.','payant','Bar El Champi Zaragoza'],
 ['🥘','Mercado Central','Marché','Halles rénovées, idéal pour un brunch de survie.','gratuit (hors achats)','Mercado Central Zaragoza'],
 ['⛪','Basilique du Pilar','Visite','Gratuite. La tour (ascenseur) est payante, vue sur tout Saragosse.','gratuit / tour payante','Basílica del Pilar Zaragoza'],
 ['🌉','Puente de Piedra','Balade','Pont sur l\'Èbre, photo de groupe parfaite au coucher du soleil.','gratuit','Puente de Piedra Zaragoza'],
 ['🏰','Palais de l\'Aljafería','Visite','Palais mauresque, le plus beau monument de la ville.','payant (petit prix)','Palacio de la Aljafería'],
 ['🕍','La Seo','Visite','Cathédrale Saint-Sauveur, place du Pilar.','payant','Catedral del Salvador La Seo Zaragoza'],
 ['🏛️','Théâtre romain Caesaraugusta','Visite','Ruines romaines en plein centre.','payant','Museo del Teatro de Caesaraugusta'],
 ['🎨','Musée Goya','Visite','Pour ceux qui veulent faire croire qu\'ils sont cultivés.','payant','Museo Goya Zaragoza'],
 ['🌳','Parque Grande Labordeta','Balade','Grand parc pour cuver au soleil le dimanche.','gratuit','Parque Grande José Antonio Labordeta'],
 ['🚣','Rives de l\'Èbre','Balade','Promenade le long du fleuve jusqu\'au site de l\'Expo 2008.','gratuit','Ribera del Ebro Zaragoza'],
 ['🎳','Bowling / escape game','Activité','Plan B s\'il pleut. Comparez les adresses sur Maps.','payant','escape room Zaragoza']
];
const g=n=>{try{return new Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){}};
const me=()=>g('currentUser');
const canEdit=()=>{const u=me();return !!u&&!/^thomas$/i.test(u)};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const now=()=>{const q=new URLSearchParams(location.search).get('now');return q?new Date(q.length<17?q+':00+01:00':q):new Date()};
const toast=t=>{const s=g('showToast');if(s)s(t)};
const prog=()=>{const t=g('tree')||{};const p=(t.league&&t.league.prog)||{};return Object.keys(p).map(k=>Object.assign({id:k},p[k])).filter(e=>e&&e.t&&DAYS.some(d=>d[0]===e.d))};
const at=e=>e.h&&/^\d\d:\d\d$/.test(e.h)?new Date(DAYS.find(d=>d[0]===e.d)[2]+'T'+e.h+':00+01:00'):null;
const sorted=()=>prog().sort((a,b)=>DAYS.findIndex(d=>d[0]===a.d)-DAYS.findIndex(d=>d[0]===b.d)||(a.h||'99').localeCompare(b.h||'99'));
const dayOf=t=>{const s=t.toLocaleDateString('sv-SE',{timeZone:TZ});const d=DAYS.find(x=>x[2]===s);return d&&d[0]};
const left=ms=>{const m=Math.max(0,Math.round(ms/6e4)),j=Math.floor(m/1440),h=Math.floor(m%1440/60),mn=m%60;return j?`${j} j ${h} h`:h?`${h} h ${String(mn).padStart(2,'0')}`:`${mn} min`};
const hTxt=h=>h?('vers '+h.replace(':',' h ').replace(' h 00',' h')):'horaire flou';
let editing=false,openDay=null;
const css=`#nowCard{background:linear-gradient(135deg,#1a0b2e,#2b0d3a);border:1px solid rgba(255,63,164,.45);border-radius:18px;padding:16px;color:#fff;font-family:Inter,sans-serif}
#nowCard .nw-k{font-size:11px;font-weight:800;letter-spacing:2px;color:#ff3fa4;text-transform:uppercase}
#nowCard h3{font-family:'Bebas Neue',sans-serif;font-size:28px;margin:4px 0 2px;line-height:1.05}
#nowCard p{margin:0;font-size:14px;opacity:.85;line-height:1.4}
#nowCard .nw-days{display:flex;gap:6px;margin:12px 0 8px}
#nowCard .nw-days button,#nowCard .nw-btn{flex:1;font:inherit;font-weight:800;font-size:13px;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff}
#nowCard .nw-days button.on{background:#ff3fa4;border-color:#ff3fa4}
#nowCard .nw-row{display:flex;gap:8px;align-items:flex-start;padding:8px;border-radius:10px;background:rgba(255,255,255,.05);margin-bottom:6px;font-size:14px}
#nowCard .nw-row.on{outline:1px solid #ff3fa4}
#nowCard .nw-row small{display:block;opacity:.6;font-size:12px}
#nowCard .nw-row .h{min-width:62px;font-size:12px;opacity:.75;padding-top:2px}
#nowCard .nw-row .x{flex:none;background:none;border:0;color:#fff;opacity:.5;font-size:16px}
#nowCard .ok{color:#3ee08f;font-weight:800;font-size:11px}
#nowCard .nw-actions{display:flex;gap:6px;margin-top:8px}
#nowCard form{display:grid;gap:6px;margin-top:8px;background:rgba(0,0,0,.25);padding:10px;border-radius:12px}
#nowCard input,#nowCard select{font:inherit;font-size:14px;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,.2);background:#120a22;color:#fff;width:100%;box-sizing:border-box}
#nowCard form .r{display:flex;gap:6px}
#nowCard label.c{display:flex;gap:6px;align-items:center;font-size:13px}#nowCard label.c input{width:auto}
#nowCard .nw-go{background:#ff3fa4;border-color:#ff3fa4}
#nowCard details{margin-top:10px}#nowCard summary{font-weight:800;font-size:14px;cursor:pointer}
#nowCard .sg{display:flex;gap:8px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08);font-size:13px}
#nowCard .sg i{font-style:normal;font-size:20px}#nowCard .sg div{flex:1}#nowCard .sg a{color:#ffd23f;font-weight:700;text-decoration:none}
#nowCard .sg em{font-style:normal;opacity:.6;font-size:11px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function head(t){
  const list=sorted();
  if(t<START)return `<div class="nw-k">Compte à rebours</div><h3>EVG dans ${left(START-t)}</h3><p>Rendez-vous à Saragosse vendredi après-midi. Le programme se remplit au fil de l'eau, pas de panique.</p>`;
  if(t>=END)return `<div class="nw-k">Terminé</div><h3>Mission accomplie</h3><p>Thomas a survécu. Vos foies, à vérifier.</p>`;
  const d=dayOf(t)||'ven',timed=list.filter(e=>at(e));
  const cur=timed.filter(e=>at(e)<=t&&dayOf(at(e))===d).pop(),nx=timed.find(e=>at(e)>t);
  let h=`<div class="nw-k">● En ce moment</div>`;
  h+=cur?`<h3>${esc(cur.t)}</h3><p>${esc(cur.n||'')}</p>`:`<h3>${esc(BASE[d][0])}</h3><p>${esc(BASE[d][1])}</p>`;
  if(nx)h+=`<p style="margin-top:8px">Ensuite : <b style="color:#ffd23f">${esc(nx.t)}</b> ${hTxt(nx.h)} (dans ${left(at(nx)-t)})</p>`;
  return h;
}
function dayList(d,t){
  const L=sorted().filter(e=>e.d===d),T=t>=START&&t<END?sorted().filter(e=>at(e)&&at(e)<=t).pop():null;
  let h=`<div class="nw-row"><span class="h">le thème</span><div><b>${esc(BASE[d][0])}</b><small>${esc(BASE[d][1])}</small></div></div>`;
  h+=L.map(e=>`<div class="nw-row${T&&T.id===e.id?' on':''}"><span class="h">${esc(hTxt(e.h))}</span><div><b>${esc(e.t)}</b> ${e.r?'<span class="ok">✔ RÉSERVÉ</span>':''}<small>${esc(e.n||'')}${e.by?' · ajouté par '+esc(e.by):''}</small></div>${editing&&canEdit()?`<button class="x" data-del="${esc(e.id)}" aria-label="Supprimer">✕</button>`:''}</div>`).join('');
  if(!L.length)h+=`<p style="font-size:13px;opacity:.6;padding:4px 8px">Rien de calé pour l'instant. On improvise, c'est ça l'esprit.</p>`;
  return h;
}
function form(d){
  return `<form id="nwForm"><select name="d">${DAYS.map(x=>`<option value="${x[0]}"${x[0]===d?' selected':''}>${x[1]}</option>`).join('')}</select>
<div class="r"><input name="h" type="time" step="900" aria-label="Heure approximative"><input name="t" maxlength="60" placeholder="Quoi ? (ex : Karting)" required></div>
<input name="n" maxlength="120" placeholder="Détail (lieu, qui réserve…)">
<label class="c"><input type="checkbox" name="r"> C'est réservé</label>
<button class="nw-btn nw-go" type="submit">Ajouter au programme</button></form>`;
}
const norm=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
function allSug(){
  const st=g('appState')||{},cat=[...(st.customPlaces||[]),...(g('PLACES_CATALOG')||[])].filter(p=>p&&p.name&&p.cat!=='stay');
  const seen=new Set(),out=[];
  const add=o=>{const k=norm(o.name);if(!k||seen.has(k))return;seen.add(k);out.push(o)};
  const ic={activity:'🎯',food:'🍽️',party:'🍻'};
  cat.forEach(p=>add({i:ic[p.cat]||'📍',name:p.name,g:p.cat==='food'?'Manger':p.cat==='party'?'Sortir':'Activités',sub:[p.sub,p.area].filter(Boolean).join(' · '),price:p.price||'',desc:p.desc||'',maps:p.mapsUrl||('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+' Zaragoza'))}));
  SUG.forEach(s=>add({i:s[0],name:s[1],g:'Visites et balades',sub:s[2],price:s[4],desc:s[3],maps:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s[5])}));
  return out;
}
let SG=[];
function sugg(){
  SG=allSug();const G=['Visites et balades','Activités','Manger','Sortir'];
  return `<details><summary>💡 Idées à Saragosse (${SG.length} lieux : bars, visites, gratuit/payant)</summary>${G.map(gr=>{const L=SG.map((s,i)=>[s,i]).filter(x=>x[0].g===gr);return L.length?`<p style="margin:10px 0 2px;font-weight:800;color:#ff3fa4">${gr} (${L.length})</p>`+L.map(([s,i])=>`<div class="sg"><i>${s.i}</i><div><b>${esc(s.name)}</b> <em>${esc(s.sub)}${s.price?' · '+esc(s.price):''}</em><br>${esc(s.desc)}<br><a href="${esc(s.maps)}" target="_blank" rel="noopener">Voir sur Maps ↗</a>${canEdit()?` · <a href="#" data-sug="${i}">+ Au programme</a>`:''}</div></div>`).join(''):''}).join('')}<p style="font-size:11px;opacity:.5;margin-top:6px">Horaires et prix à vérifier sur place.</p></details>`;
}
function render(){
  const host=document.getElementById('tab-qg');if(!host)return;
  let c=document.getElementById('nowCard');
  if(!c){c=document.createElement('div');c.id='nowCard';host.prepend(c);c.addEventListener('click',onClick);c.addEventListener('submit',onSubmit)}
  if(c.contains(document.activeElement)&&document.activeElement.matches('input,select'))return;
  const t=now(),d=openDay||(t>=START&&t<END&&dayOf(t))||'ven';
  const sg=c.querySelector('details')?.open;
  let h=head(t)+`<div class="nw-days">${DAYS.map(x=>`<button type="button" data-day="${x[0]}" class="${x[0]===d?'on':''}">${x[1].split(' ')[0].slice(0,3)}. ${x[1].split(' ')[1]}</button>`).join('')}</div>`+dayList(d,t);
  if(canEdit())h+=editing?form(d)+`<div class="nw-actions"><button type="button" class="nw-btn" data-edit="0">Fermer</button></div>`:`<div class="nw-actions"><button type="button" class="nw-btn" data-edit="1">✏️ Ajouter / modifier</button></div>`;
  else if(me())h+=`<p style="font-size:12px;opacity:.6;margin-top:8px">Thomas, toi tu subis, tu ne décides pas. 😇</p>`;
  h+=sugg();
  c.innerHTML=h;if(sg)c.querySelector('details').open=true;
}
async function save(fn){const up=g('mwUpdate');if(!up){toast('Connexion indisponible, réessaie.');return false}const ok=await up(fn);render();return ok}
function onClick(ev){
  const b=ev.target.closest('[data-day],[data-edit],[data-del],[data-sug]');if(!b)return;
  if(b.dataset.day){openDay=b.dataset.day;render()}
  else if(b.dataset.edit){editing=b.dataset.edit==='1';render()}
  else if(b.dataset.del&&canEdit()){if(!confirm('Retirer cette étape pour tout le groupe ?'))return;const id=b.dataset.del;save((t,l)=>{if(!l.prog||!l.prog[id])return false;delete l.prog[id]}).then(ok=>ok&&toast('Étape retirée'))}
  else if(b.dataset.sug&&canEdit()){ev.preventDefault();const s=SG[+b.dataset.sug];if(!s)return;editing=true;render();const f=document.getElementById('nwForm');f.t.value=s.name.slice(0,60);f.n.value=(s.sub||'').slice(0,120);f.t.focus();f.scrollIntoView({block:'center'})}
}
function onSubmit(ev){
  if(ev.target.id!=='nwForm')return;ev.preventDefault();if(!canEdit())return;
  const f=ev.target,e={d:f.d.value,h:/^\d\d:\d\d$/.test(f.h.value)?f.h.value:'',t:f.t.value.trim().slice(0,60),n:f.n.value.trim().slice(0,120),r:f.r.checked?1:0,by:me(),at:Date.now()};
  if(!e.t)return;const id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  openDay=e.d;document.activeElement.blur();
  save((t,l)=>{l.prog=l.prog||{};l.prog[id]=e}).then(ok=>{if(ok){toast('Ajouté au programme 👍');render()}});
}
const go=()=>{render();setInterval(render,20000)};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
})();
