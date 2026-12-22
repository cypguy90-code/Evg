/* Première ouverture guidée (V32) : 1 profil, 2 installation, 3 notifications. */
(()=>{
const KEY='evg_onboard_v1';
const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ua=navigator.userAgent;
const isIOS=/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1);
const notifState=()=>('Notification' in window)?Notification.permission:'unsupported';
let deferred=null;
window.addEventListener('beforeinstallprompt',e=>{deferred=e;});
const css=`#obModal{position:fixed;inset:0;z-index:70;background:rgba(6,4,14,.96);display:flex;align-items:center;justify-content:center;padding:20px;font-family:Inter,sans-serif;color:#fff}
#obModal .ob-card{width:100%;max-width:380px;text-align:center}
#obModal .ob-dots{display:flex;gap:6px;justify-content:center;margin-bottom:18px}
#obModal .ob-dots i{width:28px;height:4px;border-radius:2px;background:rgba(255,255,255,.2)}
#obModal .ob-dots i.on{background:#ff3fa4}
#obModal h2{font-family:'Bebas Neue',sans-serif;font-size:34px;letter-spacing:1px;margin:0 0 6px}
#obModal p{opacity:.8;font-size:14px;margin:0 0 16px;line-height:1.4}
#obModal ol{text-align:left;font-size:14px;margin:0 0 16px;padding-left:22px;line-height:1.6}
#obModal .ob-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:8px}
#obModal button{font:inherit;font-weight:800;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;padding:11px 8px;font-size:14px}
#obModal .ob-main{width:100%;background:#ff3fa4;border-color:#ff3fa4;padding:14px;font-size:16px;margin-bottom:8px}
#obModal .ob-skip{background:none;border:none;opacity:.6;font-weight:600}`;
function open(select,people,onPick){
  if(document.getElementById('obModal'))return;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const box=document.createElement('div');box.id='obModal';
  box.innerHTML='<div class="ob-card"><div class="ob-dots"><i></i><i></i><i></i></div><div class="ob-body"></div></div>';
  document.body.appendChild(box);
  const body=box.querySelector('.ob-body');
  const dots=i=>box.querySelectorAll('.ob-dots i').forEach((d,j)=>d.classList.toggle('on',j<=i));
  const btn=(txt,cls,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;if(cls)b.className=cls;b.addEventListener('click',fn);return b;};
  const finish=()=>{ls.s(KEY,'1');box.remove();};
  const known=people.includes(ls.g('evg_user'));
  function step1(){
    dots(0);body.innerHTML='<h2>T’es qui ? 😎</h2><p>Choisis ton profil. Tu pourras le changer plus tard.</p><div class="ob-grid"></div>';
    const g=body.querySelector('.ob-grid');
    people.forEach(n=>g.appendChild(btn(n,'',()=>{select(n);if(onPick)try{onPick()}catch(e){};step2();})));
  }
  function step2(){
    dots(1);
    if(isStandalone()){return step3();}
    body.innerHTML='<h2>Mets l’appli sur ton écran 📲</h2><p>Elle s’ouvrira comme une vraie appli, même sans réseau.</p>';
    if(deferred){
      body.appendChild(btn('Installer','ob-main',async()=>{const p=deferred;deferred=null;try{p.prompt();await p.userChoice}catch(e){}step3();}));
    }else{
      const ol=document.createElement('ol');
      (isIOS?['Ouvre ce site dans Safari','Appuie sur Partager (le carré avec la flèche)','« Sur l’écran d’accueil » puis « Ajouter »']
            :['Ouvre ce site dans Chrome (pas depuis WhatsApp)','Appuie sur ⋮ en haut à droite','« Ajouter à l’écran d’accueil » puis « Installer »'])
        .forEach(t=>{const li=document.createElement('li');li.textContent=t;ol.appendChild(li);});
      body.appendChild(ol);
      body.appendChild(btn('C’est fait','ob-main',step3));
    }
    body.appendChild(btn('Plus tard','ob-skip',step3));
  }
  function step3(){
    dots(2);
    const s=notifState();
    if(s==='granted'){return done('Notifications déjà activées ✅');}
    body.innerHTML='<h2>Active les alertes 🔔</h2>';
    const p=document.createElement('p');body.appendChild(p);
    if(s==='unsupported'){
      p.textContent=isIOS&&!isStandalone()?'Sur iPhone, les alertes marchent seulement une fois l’appli installée. Reviens ici depuis l’icône.':'Ton navigateur ne gère pas les alertes. Pas grave.';
      body.appendChild(btn('Terminer','ob-main',finish));return;
    }
    if(s==='denied'){
      p.textContent='Les alertes sont bloquées. Tu peux les autoriser dans les réglages du site.';
      body.appendChild(btn('Terminer','ob-main',finish));return;
    }
    p.textContent='Pour être prévenu du programme et des défis du week-end.';
    body.appendChild(btn('Activer','ob-main',async()=>{
      let r='default';try{r=await Notification.requestPermission();}catch(e){}
      if(r==='granted'){
        if(window.evgAlertes)evgAlertes.abonner().catch(()=>{});
        try{const reg=await navigator.serviceWorker?.getRegistration();const o={body:'Les alertes EVG sont activées 🍻',icon:'/assets/app/img-e834a23005.png'};reg?reg.showNotification('EVG de Thomas',o):new Notification('EVG de Thomas',o);}catch(e){}
        done('C’est activé ✅');
      }else done('Pas de souci, tu pourras le faire plus tard.');
    }));
    body.appendChild(btn('Plus tard','ob-skip',finish));
  }
  function done(msg){body.innerHTML='<h2>Bienvenue 🎉</h2>';const p=document.createElement('p');p.textContent=msg;body.appendChild(p);body.appendChild(btn('C’est parti','ob-main',finish));}
  known?step2():step1();
}
window.evgOnboard=function(select,people,onPick){
  const known=people.includes(ls.g('evg_user'));
  if(ls.g(KEY)==='1'){ if(known)return true; }
  open(select,people,onPick);return true;
};
window.evgOnboardReset=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
})();
