/* V84 : moteur commun des voix. V114 : la troupe au complet, sept voix (El Patrón, El Técnico, El Débilo, El Policía, Señor Roger, La Fumadora, El Toro).
   Même logique que le module El Patrón : /api/fish-tts côté serveur, aucune clé ici, phrases gardées en cache sur le téléphone.
   Une seule file pour toutes les voix ; le verrou « un seul son à la fois » de script1 (lastAud) reste maître. */
(function(){
'use strict';
if(window.EVG_VOIX)return;
/* V149 : dans une discussion, ['*', texte] est un silence de cinéma : on lit ce qui se passe, personne ne parle.
   Le Narrateur est une voix off : il parle dans les scènes, mais n'a ni visage, ni bouton, ni réplique au hasard. */
var SCENE={id:'*',nom:'',icone:'🎬',c1:'#d8d0e6',c2:'#100a1a',repliques:[]};
function qui(v){return v==='*'?SCENE:mods[v]}
var TTS='/api/fish-tts',KEY='evg_voix_choix',SECRET=Date.parse('2027-02-26T10:00:00+01:00');
var GAP=75000,GAP_RESULTAT=30000,GAP_JEU=20000,ATTENTE=15000,MAXFILE=3;
var mods={},ordre=['patron','tecnico','debilo','policia','roger','fumadora','toro'],file=[],encours=null,dernier=0,derniereVoix='',dlg=null,bulle=null,affiche=null,onglet='patron';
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
var ailleurs=null; /* voix lancée par la page 3D elle-même */
function occupe(){var r=g('radio');return Date.now()<passant||!!(ailleurs&&!ailleurs.paused&&!ailleurs.ended)||!!(window.speechSynthesis&&speechSynthesis.speaking)||!!(r&&r.busy)||!!(window.__patA&&!window.__patA.paused&&!window.__patA.ended)}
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
function deverrouiller(){contexte();if(pret||encours)return;pret=true;try{au.src=silence();au.load()}catch(e){}}
['touchend','click'].forEach(function(n){document.addEventListener(n,deverrouiller,{capture:true,passive:true})});

function erreur(s,m){
  if(s==='reseau')return 'Pas de réseau : '+m.nom+' reste muet.';
  if(s===500)return 'Voix pas encore configurée (clé serveur manquante).';
  if(s===401||s===403)return 'La clé Fish Audio du serveur est refusée.';
  if(s===402)return 'Le crédit Fish Audio est épuisé.';
  if(s===429)return 'Trop de demandes d\'un coup. Réessaie dans une minute.';
  return m.nom+' ne répond pas. Réessaie.';
}
/* Récupère la voix : cache du téléphone d'abord, serveur ensuite. Une même phrase n'est jamais demandée deux fois en même temps. */
var vols={},secours={},surTel={},reseau=window.fetch;
/* Prises gardées dans le site : la voix d'El Policía mâche parfois « Qué miras, bobo ? », celle-ci a été contrôlée. */
var PRISES={"policia\nQué miras, bobo ? Tu regardes quoi, idiot ? Anda p’allá, passe ton chemin.":'/assets/voix/policia-que-miras-bobo-v114.mp3'};
/* Clés de la bible des personnages → clés d'ici. */
var CLES={el_patron:'patron',el_tecnico:'tecnico',el_debilo:'debilo',el_policia:'policia',senor_roger:'roger',la_fumadora:'fumadora',el_toro:'toro'};
/* El Toro a changé de voix le 23/12 : nouvelle boîte, l'ancien son est effacé des téléphones. */
function boiteCache(id){return 'evg-'+id+(id==='patron'?'-v1':id==='toro'?'-voix-v2':'-voix-v1')}
try{caches.delete('evg-toro-voix-v1')}catch(e){}
function marquer(id,t){(surTel[id]=surTel[id]||{})[t]=1}
function obtenir(m,text){
  var n=m.id+'\n'+text;
  if(!vols[n]){vols[n]=chercher(m,text);var f=function(){delete vols[n]};vols[n].then(f,f)}
  return vols[n];
}
async function chercher(m,text){
  var cache=null,res=null,n=m.id+'\n'+text,k=new Request('/__voix/'+m.id+'/'+encodeURIComponent(text));
  try{cache=await caches.open(boiteCache(m.id));res=await cache.match(k);if(!res&&m.id==='patron')res=await cache.match('/__patron-cache/'+encodeURIComponent(text))}catch(e){}
  if(res){marquer(m.id,text);return res.blob()}
  if(secours[n])return secours[n];
  var prise=PRISES[n]||m.id==='policia'&&/^\W*qu[eé] miras,? bobo\W+tu regardes quoi, idiot\W+anda p.all[aá]\W+passe ton chemin\W*$/i.test(text)&&'/assets/voix/policia-que-miras-bobo-v114.mp3';
  if(prise)try{var pr=await reseau.call(window,prise);if(pr.ok&&/audio/.test(pr.headers.get('content-type')||'')){var pb=await pr.blob();secours[n]=pb;if(cache)cache.put(k,new Response(pb,{headers:{'Content-Type':'audio/mpeg'}})).then(function(){marquer(m.id,text)},function(){});return pb}}catch(e){}
  if(!navigator.onLine)throw 'reseau';
  var ctl=new AbortController(),to=setTimeout(function(){ctl.abort()},45000);
  try{
    var r;
    try{r=await reseau.call(window,TTS,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:text,voice:m.id}),signal:ctl.signal})}
    catch(e){throw 'reseau'}
    if(!r.ok)throw r.status;
    var b=await r.blob();if(!b.size)throw 0;
    b=new Blob([b],{type:'audio/mpeg'});
    var garde=false;if(cache)try{await cache.put(k,new Response(b,{headers:{'Content-Type':'audio/mpeg'}}));garde=true;marquer(m.id,text)}catch(e){}
    if(!garde)secours[n]=b; /* navigation privée ou mémoire pleine : gardée le temps de la visite */
    return b;
  }finally{clearTimeout(to)}
}
/* Les autres écrans (El Patrón d'origine, gages, passants…) profitent du même cache avant tout appel. */
window.fetch=function(u,o){
  if(o&&typeof o.body==='string'&&String(u&&u.url||u).split('?')[0].slice(-TTS.length)===TTS)try{
    var q=JSON.parse(o.body),t=String(q.text||'').trim().slice(0,600),id=CLES[q.voice]||(ordre.indexOf(q.voice)>=0||q.voice==='narrateur'?q.voice:'patron');
    if(JEU3D&&t)passant=Date.now()+8000;
    if(t)return obtenir({id:id},t).then(function(b){return robotiser(id,t,b)}).then(function(b){return new Response(b,{status:200,headers:{'Content-Type':b.type||'audio/mpeg'}})},function(e){if(typeof e==='number'&&e>=400)return new Response('',{status:e});throw new TypeError('Voix indisponible')});
  }catch(e){}
  return reseau.apply(window,arguments);
};
/* Liste de ce qui est déjà sur le téléphone, pour choisir sans réseau. */
ordre.concat('narrateur').forEach(function(id){try{caches.open(boiteCache(id)).then(function(c){return c.keys()}).then(function(L){L.forEach(function(r){try{marquer(id,decodeURIComponent(new URL(r.url).pathname.split('/').pop()))}catch(e){}})}).catch(function(){})}catch(e){}});
function jouables(id,L){return navigator.onLine?L:L.filter(function(r){return surTel[id]&&surTel[id][r.t]})}

/* ---- Sons de fond : baissés pendant qu'une voix parle, puis remontés en douceur ---- */
var FOND=.35,relier=window.AudioNode&&AudioNode.prototype.connect,fonds=[],medias=[],baisse=false,remontee=0,glisse=0;
/* Tout ce qu'une page envoie vers les haut-parleurs passe par un volume général, à 1 quand personne ne parle. */
if(relier)AudioNode.prototype.connect=function(dest){
  var c=this.context;
  if(dest&&c&&dest===c.destination&&!c.startRendering&&this!==c.__fond){
    if(!c.__fond){c.__fond=c.createGain();c.__fond.gain.value=baisse?FOND:1;relier.call(c.__fond,dest);fonds.push(c)}
    var a=[].slice.call(arguments);a[0]=c.__fond;relier.apply(this,a);return dest;
  }
  return relier.apply(this,arguments);
};
function regler(cible){
  fonds.forEach(function(c){try{var p=c.__fond.gain,t=c.currentTime;p.cancelScheduledValues(t);p.setTargetAtTime(cible,t,cible<1?.06:.35)}catch(e){}});
  clearInterval(glisse);var n=0,pas=cible<1?5:20;
  medias=medias.filter(function(m){return !m.el.paused&&!m.el.ended||m.mis!=null});
  medias.forEach(function(m){if(m.mis==null){m.base=m.el.volume;m.mis=m.base}m.de=m.mis});
  if(medias.length)glisse=setInterval(function(){
    n++;medias.forEach(function(m){m.mis=m.de+(m.base*cible-m.de)*n/pas;m.el.volume=Math.max(0,Math.min(1,m.mis))});
    if(n>=pas){clearInterval(glisse);if(cible===1)medias.forEach(function(m){m.mis=null})}
  },40);
  /* Radio YouTube de Vice Zaragoza. Les iPhone n'autorisent pas ce réglage. */
  document.querySelectorAll('iframe[src*="enablejsapi=1"]').forEach(function(f){try{f.contentWindow.postMessage(JSON.stringify({event:'command',func:'setVolume',args:[Math.round(cible*100)]}),'https://www.youtube-nocookie.com')}catch(e){}});
}
function baisser(){clearTimeout(remontee);if(baisse)return;baisse=true;regler(FOND)}
/* Une seconde voix peut suivre : on attend un peu avant de remonter, sinon le volume ferait du yoyo. */
function remonter(){clearTimeout(remontee);remontee=setTimeout(function(){if(encours&&encours.joue)return;baisse=false;regler(1)},file.length?2200:150)}

