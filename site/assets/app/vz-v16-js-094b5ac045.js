
(function(){
'use strict';
if(window.__vz16)return;window.__vz16=true;
var $=function(id){return document.getElementById(id)};
var THOMAS='Thomas 👑';
// Codes (empreintes SHA-256 seulement) : accès Thomas « 1303 », déverrouillage par un témoin « VICE66 ».
var H_THOMAS='58070c528ac8e387bfc110298bf417979caaa9ec0612a18f3c6ae17bd425090d';
var H_UNLOCK='2cf17015adaf22bfc66471fba7a173885ddeb55b489953c8d530ea7371c8f492';
function g(name){try{return new Function('return typeof '+name+'!=="undefined"?'+name+':undefined')()}catch(e){return undefined}} // globals of the QG scripts (appState, PLACES_CATALOG…)
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function store(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function read(k){try{return localStorage.getItem(k)}catch(e){return null}}
function sha(t){
  if(!window.crypto||!crypto.subtle)return Promise.resolve('');
  return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')});
}
function toast(t){if(typeof window.showToast==='function')window.showToast(t)}
function soundsOn(){return read('vz-events')!=='off'}

/* ======================= GTA : Mission passed / Wasted ======================= */
var fx=document.createElement('div');fx.id='vzGtaFx';fx.setAttribute('role','status');fx.setAttribute('aria-live','polite');
fx.innerHTML='<img alt=""><p></p>';document.body.appendChild(fx);
var fxTimer=0,clipEl=null;
function clip(key,vol){
  if(!soundsOn())return;
  var map=g('samples')||{},src=map[key];if(!src)return;
  try{if(clipEl)clipEl.pause();clipEl=new Audio(src);clipEl.volume=vol||0.8;clipEl.play().catch(function(){})}catch(e){}
}
function show(kind,text){
  fx.className='';fx.querySelector('img').src=kind==='passed'?'assets/gta-passed.png':'assets/gta-wasted.png';
  fx.querySelector('img').alt=kind==='passed'?'Mission passed':'Wasted';fx.querySelector('p').textContent=text||'';
  void fx.offsetWidth;fx.className=kind+' on';
  clearTimeout(fxTimer);fxTimer=setTimeout(function(){fx.className=kind},2600);
  if(kind==='passed'&&window.evgPassed)evgPassed();else clip('gta6wasted',0.7);
  if(navigator.vibrate)try{navigator.vibrate(kind==='passed'?[40,40,80]:[200])}catch(e){}
}
window.vzGta={passed:function(t){show('passed',t||'Respect +')},wasted:function(t){show('wasted',t||'')}};

/* ======================= Accès Thomas ======================= */
function isThomas(){return read('vz-mode')==='thomas'}
var dlg=document.createElement('dialog');dlg.className='sheet';dlg.id='vzCode';dlg.setAttribute('aria-label','Code');
dlg.innerHTML='<div class="vzCodeBox"><img alt=""><p class="txt"></p><input type="password" autocomplete="off" aria-label="Code"><p class="err" role="alert"></p><div class="row"><button type="button" class="ko">Annuler</button><button type="button" class="ok">Valider</button></div></div>';
document.body.appendChild(dlg);
function askCode(o){
  return new Promise(function(done){
    var img=dlg.querySelector('img'),inp=dlg.querySelector('input'),err=dlg.querySelector('.err'),ok=dlg.querySelector('.ok'),ko=dlg.querySelector('.ko');
    img.src=o.img;img.alt=o.title;dlg.setAttribute('aria-label',o.title);dlg.querySelector('.txt').textContent=o.text;
    inp.value='';err.textContent='';inp.inputMode=o.numeric?'numeric':'text';inp.maxLength=o.numeric?4:12;
    var finished=false;
    function end(v){if(finished)return;finished=true;ok.onclick=ko.onclick=inp.onkeydown=dlg.oncancel=null;if(dlg.open)dlg.close();done(v)}
    function check(){sha(inp.value.trim().toUpperCase()).then(function(h){if(h===o.hash)end(true);else{err.textContent='Code incorrect.';inp.select();if(navigator.vibrate)try{navigator.vibrate(120)}catch(e){}}})}
    ok.onclick=check;ko.onclick=function(){end(false)};
    inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();check()}};
    dlg.oncancel=function(){end(false)};
    if(!dlg.open)dlg.showModal();setTimeout(function(){inp.focus()},50);
  });
}
var origSelect=window.selectParticipant;
function setThomas(on){
  store('vz-mode',on?'thomas':null);
  document.body.classList.toggle('vz-thomas',on);
  thomasText();renderPlan();renderQG();renderCrewNote();
}
if(typeof origSelect==='function'){
  window.selectParticipant=function(name){
    var self=this,args=arguments;
    if(isThomas()&&name!==THOMAS){
      return askCode({title:'Déverrouiller',img:'assets/gta-thomas.png',text:'Ce téléphone est en accès Thomas. Code des témoins pour changer de profil :',hash:H_UNLOCK}).then(function(ok){if(ok){setThomas(false);origSelect.apply(self,args)}});
    }
    if(!isThomas()&&name===THOMAS){
      return askCode({title:'Accès Thomas',img:'assets/gta-thomas.png',text:'Profil réservé au futur marié. Code de Thomas :',numeric:true,hash:H_THOMAS}).then(function(ok){if(ok){setThomas(true);origSelect.apply(self,args)}});
    }
    return origSelect.apply(self,args);
  };
}
// Lien personnel de Thomas : …/?thomas
(function(){
  var q=new URLSearchParams(location.search);
  if(!q.has('thomas'))return;
  var clean=function(){try{history.replaceState(history.state,'',location.pathname+location.hash)}catch(e){}};
  if(isThomas()){clean();return}
  setTimeout(function(){
    askCode({title:'Accès Thomas',img:'assets/gta-thomas.png',text:'Bienvenue, futur marié. Entre ton code :',numeric:true,hash:H_THOMAS}).then(function(ok){
      clean();if(!ok)return;setThomas(true);if(origSelect)origSelect(THOMAS);var wm=$('whoModal');if(wm)wm.remove();setTimeout(clean,700);
    });
  },400);
})();
// Un ancien profil Thomas sur cet appareil passe en accès Thomas.
if(!isThomas()&&read('evg_user')===THOMAS)store('vz-mode','thomas');
document.body.classList.toggle('vz-thomas',isThomas());

// En accès Thomas : pas de budget, et le karting devient une épreuve surprise.
var _sw=window.switchTab;
window.switchTab=function(t){if(t==='budget'&&isThomas()){toast('🤫 Top secret : le budget, c’est l’affaire des témoins.');t='plan'}return _sw.apply(this,[t].concat([].slice.call(arguments,1)))};
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,NOSCRIPT:1};
function thomasText(){
  if(!isThomas())return;
  var kp=$('kartingPollGrid');if(kp&&kp.parentElement)kp.parentElement.style.display='none';
  var mk=$('mwKart');if(mk)mk.style.display='none';
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentElement&&!SKIP[n.parentElement.tagName]&&/kart/i.test(n.nodeValue)?1:2}});
  var list=[];while(w.nextNode())list.push(w.currentNode);
  list.forEach(function(n){n.nodeValue=n.nodeValue.replace(/Grand Prix Karting/gi,'Épreuve surprise').replace(/au karting/gi,'à l’épreuve surprise').replace(/kartings?/gi,'Épreuve surprise')});
  document.querySelectorAll('img[alt]').forEach(function(i){if(/kart/i.test(i.alt))i.alt=i.alt.replace(/kartings?/gi,'épreuve surprise')});
  document.querySelectorAll('#more .smChip').forEach(function(c){if(/Budget|dépense/i.test(c.textContent))c.style.display='none'});
}
var tq=0;new MutationObserver(function(){if(!isThomas()||tq)return;tq=setTimeout(function(){tq=0;thomasText()},250)}).observe(document.body,{childList:true,subtree:true,characterData:true});
function renderCrewNote(){
  var bar=$('participantsBar');if(!bar)return;
  bar.querySelectorAll('button').forEach(function(b){if(b.textContent.trim()===THOMAS)b.setAttribute('data-me','1')});
  var note=$('vzThomasNote');
  if(!isThomas()){if(note)note.remove();return}
  if(!note){note=document.createElement('div');note.id='vzThomasNote';note.className='vzThomasNote';bar.after(note)}
  note.innerHTML='🔒 Accès Thomas : ce téléphone reste au nom de Thomas.<button type="button">Je suis un témoin</button>';
  note.querySelector('button').onclick=function(){window.selectParticipant('Antoine')};
}
var crew=$('crew');if(crew)new MutationObserver(function(){if(crew.open)renderCrewNote()}).observe(crew,{attributes:true,attributeFilter:['open']});

