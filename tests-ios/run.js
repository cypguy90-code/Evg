// Tests iPhone (WebKit = moteur de Safari). Aucune écriture Firebase : réseau Firebase bloqué.
const {webkit,devices}=require('playwright');const fs=require('fs');fs.mkdirSync('shots',{recursive:true});
const BASE='http://localhost:8080';const log=[];
(async()=>{const b=await webkit.launch();
for(const dev of ['iPhone SE','iPhone 13','iPhone 15 Pro Max','iPhone 13 landscape']){
 const ctx=await b.newContext({...devices[dev]});
 await ctx.route(/firebase|gstatic|googleapis|cdnfonts|cdnjs|fish/,r=>r.abort());
 await ctx.addInitScript(()=>{localStorage.setItem('evg_user','Cyprien');localStorage.setItem('evg_onboard_v1','1')});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
 const tag=dev.replace(/\W+/g,'_');const W=devices[dev].viewport.width;
 const shot=async n=>{await p.waitForTimeout(1200);const ov=await p.evaluate(W=>{const o=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>4&&r.height>4&&(r.right>W+2||r.left<-2)&&e.offsetParent!==null&&!e.closest('.vzStarGrid'))o.push((e.id||(e.className+'')).slice(0,24))});return [document.documentElement.scrollWidth,o.slice(0,4)]},W).catch(()=>['?',[]]);
  log.push(`${dev} | ${n} | largeur ${ov[0]}/${W} | ${ov[1].join(',')}`);await p.screenshot({path:`shots/${tag}-${n}.png`})};
 try{await p.goto(BASE+'/');await p.waitForTimeout(3000);await shot('1-alerte');
 await p.click('#gtaTeaserSplash button:has-text("Entrer")',{timeout:5000}).catch(()=>{});await p.waitForTimeout(1500);await shot('2-video');
 await p.click('#evgTeaserVid button',{timeout:5000}).catch(()=>{});await shot('3-qg');
 for(const t of ['plan','challenges','places']){await p.evaluate(t=>{const b=document.querySelector('.mobile-tab-btn[data-tab='+t+']');b&&b.click()},t);await shot('4-'+t)}
 for(const [n,f] of [['soiree','evgSoiree'],['bleu','evgBleu'],['profil','evgProfile']]){await p.evaluate(f=>{try{window[f]()}catch(e){}},f);await shot('5-'+n);await p.evaluate(()=>document.querySelectorAll('#sr61,#bb71,#pf61').forEach(e=>e.remove()))}
 await p.evaluate(()=>{try{switchTab('challenges');document.querySelectorAll('#dzHub .dz-tile')[9].click()}catch(e){}});await shot('6-minijeu');
 await p.goto(BASE+'/fuga3d/');await p.waitForTimeout(6000);await shot('7-fuga3d');
 await p.goto(BASE+'/fuga3d/ville.html');await p.waitForTimeout(8000);await shot('8-vicezaragoza');
 }catch(e){log.push(dev+' ERREUR '+e.message.slice(0,150))}
 log.push(dev+' | erreurs JS : '+(errs.length?[...new Set(errs)].slice(0,5).join(' // '):'aucune'));await ctx.close()}
await b.close();fs.writeFileSync('shots/rapport.txt',log.join('\n'));console.log(log.join('\n'))})();