/* ---- Petits signaux radio avant chaque voix (générés ici, aucun fichier) ---- */
var jc=null;
function contexte(){try{if(!jc)jc=new (window.AudioContext||window.webkitAudioContext)();if(jc.state!=='running')jc.resume()}catch(e){}return jc}
/* Renvoie la durée du signal en ms, 0 si le téléphone n'autorise pas encore le son. */
function signal(id){return bruit(SIGNAUX[id]||'')}
var SIGNAUX={patron:'micro',tecnico:'talkie',debilo:'scratch',policia:'slurp',roger:'tasse',fumadora:'talons',toro:'poc:3'};
/* nom ou nom:nombre. Sert aussi dans les discussions, avant une phrase (troisième valeur). */
function bruit(nom){
  var c=contexte();if(!nom||!c||c.state!=='running'||!relier)return 0;
  var q=nom.split(':'),n=+q[1]||1,t=c.currentTime+.02,sortie=c.createGain();sortie.gain.value=.5;relier.call(sortie,c.destination);
  function env(v,a,d){var g=c.createGain();g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(v,a+Math.min(.008,d/3));g.gain.exponentialRampToValueAtTime(.0001,a+d);g.connect(sortie);return g}
  function bip(type,f1,f2,a,d,v){var o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f1,a);o.frequency.exponentialRampToValueAtTime(f2,a+d);o.connect(env(v,a,d));o.start(a);o.stop(a+d+.02)}
  function souffle(type,f1,f2,a,d,v,q){var n=Math.ceil(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0),s=c.createBufferSource(),f=c.createBiquadFilter();for(var i=0;i<n;i++)x[i]=Math.random()*2-1;s.buffer=b;f.type=type;f.Q.value=q||1;f.frequency.setValueAtTime(f1,a);f.frequency.exponentialRampToValueAtTime(f2,a+d);s.connect(f);f.connect(env(v,a,d));s.start(a)}
  var B={
    micro:function(){bip('sine',130,55,t,.14,.8);souffle('lowpass',900,300,t,.08,.5);bip('sine',95,50,t+.2,.1,.45);souffle('bandpass',1800,1200,t+.24,.12,.08);return 400}, /* micro posé sur la table */
    talkie:function(){souffle('bandpass',2200,2600,t,.32,.35,.8);bip('square',1250,1250,t+.05,.08,.16);bip('square',1650,1650,t+.17,.1,.16);return 360},
    scratch:function(){souffle('bandpass',500,3200,t,.11,.9,4);souffle('bandpass',3000,450,t+.12,.12,.9,4);bip('square',520,1300,t+.27,.09,.18);return 400},
    slurp:function(){souffle('bandpass',500,2600,t,.42,.8,7);souffle('bandpass',2400,3400,t+.4,.16,.6,9);bip('sine',420,900,t+.54,.05,.2);return 750}, /* aspiration de maté */
    tasse:function(){bip('sine',2640,2620,t,.5,.3);bip('sine',4180,4150,t+.01,.3,.14);bip('sine',3130,3110,t+.16,.45,.2);return 480}, /* porcelaine */
    talons:function(){[0,.34].forEach(function(d){souffle('highpass',2600,1500,t+d,.035,.9);bip('triangle',900,240,t+d,.05,.5)});[220,277,330].forEach(function(f,i){bip('triangle',f,f*.997,t+.62+i*.05,.5,.28)});return 1000}, /* deux talons, une guitare */
    poc:function(){for(var i=0;i<n;i++){bip('sine',330,150,t+i*.3,.09,.9);souffle('lowpass',1500,500,t+i*.3,.03,.5)}return n*300+60}, /* rebonds de balle */
    clic:function(){souffle('highpass',3000,2500,t,.02,.8);souffle('highpass',2200,1800,t+.09,.025,.6);return 260},
    choc:function(){bip('sine',160,48,t,.22,.95);souffle('lowpass',1400,200,t,.14,.8);bip('square',610,560,t+.02,.12,.08);return 420},
    splash:function(){souffle('bandpass',900,3800,t,.16,.9,.7);souffle('lowpass',3400,400,t+.12,.5,.8);bip('sine',2900,2850,t+.72,.16,.2);return 1000}, /* sangria, puis un glaçon */
    klaxon:function(){[0,.24].forEach(function(d){bip('sawtooth',415,415,t+d,.16,.3);bip('sawtooth',523,523,t+d,.16,.3)});return 560},
    sifflet:function(){for(var i=0;i<9;i++)bip('square',2350+(i%2)*170,2350+(i%2)*170,t+i*.045,.05,.2);return 540},
    vibre:function(){[0,.32].forEach(function(d){for(var i=0;i<6;i++)bip('square',150,150,t+d+i*.035,.03,.3)});return 700}
    ,goutte:function(){for(var i=0;i<n;i++){bip('sine',1500,620,t+i*.7,.07,.5);bip('sine',900,1700,t+i*.7+.07,.06,.25)}return n*700},
    clap:function(){for(var i=0;i<n;i++)souffle('bandpass',1500,1100,t+i*.42,.07,.9,1.2);return n*420+80}, /* Bernard */
    note:function(){bip('sine',980,1010,t,.7,.35);souffle('bandpass',2600,2500,t,.6,.1,3);return 800} /* une note sifflée, un peu fausse */
  }[q[0]];
  return B?B():0;
}

/* ---- Autotune facultatif d'El Débilo (Cyprien, 23/12) : éteint par défaut, choix gardé sur le téléphone ----
   La voix est transformée avant la lecture, sur le téléphone : le son d'origine reste dans le cache et les autres voix ne passent jamais ici.
   Au moindre souci, la voix normale est jouée. */
var ROBOT='evg_vocoder_debilo',robots={},ordreRobots=[];
function robotActif(){return lire(ROBOT)==='1'}
function robotiser(id,texte,blob){
  if(id!=='debilo'||!robotActif())return Promise.resolve(blob);
  if(!robots[texte]){
    robots[texte]=Promise.race([vocoder(blob),attendre(9000).then(function(){throw 0})]).catch(function(){delete robots[texte];return blob});
    ordreRobots.push(texte);if(ordreRobots.length>6)delete robots[ordreRobots.shift()];
  }
  return robots[texte];
}
/* Rend la main au téléphone toutes les 10 ms de calcul : un jeu 3D ne doit pas saccader. */
function souffler(){var t=performance.now();return function(){if(performance.now()-t<10)return null;return attendre(0).then(function(){t=performance.now()})}}
/* Hauteur de la voix toutes les 10 ms (méthode YIN), 0 quand il n'y a pas de note : consonnes, silences. */
async function hauteurs(x,HZ,pause){
  var D=4,R=HZ/D,n=Math.floor(x.length/D),y=new Float32Array(n),i,j,k,p;
  for(i=0;i<n;i++)y[i]=(x[i*D]+x[i*D+1]+x[i*D+2]+x[i*D+3])/4;
  var W=Math.round(R*.025),L1=Math.floor(R/420),L2=Math.ceil(R/75),pas=R/100,F=[],d=new Float32Array(L2+2);
  for(var a=0;a+W+L2+1<n;a+=pas){
    var o=Math.floor(a),e=0,somme=0,lag=0;for(i=0;i<W;i++)e+=y[o+i]*y[o+i];
    if(e/W>1e-5){
      d[0]=1;for(k=1;k<=L2+1;k++){var q=0;for(i=0;i<W;i++){j=y[o+i]-y[o+i+k];q+=j*j}somme+=q;d[k]=somme?q*k/somme:1}
      for(k=L1;k<=L2;k++)if(d[k]<.2){while(k<L2&&d[k+1]<d[k])k++;lag=k;break}
      if(lag){var u=d[lag-1],v=d[lag],w=d[lag+1],z=u-2*v+w;lag+=z>0?(u-w)/(2*z):0}
    }
    F.push(lag?R/lag:0);if(p=pause())await p;
  }
  /* Sauts d'octave et trous isolés gommés. */
  return F.map(function(f,i){var V=F.slice(Math.max(0,i-2),i+3).filter(Boolean).sort(function(a,b){return a-b});return V.length>=3?V[V.length>>1]:0});
}
/* La mélodie : une note par syllabe, tenue bien droite, qui saute net à la suivante. Une ritournelle en la mineur, reprise à chaque phrase.
   Les fins de phrase sont chantées plus longtemps, en prenant sur le silence d'après : la durée totale ne bouge presque pas. */
