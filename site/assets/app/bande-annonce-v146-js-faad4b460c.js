/* Bande-annonce (V123) : carte sur l'accueil, sous le compte à rebours, et lecteur plein écran avec le son.
   La vidéo ne se charge qu'au toucher. Pour en changer : déposer le nouveau fichier sous un nouveau nom et modifier FILMS.
   V146 : El Toro et les affiches aux nouveaux visages ; rimes d'El Débilo sur Saragosse à la place de la mortadelle.
   V143 : El Patrón, Señor Roger, La Fumadora et El Policía d'après les images de Cyprien.
   V141 : nouveaux visages d'El Policía et de La Fumadora dans les deux films.
   V138 : la scène « Sara, gosses ? » d'El Débilo ajoutée dans les deux films.
   V133 : « Le café » refait avec les visages de face.
 V131 : « Le café » est sur l'accueil (evgLeCafe), la bande-annonce précédente dans le menu (evgBandeAnnonce). */
(()=>{
const FILMS=[
  {id:'baCarte',accueil:1,titre:'Le café',nom:'le film',video:'/assets/bande-annonce-cafe-v146.mp4',duree:'2 min 23',image:'/assets/bande-annonce-cafe-v144.webp'},
  {titre:'La bande-annonce',nom:'la bande-annonce',video:'/assets/bande-annonce-v11.mp4'}
];
const st=document.createElement('style');st.textContent=`
.baCarte{position:relative;display:block;width:100%;aspect-ratio:4/3;margin:10px 0;padding:0;border:1px solid #ffffff24;border-radius:18px;overflow:hidden;background:#120b20;color:#fff;text-align:left}
.baCarte img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.baCarte:after{content:'';position:absolute;inset:0;background:linear-gradient(#0000 62%,#0b0614f2 92%)}
.baCarte span{position:absolute;z-index:1;left:16px;right:88px;bottom:14px;font:400 32px/1 'Bebas Neue',Impact,sans-serif;text-shadow:0 2px 0 #000}
.baCarte small{display:block;margin-top:4px;font:600 13px/1.3 Inter,sans-serif}
.baCarte i{position:absolute;z-index:1;right:14px;bottom:14px;width:60px;height:60px;border-radius:50%;background:#ffd166;display:grid;place-items:center}
.baCarte i svg{width:26px;height:26px;margin-left:4px;fill:#120b20}
.baCarte:active i{transform:scale(.94)}
.baCarte:focus-visible{outline:3px solid #ffd166;outline-offset:2px}
#baLecteur{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#000;overflow:hidden}
#baLecteur::backdrop{background:#000}
#baLecteur video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}
#baLecteur button{min-height:48px;padding:0 20px;border:0;border-radius:12px;font:800 15px Inter,sans-serif;background:#ffd166;color:#120b20}
#baLecteur .fermer{position:absolute;z-index:2;right:12px;top:calc(12px + env(safe-area-inset-top));background:#120b20;color:#fff;border:1px solid #ffffff59}
#baLecteur .fin{position:absolute;z-index:1;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;background:#000000c7;color:#fff;font:600 16px/1.4 Inter,sans-serif;text-align:center}
#baLecteur .fin[hidden]{display:none}`;
document.head.appendChild(st);
let dlg=null;
function ouvrir(film){
  if(!film||!film.video)film=FILMS[0];
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  try{EVG_VOIX.couper()}catch(e){}
  document.querySelectorAll('audio,video').forEach(m=>{try{m.pause()}catch(e){}});
  if(!dlg){
    dlg=document.createElement('dialog');dlg.id='baLecteur';
    dlg.innerHTML='<video playsinline controls preload="none"></video><div class="fin" hidden><p></p><button type="button" class="revoir"></button></div><button type="button" class="fermer">Fermer</button>';
    document.body.appendChild(dlg);
    const v=dlg.querySelector('video'),fin=dlg.querySelector('.fin'),mot=fin.querySelector('p');
    const jouer=()=>{fin.hidden=true;const p=v.play();if(p)p.catch(()=>{})};
    dlg.querySelector('.fermer').addEventListener('click',()=>dlg.close());
    dlg.querySelector('.revoir').addEventListener('click',()=>{if(v.error)v.load();else v.currentTime=0;jouer()});
    v.addEventListener('ended',()=>{mot.textContent='';fin.hidden=false});
    v.addEventListener('error',()=>{mot.textContent=navigator.onLine?'La vidéo ne se charge pas. Réessaie dans un instant.':'Pas de réseau. La vidéo a besoin d’internet.';fin.hidden=false});
    /* Fermer libère la vidéo : rien ne continue à se télécharger derrière. */
    dlg.addEventListener('close',()=>{if(dlg.open)return;v.pause();v.removeAttribute('src');v.load();fin.hidden=true});
    dlg.jouer=jouer;
  }
  dlg.setAttribute('aria-label',film.titre);dlg.querySelector('.revoir').textContent='Revoir '+film.nom;
  const v=dlg.querySelector('video');v.src=film.video;
  dlg.showModal();dlg.jouer();
}
window.evgLeCafe=()=>ouvrir(FILMS[0]);
window.evgBandeAnnonce=()=>ouvrir(FILMS[1]);
function poser(){
  const avant=document.querySelector('#hqHome .vzTimer'),affiche=document.querySelector('#hqHome .vzLoad');
  if(!avant||!affiche)return;
  let suivant=affiche;
  for(const f of FILMS.filter(f=>f.accueil).reverse()){
    let c=document.getElementById(f.id);
    if(!c){
      c=document.createElement('button');c.type='button';c.id=f.id;c.className='baCarte';
      c.innerHTML='<img src="'+f.image+'" alt="" width="960" height="720" decoding="async"><span>'+f.titre+'<small>'+'Le film, '+f.duree+', avec le son</small></span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3v18l15-9z"/></svg></i>';
      c.addEventListener('click',()=>ouvrir(f));
    }
    if(suivant.previousElementSibling!==c)suivant.parentNode.insertBefore(c,suivant);
    suivant=c;
  }
}
[0,450,1300,3100,6100].forEach(t=>setTimeout(poser,t));
})();
