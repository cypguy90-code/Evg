/* V84 : moteur commun des trois voix (El Patrón, El Técnico, El Débilo).
   Même logique que le module El Patrón : /api/fish-tts côté serveur, aucune clé ici, phrases gardées en cache sur le téléphone.
   Une seule file pour les trois voix ; le verrou « un seul son à la fois » de script1 (lastAud) reste maître. */
(function(){
'use strict';
if(window.EVG_VOIX)return;
var TTS='/api/fish-tts',KEY='evg_voix_choix',SECRET=Date.parse('2027-02-26T10:00:00+01:00');
var GAP=75000,GAP_RESULTAT=30000,GAP_JEU=20000,ATTENTE=15000,MAXFILE=3;
var mods={},ordre=['patron','tecnico','debilo'],file=[],encours=null,dernier=0,derniereVoix='',lus={},dlg=null,bulle=null,onglet='patron';
/* Moments déjà commentés par El Patrón (v55) → moments des trois voix. Le reste lui est laissé. */
var KIND={hola:'accueil',matin:'accueil',plan:'accueil',thomas:'accueil',crew:'accueil',jeux:'defi',gage:'defi',duel:'defi',bravo:'reussite',rate:'echec',boit:'apero',equipe:'apero',food:'apero',nuit:'sortie',tel:'notif',federer:'federer'};
function g(n){try{return new Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){}}
function now(){var q=new URLSearchParams(location.search).get('now');return q?new Date(q.length<17?q+':00+01:00':q):new Date()}
function lire(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ecrire(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function toast(t){var s=g('showToast');if(s)s(t)}
function hasard(a){return a[Math.floor(Math.random()*a.length)]}
function choix(){var c=lire(KEY);return c==='off'||ordre.indexOf(c)>=0?c:'tous'}
/* Pages plein écran sans QG : La Fuga 3D (« f ») et Vice Zaragoza (« z »). */
var JEU3D=/ville\.html/.test(location.pathname)?'z':/^\/fuga3d/.test(location.pathname)?'f':'';
function muet(){
  if(JEU3D==='z'&&lire('vz-sound')==='mute'||JEU3D==='f'&&lire('vz_fuga3d_muted')==='1')return true;
  var t=g('tree'),r=g('radio');
  if(t&&t.league&&t.league.fun&&t.league.fun.cfg&&t.league.fun.cfg.mute)return true;
  return lire('t58_pat')==='0'||!!(r&&r.enabled===false);
}
var passant=0;
function occupe(){var r=g('radio');return Date.now()<passant||!!(window.speechSynthesis&&speechSynthesis.speaking)||!!(r&&r.busy)||!!(window.__patA&&!window.__patA.paused&&!window.__patA.ended)}
function ecranPris(){
  if(JEU3D)return document.hidden||!!document.querySelector('.pm.on,.tuto.on');
  var s=document.getElementById('gtaTeaserSplash');
  return document.hidden||window.__introDone!==true||!!document.querySelector('dialog[open]')||document.body.matches('.teaser-active,.f-driving')||!!document.getElementById('whoModal')||!!document.getElementById('obModal')||!!document.getElementById('evgTeaserVid')||!!(s&&s.offsetParent);
}
/* Répliques visibles : celles qui trahissent la surprise n'existent pas avant le vendredi matin. */
function visibles(m){var t=now().getTime();return m.repliques.filter(function(r){return !r.secret||t>=SECRET})}

/* ---- Lecteur unique ---- */
var au=new Audio(),pret=false;au.preload='auto';
function silence(){var n=800,b=new Uint8Array(44+n),v=new DataView(b.buffer);function s(o,t){for(var i=0;i<t.length;i++)b[o+i]=t.charCodeAt(i)}
  s(0,'RIFF');v.setUint32(4,36+n,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);s(36,'data');v.setUint32(40,n,true);b.fill(128,44);
  return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
/* iPhone : charger un son pendant un vrai toucher autorise ensuite la lecture différée. */
function deverrouiller(){if(pret||encours)return;pret=true;try{au.src=silence();au.load()}catch(e){}}
['touchend','click'].forEach(function(n){document.addEventListener(n,deverrouiller,{capture:true,passive:true})});

function erreur(s,m){
  if(s==='reseau')return 'Pas de réseau : '+m.nom+' reste muet.';
  if(s===500)return 'Voix pas encore configurée (clé serveur manquante).';
  if(s===401||s===403)return 'La clé Fish Audio du serveur est refusée.';
  if(s===402)return 'Le crédit Fish Audio est épuisé.';
  if(s===429)return 'Trop de demandes d\'un coup. Réessaie dans une minute.';
  return m.nom+' ne répond pas. Réessaie.';
}
/* Récupère la voix : cache du téléphone d'abord, serveur ensuite. */
async function obtenir(m,text){
  var cache=null,res=null,k=new Request('/__voix/'+m.id+'/'+encodeURIComponent(text));
  try{cache=await caches.open('evg-'+m.id+(m.id==='patron'?'-v1':'-voix-v1'));res=await cache.match(k);if(!res&&m.id==='patron')res=await cache.match('/__patron-cache/'+encodeURIComponent(text))}catch(e){}
  if(!res){
    if(!navigator.onLine)throw 'reseau';
    var ctl=new AbortController(),to=setTimeout(function(){ctl.abort()},45000);
    try{
      var r=await fetch(TTS,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:text,voice:m.id}),signal:ctl.signal});
      if(!r.ok)throw r.status;
      var b=await r.blob();if(!b.size)throw 0;
      res=new Response(b,{headers:{'Content-Type':'audio/mpeg'}});
      if(cache)try{await cache.put(k,res.clone())}catch(e){}
    }finally{clearTimeout(to)}
  }
  return res.blob();
}

/* ---- File d'attente ---- */
function ajouter(m,r,manuel){
  if(manuel){file=[];couper()}
  else if(file.length>=MAXFILE)return;
  file.push({m:m,r:r,manuel:!!manuel,t:Date.now()});suivant();
}
function fini(x){
  if(encours!==x)return;encours=null;
  if(x.url){var u=x.url;setTimeout(function(){URL.revokeObjectURL(u)},1000)}
  cacherBulle();maj();setTimeout(suivant,400);
}
/* Une voix automatique encore en préparation est invisible : un toucher ne doit pas la « couper ». */
function entendu(){return !!encours&&(encours.manuel||encours.joue)}
function couper(){var x=encours;if(!x)return;x.stop=true;try{au.pause()}catch(e){}fini(x)}
async function suivant(){
  if(encours||!file.length)return;
  var x=encours=file.shift();maj();
  if(x.manuel)montrer(x,'charge');
  try{
    var blob=await obtenir(x.m,x.r.t);if(x.stop)return;
    if(!x.manuel){
      /* On laisse finir Mission Passed, les répliques et les sons en cours. */
      var fin=Date.now()+ATTENTE;
      while(occupe()&&Date.now()<fin&&!x.stop)await new Promise(function(r){setTimeout(r,250)});
      if(x.stop)return;
      if(occupe()||ecranPris()||muet()||choix()==='off')return fini(x);
      if(x.r.jeu&&Date.now()-x.t>14000)return fini(x); /* trop tard pour commenter l'action, mais la phrase est en cache */
    }
    x.url=URL.createObjectURL(blob);
    if(x.r.libre&&!x.r.url)x.r.url=URL.createObjectURL(blob); /* gardé pour « Télécharger » */
    au.src=x.url;
    au.onended=function(){fini(x)};
    au.onerror=function(){fini(x)};
    /* Coupé par un autre son (Mission Passed, bouton…) : on n'insiste pas. */
    au.onpause=function(){if(!au.ended&&encours===x&&x.joue)fini(x)};
    if(x.manuel)try{window.stopAllBoardSounds&&window.stopAllBoardSounds()}catch(e){}
    montrer(x,'joue');
    try{await au.play();x.joue=true;noter(x)}
    catch(e){if(x.stop||encours!==x)return;montrer(x,'toucher');setTimeout(function(){if(!x.joue)fini(x)},12000)}
    maj();
  }catch(e){
    if(x.stop)return;
    if(x.manuel){toast(erreur(e,x.m));info(erreur(e,x.m))}
    fini(x);
  }
}
function noter(x){lus[x.m.id+x.r.t]=Date.now();derniereVoix=x.m.id;if(x.manuel&&x.m.id==='patron'&&window.vzExploit)try{vzExploit('patron')}catch(e){}}
document.addEventListener('visibilitychange',function(){if(document.hidden){file=[];couper()}});

/* ---- Choix de la réplique ---- */
function moment(ev){
  if(ev!=='accueil')return ev;
  var t=now(),p=new Date(t.toLocaleString('en-US',{timeZone:'Europe/Paris'})),j=t.toLocaleDateString('sv-SE',{timeZone:'Europe/Paris'}),h=p.getHours();
  if(j==='2027-02-28'&&h>=12)return 'fin';
  if((j==='2027-02-27'||j==='2027-02-28')&&h>=6&&h<13)return 'lendemain';
  if(j==='2027-02-26'&&h>=10&&h<15)return 'depart';
  return ev;
}
function piocher(m,ev){
  var L=visibles(m).filter(function(r){return ev==='depart'?r.secret:(!r.secret&&(' '+r.e+' ').indexOf(' '+ev+' ')>=0)});
  if(!L.length)return null;
  /* La moins récemment entendue, au hasard parmi les ex æquo. */
  var min=Math.min.apply(null,L.map(function(r){return lus[m.id+r.t]||0}));
  return hasard(L.filter(function(r){return (lus[m.id+r.t]||0)===min}));
}
/* Voix qui ont quelque chose à dire sur ce moment ; on évite deux fois la même de suite. */
function choisir(ev){
  var c=choix(),L=ordre.filter(function(i){return mods[i]&&(c==='tous'||c===i)}).map(function(i){return {m:mods[i],r:piocher(mods[i],ev)}}).filter(function(x){return x.r});
  var autre=L.filter(function(x){return x.m.id!==derniereVoix});
  return hasard(autre.length?autre:L);
}
function possible(ev){
  if(choix()==='off'||muet()||ecranPris()||encours||file.length)return false;
  return Date.now()-dernier>=(/^[jfz]:/.test(ev)?GAP_JEU:/^(reussite|echec)$/.test(ev)?GAP_RESULTAT:GAP);
}
/* Un moment du jeu : p = probabilité qu'une voix le commente. Renvoie true si une voix s'en charge. */
function evenement(ev,p){
  if(!possible(ev)||Math.random()>(p==null?1:p))return false;
  var court=ev==='reussite'?'gagne':ev==='echec'?'perd':'';
  var x=court&&Math.random()<.65&&choisir(court)||choisir(moment(ev));if(!x)return false;
  dernier=Date.now();ajouter(x.m,x.r,false);return true;
}
/* Appelé par v55 juste avant une réplique courte d'El Patrón. true = une des trois voix prend la parole à sa place. */
function prend(kind){
  var c=choix();
  if(c==='off')return true;
  if(encours||file.length)return true;
  var ev=KIND[kind];
  if(!ev)return c!=='tous'&&c!=='patron';
  if((c==='tous'||c==='patron')&&Math.random()<.3)return false; /* ses répliques d'origine gardent leur place */
  return evenement(ev,1)||(c!=='tous'&&c!=='patron');
}

/* ---- Bulle « qui parle » ---- */
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
/* Affichage seulement : pas de « ! » seul en début de ligne. */
function insec(t){return t.replace(/ ([!?:;])/g,'\u00a0$1')}
function couleurs(e,m){e.style.setProperty('--c1',m.c1);e.style.setProperty('--c2',m.c2)}
function montrer(x,etat){
  if(!bulle){
    bulle=el('div');bulle.id='voixBulle';bulle.setAttribute('role','status');
    bulle.append(el('i'),el('div','tx'),el('button','x','✕'));
    bulle.querySelector('.tx').append(el('b'),el('span'));
    bulle.lastChild.type='button';bulle.lastChild.setAttribute('aria-label','Couper la voix');
    bulle.addEventListener('click',function(e){
      if(e.target.closest('.x')){file=[];couper();return}
      var y=encours;if(y&&!y.joue&&y.url)au.play().then(function(){y.joue=true;noter(y);montrer(y,'joue');maj()}).catch(function(){});
    });
    document.body.appendChild(bulle);
  }
  couleurs(bulle,x.m);bulle.dataset.etat=etat;
  bulle.querySelector('i').textContent=x.m.icone;bulle.querySelector('b').textContent=x.m.nom;
  bulle.querySelector('span').textContent=etat==='charge'?'S\'éclaircit la voix…':etat==='toucher'?'Touche ici pour l\'écouter':insec(x.r.t);
  bulle.classList.add('on');
}
function cacherBulle(){if(bulle)bulle.classList.remove('on')}

/* ---- Carte du QG ---- */
var carteEl=null;
function placer(){
  var qg=document.getElementById('tab-qg');if(!qg||!carteEl||carteEl.isConnected)return;
  var ancre=document.querySelector('#tab-qg .vzFiles');
  if(ancre)ancre.parentNode.insertBefore(carteEl,ancre.nextSibling);else qg.appendChild(carteEl);
}
function carte(){
  var qg=document.getElementById('tab-qg');if(!qg)return;
  if(carteEl)return placer();
  var c=el('section');c.id='voixCarte';c.setAttribute('aria-label','Les trois voix');
  var h=el('div','vh');h.append(el('b',null,'Les 3 voix'));
  var tout=el('button','vt','Ouvrir le menu');tout.type='button';tout.onclick=function(){ouvrir()};h.append(tout);
  var gr=el('div','vg');
  ordre.forEach(function(id){var m=mods[id];if(!m)return;
    var b=el('button','vb');b.type='button';b.dataset.voix=id;couleurs(b,m);b.append(el('i',null,m.icone),el('b',null,m.nom),el('small',null,'Écouter'));
    b.setAttribute('aria-label','Écouter '+m.nom);
    b.onclick=function(e){e.stopPropagation();if(entendu()&&encours.m===m){file=[];couper();return}auHasard(m)};gr.append(b)});
  c.append(h,gr);
  carteEl=c;placer();
  /* Le QG se redessine quand les données du groupe arrivent : on remet la carte à sa place. */
  new MutationObserver(placer).observe(qg,{childList:true,subtree:true});
}
function auHasard(m){
  var L=visibles(m).filter(function(r){return !r.jeu&&!/^(lendemain|fin)$/.test(r.e)});
  var min=Math.min.apply(null,L.map(function(r){return lus[m.id+r.t]||0}));
  ajouter(m,hasard(L.filter(function(r){return (lus[m.id+r.t]||0)===min})),true);
}

/* ---- Menu des voix : texte libre + répliques rangées par thèmes dépliables ---- */
/* [clé, icône, nom, moments des modules, clés des répliques courtes d'origine d'El Patrón (PAT, v55)] */
var THEMES=[
  ['accueil','👋','Bienvenue et présentations','accueil','hola plan thomas crew'],
  ['defi','🎯','Défis','defi','jeux'],
  ['reussite','🏆','Victoire','reussite gagne','bravo rapide oui'],
  ['echec','💀','Défaite','echec perd','rate lent triche verdict non'],
  ['apero','🍻','Apéro','apero','bleu boit equipe food'],
  ['sortie','🌙','Soirée et sorties','sortie','nuit chaos'],
  ['pause','😴','Temps mort','pause','rire'],
  ['notif','📣','Annonces et ragots','notif','tel money'],
  ['federer','🎾','Federer','federer','federer'],
  ['lendemain','☕','Lendemain et retour','lendemain fin','matin'],
  ['j','🎮','Les mini-jeux','j',''],
  ['z','🌆','Vice Zaragoza','z',''],
  ['f','🚗','La Fuga 3D','f','']
];
/* Phrases à toucher pour remplir le champ. Celles d'El Patrón viennent de son écran d'origine. */
var IDEES={
  tecnico:['¡Atención! Thomas entre sur le terrain, et il a déjà soif !','¡Goool de Thomas! Le bar est en délire !','Carton rouge pour celui qui boit de l’eau !','Mi-temps ! Tout le monde au comptoir, ¡vamos!','La VAR confirme : c’est bien Thomas qui paie… ah non, jamais !','Federer s’échauffe ! Non, pardon, c’est le serveur !','Ambre regarde le match, attention à la prochaine passe !'],
  debilo:['Wesh Thomas, c’est par où l’Espagne ?','J’ai commandé des tapas, y m’ont donné des petites assiettes, l’arnaque.','Moi j’suis pas bourré, c’est le sol qui bouge.','Federer, c’est celui qui fait du vélo, non ?','Qui a vu ma chaussure ? L’autre, pas celle-là.','Bleu bite ! J’sais pas pourquoi, mais ça m’fait rire.','Ambre, si t’entends ça, c’est pas moi.']
};
var ouverts={},textes={},libres={},patLignes=null,commente=null;
function idees(m){return m.id==='patron'?[].map.call(document.querySelectorAll('#vpChips button'),function(b){return b.textContent}):IDEES[m.id]||[]}
function theme(m,t){
  var ev=t[3].split(' '),L=visibles(m).filter(function(r){return ev.indexOf(r.e.split(/[ :]/)[0])>=0});
  if(m.id==='patron'&&t[4]&&window.evgPAT){
    if(!patLignes)patLignes={};
    if(!patLignes[t[0]])patLignes[t[0]]=[].concat.apply([],t[4].split(' ').map(function(k){return window.evgPAT[k]||[]})).map(function(x){return {t:x,e:''}});
    L=patLignes[t[0]].concat(L);
  }
  return L;
}
function ouvrir(id){
  if(id&&mods[id])onglet=id;
  if(typeof window.dismissPanel==='function')try{window.dismissPanel()}catch(e){}
  if(!dlg){
    dlg=el('dialog');dlg.id='voixPanneau';dlg.setAttribute('aria-label','Les 3 voix');
    dlg.innerHTML='<div class="ph"><b>Les 3 voix</b><button type="button" class="px" aria-label="Fermer">✕</button></div><div class="po" role="tablist"></div><p class="pi" aria-live="polite"></p><div class="pr"></div>';
    dlg.querySelector('.px').onclick=function(){dlg.close()};
    dlg.addEventListener('click',function(e){e.stopPropagation();if(e.target===dlg)dlg.close()});
    dlg.addEventListener('close',function(){if(encours&&encours.manuel){file=[];couper()}});
    ordre.forEach(function(i){var b=el('button');b.append(el('i',null,mods[i].icone),el('span',null,mods[i].nom));b.type='button';b.dataset.o=i;b.setAttribute('role','tab');couleurs(b,mods[i]);b.onclick=function(){onglet=i;info('');liste();maj()};dlg.querySelector('.po').append(b)});
    /* Réglage « qui commente », replié en bas du menu, commun aux trois voix. */
    commente=el('details','pt pq');commente.append(resume('⚙️','Qui commente pendant le jeu ?',''),el('div','pc'));
    [['tous','🎲 Les trois']].concat(ordre.map(function(i){return [i,mods[i].icone+' '+mods[i].nom]}),[['off','🔇 Personne']]).forEach(function(c){
      var b=el('button',null,c[1]);b.type='button';b.dataset.c=c[0];b.onclick=function(){ecrire(KEY,c[0]);if(c[0]==='off'){file=[];couper()}maj()};commente.lastChild.append(b)});
    document.body.appendChild(dlg);
  }
  info('');liste();if(!dlg.open)dlg.showModal();maj();
}
function info(t){if(dlg)dlg.querySelector('.pi').textContent=t||''}
function resume(ic,nom,n){var s=el('summary');s.append(el('i',null,ic),el('b',null,nom),el('small',null,n));return s}
function dire(m,r){if(entendu()&&encours.r===r){file=[];couper();return}info('');ajouter(m,r,true)}
/* « Fais-le parler » : texte libre, phrases prêtes, réécouter, télécharger. */
function parleur(m){
  var f=el('div','pa'),l=el('label',null,'Écris, '+m.nom+' le dit'),t=el('textarea'),n=el('small'),go=el('button','pgo'),ch=el('div','ph2'),row=el('div','pw'),re=el('button',null,'↺ Réécouter'),dl=el('a',null,'⬇ Télécharger');
  t.id='voixTexte';l.htmlFor=t.id;t.maxLength=300;t.rows=3;t.value=textes[m.id]||'';t.placeholder=idees(m)[0]||'';
  go.type=re.type='button';
  function compte(){textes[m.id]=t.value;n.textContent=t.value.length+' / 300';go.disabled=!t.value.trim()}
  t.oninput=compte;
  go.onclick=function(){
    var x=t.value.trim();if(!x)return;var r=libres[m.id];
    if(!r||r.t!==x)r=libres[m.id]={t:x,e:'',libre:1};
    t.blur();dire(m,r);
  };
  re.onclick=function(){if(libres[m.id])dire(m,libres[m.id])};
  dl.download='el-'+m.id+'.mp3';
  idees(m).forEach(function(c){var b=el('button',null,insec(c));b.type='button';b.onclick=function(){t.value=c;compte()};ch.append(b)});
  row.append(re,dl);f.append(l,t,n,ch,go,row);compte();return f;
}
function liste(){
  var m=mods[onglet],box=dlg.querySelector('.pr');box.textContent='';box.scrollTop=0;couleurs(box,m);
  box.append(parleur(m),el('p','pg','Ses répliques'));
  THEMES.forEach(function(t){
    var L=theme(m,t);if(!L.length)return;
    var d=el('details','pt'),k=m.id+t[0],c=el('div','pd');d.dataset.t=t[0];d.append(resume(t[1],t[2],String(L.length)),c);
    L.forEach(function(r){
      var b=el('button','pp');b.type='button';b._r=r;b.append(el('i',null,'▶'),el('span',null,insec(r.t)));
      b.onclick=function(){dire(m,r)};c.append(b)});
    d.open=!!ouverts[k];d.addEventListener('toggle',function(){ouverts[k]=d.open});box.append(d)});
  box.append(commente);
}
function maj(){
  var c=carteEl;
  if(c)c.querySelectorAll('.vb').forEach(function(b){var on=!!encours&&encours.m.id===b.dataset.voix&&(encours.manuel||encours.joue);b.classList.toggle('on',on);b.querySelector('small').textContent=on?(encours.joue?'Couper':'Arrive…'):'Écouter'});
  if(!dlg)return;
  dlg.querySelectorAll('.pc button').forEach(function(b){var on=b.dataset.c===choix();b.setAttribute('aria-pressed',String(on));if(on)commente.querySelector('summary small').textContent=b.textContent.replace(/^\S+ /,'')});
  dlg.querySelectorAll('.po button').forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.o===onglet))});
  dlg.querySelectorAll('.pp').forEach(function(b){var on=!!encours&&encours.r===b._r;b.classList.toggle('on',on);b.firstChild.textContent=on?(encours.joue?'■':'…'):'▶'});
  var go=dlg.querySelector('.pgo'),r=libres[onglet],m=mods[onglet],en=!!encours&&encours.r===r&&!!r;
  if(go){
    go.textContent=en?(encours.joue?'■ Arrêter':'Il s’éclaircit la voix…'):'▶ Faire parler '+m.nom;go.classList.toggle('on',en);
    var w=dlg.querySelector('.pw');w.hidden=!(r&&r.url);if(r&&r.url)w.lastChild.href=r.url;
  }
}