var RITOURNELLE=[0,3,5,3,0,3,7,5,3,5,3,0,-2,0,3,0],FINALES=[0,3,-2,0],DEPART=57;
function partition(x,HZ,F){
  var n=F.length,pas=HZ/100,E=new Float32Array(n),S=new Float32Array(n),N=new Float32Array(n),i,k,tenues=[];
  for(i=0;i<n;i++){var e=0,o=Math.round(i*pas);for(k=0;k<pas*2&&o+k<x.length;k++)e+=x[o+k]*x[o+k];E[i]=Math.sqrt(e)}
  for(i=0;i<n;i++){var q=0,c=0;for(k=-2;k<=2;k++)if(E[i+k]!==undefined){q+=E[i+k];c++}S[i]=q/c}
  var seuil=0;for(i=0;i<n;i++)seuil=Math.max(seuil,S[i]);seuil*=.035;
  /* Phrases : séparées par au moins 0,16 s sans note. */
  var P=[],a=-1,b=-1;for(i=0;i<n;i++)if(F[i]){if(a<0)a=i;else if(i-b>16){P.push([a,b]);a=i}b=i}if(a>=0)P.push([a,b]);
  P.forEach(function(p,num){
    /* Syllabes : creux de volume ou consonne entre deux voyelles, 0,11 s au moins. */
    var coupes=[p[0]],sommet=0;
    for(i=p[0]+1;i<=p[1];i++){
      sommet=Math.max(sommet,S[i]);var d=coupes[coupes.length-1];
      if(i-d<11||p[1]-i<8)continue;
      var suite=0;for(k=1;k<=9&&i+k<=p[1];k++)suite=Math.max(suite,S[i+k]);
      if(F[i]&&!F[i-1]||S[i]<=S[i-1]&&S[i]<S[i+1]&&S[i]<.72*sommet&&S[i]<.8*suite){coupes.push(i);sommet=0}
    }
    coupes.push(p[1]+1);
    for(k=0;k+1<coupes.length;k++){
      var fin=k+2===coupes.length,note=DEPART+(fin?FINALES[num%4]:RITOURNELLE[(k+num%2*8)%16]);
      for(i=coupes[k];i<coupes[k+1];i++)if(F[i])N[i]=440*Math.pow(2,(note-69)/12);
    }
    /* Seul le vrai silence est pris : les consonnes d'attaque de la phrase suivante restent entières. */
    var borne=num+1<P.length?P[num+1][0]:p[1]+60,c0=p[1]+1,d0,u=p[1]-2,v=u;
    while(c0<borne&&S[c0]>seuil)c0++;d0=c0;while(d0<borne&&!(S[d0]>seuil))d0++;
    while(v>coupes[coupes.length-2]&&F[v]&&u-v<14)v--;
    var libre=d0-c0-4,plus=Math.min(45,libre*.7);
    if(u-v>=5&&libre>=6)tenues.push({a:v/100,b:u/100,k:Math.min(6,(u-v+plus)/(u-v)),c:c0/100,d:(d0-3)/100});
  });
  return {N:N,tenues:tenues};
}
/* Repères de vibration de la voix, un par période. */
function reperes(x,HZ,F){
  var L=x.length,bas=new Float32Array(L),s=0,M=[],i;
  for(i=0;i<L;i++){s+=(x[i]-s)*.11;bas[i]=s}
  var haut=0,creux=0;for(i=0;i<L;i++){if(bas[i]>haut)haut=bas[i];if(-bas[i]>creux)creux=-bas[i]}
  var sens=haut>=creux?1:-1,t=0,avant=false;
  while(t<L){
    var f=F[Math.min(F.length-1,Math.max(0,Math.round(t/HZ*100-1.2)))],T=f?HZ/f:HZ*.006;
    if(f){var a=Math.round(t-(avant?.18:.5)*T),b=Math.round(t+(avant?.18:.5)*T),best=-1e9,q=t;for(i=Math.max(0,a);i<=b&&i<L;i++)if(bas[i]*sens>best){best=bas[i]*sens;q=i}t=q}
    if(!M.length||t>M[M.length-1].t)M.push({t:Math.round(t),T:T,v:!!f});
    avant=!!f;t=Math.max(t,M[M.length-1].t)+T;
  }
  return M;
}
/* Repose chaque vibration à la hauteur de la partition (PSOLA) : la mélodie change, le timbre et les mots restent. */
async function chanter(x,HZ,F,M,part,decale,pause){
  var L=x.length,fin=L+Math.round(HZ*.5),y=new Float32Array(fin),poids=new Float32Array(fin),k=0,t=M[0].t,s=t,i,p,z=0,Z=part.tenues,tenu=0;
  while(t<fin&&s<L){
    while(k+1<M.length&&Math.abs(M[k+1].t-s)<=Math.abs(M[k].t-s))k++;
    var g=M[k],r=Math.round(g.T),c=Math.round(t);
    for(i=-r;i<r;i++){var e=c+i,o=g.t+i;if(e>=0&&e<fin&&o>=0&&o<L){var h=.5+.5*Math.cos(Math.PI*i/r);y[e]+=x[o]*h;poids[e]+=h}}
    var sec=s/HZ,f=g.v&&part.N[Math.min(F.length-1,Math.max(0,Math.round(sec*100-1.2)))],vite=1;
    while(z<Z.length&&sec>Z[z].d){z++;tenu=0}
    var q=Z[z];
    if(q&&sec>=q.a&&sec<q.b){vite=1/q.k;tenu+=g.T/HZ;if(f&&tenu>.16)f*=1+.014*Math.sin(2*Math.PI*5.6*t/HZ)}
    else if(q&&sec>=q.c&&sec<q.d&&!g.v)vite=Math.max(1,(t-s)/HZ/Math.max(.02,q.d-sec)+1);
    var dt=f?HZ/(f*decale):g.T;t+=dt;s+=dt*vite;
    if(p=pause())await p;
  }
  for(i=0;i<fin;i++)if(poids[i]>1)y[i]/=poids[i];
  return y;
}
async function vocoder(blob){
  var OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,octets=await blob.arrayBuffer(),HZ=44100,pause=souffler();
  var son=await new Promise(function(ok,ko){var p=new OC(1,1,HZ).decodeAudioData(octets,ok,ko);if(p&&p.catch)p.catch(ko)});
  var z=son.getChannelData(0),F=await hauteurs(z,HZ,pause);
  if(!F.some(Boolean))throw 0;
  var part=partition(z,HZ,F),M=reperes(z,HZ,F),chant=await chanter(z,HZ,F,M,part,1,pause),choeur=await chanter(z,HZ,F,M,part,1.5,pause);
  /* Le studio : voix brillante et écrasée, un chœur à la quinte derrière, doublage léger. Ni écho ni salle : Cyprien veut la voix sèche (23/12). */
  var c=new OC(1,son.length+Math.round(HZ*.9),HZ),bas=c.createBiquadFilter(),nez=c.createBiquadFilter(),air=c.createBiquadFilter(),comp=c.createDynamicsCompressor(),bus=c.createGain();
  function piste(d,v){var b=c.createBuffer(1,d.length,HZ),q=c.createBufferSource(),g=c.createGain();b.getChannelData(0).set(d);q.buffer=b;g.gain.value=v;q.connect(g);g.connect(bas);return q}
  var s=piste(chant,1);piste(choeur,.05).start(0);
  bas.type='highpass';bas.frequency.value=140;nez.type='peaking';nez.frequency.value=1700;nez.Q.value=.9;nez.gain.value=3;air.type='highshelf';air.frequency.value=3400;air.gain.value=5;
  comp.threshold.value=-32;comp.ratio.value=9;comp.attack.value=.003;comp.release.value=.09;
  bas.connect(nez);nez.connect(air);air.connect(comp);comp.connect(bus);
  [[.014,.0018,.7,.12],[.023,.0022,.5,.08]].forEach(function(k){
    var d=c.createDelay(.1),lfo=c.createOscillator(),g=c.createGain(),v=c.createGain();
    d.delayTime.value=k[0];lfo.frequency.value=k[2];g.gain.value=k[1];v.gain.value=k[3];lfo.connect(g);g.connect(d.delayTime);comp.connect(d);d.connect(v);v.connect(bus);lfo.start(0)});
  relier.call(bus,c.destination);s.start(0);
  var fini=await new Promise(function(ok,ko){c.oncomplete=function(e){ok(e.renderedBuffer)};var p=c.startRendering();if(p&&p.then)p.then(ok,ko)});
  /* Même volume moyen que la voix d'origine, sans saturer. */
  var y=fini.getChannelData(0),e1=0,e2=0,j,L=y.length;
  for(j=0;j<z.length;j++){e1+=z[j]*z[j];e2+=y[j]*y[j]}
  if(!(e2>0))throw 0;
  var g=Math.sqrt(e1/e2),w=new DataView(new ArrayBuffer(44+L*2));
  function mot(o,t){for(var k=0;k<4;k++)w.setUint8(o+k,t.charCodeAt(k))}
  mot(0,'RIFF');w.setUint32(4,36+L*2,true);mot(8,'WAVE');mot(12,'fmt ');w.setUint32(16,16,true);w.setUint16(20,1,true);w.setUint16(22,1,true);w.setUint32(24,HZ,true);w.setUint32(28,HZ*2,true);w.setUint16(32,2,true);w.setUint16(34,16,true);mot(36,'data');w.setUint32(40,L*2,true);
  for(j=0;j<L;j++)w.setInt16(44+j*2,Math.tanh(y[j]*g)*32000,true);
  return new Blob([w.buffer],{type:'audio/wav'});
}

/* ---- Débit propre à chaque voix, sans changer la hauteur ---- */
var DEBIT={patron:.97,tecnico:1.07,debilo:1.12,policia:.96,roger:.98,fumadora:.96,toro:1,narrateur:1.04};
function debit(a,id){try{a.preservesPitch=a.webkitPreservesPitch=true;a.defaultPlaybackRate=a.playbackRate=DEBIT[id]||1}catch(e){}}

