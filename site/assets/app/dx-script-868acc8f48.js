
(function(){
'use strict';
const $=id=>document.getElementById(id);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clean=n=>String(n).replace(/\s*👑/,'');
const people=()=>PARTICIPANTS.map(clean);
const me=()=>clean(typeof currentUser!=='undefined'?currentUser:'Quelqu’un');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k,d){try{const v=localStorage.getItem('dx_'+k);return v?JSON.parse(v):d}catch{return d}},set(k,v){try{localStorage.setItem('dx_'+k,JSON.stringify(v))}catch{}}};
const toast=m=>{try{showToast(m)}catch{}};
const buzz=p=>{try{if(navigator.vibrate)navigator.vibrate(p)}catch{}};
const sound=c=>{try{if(window.sp)window.sp.surprise(c)}catch{}};
const fill=(sel,def)=>{sel.replaceChildren(...people().map(p=>new Option(p)));if(def)sel.value=def};

/* ---------- Test de sobriété ---------- */
const arena=$('dxArena'),dot=$('dxDot');
let sOn=false,sEnd=0,sHits=0,sMiss=0,sMove=null,sTick=null;
const VERDICTS=[[150,'Sobre comme un chameau. C’est louche : reprends un verre.'],[100,'Joyeux mais opérationnel. Tu peux commander la suite.'],[60,'Pompette confirmé. Une caña d’eau, et on en reparle.'],[30,'Bourré certifié. Quelqu’un lui confisque son téléphone.'],[0,'Épave. Appelez un taxi, et sa mère.']];
function sScore(){return Math.max(0,sHits*10-sMiss*5)}
function sVerdict(score){return VERDICTS.find(v=>score>=v[0])[1]}
function sPlace(){const size=Math.max(34,58-sHits*2),w=arena.clientWidth-size,h=arena.clientHeight-size;dot.style.width=dot.style.height=size+'px';dot.style.left=Math.round(Math.random()*w)+'px';dot.style.top=Math.round(Math.random()*h)+'px';clearTimeout(sMove);sMove=setTimeout(sPlace,Math.max(420,900-sHits*30))}
function sTally(){const t=store.get('sober',{});const rows=Object.entries(t).sort((a,b)=>b[1]-a[1]);$('dxSTally').replaceChildren(...rows.map(([n,s],i)=>{const el=document.createElement('span');el.textContent=(i===0?'🏆 ':'')+n+' · '+s+' pts';return el}))}
function sFinish(){sOn=false;clearTimeout(sMove);clearInterval(sTick);arena.classList.remove('on');$('dxSGo').disabled=false;$('dxSTime').textContent='0,0 s';
  const score=sScore(),t=store.get('sober',{}),n=me(),best=!(n in t)||score>t[n];if(best){t[n]=score;store.set('sober',t)}
  $('dxSOut').textContent=n+' : '+score+' pts ('+sHits+' touché'+(sHits>1?'s':'')+', '+sMiss+' raté'+(sMiss>1?'s':'')+'). '+sVerdict(score)+(best?' Record perso !':'');
  sTally();buzz([60,40,60]);sound(.5)}
$('dxSGo').onclick=()=>{if(sOn)return;sOn=true;sHits=0;sMiss=0;sEnd=Date.now()+10000;arena.classList.add('on');$('dxSGo').disabled=true;$('dxSOut').textContent='Vise le point bleu !';sPlace();
  sTick=setInterval(()=>{const left=sEnd-Date.now();if(left<=0)return sFinish();$('dxSTime').textContent=(left/1000).toFixed(1).replace('.',',')+' s'},100)};
dot.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(!sOn)return;sHits++;buzz(10);sPlace()});
arena.addEventListener('pointerdown',()=>{if(sOn)sMiss++});
sTally();

