
/* Notifications du téléphone de Thomas : de temps en temps, un faux SMS glisse en haut du site
   (témoins, Ambre, sa famille, les parents de Thomas). Un tap ouvre la conversation liée. */
(()=>{
const N=[
 ['a','Ambre','assets/bride11.webp','depart','Tu es où ? Et ne dis pas « au Central ».'],
 ['a','Ambre','assets/bride11.webp','paradise','J’ai retrouvé un tampon du Paradise dans la machine à laver. 😐'],
 ['a','Ambre','assets/bride11.webp','cuvee','La cuvée est prête. Toi, tu l’es ?'],
 ['a','Ambre','assets/bride11.webp','djoko','Djokovic est en finale. Je dis ça, je dis rien. 🎾'],
 ['a','Ambre','assets/bride11.webp','voyages','Hawaï : j’ai mis ton maillot de l’USAP dans la valise. Pour rire.'],
 ['a','Ambre','assets/bride11.webp','jourj','13 mars, 15 h 30. Téléphone rangé. Même pour l’USAP.'],
 ['th','Théo','🎙️','ceremonie','Mon discours fait 14 minutes. Dont 6 sur le BMX.'],
 ['th','Théo','🎙️','temoins','Répétition du « oui » ce soir. Pas de « box, box, box ».'],
 ['c','Clément','assets/clem12.webp','temoins','Question rapide : les alliances, c’est toi ou moi qui les ai ?'],
 ['c','Clément','assets/clem12.webp','evg','J’ai perdu ma poche. Pas les alliances. Ma poche.'],
 ['ch','Charles','🥃','temoins','Chupitos : j’en ai réservé un par bar. Il y a 14 bars.'],
 ['mx','Maxime','🧢','temoins','Capture d’écran envoyée à Ambre. Pour son dossier.'],
 ['mg','Margo','💅','temoins','Le bleu-bite n’est PAS une couleur. Je le répète pour la dernière fois.'],
 ['ma','Maëlys','👰','mariee','Tu as encore été ajouté au groupe de l’EVJF. Arrête de lire. 👀'],
 ['ma','Maëlys','👰','mariee','Ma sœur dit que tu es « mignon en fait ». Je n’y crois pas.'],
 ['j','Jade','💐','mariee','Thème EVJF : Hawaï. Si tu le répètes, on passe au thème Djokovic.'],
 ['lu','Luc','🕶️','mariee','J’ai la chemise à fleurs. Toi, le costume marron ?'],
 ['mm','Maman','🏡','famille','Mon chéri, tu as pris un pull ? Il fait 12 degrés à Saragosse.'],
 ['mm','Maman','🏡','famille','J’ai dit au boulanger de Pollestres que tu étais champion de France. Encore.'],
 ['pp','Papa','🏉','famille','Score de l’USAP : on a gagné. Ne le dis pas à Ambre, elle veut que tu ranges ton téléphone.'],
 ['pp','Papa','🏉','famille','Tu te souviens de la dune du Pilat en BMX ? Ta mère, oui. Elle en tremble encore.'],
 ['y','Yohann','💃','evg','Costume de flamenco taille Thomas : trouvé. 💃'],
 ['cy','Cyprien','🗺️','evg','Itinéraire validé : 14 bars, 0 Ferrari.'],
 ['ax','Axel','🏎️','evg','C’est moi qui conduis. Toi, tu fais « box, box, box » en silence.'],
 ['a','Ambre','assets/bride11.webp','roger','Pourquoi il y a une assiette « Roger F. » sur le plan de table ?'],
 ['mm','Maman','🏡','roger','Mon chéri, ton Federer, il mange de tout ? C’est pour le traiteur.'],
 ['c','Clément','assets/clem12.webp','roger','J’ai demandé le tarif de Federer. On peut avoir son cousin. Ou son sac.'],
 ['th','Théo','🎙️','djoko','J’ai mis une blague sur Djokovic dans le discours. Une petite. De quatre minutes.'],
];
let shown=0,closed=0,timer=0,last=-1;
const el=document.createElement('button');el.type='button';el.id='vzNotif';el.setAttribute('aria-live','polite');
el.innerHTML='<span class="nI" aria-hidden="true"></span><span class="nT"><small><span>💬 MESSAGES</span><span>maintenant</span></small><b></b><span></span></span><span class="nX" role="button" aria-label="Fermer la notification">✕</span>';
document.body.appendChild(el);
let cur=null,hideT=0;
function busy(){return document.hidden||document.querySelector('dialog[open]')||document.body.matches('.teaser-active,.f-driving')||document.getElementById('whoModal')||document.getElementById('obModal')||document.getElementById('evgTeaserVid')||document.getElementById('sr61')||document.getElementById('bb71')||(window.__introDone!==true)}
function show(n){
 cur=n;const ic=el.querySelector('.nI');ic.innerHTML='';
 if(/^assets\//.test(n[2])){const im=document.createElement('img');im.src=n[2];im.alt='';ic.appendChild(im)}else ic.textContent=n[2];
 el.querySelector('.nT b').textContent=n[1];el.querySelector('.nT>span').textContent=n[4];
 el.setAttribute('aria-label','Notification de '+n[1]+' : '+n[4]);
 el.classList.add('on');clearTimeout(hideT);hideT=setTimeout(hide,7000);shown++;
 if(navigator.vibrate)try{navigator.vibrate(40)}catch{}
 if(window.EVG_VOIX)setTimeout(()=>EVG_VOIX.evenement('notif',.35),1200);
}
function hide(){el.classList.remove('on')}
el.onclick=e=>{
 if(e.target.closest('.nX')){hide();closed++;if(closed>=3)clearTimeout(timer);return}
 hide();if(cur&&window.openPhone)openPhone(cur[3]);
};
function pick(){
 const st=window.vzPhone?vzPhone.state():{done:{}};
 const pool=N.map((n,i)=>[n,i]).filter(([n,i])=>i!==last);
 const fresh=pool.filter(([n])=>!st.done[n[3]]);const from=fresh.length?fresh:pool;
 const [n,i]=from[Math.floor(Math.random()*from.length)];last=i;return n;
}
function schedule(ms){clearTimeout(timer);if(closed>=3||shown>=6)return;timer=setTimeout(tick,ms)}
function tick(){if(busy()){schedule(20000);return}show(pick());schedule(120000+Math.random()*120000)}
window.vzNotify=function(){show(pick())};
if(!navigator.webdriver)schedule(45000); // pas pendant les tests automatiques
})();
