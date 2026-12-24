
(function(){
'use strict';
if(window.__vzShell)return;window.__vzShell=true;
var $=function(id){return document.getElementById(id)};
var ICON={
  game:'M6 11H10M8 9V13M15 12H15.01M18 10H18.01M17.3 5H6.7A4 4 0 0 0 2.7 8.6L2 16A3 3 0 0 0 7.2 18.1L9 16H15L16.8 18.1A3 3 0 0 0 22 16L21.3 8.6A4 4 0 0 0 17.3 5Z',
  menu:'M4 6H20M4 12H20M4 18H20',
  plan:'M9 4 3 6V20L9 18 15 20 21 18V4L15 6ZM9 4V18M15 6V20',
  bolt:'M14 2 4 14H11L10 22 21 9H13Z'
};
function svg(d){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'}
function curTab(){var p=document.querySelector('.tab-panel:not(.hidden)');return p&&p.id.indexOf('tab-')===0?p.id.slice(4):'qg'}

/* ---------- 1. Navigation principale : QG · Jouer · Sortir · Budget · Menu ---------- */
var nav=document.querySelector('.evg-nav');
function navBtn(t){return nav&&nav.querySelector('[data-tab="'+t+'"]')}
if(nav){
  ['fast','map','budget'].forEach(function(t){var b=navBtn(t);if(b)b.remove()});
  var relabel=function(t,label,icon){var b=navBtn(t);if(!b)return;var s=b.querySelector('span');if(s)s.textContent=label;b.setAttribute('aria-label',label);if(icon){var g=b.querySelector('svg');if(g)g.outerHTML=svg(icon)}};
  relabel('challenges','Jouer',ICON.game);
  relabel('places','Sortir');
  var menu=document.createElement('button');
  menu.type='button';menu.className='mobile-tab-btn';menu.dataset.tab='menu';
  menu.setAttribute('aria-haspopup','dialog');menu.setAttribute('aria-label','Menu : toutes les pages et réglages');menu.setAttribute('aria-current','false');
  menu.innerHTML=svg(ICON.menu)+'<span>Menu</span>';
  menu.onclick=function(){if(typeof window.panel==='function')window.panel('more')};
  var planBtn=document.createElement('button');
  planBtn.type='button';planBtn.className='mobile-tab-btn';planBtn.dataset.tab='plan';planBtn.setAttribute('aria-label','Le plan');planBtn.setAttribute('aria-current','false');
  planBtn.innerHTML=svg(ICON.plan)+'<span>Le plan</span>';
  planBtn.onclick=function(){window.switchTab('plan')};
  nav.appendChild(planBtn);
  ['qg','plan','challenges','places'].forEach(function(t){var b=navBtn(t);if(b)nav.appendChild(b)});
  nav.appendChild(menu);
}
function syncNav(){
  if(!nav)return;
  var tab=curTab(),on=tab==='map'?'places':tab==='budget'?'plan':tab;
  nav.querySelectorAll('.mobile-tab-btn').forEach(function(b){if(b.dataset.tab!=='menu')b.setAttribute('aria-current',b.dataset.tab===on?'page':'false')});
  document.querySelectorAll('.vzSeg button').forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.go===tab))});
}
document.querySelectorAll('.tab-panel').forEach(function(p){new MutationObserver(syncNav).observe(p,{attributes:true,attributeFilter:['class']})});
var more=$('more');
if(more&&menu){
  var mo=new MutationObserver(function(){menu.setAttribute('aria-expanded',String(more.open))});
  mo.observe(more,{attributes:true,attributeFilter:['open']});
}

/* ---------- 2. Sortir : Lieux & soirées | Sur place ---------- */
function seg(){
  var d=document.createElement('div');d.className='vzSeg';d.setAttribute('role','tablist');d.setAttribute('aria-label','Sortir');
  [['places','📍 Lieux & soirées'],['map','🧭 Sur place']].forEach(function(x){
    var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.go=x[0];b.textContent=x[1];
    b.onclick=function(){if(curTab()!==x[0])window.switchTab(x[0]);window.scrollTo(0,0)};
    d.appendChild(b);
  });
  return d;
}
['tab-places','tab-map'].forEach(function(id){var p=$(id);if(p&&!p.querySelector('.vzSeg'))p.prepend(seg())});

