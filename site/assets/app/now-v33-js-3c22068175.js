/* Écran « Maintenant » (V33) : programme en direct du week-end. Lecture seule, aucune écriture Firebase. */
(()=>{
const P=[
 ['2027-02-26T12:00','2027-02-26T17:00','🚗','Route vers Saragosse','Départs de Bordeaux, Perpignan et Béziers.','Plein, playlist, snacks'],
 ['2027-02-26T17:00','2027-02-26T19:30','🏠','Installation à la planque','On pose les sacs, douche, tenue du soir.','Clés et courses'],
 ['2027-02-26T19:30','2027-02-27T02:00','🍤','Tapas à El Tubo','Tapas et premiers défis pour Thomas.','Liste des défis'],
 ['2027-02-27T10:30','2027-02-27T13:00','☕','Réveil et brunch','Récupération en douceur.','Doliprane et eau'],
 ['2027-02-27T14:00','2027-02-27T18:00','🏎️','Grand Prix de Saragosse','Qualifs et podium au karting.','Réservation karting'],
 ['2027-02-27T20:30','2027-02-27T23:00','🥩','Dîner chuletón','Gros dîner avant la nuit.','Réservation resto'],
 ['2027-02-27T23:00','2027-02-28T05:00','🪩','Nuit Calle del Temple','Bars puis club.','Garder Thomas en vie'],
 ['2027-02-28T11:00','2027-02-28T13:00','📸','Photo de famille au Pilar','Café, lunettes noires et photo devant la basilique.','Lunettes noires'],
 ['2027-02-28T13:00','2027-02-28T19:00','🏁','Retour à la maison','Chacun reprend la route.','Ménage et comptes']
].map(([a,b,i,t,d,w])=>({a:new Date(a),b:new Date(b),i,t,d,w}));
const now=()=>{const q=new URLSearchParams(location.search).get('now');return q?new Date(q):new Date()};
const hm=d=>d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const day=d=>d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
const left=ms=>{const m=Math.max(0,Math.round(ms/6e4)),j=Math.floor(m/1440),h=Math.floor(m%1440/60),mn=m%60;return j?`${j} j ${h} h`:h?`${h} h ${String(mn).padStart(2,'0')}`:`${mn} min`};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const st=document.createElement('style');st.textContent=`#nowCard{background:linear-gradient(135deg,#1a0b2e,#2b0d3a);border:1px solid rgba(255,63,164,.45);border-radius:18px;padding:16px;color:#fff;font-family:Inter,sans-serif;box-shadow:0 8px 30px rgba(255,63,164,.15)}
#nowCard .nw-k{font-size:11px;font-weight:800;letter-spacing:2px;color:#ff3fa4;text-transform:uppercase;display:flex;align-items:center;gap:6px}
#nowCard .nw-k i{width:8px;height:8px;border-radius:50%;background:#ff3fa4;animation:nwp 1.4s infinite}
@keyframes nwp{50%{opacity:.25}}
#nowCard h3{font-family:'Bebas Neue',sans-serif;font-size:30px;letter-spacing:.5px;margin:4px 0 2px;line-height:1.05}
#nowCard p{margin:0;font-size:14px;opacity:.85;line-height:1.4}
#nowCard .nw-bar{height:6px;border-radius:3px;background:rgba(255,255,255,.12);margin:10px 0 4px;overflow:hidden}
#nowCard .nw-bar b{display:block;height:100%;background:#ff3fa4}
#nowCard .nw-todo{margin-top:8px;font-size:13px;background:rgba(255,255,255,.07);border-radius:10px;padding:8px 10px}
#nowCard .nw-next{margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,.12);font-size:14px}
#nowCard .nw-next b{color:#ffd23f}
#nowCard details{margin-top:10px;font-size:13px}
#nowCard summary{cursor:pointer;font-weight:700;opacity:.8}
#nowCard ul{list-style:none;padding:0;margin:8px 0 0}
#nowCard li{display:flex;gap:8px;padding:5px 0;opacity:.75}
#nowCard li.on{opacity:1;color:#ff3fa4;font-weight:800}
#nowCard li.past{opacity:.35;text-decoration:line-through}
#nowCard li span{min-width:44px;font-variant-numeric:tabular-nums}`;
document.head.appendChild(st);
function render(){
  const host=document.getElementById('tab-qg');if(!host)return;
  let c=document.getElementById('nowCard');
  if(!c){c=document.createElement('div');c.id='nowCard';host.prepend(c)}
  const t=now(),cur=P.find(e=>t>=e.a&&t<e.b),nx=P.find(e=>e.a>t);
  let h='';
  if(t<P[0].a){
    h=`<div class="nw-k">Compte à rebours</div><h3>EVG dans ${left(P[0].a-t)}</h3><p>Départ ${day(P[0].a)} vers Saragosse.</p>`;
  }else if(!cur&&!nx){
    h=`<div class="nw-k">Terminé</div><h3>Mission accomplie</h3><p>Merci à tous. Thomas a survécu.</p>`;
  }else{
    if(cur){const p=Math.min(100,(t-cur.a)/(cur.b-cur.a)*100);
      h+=`<div class="nw-k"><i></i>En ce moment</div><h3>${cur.i} ${esc(cur.t)}</h3><p>${esc(cur.d)}</p><div class="nw-bar"><b style="width:${p.toFixed(0)}%"></b></div><p style="font-size:12px;opacity:.6">Jusqu'à ${hm(cur.b)} · encore ${left(cur.b-t)}</p><div class="nw-todo">À ne pas oublier : ${esc(cur.w)}</div>`;
    }else h+=`<div class="nw-k">Pause</div><h3>Temps libre</h3><p>Rien de prévu, profitez.</p>`;
    if(nx)h+=`<div class="nw-next">Ensuite : <b>${nx.i} ${esc(nx.t)}</b> à ${hm(nx.a)} (dans ${left(nx.a-t)})</div>`;
  }
  const ref=cur||nx||P[0],d0=ref.a.toDateString(),list=P.filter(e=>e.a.toDateString()===d0||(cur&&e===cur));
  h+=`<details><summary>Programme du ${day(ref.a)}</summary><ul>${list.map(e=>`<li class="${e===cur?'on':e.b<=t?'past':''}"><span>${hm(e.a)}</span>${e.i} ${esc(e.t)}</li>`).join('')}</ul></details>`;
  const op=c.querySelector('details')?.open;c.innerHTML=h;if(op)c.querySelector('details').open=true;
}
const go=()=>{render();setInterval(render,30000)};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
})();