/* ======================= Le plan ======================= */
var main=$('tab-places')&&$('tab-places').parentElement;
var plan=document.createElement('section');plan.id='tab-plan';plan.className='tab-panel tab-panel-animate hidden space-y-5';plan.setAttribute('aria-label','Le plan');
plan.innerHTML=
 '<header class="vzHead"><small>SARAGOSSE · VEN. 26 – DIM. 28 FÉV. 2027</small><img class="vzT" src="assets/gta-plan.png" alt="Le plan"><p>Ce qu’il faut réserver, et des pistes pour les soirées. Pas d’horaires : sur place, on se laisse guider.</p></header>'+
 '<section class="vzBlock vzSecret"><img src="assets/gta-secret.png" alt="Top secret"><p>Logement, activités, restaurant : les témoins s’occupent de tout. Ta seule mission, Thomas : être là le vendredi 26 février.</p></section>'+
 '<section class="vzBlock vzPlanBook"><h3>📌 À réserver</h3><p class="vzMuted">Rien n’est acté : le groupe choisit aux votes, puis quelqu’un réserve.</p><div class="vzCards" id="vzBook"></div></section>'+
 '<section class="vzBlock"><h3>🌙 Les pistes pour les soirées</h3><p class="vzMuted">Sans certitude : où boire, où danser, quelle boîte. Le top des votes du groupe.</p><div class="vzCards" id="vzNight"></div><button type="button" class="vzMore" onclick="switchTab(\'places\')">Toutes les adresses →</button></section>'+
 '<section class="vzBlock" id="vzDays"><h3>🗓️ Les 3 jours, dans les grandes lignes</h3></section>'+
 '<button type="button" class="vzRow vzPlanBudget" onclick="switchTab(\'budget\')"><i>💶</i><span>Budget & dépenses<small>Formules, simulateur, qui a payé quoi</small></span>→</button>';