/* ---- File d'attente ---- */
/* Une voix qui parle n'est jamais coupée net : les sons automatiques passent dessous, un son choisi au doigt la fait s'effacer. */
var REPIT=1500,finVoix=0,minuterie=0,fondu=null,pauser=HTMLMediaElement.prototype.pause,lancer=HTMLMediaElement.prototype.play;
au.pause=function(){if(!encours||!encours.joue)pauser.call(au)};
HTMLMediaElement.prototype.play=function(){
  if(this!==au&&!this.muted&&!this.__voix){
    var e=this;if(!medias.some(function(m){return m.el===e}))medias.push({el:e,mis:null});
    if(!JEU3D&&e instanceof HTMLAudioElement&&encours&&encours.joue){file=[];couper()}
    if(JEU3D&&e instanceof HTMLAudioElement&&/^blob:/.test(e.src)){ailleurs=e;passant=0;if(encours||file.length){file=[];couper()}}
  }
  return lancer.apply(this,arguments);
};
function ajouter(m,r,manuel){
  if(manuel){file=[];couper()}
  else if(file.length>=MAXFILE)return;
  file.push({m:m,r:r,manuel:!!manuel,t:Date.now()});
  if(!manuel)obtenir(m,r.t).catch(function(){}); /* prête pendant que la précédente parle */
  suivant();
}
/* Débat ou conversation : chaque voix ne répond que si la précédente a parlé. d = répliques, r.v = la voix. */
function debattre(d,manuel){
  if(manuel){file=[];couper()}
  var lien={ok:false},t=Date.now();
  d.forEach(function(r,i){file.push({m:qui(r.v),r:r,manuel:!!manuel,t:t,lien:lien,suite:i>0})});
  preparerFile(2);suivant();
}
/* Prépare les prochaines répliques de la file, sans dépasser ce que Fish accepte en même temps. */
function preparerFile(n){file.filter(function(x){return !x.r.scene}).slice(0,n).forEach(function(x){obtenir(x.m,x.r.t).catch(function(){})})}
function fini(x){
  if(encours!==x)return;encours=null;
  if(x.url){var u=x.url;setTimeout(function(){URL.revokeObjectURL(u)},1000)}
  if(x.joue){finVoix=Date.now();remonter()}
  cacherBulle(x);maj();planifier(60);
}
function planifier(ms){clearTimeout(minuterie);minuterie=setTimeout(suivant,ms)}
/* Une voix automatique encore en préparation est invisible : un toucher ne doit pas la « couper ». */
function entendu(){return !!encours&&(encours.manuel||encours.joue)}
/* Fondu court plutôt qu'une coupure nette. */
function couper(){
  var x=encours;if(!x)return;x.stop=true;
  if(x.joue&&!document.hidden){
    var n=0;fondu=new Promise(function(ok){var h=setInterval(function(){n++;au.volume=Math.max(0,1-n/6);if(n>=6){clearInterval(h);pauser.call(au);au.volume=1;fondu=null;ok()}},35)});
  }else pauser.call(au);
  fini(x);
}
function attendre(ms){return new Promise(function(r){setTimeout(r,ms)})}
async function suivant(){
  if(encours||!file.length)return;
  /* Un silence entre deux répliques : 1 s dans un débat, 1,5 s sinon. */
  var libre=finVoix+(file[0].suite?(file[0].r.conv?350:1000):file[0].manuel?0:REPIT)-Date.now();
  if(libre>0)return planifier(libre);
  var x=encours=file.shift();maj();
  if(x.r.scene)return jouerSilence(x);
  if(x.lien){if(x.suite&&!x.lien.ok&&!(x.r.conv&&(x.lien.rate=(x.lien.rate||0)+1)<3))return fini(x); /* conversation : une phrase ratée ne coupe pas tout */x.lien.ok=false;preparerFile(x.r.conv?3:2)}
  if(x.manuel)montrer(x,'charge');
  try{
    var blob;
    try{blob=await obtenir(x.m,x.r.t)}
    catch(e){
      /* Réseau coupé : une réplique déjà sur le téléphone, sur le même moment, prend la place. */
      var s=e==='reseau'&&!x.manuel&&!x.lien&&x.ev&&piocher(x.m,x.ev);if(!s||s===x.r)throw e;
      x.r=s;blob=await obtenir(x.m,s.t);
    }
    if(x.stop)return;
    blob=await robotiser(x.m.id,x.r.t,blob);if(x.stop)return;
    if(!x.manuel){
      /* On laisse finir Mission Passed, les répliques et les sons en cours. */
      var fin=Date.now()+ATTENTE,attendu=false;
      while(occupe()&&Date.now()<fin&&!x.stop){attendu=true;await attendre(250)}
      if(attendu&&!x.stop)await attendre(700);
      if(x.stop)return;
      if(occupe()||ecranPris()||muet()||choix()==='off')return fini(x);
      if(!x.suite&&Date.now()-x.t>(x.r.jeu?20000:45000))return fini(x); /* trop tard pour commenter, mais la phrase est en cache */
    }
    if(fondu)await fondu;if(x.stop)return;
    x.url=URL.createObjectURL(blob);
    if(x.r.libre&&!x.r.url)x.r.url=URL.createObjectURL(blob); /* gardé pour « Télécharger » */
    if(x.manuel)try{window.stopAllBoardSounds&&window.stopAllBoardSounds()}catch(e){}
    baisser();
    var d=x.r.conv?bruit(x.r.b):signal(x.m.id);if(d)await attendre(d);
    if(x.stop)return remonter();
    au.src=x.url;debit(au,x.m.id);
    au.onended=function(){fini(x)};
    au.onerror=function(){fini(x)};
    au.onpause=function(){if(!au.ended&&encours===x&&x.joue)fini(x)};
    x.muet=muet();montrer(x,'joue');
    try{await lancerVoix(x)}
    catch(e){remonter();if(x.stop||encours!==x)return;montrer(x,'toucher');setTimeout(function(){if(!x.joue)fini(x)},12000)}
    maj();
  }catch(e){
    if(x.stop)return;
    if(x.manuel){toast(erreur(e,x.m));info(erreur(e,x.m))}
    fini(x);
  }
}
/* Un silence : le texte s'affiche, un bruitage peut l'accompagner, puis la scène reprend. */
async function jouerSilence(x){
  if(x.suite&&!x.lien.ok&&(x.lien.rate||0)>=2)return fini(x); /* les voix ne répondent plus : pas de pantomime */
  if(!x.manuel&&(occupe()||ecranPris()||muet()||choix()==='off'))return fini(x);
  if(!x.suite)x.lien.ok=true;
  preparerFile(3);montrer(x,'scene');maj();
  var d=bruit(x.r.b);
  await attendre(Math.max(d,x.r.ms));
  if(!x.stop)fini(x);
}
async function lancerVoix(x){await au.play();if(x.stop)return;x.joue=true;if(x.lien)x.lien.ok=true;baisser();noter(x);suivre(x,au)}
document.addEventListener('visibilitychange',function(){if(document.hidden){file=[];couper()}});

/* ---- Mémoire des répliques : les 15 dernières de chaque voix, gardées d'une visite à l'autre ---- */
var MEMOIRE='evg_voix_lues',GARDE=15;
function empreinte(t){for(var h=5381,i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)}
function lues(){try{var o=JSON.parse(lire(MEMOIRE)||'{}');return o&&typeof o==='object'?o:{}}catch(e){return {}}}
function noter(x){
  if(!x.r.libre){var o=lues(),h=empreinte(x.r.t),L=(Array.isArray(o[x.m.id])?o[x.m.id]:[]).filter(function(y){return y!==h});L.push(h);o[x.m.id]=L.slice(-GARDE);ecrire(MEMOIRE,JSON.stringify(o))}
  derniereVoix=x.m.id;if(x.manuel&&x.m.id==='patron'&&window.vzExploit)try{vzExploit('patron')}catch(e){}
}
/* Une réplique pas entendue récemment. Quand tout le stock du moment est passé, on repart de zéro, sauf la toute dernière. */
function fraiche(id,L){
  if(!L.length)return null;
  var o=lues(),R=Array.isArray(o[id])?o[id]:[],N=L.filter(function(r){return R.indexOf(empreinte(r.t))<0});
  if(N.length)return hasard(N);
  var dit=L.map(function(r){return empreinte(r.t)}),der=R[R.length-1];
  o[id]=R.filter(function(h){return h===der||dit.indexOf(h)<0});ecrire(MEMOIRE,JSON.stringify(o));
  N=L.filter(function(r){return empreinte(r.t)!==der});
  return hasard(N.length?N:L);
}

