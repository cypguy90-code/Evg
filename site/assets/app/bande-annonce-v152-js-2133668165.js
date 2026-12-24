/* Bande-annonce (V123) : carte sur l'accueil, sous le compte à rebours, et lecteur plein écran avec le son.
   La vidéo ne se charge qu'au toucher. Pour en changer : déposer le nouveau fichier sous un nouveau nom et modifier FILMS.
   V152 : « Les 8 tocards » sur l'accueil ; « Le café » et la bande-annonce dans la fenêtre « Les films » (evgFilms), avec téléchargement.
   Les longs films (/films/…) sont découpés en morceaux dans assets/films/ et recollés par worker.js.
   V146 : El Toro et les affiches aux nouveaux visages ; rimes d'El Débilo sur Saragosse à la place de la mortadelle.
   V143 : El Patrón, Señor Roger, La Fumadora et El Policía d'après les images de Cyprien.
   V141 : nouveaux visages d'El Policía et de La Fumadora dans les deux films.
   V138 : la scène « Sara, gosses ? » d'El Débilo ajoutée dans les deux films.
   V133 : « Le café » refait avec les visages de face.
 V131 : « Le café » est sur l'accueil (evgLeCafe), la bande-annonce précédente dans le menu (evgBandeAnnonce). */
(()=>{
const FILMS=[
  {id:'baCarte',accueil:1,titre:'Les 8 tocards',nom:'le film',video:'/films/les-8-tocards-v3.mp4',mo:28,hd:'/films/les-8-tocards-v3-hd.mp4',hdMo:121,duree:'11 min 42',image:'/assets/film-8-tocards-v152.webp'},
  {titre:'Le café',nom:'le film',video:'/assets/bande-annonce-cafe-v146.mp4',mo:12,duree:'2 min 23',image:'/assets/bande-annonce-cafe-v144.webp'},
  {titre:'La bande-annonce',nom:'la bande-annonce',video:'/assets/bande-annonce-v11.mp4',mo:11,duree:'2 min 07',image:'/assets/affiche-groupe-v145.webp'}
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
#baLecteur .fin[hidden]{display:none}
#evgFilms{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#0b0614;color:#fff;overflow-y:auto;overscroll-behavior:contain}
#evgFilms::backdrop{background:#0b0614}
#evgFilms .cadre{max-width:560px;margin:0 auto;padding:calc(12px + env(safe-area-inset-top)) 16px calc(28px + env(safe-area-inset-bottom))}
#evgFilms header{display:flex;align-items:center;justify-content:space-between;gap:12px}
#evgFilms h2{margin:0;font:400 36px/1 'Bebas Neue',Impact,sans-serif}
#evgFilms section{margin-top:18px}
#evgFilms .act,#evgFilms .x{display:flex;align-items:center;justify-content:center;min-height:48px;padding:8px 14px;border:1px solid #ffffff59;border-radius:12px;background:#1d1230;color:#fff;font:700 15px/1.2 Inter,sans-serif;text-align:center;text-decoration:none}
#evgFilms .acts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
#evgFilms .act.pret{background:#ffd166;color:#120b20;border-color:#ffd166}
#evgFilms .act:disabled{opacity:.6}
#evgFilms .mot{margin:8px 0 0;font:500 14px/1.4 Inter,sans-serif;color:#ffffffd0}
#evgFilms .mot:empty{display:none}`;
document.head.appendChild(st);
let dlg=null,liste=null,retour=false;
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
    dlg.addEventListener('close',()=>{if(dlg.open)return;v.pause();v.removeAttribute('src');v.load();fin.hidden=true;if(retour){retour=false;liste.showModal()}});
    dlg.jouer=jouer;
  }
  dlg.setAttribute('aria-label',film.titre);dlg.querySelector('.revoir').textContent='Revoir '+film.nom;
  const v=dlg.querySelector('video');v.src=film.video;
  dlg.showModal();dlg.jouer();
}
/* iPhone : un lien de téléchargement reste coincé dans l'appli installée. On charge donc le film par morceaux,
   puis la feuille de partage propose « Enregistrer la vidéo ». Ailleurs, un lien classique suffit. */
const IPHONE=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const PAS=8*1024*1024;
async function morceau(url,debut){
  for(let essai=0;;essai++){
    try{
      const r=await fetch(url,{headers:{Range:'bytes='+debut+'-'+(debut+PAS-1)}});
      if(r.status!==206)throw new Error('HTTP '+r.status);
      return {total:+r.headers.get('Content-Range').split('/')[1],blob:await r.blob()};
    }catch(e){if(essai>=3)throw e;await new Promise(f=>setTimeout(f,1000*(essai+1)))}
  }
}
function boutonTelecharger(f,url,mo,hd,mot){
  const texte='Télécharger'+(hd?' en HD':'')+' ('+mo+' Mo)',nom=f.titre+(hd?' HD':'')+'.mp4';
  let partage=false;
  try{partage=IPHONE&&navigator.canShare({files:[new File([''],nom,{type:'video/mp4'})]})}catch(e){}
  if(!partage){
    const a=document.createElement('a');a.className='act';a.href=url;a.download=nom;a.textContent=texte;
    a.addEventListener('click',()=>{mot.textContent='Le téléchargement démarre. Le film arrive dans tes fichiers téléchargés.'});
    return a;
  }
  const b=document.createElement('button');b.type='button';b.className='act';b.textContent=texte;
  let fichier=null;
  b.addEventListener('click',async()=>{
    if(fichier){
      try{await navigator.share({files:[fichier]})}
      catch(e){if(e.name!=='AbortError')mot.textContent='Le partage n’a pas marché. Touche encore le bouton jaune.'}
      return;
    }
    b.disabled=true;mot.textContent='Garde cette page ouverte pendant le téléchargement.';
    try{
      const blobs=[];let recu=0,total=1;
      while(recu<total){
        b.textContent='Téléchargement '+Math.floor(recu/total*100)+' %';
        const m=await morceau(url,recu);
        if(!m.blob.size)throw new Error('vide');
        total=m.total;recu+=m.blob.size;blobs.push(m.blob);
      }
      fichier=new File(blobs,nom,{type:'video/mp4'});
      b.textContent='Enregistrer'+(hd?' la HD':'');b.classList.add('pret');
      mot.textContent='C’est prêt. Touche le bouton jaune, puis « Enregistrer la vidéo ».';
    }catch(e){b.textContent=texte;mot.textContent='Le téléchargement a été coupé. Vérifie le réseau et réessaie.'}
    b.disabled=false;
  });
  return b;
}
function films(){
  if(!liste){
    liste=document.createElement('dialog');liste.id='evgFilms';liste.setAttribute('aria-label','Les films');
    liste.innerHTML='<div class="cadre"><header><h2>Les films</h2><button type="button" class="x">Fermer</button></header></div>';
    liste.querySelector('.x').addEventListener('click',()=>liste.close());
    const cadre=liste.firstChild;
    for(const f of FILMS){
      const s=document.createElement('section'),acts=document.createElement('div'),mot=document.createElement('p');
      acts.className='acts';mot.className='mot';mot.setAttribute('role','status');
      const c=carte(f);c.addEventListener('click',()=>{ouvrir(f);retour=true});
      acts.appendChild(boutonTelecharger(f,f.video,f.mo,false,mot));
      if(f.hd)acts.appendChild(boutonTelecharger(f,f.hd,f.hdMo,true,mot));
      s.append(c,acts,mot);cadre.appendChild(s);
    }
    document.body.appendChild(liste);
  }
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  liste.showModal();liste.scrollTop=0;
}
function carte(f){
  const c=document.createElement('button');c.type='button';c.className='baCarte';
  c.innerHTML='<img src="'+f.image+'" alt="" width="960" height="720" decoding="async"><span>'+f.titre+'<small>'+f.duree+', avec le son</small></span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3v18l15-9z"/></svg></i>';
  return c;
}
window.evgFilms=films;
window.evgLeFilm=()=>ouvrir(FILMS[0]);
window.evgLeCafe=()=>ouvrir(FILMS[1]);
window.evgBandeAnnonce=()=>ouvrir(FILMS[2]);
function poser(){
  const avant=document.querySelector('#hqHome .vzTimer'),affiche=document.querySelector('#hqHome .vzLoad');
  if(!avant||!affiche)return;
  let suivant=affiche;
  for(const f of FILMS.filter(f=>f.accueil).reverse()){
    let c=document.getElementById(f.id);
    if(!c){
      c=carte(f);c.id=f.id;
      c.addEventListener('click',()=>ouvrir(f));
    }
    if(suivant.previousElementSibling!==c)suivant.parentNode.insertBefore(c,suivant);
    suivant=c;
  }
}
[0,450,1300,3100,6100].forEach(t=>setTimeout(poser,t));
})();