/* ---------- Machine à gages ---------- */
const ACTS=['offre un shot à','fait un câlin de 10 secondes à','porte sur son dos','chante une sérénade à','échange son t-shirt avec','déclare sa flamme à','devient le garde du corps de','demande en mariage','imite pendant une minute','paie la prochaine caña de','masse les épaules de','écrit un poème pour','sert un ace imaginaire à','réclame un autographe de Federer à'];
const EXTRA=['le barman','un inconnu','le vigile','la table d’à côté','le chauffeur de taxi','le poster de Federer'];
let slotBusy=false;
const glue=(act,t)=>/ à$/.test(act)&&t.startsWith('le ')?act.slice(0,-1)+'au '+t.slice(3):/ de$/.test(act)&&t.startsWith('le ')?act.slice(0,-2)+'du '+t.slice(3):/ de$/.test(act)&&t.startsWith('un ')?act.slice(0,-2)+'d’'+t:act+' '+t;
$('dxSlotGo').onclick=()=>{if(slotBusy)return;slotBusy=true;$('dxSlotGo').disabled=true;
  const who=pick(people()),act=pick(ACTS),target=pick([...people().filter(p=>p!==who),...EXTRA]);
  const pools=[people(),ACTS,[...people(),...EXTRA]],final=[who,act,target],reels=[0,1,2].map(i=>$('dxR'+i));
  const done=()=>{slotBusy=false;$('dxSlotGo').disabled=false;$('dxSlotOut').textContent=who+' '+glue(act,target)+'. Pas de négociation.';buzz([30,30,90]);sound(.4)};
  if(reduce){reels.forEach((r,i)=>r.textContent=final[i]);return done()}
  reels.forEach((r,i)=>{r.classList.add('spin');const iv=setInterval(()=>{r.textContent=pick(pools[i])},70);
    setTimeout(()=>{clearInterval(iv);r.textContent=final[i];r.classList.remove('spin');buzz(15);if(i===2)done()},800+i*600)})};

/* ---------- Tribunal ---------- */
const CHARGES=['d’avoir commandé un Coca sans rien dedans','d’avoir regardé son téléphone 14 fois en une heure','d’avoir dit « je rentre tôt ce soir »','d’avoir dansé comme un tonton de mariage','d’avoir perdu le groupe pendant 20 minutes','d’avoir prononcé « cerveza » avec l’accent de Béziers','d’avoir refusé un shot offert','d’avoir parlé boulot en pleine soirée','d’avoir pris un selfie tout seul','d’avoir bâillé avant minuit','d’avoir réservé une place à Federer sur le plan de table','d’avoir dit du bien de Djokovic','d’avoir appelé Ambre « Roger » dans son sommeil'];
const GUILTY=['Coupable ! Un shot d’amende, payable immédiatement.','Coupable ! Travaux d’intérêt général : il porte les verres du groupe.','Coupable ! Il présente ses excuses au groupe, à genoux.','Coupable ! Il commande la prochaine tournée en espagnol.','Coupable ! Il regarde Wimbledon 2019 en entier. Sans mouchoir.'];
const FREE=['Acquitté. L’accusateur boit à sa place.','Innocent. La cour s’excuse et trinque avec lui.','Relaxé au bénéfice du doute. Tournée générale d’eau.','Innocent. Le Hawk-Eye est formel : la balle était bonne.'];
let cYes=0,cNo=0,cOpen=false,cName='';
fill($('dxCWho'),'Thomas');
function cDraw(){$('dxCYes').textContent='Coupable · '+cYes;$('dxCNo').textContent='Innocent · '+cNo;['dxCYes','dxCNo','dxCEnd'].forEach(id=>$(id).disabled=!cOpen)}
$('dxCGo').onclick=()=>{cName=$('dxCWho').value;cYes=0;cNo=0;cOpen=true;radio.cue('court',true);$('dxCOut').textContent=cName+' est accusé '+pick(CHARGES)+'. Le groupe vote !';cDraw();buzz(40)};
$('dxCYes').onclick=()=>{cYes++;cDraw()};
$('dxCNo').onclick=()=>{cNo++;cDraw()};
$('dxCEnd').onclick=()=>{if(!cOpen)return;cOpen=false;const guilty=cYes>=cNo;$('dxCOut').textContent=cName+' · '+cYes+' contre '+cNo+'. '+pick(guilty?GUILTY:FREE);cDraw();buzz([80,40,80]);radio.cue(guilty?'guilty':'innocent');if(guilty)confetti(60)};

