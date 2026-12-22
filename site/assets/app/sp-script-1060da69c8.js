
(function(){
'use strict';
const $=id=>document.getElementById(id);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clean=n=>String(n).replace(/\s*👑/,'');
const people=()=>PARTICIPANTS.map(clean);
const rnd=n=>Math.floor(Math.random()*n);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k,d){try{const v=localStorage.getItem('sp_'+k);return v?JSON.parse(v):d}catch{return d}},set(k,v){try{localStorage.setItem('sp_'+k,JSON.stringify(v))}catch{}}};
const user=()=>clean(typeof currentUser!=='undefined'?currentUser:'Quelqu’un');
const others=()=>people().filter(p=>p!==user());
const fill=(sel,def)=>{sel.innerHTML=people().map(p=>`<option>${p}</option>`).join('');if(def)sel.value=def};
const chips=(box,list,cur,cb)=>{box.innerHTML='';list.forEach(([k,l])=>{const b=document.createElement('button');b.className='sp-chip'+(k===cur?' on':'');b.textContent=l;b.onclick=()=>{[...box.children].forEach(c=>c.classList.remove('on'));b.classList.add('on');cb(k)};box.appendChild(b)})};
const toast=m=>{try{showToast(m)}catch{}};
const cue=(e,f)=>{try{radio.cue(e,f)}catch{}};

/* ---------- Sons surprise ---------- */
const SURPRISE=['riredamiens','pasbien','malentendu','merdasse','kaaris','risitas','eddy','republique','zemmour','finkielkraut','un-deux-trois','papacito'];
const CAP={risitas:6500,zemmour:6000,finkielkraut:6000,kaaris:6000};
let bag=[],lastAt=0;
function nextId(){if(!bag.length)bag=shuffle(SURPRISE.filter(id=>samples[id]||audioLinks.has(id)));return bag.pop()}
function spSurprise(chance,force){
  if(!radio.enabled||radio.busy)return false;
  try{
    if(!force){ if(Math.random()>=chance||document.hidden||Date.now()-lastAt<6000) return false; if(typeof radio!=='undefined'&&radio.enabled===false) return false; }
    const id=nextId(); lastAt=Date.now(); playViceSound(id);
    if(CAP[id]){const el=currentAudioEl;setTimeout(()=>{if(el&&el===currentAudioEl&&!el.paused){let v=1;const f=setInterval(()=>{v-=.2;if(v<=0){clearInterval(f);try{el.pause()}catch{}}else try{el.volume=v}catch{}},80)}},CAP[id])}
    return true;
  }catch{return false}
}

/* ---------- Nav ---------- */
document.querySelectorAll('#spZone .sp-nav button').forEach(b=>b.onclick=()=>{const t=$('sp-'+b.dataset.sp);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})});

