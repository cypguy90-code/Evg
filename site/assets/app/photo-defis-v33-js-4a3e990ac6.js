/* Défis photo (V33) : une photo par défi, le groupe vote, 3 « validé » et plus de oui que de non = points Most Wanted.
   Photos : même stockage chiffré que l'album (evgMedia01). Votes : tree.league.phd (nœud du classement, evg/v2). */
(function(){
'use strict';
if(window.__vzPhD)return;window.__vzPhD=1;
function g(n){try{return new Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var NEED=3;
var DEFIS=[
  {id:'p1',pts:150,icon:'💃',t:'Thomas danse un paso doble avec une inconnue'},
  {id:'p2',pts:150,icon:'🎤',t:'Chanter en espagnol dans un bar, micro ou pas'},
  {id:'p3',pts:100,icon:'🥘',t:'Photo avec une paella plus grande que ta tête'},
  {id:'p4',pts:200,icon:'⛪',t:'Photo de groupe complète devant la basilique du Pilar'},
  {id:'p5',pts:150,icon:'🧔',t:'Se faire offrir un verre par un local'},
  {id:'p6',pts:100,icon:'🐂',t:'Pose de torero avec un passant en taureau'},
  {id:'p7',pts:150,icon:'👮',t:'Selfie avec un policier ou un agent (souriant)'},
  {id:'p8',pts:100,icon:'🕶️',t:'Thomas porte le déguisement du jour 3 h d’affilée'},
  {id:'p9',pts:150,icon:'🧾',t:'Faire signer une serviette « Viva Thomas » par 5 inconnus'},
  {id:'p10',pts:100,icon:'🚕',t:'Photo pyramide humaine (au moins 4 personnes)'},
  {id:'p11',pts:200,icon:'💍',t:'Une inconnue donne un conseil de mariage à Thomas (photo avec elle)'},
  {id:'p12',pts:150,icon:'🌅',t:'Le groupe au lever du soleil, encore debout'},
  {id:'p13',pts:150,icon:'🎾',t:'Thomas en pleine pose « revers de Federer », avec un objet qui n’est pas une raquette'},
  {id:'p14',pts:200,icon:'😱',t:'Thomas souriant à côté d’une pancarte « Allez Djokovic »'}
];
var byId={};DEFIS.forEach(function(d){byId[d.id]=d});
function crew(n){return (g('PARTICIPANTS')||[]).indexOf(n)>=0}
function me(){return g('currentUser')}
function league(){var t=g('tree')||{};return t.league||{}}
function toast(t){var s=g('showToast');if(s)s(t)}
function tally(e){var y=0,n=0,v=(e&&e.v)||{};Object.keys(v).forEach(function(k){if(k===e.who||!crew(k))return;if(v[k]===1)y++;else if(v[k]===-1)n++});return{y:y,n:n,ok:y>=NEED&&y>n}}
function entries(){
  var p=league().phd||{},out=[];
  Object.keys(p).forEach(function(cid){if(!byId[cid])return;var c=p[cid]||{};Object.keys(c).forEach(function(mid){var e=c[mid];if(e&&crew(e.who)&&/^m_[a-f0-9]{32}$/.test(mid))out.push({cid:cid,mid:mid,who:e.who,by:e.by,at:+e.at||0,v:e.v||{}})})});
  out.sort(function(a,b){return b.at-a.at});return out;
}
/* Points : une fois par défi et par joueur, au premier envoi validé. */
function awards(){
  var seen={},list=[];
  entries().slice().reverse().forEach(function(e){var k=e.cid+'|'+e.who,t=tally(e);if(t.ok&&!seen[k]){seen[k]=1;list.push({name:e.who,label:'📸 '+byId[e.cid].t+' · validé par le groupe',pts:byId[e.cid].pts,at:e.at})}});
  return list;
}
/* Ajoute les défis photo au classement (lu par l'écran Most Wanted). */
var base=window.mwRows;
if(typeof base==='function'){
  window.mwRows=function(){
    var rows=base.apply(this,arguments);
    try{
      var A=awards();if(!A.length)return rows;
      rows=rows.map(function(r){return{name:r.name,items:r.items.slice(),total:r.total}});
      A.forEach(function(a){var r=rows.filter(function(x){return x.name===a.name})[0];if(r){r.items.push(a);r.total+=a.pts}});
      rows.sort(function(a,b){return b.total-a.total});
      rows.forEach(function(v,i){v.rank=v.total?(i&&v.total===rows[i-1].total?rows[i-1].rank:i+1):0});
    }catch(e){}
    return rows;
  };
}
var css='#vzPhD{margin:18px 0;padding:16px;border-radius:18px;background:linear-gradient(160deg,#2a0f3d,#120a22);border:1px solid rgba(255,63,164,.35);color:#fff;font-family:Inter,sans-serif}'+
'#vzPhD h3{font-family:"Bebas Neue",sans-serif;font-size:30px;letter-spacing:1px;margin:0;color:#ff3fa4}'+
'#vzPhD .sub{font-size:13px;opacity:.8;margin:2px 0 12px}'+
'#vzPhD .tabs{display:flex;gap:6px;margin-bottom:12px}#vzPhD .tabs button{flex:1;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff;font-weight:800;font-size:13px}#vzPhD .tabs button.on{background:#ff3fa4;border-color:#ff3fa4}'+
'#vzPhD .d{display:flex;align-items:center;gap:10px;padding:10px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,.06)}#vzPhD .d i{font-style:normal;font-size:24px}#vzPhD .d span{flex:1;min-width:0;font-size:14px;line-height:1.3}#vzPhD .d small{display:block;opacity:.7;font-size:12px;margin-top:2px}'+
'#vzPhD .d button{flex:none;width:auto;min-width:0;padding:9px 10px;border-radius:10px;border:0;background:#ffd166;color:#1a0f2e;font-weight:900;font-size:13px;white-space:nowrap}#vzPhD .d.ok{outline:1px solid #3ee08f}'+
'#vzPhD .card{border-radius:14px;overflow:hidden;background:rgba(0,0,0,.35);margin-bottom:12px}#vzPhD .card img{display:block;width:100%;max-height:340px;object-fit:cover;background:#000}'+
'#vzPhD .card .in{padding:10px}#vzPhD .card b{font-size:14px}#vzPhD .card p{margin:4px 0 8px;font-size:12px;opacity:.75}'+
'#vzPhD .vote{display:flex;gap:8px;align-items:center}#vzPhD .vote button{flex:1;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.07);color:#fff;font-weight:800;font-size:14px}#vzPhD .vote button.mine{background:#3ee08f;color:#06140c;border-color:#3ee08f}#vzPhD .vote button.no.mine{background:#ff5470;border-color:#ff5470;color:#fff}'+
'#vzPhD .badge{display:inline-block;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:900;background:#ffd166;color:#1a0f2e;margin-left:6px}#vzPhD .badge.ok{background:#3ee08f}'+
'#vzPhD .empty{opacity:.7;font-size:14px;text-align:center;padding:14px}'+
'#phdDlg{border:0;border-radius:18px;padding:18px;background:#1a0f2e;color:#fff;width:min(92vw,380px);font-family:Inter,sans-serif}#phdDlg::backdrop{background:rgba(0,0,0,.7)}#phdDlg h4{margin:0 0 6px;font-size:17px}#phdDlg p{font-size:13px;opacity:.8;margin:0 0 12px}'+
'#phdDlg select,#phdDlg .pick{width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font-size:15px;margin-bottom:10px;box-sizing:border-box}#phdDlg select option{color:#000}'+
'#phdDlg .go{width:100%;padding:13px;border-radius:12px;border:0;background:#ff3fa4;color:#fff;font-weight:900;font-size:16px;margin-bottom:6px}#phdDlg .no{width:100%;background:none;border:0;color:#fff;opacity:.6;padding:8px}'+
'#phdBig{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center}#phdBig img{max-width:100%;max-height:100%}';
var tab='todo',thumbs={};
function thumb(mid){var idx=g('mediaIndex');var m=idx&&idx.get&&idx.get(mid);return m&&m.thumb?'data:image/jpeg;base64,'+m.thumb:''}
function render(){
  var host=document.getElementById('wanted');if(!host)return;
  if(!document.getElementById('vzPhDcss')){var st=document.createElement('style');st.id='vzPhDcss';st.textContent=css;document.head.appendChild(st)}
  var box=document.getElementById('vzPhD');
  if(!box){box=document.createElement('section');box.id='vzPhD';var after=document.getElementById('vzMW');if(after&&after.nextSibling)host.insertBefore(box,after.nextSibling);else host.appendChild(box);box.addEventListener('click',onClick)}
  var E=entries(),name=me(),toVote=E.filter(function(e){var t=tally(e);return !t.ok&&e.who!==name&&!e.v[name]}).length;
  var done={};awards().forEach(function(a){done[a.label]=1});
  var html='<h3>📸 Défis photo</h3><p class="sub">Fais le défi, envoie la photo, le groupe vote. '+NEED+' « validé » (et plus de oui que de non) = points Most Wanted.</p>'+
    '<div class="tabs"><button type="button" data-tab="todo" class="'+(tab==='todo'?'on':'')+'">Défis</button><button type="button" data-tab="vote" class="'+(tab==='vote'?'on':'')+'">À voter'+(toVote?' ('+toVote+')':'')+'</button></div>';
  if(tab==='todo'){
    html+=DEFIS.map(function(d){
      var mine=E.filter(function(e){return e.cid===d.id}),ok=mine.filter(function(e){return tally(e).ok});
      var st=ok.length?'✔ Validé : '+ok.map(function(e){return esc(e.who)}).filter(function(v,i,a){return a.indexOf(v)===i}).join(', '):mine.length?mine.length+' photo(s) en vote':'Personne pour l’instant';
      return '<div class="d'+(ok.length?' ok':'')+'"><i>'+d.icon+'</i><span>'+esc(d.t)+'<small>+'+d.pts+' pts · '+st+'</small></span><button type="button" data-send="'+d.id+'">📷 Photo</button></div>';
    }).join('');
  }else{
    html+=E.length?E.map(function(e){
      var d=byId[e.cid],t=tally(e),my=e.v[name]||0,src=thumb(e.mid),self=e.who===name;
      return '<div class="card">'+(src?'<img src="'+src+'" alt="" data-big="'+e.mid+'">':'<p class="empty">Photo en chargement…</p>')+
        '<div class="in"><b>'+d.icon+' '+esc(d.t)+'</b><span class="badge'+(t.ok?' ok':'')+'">'+(t.ok?'+'+d.pts+' pts':t.y+'/'+NEED)+'</span>'+
        '<p>'+esc(e.who)+(e.by&&e.by!==e.who?' · envoyé par '+esc(e.by):'')+' · 👍 '+t.y+' · 👎 '+t.n+'</p>'+
        (self?'<p>C’est ton défi : les autres votent.</p>':crew(name)?'<div class="vote"><button type="button" class="yes'+(my===1?' mine':'')+'" data-vote="'+e.cid+'|'+e.mid+'|1">👍 Validé</button><button type="button" class="no'+(my===-1?' mine':'')+'" data-vote="'+e.cid+'|'+e.mid+'|-1">👎 Refusé</button></div>':'')+
        (e.by===name?'<button type="button" class="no" style="background:none;border:0;color:#fff;opacity:.5;font-size:12px;margin-top:6px" data-del="'+e.cid+'|'+e.mid+'">Retirer ma photo</button>':'')+
        '</div></div>';
    }).join(''):'<p class="empty">Aucune photo pour l’instant. Lance un défi !</p>';
  }
  box.innerHTML=html;
}
async function vote(cid,mid,val){
  var name=me();if(!crew(name))return toast('Choisis ton profil d’abord.');
  var up=g('mwUpdate');if(!up)return;
  var ok=await up(function(t,l){var e=l.phd&&l.phd[cid]&&l.phd[cid][mid];if(!e||e.who===name)return false;e.v=e.v||{};if(e.v[name]===val)delete e.v[name];else e.v[name]=val});
  if(ok){var e=entries().filter(function(x){return x.mid===mid})[0];if(e&&tally(e).ok){toast('🎉 Défi validé pour '+e.who+' !');if(val&&window.evgPassed)evgPassed()}}
}
async function del(cid,mid){
  if(!confirm('Retirer cette photo du défi ?'))return;
  var up=g('mwUpdate');if(!up)return;
  await up(function(t,l){var c=l.phd&&l.phd[cid];if(!c||!c[mid]||c[mid].by!==me())return false;delete c[mid]});
}
function send(cid){
  var d=byId[cid],name=me();if(!crew(name))return toast('Choisis ton profil d’abord.');
  var dlg=document.createElement('dialog');dlg.id='phdDlg';
  var opts=(g('PARTICIPANTS')||[]).map(function(n){return '<option'+(n.indexOf('Thomas')===0?' selected':'')+'>'+esc(n)+'</option>'}).join('');
  dlg.innerHTML='<h4>'+d.icon+' '+esc(d.t)+'</h4><p>Qui a réussi le défi ? Il ne pourra pas voter pour lui-même.</p><select>'+opts+'</select><input class="pick" type="file" accept="image/*"><button type="button" class="go">Envoyer au vote</button><button type="button" class="no">Annuler</button>';
  document.body.appendChild(dlg);dlg.showModal();
  dlg.querySelector('.no').onclick=function(){dlg.close();dlg.remove()};
  var go=dlg.querySelector('.go');
  go.onclick=async function(){
    var f=dlg.querySelector('input').files[0],who=dlg.querySelector('select').value;
    if(!f)return toast('Choisis ou prends une photo.');
    if(!crew(who))return;
    var pub=g('publishMedia'),up=g('mwUpdate');if(!pub||!up)return toast('Appli pas prête, réessaie.');
    go.disabled=true;go.textContent='Envoi…';
    try{
      var mid=await pub(f,'photo','Défi : '+d.t+' · '+who,name);
      var ok=await up(function(t,l){l.phd=l.phd||{};l.phd[cid]=l.phd[cid]||{};l.phd[cid][mid]={who:who,by:name,at:Date.now()}});
      dlg.close();dlg.remove();
      if(ok){tab='vote';render();toast('📸 Photo envoyée : le groupe peut voter.')}
    }catch(e){toast(e&&e.message||'Envoi impossible.');go.disabled=false;go.textContent='Envoyer au vote'}
  };
}
async function big(mid){
  var url;try{url=await g('mediaURL')(mid)}catch(e){return toast('Photo indisponible.')}
  var o=document.createElement('div');o.id='phdBig';o.innerHTML='<img alt="">';o.firstChild.src=url;o.onclick=function(){o.remove()};document.body.appendChild(o);
}
function onClick(ev){
  var b=ev.target.closest('[data-tab],[data-send],[data-vote],[data-del],[data-big]');if(!b)return;
  if(b.dataset.tab){tab=b.dataset.tab;render()}
  else if(b.dataset.send)send(b.dataset.send);
  else if(b.dataset.vote){var p=b.dataset.vote.split('|');vote(p[0],p[1],+p[2])}
  else if(b.dataset.del){var q=b.dataset.del.split('|');del(q[0],q[1])}
  else if(b.dataset.big)big(b.dataset.big);
}
window.vzPhotoDefis=function(){var s=g('showHQ');if(s)s('wanted');tab='todo';render();setTimeout(function(){var e=document.getElementById('vzPhD');if(e)e.scrollIntoView({block:'start',behavior:'smooth'})},150)};
var orig=window.mwRender;
if(typeof orig==='function'){window.mwRender=function(){var r=orig.apply(this,arguments);try{render()}catch(e){}return r}}
/* Les miniatures arrivent après le classement : on redessine quand l'album change. */
var rm=window.renderMedia;
if(typeof rm==='function'){window.renderMedia=function(){var r=rm.apply(this,arguments);try{if(tab==='vote')render()}catch(e){}return r}}
/* Bouton d'accès depuis le QG. */
function qgBtn(){var f=document.querySelector('#hqHome .files')||document.querySelector('.files');if(!f||document.getElementById('phdQG'))return;var b=document.createElement('button');b.id='phdQG';b.type='button';b.innerHTML='📸 &nbsp; Défis photo · votez ! →';b.addEventListener('click',window.vzPhotoDefis);f.insertBefore(b,f.firstChild)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',qgBtn);else qgBtn();
try{render()}catch(e){}
})();