if(main)main.insertBefore(plan,$('tab-places'));
var days=document.querySelector('#hqHome .overview .plan');
if(days)$('vzDays').appendChild(days);

function votes(id){try{return g('getVoteCount')(id)||0}catch(e){return 0}}
function top(list){return list.slice().sort(function(a,b){return votes(b.id)-votes(a.id)})}
function card(o){
  return '<article class="vzCard"><header><span class="vzBlip" style="color:'+o.color+'" aria-hidden="true">'+o.icon+'</span><span><b>'+esc(o.title)+'</b><small>'+esc(o.sub||'')+'</small></span></header>'+
   '<span class="vzChip'+(o.on?' on':'')+'">'+esc(o.chip)+'</span>'+(o.meta?'<small>'+esc(o.meta)+'</small>':'')+
   '<div class="vzActs">'+(o.maps?'<a href="'+esc(o.maps)+'" target="_blank" rel="noopener">Itinéraire ↗</a>':'')+'<button type="button" class="main" onclick="'+o.go+'">'+esc(o.cta)+'</button></div></article>';
}
function vtext(n){return n+' vote'+(n>1?'s':'')}
function renderPlan(){
  var state=g('appState')||{},cat=g('PLACES_CATALOG')||[],kart=g('KARTING_CIRCUITS')||[];
  var book=$('vzBook'),night=$('vzNight');if(!book||!night)return;
  if(!isThomas()){
    var stays=top((state.customPlaces||[]).filter(function(p){return p.cat==='stay'})),s=stays[0];
    var k=top(kart)[0];
    var restos=top(cat.filter(function(p){return p.cat==='food'&&!/Tubo/i.test(p.sub||'')})),r=restos[0];
    var sv=s?votes(s.id):0,kv=k?votes(k.id):0,rv=r?votes(r.id):0;
    book.innerHTML=
      card({icon:'🏠',color:'#58fff2',title:'Logement',sub:s?s.name:'Aucune proposition pour l’instant',chip:s?(sv?'Favori · '+vtext(sv):'Proposé · à voter'):'À proposer',on:sv>0,meta:s?(s.price||''):'Ajoute vos liens Airbnb ou Booking',maps:s&&s.mapsUrl,cta:s?'Voir et voter':'Proposer',go:"placesHQ('stay')"})+
      card({icon:'🏁',color:'#ffd166',title:'Karting',sub:k?k.name:'',chip:kv?'Favori · '+vtext(kv):'À voter · '+kart.length+' circuits',on:kv>0,meta:k?k.price:'',maps:k&&k.mapsUrl,cta:'Voter',go:"placesHQ('activity')"})+
      card({icon:'🍽️',color:'#ff86b4',title:'Restaurant',sub:r?r.name:'',chip:rv?'Favori · '+vtext(rv):'À voter · '+restos.length+' adresses',on:rv>0,meta:r?((r.sub||'')+(r.price?' · '+r.price:'')):'',maps:r&&r.mapsUrl,cta:'Voter',go:"placesHQ('food')"});
  }
  var bars=top(cat.filter(function(p){return p.kind==='bars'})).slice(0,2),clubs=top(cat.filter(function(p){return p.kind==='clubs'})).slice(0,2);
  night.innerHTML=bars.concat(clubs).map(function(p){var v=votes(p.id);
    return card({icon:p.kind==='clubs'?'🪩':'🍸',color:p.kind==='clubs'?'#b47cff':'#5af7dd',title:p.name,sub:(p.kind==='clubs'?'Boîte':'Bar')+' · '+(p.area||''),chip:v?'Piste · '+vtext(v):'Idée',on:v>0,meta:(p.tags||[]).join(' · '),maps:p.mapsUrl,cta:'Voir',go:"placesHQ('"+(p.kind==='clubs'?'clubs':'bars')+"')"});
  }).join('')||'<p class="vzMuted">Les adresses arrivent dans Sortir.</p>';
}
new MutationObserver(function(){if(!plan.classList.contains('hidden'))renderPlan()}).observe(plan,{attributes:true,attributeFilter:['class']});
setInterval(function(){if(!plan.classList.contains('hidden')&&!document.hidden)renderPlan()},5000);

