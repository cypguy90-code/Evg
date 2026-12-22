/* Ouverture (V50) : la fiche « Alerte Wanted » d'abord, puis la vidéo teaser en plein écran, puis le choix du profil.
   V86 : une seule fois par lancement. sessionStorage survit aux allers-retours (jeux, Actualiser) mais pas à la fermeture de l'appli. */
(()=>{
let done=false;const q=[];
const finish=()=>{if(done)return;done=true;window.__introDone=true;try{sessionStorage.setItem('evg_intro_vue','1')}catch(e){}q.splice(0).forEach(f=>{try{f()}catch(e){}});};
const ob=window.evgOnboard;
if(ob)window.evgOnboard=function(){const a=arguments;if(done)return ob.apply(this,a);q.push(()=>ob.apply(window,a));return true;};
const css=`#evgTeaserVid{position:fixed;inset:0;z-index:90;background:#000;display:flex;align-items:center;justify-content:center}
#evgTeaserVid video{width:100%;height:100%;object-fit:contain}
#evgTeaserVid button{position:absolute;right:14px;bottom:calc(18px + env(safe-area-inset-bottom));font:900 14px Inter,sans-serif;text-transform:uppercase;letter-spacing:.08em;color:#fff;background:linear-gradient(90deg,#ff2a85,#8b3dff);border:0;border-radius:12px;padding:12px 18px;box-shadow:0 0 20px rgba(255,42,133,.6)}
#evgTeaserVid button.son{right:auto;left:14px;background:#120b20;box-shadow:none;border:1px solid #ffffff59;text-transform:none;letter-spacing:0}`;
function playTeaser(){
  if(document.getElementById('evgTeaserVid'))return;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const box=document.createElement('div');box.id='evgTeaserVid';
  box.innerHTML='<video src="assets/intro.mp4" playsinline autoplay></video><button type="button">Passer ▶▶</button>';
  document.body.appendChild(box);
  const v=box.querySelector('video');
  let voix=null;
  const end=()=>{if(voix)voix.stop();try{v.pause()}catch(e){}box.remove();finish();};
  box.querySelector('button').addEventListener('click',end);
  v.addEventListener('ended',()=>voix?voix.finir(end):end());v.addEventListener('error',end);
  /* V88 : El Patrón commente la vidéo, sans jamais la retarder. */
  try{if(window.EVG_VOIX&&EVG_VOIX.introVideo)voix=EVG_VOIX.introVideo(v,box)}catch(e){}
  v.play().catch(()=>{v.muted=true;v.play().catch(end);});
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
