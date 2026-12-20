
(()=>{
const $=n=>document.getElementById('c12'+n),dlg=$(''),cv=$('cv'),c=cv.getContext('2d'),go=$('go'),msg=$('msg'),pause=$('pause');
const faceFiles=['thomas11.png','clem12.webp','bride11.png'];
const faces=faceFiles.map(()=>{const im=new Image();im.onload=()=>{if(dlg.open&&!live)draw()};return im});
function loadFaces(){faces.forEach((im,i)=>{if(!im.hasAttribute('src'))im.src='assets/'+faceFiles[i]})}
const voice=new Audio();voice.preload='none';
let playerKey='';
function c12Best(){try{return Math.max(0,Number(localStorage.getItem('vz-c12-best:'+playerKey))||0)}catch{return 0}}
function c12Save(v){try{localStorage.setItem('vz-c12-best:'+playerKey,String(v))}catch{}}
let t=0,last=0,live=false,held=false,won=false,done=false,frame=0,jump=-5,points=0,beat=-1,muted=false,ctx,flash='',until=0;
try{muted=localStorage.getItem('vz-events')==='off'}catch{}
const times=[2.6,5.25,7.8,10.15,12.4,14.55,16.55,18.55],names=['PINTES','VALISE','KEBAB','PINTES','VALISE','KEBAB','PINTES','VALISE'];
let judged=0;
function rect(col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
function dot(col,x,y,r){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function txt(s,x,y,size,color='#fff'){c.textAlign='center';c.font='900 '+size+'px system-ui';c.fillStyle=color;c.fillText(s,x,y,395)}
function limb(col,w,x,y,a,b){c.beginPath();c.strokeStyle=col;c.lineCap='round';c.lineWidth=w;c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
function actor(id,x,y,scale,phase){
 c.save();c.translate(x,y);c.scale(scale,scale);
 const stride=id===2||done?0:Math.sin(phase),color=['#2d275d','#eb5136','#fff0e8'][id];
 for(let d of [-1,1]){
 let a=stride*d;limb('#18152f',10,0,-36,a*16,-20);limb('#18152f',9,a*16,-20,a*19-6,-6-Math.max(0,-a)*14);limb('#ffe1ac',6,a*19-6,-5-Math.max(0,-a)*14,a*19+3,-5-Math.max(0,-a)*14);
 limb(color,9,0,-54,-a*21,-38);limb('#ffc097',6,-a*21,-38,-a*21+8,-47)}
 rect(color,-13,-62,28,34);rect('#ffdb76',-13,-36,28,4);
 if(id===1){rect('#f4b52f',-34,-55,31,24);rect('#ffdd77',-32,-59,13,5);txt('EVG',-19,-39,10,'#491825');for(let i=0;i<2;i++){dot('#ffe970',18+i*9,-45,7);dot('#883332',18+i*9,-45,4)}}
 const im=faces[id];if(im.naturalWidth){if(id===1){c.save();c.beginPath();c.ellipse(0,-86,23,34,0,0,Math.PI*2);c.clip();c.drawImage(im,-43,-126,86,86);c.restore()}else c.drawImage(im,id?-36:-42,-126,id?72:84,76)}
 c.restore()
}
const height=()=>{let u=(t-jump)/.86;return u>0&&u<1?380*u*(1-u):0};
function draw(){
 c.setTransform(2,0,0,2,0,0);
 const sky=c.createLinearGradient(0,0,0,315);sky.addColorStop(0,'#1c194d');sky.addColorStop(.58,'#be3677');sky.addColorStop(1,'#ffb45c');rect(sky,0,0,420,460);
 dot('#ffdc82',309,131,52);
 for(let i=0;i<8;i++)rect('#e56872',255,131+i*7,110,1+i*.5);
 for(let i=0;i<14;i++){let x=i*38-(t*19)%38,h=60+45*Math.cos(i*3+Math.floor(t*19/38)*3);rect('#492050',x,269-h,40,h);for(let j=0;j<3;j++)rect('#ff9980',x+6,278-h+15*j,13,5)}
 for(let i=0;i<6;i++){let x=i*114-(t*83)%114,y=207+15*((i+Math.floor(t*83/114))%3);rect('#241735',x,y,111,135);rect('#ff598d',x,y,110,4);txt(['TAPAS','EL TUBO','DISCO'][(i+Math.floor(t*83/114))%3],x+54,y+24,15,'#68ffde');for(let j=0;j<3;j++)rect('#a4416a',x+8+j*34,y+33,22,44)}
 rect('#3f2548',0,320,420,140);rect('#ffa478',0,322,420,4);rect('#15152c',0,366,420,94);
 for(let i=0;i<8;i++)rect('#ffd676',i*80-t*161%80,413,39,4);
 const x=done?(won?158:295):275-points*19;
 actor(2,375,318,.72,0);txt('AMBRE',375,222,11,'#ffdd79');
 actor(1,x,340,.94,t*15);txt('CLÉMENT',x,211,12);
 const y=height();dot('#ffdd6a',85,373,4);actor(0,85,386-y,1,t*16+1);
 if(!done)times.forEach((at,i)=>{const a=85+(at-t)*161;if(a< -30||a>450)return;rect('#ff4762',a-21,380,42,6);txt(['🍺','🧳','🥙'][i%3],a,375,33);if(a>155)txt(names[i],a,401,11,'#ffafad')});
 rect('#140f29ef',0,0,420,61);txt('ESQUIVES  '+points+' / 6',86,28,15,'#6bf6e5');txt(Math.ceil(20-t)+' S',365,28,17,'#ffe58d');rect('#49324f',16,41,388,6);rect('#ff537f',16,41,388*t/20,6);
 const cue=times[judged]-t;
 txt(done?(won?'DOSSIERS INTERCEPTÉS':'AMBRE A TOUT VU'):held?'PAUSE':!live?'« JE VAIS TE FAIRE COURIR ! »':cue>0&&cue<.72&&!y?'↑ SAUTE !':t<until?flash:t<3?'RATTRAPE CLÉMENT !':'',210,94,20,'#fff6d8');
 txt(done?(won?'Les alliances sont sauvées.':'Clément a envoyé le dossier « EVG_FINAL_V3 ».'):'THOMAS   →   CLÉMENT   →   AMBRE',210,446,13)
}
function silence(){voice.pause();voice.currentTime=0}
function play(){if(!muted){if(!voice.hasAttribute('src'))voice.src=samples.courir;voice.currentTime=t;voice.play().catch(()=>{})}}
function music(){
 let n=Math.floor(t*4);if(n===beat)return;beat=n;
 if(muted)return;
 if(!ctx)return;
 const o=ctx.createOscillator(),v=ctx.createGain(),now=ctx.currentTime;
 o.type=n%2?'triangle':'sine';o.frequency.value=[98,294,147,392,110,330,147,247][n%8];v.gain.setValueAtTime(n%2?.045:.12,now);v.gain.exponentialRampToValueAtTime(.0001,now+.19);o.connect(v).connect(ctx.destination);o.start();o.stop(now+.2)
}
function loop(now){
 if(!live)return;t=Math.min(20,t+Math.min(.08,(now-last)/1000));last=now;music();
 if(t>=times[judged]){const ok=height()>38;if(ok)points++;flash=ok?['+1 • LE VOCAL','+1 • LA PHOTO','+1 • LE TICKET'][judged%3]:'AÏE ! CLÉMENT RIGOLE';until=t+.96;judged++}
 if(t>=20){won=points>=6;done=true;live=false;silence();pause.hidden=true;go.textContent='Rejouer';const old=c12Best();if(points>old)c12Save(points);$('record').textContent='Score : '+points+'/8 · '+(points>old?'Nouveau record sur cet appareil : ':'Record sur cet appareil : ')+Math.max(old,points)+'/8';$('result').hidden=false;msg.textContent=won?'Thomas récupère les alliances et les dossiers. Clément : « Tu connais la sauvegarde automatique ? »':'Ambre : « Pourquoi il y a 47 vidéos de toi qui parles à un kebab ? »'}
 draw();if(live)frame=requestAnimationFrame(loop)
}
function stop(){if(!live)return;cancelAnimationFrame(frame);live=false;held=true;silence();go.textContent='Reprendre';pause.hidden=true;draw()}
function action(){
 if(live){if(t-jump>=.86)jump=t;return}
 if(!held){$('result').hidden=true;t=points=judged=until=0;jump=-5;beat=-1;won=done=false;stopAllBoardSounds();play()}
 if(held)play();
 try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume()}catch{}
 live=true;held=false;pause.hidden=false;go.textContent='↑ Sauter';msg.textContent='Touche l’écran quand « Saute » apparaît. Réussis 6 des 8 sauts pour reprendre les alliances et les dossiers.';last=performance.now();frame=requestAnimationFrame(loop)
}
$('open').onclick=()=>{loadFaces();playerKey=currentUser||'invité';$('result').hidden=true;done=held=won=false;t=points=judged=0;jump=-5;go.textContent='Poursuivre Clément';msg.textContent='Clément a piqué les alliances et file montrer les dossiers de l’EVG à Ambre. Tu joues Thomas. Réussis 6 sauts sur 8 !';panel('c12');draw()};
$('close').onclick=()=>dlg.close();dlg.addEventListener('close',stop);pause.onclick=stop;go.onclick=action;cv.onpointerdown=e=>{e.preventDefault();action()};
function label(){$('sound').textContent=muted?'Son OFF':'Son ON'}label();
$('sound').onclick=()=>{muted=!muted;label();if(muted)silence();else if(live)play()};
dlg.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();if(!e.repeat)action()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
})();
