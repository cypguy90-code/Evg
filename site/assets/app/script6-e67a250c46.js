
(()=>{
const $=id=>document.getElementById(id),dlg=$('hunt'),board=$('huntBoard'),mug=$('tfSwap');
const roles=[
['👮','BRIGADE 66','Inspecteur Thomas','Il enquête sur la disparition de son portefeuille. Dernier suspect connu : lui.','police',''],
['👑','SA MAJESTÉ','Le roi du « juste un verre »','Arrivé pour l’apéro. Élu maire du bar à 3 h 12.','drinks','sepia(.7)'],
['🤿','PORTÉ DISPARU','Thomas Cousteau','Plonge dans la sangria à la recherche de son alliance.','lost','hue-rotate(165deg)'],
['🎩','MAGICIEN','Le grand Thomassini','Son meilleur tour ? Disparaître au moment de payer.','receipt','grayscale(1)'],
['🍕','ÉTOILÉ','Chef Kébab','Son accord mets et vins ? Sauce blanche et fin de soirée.','food','saturate(2)'],
['🛸','ZONE 66','Thomas non identifié','Enlevé par les extraterrestres. Ramené après deux minutes de karaoké.','oracle','hue-rotate(85deg)'],
['🏁','POLE POSITION','Fernando AlonThomas','Premier au karting. Dernier à retrouver le parking.','road','contrast(1.4)'],
['💍','OUI, CHEF','Le futur marié','Il a dit oui. Il pensait qu’on lui proposait des frites.','alibi','hue-rotate(-35deg)']
];
let role=-1,real=false;
function portrait(){
 const url='';
 real=!!url;
 for(const el of [dlg,$('tf')])el.style.setProperty('--tfpic',real?'url('+JSON.stringify(url)+')':'var(--tfposter)');
 mug.firstElementChild.classList.toggle('real',real);
}
function disguise(click){
 portrait();role=(role+1)%roles.length;
 const [hat,stamp,title,line,sound,filter]=roles[role];
 mug.querySelector('.tfHat').textContent=hat;$('tfStamp').textContent=stamp;$('tfTitle').textContent=title;$('tfLine').textContent=line;
 mug.style.setProperty('--look',filter||'none');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)mug.animate?.([{transform:'rotate(-14deg) scale(.8)'},{transform:'rotate(8deg) scale(1.06)'},{transform:'rotate(-6deg)'}],{duration:280});
 if(click)radio.cue(sound,true)
}
const scenes=[
['El Tubo','Il est parti chercher une table pour douze. Il s’est assis avec une autre famille.','🍻 🥘 🍕 🌮 🍗 🍤 🫒 🥖 🍷 🥂 🧾 🍳 🥸 👨🏻‍🍳 🧔🏻 👨🏻‍🦱 😎'],
['La boîte de nuit','Il a demandé Les Sardines au DJ. La sécurité veut lui parler.','🪩 🎧 🕺 💃 🕶️ 🍹 🦩 🎤 🥸 🧔🏻 👮🏻‍♂️ 🧑🏻‍🎤 😎 🤵🏻‍♂️ 🎷 🥳'],
['La fuite du marié','La mairie ouvre dans dix minutes. Thomas a pris un rond-point pour une piste de karting.','🏎️ 🚕 💍 🚓 🛵 ⛪ 👰🏻‍♀️ 🤵🏻‍♂️ 🧔🏻 🥸 👮🏻‍♂️ 😎 🤠 🧑🏻‍✈️ 👲🏻 🕵🏻‍♂️']
];
const next=$('huntNext'),hint=$('huntHint'),msg=$('huntMsg'),time=$('huntTime');
let stage=0,elapsed=0,start=0,timer,live=false,target,miss=0,player;
const pick=a=>a[Math.floor(Math.random()*a.length)];
function clock(){time.textContent=((elapsed+(live?performance.now()-start:0))/1000).toFixed(1)+' s'}
function reset(){
 clearInterval(timer);live=false;elapsed=stage=miss=0;player=currentUser;portrait();
 board.style.setProperty('--cols',1);board.replaceChildren();$('huntStep').textContent='AVIS DE RECHERCHE';$('huntTitle').textContent='Où est Thomas ?';
 $('huntStory').textContent='Repère son visage dans trois scènes. Chaque erreur ajoute 2 secondes. Le chrono démarre au premier tableau.';
 const demo=document.createElement('span');demo.className='tfFace'+(real?' real':'');demo.style.cssText='width:92px;height:92px;margin:12px auto;grid-column:1/-1';board.append(demo);
 msg.textContent='Mémorise cette tête. Même sa mère hésite parfois.';next.hidden=false;next.textContent='Lancer l’enquête';hint.hidden=true;
 let best;try{best=localStorage.getItem('hunt84:'+player)}catch{}time.textContent=best?'Record '+best+' s':'3 scènes'
}
function round(){
 if(stage===3)reset();
 const [title,line,icons]=scenes[stage],cols=6+stage,rows=5+stage,bag=icons.split(' ');
 $('huntStep').textContent='DOSSIER 0'+(stage+1)+' / 03';$('huntTitle').textContent=title;$('huntStory').textContent=line;
 board.replaceChildren();board.style.setProperty('--cols',cols);target=Math.floor(Math.random()*cols*rows);
 for(let i=0;i<cols*rows;i++){
 const b=document.createElement('button'),icon=document.createElement('span');b.className='suspect';b.setAttribute('aria-label','Suspect '+(i+1));b.style.setProperty('--tilt',(Math.random()*34-17)+'deg');
 if(i===target)icon.className='tfFace'+(real?' real':'');else icon.textContent=pick(bag);
 b.append(icon);
 if(Math.random()<.45+stage*.13){const pin=document.createElement('i');pin.textContent=pick(['💍','🍻','🚨','🌶️','💶','🥸','🧻']);b.append(pin)}
 b.onclick=()=>{
 if(!live)return;
 if(i!==target){b.disabled=true;elapsed+=2000;miss++;msg.textContent=pick(['Ça, c’est son témoin. Il nie tout.','Raté. Même le videur avait un doute.','Mauvaise piste. Le groupe WhatsApp s’affole.','Son alibi tient mieux que lui.'])+' +2 s';radio.cue('no');clock();return}
 elapsed+=performance.now()-start;live=false;clearInterval(timer);clock();b.classList.add('found');stage++;hint.hidden=true;next.hidden=false;
 msg.textContent=['Repéré ! Il avait déjà commandé pour douze.','Attrapé en plein solo de danse des épaules.','Marié récupéré. Costume froissé. Dignité introuvable.'][stage-1];
 next.textContent=stage===3?'Rejouer':'Scène suivante';radio.cue(stage===3?'record':'win',true);
 if(stage===3){const key='hunt84:'+player,score=(elapsed/1000).toFixed(1);let best=false;
 try{const old=localStorage.getItem(key);if(!old||+score<+old){localStorage.setItem(key,score);best=true}}catch{}
 msg.textContent+=' '+miss+' erreur(s).'+(best?' Record personnel sur cet appareil !':'')}
 next.focus({preventScroll:true})
 };board.append(b)
 }
 next.hidden=true;hint.hidden=false;msg.textContent='Touche Thomas avant qu’il ne file.';live=true;start=performance.now();clock();timer=setInterval(clock,100)
}
hint.onclick=()=>{if(!live||hint.hidden)return;elapsed+=5000;hint.hidden=true;const c=6+stage,r=Math.floor(target/c);Array.from(board.children).forEach((b,i)=>b.classList.toggle('clue',Math.floor(i/c)===r));msg.textContent='Il est dans la rangée jaune. +5 s';clock()};
next.onclick=round;dlg.addEventListener('close',reset);dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
$('tfSeek').onclick=()=>{reset();panel('hunt')};$('tfAgain').onclick=mug.onclick=disguise;
window.addEventListener('DOMContentLoaded',()=>{disguise();reset();new MutationObserver(()=>{if(!dlg.open)portrait()}).observe($('thomasAvatarBox'),{childList:true})});
})();