/* ======================= QG épuré ======================= */
function renderQG(){
  var home=$('hqHome');if(!home)return;
  var t=$('vzPlanTeaser');
  if(!t){
    t=document.createElement('button');t.type='button';t.id='vzPlanTeaser';t.className='vzRow vzPlanTeaser';t.onclick=function(){window.switchTab('plan')};
    var label=[].slice.call(home.querySelectorAll('.qgSec')).filter(function(e){return /week-end/i.test(e.textContent)})[0];
    if(label)label.after(t);else home.appendChild(t);
  }
  t.innerHTML=isThomas()?'<i>🤫</i><span>Le plan<small>Top secret : les témoins s’occupent de tout</small></span>→':'<i>📋</i><span>Le plan<small>Logement, karting, resto à réserver · pistes pour les soirées</small></span>→';
}
renderQG();

/* ======================= Sons d'accueil : une fois par jour ======================= */
window.addEventListener('vz-home-intro',function(e){
  var day=new Date().toDateString();
  if(read('vz-intro-day')===day){e.stopImmediatePropagation();return}
  store('vz-intro-day',day);
},true);

/* ======================= Jouer : les incontournables ======================= */
var STARS=[
  ['ville','🌆','Vice Zaragoza','Nouveau : Saragosse en ville ouverte, à pied ou en voiture'],
  ['fuga3d','🎮','La Fuga 3D','Le week-end complet, de Saragosse au mariage'],
  ['phone','📱','Le tél de Thomas','Réponds à Ambre à sa place'],
  ['hunt','🔎','Où est Thomas ?','Retrouve-le sur la photo'],
  ['radio','📻','Radio Vice Zaragoza','8 stations en continu, ou 🎲 au hasard'],
  ['wheel','🎡','Roue folle','Shooters, gages, punitions'],
  ['duel','🔫','Duel au shot','Le plus lent boit'],
  ['court','⚖️','Tribunal','Le groupe juge']
];
function playStar(id){
  if(id==='radio')return openRadio();
  if(id==='ville'){location.href='/fuga3d/ville.html';return}
  if(id==='hunt'){window.switchTab('qg');var b=$('tfSeek');if(b)b.click();return}
  if(window.dx&&dx.hub)dx.hub('',id);
}
function renderStars(){
  var hub=$('dzHub');if(!hub||hub.querySelector('.vzStarsSec'))return;
  var first=hub.querySelector('.fx-sec');if(!first)return;
  var sec=document.createElement('section');sec.className='vzStarsSec';sec.setAttribute('aria-label','Les incontournables');
  sec.innerHTML='<h3>⭐ Les incontournables</h3><div class="vzStarGrid"></div>';
  var grid=sec.querySelector('.vzStarGrid');
  STARS.forEach(function(s){var b=document.createElement('button');b.type='button';b.className='vzStar';b.dataset.star=s[0];b.innerHTML='<i aria-hidden="true">'+s[1]+'</i><b>'+esc(s[2])+'</b><small>'+esc(s[3])+'</small>';b.onclick=function(){playStar(s[0])};grid.appendChild(b)});
  var all=document.createElement('p');all.className='vzAllLabel';all.textContent='Tous les jeux';
  first.before(sec);first.before(all);
}
renderStars();
var zone=$('spZone');if(zone)new MutationObserver(function(){renderStars();expressHook()}).observe(zone,{childList:true,subtree:true});