/* ---------- Vision bourrée + code triche ---------- */
let drunkTimer=null;
function drunk(ms){document.body.classList.add('dx-drunk');clearTimeout(drunkTimer);drunkTimer=setTimeout(()=>document.body.classList.remove('dx-drunk'),ms||12000)}
$('dxDrunk').onclick=()=>{drunk();$('dxChaosOut').textContent='Tout va bien. C’est l’écran qui bouge, pas toi.';sound(.6)};
let taps=[];
const logo=document.querySelector('.brand .evg-logo');
if(logo)logo.addEventListener('click',()=>{const now=Date.now();taps=taps.filter(t=>now-t<2000);taps.push(now);if(taps.length>=5){taps=[];drunk();confetti(120);toast('Code triche : vision bourrée activée.');buzz([40,40,40,40,120])}});

/* ---------- Secoue pour un son ---------- */
let shOn=false,shLast=0,shPrev=null;
function onMotion(e){const a=e.accelerationIncludingGravity;if(!a)return;const cur=[a.x||0,a.y||0,a.z||0];
  if(shPrev){const d=Math.abs(cur[0]-shPrev[0])+Math.abs(cur[1]-shPrev[1])+Math.abs(cur[2]-shPrev[2]);
    if(radio.enabled&&d>32&&Date.now()-shLast>2500&&!document.hidden){shLast=Date.now();buzz(60);try{playRandomBoardSound()}catch{}}}
  shPrev=cur}
function shDraw(){const b=$('dxShake');b.textContent='📳 Secoue pour un son : '+(shOn?'ON':'OFF');b.setAttribute('aria-pressed',String(shOn))}
function shSet(on){shOn=on;shPrev=null;window.removeEventListener('devicemotion',onMotion);if(on)window.addEventListener('devicemotion',onMotion);store.set('shake',on);shDraw()}
$('dxShake').onclick=async()=>{if(shOn){shSet(false);return}
  if(typeof DeviceMotionEvent==='undefined'){toast('Ce téléphone ne détecte pas les secousses.');return}
  try{if(typeof DeviceMotionEvent.requestPermission==='function'&&await DeviceMotionEvent.requestPermission()!=='granted'){toast('Autorise les mouvements pour activer les secousses.');return}}catch{toast('Autorise les mouvements pour activer les secousses.');return}
  shSet(true);$('dxChaosOut').textContent='Secoue le téléphone : un son au hasard part à chaque fois.'};
if(store.get('shake',false)&&typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission!=='function')shSet(true);

/* ---------- Confettis ---------- */
const cv=$('dxConfetti'),cx=cv.getContext('2d');let bits=[],raf=0;
function confetti(n){if(reduce)return;const w=cv.width=innerWidth,h=cv.height=innerHeight;cv.style.display='block';
  const colors=['#ff2a85','#00f0ff','#ffd166','#9d4edd','#ff7b00'];
  for(let i=0;i<(n||80);i++)bits.push({x:w/2+(Math.random()-.5)*w*.5,y:h*.28,vx:(Math.random()-.5)*9,vy:-Math.random()*9-3,s:5+Math.random()*6,c:pick(colors),r:Math.random()*6,life:90+Math.random()*40});
  if(!raf)raf=requestAnimationFrame(step);
  function step(){cx.clearRect(0,0,w,h);bits=bits.filter(b=>b.life-->0&&b.y<h+20);
    for(const b of bits){b.vy+=.28;b.x+=b.vx;b.y+=b.vy;b.r+=.2;cx.save();cx.translate(b.x,b.y);cx.rotate(b.r);cx.fillStyle=b.c;cx.fillRect(-b.s/2,-b.s/4,b.s,b.s/2);cx.restore()}
    if(bits.length)raf=requestAnimationFrame(step);else{raf=0;cv.style.display='none'}}}
if(typeof window.showMissionBanner==='function'){const base=window.showMissionBanner;window.showMissionBanner=function(){const r=base.apply(this,arguments);try{confetti(90);buzz([30,30,60])}catch{}return r}}

/* ---------- Retour en haut + vibrations ---------- */
const top=$('dxTop');
addEventListener('scroll',()=>top.classList.toggle('on',scrollY>1400),{passive:true});
top.onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.mobile-tab-btn,.sp-btn,.sp-chip,.tools button,.quick button'))buzz(8)},true);

