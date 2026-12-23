/* Bande-annonce (V123) : carte sur l'accueil, sous le compte à rebours, et lecteur plein écran avec le son.
   La vidéo ne se charge qu'au toucher. Pour en changer : déposer le nouveau fichier sous un nouveau nom et modifier VIDEO et DUREE. */
(()=>{
const VIDEO='/assets/bande-annonce-v4.mp4',DUREE='1 min 38',IMAGE='/assets/bande-annonce-v123.webp';
const st=document.createElement('style');st.textContent=`
#baCarte{position:relative;display:block;width:100%;aspect-ratio:16/9;margin:10px 0;padding:0;border:1px solid #ffffff24;border-radius:18px;overflow:hidden;background:#120b20;color:#fff;text-align:left}
#baCarte img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#baCarte:after{content:'';position:absolute;inset:0;background:linear-gradient(#0000 40%,#0b0614e6)}
#baCarte span{position:absolute;z-index:1;left:16px;right:88px;bottom:14px;font:400 32px/1 'Bebas Neue',Impact,sans-serif;text-shadow:0 2px 0 #000}
#baCarte small{display:block;margin-top:4px;font:600 13px/1.3 Inter,sans-serif}
#baCarte i{position:absolute;z-index:1;right:14px;bottom:14px;width:60px;height:60px;border-radius:50%;background:#ffd166;display:grid;place-items:center}
#baCarte i svg{width:26px;height:26px;margin-left:4px;fill:#120b20}
#baCarte:active i{transform:scale(.94)}
#baCarte:focus-visible{outline:3px solid #ffd166;outline-offset:2px}
#baLecteur{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#000;overflow:hidden}
#baLecteur::backdrop{background:#000}
#baLecteur video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}
#baLecteur button{min-height:48px;padding:0 20px;border:0;border-radius:12px;font:800 15px Inter,sans-serif;background:#ffd166;color:#120b20}
#baLecteur .fermer{position:absolute;z-index:2;right:12px;top:calc(12px + env(safe-area-inset-top));background:#120b20;color:#fff;border:1px solid #ffffff59}
#baLecteur .fin{position:absolute;z-index:1;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;background:#000000c7;color:#fff;font:600 16px/1.4 Inter,sans-serif;text-align:center}
#baLecteur .fin[hidden]{display:none}`;
document.head.appendChild(st);
let dlg=null;
function ouvrir(){
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  try{EVG_VOIX.couper()}catch(e){}
  document.querySelectorAll('audio,video').forEach(m=>{try{m.pause()}catch(e){}});
  if(!dlg){
    dlg=document.createElement('dialog');dlg.id='baLecteur';dlg.setAttribute('aria-label','Bande-annonce');
    dlg.innerHTML='<video playsinline controls preload="none"></video><div class="fin" hidden><p></p><button type="button" class="revoir">Revoir la bande-annonce</button></div><button type="button" class="fermer">Fermer</button>';
    document.body.appendChild(dlg);
    const v=dlg.querySelector('video'),fin=dlg.querySelector('.fin'),mot=fin.querySelector('p');
    const jouer=()=>{fin.hidden=true;const p=v.play();if(p)p.catch(()=>{})};
    dlg.querySelector('.fermer').addEventListener('click',()=>dlg.close());
    dlg.querySelector('.revoir').addEventListener('click',()=>{if(v.error)v.load();else v.currentTime=0;jouer()});
    v.addEventListener('ended',()=>{mot.textContent='';fin.hidden=false});
    v.addEventListener('error',()=>{mot.textContent=navigator.onLine?'La vidéo ne se charge pas. Réessaie dans un instant.':'Pas de réseau. La bande-annonce a besoin d’internet.';fin.hidden=false});
    /* Fermer libère la vidéo : rien ne continue à se télécharger derrière. */
    dlg.addEventListener('close',()=>{v.pause();v.removeAttribute('src');v.load();fin.hidden=true});
    dlg.jouer=jouer;
  }
  const v=dlg.querySelector('video');v.src=VIDEO;
  dlg.showModal();dlg.jouer();
}
window.evgBandeAnnonce=ouvrir;
function poser(){
  const avant=document.querySelector('#hqHome .vzTimer'),affiche=document.querySelector('#hqHome .vzLoad');
  if(!avant||!affiche)return;
  let c=document.getElementById('baCarte');
  if(!c){
    c=document.createElement('button');c.type='button';c.id='baCarte';
    c.innerHTML='<img src="'+IMAGE+'" alt="" width="960" height="540" decoding="async"><span>La bande-annonce<small>'+DUREE+', avec le son</small></span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3v18l15-9z"/></svg></i>';
    c.addEventListener('click',ouvrir);
  }
  if(affiche.previousElementSibling!==c)affiche.parentNode.insertBefore(c,affiche);
}
[0,450,1300,3100,6100].forEach(t=>setTimeout(poser,t));
})();
