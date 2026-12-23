/* Ouverture : l'affiche officielle d'abord, puis le générique des sept personnages, puis le choix du profil.
   V86 : une seule fois par lancement. sessionStorage survit aux allers-retours (jeux, Actualiser) mais pas à la fermeture de l'appli.
   V116 : le générique remplace l'ancienne vidéo. Un seul fichier son (voix, bruitages, basse) ; l'image suit son minutage. */
(()=>{
let done=false;const q=[];
const finish=()=>{if(done)return;done=true;window.__introDone=true;try{sessionStorage.setItem('evg_intro_vue','1')}catch(e){}q.splice(0).forEach(f=>{try{f()}catch(e){}});};
const ob=window.evgOnboard;
if(ob)window.evgOnboard=function(){const a=arguments;if(done)return ob.apply(this,a);q.push(()=>ob.apply(window,a));return true;};

/* [début en s, plan, image, nom, rôle, début de la voix, réplique] */
const PLANS=[
  [0,'noir','','','',0,''],
  [1.5,'patron','pj-patron-bd-v126','El Patrón','Direction générale, tapas et transitions',1.95,'Écoute… Le mariage a changé.'],
  [4.73,'tecnico','pj-tecnico-bd-v126','El Técnico','Commentaires, larmes et ralentis',4.83,'Le toucher de velours ! La caresse !'],
  [7.73,'debilo','pj-debilo-bd-v126','El Débilo','N’a pas reçu le scénario',7.88,'Wesh, le sang… J’ai rien compris, mais t’inquiète, j’ai géré.'],
  [11.52,'policia','pj-policia-bd-v139','El Policía','Contrôle des papiers du film',12.27,'Bon… Tranquille. Les papiers.'],
  [14.88,'roger','pj-roger-bd-v130','Señor Roger','Passait par là',15.08,'Pardonnez-moi… Je voulais simplement prendre un café.'],
  [17.77,'fumadora','pj-fumadora-bd-v139','La Fumadora','Température du plateau',18.37,'Tranquilo, cariño… Saragosse sait garder les secrets.'],
  [21.51,'debilo','pj-debilo-bd-v126','El Débilo','Toujours pas reçu le scénario',21.66,'Saragosse ? Attends… Thomas, il a des gosses avec Sara ?!'],
  [25.45,'toro','pj-toro-bd-v130','El Toro','Premier rôle, selon lui',26.6,'Come on, boo me. Plus fort. I love it. (Allez, sifflez-moi. J’adore ça.)'],
  [29.39,'thomas','affiche-thomas-v116','et Thomas','dans le rôle du foie',0,''],
  [31.79,'titre','affiche-cases-v116','','',0,'']
];
const DUREE=34.99;
const css=`#evgTeaserVid{position:fixed;inset:0;z-index:90;background:#000;overflow:hidden;color:#fff;font-family:Inter,sans-serif}
#evgTeaserVid .plan{position:absolute;inset:9vh 0 max(9vh,70px);visibility:hidden;overflow:hidden}
#evgTeaserVid .plan.on{visibility:visible}
#evgTeaserVid .plan img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0;transform-origin:50% 22%;will-change:transform}
#evgTeaserVid .plan:after{content:'';position:absolute;inset:0;background:linear-gradient(#0000 50%,#000000d9 82%)}
#evgTeaserVid .carton{position:absolute;z-index:1;left:22px;right:22px;bottom:84px}
#evgTeaserVid .carton b{display:block;font:400 clamp(50px,16vw,96px)/.9 'Bebas Neue',Impact,sans-serif;color:#ffd166;text-shadow:0 3px 0 #000}
#evgTeaserVid .carton i{display:block;margin-top:6px;font:700 14px/1.35 Inter,sans-serif}
#evgTeaserVid .dit{position:absolute;z-index:3;left:22px;right:22px;bottom:calc(max(9vh,70px) + 14px);min-height:58px;font:600 17px/1.4 Inter,sans-serif;text-shadow:0 1px 4px #000}
#evgTeaserVid .bande{position:absolute;z-index:2;left:0;right:0;height:max(9vh,70px);background:#000}
#evgTeaserVid .bande.h{top:0;height:9vh}#evgTeaserVid .bande.b{bottom:0}
#evgTeaserVid .noir{inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font:400 clamp(30px,9vw,54px)/1.1 'Bebas Neue',Impact,sans-serif;letter-spacing:.04em}
#evgTeaserVid .noir:after,#evgTeaserVid .titre:after{display:none}
#evgTeaserVid .noir span{padding:0 24px;opacity:0}
#evgTeaserVid .titre{background:#1a0d28}
#evgTeaserVid .plan img[src*='pj-toro']{object-position:40% 0}#evgTeaserVid .plan img[src*='pj-roger']{object-position:48% 0}#evgTeaserVid .plan img[src*='pj-fumadora']{object-position:62% 0}#evgTeaserVid .plan img[src*='pj-policia']{object-position:44% 0}
#evgTeaserVid .titre img{object-fit:contain;object-position:50% 45%}
#evgTeaserVid button{position:absolute;z-index:4;right:14px;bottom:calc(10px + env(safe-area-inset-bottom));min-height:44px;font:800 14px Inter,sans-serif;color:#fff;background:#120b20;border:1px solid #ffffff59;border-radius:12px;padding:0 16px}
#evgTeaserVid button.son{right:auto;left:14px;background:#ffd166;color:#120b20;border-color:#ffd166}
@media(orientation:landscape) and (min-width:600px){#evgTeaserVid .plan img{object-fit:contain;object-position:78% 50%}#evgTeaserVid .plan img[src*='pj-']{object-position:78% 50%}#evgTeaserVid .titre img{object-position:50% 50%}#evgTeaserVid .carton,#evgTeaserVid .dit{right:50%}#evgTeaserVid .carton b{font-size:min(9vw,84px)}}
@media(prefers-reduced-motion:no-preference){
#evgTeaserVid .noir.on span{animation:gNoir 1.5s linear both}
#evgTeaserVid .patron.on img{animation:gPatron 3.3s linear both}
#evgTeaserVid .tecnico.on img{animation:gTecnico 3s linear both}
#evgTeaserVid .debilo.on img{animation:gDebilo 3.8s ease-in-out both}
#evgTeaserVid .roger.on img{animation:gRoger 2.7s ease-in-out both}
#evgTeaserVid .fumadora.on img{animation:gFumadora 3.8s ease-out both}
#evgTeaserVid .toro.on img{animation:gToro 3.2s linear both}
#evgTeaserVid .thomas.on img{animation:gThomas 2.4s linear both}
#evgTeaserVid .titre.on img{animation:gTitre .35s cubic-bezier(.2,.9,.3,1) both}
}
@media(prefers-reduced-motion:reduce){#evgTeaserVid .noir span{opacity:1}}
@keyframes gNoir{0%{opacity:0}20%,85%{opacity:1}100%{opacity:0}}
@keyframes gPatron{from{transform:scale(1.02)}to{transform:scale(1.15)}}
@keyframes gTecnico{0%{transform:scale(1.05)}8%{transform:scale(1.5) rotate(-2deg)}14%{transform:scale(1.42) rotate(1.5deg)}40%{transform:scale(1.45) rotate(-1deg)}46%{transform:scale(1.65) rotate(2deg)}54%{transform:scale(1.55) rotate(-1deg)}100%{transform:scale(1.6)}}
@keyframes gDebilo{0%{transform:scale(1.18) translate(-6%,2%) rotate(-3deg)}45%{transform:scale(1.18) translate(5%,-2%) rotate(3deg)}100%{transform:scale(1.18) translate(-2%,1%) rotate(-1deg)}}
@keyframes gRoger{from{transform:scale(1.14) translateX(-5%)}to{transform:scale(1.14) translateX(5%)}}
@keyframes gFumadora{from{transform:scale(1.16);filter:brightness(.35)}25%{filter:brightness(1)}to{transform:scale(1.04)}}
@keyframes gToro{0%,5%{transform:scale(1.02)}6%,14%{transform:scale(1.05)}15%,23%{transform:scale(1.09)}24%,100%{transform:scale(1.13)}}
@keyframes gThomas{from{transform:scale(1.02)}to{transform:scale(1.1)}}
@keyframes gTitre{from{transform:scale(1.25)}to{transform:none}}`;
const son=new Audio();son.preload='auto';
/* Mêmes réglages que les voix : profil muet, voix coupées, sons coupés, ou « mode muet » du groupe. */
const muet=()=>{
  try{if(localStorage.getItem('t58_pat')==='0'||localStorage.getItem('evg_voix_choix')==='off')return true}catch(e){}
  try{if(radio.enabled===false)return true}catch(e){}
  try{if(tree.league.fun.cfg.mute)return true}catch(e){}
  return false;
};
/* L'affiche laisse le temps de charger le son et les images du générique. */
if(!document.documentElement.classList.contains('evg-retour')&&!/[?&]tv/.test(location.search)){
  son.src='/assets/generique-v138.mp3';PLANS.forEach(p=>{if(p[2])new Image().src='/assets/'+p[2]+'.webp'});
}
function playTeaser(){
  if(document.getElementById('evgTeaserVid'))return;
  if(!document.getElementById('evgGenCss')){const st=document.createElement('style');st.id='evgGenCss';st.textContent=css;document.head.appendChild(st);}
  const box=document.createElement('div');box.id='evgTeaserVid';box.setAttribute('role','dialog');box.setAttribute('aria-label','Générique');
  box.innerHTML=PLANS.map(p=>p[1]==='noir'?'<div class="plan noir"><span>Les Productions du Cartel présentent</span></div>'
    :`<div class="plan ${p[1]}"><img src="/assets/${p[2]}.webp" alt="${p[1]==='titre'?'Grand Zeste Toto : Zaragoza. Opération : sauver le foie de Thomas':''}">${p[3]?`<div class="carton"><b>${p[3]}</b><i>${p[4]}</i></div>`:''}</div>`).join('')
    +'<div class="bande h"></div><div class="bande b"></div><div class="dit"></div><button type="button" class="passer">Passer</button>';
  document.body.appendChild(box);
  const plans=[...box.querySelectorAll('.plan')],dit=box.querySelector('.dit'),coupe=muet();
  let t=0,avant=performance.now(),n=-1,fini=false,bouton=null;
  const end=()=>{if(fini)return;fini=true;clearInterval(h);try{son.pause()}catch(e){}box.remove();finish();};
  /* iPhone : sans toucher, pas de son. L'image continue, un bouton le propose. */
  const lancer=()=>{const p=son.play();if(p)p.then(()=>{if(fini)son.pause();else if(bouton){bouton.remove();bouton=null}},e=>{
    if(fini||bouton||!e||e.name!=='NotAllowedError')return;
    bouton=document.createElement('button');bouton.type='button';bouton.className='son';bouton.textContent='Mettre le son';
    bouton.addEventListener('click',()=>{try{son.currentTime=t}catch(e){}lancer()});box.appendChild(bouton);
  });};
  const tour=()=>{
    const m=performance.now(),d=Math.min(.5,(m-avant)/1000);avant=m;
    if(document.hidden){if(!son.paused)son.pause();return}
    /* Le son commande ; s'il manque ou se charge encore, l'horloge prend le relais. */
    if(!son.paused&&son.currentTime>0&&son.readyState>2){if(Math.abs(son.currentTime-t)>1.5&&son.currentTime<t){try{son.currentTime=t}catch(e){}}else t=son.currentTime}
    else t+=d;
    if(t>=DUREE){end();return}
    let k=0;PLANS.forEach((p,i)=>{if(t>=p[0])k=i});
    if(k!==n){n=k;plans.forEach((e,i)=>e.classList.toggle('on',i===k));dit.textContent='';}
    const p=PLANS[k];if(p[6]&&t>=p[5]&&!dit.textContent)dit.textContent=p[6];
  };
  const h=setInterval(tour,60);
  const reprise=()=>{if(fini){document.removeEventListener('visibilitychange',reprise);return}if(!document.hidden&&!coupe&&!bouton){try{son.currentTime=t}catch(e){}lancer()}};
  document.addEventListener('visibilitychange',reprise);
  box.querySelector('.passer').addEventListener('click',end);
  if(!son.src)son.src='/assets/generique-v138.mp3';
  try{son.currentTime=0}catch(e){}
  tour();if(!coupe)lancer();
}
const orig=window.closeGtaTeaser;
const root=document.documentElement;
if(root.classList.contains('evg-retour')){
  /* Retour d'un jeu ou rechargement : ni affiche, ni vidéo, ni salut d'El Patrón. « Revoir le teaser » marche toujours. */
  window.teaserDismissedByUser=true;window.__p60w=1;
  document.body.classList.remove('teaser-active');
  const s=document.getElementById('gtaTeaserSplash');
  if(s){s.classList.add('teaser-closed','hidden');s.style.display='none';s.style.pointerEvents='none';}
  document.querySelectorAll('.permanent-floating-btn').forEach(b=>b.classList.remove('hidden'));
  root.classList.remove('evg-retour');
  finish();
}
if(typeof orig==='function')window.closeGtaTeaser=function(){const r=orig.apply(this,arguments);playTeaser();return r;};
else finish();
})();