/* ---------- Roue folle ---------- */
const W={
 shooters:{l:'🥃 Shooters',c:['#ff2a85','#9d4edd'],s:[['Tequila','Tequila cul sec. Sel, citron, dignité optionnels.'],['Jäger','Jäger bombe pour toute la table.'],['Vodka','Un shot de vodka, et tu portes un toast à Thomas.'],['Ron','Ron-coca, tu choisis qui trinque avec toi.'],['Sambuca','Sambuca, tu le bois en nommant 3 capitales sans te tromper.'],['Pacharán','Pacharán local : on respecte la tradition navarraise.'],['Mystère','Le barman choisit. Tu ne discutes pas.'],['Bleu Bite','Un Bleu Bite pour toi. Annonce-le avec fierté.'],['Cadeau','Tu offres un shot à la personne de ton choix.'],['Eau','Un verre d’eau. Honte à toi, mais bravo pour la santé.'],['Chupito','Chupito maison : le barman choisit la couleur.'],['Orujo','Orujo de hierbas, cul sec, sans grimace.'],['Licor 43','Licor 43 : tu le dégustes en fermant les yeux.'],['Anís','Anís del Mono. Tu imites le singe avant de boire.'],['Tequila x2','Deux tequilas : une pour toi, une pour Thomas.'],['Mezcal','Mezcal fumé. Tu racontes ce que ça t’évoque.'],['Rhum arrangé','Rhum arrangé, et tu trinques avec un inconnu.'],['Gin','Shot de gin. Tu cites trois plantes, sinon tu recommences.'],['Whisky','Whisky sec. Tu prends l’accent écossais pour commander.'],['Calimocho','Calimocho : vin rouge et Coca. Oui, vraiment.'],['Sangría','Verre de sangría cul sec, fruits compris.'],['Vermut','Un vermut de grifo, comme les anciens.'],['Tinto','Tinto de verano : tu le bois d’une traite.'],['B52','B52. Tu comptes à rebours avant de boire.'],['Kamikaze','Kamikaze : tu cries ton nom de guerre avant.'],['Cerveau','Shot « cerveau ». Tu le bois sans le regarder.'],['Tabasco','Shot avec une goutte de Tabasco. Courage.'],['Main faible','Shot au choix, mais bu de la main faible.'],['Sans mains','Shot posé sur la table, bu sans les mains.'],['À deux','Bras croisés avec ton voisin : shot en duo.'],['Cascade','Toute la table boit en cascade, tu lances.'],['Aveugle','Yeux fermés : tu devines ce que tu bois.'],['Parrain','Tu choisis un parrain : il boit le même shot que toi.'],['Roi','Tu es le roi du tour : tu désignes deux buveurs.'],['Double','Double dose. Tu ne discutes pas.'],['Joker','Joker : tu refiles ton shot à qui tu veux.'],['Le marié','Thomas boit à ta place. Il te remerciera.'],['Tournée','Shot pour tout le monde, c’est toi qui régales.'],['Le plus jeune','Le plus jeune de la table boit avec toi.'],['Le plus vieux','Le doyen boit avec toi, par respect.'],['Voisins','Tes deux voisins trinquent et boivent avec toi.'],['Cul sec','Tu finis ton verre actuel. Maintenant.'],['Jarra','Tu partages une jarra avec la personne en face.'],['Pacharán x2','Deux pacharáns : un pour toi, un pour le barman s’il accepte.'],['Pause','Pause santé : un grand verre d’eau et une tapa.'],['Ace','Ace ! Tu sers un shot, avec ou sans alcool, à qui tu veux. Il n’a pas le droit de le renvoyer.'],['Sans alcool','Régime Federer : un verre d’eau, bu avec élégance, le petit doigt levé.'],['Djoko','Un shot à la santé de Djokovic. Thomas a le droit de se boucher les oreilles.']]},
 gages:{l:'😈 Gages',c:['#00f0ff','#9d4edd'],s:[['Danse','Danse 20 secondes sur le comptoir… ou à côté, on sera indulgents.'],['Compliment','Fais un compliment sincère à un inconnu.'],['Accent','Tu parles avec l’accent de ton choix pendant 10 minutes.'],['Chanson','Tu chantes le refrain de ce que le groupe choisit.'],['Statue','Tu restes en statue 30 secondes dans la rue.'],['Selfie','Selfie avec le premier inconnu qui accepte.'],['Espagnol','Tu commandes le prochain verre en espagnol, sans aide.'],['Cri','Tu cries « ¡Viva Thomas! » dehors.'],['Mime','Tu mimes un film, le premier à trouver offre un shot.'],['Fierté','Tu racontes ton pire date, version longue.'],['Sérénade','Tu chantes une sérénade à Thomas, un genou à terre.'],['Pompes','Dix pompes, ici, maintenant. Le groupe compte.'],['Flamenco','Vingt secondes de flamenco, avec les claquements de mains.'],['Torero','Tu fais le torero, ton voisin fait le taureau.'],['Pub','Tu vends ton verre comme dans une pub télé.'],['Présentateur','Tu présentes chaque membre du groupe comme au JT.'],['Robot','Tu parles et bouges comme un robot pendant 5 minutes.'],['Chuchoteur','Tu ne parles qu’en chuchotant jusqu’au prochain bar.'],['Rime','Tout ce que tu dis doit rimer pendant 5 minutes.'],['Sans oui','Interdit de dire oui ou non pendant 10 minutes.'],['Poète','Tu improvises un poème sur le foie de Thomas.'],['Autographe','Tu demandes un autographe à un inconnu.'],['Photo groupe','Tu demandes à un passant une photo de groupe, en espagnol.'],['Toast','Tu portes un toast debout sur ta chaise.'],['Imitation','Tu imites un membre du groupe, les autres devinent.'],['Défilé','Tu traverses le bar comme sur un podium de mode.'],['Câlin','Câlin collectif : c’est toi qui le lances.'],['Karaoké','Tu chantes le dernier son de ton téléphone, a cappella.'],['Coiffure','Le groupe choisit ta coiffure pour une heure.'],['Lunettes','Tu gardes des lunettes de soleil à l’intérieur pendant 20 minutes.'],['Serveur','Tu sers tout le monde pendant une tournée.'],['Macarena','Tu danses la Macarena en entier.'],['Chenille','Tu lances une chenille dans le bar.'],['Guide','Tu inventes l’histoire du bâtiment d’en face, façon guide.'],['Barman','Tu remercies le barman avec un discours de 20 secondes.'],['Tchin','Tu trinques avec trois inconnus.'],['Surnom','Le groupe te donne un surnom, valable toute la soirée.'],['Slow','Tu danses un slow avec Thomas pendant 30 secondes.'],['Haka','Tu lances un haka, le groupe suit.'],['Météo','Tu présentes la météo de Saragosse, cartes imaginaires à l’appui.'],['Prof','Tu expliques les règles du karting comme un prof de CM2.'],['Commentaire','Tu commentes chaque gorgée de ton voisin, façon documentaire.'],['Compliments','Un compliment à chaque membre du groupe, sans te répéter.'],['Danse solo','Dix secondes de danse solo, sans musique.'],['Dos à dos','Tu finis ton verre dos à dos avec ton voisin.'],['Federer','Tu mimes le revers de Federer. Thomas note, avec larmes si possible.'],['Djokovic','Tu défends Djokovic pendant 30 secondes devant Thomas. Bon courage.'],['Wimbledon','Tout le monde se tait. Tu annonces « Quiet please » et tu sers un verre comme un ace.']]},
 punitions:{l:'💀 Punitions',c:['#ff7b00','#d00'],s:[['Tournée','Tu payes la prochaine tournée de caña.'],['Portage','Tu portes le sac de Thomas jusqu’au prochain bar.'],['Chauffeur','Tu es le guide officiel jusqu’au prochain bar.'],['Silence','Tu ne dis plus un mot pendant 5 minutes.'],['Main gauche','Tu bois uniquement de la main faible jusqu’à minuit.'],['Photographe','Tu es photographe officiel pendant 1 h.'],['Rire','Tu dois rire à toutes les blagues pendant 10 minutes.'],['Serviteur','Tu es le serviteur de Thomas pendant 15 minutes.'],['Avance','Tu fais passer ton tour. Ce sera double au prochain.'],['Gracié','Gracié ! Mais personne ne l’oubliera.'],['Ramasseur','Tu es ramasseur de balles : tu rapportes tout ce que Thomas fait tomber pendant 20 minutes.']]},
 roles:{l:'🎭 Rôles',c:['#ffd166','#ff2a85'],s:[['Journaliste','Pendant 15 min, tu interviewes tout le monde comme un reporter.'],['Avocat','Tu défends Thomas à chaque accusation.'],['Espion','Tu parles à voix basse, partout.'],['Maire','Tu fais un discours officiel à chaque arrivée dans un bar.'],['Touriste','Tu poses des questions de touriste perdu.'],['Chef','Tu commandes pour tout le monde.'],['Fan','Tu es le fan n°1 de la personne à ta gauche.'],['Commentateur','Tu commentes la soirée comme un match de foot.'],['Grand-père','Tu te plains de tout, façon papi.'],['Garde du corps','Tu protèges Thomas comme un agent secret.'],['Agent Roger','Tu es l’agent de Federer : tu refuses toutes les invitations de Thomas, poliment.'],['Fan de Djoko','Tu soutiens Djokovic pendant 15 min. Thomas a le droit de t’ignorer.']]},
 bleu:{l:'🔵 Bleu Bite',c:['#0b57ff','#00f0ff'],s:[['Bleu clair','Tu gagnes un point de bleu. Montre-le à tout le monde.'],['Bleu azur','Tu fais boire un Bleu Bite à celui de ton choix.'],['Bleu métal','« Bleu métal, bleu bite ! » : tout le groupe répète.'],['Bleu électrique','Tu bois un Bleu Bite à vitesse éclair.'],['Bleu nuit','Tu portes un toast en bleu.'],['Suprême','Tu es le Bleu Bite Suprême du tour. Pose-toi.'],['Doublé','Deux Bleu Bite, un pour toi, un pour ton voisin.'],['Raté','Tu rates ton tour, mais tu paies un verre bleu.'],['Hymne','Tu lances le chant du Bleu Bite.'],['Neutre','Pas de bleu cette fois. Respire.'],['Bleu Roger','Plus bleu que le bandeau de Federer. Tu trinques avec Thomas, « à Roger ! »']]},
 espanol:{l:'🇪🇸 Español',c:['#d00','#ffd166'],s:[['Una caña','Tu commandes « una caña, por favor » à voix haute.'],['Gracias','Tu remercies le barman en espagnol, fièrement.'],['¿Dónde?','Tu demandes les toilettes en espagnol.'],['Cerveza','Tu portes un toast : « ¡Salud, Thomas ! »'],['Tapas','Tu commandes des tapas pour le groupe.'],['Adiós','Tu dis adiós à tout le bar en partant.'],['Fiesta','Tu cries « ¡Fiesta! » en levant ton verre.'],['Amigo','Tu dis « amigo » à chaque phrase pendant 5 minutes.'],['La cuenta','Tu demandes l’addition en espagnol.'],['Olé','Tu fais un « Olé » avec le geste, bien sûr.'],['¿Federer?','Tu demandes au barman : « ¿Ha llamado Federer? » Avec sérieux.']]},
 victime:{l:'👤 Victime',c:['#9d4edd','#00f0ff'],s:null}
};
let wCat='shooters',wRot=0,wBusy=false;
const wcv=$('spWheelCv'),wctx=wcv.getContext('2d');
function wSegs(){const w=W[wCat];if(w.s)return w.s.length>10?shuffle(w.s).slice(0,10):w.s;const p=people();return shuffle(p).slice(0,10).map(n=>[n,'La victime du tour, c’est '+n+'. Le groupe décide du gage.']);}
let wSeg=wSegs();
function wDraw(){const n=wSeg.length,r=300,a=2*Math.PI/n,c=W[wCat].c;wctx.clearRect(0,0,600,600);wctx.save();wctx.translate(r,r);wctx.rotate(wRot);
  for(let i=0;i<n;i++){wctx.beginPath();wctx.moveTo(0,0);wctx.arc(0,0,r,i*a,(i+1)*a);wctx.fillStyle=i%2?c[0]:c[1];wctx.fill();wctx.strokeStyle='#130f26';wctx.lineWidth=4;wctx.stroke();
   wctx.save();wctx.rotate(i*a+a/2);wctx.fillStyle='#fff';wctx.font='bold 34px sans-serif';wctx.textAlign='right';wctx.textBaseline='middle';wctx.shadowColor='#000';wctx.shadowBlur=4;wctx.fillText(wSeg[i][0].slice(0,13),r-24,0);wctx.restore()}
  wctx.beginPath();wctx.arc(0,0,38,0,7);wctx.fillStyle='#130f26';wctx.fill();wctx.strokeStyle='#ffd166';wctx.lineWidth=6;wctx.stroke();wctx.restore()}
