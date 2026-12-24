
/* ===== Navigation v6 : historique, retour, scroll par vue, accessibilité ===== */
(function(){
'use strict';
if(window.__navV6)return;window.__navV6=true;
var TABS=['qg','plan','places','map','challenges','budget'];
var LABEL={qg:'QG',plan:'Le plan',places:'Sortir',map:'Sur place',challenges:'Jouer',budget:'Budget'};
var ROOT='qg||',BASE_TITLE=document.title;
var $=function(id){return document.getElementById(id)};
var _st=window.scrollTo.bind(window),_sv=Element.prototype.scrollIntoView;
try{history.scrollRestoration='manual'}catch(e){}

var chId='',stack=[ROOT],idx=0,cur=ROOT,scrolls=Object.create(null);
var snapped=false,anchored=false,pendingBack=false,suppressUntil=0,timer=0,ready=false;

/* ---------- état courant déduit du DOM ---------- */
function curTab(){var p=document.querySelector('.tab-panel:not(.hidden)');return p&&p.id.indexOf('tab-')===0?p.id.slice(4):'qg'}
function route(){
  var tab=curTab(),sub='';
  if(tab==='qg'){var s=document.querySelector('#tab-qg .subview:not([hidden])');if(s)sub=s.id}
  else if(tab==='challenges'){var g=document.querySelector('#spZone .sp-card.dz-open');if(g)sub='g:'+g.id.replace(/^sp-/,'')}
  var d=document.querySelector('dialog.sheet[open]');
  return tab+'|'+sub+'|'+(d?d.id:'');
}
function parse(k){var a=k.split('|');return{tab:a[0],sub:a[1]||'',dlg:a[2]||''}}
function depth(k){
  var r=parse(k);if(r.dlg)return 4;
  if(r.tab==='qg')return r.sub?2:0;
  return r.sub?2:1;
}
function hashOf(k){var r=parse(k);return '#'+r.tab+(r.sub?'/'+r.sub:'')}
function urlOf(k){return k===ROOT?location.pathname+location.search:hashOf(k)}
function keyFromHash(h){
  h=(h||'').replace(/^#/,'');if(!h)return null;
  var i=h.indexOf('/'),tab=i<0?h:h.slice(0,i),sub='';
  try{sub=i<0?'':decodeURIComponent(h.slice(i+1))}catch(e){return null}
  if(TABS.indexOf(tab)<0)return null;
  if(sub){
    var valid=tab==='qg'&&['wanted','race','target','bets'].includes(sub)
      ||tab==='challenges'&&((sub==='f:album'&&(sub='g:album')),sub.indexOf('g:')===0&&GAMES.some(function(g){return g[1]===sub.slice(2)}));
    if(!valid)sub='';
  }
  return tab+'|'+sub+'|';
}
function parentOf(k){
  var r=parse(k);if(r.dlg)return r.tab+'|'+r.sub+'|';
  return r.tab+'||';
}
function parentLabel(k){
  var r=parse(k);
  if(r.tab==='qg')return 'au QG';
  if(r.tab==='challenges')return 'aux jeux';
  return '';
}

/* ---------- scroll mémorisé par vue ---------- */
function schedule(){if(timer)return;timer=setTimeout(function(){timer=0;try{sync()}catch(e){console.warn('nav',e)}},60)}
function snap(){if(!snapped){snapped=true;scrolls[cur]=window.scrollY}schedule()}
window.scrollTo=function(){snap();return _st.apply(window,arguments)};
Element.prototype.scrollIntoView=function(){anchored=true;snap();return _sv.apply(this,arguments)};
var barOn=false,lastY=0,topbar=null,tTitle=null,tBack=null;
window.addEventListener('scroll',function(){
  var y=window.scrollY;if(!snapped)scrolls[cur]=y;
  var dy=y-lastY;
  if(y<=40)barOn=false;
  else if(Math.abs(dy)>6){barOn=dy<0;lastY=y}
  if(y<=40)lastY=y;
  uiSoon();
},{passive:true});

/* ---------- historique ---------- */
function setHist(kind,key){
  var st=kind==='push'?{i:idx+1,stack:stack.slice(0,idx+1).concat(key)}:{i:idx,stack:stack.slice(0,idx).concat(key)};
  try{history[kind==='push'?'pushState':'replaceState'](st,'',urlOf(key))}catch(e){return}
  stack=st.stack;idx=st.i;
}
function sync(){
  var k=route();snapped=false;
  if(!ready)return;
  if(pendingBack){schedule();return}
  if(Date.now()<suppressUntil){schedule();return}
  if(k===cur){anchored=false;ui();return}
  var dNew=depth(k),dOld=depth(cur),was=cur;
  if(dNew>dOld && !parse(was).dlg){setHist('push',k)}
  else if(idx>0&&stack[idx-1]===k){pendingBack=true;history.back();setTimeout(function(){pendingBack=false},400);return}
  else if(dOld===1&&dNew===1&&parse(was).tab!==parse(k).tab){setHist('push',k)}
  else{setHist('replace',k)}
  cur=k;
  if(depth(k)<=1&&!anchored&&scrolls[k]!=null&&window.scrollY<5&&parse(was).tab!==parse(k).tab)_st(0,scrolls[k]);
  anchored=false;afterChange(k,was);
}
function apply(target){
  var t=parse(target),n=parse(route());
  if(n.dlg&&n.dlg!==t.dlg&&window.dismissPanel)window.dismissPanel();
  if(n.tab+'|'+n.sub!==t.tab+'|'+t.sub){
    if(t.tab==='qg'){window.switchTab('qg');if(t.sub)window.showHQ(t.sub,false)}
    else if(t.tab==='challenges'&&window.dx){window.dx.hub(undefined,t.sub.indexOf('g:')===0?t.sub.slice(2):'')}
    else window.switchTab(t.tab);
  }
  if(t.dlg&&n.dlg!==t.dlg&&$(t.dlg)&&window.panel)window.panel(t.dlg);
}
window.addEventListener('popstate',function(e){
  if(!ready)return;
  pendingBack=false;var st=e.state,target;
  if(st&&st.stack&&st.stack[st.i]){stack=st.stack;idx=st.i;target=stack[idx]}
  else{
    target=keyFromHash(location.hash);if(!target)return;
    stack=[ROOT,target];idx=1;try{history.replaceState({i:1,stack:stack},'',urlOf(target))}catch(x){}
  }
  var from=cur;apply(target);cur=target;suppressUntil=Date.now()+250;schedule();
  requestAnimationFrame(function(){_st(0,scrolls[target]||0)});
  afterChange(target,from);
});

/* ---------- confort : titre, focus, bouton retour ---------- */
function afterChange(k,from){
  var r=parse(k);
  document.title=BASE_TITLE+(r.tab==='qg'?'':' · '+(LABEL[r.tab]||''));
  if(!from||parse(from).tab!==r.tab){
    var p=$('tab-'+r.tab);
    if(p&&!r.dlg){p.setAttribute('tabindex','-1');try{p.focus({preventScroll:true})}catch(e){}}
  }
  ui();
}
var pill=document.createElement('button');
pill.type='button';pill.id='navBackPill';
pill.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 8 12l7 7"/></svg><span>Retour</span>';
pill.onclick=function(){goBack()};
document.body.appendChild(pill);
var uiQueued=false;
function uiSoon(){if(uiQueued)return;uiQueued=true;requestAnimationFrame(function(){uiQueued=false;ui()})}
function ui(){
  var d=depth(cur),b=document.body,y=window.scrollY;
  var blocked=b.classList.contains('teaser-active')||b.classList.contains('f-driving');
  var bar=!blocked&&d<4&&y>76&&(innerHeight>500||barOn||topbar.contains(document.activeElement));
  if(topbar){
    topbar.classList.toggle('on',bar);
    var view=parse(cur),titles={wanted:'Most Wanted',race:'La Fuga classique',bets:'Paris',target:'Thomas',games:'Jeux','f:album':'Photos'};
    tTitle.textContent=titles[view.sub]||LABEL[view.tab]||'';
    var deep=d>=1&&d<4;tBack.hidden=!deep;
    if(deep)tBack.setAttribute('aria-label',d===1?'Retour au QG':'Retour '+parentLabel(cur));
  }
  var show=d>=2&&d<4&&y>140&&!blocked&&!bar;
  pill.classList.toggle('on',show);
  if(show)pill.setAttribute('aria-label','Retour '+parentLabel(cur));
}
function goBack(){
  var p=depth(cur)===1?ROOT:parentOf(cur);
  if(idx>0&&stack[idx-1]===p){history.back();return}
  apply(p);
}
document.addEventListener('keydown',function(e){
  if(e.key!=='Escape'||e.defaultPrevented)return;
  if(document.querySelector('dialog[open]')||depth(cur)<1||document.body.matches('.f-driving,.teaser-active')||$('whoModal'))return;
  if(/^(input|textarea|select)$/i.test((e.target&&e.target.tagName)||''))return;
  goBack();
});

/* ---------- mémorise le défi ciblé ---------- */
if(typeof window.focusCh==='function'){
  var _fc=window.focusCh;
  window.focusCh=function(id){chId=id;return _fc.apply(this,arguments)};
}

/* ---------- barre compacte, icônes d'en-tête, menu Actions, recherche ---------- */
var SV={search:'M11 19A8 8 0 1 0 11 3A8 8 0 0 0 11 19ZM21 21L16.7 16.7',bolt:'M14 2 4 14H11L10 22 21 9H13Z',user:'M16 7A4 4 0 1 0 8 7A4 4 0 1 0 16 7ZM4 21Q4 14 12 14T20 21Z',menu:'M4 6H20M4 12H20M4 18H20',back:'M15 5 8 12l7 7'};
function ico(d){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'}
function mkBtn(id,label,html,fn,cls){var b=document.createElement('button');b.type='button';if(id)b.id=id;if(cls)b.className=cls;b.setAttribute('aria-label',label);b.innerHTML=html;b.onclick=fn;return b}
function openPanel(id){if(typeof window.panel==='function')window.panel(id)}
function nk(s){return String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function call(name){var a=[].slice.call(arguments,1);return function(){var f=window[name];if(typeof f==='function')return f.apply(window,a)}}
function hubGo(page,id){return function(){if(window.dx&&window.dx.hub)window.dx.hub(page,id)}}

/* barre compacte (réapparaît quand on remonte) */
topbar=document.createElement('div');topbar.id='navTop';
topbar.setAttribute('role','toolbar');topbar.setAttribute('aria-label','Barre rapide');
tBack=mkBtn('ntBack','Retour',ico(SV.back),function(){goBack()});tBack.hidden=true;
tTitle=document.createElement('span');tTitle.id='ntTitle';
var tWho=mkBtn('ntWho','Changer de participant',ico(SV.user)+'<b id="ntName">Profil</b>',function(){openPanel('crew')});
topbar.append(tBack,tTitle,
  mkBtn('ntSearch','Rechercher',ico(SV.search),function(){openSearch()}),
  tWho,
  mkBtn('ntMenu','Menu : toutes les pages',ico(SV.menu),function(){openPanel('more')}));
document.body.appendChild(topbar);
var crewName=$('crewName'),ntName=$('ntName');
function syncName(){if(crewName&&ntName)ntName.textContent=crewName.textContent}
syncName();if(crewName)new MutationObserver(syncName).observe(crewName,{childList:true,characterData:true,subtree:true});

/* recherche + actions dans l'en-tête d'origine */
var cb=document.querySelector('.crewbar');
if(cb){
  var mb=cb.querySelector('button[onclick*="panel(\'more\')"]');if(mb)mb.setAttribute('aria-label','Menu : toutes les pages');
  var hs=mkBtn('','Rechercher',ico(SV.search),function(){openSearch()},'ntIcon'),
      conn=cb.querySelector('.connection');
  if(conn)conn.after(hs);else cb.prepend(hs);
}

/* ---------- recherche globale ---------- */
var GAMES=[];Object.keys(dx.pages).forEach(function(k){dx.pages[k].g.forEach(function(g){GAMES.push([k,g[0],g[1],g[2],g[3]])})});
var GROUPS=['Raccourcis','Jeux','Lieux','Gages','Sons'];
var SECTIONS=[
 ['📅','Programme','Vendredi, samedi, dimanche','planning agenda jours horaires',call('switchTab','qg')],
 ['⭐','Most Wanted','Classement général','classement score points podium',call('showHQ','wanted')],
 ['🎯','Dossier Thomas','Le marié','thomas marie cible dossier',call('showHQ','target')],
 ['⚑','Paris du week-end','Pronostics','paris pari bets pronostic',call('showHQ','bets')],
 ['🏎️','La Fuga classique','Course','jeu course voiture arcade fuga esquive',call('showHQ','race')],
 ['🍻','Qui a bu le plus ?','Pronostic verres','verres boisson alcool compteur',call('jumpTo','challenges','mwCount')],
 ['🧾','Contrats & primes','Missions','contrat prime mission bounty',call('jumpTo','challenges','mwContracts')],
 ['📸','Album photos','Souvenirs','photo album galerie',call('focusCh','album')],
 ['🔊','Sons & défis','Soundboard','son sons audio mp3 soundboard',call('switchTab','challenges')],
 ['🎲','Son surprise','Au hasard','aleatoire random',call('playRandomBoardSound')],
 ['🔵','Bleu bite !','Niveau de bleu','bleu niveau',call('triggerBleuBite')],
 ['🏠','Logements','La planque','planque hebergement airbnb hotel appartement dormir',call('placesHQ','stay')],
 ['🍽️','Restos','Où manger','resto restaurant manger tapas',call('placesHQ','food')],
 ['🍸','Bars','Où boire','bar boire',call('placesHQ','bars')],
 ['🪩','Boîtes de nuit','Où sortir','boite club nuit sortir',call('placesHQ','clubs')],
 ['🎟️','Activités','Karting, paintball…','activite karting paintball escape',call('placesHQ','activity')],
 ['💶','Budget','Estimation par personne','budget argent prix cout',call('switchTab','budget')],
 ['💸','Ajouter une dépense','Budget','depense argent payer rembourser',call('jumpTo','budget','money')],
 ['👤','Changer de participant','Profil','profil qui es-tu utilisateur',call('panel','crew')],
 ['📲','Installer l’appli','Écran d’accueil','installer app pwa',call('installApp')],
 ['💬','Partager sur WhatsApp','Inviter','whatsapp partager lien',call('shareWhatsApp')],
 ['🎬','Les films','Regarder ou télécharger','films film extraits video telecharger hd les 8 tocards le cafe bande annonce teaser trailer',call('evgFilms')],
 ['🎞️','Revoir l’ouverture','Affiche et générique','teaser intro generique affiche ouverture',call('openGtaTeaser')]
];
function goPlace(name){
  return function(){
    if(typeof window.setPlaceFilter==='function')window.setPlaceFilter('all');
    var inp=$('placeSearchInput');if(inp)inp.value=name;
    if(typeof window.setPlaceSearch==='function')window.setPlaceSearch(name);
    if(typeof window.jumpTo==='function')window.jumpTo('places','catalog');
  };
}
function build(){
  var items=[];
  SECTIONS.forEach(function(s){items.push({g:0,ico:s[0],t:s[1],s:s[2],h:nk(s[1]+' '+s[2]+' '+s[3]),go:s[4]})});
  GAMES.forEach(function(g){items.push({g:1,ico:g[2],t:g[3],s:g[4],h:nk(g[3]+' '+g[4]+' jeu jeux'),go:hubGo(g[0],g[1])})});
  try{
    var all=[];
    if(typeof appState!=='undefined'&&appState&&appState.customPlaces)all=all.concat(appState.customPlaces);
    if(typeof PLACES_CATALOG!=='undefined')all=all.concat(PLACES_CATALOG);
    all.forEach(function(p){if(!p||!p.name)return;
      items.push({g:2,ico:'📍',t:p.name,s:[p.area,p.price].filter(Boolean).join(' · '),
        h:nk([p.name,p.area,p.address,p.desc,p.sub,(p.tags||[]).join(' ')].join(' ')),go:goPlace(p.name)})});
  }catch(e){}
  try{
    if(typeof KARTING_CIRCUITS!=='undefined')KARTING_CIRCUITS.forEach(function(k){
      items.push({g:2,ico:'🏁',t:k.name,s:k.price||'',h:nk([k.name,k.price,k.format,'karting circuit'].join(' ')),
        go:function(){if(window.setPlaceFilter)window.setPlaceFilter('activity');if(window.jumpTo)window.jumpTo('places','nzKart')}})});
  }catch(e){}
  try{
    if(typeof appState!=='undefined'&&appState&&appState.challenges)appState.challenges.forEach(function(c){
      if(c&&c.text)items.push({g:3,ico:'📜',t:c.text,s:'Gage de Thomas',h:nk(c.text+' gage defi'),go:hubGo('fun','quests')})});
  }catch(e){}
  try{
    if(typeof SOUNDBOARD_ITEMS!=='undefined')SOUNDBOARD_ITEMS.forEach(function(i){if(!samples[i.id]&&!audioLinks.has(i.id))return;
      items.push({g:4,ico:'🔊',t:i.label,s:'Son · '+i.cat+' (toucher pour écouter)',h:nk(i.label+' '+i.cat+' son'),keep:true,
        go:function(){if(typeof window.playViceSound==='function')window.playViceSound(i.id)}})});
  }catch(e){}
  return items;
}
var gs=document.createElement('dialog');
gs.className='sheet';gs.id='gsearch';gs.setAttribute('aria-label','Rechercher');
gs.onclick=function(e){if(e.target===gs)gs.close()};
gs.innerHTML='<div><div class="sheethead">Rechercher<button type="button" aria-label="Fermer">✕</button></div><input id="gsInput" type="search" placeholder="Lieu, jeu, gage, son…" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="Rechercher dans le site"><div id="gsOut"></div></div>';
document.body.appendChild(gs);
gs.querySelector('.sheethead button').onclick=function(){gs.close()};
var gsIn=gs.querySelector('#gsInput'),gsOut=gs.querySelector('#gsOut'),gsItems=[];
function find(q){
  var toks=nk(q).split(/\s+/).filter(Boolean);
  if(!toks.length)return gsItems.filter(function(i){return i.g===0}).slice(0,8);
  var res=[];
  gsItems.forEach(function(it){
    var tl=nk(it.t),sc=0;
    for(var i=0;i<toks.length;i++){
      if(it.h.indexOf(toks[i])<0){sc=-1;break}
      sc+=tl.indexOf(toks[i])===0?0:(' '+tl).indexOf(' '+toks[i])>=0?1:tl.indexOf(toks[i])>=0?2:3;
    }
    if(sc>=0)res.push({it:it,sc:sc});
  });
  res.sort(function(a,b){return a.sc-b.sc||(a.it.t<b.it.t?-1:1)});
  return res.map(function(r){return r.it});
}
function choose(it,row){
  if(it.keep){it.go();row.classList.add('gsPlayed');setTimeout(function(){row.classList.remove('gsPlayed')},700);return}
  if(typeof window.dismissPanel==='function')window.dismissPanel();else gs.close();
  it.go();
}
function renderRes(list,q){
  gsOut.replaceChildren();
  if(!list.length){var e=document.createElement('p');e.className='gsEmpty';e.textContent='Aucun résultat pour « '+q.trim()+' ».';gsOut.appendChild(e);return}
  var cap=q.trim()?{0:5,1:6,2:6,3:5,4:6}:{0:8};
  GROUPS.forEach(function(name,g){
    var part=list.filter(function(i){return i.g===g}).slice(0,cap[g]||0);
    if(!part.length)return;
    var l=document.createElement('p');l.className='gsLabel';l.textContent=q.trim()?name:'Suggestions';gsOut.appendChild(l);
    part.forEach(function(it){
      var r=document.createElement('button');r.type='button';r.className='gsRow';
      var i1=document.createElement('span');i1.className='gsIco';i1.setAttribute('aria-hidden','true');i1.textContent=it.ico;
      var tx=document.createElement('span');tx.className='gsTx';
      var b=document.createElement('b');b.textContent=it.t;tx.appendChild(b);
      if(it.s){var sm=document.createElement('small');sm.textContent=it.s;tx.appendChild(sm)}
      var go=document.createElement('span');go.className='gsGo';go.setAttribute('aria-hidden','true');go.textContent='›';
      r.append(i1,tx,go);r.onclick=function(){choose(it,r)};gsOut.appendChild(r);
    });
  });
}
gsIn.addEventListener('input',function(){renderRes(find(gsIn.value),gsIn.value)});
gsIn.addEventListener('keydown',function(e){
  var rows=gsOut.querySelectorAll('.gsRow');
  if(e.key==='Enter'&&rows[0]){e.preventDefault();rows[0].click()}
  else if(e.key==='ArrowDown'&&rows[0]){e.preventDefault();rows[0].focus()}
});
gsOut.addEventListener('keydown',function(e){
  if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
  var rows=[].slice.call(gsOut.querySelectorAll('.gsRow')),i=rows.indexOf(document.activeElement);
  if(i<0)return;e.preventDefault();
  if(e.key==='ArrowDown'){(rows[i+1]||rows[i]).focus()}else{(i?rows[i-1]:gsIn).focus()}
});
function openSearch(){
  if(!gs.open){
    gsItems=build();gsIn.value='';renderRes(find(''),'');
    openPanel('gsearch');
  }
  gsIn.focus();setTimeout(function(){gsIn.focus()},60);
}
window.openSearch=openSearch;
document.addEventListener('keydown',function(e){
  var t=e.target,typing=t&&(/^(input|textarea|select)$/i.test(t.tagName)||t.isContentEditable);
  var k=(e.key||'').toLowerCase();
  if((k==='k'&&(e.ctrlKey||e.metaKey))||(k==='/'&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!document.querySelector('dialog[open]'))){
    e.preventDefault();
    if(document.querySelector('dialog[open]:not(#gsearch)')&&typeof window.dismissPanel==='function')window.dismissPanel();
    openSearch();
  }
});

/* ---------- menu Actions : reprend les deux boutons flottants ---------- */
(function(){
  var fast=$('fast'),tools=fast&&fast.querySelector('.tools');if(!tools)return;
  var bleu=tools.querySelector('button[onclick*="triggerBleuBite"]'),
      son=tools.querySelector('button[onclick*="playRandomBoardSound"]'),
      lieu=tools.querySelector('button[onclick*="switchTab(\'map\')"]');
  if(lieu)lieu.remove();
  var first=tools.firstChild,
      lab=document.createElement('p');lab.className='toolsLabel';lab.textContent='Instantané';
  tools.insertBefore(mkBtn('','Rechercher dans le site',ico(SV.search)+'Rechercher…',function(){openSearch()},'gsOpen'),first);
  tools.insertBefore(lab,first);
  if(bleu)tools.insertBefore(bleu,first);
  if(son)tools.insertBefore(son,first);
  if(bleu){
    var em=document.createElement('em');em.className='ntBadge';bleu.appendChild(em);
    var cnt=$('floatingBleuCount');
    var sb=function(){em.textContent=cnt?cnt.textContent:''};sb();
    if(cnt)new MutationObserver(sb).observe(cnt,{childList:true,characterData:true,subtree:true});
  }
})();

/* ---------- menu en haut à droite : toutes les pages, onglets et sous-onglets ---------- */
(function(){
  var more=$('more'),box=more&&more.firstElementChild,tools=box&&box.querySelector('.tools');if(!tools)return;
  var head=box.querySelector('.sheethead');if(head&&head.firstChild&&head.firstChild.nodeType===3)head.firstChild.nodeValue='Menu';
  var P=window.dx.pages;
  var TREE=[
   {t:'QG',i:'🏠',tab:'qg',go:call('switchTab','qg'),subs:[['Most Wanted',call('showHQ','wanted')],['Dossier Thomas',call('showHQ','target')],['Paris du week-end',call('showHQ','bets')],['Où est Thomas ?',function(){switchTab('qg');$('tfSeek').click()}]]},
   {t:'Le plan',i:'📋',tab:'plan',go:call('switchTab','plan'),subs:[['Réservations & pistes',call('switchTab','plan')],['Budget & dépenses',call('switchTab','budget')]]},
   {t:'Jouer',i:'🎮',tab:'challenges',go:call('switchTab','challenges'),subs:[{t:'⭐ Les incontournables',kids:[['Vice Zaragoza',function(){location.href='/fuga3d/ville.html'}],['La Fuga 3D',function(){window.openFuga3D&&openFuga3D()}],['Le tél de Thomas',function(){window.openPhone&&openPhone()}],['Radio Vice Zaragoza',function(){window.vzRadio&&vzRadio()}],['La Fuga classique',call('showHQ','race')],['Excuse-o-matic',function(){window.openExcuse&&openExcuse()}]]}].concat(Object.keys(P).map(function(k){return{t:P[k].l,kids:P[k].g.map(function(g){return[g[2],hubGo('',g[0])]})}}))},
   {t:'Sortir',i:'📍',tab:'places',go:call('switchTab','places'),subs:[['Bars',call('placesHQ','bars')],['Boîtes',call('placesHQ','clubs')],['Toute la nuit',call('placesHQ','party')],['Restos',call('placesHQ','food')],['Activités',call('placesHQ','activity')],['Logements',call('placesHQ','stay')],{t:'🧭 Sur place',kids:[['Tous les outils',call('switchTab','map')],['Alerte Policía',hubGo('','police')],['Espagnol de survie',hubGo('','spanish')],['Alibi express',hubGo('','alibi')],['Mission immédiate',hubGo('','mission')]]}]}
  ];
  function run(fn){if(typeof window.dismissPanel==='function')window.dismissPanel();fn()}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
  function arrow(){var i=el('i','smArr','▾');i.setAttribute('aria-hidden','true');return i}
  function chip(sb){var c=el('button','smChip',sb[0]);c.type='button';c.onclick=function(){run(sb[1])};return c}
  var nav=el('nav','smTree');nav.setAttribute('aria-label','Toutes les pages');
  nav.appendChild(mkBtn('','Rechercher dans le site',ico(SV.search)+'<span>Rechercher…</span>',function(){if(typeof window.dismissPanel==='function')window.dismissPanel();openSearch()},'smSearch'));
  var heads=[],wraps=[];
  function setOpen(w,o){w.classList.toggle('open',o);var a=w.querySelector('.smToggle');if(a)a.setAttribute('aria-expanded',String(o))}
  TREE.forEach(function(n){
    var wrap=el('div','smTab'),row=el('div','smRow'),h=el('button','smHead');h.type='button';h.dataset.tab=n.tab;
    h.innerHTML='<span class="smIco" aria-hidden="true"></span><b></b>';h.querySelector('.smIco').textContent=n.i;h.querySelector('b').textContent=n.t;
    h.onclick=function(){run(n.go)};
    var a=el('button','smToggle');a.type='button';a.setAttribute('aria-label','Sous-onglets : '+n.t);a.setAttribute('aria-expanded','false');a.appendChild(arrow());
    a.onclick=function(){var o=!wrap.classList.contains('open');wraps.forEach(function(w){setOpen(w,false)});setOpen(wrap,o)};
    row.append(h,a);wrap.appendChild(row);heads.push(h);wraps.push(wrap);
    var subs=el('div','smSubs');subs.id='sm-subs-'+n.tab;a.setAttribute('aria-controls',subs.id);
    n.subs.forEach(function(sb){
      if(!sb.kids){subs.appendChild(chip(sb));return}
      var g=el('div','smGrp'),b=el('button','smSub');b.type='button';b.setAttribute('aria-expanded','false');
      b.append(el('span',null,sb.t),arrow());
      var kids=el('div','smKids');kids.id='sm-kids-'+n.tab+'-'+subs.children.length;b.setAttribute('aria-controls',kids.id);sb.kids.forEach(function(k){kids.appendChild(chip(k))});
      b.onclick=function(){var o=!g.classList.contains('open');g.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))};
      g.append(b,kids);subs.appendChild(g);
    });
    wrap.appendChild(subs);nav.appendChild(wrap);
  });
  var lab=el('p','toolsLabel smApp','Application');
  box.insertBefore(nav,tools);box.insertBefore(lab,tools);
  function mark(){var t=parse(cur).tab;heads.forEach(function(h,i){var on=h.dataset.tab===t;h.classList.toggle('on',on);if(on)h.setAttribute('aria-current','page');else h.removeAttribute('aria-current');setOpen(wraps[i],on)})}
  new MutationObserver(function(){if(more.open)mark()}).observe(more,{attributes:true,attributeFilter:['open']});
})();

// Keyboard navigation stays within the six primary controls.
var primary=document.querySelector('nav.evg-nav');
if(primary){
  var links=Array.from(primary.querySelectorAll('button[data-tab]'));
  links.forEach(function(el){
    el.setAttribute('aria-controls',el.dataset.tab==='fast'?'fast':'tab-'+el.dataset.tab);
  });
  primary.addEventListener('keydown',function(e){
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    var i=links.indexOf(e.target),vertical=getComputedStyle(primary).gridTemplateColumns.split(' ').length===1;
    if(i<0)return;
    if(e.key==='Home')i=0;
    else if(e.key==='End')i=links.length-1;
    else if(e.key===(vertical?'ArrowDown':'ArrowRight'))i++;
    else if(e.key===(vertical?'ArrowUp':'ArrowLeft'))i--;
    else return;
    e.preventDefault();links[(i+links.length)%links.length].focus();
  });
}
topbar.addEventListener('focusout',uiSoon);
/* ---------- démarrage ---------- */
function init(){
  var st=history.state,hk=keyFromHash(location.hash);
  cur=route();
  if(st&&st.stack&&st.stack[st.i]){
    stack=st.stack;idx=st.i;var t=stack[idx];
    if(t!==cur){apply(t);cur=t;suppressUntil=Date.now()+300}
  }else if(hk&&hk!==ROOT&&hk!==cur){
    try{history.replaceState({i:0,stack:[ROOT]},'',urlOf(ROOT))}catch(e){}
    apply(hk);cur=hk;stack=[ROOT,hk];idx=1;
    try{history.pushState({i:1,stack:stack},'',hashOf(hk))}catch(e){}
    suppressUntil=Date.now()+300;
  }else{
    stack=[cur];idx=0;try{history.replaceState({i:0,stack:stack},'',location.href)}catch(e){}
  }
  ready=true;afterChange(cur,cur);
  new MutationObserver(schedule).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class','hidden','open']});
  document.addEventListener('close',schedule,true);
}
if(document.readyState==='complete')setTimeout(init,0);
else window.addEventListener('load',function(){setTimeout(init,0)});
})();