/* ---------- 3. Budget : même en-tête de page que les autres sections ---------- */
var bud=$('tab-budget');
if(bud&&!bud.querySelector('.vzHead')){
  var hd=document.createElement('header');hd.className='vzHead';
  hd.innerHTML='<button type="button" class="vzBack" onclick="switchTab(\'plan\')">← Le plan</button><small>VICE ZARAGOZA · ORGANISATION</small><h2>Budget</h2><p>Compare les formules, simule le week-end et note les dépenses : la part de Thomas est répartie sur les onze autres.</p>';
  bud.prepend(hd);
}

/* ---------- 4. Menu : l'Instantané (ex-Actions rapides) en tête ---------- */
var fast=$('fast'),tree=more&&more.querySelector('.smTree');
if(fast&&tree&&!more.querySelector('.vzInstant')){
  var label=document.createElement('p');label.className='vzInstantLabel';label.textContent='Instantané';
  var row=document.createElement('div');row.className='vzInstant';
  fast.querySelectorAll('button[onclick="triggerBleuBite()"],button[onclick="playRandomBoardSound()"]').forEach(function(b){row.appendChild(b)});
  var search=tree.querySelector('.smSearch');
  if(row.children.length){if(search){search.after(label);label.after(row)}else{tree.prepend(row);tree.prepend(label)}}
}

/* ---------- 5. Le téléphone de Thomas, toujours à portée : icône 📱 avec les non-lus ---------- */
var cbar=document.querySelector('.crewbar'),srch=cbar&&cbar.querySelector('.ntIcon');
if(cbar){
  var pb=document.createElement('button');pb.type='button';pb.className='vzPhoneBtn';pb.setAttribute('aria-label','Le téléphone de Thomas');pb.innerHTML='📱<em></em>';
  pb.onclick=function(){if(typeof window.openPhone==='function')window.openPhone()};
  if(srch)cbar.insertBefore(pb,srch);else cbar.prepend(pb);
  var src=$('tphoneBadge'),syncB=function(){var n=src?src.textContent.trim():'';pb.querySelector('em').textContent=n;pb.setAttribute('aria-label','Le téléphone de Thomas'+(n?' : '+n+' non lus':''))};
  if(src)new MutationObserver(syncB).observe(src,{childList:true,characterData:true,subtree:true});syncB();
}
/* ---------- 6. Profil : pastille avec l'initiale ---------- */
var who=document.querySelector('.crewbar .who'),cn=$('crewName');
if(who&&cn){
  var av=document.createElement('span');av.className='vzAv';av.setAttribute('aria-hidden','true');who.prepend(av);
  var paint=function(){var n=(cn.textContent||'').trim();av.textContent=/Thomas/.test(n)?'👑':n.charAt(0).toUpperCase()};
  paint();new MutationObserver(paint).observe(cn,{childList:true,characterData:true,subtree:true});
}

/* ---------- 6b. Fenêtres de jeu rangées dans l'accueil (Cours, Clément !, Où est Thomas ?) :
   ouvertes depuis un autre onglet, elles restaient invisibles et bloquaient l'écran.
   On les rattache à la page pour qu'elles s'affichent partout. ---------- */
['c12','hunt'].forEach(function(id){var d=$(id);if(d&&d.parentElement!==document.body)document.body.appendChild(d)});
document.addEventListener('close',function(e){var t=e.target;if(t&&t.tagName==='DIALOG'&&!document.querySelector('dialog[open]'))document.body.style.overflow=''},true);

