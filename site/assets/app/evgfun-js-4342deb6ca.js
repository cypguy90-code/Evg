
(()=>{
const $=id=>document.getElementById(id);
const say=(text,pitch=1)=>{try{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu,''));u.lang='fr-FR';u.pitch=pitch;u.rate=1.05;speechSynthesis.speak(u)}catch{}};
const cue=e=>{try{if(typeof radio!=='undefined')radio.cue(e)}catch{}};
const open=id=>{try{if(typeof stopAllBoardSounds==='function')stopAllBoardSounds()}catch{};if(typeof panel==='function')panel(id);else $(id).showModal()};
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
document.querySelectorAll('.funSheet [data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.querySelectorAll('.funSheet').forEach(d=>d.addEventListener('close',()=>{try{speechSynthesis.cancel()}catch{}}));


/* ---------- Excuse-o-matic ---------- */
const EX=[
 ['Chérie, ce n’est pas ce que tu crois :','Mon amour, je peux tout expliquer :','Ambre, avant que tu lises le groupe WhatsApp :','Je t’écris depuis le téléphone de Clément :','Version officielle, validée par mon avocat :','Message de Thomas, ne pas montrer à ta mère :','Bébé, petite mise à jour :','Ambre, respire, c’est rien de grave :'],
 ['le pick-up a pris le rond-point de Sérignan en mode F1','un sosie de Djokovic m’a provoqué en duel','Clément a encore perdu les alliances','ma carte du Paradise est arrivée à 10 tampons, c’était l’occasion','j’ai croisé mon ancien entraîneur de BMX et on a refait une course','l’USAP jouait, je ne pouvais pas partir à la mi-temps','le Central a lancé une happy hour à 4 h du matin','j’ai dû porter une table (avec Clément dessus)','un client de l’hôtel de Béziers m’a reconnu et m’a payé une tournée','Aïoli m’a appelé en FaceTime et je ne pouvais pas raccrocher','on a cru voir un paresseux comme au Costa Rica et on l’a suivi','le Barça a marqué et j’ai fait un tour d’honneur','la Policía voulait un selfie avec le futur marié','Théo m’a fait répéter son discours d’officiant 14 fois','j’ai gagné un concours de Guinness, comme en Irlande','j’ai cru voir Federer et je l’ai suivi sur 4 kilomètres (c’était un serveur)','l’agent de Federer m’a enfin rappelé pour refuser l’invitation','le bar repassait la finale de 2019 et il fallait bien que quelqu’un pleure'],
 ['mais j’ai bu que de l’eau (bleu-bite)','et onze témoins peuvent le confirmer (contre rémunération)','mais je suis resté digne, à part le sombrero','et j’ai pensé à toi à chaque tapas','mais c’était pour la science','et Clément a tout filmé, malheureusement','mais j’étais en chemise, donc ça compte','et je n’ai rien dit sur Djokovic, promis','mais c’était dans le budget « team building »','et j’ai fait une minute de silence pour notre mariage','mais je t’aime presque autant que Roger','et j’ai annulé la chambre d’ami de Federer'],
 ['Je t’aime plus que l’USAP. ❤️','Bisous à Aïoli. 🐶','On en reparle à Hawaï ?','Box, box, box : j’arrive.','PS : ne regarde pas les stories de Clément.','Rendez-vous le 13 mars, je serai à l’heure (peut-être).','Je suis petit mais costaud, je gère.','Signé : Manche à Couille Thom.','PS : Federer ne vient pas, il coûte trop cher.','Jeu, set et match, mon amour.']
];
const pick=a=>a[Math.floor(Math.random()*a.length)];
let exText='',exVoice=false,exCount=0;
function excuse(){
 exCount++;exText=pick(EX[0])+' '+pick(EX[1])+', '+pick(EX[2])+'. '+pick(EX[3]);
 const score=20+Math.floor(Math.random()*80);
 const v=score>85?'Crédibilité '+score+' % : Ambre pourrait y croire. Envoie vite.':score>55?'Crédibilité '+score+' % : ça passe, si Clément ne poste rien.':score>30?'Crédibilité '+score+' % : Aïoli lui-même n’y croit pas.':'Crédibilité '+score+' % : prépare le panier du chien.';
 const b=$('exBody');
 b.innerHTML='<span class="fsSmall">Excuse n° '+exCount+'</span><div class="exBubble"><small>THOMAS → AMBRE</small><span></span></div><p class="exVerdict"></p>';
 b.querySelector('.exBubble span').textContent=exText;b.querySelector('.exVerdict').textContent=v;
 const gen=document.createElement('button');gen.type='button';gen.className='fsMain';gen.textContent='🙊 Nouvelle excuse';gen.onclick=excuse;
 const row=document.createElement('div');row.className='exRow';
 const read=document.createElement('button');read.type='button';read.className='fsGhost';read.textContent='🔊 Lire à voix haute';read.onclick=()=>say(exText,.8);
 const send=document.createElement('button');send.type='button';send.className='fsGhost';send.textContent='📤 Envoyer';
 send.onclick=async()=>{const t='🙊 Excuse de Thomas pour Ambre :\n« '+exText+' »';try{if(navigator.share)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);send.textContent='✓ Copié'}}catch{}};
 row.append(read,send);
 const tip=document.createElement('p');tip.style.cssText='margin-top:12px;font-size:12px;color:#cfc4ea;text-align:center';tip.textContent='Jeu de groupe : chacun tire une excuse, Thomas doit la lire à voix haute avec sérieux. S’il rit, il boit.';
 b.append(gen,row,tip);if(exVoice)say(exText,.8);
 if(window.vzGag){if(score<=30)vzGag('zemaioli');else if(/Central/.test(exText)&&exCount>1)vzGag('kyliancentral');else if(exCount%4===0)vzGag('zembenvoyons')}
}
window.openExcuse=()=>{open('texcuse');excuse()};
})();