/* ---- Mini-jeux du QG ---- */
function jeu(id,p){setTimeout(function(){evenement('j:'+id,p==null?.6:p)},900)}
function enrober(o,k,avant){var f=o&&o[k];if(!f||f.__voix)return;o[k]=function(){avant();return f.apply(this,arguments)};o[k].__voix=1;Object.keys(f).forEach(function(n){try{if(!(n in o[k]))o[k][n]=f[n]}catch(e){}})}
var minijeux=false,ouvert='';
function brancherJeux(){
  enrober(window,'openPhone',function(){jeu('phone')});
  enrober(window,'openExcuse',function(){jeu('excuse')});
  enrober(window.evgV13,'playFuga',function(){jeu('fuga')});
  if(minijeux)return;var zone=document.getElementById('spZone');if(!zone)return;minijeux=true;
  new MutationObserver(function(){
    var c=zone.querySelector('.sp-card.dz-open'),id=c?c.id.slice(3):'';
    if(id===ouvert)return;ouvert=id;if(id)jeu(id);
  }).observe(zone,{subtree:true,attributes:true,attributeFilter:['class']});
  new MutationObserver(function(l){l.forEach(function(x){x.addedNodes.forEach(function(n){
    if(n.id!=='b57')return;var h=n.querySelector('h3');h=h?h.textContent:'';
    jeu(n.classList.contains('rg77')?'roger':/RÉFLEXES/.test(h)?'reflex':'carte');
  })})}).observe(document.body,{childList:true});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#c12open,#tfSeek');if(b)jeu(b.id==='tfSeek'?'hunt':'clement')},true);
}

