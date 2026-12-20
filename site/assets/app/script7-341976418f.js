
(()=>{
const chats={
home:['Promis, on rentre tôt.','Tu précises le jour ou je devine ?','Dimanche. Avant le match de l’USAP.','Je préviens Aïoli. Elle t’attendra derrière la porte.'],
sat:['J’ai dormi huit heures.','Sur combien de week-ends ?','Le canapé du Central compte ?','Seulement si tu as pris le petit-déj.'],
sun:['J’ai tout. Les clés, le sac, les lunettes…','Et les onze autres ?','Ils sont sur le groupe WhatsApp.','Je parlais du minibus, Manche à Couille Thom.'],
places:['On visite le patrimoine local.','Pourquoi tous tes monuments ferment à 4 h ?','C’est une nocturne, comme au Central.','Le Central n’est pas classé monument historique.'],
clubs:['On passe juste dire bonjour au DJ.','Tu lui as aussi montré ta carte du Paradise ?','Elle n’est pas valable en Espagne.','Donc tu as vérifié.'],
food:['J’ai réservé une table gastronomique.','Thomas, je vois « supplément cheddar ».','C’est le menu dégustation.','Sauce blanche, chef.'],
stay:['J’ai trouvé un palace pour douze.','Je compte six lits.','Je bosse dans l’hôtellerie à Béziers, fais-moi confiance.','C’est justement pour ça que je m’inquiète.'],
map:['Les témoins ont tout prévu.','Même le retour à Sérignan ?','On suit celui qui a encore de la batterie.','Il est à 2 %. Bonne chance.'],
challenges:['J’ai le droit à un joker ?','Tu l’as utilisé en choisissant tes témoins.','Je fais appel, comme Djokovic.','Tu viens de perdre le procès.'],
album:['On garde les photos entre nous.','J’ai déjà choisi le diaporama du mariage.','Même celle en BMX à 12 ans ?','C’est la couverture.'],
budget:['On a fait des économies.','Le kebab à douze, c’est quel poste ?','Team building.','Je vais demander la facture au comptable.'],
wanted:['Je suis premier quelque part !','Tu sais que c’est un avis de recherche ?','Premier, comme en BMX quand j’étais petit.','Tu es toujours petit, mon cœur. Mais costaud.'],
bets:['Je parie que je rentre avant minuit.','Je mise sur le lendemain.','Heure française ou espagnole ?','C’est le même fuseau, champion.']
};
const entries={};
function install(id,key,after=false){
 const host=document.getElementById(id);if(!host)return;
 const b=document.createElement('button');b.type='button';b.className='couple11';
 b.innerHTML='<img alt="" src="assets/thomas11.webp"><span><small></small><span aria-live="polite"></span><em>Voir la réponse ↗</em></span><img alt="" src="assets/bride11.webp">';
 let lines=chats[key],i=0;
 function render(){b.dataset.side=i%2;b.querySelector('small').textContent=i%2?'AMBRE':'THOMAS';b.querySelector('span span').textContent=lines[i];b.querySelector('em').textContent=i===lines.length-1?'📱 La suite sur le téléphone de Thomas →':'Voir la réponse →'}
 entries[key]=v=>{lines=v;i=0;render()};
 b.onclick=()=>{if(i===lines.length-1&&window.openPhone){i=0;render();openPhone();return}i=(i+1)%lines.length;render();if(i===3)radio.cue('laughs')};
 if(after)host.after(b);else{const h=host.querySelector('h1,h2,h3'),a=h&&h.closest('div,section,header');if(a&&a!==host)a.after(b);else host.prepend(b)}render()
}
install('mwGate','home',true);
for(const key of ['places','map','challenges','budget'])install('tab-'+key,key);
install('album','album');for(const key of ['wanted','bets']){const back=document.querySelector('#'+key+' .backHQ');if(back){back.id='duoBack'+key;install(back.id,key,true)}}
window.duoDay=n=>entries.home([chats.home,chats.sat,chats.sun][n]);
window.duoSpot=k=>entries.places(chats[k]||chats.places);
window.duoCost=n=>entries.budget([n+' € par pote. Bonne nouvelle, moi je suis invité.','Donc tu as divisé par onze et multiplié les tapas par douze ?','Je suis très fort en maths.','On reparle du budget du mariage lundi.']);
})();