function wSet(k){wCat=k;wSeg=wSegs();wDraw();$('spWheelOut').textContent='Catégorie : '+W[k].l+'. Tourne !'}
chips($('spWheelChips'),Object.entries(W).map(([k,v])=>[k,v.l]),wCat,wSet);wDraw();
$('spWheelGo').onclick=()=>{if(wBusy)return;wBusy=true;$('spWheelGo').disabled=true;cue('wheel',true);
  wSeg=wSegs();wDraw();
  const n=wSeg.length,a=2*Math.PI/n,win=rnd(n);
  // pointeur en haut (angle -PI/2) : le milieu du segment win doit s'y trouver
  const target=-Math.PI/2-(win+.5)*a, base=wRot%(2*Math.PI);
  let delta=target-base;while(delta<0)delta+=2*Math.PI;delta+=2*Math.PI*(reduce?1:5);
  const start=wRot,dur=reduce?300:4200,t0=performance.now();
  (function f(t){const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);wRot=start+delta*e;wDraw();if(p<1)requestAnimationFrame(f);else{wBusy=false;$('spWheelGo').disabled=false;
    $('spWheelOut').innerHTML='<b>'+wSeg[win][0]+'</b><br>'+wSeg[win][1];spSurprise(.5)}})(t0);
};

/* ---------- Duel au shot ---------- */
fill($('spDA'),user());fill($('spDB'));$('spDB').selectedIndex=($('spDA').selectedIndex+1)%people().length;
const dScore={};let dState='idle',dT=0,dTimer=null;
const dPads={a:$('spPadA'),b:$('spPadB')};
function beep(f,d){if(!radio.enabled)return;try{const c=radio.context();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.value=.15;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+d)}catch{}}
function dTally(){$('spDOut').innerHTML=Object.entries(dScore).map(([n,v])=>n+' : <b>'+v+'</b>').join(' · ')||''}
function dEnd(loser,msg){dState='idle';clearTimeout(dTimer);const names={a:$('spDA').value,b:$('spDB').value};const win=loser==='a'?'b':'a';
  dScore[names[win]]=(dScore[names[win]]||0)+1;
  dPads[loser].classList.add('lose');dPads[loser].classList.remove('go');
  $('spDOut').innerHTML='<b>'+names[win]+'</b> gagne, façon Federer. <b>'+names[loser]+'</b> boit ! '+msg+'<div class="sp-tally">'+Object.entries(dScore).map(([n,v])=>'<span>'+n+' : '+v+'</span>').join('')+'</div>';
  $('spDGo').disabled=false;cue('lost')}