/* ---- La Fuga 3D et Vice Zaragoza : on lit l'écran, sans toucher au moteur 3D ---- */
var vu='',etoiles=0,parti=false;
function plusTard(ev,ms,p){setTimeout(function(){evenement(ev,p)},ms)}
function lireVille(){
  var b=document.querySelector('.big.on'),sig=b?b.innerHTML:'';
  if(sig!==vu){vu=sig;
    if(b){var t=b.textContent;
      if(b.querySelector('img'))plusTard('z:gagne',7400); /* Mission Passed d'abord, en entier */
      else if(/Amende/.test(t))plusTard('z:arrete',1500);
      else if(/RATÉE/.test(t))plusTard('z:perd',1500);
      else if(/WASTED|K\.O\./.test(t))plusTard('z:ko',1500);
    }}
  var n=document.querySelectorAll('.stars i.on').length;
  if(n>etoiles)plusTard('z:police',900,etoiles?.35:.8);etoiles=n;
  if(!parti&&pret&&!ecranPris()){parti=true;plusTard('z:depart',2500)}
  var gr=window.__vzGreet;
  if(gr&&!gr.__voix){window.__vzGreet=function(){if(encours||file.length)return;passant=Date.now()+5000;return gr.apply(this,arguments)};window.__vzGreet.__voix=1}
}
var etapesVues={},ETAPES={tubo:1,barcelone:1,jonquera:1,perpignan:1,beziers:1};
function lireFuga(){
  var i=document.querySelector('img[src*="/passed-"],img[src*="/wreck-"],img[src*="/time-"],img[src*="987db937717afb591bd8"]');
  var m=i?null:document.querySelector('[data-testid="wedding"]'),e=i||m?null:document.querySelector('img[src*="/fuga3d/assets/m-"],img[src*="/e-oui-"]');
  var sig=i?i.getAttribute('src'):m?'mariage':e?e.getAttribute('src'):'';
  if(sig===vu)return;vu=sig;if(!sig)return;
  if(m)return plusTard('f:mariage',2500);
  if(i)return plusTard(/passed-/.test(sig)?'f:gagne':/wreck-/.test(sig)?'f:epave':/time-/.test(sig)?'f:temps':'f:police',/passed-/.test(sig)?5000:4500);
  var id=(sig.match(/m-([a-z]+)/)||[])[1]||'beziers';
  if(etapesVues[id])return;etapesVues[id]=1; /* pas de « nouvelle étape » quand on recommence la même */
  if(!parti){parti=true;return plusTard('f:depart',1200)}
  plusTard(ETAPES[id]?'f:'+id:'f:etape',1200,.8);
}
/* Préparer quelques phrases dès le début : en pleine action, attendre le serveur serait trop long. */
async function preparer(){
  var c=navigator.connection;if(c&&c.saveData||choix()==='off'||muet())return;
  var L=JEU3D==='z'?['z:police','z:gagne','z:ko','z:arrete','z:perd']:['f:gagne','f:epave','f:temps','f:police'];
  for(var a=0;a<L.length;a++)for(var i in mods){
    if(choix()!=='tous'&&choix()!==i)continue;
    var r=piocher(mods[i],L[a]);if(!r)continue;
    try{await obtenir(mods[i],r.t)}catch(e){if(e===429||e==='reseau'||e===402)return}
    await new Promise(function(z){setTimeout(z,1500)});
  }
}
function demarrer3D(){
  document.documentElement.classList.add('voix3d');
  setInterval(function(){if(document.hidden)return;try{JEU3D==='z'?lireVille():lireFuga()}catch(e){}},400);
  var w=setInterval(function(){if(pret){clearInterval(w);setTimeout(preparer,4000)}},1000);
}