/* ---------- 7. Menu moderne : profil, recherche, à la une, sections sans doublons, réglages ---------- */
function buildMenu(){
  var m=$('more');if(!m||m.classList.contains('vzM'))return;
  var tree=m.querySelector('.smTree');if(!tree)return;
  m.classList.add('vzM');
  var root=m.firstElementChild;
  var G=function(n){try{return new Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){}};
  var close=function(){try{m.close()}catch(e){}};
  var run=function(fn){return function(){close();setTimeout(fn,30)}};
  var proxy=function(btn){return function(){btn.click();setTimeout(close,40)}};
  var clean=function(t){return String(t||'').replace(/▾/g,'').replace(/\s+/g,' ').trim()};
  var HERO=[
    ['🌆','Vice Zaragoza','Ville ouverte · missions, armes, kart','linear-gradient(135deg,#ff2a85,#7b2ff7 60%,#2a6bff)',function(){location.href='/fuga3d/ville.html'}],
    ['🎮','La Fuga 3D','Le road trip jusqu’au mariage','linear-gradient(135deg,#ff8a3d,#ff2a85)',function(){var f=G('openFuga3D');if(f)f()}],
    ['⭐','Most Wanted','Classement et points','linear-gradient(135deg,#ffd166,#f2a400)',function(){var s=G('showHQ');if(s)s('wanted')}],
    ['📱','Le tél de Thomas','Réponds à Ambre','linear-gradient(135deg,#43ffbe,#0f8f6e)',function(){if(window.openPhone)openPhone()}],
    ['📻','Radio','Vice Zaragoza FM','linear-gradient(135deg,#58fff2,#2a6bff)',function(){var r=G('vzRadio');if(r)r()}],
    ['🎙️','Les 7 voix','Toute la troupe de Saragosse','linear-gradient(135deg,#c9a6ff,#5b2a9e)',function(){if(window.EVG_VOIX)EVG_VOIX.ouvrir();else if(window.vzPatron)vzPatron()}],
    ['📡','Les teasers','Transmissions brouillées','linear-gradient(135deg,#3a4256,#0b0712)',function(){if(window.evgTeasers)evgTeasers.ouvrir()}],
    ['🎬','Les films','Les 8 tocards, Le café, la bande-annonce','linear-gradient(135deg,#ff9f5a,#a3214f)',function(){if(window.evgFilms)evgFilms()}]
  ];
  var heroNames=HERO.map(function(h){return h[1].toLowerCase()}).concat(['el patrón','le téléphone de thomas','radio vice zaragoza']);
  var items=[];
  var head=document.createElement('header');head.className='vzMHead';
  head.innerHTML='<span class="av"></span><div class="id"><b></b><small></small></div><button type="button" class="x" aria-label="Fermer le menu">✕</button>';
  head.querySelector('.x').onclick=close;
  var body=document.createElement('div');body.className='vzMBody';
  body.innerHTML='<label class="vzMSearch"><span aria-hidden="true">🔎</span><input type="search" placeholder="Chercher un jeu, une page, un lieu…" aria-label="Rechercher dans l’app"></label><div class="vzMMain"></div><div class="vzMHit" hidden></div>';
  var main=body.querySelector('.vzMMain'),hits=body.querySelector('.vzMHit'),input=body.querySelector('input');
  var lbl=function(t){var p=document.createElement('p');p.className='vzMLbl';p.textContent=t;main.appendChild(p)};
  // À la une
  lbl('À la une');
  var hero=document.createElement('div');hero.className='vzMHero';
  HERO.forEach(function(h){var b=document.createElement('button');b.type='button';b.style.background=h[3];b.innerHTML='<i aria-hidden="true">'+h[0]+'</i><b>'+h[1]+'</b><span>'+h[2]+'</span>';b.onclick=run(h[4]);if(h[0]==='📡'){b.className='tzMenu'}hero.appendChild(b);if(h[0]!=='📡')items.push({t:h[1],s:'À la une',go:run(h[4])})});
  main.appendChild(hero);
  [['patron','El Patrón'],['tecnico','El Técnico'],['debilo','El Débilo'],['policia','El Policía'],['roger','Señor Roger'],['fumadora','La Fumadora'],['toro','El Toro']].forEach(function(v){items.push({t:v[1],s:'Les 7 voix',go:run(function(){if(window.EVG_VOIX)EVG_VOIX.ouvrir(v[0]);else if(window.vzPatron)vzPatron()})})});
  // Instantané
  var inst=tree.querySelector('.vzInstant');
  var dedupe=function(){if(!inst)return;inst.querySelectorAll('button').forEach(function(b){var t=clean(b.textContent).toLowerCase();if(/radio|patr/.test(t))b.hidden=true})};
  if(inst){dedupe();new MutationObserver(dedupe).observe(inst,{childList:true});lbl('Instantané');main.appendChild(inst)}
  // Sections : gros boutons avec flèche, qui déplient une liste verticale (tout tient dans l'écran)
  lbl('Toute l’app');
  var seen={};heroNames.forEach(function(n){seen[n]=1});
  var acc=function(ic,title,sub){
    var box=document.createElement('section');box.className='vzMAcc';
    var head=document.createElement('button');head.type='button';head.className='vzMBig';head.setAttribute('aria-expanded','false');
    head.innerHTML='<i aria-hidden="true"></i><span><b></b><small></small></span><em aria-hidden="true">⌄</em>';
    head.querySelector('i').textContent=ic;head.querySelector('b').textContent=title;head.querySelector('small').textContent=sub||'';
    var list=document.createElement('div');list.className='vzMList';list.hidden=true;
    head.onclick=function(){var open=head.getAttribute('aria-expanded')!=='true';head.setAttribute('aria-expanded',String(open));list.hidden=!open;if(open)setTimeout(function(){head.scrollIntoView({block:'nearest',behavior:'smooth'})},30)};
    box.appendChild(head);box.appendChild(list);return {box:box,list:list,head:head};
  };
  var item=function(list,label,go,strong){var b=document.createElement('button');b.type='button';b.className='vzMItem'+(strong?' go':'');b.innerHTML='<span></span><em aria-hidden="true">›</em>';b.firstChild.textContent=label;b.onclick=go;list.appendChild(b);return b};
  var leaves=function(chips){var out=[];chips.forEach(function(c){var t=clean(c.textContent),k=t.toLowerCase();if(!t||seen[k]||/quiz/i.test(t))return;seen[k]=1;out.push([t,c])});return out};
  var split=function(txt){var em=txt.match(/^(\p{Extended_Pictographic}\uFE0F?)/u);return em?[em[1],txt.slice(em[1].length).trim()]:['•',txt]};
  tree.querySelectorAll('.smTab').forEach(function(tab){
    var h=tab.querySelector('.smHead');if(!h)return;
    var sp=split(clean(h.textContent)),ic=sp[0],name=sp[1];
    var subs=tab.querySelector('.smSubs'),direct=subs?leaves([].slice.call(subs.children).filter(function(e){return e.classList.contains('smChip')})):[];
    var groups=subs?[].slice.call(subs.querySelectorAll(':scope>.smGrp')):[];
    // « Sur place » (dans Sortir) devient un gros bouton à part entière
    var promoted=[];
    groups=groups.filter(function(gp){var st=gp.querySelector('.smSub');if(st&&/sur place/i.test(st.textContent)){promoted.push(gp);return false}return true});
    var A=acc(ic,name,'');items.push({t:name,s:'Section',go:proxy(h)});
    item(A.list,'Ouvrir « '+name+' »',proxy(h),true);
    var count=0;
    direct.forEach(function(x){item(A.list,x[0],proxy(x[1]));items.push({t:x[0],s:name,go:proxy(x[1])});count++});
    groups.forEach(function(gp){
      var st=gp.querySelector('.smSub'),gs=split(st?clean(st.textContent):''),kids=leaves([].slice.call(gp.querySelectorAll('.smKids .smChip')));
      if(!kids.length)return;
      var G=acc(gs[0],gs[1],kids.length+(kids.length>1?' jeux':' jeu'));G.box.classList.add('sub');
      kids.forEach(function(x){item(G.list,x[0],proxy(x[1]));items.push({t:x[0],s:gs[1]+' · '+name,go:proxy(x[1])})});
      A.list.appendChild(G.box);count+=kids.length;
    });
    A.head.querySelector('small').textContent=count?count+(name==='Jouer'?(count>1?' jeux':' jeu'):(count>1?' raccourcis':' raccourci')):'';
    main.appendChild(A.box);
    promoted.forEach(function(gp){
      var st=gp.querySelector('.smSub'),gs=split(st?clean(st.textContent):''),kids=leaves([].slice.call(gp.querySelectorAll('.smKids .smChip')));
      if(!kids.length)return;
      var P=acc(gs[0],gs[1],kids.length+(kids.length>1?' outils':' outil'));
      kids.forEach(function(x){item(P.list,x[0],proxy(x[1]));items.push({t:x[0],s:gs[1],go:proxy(x[1])})});
      main.appendChild(P.box);
    });
  });
  // Réglages : les boutons d'origine (mêmes actions), plus la remise à zéro de Most Wanted
  var tools=m.querySelector('.tools');
  if(tools){
    lbl('Application');
    var app=document.createElement('div');app.className='vzMApp';
    [].slice.call(tools.children).forEach(function(b){if(/bonus/i.test(b.textContent))return;app.appendChild(b)});
    var rz=document.createElement('button');rz.type='button';rz.className='danger vzMRz';rz.textContent='🧹 Remettre Most Wanted à zéro';rz.onclick=run(function(){if(window.vzMwReset)vzMwReset()});
    app.appendChild(rz);main.appendChild(app);
  }
  root.appendChild(head);root.appendChild(body);
  // Recherche
  input.addEventListener('input',function(){
    var q=input.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    if(!q){hits.hidden=true;main.hidden=false;return}
    var n=function(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
    var r=items.filter(function(i){return n(i.t+' '+i.s).indexOf(q)>=0}).slice(0,30);
    hits.innerHTML=r.length?'':'<p class="vzMEmpty">Rien trouvé pour « '+input.value.replace(/[<>&]/g,'')+' ».</p>';
    r.forEach(function(i){var b=document.createElement('button');b.type='button';b.innerHTML='<span></span><small></small>';b.firstChild.textContent=i.t;b.lastChild.textContent=i.s;b.onclick=i.go;hits.appendChild(b)});
    hits.hidden=false;main.hidden=true;
  });
  // Profil : nom, rang et points Most Wanted, à chaque ouverture
  var paint=function(){
    var me=G('currentUser')||'',isT=/thomas/i.test(me);
    head.querySelector('.av').textContent=isT?'👑':String(me).charAt(0).toUpperCase();
    head.querySelector('b').textContent=me||'Invité';
    var sm=head.querySelector('small'),rows=null;try{var f=G('mwRows');rows=f?f():null}catch(e){}
    var r=rows&&rows.find(function(x){return x.name===me});
    sm.innerHTML=r?'Most Wanted · <i>'+(r.rank?'N° '+r.rank:'non classé')+'</i> · '+r.total+' pts':'EVG de Thomas · Vice Zaragoza';
    var rzb=body.querySelector('.vzMRz');if(rzb)rzb.hidden=isT;
    input.value='';hits.hidden=true;main.hidden=false;body.scrollTop=0;
  };
  new MutationObserver(function(){if(m.open)paint()}).observe(m,{attributes:true,attributeFilter:['open']});
  paint();
}
var tries=0;(function wait(){if($('more')&&$('more').querySelector('.smTree .smTab'))buildMenu();else if(tries++<40)setTimeout(wait,250)})();

/* ---------- 8. Dock : se cache en descendant, revient en remontant ---------- */
if(nav){
  var lastY=scrollY,ticking=false;
  var idle=0;
  addEventListener('scroll',function(){
    clearTimeout(idle);idle=setTimeout(function(){nav.classList.remove('vzHide')},1200);
    if(ticking)return;ticking=true;
    requestAnimationFrame(function(){var y=scrollY,d=y-lastY,end=innerHeight+y>=document.documentElement.scrollHeight-40;if(Math.abs(d)>6||end){nav.classList.toggle('vzHide',d>0&&y>120&&!end)}lastY=y;ticking=false});
  },{passive:true});
}

syncNav();
window.vzShell={syncNav:syncNav};
})();