$('spDGo').onclick=()=>{if($('spDA').value===$('spDB').value){toast('Choisis deux personnes différentes.');return}
  dState='wait';$('spDGo').disabled=true;Object.values(dPads).forEach(p=>p.classList.remove('go','lose'));$('spDOut').textContent='Doigts prêts… ne tapez PAS avant le signal.';beep(220,.12);
  dTimer=setTimeout(()=>{dState='go';dT=performance.now();Object.values(dPads).forEach(p=>p.classList.add('go'));beep(880,.25);$('spDOut').innerHTML='<b>¡FUEGO!</b>'},1500+Math.random()*3500)};
['a','b'].forEach(k=>{const h=e=>{e.preventDefault();if(dState==='wait')dEnd(k,'Trop tôt, faute de pied !');else if(dState==='go'){const ms=Math.round(performance.now()-dT);const other=k==='a'?'b':'a';dEnd(other,'Réaction de '+ms+' ms.')}};dPads[k].addEventListener('pointerdown',h)});
$('spDReset').onclick=()=>{for(const k in dScore)delete dScore[k];$('spDOut').textContent='Scores remis à zéro.'};

/* ---------- Roulette des verres ---------- */
let rN=6,rBleu=0,rOpen=[],rTurn=0,rOrder=[];
chips($('spRChips'),[[4,'4 verres'],[6,'6 verres'],[8,'8 verres']],6,k=>{rN=+k;rNew()});
function rRender(){const g=$('spGlasses');g.innerHTML='';for(let i=0;i<rN;i++){const b=document.createElement('button');b.className='sp-glass';b.textContent='🥃';b.disabled=rOpen.includes(i)||rDone;b.onclick=()=>rPick(i);if(rOpen.includes(i)){b.classList.add('out');b.textContent=i===rBleu?'🔵':'✔'}g.appendChild(b)}}
let rDone=false;
function rWho(){return rOrder[rTurn%rOrder.length]}
function rNew(){rBleu=rnd(rN);rOpen=[];rDone=false;rOrder=shuffle(people());rTurn=0;rRender();$('spROut').innerHTML='À <b>'+rWho()+'</b> de choisir un verre.'}
function rPick(i){if(rDone)return;rOpen.push(i);if(i===rBleu){rDone=true;[...Array(rN).keys()].forEach(k=>{if(!rOpen.includes(k))rOpen.push(k)});rRender();$('spGlasses').children[i].classList.remove('out');$('spGlasses').children[i].classList.add('bleu');$('spGlasses').children[i].textContent='🔵';
  $('spROut').innerHTML='🔵 <b>'+rWho()+'</b> a pris le verre bleu ! Cul sec, ou gage au choix du groupe.';cue('blue',true)}
  else{const w=rWho();rTurn++;rRender();$('spROut').innerHTML='✔ '+w+' est sauf : balle de match sauvée. À <b>'+rWho()+'</b>.'}}