/* ---------- Accueil des jeux : deux pages ---------- */
const PAGES={
 arcade:{l:'🕹️ Arcade',g:[['fuga3d','🎮','La Fuga 3D','Le week-end complet : 8 missions, pièges, mariage'],['fuga','🏎️','La Fuga classique','Sème la police dans les rues de Saragosse'],['clement','💍','Cours, Clément !','20 secondes pour récupérer les alliances']]},
 drink:{l:'🍻 Jeux à boire',g:[['wheel','🎡','Roue folle','Shooters, gages, punitions'],['partywheel','🍾','Roue shooters & boîtes','Un shot ou une boîte'],['duel','🔫','Duel au shot','Le plus lent boit'],['roulette','🥃','Roulette des verres','Un verre est piégé'],['forbid','🤐','Mot interdit','Qui le dit boit'],['finger','👉','Doigt de la honte','Qui est le plus…'],['slot','🎰','Machine à gages','Qui fait quoi à qui'],['court','⚖️','Tribunal','Le groupe juge'],['sober','🚔','Test de sobriété','10 secondes de vérité']]},
 fun:{l:'🎭 Délires',g:[['phone','📱','Le téléphone de Thomas','Réponds à Ambre à sa place'],['excuse','🙊','Excuse-o-matic','L’excuse parfaite pour Ambre'],['secret','🕵️','Mission secrète','Ta mission du jour'],['police','🚨','Alerte Policía','Sirène plein écran'],['spanish','🇪🇸','Espagnol de survie','Le téléphone parle'],['fortune','🔮','Madame Irma','Prédictions douteuses'],['alibi','📱','Alibi express','Le texto qui sauve'],['surprise','🔴','Ne pas appuyer','On t’a prévenu'],['chaos','🥴','Mode chaos','Vision bourrée, secousses']]},
 quest:{l:'🎯 Défis & gages',g:[['quests','📜','Gages de Thomas','Gages et idées libres'],['wheelch','🎯','Roue des défis','Une victime, un défi'],['mission','🎲','Mission immédiate','Un défi dans le bar'],['bounties','💰','Primes sur Thomas','300 points par contrat'],['vote','⚡','Vote éclair','Une décision, tout de suite']]},
 sound:{l:'🔊 Sons & ambiance',g:[['sounds','📻','Boîte à sons','Extraits cultes, tes sons']]},
 rank:{l:'🏆 Classement & souvenirs',g:[['drinks','🍺','Compteur de verres','Qui a bu le plus ?'],['album','📸','Album photos','Les souvenirs du week-end']]}};
const zone=$('spZone'),hubBox=$('dzHub');
(function(){const ch=$('tab-challenges');if(!ch||!zone)return;
  const q=$('quests'),pk=(id,f)=>{const e=$(id);return e&&f(e)};
  [[$('wheelCard'),'wheelch'],[q&&q.firstElementChild,'quests'],[$('mwCount'),'drinks'],[$('mwContracts'),'bounties'],
   [pk('flashVoteBox',e=>e.parentElement),'vote'],[$('album'),'album'],[pk('soundboardGrid',e=>e.parentElement),'sounds'],
   [pk('wheelResultBox',e=>e.parentElement),'partywheel'],[pk('instantMissionBox',e=>e.parentElement),'mission']
  ].forEach(([el,id])=>{if(!el)return;const w=document.createElement('div');w.className='sp-card sp-bare';w.id='sp-'+id;w.appendChild(el);zone.appendChild(w)});
  ch.replaceChildren(zone)})();
const acc=new Set(store.get('acc',[])),hubAll=()=>Object.values(PAGES).flatMap(p=>p.g);
let hubOpen='';
function tile(g,fn){const [id,ico,name,sub]=g,t=document.createElement('button');t.type='button';t.className='dz-tile';
  const s=document.createElement('span');s.textContent=ico;s.setAttribute('aria-hidden','true');const b=document.createElement('b');b.textContent=name;const sm=document.createElement('small');sm.textContent=sub;
  t.append(s,b,sm);t.onclick=fn;return t}