/* ---- Choix de la réplique ---- */
/* Les tags publics (depart, defi, victoire, defaite, apero, soiree, reveil, bilan) et les noms d'origine désignent les mêmes moments. */
var TAGS={victoire:'reussite',defaite:'echec',soiree:'sortie',reveil:'lendemain',bilan:'fin'},NOMS={reussite:'victoire',gagne:'victoire',echec:'defaite',perd:'defaite',sortie:'soiree',lendemain:'reveil',fin:'bilan',accueil:'depart'};
function etiqueter(m){m.repliques.forEach(function(r){if(!r.tags)r.tags=r.e.split(' ').map(function(e){return NOMS[e]||e})})}
function moment(ev){
  ev=TAGS[ev]||ev;
  if(ev!=='accueil')return ev;
  var t=now(),p=new Date(t.toLocaleString('en-US',{timeZone:'Europe/Paris'})),j=t.toLocaleDateString('sv-SE',{timeZone:'Europe/Paris'}),h=p.getHours();
  if(j==='2027-02-28'&&h>=12)return 'fin';
  if((j==='2027-02-27'||j==='2027-02-28')&&h>=6&&h<13)return 'lendemain';
  if(j==='2027-02-26'&&h>=10&&h<15)return 'depart';
  if((j==='2027-02-26'||j==='2027-02-27')&&h>=19)return 'sortie';
  return ev;
}
function piocher(m,ev){
  function du(e){return jouables(m.id,visibles(m).filter(function(r){return e==='depart'?r.secret:(!r.secret&&(' '+r.e+' ').indexOf(' '+e+' ')>=0)}))}
  var L=du(ev);if(!L.length&&ev==='depart')L=du('accueil');
  return fraiche(m.id,L);
}
/* Voix qui ont quelque chose à dire sur ce moment ; on évite deux fois la même de suite. */
function choisir(ev){
  var c=choix(),L=ordre.filter(function(i){return mods[i]&&(c==='tous'||c===i)}).map(function(i){return {m:mods[i],r:piocher(mods[i],ev),ev:ev}}).filter(function(x){return x.r});
  var autre=L.filter(function(x){return x.m.id!==derniereVoix});
  return hasard(autre.length?autre:L);
}
var RESULTAT=/^(reussite|echec|[fz]:(gagne|perd|ko|epave|temps|arrete|mariage))$/;
var DEJA_DIT={z:/^z:(police|gagne|ko)$/,f:/^f:(depart|gagne|epave|temps|police)$/};
function possible(ev){
  if(JEU3D&&(JEU3D==='z'?window.__vzSay:window.__fugaSay)&&DEJA_DIT[JEU3D].test(ev))return false;
  if(choix()==='off'||muet()||ecranPris())return false;
  /* Deux événements coup sur coup : un résultat attend son tour, le reste laisse parler. */
  if(encours||file.length)return RESULTAT.test(ev)&&!file.length&&!(encours&&encours.ev===ev);
  return Date.now()-dernier>=(/^[jfz]:/.test(ev)?GAP_JEU:/^(reussite|echec)$/.test(ev)?GAP_RESULTAT:GAP);
}
/* Débats : surtout sur les victoires et les défaites, jamais deux en moins de 3 minutes. */
var debats={},dernierDebat=0,DEBAT_POUR={reussite:'reussite','z:gagne':'reussite','f:gagne':'reussite',echec:'echec','z:perd':'echec','z:ko':'echec','f:epave':'echec','f:temps':'echec',defi:'defi',apero:'apero'};
function debat(ev,force){
  var L=debats[DEBAT_POUR[TAGS[ev]||ev]]||[];
  if(!L.length||!mods.tecnico||!mods.patron)return null;
  if(!force&&(choix()!=='tous'||Date.now()-dernierDebat<180000||Math.random()>(/^(defi|apero)$/.test(ev)?.15:.35)))return null;
  L=L.filter(function(d){return d.every(function(r){return jouables(r.v,[r]).length})});
  /* La mémoire suit chaque voix : on cherche un débat dont la première réplique n'est pas récente. */
  var o=lues(),N=L.filter(function(d){return (o[d[0].v]||[]).indexOf(empreinte(d[0].t))<0});
  return hasard(N.length?N:L)||null;
}
/* Conversations à trois : à la demande, sinon une fois toutes les 40 minutes au plus, jamais dans les jeux 3D. */
var conversations=[],CONV='evg_voix_conv';
function conversation(ev,force){
  var L=conversations.filter(function(c){return c.r.every(function(r){return r.scene||mods[r.v]&&jouables(r.v,[r]).length})&&(force||(' '+c.m+' ').indexOf(' '+ev+' ')>=0)});
  if(!L.length)return null;
  if(!force&&(JEU3D||choix()!=='tous'||Date.now()-(+lire(CONV)||0)<2400000||Math.random()>.25))return null;
  var vues=(lire(CONV+'_vues114')||'').split('|'),N=L.filter(function(c){return vues.indexOf(empreinte(c.titre))<0});
  if(!N.length){N=L;vues=vues.slice(-1);if(L.length>1)N=L.filter(function(c){return empreinte(c.titre)!==vues[0]})}
  if(force){var G=N.filter(function(c){return c.une});if(G.length)N=G.slice(0,1)} /* à la demande : d'abord les scènes pilotes de Cyprien, dans l'ordre */
  var c=hasard(N);ecrire(CONV,Date.now());ecrire(CONV+'_vues114',vues.concat(empreinte(c.titre)).slice(-40).join('|'));
  return c.r;
}
/* Un moment du jeu : p = probabilité qu'une voix le commente. Renvoie true si une voix s'en charge. */
function evenement(ev,p){
  ev=TAGS[ev]||ev;
  if(!possible(ev)||Math.random()>(p==null?1:p))return false;
  var d=!encours&&debat(ev);
  if(d){dernier=dernierDebat=Date.now();debattre(d,false);return true}
  var cv=!encours&&conversation(ev);
  if(cv){dernier=Date.now();debattre(cv,false);return true}
  var court=ev==='reussite'?'gagne':ev==='echec'?'perd':'';
  var x=court&&Math.random()<.65&&choisir(court)||choisir(moment(ev));if(!x)return false;
  dernier=Date.now();ajouter(x.m,x.r,false);var y=file[file.length-1]||encours;if(y&&y.r===x.r)y.ev=ev==='accueil'||court?x.ev:ev;return true;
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
/* Visages : t = tête ronde (bulle, boutons, onglets), p = portraits du menu, un décor différent à chaque ouverture. Sans image, l'emoji reste. */
var VISAGES={
  patron:{t:'pj-patron-tete-bd-v142',p:['pj-patron-bd-v142']},
  tecnico:{t:'pj-tecnico-tete-v127',p:['pj-tecnico-bd-v126']},
  debilo:{t:'pj-debilo-tete-v127',p:['pj-debilo-bd-v126']},
  policia:{t:'pj-policia-tete-bd-v139',p:['pj-policia-bd-v139']},
  roger:{t:'pj-roger-tete-bd-v142',p:['pj-roger-bd-v142']},
  fumadora:{t:'pj-fumadora-tete-bd-v142',p:['pj-fumadora-bd-v142']},
  toro:{t:'pj-toro-tete-bd-v144',p:['pj-toro-bd-v144']}
};
function visage(e,m){
  var v=VISAGES[m.id];e.className=v?'vis':'';e.textContent=v?'':m.icone;e.style.backgroundImage=v?'url(/assets/'+v.t+'.webp)':'';return e;
}
function portrait(m){var v=VISAGES[m.id];if(!v)return '';v.n=(v.n||0)+1;return 'url(/assets/'+v.p[(v.n-1)%v.p.length]+'.webp)'}
function couleurs(e,m){e.style.setProperty('--c1',m.c1);e.style.setProperty('--c2',m.c2)}
/* Coupe un texte en sous-titres courts, sans perdre un caractère. */
function morceaux(t){
  var P=t.match(/[^.!?…]+[.!?…]*\s*|[.!?…]+\s*/g)||[t],L=[],MAX=95;
  P.forEach(function(p){
    while(p.length>MAX){var c=p.lastIndexOf(', ',MAX);c=c>35?c+2:p.lastIndexOf(' ',MAX)+1;if(c<=0)c=MAX;L.push(p.slice(0,c));p=p.slice(c)}
    L.push(p)});
  for(var i=0;i<L.length-1;)if((L[i]+L[i+1]).trim().length<=MAX){L[i]+=L[i+1];L.splice(i+1,1)}else i++;
  return L;
}
function montrer(x,etat){
  if(!bulle){
    bulle=el('div');bulle.id='voixBulle';bulle.setAttribute('role','status');
    bulle.append(el('i'),el('div','tx'),el('button','x','■'));
    var h=el('b');h.append(el('u'),el('em'));h.lastChild.append(el('s'),el('s'),el('s'));h.lastChild.setAttribute('aria-hidden','true');
    bulle.querySelector('.tx').append(h,el('span'));
    bulle.lastChild.type='button';bulle.lastChild.setAttribute('aria-label','Couper la voix');
    /* ■ coupe la voix ; toucher la bulle la masque seulement. */
    bulle.addEventListener('click',function(e){
      var y=affiche;if(!y)return;
      if(e.target.closest('.x')){if(y.couper)y.couper();else{file=[];couper()}return}
      if(y===encours&&!y.joue&&y.url){lancerVoix(y).then(function(){montrer(y,'joue');maj()}).catch(function(){});return}
      y.masque=true;bulle.classList.remove('on');
    });
    document.body.appendChild(bulle);
  }
  affiche=x;
  couleurs(bulle,x.m);bulle.dataset.etat=etat;
  visage(bulle.querySelector('i'),x.m);bulle.querySelector('u').textContent=x.m.nom;
  x.bouts=etat==='joue'?morceaux(x.r.fr||x.r.t):null;bulle.dataset.vo=x.r.fr?1:'';
  soustitre(etat==='charge'?'S\'éclaircit la voix…':etat==='toucher'?'Touche ici pour l\'écouter':etat==='scene'?x.r.t:x.bouts[0]);
  if(!x.masque)bulle.classList.add('on');
  lecteur(x);
}
function soustitre(t){var s=bulle.querySelector('span');t=insec(t.trim());if(s.textContent!==t)s.textContent=t;if(dlg)dlg.querySelector('.pl span').textContent=t}
/* Lecteur en bas du menu : qui parle, ce qu'il dit, et ■. */
function lecteur(x){
  if(!dlg)return;var l=dlg.querySelector('.pl');
  if(x){l.hidden=false;l.dataset.scene=x.r.scene?1:'';couleurs(l,x.m);visage(l.querySelector('i'),x.m);l.querySelector('b').textContent=x.m.nom}
  else if(!encours&&!file.length)l.hidden=true;
}
/* Avance les sous-titres au rythme de l'audio et réagit au bouton Mute. */
function suivre(x,a){
  var h=setInterval(function(){
    if(affiche!==x||a.ended||(x===encours?false:a.paused)){clearInterval(h);return}
    if(!x.muet&&muet()){clearInterval(h);if(x.couper)x.couper();else{file=[];couper()}return}
    var d=isFinite(a.duration)&&a.duration>0?a.duration:x.r.t.length/14,p=Math.min(1,a.currentTime/d)*(x.r.fr||x.r.t).length,i=0,n=0;
    while(i<x.bouts.length-1&&p>=n+x.bouts[i].length){n+=x.bouts[i].length;i++}
    soustitre(x.bouts[i]);
  },120);
}
function cacherBulle(x){if(x&&affiche!==x)return;affiche=null;if(bulle)bulle.classList.remove('on');lecteur()}
/* Voix jouée ailleurs que dans la file (répliques courtes d'El Patrón, vidéo d'ouverture) : mêmes sous-titres, même débit, fond baissé. */
function accompagner(id,texte,a,stop){
  var m=mods[id];if(!m)return;a.__voix=1;debit(a,id);
  var x={m:m,r:{t:texte},muet:muet(),couper:stop||function(){a.pause()}};
  function fin(){a.removeEventListener('ended',fin);a.removeEventListener('pause',fin);cacherBulle(x);remonter()}
  a.addEventListener('playing',function(){a.addEventListener('ended',fin);a.addEventListener('pause',fin);baisser();montrer(x,'joue');suivre(x,a)},{once:true});
}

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
  var c=el('section');c.id='voixCarte';c.setAttribute('aria-label','Les sept voix');
  var h=el('div','vh');h.append(el('b',null,'Les 7 voix'));
  var tout=el('button','vt','Ouvrir le menu');tout.type='button';tout.onclick=function(){ouvrir()};h.append(tout);
  var gr=el('div','vg');
  ordre.forEach(function(id){var m=mods[id];if(!m)return;
    var b=el('button','vb');b.type='button';b.dataset.voix=id;couleurs(b,m);b.append(visage(el('i'),m),el('b',null,m.nom),el('small',null,'Écouter'));
    b.setAttribute('aria-label','Écouter '+m.nom);
    b.onclick=function(e){e.stopPropagation();if(entendu()&&encours.m===m){file=[];couper();return}auHasard(m)};gr.append(b)});
  var cv=el('button','vc','💬 Les faire discuter');cv.type='button';
  cv.onclick=function(e){e.stopPropagation();if(encours&&encours.lien&&encours.manuel||file.length&&file[0].lien&&file[0].manuel){file=[];couper();maj();return}window.EVG_VOIX.conversation()};
  c.append(h,gr,cv);
  carteEl=c;placer();
  /* Le QG se redessine quand les données du groupe arrivent : on remet la carte à sa place. */
  new MutationObserver(placer).observe(qg,{childList:true,subtree:true});
}
function auHasard(m){
  var L=visibles(m).filter(function(r){return !r.jeu&&!/^(lendemain|fin)$/.test(r.e)});
  var r=fraiche(m.id,jouables(m.id,L).length?jouables(m.id,L):L);if(r)ajouter(m,r,true);
}

