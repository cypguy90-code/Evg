/* Teasers (V96) : huit transmissions brouillées, programmées jusqu'à la veille de l'EVG, une par protagoniste puis tous ensemble.
   Jamais plein écran d'office : un bandeau « appel entrant », et la scène démarre au toucher (l'iPhone exige ce toucher pour la voix).
   Un seul bandeau, pour la plus récente non vue. Le profil Thomas ne voit rien. Rien n'est écrit dans Firebase. */
(()=>{
const VUS='evg_teasers_vus',RELANCES='evg_teasers_relances',FIN=Date.parse('2027-02-26T00:00:00+01:00');
const P='assets/pj-',V='-v71.webp';
const QUI={
 patron:{n:'El Patrón',c:'#f5b942',i:P+'patron'+V},tecnico:{n:'El Técnico',c:'#16c172',e:'📻'},debilo:{n:'El Débilo',c:'#a45cff',e:'🤪'},
 fumadora:{n:'La Fumadora',c:'#ff2a85',i:P+'fumadora'+V},policia:{n:'La Policía',c:'#58a6ff',i:P+'policia'+V},
 toro:{n:'El Toro',c:'#ff6b3d',i:P+'toro'+V},roger:{n:'Señor Roger',c:'#7be08a',i:P+'roger'+V},
 tous:{n:'Toute la bande',c:'#ffd166',i:'assets/thomas-tete-v63.webp'}
};
/* pas : [voix, ce qu'elle dit, ce qui s'affiche, effet, personnage montré]. rep : [réponse, chute]. Dépôt public : ne rien écrire ici qui dévoile une surprise. */
const T=[
{id:'patron',d:'2026-12-22T18:00',a:'TRANSMISSION INTERCEPTÉE.\nNe prévenez pas Thomas.',b:'Décrocher',pas:[
 ['patron','Señores. Vous êtes dans l’opération.','SEÑORES.\nVous êtes dans l’opération.','scan','patron'],
 ['patron','Vendredi vingt-six février. Saragosse.','26 FÉVRIER.\nSARAGOSSE.','mire'],
 ['patron','Thomas sait qu’il se prépare quelque chose. Il ne sait pas quoi. Il dort mal.','Thomas ne sait rien.\nIl dort mal.','tord'],
 ['patron','D’ici là, des gens vont vous appeler. Ils travaillent tous pour moi. Enfin, presque tous.','Des gens vont vous appeler.','noir'],
 ['patron','Un seul mot à Thomas, et vous payez toutes les tournées.','UN SEUL MOT\nET VOUS PAYEZ TOUT.','rouge','patron']],
 rep:[['Compris, Patrón','Bien. Cette conversation n’a jamais existé.'],['C’est qui, les autres ?','Chaque chose en son temps. Le prochain parle très, très fort.']]},
{id:'tecnico',d:'2027-01-08T18:00',a:'FRÉQUENCE INCONNUE.\nQuelqu’un hurle.',b:'Baisser le son',pas:[
 ['tecnico','Et c’est parti, mesdames et messieurs ! Bienvenue à l’entraînement !','BIENVENUE\nÀ L’ENTRAÎNEMENT !','scan','tecnico'],
 ['tecnico','Sur le terrain, douze joueurs ! Onze qui savent, et Thomas !','11 qui savent.\nEt Thomas.','tord'],
 ['tecnico','Oh, il pose une question ! Le groupe se regarde ! Personne ne répond ! Quelle défense !','Il pose une question…\nPERSONNE NE RÉPOND !','mire'],
 ['tecnico','Le coup d’envoi approche ! Le foie est déjà à l’échauffement !','LE FOIE\nS’ÉCHAUFFE.','rouge','tecnico']],
 rep:[['Qui est titulaire ?','Tout le monde ! Et Charles est déjà sur le banc, avec les verres !'],['Moins fort !','Impossible ! C’est le volume minimum !']]},
{id:'fumadora',d:'2027-01-18T19:00',a:'ELLE NE DONNE PAS SON NOM.\nElle demande du feu.',b:'Lui répondre',pas:[
 ['patron','La Fumadora. Elle sait tout sur tout le monde. Elle ne parle qu’à moi.','Elle sait tout\nsur tout le monde.','noir','fumadora'],
 ['patron','Elle dit que l’un de vous a failli tout raconter à Thomas.','L’UN DE VOUS\nA FAILLI PARLER.','rouge'],
 ['patron','Elle a un prénom. Elle a souri.','Elle a un prénom.\n███████','tord','fumadora'],
 ['patron','Elle dit aussi : prenez une veste. Le vent de Saragosse ne plaisante pas.','PRENEZ UNE VESTE.','scan'],
 ['patron','Elle a raccroché. Elle raccroche toujours la première.','Elle a raccroché.','noir']],
 rep:[['C’est pas moi !','Personne ne t’avait accusé. Intéressant.'],['C’est Clément','Elle souffle la fumée. Ça ne veut pas dire non.']]},
{id:'debilo',d:'2027-01-28T19:00',a:'NUMÉRO MASQUÉ.\nIl a donné son nom quand même.',b:'Décrocher',pas:[
 ['debilo','Wesh la team ! C’est moi ! On m’a confié une mission secrète !','MISSION SECRÈTE.\n(Il le crie.)','mire','debilo'],
 ['debilo','Je dois surtout pas le dire à Thomas. Attends. C’est pas Thomas, là ? Vous êtes sûrs ?','C’est pas Thomas, là ?\nVous êtes sûrs ?','tord'],
 ['debilo','Bon, j’ai perdu le plan. Mais j’ai trouvé un plan de métro, ça va le faire !','PLAN PERDU.\nPlan de métro trouvé.','scan','debilo'],
 ['debilo','Quoi, y’a pas de métro à Saragosse ? Ah. Bah on marchera !','Il n’y a pas de métro.','noir']],
 rep:[['Qui l’a engagé ?','Personne. Il est arrivé avec les pizzas.'],['Rends le plan','Il l’a plié en avion. Très bel avion.']]},
{id:'policia',d:'2027-02-05T19:00',a:'POLICÍA.\nOuvrez cette appli.',b:'J’ai rien fait',pas:[
 ['debilo','Allô ? C’est encore moi ! Je suis au poste ! Mais tranquille, je gère !','Le Débilo est au poste.','rouge','policia'],
 ['debilo','Ils voulaient savoir qui prépare l’EVG. J’ai rien dit ! J’ai juste donné la liste !','IL N’A RIEN DIT.\nIl a donné la liste.','scan','debilo'],
 ['debilo','Et vos adresses ! Et une photo de tout le monde !','Et vos adresses.\nEt vos photos.','tord'],
 ['debilo','Du coup ils sont super sympas. Ils demandent s’il reste de la place !','LA POLICÍA\nVEUT VENIR.','mire','policia']],
 rep:[['Raccroche, Débilo','Il a mis le haut-parleur. Le commissaire te salue.'],['Quelle photo ?','Celle où tu dors. Elle est au mur, maintenant.']]},
{id:'toro',d:'2027-02-12T19:00',a:'BRUITS DE PAS.\nLe téléphone tremble.',b:'Ne pas bouger',pas:[
 ['tecnico','Attention, le voilà ! El Toro entre dans l’arène !','EL TORO\nENTRE DANS L’ARÈNE !','rouge','toro'],
 ['tecnico','Il souffle ! Il gratte le sol ! Il cherche un volontaire !','Il cherche\nun volontaire.','tord'],
 ['tecnico','Il regarde Yohann ! Yohann regarde ses chaussures !','Il regarde Yohann.\nYohann regarde ses pieds.','scan'],
 ['tecnico','Et il charge ! Ah non ! Il vient réserver sa place au karting !','IL VEUT JUSTE\nFAIRE DU KARTING.','mire','toro']],
 rep:[['Olé !','Grave erreur. Il a pris ça pour une invitation.'],['Je suis déjà loin','Lui aussi. Il est juste derrière toi.']]},
{id:'roger',d:'2027-02-19T19:00',a:'APPEL TRÈS CHIC.\nTenez-vous droits.',b:'Ajuster son bandeau',pas:[
 ['patron','J’ai eu Señor Roger. Costume impeccable. Revers impeccable.','SEÑOR ROGER.\nImpeccable.','scan','roger'],
 ['patron','Je lui ai dit : Thomas se marie. Il a dit : qui ?','« Thomas se marie. »\n« Qui ? »','noir'],
 ['patron','J’ai insisté. Il accepte de venir. Dans l’appli. Pas plus loin.','Il vient.\nDans l’appli.','mire','roger'],
 ['patron','Pas un mot à Thomas. Il serait capable d’annuler le mariage.','PAS UN MOT\nÀ THOMAS.','tord']],
 rep:[['Il signe des autographes ?','Il a signé l’addition. À ton nom.'],['Et Djokovic ?','On ne prononce pas ce nom. Jamais.']]},
{id:'tous',d:'2027-02-25T18:00',a:'TOUTES LES LIGNES SONNENT.\nEn même temps.',b:'Tout décrocher',pas:[
 ['patron','Señores. C’est l’heure.','SEÑORES.\nC’EST L’HEURE.','noir','patron'],
 ['tecnico','Toute l’équipe est prête ! Les sacs sont faits ! Enfin, j’espère !','LES SACS SONT FAITS ?','rouge','tecnico'],
 ['debilo','Moi j’ai pris douze brosses à dents ! Et zéro slip !','12 brosses à dents.\nZéro slip.','tord','debilo'],
 ['patron','La Policía ferme les yeux.','La Policía\nferme les yeux.','scan','policia'],
 ['patron','La Fumadora garde la porte.','La Fumadora\ngarde la porte.','noir','fumadora'],
 ['patron','El Toro s’échauffe. Señor Roger regarde de loin.','El Toro s’échauffe.\nSeñor Roger regarde de loin.','mire','toro'],
 ['patron','Carte d’identité. Chargeur. Et pas un mot à Thomas.','CARTE D’IDENTITÉ.\nCHARGEUR.\nSILENCE.','scan','roger'],
 ['patron','Demain, Saragosse.','DEMAIN,\nSARAGOSSE.','rouge','tous']],
 rep:[['On est prêts','Personne n’est jamais prêt. C’est ça qui est beau.'],['J’ai pas fait mon sac','Il te reste une nuit. Cours.']]}
];
T.forEach(t=>t.t=Date.parse(t.d+':00+01:00'));

const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const g=n=>{try{return new Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){}};
const now=()=>{const q=new URLSearchParams(location.search).get('now'),d=q?Date.parse(q.length<17?q+':00+01:00':q):NaN;return isNaN(d)?Date.now():d};
const TV=/[?&]tv/.test(location.search),CALME=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Rien tant qu'aucun profil n'est choisi : ce pourrait être Thomas. */
const moi=()=>ls.g('evg_user')||'',permis=()=>!TV&&!!moi()&&!/^thomas/i.test(moi());
const vus=()=>{try{const v=JSON.parse(ls.g(VUS));return Array.isArray(v)?v:[]}catch(e){return []}};
const voir=id=>{const v=vus();if(!v.includes(id)){v.push(id);ls.s(VUS,JSON.stringify(v))}};
const date=t=>new Date(t.t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',timeZone:'Europe/Paris'});
const muet=()=>{const t=g('tree'),r=g('radio');return ls.g('t58_pat')==='0'||ls.g('evg_voix_choix')==='off'||!!(r&&r.enabled===false)||!!(t&&t.league&&t.league.fun&&t.league.fun.cfg&&t.league.fun.cfg.mute)};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(c,x,f)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b};

const css=`.tz-non .tzMenu{display:none!important}.tz-non .vzMHero button:nth-last-child(2){grid-column:1/-1}
#tzAppel{position:fixed;left:12px;right:12px;bottom:calc(98px + env(safe-area-inset-bottom));z-index:58;max-width:460px;margin:auto;display:flex;align-items:center;gap:12px;padding:10px 4px 10px 10px;border-radius:18px;background:#0b0712;border:1px solid var(--q);color:#fff;font-family:Inter,system-ui,sans-serif;box-shadow:0 10px 28px #000a;transition:transform .3s,opacity .3s}
#tzAppel.off{transform:translateY(160%);opacity:0}
#tzAppel .av{width:52px;height:52px;flex:none;border-radius:12px;overflow:hidden;position:relative;background:#1b1230}
#tzAppel .av img{width:100%;height:100%;object-fit:cover;object-position:50% 8%;filter:grayscale(1) contrast(1.8) blur(3px)}
#tzAppel .av canvas,#tzScene canvas,#tzListe canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none}
#tzAppel .av canvas{opacity:.45}
#tzAppel span{flex:1;min-width:0;font-size:14px;line-height:1.3}#tzAppel b{display:block;font-size:15px}
#tzAppel button{font:800 14px Inter,system-ui;min-height:44px;border:0;border-radius:12px;color:#140a20;background:var(--q);padding:0 14px}
#tzAppel button.x{background:none;color:#fff;min-width:44px;padding:0}
#tzScene,#tzListe{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;color:#fff;background:#050308;font-family:Inter,system-ui,sans-serif;box-sizing:border-box}
#tzScene{padding:0;overflow:hidden}#tzScene::backdrop,#tzListe::backdrop{background:#050308}
#tzScene .im{position:absolute;inset:0;background:50% 12%/cover no-repeat;opacity:0;transition:opacity .15s}
#tzScene .im.on{opacity:1}#tzScene .im.e{display:grid;place-items:center;padding-bottom:26vh;box-sizing:border-box;font-size:150px}
#tzScene .vo{position:absolute;inset:0;background:linear-gradient(#050308cc 0,#05030800 24%,#050308e6 68%,#050308)}
#tzScene canvas{opacity:.16;mix-blend-mode:screen}#tzScene.fort canvas{opacity:.8;mix-blend-mode:normal}
#tzScene .li{position:absolute;inset:0;background:repeating-linear-gradient(#0000 0 3px,#0005 3px 5px);pointer-events:none}
#tzScene .ef{position:absolute;inset:0;pointer-events:none;opacity:0}
#tzScene.fort .ef.mire{opacity:.85;background:linear-gradient(90deg,#fff 14%,#ffd21f 0 28%,#35d6e8 0 43%,#19c37d 0 57%,#ff2a85 0 71%,#c8102e 0 86%,#2a3bff 0)}
#tzScene.fort .ef.noir{opacity:1;background:#000}#tzScene.fort .ef.rouge{opacity:.75;background:#c8102e}
#tzScene.fort .ef.scan{opacity:1;background:repeating-linear-gradient(#0000 0 6px,#000c 6px 12px)}
#tzScene.fort.tord .im,#tzScene.fort.tord .bas{transform:translateX(12px) skewX(-7deg)}
#tzScene .ht{position:absolute;top:calc(16px + env(safe-area-inset-top));left:18px;right:8px;display:flex;align-items:center;justify-content:space-between;font:800 14px ui-monospace,Menlo,monospace;color:var(--q);text-shadow:0 1px 4px #000}
#tzScene .ht button{min-width:48px;min-height:48px;border:0;background:none;color:#fff;font-size:20px}
#tzScene .bas{position:absolute;left:0;right:0;bottom:0;max-height:85%;overflow:auto;padding:0 22px calc(26px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center}
#tzScene .tx{margin:0;min-height:112px;display:grid;place-items:center;max-width:460px;font:800 27px/1.25 ui-monospace,Menlo,monospace;white-space:pre-line;text-wrap:balance;text-shadow:0 2px 12px #000}
#tzScene .tx.pt{font-size:21px}
#tzScene .bs{display:flex;flex-direction:column;gap:12px;width:100%;max-width:340px;min-height:116px}
#tzScene .bs button{min-height:52px;padding:8px 16px;border-radius:14px;border:1px solid #ffffff55;background:#ffffff14;color:#fff;font:800 17px/1.2 Inter,system-ui}
#tzScene .bs button.go{background:var(--q);border-color:var(--q);color:#140a20}
#tzScene .bs button.li2{border:0;background:none;font-size:15px;min-height:44px;color:#ddd6ea;text-decoration:underline}
#tzScene .eq{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 8px;max-width:360px}#tzScene .eq img{height:24px}
#tzListe{padding:calc(16px + env(safe-area-inset-top)) 16px calc(24px + env(safe-area-inset-bottom));overflow:auto;background:#0b0712}
#tzListe[open]{display:block}
#tzListe .en{display:flex;align-items:center;justify-content:space-between;max-width:560px;margin:0 auto 4px}#tzListe h2{margin:0;font:400 34px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:1px}
#tzListe .en button{min-width:48px;min-height:48px;border:0;border-radius:50%;background:#ffffff14;color:#fff;font-size:18px}
#tzListe p{max-width:560px;margin:0 auto 16px;font-size:15px;line-height:1.4;color:#ddd6ea}
#tzListe .gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:560px;margin:auto}
#tzListe .gr button{position:relative;aspect-ratio:3/4;border:0;border-radius:16px;overflow:hidden;padding:0;background:#1b1230;color:#fff;text-align:left}
#tzListe .gr button:disabled{color:#fff;opacity:1}
#tzListe .gr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 10%}#tzListe .gr i{position:absolute;inset:0 0 25%;display:grid;place-items:center;font-style:normal;font-size:76px}
#tzListe .gr span{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 12px;background:linear-gradient(#0000,#050308 65%);font:600 13px/1.3 Inter,system-ui}#tzListe .gr b{display:block;font:400 24px/1.05 "Bebas Neue",Impact,sans-serif;letter-spacing:.5px}
#tzListe .lk canvas{opacity:.5}
@media (max-height:600px){#tzScene .tx{min-height:64px;font-size:21px}#tzScene .bas{gap:10px}#tzScene .bs{min-height:0}}
@media (prefers-reduced-motion:reduce){#tzScene.fort canvas{opacity:.3}#tzScene.fort .ef{opacity:0!important}#tzScene.fort.tord .im,#tzScene.fort.tord .bas{transform:none}#tzAppel{transition:none}}`;
{const s=el('style');s.id='tzCss';s.textContent=css;document.head.appendChild(s)}

/* Friture : une petite image de bruit, redessinée 10 fois par seconde seulement quand elle est à l'écran. */
function friture(c,vive){
  c.width=90;c.height=160;const x=c.getContext('2d'),im=x.createImageData(90,160),d=new Uint32Array(im.data.buffer);
  const f=()=>{for(let i=0;i<d.length;i++){const v=Math.random()*255|0;d[i]=0xff000000|v<<16|v<<8|v}x.putImageData(im,0,0)};
  f();if(!vive||CALME)return;const h=setInterval(()=>{if(!c.isConnected)return clearInterval(h);if(!document.hidden)f()},100);
}

/* ---- Voix : générée par le serveur, gardée sur le téléphone par le moteur des voix ---- */
const sons={};
function son(v,t){
  const k=v+t;if(sons[k])return sons[k];
  return sons[k]=fetch('/api/fish-tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t,voice:v})})
    .then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete sons[k];return null});
}
/* Les phrases l'une après l'autre, pour ne pas saturer le service gratuit. */
async function preparer(t){if(muet())return;for(const p of t.pas)await son(p[0],p[1])}
const VIDE='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

/* ---- La scène ---- */
let scene=null;
function jouer(t,apercu){
  if(scene)scene.fermer();
  try{window.EVG_VOIX&&EVG_VOIX.couper();window.stopAllBoardSounds&&stopAllBoardSounds()}catch(e){}
  oter();
  const q=QUI[t.id],d=el('dialog');d.id='tzScene';d.style.setProperty('--q',q.c);d.setAttribute('aria-label','Transmission : '+q.n);
  const im=el('div','im'),ef=el('div','ef'),cv=el('canvas'),ht=el('div','ht'),bas=el('div','bas'),tx=el('p','tx'),bs=el('div','bs'),nom=el('span',null,'● LIGNE BROUILLÉE');
  tx.setAttribute('aria-live','polite');
  const x=btn('','✕',()=>fermer());x.setAttribute('aria-label','Raccrocher');ht.append(nom,x);bas.append(tx,bs);d.append(im,el('div','vo'),ef,cv,el('div','li'),ht,bas);
  document.body.appendChild(d);friture(cv,true);
  const au=new Audio();au.__voix=1;let tour=0,h=0,flash=0;
  const fermer=()=>{tour++;clearTimeout(h);clearTimeout(flash);au.pause();document.removeEventListener('visibilitychange',cache);scene=null;d.close();d.remove()};
  /* Téléphone verrouillé ou autre appli : la voix se tait et la scène passe directement à la fin. */
  const cache=()=>{if(document.hidden&&!au.paused){tour++;clearTimeout(h);au.pause();chute()}};
  document.addEventListener('visibilitychange',cache);
  d.addEventListener('cancel',e=>{e.preventDefault();fermer()});
  scene={fermer};
  const brouille=e=>{ef.className='ef '+(e||'');d.classList.toggle('tord',e==='tord');d.classList.add('fort');clearTimeout(flash);flash=setTimeout(()=>d.classList.remove('fort'),260)};
  const dire=s=>{tx.textContent=s;tx.classList.toggle('pt',s.length>44)};
  const visage=k=>{const p=k&&QUI[k];im.className='im'+(p?' on':'')+(p&&p.e?' e':'');im.style.backgroundImage=p&&p.i?'url('+p.i+')':'';im.style.backgroundSize=k==='tous'?'86% auto':'';im.textContent=p&&p.e||''};
  const boutons=(...l)=>bs.replaceChildren(...l);
  const attendre=ms=>new Promise(r=>{h=setTimeout(r,ms)});
  function parler(url){return new Promise(r=>{au.onended=()=>r(true);au.onerror=()=>r(false);au.onpause=()=>{if(!au.ended)r(false)};au.src=url;au.play().catch(()=>r(false))})}
  async function lancer(){
    const n=++tour;au.onended=au.onerror=au.onpause=null;voir(t.id);
    const voix=!muet();if(voix){au.src=VIDE;au.play().catch(()=>{})}
    nom.textContent='● '+q.n.toUpperCase();boutons(btn('li2','Passer',()=>{tour++;clearTimeout(h);au.pause();chute()}));
    brouille('noir');dire('Connexion…');visage();
    if(voix){preparer(t);await Promise.race([son(t.pas[0][0],t.pas[0][1]),attendre(12000)])}else await attendre(700);
    let avant='';
    for(const [v,dit,ecrit,effet,montre] of t.pas){
      if(n!==tour)return;
      /* Une phrase pas prête en 4 s passe en texte seul : la scène ne se bloque jamais. */
      const url=voix?await Promise.race([son(v,dit),attendre(4000)]):null;
      if(n!==tour)return;
      if(url&&v!==avant){try{const w=window.EVG_VOIX&&EVG_VOIX.signal?EVG_VOIX.signal(v):0;if(w)await attendre(w)}catch(e){}avant=v}
      if(n!==tour)return;
      brouille(effet);dire(ecrit);visage(montre);
      const ok=url&&await parler(url);if(n!==tour)return;
      await attendre(ok?350:Math.max(1900,ecrit.length*70));
    }
    if(n===tour)chute();
  }
  function chute(){
    brouille('scan');visage(t.id);dire(t.id==='tous'?'DEMAIN,\nSARAGOSSE.':q.n.toUpperCase()+'\nattend ta réponse.');
    boutons(...t.rep.map(([r,s])=>btn('go',r,()=>{
      brouille('tord');dire(s);
      const suiv=T[T.indexOf(t)+1],bout=[btn('go','Raccrocher',fermer),btn('li2','Réécouter',lancer)];
      if(suiv&&!apercu&&suiv.t>now())bout.push(el('small',null,'Prochaine transmission le '+date(suiv)+'.'));
      if(t.id==='tous'){const e=el('div','eq');['cyprien','theo','clement','charles','axel','yohann','maxime','antoine','nicolas','romain','valentin'].forEach(k=>{const i=el('img');i.src='assets/mw-n-'+k+'.png';i.alt=k;e.append(i)});bout.unshift(e)}
      boutons(...bout)})));
  }
  brouille('scan');dire(t.a);boutons(btn('go',t.b,lancer),btn('li2','Plus tard',fermer));
  d.showModal();preparer(t);
}

/* ---- Bandeau d'appel ---- */
let bandeau=null,minuterie=0;
function oter(){clearTimeout(minuterie);if(bandeau){const b=bandeau;bandeau=null;b.classList.add('off');setTimeout(()=>b.remove(),350)}}
function due(){if(!permis()||now()>=FIN)return null;const t=T.filter(x=>x.t<=now()).pop();return t&&!vus().includes(t.id)?t:null}
/* Trois lancements au plus par teaser : après, il attend dans le menu. */
function relances(){try{return JSON.parse(ls.g(RELANCES))||{}}catch(e){return {}}}
const libre=()=>window.__introDone===true&&!document.hidden&&!document.querySelector('dialog[open],#whoModal,#obModal,#evgTeaserVid,#alModal,#b57,#bb71,#t55.on,#sr61,#voixBulle.on')&&!document.body.matches('.teaser-active,.f-driving');
function appeler(t){
  const q=QUI[t.id],b=el('div'),a=el('div','av'),c=el('canvas'),s=el('span');
  if(q.i){const i=el('img');i.src=q.i;i.alt='';a.append(i)}
  a.append(c);friture(c,true);
  b.id='tzAppel';b.className='off';b.setAttribute('role','status');b.style.setProperty('--q',q.c);
  s.append(el('b',null,'Transmission brouillée'),'Quelqu’un essaie de vous joindre.');
  const x=btn('x','✕',()=>{voir(t.id);oter()});x.setAttribute('aria-label','Ignorer cet appel');
  b.append(a,s,btn('','Écouter',()=>jouer(t)),x);
  document.body.appendChild(b);bandeau=b;requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.remove('off')));
  minuterie=setTimeout(oter,15000);
}
function guetter(){
  if(sessionStorageLu())return;let calme=0;
  const h=setInterval(()=>{
    document.documentElement.classList.toggle('tz-non',!permis());
    if(!libre()){calme=0;return}
    if(++calme<4)return; /* deux secondes d'écran tranquille : on ne coupe jamais l'entrée dans l'appli */
    const t=due();if(!t)return;
    const r=relances();clearInterval(h);marquer();if((r[t.id]||0)>=3)return;
    r[t.id]=(r[t.id]||0)+1;ls.s(RELANCES,JSON.stringify(r));appeler(t);
  },500);
}
/* Une seule fois par lancement, même en revenant d'un jeu. */
function sessionStorageLu(){try{return sessionStorage.getItem('evg_teaser_appel')==='1'}catch(e){return false}}
function marquer(){try{sessionStorage.setItem('evg_teaser_appel','1')}catch(e){}}

