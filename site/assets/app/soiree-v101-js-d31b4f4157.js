/* V101 : Mode soirée, la vraie appli de soirée. Appelé par soiree() de v55 : evgSR(m) reçoit l'écran #sr61.
   Quatre onglets : Jouer (jeux à boire), Chronos, Sobriété, Ambiance (tous les anciens boutons).
   Tout reste sur ce téléphone (localStorage evg_sr_v1), rien dans Firebase.
   Les tests de sobriété sont une blague : aucun résultat ne doit laisser croire qu'on peut conduire. */
(()=>{
if(window.evgSR)return;
const R=a=>a[Math.floor(Math.random()*a.length)],mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const G=n=>{try{return new Function('return typeof '+n+'!=="undefined"?'+n+':null')()}catch(e){return null}};
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const nb=x=>String(x).replace(/ ([?!:;»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=nb(x);if(t==='button')e.type='button';return e};
const css=`
#sr61.sg{padding-bottom:calc(18px + env(safe-area-inset-bottom));background:radial-gradient(circle at 50% 0,#43101c,#07030c 70%)}
#sr61 [hidden]{display:none!important}
#sr61 .sg-top{display:flex;gap:8px;margin-bottom:10px}
#sr61 .sg-top button{flex:1;min-width:0;min-height:46px;border-radius:14px;border:1px solid #ffffff2b;background:#ffffff10;color:#fff;font:800 13px/1.2 Inter,system-ui;padding:6px 8px}
#sr61 .sg-top button.on{border-color:#ffd166;color:#ffd166;font-variant-numeric:tabular-nums}
#sr61 .sg-tabs{position:sticky;top:0;z-index:3;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:5px;margin-bottom:12px;border-radius:16px;background:#1b0a18;border:1px solid #ffffff1f;box-shadow:0 -10px 0 0 #1b0a18}
#sr61 .sg-tabs button{min-height:52px;border:0;border-radius:12px;background:none;color:#fff;opacity:.72;font:800 12px/1.2 Inter,system-ui;padding:4px 0}
#sr61 .sg-tabs button i{display:block;font-style:normal;font-size:20px}
#sr61 .sg-tabs button.on{background:#ffd166;color:#1a0b12;opacity:1}
#sr61 .sg-hero{display:block;width:100%;min-height:128px;margin-bottom:10px;padding:16px;border:0;border-radius:22px;color:#fff;text-align:left;box-shadow:0 8px 22px #0008}
#sr61 .sg-hero b{display:block;font:400 42px/1 'Bebas Neue',Impact,sans-serif;letter-spacing:2px}
#sr61 .sg-hero span{display:block;margin-top:6px;font:700 14px/1.35 Inter,system-ui}
#sr61 .gr button small{font:600 12px/1.25 Inter,system-ui;opacity:.92}
#sr61 .sg-h{margin:18px 2px 8px;font:400 22px/1 'Bebas Neue',Impact,sans-serif;letter-spacing:1.5px;color:#ffd166}
#sr61 .sg-chips{display:flex;flex-wrap:wrap;gap:8px}
#sr61 .sg-chips button{min-height:44px;padding:8px 14px;border-radius:99px;border:1px solid #ffffff33;background:#ffffff12;color:#fff;font:800 14px Inter,system-ui}
#sr61 .sg-chips button.on{background:#ffd166;border-color:#ffd166;color:#1a0b12}
#sr61 .sg-note{margin:14px 4px 0;text-align:center;font:600 12px/1.45 Inter,system-ui;color:#ffffffb8}
#sr61 .sg-s{position:fixed;inset:0;z-index:4;display:flex;flex-direction:column;overflow:hidden;color:#fff;font-family:Inter,system-ui;padding:calc(10px + env(safe-area-inset-top)) 16px calc(16px + env(safe-area-inset-bottom));background:var(--bg,#160711)}
#sr61 .sg-s.al{z-index:9}
#sr61 .sg-s>header{flex:none;display:flex;align-items:center;justify-content:space-between;gap:10px}
#sr61 .sg-s>header b{min-width:0;font:400 24px/1.05 'Bebas Neue',Impact,sans-serif;letter-spacing:1.5px;text-align:right}
#sr61 .sg-bk{flex:none;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #ffffff44;background:#0000003d;color:#fff;font:800 14px Inter,system-ui}
#sr61 .sg-b{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;align-items:center;text-align:center;padding:10px 0}
#sr61 .sg-b>:first-child{margin-top:auto}#sr61 .sg-b>:last-child{margin-bottom:auto}
#sr61 .sg-b.up>:first-child{margin-top:0}
#sr61 .sg-f{flex:none;display:grid;gap:10px;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}
#sr61 .sg-f button{min-height:66px;padding:8px 6px;border:0;border-radius:18px;background:#fff;color:#180812;font:900 18px/1.15 Inter,system-ui;overflow-wrap:anywhere}
#sr61 .sg-f button.al2{background:#0000004d;border:2px solid #ffffff80;color:#fff}
#sr61 .sg-f.q button{font-size:14px}
#sr61 .sg-s button:active{transform:scale(.97)}
#sr61 .sg-k{font:800 14px/1.3 Inter,system-ui;letter-spacing:.04em;color:#ffffffd9;margin:0 0 10px}
#sr61 .sg-e{font-size:62px;line-height:1.1}
#sr61 .sg-t{margin:12px 0;max-width:560px;font:900 clamp(23px,7.2vw,36px)/1.22 Inter,system-ui;overflow-wrap:break-word;text-wrap:balance}
#sr61 .sg-p{margin:8px 0;max-width:460px;font:600 16px/1.45 Inter,system-ui;color:#ffffffe0}
#sr61 .sg-n{font:400 clamp(110px,42vw,210px)/.95 'Bebas Neue',Impact,sans-serif;font-variant-numeric:tabular-nums}
#sr61 .sg-n.m{font-size:clamp(78px,27vw,150px)}
#sr61 .sg-ru{flex:none;margin:0 0 10px;padding:9px 12px;border-radius:12px;background:#0000004a;font:700 13px/1.35 Inter,system-ui;text-align:left}
#sr61 .sg-ch{width:100%;display:grid;gap:12px}
#sr61 .sg-ch>div{border-radius:20px;padding:20px 14px;background:#00000047;border:2px solid #ffffff3d;font:900 20px/1.3 Inter,system-ui}
#sr61 .sg-card{width:min(46vw,190px);aspect-ratio:5/7;border-radius:16px;background:#fff;color:#14101a;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 14px 34px #0009;font:900 60px/1 Inter,system-ui}
#sr61 .sg-card.r{color:#d3122f}#sr61 .sg-card span{font-size:54px}
#sr61 .sg-card.sm{width:62px;border-radius:9px;font-size:22px;box-shadow:none}#sr61 .sg-card.sm span{font-size:20px}
#sr61 .sg-row{display:flex;gap:8px;justify-content:center;min-height:88px}
#sr61 .sg-tr{width:100%;display:grid;gap:14px}
#sr61 .sg-tr .ln{position:relative;height:58px;border-radius:14px;background:#00000040;border-right:6px double #fff;text-align:left}
#sr61 .sg-tr .ln small{position:absolute;left:12px;top:5px;font:800 12px Inter,system-ui;opacity:.9}
#sr61 .sg-tr .ln i{position:absolute;bottom:2px;left:0;font-style:normal;font-size:30px;transition:left .45s cubic-bezier(.2,.8,.3,1);transform:scaleX(-1)}
#sr61 .sg-li{width:100%;max-width:520px;margin:0;padding:0;list-style:none}
#sr61 .sg-li li{display:flex;align-items:center;gap:8px;min-height:54px;padding:6px 2px;border-bottom:1px solid #ffffff1f;text-align:left;font:800 16px Inter,system-ui}
#sr61 .sg-li li>span:first-child{flex:1;min-width:0}
#sr61 .sg-li button{min-width:44px;min-height:44px;border-radius:12px;border:2px solid transparent;background:#ffffff17;color:#fff;font:900 18px Inter,system-ui}
#sr61 .sg-li button.on{border-color:#ffd166;background:#ffd16640}
#sr61 .sg-pad{width:100%;max-width:420px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
#sr61 .sg-pad button{min-height:112px;border:0;border-radius:22px;background:#ffffff1c;font-size:50px}
#sr61 .sg-pad button.on{background:#ffd166}
#sr61 .sg-z{width:100%;flex:1;min-height:240px;border:0;border-radius:24px;color:#fff;font:900 28px/1.2 Inter,system-ui;touch-action:manipulation}
#sr61 .sg-cv{width:100%;flex:1;min-height:300px;border-radius:20px;background:#00000040;touch-action:none}
#sr61 .sg-m{width:100%;max-width:460px;height:22px;margin:14px 0 6px;border-radius:99px;background:linear-gradient(90deg,#2fc97a,#ffd166 45%,#ff3b3b);position:relative}
#sr61 .sg-m i{position:absolute;top:-7px;width:8px;height:36px;border-radius:5px;background:#fff;box-shadow:0 0 0 3px #0008;transform:translateX(-50%)}
#sr61 .sg-w{margin:12px 0 0;padding:10px 14px;border-radius:14px;background:#00000059;font:700 13px/1.45 Inter,system-ui;max-width:460px}
#sr61 .sg-glass{width:120px;height:170px;border:5px solid #fff;border-top-width:0;border-radius:6px 6px 26px 26px;position:relative;overflow:hidden;margin-bottom:12px}
#sr61 .sg-glass i{position:absolute;left:0;right:0;bottom:0;background:#ffb703;border-top:14px solid #fff6df;transition:height .5s linear}
#sr61 .boom{animation:sgboom .5s linear 3}
@keyframes sgboom{0%,100%{transform:none}20%{transform:translate(-9px,6px)}45%{transform:translate(8px,-7px)}70%{transform:translate(-6px,-4px)}}
@media (min-width:700px){#sr61 .sg-g{grid-template-columns:repeat(3,1fr)}#sr61 .sg-top,#sr61 .sg-tabs,#sr61 .sg-pn{width:100%;max-width:860px;margin-left:auto;margin-right:auto}}
@media (max-height:620px){#sr61 .sg-e{font-size:42px}#sr61 .sg-f button{min-height:54px}#sr61 .sg-card{width:110px;font-size:40px}#sr61 .sg-card span{font-size:34px}}
@media (prefers-reduced-motion:reduce){#sr61 .boom{animation:none}#sr61 .sg-tr .ln i{transition:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---- État local de la soirée (remis à zéro après 14 h sans jouer) ---- */
const K='evg_sr_v1';let D={};try{D=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}
if(!D.at||Date.now()-D.at>14*36e5)D={off:D.off,lv:D.lv};
D=Object.assign({off:[],lv:1,tab:'jeux',gor:{},rap:{},cul:{},tour:null,n:0},D);if(!Array.isArray(D.off))D.off=[];if(![0,1,2].includes(D.lv))D.lv=1;
const save=()=>{D.at=Date.now();try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}};
const TOUS=()=>(G('PARTICIPANTS')||['Antoine','Axel','Charles','Clément','Cyprien','Maxime','Nicolas','Romain','Théo','Thomas','Valentin','Yohann']).map(n=>String(n).replace(/[^\p{L}\p{N} .'’-]/gu,'').trim());
const JO=()=>{const l=TOUS().filter(n=>!D.off.includes(n));return l.length>1?l:TOUS()};
let sac=[];const tireur=ex=>{const j=JO();sac=sac.filter(n=>j.includes(n));let i=sac.findIndex(n=>n!==ex);if(i<0){sac=mix(j);i=sac.findIndex(n=>n!==ex)}return sac.splice(i,1)[0]};
const S=n=>Math.max(1,Math.min(5,n+D.lv-1)),g=n=>n+' gorgée'+(n>1?'s':'');
const boit=(who,n)=>{D.gor[who]=Math.max(0,(D.gor[who]||0)+n);save()};
const txt=s=>s.replace(/\{(\d)\}/g,(_,n)=>g(S(+n)));

/* ---- Sons générés (tic-tac, bips, explosion). Coupés avec le son d'El Patrón. ---- */
let ac=null;const muet=()=>{try{return localStorage.getItem('t58_pat')==='0'}catch(e){return false}};
function audio(){if(muet())return null;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume().catch(()=>{});return ac}catch(e){return null}}
function bip(f,d,v,type,t){const c=audio();if(!c)return;const o=c.createOscillator(),q=c.createGain(),a=c.currentTime+(t||0);o.type=type||'square';o.frequency.value=f;q.gain.setValueAtTime(v||.12,a);q.gain.exponentialRampToValueAtTime(.001,a+(d||.08));o.connect(q);q.connect(c.destination);o.start(a);o.stop(a+(d||.08)+.02)}
function boum(){const c=audio();if(!c)return;const n=c.createBufferSource(),b=c.createBuffer(1,c.sampleRate*1.2,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2.2);n.buffer=b;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=700;const q=c.createGain();q.gain.value=1;n.connect(f);f.connect(q);q.connect(c.destination);n.start()}
const corne=()=>[392,392,523,659].forEach((f,i)=>bip(f,i===3?.6:.16,.16,'sawtooth',i*.18));
const patron=(k,p)=>{try{window.evgPatronAuto&&evgPatronAuto(k,p,900)}catch(e){}};
const bravo=()=>{try{window.evgPassed&&evgPassed()}catch(e){}};

/* ---- Écran plein : titre, contenu, gros boutons en bas. Les minuteries meurent avec l'écran. ---- */
let root=null,cur=null;
function scr(titre,bg,cls){
  const s=el('section','sg-s'+(cls?' '+cls:'')),h=el('header'),bk=el('button','sg-bk','← Retour'),b=el('div','sg-b'),f=el('div','sg-f');
  s.style.setProperty('--bg',bg);s.setAttribute('role','dialog');s.setAttribute('aria-label',titre);h.append(bk,el('b','',titre));s.append(h,b,f);
  const T=new Set();
  const o={s,b,f,busy:false,mort:false,
    later(fn,ms){const t=setTimeout(()=>{T.delete(t);if(!o.mort)fn()},ms);T.add(t);return t},
    every(fn,ms){const t=setInterval(()=>{if(!o.mort)fn()},ms);T.add(t);return t},
    stop(t){clearTimeout(t);clearInterval(t);T.delete(t)},stopAll(){T.forEach(t=>{clearTimeout(t);clearInterval(t)});T.clear()},
    show(...x){b.classList.remove('up');b.replaceChildren(...x.filter(Boolean));b.scrollTop=0},
    btn(...L){f.classList.toggle('q',L.length>3);f.replaceChildren(...L.filter(Boolean).map(([t,fn,c])=>{const q=el('button',c?'al2':'',t);q.addEventListener('click',()=>{buzz(20);fn()});return q}))},
    close(){if(o.mort)return;o.mort=true;o.stopAll();s.remove();if(cur===o)cur=null;home()}};
  bk.addEventListener('click',()=>o.close());
  if(cls!=='al'){if(cur)cur.close();cur=o}
  root.appendChild(s);return o;
}
const T_=t=>el('div','sg-t',t),P_=t=>el('p','sg-p',t),K_=t=>el('div','sg-k',t),E_=t=>el('div','sg-e',t);
const N_=(t,m)=>el('div','sg-n'+(m?' m':''),t);
/* Compte à rebours générique : tick(secondes restantes) puis fin(). */
function rebours(o,sec,tick,fin){const end=Date.now()+sec*1000;let last=null;tick(sec);const t=o.every(()=>{const r=Math.ceil((end-Date.now())/1000);if(r===last)return;last=r;if(r<=0){o.stop(t);fin()}else tick(r)},80);return t}
function qui(o,titre,fn,passer){const c=el('div','sg-chips');c.style.justifyContent='center';JO().forEach(n=>{const b=el('button','',n);b.addEventListener('click',()=>{buzz(20);fn(n)});c.appendChild(b)});o.show(T_(titre),c);o.btn(passer?[passer,()=>fn(null),1]:null)}
/* Une pause eau toutes les 18 cartes, tous jeux confondus. */
function pause(o,suite){D.n++;save();if(D.n%18)return false;o.show(E_('💧'),T_('Pause Wimbledon'),P_('Tout le monde boit un verre d’eau, comme au changement de côté. Même toi. Surtout toi.'));o.btn(['C’est bu, on reprend',suite]);return true}

/* ================= LA TOURNÉE ================= */
/* [type, texte, options]. {a} {b} = joueurs tirés au sort, {1} {2} {3} = gorgées selon le niveau.
   d = durée d'une règle en cartes, p = gorgées du perdant, a = gorgées comptées pour {a}, s = chrono en secondes, t = seulement si Thomas joue. */
const TY={boit:['🍺','À toi','#7a1230'],donne:['🎯','Tu distribues','#0d5a4c'],tous:['🍻','Tout le monde','#8a4200'],duel:['⚔️','Duel','#4a1a86'],regle:['📜','Nouvelle règle','#123f86'],vote:['👉','Vote','#8a1a63'],chrono:['⏱️','Contre la montre','#8f1d14'],thomas:['👑','Spécial Thomas','#6b4a00'],fin:['✅','Règle terminée','#23364d']};
const CA=[
['boit','{a} boit {2}. Pas de raison particulière.',{a:2}],
['boit','{a}, montre ta dernière photo à la table ou bois {3}.'],
['boit','{a}, laisse {b} lire ton dernier SMS à voix haute. Refus : {3}.'],
['boit','{a}, imite quelqu’un de la table. Si personne ne trouve en 15 secondes : {2}.',{s:15}],
['boit','{a}, parle avec l’accent espagnol jusqu’à ton prochain tour. Chaque oubli : {1}.'],
['boit','{a} boit {1} par verre déjà renversé ce soir. Minimum une.'],
['boit','{a}, raconte ta pire cuite en 20 secondes. Si la table s’ennuie : {2}.',{s:20}],
['boit','{a}, donne le prénom complet des parents de {b}. Raté : {2}.'],
['boit','{a} et {b} échangent leurs verres jusqu’à la prochaine tournée.'],
['boit','{a}, lèche ton coude. Tu ne peux pas. Bois {2}.',{a:2}],
['boit','{a}, fais dix secondes de flamenco. Sans conviction : {2}.',{s:10}],
['boit','{a}, avoue ton pire crush. La table n’y croit pas : {2}.'],
['donne','{a} distribue {3} comme il veut.'],
['donne','{a} choisit son garde du corps. Il boit à sa place pendant 5 cartes.',{d:5,r:'Garde du corps de {a}'}],
['donne','{a}, fais un compliment sincère à {b}, puis fais-lui boire {2}.'],
['donne','{a} donne {1} à chaque personne plus petite que lui.'],
['donne','{a} donne {2} à celui qui a le téléphone le plus cassé.'],
['donne','{a}, pile ou face contre la table. Gagné : tu distribues {3}. Perdu : tu les bois.'],
['tous','Tous ceux qui sont en couple boivent {1}. Les célibataires, {2}. Pour oublier.'],
['tous','Ceux qui ont déjà vomi en soirée avec cette équipe boivent {2}.'],
['tous','Le dernier à toucher le sol boit {2}.'],
['tous','Le dernier debout sur un pied gagne. Les deux premiers tombés boivent {2}.'],
['tous','Ceux qui ont regardé leur téléphone depuis cinq minutes boivent {2}.'],
['tous','Tout le monde trinque en se regardant dans les yeux. Celui qui détourne le regard : {2}.'],
['tous','Le plus jeune et le plus vieux de la table boivent {2} bras croisés.'],
['tous','Ceux qui portent du noir boivent {1}.'],
['tous','Cascade : tout le monde boit en même temps que {a} et s’arrête quand il s’arrête.'],
['tous','Le dernier à crier « ¡Olé! » boit {2}.'],
['tous','Main sur le cœur : ceux qui ont une réunion lundi matin boivent {2}. Courage.'],
['duel','{a} contre {b} : pierre-feuille-ciseaux, en deux manches gagnantes.',{p:2}],
['duel','{a} contre {b} : le premier qui rit a perdu.',{p:2,s:30}],
['duel','{a} contre {b} : bras de fer.',{p:3}],
['duel','{a} contre {b} : citez des marques de bière, à tour de rôle. Le premier à sécher perd.',{p:2}],
['duel','{a} contre {b} : qui tient le plus longtemps sans cligner des yeux ?',{p:2}],
['duel','{a} contre {b} : meilleur cri de taureau. La table désigne le perdant.',{p:2}],
['duel','{a} contre {b} : insultez-vous poliment. La table vote.',{p:2,s:30}],
['duel','{a} contre {b} : citez des mots espagnols, à tour de rôle. « Cerveza » est déjà pris.',{p:2}],
['duel','{a} contre {b} : retenez votre souffle, assis. Le premier qui lâche perd.',{p:2}],
['regle','Interdit de dire « boire », « bois » ou « verre ». Sinon : {1}.',{d:8,r:'Mots interdits : boire, bois, verre'}],
['regle','On ne s’appelle plus par son prénom. Sinon : {1}.',{d:7,r:'Prénoms interdits'}],
['regle','{a} est le maître du pouce. Quand il pose son pouce sur la table, le dernier à l’imiter boit {2}.',{d:10,r:'Maître du pouce : {a}'}],
['regle','On boit de la main gauche. Celui qui se trompe reboit {1}.',{d:8,r:'Main gauche obligatoire'}],
['regle','{a} et {b} sont liés : quand l’un boit, l’autre aussi.',{d:8,r:'{a} et {b} sont liés'}],
['regle','Interdit de pointer du doigt. Le coude, c’est bien. Sinon : {1}.',{d:7,r:'Interdit de pointer du doigt'}],
['regle','{a} est le roi des questions. Celui qui lui répond boit {1}.',{d:8,r:'Ne réponds pas à {a}'}],
['regle','{a} invente une règle. Elle s’applique tout de suite.',{d:9,r:'La règle de {a}'}],
['regle','Chaque phrase finit par « amigo ». Oubli : {1}.',{d:6,r:'Finir par « amigo »'}],
['regle','Interdit de dire non. Sinon : {1}.',{d:7,r:'Interdit de dire non'}],
['vote','À trois, pointez celui qui dormira le premier ce soir. Il boit {2}.'],
['vote','À trois, pointez le plus radin. Il boit {2} et paie la prochaine.'],
['vote','À trois, pointez celui qui tient le moins bien l’alcool. Il distribue {3}, pour l’honneur.'],
['vote','À trois, pointez celui qui va se perdre ce soir. Il boit {1} et partage sa position.'],
['vote','À trois, pointez le plus gros menteur. Il boit {2}. Ou il ment et dit qu’il a bu.'],
['vote','À trois, pointez celui qui finira en garde à vue. Il boit {2}.'],
['vote','À trois, pointez le prochain marié. Il boit {3}. Condoléances.'],
['chrono','{a}, trouve quelqu’un d’extérieur au groupe prêt à trinquer avec toi. Raté : {3}.',{s:60}],
['chrono','{a}, fais rire {b}. Raté : tu bois {2}. Réussi : c’est lui.',{s:20}],
['chrono','{a}, cite six joueurs de l’USAP, passés ou présents. Raté : {2}.',{s:20}],
['chrono','{a}, récite l’alphabet à l’envers jusqu’à P. Raté : {2}.',{s:20}],
['chrono','Toute la table se range par taille, sans parler. Raté : tout le monde boit {1}.',{s:25}],
['chrono','{a}, enlève et remets tes chaussures. Trop lent : {2}.',{s:20}],
['chrono','{a}, cinq pays avec une bonne bière. Raté : {2}.',{s:10}],
['thomas','Thomas, dis « Ambre » sans sourire. Perdu : {2}.',{t:1}],
['thomas','Thomas, cite trois finales perdues par Federer. Ça fait mal ? Bois {2}.',{t:1}],
['thomas','Thomas doit dire du bien de Djokovic. Refus ou grimace : {3}.',{t:1,s:20}],
['thomas','Chacun donne un conseil de mariage à Thomas. Le pire conseil boit {2}.',{t:1}],
['thomas','Thomas, l’heure exacte de la cérémonie ? Raté : {3}, et on prévient Ambre.',{t:1}],
['thomas','Thomas mime un coup droit de Federer. {a} commente comme à Roland-Garros. Le moins bon boit {2}.',{t:1}],
['thomas','Thomas choisit qui l’accompagnera s’il s’enfuit avant la mairie. Ils trinquent.',{t:1}],
['thomas','Interdit de dire « Federer ». Thomas boit double.',{t:1,d:12,r:'Mot interdit : Federer (Thomas boit double)'}],
['thomas','Thomas répond à la question de son choix… posée par {a}. Joker : {3}.',{t:1}],
['thomas','Thomas, appelle quelqu’un et dis juste « c’est fait ». Refus : {3}.',{t:1}]
];
function tournee(){
  const o=scr('La Tournée','#7a1230');let pile=[],regles=[],prev='';
  const bar=el('div','sg-ru');bar.hidden=true;o.s.insertBefore(bar,o.f);
  const rb=()=>{bar.hidden=!regles.length;bar.textContent=regles.map(r=>'📜 '+r.r+' (encore '+r.d+')').join('  ·  ')};
  const next=()=>{o.stopAll();
    const f=regles.find(r=>r.d<=1);
    if(f){regles=regles.filter(r=>r!==f);rb();o.s.style.setProperty('--bg',TY.fin[2]);o.show(E_('✅'),K_('Règle terminée'),T_(f.r),P_('C’est fini. Vous pouvez respirer.'));o.btn(['Carte suivante',next]);return}
    if(pause(o,next)){o.s.style.setProperty('--bg','#0b4a6e');return}
    regles.forEach(r=>r.d--);
    if(!pile.length)pile=mix(CA);
    let i=pile.findIndex(c=>(!(c[2]&&c[2].t)||JO().includes('Thomas'))&&c[0]!==prev&&!(c[2]&&c[2].d&&regles.length>1));if(i<0)i=pile.findIndex(c=>!(c[2]&&(c[2].t||c[2].d)));if(i<0){pile=mix(CA);i=pile.findIndex(c=>!c[2])}
    const c=pile.splice(i,1)[0],x=c[2]||{},ty=TY[c[0]];prev=c[0];
    const a=tireur(/Thomas/.test(c[1])?'Thomas':''),b=(()=>{let q,n=0;do q=tireur(a);while(/Thomas/.test(c[1])&&q==='Thomas'&&n++<5);return q})();
    const f2=s=>txt(s.replace(/\{a\}/g,a).replace(/\{b\}/g,b));
    o.s.style.setProperty('--bg',ty[2]);
    if(x.d)regles.push({r:f2(x.r),d:x.d});rb();if(x.a)boit(a,S(x.a));
    const zone=el('div');o.show(E_(ty[0]),K_(ty[1]+(x.d?' · '+x.d+' cartes':'')),T_(f2(c[1])),x.p?P_('Le perdant boit '+g(S(x.p))+'.'):null,x.s?zone:null);
    const fini=()=>x.p?o.btn([a+' a perdu',()=>{boit(a,S(x.p));next()}],[b+' a perdu',()=>{boit(b,S(x.p));next()}]):o.btn(['Carte suivante',next]);
    if(x.s){o.btn(['Lancer '+x.s+' s',()=>{fini();const n=N_(x.s,1);zone.replaceChildren(n);rebours(o,x.s,r=>{n.textContent=r;if(r<=5)bip(880,.06)},()=>{n.textContent='STOP';bip(220,.5,.2,'sawtooth');buzz([80,40,160])})}],['Passer',next,1])}else fini();
  };
  next();
}

/* ================= JE N'AI JAMAIS / TU PRÉFÈRES ================= */
const JNJ=['vomi dans un taxi','envoyé un message à la mauvaise personne','embrassé quelqu’un de cette table','menti à ma moitié sur l’heure de retour','dormi ailleurs que dans un lit après une soirée','été refoulé d’une boîte','perdu mon téléphone en soirée','perdu une chaussure en soirée','fait semblant de connaître quelqu’un toute une soirée','dit « j’arrive » depuis mon lit','pleuré devant un film et accusé la poussière','fouillé dans le téléphone de quelqu’un','fait un faux arrêt maladie après une cuite','cassé un truc sans l’avouer','mangé un kebab dont je n’ai aucun souvenir','appelé mon ex en étant bourré','fini une soirée torse nu','fait pipi dans une piscine','triché à un jeu à boire. Comme ce soir, par exemple','critiqué quelqu’un présent à cette table','oublié le prénom de quelqu’un au réveil','oublié un anniversaire de couple','dormi en boîte','pris le mauvais train ou raté un avion','payé une tournée en le regrettant aussitôt','dansé sur une table','regardé un match pendant un moment important','googlé mon propre nom','rejoué une dispute sous la douche, en mieux','fait croire que je comprenais l’espagnol','eu peur de la mère de ma copine','bu dans un verre qui n’était pas le mien','dit « plus jamais je bois », puis rebu le soir même','stalké un ex jusqu’en 2014','chanté du Patrick Sébastien avec sincérité','fait une sieste au travail','volé un verre dans un bar','écouté Thomas parler de Federer plus de dix minutes','préféré Djokovic en secret','douté que Thomas trouverait quelqu’un'];
const TP=[['Ne plus jamais boire de bière','Ne plus jamais manger de fromage'],['Tenir le micro au mariage, ivre','Finir en slip sur les photos du mariage'],['Une gueule de bois de trois jours','Que ta mère lise tous tes messages'],['Payer toutes les tournées ce soir','Conduire un karting en slip samedi'],['Dormir dans la baignoire','Dormir avec Thomas'],['Parler comme El Patrón pendant un mois','Danser à chaque fois que tu salues quelqu’un'],['Être sobre toute la soirée','Être le premier couché'],['Un tatouage « Thomas »','Un tatouage choisi par la table'],['Sentir le jamón à vie','Avoir toujours une chaussette mouillée'],['Appeler ton ex maintenant','Appeler ton patron maintenant'],['Ne boire que de la sangria tiède','Ne boire que de la bière sans bulles'],['Te marier demain','Rester célibataire dix ans'],['Dîner avec Federer','Gagner un match contre Djokovic'],['Perdre ton téléphone ce soir','Perdre ton pantalon ce soir'],['Vomir devant tout le monde','Pleurer devant tout le monde'],['Un taureau dans la chambre','La belle-mère dans la chambre'],['Une journée dans la peau de Thomas','Que Thomas passe une journée dans la tienne'],['Savoir quand tu vas mourir','Savoir ce que tes potes pensent de toi'],['Chanter seul au karaoké','Faire un strip-tease raté'],['Un verre d’eau de mer','Un verre de sauce piquante'],['Porter une robe de mariée demain','Raser tes sourcils ce soir'],['Être drôle mais fauché','Être riche mais chiant'],['Que tes blagues ne fassent plus rire','Rire à toutes celles de la table'],['Revivre ta pire cuite','Revivre ton pire râteau']];
function jamais(){const o=scr('Je n’ai jamais','#0d5a4c');let p=[];const n=()=>{if(pause(o,n))return;if(!p.length)p=mix(JNJ);o.show(K_('Je n’ai jamais…'),T_('… '+p.pop()+'.'),P_('Tu l’as déjà fait ? '+g(S(1))+'. Tu es le seul ? '+g(S(3))+' et tu racontes.'));o.btn(['Suivante',n])};n()}
function prefere(){const o=scr('Tu préfères','#8a1a63');let p=[];
  const n=()=>{o.stopAll();if(pause(o,n))return;if(!p.length)p=mix(TP);const c=p.pop(),d=el('div','sg-ch');d.append(el('div','','👈 '+c[0]),el('div','','👉 '+c[1]));o.show(K_('Tu préfères…'),d,P_('À zéro, tout le monde pointe à gauche ou à droite.'));
    o.btn(['3, 2, 1… votez',()=>{o.f.replaceChildren();const k=N_('3'),pp=P_('Préparez vos doigts.');o.show(d,k,pp);rebours(o,3,r=>{k.textContent=r;bip(660,.09)},()=>{k.className='sg-t';k.textContent='Pointez !';pp.textContent='La minorité boit '+g(S(2))+'. Égalité : tout le monde boit '+g(S(1))+'.';bip(990,.4,.16);buzz(150);o.btn(['Suivante',n])})}],['Passer',n,1])};n()}

/* ================= LA BOMBE / 5 SECONDES ================= */
const CAT=['Marques de bière','Cocktails','Villes d’Espagne','Joueurs de tennis (Djokovic compte double)','Raisons de ne pas se marier','Excuses pour rentrer tard','Films avec un mariage','Tapas','Chansons à chanter bourré','Mots espagnols','Joueurs de rugby','Choses qu’on trouve dans un kebab','Synonymes de « bourré »','Défauts de Thomas','Personnages de GTA','Marques de voitures','Boîtes de nuit','Choses à ne pas dire à sa belle-mère','Pays qui commencent par une voyelle','Anciens profs ou patrons détestés','Fromages','Chansons de Patrick Sébastien ou de Johnny','Prénoms d’ex de la table','Sports où on peut boire'];
function bombe(){const o=scr('La Bombe','#8f1d14');
  const a=()=>{o.stopAll();o.busy=false;const c=R(CAT);o.show(E_('💣'),K_('Thème'),T_(c),P_('Donne une réponse, passe le téléphone au voisin. Pas de répétition. Celui qui l’a en main quand ça explose boit '+g(S(3))+'.'));
    o.btn(['Allumer la mèche',()=>{o.busy=true;audio();const fin=Date.now()+15000+Math.random()*30000,e=E_('💣'),deb=Date.now();e.style.fontSize='130px';o.show(K_('Thème : '+c),e,T_('Passe à ton voisin !'));o.f.replaceChildren();
      const tic=()=>{const r=fin-Date.now();if(r<=0)return boom();bip(r<6000?1200:900,.04,.16);buzz(12);e.style.transform='scale('+(1.12)+')';o.later(()=>{e.style.transform=''},70);o.later(tic,Math.max(130,Math.min(1000,(r/(fin-deb))*1000)))};tic()}],['Autre thème',a,1])};
  const boom=()=>{o.busy=false;boum();buzz([300,60,300]);o.s.classList.add('boom');o.later(()=>o.s.classList.remove('boom'),1500);patron('boit',.3);qui(o,'💥 Boum ! Qui l’avait en main ?',n=>{if(n)boit(n,S(3));if(n){o.show(E_('🍺'),T_(n+' boit '+g(S(3))+'.'));o.btn(['Nouvelle bombe',a])}else a()},'Passer')};
  a()}
const CQ=['cocktails','raisons d’aimer Ambre','joueurs de tennis suisses ou français','marques de bière espagnoles','choses qu’on fait bourré','villes entre Béziers et l’Espagne','excuses pour un retard','insultes de grand-mère','chansons de mariage','danses','choses dans la valise de Thomas','mots espagnols qui finissent en « o »','films d’OSS 117 ou de Jean Dujardin','sauces','raisons d’appeler la police','prénoms de rugbymans','choses qu’on regrette le lendemain','alcools à moins de 20 degrés','cris d’animaux, avec le son','émissions de télé','positions pour dormir','gros mots en espagnol','légendes du foot','trucs à ne pas dire à la mairie'];
function cinq(){const o=scr('5 secondes','#4a1a86');let p=[],w='';
  const n=()=>{o.stopAll();o.busy=false;if(pause(o,n))return;if(!p.length)p=mix(CQ);w=tireur(w);const c=p.pop();o.show(K_(w+', prépare-toi'),T_('Cite 3 '+c),P_('Cinq secondes. Pas une de plus.'));
    o.btn(['Partez !',()=>{o.busy=true;const k=N_('5');o.show(K_('Cite 3 '+c),k);const f=()=>o.btn(['Réussi',()=>{o.stopAll();o.busy=false;o.show(E_('😎'),T_(w+' distribue '+g(S(2))+'.'));o.btn(['Suivant',n])}],['Raté',()=>{o.stopAll();o.busy=false;boit(w,S(2));o.show(E_('🍺'),T_(w+' boit '+g(S(2))+'.'));o.btn(['Suivant',n])},1]);f();
      rebours(o,5,r=>{k.textContent=r;bip(880,.07)},()=>{k.textContent='0';bip(200,.6,.2,'sawtooth');buzz(300)})}],['Passer',n,1])};n()}

/* ================= CARTES : CERCLE DES ROIS, LE BUS ================= */
const CO=['♠','♥','♦','♣'],VA=['A','2','3','4','5','6','7','8','9','10','V','D','R'],rouge=c=>c.c==='♥'||c.c==='♦',val=c=>c.v===0?14:c.v+1;
const jeu52=()=>mix(CO.flatMap(c=>VA.map((_,v)=>({c,v}))));
const carte=(c,sm)=>{const e=el('div','sg-card'+(sm?' sm':'')+(c&&rouge(c)?' r':''));if(c)e.append(VA[c.v],el('span','',c.c));else{e.style.background='repeating-linear-gradient(45deg,#7a1230 0 10px,#a51b43 10px 20px)'}return e};
const ROIS=[()=>['Cascade','Tout le monde boit tant que celui qui a tiré boit.'],()=>['Tu distribues','Donne '+g(S(2))+' à qui tu veux.'],w=>['C’est pour toi',w+' boit '+g(S(2))+'.',S(2)],()=>['Au sol','Le dernier à toucher le sol boit '+g(S(2))+'.'],()=>['Pierre-feuille-ciseaux','Choisis ton adversaire. Le perdant boit '+g(S(2))+'.'],()=>['Je n’ai jamais','Dis un « Je n’ai jamais ». Les coupables boivent '+g(S(1))+'.'],()=>['Au ciel','Le dernier à lever le doigt boit '+g(S(2))+'.'],()=>['Binôme','Choisis quelqu’un : quand tu bois, il boit, jusqu’au prochain 8.'],()=>['Rime','Dis un mot. Chacun trouve une rime. Le premier à sécher boit '+g(S(2))+'.'],()=>['Catégorie','Choisis un thème. Le premier à sécher boit '+g(S(2))+'.'],()=>['Nouvelle règle','Invente une règle. Elle tient jusqu’au prochain valet.'],()=>['Reine des questions','Celui qui répond à tes questions boit '+g(S(1))+', jusqu’à la prochaine dame.']];
function rois(){const o=scr('Cercle des rois','#6b4a00');let d=jeu52(),r=0,w='';
  o.show(carte(null),T_('52 cartes, 4 rois'),P_('Posez un verre vide au milieu. Chacun tire à son tour. Les trois premiers rois versent un peu de leur verre dedans. Le quatrième le boit.'));
  const n=()=>{if(!d.length||r>3){d=jeu52();r=0}w=tireur(w);const c=d.pop(),roi=c.v===12;if(roi)r++;
    const x=roi?(r<4?['Roi n° '+r,w+' verse un peu de son verre dans la coupe. Encore '+(4-r)+'.']:['Le quatrième roi !',w+' boit la coupe. Trop chargée ? La table a le droit de l’aider.']):ROIS[c.v](w);if(x[2])boit(w,x[2]);
    if(roi&&r===4){corne();buzz([100,50,200]);patron('boit',.5)}
    o.show(K_(w+' tire'),carte(c),T_(x[0]),P_(x[1]),el('p','sg-note',r===4?'Partie terminée':d.length+' cartes · '+r+' roi'+(r>1?'s':'')+' sur 4'));o.btn([r===4?'Nouvelle partie':'Carte suivante',n])};
  o.btn(['Tirer la première carte',n])}
function bus(){const o=scr('Le Bus','#123f86');let w,d,m,ko;
  const go=n=>{w=n||tireur(w);d=jeu52();m=[];ko=0;q()};
  const deb=()=>{o.show(E_('🚌'),T_('Qui prend le bus ?'),P_('Quatre questions, quatre cartes. Une erreur : tu bois et tu repars au premier arrêt. Au bout de quatre erreurs, le chauffeur te laisse descendre.'));o.btn(['Au hasard',()=>go()],['Choisir',()=>qui(o,'Qui monte ?',n=>go(n),null),1])};
  const Q=[['Rouge ou noir ?',[['🔴 Rouge',c=>rouge(c)],['⚫ Noir',c=>!rouge(c)]]],['Plus haut ou plus bas ?',[['⬆️ Plus',c=>val(c)>val(m[0])],['⬇️ Moins',c=>val(c)<val(m[0])]]],['Entre les deux ou dehors ?',[['Entre',c=>{const a=[val(m[0]),val(m[1])].sort((x,y)=>x-y);return val(c)>a[0]&&val(c)<a[1]}],['Dehors',c=>{const a=[val(m[0]),val(m[1])].sort((x,y)=>x-y);return val(c)<a[0]||val(c)>a[1]}]]],['Quelle couleur ?',CO.map((s,i)=>[s+' '+['Pique','Cœur','Carreau','Trèfle'][i],c=>c.c===s])]];
  const row=x=>{const r=el('div','sg-row');m.concat(x||[]).forEach(c=>r.appendChild(carte(c,1)));return r};
  const q=()=>{const e=m.length,z=Q[e];o.show(K_(w+' · arrêt '+(e+1)+' sur 4'),row(),T_(z[0]),P_('Erreur : '+g(S(e+1))+'.'));
    o.btn(...z[1].map(([t,f])=>[t,()=>{if(!d.length)d=jeu52();const c=d.pop(),ok=f(c);
      if(ok){const r=row(c);m.push(c);if(m.length===4){bravo();o.show(E_('🏁'),r,T_(w+' descend du bus !'),P_('Il distribue '+g(S(4))+'.'));o.btn(['Passager suivant',deb])}else{bip(990,.12,.12);o.show(r,E_('✅'),T_('Bien vu.'));o.btn(['Arrêt suivant',q])}}
      else{const n=S(e+1),r=row(c);boit(w,n);ko++;m=[];bip(200,.35,.16,'sawtooth');buzz(150);const fin=ko>=4;o.show(r,E_('🍺'),T_(w+' boit '+g(n)+'.'),P_(fin?'Quatrième erreur : le chauffeur te laisse descendre, par pitié.':'Retour au premier arrêt. Erreur '+ko+' sur 4.'));o.btn(fin?['Passager suivant',deb]:['Reprendre le bus',q])}}]))};
  deb()}

/* ================= PMU ================= */
const CH=[['♠','🐂','El Toro'],['♥','👰','Ambre'],['♦','🎾','Federer'],['♣','😱','Djokovic']];
function pmu(){const o=scr('PMU de Saragosse','#0b5e45');let B={};
  const mise=()=>{o.stopAll();o.busy=false;const ul=el('ul','sg-li');JO().forEach(n=>{if(B[n]==null)B[n]=Math.floor(Math.random()*4);const li=el('li');li.append(el('span','',n));CH.forEach((c,i)=>{const b=el('button',B[n]===i?'on':'',c[1]);b.setAttribute('aria-label',n+' parie sur '+c[2]);b.addEventListener('click',()=>{B[n]=i;li.querySelectorAll('button').forEach((x,j)=>x.classList.toggle('on',j===i))});li.appendChild(b)});ul.appendChild(li)});
    o.show(P_('🐂 El Toro · 👰 Ambre · 🎾 Federer · 😱 Djokovic. Touche pour changer de champion.'),ul);o.b.classList.add('up');o.btn(['Départ !',()=>{o.f.replaceChildren();const k=N_('3');o.show(k);o.busy=true;rebours(o,3,r=>{k.textContent=r;bip(520,.1)},()=>{bip(1040,.5,.18);course()})}],['Mélanger',()=>{B={};mise()},1])};
  const course=()=>{const N=7,p=[0,0,0,0],tr=el('div','sg-tr'),I=CH.map(c=>{const l=el('div','ln'),i=el('i','',c[1]);l.append(el('small','',c[2]),i);tr.appendChild(l);return i}),info=el('p','sg-p','Et ils sont partis !');let haie=1;info.style.minHeight='48px';o.show(tr,info);
    const pos=()=>I.forEach((i,j)=>{i.style.left='calc('+(p[j]/N)+' * (100% - 44px))'});pos();
    const t=o.every(()=>{const j=Math.floor(Math.random()*4);p[j]++;bip(300+p[j]*70,.05,.08);info.textContent=CH[j][2]+' avance.';
      if(p[j]>=N){o.stop(t);pos();return o.later(()=>fin(j),900)}
      if(Math.min(...p)>=haie&&haie<N-1){haie++;const k=Math.floor(Math.random()*4);p[k]--;info.textContent='Haie ! '+CH[k][2]+' recule.'+(k===3?' Personne n’est triste.':'')}pos()},620)};
  const fin=j=>{o.busy=false;const J=JO(),G1=J.filter(n=>B[n]===j),L=J.filter(n=>B[n]!==j);L.forEach(n=>boit(n,S(2)));if(G1.length)bravo();
    o.show(E_(CH[j][1]),T_(CH[j][2]+' gagne !'),P_(G1.length?G1.join(', ')+' : '+g(S(3))+' à distribuer chacun.':'Personne n’avait parié dessus. Bravo la table.'),P_(L.length?'Boivent '+g(S(2))+' : '+L.join(', ')+'.':'Tout le monde a gagné. Tout le monde trinque.'));o.btn(['Nouvelle course',mise])};
  mise()}

/* ================= CHRONOS ================= */
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
let alerte=null;
function minuteur(){const o=scr('Prochaine tournée','#8a4200');
  const choix=()=>{o.stopAll();const c=el('div','sg-chips');c.style.justifyContent='center';[10,15,20,30,45].forEach(n=>{const b=el('button',(D.tour&&D.tour.m)===n?'on':'',n+' min');b.addEventListener('click',()=>{audio();D.tour={m:n,fin:Date.now()+n*6e4};save();buzz(20);vue()});c.appendChild(b)});o.show(E_('🍻'),T_('La prochaine tournée dans…'),c,P_('Le chrono continue pendant les autres jeux. À zéro, il désigne celui qui va au bar. Jamais Thomas : il ne paie pas.'));o.f.replaceChildren()};
  const vue=()=>{o.stopAll();const gl=el('div','sg-glass'),i=el('i'),n=N_('',1);gl.appendChild(i);o.show(gl,n,P_('Laisse le Mode soirée ouvert pour entendre l’alarme.'));const f=()=>{if(!D.tour)return choix();const r=Math.max(0,Math.ceil((D.tour.fin-Date.now())/1000));n.textContent=mmss(r);i.style.height=Math.min(100,r/(D.tour.m*60)*92)+'%'};f();o.every(f,500);o.btn(['+ 5 min',()=>{D.tour.fin+=3e5;D.tour.m+=5;save();f()}],['Arrêter',()=>{D.tour=null;save();choix()},1])};
  D.tour?vue():choix()}
function sonne(){const o=alerte=scr('Tournée !','#8f1d14','al'),m=D.tour.m,L=JO().filter(n=>n!=='Thomas'),w=R(L);D.tour=null;save();corne();o.later(corne,1600);buzz([300,100,300,100,500]);patron('boit',1);
  const fin=x=>{if(x){D.tour={m:x,fin:Date.now()+x*6e4};save()}o.close();alerte=null};o.s.querySelector('.sg-bk').addEventListener('click',()=>{alerte=null});
  o.show(E_('🔔'),T_('C’est l’heure de la tournée !'),P_(w+' va au bar. Thomas garde son portefeuille fermé.'));o.btn(['Rebelote dans '+m+' min',()=>fin(m)],['Stop',()=>fin(0),1])}
function minute(){const o=scr('Une gorgée par minute','#0d5a4c');
  const go=N=>{o.busy=true;audio();let i=1,end=Date.now()+6e4;const k=K_(''),n=N_('60'),p=P_('');o.show(k,n,p);o.btn(['Arrêter',()=>o.close(),1]);
    const top=()=>{k.textContent='Gorgée '+i+' sur '+N;p.textContent=i===Math.ceil(N/2)?'Mi-temps : celle-ci, c’est de l’eau. Pour tout le monde.':'Buvez ! Une petite gorgée, bière ou soft.';corne();buzz([200,80,200])};top();
    const t=o.every(()=>{const r=Math.ceil((end-Date.now())/1000);if(r<=0){i++;if(i>N){o.stop(t);o.busy=false;JO().forEach(x=>boit(x,N));bravo();o.show(E_('🏆'),T_(N+' minutes, '+N+' gorgées'),P_('Respect. Maintenant, un grand verre d’eau.'));return o.btn(['Terminé',()=>o.close()])}end+=6e4;n.textContent='60';return top()}n.textContent=r;if(r<=3&&n.dataset.r!=r){n.dataset.r=r;bip(700,.08)}if(r===45)p.textContent='Prochaine gorgée à zéro.'},200)};
  o.show(E_('⏱️'),T_('Combien de minutes ?'),P_('Tout le monde boit une petite gorgée à chaque minute. Bière ou soft, pas d’alcool fort.'));o.btn(['10',()=>go(10)],['15',()=>go(15)],['20',()=>go(20)])}
function sante(){const o=scr('Santé !','#8a4200');const n=()=>{o.stopAll();const k=N_('3'),p=P_('Verres en l’air…');o.show(k,p);o.f.replaceChildren();audio();rebours(o,3,r=>{k.textContent=r;bip(523,.14,.16)},()=>{k.className='sg-n m';k.textContent='SANTÉ !';p.textContent='Le dernier à trinquer boit '+g(S(2))+'.';corne();buzz([60,40,200]);o.btn(['Encore',n])})};n()}
function culsec(){const o=scr('Cul sec chrono','#7a1230');
  const deb=()=>{o.stopAll();const L=Object.entries(D.cul).sort((a,b)=>a[1]-b[1]),ul=el('ul','sg-li');L.forEach(([n,t],i)=>{const li=el('li');li.append(el('span','',(['🥇','🥈','🥉'][i]||(i+1)+'.')+' '+n),el('span','',t.toFixed(2)+' s'));ul.appendChild(li)});o.show(E_('🍺'),T_('Le verre le plus rapide'),P_('Bière ou soft uniquement, jamais d’alcool fort. Le record de la table distribue '+g(S(4))+'.'),L.length?ul:null);o.btn(['Choisir le buveur',()=>qui(o,'Qui s’y colle ?',go,null)])};
  const go=w=>{o.f.replaceChildren();const k=N_('3'),p=P_(w+', main sur le verre.');o.show(k,p);audio();rebours(o,3,r=>{k.textContent=r;bip(523,.12)},()=>{bip(1046,.4,.18);const t0=performance.now();k.className='sg-n m';p.textContent='Arrête quand le verre touche la table, vide.';o.every(()=>{k.textContent=((performance.now()-t0)/1000).toFixed(1)},70);
    o.btn(['Verre posé !',()=>{const t=(performance.now()-t0)/1000,best=Math.min(9999,...Object.values(D.cul));o.stopAll();if(!D.cul[w]||t<D.cul[w])D.cul[w]=t;save();const rec=t<best;if(rec)bravo();o.show(E_(rec?'🏆':'🍺'),N_(t.toFixed(2),1),T_(rec?w+' prend le record !':w+', on a vu mieux.'),P_(rec?'Il distribue '+g(S(4))+'.':'Record à battre : '+best.toFixed(2)+' s.'));o.btn(['Classement',deb])}])})};deb()}
function sablier(){const o=scr('Sablier à gages','#4a1a86');const go=s=>{audio();const k=N_(s>99?mmss(s):s,1);o.show(E_('⏳'),k);o.btn(['Arrêter',deb,1]);rebours(o,s,r=>{k.textContent=s>99?mmss(r):r;if(r<=5)bip(880,.07)},()=>{k.textContent='STOP';bip(200,.7,.2,'sawtooth');buzz([200,60,300]);o.btn(['Encore',()=>go(s)],['Changer',deb,1])})};
  const deb=()=>{o.stopAll();o.show(E_('⏳'),T_('Combien de temps ?'),P_('Pour un gage, un discours, ou pour laisser Thomas parler de Federer.'));o.btn(['15 s',()=>go(15)],['30 s',()=>go(30)],['1 min',()=>go(60)],['3 min',()=>go(180)])};deb()}

/* ================= TESTS DE SOBRIÉTÉ =================
   Chaque test : fn(o, joueur, fin(score 0-100, détail)). */
const LOI='C’est un jeu, pas un éthylotest. Quel que soit le résultat : si tu as bu, tu ne conduis pas. Taxi ou à pied.';
const VL=['Un chasseur sachant chasser doit savoir chasser sans son chien.','Tres tristes tigres tragaban trigo en un trigal.','Les chaussettes de l’archiduchesse sont-elles sèches, archi-sèches ?','Si six scies scient six cyprès, six cents scies scient six cents cyprès.','Je veux et j’exige d’exquises excuses.','Seize jacinthes sèchent dans seize sachets secs.','Federer fait face à Djoko, Djoko fait fausse route, Federer fait fort.'];
const juge=(o,fin,L)=>o.btn(...L.map(([t,s,d],i)=>[t,()=>fin(s,d),i>0]));
const TS=[
 ['ligne','〰️','La ligne droite','Suis la route au doigt',(o,w,fin)=>{
  const cv=el('canvas','sg-cv'),p=P_('Pars du point vert et suis la route jusqu’au drapeau, sans lever le doigt.');o.show(p,cv);o.f.replaceChildren();
  o.later(()=>{const r=cv.getBoundingClientRect(),W=r.width,H=r.height,dp=Math.min(3,devicePixelRatio||1);cv.width=W*dp;cv.height=H*dp;const c=cv.getContext('2d');c.scale(dp,dp);
   const ph=Math.random()*6.28,y0=36,y1=H-36,X=y=>{const u=(y-y0)/(y1-y0);return W/2+Math.sin(u*9+ph)*W*.26*Math.min(1,u*4,(1-u)*4)};
   c.lineCap='round';const tr=(l,col,ds)=>{c.beginPath();c.setLineDash(ds||[]);for(let y=y0;y<=y1;y+=3)c.lineTo(X(y),y);c.lineWidth=l;c.strokeStyle=col;c.stroke();c.setLineDash([])};tr(34,'#3a3a46');tr(3,'#ffd166',[12,12]);
   c.fillStyle='#2fc97a';c.beginPath();c.arc(X(y0),y0,17,0,7);c.fill();c.font='28px serif';c.textAlign='center';c.fillText('🏁',X(y1),y1+10);
   const NB=30,bin=Array(NB).fill(null);let on=false,l=null,lev=0,done=false;
   const pt=e=>{const q=cv.getBoundingClientRect();return[e.clientX-q.left,e.clientY-q.top]};
   const end=()=>{if(done)return;done=true;o.busy=false;const m=bin.reduce((a,b)=>a+(b==null?55:Math.min(55,b)),0)/NB,sc=Math.max(0,Math.min(100,Math.round(108-m*3.2-lev*10)));o.later(()=>fin(sc,'écart moyen '+Math.round(m)+' px'+(lev?', doigt levé '+lev+' fois':'')),500)};
   const seg=(a,b)=>{const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4));for(let i=1;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n,k=Math.floor((y-y0)/(y1-y0)*NB);if(k>=0&&k<NB){const d=Math.abs(x-X(y));bin[k]=bin[k]==null?d:Math.max(bin[k],d)}}c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineWidth=6;c.strokeStyle='#ff5fa8';c.stroke()};
   cv.addEventListener('pointerdown',e=>{if(done)return;const a=pt(e);if(!l&&a[1]>y0+50){p.textContent='Commence par le point vert, en haut.';return}try{cv.setPointerCapture(e.pointerId)}catch(x){}on=true;if(l){lev++;seg(l,a)}else{o.busy=true;o.later(end,20000)}l=a});
   cv.addEventListener('pointermove',e=>{if(!on||done)return;const a=pt(e);seg(l,a);l=a;if(a[1]>=y1-6&&bin.filter(x=>x!=null).length>NB*.6)end()});
   ['pointerup','pointercancel'].forEach(k=>cv.addEventListener(k,()=>{on=false}));
  },60)}],
 ['reflexe','⚡','Les réflexes','Trois fois vert, trois fois vite',(o,w,fin)=>{
  const z=el('button','sg-z','Touche pour commencer');z.style.background='#33323f';o.show(z);o.f.replaceChildren();let st='off',t0=0,L=[],t=0;
  const arme=()=>{st='wait';z.style.background='#a3162b';z.textContent='Attends le vert…';t=o.later(()=>{st='go';t0=performance.now();z.style.background='#12894f';z.textContent='MAINTENANT !'},1100+Math.random()*2400)};
  const note=(ms,m)=>{L.push(ms);st='off';z.style.background='#33323f';if(L.length>=3){st='end';const a=L.reduce((x,y)=>x+y,0)/3;z.textContent=m;o.busy=false;o.later(()=>fin(Math.max(0,Math.min(100,Math.round(100-(a-280)/5.5))),Math.round(a)+' ms de moyenne'),700)}else z.textContent=m+' Touche pour l’essai '+(L.length+1)+' sur 3.'};
  z.addEventListener('pointerdown',e=>{e.preventDefault();if(st==='off'){o.busy=true;arme()}else if(st==='wait'){o.stop(t);note(900,'Trop tôt !')}else if(st==='go'){const ms=Math.min(1500,Math.round(performance.now()-t0));note(ms,ms+' ms.')}})}],
 ['memoire','🧠','La mémoire','Répète la commande du barman',(o,w,fin)=>{
  const IC=['🍺','🍷','🍋','🐂'],pad=el('div','sg-pad'),p=K_('Regarde bien la commande.'),B=IC.map(i=>{const b=el('button','',i);b.disabled=true;pad.appendChild(b);return b}),seq=[];while(seq.length<6){const k=Math.floor(Math.random()*4);if(k!==seq[seq.length-1])seq.push(k)}
  o.show(p,pad);o.f.replaceChildren();o.busy=true;let i=0,ok=0;const fl=(b,d)=>{b.classList.add('on');o.later(()=>b.classList.remove('on'),d)};
  seq.forEach((k,j)=>o.later(()=>{fl(B[k],420);bip(400+k*130,.14,.1,'triangle')},700+j*640));
  o.later(()=>{p.textContent='À toi ! 0 sur 6';B.forEach(b=>b.disabled=false)},700+6*640);
  B.forEach((b,k)=>b.addEventListener('click',()=>{if(i>=6)return;fl(b,140);bip(400+k*130,.1,.1,'triangle');const bon=seq[i]===k;i++;if(bon)ok++;p.textContent='À toi ! '+i+' sur 6';if(!bon||i>=6){i=6;B.forEach(x=>x.disabled=true);p.textContent=ok===6?'Commande parfaite.':'Ce n’était pas ça. C’était '+seq.map(x=>IC[x]).join(' ');o.busy=false;o.later(()=>fin(Math.round(ok/6*100),ok+' sur 6'),1600)}}))}],
 ['horloge','🕙','L’horloge interne','Arrête à 10 secondes pile',(o,w,fin)=>{
  const n=N_('0.0',1),p=P_('Le chrono disparaît après 3 secondes. Arrête-le à 10 secondes pile, sans aide de la table.');o.show(n,p);
  o.btn(['Démarrer',()=>{o.busy=true;const t0=performance.now();const t=o.every(()=>{const s=(performance.now()-t0)/1000;n.textContent=s<3?s.toFixed(1):'??';if(s>25){o.stop(t);stop()}},60);
   const stop=()=>{o.stopAll();o.busy=false;const s=(performance.now()-t0)/1000,d=Math.abs(s-10);n.textContent=s.toFixed(2);o.f.replaceChildren();o.later(()=>fin(Math.max(0,Math.round(100-Math.max(0,d-.25)*26)),s.toFixed(2).replace('.',',')+' s'),1300)};o.btn(['STOP',stop])}])}],
 ['virelangue','👅','Le virelangue','La table juge la diction',(o,w,fin)=>{o.show(K_(w+' lit à voix haute, vite et sans pause'),T_('« '+R(VL)+' »'),P_('La table juge.'));juge(o,fin,[['Nickel',100,'diction parfaite'],['Pâteux',50,'diction pâteuse'],['Du russe',10,'langue inconnue']])}],
 ['flamant','🦩','Le flamant rose','Dix secondes sur un pied',(o,w,fin)=>{o.show(E_('🦩'),T_(w+', debout, un pied en l’air, bras écartés'),P_('Loin des tables et des escaliers. Un pote juste à côté.'));
  o.btn(['Lancer 10 s',()=>{o.busy=true;const n=N_('10');o.show(K_('Ne pose pas le pied'),n);o.btn(['Il est tombé',()=>{const r=+n.textContent||0;o.stopAll();o.busy=false;fin(Math.round((10-r)*6),'tombé à '+(10-r)+' s')},1]);rebours(o,10,r=>{n.textContent=r;if(r<=3)bip(700,.08)},()=>{o.busy=false;bip(1040,.4,.15);o.show(E_('🦩'),T_('Verdict de la table ?'));juge(o,fin,[['Tenu',100,'tenu 10 s'],['Ça tanguait',55,'tenu, mais ça tanguait']])})}])}]
];
const VER=[[15,'🧐','Frais comme Federer en 2006','Suspect. La Policía te garde à l’œil.'],[35,'🙂','Joyeux','Le sourire est là, les jambes aussi.'],[55,'🥴','Bien entamé','Tu parles fort et tu crois chuchoter.'],[78,'😵‍💫','Rapta','Un grand verre d’eau, et plus personne ne te prête son téléphone.'],[101,'🚨','Rapta intégral','Assis, de l’eau, et un pote reste avec toi.']];
const jauge=v=>{const m=el('div','sg-m'),i=el('i');i.style.left=Math.max(2,Math.min(98,v))+'%';m.appendChild(i);return m};
function testSeul(T){const o=scr(T[2],'#123f86');const go=w=>{o.stopAll();o.busy=false;T[4](o,w,(s,d)=>{const r=100-s;o.show(E_(T[1]),T_(r<25?'Pas mal, '+w+'.':r<60?w+', ça tangue.':w+', c’est grave.'),P_(d+' · rapta à '+r+' %'),jauge(r),r>=60?P_('Sentence : un verre d’eau.'):null,el('p','sg-w',LOI));o.btn(['Au suivant',deb],['Rejouer',()=>go(w),1])})};const deb=()=>{o.busy=false;qui(o,'Qui passe le test ?',go,null)};deb()}
function controle(){const o=scr('Contrôle de la Policía','#123f86');
  const deb=()=>{o.stopAll();o.busy=false;qui(o,'🚔 Qui se fait contrôler ?',go,null)};
  const go=w=>{const L=[];const suite=()=>{const T=TS[L.length];if(!T)return bilan(w,L);o.stopAll();o.busy=false;o.show(E_(T[1]),K_(w+' · épreuve '+(L.length+1)+' sur '+TS.length),T_(T[2]),P_(T[3]+'.'));o.btn(['C’est parti',()=>T[4](o,w,(s,d)=>{L.push([T,s,d]);suite()})])};suite()};
  const bilan=(w,L)=>{o.stopAll();o.busy=false;const r=Math.round(100-L.reduce((a,x)=>a+x[1],0)/L.length),v=VER.find(x=>r<x[0]);D.rap[w]=r;save();const n=N_('0 %',1);let k=0;const ul=el('ul','sg-li');L.forEach(([T,s,d])=>{const li=el('li');li.append(el('span','',T[1]+' '+T[2]),el('span','',d));li.lastChild.style.cssText='font-weight:600;font-size:13px;text-align:right;max-width:52%';ul.appendChild(li)});
    o.show(K_('Rapta-mètre de '+w),n,jauge(r),T_(v[1]+' '+v[2]),P_(v[3]),el('p','sg-w',LOI),ul);const t=o.every(()=>{k=Math.min(r,k+2);n.textContent=k+' %';if(k>=r)o.stop(t)},30);if(r<35)bravo();else patron('verdict',.8);o.btn(['Au suivant',deb],['Classement',()=>{o.close();onglet('sobre');root.scrollTop=1e4},1])};
  deb()}

/* ================= TABLE ET SCORES ================= */
function table(){const o=scr('La table','#23364d');const c=el('div','sg-chips'),l=el('div','sg-chips');c.style.justifyContent=l.style.justifyContent='center';
  const nj=K_('');const d=()=>{nj.textContent=JO().length+' joueurs. Touche un prénom pour le sortir ou le remettre.'};d();
  TOUS().forEach(n=>{const b=el('button',D.off.includes(n)?'':'on',n);b.setAttribute('aria-pressed',!D.off.includes(n));b.addEventListener('click',()=>{const off=D.off.includes(n);if(!off&&JO().length<=2)return;D.off=off?D.off.filter(x=>x!==n):D.off.concat(n);b.classList.toggle('on',off);b.setAttribute('aria-pressed',off);save();d()});c.appendChild(b)});
  ['🙂 Tranquille','🍻 Normal','🔥 Rapta'].forEach((t,i)=>{const b=el('button',D.lv===i?'on':'',t);b.addEventListener('click',()=>{D.lv=i;save();[...l.children].forEach((x,j)=>x.classList.toggle('on',j===i))});l.appendChild(b)});
  o.show(T_('Qui joue ?'),nj,c,T_('Niveau'),l,P_('Tranquille retire une gorgée à chaque sanction, Rapta en ajoute une.'));o.btn(['C’est bon',()=>o.close()])}
function ardoise(){const o=scr('L’ardoise','#23364d');const f=()=>{const ul=el('ul','sg-li');JO().sort((a,b)=>(D.gor[b]||0)-(D.gor[a]||0)).forEach((n,i)=>{const v=D.gor[n]||0,li=el('li'),mo=el('button','','−'),pl=el('button','','+');mo.setAttribute('aria-label','Retirer une gorgée à '+n);pl.setAttribute('aria-label','Ajouter une gorgée à '+n);mo.addEventListener('click',()=>{boit(n,-1);f()});pl.addEventListener('click',()=>{boit(n,1);f()});li.append(el('span','',(i===0&&v?'👑 ':'')+n),mo,el('span','',v),pl);li.children[2].style.cssText='min-width:34px;text-align:center';ul.appendChild(li)});
  const y=o.b.scrollTop;o.show(P_('Gorgées distribuées par les jeux ce soir, sur ce téléphone.'),ul,el('p','sg-w','Quelqu’un ne va pas bien ? On ne le laisse pas seul, on l’allonge sur le côté, et on appelle le 112.'));o.b.classList.add('up');o.b.scrollTop=y};f();let sur=0;o.btn(['Fermer',()=>o.close()],['Remettre à zéro',()=>{if(!sur){sur=1;o.f.lastChild.textContent='Appuie encore pour confirmer';return}sur=0;D.gor={};save();o.f.lastChild.textContent='Remettre à zéro';f()},1])}

/* ================= ACCUEIL ================= */
let home=()=>{},onglet=()=>{};
const anc=id=>{const d=G('dx');const x=root&&root.querySelector('.x');x&&x.click();try{const s=G('switchTab');s&&s('challenges')}catch(e){}setTimeout(()=>{try{d&&d.hub&&d.hub('',id)}catch(e){}},150)};
window.evgSR=function(m){
  root=m;cur=null;alerte=null;m.classList.add('sg');
  const g0=m.querySelector('.gr'),old=[...g0.children],by=t=>old.find(b=>b.textContent.includes(t));
  const pn=k=>{const d=el('div','sg-pn');d.dataset.k=k;return d},PN={amb:pn('amb'),jeux:pn('jeux'),chrono:pn('chrono'),sobre:pn('sobre')};
  const hd=m.querySelector('.hd'),top=el('div','sg-top'),tabs=el('div','sg-tabs');
  const bT=el('button'),bM=el('button'),bA=el('button','','📋 L’ardoise');bT.addEventListener('click',table);bM.addEventListener('click',minuteur);bA.addEventListener('click',ardoise);top.append(bT,bM,bA);
  const hero=(t,s,bg,fn)=>{const b=el('button','sg-hero');b.style.background=bg;b.append(el('b','',t),el('span','',s));b.addEventListener('click',()=>{buzz(25);fn()});return b};
  const grille=L=>{const d=el('div','gr sg-g');L.filter(Boolean).forEach(x=>{if(x instanceof Node){x.classList.remove('w');d.appendChild(x);return}const [ic,t,s,bg,fn]=x,b=el('button');b.style.background=bg;b.append(el('i','',ic),el('span','',t),el('small','',s));b.addEventListener('click',()=>{buzz(25);fn()});d.appendChild(b)});return d};
  const autres=L=>{const c=el('div','sg-chips');L.forEach(([t,id])=>{const b=el('button','',t);b.addEventListener('click',()=>anc(id));c.appendChild(b)});return c};
  const note=t=>el('p','sg-note',t);
  const refl=by('Réflexes');if(refl)refl.querySelector('span').textContent='Réflexes de Thomas';
  /* Ambiance : l'ancien écran, intact (premier .gr de la page, où v55 ajoute le compteur de verres). */
  const tp=m.querySelector('.tp'),pl=m.querySelector('.pl'),ft=m.querySelector('.ft');
  PN.amb.append(...[tp,pl,g0].filter(Boolean));
  PN.jeux.append(hero('La Tournée','Le jeu principal : des cartes, des duels, des règles qui durent. On pose le téléphone et on boit.','linear-gradient(120deg,#d81b4a,#7a1230)',tournee),
    grille([['💣','La Bombe','Passe-la avant qu’elle explose','#b3261b',bombe],['🏇','PMU','Parie, regarde courir, bois','#0f7a59',pmu],['🖐️','5 secondes','Cite 3 trucs, vite','#6427b5',cinq],['🙈','Je n’ai jamais','Les coupables boivent','#0f7565',jamais],['👑','Cercle des rois','52 cartes, 4 rois, 1 coupe','#8a6000',rois],['🚌','Le Bus','4 questions pour descendre','#1a55b3',bus],['🤔','Tu préfères','La minorité boit','#a82079',prefere],by('Thomas boit'),by('Ambre ou Roger'),refl]),
    el('h2','sg-h','Encore plus de jeux'),autres([['🎡 Roue folle','wheel'],['🍾 Shooters et boîtes','partywheel'],['🔫 Duel au shot','duel'],['🥃 Roulette des verres','roulette'],['🤐 Mot interdit','forbid'],['👉 Doigt de la honte','finger'],['🎰 Machine à gages','slot'],['⚖️ Tribunal','court']]),
    note('Chaque gorgée peut être de l’eau ou un soft. On ne force personne.'));
  PN.chrono.append(hero('Prochaine tournée','Un compte à rebours qui tourne toute la soirée et envoie quelqu’un au bar.','linear-gradient(120deg,#e07a00,#8a4200)',minuteur),
    grille([['🥂','Santé !','3, 2, 1, le dernier boit','#a35400',sante],['⏱️','Une gorgée par minute','10, 15 ou 20 minutes','#0f7565',minute],['🍺','Cul sec chrono','Record de la table','#a01a40',culsec],['⏳','Sablier à gages','De 15 s à 3 min','#6427b5',sablier]]),
    note('Garde le Mode soirée ouvert : les alarmes sonnent quand l’écran est allumé.'));
  const cl=el('div');
  PN.sobre.append(hero('Contrôle de la Policía','Six épreuves, un verdict : à quel point tu es rapta ?','linear-gradient(120deg,#2a6bff,#8f1d3c)',controle),
    grille(TS.map(T=>[T[1],T[2],T[3],'#1b3a70',()=>testSeul(T)])),cl,el('h2','sg-h','L’ancien test'),autres([['🚔 Le point qui bouge','sober']]),note(LOI));
  const TB=[['jeux','🍻','Jouer'],['chrono','⏱️','Chronos'],['sobre','🚔','Sobriété'],['amb','🎛️','Ambiance']];
  TB.forEach(([k,i,t])=>{const b=el('button');b.dataset.k=k;b.append(el('i','',i),t);b.addEventListener('click',()=>{onglet(k);m.scrollTop=0});tabs.appendChild(b)});
  onglet=k=>{if(!PN[k])k='jeux';D.tab=k;save();Object.keys(PN).forEach(x=>PN[x].hidden=x!==k);tabs.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.k===k);b.setAttribute('aria-pressed',b.dataset.k===k)})};
  const pil=()=>{const r=D.tour?Math.max(0,Math.ceil((D.tour.fin-Date.now())/1000)):0;bM.textContent=D.tour?'🍻 '+mmss(r):'⏱️ Tournée';bM.classList.toggle('on',!!D.tour)};
  home=()=>{bT.textContent='👥 '+JO().length+' joueurs';pil();const L=Object.entries(D.rap).sort((a,b)=>b[1]-a[1]);cl.replaceChildren();if(L.length){const ul=el('ul','sg-li');L.forEach(([n,r],i)=>{const li=el('li');li.append(el('span','',(i===0?'👑 ':'')+n),el('span','',r+' %'));ul.appendChild(li)});cl.append(el('h2','sg-h','Les plus rapta ce soir'),ul)}};
  g0.firstElementChild&&g0.firstElementChild.classList.add('w');
  hd.after(top,tabs,PN.amb,PN.jeux,PN.chrono,PN.sobre);if(ft)m.appendChild(ft);
  onglet(D.tab);home();
  if(D.tour&&Date.now()-D.tour.fin>3e5){D.tour=null;save();home()}
  const iv=setInterval(()=>{if(!m.isConnected){clearInterval(iv);if(cur){cur.mort=true;cur.stopAll();cur=null}if(alerte){alerte.mort=true;alerte.stopAll();alerte=null}return}pil();if(D.tour&&!alerte&&Date.now()>=D.tour.fin&&!(cur&&cur.busy))sonne()},500);
};
/* L'écran reste allumé même après un aller-retour dans une autre appli. */
let vl=null;document.addEventListener('visibilitychange',()=>{if(!document.hidden&&root&&root.isConnected&&navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{vl&&vl.release().catch(()=>{});vl=l;const t=setInterval(()=>{if(!root.isConnected){clearInterval(t);l.release().catch(()=>{})}},5000)}).catch(()=>{})});
})();