/* ---- Menu des voix : texte libre + répliques rangées par thèmes dépliables ---- */
/* [clé, icône, nom, moments des modules, clés des répliques courtes d'origine d'El Patrón (PAT, v55)] */
var THEMES=[
  ['accueil','👋','Bienvenue','accueil','hola plan thomas crew'],
  ['defi','🎯','Défis','defi','jeux'],
  ['reussite','🏆','Victoire','reussite gagne','bravo rapide oui'],
  ['echec','💀','Défaite','echec perd','rate lent triche verdict non'],
  ['apero','🍻','Apéro','apero','bleu boit equipe food'],
  ['sortie','🌙','Soirée','sortie','nuit chaos'],
  ['pause','😴','Temps mort','pause','rire'],
  ['notif','📣','Ragots','notif','tel money'],
  ['federer','🎾','Roger et El Toro','federer','federer'],
  ['lendemain','☕','Lendemain','lendemain fin','matin'],
  ['j','🎮','Mini-jeux','j',''],
  ['z','🌆','Vice Zaragoza','z',''],
  ['f','🚗','La Fuga 3D','f','']
];
/* Phrases à toucher pour remplir le champ. Celles d'El Patrón viennent de son écran d'origine. */
var IDEES={
  tecnico:['IL LUI A LAISSÉ LA CARTE DE VISITE ! AVEC LE NUMÉRO DE SA MÈRE !','Le toucher de velours… LA CARESSE ! Je pleure, et on n’a pas commencé !','Sortez les pyjamas ! ET UN PETIT POUR THOMAS !','Carton rouge pour celui qui boit de l’eau !','C’EST QUOI TON POSTE, THOMAS ? ARRIÈRE-BOUTEILLE GAUCHE !','La VAR confirme : THOMAS EST HORS-JEU DEPUIS L’APÉRO !','Ambre regarde le match ! TOUT LE MONDE DEBOUT, ET CEUX QUI PEUVENT PAS, ASSIS !'],
  debilo:['Yo, yo ! J’m’appelle Débilo, j’ai mangé un… radio !','Yo ! Thomas il est petit, comme un… mercredi !','J’suis pas bourré, c’est le sol qui… carotte !','Yo, yo ! Bleu bite, bleu bite, j’ai cassé mes… pommes de terre !','Qui a vu ma claquette ? Yo ! Elle est partie avec ma… moustache !','C’est qui Sara ? Elle a des gosses, et moi j’ai une… brosse ! Oh ! Ça rime !','Ambre, si t’entends ça, c’est pas moi, c’est mon… pois chiche !'],
  policia:['Qué miras, bobo ? Tu regardes quoi, idiot ? Anda p’allá, passe ton chemin.','Bueno… Tranquilo. Los papeles, s’il te plaît.','¿Todo bien, Thomas? ¿Querés un mate?','Estás en dos plazas. Y sos uno solo. Bravo.','Dejá de llorar sobre mi placa, me la estás oxidando.'],
  roger:['Pardonnez-moi… Je voulais simplement prendre un café.','Vous êtes à l’heure, Thomas. Je suis troublé.','Volontiers. Un demi-verre. Le reste, en silence.','Un carré pour vous, un carré pour Ambre. Égalité.','Très joli geste. Un peu ambitieux, pour une olive.'],
  fumadora:['Tranquilo, cariño… Je ne mords pas. Pas tout de suite.','Tu rougis, Thomas… C’est la sangria, ou c’est moi ?','Ay… Qué calor… Quelqu’un a une fenêtre ? Ou une excuse ?','Bois de l’eau, pobrecito. Tu fumes, et c’est moi qui ai la cigarette.','Ambre a bon goût. Je sens que tu es encore chaud.'],
  toro:['Come on, whistle at me. I love it! Allez!','Your problem, Thomas, c’est le gluten. And you.','I respect you, beaucoup. From very far. From above.','See you at four thirty. I will be fresh. You will be en dessous of a table.','I am not arrogant. I am précis.']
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
  if(id&&mods[id]){onglet=id;vue='rep'}
  if(typeof window.dismissPanel==='function')try{window.dismissPanel()}catch(e){}
  if(!dlg){
    dlg=el('dialog');dlg.id='voixPanneau';dlg.setAttribute('aria-label','Les 7 voix');
    dlg.innerHTML='<div class="ph"><b>Les 7 voix</b><button type="button" class="px" aria-label="Fermer">✕</button></div><div class="po" role="tablist" aria-label="Qui parle"></div><div class="pn" role="tablist" aria-label="Rubriques"></div><p class="pi" aria-live="polite"></p><div class="pr"></div><div class="pl" hidden><i></i><div><b></b><span></span></div><button type="button" aria-label="Couper la voix">■</button></div>';
    dlg.querySelector('.px').onclick=function(){dlg.close()};
    dlg.addEventListener('click',function(e){e.stopPropagation();if(e.target===dlg)dlg.close()});
    dlg.addEventListener('close',function(){if(encours&&encours.manuel){file=[];couper()}});
    ordre.forEach(function(i){var b=el('button');b.append(el('span',null,mods[i].nom));b.type='button';b.dataset.o=i;b.setAttribute('role','tab');couleurs(b,mods[i]);b.onclick=function(){onglet=i;if(vue==='conv')vue='rep';info('');liste();maj()};dlg.querySelector('.po').append(b)});
    VUES.forEach(function(v){var b=el('button',null,v[1]);b.type='button';b.dataset.v=v[0];b.setAttribute('role','tab');b.onclick=function(){vue=v[0];info('');montrerVue();maj()};dlg.querySelector('.pn').append(b)});
    dlg.querySelector('.pl button').onclick=function(){if(affiche&&affiche.couper)affiche.couper();file=[];couper();maj();lecteur()};
    /* Réglage « qui commente », replié en bas du menu, commun à toutes les voix. */
    commente=el('details','pt pq');commente.append(resume('⚙️','Qui commente pendant le jeu ?',''),el('div','pc'));
    [['tous','🎲 Les sept']].concat(ordre.map(function(i){return [i,mods[i].icone+' '+mods[i].nom]}),[['off','🔇 Personne']]).forEach(function(c){
      var b=el('button',null,c[1]);b.type='button';b.dataset.c=c[0];b.onclick=function(){ecrire(KEY,c[0]);if(c[0]==='off'){file=[];couper()}maj()};commente.lastChild.append(b)});
    document.body.appendChild(dlg);
  }
  if(!dlg.open)dlg.querySelectorAll('.po button').forEach(function(b){b.style.backgroundImage='linear-gradient(#0000 45%,#0b0614e6),'+portrait(mods[b.dataset.o])});
  info('');liste();if(!dlg.open)dlg.showModal();if(!encours)lecteur();maj();
}
/* Trois rubriques. Changer de rubrique ne coupe pas la voix en cours. */
var VUES=[['conv','Discussions'],['rep','Répliques'],['dire','Faire parler']],vue='conv';
function montrerVue(){dlg.dataset.vue=vue;dlg.querySelectorAll('.pv').forEach(function(p){p.hidden=p.dataset.v!==vue});dlg.querySelector('.pr').scrollTop=0}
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
  dl.download=m.nom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ /g,'-')+'.mp3';
  idees(m).forEach(function(c){var b=el('button',null,insec(c));b.type='button';b.onclick=function(){t.value=c;compte()};ch.append(b)});
  row.append(re,dl);f.append(l,t,n,ch,go,row);compte();return f;
}
/* Une discussion = une carte : ▶ la lance. Le texte passe en sous-titres pendant l'écoute, pas dans la liste (choix de Cyprien). */
function echanges(box,cle,nom,D){
  if(!D.length)return;
  var s=el('section','ps');s.dataset.t=cle;s.append(el('p','pg',nom));
  D.forEach(function(x){
    var c=el('div','pcv'),b=el('button','pp'),tx=el('span'),f=el('span','pfa');
    b.type='button';b._l=x.r;
    var dit=x.r.filter(function(r){return !r.scene}),gens=[];dit.forEach(function(r){if(gens.indexOf(r.v)<0)gens.push(r.v)});
    gens.forEach(function(v){var i=visage(el('em'),mods[v]);couleurs(i,mods[v]);f.append(i)});
    f.append(el('small',null,dit.length+' répliques'+(x.r.length>dit.length?' · 🎬':'')));
    tx.append(el('strong','pti',x.titre||insec(dit[0].t)));if(x.titre)tx.append(el('span','pac','« '+insec(dit[0].fr||dit[0].t)+' »'));tx.append(f);b.append(el('i',null,'▶'),tx);
    b.onclick=function(){if(encours&&x.r.indexOf(encours.r)>=0||file.length&&x.r.indexOf(file[0].r)>=0){file=[];couper();maj();return}info('');debattre(x.r,true)};
    c.append(b);s.append(c)});
  box.append(s);
}
/* Interrupteur de l'autotune, dans les rubriques d'El Débilo seulement. */
function reglageRobot(){
  var b=el('button','pro'),t=el('span');b.type='button';b.setAttribute('role','switch');
  t.append(el('b',null,'🎤 Autotune'),el('small',null,'El Débilo chante au lieu de parler'));b.append(t,el('i'));
  b.setAttribute('aria-checked',String(robotActif()));
  b.onclick=function(){
    var on=!robotActif();ecrire(ROBOT,on?'1':'0');robots={};ordreRobots=[];
    var r=libres.debilo;if(r)r.url=null; /* « Télécharger » suit le nouveau réglage */
    dlg.querySelectorAll('.pro').forEach(function(x){x.setAttribute('aria-checked',String(robotActif()))});
    if(encours&&encours.m.id==='debilo'){file=[];couper()}
    info(robotActif()?'Autotune allumé.':'Autotune éteint.');maj();
  };
  return b;
}
function volet(box,v){var p=el('div','pv');p.dataset.v=v;box.append(p);return p}
function liste(){
  var m=mods[onglet],box=dlg.querySelector('.pr');box.textContent='';box.scrollTop=0;couleurs(box,m);
  var rep=volet(box,'rep'),conv=volet(box,'conv'),dit=volet(box,'dire'),has=el('button','pal'),dis=el('button','pdi','💬 Lancer une discussion');
  has.type=dis.type='button';has.append(el('b'),el('small',null,m.titre));
  has.onclick=function(){if(entendu()&&encours.m===m){file=[];couper();maj();return}info('');auHasard(m)};
  dis.onclick=function(){if(enDiscussion()){file=[];couper();maj();return}info('');window.EVG_VOIX.conversation()};
  rep.append(has);if(m.id==='debilo'){rep.append(reglageRobot());dit.append(reglageRobot())}conv.append(dis);dit.append(parleur(m));
  THEMES.forEach(function(t){
    var L=theme(m,t);if(!L.length)return;
    var d=el('details','pt'),k=m.id+t[0],c=el('div','pd');d.dataset.t=t[0];d.append(resume(t[1],t[2],String(L.length)),c);
    L.forEach(function(r){
      var b=el('button','pp');b.type='button';b._r=r;b.append(el('i',null,'▶'),el('span',null,insec(r.t)));
      b.onclick=function(){dire(m,r)};c.append(b)});
    d.open=!!ouverts[k];d.addEventListener('toggle',function(){ouverts[k]=d.open});rep.append(d)});
  echanges(conv,'conv','Toute la troupe',conversations.map(function(c){return {titre:c.titre,r:c.r}}));
  echanges(conv,'debat','Débats à deux voix',[].concat.apply([],Object.keys(debats).map(function(k){return debats[k]})).map(function(d){return {r:d}}));
  box.append(commente);montrerVue();
}
function enDiscussion(){return !!encours&&!!encours.lien&&encours.manuel||!!file.length&&!!file[0].lien&&file[0].manuel}
function maj(){
  var c=carteEl;
  if(c){var q=c.querySelector('.vc'),en=enDiscussion();q.classList.toggle('on',en);q.textContent=en?'■ Arrêter la conversation':'💬 Les faire discuter'}if(c)c.querySelectorAll('.vb').forEach(function(b){var on=!!encours&&encours.m.id===b.dataset.voix&&(encours.manuel||encours.joue);b.classList.toggle('on',on);b.querySelector('small').textContent=on?(encours.joue?'Couper':'Arrive…'):'Écouter'});
  if(!dlg)return;
  var ec=!!encours&&encours.m.id===onglet&&encours.manuel&&!encours.lien,h=dlg.querySelector('.pal'),di=dlg.querySelector('.pdi');
  if(h){h.classList.toggle('on',ec);h.querySelector('b').textContent=(ec?'■ Arrêter ':'▶ Écouter ')+mods[onglet].nom;di.classList.toggle('on',enDiscussion());di.textContent=enDiscussion()?'■ Arrêter la discussion':'💬 Lancer une discussion'}
  dlg.querySelectorAll('.pn button').forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.v===vue))});
  if(!encours&&!file.length)lecteur();
  dlg.querySelectorAll('.pc button').forEach(function(b){var on=b.dataset.c===choix();b.setAttribute('aria-pressed',String(on));if(on)commente.querySelector('summary small').textContent=b.textContent.replace(/^\S+ /,'')});
  dlg.querySelectorAll('.po button').forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.o===onglet))});
  dlg.querySelectorAll('.pp').forEach(function(b){var on=!!encours&&(b._l?b._l.indexOf(encours.r)>=0:encours.r===b._r);b.classList.toggle('on',on);b.firstChild.textContent=on?(encours.joue||encours.r.scene?'■':'…'):'▶'});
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
async function preparerDebat(){
  if(choix()!=='tous'||muet()||navigator.connection&&navigator.connection.saveData)return;
  var d=debat('reussite',true);if(d)try{await obtenir(mods[d[0].v],d[0].t);await obtenir(mods[d[1].v],d[1].t)}catch(e){}
}
function demarrer3D(){
  document.documentElement.classList.add('voix3d');
  setInterval(function(){if(document.hidden)return;try{JEU3D==='z'?lireVille():lireFuga()}catch(e){}},400);
  var w=setInterval(function(){if(pret){clearInterval(w);setTimeout(function(){preparer().then(preparerDebat)},4000)}},1000);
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
  else if(/récap|bilan/.test(t)&&now()>=new Date('2027-02-28T10:00:00+01:00')){ev='bilan';p=1}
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
  [7,9.6,'Debout, cabrón ! Ambre t’attend. Roger, non.']  /* 8 h, le costume */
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
  function jouer(url,texte){
    parle=true;a.src=url;if(texte)accompagner('patron',texte,a,stop);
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
    var x=introSons[k];i=x&&x.url?k+1:k;if(x&&x.url)jouer(x.url,INTRO[k][2]);else jouer(silence());
  });
  function tour(){
    if(mort)return;
    if(muet()||choix()==='off'||document.hidden){if(parle)a.pause();return}
    if(bloque||parle||v.ended)return;
    var t=v.currentTime;
    while(i<INTRO.length&&t>INTRO[i][1])i++;
    if(i>=INTRO.length||t<INTRO[i][0])return;
    var x=introSons[i];if(x&&x.url){i++;jouer(x.url,INTRO[i-1][2])}
  }
  var h=setInterval(tour,80);
  return {stop:stop,finir:function(f){if(mort||!parle)return f();fin=f;setTimeout(function(){if(fin===f){fin=null;f()}},3000)}};
}
/* Dès l'ouverture, pendant l'affiche : la voix se prépare, puis reste sur le téléphone. */
if(!JEU3D&&window.__introDone!==true&&!/[?&]tv/.test(location.search))introPreparer();