rNew();$('spRNew').onclick=rNew;

/* ---------- Mot interdit ---------- */
const WORDS=['Thomas','Mariage','Bière','Femme','Ouais','Bleu','Alors','Genre','Voilà','Merci','Police','Demain','Fiancée','Frérot','Mec','Franchement','Saragosse','Karting','Mdr','Vraiment','Shot','Verre','Santé','Tournée','Caña','Tapas','Bar','Boire','Fête','Soirée','Vodka','Tequila','Whisky','Pinte','Cocktail','Barman','Addition','Taxi','Hôtel','Téléphone','Photo','Dormir','Fatigué','Faim','Toilettes','Où','Quoi','Quand','Pourquoi','Non','Oui','Moi','Toi','Frère','Gros','Wesh','Putain','Sérieux','Carrément','Grave','Trop','Chaud','Froid','Bon','Bien','Top','Ok','Stylé','Bref','Du coup','En vrai','De ouf','Tranquille','Espagne','Espagnol','Gracias','Hola','Amigo','Fiesta','Témoin','Mariée','Alliance','Église','Belle-mère','Enfant','Travail','Boulot','Argent','Foot','Rugby','Voiture','Hier','Maintenant','Encore','Allez','Attends','Regarde','Jamais','Toujours','Bite','Federer','Roger','Djokovic','Tennis'];
let fMin=10,fTimer=null;
chips($('spFChips'),[[5,'5 min'],[10,'10 min'],[20,'20 min']],10,k=>fMin=+k);
const fT=()=>store.get('forbid',{});
function fTally(){const t=store.get('forbidTally',{}),box=$('spFPlayers');box.replaceChildren();people().forEach(p=>{const b=document.createElement('button');b.type='button';const n=document.createElement('span');n.textContent=p;const c=document.createElement('b');c.textContent=t[p]||0;b.append(n,c);b.onclick=()=>{if(!fT().end){toast('Lance d’abord un mot.');return}const tt=store.get('forbidTally',{});tt[p]=(tt[p]||0)+1;store.set('forbidTally',tt);fTally();toast(p+' a dit le mot interdit : il boit !');cue('forbidden')};box.appendChild(b)})}
function fTick(){const s=fT();if(!s.end){$('spFWord').textContent='Appuie sur « Nouveau mot »';$('spFWord').style.fontSize='26px';$('spFTimer').textContent='';$('spFBar').style.width='0';return}$('spFWord').style.fontSize='';const left=s.end-Date.now();
  $('spFWord').textContent=s.word.toUpperCase();
  if(left<=0){clearInterval(fTimer);$('spFTimer').textContent='Terminé ! Les survivants sont des légendes.';store.set('forbid',{});cue('police',true);return}
  const m=Math.floor(left/60000),sec=Math.floor(left%60000/1000);$('spFTimer').textContent='Reste '+m+':'+String(sec).padStart(2,'0');$('spFBar').style.width=Math.max(0,left/((s.end-(s.start||s.end-fMin*60000)))*100)+'%'}
