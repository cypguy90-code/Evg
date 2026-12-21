/* Jouer (V53) : bouton « Jeu au hasard » à côté de « Tirer un défi ». */
(()=>{
function add(){
  const d=document.getElementById('v13-draw');if(!d||document.getElementById('g53Rand'))return;
  const b=d.cloneNode(false);b.id='g53Rand';b.removeAttribute('onclick');b.textContent='🕹️ Jeu au hasard';b.style.marginLeft='8px';
  b.addEventListener('click',()=>{const t=[...document.querySelectorAll('#tab-challenges .dz-tile')];if(!t.length)return;const x=t[Math.floor(Math.random()*t.length)];const sec=x.closest('details');if(sec)sec.open=true;x.click();});
  d.parentNode.insertBefore(b,d.nextSibling);
}
[0,800,2500,6000].forEach(t=>setTimeout(add,t));
})();
