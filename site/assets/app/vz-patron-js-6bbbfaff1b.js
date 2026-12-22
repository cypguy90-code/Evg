
(function(){
  // La voix et la clé Fish Audio vivent sur le serveur Netlify (fonction fish-tts) : aucun téléphone n'a de clé.
  var RELAY='/api/fish-tts',MAX=300;
  try{localStorage.removeItem('vz-fish-key')}catch(e){}
  var CHIPS=['¡Thomas, a la cárcel!','Ce soir, tournée générale au Tubo.','Thomas, Ambre a appelé. Elle sait tout.','Aquí mando yo. Et je dis : encore un verre.','Bienvenue à Saragosse, les touristes.','Bleu bite, cabrón.','Thomas, Federer ne viendra pas. Il coûte trop cher.','Allez Djokovic ! Pardon, Thomas.','Ambre a dit oui. Federer a dit : qui ?','Thomas, choisis : le mariage ou Wimbledon.'];
  var $=function(id){return document.getElementById(id)},dlg=$('vzPatron'),url=null,relayDown=false;
  function store(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
  function msg(t,ok){var m=$('vpMsg');m.textContent=t||'';m.className='vpMsg'+(ok?' ok':'')}
  function count(){$('vpCount').textContent=$('vpText').value.length+' / '+MAX;$('vpGo').disabled=!$('vpText').value.trim()}
  CHIPS.forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=function(){$('vpText').value=c;count();$('vpText').focus()};$('vpChips').appendChild(b)});
  function open(){if(typeof window.dismissPanel==='function')try{window.dismissPanel()}catch(e){}
    count();if(!dlg.open)dlg.showModal();setTimeout(function(){$('vpText').focus()},50)}
  function relay(text){return fetch(RELAY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:text})})}
  function why(status){
    if(status===404||status===405)return 'La voix d\'El Patrón n\'est pas encore installée sur le serveur.';
    if(status===500)return 'La voix d\'El Patrón n\'est pas encore configurée (clé serveur manquante).';
    if(status===401||status===403)return 'La clé Fish Audio du serveur est refusée.';
    if(status===402)return 'Le crédit gratuit Fish Audio est épuisé.';
    if(status===429)return 'Trop de demandes d\'un coup. Réessaie dans une minute.';
    if(status===413||status===400)return 'Texte refusé. Fais plus court.';
    return 'El Patrón ne répond pas (erreur '+status+').';
  }
  async function speak(){
    var text=$('vpText').value.trim().slice(0,MAX);if(!text)return;
    if(!navigator.onLine)return msg('Pas de réseau : El Patrón a besoin d\'internet pour parler.');
    var go=$('vpGo');go.disabled=true;go.setAttribute('aria-busy','true');msg('El Patrón s\'éclaircit la voix…',true);
    try{
      var r=await relay(text);
      if(!r.ok)return msg(why(r.status));
      var blob=await r.blob();if(!blob.size)return msg('Réponse vide. Réessaie.');
      if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob.type?blob:new Blob([blob],{type:'audio/mpeg'}));
      var a=$('vpAudio');a.src=url;a.hidden=false;$('vpRow').hidden=false;$('vpDl').href=url;
      if(typeof window.stopAllBoardSounds==='function')try{window.stopAllBoardSounds()}catch(e){}
      a.play().catch(function(){});msg('¡Ha hablado El Patrón!',true);if(window.vzExploit)vzExploit('patron');
    }catch(e){
      msg('El Patrón n\'a pas pu être joint. Vérifie le réseau et réessaie.');
    }finally{go.removeAttribute('aria-busy');count()}
  }
  $('vpText').addEventListener('input',count);
  $('vpText').addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))speak()});
  $('vpGo').onclick=speak;
  dlg.addEventListener('click',function(e){
    var act=e.target.closest&&e.target.closest('[data-vp]');if(e.target===dlg)return dlg.close();if(!act)return;
    var k=act.dataset.vp;
    if(k==='close')dlg.close();
    if(k==='replay'){var a=$('vpAudio');a.currentTime=0;a.play().catch(function(){})}
  });
  dlg.addEventListener('close',function(){var a=$('vpAudio');try{a.pause()}catch(e){}});
  window.vzPatron=open;
  /* Accès : Jouer › Les incontournables, et Menu › Instantané. */
  function hook(){
    var grid=document.querySelector('.vzStarGrid');
    if(grid&&!grid.querySelector('[data-star=patron]')){var b=document.createElement('button');b.type='button';b.className='vzStar';b.dataset.star='patron';b.innerHTML='<i aria-hidden="true">🎙️</i><span><b>El Patrón de Saragosse</b><br><small>Écris un texte, il le dit avec sa voix</small></span>';b.onclick=open;grid.appendChild(b)}
    var inst=document.querySelector('#more .vzInstant');
    if(inst&&!inst.querySelector('[data-vp-open]')){var c=document.createElement('button');c.type='button';c.dataset.vpOpen='1';c.textContent='🎙️ El Patrón';c.onclick=open;inst.appendChild(c)}
  }
  hook();new MutationObserver(hook).observe(document.body,{childList:true,subtree:true});
})();
