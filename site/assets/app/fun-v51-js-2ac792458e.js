/* V51 : mode soirée. Gage pour Thomas (voix El Patrón), avis de recherche évolutif, paris entre témoins,
   comptes partagés, notifications El Patrón, récap final « Mission accomplie ».
   Données partagées : tree.league.fun (nœud du classement, evg/v2) via mwUpdate. Voix : /api/fish-tts uniquement. */
(function(){
'use strict';
if(window.__vzFun)return;window.__vzFun=1;
function g(n){try{return new Function('return typeof '+n+'!=="undefined"?'+n+':undefined')()}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function $(id){return document.getElementById(id)}
function crewList(){return g('PARTICIPANTS')||[]}
function crew(n){return crewList().indexOf(n)>=0}
function me(){return g('currentUser')}
function TH(){return crewList().filter(function(n){return /^Thomas/.test(n)})[0]||'Thomas 👑'}
function league(){var t=g('tree')||{};return t.league||{}}
function fun(){return league().fun||{}}
function toast(t){var s=g('showToast');if(s)s(t)}
function up(fn){var u=g('mwUpdate');if(!u){toast('Connexion requise.');return Promise.resolve(false)}return u(function(t,l){l.fun=l.fun||{};return fn(l.fun,l)})}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function vals(o){return Object.keys(o||{}).map(function(k){var v=o[k];if(v&&typeof v==='object')v.id=k;return v}).filter(Boolean)}
function now(){var q=new URLSearchParams(location.search).get('now');return q?new Date(q.length<17?q+':00+01:00':q):new Date()}
function hm(t){return new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Paris'})}
function dayhm(t){return new Date(t).toLocaleDateString('fr-FR',{weekday:'short',timeZone:'Europe/Paris'})+' '+hm(t)}
function eur(n){return (Math.round(n*100)/100).toLocaleString('fr-FR',{minimumFractionDigits:0,maximumFractionDigits:2})+' €'}

/* Programme (identique à l'écran Maintenant), pour lieux et notifications. */
var PROG=[
 ['2027-02-26T15:00','🏠','Arrivée à la planque','la planque'],
 ['2027-02-26T19:30','🍤','Tapas à El Tubo','El Tubo'],
 ['2027-02-27T10:30','☕','Réveil et brunch','le brunch'],
 ['2027-02-27T14:00','🏎️','Grand Prix de Saragosse (karting)','le karting'],
 ['2027-02-27T20:30','🥩','Dîner chuletón','le resto'],
 ['2027-02-27T23:00','🪩','Nuit Calle del Temple','Calle del Temple'],
 ['2027-02-28T11:00','📸','Photo de famille au Pilar','le Pilar'],
 ['2027-02-28T13:00','🏁','Dernier repas et départ','le dernier repas']
].map(function(e){return{a:new Date(e[0]+':00+01:00').getTime(),i:e[1],t:e[2],p:e[3]}});
var END=new Date('2027-02-28T15:00:00+01:00').getTime();
function placeAt(t){var p=null;PROG.forEach(function(e){if(e.a<=t)p=e});return p?p.p:'Saragosse'}
var PATRON_NOTIF={
 0:'Amigos, la planque vous attend. Posez les sacs, Thomas est sous surveillance.',
 1:'Tapas à El Tubo dans quinze minutes. La première tournée est offerte à Thomas. C\'est la loi.',
 2:'Brunch dans quinze minutes. Les survivants, debout. Les autres, Doliprane.',
 3:'Karting dans quinze minutes, amigos. Le perdant porte le casque rose et dit du bien de Djokovic.',
 4:'Chuletón dans quinze minutes. Une chaise reste vide : celle de Federer. Il coûtait trop cher.',
 5:'Calle del Temple dans quinze minutes. Ce soir, personne ne rentre avant El Patrón.',
 6:'Photo au Pilar dans quinze minutes. Lunettes noires obligatoires. Non, Thomas, ce monsieur n\'est pas Federer.',
 7:'Dernier repas dans quinze minutes. Préparez les comptes, et vos excuses pour Ambre.'
};

/* 1. Gages. */
var GAGES=[
 'Thomas commande sa boisson (offerte par les témoins) en espagnol, sans un mot de français.',
 'Thomas fait une déclaration d\'amour à Ambre en vidéo, avec l\'accent andalou.',
 'Thomas danse trente secondes sur la table. Ou à côté, si le patron dit non.',
 'Thomas demande au barman la recette de la sangria et la note sur sa main.',
 'Thomas porte les lunettes d\'un inconnu pendant dix minutes.',
 'Thomas imite un taureau devant tout le bar. Avec les cornes.',
 'Thomas fait un discours de mariage de trente secondes à une table d\'inconnus.',
 'Thomas appelle sa mère et lui dit qu\'il a adopté un chat espagnol.',
 'Thomas chante le refrain de Despacito. En entier.',
 'Thomas obtient un autographe d\'un inconnu sur son bras.',
 'Thomas boit son prochain verre avec la main gauche. Et seulement la gauche.',
 'Thomas fait un selfie avec le serveur, les deux en train de faire un clin d\'œil.',
 'Thomas raconte sa demande en mariage à quelqu\'un qu\'il ne connaît pas.',
 'Thomas parle comme El Patrón pendant cinq minutes. Interdiction de sourire.',
 'Thomas offre une fleur, une serviette pliée ou une olive à une inconnue.',
 'Thomas fait trois pompes avant chaque gorgée pendant dix minutes.',
 'Thomas apprend un mot d\'argot espagnol et le place trois fois dans la soirée.',
 'Thomas fait le tour du bar en marche arrière.',
 'Thomas mime un match de l\'USAP en commentant en direct.',
 'Thomas demande à un local le meilleur conseil pour un mariage heureux.',
 'Thomas laisse le groupe choisir sa prochaine boisson. Pas de discussion.',
 'Thomas se fait appeler « Don Tomás » pendant une heure. Il répond au vouvoiement.',
 'Thomas fait un toast en l\'honneur de chaque témoin, un par un.',
 'Thomas pose comme une statue dans la rue jusqu\'à ce qu\'un passant lui donne une pièce.',
 'Thomas demande à trois inconnus s\'ils ont vu Federer. Il l\'attend pour le mariage.',
 'Thomas laisse un faux message vocal à l\'agent de Federer pour négocier le prix de sa venue.',
 'Thomas crie « Allez Djokovic » devant tout le bar. Avec le sourire.',
 'Thomas explique à Ambre, en vidéo, pourquoi elle passe avant Federer. Trois arguments minimum.'
];
var TTS='/api/fish-tts',audio=null,aurl=null;
function speak(text){
  if(!navigator.onLine){toast('Pas de réseau : El Patrón reste muet.');return Promise.resolve(false)}
  return fetch(TTS,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:String(text).slice(0,300)})})
  .then(function(r){if(!r.ok)throw r.status;return r.blob()})
  .then(function(b){if(!b.size)throw 0;if(aurl)URL.revokeObjectURL(aurl);aurl=URL.createObjectURL(b.type?b:new Blob([b],{type:'audio/mpeg'}));
    if(!audio)audio=new Audio();audio.src=aurl;try{window.stopAllBoardSounds&&window.stopAllBoardSounds()}catch(e){}
    return audio.play().then(function(){return true},function(){return false})})
  .catch(function(){toast('El Patrón ne répond pas. Le gage reste valable !');return false});
}
var lastGage=null;
function drawGage(){
  var done={};vals(fun().gages).forEach(function(x){done[x.g]=1});
  var pool=GAGES.map(function(t,i){return i}).filter(function(i){return !done[i]&&i!==lastGage});
  if(!pool.length)pool=GAGES.map(function(t,i){return i}).filter(function(i){return i!==lastGage});
  lastGage=pool[Math.floor(Math.random()*pool.length)];
  var box=$('fnGage');if(box){box.innerHTML='<div class="fn-gage-card">🎲 '+esc(GAGES[lastGage])+'</div><div class="fn-row"><button type="button" class="fn-b ok" data-f="gageok">✔ Gage réalisé</button><button type="button" class="fn-b" data-f="gage">🔁 Un autre</button></div><p class="fn-s" id="fnGageMsg">El Patrón s\'éclaircit la voix…</p>'}
  speak('Atención amigos. Gage pour Thomas. '+GAGES[lastGage]).then(function(ok){var m=$('fnGageMsg');if(m)m.textContent=ok?'¡Ha hablado El Patrón!':'Lis-le à voix haute avec l\'accent.'});
}
function gageDone(){
  if(lastGage==null)return;var i=lastGage,n=me();if(!crew(n))return toast('Choisis ton profil d\'abord.');
  up(function(f){f.gages=f.gages||{};f.gages[uid()]={g:i,by:n,at:Date.now()}}).then(function(ok){if(ok){toast('📜 Gage ajouté à l\'avis de recherche de Thomas.');lastGage=null;var b=$('fnGage');if(b)b.innerHTML='';render()}});
}

/* 2. Avis de recherche. */
function sightings(){
  var L=[];
  vals(fun().gages).forEach(function(x){L.push({at:+x.at||0,txt:'Gage : '+(GAGES[x.g]||'?'),by:x.by})});
  vals(fun().seen).forEach(function(x){L.push({at:+x.at||0,txt:x.txt,by:x.by,where:x.where})});
  var mw=g('mwRows');try{(mw?mw():[]).forEach(function(r){if(r.name!==TH())return;r.items.forEach(function(it){if(it.at)L.push({at:+it.at,txt:it.label})})})}catch(e){}
  L.sort(function(a,b){return b.at-a.at});return L;
}
function wantedHTML(){
  var L=sightings(),gc=vals(fun().gages).length,last=L[0];
  var stars=Math.min(5,1+Math.floor(L.length/3)),pr=50000+L.length*25000;
  var h='<div class="fn-wanted"><div class="fn-wt">WANTED</div><div class="fn-stars">'+'★★★★★'.slice(0,stars)+'<i>'+'★★★★★'.slice(stars)+'</i></div>'+
   '<b class="fn-name">Thomas « El Novio »</b>'+
   '<p>Dernière apparition : <b>'+(last?esc(last.where||placeAt(last.at))+', '+dayhm(last.at):'inconnue')+'</b></p>'+
   '<p>Gages réalisés : <b>'+gc+'</b> · Signalements : <b>'+L.length+'</b> · Prime : <b>'+pr.toLocaleString('fr-FR')+' pesetas</b></p>';
  h+=L.length?'<ul class="fn-log">'+L.slice(0,6).map(function(x){return '<li><span>'+hm(x.at)+'</span>'+esc(x.txt)+(x.by?' <small>· '+esc(x.by)+'</small>':'')+'</li>'}).join('')+'</ul>':'<p class="fn-s">Aucun signalement pour l\'instant. Thomas se cache.</p>';
  h+='<div class="fn-row"><input id="fnSeen" maxlength="80" placeholder="Ex. : Thomas danse sur le bar"><button type="button" class="fn-b" data-f="seen">📍 Signaler</button></div></div>';
  return h;
}
function report(){
  var i=$('fnSeen'),t=(i&&i.value||'').trim(),n=me();if(!t)return;if(!crew(n))return toast('Choisis ton profil d\'abord.');
  var at=Date.now();up(function(f){f.seen=f.seen||{};f.seen[uid()]={txt:t.slice(0,80),by:n,at:at,where:placeAt(now().getTime())}}).then(function(ok){if(ok){toast('📍 Signalement ajouté.');render()}});
}

/* 4. Paris entre témoins (points Most Wanted, Thomas ne parie pas). */
var BET_IDEAS=['Thomas tombe avant minuit ?','Thomas finit premier au karting ?','Thomas appelle Ambre avant 2 h ?','Thomas pleure pendant le discours ?','Thomas commande un mojito sans qu\'on le force ?','Thomas parle de Federer avant le premier verre ?','Thomas prononce plus souvent « Federer » que « Ambre » ?'];
var STAKES=[10,25,50];
function betResult(b){
  var S=vals(b.st),pot=0,win=0,out={};S.forEach(function(s){pot+=s.p;if(s.o===b.res)win+=s.p});
  S.forEach(function(s){out[s.id]=b.res==null?0:(win?(s.o===b.res?Math.round(s.p*pot/win)-s.p:-s.p):0)});
  return{pot:pot,net:out};
}
function betAwards(){
  var A=[];vals(fun().bets).forEach(function(b){if(b.res==null)return;var r=betResult(b);Object.keys(r.net).forEach(function(n){if(r.net[n]&&crew(n))A.push({name:n,label:'🎲 Pari « '+b.q+' » : '+(r.net[n]>0?'gagné':'perdu'),pts:r.net[n],at:+b.ra||+b.at||0})})});
  return A;
}
var base=window.mwRows;
if(typeof base==='function'){
  window.mwRows=function(){
    var rows=base.apply(this,arguments);
    try{var A=betAwards();if(!A.length)return rows;
      rows=rows.map(function(r){return{name:r.name,items:r.items.slice(),total:r.total}});
      A.forEach(function(a){var r=rows.filter(function(x){return x.name===a.name})[0];if(r){r.items.push(a);r.total+=a.pts}});
      rows.sort(function(a,b){return b.total-a.total});
      rows.forEach(function(v,i){v.rank=v.total?(i&&v.total===rows[i-1].total?rows[i-1].rank:i+1):0});
    }catch(e){}
    return rows;
  };
}
function betsHTML(){
  var n=me(),B=vals(fun().bets).sort(function(a,b){return (a.res!=null)-(b.res!=null)||b.at-a.at});
  var h='<p class="fn-s">Mise 10, 25 ou 50 points Most Wanted. Les gagnants se partagent la cagnotte. Thomas ne parie pas.</p>';
  h+=B.map(function(b){
    var r=betResult(b),S=b.st||{},my=S[n],cnt={Oui:0,Non:0};vals(S).forEach(function(s){cnt[s.o]+=s.p});
    var x='<div class="fn-bet'+(b.res!=null?' done':'')+'"><b>'+esc(b.q)+'</b><p class="fn-s">Cagnotte '+r.pot+' pts · Oui '+cnt.Oui+' · Non '+cnt.Non+' · lancé par '+esc(b.by)+'</p>';
    if(b.res!=null){x+='<p>Résultat : <b>'+b.res+'</b>'+(my?' · toi : <b class="'+(r.net[n]>=0?'g':'r')+'">'+(r.net[n]>0?'+':'')+r.net[n]+' pts</b>':'')+'</p>'}
    else if(n===TH()){x+='<p class="fn-s">Interdit de parier sur toi-même, Don Tomás.</p>'}
    else if(my){x+='<p>Ta mise : <b>'+my.p+' pts sur '+my.o+'</b></p><div class="fn-row"><button type="button" class="fn-b" data-f="betres" data-id="'+b.id+'" data-o="Oui">Résultat : Oui</button><button type="button" class="fn-b" data-f="betres" data-id="'+b.id+'" data-o="Non">Résultat : Non</button></div>'}
    else{x+='<div class="fn-row">'+['Oui','Non'].map(function(o){return STAKES.map(function(p){return '<button type="button" class="fn-b sm" data-f="bet" data-id="'+b.id+'" data-o="'+o+'" data-p="'+p+'">'+o+' '+p+'</button>'}).join('')}).join('')+'</div><div class="fn-row"><button type="button" class="fn-b ghost" data-f="betres" data-id="'+b.id+'" data-o="Oui">Clôturer : Oui</button><button type="button" class="fn-b ghost" data-f="betres" data-id="'+b.id+'" data-o="Non">Clôturer : Non</button></div>'}
    return x+'</div>';
  }).join('')||'<p class="fn-s">Aucun pari ouvert.</p>';
  h+='<div class="fn-row"><input id="fnBetQ" maxlength="70" list="fnBetIdeas" placeholder="Nouveau pari (oui / non)"><button type="button" class="fn-b" data-f="newbet">➕ Ouvrir</button></div><datalist id="fnBetIdeas">'+BET_IDEAS.map(function(q){return '<option value="'+esc(q)+'">'}).join('')+'</datalist>';
  return h;
}
function newBet(){var i=$('fnBetQ'),q=(i&&i.value||'').trim(),n=me();if(!q)return;if(!crew(n))return toast('Choisis ton profil d\'abord.');
  up(function(f){f.bets=f.bets||{};f.bets[uid()]={q:q.slice(0,70),by:n,at:Date.now()}}).then(function(ok){if(ok){toast('🎲 Pari ouvert.');render()}})}
function bet(id,o,p){var n=me();if(!crew(n)||n===TH())return toast(n===TH()?'Thomas ne parie pas.':'Choisis ton profil d\'abord.');
  up(function(f){var b=f.bets&&f.bets[id];if(!b||b.res!=null)return false;b.st=b.st||{};if(b.st[n])return false;b.st[n]={o:o,p:+p}}).then(function(ok){if(ok){toast('💰 Mise enregistrée.');render()}})}
function betRes(id,o){var n=me();if(!crew(n)||n===TH())return toast('Seul un témoin clôture un pari.');
  if(!confirm('Clôturer ce pari avec « '+o+' » ? Les points seront distribués.'))return;
  up(function(f){var b=f.bets&&f.bets[id];if(!b||b.res!=null)return false;b.res=o;b.rb=n;b.ra=Date.now()}).then(function(ok){if(ok){toast('🏁 Pari clôturé : '+o+'.');if(window.evgPassed)evgPassed();render()}})}

/* 5. Comptes partagés. */
function payer(n){return crew(n)&&n!==TH()}
function balances(){
  var bal={};crewList().filter(payer).forEach(function(n){bal[n]=0});var total=0;
  vals(fun().exp).forEach(function(e){var who=(e.for||[]).filter(payer);if(!who.length||!payer(e.by))return;var a=+e.amt||0;total+=a;bal[e.by]+=a;who.forEach(function(n){bal[n]-=a/who.length})});
  return{bal:bal,total:total};
}
function settle(bal){
  var c=[],d=[],out=[];Object.keys(bal).forEach(function(n){var v=Math.round(bal[n]*100)/100;if(v>0.009)c.push([n,v]);else if(v<-0.009)d.push([n,-v])});
  c.sort(function(a,b){return b[1]-a[1]});d.sort(function(a,b){return b[1]-a[1]});
  var i=0,j=0;while(i<d.length&&j<c.length){var m=Math.min(d[i][1],c[j][1]);out.push({from:d[i][0],to:c[j][0],amt:m});d[i][1]-=m;c[j][1]-=m;if(d[i][1]<0.01)i++;if(c[j][1]<0.01)j++}
  return out;
}
var expFor=null;
function moneyHTML(){
  var n=me(),B=balances(),S=settle(B.bal),E=vals(fun().exp).sort(function(a,b){return b.at-a.at});
  if(!expFor)expFor=crewList().filter(function(p){return p!==TH()});
  var h='<p class="fn-s">Total du week-end : <b>'+eur(B.total)+'</b></p>';
  h+='<div class="fn-sub">Qui doit quoi</div>'+(S.length?'<ul class="fn-log">'+S.map(function(s){return '<li>'+esc(s.from)+' → '+esc(s.to)+' : <b>'+eur(s.amt)+'</b></li>'}).join('')+'</ul>':'<p class="fn-s">Tout le monde est quitte.</p>');
  h+='<div class="fn-sub">Ajouter une dépense</div><div class="fn-row"><input id="fnExpW" maxlength="40" placeholder="Quoi ? (tapas, essence…)"><input id="fnExpA" type="number" inputmode="decimal" min="0" step="0.01" placeholder="€" style="max-width:90px"></div>'+
   '<div class="fn-row"><label class="fn-s">Payé par <select id="fnExpBy">'+crewList().filter(payer).map(function(p){return '<option'+(p===n?' selected':'')+'>'+esc(p)+'</option>'}).join('')+'</select></label></div>'+
   '<div class="fn-chips">'+crewList().filter(payer).map(function(p){return '<button type="button" data-f="for" data-n="'+esc(p)+'" class="'+(expFor.indexOf(p)>=0?'on':'')+'">'+esc(p)+'</button>'}).join('')+'</div>'+
   '<div class="fn-row"><button type="button" class="fn-b sm ghost" data-f="fornoth">Tous les témoins</button><span class="fn-s">Thomas ne paie rien.</span><button type="button" class="fn-b ok" data-f="addexp">➕ Ajouter</button></div>';
  h+='<div class="fn-sub">Dépenses</div>'+(E.length?'<ul class="fn-log">'+E.map(function(e){return '<li><span>'+dayhm(e.at)+'</span>'+esc(e.what)+' · <b>'+eur(e.amt)+'</b> <small>payé par '+esc(e.by)+' pour '+((e.for||[]).length===crewList().filter(payer).length?'tous':(e.for||[]).length+' pers.')+'</small>'+(e.add===n||e.by===n?' <button type="button" class="fn-x" data-f="delexp" data-id="'+e.id+'">✕</button>':'')+'</li>'}).join('')+'</ul>':'<p class="fn-s">Aucune dépense.</p>');
  return h;
}
function addExp(){
  var n=me(),w=($('fnExpW').value||'').trim(),a=Math.round(parseFloat(String($('fnExpA').value).replace(',','.'))*100)/100,by=$('fnExpBy').value;
  if(!crew(n))return toast('Choisis ton profil d\'abord.');if(!w||!(a>0)||a>10000)return toast('Indique quoi et un montant.');
  var who=expFor.filter(payer);if(!payer(by))return toast('Thomas ne paie rien, c\'est son EVG.');if(!who.length)return toast('Choisis au moins une personne.');
  up(function(f){f.exp=f.exp||{};f.exp[uid()]={what:w.slice(0,40),amt:a,by:by,for:who,add:n,at:Date.now()}}).then(function(ok){if(ok){toast('💶 Dépense ajoutée.');render()}});
}
function delExp(id){if(!confirm('Supprimer cette dépense ?'))return;var n=me();
  up(function(f){var e=f.exp&&f.exp[id];if(!e||(e.add!==n&&e.by!==n))return false;delete f.exp[id]}).then(function(ok){if(ok)render()})}

/* 3. Récap final. */
function recapData(){
  var rows=[];try{rows=(g('mwRows')||function(){return[]})()}catch(e){}
  var B=balances(),bets=vals(fun().bets),gc=vals(fun().gages).length,seen=sightings().length,ph=0,big=null;
  try{var p=league().phd||{};Object.keys(p).forEach(function(c){ph+=Object.keys(p[c]||{}).length})}catch(e){}
  vals(fun().exp).forEach(function(e){if(!big||e.amt>big.amt)big=e});
  var gambler=null,gn={};bets.forEach(function(b){vals(b.st).forEach(function(s){gn[s.id]=(gn[s.id]||0)+s.p})});Object.keys(gn).forEach(function(k){if(!gambler||gn[k]>gn[gambler])gambler=k});
  return{rows:rows,total:B.total,bets:bets.length,gc:gc,seen:seen,ph:ph,big:big,gambler:gambler,gp:gambler?gn[gambler]:0};
}
function recapText(){
  var d=recapData(),t='🏆 EVG de Thomas · Saragosse · MISSION ACCOMPLIE\n\n';
  d.rows.filter(function(r){return r.total}).slice(0,3).forEach(function(r,i){t+=['🥇','🥈','🥉'][i]+' '+r.name+' · '+r.total+' pts\n'});
  t+='\n📜 '+d.gc+' gages pour Thomas\n📍 '+d.seen+' signalements\n🎲 '+d.bets+' paris\n📸 '+d.ph+' photos de défis\n💶 '+eur(d.total)+' dépensés\n';
  if(d.big)t+='💸 Plus grosse dépense : '+d.big.what+' ('+eur(d.big.amt)+')\n';
  return t+'\nThomas a survécu. Respect.\nhttps://evg.cypguy90.workers.dev';
}
function showRecap(){
  var d=recapData(),o=document.createElement('div');o.id='fnRecap';
  var credits=[['Le marié','Thomas « El Novio »']];
  d.rows.filter(function(r){return r.total}).slice(0,3).forEach(function(r,i){credits.push([['Parrain','Lieutenant','Homme de main'][i]+' · '+r.total+' pts',r.name])});
  if(d.gambler)credits.push(['Plus gros parieur · '+d.gp+' pts misés',d.gambler]);
  if(d.big)credits.push(['Plus grosse dépense','« '+d.big.what+' » · '+eur(d.big.amt)+' · '+d.big.by]);
  credits.push(['Gages réalisés',String(d.gc)],['Signalements de Thomas',String(d.seen)],['Paris ouverts',String(d.bets)],['Photos de défis',String(d.ph)],['Budget total',eur(d.total)],['Voix','El Patrón'],['Tourné à','Saragosse, 26–28 février 2027']);
  o.innerHTML='<div class="fn-rc-in"><div class="fn-rc-t">MISSION<br>ACCOMPLIE</div><p class="fn-rc-r">RESPECT +100</p>'+credits.map(function(c){return '<div class="fn-rc-c"><small>'+esc(c[0])+'</small><b>'+esc(c[1])+'</b></div>'}).join('')+'<p class="fn-rc-end">Thomas a survécu.</p></div><div class="fn-rc-bt"><button type="button" class="fn-b ok" data-r="share">📤 Partager</button><button type="button" class="fn-b" data-r="close">Fermer</button></div>';
  o.addEventListener('click',function(e){var b=e.target.closest('[data-r]');if(!b)return;if(b.dataset.r==='close')o.remove();else{var t=recapText();if(navigator.share)navigator.share({text:t}).catch(function(){});else{try{navigator.clipboard.writeText(t);toast('Récap copié : colle-le dans WhatsApp.')}catch(x){}}}});
  document.body.appendChild(o);
}

/* 6. Notifications El Patrón, 15 min avant chaque étape (téléphone ouvert sur le site). */
function notifTick(){
  if(document.hidden||document.querySelector('dialog[open]')||document.body.matches('.teaser-active,.f-driving')||document.getElementById('whoModal')||(function(s){return s&&s.offsetParent})(document.getElementById('gtaTeaserSplash')))return;
  var t=now().getTime(),seen={};try{seen=JSON.parse(localStorage.getItem('evg_fun_notif')||'{}')}catch(e){}
  PROG.forEach(function(e,i){
    var at=e.a-15*6e4;if(t<at||t>e.a||seen[i])return;seen[i]=1;
    try{localStorage.setItem('evg_fun_notif',JSON.stringify(seen))}catch(x){}
    var txt=PATRON_NOTIF[i];banner(e.i+' '+txt);
    try{if(window.Notification&&Notification.permission==='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(function(r){r.showNotification('El Patrón',{body:txt,icon:'assets/app/img-9eac01bcbc.png',tag:'patron'+i})})}catch(x){}
  });
}
function banner(txt){
  var b=document.createElement('div');b.className='fn-ban';b.innerHTML='<b>🎙️ El Patrón</b><span>'+esc(txt)+'</span><small>Touchez pour l\'entendre</small>';
  b.onclick=function(){speak(txt.replace(/^\S+\s/,''));b.remove()};document.body.appendChild(b);setTimeout(function(){b.remove()},15000);
  if(window.EVG_VOIX)setTimeout(function(){EVG_VOIX.evenement('notif',.6)},1500);
}

/* Interface : carte « Mode soirée » sur le QG + panneau plein écran à onglets. */
var css='#fnCard{margin:14px 0;padding:14px;border-radius:18px;background:linear-gradient(135deg,#3a0b12,#1a0b2e);border:1px solid rgba(255,209,102,.45);color:#fff;font-family:Inter,sans-serif}'+
'#fnCard h3{font-family:"Bebas Neue",Impact,sans-serif;font-size:28px;letter-spacing:1px;margin:0;color:#ffd166}#fnCard .fn-s{margin:2px 0 10px}'+
'#fnCard .fn-big{display:block;width:100%;padding:16px;border-radius:14px;border:0;background:#ff3fa4;color:#fff;font-weight:900;font-size:18px;box-shadow:0 6px 20px rgba(255,63,164,.4)}'+
'.fn-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.fn-grid button{padding:12px 8px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#fff;font-weight:800;font-size:14px}'+
'#fnPanel{position:fixed;inset:0;z-index:90;background:#0e0818;color:#fff;font-family:Inter,sans-serif;overflow:auto;padding:14px 14px 40px;box-sizing:border-box}'+
'#fnPanel .fn-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}#fnPanel .fn-top h3{font-family:"Bebas Neue",Impact,sans-serif;font-size:30px;margin:0;color:#ffd166}#fnPanel .fn-top button{background:none;border:0;color:#fff;font-size:26px}'+
'.fn-tabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:12px}.fn-tabs button{flex:none;padding:9px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff;font-weight:800;font-size:13px}.fn-tabs button.on{background:#ff3fa4;border-color:#ff3fa4}'+
'.fn-s{font-size:13px;opacity:.75;margin:4px 0}.fn-sub{font-weight:900;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#ff3fa4;margin:14px 0 6px}'+
'.fn-row{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;align-items:center}.fn-row input,.fn-row select{flex:1;min-width:0;padding:11px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font-size:15px}.fn-row select option{color:#000}'+
'.fn-b{padding:11px 12px;border-radius:10px;border:0;background:#ffd166;color:#1a0f2e;font-weight:900;font-size:14px}.fn-b.ok{background:#3ee08f;color:#06140c}.fn-b.sm{padding:8px 10px;font-size:13px}.fn-b.ghost{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.2)}'+
'.fn-gage-card{margin:10px 0;padding:18px;border-radius:16px;background:#ffd166;color:#1a0f2e;font-weight:900;font-size:19px;line-height:1.35;text-align:center;animation:fnpop .35s}@keyframes fnpop{from{transform:scale(.7) rotate(-4deg);opacity:0}}'+
'.fn-wanted{padding:14px;border-radius:14px;background:#efe2c4;color:#2b1a0c;font-family:Georgia,serif}.fn-wanted .fn-s{color:#2b1a0c}.fn-wt{font-size:44px;font-weight:900;letter-spacing:6px;text-align:center;line-height:1}.fn-stars{text-align:center;font-size:26px;color:#c0392b}.fn-stars i{font-style:normal;opacity:.2}.fn-name{display:block;text-align:center;font-size:20px;margin:4px 0 8px}.fn-wanted p{margin:4px 0;font-size:14px}.fn-wanted input{background:#fff!important;color:#000!important;border-color:#a88!important}'+
'.fn-log{list-style:none;padding:0;margin:6px 0}.fn-log li{padding:6px 0;border-bottom:1px solid rgba(128,128,128,.25);font-size:13px}.fn-log li span{display:inline-block;min-width:44px;opacity:.6;margin-right:4px}.fn-x{background:none;border:0;color:#ff5470;font-size:15px}'+
'.fn-bet{padding:12px;border-radius:12px;background:rgba(255,255,255,.06);margin-bottom:8px}.fn-bet.done{opacity:.7}.fn-bet .g{color:#3ee08f}.fn-bet .r{color:#ff5470}'+
'.fn-chips{display:flex;flex-wrap:wrap;gap:6px}.fn-chips button{padding:7px 10px;border-radius:99px;border:1px solid rgba(255,255,255,.25);background:none;color:#fff;font-size:12px;font-weight:700}.fn-chips button.on{background:#3ee08f;color:#06140c;border-color:#3ee08f}'+
'#fnRecap{position:fixed;inset:0;z-index:95;background:#000;color:#fff;overflow:hidden;font-family:Inter,sans-serif}.fn-rc-in{position:absolute;left:0;right:0;top:100%;text-align:center;padding:0 20px;animation:fnroll 40s linear forwards}@keyframes fnroll{to{transform:translateY(calc(-100% - 100vh))}}'+
'.fn-rc-t{font-family:"Bebas Neue",Impact,sans-serif;font-size:52px;line-height:.95;color:#ffd166;text-shadow:3px 3px 0 #000,0 0 30px rgba(255,209,102,.5)}.fn-rc-r{color:#3ee08f;font-weight:900;letter-spacing:3px;margin:8px 0 40px}.fn-rc-c{margin:0 0 26px}.fn-rc-c small{display:block;font-size:12px;letter-spacing:2px;text-transform:uppercase;opacity:.6}.fn-rc-c b{font-size:20px}.fn-rc-end{font-family:"Bebas Neue",Impact,sans-serif;font-size:40px;color:#ff3fa4;margin-top:60px}'+
'.fn-rc-bt{position:absolute;left:0;right:0;bottom:0;display:flex;gap:8px;padding:14px;background:linear-gradient(transparent,#000 40%)}.fn-rc-bt button{flex:1}'+
'.fn-ban{position:fixed;left:10px;right:10px;top:10px;z-index:99;padding:12px 14px;border-radius:14px;background:#1a0b2e;border:1px solid #ffd166;color:#fff;font-family:Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.6);animation:fnpop .3s}.fn-ban b{display:block;color:#ffd166}.fn-ban span{font-size:14px}.fn-ban small{display:block;opacity:.6;font-size:11px;margin-top:4px}';
var TABS=[['gage','🎲 Gage'],['wanted','⭐ Avis de recherche'],['bets','💰 Paris'],['money','💶 Comptes'],['recap','🏆 Récap']];
var tab='gage';
function panelHTML(){
  var h='<div class="fn-top"><h3>🔥 Mode soirée</h3><button type="button" data-f="close" aria-label="Fermer">✕</button></div><div class="fn-tabs">'+TABS.map(function(t){return '<button type="button" data-f="tab" data-t="'+t[0]+'" class="'+(tab===t[0]?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div>';
  if(tab==='gage')h+='<p class="fn-s">El Patrón tire un gage au hasard pour Thomas et le crie. Monte le son.</p><button type="button" class="fn-b" style="width:100%;padding:18px;font-size:19px;background:#ff3fa4;color:#fff" data-f="gage">🎙️ Gage pour Thomas</button><div id="fnGage"></div><p class="fn-s">'+vals(fun().gages).length+' gage(s) déjà réalisé(s) sur '+GAGES.length+'.</p>';
  if(tab==='wanted')h+=wantedHTML();
  if(tab==='bets')h+=betsHTML();
  if(tab==='money')h+=moneyHTML();
  if(tab==='recap')h+='<p class="fn-s">Le générique de fin du week-end : podium, stats absurdes, à partager dans WhatsApp. Il sera encore plus beau dimanche à 15 h.</p><button type="button" class="fn-b ok" style="width:100%;padding:16px;font-size:17px" data-f="recap">🎬 Lancer le générique</button><pre class="fn-s" style="white-space:pre-wrap;font-family:inherit">'+esc(recapText())+'</pre>';
  return h;
}
function open(t){if(t)tab=t;var p=$('fnPanel');if(!p){p=document.createElement('div');p.id='fnPanel';p.addEventListener('click',onClick);document.body.appendChild(p)}p.innerHTML=panelHTML();p.scrollTop=0}
function render(){
  var p=$('fnPanel');if(p&&!(document.activeElement&&p.contains(document.activeElement)&&/INPUT|SELECT/.test(document.activeElement.tagName))&&!(tab==='gage'&&$('fnGage')&&$('fnGage').innerHTML))p.innerHTML=panelHTML();
  card();
}
function card(){
  var host=$('tab-qg');if(!host)return;
  if(!$('fnCss')){var st=document.createElement('style');st.id='fnCss';st.textContent=css;document.head.appendChild(st)}
  var c=$('fnCard');if(!c){c=document.createElement('section');c.id='fnCard';c.addEventListener('click',onClick);var n=$('nowCard');if(n&&n.parentNode===host)host.insertBefore(c,n.nextSibling);else host.prepend(c)}
  var t=now().getTime(),end=t>=END-2*36e5,open_=vals(fun().bets).filter(function(b){return b.res==null}).length;
  c.innerHTML='<h3>🔥 Mode soirée</h3><p class="fn-s">Gages, paris, comptes et avis de recherche, pour tout le groupe.</p>'+
   '<button type="button" class="fn-big" data-f="opengage">🎙️ Gage pour Thomas</button>'+
   '<div class="fn-grid"><button type="button" data-f="open" data-t="wanted">⭐ Avis de recherche</button><button type="button" data-f="open" data-t="bets">💰 Paris'+(open_?' ('+open_+')':'')+'</button><button type="button" data-f="open" data-t="money">💶 Comptes</button><button type="button" data-f="open" data-t="recap"'+(end?' style="background:#ffd166;color:#1a0f2e"':'')+'>🏆 Récap'+(end?' final':'')+'</button></div>';
}
function onClick(e){
  var b=e.target.closest('[data-f]');if(!b)return;var f=b.dataset.f;
  if(f==='open')open(b.dataset.t);
  else if(f==='opengage'){open('gage');drawGage()}
  else if(f==='close'){var p=$('fnPanel');if(p)p.remove()}
  else if(f==='tab'){tab=b.dataset.t;open()}
  else if(f==='gage')drawGage();
  else if(f==='gageok')gageDone();
  else if(f==='seen')report();
  else if(f==='newbet')newBet();
  else if(f==='bet')bet(b.dataset.id,b.dataset.o,b.dataset.p);
  else if(f==='betres')betRes(b.dataset.id,b.dataset.o);
  else if(f==='for'){var n=b.dataset.n,i=expFor.indexOf(n);if(i>=0)expFor.splice(i,1);else expFor.push(n);b.classList.toggle('on')}
  else if(f==='forall'){expFor=crewList().slice();open()}
  else if(f==='fornoth'){expFor=crewList().filter(function(n){return n!==TH()});open()}
  else if(f==='addexp')addExp();
  else if(f==='delexp')delExp(b.dataset.id);
  else if(f==='recap')showRecap();
}
window.vzFun={open:open,recap:showRecap,_settle:settle,_bet:betResult};
var orig=window.mwRender;
if(typeof orig==='function'){window.mwRender=function(){var r=orig.apply(this,arguments);try{render()}catch(e){}return r}}
function boot(){try{card()}catch(e){}notifTick();setInterval(notifTick,30000);setInterval(function(){try{card()}catch(e){}},60000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