window.EVG_VOIX={
  introVideo:introVideo,accompagner:accompagner,signal:signal,
  debats:function(o){Object.keys(o).forEach(function(k){debats[TAGS[k]||k]=o[k].map(function(d){var p=d[2]==='patron';return [{t:d[0],e:'',jeu:1,v:p?'patron':'tecnico'},{t:d[1],e:'',jeu:1,v:p?'tecnico':'patron'}]})})},
  conversations:function(L){L.forEach(function(c){conversations.push({titre:c.titre,m:c.m,une:c.une,r:c.r.map(function(x,i,T){var deja=T.slice(0,i).some(function(y){return y[0]===x[0]});if(x[0]==='*')return {t:x[1],e:'',v:'*',conv:1,scene:1,b:x[2],ms:x[3]||Math.max(2200,900+x[1].length*45)};return {t:x[1],e:'',jeu:1,v:x[0],conv:1,b:x[2]||(deja?'':SIGNAUX[x[0]]),fr:x[3]||''}})})})},
  conversation:function(){var c=conversation('',true);if(c)debattre(c,true);else toast(navigator.onLine?'Les voix se préparent.':'Pas de réseau : aucune conversation enregistrée.');return !!c},
  debat:function(ev){var d=debat(ev||hasard(Object.keys(debats)),true);if(d)debattre(d,true);return !!d},
  module:function(m){
    m.parler=function(i){ajouter(m,typeof i==='number'?m.repliques[i]:{t:String(i).slice(0,600),e:''},true)};
    m.auHasard=function(){auHasard(m)};
    etiqueter(m);mods[m.id]=m;return m;
  },
  modules:mods,evenement:evenement,prend:prend,ouvrir:ouvrir,couper:function(){file=[];couper()},
  etat:function(){return {voix:encours&&encours.m.id,texte:encours&&encours.r.t,joue:!!(encours&&encours.joue),file:file.length,choix:choix()}}
};

window.EVG_VOIX.module({id:'narrateur',nom:'Le Narrateur',icone:'🎙️',c1:'#e8dcc0',c2:'#241c14',titre:'La voix off',repliques:[]});