/* ---- Branchements sur les moments du jeu ---- */
function brancher(){
  carte();brancherJeux();
  /* Réussite : après Mission Passed. Échec : après Wasted. */
  var ok=window.evgPassed;
  if(ok&&!ok.__voix){window.evgPassed=function(){var r=ok.apply(this,arguments);setTimeout(function(){evenement('reussite',.6)},800);return r};window.evgPassed.__voix=1}
  var gta=window.vzGta;
  if(gta&&gta.wasted&&!gta.wasted.__voix){var w=gta.wasted;gta.wasted=function(){var r=w.apply(this,arguments);setTimeout(function(){evenement('echec',.7)},800);return r};gta.wasted.__voix=1}
  var r=g('radio');
  if(r&&!r.__voix){r.__voix=1;var cue=r.cue;r.cue=function(ev){var x=cue.apply(this,arguments);if(ev==='death')setTimeout(function(){evenement('echec',.7)},800);return x}}
}
document.addEventListener('click',function(e){
  if(JEU3D)return;repos=Date.now();
  var b=e.target.closest&&e.target.closest('button,a,[role=button]');
  if(!b||!e.isTrusted&&!navigator.webdriver||b.closest('#voixCarte,#voixPanneau,#voixBulle,#vzPatron'))return;
  var t=(b.textContent||'').toLowerCase().trim(),ev=null,p=.35;
  if(b.dataset.tab==='qg'){ev='accueil';p=.3}
  else if(/pause/.test(t)){ev='pause';p=.5}
  else if(/apéro|chupito|tournée|à boire/.test(t))ev='apero';
  else if(/défi|gage|duel/.test(t))ev='defi';
  else if(/soirée|sortir|boîte|\bbars?\b/.test(t))ev='sortie';
  if(ev)setTimeout(function(){evenement(ev,p)},900);
});
/* Personne ne touche l'écran depuis 3 minutes : une relance, une seule par visite. */
var repos=Date.now(),relance=false;
document.addEventListener('touchstart',function(){repos=Date.now()},{passive:true});
setInterval(function(){
  if(document.hidden)repos=Date.now();
  if(!JEU3D&&!relance&&pret&&Date.now()-repos>180000&&evenement('pause',1))relance=true;
},15000);