function fStart(){clearInterval(fTimer);fTick();fTimer=setInterval(fTick,1000)}
$('spFGo').onclick=()=>{store.set('forbid',{word:($('spFCustom').value.trim()||pick(WORDS)),start:Date.now(),end:Date.now()+fMin*60000});fStart();cue('quiet',true)};
$('spFStop').onclick=()=>{store.set('forbid',{});clearInterval(fTimer);fTick()};
$('spFReset').onclick=()=>{store.set('forbidTally',{});fTally()};
if(fT().end)fStart();fTally();

/* ---------- Doigt de la honte ---------- */
const QS=['dormir dans la rue ce soir','finir à poil dans une fontaine','pleurer pendant le mariage de Thomas','oublier son téléphone dans un bar','draguer un videur','se perdre en ville avec un plan','tomber amoureux d’une serveuse','finir en garde à vue','raconter sa vie à un inconnu','manquer le train du retour','se faire virer d’une boîte','pleurer devant une pub','parler espagnol sans le savoir','dire oui à un shot suspect','finir sur le comptoir en dansant','cacher la vérité à sa mère','se faire offrir un verre par un vieux','envoyer un texto à son ex','porter la même chemise trois jours','casser le karting','ronfler comme un tracteur','se déguiser sans qu’on lui demande','payer pour tout le monde en croyant bien faire','finir président du bar','épouser la première personne rencontrée','se faire tatouer pour un pari','chanter faux et très fort','ne pas se souvenir de la nuit','arriver en retard à son propre EVG','devenir célèbre pour de mauvaises raisons','inviter Federer à son mariage avant ses parents','pleurer en revoyant la finale de Wimbledon 2019','quitter l’église si Federer rappelle','applaudir Djokovic en cachette'];
let qBag=[];
$('spGGo').onclick=()=>{if(!qBag.length)qBag=shuffle(QS);const q=qBag.pop();const o=$('spGOut');let c=3;$('spGGo').disabled=true;cue('countdown',true);
  o.innerHTML='Qui est le plus susceptible de… <b>'+q+'</b> ?';
  const iv=setInterval(()=>{if(c>0){o.innerHTML='Qui est le plus susceptible de… <b>'+q+'</b> ?<div class="sp-big">'+c+'</div>';c--}else{clearInterval(iv);o.innerHTML='Qui est le plus susceptible de… <b>'+q+'</b> ?<div class="sp-big">👉 POINTEZ !</div>';beep(900,.3);$('spGGo').disabled=false;spSurprise(.5)}},900)};

/* ---------- Mission secrète ---------- */
const MIS=['Fais dire « Thomas » à un inconnu sans lui demander.','Fais boire un verre à quelqu’un qui n’est pas du groupe.','Obtiens le numéro du barman (ou fais semblant, avec preuve).','Fais un selfie avec un policía.','Fais crier « Viva España » à un groupe étranger.','Fais rire un inconnu avec une blague en espagnol.','Fais-toi offrir un shot par quelqu’un d’extérieur.','Organise une photo de groupe avec 5 inconnus.','Chante dans un bar, au moins 10 secondes.','Prononce le mot « karting » dix fois dans une conversation.','Imite Thomas sans qu’il le sache.','Convaincs quelqu’un d’échanger son chapeau, sa casquette ou son écharpe.','Fais un toast officiel à un inconnu au nom du groupe.','Obtiens un compliment sur ta tenue.','Fais applaudir un bar entier.','Danse avec un inconnu cinq secondes.','Dis « mi amigo Thomas » à un touriste.','Raconte à quelqu’un que Thomas est un ancien pilote, avec sérieux.','Fais croire à Thomas qu’un inconnu ressemble à Federer.','Glisse « Djokovic, quel joueur » trois fois dans la soirée sans te faire prendre par Thomas.','Fais dire à un Espagnol que Nadal était meilleur que Federer. Devant Thomas.'];
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)};
const day=()=>new Date().toISOString().slice(0,10);
const mState=()=>store.get('mission',{});
let mHold=null;
function mIdx(){const s=mState();const k=user()+day();return(hash(k)+(s.key===k?s.skip||0:0))%MIS.length}
function mShow(){$('spMOut').innerHTML='<b>Mission pour '+user()+' :</b><br>'+MIS[mIdx()]}
function mHide(){$('spMOut').textContent='Maintiens ce cadre appuyé pour révéler ta mission.'}
const mo=$('spMOut');
mo.addEventListener('pointerdown',e=>{e.preventDefault();mShow();spSurprise(.25)});
['pointerup','pointerleave','pointercancel'].forEach(ev=>mo.addEventListener(ev,mHide));
mo.addEventListener('contextmenu',e=>e.preventDefault());
function mTally(){const t=store.get('missionDone',{});$('spMTally').innerHTML=Object.entries(t).map(([n,v])=>'<span>'+n+' : '+v+' ✅</span>').join('')}
$('spMDone').onclick=()=>{const t=store.get('missionDone',{});t[user()]=(t[user()]||0)+1;store.set('missionDone',t);mTally();toast('Mission accomplie, '+user()+' !');cue('win',true);setTimeout(()=>spSurprise(.5),800)};
$('spMSkip').onclick=()=>{const k=user()+day(),s=mState();store.set('mission',{key:k,skip:(s.key===k?s.skip||0:0)+1});toast('Nouvelle mission : tu bois 1 shot de pénalité.');mHide()};
mTally();

