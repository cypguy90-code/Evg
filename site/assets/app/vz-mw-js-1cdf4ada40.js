
(function(){
'use strict';
if(window.__vzMW)return;window.__vzMW=1;
function g(n){try{return new Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var TITLES=[[0,'Touriste'],[250,'Petite frappe'],[500,'Caïd du quartier'],[1000,'Parrain de Saragosse'],[2000,'El Patrón'],[3000,'Légende de Vice Zaragoza']];
/* Exploits : comptés tout seuls, une fois par joueur, sans témoin. Stockés dans league.exploits (même nœud que le classement). */
var EXPLOITS={
  fuga3d:{pts:200,icon:'🎮',label:'Finir La Fuga 3D (n’importe quelle fin)',go:function(){star('fuga3d')}},
  phone1:{pts:100,icon:'📱',label:'Finir une conversation du tél de Thomas',go:function(){var o=g('openPhone');if(o)o()}},
  phoneAll:{pts:300,icon:'🗂️',label:'Finir les 14 conversations du téléphone',go:function(){var o=g('openPhone');if(o)o()}},
  express:{pts:100,icon:'⚡',label:'Réussir un Défi express',go:function(){var s=g('switchTab');if(s)s('qg');setTimeout(function(){var e=document.getElementById('v13-express');if(e)e.scrollIntoView({block:'center'})},200)}},
  vzCity3:{pts:100,icon:'🌆',label:'Réussir 3 missions dans Vice Zaragoza',go:function(){location.href='/fuga3d/ville.html'}},
  vzCity:{pts:250,icon:'🚗',label:'Finir l’histoire de Vice Zaragoza (n’importe quelle fin)',go:function(){location.href='/fuga3d/ville.html'}},
  patron:{pts:50,icon:'🎙️',label:'Faire parler El Patrón',go:function(){if(window.vzPatron)vzPatron()}}
};
function star(id){var dx=g('dx');if(dx&&dx.hub)dx.hub('',id)}
function crew(n){var P=g('PARTICIPANTS')||[];return P.indexOf(n)>=0}
function me(){return g('currentUser')}
function league(){var t=g('tree')||{};return t.league||{}}
function online(){return !!g('loaded')&&!!g('connected')}
var QKEY='vz-exploits-pending';
function queue(){try{return JSON.parse(localStorage.getItem(QKEY)||'[]')}catch(e){return[]}}
function setQueue(q){try{localStorage.setItem(QKEY,JSON.stringify(q))}catch(e){}}
function has(id,name){var x=league().exploits;return !!(x&&x[id]&&x[id][name])}
var busy=false;
async function flush(){
  if(busy||!online())return;
  var R=+(league().resetAt||0);
  var q=queue().filter(function(x){return EXPLOITS[x.id]&&crew(x.name)&&!has(x.id,x.name)&&x.at>R});
  if(!q.length)return setQueue([]);
  var up=g('mwUpdate');if(!up)return;
  busy=true;
  try{
    var ok=await up(function(t,l){
      l.exploits=l.exploits||{};var n=0;
      q.forEach(function(x){l.exploits[x.id]=l.exploits[x.id]||{};if(!l.exploits[x.id][x.name]){l.exploits[x.id][x.name]=x.at;n++}});
      if(!n)return false;
    },'exploits');
    if(ok){setQueue([]);q.forEach(function(x){if(x.name===me())toast('+'+EXPLOITS[x.id].pts+' pts Most Wanted · '+EXPLOITS[x.id].label)})}
  }finally{busy=false}
}
function toast(t){var s=g('showToast');if(s)s(t)}
/* Appelé par les jeux. Hors ligne, l'exploit attend et part dès que la synchro revient. */
window.vzExploit=function(id){
  var name=me();if(!EXPLOITS[id]||!crew(name)||has(id,name))return;
  var q=queue();if(q.some(function(x){return x.id===id&&x.name===name}))return;
  q.push({id:id,name:name,at:Date.now()});setQueue(q);flush();if(id!=='patron'&&window.evgPassed)evgPassed();
};
/* Exploits déjà faits sur ce téléphone (sauvegardes locales des jeux). */
/* Après une remise à zéro, chaque téléphone prend une base : seuls les nouveaux exploits comptent. */
function counts(short){var n={end:0,ph:0,vm:0,ve:0};try{var vz=JSON.parse(localStorage.getItem('vz-open-done')||'{}');n.vm=+vz.n||0;n.ve=vz.end?1:0}catch(x){}try{var e=JSON.parse(localStorage.getItem('vz_fuga3d_endings:'+short)||'[]');n.end=Array.isArray(e)?e.length:0}catch(x){}try{var ph=JSON.parse(localStorage.getItem('vz-phone-v14')||'{}');n.ph=Object.keys(ph.done||{}).length}catch(x){}return n}
function baseline(short){
  var R=+(league().resetAt||0),b=null;try{b=JSON.parse(localStorage.getItem('vz-mw-base')||'null')}catch(x){}
  if(!R)return{end:0,ph:0,vm:0,ve:0};
  if(!b||b.reset!==R||b.who!==short){var c=counts(short);b={reset:R,who:short,end:c.end,ph:c.ph,vm:c.vm,ve:c.ve};try{localStorage.setItem('vz-mw-base',JSON.stringify(b))}catch(x){}}
  return b;
}
function scan(){
  var name=me();if(!crew(name))return;
  var short=String(name).replace('👑','').trim(),c=counts(short),b=baseline(short);
  if(c.end>b.end)vzExploit('fuga3d');
  if(c.ph>b.ph)vzExploit('phone1');
  if(c.ph>=14&&b.ph<14)vzExploit('phoneAll');
  if(c.vm>=3&&(b.vm||0)<3)vzExploit('vzCity3');
  if(c.ve>(b.ve||0))vzExploit('vzCity');
}
function rows(){
  var base=(g('mwRows')||function(){return[]})(),x=league().exploits||{};
  var list=base.map(function(r){return{name:r.name,items:r.items.slice(),total:r.total}});
  list.forEach(function(r){Object.keys(EXPLOITS).forEach(function(id){if(x[id]&&x[id][r.name]){r.items.push({label:EXPLOITS[id].label+' · automatique',pts:EXPLOITS[id].pts,at:x[id][r.name]});r.total+=EXPLOITS[id].pts}})});
  list.sort(function(a,b){return b.total-a.total});
  list.forEach(function(v,i){v.rank=v.total?(i&&v.total===list[i-1].total?list[i-1].rank:i+1):0});
  return list;
}
function title(t){var r=TITLES[0];TITLES.forEach(function(x){if(t>=x[0])r=x});return r}
function nextTitle(t){for(var i=0;i<TITLES.length;i++)if(TITLES[i][0]>t)return TITLES[i];return null}
function stars(t){var lvl=TITLES.indexOf(title(t)),s='';for(var i=1;i<=5;i++)s+='<i'+(i<=lvl?' class="on"':'')+'>★</i>';return s}
function ini(n){n=String(n||'?');return n.indexOf('👑')>=0?'👑':esc(n.trim().charAt(0).toUpperCase())}
function slugN(n){return String(n||'').replace('👑','').trim().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function nImg(n,cls){var t=esc(n);return '<img class="'+cls+'" src="assets/mw-n-'+slugN(n)+'.png" alt="'+t+'" onerror="this.outerHTML=\'<b>'+t+'</b>\'">'}
function tImg(total,cls){var i=TITLES.indexOf(title(total));return '<img class="'+cls+'" src="assets/mw-t-'+i+'.png" alt="'+esc(title(total)[1])+'">'}
var PALM='<svg viewBox="0 0 120 150" aria-hidden="true"><path d="M58 150 C60 110 62 80 70 52 L74 53 C67 82 66 112 66 150Z"/><path d="M72 50 C50 34 24 38 4 54 C26 44 50 44 70 56Z M72 50 C86 28 106 22 120 26 C104 32 90 42 76 56Z M72 50 C70 26 58 10 40 4 C54 16 64 32 68 54Z M72 50 C96 44 114 52 120 68 C104 58 88 56 74 58Z M72 50 C52 52 36 64 30 82 C44 68 58 60 72 56Z"/></svg>';
function ways(name){
  var l=league(),t=g('tree')||{},S=g('appState')||{},out=[];
  var kartMine=l.kart&&l.kart.name===name;
  out.push({icon:'🏁',label:'Gagner le karting',how:'wit',pts:500,done:kartMine,go:function(){g('mwAsk')('kart')},cta:crew(l.kart&&l.kart.name)?'Vainqueur : '+l.kart.name:'Un témoin désigne le vainqueur'});
  var gDone=(S.challenges||[]).filter(function(c){return c.id!=='ch_4'&&l.done&&l.done[c.id]&&l.done[c.id].name===name}).length,gAll=(S.challenges||[]).filter(function(c){return c.id!=='ch_4'}).length;
  out.push({icon:'🎯',label:'Réussir un gage',how:'wit',pts:150,each:1,done:false,count:gDone+'/'+gAll,go:function(){var dx=g('dx');if(dx)dx.hub('fun','quests')},cta:'Un témoin valide pour toi'});
  var cDone=(S.bounties||[]).filter(function(b){return l.claimed&&l.claimed[b.id]&&l.claimed[b.id].name===name}).length;
  out.push({icon:'📜',label:'Remplir un contrat',how:'wit',pts:300,each:1,done:false,count:cDone+'/'+(S.bounties||[]).length,go:function(){g('jumpTo')('challenges','mwContracts')},cta:'Un témoin valide pour toi'});
  var lead=(g('firstNames')||function(){return[]})(t.arcade&&t.arcade.fuga2);
  out.push({icon:'🚓',label:'Tenir le record de La Fuga classique',how:'auto',pts:250,done:lead.indexOf(name)>=0,go:function(){g('showHQ')('race')},cta:lead.length?'Record : '+lead.join(' · '):'Aucun record pour l’instant'});
  Object.keys(EXPLOITS).forEach(function(id){var e=EXPLOITS[id];out.push({icon:e.icon,label:e.label,how:'auto',pts:e.pts,done:has(id,name),go:e.go,cta:'Compté tout seul, une fois'})});
  out.push({icon:'🍻',label:'Bon pronostic « qui a bu le plus »',how:'wit',pts:100,done:false,go:function(){var w=document.getElementById('mwDrinks');if(w)w.scrollIntoView({block:'start',behavior:'smooth'})},cta:'Pari avant le premier verre'});
  return out;
}
function render(){
  var host=document.getElementById('wanted');if(!host)return;
  var box=document.getElementById('vzMW');
  if(!box){box=document.createElement('div');box.id='vzMW';var grid=host.querySelector('.mwGrid');host.insertBefore(box,grid||null)}
  var R=rows(),name=me(),mine=R.filter(function(r){return r.name===name})[0]||{name:name||'?',total:0,rank:0,items:[]};
  var tt=title(mine.total),nx=nextTitle(mine.total),prev=tt[0],pct=nx?Math.round((mine.total-prev)/(nx[0]-prev)*100):100;
  var pod=[2,1,3].map(function(rk){var w=R.filter(function(r){return r.rank===rk});
    if(!w.length)return '<div class="mwPost empty"><span class="rk">'+['','N°1','N°2','N°3'][rk]+'</span><img class="w" src="assets/mw-wanted.png" alt="Wanted"><div class="f">?</div><b>Prime à prendre</b><small>&nbsp;</small></div>';
    return '<div class="mwPost"><span class="rk">'+['','N°1','N°2','N°3'][rk]+'</span><img class="w" src="assets/mw-wanted.png" alt="Wanted"><div class="f">'+ini(w[0].name)+'</div>'+w.map(function(v){return nImg(v.name,'pn')}).join('')+'<span class="pts">'+w[0].total+' pts</span><small>'+esc(title(w[0].total)[1])+'</small></div>'}).join('');
  var W=ways(name).map(function(w,i){return '<button type="button" class="mwWay'+(w.done?' done':'')+'" data-way="'+i+'"><i aria-hidden="true">'+w.icon+'</i><span><b>'+esc(w.label)+'</b><small><span class="mwTag '+w.how+'">'+(w.how==='auto'?'Auto':'Témoin')+'</span>'+esc(w.cta)+'</small></span><strong>+'+w.pts+(w.each?' <span>chacun · '+w.count+'</span>':w.done?'<span>✔ fait</span>':'<span>Y aller →</span>')+'</strong></button>'}).join('');
  var log=[];R.forEach(function(r){r.items.forEach(function(it){log.push({name:r.name,label:it.label,pts:it.pts,at:it.at||0})})});
  log.sort(function(a,b){return b.at-a.at});
  var L=log.slice(0,8).map(function(x){return '<p><b>+'+x.pts+'</b><span>'+esc(x.name)+' · '+esc(x.label)+'</span>'+(x.at?'<small>'+new Date(x.at).toLocaleString('fr-FR',{weekday:'short',hour:'2-digit',minute:'2-digit'})+'</small>':'')+'</p>'}).join('')||'<p class="mwEmpty">Personne n’a encore marqué. Lance un jeu ou un gage ci-dessus.</p>';
  var keep={};box.querySelectorAll('.mwAll details[open]').forEach(function(d){keep[d.dataset.p]=1});
  var A=R.map(function(r){return '<details data-p="'+esc(r.name)+'"'+(keep[r.name]?' open':'')+(r.name===name?' class="me"':'')+'><summary><b>'+(r.rank||'–')+'</b><span>'+nImg(r.name,'nm')+'<small>'+(r.name===name?'toi · ':'')+esc(title(r.total)[1])+'</small></span><strong>'+r.total+' pts</strong></summary>'+(r.items.map(function(x){return '<p><b>+'+x.pts+'</b> '+esc(x.label)+'</p>'}).join('')||'<p>Aucun point pour le moment.</p>')+'</details>'}).join('');
  box.innerHTML='<div class="mwT"><div class="mwSun"></div><div class="mwFloor"></div><span class="mwPalm l">'+PALM+'</span><span class="mwPalm r">'+PALM+'</span><div class="mwTin"><small>VICE ZARAGOZA · CLASSEMENT GÉNÉRAL</small><img src="assets/gta-mostwanted.png" alt="Most Wanted"><div class="mwStars">'+stars(R[0]&&R[0].total||0)+'</div><p>Chaque jeu, gage ou contrat te fait monter. Les 12 joueurs, Thomas compris.</p></div></div>'+
    '<section class="mwMe" aria-label="Ta fiche"><div class="mwFace">'+ini(mine.name)+'</div><div>'+nImg(mine.name,'mwName')+tImg(mine.total,'mwRankT')+'<span class="r"><span class="mwBig">'+mine.total+' pts</span> · '+(mine.rank?'N° '+mine.rank:'Pas encore classé')+' / '+R.length+' · '+esc(tt[1])+'</span><div class="mwStars">'+stars(mine.total)+'</div><div class="mwBar"><i style="width:'+pct+'%"></i></div><div class="mwNext">'+(nx?'Encore '+(nx[0]-mine.total)+' pts pour devenir '+esc(nx[1]):'Rang maximum atteint. Respect.')+'</div></div></section>'+
    '<section class="mwPodS" aria-label="Podium"><h3>Le podium</h3><img class="mwH" src="assets/mw-h-podium.png" alt="Le podium"><div class="mwPod">'+pod+'</div></section>'+
    '<section aria-label="Comment gagner des points"><h3>Comment gagner des points</h3><img class="mwH" src="assets/mw-h-ways.png" alt="Comment marquer"><div class="mwWays">'+W+'</div></section>'+
    '<div><section class="mwLog" aria-label="Derniers coups"><h3>Derniers coups</h3><img class="mwH" src="assets/mw-h-log.png" alt="Derniers coups">'+L+'</section>'+
    '<section class="mwAll" aria-label="Classement complet" style="margin-top:16px"><h3>Classement complet</h3><img class="mwH" src="assets/mw-h-all.png" alt="Classement">'+A+'</section></div>'+
    (crew(name)&&!isThomas(name)?'<section class="mwZone" aria-label="Zone témoins"><h3>Zone témoins</h3><p>Nouvelle partie ? Remets tous les compteurs à zéro.'+(league().resetAt?' Dernière remise à zéro : '+new Date(league().resetAt).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+(league().resetBy?' par '+esc(league().resetBy):'')+'.':'')+'</p><button type="button" onclick="vzMwReset()">🧹 Remettre les compteurs à zéro</button></section>':'');
  var list=ways(name);
  box.querySelectorAll('.mwWay').forEach(function(b){b.onclick=function(){var w=list[+b.dataset.way];if(w&&w.go)w.go()}});
}
/* Remise à zéro des compteurs (témoins seulement, code des témoins + confirmation).
   Vide le nœud league (gages validés, karting, pronostics, exploits) ; le record de La Fuga reste
   dans son classement mais ne rapporte plus de points tant qu'il n'est pas battu. */
var H_UNLOCK='2cf17015adaf22bfc66471fba7a173885ddeb55b489953c8d530ea7371c8f492';
function sha(t){if(!window.crypto||!crypto.subtle)return Promise.resolve('');return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')})}
function isThomas(n){return /thomas/i.test(String(n||''))}
window.vzMwReset=function(){
  var name=me();
  if(!crew(name)||isThomas(name)){toast('Réservé aux témoins.');return}
  var old=document.getElementById('vzMwReset');if(old)old.remove();
  var d=document.createElement('dialog');d.id='vzMwReset';d.className='sheet';
  d.innerHTML='<form method="dialog" class="mwRz"><h3>Remettre Most Wanted à zéro</h3>'+
    '<p>Tous les points repartent de zéro pour les 12 : gages validés, karting, pronostics et exploits. Le reste de l’app (plan, budget, photos, jeux) n’est pas touché. <b>Impossible d’annuler.</b></p>'+
    '<label>Code des témoins<input name="c" type="password" autocomplete="off" autocapitalize="characters" required></label>'+
    '<label class="ck"><input name="k" type="checkbox" required> Je confirme la remise à zéro</label>'+
    '<p class="err" hidden></p><div class="row"><button value="no" type="button" class="no">Annuler</button><button value="ok" class="ok">Remettre à zéro</button></div></form>';
  document.body.appendChild(d);
  var f=d.querySelector('form'),err=d.querySelector('.err');
  d.querySelector('.no').onclick=function(){d.close();d.remove()};
  f.onsubmit=async function(ev){
    ev.preventDefault();
    var code=(f.c.value||'').trim().toUpperCase();
    if((await sha(code))!==H_UNLOCK){err.hidden=false;err.textContent='Code incorrect.';return}
    var up=g('mwUpdate');if(!up||!online()){err.hidden=false;err.textContent='Connexion requise : réessaie quand la synchro est verte.';return}
    var arc=(g('tree')||{}).arcade||{},fb={};Object.keys(arc.fuga2||{}).forEach(function(k){fb[k]=arc.fuga2[k]});
    var ok=await up(function(t){t.league={resetAt:Date.now(),resetBy:String(name),fugaBase:fb}});
    if(ok){setQueue([]);try{localStorage.removeItem('vz-mw-base')}catch(x){}d.close();d.remove();toast('🧹 Most Wanted remis à zéro.');var r=g('mwRender');if(r)r()}
    else{err.hidden=false;err.textContent='Écriture refusée. Réessaie.'}
  };
  d.showModal();
};
/* Se branche sur le rendu du classement d'origine (calculs, écritures et pronostic inchangés). */
var orig=window.mwRender;
if(typeof orig==='function'){window.mwRender=function(){var r=orig.apply(this,arguments);try{render();scan();flush();badges()}catch(e){}return r}}
window.vzMwRender=render;
var BADGE={fuga3d:'fuga3d',phone:'phone1',patron:'patron'};
function badges(){
  var name=me();
  Object.keys(BADGE).forEach(function(k){var b=document.querySelector('.vzStar[data-star='+k+']');if(!b)return;
    var id=BADGE[k],done=crew(name)&&has(id,name),em=b.querySelector('.vzPts');
    if(!em){em=document.createElement('em');em.className='vzPts';(b.querySelector('span')||b).appendChild(em)}
    var txt=done?'🏆 ✔ compté':'🏆 +'+EXPLOITS[id].pts+' pts';if(em.textContent!==txt){em.textContent=txt;em.classList.toggle('ok',done)}});
  var ex=document.getElementById('v13-express');
  if(ex&&!ex.querySelector('.vzPts')){var e2=document.createElement('em');e2.className='vzPts';e2.textContent='🏆 +100 pts au 1er défi réussi';var h=ex.querySelector('h2,h3,b')||ex.firstChild;if(h&&h.parentNode)h.parentNode.insertBefore(e2,h.nextSibling)}
}
var bt=0;new MutationObserver(function(){if(bt)return;bt=setTimeout(function(){bt=0;badges()},120)}).observe(document.body,{childList:true,subtree:true});
function boot(){try{render();scan();badges()}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
addEventListener('online',flush);
})();
