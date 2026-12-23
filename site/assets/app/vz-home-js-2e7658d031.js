
(function(){
  function build(){
    var hero=document.querySelector('#tab-qg .hero')||document.querySelector('.hero');
    if(!hero||hero.classList.contains('vzL'))return;
    var P=[
      ['c','assets/affiche-cases-v116.webp','','EVG Thomas, Saragosse Edition'],
      ['f','assets/vz-fumadora.svg','La Fumadora',''],
      ['p','assets/affiche-thomas-v116.webp','Thomas',''],
      ['ch','assets/vz-chicos.svg','Los chicos del Pilar',''],
      ['g','assets/vz-gordo.svg','El Gordo',''],
      ['t','assets/vz-toro.svg','Toro & Jabalí','']
    ];
    var g='<div class="vzGrid">'+P.map(function(x){return '<div class="vzP '+x[0]+'"><img src="'+x[1]+'" alt="" decoding="async"'+(x[0]=='c'?' fetchpriority="high"':'')+'>'+(x[2]?'<b>'+x[2]+'</b>':'')+'</div>'}).join('')+'</div>';
    var lvl=0;try{lvl=Math.max(1,Math.min(5,(document.querySelectorAll('.crewbar .vzWanted span.on')||[]).length||2))}catch(e){lvl=2}
    var stars='';for(var i=0;i<5;i++)stars+='<i'+(i<lvl?' class="on"':'')+'>★</i>';
    var box=document.createElement('div');box.className='vzLoad';box.setAttribute('aria-hidden','true');
    box.innerHTML=g+'<div class="vzSiren"></div><div class="vzTape"><span>POLICÍA · NO CRUZAR · ZARAGOZA · THOMAS BUSCADO · POLICÍA · NO CRUZAR</span></div><div class="vzWant" title="Niveau de recherche">'+stars+'</div><img class="vzLogo" src="assets/1797456071852-web.webp" alt="">';
    hero.insertBefore(box,hero.firstChild);
    // Bande-annonce vidéo de l'EVG, en tête du QG
    var intro=document.createElement('div');intro.className='vzIntro';
    intro.innerHTML='<video poster="assets/intro-poster.jpg" muted loop playsinline preload="none"></video><div class="vzIntroTitle">Vice Zaragoza</div><button class="vzIntroSnd" type="button" aria-label="Activer le son">🔇</button><button class="vzIntroPlay" type="button" aria-label="Lancer la vidéo" hidden>▶</button>';
    hero.insertBefore(intro,hero.firstChild);
    var v=intro.querySelector('video'),sb=intro.querySelector('.vzIntroSnd'),pb=intro.querySelector('.vzIntroPlay');
    // la vidéo (0,9 Mo) arrive après l'app ; en économie de données ou en réseau lent, elle attend un appui
    function start(){if(!v.getAttribute('src'))v.setAttribute('src','assets/intro.mp4');pb.hidden=true;v.play().catch(function(){pb.hidden=false})}
    var cn=navigator.connection||{},slow=cn.saveData||/(^|-)2g|3g/.test(cn.effectiveType||'');
    if(slow||matchMedia('(prefers-reduced-motion: reduce)').matches)pb.hidden=false;
    else{var later=function(){setTimeout(start,3500)};if(document.readyState==='complete')later();else addEventListener('load',later,{once:true})}
    pb.addEventListener('click',start);
    sb.addEventListener('click',function(){start();v.muted=!v.muted;sb.textContent=v.muted?'🔇':'🔊';});
    hero.classList.add('vzL');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
  window.vzHomeBuild=build;
})();