/* ---------- Alerte Policía ---------- */
const ORD=['Mains sur le comptoir et lâche ce Bleu Bite !','Vous avez le droit de rester silencieux. Pas de danser.','Excès de swag détecté. Un shot d’amende.','On a reçu une plainte : trop de bonne humeur.','Qui a lancé le chant ? Avouez.','Contrôle d’alcoolémie : soufflez dans la caña.','Le marié est en fuite, tout le monde est complice.','Circulez, il n’y a rien à voir (sauf Thomas).','Ça sent l’EVG ici. Présentez vos excuses.'];
let copsTimer=null;
function copsClose(){clearTimeout(copsTimer);$('spCops').classList.remove('on');try{stopAllBoardSounds()}catch{}}
$('spPGo').onclick=()=>{$('spCopsTxt').textContent=pick(ORD);$('spCops').classList.add('on');try{playPoliceSiren()}catch{};clearTimeout(copsTimer);copsTimer=setTimeout(()=>{copsClose();spSurprise(.4)},8000)};
$('spCopsX').onclick=()=>{copsClose();spSurprise(.4)};

/* ---------- Espagnol de survie ---------- */
const ES=[['Una caña, por favor','ouna ca-gna, por fa-vor','Une bière pression, s’il vous plaît'],['Otra ronda','o-tra ron-da','Une autre tournée'],['¡Azul polla!','a-ssoul po-ya','Bleu bite ! Le cri de guerre officiel du week-end'],['Estoy azul nivel cinco','ès-toï a-ssoul ni-bèl ssin-ko','Je suis bleu niveau 5 (bleu-bite atteint)'],['Acabé ciego perdido','a-ka-bé ssié-go pèr-di-do','J’ai fini noir (mot à mot : aveugle et perdu)'],['¿Dónde puedo comprar poppers?','don-dé poué-do com-prar po-pèrs','Où je peux acheter du poppers ? (à ne PAS demander au Pilar)'],['¡Hala Madrid!','a-la ma-drid','Vive le Real Madrid ! Gage : Thomas, fan du Barça, doit le crier dans un bar'],['¡Visca el Barça!','bis-ka el bar-ssa','Vive le Barça ! En catalan, comme le cœur de Thomas'],['¡Aúpa USAP!','a-ou-pa ou-ssap','Allez l’USAP ! Personne ne connaît ici, crie plus fort'],['No me hables de Djokovic','no mé a-blèss dé djo-ko-vitch','Ne me parle pas de Djokovic. Jamais.'],['¿Ha visto a Federer? Lo espero para la boda','a bis-to a fé-dé-rèr, lo ès-pé-ro pa-ra la bo-da','Vous avez vu Federer ? Je l’attends pour le mariage'],['Federer es muy caro, viene mi primo','fé-dé-rèr èss mouille ka-ro, bié-né mi pri-mo','Federer est trop cher, c’est mon cousin qui vient'],['Soy bajito pero fuerte','soï ba-hi-to pé-ro fouèr-té','Je suis petit mais costaud'],['Fui campeón de Francia de BMX','foui cam-pé-on dé fran-ssia dé bé-é-mé-é-kiss','J’ai été champion de France de BMX (il avait 12 ans)'],['Me llaman Mango de Cojones Tom','mé ya-mane man-go dé co-ho-nèss tom','On m’appelle Manche à Couille Thom'],['¿Tienen tarjeta de fidelidad?','tié-nène tar-hé-ta dé fi-dé-li-dad','Vous avez une carte de fidélité ? (réflexe Paradise)'],['Llévame al Central','yé-ba-mé al ssèn-tral','Emmène-moi au Central. Le taxi : « ¿Argelès? Son 500 kilómetros »'],['Box, box, box','box box box','Pareil en espagnol. Thomas le crie à chaque rond-point'],['Trabajo en un hotel, te hago descuento','tra-ba-ho ène oun o-tèl, té a-go dès-couèn-to','Je bosse dans un hôtel, je te fais une réduc (technique de Thomas)'],['Mi perra se llama Aïoli','mi pè-ra sé ya-ma a-yo-li','Ma chienne s’appelle Aïoli. Comme la sauce, oui.'],['Mi novia me vigila por el móvil','mi no-bia mé bi-hi-la por el mo-bil','Ma copine me surveille sur le téléphone'],['Me caso el 13 de marzo','mé ka-sso el tré-ssé dé mar-sso','Je me marie le 13 mars (à dire avant chaque shot)'],['Un chupito para el novio, que paga él','oun tchou-pi-to pa-ra el no-bio, ké pa-ga él','Un shot pour le marié, c’est lui qui paie'],['Mi testigo ha perdido los anillos','mi tès-ti-go a pèr-di-do los a-ni-yos','Mon témoin a perdu les alliances (Clément, évidemment)'],['Lo siento, señor policía, es mi despedida','lo ssièn-to sé-gnor po-li-ssi-a, èss mi dès-pé-di-da','Désolé monsieur l’agent, c’est mon EVG'],['¿Esto es un kebab o una tapa?','ès-to èss oun ké-bab o ou-na ta-pa','C’est un kebab ou une tapa ? (question existentielle de 4 h)'],['¿Dónde está mi pantalón?','don-dé ès-ta mi pan-ta-lon','Où est mon pantalon ? (dimanche matin)'],['¿Me hace una foto con el Pilar?','mé a-ssé ou-na fo-to kon el pi-lar','Vous me prenez en photo avec le Pilar ?'],['¿Dónde están los baños?','don-dé esse-tane los ba-gnos','Où sont les toilettes ?'],['La cuenta, por favor','la couen-ta','L’addition, s’il vous plaît'],['¡Salud!','sa-loud','Santé !'],['Eres muy guapo','é-rèsse mouille gwa-po','Tu es très beau'],['Estoy de despedida de soltero','es-toï dé dès-pé-di-da dé sol-té-ro','Je suis à un enterrement de vie de garçon'],['El novio paga','el no-vio pa-ga','Le futur marié paie'],['¿Dónde está la fiesta?','don-dé es-ta la fiès-ta','Où est la fête ?'],['No hablo español','no a-blo es-pa-gnol','Je ne parle pas espagnol'],['¡Viva el novio!','vi-va el no-vio','Vive le marié !'],['Me he perdido','mé é pèr-di-do','Je suis perdu']];
$('spSList').innerHTML=ES.map((p,i)=>`<div class="sp-phr"><div><b>${p[0]}</b><em>${p[1]}</em><small>${p[2]}</small></div><button data-i="${i}" aria-label="Écouter">🔊</button></div>`).join('');
$('spSList').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(!('speechSynthesis' in window)){toast('Pas de voix sur ce téléphone.');return}
  const u=new SpeechSynthesisUtterance(ES[+b.dataset.i][0]);u.lang='es-ES';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u);
  if(!speechSynthesis.getVoices().some(v=>/^es/i.test(v.lang)))toast('Pas de voix espagnole détectée, lis la phonétique.');void 0};