/* ---- Vidéo d'ouverture : El Patrón la commente, une phrase courte par scène ----
   Phrases séparées : elles se génèrent en parallèle et, au tout premier lancement, celles qui sont prêtes à temps passent quand même.
   La vidéo n'attend jamais la voix. Rien ici ne dévoile la surprise : Thomas l'entend aussi. */
var INTRO=[ /* [début de la scène en s, dernier moment pour parler, texte] */
  [.1,1.5,'Ay, Thomas… Profite, c’est la dernière.'],      /* feux d'artifice */
  [3,3.9,'J’avais dit : un verre.'],                        /* bar à shooters */
  [5,6,'Un. Pas la carte.'],                                /* la ruelle au matin */
  [7,9.6,'Debout, cabrón ! Ambre t’attend. Federer, non.']  /* 8 h, le costume */
];
var introSons=[];
function introPreparer(){
  if(muet()||choix()==='off')return;
  INTRO.forEach(function(p,i){
    if(introSons[i])return;var x=introSons[i]={url:null};
    obtenir({id:'patron'},p[2]).then(function(b){x.url=URL.createObjectURL(b)},function(){introSons[i]=null});
  });
}
/* v = la vidéo, boite = son cadre. Renvoie {stop, finir(fn)} : finir laisse terminer la phrase en cours (3 s au plus). */
function introVideo(v,boite){
  var a=new Audio(),i=0,parle=false,bloque=false,mort=false,fin=null,bouton=null;
  introPreparer();
  function libre(){parle=false;if(fin){var f=fin;fin=null;f()}}
  function stop(){mort=true;fin=null;clearInterval(h);parle=false;try{a.pause()}catch(e){}}
  a.onended=a.onerror=function(){if(!mort)libre()};
  a.onpause=function(){if(!mort&&parle&&!a.ended)libre()};
  function jouer(url){
    parle=true;a.src=url;
    var p=a.play();if(p)p.catch(function(e){if(mort)return;if(e&&e.name==='NotAllowedError')demander();libre()});
  }
  /* iPhone : aucun son sans un toucher. La vidéo continue, un bouton propose le son. */
  function demander(){
    bloque=true;if(bouton)return;
    bouton=document.createElement('button');bouton.type='button';bouton.className='son';bouton.textContent='🔊 Mettre le son';boite.appendChild(bouton);
  }
  boite.addEventListener('click',function(e){
    if(mort||!bloque||e.target.closest('button:not(.son)'))return;
    bloque=false;if(bouton){bouton.remove();bouton=null}
    /* Phrase de la scène à l'écran, sinon un silence qui autorise les suivantes. */
    var k=0;INTRO.forEach(function(p,n){if(v.currentTime>=p[0])k=n});
    var x=introSons[k];i=x&&x.url?k+1:k;jouer(x&&x.url||silence());
  });
  function tour(){
    if(mort)return;
    if(muet()||choix()==='off'||document.hidden){if(parle)a.pause();return}
    if(bloque||parle||v.ended)return;
    var t=v.currentTime;
    while(i<INTRO.length&&t>INTRO[i][1])i++;
    if(i>=INTRO.length||t<INTRO[i][0])return;
    var x=introSons[i];if(x&&x.url){i++;jouer(x.url)}
  }
  var h=setInterval(tour,80);
  return {stop:stop,finir:function(f){if(mort||!parle)return f();fin=f;setTimeout(function(){if(fin===f){fin=null;f()}},3000)}};
}
/* Dès l'ouverture, pendant l'affiche : la voix se prépare, puis reste sur le téléphone. */
if(!JEU3D&&window.__introDone!==true&&!/[?&]tv/.test(location.search))introPreparer();