/* Défi express : réussi ou raté ? */
function expressHook(){
  var sec=$('v13-express');if(!sec||sec.querySelector('.vzExpressRes'))return;
  var row=document.createElement('div');row.className='vzExpressRes';row.hidden=true;
  row.innerHTML='<button type="button" class="ok">✔ Mission réussie</button><button type="button" class="ko">✖ Raté</button>';
  row.querySelector('.ok').onclick=function(){row.hidden=true;if(window.vzExploit)vzExploit('express');window.vzGta.passed('Défi réussi · Respect +')};
  row.querySelector('.ko').onclick=function(){row.hidden=true;window.vzGta.wasted('Défi raté : cul sec !')};
  sec.appendChild(row);
  var draw=$('v13-draw');if(draw)draw.addEventListener('click',function(){row.hidden=false});
}
expressHook();

/* ======================= GTA : niveau de recherche de Thomas ======================= */
var wanted=document.createElement('button');wanted.type='button';wanted.className='vzWanted';
var cb=document.querySelector('.crewbar');if(cb){var who=cb.querySelector('.who');if(who)cb.insertBefore(wanted,who);else cb.appendChild(wanted)}
var lastLevel=-1;
function level(){var st=g('appState')||{},b=+st.bleuBiteCount||0;return Math.max(1,Math.min(6,1+Math.floor(b/2)))}
function renderWanted(){
  var n=level();if(n===lastLevel)return;
  wanted.innerHTML=Array.from({length:6},function(_,i){return '<span class="'+(i<n?'on':'')+'" aria-hidden="true">★</span>'}).join('');
  wanted.setAttribute('aria-label','Niveau de recherche de Thomas : '+n+' étoile'+(n>1?'s':'')+' sur 6');
  if(lastLevel>0&&n>lastLevel){wanted.classList.remove('flash');void wanted.offsetWidth;wanted.classList.add('flash');toast('🚨 Niveau de recherche de Thomas : '+'★'.repeat(n))}
  lastLevel=n;
}
wanted.onclick=function(){if(typeof window.showHQ==='function')window.showHQ('target')};
renderWanted();setInterval(renderWanted,1500);

