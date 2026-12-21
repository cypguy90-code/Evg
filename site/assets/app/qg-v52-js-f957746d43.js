/* Accueil QG (V52) : compte à rebours en premier, grande affiche, tuiles 3×2 (dont Mode soirée), teaser en bas de page. */
(()=>{
const $=s=>document.querySelector(s);
const css=`#tab-qg .vzGrid{grid-template-rows:400px 112px!important}
#tab-qg .vzGrid .vzP.c img{object-position:50% 0}
#tab-qg .vzLoad .vzTape{top:378px!important;bottom:auto!important}
#tab-qg .vzFiles{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px!important}
#tab-qg .vzFiles>button{min-height:92px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center}
#tab-qg .vzFiles>button>i{font-style:normal;font-size:24px;line-height:1}
#fnCard.q52hide{display:none}
#q52Teaser{margin:18px 0 6px}
#q52Teaser .vzIntro{border-radius:18px;overflow:hidden;position:relative}
#q52Teaser button.q52fiche{display:block;width:100%;margin-top:10px;padding:14px;border:0;border-radius:14px;font:900 15px Inter,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#fff;background:linear-gradient(90deg,#ff2a85,#8b3dff);box-shadow:0 0 20px rgba(255,42,133,.5)}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function tile(ic,txt,fn,id){const b=document.createElement('button');b.type='button';if(id)b.id=id;b.innerHTML='<i>'+ic+'</i>';b.appendChild(document.createTextNode(txt));b.addEventListener('click',fn);return b;}
function run(){
  const qg=$('#tab-qg'),hero=$('#hqHome .hero'),timer=$('#hqHome .vzTimer'),load=$('#hqHome .vzLoad'),now=$('#nowCard');
  if(!qg||!hero)return;
  // 1. compte à rebours, puis affiche, puis programme
  if(timer&&load&&hero.firstElementChild!==timer){hero.insertBefore(timer,hero.firstChild);hero.insertBefore(load,timer.nextSibling);}
  if(now&&load&&now.previousElementSibling!==load)hero.insertBefore(now,load.nextSibling);
  // 2. tuiles : Défis photo harmonisé, Mode soirée, Teaser
  const files=$('#tab-qg .vzFiles');
  if(files){
    const ph=$('#phdQG');if(ph&&!ph.dataset.q52){ph.dataset.q52=1;ph.innerHTML='<i>📸</i>Défis photo';}
    const fn=$('#fnCard');
    if(fn&&!$('#q52Soir')){fn.classList.add('q52hide');files.appendChild(tile('🔥','Mode soirée',()=>{fn.classList.toggle('q52hide');if(!fn.classList.contains('q52hide'))fn.scrollIntoView({behavior:'smooth',block:'start'});},'q52Soir'));}
    if(fn&&fn.previousElementSibling!==files)files.parentNode.insertBefore(fn,files.nextSibling);
    if(!$('#q52Fiche'))files.appendChild(tile('🎬','Le teaser',()=>{const t=$('#q52Teaser');t&&t.scrollIntoView({behavior:'smooth',block:'start'});},'q52Fiche'));
  }
  // 3. vidéo teaser en bas de page
  const vid=$('#hqHome .vzIntro');
  if(vid&&!$('#q52Teaser')){const w=document.createElement('section');w.id='q52Teaser';w.appendChild(vid);const b=document.createElement('button');b.type='button';b.className='q52fiche';b.textContent='🚨 Revoir la fiche Wanted';b.addEventListener('click',()=>{try{openGtaTeaser()}catch(e){}});w.appendChild(b);qg.appendChild(w);}
  else{const w=$('#q52Teaser');if(w&&w!==qg.lastElementChild)qg.appendChild(w);}
}
[0,400,1200,3000,6000].forEach(t=>setTimeout(run,t));
})();