window.EVG_VOIX={
  introVideo:introVideo,
  module:function(m){
    m.parler=function(i){ajouter(m,typeof i==='number'?m.repliques[i]:{t:String(i).slice(0,600),e:''},true)};
    m.auHasard=function(){auHasard(m)};
    mods[m.id]=m;return m;
  },
  modules:mods,evenement:evenement,prend:prend,ouvrir:ouvrir,couper:function(){file=[];couper()},
  etat:function(){return {voix:encours&&encours.m.id,texte:encours&&encours.r.t,joue:!!(encours&&encours.joue),file:file.length,choix:choix()}}
};

var css='#voixCarte{margin:14px 0;padding:14px;border-radius:18px;background:#160c26;border:1px solid #ffffff24;color:#fff;font-family:Inter,system-ui,sans-serif}'+
'#voixCarte .vh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}#voixCarte .vh b{font:400 26px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:1px}'+
'#voixCarte .vt{min-height:44px;padding:0 0 0 8px;border:0;background:none;color:#ffd166;font:800 13px Inter,system-ui;text-align:right}'+
'#voixCarte .vg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}'+
'#voixCarte .vb{display:flex;flex-direction:column;align-items:center;gap:3px;min-height:104px;padding:12px 4px;border:2px solid var(--c1);border-radius:16px;background:var(--c2);color:#fff}'+
'#voixCarte .vb i{font-style:normal;font-size:30px;line-height:1.1}#voixCarte .vb b{font:900 14px/1.2 Inter,system-ui}#voixCarte .vb small{font:700 12px Inter,system-ui;opacity:.85}'+
'#voixCarte .vb.on{background:var(--c1);color:#140a20}'+
'#voixBulle{--c1:#fff;--c2:#222;position:fixed;left:12px;right:12px;bottom:calc(98px + env(safe-area-inset-bottom));z-index:96;max-width:460px;margin:auto;display:flex;align-items:center;gap:10px;padding:10px 6px 10px 12px;border-radius:18px;border:2px solid var(--c1);background:var(--c2);color:#fff;font-family:Inter,system-ui;box-shadow:0 10px 28px #000a;transform:translateY(200%);opacity:0;visibility:hidden;transition:transform .3s,opacity .3s,visibility .3s}'+
'#voixBulle.on{transform:none;opacity:1;visibility:visible}#voixBulle i{font-style:normal;font-size:30px}#voixBulle .tx{flex:1;min-width:0}#voixBulle b{display:block;font:900 13px Inter,system-ui;color:var(--c1);filter:brightness(1.25)}'+
'#voixBulle span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font:600 13px/1.35 Inter,system-ui}#voixBulle .x{flex:none;width:44px;height:44px;border:0;background:none;color:#fff;font-size:18px}'+
'#voixPanneau{margin:auto;width:min(520px,100vw);max-width:100vw;height:min(92dvh,860px);max-height:92dvh;box-sizing:border-box;padding:0 14px 14px;border:1px solid #ffffff24;border-radius:22px;background:#120b20;color:#fff;font-family:Inter,system-ui}'+
'#voixPanneau[open]{display:flex;flex-direction:column}#voixPanneau::backdrop{background:#07040dcc}'+
'#voixPanneau .ph{display:flex;align-items:center;justify-content:space-between;padding-top:10px}#voixPanneau .ph b{font:400 30px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:1px}#voixPanneau .px{width:44px;height:44px;border:0;border-radius:50%;background:#ffffff14;color:#fff;font-size:18px}'+
'#voixPanneau .po{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}#voixPanneau .po button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:68px;padding:6px 2px;border:2px solid #ffffff24;border-radius:16px;background:#ffffff0a;color:#fff;font:800 13px/1.2 Inter,system-ui}#voixPanneau .po i{font-style:normal;font-size:24px;line-height:1.1}#voixPanneau .po button[aria-selected=true]{border-color:var(--c1);background:var(--c2)}'+
'#voixPanneau .pi{margin:0;font:700 13px Inter,system-ui;color:#ffb3c4}#voixPanneau .pi:not(:empty){margin:8px 0 0}#voixPanneau .pr{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding-top:14px}'+
'#voixPanneau .pa{position:relative}#voixPanneau .pa label{display:block;margin-bottom:6px;font:800 14px Inter,system-ui}#voixPanneau .pa textarea{display:block;width:100%;box-sizing:border-box;padding:12px 12px 24px;border:1px solid #ffffff3d;border-radius:14px;background:#07040d;color:#fff;font:500 16px/1.4 Inter,system-ui;resize:none}#voixPanneau .pa textarea::placeholder{color:#a79fba}#voixPanneau .pa textarea:focus{outline:2px solid var(--c1);outline-offset:0}#voixPanneau .pa>small{display:block;margin:-22px 12px 0 0;position:relative;height:22px;text-align:right;font:600 12px Inter,system-ui;color:#c9c2d8;pointer-events:none}'+
'#voixPanneau .ph2{display:flex;gap:8px;margin:10px 0 0;padding:0 0 4px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}#voixPanneau .ph2::-webkit-scrollbar{display:none}#voixPanneau .ph2 button{flex:none;max-width:230px;min-height:48px;padding:6px 12px;border:1px solid #ffffff2e;border-radius:12px;background:#ffffff0d;color:#fff;font:600 13px/1.3 Inter,system-ui;text-align:left}'+
'#voixPanneau .pgo{width:100%;min-height:52px;margin-top:10px;border:0;border-radius:14px;background:var(--c1);color:#140a20;font:900 16px Inter,system-ui}#voixPanneau .pgo:disabled{opacity:.45}#voixPanneau .pw{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}#voixPanneau .pw[hidden]{display:none}#voixPanneau .pw>*{display:flex;align-items:center;justify-content:center;min-height:46px;border:1px solid #ffffff2e;border-radius:12px;background:none;color:#fff;font:700 14px Inter,system-ui;text-decoration:none}'+
'#voixPanneau .pg{margin:22px 0 10px;font:400 24px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:1px}'+
'#voixPanneau .pt{margin:0 0 8px;border:1px solid #ffffff24;border-radius:14px;background:#ffffff0a}#voixPanneau .pt summary{display:flex;align-items:center;gap:10px;min-height:54px;padding:0 14px;cursor:pointer;list-style:none;-webkit-tap-highlight-color:transparent}#voixPanneau .pt summary::-webkit-details-marker{display:none}#voixPanneau .pt summary i{font-style:normal;font-size:20px}#voixPanneau .pt summary b{flex:1;min-width:0;font:800 15px/1.25 Inter,system-ui}#voixPanneau .pt summary small{font:700 13px Inter,system-ui;color:#c9c2d8}'+
'#voixPanneau .pt summary::after{content:"";flex:none;width:9px;height:9px;margin:-5px 3px 0 4px;border:solid var(--c1);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .2s}#voixPanneau .pt[open] summary::after{margin-top:5px;transform:rotate(225deg)}#voixPanneau .pt[open]{border-color:var(--c1)}'+
'#voixPanneau .pd{padding:0 8px 2px}#voixPanneau .pq{margin-top:22px}#voixPanneau .pc{display:flex;flex-wrap:wrap;gap:8px;padding:0 12px 14px}#voixPanneau .pc button{min-height:44px;padding:0 12px;border-radius:12px;border:1px solid #ffffff2e;background:#ffffff0d;color:#fff;font:700 13px Inter,system-ui}#voixPanneau .pc button[aria-pressed=true]{background:#fff;color:#140a20}'+
'#voixPanneau .pp{display:flex;gap:12px;width:100%;margin:0 0 8px;padding:12px;border:1px solid #ffffff1c;border-radius:12px;background:#07040d66;color:#fff;text-align:left;font:500 14px/1.45 Inter,system-ui}#voixPanneau .pp i{flex:none;width:32px;height:32px;border-radius:50%;background:var(--c1);color:#140a20;font:900 13px/32px Inter,system-ui;text-align:center}#voixPanneau .pp.on{border-color:var(--c1);background:var(--c2)}'+
'.voix3d #voixBulle{top:calc(178px + env(safe-area-inset-top));bottom:auto;left:12px;right:auto;width:min(290px,64vw);margin:0;padding:6px 0 6px 10px;gap:8px;transform:translateX(-120%)}.voix3d #voixBulle.on{transform:none}.voix3d #voixBulle i{font-size:22px}.voix3d #voixBulle span{font-size:12px;-webkit-line-clamp:6}'+
'@media (orientation:landscape){.voix3d #voixBulle{top:calc(46px + env(safe-area-inset-top));left:0;right:0;margin:0 auto;width:min(340px,42vw);transform:translateY(-300%)}}'+
'@media (prefers-reduced-motion:reduce){#voixBulle,#voixPanneau .pt summary::after{transition:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* Attendre que les trois modules soient chargés : sinon la carte se dessine sans ses boutons (réseau lent). */
function demarrer(){if(JEU3D)return demarrer3D();[0,500,1500,3500].forEach(function(t){setTimeout(brancher,t)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',demarrer);else demarrer();
})();