function hubDraw(){
  zone.querySelectorAll('.sp-card').forEach(c=>c.classList.toggle('dz-open',!!hubOpen&&c.id==='sp-'+hubOpen));
  const kids=[];
  if(hubOpen){const back=document.createElement('button');back.type='button';back.className='dz-back';back.textContent='← Tous les jeux';back.onclick=()=>{hubOpen='';hubDraw();zone.scrollIntoView({block:'start'})};kids.push(back)}
  else {
    const intro=document.createElement('header');intro.className='fun-intro';
    intro.innerHTML='<small>VICE ZARAGOZA · TOUS LES JEUX</small><h2>Jouer</h2><p>La Fuga 3D, les jeux à boire, les délires, les défis et les sons, au même endroit.</p>';
    const card=document.createElement('section');card.className='v13-express';card.id='v13-express';
    card.innerHTML='<small>MISSION MINUTE</small><h3>Défi express</h3><p id="v13-draw-text" aria-live="polite"></p><button type="button" id="v13-draw">🎲 Tirer un défi</button>';
    card.querySelector('#v13-draw-text').textContent=window.evgV13?.challenge||'Un défi ou un gage, sans fouiller les menus.';
    card.querySelector('button').onclick=()=>window.evgV13.draw();
    kids.push(intro,card);
    Object.entries(PAGES).forEach(([k,p])=>{
    const sec=document.createElement('section'),h=document.createElement('button'),body=document.createElement('div'),grid=document.createElement('div');
    sec.className='fx-sec'+(acc.has(k)?' open':'');sec.dataset.category=k;h.type='button';h.className='fx-sh';h.setAttribute('aria-expanded',String(acc.has(k)));h.setAttribute('aria-controls','fun-group-'+k);body.id='fun-group-'+k;body.inert=!acc.has(k);
    h.innerHTML='<span></span><em></em><i aria-hidden="true">▾</i>';h.children[0].textContent=p.l;h.children[1].textContent=p.g.length;
    body.className='fx-body';grid.className='dz-grid';
    p.g.forEach(g=>grid.appendChild(tile(g,()=>{if(k==='arcade'||['phone','excuse'].includes(g[0])){hub(k,g[0]);return}hubOpen=g[0];hubDraw();zone.scrollIntoView({block:'start'});hubBox.querySelector('.dz-back')?.focus({preventScroll:true});buzz(8)})));
    const w=document.createElement('div');w.appendChild(grid);body.appendChild(w);
    h.onclick=()=>{const o=!acc.has(k);o?acc.add(k):acc.delete(k);store.set('acc',[...acc]);sec.classList.toggle('open',o);body.inert=!o;h.setAttribute('aria-expanded',String(o))};
    sec.append(h,body);kids.push(sec)});}
  hubBox.replaceChildren(...kids)}
function focusZone(on){let n=zone;while(n&&n.parentElement&&!n.classList.contains('tab-panel')){[...n.parentElement.children].forEach(c=>{if(c!==n)c.classList.toggle('gm-hide',on)});n=n.parentElement}}
function unfocus(){if(zone)focusZone(false)}
function hub(page,game){
  if(game==='fuga'){evgV13.playFuga(true);return}
  if(game==='fuga3d'){openFuga3D();return}
  if(game==='phone'){if(window.openPhone)openPhone();return}
  if(game==='excuse'){if(window.openExcuse)openExcuse();return}
  if(game==='clement'){if(document.getElementById('tab-challenges').classList.contains('hidden'))hub('arcade','');document.getElementById('c12open').click();return}
  if(game){const k=Object.keys(PAGES).find(k=>PAGES[k].g.some(x=>x[0]===game));if(k)page=k}
  if(PAGES[page]){acc.add(page);store.set('acc',[...acc])}hubOpen=game||'';hubDraw();try{switchTab('challenges');focusZone(true);scrollTo(0,0)}catch{}}
(function(){const m=$('tab-map');if(!m)return;
  const pick=['police','spanish','alibi','sober','mission','partywheel','sounds','drinks'].map(id=>hubAll().find(g=>g[0]===id)).filter(Boolean);
  const h=document.createElement('div');h.innerHTML='<h2 class="fx-title">📍 Sur place</h2><p class="fx-sub">Les réflexes du moment, dans le bar ou dans la rue. Tous les jeux sont dans Jouer.</p>';
  const grid=document.createElement('div');grid.className='dz-grid';pick.forEach(g=>grid.appendChild(tile(g,()=>hub(undefined,g[0]))));
  const all=document.createElement('button');all.type='button';all.className='dz-back';all.style.marginTop='12px';all.textContent='Voir tous les jeux →';all.onclick=()=>hub(undefined,'');
  m.replaceChildren(h,grid,all)})();
if(zone&&hubBox){zone.classList.add('dz');hubDraw()}

window.dx={pages:PAGES,unfocus,hub,glue,confetti,drunk,score:(h,m)=>Math.max(0,h*10-m*5),verdict:sVerdict};
})();
