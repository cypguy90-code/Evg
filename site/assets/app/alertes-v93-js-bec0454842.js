/* Alertes (V93) : vraies notifications, reçues même appli fermée. Rappels du programme rempli par le groupe,
   envoyés par le Worker (/api/push/*). Rien n'est écrit dans Firebase. */
(()=>{
const FAIT='evg_push_v93',NON='evg_push_non';
const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const ua=navigator.userAgent;
const IOS=/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1);
const installee=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const possible=()=>'Notification' in window&&'serviceWorker' in navigator&&'PushManager' in window;
const TV=/[?&]tv=1/.test(location.search);
const poste=async(quoi,d)=>{const r=await fetch('/api/push/'+quoi,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d||{})});const j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.erreur||'serveur');return j};
const octets=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const pareil=(a,b)=>{const x=new Uint8Array(a||0);return x.length===b.length&&x.every((v,i)=>v===b[i])};
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const pret=()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,n)=>setTimeout(()=>n(Error('attente')),10000))]);
const actuel=async()=>possible()?(await pret()).pushManager.getSubscription():null;
async function abonner(){
  if(!possible()||Notification.permission!=='granted')throw Error('permission');
  const pm=(await pret()).pushManager,cle=octets((await poste('cle')).cle);
  let s=await pm.getSubscription();
  if(s&&s.options&&s.options.applicationServerKey&&!pareil(s.options.applicationServerKey,cle)){await s.unsubscribe();s=null}
  if(!s)s=await pm.subscribe({userVisibleOnly:true,applicationServerKey:cle});
  await poste('abonner',{endpoint:s.endpoint,p256dh:b64(s.getKey('p256dh')),auth:b64(s.getKey('auth')),nom:ls.g('evg_user')||''});
  ls.s(FAIT,'1');carte();return s;
}
const css=`#alModal{position:fixed;inset:0;z-index:70;background:rgba(6,4,14,.94);display:flex;align-items:center;justify-content:center;padding:20px;font-family:Inter,sans-serif;color:#fff}
#alModal>div{width:100%;max-width:380px;background:#130f26;border:1px solid rgba(255,63,164,.5);border-radius:22px;padding:20px}
#alModal h2{font-family:'Bebas Neue',sans-serif;font-size:32px;letter-spacing:1px;margin:0 0 8px}
#alModal p{font-size:15px;line-height:1.45;margin:0 0 14px;opacity:.9}#alModal ol{font-size:15px;line-height:1.5;margin:0 0 14px;padding-left:22px;list-style:decimal}#alModal li{margin-bottom:6px}
#alModal button{width:100%;font:inherit;font-weight:800;font-size:16px;padding:13px;border-radius:14px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;margin-top:8px}
#alModal button.go{background:#ff3fa4;border-color:#ff3fa4}#alModal button:disabled{opacity:.6}
#alCarte{display:flex;gap:10px;align-items:center;margin:10px 0;padding:12px 14px;border-radius:16px;background:#2b0d3a;border:1px solid rgba(255,63,164,.45);color:#fff;font-family:Inter,sans-serif;font-size:14px}
#alCarte b{display:block}#alCarte span{flex:1;line-height:1.35}#alCarte button{font:inherit;font-weight:800;border-radius:10px;padding:10px 12px;border:0;background:#ff3fa4;color:#fff;min-height:44px}
#alCarte button.x{background:none;opacity:.7;min-width:44px;padding:0}`;
const el=(t,txt,cls)=>{const e=document.createElement(t);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
function style(){if(document.getElementById('alCss'))return;const s=el('style',css);s.id='alCss';document.head.appendChild(s)}
async function ouvrir(note){
  style();document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  document.getElementById('alModal')?.remove();
  const m=el('div'),c=el('div');m.id='alModal';m.setAttribute('role','dialog');m.setAttribute('aria-label','Alertes du week-end');m.appendChild(c);
  m.onclick=e=>{if(e.target===m)m.remove()};
  c.appendChild(el('h2','Alertes du week-end 🔔'));
  const p=t=>c.appendChild(el('p',t)),liste=L=>{const o=el('ol');L.forEach(t=>o.appendChild(el('li',t)));c.appendChild(o)};
  const bouton=(t,cls,f)=>{const b=el('button',t,cls);b.type='button';b.onclick=()=>f(b);c.appendChild(b);return b};
  const fin=()=>bouton('Fermer','',()=>m.remove());
  if(note)p(note);
  if(IOS&&!installee()){
    p('Sur iPhone, les alertes marchent seulement depuis l’appli installée.');
    liste(['Ouvre ce site dans Safari','Appuie sur Partager (le carré avec la flèche)','« Sur l’écran d’accueil » puis « Ajouter »','Ouvre l’appli depuis la nouvelle icône et reviens ici']);
  }else if(!possible())p('Ce navigateur ne gère pas les alertes. Ouvre le site dans Chrome (Android) ou Safari (iPhone), pas depuis WhatsApp.');
  else if(Notification.permission==='denied'){
    p('Ton téléphone bloque les alertes. Pour les débloquer :');
    liste(IOS?['Ouvre Réglages puis Notifications','Choisis EVG Thomas','Active « Autoriser les notifications » et reviens ici']
      :['Ouvre Paramètres du téléphone, puis Applications','Choisis EVG Thomas (ou Chrome), puis Notifications : autorise tout','Dans Chrome : ⋮, Paramètres, Paramètres des sites, Notifications : autorise ce site','Ferme et rouvre l’appli']);
  }else{
    const s=Notification.permission==='granted'?await actuel().catch(()=>null):null;
    if(s&&ls.g(FAIT)==='1'){
      if(!note)p('C’est activé ✅ Tu seras prévenu environ 15 min avant chaque étape du programme qui a une heure, même appli fermée.');
      bouton('M’envoyer un essai','go',async b=>{b.disabled=true;b.textContent='Envoi…';
        try{const r=await poste('essai',{endpoint:s.endpoint});b.textContent=r.ok?'Envoyé ✅ Regarde tes notifications':'Pas parti, réessaie';if(!r.ok)b.disabled=false}
        catch(e){if(e.message==='inconnu'){ls.s(FAIT,'');m.remove();ouvrir('Ce téléphone doit être réactivé.');return}b.textContent='Pas parti, réessaie';b.disabled=false}});
      bouton('Désactiver sur ce téléphone','',async b=>{b.disabled=true;try{await poste('oublier',{endpoint:s.endpoint});await s.unsubscribe();ls.s(FAIT,'');ls.s(NON,'1');m.remove();carte()}catch(e){b.disabled=false;b.textContent='Pas de réseau, réessaie'}});
    }else{
      if(!note)p('Un rappel environ 15 min avant chaque étape du week-end, même appli fermée.');
      bouton('Activer les alertes','go',async b=>{b.disabled=true;b.textContent='Activation…';
        let r='denied';try{r=await Notification.requestPermission()}catch(e){}
        if(r==='default'){b.disabled=false;b.textContent='Activer les alertes';return}
        if(r!=='granted')return ouvrir();
        ls.s(NON,'');
        try{await abonner();ouvrir('C’est activé ✅ Appuie sur l’essai pour vérifier.')}
        catch(e){ouvrir(e.message==='complet'?'Trop de téléphones inscrits. Préviens Cyprien.':'L’activation n’a pas marché. Vérifie le réseau, puis réessaie.')}});
    }
  }
  fin();document.body.appendChild(m);
}
/* Petit rappel sur le QG, tant que ce n'est ni activé ni refusé. */
function carte(){
  const vieux=document.getElementById('alCarte'),qg=document.getElementById('tab-qg');
  if(TV||!qg||ls.g(FAIT)==='1'||ls.g(NON)==='1'){vieux?.remove();return}
  if(vieux)return;style();
  const c=el('div'),t=el('span');c.id='alCarte';t.appendChild(el('b','🔔 Active les alertes'));t.append('Pour ne rater aucune étape du week-end.');
  const a=el('button','Activer'),x=el('button','✕','x');a.type=x.type='button';x.setAttribute('aria-label','Ne plus afficher');
  a.onclick=()=>ouvrir();x.onclick=()=>{ls.s(NON,'1');carte()};c.append(t,a,x);
  const h=qg.querySelector('.vzLoad');h?h.after(c):qg.prepend(c);
}
window.evgAlertes={ouvrir,abonner};
addEventListener('load',()=>{carte();
  // Déjà autorisé auparavant : on (ré)inscrit ce téléphone sans rien demander, sauf s'il a dit non.
  if(!TV&&possible()&&Notification.permission==='granted'&&ls.g(NON)!=='1')setTimeout(()=>abonner().catch(()=>{}),4000);
});
})();
