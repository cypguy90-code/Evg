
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
    hero.classList.add('vzL');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
  window.vzHomeBuild=build;
})();
