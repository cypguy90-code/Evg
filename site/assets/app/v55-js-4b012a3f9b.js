/* V55 : onglet Thomas, Le plan + Sur place réunis, menu sans texte rogné, jingle de fanfare pour le teaser. */
(()=>{
const $=s=>document.querySelector(s);
const css=`#b57{position:fixed;inset:0;z-index:60;background:rgba(6,4,14,.94);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Inter,system-ui,sans-serif;color:#fff}
#b57 .c{width:100%;max-width:380px;text-align:center;border-radius:22px;padding:22px 18px;background:linear-gradient(160deg,#3a0b12,#1a0b2e);border:1px solid #ffd16677;box-shadow:0 0 30px #ff2a8555}
#b57 h3{font-family:'Bebas Neue',Impact,sans-serif;font-size:36px;letter-spacing:2px;margin:0;color:#ffd166}
#b57 .k{font-size:12px;letter-spacing:3px;color:#58fff2;margin:6px 0 2px}
#b57 .t{font:900 24px/1.25 Inter,system-ui;margin:16px 0;min-height:90px;display:flex;align-items:center;justify-content:center}
#b57 .e{font-size:54px}
#b57 button{font:900 16px Inter,system-ui;border:0;border-radius:14px;padding:14px;width:100%;color:#fff;background:linear-gradient(90deg,#ff2a85,#8b3dff);margin-top:8px}
#b57 button.x{background:none;opacity:.7;font-weight:600}
#b57 .j{font-size:12px;opacity:.75;margin-top:10px}
#tab-qg .vzLoad>*:not(.gzt){display:none!important}
#tab-qg .vzLoad{margin-bottom:0!important}
#tab-qg .vzLoad>img.gzt{display:block;width:100%;height:auto}
.vzMHero button:not(:first-child) b,.vzMHero button:not(:first-child) span{padding-right:40px}
.vzMHero button:not(:first-child) i{font-size:28px}
#t55{position:fixed;inset:0;z-index:39;overflow:auto;padding:calc(18px + env(safe-area-inset-top)) 14px 120px;background:radial-gradient(circle at 50% 0,#3a1450,#0c0614 70%);color:#fff;font-family:Inter,system-ui,sans-serif}
#t55[hidden]{display:none}
#t55 .t55h{display:flex;align-items:center;gap:12px;margin:6px 2px 4px}
#t55 .t55h img{width:64px;height:64px;border-radius:50%;object-fit:cover;border:3px solid #ff2a85;box-shadow:0 0 18px #ff2a8599}
#t55 h2{font-family:"Bebas Neue",Impact,sans-serif;font-size:40px;letter-spacing:2px;margin:0;line-height:1}
#t55 .t55st{color:#ffd166;letter-spacing:3px;font-size:14px}
#t55 p.t55s{opacity:.75;font-size:13px;margin:2px 2px 14px}
#t55 .t55g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#t55 .t55g button{position:relative;min-height:112px;border-radius:20px;border:1px solid #ffffff22;color:#fff;text-align:left;padding:12px;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;box-shadow:0 8px 22px #0007}
#t55 .t55g button i{position:absolute;top:10px;left:12px;font-style:normal;font-size:30px}
#t55 .t55g button:not(#t55Blue){padding-top:50px;justify-content:flex-start}
#t55 .t55g button b{font:900 16px/1.1 Inter,system-ui}
#t55 .t55g button span{font:600 12px/1.25 Inter,system-ui;opacity:.85}
#t55 .t55g button em{position:absolute;top:10px;right:10px;font-style:normal;background:#ff2a85;border-radius:999px;padding:2px 8px;font-weight:900;font-size:12px}
#t55 .t55wide{grid-column:1/-1}
#t55 #t55Blue{min-height:150px;background:linear-gradient(135deg,#1e6bff,#00c2ff);align-items:center;justify-content:center;text-align:center;transition:transform .15s}
#t55 #t55Blue i{position:static;font-size:42px}
#t55 #t55Blue b{font-family:"Bebas Neue",Impact,sans-serif;font-size:34px;letter-spacing:2px}
#t55 #t55Blue.pop{transform:scale(1.06)}
#p55sw{display:flex;gap:6px;margin:0 0 14px;padding:4px;border-radius:14px;background:#ffffff10;border:1px solid #ffffff1a}
#p55sw button{flex:1;padding:10px 6px;border-radius:10px;border:0;background:none;color:#fff;font:800 13px Inter,system-ui;opacity:.7}
#p55sw button.on{background:linear-gradient(90deg,#ff2a85,#8b3dff);opacity:1;box-shadow:0 0 14px #ff2a8566}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const call=n=>{try{const f=new Function('return typeof '+n+'!=="undefined"?'+n+':null')();return f}catch(e){return null}};

/* ---- Onglet Thomas ---- */
const BLUES=['linear-gradient(135deg,#1e6bff,#00c2ff)','linear-gradient(135deg,#0033cc,#3d7bff)','linear-gradient(135deg,#00b4d8,#0077ff)','linear-gradient(135deg,#4b2bff,#00d4ff)','linear-gradient(135deg,#0a1f8f,#00e0ff)'];
let page=null,bi=0;
function blueCount(){const e=$('#blueHome');const m=e&&e.textContent.match(/\d+/);return m?m[0]:'0'}
/* ---- Voix d'El Patrón pour les réactions (via /api/fish-tts, phrases mises en cache) ---- */
const PAT={
 bleu:['Bleu bite ! Encore une, Thomas ?','Ay ay ay, Thomas… bleu bite.','Le compteur explose, señor.'],
 boit:['Bebe, Thomas, bebe !','Un vrai marié boit pour l’équipe.','Salud, cabrón !'],
 equipe:['Tout le monde boit. Sauf le marié, il regarde.','Por la familia… et pour Thomas !'],
 lent:['Lent comme une tortue après la sangria.','Thomas, tu dors ou tu réfléchis ?'],
 rapide:['Rapide ! Ambre va être fière.','Des réflexes de torero, señor.'],
 triche:['Tricheur ! On ne touche pas avant le vert.']
};
let patOn=true,patBusy=false;try{patOn=localStorage.getItem('t58_pat')!=='0'}catch(e){}
async function patron(kind){
  if(!patOn||patBusy)return;const list=PAT[kind];if(!list)return;const text=R(list);patBusy=true;
  try{
    const key=new Request('/__patron-cache/'+encodeURIComponent(text));let res=null,cache=null;
    try{cache=await caches.open('evg-patron-v1');res=await cache.match(key)}catch(e){}
    if(!res){const r=await fetch('/api/fish-tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});if(!r.ok)throw 0;res=r;if(cache)try{await cache.put(key,r.clone())}catch(e){}}
    const url=URL.createObjectURL(await res.blob());const a=new Audio(url);a.onended=()=>{URL.revokeObjectURL(url);patBusy=false};await a.play();
  }catch(e){patBusy=false}
  setTimeout(()=>{patBusy=false},9000);
}
window.evgPatronReact=patron;

/* ---- Test de réflexes de Thomas ---- */
function reflex(){
  if(document.getElementById('b57'))return;
  const m=document.createElement('div');m.id='b57';
  m.innerHTML='<div class="c"><h3>RÉFLEXES DE THOMAS</h3><div class="k">APPUIE DÈS QUE C’EST VERT</div><div class="rz" style="height:190px;border-radius:18px;margin:14px 0;display:flex;align-items:center;justify-content:center;font:900 22px Inter;background:#333">Touche pour commencer</div><div class="t" style="min-height:40px;font-size:18px"></div><button type="button" class="x">Fermer</button><div class="j">Plus de 400 ms : 1 gorgée (ou joker sans alcool).</div></div>';
  document.body.appendChild(m);
  const z=m.querySelector('.rz'),t=m.querySelector('.t');let st='idle',t0=0,to=0;
  z.addEventListener('click',()=>{
    if(st==='idle'||st==='done'){st='wait';z.style.background='#a3162b';z.textContent='Attends le vert…';t.textContent='';to=setTimeout(()=>{st='go';t0=performance.now();z.style.background='#16c172';z.textContent='MAINTENANT !'},1200+Math.random()*2600)}
    else if(st==='wait'){clearTimeout(to);st='done';z.style.background='#333';z.textContent='Rejouer';t.textContent='Trop tôt ! 1 gorgée pour le tricheur.';patron('triche')}
    else if(st==='go'){const ms=Math.round(performance.now()-t0);st='done';z.style.background='#333';z.textContent='Rejouer';
      const v=ms<250?'Réflexes de pilote de karting 🏁':ms<400?'Encore frais 😎':ms<600?'Ça commence à tanguer 🥴':'Thomas, il est temps de boire de l’eau 💧';
      t.textContent=ms+' ms : '+v;patron(ms<400?'rapide':'lent')}
  });
  m.querySelector('.x').addEventListener('click',()=>{clearTimeout(to);m.remove()});
}
function toJeuxABoire(){hide();const h=window.dx&&dx.hub;if(h)try{dx.hub()}catch(e){}else{const b=$('.mobile-tab-btn[data-tab=challenges]');b&&b.click()}
  setTimeout(()=>{const s=[...document.querySelectorAll('#tab-challenges .fx-sh')].find(x=>/boire/i.test(x.textContent));if(s){if(s.getAttribute('aria-expanded')!=='true')s.click();s.scrollIntoView({behavior:'smooth',block:'start'})}},400)}

function build(){
  page=document.createElement('section');page.id='t55';page.hidden=true;
  const img=($('#tab-qg .couple11 img')||{}).src||'';
  page.innerHTML='<div class="t55h">'+(img?'<img alt="" src="'+img+'">':'')+'<div><h2>THOMAS</h2><div class="t55st">★★★★★ RECHERCHÉ</div></div><button type="button" class="t58pat" style="margin-left:auto;border:1px solid #ffffff33;background:#ffffff12;color:#fff;border-radius:12px;padding:8px 10px;font:800 12px Inter"></button></div><p class="t55s">Le futur marié, ses bêtises et tout ce qu’on peut lui faire subir.</p>';
  const pb=page.querySelector('.t58pat');const pl=()=>{pb.textContent=patOn?'🎙️ El Patrón ON':'🎙️ El Patrón OFF'};pl();pb.addEventListener('click',()=>{patOn=!patOn;try{localStorage.setItem('t58_pat',patOn?'1':'0')}catch(e){}pl();if(patOn)patron('boit')});
  const sec=t=>{const h=document.createElement('p');h.className='t55s';h.style.cssText='margin:18px 2px 8px;opacity:1;font:900 13px Inter;letter-spacing:3px;color:#58fff2';h.textContent=t;page.appendChild(h);const g=document.createElement('div');g.className='t55g';page.appendChild(g);return g};
  const card=(g,ic,t,s,bg,fn,cls,id)=>{const b=document.createElement('button');b.type='button';if(cls)b.className=cls;if(id)b.id=id;b.style.background=bg;b.innerHTML='<i>'+ic+'</i><b></b><span></span>';b.querySelector('b').textContent=t;b.querySelector('span').textContent=s;b.addEventListener('click',fn);g.appendChild(b);return b};
  const chip=t=>()=>{hide();const c=[...document.querySelectorAll('#more .smChip')].find(x=>x.textContent.trim()===t);if(c)c.click()};
  const G=n=>'linear-gradient(135deg,'+n+')';
  // 1. Bleu Bite
  const g0=document.createElement('div');g0.className='t55g';page.appendChild(g0);
  const blue=card(g0,'🔵','BLEU BITE !','Appuie dès qu’il dit une bêtise','',()=>{try{(call('triggerBleuBite')||(()=>{}))()}catch(e){}bi=(bi+1)%BLUES.length;blue.style.background=BLUES[bi];blue.classList.add('pop');setTimeout(()=>{blue.classList.remove('pop');upd()},180);if(navigator.vibrate)try{navigator.vibrate(30)}catch(e){}patron('bleu')},'t55wide','t55Blue');
  blue.style.background=BLUES[0];
  // 2. À boire
  const g1=sec('🍻 À BOIRE');
  card(g1,'🍻','Thomas boit ou fait boire','Tire une carte : Thomas, un pote ou toute l’équipe',G('#ffb703,#e63946'),drink,'t55wide');
  card(g1,'🍺','Tous les jeux à boire','Roue folle, duel au shot, roulette…',G('#ff8a3d,#a3162b'),toJeuxABoire);
  card(g1,'😈','Gages de Thomas','Ce qu’il doit faire ce soir',G('#e63946,#7a0b2e'),chip('Gages de Thomas'));
  // 3. Mini-jeux
  const g2=sec('🕹️ TESTE THOMAS');
  card(g2,'⚡','Réflexes de Thomas','Appuie dès que c’est vert',G('#16c172,#0b5e45'),reflex);
  card(g2,'🧪','Test de sobriété','Peut-il encore marcher droit ?',G('#58fff2,#2a6bff'),chip('Test de sobriété'));
  card(g2,'🔎','Où est Thomas ?','Retrouve-le sur la photo',G('#2a6bff,#8b3dff'),chip('Où est Thomas ?'));
  card(g2,'🔮','Madame Irma','Son avenir de marié',G('#c9a6ff,#5b2a9e'),chip('Madame Irma'));
  card(g2,'🙊','Excuse-o-matic','Ses excuses pour Ambre',G('#43ffbe,#0f6e8f'),chip('Excuse-o-matic'));
  card(g2,'🕵️','Alibi express','Couvre-le en 30 s',G('#8b3dff,#2a0b5e'),chip('Alibi express'));
  card(g2,'🎮','La Fuga 3D','Aide-le à fuir jusqu’au mariage',G('#ff8a3d,#ff2a85'),chip('La Fuga 3D'));
  card(g2,'🌆','Vice Zaragoza','Il est recherché en ville',G('#ff2a85,#7b2ff7'),chip('Vice Zaragoza'));
  // 4. Son univers
  const g3=sec('📂 SON UNIVERS');
  const ph=card(g3,'📱','Son téléphone','Réponds à Ambre à sa place',G('#43ffbe,#0f8f6e'),()=>{window.openPhone&&openPhone()});
  card(g3,'🎙️','El Patrón','Écris, il le dit avec sa voix',G('#c9a6ff,#5b2a9e'),()=>{window.vzPatron&&vzPatron()});
  card(g3,'★','Dossier Thomas','Ses casseroles, ses aveux',G('#ff8a3d,#ff2a85'),()=>{const f=call('showHQ');f&&f('target')});
  card(g3,'💰','Paris & primes','Qui craque en premier ?',G('#ffd166,#c77d00'),()=>{const f=call('showHQ');f&&f('bets')});
  card(g3,'🎙️','Messages d’Ambre','Ses vocaux pour Thomas',G('#ff6fb5,#a3166b'),()=>{hide();const a=$('#ambreVm');const q=call('switchTab');q&&q('qg');setTimeout(()=>a&&a.scrollIntoView({behavior:'smooth',block:'center'}),150)},'t55wide');
  function upd(){blue.querySelector('span').textContent='Compteur du week-end : '+blueCount()+' 🔵';const n=($('#tphoneBadge')||{}).textContent;let em=ph.querySelector('em');if(n&&+n>0){if(!em){em=document.createElement('em');ph.appendChild(em)}em.textContent=n}else if(em)em.remove()}
  page._upd=upd;document.body.appendChild(page);
}

function show(){if(!page)build();page._upd();page.hidden=false;page.scrollTop=0;const nb=$('[data-tab=places]');document.querySelectorAll('.mobile-tab-btn').forEach(b=>b.setAttribute('aria-current',b===nb?'page':'false'));}
function hide(){if(page)page.hidden=true}
function nav(){
  const b=$('.mobile-tab-btn[data-tab=places]');if(!b||b.dataset.t55)return;b.dataset.t55=1;
  b.removeAttribute('onclick');b.setAttribute('aria-label','Thomas');
  const svg=b.querySelector('svg');if(svg)svg.innerHTML='<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.2l7.1-.6z"/>';
  [...b.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.trim())n.textContent='Thomas'});
  const sp=[...b.querySelectorAll('span')].find(s=>/Sortir/.test(s.textContent));if(sp)sp.textContent='Thomas';
  b.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();show()},true);
  document.querySelectorAll('.mobile-tab-btn').forEach(o=>{if(o!==b)o.addEventListener('click',hide,true)});
}


/* ---- Jeu à boire : Thomas boit ou fait boire ---- */
const POTES=['Antoine','Axel','Charles','Clément','Cyprien','Maxime','Nicolas','Romain','Théo','Valentin','Yohann'];
const R=a=>a[Math.floor(Math.random()*a.length)];
const CARTES=[
 ['👑','THOMAS BOIT',()=>'Thomas boit '+R([1,2,2,3])+' gorgée(s). Le futur marié montre l’exemple.'],
 ['👑','THOMAS BOIT',()=>'Thomas boit cul sec… ou raconte sa pire honte devant tout le monde.'],
 ['👑','THOMAS BOIT',()=>'Thomas boit autant de gorgées que de « Bleu Bite » ce soir (max 3).'],
 ['🎯','THOMAS FAIT BOIRE',()=>'Thomas désigne quelqu’un qui boit 2 gorgées.'],
 ['🎯','THOMAS FAIT BOIRE',()=>'Thomas fait boire '+R(POTES)+' : 2 gorgées, sans discuter.'],
 ['🎯','THOMAS FAIT BOIRE',()=>'Thomas distribue 4 gorgées comme il veut.'],
 ['🍻','TOUTE L’ÉQUIPE',()=>'Toute l’équipe boit ! Sauf Thomas, qui regarde.'],
 ['🍻','TOUTE L’ÉQUIPE',()=>'Santé au futur marié : tout le monde boit 1 gorgée, Thomas compris.'],
 ['🍻','TOUTE L’ÉQUIPE',()=>'Le dernier à lever son verre boit 2 gorgées.'],
 ['🤝','DUEL',()=>'Thomas contre '+R(POTES)+' : pierre-feuille-ciseaux, le perdant boit 2 gorgées.'],
 ['🤝','DUEL',()=>'Thomas et '+R(POTES)+' trinquent bras dessus bras dessous.'],
 ['🧠','QUIZ AMBRE',()=>'Thomas, donne la couleur préférée d’Ambre. Faux ? 2 gorgées. Juste ? Tu fais boire 2 gorgées.'],
 ['🧠','QUIZ AMBRE',()=>'Thomas, date de votre premier rendez-vous ? Faux : 3 gorgées.'],
 ['😇','JOKER',()=>'Carte joker : Thomas annule la prochaine carte qui le fait boire.'],
 ['🎤','GAGE',()=>'Thomas chante le refrain de son choix. Refus = 3 gorgées.'],
 ['🫵','DÉSIGNÉ',()=>R(POTES)+' boit 1 gorgée et raconte une anecdote sur Thomas.'],
];
let lastC=-1;
function drink(){
  if(document.getElementById('b57'))return;
  const m=document.createElement('div');m.id='b57';
  m.innerHTML='<div class="c"><h3>THOMAS BOIT OU FAIT BOIRE</h3><div class="k">TIRE UNE CARTE</div><div class="e">🍻</div><div class="t">Prêts ? Appuie sur « Tirer ».</div><button type="button" class="go">🎲 Tirer une carte</button><button type="button" class="x">Fermer</button><div class="j">🥤 Chaque gorgée peut se remplacer par un joker sans alcool : eau, soda ou gorgée de jus. Ça reste drôle pour tout le monde.</div></div>';
  document.body.appendChild(m);
  const t=m.querySelector('.t'),k=m.querySelector('.k'),e=m.querySelector('.e');
  m.querySelector('.go').addEventListener('click',()=>{let i;do{i=Math.floor(Math.random()*CARTES.length)}while(i===lastC);lastC=i;const c=CARTES[i];if(Math.random()<.5)patron(/ÉQUIPE/.test(c[1])?'equipe':'boit');e.textContent=c[0];k.textContent=c[1];t.textContent=c[2]();if(navigator.vibrate)try{navigator.vibrate(40)}catch(_){} });
  m.querySelector('.x').addEventListener('click',()=>m.remove());
  m.addEventListener('click',ev=>{if(ev.target===m)m.remove()});
}

/* ---- Le plan + Sur place ---- */
function sw(panel,which){
  if(!panel||panel.querySelector('#p55sw'))return;
  const d=document.createElement('div');d.id='p55sw';
  d.innerHTML='<button type="button" data-k="plan">📋 Programme & résas</button><button type="button" data-k="places">📍 Sur place</button>';
  d.querySelector('[data-k='+which+']').classList.add('on');
  d.addEventListener('click',e=>{const k=e.target.closest('button');if(!k||k.classList.contains('on'))return;
    if(k.dataset.k==='plan'){const p=$('.mobile-tab-btn[data-tab=plan]');p&&p.click()}
    else{const f=call('switchTab');f&&f('places');setTimeout(()=>{document.querySelectorAll('.mobile-tab-btn').forEach(b=>b.setAttribute('aria-current',b.dataset.tab==='plan'?'page':'false'))},60)}
    window.scrollTo(0,0)});
  panel.insertBefore(d,panel.firstChild);
}
function plan(){
  const tp=$('#tab-plan'),tl=$('#tab-places');sw(tp,'plan');sw(tl,'places');
  const now=$('#nowCard'),s=$('#p55sw');
  if(now&&tp&&s&&now.parentNode===tp&&now.previousElementSibling===s)return;
  if(now&&tp&&s)tp.insertBefore(now,s.nextSibling);
}

/* ---- Jingle de fanfare (original, généré dans le navigateur) ---- */
let ac=null,jg=null;
function jingle(){
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){return}
  stopJ();const out=ac.createGain();out.gain.value=.5;out.connect(ac.destination);jg=out;
  const t0=ac.currentTime+.05,B=60/152;
  const nf=m=>440*Math.pow(2,(m-69)/12);
  const brass=(m,t,d,v=.22)=>{const o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();
    o.type='sawtooth';o2.type='square';o.frequency.value=nf(m);o2.frequency.value=nf(m)*1.004;lf.frequency.value=6;lg.gain.value=4;lf.connect(lg);lg.connect(o.frequency);
    f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(600,t);f.frequency.linearRampToValueAtTime(2600,t+.06);f.frequency.linearRampToValueAtTime(1400,t+d);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.setValueAtTime(v*.8,t+d*.8);g.gain.linearRampToValueAtTime(0,t+d);
    o.connect(f);o2.connect(f);f.connect(g);g.connect(out);[o,o2,lf].forEach(x=>{x.start(t);x.stop(t+d+.05)})};
  const tuba=(m,t)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=nf(m);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+B*.9);o.connect(g);g.connect(out);o.start(t);o.stop(t+B)};
  const noise=(t,d,v,hp)=>{const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;n.buffer=b;const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=ac.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(f);f.connect(g);g.connect(out);n.start(t)};
  const whistle=t=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(1800,t);o.frequency.exponentialRampToValueAtTime(3200,t+.25);o.frequency.exponentialRampToValueAtTime(2200,t+.5);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.04);g.gain.linearRampToValueAtTime(0,t+.5);o.connect(g);g.connect(out);o.start(t);o.stop(t+.55)};
  // fa majeur, mélodie originale de fanfare (notes, durée en temps)
  const mel=[[65,.5],[69,.5],[72,1],[72,.5],[74,.5],[72,.5],[69,.5],[70,1],[67,1],[64,.5],[67,.5],[70,1],[70,.5],[72,.5],[70,.5],[67,.5],[69,1],[65,1],
             [65,.5],[69,.5],[72,1],[77,1],[76,.5],[74,.5],[72,1],[74,.5],[72,.5],[70,.5],[67,.5],[65,2]];
  let t=t0;mel.forEach(([m,d])=>{brass(m,t,d*B*.92);brass(m-12,t,d*B*.92,.08);t+=d*B});
  const beats=Math.ceil((t-t0)/B);const bass=[41,36,41,36,43,36,43,36,41,36,41,36,43,36,41,41];
  for(let i=0;i<beats;i++){const bt=t0+i*B;tuba(bass[Math.floor(i/2)%bass.length]-(i%2?0:0)+(i%2?7:0),bt);if(i%2){noise(bt,.12,.35,1500);}else noise(bt,.05,.15,6000);if(i>=beats-2)noise(bt+B/2,.12,.3,1500)}
  whistle(t0+B*8);whistle(t);noise(t,.8,.4,800);
}
function stopJ(){if(jg){try{jg.gain.setTargetAtTime(0,ac.currentTime,.05);const g=jg;setTimeout(()=>g.disconnect(),300)}catch(e){}jg=null}}
window.evgJingle=jingle;
new MutationObserver(ms=>{ms.forEach(m=>{m.addedNodes.forEach(n=>{if(n.id==='evgTeaserVid')jingle()});m.removedNodes.forEach(n=>{if(n.id==='evgTeaserVid')stopJ()})})}).observe(document.body,{childList:true});
document.addEventListener('click',e=>{const s=e.target.closest&&e.target.closest('.vzIntroSnd');if(!s)return;if(jg)stopJ();else{const v=s.closest('.vzIntro')&&s.closest('.vzIntro').querySelector('video');if(v){try{v.currentTime=0;v.play()}catch(_){}}jingle()}});

function poster(){const l=$('#tab-qg .vzLoad');if(l&&!l.querySelector('.gzt')){const i=document.createElement('img');i.className='gzt';i.src='assets/gzt-home-v56.webp';i.alt='Grand Zeste Toto : Zaragoza';i.width=780;i.height=1040;i.decoding='async';l.appendChild(i)}}
function run(){nav();plan();poster()}
[0,500,1500,3500,7000].forEach(t=>setTimeout(run,t));
})();