var css='#voixBulle[data-etat=scene] b,#voixPanneau .pl[data-scene="1"] b{display:none}#voixBulle[data-etat=scene] span,#voixPanneau .pl[data-scene="1"] span{font-style:italic;font-weight:500;color:#e6dff2}#voixPanneau .pfa em{font-size:13px;line-height:20px;text-align:center}'+
'#voixPanneau .pro{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:56px;margin:10px 0;padding:8px 14px;border:1px solid #ffffff2e;border-radius:14px;background:#1d1230;color:#fff;font:inherit;text-align:left;cursor:pointer}#voixPanneau .pro b,#voixPanneau .pro small{display:block}#voixPanneau .pro b{font-size:15px;font-weight:800}#voixPanneau .pro small{margin-top:2px;font-size:12px;opacity:.75}#voixPanneau .pro i{flex:none;position:relative;width:50px;height:30px;border-radius:15px;background:#ffffff33;transition:background .15s}#voixPanneau .pro i:before{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:transform .15s}#voixPanneau .pro[aria-checked=true] i{background:#a45cff}#voixPanneau .pro[aria-checked=true] i:before{transform:translateX(20px)}#voixPanneau .pv[data-v=rep] .pro{grid-column:1/-1;margin:0 0 4px}#voixPanneau .pro:focus-visible{outline:3px solid #64fce1;outline-offset:2px}'+
'#voixCarte{margin:14px 0;padding:14px;border-radius:18px;background:#160c26;border:1px solid #ffffff24;color:#fff;font-family:Inter,system-ui,sans-serif}'+
'#voixCarte .vh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}#voixCarte .vh b{font:400 26px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:1px}'+
'#voixCarte .vt{min-height:44px;padding:0 0 0 8px;border:0;background:none;color:#ffd166;font:800 13px Inter,system-ui;text-align:right}'+
'#voixCarte .vg{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 6px}'+
'#voixCarte .vb{flex:0 0 calc(25% - 5px);min-width:0;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:104px;padding:9px 2px;border:2px solid var(--c1);border-radius:16px;background:var(--c2);color:#fff}'+
'#voixBulle i.vis,#voixCarte .vb i.vis{flex:none;width:48px;height:48px;border-radius:50%;border:2px solid var(--c1);background:center/cover;box-sizing:border-box}.voix3d #voixBulle i.vis{width:34px;height:34px}'+
'#voixCarte .vb i{font-style:normal;font-size:30px;line-height:1.1}#voixCarte .vb b{font:900 12px/1.15 Inter,system-ui;text-align:center}#voixCarte .vb small{font:700 12px Inter,system-ui;opacity:.85}'+
'#voixCarte .vc{width:100%;min-height:48px;margin-top:8px;border:1px solid #ffffff2e;border-radius:14px;background:#ffffff0d;color:#fff;font:800 14px Inter,system-ui}#voixCarte .vc.on{background:#fff;color:#140a20}'+
'#voixCarte .vb.on{background:var(--c1);color:#140a20}'+
'#voixBulle{--c1:#fff;--c2:#222;position:fixed;left:12px;right:12px;bottom:calc(98px + env(safe-area-inset-bottom));z-index:96;max-width:460px;margin:auto;display:flex;align-items:center;gap:10px;padding:10px 6px 10px 12px;border-radius:18px;border:2px solid var(--c1);background:var(--c2);color:#fff;font-family:Inter,system-ui;box-shadow:0 10px 28px #000a;transform:translateY(200%);opacity:0;visibility:hidden;transition:transform .3s,opacity .3s,visibility .3s}'+
'#voixBulle.on{transform:none;opacity:1;visibility:visible}#voixBulle i{font-style:normal;font-size:30px}#voixBulle .tx{flex:1;min-width:0}#voixBulle b{display:block;font:900 13px Inter,system-ui;color:var(--c1);display:flex;align-items:center;gap:8px;filter:brightness(1.25)}#voixBulle u{text-decoration:none}#voixBulle em{display:none;align-items:flex-end;gap:2px;height:11px}#voixBulle[data-etat=joue] em{display:flex}#voixBulle s{width:3px;height:100%;border-radius:2px;background:currentColor;transform-origin:bottom;animation:voixEq .7s ease-in-out infinite alternate}#voixBulle s:nth-child(2){animation-delay:-.45s}#voixBulle s:nth-child(3){animation-delay:-.2s}@keyframes voixEq{from{transform:scaleY(.25)}to{transform:none}}'+
'#voixBulle{cursor:pointer}#voixBulle span{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;font:600 15px/1.35 Inter,system-ui}#voixBulle .x{flex:none;width:44px;height:44px;border:0;background:none;color:#fff;font-size:18px}'+
'#voixPanneau{margin:auto;width:min(520px,100vw);max-width:100vw;height:min(92dvh,860px);max-height:92dvh;box-sizing:border-box;padding:0 14px 14px;border:1px solid #ffffff24;border-radius:22px;background:#120b20;color:#fff;font-family:Inter,system-ui}'+
'#voixPanneau[open]{display:flex;flex-direction:column}#voixPanneau::backdrop{background:#07040dcc}'+
'#voixPanneau .ph{display:flex;align-items:center;justify-content:space-between;padding-top:10px}#voixPanneau .ph b{font:400 30px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:1px}#voixPanneau .px{width:44px;height:44px;border:0;border-radius:50%;background:#ffffff14;color:#fff;font-size:18px}'+
'#voixPanneau .po{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:6px}#voixPanneau .po button{flex:0 0 calc(25% - 5px);min-width:0;box-sizing:border-box;display:flex;align-items:flex-end;justify-content:center;height:clamp(64px,12dvh,104px);padding:0 2px 6px;border:2px solid #ffffff24;border-radius:16px;background:#1d1330 50% 22%/cover;color:#fff;font:900 12px/1.1 Inter,system-ui;opacity:.55;transition:opacity .2s}#voixPanneau .po button[aria-selected=true]{border-color:var(--c1);opacity:1}#voixPanneau[data-vue=dire] .po button{height:52px;background-position:50% 24%}#voixPanneau[data-vue=conv] .po button{opacity:1;border-color:var(--c1)}'+
'#voixPanneau .pn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-top:10px;padding:4px;border-radius:14px;background:#ffffff12}#voixPanneau .pn button{min-height:44px;padding:0 2px;border:0;border-radius:11px;background:none;color:#fff;font:800 14px Inter,system-ui}#voixPanneau .pn button[aria-selected=true]{background:#fff;color:#140a20}'+
'#voixPanneau [hidden]{display:none!important}#voixPanneau .pal,#voixPanneau .pdi{display:block;width:100%;min-height:58px;margin:0 0 14px;border:0;border-radius:16px;background:var(--c1);color:#140a20;font:900 17px/1.2 Inter,system-ui}#voixPanneau .pdi{background:#fff}#voixPanneau .pal small{display:block;margin-top:2px;font:600 13px Inter,system-ui}#voixPanneau .pal b{font:inherit}'+
'#voixPanneau .pcv{margin:0 0 8px;overflow:hidden;border:1px solid #ffffff24;border-radius:14px;background:#ffffff0a}#voixPanneau .pcv .pp{margin:0;border:0;border-radius:0;background:none;align-items:center;min-height:64px}#voixPanneau .pcv .pp i{width:44px;height:44px;line-height:44px;font-size:16px;background:#fff}#voixPanneau .pcv .pp.on{background:#ffffff1f}#voixPanneau .pac{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin:-3px 0 7px;font:500 14px/1.35 Inter,system-ui;color:#d9d3e6}#voixPanneau .pcv:has(.pp.on){border-color:#fff}#voixPanneau .pcv .pti{margin:0 0 6px;font:800 15px/1.25 Inter,system-ui;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}#voixPanneau .pfa{display:flex;align-items:center}#voixPanneau .pfa em{flex:none;width:24px;height:24px;margin-right:-6px;border-radius:50%;border:2px solid var(--c1);background:#120b20 center/cover;box-sizing:border-box;font-style:normal}#voixPanneau .pfa small{margin-left:14px;font:600 13px Inter,system-ui;color:#c9c2d8}'+
'#voixPanneau .pv[data-v=rep]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:start}#voixPanneau .pv[data-v=rep] .pal{grid-column:1/-1;margin:0 0 4px}#voixPanneau .pv[data-v=rep] .pt{margin:0}#voixPanneau .pv[data-v=rep] .pt[open]{grid-column:1/-1}#voixPanneau .pv[data-v=rep] .pt:not([open]) summary{gap:8px;min-height:60px;padding:0 10px}#voixPanneau .pv[data-v=rep] .pt:not([open]) summary::after,#voixPanneau .pv[data-v=rep] .pt:not([open]) summary small{display:none}#voixPanneau .pt .pp{align-items:center}#voixPanneau .pt .pp:not(.on) span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}'+
'#voixPanneau .pl{display:flex;align-items:center;gap:12px;margin:0 -6px;padding:8px 8px 8px 10px;border:2px solid var(--c1);border-radius:16px;background:var(--c2)}#voixPanneau .pl i{flex:none;width:46px;height:46px;border-radius:50%;border:2px solid var(--c1);background:center/cover;box-sizing:border-box;font-style:normal;font-size:28px}#voixPanneau .pl div{flex:1;min-width:0}#voixPanneau .pl b{display:block;font:900 13px Inter,system-ui;color:var(--c1);filter:brightness(1.25)}#voixPanneau .pl span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;font:600 14px/1.3 Inter,system-ui}#voixPanneau .pl button{flex:none;width:48px;height:48px;border:0;border-radius:50%;background:#ffffff24;color:#fff;font-size:18px}'+
'@media (max-height:480px){#voixPanneau .po{flex-wrap:nowrap}#voixPanneau .po button{flex:1 1 0}#voixPanneau .po button,#voixPanneau[data-vue=dire] .po button{height:48px;background-position:50% 20%}#voixPanneau .pn{margin-top:6px}}'+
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
'@media (prefers-reduced-motion:reduce){#voixBulle s{animation:none}#voixBulle,#voixPanneau .pt summary::after{transition:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* Attendre que les trois modules soient chargés : sinon la carte se dessine sans ses boutons (réseau lent). */
function demarrer(){ordre.forEach(function(i){if(mods[i])etiqueter(mods[i])});if(JEU3D)return demarrer3D();[0,500,1500,3500].forEach(function(t){setTimeout(brancher,t)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',demarrer);else demarrer();
})();
