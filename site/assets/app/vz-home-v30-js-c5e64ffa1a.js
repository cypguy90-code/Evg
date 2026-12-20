
(function(){
  function sec(el,src,alt){el.classList.add('vzSecImg');el.innerHTML='<img src="'+src+'" alt="'+alt+'" decoding="async">'}
  function build30(){
    var hero=document.querySelector('#tab-qg .hero.vzL');if(!hero||hero.dataset.v30)return;
    hero.dataset.v30='1';
    var t=hero.querySelector('.vzIntroTitle');if(t)t.innerHTML='<img src="assets/gta-vicezar.png" alt="Vice Zaragoza">';
    // le titre de l'EVG était caché sous la vidéo : il revient sur la grande affiche
    var load=hero.querySelector('.vzLoad'),poster=hero.querySelector('.poster');
    if(load&&poster){load.removeAttribute('aria-hidden');load.querySelector('.vzGrid').setAttribute('aria-hidden','true');load.appendChild(poster)}
    var clock=document.getElementById('clock');
    if(clock&&load){var box=document.createElement('div');box.className='vzTimer';box.innerHTML='<img src="assets/gta-s-depart.png" alt="Départ dans">';load.after(box);box.appendChild(clock)}
    document.querySelectorAll('#tab-qg p.qgSec').forEach(function(p){
      var x=p.textContent;
      if(/Jouer/.test(x))sec(p,'assets/gta-s-jouer.png','Jouer');
      else if(/potes/.test(x))sec(p,'assets/gta-s-potes.png','Entre potes');
      else if(/week-end/i.test(x))sec(p,'assets/gta-s-weekend.png','Le week-end');
    });
    var mw=document.querySelector('#mwGate b');if(mw){mw.classList.add('vzMwImg');mw.innerHTML='<img src="assets/gta-mostwanted.png" alt="Most Wanted">'}
    var files=document.querySelector('#tab-qg .files');
    if(files){files.classList.add('vzFiles');files.querySelectorAll('button').forEach(function(b){
      var first=b.firstChild;if(first&&first.nodeType===3){var m=first.nodeValue.match(/^\s*(\S+)\s*([\s\S]*)$/);if(m){first.nodeValue=m[2].replace(/→\s*$/,'');var i=document.createElement('i');i.textContent=m[1];b.insertBefore(i,b.firstChild)}}
      b.childNodes.forEach(function(n){if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(/\s*→\s*$/,'').replace(/^\s+/,'')});
    })}
  }
  function go(){if(window.vzHomeBuild)window.vzHomeBuild();build30()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