/* ---------- Madame Irma ---------- */
fill($('spIWho'),'Thomas');
const IA=['Ce soir','Dans une heure','Avant minuit','Demain matin','Pendant le dîner'],IB=['un inconnu','un barman','un policía','un touriste','le vigile','un sosie de Federer','un fan de Djokovic'],IC=['te prendra pour un mannequin','te demandera ta recette de mojito','t’offrira un shot sans raison','te filmera à ton insu','te proposera un job','chantera ton prénom'],ID=['Évite le bleu.','Surveille ton portefeuille.','Ne dis jamais non à une tapa.','Le karting te sera fatal (pour ton ego).','Un shot de trop sera ton destin.','Federer ne viendra pas au mariage. Les astres sont formels, son agent aussi.','Je vois un homme en blanc à Wimbledon… ce n’est pas toi.'];
$('spIGo').onclick=()=>{const n=$('spIWho').value;$('spIOut').innerHTML='🔮 <b>'+n+'</b>, '+pick(IA).toLowerCase()+', '+pick(IB)+' '+pick(IC)+'.<br><i>'+pick(ID)+'</i>';cue('oracle',true)};

/* ---------- Alibi express ---------- */
const AA=['Mon téléphone est presque mort','Le bar était blindé','Je suis avec les gars','On a raté le bus','Thomas a perdu ses clés','Je cherche un taxi','On a croisé quelqu’un qui ressemblait à Federer','Ils repassent Wimbledon 2019 au bar'],AB=['je rentre un peu plus tard','ne m’attends pas','je te rappelle demain','je suis encore en ville','tout va bien'],AC=['Ne t’inquiète pas.','Je t’aime, bisous.','Promis, je suis sage.','Je t’envoie une photo du monument.','Dis bonne nuit à la maison.'];
$('spAGo').onclick=()=>{$('spAOut').textContent=pick(AA)+', '+pick(AB)+'. '+pick(AC);cue('alibi',true)};
$('spACopy').onclick=()=>{const t=$('spAOut').textContent;try{navigator.clipboard.writeText(t).then(()=>toast('Texto copié.'),()=>toast('Copie impossible.'))}catch{toast('Copie impossible.')}};

/* ---------- Ne pas appuyer ---------- */
let bN=0;
$('spBig').onclick=()=>{bN++;cue(bN%3===0?'roast':'chaos',true);$('spBOut').textContent=bN+' pression'+(bN>1?'s':'')+(bN>=10?'. Même Djokovic a plus de retenue.':bN>=5?'. On te surveille.':'. Aïe.')};

window.sp={surprise:spSurprise};
})();