/* ---- Liste, depuis le menu ---- */
function ouvrir(){
  if(!permis())return;
  oter();document.getElementById('tzListe')?.remove();
  const d=el('dialog');d.id='tzListe';d.setAttribute('aria-label','Les transmissions');
  const chef=/^cyprien/i.test(moi()),en=el('div','en'),gr=el('div','gr'),fin=()=>{d.close();d.remove()};
  const x=btn('','✕',fin);x.setAttribute('aria-label','Fermer');en.append(el('h2',null,'Les transmissions'),x);
  T.forEach(t=>{
    const q=QUI[t.id],ouvert=t.t<=now(),b=btn(ouvert?'':'lk','',()=>jouer(t,!ouvert)),s=el('span');
    if(ouvert||chef){if(q.i){const i=el('img');i.src=q.i;i.alt='';b.append(i)}else b.append(el('i',null,q.e))}
    if(!ouvert){const c=el('canvas');b.append(c);friture(c,false);b.disabled=!chef}
    s.append(el('b',null,ouvert||chef?q.n:'Ligne brouillée'),ouvert?(vus().includes(t.id)?'Réécouter':'Nouveau'):'Le '+date(t)+(chef?' · aperçu':''));
    b.append(s);gr.append(b)});
  d.append(en,el('p',null,chef?'Toi seul peux ouvrir les transmissions à venir. Les autres attendent la date.':'Une nouvelle arrive de temps en temps, jusqu’à la veille du départ. Pas un mot à Thomas.'),gr);
  d.addEventListener('close',()=>d.remove());document.body.appendChild(d);d.showModal();
}
window.evgTeasers={ouvrir,jouer:id=>{const t=T.find(x=>x.id===id);if(t&&permis())jouer(t)},liste:T};
document.documentElement.classList.toggle('tz-non',!permis());
document.addEventListener('click',()=>document.documentElement.classList.toggle('tz-non',!permis()),true);
guetter();
})();