/* ======================= Radio Vice Zaragoza ======================= */
/* Une seule radio pour tout le site : la roue (Jouer, Menu), « Son au hasard » (Menu) et la Boîte à sons
   pour tous les extraits. Une station joue en continu, comme une vraie radio ; « Au hasard » zappe partout. */
var STATIONS=[
  ['⚽','Kylian FM',['kylianfoot','kyliancentral','mbappe','siuuuu','messi']],
  ['📺','Radio Éric',['zemmour','zemaioli','zembenvoyons','zemunechose','finkielkraut']],
  ['🚔','Policía 66',['policia','gta6wasted','gtavdeath','gtasan','ahshit']],
  ['🍻','Apéro FM',['alcoolcool','dalle','sardines','tchoin','couscous','poulardes']],
  ['😂','Rires FM',['riredamiens','risitas','cestbizarre','ohbizarre','malentendu']],
  ['🏉','Sud Radio',['perpignan','presente','prejent','monsieur','toctoc']],
  ['🎤','Clash FM',['kaaris','vald','tagueule','octo','refgitan']],
  ['🏛️','La République',['macron','republique','eddy','jacquouille','leboeuf']]
];
var RANDOM=-2;
var radioDlg=document.createElement('dialog');radioDlg.className='sheet';radioDlg.id='vzRadio';radioDlg.setAttribute('aria-label','Radio Vice Zaragoza');
radioDlg.innerHTML='<div><div class="sheethead">Radio Vice Zaragoza<button aria-label="Fermer" type="button">✕</button></div><div class="rBox"><img class="rTitle" src="assets/gta-radio.png" alt=""><p class="rHint">Choisis une station : elle tourne en continu. 🎲 au centre pour zapper au hasard.</p><div class="rWheel"></div><div class="rFoot"><button type="button" class="rAll">🔊 Tous les extraits · Boîte à sons →</button></div></div></div>';
radioDlg.onclick=function(e){if(e.target===radioDlg)radioDlg.close()};
radioDlg.querySelector('.sheethead button').onclick=function(){radioDlg.close()};
document.body.appendChild(radioDlg);
var wheel=radioDlg.querySelector('.rWheel'),now=document.createElement('div');now.className='rNow';
var radioAudio=null,station=-1,onAir=-1,radioGen=0;
function stationKeys(i){var map=g('samples')||{};return STATIONS[i][2].filter(function(k){return map[k]})}
function playOne(i,gen){
  var map=g('samples')||{};
  var st=i===RANDOM?Math.floor(Math.random()*STATIONS.length):i;
  var keys=stationKeys(st);if(!keys.length)return;
  if(typeof window.stopAllBoardSounds==='function')try{window.stopAllBoardSounds()}catch(e){}
  if(radioAudio)radioAudio.pause();
  radioAudio=new Audio(map[keys[Math.floor(Math.random()*keys.length)]]);radioAudio.play().catch(function(){});
  onAir=st;paintRadio();
  radioAudio.onended=function(){if(gen!==radioGen||station===-1)return;setTimeout(function(){if(gen===radioGen&&station!==-1&&radioDlg.open)playOne(station,gen)},700)};
}
function tune(i){radioGen++;station=i;playOne(i,radioGen)}
function stopRadio(){radioGen++;if(radioAudio){radioAudio.pause();radioAudio=null}station=-1;onAir=-1;paintRadio()}
function paintRadio(){
  wheel.querySelectorAll('button[data-st]').forEach(function(b){var i=+b.dataset.st;b.setAttribute('aria-pressed',String(i===onAir));b.classList.toggle('dim',station!==-1&&i!==onAir)});
  if(station===-1){now.innerHTML='<button type="button" class="rDice" aria-label="Station au hasard">🎲<span>Au hasard</span></button>'}
  else{now.innerHTML='<small>'+(station===RANDOM?'🎲 Radio Hasard':'En direct')+'</small><b>'+esc(STATIONS[onAir][1])+'</b><div class="rCtl"><button type="button" class="rNext" aria-label="Extrait suivant">⏭</button><button type="button" class="rDice2" aria-label="Zapper au hasard">🎲</button><button type="button" class="rStop" aria-label="Arrêter la radio">⏹</button></div>'}
  var d=now.querySelector('.rDice'),d2=now.querySelector('.rDice2'),n=now.querySelector('.rNext'),s=now.querySelector('.rStop');
  if(d)d.onclick=function(){tune(RANDOM)};if(d2)d2.onclick=function(){tune(RANDOM)};
  if(n)n.onclick=function(){tune(station)};if(s)s.onclick=stopRadio;
}
STATIONS.forEach(function(st,i){
  var a=(i/STATIONS.length)*Math.PI*2-Math.PI/2,r=37;
  var b=document.createElement('button');b.type='button';b.dataset.st=i;
  b.style.left=(50+Math.cos(a)*r)+'%';b.style.top=(50+Math.sin(a)*r)+'%';
  b.innerHTML='<i aria-hidden="true">'+st[0]+'</i>'+esc(st[1]);
  b.onclick=function(){tune(i)};
  wheel.appendChild(b);
});
wheel.appendChild(now);paintRadio();
radioDlg.querySelector('.rAll').onclick=function(){radioDlg.close();if(window.dx&&dx.hub)dx.hub('','sounds')};
radioDlg.addEventListener('close',stopRadio);
function openRadio(){if(typeof window.dismissPanel==='function')window.dismissPanel();radioDlg.showModal()}
/* Un son au hasard, sans ouvrir la radio (Menu › Instantané). */
function randomClip(){var st=Math.floor(Math.random()*STATIONS.length),keys=stationKeys(st),map=g('samples')||{};if(!keys.length)return;
  if(typeof window.stopAllBoardSounds==='function')try{window.stopAllBoardSounds()}catch(e){}
  var a=new Audio(map[keys[Math.floor(Math.random()*keys.length)]]);a.play().catch(function(){});toast('🎲 '+STATIONS[st][0]+' '+STATIONS[st][1])}
window.vzRadio=openRadio;window.vzRandomClip=randomClip;

/* Menu › Instantané : Bleu bite !, Son au hasard, Radio. */
var inst=document.querySelector('#more .vzInstant');
if(inst){
  inst.querySelectorAll('button[onclick="playRandomBoardSound()"]').forEach(function(b){b.removeAttribute('onclick');b.innerHTML='🎲 Son au hasard';b.onclick=randomClip});
  var rb=document.createElement('button');rb.type='button';rb.innerHTML='📻 Radio';rb.onclick=openRadio;inst.appendChild(rb);
}
/* Jouer › Boîte à sons : même nom partout, et un raccourci vers la radio. */
function soundsLink(){
  var t=[].slice.call(document.querySelectorAll('#dzHub .dz-tile')).filter(function(x){return /Boîte à sons/.test(x.textContent)})[0];
  if(t&&!t.dataset.vz){t.dataset.vz='1';var sm=t.querySelector('small');if(sm)sm.textContent='Tous les extraits, et les tiens';}
}
soundsLink();if(zone)new MutationObserver(soundsLink).observe(zone,{childList:true,subtree:true});

thomasText();renderPlan();
})();
