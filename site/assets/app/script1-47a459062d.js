
        // ==========================================
        // 1. MINI-JEU THOMAS ESQUIVE (SATIRIQUE & VARIÉ)
        // ==========================================
        // La Fuga — piste en perspective, distances en mètres, temps en secondes.
        const fuga=(()=>{
            const el=id=>document.getElementById('f-'+id), clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
            const {sin,cos,PI}=Math, rand=n=>{const x=sin(n*78.233+4.12)*43758.54;return x-Math.floor(x)};
            let g,cv,c,W,H,Y,P,R,bend,frame,last,swipe=null;
            const sectors=['EL TUBO','PUENTE DE PIEDRA','EL PILAR'];
            const records=new Map(),saving=new Set(),key='vz_fuga2_';
            function best(n){const v=tree.arcade?.fuga2?.[n];return Number.isSafeInteger(v)&&v>0?v:0}
            function local(n){let v=0;try{v=Number(localStorage.getItem(key+n))||0}catch{}return Math.max(records.get(n)||0,Number.isSafeInteger(v)?v:0)}
            async function send(n){
                const pts=local(n);
                if(!connected||!loaded||pts<=best(n)||saving.has(n)||autoDenied.has('fuga2'))return;
                saving.add(n);
                const ok=await writeShared(ref=>ref.child('arcade/fuga2/'+n).transaction(old=>Math.max(pts,Number(old)||0)),'fuga2');
                saving.delete(n);board();
                if(ok&&local(n)>pts)send(n);
            }
            function board(){
                if(!el('ranks'))return;
                const n=g?.active?g.name:currentUser,top=Math.max(local(n),best(n));
                el('driver').textContent=n+' • Record '+top+' pts'+(local(n)>best(n)?' • En attente de synchro':'');
                const list=PARTICIPANTS.filter(best).sort((a,b)=>best(b)-best(a));
                el('ranks').innerHTML=list.map(p=>{
                    const i=list.findIndex(k=>best(k)===best(p));
                    return '<div class="pilotRow '+(p===n?'mine':'')+'"><b>'+(['🥇','🥈','🥉'][i]||i+1)+'</b><span>'+esc(p)+'</span><strong>'+best(p)+' pts</strong></div>';
                }).join('')||'<p class="text-xs text-slate-400">Premier départ, première place à prendre.</p>';
            }
            function groupTarget(){return Math.max(0,...PARTICIPANTS.map(best))}
            function sync(){board();if(connected&&loaded)PARTICIPANTS.forEach(send)}
            function resize(){
                if(!cv||!cv.clientWidth||!cv.clientHeight)return;
                const d=Math.min(2,window.devicePixelRatio||1,Math.sqrt(1500000/(cv.clientWidth*cv.clientHeight)));
                const ww=Math.round(cv.clientWidth*d),hh=Math.round(cv.clientHeight*d);if(W&&cv.width===ww&&cv.height===hh)return;cv.width=ww;cv.height=hh;
                W=Math.max(420,cv.width/cv.height*380);H=W*cv.height/cv.width;
                c.setTransform(cv.width/W,0,0,cv.width/W,0,0);
                Y=H*.345;P=H*.79;R=Math.min(W*.53,H*.55);
            }
            function poly(color,...xy){
                c.fillStyle=color;c.beginPath();c.moveTo(xy[0],xy[1]);
                for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);
                c.closePath();c.fill();
            }
            function box(col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
            function oval(col,x,y,w,h){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fill()}
            function grad(y,h,...colors){
                const gr=c.createLinearGradient(0,y,0,y+h);
                colors.forEach((v,i)=>gr.addColorStop(i/(colors.length-1),v));return gr;
            }
            function text(s,x,y,size,color){
                c.textAlign='center';c.font='900 '+size+'px Arial,sans-serif';c.fillStyle=color;c.fillText(s,x,y)
            }
            function projection(z){
                const k=14/(14+z);
                return {k,y:Y+(P-Y)*k,x:W/2-R*g.camera*.32*k+R*bend*(1-k)**2,r:R*k};
            }
            function sky(){
                const t=g.t,night=clamp((t-20)/45,0,1);
                box(grad(0,Y,'#301557','#b8388f','#ff8860','#ffcb72'),0,0,W,Y+2);
                c.globalAlpha=night;box(grad(0,Y,'#060c27','#21205d','#663394','#ea4380'),0,0,W,Y+2);
                c.globalAlpha=1;
                for(let i=0;i<56;i++)box('#ffffff99',rand(i)*W,rand(96+i)*Y*.72,1.4,1.4);
                for(let i=0;i<5;i++){
                    const dx=W*(.1+.2*i)+sin(g.t*.5+i)*W*.13;
                    poly('#ffe1af13',dx,Y,dx-W*.18,0,dx-W*.11,0)
                }
                const sx=W*.69-bend*44,sy=Y*(.63+night*.63),sr=Math.min(W*.155,Y*.38);
                if(night>.44){
                    c.globalAlpha=(night-.44)/.56;oval('#fff2d6',W*.74,Y*.39,18,18);c.globalAlpha=1;
                }
                c.save();c.beginPath();c.rect(0,0,W,Y);c.clip();
                c.shadowColor='#ff9040';c.shadowBlur=28;oval(grad(sy-sr,2*sr,'#fff9a7','#ffbe55','#ff4c74'),sx,sy,sr,sr);c.shadowBlur=0;
                c.clip();for(let i=0;i<9;i++)box('#fb688c',sx-sr,sy+sr*(i*.105-.09),sr*2,1+i*.48);c.restore();
                for(let l=0;l<2;l++)for(let i=-2;i<W/21+4;i++){
                    const x=i*21-25*bend,h=Y*(.05+rand(i+l*89)*.22)*(l?.65:1),col=l?'#211437':'#65235e';
                    box(col,x,Y-h,22,h+1);box(col,x+5,Y-h-5,10,6);
                    for(let j=0;j<h-9;j+=9)if(rand(i*3+j)>.26)box(l?'#ffbf6b':'#ff8683',x+3,Y-h+5+j,6,2);
                }
                c.save();c.translate(W*.3-bend*32,Y);const sc=Math.min(1,Y/176);c.scale(sc,sc);
                const ink='#241736';
                box(ink,-57,-34,114,35);oval(ink,0,-34,24,28);
                for(const d of [-1,1]){
                    oval(ink,d*32,-34,12,16);box(ink,d*46-6,-65,12,48);
                    poly(ink,d*46-9,-64,d*46,-97,d*46+9,-64);box('#ffb476',d*46-2,-59,4,10);
                }
                for(let x=-38;x<=38;x+=9)box('#ff9872',x,-25,3,7);
                c.restore();
            }
            function road(){
                box(grad(Y,H-Y,'#853465','#220f3a','#090e27'),0,Y,W,H-Y);
                const wet=g.t>56,steps=clamp(Math.round(H/14),32,60);
                for(let i=0;i<Math.ceil((H-Y)*steps/(P-Y));i++){
                    const k=i/steps,kk=(i+1)/steps;
                    const x=W/2-R*g.camera*.32*k+R*bend*(1-k)**2,y=Y+(P-Y)*k,r=R*k;
                    const X=W/2-R*g.camera*.32*kk+R*bend*(1-kk)**2,y2=Y+(P-Y)*kk+1,r2=R*kk;
                    const m=Math.floor((g.m+14/(k+.008))/3);
                    const strip=(a,b,color)=>poly(color,x+r*a,y,x+r*b,y,X+r2*b,y2,X+r2*a,y2);
                    strip(-1,1,m%2?'#292339':'#2e263e');
                    for(const d of [-1,1]){
                        strip(d*.97,d*1.04,m%2?'#ff3a84':'#ffcf91');
                        strip(d*1.04,d*1.14,'#110f28');
                        strip(d*1.12,d*1.14,wet?'#56eafa':'#e259bd');
                        if(m%3!==0)strip(d*.325,d*.345,'#f9deb7');
                        if(wet)strip(d*.7,d*(.79+(.5+.5*sin(i*.36+g.m*.13))*.14),'#a964c72c');
                    }
                }
                for(const o of g.objects){
                    if(o.z<0||o.z>44||o.type==='orb'||o.type==='cop')continue;
                    const marker=projection(o.z);
                    const mx=marker.x+marker.r*o.x, my=marker.y-84*marker.k*R/220-8;
                    poly('#ff4269',mx-6,my-5,mx+6,my-5,mx,my+2);
                }
                if(g.warning!==null||g.lock!==null){
                    const lane=g.lock??g.warning,b=projection(0),a=projection(12);
                    poly(g.lock!==null?'#ff204e66':'#43ffbe55',a.x+a.r*(lane-.27),a.y,a.x+a.r*(lane+.27),a.y,b.x+b.r*(lane+.27),b.y,b.x+b.r*(lane-.27),b.y);
                }
                for(let i=12;i>=0;i--){
                    const n=Math.floor(g.m/13)+i,z=n*13-g.m;if(z< -5)continue;
                    const p=projection(z);
                    for(const d of [-1,1]){
                        c.save();c.translate(p.x+d*p.r*1.18,p.y);c.scale(d*p.k*R/220,p.k*R/220);
                        if(g.t>=30&&g.t<60){
                            box('#302245',-6,-168,12,168);box('#aa8cc1',-6,-168,3,168);
                            poly('#624270',-6,-160,-64,-136,-64,-131,-6,-147);
                            box('#7affff',-66,-137,25,5);
                        }else if(n%2){
                            poly('#110d2a',-7,1,7,1,24,-155,18,-155);
                            for(let a=-3;a<=3;a++){
                                c.save();c.translate(20,-149);c.rotate(a*.55);
                                poly('#110d2a',0,0,-18,-37,-11,-64,6,-82,-3,-50,0,-55,-2,-29,4,-35);c.restore();
                            }
                        }else{
                            const h=130+rand(n)*110;
                            box('#160f30',0,-h,90,h);box('#4c1c56',0,-h,10,h);box('#ff3d97',0,-h,90,4);
                            for(let j=18;j<h-20;j+=23)box('#ffaf85',17,-h+j,36,6);
                            box('#150c20',-14,-98,88,26);box('#2afae5',-14,-98,88,2);
                            c.scale(d,1);text(n%4?'TAPAS':'FUGA',30*d,-79,15,'#ff77cb');
                        }
                        c.restore();
                    }
                }
            }
            const jokes={
                beer:'La pinte était prioritaire',ring:'Le prix de la bague vient de doubler',
                dress:'Le voile dans le pare-brise',bottle:'La bouteille a fait un tonneau',
                pills:'La migraine gagne par K.-O.',striker:'Petit pont du n° 10 !',
                cake:'Pièce montée, pare-chocs démonté',duck:'Refus de priorité au canard',
                slipper:'La claquette de la belle-mère',ball:'Pleine lucarne, plein capot',
                kebab:'Double sauce sur le pare-brise'
            };
            function prop(o,x,y,k){
                const {type}=o, s=k*R/220, ink='#1a1031',cream='#fffada',gold='#ffbb26',pink='#ff4380';
                c.save();c.translate(x,y);c.scale(s,s);
                oval('#11091bc9',0,0,45,9);oval('#ff3d6280',0,-2,40,5);
                c.translate(0,-38+2*sin(5*g.t+o.at));c.rotate(.085*sin(g.t*4+o.at));
                const ball=(x,y,r)=>{
                    oval(ink,x,y,r+2,r+2);oval('white',x,y,r,r);
                    for(let i=0;i<5;i++){const a=i*PI*.4;oval(ink,x+r*.82*sin(a),y+r*.82*cos(a),r*.19,r*.17)}
                    oval(ink,x,y,r*.36,r*.36);
                };
                if(type==='beer'){
                    oval(cream,22,2,18,22);oval(ink,22,2,11,15);
                    box(cream,-29,-25,54,60);box(gold,-25,-19,46,48);box('#ff8918',10,-18,11,47);
                    for(let i=-19;i<=7;i+=13)box('#fff394',i,-10,5,34);
                    for(const [a,b,r] of [[-21,-22,13],[-9,-30,14],[7,-29,12],[18,-22,11],[-18,-9,6]])oval('#fff',a,b,r,r);
                }else if(type==='ring'){
                    oval('#a84d15',0,8,33,32);oval(gold,0,6,32,31);oval(ink,0,7,23,23);
                    oval('#311e46',1,10,20,19);
                    poly('#bafcff',-22,-30,-12,-42,12,-42,22,-30,0,-12);
                    poly('#45b5ff',-22,-30,22,-30,0,-12);poly('white',-10,-30,9,-30,0,-12);
                    poly('white',25,-51,28,-42,37,-39,28,-36,25,-26,22,-36,13,-39,22,-42);
                }else if(type==='dress'){
                    poly('#e5d7ff',-16,-36,-8,-16,8,-16,16,-36,34,19,-34,19);
                    for(const d of [-1,1]){box('white',d*14-2,-44,5,18);oval('white',d*9,-26,11,10)}
                    poly('#fff',-19,-26,19,-26,11,-8,40,31,20,36,0,33,-20,36,-40,31,-11,-8);
                    for(const d of [-1,1])poly('#ccc3fc',d*9,-5,d*25,33,d*11,34);
                    box(pink,-14,-11,28,6);oval('#ff90b7',0,-8,6,6);
                }else if(type==='bottle'){
                    c.rotate(.28);box('#0fb289',-9,-42,18,27);box(gold,-11,-46,22,10);
                    poly('#1cc58d',-9,-20,9,-20,21,-8,21,34,-21,34,-21,-8);
                    box('#087057',9,-10,12,44);box(cream,-21,-5,42,29);box('#ffca49',-21,21,42,4);text('EVG',0,13,16,ink);
                }else if(type==='pills'){
                    c.rotate(-.16);box(ink,-44,-26,88,54);box('#ffdb2e',-41,-23,82,47);box('white',-41,7,82,17);
                    box('#e23542',-41,3,82,5);text('DOLIPRANE',0,-1,13,ink);
                    for(const x of [19,34]){oval('#bdacda',x,25,11,11);oval('white',x,22,11,11);box('#d8def9',x-8,21,16,2)}
                }else if(type==='striker'){
                    // Maillot de foot générique et ballon.
                    poly('#316fff',-14,-32,14,-32,41,-16,32,1,22,-5,22,30,-22,30,-22,-5,-32,1,-41,-16);
                    poly('white',-14,-32,14,-32,0,-19);box('#ff4168',-22,22,44,7);text('10',0,15,34,'white');ball(29,20,16);
                }else if(type==='ball'){
                    c.translate(0,-Math.abs(sin(g.t*6))*15);c.rotate(g.t*3);ball(0,0,32);
                }else if(type==='cake'){
                    for(let i=0;i<3;i++){const w=38-i*9,y=12-i*21;box(cream,-w,y,w*2,22);box(pink,-w,y,w*2,7);oval('#ff98bc',0,y,w,5)}
                    oval(pink,-5,-40,7,7);oval(pink,5,-40,7,7);poly(pink,-12,-39,12,-39,0,-26);
                }else if(type==='duck'){
                    oval(gold,1,10,38,23);oval('#ffeb35',-10,-15,22,22);oval('#ff8316',-29,-11,14,7);
                    oval(ink,-14,-19,4,5);oval('#ffda28',11,10,18,10);box(ink,-31,-24,42,4);box(ink,-21,-24,17,10);
                }else if(type==='slipper'){
                    c.rotate(.6);oval(ink,0,0,24,44);oval('#13e2d5',0,0,21,42);
                    poly(pink,-21,8,-19,-7,0,-27,20,-7,21,8,0,-13);oval('white',0,-22,5,5);
                }else{
                    poly('#ffc269',-35,-21,35,-21,13,37,-13,37);
                    for(let i=-2;i<=2;i++){oval('#69e372',i*12,-22,12,10);oval('#ed4938',i*12,-26+6*cos(i*4),8,8)}
                    poly(cream,-26,-5,26,1,13,37,-13,37);text('XL',0,20,16,ink);
                }
                c.restore();
            }
            function car(x,y,k,color,police=false,hero=false){
                c.save();c.translate(x,y);const scale=k*R/220;c.scale(scale,scale);
                if(hero)c.rotate(clamp(g.v*.024,-.115,.115));
                oval('#070519c9',0,0,55,9);
                const light=police?(g.t*6%1<.5?'#ff255c':'#19c7ff'):hero?'#ff3398':'#ff773a';
                for(const d of [-1,1]) {
                    box(grad(0,72,light+'99',light+'00'),d*31-12,0,24,72);
                    box(grad(0,40,light+'bb',light+'00'),d*31-3,0,6,40);
                }
                for(const d of [-1,1]){
                    box('#09091a',d*39-9,-21,18,24);
                    if(hero&&g.boost>0)poly('#62ffff',d*26-6,-4,d*26+6,-4,d*26,36+sin(g.t*49)*12);
                }
                poly(color,-53,-26,-42,-37,-31,-55,31,-55,42,-37,53,-26,49,-6,-49,-6);
                poly('#140d29',-36,-36,-27,-52,27,-52,36,-36);
                poly('#7566a7',-31,-39,-25,-50,24,-50,14,-45);
                poly('#ffffff66',-48,-28,-37,-35,37,-35,48,-28);
                box('#120e22',-49,-25,98,17);box('#05081a',-40,-8,80,7);
                c.shadowColor=light;c.shadowBlur=9;
                for(const d of [-1,1]){box('#ff274b',d*30-15,-22,30,7);box('#ffbd91',d*30-14,-21,28,2)}
                c.shadowBlur=0;box('#fff1bd',-12,-19,24,10);text(hero?'EVG 27':police?'091':'ZGZ',0,-11,6,'#231438');
                if(police){
                    box('#101123',-20,-61,40,7);
                    for(const d of [-1,1]){c.shadowColor=d<0?'#006aff':'#ff174c';c.shadowBlur=15;box((g.t*6%1<.5)===(d>0)?'#ffffff':c.shadowColor,d*10-9,-62,18,6)}
                }
                if(hero){
                    for(let y=-48;y<-36;y+=4)box('#29213a',-26,y,52,1);
                    for(const d of [-1,1]){
                        box('#fe387b',d*45-5,-40,10,4);
                        box('#190c23',d*37-2,-34,4,7);
                        box('#ff8aa3',d*32-13,-15,26,1);
                        oval('#8c8499',d*26,-5,6,3);oval('#180e22',d*26,-5,4,2);
                    }
                    box('#140b22',-51,-35,102,5);box('#ff9ac5',-50,-36,100,2);box('#32eaea',-35,-5,70,2)}
                c.restore();
            }
            function rotor(){
                if(!g.heli)return;
                const x=W*(.52+.22*sin(g.t*1.6)),y=Y*.58;
                const p=projection(0),q=p.x+p.r*g.beam;
                poly('#fff79838',x,y,q-55,P,q+55,P);oval('#fff79952',q,P,55,18);
                c.save();c.translate(x,y);c.rotate(.12*sin(g.t*3));
                box('#0e0a20',-1,-15,3,14);box('#211636',-42,-15,84,2);
                poly('#110b22',-12,-2,-42,-10,-42,-17,-48,-17,-44,-4,-11,5);
                oval('#110b22',0,0,20,10);oval('#5cc9d9',8,-2,7,5);oval('#fff8bb',1,9,4,3);
                box('#130e21',-13,12,30,2);c.restore();
            }
            function draw(){
                if(!cv||!W)return;
                if(g.phase){window.FUGA3D&&FUGA3D.hide();c.save();if(g.phase==='altar')finale();else{plaza();if(g.phase==='choice')crossroads();objective();eventUI()}c.restore();return}
                bend=.52*sin(g.m*.013)+.27*sin(g.m*.029);const gl3=!!(window.FUGA3D&&FUGA3D.render(g,bend));
                c.save();
                if(g.shake>0&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)c.translate(4*sin(g.t*125),3*cos(g.t*145));
                if(gl3)c.clearRect(0,0,W,H);else{sky();road();rotor();}
                const light=projection(0);
                if(g.t>30){
                    c.save();c.globalAlpha=gl3?0:.32*clamp((g.t-30)/22,0,1);
                    for(const d of [-1,1]){
                        const a=light.x+R*g.x+d*R*.13;
                        poly(grad(Y,P-Y,'#69feff00','#fff5a9aa'),a-12,P-22,a+12,P-22,a+d*R*.22+45,Y+20,a+d*R*.22-45,Y+20)
                    }c.restore()
                }
                box('#120e28',0,H-5,W,5);box('#6bf9e6',0,H-5,W*g.t/90,5);
                const p=projection(0),x=p.x+p.r*g.x;
                if(g.boost>0)for(let i=0;i<24;i++){
                    const f=(i/24+g.t*1.8)%1,d=i%2?1:-1;
                    poly('#64fcff88',W/2+d*W*.55*f,Y+(H-Y)*f,W/2+d*W*.55*f+2,Y+(H-Y)*f,W/2+d*W*.55*(f+.18),Y+(H-Y)*(f+.18));
                }
                let heroDrawn=gl3;
                function player(){
                    if(g.safe>0)c.globalAlpha=.6+.35*sin(g.t*28);
                    const drift=clamp(g.v,-3,3);
                    for(const d of [-1,1]){
                        const xx=x+d*R*.18;
                        if(Math.abs(drift)>.45)stroke('#100c2199',6,xx,P,xx-drift*17,P+50,xx-drift*24,P+83);
                        if(g.boost>0)for(let i=0;i<8;i++){
                            const p=(g.t*2.7+i/8)%1;
                            oval(i%2?'#87fffba0':'#22cfff66',x+d*R*.12-drift*p*20,P+8+p*96,6*(1-p),13*(1-p))
                        }
                    }
                    car(x,P,1,'#fb3387',false,true);
                    const sc=R/220;
                    c.save();c.translate(x,P);c.rotate(clamp(g.v*.024,-.115,.115));c.scale(sc,sc);
                    box('#fff3bf',-15,-19,30,10);text('TOM 66',0,-11,7,'#371637');c.restore();c.globalAlpha=1;heroDrawn=true;
                }
                for(const o of gl3?[]:g.objects.slice().sort((a,b)=>b.z-a.z)){
                    if(o.z<0&&!heroDrawn)player();
                    const r=projection(o.z),xx=r.x+o.x*r.r;
                    if(o.type==='cop'&&g.t>=30){
                        const sc=r.k*R/220;c.save();c.translate(xx,r.y);c.scale(sc,sc);
                        box('#7a1238',-67,-8,134,13);
                        for(let i=-5;i<=5;i++)poly('#ffe5cd',i*12-6,-8,i*12,-34,i*12+6,-8);
                        labelBox('HERSE',0,-53,82,'#e42056','#fff',15);c.restore();
                    }else if(o.type==='orb'){
                        const size=21*r.k;
                        oval('#43ffee',xx,r.y-size,size,size);oval('#082642',xx,r.y-size,size*.89,size*.89);
                        c.save();c.translate(xx,r.y-size);c.scale(size/18,size/18);poly('#71fff6',3,-14,-9,2,-1,2,-4,14,9,-3,1,-3);c.restore();
                    }else if(jokes[o.type])prop(o,xx,r.y,r.k);else car(xx,r.y,r.k,o.color,o.type==='cop');
                }
                if(!heroDrawn)player();
                if(g.chase){
                    const b=projection(-3);
                    if(!gl3)car(b.x+b.r*g.tail,H-(H-P)*.08,1.12,'#dadff9',true);
                }
                for(const s of g.sparks)box('#ffed96',s.x,s.y,3,5);
                if(g.t>=56&&!gl3)for(let i=0;i<70;i++){
                    const xx=rand(i)*W,yy=(rand(i+567)*H+g.t*780)%H;
                    poly('#c4ddff61',xx,yy,xx+1,yy,xx-3,yy+13);
                }
                c.restore();
                if(portrait.naturalWidth){
                    const yy=H*.37;
                    oval('#211335',45,yy,33,33);oval('#ffcb75',45,yy,31,31);face(45,yy,22);
                    labelBox(g.boost>0?'NITRO !':g.chase?'GAZ !':'TOM 66',45,yy+40,80,'#180f2b','#73ffec',12)
                }
                c.save();c.translate(45,H*.58);oval('#0b0c23df',0,0,34,34);
                box('#ffffff33',-17,-27,34,54);box('#61efee',g.x*19-3,12,6,8);
                for(const o of g.objects)if(o.z>=0&&o.z<75)box(o.type==='cop'?'#ff3e77':o.type==='orb'?'#55ffe3':'#ffce87',o.x*19-2,12-o.z*.52,5,5);
                if(g.chase)box('#ff3873',g.tail*19-3,23,6,5);
                c.restore();
                if(g.shake>0)box('#ff224535',0,0,W,H);objective();
            }
            function say(msg,seconds=1.1){g.msg=msg;g.until=g.t+seconds}
            function hud(){
                const star=Math.min(6,1+Math.floor(g.t/15)),left=Math.max(0,Math.ceil(90-g.t));
                const sector=Math.min(2,Math.floor(g.t/30));
                const set=(id,v)=>{if(el(id).textContent!==v)el(id).textContent=v};
                const id=chapter();
                set('sector',String(id+1).padStart(2,'0')+' · '+chapters[id][0]);
                if(g.phase){
                    const left=Math.ceil(RUN-g.run),run=g.phase==='foot',brakeNow=g.phase==='exit',pick=g.phase==='choice';
                    set('time',run?'0:'+String(left).padStart(2,'0'):pick?Math.ceil(finalTime-g.ft)+' s':brakeNow?'FREIN':'FIN');
                    set('stars',(g.keyFound?'🔑 ':'')+'💍 '+g.rings+(g.rings<2?'/2':' ✓'));
                    set('life','♥ '.repeat(g.hp)+'♡ '.repeat(3-g.hp));set('chain',run&&g.run<28?'★ '+g.styleCount+'/3':'×'+g.combo);
                    set('score',Math.floor(g.score)+' PTS');set('speed',Math.round(g.speed*3.6)+' km/h');
                    el('nitro').disabled=g.paused||!g.active||(run?g.air>0:brakeNow?g.braked||g.ft>3.1:pick?g.choice===1&&!canEscape():true);
                    set('nitro',run?(g.event?(g.event.type==='call'?'VALIDER':'OUVRE !'):g.air?'EN VOL':'↑ SAUTER'):pick?['KEBAB','DIRE OUI',canEscape()?'FUIR':'VERROUILLÉ'][g.choice+1]:brakeNow?(g.braked||g.ft>3.1?'À PIED':'FREINER'):'FIN');
                    const nf=run&&g.fk&&g.fk.find(f=>!f.done&&f.at-g.run<3.6&&f.at-g.run>0);
                    const prompt=brakeNow?'SAUVE LA CLÉ DES TÉMOINS':pick?'← CHOISIS ET CONFIRME →':!run?'':g.event?'':g.t<g.until?g.msg:nf?'FOURCHE ! ◀ '+FORKS[nf.i].L.short+' · '+FORKS[nf.i].R.short+' ▶':
                    id===3?'SAUTE LES PINTES • ÉVITE LES BARS':id===4?'ÉVITE LES MARQUES ROSES':g.rings>=2?'CAP SUR LE PILAR !':'RAMASSE DEUX ALLIANCES';
                    set('call',!g.active||g.paused?'':prompt);
                    return
                }
                set('stars','★'.repeat(star)+'☆'.repeat(6-star));
                set('time',Math.floor(left/60)+':'+String(left%60).padStart(2,'0'));
                set('life','♥ '.repeat(g.hp)+'♡ '.repeat(3-g.hp));set('chain','×'+(g.combo*(g.boost>0?2:1)));
                set('score',Math.floor(g.score)+' PTS');set('speed',Math.round(g.speed*3.6)+' km/h');
                el('nitro').disabled=!g.active||g.paused||g.charge<3||g.boost>0;
                set('nitro',g.boost>0?'NITRO • '+Math.ceil(g.boost)+' s':'⚡ NITRO '+String(g.charge).replace('.',',')+'/3');
                set('call',!g.active||g.paused?'':g.lock!==null?'CHANGE DE VOIE !':g.warning!==null?'BARRAGE • '+(g.warning===0?'CENTRE':g.warning<0?'GAUCHE':'DROITE'):g.slow?'HÉLICO • SORS DU FAISCEAU':g.t<g.until?g.msg:'');
            }
            function spark(){
                const x=projection(0).x+R*g.x;
                for(let i=0;i<22;i++)g.sparks.push({x,y:P-15,dx:Math.cos(i)*154,dy:-Math.random()*180,life:.42});
            }
            function hit(type){
                if(g.safe>0||g.boost>0||!g.hp)return;
                g.hp--;g.safe=1.35;g.combo=1;g.shake=.23;g.speed*=.42;g.hits++;
                spark();say(jokes[type]||'CHOC • '+g.hp+' / 3',1.25);if(g.hp>0)radio.cue(jokes[type]?type:'crash');
            }
            function add(x,z,type,n=0){
                g.objects.push({x,z,type,color:type==='cop'?'#f1f1ff':['#ffac32','#14cbcb','#bc75ff','#fc5335'][n%4]});
            }
            function charge(points){
                g.score+=points*g.combo*(g.boost>0?2:1);g.combo=Math.min(5,g.combo+1);
                if(!g.boost)g.charge=Math.min(3,g.charge+(points===50?.5:1));
                if(g.safe<=0&&g.until<g.t+.4)say(g.charge===3?'NITRO PRÊT':points===50?'AU MILLIMÈTRE !':'CHARGE +1',.8);
            }
            // Chaque vague a une date de passage déterminée. Le nitro ne peut pas superposer deux barrages.
            function course(){
                const waves=[], props=['beer','ring','dress','bottle','pills','striker','cake','duck','ball','slipper','kebab'];
                let seq=0,previous=1;
                for(let l=0;l<6;l++){
                    const count=5+l,base=l*15;
                    for(let j=0;j<count;j++){
                        const at=base+1.9+j*7.0/(count-1),lane=(previous+1+Math.floor(rand(seq+12)*2))%3;
                        previous=lane;
                        const pair=l>=2&&j%Math.max(2,6-l)===1;
                        const first=seq%7===6?'auto':props[seq%props.length];
                        const row=[[lane,first]];
                        if(pair)row.push([(lane+1)%3,props[(seq+3)%props.length]]);
                        else if(j===0||j===Math.floor(count/2))row.push([(lane+2)%3,'orb']);
                        waves.push({at,row,lead:2.05-l*.15});seq++;
                    }
                    const gap=[2,0,1,2,1,0][l];
                    waves.push({at:base+13.8,gap,row:[0,1,2].filter(i=>i!==gap).map(i=>[i,'cop']),lead:2.32-l*.16});
                }
                return waves;
            }
            function traffic(t,dtStep){
                const phase=t%15,level=Math.min(5,Math.floor(t/15));
                if(level!==g.level){
                    g.level=level;say(['DIRECTION LE PILAR','LES ALLIANCES','MARIAGE EXPRESS','LA MI-TEMPS','LE LENDEMAIN','DERNIÈRE LIGNE DROITE'][level],1.2);
                }
                if(phase>=9.3&&phase<11.15){
                    if(!g.chase){radio.cue('police');g.chase=true;g.tail=g.x;say('POLICÍA • À TES TROUSSES',.7)}
                    if(phase<10+level*.075)g.tail+=(g.x-g.tail)*dtStep*5;
                    else if(g.lock===null)g.lock=g.tail=.66*Math.round(g.x/.66);
                }else if(g.chase){
                    if(Math.abs(g.tail-g.x)<.44)hit();else{g.score+=150;say('PATROUILLE SEMÉE +150',.7)}
                    g.lock=null;g.chase=false;
                }
                while(g.waves.length&&t>=g.waves[0].at-g.waves[0].lead){
                    const wave=g.waves.shift();
                    if(wave.gap!==undefined)g.warning=(wave.gap-1)*.66;
                    for(const [lane,type] of wave.row){
                        const x=(lane-1)*.66;
                        g.objects.push({type,x,base:x,z:70,at:wave.at,lead:wave.lead,level,
                            color:type==='cop'?'#f1f1ff':'#16cfc4'});
                    }
                }
                if(phase>14.1||phase<1)g.warning=null;
                g.objects=g.objects.filter(o=>{
                    const remain=o.at-t;
                    o.z=remain*64/o.lead;
                    if(o.level>=3&&o.type!=='cop'&&o.type!=='orb'&&o.type!=='auto'&&remain>.42)
                        o.x=o.base+.14*sin((remain-.42)*6);
                    else o.x=o.base;
                    const gap=Math.abs(g.x-o.x), car=o.type==='cop'||o.type==='auto';
                    if(Math.abs(o.z)<(car?2.45:1.75)&&gap<(o.type==='orb'?.32:car?.43:.37)){
                        if(o.type==='orb'){charge(90);spark()}
                        else if(g.boost){g.score+=140;spark();say('PASSAGE EN FORCE +140',.55)}
                        else hit(o.type);
                        return false;
                    }
                    if(o.z< -2.6&&!o.passed){
                        o.passed=true;
                        if(o.type!=='orb'&&o.type!=='cop'&&gap<.74&&gap>=.37)charge(50);
                    }
                    return o.z> -5;
                });
            }
                        const RUN=42,EXIT=5,ALTAR=4;
            const chapters=[
              ['Dernière liberté','Slalome entre les pièges. Trois éclairs chargent le nitro.'],
              ['Alerte générale','Évite les herses rouges et sors du faisceau de l’hélico.'],
              ['Abandon du véhicule','Freine dans la zone verte pour sauver la clé des témoins.'],
              ['La tentation','Saute les pintes. Les bars se contournent.'],
              ['Le piège','Repère la ligne rose. Les danseuses changent de voie.'],
              ['Les alliances','Récupère deux alliances dorées pour le grand oui.'],
              ['Le grand oui','Choisis une destination et confirme avant la fermeture.']
            ];
            const endings={
              oui:['Le grand oui','Deux alliances, onze témoins et une seule chemise repassée. Vive les mariés !','passed',1600],
              slip:['Oui, en caleçon','Il manquait des alliances. Thomas a dû laisser son costume en caution.','alibi',600],
              snack:['Oui, sauce blanche','La mairie a fermé. Le kebab, lui, a dit oui.','food',0],
              crew:['Les témoins en cavale','La clé, les alliances et onze complices. Prochain arrêt : la lune de miel à douze.','party',2000]
            };
            const finalTime=8;
            const canEscape=()=>g.keyFound&&g.rings>=2;
            function chapter(){
                return !g.phase?(g.t<30?0:1):g.phase==='exit'?2:g.phase==='foot'?(g.run<14?3:g.run<28?4:5):6
            }
            function trophyKey(){return 'vz-endings-10:'+g.name}
            function trophies(){
                let found=[];
                try{found=JSON.parse(localStorage.getItem(trophyKey())||'[]')}catch{}
                if(!Array.isArray(found))found=[];
                if(g.arrived&&g.ending&&!g.practice&&g.name===g.player&&!found.includes(g.ending)){
                    found.push(g.ending);
                    try{localStorage.setItem(trophyKey(),JSON.stringify(found))}catch{}
                }
                el('shelf').textContent=(g.name||currentUser)+' · '+found.length+'/4 fins sur cet appareil';
                el('badges').textContent=Object.entries(endings).map(([id,e],i)=>found.includes(id)?'★ '+e[0]:'☆ Fin 0'+(i+1)).join('   ·   ');
            }
            function destination(){
                return g.choice<0?'snack':g.choice>0&&canEscape()?'crew':g.rings>=2?'oui':'slip'
            }
            function choose(outcome){
                if(g.phase!=='choice'||g.paused||!g.active)return;
                g.ending=outcome;g.phase='altar';g.ft=0;g.score+=endings[outcome][3];
                radio.cue(endings[outcome][2],true);
            }
            function brake(){
                if(g.braked||g.ft>3.1)return;
                g.stopAt=g.ft;g.braked=true;g.keyFound=g.ft>=1.55&&g.ft<=2.55;
                if(g.keyFound)g.score+=400;
                radio.cue(g.keyFound?'win':'crash',true)
            }
            function labelBox(str,x,y,w,color='#21142f',ink='#fff',size=16){
                box(color,x-w*.5,y-17,w,33);text(str,x,y+5,size,ink)
            }
            function objective(){
                const id=chapter();
                if(g.phase==='exit'&&g.ft<3.12){
                    const y=H*.55,l=W*.14,w=W*.72;
                    box('#100e26eb',l-12,y-49,w+24,82);
                    text(g.braked?(g.keyFound?'CLÉ SAUVÉE  +400':'CLÉ PERDUE !'):'FREINE DANS LE VERT',W/2,y-19,19,'#fff4c2');
                    box('#873454',l,y,w,12);box('#54f6bd',l+w*.5,y,w/3.1,12);
                    box('#fff',l+w*(g.stopAt??g.ft)/3.1-3,y-5,6,22)
                }
                if(g.phase==='choice'||g.phase==='altar')return;
                const end=[30,90,EXIT,14,28,42][id],start=[0,30,0,0,14,28][id];
                const pos=g.phase==='exit'?g.ft:g.phase?g.run:g.t;
                const y=H-7;
                for(let i=0;i<7;i++){
                    const u=W/7;box('#41314d',u*i,y,u-2,5);
                    box(i===id?'#ffd66c':'#64fbe3',u*i,y,(u-2)*(i<id?1:i===id?clamp((pos-start)/(end-start),0,1):0),5)
                }
            }
            function crossroads(){
                const y=H*.49,r=W/3;
                for(let i=-1;i<=1;i++){
                    const x=W/2+i*r,locked=i===1&&!canEscape(),on=g.choice===i;
                    const color=locked?'#93879e':on?'#ffe481':'#86fbea';
                    poly(on?'#ffcd663a':'#140e3444',x-r*.42,y+32,x+r*.42,y+32,W/2+i*r+r*.48,H,W/2+i*r-r*.48,H);
                    box(on?'#ffd878':'#36214f',x-r*.47,y-42,r*.94,83);
                    box('#17122d',x-r*.47+2,y-40,r*.94-4,79);
                    text(['KEBAB','ÉGLISE','TÉMOINS'][i+1],x,y-8,17,color);
                    text(i<0?'Sauce au choix':i===0?g.rings>=2?'Tout est prêt':'Bagues perdues':locked?'Clé + 2 bagues':'On se tire ?',x,y+17,13,color);
                    if(on)poly(color,x-13,y+47,x+13,y+47,x,y+60)
                }
                const remain=clamp(1-g.ft/finalTime,0,1);
                box('#120e28',0,H-8,W,8);box(remain>.36?'#62ffe9':'#ff396e',0,H-8,W*remain,8)
            }
            function finale(){
                const id=g.ending,u=ease(g.ft/1.6),t=g.ft;
                bend=0;sky();
                box(grad(Y,H-Y,'#f19578','#792e68','#140d32'),0,Y,W,H-Y);
                const k=Math.min(W/420,H/560);
                c.save();c.translate(W/2,H*.555);c.scale(k,k);
                const wed=id==='oui'||id==='slip';
                if(wed){
                    chapel(0,-29,1.26);
                    poly('#b0124a',-35,-28,35,-28,210,310,-210,310);
                    for(let i=-1;i<=1;i+=2){
                        for(let j=0;j<3;j++)person(i*(103+j*35),-15+j*15,.88,'fiesta',t*7+j);
                    }
                    c.save();c.translate(36,0);
                    poly('#ede4ffbb',-10,-113,23,-120,54,-34,-31,-41);
                    if(bride.naturalWidth)c.drawImage(bride,-39,-145,77,77);else{oval('#592342',0,-100,21,24);oval('#e59871',-3,-99,15,17);
                    oval('#4b253a',6,-116,13,9);box('#762341',-11,-93,9,2)}
                    stroke('#df996c',8,-11,-78,-25,-55,-45,-59);stroke('#df996c',8,12,-78,22,-49);
                    poly('#fff7ed',-17,-82,17,-82,12,-58,48,1,-45,1,-12,-58);
                    poly('#d8c6f4',12,-58,48,1,16,1);
                    for(let a=0;a<7;a++)oval(a%2?'#ff4386':'#ffaccb',19+8*cos(a),-52+8*sin(a),6,6);
                    c.restore()
                }else if(id==='snack'){
                    box('#3a1436',-126,-172,252,174);
                    box('#ffc468',-121,-164,242,49);text('KEBAB · 24 H',0,-132,28,'#44132c');
                    for(let i=0;i<14;i++)box(i%2?'#fff':'#eb3455',-126+i*18,-111,18,18);
                    for(let j=0;j<9;j++)box(j%2?'#ff9953':'#d05732',56+j*1.6,-86+j*8,49-j*3,7);
                    box('#fa4282',-134,-20,268,22);text('COMPLET • SANS OIGNONS',0,-4,12,'white')
                }else{
                    for(let j=0;j<11;j++)person(-169+j*33,-26-16*(j%2),.9,'fiesta',j+t*6);
                    car(0,22,1.75,'#ff328e',false,true);
                    labelBox('JUST ESCAPED',0,4,126,'#ffdb6e','#24132f',13)
                }
                const x=-174+u*(wed?142:118),y=wed?0:50;
                person(x,y,1.38,'hero',u<1?t*13:0);
                if(id==='slip'){
                    for(let d of [-1,1]){stroke('#e69a72',12,x+8*d,-38,x+10*d,-9);box('#fff',x+10*d-6,-15,12,8)}
                    box('#ff5996',x-18,-43,36,19);
                    for(let j=-1;j<=1;j++)text('♥',x+j*11,-29,10,'#fff')
                }
                face(x,y-98,24);
                if(id==='snack')prop({type:'kebab',at:0},x+33,y-42,.6);
                if(id==='oui')for(let d of [-1,1]){oval('#ffe279',d*6,-145,12,12);oval('#753b67',d*6,-145,8,8)}
                c.restore();
                if(wed||id==='crew')for(let i=0;i<86;i++){
                    box(['#ffca65','#ff4488','#60ffff'][i%3],rand(i)*W+sin(t*3+i)*8,(rand(i+8)*H+t*94)%H,4,7)
                }
                if(g.active&&u>.6)labelBox(endings[id][0].toUpperCase(),W/2,H*.69,Math.min(W-16,338),'#170f2a','#ffde75',19)
            }

            const traps={
              pint:['DERNIÈRE PINTE','Une petite ? Il est déjà en retard.','drinks'],
              bar:['OPEN BAR','Il a demandé la carte des cocktails.','party'],
              cop:['POLICÍA','Contrôle du permis de se marier.','police'],
              fiesta:['EVJF','Embarqué dans une chorégraphie.','laughs'],
              case:['VALISE','La valise de la belle-mère !','lost'],
              scooter:['SCOOTER','Livraison express de kebab.','food'],
              gold:['ALLIANCE','','yes'],
              ivre:['ENDORMI','Il dormait sur la route.','laughs'],
              sign:['FOURCHE','',''],tapa:['TAPAS','',''],aide:['AMI','','']
            };
            const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
            function park(){
                Object.assign(g,{phase:'exit',ft:0,run:0,air:0,rings:0,safe:0,boost:0,heli:false,chase:false,slow:false,lock:null,warning:null,objects:[],sparks:[],lane:0,parkX:g.x,parkV:g.speed,until:0});
                swipe=null;radio.cue('receipt',true);
            }
            // ---- La Fuga : fourches, événements, amis du groupe (phase à pied) ----
            const FORKS=[
              {at:9.5,L:{short:'RUELLE',name:'RUELLE DU TUBO',tag:'COURTE · RISQUÉE',skip:2.2,step:.82,pool:['bar','fiesta','cop','pint'],bonus:'gold'},R:{short:'AVENUE',name:'AVENUE DU COSO',tag:'LONGUE · TRANQUILLE',skip:0,step:1.22,pool:['pint','case','bar'],bonus:'tapa'}},
              {at:23.5,L:{short:'PISTE VIP',name:'PISTE VIP',tag:'COURTE · RISQUÉE',skip:2.2,step:.82,pool:['fiesta','cop','scooter','fiesta'],bonus:'gold'},R:{short:'TERRASSES',name:'RUE DES TERRASSES',tag:'LONGUE · TRANQUILLE',skip:0,step:1.22,pool:['pint','case','scooter'],bonus:'tapa'}},
              {at:37.5,L:{short:'RACCOURCI',name:'RACCOURCI DU PILAR',tag:'COURT · RISQUÉ',skip:2,step:.85,pool:['cop','case','scooter','pint'],bonus:'gold'},R:{short:'PLAZA',name:'PLAZA DE ESPAÑA',tag:'LONGUE · TRANQUILLE',skip:0,step:1.2,pool:['case','pint','case'],bonus:'tapa'}}
            ];
            const EVS=[{at:5.2,type:'portier',w:[4.6,7.4]},{at:15.5,type:'rush',w:[15,22.6]},{at:30.5,type:'call',w:[29.9,32.8]}];
            const NPCS=[[12.8,'ivre'],[27.2,'aide'],[34.3,'ivre'],[40.4,'aide']];
            const CALLS={
              good:[['DISCOURS','Elle sourit : « Tu es adorable. »  +250','pts'],['TAILLEUR','Elle croit au costume.  +250','pts']],
              mid:[['FLEURISTE','Elle adore les fleurs.  +1 ♥','heal'],['BOULANGER','Elle veut des croissants.  +1 ♥','heal']],
              bad:[['JE DORS','Position partagée : elle voit le bar.','hurt'],['RÉUNION','Un samedi ? Elle sait.','hurt'],['TOILETTES','Elle entend la musique.','hurt']]
            };
            function friendName(k){
                const list=(typeof PARTICIPANTS!=='undefined'&&PARTICIPANTS.length?PARTICIPANTS:['Antoine','Axel','Clément']).filter(n=>n!==g.name);
                return list[Math.floor(rand(k*3.7+g.seed)*list.length)]||'Un ami';
            }
            function blocked(at){
                return g.evs.some(e=>at>e.w[0]&&at<e.w[1])||FORKS.some(f=>at>f.at-1.6&&at<f.at+1.6)||g.objects.some(o=>o.keep&&Math.abs(o.at-at)<.9);
            }
            function genSeg(from,to,typeFn,dblFn,goldFn,stepK,startPath,idx0,bonus){
                let at=from,i=idx0,path=startPath,bonusDone=!bonus;
                const mid=(from+to)/2;
                while(at<to){
                    if(blocked(at)){at+=.4;continue}
                    const old=path,opts=[-1,0,1].filter(n=>Math.abs(n-old)<=1&&n!==old);
                    path=opts[Math.floor(rand(i+g.seed)*opts.length)];
                    const put=(n,type)=>g.objects.push({at,type,lane:n,z:50,side:rand(829+i)>.5?1:-1,gen:1});
                    put(old,typeFn(at,i));
                    const d=dblFn(at,i);if(d)put(-old-path,d);
                    if(goldFn(at,i))put(path,'gold');
                    if(!bonusDone&&at>=mid){put(path,bonus);bonusDone=true}
                    at+=(1.84-.68*at/RUN)*stepK;i++;
                }
            }
            function routeFoot(){
                g.evs=EVS.map(e=>({...e,done:e.at<g.run}));
                g.fk=FORKS.map((f,i)=>({i,at:f.at,done:f.at<g.run,seg:null}));
                g.event=null;g.pend=null;
                NPCS.forEach(([at,role],n)=>{
                    const lane=Math.floor(rand(n*9.1+g.seed)*3)-1;
                    g.objects.push({at,type:role==='ivre'?'ivre':'aide',lane,z:50,side:1,keep:1,name:friendName(n+1)});
                });
                FORKS.forEach(f=>{
                    for(const [side,lane] of [['L',-1],['R',1]])
                        g.objects.push({at:f.at,type:'sign',lane,z:50,side:1,keep:1,label:f[side].short,tag:f[side].tag,dir:side});
                });
                const first=['pint','bar','pint','case','bar','pint','bar'];
                const second=['fiesta','cop','scooter','fiesta'];
                genSeg(2.8,RUN-1,
                    (at,i)=>at<14?first[i%7]:at<28?second[i%4]:['case','cop','pint','scooter'][i%4],
                    (at,i)=>i>=4&&i%3!==0?(at<14?'bar':at<28?'cop':'case'):null,
                    (at,i)=>at>=28&&(i%2===0||at>39),
                    1,0,0,null);
            }
            function slide(dt){
                const dest=.66*g.lane,delta=g.x-dest,w=24,b=g.v+w*delta,k=Math.exp(-w*dt);
                g.x=dest+(delta+b*dt)*k;g.v=(g.v-w*b*dt)*k;g.camera+=(g.x-g.camera)*(1-Math.exp(-9*dt));
            }
            function takeFork(fk){
                const f=FORKS[fk.i],side=g.x<-.33?'L':'R',r=f[side];
                fk.done=true;fk.side=side;
                if(r.skip){g.ft+=r.skip;g.run=Math.min(RUN-.5,g.ft)}
                const next=g.fk[fk.i+1],end=Math.min(RUN-1.2,next?next.at-1.6:RUN-1.2),from=g.run+3;
                g.objects=g.objects.filter(o=>o.at>g.run-.3&&!(o.gen&&o.at<=end));
                const start=Math.max(-1,Math.min(1,Math.round(g.x/.66)));
                const pool=r.pool;
                if(from<end)genSeg(from,end,(at,i)=>pool[i%pool.length],(at,i)=>i%3!==0?pool[(i+2)%pool.length]:null,()=>false,r.step,start,40+fk.i*13,r.bonus);
                fk.seg={end,h0:g.hits,side,paid:false};
                say(r.name+' • '+r.tag,1.7);
                radio.cue(side==='L'?'party':'food',true);
            }
            function startEvent(e){
                e.done=true;
                if(e.type==='rush'){
                    const idx=Math.max(-1,Math.min(1,Math.round(g.x/.66)))+1;
                    [3.5,5.2,6.9].forEach((d,k)=>g.objects.push({at:g.run+d,type:'scooter',lane:(idx+k)%3-1,z:50,side:k%2?1:-1,rush:1.6,keep:1}));
                    say('SCOOTERS EN FOLIE ! CHANGE DE VOIE',1.7);radio.cue('police',true);
                    return;
                }
                g.event={type:e.type,t:0,res:null,pos:0,sel:1,rt:0};g.speed=0;g.air=0;
                if(e.type==='call'){
                    const pick=(arr,n)=>arr[Math.floor(rand(g.seed+n)*arr.length)];
                    const opts=[pick(CALLS.good,3),pick(CALLS.mid,5),pick(CALLS.bad,7)];
                    for(let k=2;k>0;k--){const j=Math.floor(rand(g.seed+k*11)*(k+1));[opts[k],opts[j]]=[opts[j],opts[k]]}
                    g.event.opts=opts;radio.cue('alibi',true);
                }else radio.cue('party',true);
            }
            function endEvent(res,msg){const e=g.event;e.res={msg};e.rt=e.t}
            function eventTap(){
                const e=g.event;if(!e||e.res)return;
                if(e.type==='portier'){
                    if(e.pos>=.34&&e.pos<=.66){g.score+=300;endEvent(1,'VIP ! LE PORTIER T’OUVRE  +300');radio.cue('win',true)}
                    else if(g.hp>1){g.hp--;g.shake=.2;endEvent(0,'LISTE D’ATTENTE !  -1 ♥');radio.cue('crash',true)}
                    else{g.score=Math.max(0,g.score-150);endEvent(0,'LE PORTIER A PITIÉ  -150')}
                }else if(e.type==='call'){
                    const o=e.opts[e.sel];
                    if(o[2]==='pts'){g.score+=250;radio.cue('yes',true)}
                    else if(o[2]==='heal'){if(g.hp<3)g.hp++;else g.score+=150;radio.cue('yes',true)}
                    else if(g.hp>1){g.hp--;g.shake=.2;o[1]+='  -1 ♥';radio.cue('laughs',true)}
                    else{g.score=Math.max(0,g.score-150);o[1]+='  -150';radio.cue('laughs',true)}
                    endEvent(1,o[1]);
                }
            }
            function eventStep(dt){
                const e=g.event;e.t+=dt;g.speed=0;slide(dt);
                if(e.type==='portier'){
                    if(!e.res){e.pos=(1-Math.cos(e.t*2.6))/2;if(e.t>3.6){e.pos=-1;eventTap()}}
                    else if(e.t>e.rt+1.2)g.event=null;
                }else{
                    e.sel=Math.max(-1,Math.min(1,Math.round(g.lane)))+1;
                    if(!e.res){if(e.t>5.5)eventTap()}
                    else if(e.t>e.rt+1.7)g.event=null;
                }
            }
            function eventUI(){
                const e=g.event;if(!e||!g.phase)return;
                const base=R/220;
                if(e.type==='portier'){
                    person(W/2,H*.43,base*1.25,'cop',0);
                    labelBox('PORTIER',W/2,H*.43-base*140,92,'#e42056','#fff',14);
                    const y=H*.52,l=W*.14,w=W*.72;
                    box('#100e26eb',l-12,y-49,w+24,82);
                    text(e.res?e.res.msg:'TOUCHE QUAND C’EST VERT',W/2,y-19,e.res?15:18,'#fff4c2');
                    box('#873454',l,y,w,12);box('#54f6bd',l+w*.34,y,w*.32,12);
                    if(!e.res)box('#fff',l+w*Math.max(0,e.pos)-3,y-5,6,22);
                }else{
                    const y=H*.47,cw=W/3;
                    box('#100e26eb',8,y-86,W-16,64);
                    text(e.res?'ELLE RÉPOND…':'📞 LA MARIÉE APPELLE',W/2,y-58,17,'#fff4c2');
                    text(e.res?e.res.msg:'Choisis ton excuse, puis valide',W/2,y-36,12,'#ffe3a8');
                    e.opts.forEach((o,k)=>{
                        const on=k===e.sel;
                        box(on?'#ffcf74':'#21142f',k*cw+6,y-6,cw-12,54);
                        text(o[0],k*cw+cw/2,y+27,Math.min(14,cw/(o[0].length*.62)),on?'#21142f':'#fff');
                    });
                }
            }
            function leap(){
                if(g.event&&g.active&&!g.paused){eventTap();return}
                if(g.phase!=='foot'||g.air>0||g.paused||!g.active)return;
                g.air=.78;
            }
            function walking(dt){
                g.ft+=dt;
                if(g.phase==='choice'){
                    g.x+=(g.choice*.66-g.x)*(1-Math.exp(-11*dt));g.camera=g.x;
                    if(g.ft>=finalTime)choose('snack');
                    return
                }
                if(g.phase==='exit'){
                    const u=ease(g.ft/3.05);
                    g.speed=g.parkV*(1-u);g.m+=g.speed*dt;g.x=g.parkX*(1-u);g.camera=g.x;g.v=0;
                    if(g.ft>=EXIT){g.phase='foot';g.ft=0;g.hp=Math.min(3,g.hp+1);routeFoot();radio.cue('road',true)}
                    return;
                }
                if(g.phase==='altar'){
                    g.x*=Math.exp(-5*dt);g.camera=g.x;g.speed=3;g.m+=dt*3;
                    if(g.ft>=ALTAR)g.arrived=true;
                    return;
                }
                if(g.event){g.ft-=dt;eventStep(dt);return}
                g.run=Math.min(RUN,g.ft);
                g.air=Math.max(0,g.air-dt);
                slide(dt);
                const ev=g.evs&&g.evs.find(e=>!e.done&&g.run>=e.at);
                if(ev){startEvent(ev);if(g.event)return}
                const fkNow=g.fk&&g.fk.find(f=>!f.done&&g.run>=f.at);
                if(fkNow)takeFork(fkNow);
                for(const f of g.fk||[])if(f.seg&&!f.seg.paid&&g.run>=f.seg.end){
                    f.seg.paid=true;
                    if(f.seg.side==='L'&&g.hits===f.seg.h0){g.score+=300;say('RACCOURCI PROPRE  +300',1.3);radio.cue('win',true)}
                }
                g.speed=6+g.run/15;g.m+=dt*g.speed;g.score+=dt*18;
                for(const o of g.objects){
                    if(o.rush&&!o.done)o.at-=o.rush*dt;
                    const left=o.at-g.run;
                    o.z=left*12;
                    if(o.done||left>.13)continue;
                    const gap=Math.abs(g.x-o.lane*.66);
                    if(left<-.13){
                        o.done=true;
                        if(!['gold','sign','tapa','aide'].includes(o.type)&&gap<.81){g.score+=35;g.combo=Math.min(8,g.combo+1)}
                        continue;
                    }
                    if(gap>.34)continue;
                    if(o.type==='sign')continue;
                    if(o.type==='tapa'||o.type==='aide'){
                        o.done=o.gone=true;spark();
                        const who=o.name?o.name.toUpperCase()+' : ':'';
                        if(g.hp<3){g.hp++;say(who+(o.type==='tapa'?'TAPAS  +1 ♥':'UN VERRE D’EAU  +1 ♥'),1.3)}
                        else{g.score+=200;say(who+(o.type==='tapa'?'TAPAS':'EAU')+'  +200',1.1)}
                        radio.cue('yes',true);continue;
                    }
                    if(o.type==='gold'){
                        streak(projection(0).x+R*g.x,P-50,0);g.rings++;g.score+=125*g.combo;o.done=o.gone=true;spark();
                        if(g.rings%3===0){g.hp=Math.min(3,g.hp+1);g.safe=2.2;say('3 ALLIANCES • BOUCLIER !',1.25);radio.cue('win')}
                        else say('ALLIANCE  +'+125*g.combo,.7);
                    }else if(['pint','case','ivre'].includes(o.type)&&g.air>.12&&g.air<.66){
                        o.done=true;g.score+=180;say('PAS UNE GOUTTE PERDUE +180',.8);
                        g.styleCount++;streak(projection(0).x+R*g.x,P-50,g.styleCount);g.styleCount%=3
                    }else if(!g.safe){
                        g.styleCount=0;g.hp--;g.safe=1.6;g.shake=.2;g.hits++;g.combo=1;o.done=true;spark();say(o.type==='ivre'&&o.name?o.name+' dormait sur la route.':traps[o.type][1],1.2);
                        if(g.hp)radio.cue(traps[o.type][2],true);
                        if(!g.hp)return;
                    }
                }
                if(g.run>=RUN){g.phase='choice';g.choice=0;g.ft=0;g.lane=0;g.air=0;g.safe=0;g.speed=0;g.objects=[];g.until=0;swipe=null;radio.cue('bets',true)}
            }
            function stroke(col,w,...xy){
                c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(xy[0],xy[1]);
                for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.stroke()
            }
            function chapel(x,y,k){
                c.save();c.translate(x,y);c.scale(k,k);
                for(const d of [-1,1]){
                    const a=d*64;
                    box('#70374f',a-15,-108,30,110);box('#e28a69',a-12,-104,21,104);
                    box('#441b43',a-7,-99,12,23);oval('#ffcd6a',a-1,-85,4,7);
                    box('#ffcb82',a-18,-112,36,6);poly('#209096',a-17,-112,a,-151,a+17,-112);
                    oval('#ffd480',a,-150,3,3);
                }
                oval('#22657b',0,-68,41,48);oval('#47b0b0',0,-72,30,44);
                stroke('#ffd582',3,0,-115,0,-137);stroke('#ffd582',3,-6,-130,6,-130);
                box('#e49b79',-55,-67,110,69);poly('#ffd799',-58,-66,0,-96,58,-66);
                box('#7a3652',-56,-68,112,4);
                for(let j=-2;j<=2;j++)box('#ffdc99',j*22-3,-63,6,63);
                oval('#743358',0,-72,11,11);oval('#57dbd9',0,-72,7,7);
                oval('#3b173c',0,-32,19,19);box('#3b173c',-19,-32,38,33);
                box(grad(-39,40,'#fe7776','#fff5a9'),-13,-32,26,32);oval('#fe7776',0,-32,13,10);
                box('#ffbd7d',-83,0,166,4);c.restore();
            }
            function person(x,y,k,kind,step){
                c.save();c.translate(x,y);c.scale(k,k);
                const hero=kind==='hero',pol=kind==='cop',dress=kind==='fiesta',coat=hero?'#171936':pol?'#2052a0':'#ff3488',skin='#ffb583';
                const swing=sin(step),bob=Math.abs(cos(step))*3;
                for(const d of [-1,1]){
                    const v=d*swing,foot=d*8+9*v;
                    stroke('#19152e',9,d*6,-31-bob,d*8+v*5,-17,foot,-4-Math.max(0,v)*12);
                    stroke(hero?'#fff3d2':'#171028',5,foot-3,-3-Math.max(0,v)*12,foot+4,-3-Math.max(0,v)*12);
                    const hand=d*(20+4*v),hy=dress?-82+v*9:-35+v*13;
                    stroke(coat,8,d*11,-55-bob,d*20,-43-v*6,hand,hy);oval(skin,hand,hy,4,5)
                }
                c.translate(0,-bob);poly(coat,-15,-59,15,-59,11,-42,dress?23:14,-25,dress?-23:-14,-25,-11,-42);
                if(hero){poly('#414677',-13,-57,-6,-58,10,-27,4,-27);stroke('#67ffdf',2,-12,-56,9,-28);poly('#fff1dd',-9,-58,9,-58,0,-43);poly('#ff4386',-7,-56,7,-51,7,-56,-7,-51);text('66',0,-33,10,'#fff')}
                if(pol){box('#74ffd8',-14,-52,28,5);box('#111625',-12,-33,24,5)}
                oval(skin,0,-69,12,13);oval('#2a1726',0,-75,13,10);
                if(hero){oval('#271425',0,-68,12,10);box('#f94985',-13,-74,26,4);poly('#ff468c',9,-74,27,-79,19,-72,29,-67,9,-70)}
                else{box('#170e23',-11,-70,22,5);box('#fbe7cf',-4,-61,8,2)}
                if(pol){box('#132751',-14,-85,28,10);box('#43ebfc',-15,-76,30,3);oval('#ffd76c',0,-81,3,3)}
                if(dress){oval('#632138',-11,-70,5,16);oval('#ffebf6',0,-85,9,4)}
                c.restore()
            }
            const portrait=new Image(),poster=new Image(),bride=new Image();
            function streak(x,y,count){
                g.flare={x,y,at:g.t,count};
                if(count===3){g.score+=300;g.safe=Math.max(g.safe,2.4);say('TRIPLÉ ! +300 • BOUCLIER',1.3);radio.cue('win')}
            }
            function effects(){
                const f=g.flare;if(!f)return;
                const u=(g.t-f.at)/.8;if(u>=1)return;
                c.save();c.globalAlpha=1-u*u;
                const r=16+u*90;
                for(let i=0;i<16;i++){
                    const a=PI*i/8+u*.33;
                    stroke(i%2?'#ffcd57':'#63ffef',3,f.x+r*cos(a),f.y+r*sin(a),f.x+(r+12)*cos(a),f.y+(r+12)*sin(a))
                }
                if(f.count)labelBox(f.count===3?'FIESTA +300':'STYLE '+f.count+'/3',clamp(f.x,65,W-65),f.y-57-u*65,122,'#25103b','#ffdd67',15);
                c.restore()
            }
            function loadFace(){
                if(!poster.src)poster.src='assets/affiche-cases-v116.webp';
                if(!bride.src)bride.src='assets/bride11.webp';const custom='assets/thomas11.webp';
                if(custom&&portrait.src!==custom)portrait.src=custom;
                g.custom=!!custom;
            }
            function face(x,y,r){
                if(portrait.naturalWidth){
                    c.save();c.translate(x,y);c.rotate(clamp(g.v*.035,-.23,.23));
                    c.drawImage(portrait,-1.92*r,-1.62*r,3.84*r,3.12*r);
                    c.restore();return
                }
                const pic=poster;
                c.save();c.translate(x,y);
                oval('#24132c',0,0,r*1.04,r*1.16);
                if(pic.naturalWidth){
                    c.beginPath();c.ellipse(0,0,r,r*1.1,0,0,PI*2);c.clip();
                    const w=pic.naturalWidth,h=pic.naturalHeight;
                    if(pic===poster)c.drawImage(pic,w*.419,h*.301,w*.162,h*.164,-r,-r*1.1,r*2,r*2.2);
                    else{const a=Math.min(w,h);c.drawImage(pic,(w-a)/2,(h-a)/2,a,a,-r,-r,r*2,r*2)}
                }else{
                    oval('#de966a',0,-r*.15,r*.89,r*.69);
                    for(const d of [-1,1])oval('#874acc',d*r*.44,-r*.2,r*.43,r*.31);
                    stroke('#ffe5bd',r*.12,-r*.23,r*.41,r*.23,r*.41);
                }
                c.restore()
            }
            function obstacle(o,x,y,k){
                c.save();c.translate(x,y);c.scale(k,k);
                const gold=o.type==='gold',low=['pint','case'].includes(o.type),good=o.type==='tapa'||o.type==='aide';
                oval(gold?'#ffde6e66':good?'#7bfff566':o.type==='sign'?'#00000000':'#f0225780',0,0,46,9);
                if(o.type==='sign'){
                    const L=o.dir==='L',col=L?'#e42056':'#14a58d';
                    box('#321634',-46,-128,8,128);box('#321634',38,-128,8,128);box(col,-50,-166,100,40);
                    text((L?'◀ ':'')+o.label+(L?'':' ▶'),0,-143,14,'#fff');text(o.tag,0,-129,9,'#ffe9b0');
                    c.restore();return
                }
                if(o.type==='tapa'){
                    oval('#fff4d8',0,-24,30,9);oval('#ffe0a0',0,-27,23,6);text('🍢',0,-30,26,'#fff');
                    labelBox('TAPAS +1 ♥',0,-66,92,'#14a58d','#fff',13);c.restore();return
                }
                if(o.type==='aide'){
                    person(0,0,1.0,'fiesta',g.t*6);
                    labelBox((o.name||'AMI').toUpperCase(),0,-112,Math.max(84,(o.name||'AMI').length*11),'#14a58d','#fff',13);
                    text('💧',34,-80,22,'#fff');c.restore();return
                }
                if(o.type==='ivre'){
                    c.save();c.translate(0,-12);c.rotate(-1.45);person(0,0,.95,'fiesta',0);c.restore();
                    text('💤',24,-70,22,'#fff');
                    labelBox((o.name||'AMI').toUpperCase()+' DORT',0,-104,Math.max(110,(o.name||'AMI').length*11+60),'#92123f','#fff',12);
                    box('#126365',-39,-87,78,17);text('↑ SAUT',0,-75,13,'#fff');c.restore();return
                }
                if(gold){
                    c.translate(0,-37+5*sin(g.t*5));c.scale(.65+.35*cos(g.t*5),1);
                    oval('#ffe474',0,0,23,23);oval('#ad5241',0,0,17,17);oval('#40183c',0,0,14,14);
                    poly('#a3ffff',-10,-24,-6,-30,6,-30,10,-24,0,-15);
                    stroke('#fffbe5',3,-23,-10,-14,-10);stroke('#fffbe5',3,-18,-15,-18,-5)
                }else{
                    if(o.type==='cop')person(0,0,1.08,'cop',g.t*9);
                    if(o.type==='fiesta')for(const d of [-1,1])person(19*d,0,.94,'fiesta',g.t*8+d);
                    if(o.type==='bar'){
                        box('#321634',-46,-87,92,87);box('#ff3182',-46,-88,92,5);
                        text('BAR',0,-61,24,'#ffec92');box('#7d3046',-48,-32,96,32);box('#ffd281',-50,-36,100,6);
                        for(let i=-1;i<=1;i++){box('#4cdbbb',i*25-5,-51,10,15);box('#66fae2',i*25-2,-57,4,7)}
                    }
                    if(o.type==='pint'){
                        oval('#fff1bd',18,-21,14,14);oval('#793143',18,-21,9,9);
                        box('#ffe3a2',-21,-42,40,42);box('#ff9f19',-17,-35,32,31);
                        for(let i=-1;i<=1;i++)oval('#fffde5',i*13,-41,10,8)
                    }
                    if(o.type==='case'){box('#162143',-10,-46,20,16);box('#fb546e',-30,-35,60,34);for(let d of [-16,16])box('#ffde82',d,-35,5,34)}
                    if(o.type==='scooter'){
                        for(const d of [-27,27]){oval('#120e21',d,-11,12,12);oval('#f5b788',d,-11,6,6)}
                        stroke('#57eee7',6,-28,-18,20,-18,29,-63);stroke('#352043',7,15,-64,36,-64);
                        box('#ffc457',-39,-53,33,30);text('🍕',-22,-30,20,'white')
                    }
                    const h=low?62:108;
                    box(low?'#126365':'#92123f',-39,-h-13,78,17);text(low?'↑ SAUT':traps[o.type][0],0,-h,13,'#fff')
                }
                c.restore()
            }
            function plaza(){
                const exit=g.phase==='exit',end=g.phase==='altar',q=end?ease(g.ft/ALTAR):0;
                bend=0;sky();
                box(grad(Y,H-Y,'#d78978','#80416b','#321839'),0,Y,W,H-Y);
                const mid=W/2,base=R/220;
                for(let j=0;j<20;j++){
                    const a=projection(j*3-g.m%3);
                    box('#39183952',0,a.y,W,2*a.k);
                    for(let n=-4;n<=4;n++)box('#31143855',a.x+a.r*(n+Math.floor(g.m/3+j)%2*.5)*.37,a.y,1,16*a.k*a.k)
                }
                const center=projection(0);
                for(const d of [-1,1]){
                    poly('#ffb677',mid,Y,center.x+d*R,P,center.x+d*.97*R,P,mid,Y);
                    for(let j=8;j>=0;j--){
                        const p=projection(j*9-g.m%9);if(p.k>1.55)continue;
                        c.save();c.translate(p.x+d*p.r*1.13,p.y);c.scale(d*p.k*base,p.k*base);
                        box('#3b1b42',0,-225,120,225);box('#ad4e68',0,-225,6,225);
                        for(let i=0;i<3;i++){box('#fca467',15,-209+i*44,43,33);box('#562454',34,-209+i*44,4,33);box('#191230',9,-182+i*44,59,8)}
                        for(let i=0;i<8;i++)box(i%2?'#ffdfaa':'#f43f68',-10+i*13,-74,13,20);
                        box('#221934',-8,-108,97,32);c.scale(d,1);text(g.run>=28?(j%2?'PILAR':'BODA'):g.run>=14?(j%2?'DISCO':'BAILA'):(j%2?'TAPAS':'BAR'),39*d,-86,18,'#66ffe5');c.restore()
                    }
                }
                if(g.run>=14&&g.run<28){
                    for(let i=0;i<5;i++){
                        const p=projection(i*5-g.m%5);
                        const lane=(i+Math.floor(g.m/5))%3-1;
                        poly('#56f7ff26',p.x+p.r*(lane*.66-.27),p.y,p.x+p.r*(lane*.66+.27),p.y,p.x+p.r*(lane*.66+.25),p.y-20*p.k,p.x+p.r*(lane*.66-.25),p.y-20*p.k)
                    }
                }
                const churchY=Y+q*(P-Y)*.48;
                chapel(mid,churchY,Math.min(W/215,Y/170)*(.45+.5*g.run/RUN+.6*q));
                if(end)poly('#dd2355',mid-32,churchY,mid+32,churchY,mid+R,H,mid-R,H);
                for(let i=0;i<20;i++){
                    const x=W*i/19,y=H*.12+sin(i*PI/19)*H*.055;
                    poly(['#ff5186','#ffc969','#54eddb'][i%3],x-8,y,x+8,y,x+3*sin(g.t*4+i),y+17)
                }
                if(exit||g.run<2){
                    const u=exit?ease((g.ft-3.1)/1.65):1,cy=P+(exit?0:g.run*H*.27),cx=center.x+R*(g.x+.41*u);
                    car(cx,cy,1,'#fb3387',false,true);
                    if(u>0&&u<1)poly('#ed4382',cx-47*base,cy-38*base,cx-(56+48*sin(PI*u))*base,cy-47*base,cx-(56+48*sin(PI*u))*base,cy-8*base,cx-47*base,cy-4*base);
                    if(exit&&u>0){const xx=cx-base*(46+56*u);person(xx,P,base*u,'hero',g.t*12);face(xx,P-72*base*u,16*base*u)}
                }
                for(let i=g.objects.length-1;i>=0;i--){
                    const o=g.objects[i];if(o.z>36||o.z< -4||o.gone)continue;
                    const p=projection(o.z),dance=o.type==='fiesta';
                    const drift=o.type==='scooter'?o.side*.46*ease((o.z-6)/18):dance?(o.lane===0?o.side:-o.lane)*.66*ease((o.z-7)/12):0;
                    if(dance&&o.z>2){
                        const tx=p.x+p.r*o.lane*.66;
                        stroke('#ff7dbc',3,tx,p.y,p.x+p.r*(o.lane*.66+drift),p.y);
                        oval('#ff2680',tx,p.y,25*p.k,5*p.k);
                    }
                    obstacle(o,p.x+p.r*(o.lane*.66+drift),p.y,p.k*base)
                }
                if(!exit){
                    const x=center.x+R*g.x,y=P-(P-churchY)*q,jump=base*91*sin(PI*g.air/.78),scale=base*(1-.55*q);
                    oval('#20092588',x,y,(29-jump*.13/base)*scale,6*scale);
                    if(g.safe>0){
                        for(let i=0;i<16;i++){
                            const a=i*PI/8+g.t*3;
                            oval(i%2?'#7bfff5':'#ffd370',x+scale*46*cos(a),y-jump+scale*(-46+58*sin(a)),2,2)
                        }
                    }
                    c.save();if(g.safe>0)c.globalAlpha=.72+.25*cos(g.t*18);
                    if(g.safe>0&&g.hp)oval('#52ffe936',x,y-45*scale,46*scale,57*scale);
                    person(x,y-jump,scale,'hero',g.air?1.45:g.m*1.95);
                    face(x,y-jump-(70+3*Math.abs(cos(g.m*1.95)))*scale,17*scale);c.restore();
                }
                if(exit&&g.ft>3.1){
                    const r=Math.min(W*.11,H*.076),x=r+19,y=H*.29;
                    oval('#ffcc68',x,y,r+4,r*1.1+4);face(x,y,r);
                    box('#190f33',x+r,y-16,178,32);text(g.keyFound?'J’AI LA CLÉ !':'ON FINIT À PIED !',x+r+89,y+5,16,'#ffdf82')
                }
                if(end)for(let i=0;i<90;i++)box(['#50ffff','#fff361','#ff5798'][i%3],rand(i)*W,(g.ft*150+rand(i+9)*H)%H,4,9);
                for(const s of g.sparks)box('#ffed96',s.x,s.y,3,5);
                effects();if(g.shake>0)box('#ff244730',0,0,W,H)
            }

            function update(dt){
                const t=g.t+=dt;
                if(g.phase){
                    for(const k of ['safe','shake'])g[k]=Math.max(0,g[k]-dt);
                    g.sparks=g.sparks.filter(s=>{s.x+=s.dx*dt;s.y+=s.dy*dt;s.dy+=510*dt;s.life-=dt;return s.life>0});
                    walking(dt);return
                }
                for(const k of ['safe','shake','boost'])g[k]=Math.max(0,g[k]-dt);
                // Amortissement critique, indépendant de la fréquence de l’écran.
                const omega=swipe?32:23, delta=g.x-g.lane*.66, decay=Math.exp(-omega*dt);
                const term=g.v+omega*delta;
                g.x=clamp(g.lane*.66+(delta+term*dt)*decay,-.69,.69);
                g.v=(g.v-omega*term*dt)*decay;
                g.camera+=(g.x-g.camera)*(1-Math.exp(-11*dt));
                g.heli=(t>33&&t<43)||(t>67&&t<80);
                g.beam=.69*sin(t*1.45);
                g.slow=g.heli&&!g.boost&&Math.abs(g.beam-g.x)<.24;
                const target=(29+t*.26)*(g.slow?.65:g.boost?1.38:1);
                g.speed+=(target-g.speed)*dt*2.7;
                g.m+=dt*g.speed;
                g.score+=g.speed*dt*.55*(g.boost?2:1);
                g.sparks=g.sparks.filter(s=>{s.x+=s.dx*dt;s.y+=s.dy*dt;s.dy+=510*dt;s.life-=dt;return s.life>0});
                traffic(t,dt);if(t>=90&&g.hp)park();
                
            }
            function reset(){
                g={styleCount:0,keyFound:false,braked:false,choice:0,ending:'',seed:Math.random()*800,phase:'',arrived:false,debt:0,t:0,m:0,x:0,camera:0,level:0,waves:course(),lane:0,v:0,combo:1,hp:3,speed:0,score:0,charge:0,boost:0,shake:0,safe:0,
                   active:false,paused:false,spawn:1,seq:0,hits:0,sparks:[],objects:[],warning:null,lock:null};
                g.objects=[{x:-.66,z:10,at:1,type:'beer'},{x:.66,z:17,at:2,type:'ring'},{x:0,z:30,at:3,type:'dress'}];
            }
            function overlay(title,tip,button){
                el('title').textContent=title;el('tip').textContent=tip;el('go').textContent=button;
                el('cover').hidden=false;el('pause').hidden=true;el('again').hidden=!g.paused;document.getElementById('v13-fuga-result').hidden=true;
                document.body.classList.remove('f-driving');resize();draw();hud();
            }
            function finish(){
                g.active=false;swipe=null;
                const spot=document.getElementById('spotPlay');if(spot)spot.textContent='▶ Jouer à La Fuga';
                if(g.ending&&g.ending!=='snack')g.score+=250*g.hp;
                const pts=Math.floor(g.score),n=g.name,record=pts>Math.max(local(n),best(n));
                if(record&&!g.practice){
                    records.set(n,pts);
                    try{localStorage.setItem(key+n,String(pts))}catch{}
                    send(n);
                }
                el('tag').textContent=g.practice?'ENTRAÎNEMENT • HORS CLASSEMENT':record?'NOUVEAU RECORD • '+n:n+' • '+Math.floor(g.t)+' s';
                const ep=endings[g.ending];
                overlay(ep?ep[0]:'Wasted',pts+' pts · '+(ep?ep[1]:chapters[chapter()][0]+' — '+chapters[chapter()][1]),'Rejouer ▶');
                const pb=Math.max(local(n),best(n)),target=groupTarget();
                document.getElementById('v13-fuga-record').textContent=(record&&!g.practice?'Nouveau record personnel : '+pb+' pts':pb?'Ton record : '+pb+' pts':'')+(target?' · Score à battre : '+target.toLocaleString('fr-FR')+' pts':'')||'Premier score du classement à établir.';
                document.getElementById('v13-fuga-result').hidden=false;
                board();trophies();if(!ep)radio.cue('death',true)
            }
            function loop(now){
                if(!g.active||g.paused)return;
                let dt=Math.min(.1,Math.max(0,(now-last)/1000));last=now;
                g.debt+=dt;
                const tick=1/120;
                while(g.debt>=tick&&g.hp&&!g.arrived){update(tick);g.debt-=tick}
                if(g.arrived||!g.hp){finish();return}
                draw();hud();frame=requestAnimationFrame(loop);
            }
            function pause(){
                if(!g?.active||g.paused)return;
                const spot=document.getElementById('spotPlay');if(spot)spot.textContent='▶ Reprendre';
                g.lane=Math.round(g.lane);g.paused=true;radio.stop();cancelAnimationFrame(frame);swipe=null;
                el('tag').textContent=g.name+' • '+Math.floor(g.score)+' PTS';
                overlay('Pause',chapters[chapter()][1],'Reprendre ▶');
            }
            function go(restart=false){
                if(g?.active&&!g.paused)return;
                const fresh=!g?.paused||restart;
                if(fresh){reset();g.objects=[];swipe=null;g.active=true;g.name=g.player=currentUser;loadFace();say('DIRECTION LE PILAR',1.8)}
                g.paused=false;
                radio.start();if(fresh)radio.cue('introRace');
                document.body.classList.add('f-driving');el('cover').hidden=true;el('pause').hidden=false;
                resize();hud();board();last=performance.now();frame=requestAnimationFrame(loop);
            }
            function practice(part=3){
                if(g?.active&&!g.paused)return;
                go(true);g.practice=true;g.t=90;g.speed=32;park();
                if(part>3){
                    g.phase='foot';g.speed=6;g.ft=g.run=part===6?28:part===5?14:0;routeFoot();
                    g.objects=g.objects.filter(o=>o.at>g.run+1.4);
                    if(part===7){g.phase='choice';g.run=42;g.ft=0;g.objects=[];g.rings=2}
                }hud()
            }
            function nitro(){
                if(!g?.active||g.paused)return;
                if(g.phase==='exit'){brake();return}
                if(g.phase==='choice'){if(g.choice!==1||canEscape())choose(destination());return}
                if(g.phase){leap();return}
                if(g?.active&&!g.paused&&g.charge===3&&!g.boost){
                    g.boost=2.8;g.charge=0;say('NITRO ×2');radio.cue('turbo');
                }
            }
            function shift(d){
                if(g?.active&&!g.paused&&g.phase==='choice'){g.choice=clamp(g.choice+d,-1,1);hud();return}
                if(g?.active&&!g.paused&&(!g.phase||g.phase==='foot'))g.lane=clamp(Math.round(g.lane)+d,-1,1)}
            function enter(){
                if(!el('road')?.getContext||document.getElementById('fugaStage').hidden)return;
                if(!cv){
                    cv=el('road');c=cv.getContext('2d',{alpha:true});reset();
                    document.querySelectorAll('#fugaStage [data-step]').forEach(btn=>{
                        btn.addEventListener('pointerdown',e=>{if(e.button===0)shift(Number(btn.dataset.step))});
                        btn.addEventListener('click',e=>{if(e.detail===0)shift(Number(btn.dataset.step))});
                    });
                    cv.addEventListener('pointerdown',e=>{
                        if(g.active&&!g.paused&&g.phase==='choice'){
                            const rect=cv.getBoundingClientRect();
                            if(Math.abs((e.clientY-rect.top)/rect.height-.49)<.13){
                                g.choice=clamp(Math.floor(3*(e.clientX-rect.left)/rect.width)-1,-1,1);hud()
                            }
                            return
                        }
                        if(!g.active||g.paused||swipe||(g.phase&&g.phase!=='foot')||e.button!==0)return;
                        swipe={id:e.pointerId,x:e.clientX,y:e.clientY,from:g.lane};
                        cv.setPointerCapture(e.pointerId);
                    });
                    cv.addEventListener('pointermove',e=>{
                        if(!swipe||e.pointerId!==swipe.id||g.paused)return;
                        if(g.phase==='foot'&&!swipe.jumped&&swipe.y-e.clientY>32){leap();swipe.jumped=true}
                        const span=Math.min(114,cv.clientWidth*.215);
                        g.lane=clamp(swipe.from+(e.clientX-swipe.x)/span,-1,1);
                    });
                    const release=e=>{
                        if(swipe&&e.pointerId===swipe.id){g.lane=Math.round(g.lane);swipe=null}
                    };
                    for(const evt of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(evt,release);
                    window.addEventListener('keydown',e=>{
                        if(!g.active||g.paused)return;
                        if(!['ArrowLeft','ArrowRight','Escape','Space','ArrowUp'].includes(e.code))return;
                        e.preventDefault();if(e.repeat)return;
                        if(e.code==='Escape')pause();else if(e.code==='ArrowUp')leap();else if(e.code==='Space')nitro();else shift(e.code==='ArrowLeft'?-1:1);
                    });
                    document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
                    window.addEventListener('blur',pause);
                    window.addEventListener('resize',()=>{resize();if(W)draw()});
                }
                window.FUGA3D&&FUGA3D.boot();resize();draw();hud();board();if(!g.active)g.name=currentUser;trophies();
            }
            function mode(classic){
                pause();
                if(dodgeGame.running&&!dodgeGame.paused)racePause();
                document.getElementById('fugaStage').hidden=classic;
                document.getElementById('thomasDodgeGameCard').hidden=!classic;if(classic&&window.FUGA3D)FUGA3D.dispose();
                document.querySelectorAll('#modeBar button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(classic))));
                if(classic){
                    resizeDodgeCanvas();
                    const cn=arcade('thomasDodgeCanvas');drawThomasDodgeScene(cn.getContext('2d'),cn.width,cn.height,performance.now());
                }else enter();
            }
            return {mode,enter,pause,go,nitro,board,sync,practice};
        })();

        const SATIRICAL_DODGE_QUOTES = [
            '« Pourquoi y’a le mot COOL dans ALCOOL ?! » — Thomas philosophe à Saragosse.',
            'Alerte dossier mariage : évite les bolides, pintes moussantes et pièges en zigzag !',
            'Attrape les orbes 🔵 Bleu et ⭐ Étoile pour faire grimper ton score !',
            'Mode Vice Zaragoza activé : chaque seconde d’esquive fait monter le score.'
        ];

        const dodgeGame = {
            running: false,
            score: 0,
            best: 0,
            playerX: 0.5,
            moveLeft: false,
            moveRight: false,
            obstacles: [],
            spawnTimer: 0,
            roadOffset: 0,
            lastTime: 0,
            rafId: null
        };

        // Le classement ne touche ni aux dépenses ni aux votes.
        const racingKey = 'zaragoza_sprint_1_';
        const arcade = id => document.getElementById(id);
        const offlineBests = new Map();
        const sendingScores = new Set();
        function personalBest(name) {
            let local = 0;
            try { local = Number(localStorage.getItem(racingKey + name)) || 0; } catch {}
            return Math.max(local, offlineBests.get(name) || 0, groupBest(name));
        }
        function groupBest(name) {
            const n = tree.arcade?.sprint1?.[name];
            return Number.isSafeInteger(n) && n > 0 ? n : 0;
        }
        async function sendBest(name) {
            const score = personalBest(name);
            if (!connected || !loaded || sendingScores.has(name) || autoDenied.has('sprint1') || score <= groupBest(name)) return;
            sendingScores.add(name);
            const ok = await writeShared(ref => ref.child('arcade/sprint1/' + name)
                .transaction(old => Math.max(score, Number(old) || 0)), 'sprint1');
            sendingScores.delete(name);
            renderRanks();
            if (ok && personalBest(name) > score) sendBest(name);
        }
        function resumeScores() {
            fuga.sync();
            if (connected && loaded) PARTICIPANTS.forEach(sendBest);
        }
        function renderRanks() {
            const list = arcade('raceRanks');
            if (!list) return;
            const name = dodgeGame.running ? dodgeGame.driver : currentUser;
            arcade('raceDriver').textContent = 'Pilote • ' + name;
            dodgeGame.best = personalBest(name);
            arcade('dodgeGameBest').textContent = dodgeGame.best;
            const racers = PARTICIPANTS.filter(n => groupBest(n)).sort((a,b) => groupBest(b)-groupBest(a));
            const leader = racers[0];
            const gap = groupBest(leader) - groupBest(name);
            arcade('raceGoal').textContent = !leader ? 'Premier pilote à franchir la ligne ?' :
                gap > 0 ? name + ' • encore ' + (gap+1) + ' pts pour doubler ' + leader :
                name + ' en tête. Qui va chercher la couronne ?';
            const unsent = PARTICIPANTS.filter(n => personalBest(n)>groupBest(n));
            arcade('raceStatus').textContent = unsent.length ? 'Record en attente • ' + unsent.join(', ') :
                racers.length + ' / ' + PARTICIPANTS.length + ' pilotes classés';
            list.innerHTML = racers.map((n,i) => {
                const pos = racers.findIndex(p => groupBest(p) === groupBest(n));
                return '<div class="pilotRow '+(n===name?'mine':'')+'"><b>'+(['🥇','🥈','🥉'][pos] || pos+1)+'</b><span>'+esc(n)+'</span><strong>'+groupBest(n).toLocaleString('fr-FR')+' pts</strong></div>';
            }).join('') || '<p class="text-xs text-slate-400">Termine une course pour inscrire ton nom ici.</p>';
        }
        function racePause() {
            const g=dodgeGame;
            if (!g.running) return;
            g.paused=!g.paused;
            g.moveLeft=g.moveRight=false;raceHud();
            arcade('racePause').hidden=!g.paused;
            arcade('dodgeStartBtn').textContent=g.paused?'Reprendre':'Pause';
            if (g.paused) {radio.stop();cancelAnimationFrame(g.rafId)}
            else { g.lastTime=performance.now(); g.rafId=requestAnimationFrame(stepThomasDodgeGame); }
        }
        function nitro() {
            const g=dodgeGame;
            if (!g.running || g.paused || g.charge<3 || g.boost>0) return;
            g.boost=4; g.charge=0; g.msg='NITRO ×2'; g.msgT=1;
            radio.cue('turbo');
        }
        function raceHud() {
            const g=dodgeGame, btn=arcade('nitroBtn');
            btn.disabled=!g.running || g.paused || g.charge<3 || g.boost>0;
            btn.textContent=g.boost>0?'⚡ ×2 • '+Math.ceil(g.boost)+' s':'⚡ Nitro '+(g.charge||0)+'/3';
            const zone=Math.min(2,Math.floor((g.elapsed||0)/30));
            arcade('raceZone').textContent=['El Tubo','Puente de Piedra','Plaza del Pilar'][zone]+' • '+Math.ceil(90-(g.elapsed||0))+' s';
            arcade('raceProgress').style.width=Math.min(100,(g.elapsed||0)/.9)+'%';
        }
        function reward(g,o,pts,word) {
            g.combo=Math.min(5,g.combo+1);
            g.peak=Math.max(g.combo,g.peak);
            if (!g.boost) g.charge=Math.min(3,g.charge+1);
            const gain=pts*g.combo*(g.boost?2:1);
            g.score+=gain; g.msg=word+' +'+gain; g.msgT=.7;
            for(let i=0;i<14;i++){
                const a=i*Math.PI/7;
                g.sparks.push({x:o.x,y:o.y,vx:110*Math.cos(a),vy:110*Math.sin(a),ttl:.38});
            }
            raceHud();
        }
        function setDodgeMove(dir, isDown) {
            if (dir < 0) dodgeGame.moveLeft = Boolean(isDown);
            if (dir > 0) dodgeGame.moveRight = Boolean(isDown);
        }

        // ==========================================
        // 2. TEASER GTA VICE CITY / ZARAGOZA VI (20 SECONDES)
        // ==========================================
        const GTA_LOADING_TIPS = [
            'Astuce chargement : Ne jamais laisser Thomas sans surveillance à El Tubo.',
            'Astuce chargement : « Bleu métal, bleu bite ! » débloque un respect instantané.',
            'Astuce chargement : En Espagne, les tapas arrivent souvent avant la fin du verre.',
            'Astuce chargement : Le podium du karting se gagne au freinage, pas dans les murs.',
            'Astuce chargement : Vérifie toujours le mot COOL dans ALCOOL avant la tournée générale.',
            'Astuce chargement : Señor Roger n’est pas invité au mariage. Il voulait seulement un café.',
            'Astuce chargement : Ne prononce jamais « El Toro » à moins de 10 mètres de Thomas.'
        ];
        let gtaTipIdx = 0;

        function startGtaTeaserAnimation(autoClose = true) {
            if (teaserDismissedByUser) return;
            try { clearInterval(teaserInterval); } catch (e) {}
            try { clearTimeout(teaserAutoCloseTimeout); } catch (e) {}

            const totalDurationMs = autoClose ? 1250 : 20000;
            const stepMs = 250;
            const startTime = Date.now();
            let lastTipTick = 0;

            const bar = document.getElementById('gtaLoadingBarFill');
            const tip = document.getElementById('gtaTeaserTip');
            if (bar) bar.style.width = '5%';

            teaserInterval = setInterval(() => {
                if (teaserDismissedByUser) {
                    clearInterval(teaserInterval);
                    return;
                }
                const elapsed = Date.now() - startTime;
                const pct = Math.min(100, Math.max(5, Math.round((elapsed / totalDurationMs) * 100)));
                if (bar) bar.style.width = `${pct}%`;

                const tipTick = Math.floor(elapsed / 4000);
                if (tipTick > lastTipTick && tip) {
                    lastTipTick = tipTick;
                    gtaTipIdx = (gtaTipIdx + 1) % GTA_LOADING_TIPS.length;
                    tip.textContent = GTA_LOADING_TIPS[gtaTipIdx];
                }

                if (elapsed >= totalDurationMs) {
                    clearInterval(teaserInterval);
                    if (autoClose) {
                        teaserAutoCloseTimeout = setTimeout(() => {
                            if (!teaserDismissedByUser) closeGtaTeaser();
                        }, 300);
                    }
                }
            }, stepMs);
        }

        function openGtaTeaser() {
            teaserDismissedByUser = false;
            document.body.classList.add('teaser-active');
            const existing = document.getElementById('gtaTeaserSplash');
            if (existing) {
                existing.classList.remove('teaser-closed', 'hidden');
                existing.style.display = 'flex';
                existing.style.pointerEvents = 'auto';
            }
            document.querySelectorAll('.permanent-floating-btn').forEach(btn => btn.classList.add('hidden'));
            startGtaTeaserAnimation(false);
        }

        function resizeDodgeCanvas() {
            const canvas = document.getElementById('thomasDodgeCanvas');
            if (!canvas) return;
            const rect = canvas.getBoundingClientRect();
            if (!rect.width) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.round(rect.width * dpr), h = Math.round(rect.height * dpr);
            if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
            dodgeGame.dpr = dpr;
        }

        const GTA_FONT = "'EVG Pricedown','Pricedown','Pricedown Bl', 'Bebas Neue', Impact, sans-serif";

        function dodgeRoad(w, h) {
            const roadW = Math.min(w * 0.74, 440);
            const roadX = (w - roadW) / 2;
            return { roadW, roadX, px: roadX + 26 + dodgeGame.playerX * (roadW - 52), py: h - 62 };
        }
        function dodgeStars() {
            return Math.min(6, 1 + Math.floor((dodgeGame.elapsed || 0) / 12));
        }

        function finishThomasDodgeGame(byPolice, won=false) {
            const g=dodgeGame, driver=g.driver;
            if(won) g.score+=1000+250*g.lives;
            const record=g.score>personalBest(driver);
            arcade('dodgeGameScore').textContent=g.score;
            arcade('dodgeStartBtn').textContent='Rejouer';
            dodgeGame.running = false;
            if (dodgeGame.rafId) { cancelAnimationFrame(dodgeGame.rafId); dodgeGame.rafId = null; }
            dodgeGame.moveLeft = dodgeGame.moveRight = false;
            if(record) {
                offlineBests.set(driver,g.score);
                try { localStorage.setItem(racingKey+driver, String(g.score)); } catch {}
                sendBest(driver);
            }
            renderRanks(); raceHud();
            const overlay = document.getElementById('dodgeGameOverlay');
            const title = document.getElementById('dodgeOverlayTitle');
            const sub = document.getElementById('dodgeOverlaySub');
            if (overlay) overlay.classList.remove('hidden');
            if (title) {
                title.innerHTML = byPolice ? '<img loading="lazy" decoding="async" src="assets/987db937717afb591bd8.webp" alt="BUSTED">' : '<img loading="lazy" decoding="async" src="assets/bfe5e4298c04f53132a4.webp" alt="WASTED">';
                title.className = 'gta-end ' + (byPolice ? 'busted' : 'wasted');
            }
            if(won){title.textContent='Mission accomplie'; title.className='gta-logo-text text-vice-gold text-3xl';}
            const result=won?'Thomas est à l’heure. Les alliances aussi.':byPolice?'La Policía a trouvé le cortège.':'Le constat va finir dans le diaporama du mariage.';
            sub.textContent=driver+' • '+result+' '+g.score+' pts • '+Math.floor(g.elapsed)+' s • combo ×'+g.peak+(record?' • Nouveau record !':'');
            if(won)evgPassed();else radio.cue('death');
        }

        function startThomasDodgeGame() {
            if(dodgeGame.running) return racePause();
            arcade('dodgeStartBtn').textContent='Pause';
            arcade('thomasDodgeCanvas').scrollIntoView?.({block:'center',behavior:'instant'});
            resizeDodgeCanvas();
            Object.assign(dodgeGame, {
                running: true, driver:currentUser, paused:false, combo:0, peak:0, charge:0, warned:false, tick:-1, boost:0, sparks:[], barrier:16, moveLeft:false, moveRight:false, score: 0, elapsed: 0, scoreFrac: 0, playerX: 0.5,
                obstacles: [], spawnTimer: 0.5, lives: 3, safe: 0, shake: 0,
                stars: 1, msg: 'Objectif • Le Pilar', msgT: 1.6, lastTime: performance.now()
            });
            const scoreEl = document.getElementById('dodgeGameScore');
            if (scoreEl) scoreEl.textContent = '0';
            const ticker = document.getElementById('dodgeSatireTicker');
            if (ticker) ticker.textContent = currentUser+' au volant • La Policía vient de repérer le cortège.';
            raceHud(); renderRanks();
            const overlay = document.getElementById('dodgeGameOverlay');
            if (overlay) overlay.classList.add('hidden');
            radio.start();radio.cue('introRace');
            if (dodgeGame.rafId) cancelAnimationFrame(dodgeGame.rafId);
            dodgeGame.rafId = requestAnimationFrame(stepThomasDodgeGame);
        }

        function spawnDodgeObstacle(w, h) {
            const { roadW, roadX } = dodgeRoad(w, h);
            const roll = Math.random();
            const police = 0.12 + dodgeStars() * 0.035;
            let type;
            if (roll < 0.08) type = 'blueOrb';
            else if (roll < 0.15) type = 'starBonus';
            else if (roll < 0.30) type = 'cash';
            else if (roll < 0.30 + police) type = 'police';
            else if (roll < 0.78) type = 'car';
            else if (roll < 0.90) type = 'beer';
            else type = 'dossier';
            if(type==='police')radio.cue('police');
            const isCar = type === 'car' || type === 'police';
            const x = roadX + 28 + Math.random() * (roadW - 56);
            const colors = ['#00f0ff', '#ffd166', '#9d4edd', '#ff7b00', '#34d399'];
            dodgeGame.obstacles.push({
                type, x, y: -70, phase: Math.random() * 6,
                w: isCar ? 38 : 32, h: isCar ? 68 : 36,
                vy: (type === 'police' ? 215 : 165) + Math.min(260, dodgeGame.elapsed * 4) + Math.random() * 50,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }

        function drawDodgeCar(ctx, color, kind, blink) {
            ctx.fillStyle = 'rgba(0,0,0,.45)';
            ctx.beginPath(); ctx.roundRect(-16, -28, 40, 68, 12); ctx.fill();
            ctx.fillStyle = '#050505';
            [[-22, -24], [15, -24], [-22, 12], [15, 12]].forEach(([x, y]) => ctx.fillRect(x, y, 7, 16));
            ctx.fillStyle = kind === 'police' ? '#f1f5f9' : color;
            ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.roundRect(-19, -34, 38, 68, 11); ctx.fill(); ctx.stroke();
            if (kind === 'police') { ctx.fillStyle = '#111827'; ctx.fillRect(-18, -30, 36, 15); ctx.fillRect(-18, 18, 36, 12); }
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(-14, -13, 28, 33, 7); ctx.fill();
            const player = kind === 'player';
            ctx.fillStyle = player ? '#fff7c2' : '#ef4444';
            ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 12;
            const ly = player ? -33 : 28;
            ctx.fillRect(-15, ly, 8, 5); ctx.fillRect(7, ly, 8, 5);
            if (kind === 'police') {
                ctx.fillStyle = blink ? '#ff1f3d' : '#2563ff'; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 26;
                ctx.fillRect(-13, -2, 13, 8);
                ctx.fillStyle = blink ? '#2563ff' : '#ff1f3d';
                ctx.fillRect(0, -2, 13, 8);
            }
            ctx.shadowBlur = 0;
            if (player) {
                ctx.fillStyle = '#3b2415'; ctx.fillRect(-11, -9, 22, 25);
                ctx.fillStyle = '#fcd34d'; ctx.beginPath(); ctx.arc(-4, 3, 8, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#000'; ctx.fillRect(-10, -1, 5, 3); ctx.fillRect(-3, -1, 5, 3);
                ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(8, 11, 5, 0, Math.PI * 2); ctx.fill();
            }
        }

        function drawDodgePalm(ctx, x, y, dir) {
            ctx.save(); ctx.translate(x, y);
            ctx.strokeStyle = '#05010c'; ctx.lineCap = 'round'; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(0, 60); ctx.quadraticCurveTo(10 * dir, 20, 4 * dir, -25); ctx.stroke();
            ctx.lineWidth = 5;
            [[-38, -30], [-30, -55], [0, -66], [32, -54], [42, -26]].forEach(([lx, ly]) => {
                ctx.beginPath(); ctx.moveTo(4 * dir, -25); ctx.quadraticCurveTo(lx * .55, ly - 14, lx, ly + 8); ctx.stroke();
            });
            ctx.restore();
        }

        function drawThomasDodgeScene(ctx, cw, ch, nowMs = 0) {
            const k = dodgeGame.dpr || 1, w = cw / k, h = ch / k;
            const g = dodgeGame;
            ctx.save();
            ctx.setTransform(k, 0, 0, k, 0, 0);
            if (g.shake > 0) ctx.translate((Math.random() - .5) * 14 * g.shake, (Math.random() - .5) * 14 * g.shake);
            const sky = ctx.createLinearGradient(0, 0, 0, h);
            sky.addColorStop(0, '#2a0845'); sky.addColorStop(.5, '#a8226e'); sky.addColorStop(1, '#ff7b39');
            ctx.fillStyle = sky; ctx.fillRect(-20, -20, w + 40, h + 40);

            const { roadW, roadX, px, py } = dodgeRoad(w, h);
            ctx.fillStyle = '#15111f'; ctx.fillRect(roadX, -20, roadW, h + 40);
            ctx.shadowBlur = 16;
            ctx.fillStyle = ctx.shadowColor = '#ff2a85'; ctx.fillRect(roadX - 4, -20, 4, h + 40);
            ctx.fillStyle = ctx.shadowColor = '#00f0ff'; ctx.fillRect(roadX + roadW, -20, 4, h + 40);
            ctx.shadowBlur = 0;
            const t = g.running ? g.elapsed*1000 : 0;
            ctx.strokeStyle = 'rgba(255,209,102,.7)'; ctx.lineWidth = 3;
            ctx.setLineDash([26, 26]); ctx.lineDashOffset = -(t * .26 % 52);
            [1 / 3, 2 / 3].forEach(f => { ctx.beginPath(); ctx.moveTo(roadX + roadW * f, -20); ctx.lineTo(roadX + roadW * f, h + 20); ctx.stroke(); });
            ctx.setLineDash([]);
            const off = t * .14 % 170;
            for (let y = -110 + off; y < h + 110; y += 170) {
                drawDodgePalm(ctx, Math.max(14, roadX / 2), y, 1);
                drawDodgePalm(ctx, w - Math.max(14, roadX / 2), y + 80, -1);
            }

            if(g.running){
                ctx.save();
                if(g.elapsed>=30){
                    ctx.fillStyle=g.elapsed<60?'#00679f99':'#29004299';
                    ctx.fillRect(0,0,roadX-4,h);ctx.fillRect(roadX+roadW+4,0,roadX-4,h);
                    for(let y=t*.22%65;y<h;y+=65){
                        ctx.fillStyle=g.elapsed<60?'#7feeff':'#ffc554';
                        ctx.fillRect(roadX-14,y,6,18);ctx.fillRect(roadX+roadW+8,y,6,18);
                    }
                }
                if(g.warned){
                    const x=roadX+roadW*(g.openLane+.5)/3;
                    ctx.fillStyle='#22ffae30';ctx.fillRect(x-roadW/6,0,roadW/3,h);
                    ctx.strokeStyle='#4effc5';ctx.lineWidth=4;
                    for(let y=72;y<h-80;y+=64){ctx.beginPath();ctx.moveTo(x-11,y+10);ctx.lineTo(x,y);ctx.lineTo(x+11,y+10);ctx.stroke()}
                }
                if(g.boost>0){
                    ctx.shadowColor='#00f0ff';ctx.shadowBlur=15;ctx.fillStyle='#8effff';
                    for(const dir of [-1,1]){
                        ctx.beginPath();ctx.moveTo(px+dir*6,py+27);ctx.lineTo(px+dir*15,py+27);ctx.lineTo(px+dir*11,py+56+8*Math.sin(t*.04));ctx.fill();
                    }
                    ctx.strokeStyle='#45e7ff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(px,py,28,44,0,0,Math.PI*2);ctx.stroke();
                }
                for(const p of g.sparks){ctx.globalAlpha=p.ttl/.38;ctx.fillStyle='#ffd166';ctx.fillRect(p.x,p.y,4,4)}
                ctx.restore();
            }
            const blink = Math.floor(nowMs / 160) % 2 === 0;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            (g.obstacles || []).forEach(o => {
                ctx.save(); ctx.translate(o.x, o.y);
                if (o.type === 'car' || o.type === 'police') {
                    ctx.rotate(Math.PI);
                    drawDodgeCar(ctx, o.color, o.type, blink);
                } else {
                    const icon = { blueOrb: '🔵', starBonus: '⭐', cash: '💵', beer: '🍺', dossier: '💍' }[o.type];
                    if (['blueOrb', 'starBonus', 'cash'].includes(o.type)) {
                        ctx.shadowColor = o.type === 'cash' ? '#34d399' : '#fff'; ctx.shadowBlur = 20;
                        const sc = 1 + Math.sin(nowMs / 140 + o.phase) * .12; ctx.scale(sc, sc);
                    }
                    ctx.font = '32px sans-serif'; ctx.fillText(icon, 0, 0);
                }
                ctx.restore();
            });

            if (!(g.safe > 0 && Math.floor(nowMs / 100) % 2)) {
                ctx.save(); ctx.translate(px, py);
                ctx.rotate(((g.moveRight ? 1 : 0) - (g.moveLeft ? 1 : 0)) * .12);
                drawDodgeCar(ctx, '#ff2a85', 'player', blink);
                ctx.restore();
            }

            if (g.running) {
                ctx.textAlign='left';ctx.font='bold 12px Inter,sans-serif';ctx.fillStyle='#fff';
                ctx.fillText('COMBO ×'+Math.max(1,g.combo),12,39);
                // Radar des patrouilles à l’approche.
                ctx.save();ctx.translate(31,h-38);ctx.beginPath();ctx.arc(0,0,26,0,Math.PI*2);
                ctx.fillStyle='#080916dc';ctx.fill();ctx.strokeStyle='#58edef';ctx.lineWidth=1.5;ctx.stroke();ctx.clip();
                ctx.fillStyle='#ffffff33';ctx.fillRect(-13,-26,1,52);ctx.fillRect(13,-26,1,52);
                ctx.fillStyle='#fff';ctx.fillRect((g.playerX-.5)*26-2,14,5,6);
                for(const o of g.obstacles) if(o.type==='police'){
                    ctx.fillStyle=blink?'#ff3e67':'#489aff';ctx.fillRect((o.x-w/2)*32/roadW-2,16+(o.y-py)*40/h,5,5);
                }
                ctx.restore();
                ctx.textBaseline = 'top';
                ctx.textAlign = 'right';
                ctx.font = '20px sans-serif';
                for (let i = 0; i < 6; i++) {
                    ctx.fillStyle = i < g.stars ? '#ffd166' : 'rgba(255,255,255,.25)';
                    ctx.fillText('★', w - 10 - (5 - i) * 19, 8);
                }
                ctx.font = '26px ' + GTA_FONT;
                ctx.lineWidth = 4; ctx.strokeStyle = '#000'; ctx.lineJoin = 'round';
                const cash = '$' + String(g.score).padStart(6, '0');
                ctx.strokeText(cash, w - 10, 32); ctx.fillStyle = '#5ee07a'; ctx.fillText(cash, w - 10, 32);
                ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(10, 10, 96, 14);
                ctx.fillStyle = g.lives > 1 ? '#22c55e' : '#ef4444'; ctx.fillRect(12, 12, 92 * g.lives / 3, 10);
                if (g.msgT > 0) {
                    ctx.textAlign = 'center';
                    ctx.globalAlpha = Math.min(1, g.msgT * 2);
                    let size = 38;
                    ctx.font = size + 'px ' + GTA_FONT;
                    size = Math.min(size, size * (w - 30) / ctx.measureText(g.msg).width);
                    ctx.font = size + 'px ' + GTA_FONT;
                    ctx.lineWidth = 6;
                    ctx.strokeText(g.msg, w / 2, h * .26);
                    ctx.fillStyle = '#ffd166'; ctx.fillText(g.msg, w / 2, h * .26);
                    ctx.globalAlpha = 1;
                }
            }
            ctx.restore();
        }

        function stepThomasDodgeGame(now) {
            const g = dodgeGame;
            if (!g.running || g.paused) return;
            const canvas = document.getElementById('thomasDodgeCanvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            const dt = Math.max(0, Math.min(0.05, (now - g.lastTime) / 1000));
            g.lastTime = now;
            g.elapsed = Math.min(90,g.elapsed+dt);
            g.boost=Math.max(0,g.boost-dt);
            if(Math.floor(g.elapsed*10)!==g.tick){g.tick=Math.floor(g.elapsed*10);raceHud();}
            for(const p of g.sparks){p.x+=p.vx*dt;p.y+=p.vy*dt;p.ttl-=dt}
            g.sparks=g.sparks.filter(p=>p.ttl>0);
            g.safe = Math.max(0, g.safe - dt);
            g.shake = Math.max(0, g.shake - dt * 3);
            g.msgT = Math.max(0, g.msgT - dt);
            if (dodgeStars() > g.stars) {
                g.stars = dodgeStars();
                g.msg = g.stars === 6 ? '6 ÉTOILES !' : 'RECHERCHÉ ' + g.stars + ' ÉTOILES';
                g.msgT = 1.6;
            }
            if (g.moveLeft) g.playerX -= 0.95 * dt;
            if (g.moveRight) g.playerX += 0.95 * dt;
            g.playerX = Math.max(0, Math.min(1, g.playerX));

            const k = g.dpr || 1, w = canvas.width / k, h = canvas.height / k;
            if(g.elapsed>=g.barrier-2.8 && !g.warned){
                g.warned=true;g.openLane=Math.floor(Math.random()*3);
                g.msg='Barrage • '+['Gauche','Centre','Droite'][g.openLane];g.msgT=2;
                arcade('dodgeSatireTicker').textContent=['Radio Fuga • Contrôle à la sortie du bar !','Les témoins ont vendu la mèche.','Alerte sur le pont de pierre !','Le cortège est repéré.','Dernier barrage avant la mairie !','Le maire commence à s’impatienter…'][Math.round((g.barrier-16)/14)];
                radio.cue('police');
            }
            if(g.elapsed>=g.barrier){
                const {roadX,roadW}=dodgeRoad(w,h);
                const lane=roadW/3;
                for(let j=0;j<3;j++) if(j!==g.openLane){
                    const count=Math.max(1,Math.round(lane/49));
                    for(let n=0;n<count;n++)g.obstacles.push({type:'police',x:roadX+lane*(j+(n+.5)/count),y:-48,vy:225+g.stars*17,w:38,h:68,phase:0,color:'#fff'});
                }
                g.barrier+=14;g.warned=false;g.spawnTimer=1.25;
            }
            if(g.warned)g.spawnTimer=1;
            g.spawnTimer -= dt;
            if (g.spawnTimer <= 0) {
                spawnDodgeObstacle(w, h);
                g.spawnTimer = Math.max(0.4, 0.9 - g.elapsed * 0.008);
            }
            const { px, py } = dodgeRoad(w, h);
            let dead = null;
            g.obstacles = g.obstacles.filter(o => {
                o.y += o.vy * dt;
                if(!dead && !o.passed && o.y>py+55 && (o.type==='police'||o.type==='car')){
                    o.passed=true;
                    const gap=Math.abs(o.x-px);
                    if(gap>=32 && gap<52 && !g.safe) reward(g,o,60,'Au millimètre');
                }
                if (!dead && Math.abs(o.x - px) < o.w * 0.42 + 15 && Math.abs(o.y - py) < o.h * 0.42 + 26) {
                    if (o.type === 'blueOrb') {
                        reward(g,o,35,'Bleu'); syncAdd('bleuBiteCount', 1); radio.cue('blue');
                        g.msg = 'BLEU BITE !'; g.msgT = 1; return false;
                    }
                    if (o.type === 'starBonus') {
                        reward(g,o,50,'Respect'); syncAdd('respectBonus', 25); radio.cue('passed');
                        g.msg = 'RESPECT +'; g.msgT = 1; return false;
                    }
                    if (o.type === 'cash') { reward(g,o,100,'Butin'); return false; }
                    if(g.boost>0){reward(g,o,40,'Passage en force');return false;}
                    if (g.safe > 0) return false;
                    g.combo=0;g.msg='Carrosserie −1';g.msgT=.7;
                    g.lives -= 1; g.safe = 1.3; g.shake = 1;
                    if (navigator.vibrate) navigator.vibrate(120);
                    if (g.lives <= 0) dead = o.type;
                    return false;
                }
                return o.y < h + 90;
            });

            g.scoreFrac += dt * (g.boost ? 24 : 12);
            const gained = Math.floor(g.scoreFrac);
            g.score += gained;
            g.scoreFrac -= gained;
            const scoreEl = document.getElementById('dodgeGameScore');
            if (scoreEl) scoreEl.textContent = String(g.score);

            drawThomasDodgeScene(ctx, canvas.width, canvas.height, now);
            if (dead) { finishThomasDodgeGame(dead === 'police'); return; }
            if(g.elapsed>=90){finishThomasDodgeGame(false,true);return;}
            g.rafId = requestAnimationFrame(stepThomasDodgeGame);
        }

        function initThomasDodgeControls() {
            const bestEl = document.getElementById('dodgeGameBest');
            if (bestEl) bestEl.textContent = String(dodgeGame.best);
            resizeDodgeCanvas();

            const canvas = document.getElementById('thomasDodgeCanvas');
            if (canvas) {
                const ctx = canvas.getContext('2d');
                if (ctx) drawThomasDodgeScene(ctx, canvas.width, canvas.height, 0);

                const updateFromClientX = (clientX) => {
                    const rect = canvas.getBoundingClientRect();
                    if (!rect.width) return;
                    if(dodgeGame.paused)return;
                    const {roadX,roadW}=dodgeRoad(rect.width,rect.height);
                    const ratio = (clientX-rect.left-roadX-26)/Math.max(1,roadW-52);
                    dodgeGame.playerX = Math.max(0, Math.min(1, ratio));
                };

                canvas.addEventListener('pointerdown', (e) => {
                    if (!dodgeGame.running || dodgeGame.paused) return;
                    canvas.setPointerCapture?.(e.pointerId);
                    updateFromClientX(e.clientX);
                });
                canvas.addEventListener('pointermove', (e) => {
                    if (!dodgeGame.running) return;
                    if (e.buttons > 0 || e.pointerType === 'touch') {
                        updateFromClientX(e.clientX);
                    }
                });
            }

            document.addEventListener('visibilitychange',()=>{if(document.hidden&&dodgeGame.running&&!dodgeGame.paused)racePause()});
            window.addEventListener('keydown', (e) => {
                if(document.getElementById("thomasDodgeGameCard").hidden||!dodgeGame.running || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
                if(e.key==='Escape'&&!e.repeat)return racePause();
                if(dodgeGame.paused)return;
                if(e.code==='Space'){e.preventDefault();if(!e.repeat)nitro();return;}
                if(e.key==='ArrowLeft'||e.key==='ArrowRight')e.preventDefault();
                if (!dodgeGame.running) return;
                if (e.key === 'ArrowLeft') setDodgeMove(-1, true);
                if (e.key === 'ArrowRight') setDodgeMove(1, true);
            });
            window.addEventListener('keyup', (e) => {
                if (!dodgeGame.running) return;
                if (e.key === 'ArrowLeft') setDodgeMove(-1, false);
                if (e.key === 'ArrowRight') setDodgeMove(1, false);
            });
            window.addEventListener('resize', () => {
                resizeDodgeCanvas();
                if (!dodgeGame.running && canvas) {
                    const ctx = canvas.getContext('2d');
                    if (ctx) drawThomasDodgeScene(ctx, canvas.width, canvas.height, 0);
                }
            });
        }

        // ==========================================
        // 2B. SOUNDBOARD, MP3, SIRÈNE
        // ==========================================
        const SOUNDBOARD_ITEMS = [
{"id":"bambino","label":"OSS 117 : Bambino","file":"oss117-bambino.mp3","cat":"culte"},{"id":"empire","label":"OSS 117 : À notre empire colonial","file":"oss117-empire-colonial.mp3","cat":"culte"},{"id":"fermerossa","label":"OSS 117 : Mais il va la fermer","file":"oss117-fermer-sa-gueule.mp3","cat":"clash"},{"id":"tonpasse","label":"Tenue de soirée : On l’connaît ton passé","file":"tenue-de-soiree-ton-passe.mp3","cat":"clash"},{"id":"tenuejvais","label":"Tenue de soirée : J’vais t’…","file":"tenue-de-soiree-jvais.mp3","cat":"clash"},{"id":"menfin","label":"Tenue de soirée : M’enfin","file":"tenue-de-soiree-menfin.mp3","cat":"culte"},{"id":"viensboire","label":"Viens boire un p’tit coup","file":"viens-boire-un-ptit-coup.mp3","cat":"alcool"},{"id":"jaimeboire","label":"J’aime bien boire","file":"jaime-bien-boire.mp3","cat":"alcool"},
{"id": "aqua", "label": "Aquapute", "file": "aquapute.mp3", "cat": "culte"},
{"id": "monsieur", "label": "C’est moi, je suis un monsieur", "file": "cest-moi-je-suis-un-monsieur.mp3", "cat": "culte"},
{"id": "melange", "label": "Et je mélange · Kaaris", "file": "et-je-melange-kaaris.mp3", "cat": "culte"},
{"id": "pasbien", "label": "Pas bien, Monsieur · Damiens", "file": "francois-damiens-pas-bien-mr.mp3", "cat": "culte"},
{"id": "hydro", "label": "Hydropute", "file": "hydropute.mp3", "cat": "culte"},
{"id": "casse", "label": "Il nous casse les couilles", "file": "il-nous-casse-les-couilles.mp3", "cat": "culte"},
{"id": "octoalk", "label": "Octopute · Alkpote", "file": "octopute-alkpote.mp3", "cat": "culte"},
{"id": "octo", "label": "Octopute", "file": "octopute.mp3", "cat": "culte"},
{"id": "presente", "label": "Présentez-vous !", "file": "presentez-vous.mp3", "cat": "culte"},
{"id": "vald", "label": "Pute pute · Vald & Alkpote", "file": "pute-pute-vald-alkapote.mp3", "cat": "culte"},
{"id": "refgitan", "label": "Réf gitan", "file": "ref-gitan.mp3", "cat": "culte"},
{"id": "malentendu", "label": "Sur un malentendu, ça peut marcher", "file": "sur-un-malentendu-ca-peut-marcher.mp3", "cat": "culte"},
{"id": "dalle", "label": "T’as la dalle et t’as envie de ken", "file": "ta-la-dalle-et-ta-envie-de-ken.mp3", "cat": "culte"},
{"id": "tchoin", "label": "Tchoin tchoin tchoin", "file": "tchoin-tchoin-tchoin.mp3", "cat": "culte"},
            { id: 'bleubite', label: 'Bleu Métal, Bleu Bite', cat: 'alcool', file: 'bleu-bite.mp3', freq: 520 },
            { id: 'alcoolcool', label: 'Mot Cool dans Alcool', cat: 'alcool', file: 'lalcool-cest-pas-cool.mp3', freq: 440 },
            { id: 'sardines', label: 'Les Sardines', cat: 'alcool', file: 'les-sardines.mp3', freq: 587 },
            { id: 'vendredibleu', label: 'Vendredi Bleu Chicandier', cat: 'alcool', file: 'vendredi-apres-midi-bleu-chicandier.mp3', freq: 494 },
            { id: 'couscous', label: 'Couscous Merguez', cat: 'alcool', file: 'couscous-merguez.mp3', freq: 392 },
            { id: 'branlette', label: 'Branlette Collective', cat: 'alcool', file: 'je-propose-une-branlette-collective.mp3', freq: 349 },
            { id: 'fumer', label: 'Mais Vous Fumez Monsieur', cat: 'alcool', file: 'mais-vous-fumez-monsieur.mp3', freq: 415 },

            { id: 'gtasan', label: 'GTA San Andreas Intro', cat: 'gta', file: 'gta-san-andreas-abertura-oficial.mp3', freq: 330 },
            { id: 'gta6wasted', label: 'GTA VI Wasted', cat: 'gta', file: 'gta-6-wasted-sound.mp3', freq: 196 },
            { id: 'gtavdeath', label: 'GTA V Death', cat: 'gta', file: 'gta-v-death-sound-effect-102.mp3', freq: 165 },
            { id:'policia', label:'Sirène Policía', cat:'gta', file:'sirene-da-policia-militar.mp3',freq:680 },
            { id: 'ahshit', label: 'Ah Shit Here We Go Again', cat: 'gta', file: 'y2mate_OQnyD9i.mp3', freq: 293 },
            { id: 'mission', label: 'Mission Passed Respect+', cat: 'gta', file: 'mission-passed.mp3', freq: 659 },

            { id: 'perpignan', label: 'Perpignan Saint-Germain', cat: 'sport', file: 'perpignan-saint-germain.mp3', freq: 523 },
            { id: 'messi', label: 'Encara Messi Gol', cat: 'sport', file: 'gol-messi-vs-getafe-narrat-per-puyal-full-hd-1080p-audiotrimmer.mp3', freq: 698 },
            { id: 'mbappe', label: 'Mbappé Football Changé', cat: 'sport', file: 'mbappe-le-football-il-a-change.mp3', freq: 466 },
            { id: 'nulgermin', label: 'Nul Nul Germain', cat: 'sport', file: 'nul-nul-germain.mp3', freq: 247 },
            { id: 'paszinedine', label: 'Pas Ça Zinédine', cat: 'sport', file: 'pas_ca_zinedine_ok.mp3', freq: 311 },
            { id: 'siuuuu', label: 'Siuuuuu !', cat: 'sport', file: 'suuuuuuuuuuuuu.mp3', freq: 784 },

            { id: 'outusors', label: 'Où Tu Sors ou Je Te Sors', cat: 'culte', file: 'francois-damiens-ou-tu-sors-ou-je-te-sors.mp3', freq: 370 },
            { id: 'riredamiens', label: 'Rire François Damiens', cat: 'culte', file: 'francois-damiens-rire-real.mp3', freq: 622 },
            { id: 'terminebonsoir', label: 'Terminé Bonsoir Damiens', cat: 'culte', file: 'termine-bonsoir-francois-damiens.mp3', freq: 277 },
            { id: 'jacquouille', label: 'Jacquouille La Fripouille', cat: 'culte', file: 'jacquouille-la-fripouille.mp3', freq: 440 },
            { id: 'poulardes', label: 'Où Sont Les Poulardes', cat: 'culte', file: 'les-visiteurs-ou-sont-les-poulardes.mp3', freq: 493 },
            { id: 'merdasse', label: 'C’est De La Merdasse', cat: 'culte', file: 'les-visiteurs-la-merdasse.mp3', freq: 220 },
            { id: 'toctoc', label: 'Toc Toc Qui Frappe', cat: 'culte', file: 'toc-toc-on-frappe-a-ma-porte.mp3', freq: 554 },
            { id: 'zizi', label: 'Tu Veux Mon Zizi', cat: 'culte', file: 'tu-veux-mon-zizi_jwdSTZd.mp3', freq: 659 },
            { id: 'patrick', label: 'Patrick Sébastien Échangistes', cat: 'culte', file: 'sans-titre_rXyNcXc.mp3', freq: 392 },
            { id: 'leboeuf', label: 'Franck Leboeuf Voiture', cat: 'culte', file: 'salut-cest-frank-leboeuf-complet.mp3', freq: 330 },
            { id: 'bismillah', label: 'Bismillah Le Soir', cat: 'culte', file: 'bismillah-le-soir.mp3', freq: 261 },
            { id: 'prejent', label: 'Préjent !', cat: 'culte', file: 'mathieu-mateya-prejent.mp3', freq: 587 },
            { id: 'maladetoi', label: 'T’es Malade Toi', cat: 'culte', file: 'tes_malade_toi.mp3', freq: 349 },
            { id: 'courir', label: 'Je Vais Te Faire Courir', cat: 'culte', file: 'je-vais-te-faire-courrir-pd.mp3', freq: 415 },

            { id: 'benvoyons', label: 'Ben Voyons Zemmour', cat: 'clash', file: '_ben-voyons_-eric-zemmour.mp3', freq: 311 },
            { id: 'ohbizarre', label: 'Oh Comme C’est Bizarre', cat: 'clash', file: 'zemmour-oh-comme-cest-bizarre.mp3', freq: 466 },
            { id: 'cestbizarre', label: 'C’est Bizarre', cat: 'clash', file: 'zemmour-cest-bizzare.mp3', freq: 440 },
            { id: 'macron', label: 'For Sure Macron', cat: 'clash', file: 'for-sure-macron.mp3', freq: 370 },
            { id: 'fermephys', label: 'Ferme-La Physiquement', cat: 'clash', file: 'ferme-la-physiquement.mp3', freq: 233 },
            { id: 'fermegitan', label: 'Ferme Ta Gueule Gitan', cat: 'clash', file: 'ferme-ta-geule-gitan.mp3', freq: 207 },
            { id: 'tagueule', label: 'Ta Gueule !', cat: 'clash', file: 'ta-gueule_6iavH8Q.mp3', freq: 196 },
            { id: 'henninul', label: 'Henni T’es Nul', cat: 'clash', file: 'henni-tes-nul_jb1Jn8Z.mp3', freq: 261 },
            { id: 'romanos', label: 'Dehors Les Romanos', cat: 'clash', file: 'dehors-les-romanos.mp3', freq: 293 },
            { id: 'moigitan', label: 'Moi Gitan', cat: 'clash', file: 'moi-gitantech_c0eRdQf.mp3', freq: 493 },
            { id: 'germany', label: 'Germany March', cat: 'clash', file: 'germany-march.mp3', freq: 220 },
            { id: 'kaaris', label: 'Kaaris', cat: 'clash', file: 'kaaris-je-vais-tenculer.mp3', freq: 180 },
            { id: 'risitas', label: 'El Risitas (le rire)', cat: 'culte', file: 'el-risitas-funniest-laugh.mp3', freq: 330 },
            { id: 'eddy', label: 'Eddy Malou', cat: 'culte', file: 'eddy-malou-final.mp3', freq: 260 },
            { id: 'republique', label: 'La République, c’est moi', cat: 'clash', file: 'la-republique-cest-moi-jlmelenchon.mp3', freq: 240 },
            { id: 'zemmour', label: 'Avec mes abonnés', cat: 'clash', file: 'la-chui-avec-mes-abonnes-zemmour.mp3', freq: 200 },
            { id: 'finkielkraut', label: 'Taisez-vous', cat: 'clash', file: 'finkielkraut-taisez-vous.mp3', freq: 210 },
            { id: 'un-deux-trois', label: 'Le 123', cat: 'culte', file: '123.mp3', freq: 300 },
            { id: 'papacito', label: 'Papacito : Daronne', cat: 'clash', file: 'papacito-daronne.mp3', freq: 190 }
        ];


        let currentAudioEl = null;
        let soundCategoryFilter = 'all';

        function normalizeSoundKey(name) {
            return String(name || '')
                .toLowerCase()
                .replace(/\.[^/.]+$/, '')
                .replace(/_\d+$/, '')
                .replace(/[^a-z0-9]/g, '');
        }

        // Clé commune à cette édition. Ne pas publier le fichier sur une URL publique.
        const mediaSecret = 'CYqzGLxh7BXx1pH0MLoEmGGJh+BM0u/CXndUdDI2KBg=';
        const mediaIndex = new Map(), audioLinks = new Map(), mediaCache = new Map();
        const MiB = 1048576;
        let mediaDB, mediaReady=false, mediaKey, portrait='', audioTicket=0;
        const enc = new TextEncoder();
        function b64(bytes) {
            let str='';
            for(let i=0;i<bytes.length;i+=16384) str+=String.fromCharCode(...bytes.subarray(i,i+16384));
            return btoa(str);
        }
        const un64 = str => Uint8Array.from(atob(str),c=>c.charCodeAt(0));
        async function protect(bytes,path) {
            const iv=crypto.getRandomValues(new Uint8Array(12));
            const out=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(path)},mediaKey,bytes);
            return b64(iv)+b64(new Uint8Array(out));
        }
        function unlock(str,path) {
            if(typeof str!=='string'||str.length>12*MiB) throw Error('Fichier absent ou trop lourd');
            return crypto.subtle.decrypt({name:'AES-GCM',iv:un64(str.slice(0,16)),additionalData:enc.encode(path)},mediaKey,un64(str.slice(16)));
        }
        const mediaFormats={'image/jpeg':'jpg','video/mp4':'mp4','video/webm':'webm','video/quicktime':'mov','audio/mpeg':'mp3','audio/mp4':'m4a','audio/wav':'wav','audio/ogg':'ogg','audio/webm':'webm','audio/aac':'aac'};
        function mediaInfo(message) {
            for(const id of ['audioInfo','albumInfo']) document.getElementById(id).textContent=message;
        }
        function mediaVolume(){return [...mediaIndex.values()].reduce((s,m)=>s+m.size,0)}
        function mediaSummary(){mediaInfo(mediaIndex.size+' média(s) • '+(mediaVolume()/MiB).toFixed(1)+' Mo sur 180 Mo dans l’appli')}
        function sortedMedia(){return [...mediaIndex.values()].sort((a,b)=>b.at-a.at||a.id.localeCompare(b.id))}
        async function initMedia(){
            try {
                if(!window.crypto?.subtle) throw Error('HTTPS requis');
                mediaKey=await crypto.subtle.importKey('raw',un64(mediaSecret),'AES-GCM',false,['encrypt','decrypt']);
                mediaDB=firebase.database().ref('evgMedia01');
                let epoch=0;
                mediaDB.child('index').on('value',async snap=>{
                    const rev=++epoch, next=new Map();
                    let unreadable=0;
                    for(const [id,str] of Object.entries(snap.val()||{})){
                        if(rev!==epoch)return;
                        if(!/^m_[a-f0-9]{32}$/.test(id)||typeof str!=='string'||str.length>200000){unreadable++;continue}
                        try {
                            const prev=mediaIndex.get(id);
                            const m=prev?.cipher===str?prev:JSON.parse(new TextDecoder().decode(await unlock(str,'index/'+id)));
                            if(!Object.hasOwn(mediaFormats,m.mime)||!(m.size>0&&m.size<=8*MiB)||!['audio','photo','video','avatar'].includes(m.kind))throw Error();
                            next.set(id,{...m,id,cipher:str});
                        }catch{unreadable++}
                    }
                    if(rev!==epoch)return;
                    for(const id of mediaIndex.keys()) if(!next.has(id)) releaseMedia(id);
                    mediaIndex.clear();next.forEach((v,k)=>mediaIndex.set(k,v));
                    mediaReady=true;
                    renderMedia();
                    if(unreadable)mediaInfo(unreadable+' média(s) illisible(s). Vérifie la version de l’appli.');
                },()=>{mediaReady=false;mediaInfo('Lecture refusée pour les médias.')});
            }catch{mediaInfo('Médias indisponibles. Ouvre cette version en HTTPS.')}
        }
        function releaseMedia(id){
            const entry=mediaCache.get(id);
            if(entry?.url)URL.revokeObjectURL(entry.url);
            mediaCache.delete(id);
            document.getElementById('tile_'+id)?.remove();
        }
        async function mediaURL(id){
            const m=mediaIndex.get(id);
            if(!m)throw Error('Média supprimé');
            if(mediaCache.has(id))return mediaCache.get(id).promise;
            const entry={};
            entry.promise=(async()=>{
                try {
                    const snap=await mediaDB.child('files/'+id).once('value');
                    const chunks=snap.val();
                    if(!chunks||typeof chunks!=='object')throw Error('Média absent');
                    const count=Math.ceil((16+4*Math.ceil((m.size+16)/3))/MiB);
                    const payload=Array.from({length:count},(_,i)=>chunks['part'+i]).join('');
                    const bytes=await unlock(payload,'files/'+id);
                    if(bytes.byteLength!==m.size||!mediaIndex.has(id))throw Error('Fichier incomplet');
                    entry.url=URL.createObjectURL(new Blob([bytes],{type:m.mime}));
                    return entry.url;
                }catch(e){mediaCache.delete(id);throw e}
            })();
            mediaCache.set(id,entry);return entry.promise;
        }
        function makeImage(file,side,quality){
            return new Promise((resolve,reject)=>{
                const img=new Image(),url=URL.createObjectURL(file);
                img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('Image illisible. Essaie un JPEG.'))};
                img.onload=()=>{
                    URL.revokeObjectURL(url);
                    try {
                        const ratio=Math.min(1,side/Math.max(img.width,img.height)), c=document.createElement('canvas');
                        c.width=Math.max(1,Math.round(img.width*ratio));c.height=Math.max(1,Math.round(img.height*ratio));
                        c.getContext('2d').drawImage(img,0,0,c.width,c.height);
                        c.toBlob(b=>b?resolve(b):reject(Error('Image invalide')),'image/jpeg',quality);
                    }catch{reject(Error('Image illisible'))}
                };img.src=url;
            });
        }
        async function publishMedia(file,kind,caption,author){
            if(!connected||!mediaReady)throw Error('Attends la connexion aux médias.');
            let mime=file.type.toLowerCase(),thumb='',slot='',blob=file;
            if(kind==='photo'||kind==='avatar'){
                if(!['image/jpeg','image/webp','image/png','image/gif','image/heic','image/heif','image/avif'].includes(mime)||file.size>30*MiB)throw Error('Image non prise en charge ou supérieure à 30 Mo.');
                blob=await makeImage(file,kind==='avatar'?640:1920,.89);
                thumb=b64(new Uint8Array(await (await makeImage(blob,240,.7)).arrayBuffer()));
                mime='image/jpeg';
            }else if(kind==='audio'){
                if(/\.mp3$/i.test(file.name))mime='audio/mpeg';
                if(mime==='audio/x-m4a')mime='audio/mp4';
                if(mime==='audio/x-wav')mime='audio/wav';
                if(!mime.startsWith('audio/'))throw Error('Choisis un son MP3 ou M4A.');
                const key=normalizeSoundKey(file.name);
                slot=SOUNDBOARD_ITEMS.find(i=>[i.file,i.id,i.label].some(n=>normalizeSoundKey(n)===key))?.id||'';
                caption=file.name.replace(/\.[^.]+$/,'');
            }else if(!mime.startsWith('video/'))throw Error('Choisis une vidéo MP4, MOV ou WebM.');
            if(!Object.hasOwn(mediaFormats,mime))throw Error('Format non pris en charge.');
            const limit=kind==='video'?8:3;
            if(!blob.size||blob.size>limit*MiB)throw Error('Fichier vide ou supérieur à '+limit+' Mo.');
            if(mediaVolume()+blob.size>180*MiB)throw Error('Limite de 180 Mo atteinte. Retire un média.');
            const id='m_'+Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
            const meta={mime,kind,author,caption:caption.slice(0,120),slot,at:Date.now(),size:blob.size,thumb};
            const patch={};
            const encrypted=await protect(await blob.arrayBuffer(),'files/'+id);
            patch['files/'+id]={};
            for(let i=0;i<encrypted.length;i+=MiB)patch['files/'+id]['part'+(i/MiB)]=encrypted.slice(i,i+MiB);
            patch['index/'+id]=await protect(enc.encode(JSON.stringify(meta)),'index/'+id);
            if(!connected)throw Error('Connexion interrompue. Réessaie.');
            await mediaDB.update(patch);
            return id;
        }
        async function importMedia(event,mode){
            const input=event.target,files=Array.from(input.files||[]);
            if(!files.length)return;
            input.value='';input.disabled=true;
            const field=document.getElementById('photoCaptionInput'),caption=field.value.trim(),author=currentUser;
            let ok=0,errors=[];
            try{
                for(const file of files){
                    const kind=mode==='album'?(file.type.startsWith('video/')?'video':'photo'):mode;
                    mediaInfo('Envoi '+(ok+errors.length+1)+' / '+files.length+' • '+file.name);
                    try{await publishMedia(file,kind,caption||'Vice Zaragoza',author);ok++}
                    catch(e){errors.push(file.name+' — '+(e.code?'Envoi refusé ou interrompu.':e.message))}
                }
                if(mode==='album'&&!errors.length&&field.value.trim()===caption)field.value='';
                const msg=ok+' / '+files.length+' partagé(s)'+(errors.length?' • '+errors.join(' • '):'');
                mediaInfo(msg);showToast(msg);if(ok&&mode==='album')radio.cue('proof');
            }finally{input.disabled=false}
        }
        async function removeMedium(id){
            if(!connected||!mediaIndex.has(id))return showToast('Connexion requise.');
            if(!confirm('Supprimer ce média pour tout le groupe ?'))return;
            try{await mediaDB.update({['files/'+id]:null,['index/'+id]:null});showToast('Média supprimé.')}
            catch{showToast('Suppression impossible.')}
        }
        async function openMedium(id,download=false){
            const m=mediaIndex.get(id);if(!m)return;
            const box=document.getElementById('view_'+id);
            try{
                if(!download)box.textContent='Chargement…';
                const url=await mediaURL(id);
                if(download){
                    const a=document.createElement('a');a.href=url;a.download='EVG-'+id.slice(2,12)+'.'+mediaFormats[m.mime];
                    document.body.appendChild(a);a.click();a.remove();return;
                }
                const player=document.createElement(m.kind==='video'?'video':'img');
                player.style='width:100%;max-height:65vh;object-fit:contain;background:#080612';
                player.controls=true;player.playsInline=true;player.alt=m.caption;
                player.onerror=()=>{box.textContent='Format incompatible. Utilise le téléchargement.'};
                box.replaceChildren(player);player.src=url;
                if(m.kind==='video')player.play().catch(()=>{});
            }catch{
                if(!download&&box)box.innerHTML='<button onclick="openMedium(\''+id+'\')">Réessayer</button>';
                showToast('Média indisponible. Vérifie ta connexion.');
            }
        }
        function renderMedia(){
            const rows=sortedMedia(),grid=document.getElementById('sharedGallery');
            audioLinks.clear();
            const sounds=rows.filter(m=>m.kind==='audio');
            for(const m of sounds){
                audioLinks.set(m.id,m);
                if(m.slot&&!audioLinks.has(m.slot))audioLinks.set(m.slot,m);
            }
            document.getElementById('loadedMp3Count').textContent=sounds.length;
            document.getElementById('sharedSounds').innerHTML=sounds.map(m=>
                `<div class="mediaRow"><button type="button" onclick="playViceSound('${m.id}')">▶ ${esc(m.caption)} ${m.slot&&audioLinks.get(m.slot)===m?' • associé':''}</button>${mediaActions(m.id)}</div>`).join('');
            renderSoundboard();
            const face=rows.find(m=>m.kind==='avatar');
            if(face&&face.id!==portrait){
                portrait=face.id;
                mediaURL(face.id).then(url=>{if(portrait===face.id){sharedFace=url;renderShared()}}).catch(()=>{portrait='';showToast('Portrait indisponible.')});
            }
            if(!face&&portrait){portrait='';sharedFace='';renderShared()}
            for(const m of [...rows].reverse()){
                if(m.kind==='audio'||document.getElementById('tile_'+m.id))continue;
                const tile=document.createElement('article');
                tile.id='tile_'+m.id;tile.className='mediaTile';
                const picture=/^[A-Za-z0-9+/]+=*$/.test(m.thumb)?'<img loading="lazy" alt="Agrandir" style="width:100%;max-height:220px;object-fit:cover" src="data:image/jpeg;base64,'+m.thumb+'">':'▶ Voir la vidéo';
                tile.innerHTML=`<div id="view_${m.id}"><button type="button" style="width:100%;min-height:110px" onclick="openMedium('${m.id}')">${picture}</button></div><div class="mediaRow"><span>${esc(m.kind==='avatar'?'Portrait de Thomas':m.caption)}<br><small>${esc(m.author)} · ${(m.size/MiB).toFixed(2)} Mo</small></span>${mediaActions(m.id)}</div>`;
                grid.prepend(tile);
            }
            mediaSummary();
            renderPhotoAlbum();
        }
        function mediaActions(id){
            return `<button type="button" aria-label="Télécharger" onclick="openMedium('${id}',true)">⬇</button><button type="button" aria-label="Supprimer" onclick="removeMedium('${id}')">✕</button>`;
        }
        let sharedFace='';
        // Extraits fournis avec cette édition. Un seul canal de répliques par appareil.
        const samples={"mission": "assets/mission-passed.mp3", "bambino": "assets/oss117-bambino.mp3", "empire": "assets/oss117-empire-colonial.mp3", "fermerossa": "assets/oss117-fermer-sa-gueule.mp3", "tonpasse": "assets/tenue-de-soiree-ton-passe.mp3", "tenuejvais": "assets/tenue-de-soiree-jvais.mp3", "menfin": "assets/tenue-de-soiree-menfin.mp3", "viensboire": "assets/viens-boire-un-ptit-coup.mp3", "jaimeboire": "assets/jaime-bien-boire.mp3", "fumer": "assets/mais-vous-fumez-monsieur.mp3", "sardines": "assets/les-sardines.mp3", "ahshit": "assets/y2mate_OQnyD9i.mp3", "jacquouille": "assets/jacquouille-la-fripouille.mp3", "mbappe": "assets/mbappe-le-football-il-a-change.mp3", "outusors": "assets/francois-damiens-ou-tu-sors-ou-je-te-sors.mp3", "gtasan": "assets/gta-san-andreas-abertura-oficial.mp3", "benvoyons": "assets/_ben-voyons_-eric-zemmour.mp3", "policia": "assets/sirene-da-policia-militar.mp3", "gta6wasted": "assets/gta-6-wasted-sound.mp3", "merdasse": "assets/les-visiteurs-la-merdasse.mp3", "alcoolcool": "assets/lalcool-cest-pas-cool.mp3", "siuuuu": "assets/suuuuuuuuuuuuu.mp3", "maladetoi": "assets/tes_malade_toi.mp3", "messi": "assets/gol-messi-vs-getafe-narrat-per-puyal-full-hd-1080p-audiotrimmer.mp3", "cestbizarre": "assets/zemmour-cest-bizzare.mp3", "riredamiens": "assets/francois-damiens-rire-real.mp3", "prejent": "assets/mathieu-mateya-prejent.mp3", "macron": "assets/for-sure-macron.mp3", "terminebonsoir": "assets/termine-bonsoir-francois-damiens.mp3", "vendredibleu": "assets/vendredi-apres-midi-bleu-chicandier.mp3", "poulardes": "assets/les-visiteurs-ou-sont-les-poulardes.mp3", "ohbizarre": "assets/zemmour-oh-comme-cest-bizarre.mp3", "toctoc": "assets/toc-toc-on-frappe-a-ma-porte.mp3", "paszinedine": "assets/pas_ca_zinedine_ok.mp3", "couscous": "assets/couscous-merguez.mp3", "branlette": "assets/je-propose-une-branlette-collective.mp3", "gtavdeath": "assets/gta-v-death-sound-effect-102.mp3", "perpignan": "assets/perpignan-saint-germain.mp3", "nulgermin": "assets/nul-nul-germain.mp3", "zizi": "assets/tu-veux-mon-zizi_jwdSTZd.mp3", "patrick": "assets/sans-titre_rXyNcXc.mp3", "leboeuf": "assets/salut-cest-frank-leboeuf-complet.mp3", "bismillah": "assets/bismillah-le-soir.mp3", "courir": "assets/je-vais-te-faire-courrir-pd.mp3", "fermephys": "assets/ferme-la-physiquement.mp3", "fermegitan": "assets/ferme-ta-geule-gitan.mp3", "tagueule": "assets/ta-gueule_6iavH8Q.mp3", "henninul": "assets/henni-tes-nul_jb1Jn8Z.mp3", "romanos": "assets/dehors-les-romanos.mp3", "moigitan": "assets/moi-gitantech_c0eRdQf.mp3", "germany": "assets/germany-march.mp3", "aqua": "assets/aquapute.mp3", "monsieur": "assets/cest-moi-je-suis-un-monsieur.mp3", "melange": "assets/et-je-melange-kaaris.mp3", "pasbien": "assets/francois-damiens-pas-bien-mr.mp3", "hydro": "assets/hydropute.mp3", "casse": "assets/il-nous-casse-les-couilles.mp3", "octoalk": "assets/octopute-alkpote.mp3", "octo": "assets/octopute.mp3", "presente": "assets/presentez-vous.mp3", "vald": "assets/pute-pute-vald-alkapote.mp3", "refgitan": "assets/ref-gitan.mp3", "malentendu": "assets/sur-un-malentendu-ca-peut-marcher.mp3", "dalle": "assets/ta-la-dalle-et-ta-envie-de-ken.mp3", "tchoin": "assets/tchoin-tchoin-tchoin.mp3", "un-deux-trois": "assets/83d2e7bf820428591c22.mp3", "eddy": "assets/7ba6aa4cf3330d4a1d6c.mp3", "risitas": "assets/2df5e526f11b9c7eaea9.mp3", "finkielkraut": "assets/38ac7a597afe93e6fc81.mp3", "kaaris": "assets/03078ec69b38dbbf83fe.mp3", "zemmour": "assets/0c388593af0a919a2b50.mp3", "republique": "assets/aabe0962b17f7da392a7.mp3", "papacito": "assets/ceed2a2d219e34794f4c.mp3", "kylianfoot": "assets/kylian-foot.mp3", "kyliancentral": "assets/kylian-central.mp3", "zemaioli": "assets/zemmour-aioli.mp3", "zembenvoyons": "assets/zemmour-benvoyons.mp3", "zemunechose": "assets/zemmour-unechose.mp3"};
        let lastAud=null;
        const audOn=()=>!!(lastAud&&!lastAud.paused&&!lastAud.ended);
        // Un seul son à la fois : lancer un fichier audio coupe le précédent.
        (()=>{
            const play=HTMLMediaElement.prototype.play;
            HTMLMediaElement.prototype.play=function(){
                if(this instanceof HTMLAudioElement&&!this.muted){
                    if(lastAud!==this&&audOn())lastAud.pause();
                    lastAud=this;
                    try{radio.stop()}catch{}
                }
                return play.apply(this,arguments);
            };
        })();
        // « Mission Passed » de GTA à chaque réussite, au plus une fois toutes les 5 s.
        let passedAt=0;
        window.evgPassed=()=>{
            try{if(tree?.league?.fun?.cfg?.mute)return}catch{}
            if(Date.now()-passedAt<5000)return;
            if(radio.cue('passed',true))passedAt=Date.now();
        };
        const radio=(()=>{
            const decoded=new Map(),recent=new Map();
            let ctx,active=null,seq=0,intro=true,enabled=true,started=false;
            try{enabled=localStorage.getItem('vz-events')!=='off'}catch{}
            let reactions=true,onlineBefore=false,offline=false;
            try{reactions=localStorage.getItem('vz-react')!=='off'}catch{}
            
            function network(up){
                if(!up){offline=onlineBefore;return}
                onlineBefore=true;
                if(!offline)return;
                offline=false;
                if(enabled){intro=false;welcome()}
            }
            function mode(){
                reactions=!(enabled&&reactions);
                try{localStorage.setItem('vz-react',reactions?'on':'off')}catch{}
                if(!reactions)stopAllBoardSounds();
                if(reactions&&!enabled)toggle();
                label();
            }
            function visit(event){
                return cue(event,false,true);
            }
            const pools={
              crew:['prejent','monsieur','empire'],rollcall:['presente'],dossier:['toctoc','jacquouille','tonpasse'],
              food:['dalle','poulardes','couscous'],party:['tchoin','kyliancentral','sardines','patrick','bambino','viensboire'],
              wheel:['melange'],bets:['malentendu','zembenvoyons','ohbizarre'],prediction:['cestbizarre','malentendu'],
              yes:['macron','prejent'],no:['pasbien','paszinedine','menfin'],proof:['zemmour','zemunechose','riredamiens','monsieur'],
              cost:['maladetoi','fumer','menfin'],receipt:['benvoyons','zembenvoyons','ohbizarre'],bounty:['outusors','courir'],
              drinks:['alcoolcool','kyliancentral','sardines','viensboire','jaimeboire'],blue:['bleubite','vendredibleu'],passed:['mission'],
              guilty:['pasbien','zemaioli','outusors'],innocent:['monsieur','macron'],forbidden:['tagueule','fermephys','casse','fermerossa'],
              lost:['henninul','nulgermin','paszinedine','menfin'],scoreboard:['perpignan','kylianfoot','messi','siuuuu'],
              chaos:['aqua','hydro','octo','octoalk','vald','refgitan','moigitan','fermegitan','romanos','branlette','zizi'],
              squad:['germany','bismillah'],road:['leboeuf','gtasan'],fail:['gtavdeath','merdasse'],
              night:['tchoin','kyliancentral','bismillah','bambino'],plans:['malentendu','toctoc'],budget:['benvoyons','zembenvoyons','ohbizarre'],
              laughs:['riredamiens','zemaioli','risitas','kyliancentral','empire','bambino'],games:['melange'],verdict:['republique','zemunechose','eddy','zemmour'],
              silence:['finkielkraut','tagueule','fermerossa'],roast:['papacito','kaaris','casse','tenuejvais','tonpasse']
            };
            const turns=new Map();
            const events={
                court:['republique',2.2,.65],countdown:['un-deux-trois',2.93,.62],alibi:['risitas',3.3,.57],
                oracle:['eddy',1.35,.72],quiet:['finkielkraut',5.2,.55],fans:['zemmour',5.1,.62],
                crew:['prejent',1.14,.68,8.35], yes:['macron',1.28,.8,1.87],
                no:['paszinedine',2.45,.7,2.38], done:['terminebonsoir',1.56,.74,4.27],
                dossier:['toctoc',3.65,.55,.42], bets:['ohbizarre',1.63,.65],
                food:['poulardes',2.12,.73], party:['sardines',3.45,.55],
                friday:['vendredibleu',2.4,.74,4.32], sunday:['terminebonsoir',2.42,.7],
                receipt:['benvoyons',.84,.77], proof:['riredamiens',2.38,.67],
                bounty:['outusors',3.8,.7], posted:['toctoc',2.34,.6,.51],
                home:['ahshit',3.3,.77],death:['gta6wasted',5.85,.78],police:['policia',2.52,.38],
                win:['mission',4.4,.75],record:['messi',3.5,.62],turbo:['siuuuu',1.65,.52],
                beer:['jaimeboire',1.2,.8],bottle:['fumer',1.42,.8],pills:['maladetoi',1.85,.8],
                dress:['riredamiens',2.45,.65],ring:['benvoyons',.84,.85],cake:['merdasse',2.1,.67],
                duck:['cestbizarre',2.07,.75],slipper:['maladetoi',1.85,.8],kebab:['merdasse',2.08,.62],
                ball:['mbappe',1.18,.74],striker:['mbappe',1.18,.74],crash:['riredamiens',2.1,.65],
                wheel:['sardines',3.6,.6],challenge:['outusors',3.8,.72],quote:['riredamiens',2.65,.68],
                vote:['benvoyons',.84,.78],prediction:['cestbizarre',2.08,.66],cost:['maladetoi',1.82,.74],
                drinks:['alcoolcool',2.08,.68],blue:['bleubite',2.8,.72],passed:['mission',7.2,.8],
                target:['jacquouille',3.58,.72],introRace:['gtasan',3.45,.48]
            };
            function context(){
                if(!ctx){
                    const AC=window.AudioContext||window.webkitAudioContext;
                    if(!AC)return null;
                    try{ctx=new AC()}catch{return null}
                }
                if(ctx.state!=='running')ctx.resume()?.catch(()=>{});
                return ctx;
            }
            function load(id){
                if(!samples[id]||!ctx)return null;
                if(!decoded.has(id)){
                    const request=fetch(samples[id]).then(r=>{
                        if(!r.ok)throw Error('MP3');
                        return r.arrayBuffer()
                    }).then(bytes=>new Promise((resolve,reject)=>ctx.decodeAudioData(bytes,resolve,reject))).catch(()=>{decoded.delete(id);return null});
                    decoded.set(id,request);
                }
                return decoded.get(id);
            }
            function stop(){
                seq++;
                if(active?.source){
                    const t=ctx.currentTime;
                    try{active.gain.gain.cancelScheduledValues(t);active.gain.gain.setTargetAtTime(0,t,.012);active.source.stop(t+.045)}catch{}
                }
                active=null;
            }
            function cue(event,force=false,navigation=false){
                if(!enabled||document.hidden||(!reactions&&event!=='home'))return;
                if(!force&&audOn())return;
                const choices=(pools[event]||[]).filter(k=>samples[k]||audioLinks.has(k));
                const turn=turns.get(event)??Math.floor(Math.random()*60),chosen=choices[turn%choices.length];
                const spec=chosen&&chosen!==events[event]?.[0]?[chosen,{empire:4.2,bambino:5.2,tonpasse:6.8,viensboire:5.4,mission:7.2}[chosen]||3.8,.66]:events[event];if(!spec)return;
                const [id,limit,level,offset=0]=spec,now=Date.now();
                if(!samples[id]&&!audioLinks.has(id))return;
                const priority=force?10:event==='death'||event==='win'||event==='record'?8:event==='police'?6:event==='home'?5:navigation?1:2;
                if(active?.priority===5&&event!=='home')return;
                if(!force){
                    if(active&&active.priority>=priority&&priority<8)return;
                    if(event==='police'&&now-(recent.get('police')||0)<4800)return;
                    if(priority<=2&&now-(recent.get('line')||0)<3000)return;
                    if(navigation&&now-(recent.get('nav')||0)<4200)return;
                    if(priority===2&&now-(recent.get(id)||0)<6700)return;
                }
                const ac=context();if(!ac)return;
                if(chosen)turns.set(event,turn+1);
                if(navigation)recent.set('nav',now);
                if(priority<=2)recent.set('line',now);
                recent.set(id,now);if(event==='police')recent.set('police',now);
                stopAllBoardSounds();if(audOn())lastAud.pause();
                const ticket=seq;
                active={priority};
                const run=async()=>{
                    let buf;
                    const shared=audioLinks.get(id);
                    if(shared&&!force&&!['policia','ahshit','gta6wasted'].includes(id)){
                        const sharedKey='shared_'+shared.id;
                        if(!decoded.has(sharedKey)){
                            const promise=mediaURL(shared.id).then(url=>fetch(url)).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).catch(()=>{decoded.delete(sharedKey);return null});
                            decoded.set(sharedKey,promise);
                        }
                        buf=await Promise.race([decoded.get(sharedKey),new Promise(resolve=>setTimeout(()=>resolve(null),300))]);
                    }
                    const fromUpload=!!buf;
                    if(!buf)buf=await load(id);
                    if(ticket!==seq)return;
                    if(!buf||document.hidden){active=null;return}
                    const source=ac.createBufferSource(),gain=ac.createGain(),t=ac.currentTime;
                    const begin=fromUpload||offset>=buf.duration?0:offset;
                    const duration=Math.min(buf.duration-begin,limit);
                    gain.gain.setValueAtTime(level,t);
                    gain.gain.setValueAtTime(level,t+Math.max(0,duration-.17));
                    gain.gain.linearRampToValueAtTime(0,t+duration);
                    source.buffer=buf;source.connect(gain);gain.connect(ac.destination);
                    source.onended=()=>{source.disconnect();gain.disconnect();if(seq===ticket)active=null};
                    active={priority,source,gain};source.start(t,begin,duration);
                };
                run().catch(()=>{if(ticket===seq)active=null});return true;
            }
            function welcome(){
                if(intro||!enabled||document.hidden||!document.body||document.body.classList.contains('teaser-active')||document.getElementById('whoModal'))return;
                if(!ctx||ctx.state!=='running')return;
                if(window.vzIntroOk&&!vzIntroOk()){intro=true}else if(cue('home')){intro=true;setTimeout(()=>window.dispatchEvent(new Event('vz-home-intro')),3600)}
            }
            function unlock(){
                if(!enabled)return;
                try{
                    const ac=context();if(!ac)return;
                    if(!started){
                        started=true;
                        ac.addEventListener?.('statechange',welcome);
                        if(!intro)load('ahshit');
                    }
                    welcome();
                }catch{}
            }
            function label(){
                const rb=document.getElementById('vzReact');
                if(rb){rb.textContent='Répliques '+(reactions&&enabled?'ON':'OFF');rb.setAttribute('aria-pressed',String(enabled&&reactions))}
                for(const id of ['autoAudio','classicAudio','f-mute']){
                    const b=document.getElementById(id);if(!b)continue;
                    b.textContent=(id==='f-mute'?'Son ':'Sons auto ')+(enabled?'ON':'OFF');
                    b.setAttribute?.('aria-pressed',String(enabled));
                    b.setAttribute?.('aria-label',enabled?'Couper les sons automatiques':'Activer les sons automatiques');
                }
            }
            function toggle(){
                enabled=!enabled;intro=true;
                try{localStorage.setItem('vz-events',enabled?'on':'off')}catch{}
                if(enabled)unlock();else stopAllBoardSounds();
                label();
            }
            function start(){
                intro=true;stopAllBoardSounds();recent.clear();unlock();
            }
            function init(){
                label();
                try{intro=!sessionStorage.getItem('vz-seen');sessionStorage.setItem('vz-seen','1')}catch{}
                for(const name of ['pointerdown','touchend','keydown','click'])document.addEventListener(name,unlock,{capture:true,passive:true});
                document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAllBoardSounds();else welcome()});
                document.addEventListener('click',e=>{
                    const btn=e.target.closest('button');if(!btn||!e.isTrusted)return;
                    const action=btn.getAttribute('onclick')||'';
                    const event=({qg:'plans',places:'party',fast:'games',map:'squad',challenges:'laughs',budget:'budget'})[btn.dataset.tab]
                        ||(action.includes("panel('crew')")||btn.id==='ntWho'?'rollcall':
                        action.includes("showHQ('wanted')")?'scoreboard':action.includes("showHQ('race')")?'road':null);
                    if(event)visit(event);
                });
            }
            return {init,toggle,mode,network,start,stop,cue,visit,welcome,context,get busy(){return !!active||audOn()},get enabled(){return enabled&&reactions}};
        })();

        function stopAllBoardSounds() {
            radio.stop();
            audioTicket++;
            if (currentAudioEl) {
                try {
                    currentAudioEl.pause();
                    currentAudioEl.currentTime = 0;
                } catch (e) {}
                currentAudioEl = null;
            }
        }

        function playPoliceSiren() {radio.cue('police',true)}

        function playViceSound(soundId) {
            const item = SOUNDBOARD_ITEMS.find(s => s.id === soundId);
            const label = audioLinks.get(soundId)?.caption || item?.label || soundId;
            const badge = document.getElementById('surpriseSoundBadge');
            const topLabel = document.getElementById('lastSurpriseSoundLabel');
            if (badge) badge.textContent = label.toUpperCase();
            if (topLabel) topLabel.textContent = label;

            stopAllBoardSounds();

            const tryPlayUrl = (url, fallbackFn) => {
                const audio = new Audio(url);
                currentAudioEl = audio;
                audio.play().catch(() => {
                    if (fallbackFn) fallbackFn();
                });
            };

            if (audioLinks.has(soundId)&&soundId!=='policia') {
                const id=audioLinks.get(soundId).id, ticket=audioTicket;
                const play=url=>{if(ticket===audioTicket)tryPlayUrl(url,()=>showToast('Appuie à nouveau pour écouter ou télécharge le son.'))};
                const cached=mediaCache.get(id)?.url;
                if(cached)play(cached);
                else mediaURL(id).then(play).catch(()=>showToast('Son indisponible.'));
                return;
            }

            if(samples[soundId]){
                tryPlayUrl(samples[soundId],()=>showToast('Lecture impossible.'));
                return;
            }
            if (item && item.file) {
                const localPath = `sons/${item.file}`;
                const ticket=audioTicket;
                const audio = new Audio(localPath);
                currentAudioEl = audio;
                audio.play().catch(() => {
                    if(ticket!==audioTicket)return;
                    const rootAudio = new Audio(item.file);
                    currentAudioEl = rootAudio;
                    rootAudio.play().catch(() => {
                        if(ticket!==audioTicket)return;
                        showToast('Extrait indisponible.');
                    });
                });
                return;
            }

            showToast('Extrait indisponible.');
        }

        function playRandomBoardSound() {
            const pool = soundCategoryFilter === 'all'
                ? SOUNDBOARD_ITEMS
                : SOUNDBOARD_ITEMS.filter(i => i.cat === soundCategoryFilter);
            const extra=soundCategoryFilter==='all'?sortedMedia().filter(m=>m.kind==='audio'&&!m.slot).map(m=>({id:m.id,label:m.caption})):[];
            const list = [...(pool.length ? pool : SOUNDBOARD_ITEMS),...extra].filter(i=>(samples[i.id]||audioLinks.has(i.id))&&!['ahshit','gta6wasted','policia','gtavdeath'].includes(i.id));
            if(!list.length)return;
            const pick = list[Math.floor(Math.random() * list.length)];
            playViceSound(pick.id);
            showToast(`🎲 Son Surprise : ${pick.label}`);
        }

        function playSurpriseSound() {
            playRandomBoardSound();
        }

        function setSoundCategory(cat) {
            soundCategoryFilter = cat;
            document.querySelectorAll('.scat-btn').forEach(btn => {
                const active = btn.dataset.scat === cat;
                btn.className = active
                    ? 'scat-btn px-3 py-1.5 rounded-xl text-xs font-black uppercase bg-vice-pink text-white cursor-pointer'
                    : 'scat-btn px-3 py-1.5 rounded-xl text-xs font-black uppercase bg-white/5 text-slate-200 border border-white/10 cursor-pointer';
            });
            renderSoundboard();
        }

        function renderSoundboard() {
            const grid = document.getElementById('soundboardGrid');
            if (!grid) return;
            const list = soundCategoryFilter === 'all'
                ? SOUNDBOARD_ITEMS
                : SOUNDBOARD_ITEMS.filter(item => item.cat === soundCategoryFilter);

            grid.innerHTML = list.filter(i=>samples[i.id]||audioLinks.has(i.id)).map(item => {
                const hasMp3 = audioLinks.has(item.id)||!!samples[item.id];
                return `
                    <button type="button" onclick="playViceSound('${item.id}')" class="text-left bg-black/50 hover:bg-vice-pink/20 border ${hasMp3 ? 'border-emerald-400/50' : 'border-white/10 hover:border-vice-pink/50'} rounded-2xl p-3 transition cursor-pointer group flex flex-col justify-between">
                        <div class="flex items-center justify-between gap-1 mb-1">
                            <span class="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-white/10 text-vice-cyan">${item.cat}</span>
                            <span class="text-[9px] font-bold ${hasMp3 ? 'text-emerald-300' : 'text-slate-400'}">${hasMp3 ? 'MP3 ✓' : 'Son'}</span>
                        </div>
                        <p class="text-xs font-extrabold text-white group-hover:text-vice-gold transition line-clamp-2">${item.label}</p>
                    </button>
                `;
            }).join('');
        }

        // ==========================================
        // 3. PARTICIPANTS & NIVEAUX DE BLEU
        // ==========================================
        const PARTICIPANTS = [
            'Thomas 👑', 'Antoine', 'Axel', 'Charles', 'Clément', 'Cyprien',
            'Maxime', 'Nicolas', 'Romain', 'Théo', 'Valentin', 'Yohann'
        ];

        const BLEU_LEVELS = [
            { name: 'Bleu Clair', emoji: '🩵', min: 0, max: 2, tag: 'Niveau 1', desc: 'Entrée en matière tranquille avant d’attaquer les cañas à Saragosse.', barClass: 'from-sky-200 via-sky-400 to-blue-500', badgeClass: 'bg-sky-500/20 border-sky-400/50 text-sky-300' },
            { name: 'Bleu Azur', emoji: '🌊', min: 3, max: 5, tag: 'Niveau 2', desc: 'Premiers verres validés dans El Tubo, l’ambiance monte.', barClass: 'from-cyan-300 via-sky-500 to-blue-600', badgeClass: 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300' },
            { name: 'Bleu Métal', emoji: '⚙️', min: 6, max: 9, tag: 'Niveau 3', desc: '« Bleu métal, bleu bite ! » Le niveau officiel validé par le groupe.', barClass: 'from-sky-400 via-blue-600 to-indigo-600', badgeClass: 'bg-blue-500/25 border-blue-400/60 text-blue-200' },
            { name: 'Bleu Électrique', emoji: '⚡', min: 10, max: 14, tag: 'Niveau 4', desc: 'Haute tension sur la piste de Calle del Temple.', barClass: 'from-blue-400 via-indigo-500 to-purple-600', badgeClass: 'bg-indigo-500/25 border-indigo-400/60 text-indigo-200' },
            { name: 'Bleu Nuit', emoji: '🌌', min: 15, max: 19, tag: 'Niveau 5', desc: 'Mode nocturne complet au cœur de Saragosse.', barClass: 'from-indigo-600 via-blue-800 to-slate-900', badgeClass: 'bg-indigo-800/40 border-indigo-400/60 text-indigo-200' },
            { name: 'Bleu Bite Suprême', emoji: '👑', min: 20, max: 9999, tag: 'Niveau 6★', desc: 'Niveau maximal atteint ! Thomas règne sur Vice Zaragoza.', barClass: 'from-sky-400 via-vice-pink to-vice-gold', badgeClass: 'bg-vice-pink/25 border-vice-gold/70 text-vice-gold' }
        ];

        // ==========================================
        // 4. CIRCUITS KARTING & CATALOGUE SARAGOSSE
        // ==========================================
        const KARTING_CIRCUITS = [
            { id: 'kart_latorre', name: 'Karting La Torre (Outdoor)', rating: '4.5 ★', price: '18 € (8 min) • 43 € Gran Premio EVG • 54 € Super GP', format: 'Piste extérieure rapide + podium & bouteille de cava pour les groupes EVG.', mapsUrl: 'https://www.google.com/maps/search/Karting+La+Torre+Zaragoza' },
            { id: 'kart_plaza', name: 'Karting Indoor Plaza Motor', rating: '4.4 ★', price: '22 € (10 min) • 36 € Course Groupe • 46 € Gran Premio', format: '4 000 m² couverts avec chronos en direct et virages techniques.', mapsUrl: 'https://www.google.com/maps/search/Karting+Indoor+Plaza+Motor+Zaragoza' },
            { id: 'kart_zuera', name: 'Zuera International Circuit', rating: '4.7 ★', price: '23 € (390cc) • 45 € Rotax 2T (135 km/h) • 55 € GP', format: 'Circuit international homologué de 1 699 m pour les sensations fortes.', mapsUrl: 'https://www.google.com/maps/search/Circuito+Internacional+de+Zuera' },
            { id: 'kart_mozota', name: 'Circuito de Mozota', rating: '4.6 ★', price: '18 € (8 min) • Formules Groupe EVG sur réservation', format: 'Tracé extérieur technique à 20 min de Saragosse, ambiance conviviale.', mapsUrl: 'https://www.google.com/maps/search/Circuito+de+Mozota+Zaragoza' }
        ];

        const PLACES_CATALOG = [
            { id: 'act_humor', cat: 'activity', sub: 'Délires EVG', name: 'Humor Amarillo Zaragoza', area: 'Autovía de Logroño', price: '30–40 € / pers', rating: '4.8 ★', desc: 'Parcours gonflable géant façon Wipeout, combats de sumos et défis déjantés spécial EVG.', mapsUrl: 'https://www.google.com/maps/search/Humor+Amarillo+Zaragoza' },
            { id: 'act_paintball', cat: 'activity', sub: 'Action & Tir', name: 'PlanAventura Paintball & Despedidas', area: 'Périphérie Saragosse', price: '25–45 € / pers', rating: '4.7 ★', desc: 'Scénario chasse à l’homme spécial futur marié + barbecue.', mapsUrl: 'https://www.google.com/maps/search/PlanAventura+Zaragoza' },
            { id: 'act_bubble', cat: 'activity', sub: 'Délires EVG', name: 'Bubble Foot & Archery Tag', area: 'Saragosse Centre / Nord', price: '22–30 € / pers', rating: '4.6 ★', desc: 'Foot dans des bulles géantes pour faire voler Thomas dans les airs.', mapsUrl: 'https://www.google.com/maps/search/Bubble+Football+Zaragoza' },
            { id: 'act_rafting', cat: 'activity', sub: 'Sensations', name: 'Rafting & Hidrospeed Río Gállego', area: 'Murillo de Gállego', price: '40–55 € / pers', rating: '4.9 ★', desc: 'Descente d’eaux vives en équipe avec sauts et rapides.', mapsUrl: 'https://www.google.com/maps/search/Rafting+Rio+Gallego+Zaragoza' },
            { id: 'act_escape1', cat: 'activity', sub: 'Escape Game', name: 'Coco Room Zaragoza', area: 'Casco Antiguo', price: '18–24 € / pers', rating: '4.9 ★', desc: 'Escape rooms immersives en plein centre historique, idéal en deux équipes de 6.', mapsUrl: 'https://www.google.com/maps/search/Coco+Room+Zaragoza' },
            { id: 'act_escape2', cat: 'activity', sub: 'Escape Game', name: 'Clue Hunter Zaragoza', area: 'Centro', price: '18–22 € / pers', rating: '4.8 ★', desc: 'Défis chronométrés en duel entre deux équipes.', mapsUrl: 'https://www.google.com/maps/search/Clue+Hunter+Zaragoza' },
            { id: 'act_beerbike', cat: 'activity', sub: 'Apéro Mobile', name: 'BiciBirra / Tour Tapas Privé', area: 'Centro Zaragoza', price: '25–35 € / pers', rating: '4.6 ★', desc: 'Tournée des bars emblématiques avec dégustations et ambiance festive.', mapsUrl: 'https://www.google.com/maps/search/Tour+Tapas+Zaragoza' },

            { id: 'food_eltubo', cat: 'food', sub: 'Tapas El Tubo', name: 'Quartier El Tubo (Tournée Tapas)', area: 'Casco Antiguo', price: '15–25 € / pers', rating: '4.8 ★', desc: 'Le labyrinthe mythique des bars à tapas : on enchaîne 5 ou 6 bars debout au comptoir.', mapsUrl: 'https://www.google.com/maps/search/El+Tubo+Zaragoza' },
            { id: 'food_champi', cat: 'food', sub: 'Tapas El Tubo', name: 'El Champi', area: 'Calle Libertad (El Tubo)', price: '10–15 € / pers', rating: '4.6 ★', desc: 'Institution absolue : brochettes de champignons grillés à l’ail.', mapsUrl: 'https://www.google.com/maps/search/El+Champi+Zaragoza' },
            { id: 'food_donacasta', cat: 'food', sub: 'Tapas El Tubo', name: 'Taberna Doña Casta', area: 'Calle Estébanes (El Tubo)', price: '12–20 € / pers', rating: '4.5 ★', desc: 'Les croquetas maison de Saragosse (jamón, cabrales, boletus).', mapsUrl: 'https://www.google.com/maps/search/Taberna+Dona+Casta+Zaragoza' },
            { id: 'food_almau', cat: 'food', sub: 'Tapas El Tubo', name: 'Bodegas Almau', area: 'Calle Estébanes (El Tubo)', price: '12–20 € / pers', rating: '4.5 ★', desc: 'Bar historique depuis 1870 célèbre pour ses anchois et sa terrasse sur la placette.', mapsUrl: 'https://www.google.com/maps/search/Bodegas+Almau+Zaragoza' },
            { id: 'food_meli', cat: 'food', sub: 'Tapas El Tubo', name: 'Meli Del Tubo', area: 'Calle Libertad (El Tubo)', price: '15–25 € / pers', rating: '4.6 ★', desc: 'Tapas créatives, tataki, mini-burgers et ambiance survoltée le week-end.', mapsUrl: 'https://www.google.com/maps/search/Meli+Del+Tubo+Zaragoza' },
            { id: 'food_migueria', cat: 'food', sub: 'Tapas El Tubo', name: 'La Miguería', area: 'Plaza Sas (El Tubo)', price: '15–22 € / pers', rating: '4.5 ★', desc: 'Spécialiste des migas aragonaises avec œuf, chorizo et raisins.', mapsUrl: 'https://www.google.com/maps/search/La+Migueria+Zaragoza' },
            { id: 'food_mercado', cat: 'food', sub: 'Halles & Tapas', name: 'Mercado Central Gastronómico', area: 'Avenida César Augusto', price: '15–25 € / pers', rating: '4.6 ★', desc: 'Grandes halles couvertes parfaites pour un groupe de 12 avec plein de stands.', mapsUrl: 'https://www.google.com/maps/search/Mercado+Central+Zaragoza' },

            { id: 'food_aragon', cat: 'food', sub: 'Viandes & Grill', name: 'Asador de Aragón', area: 'Calle Hernán Cortés', price: '35–50 € / pers', rating: '4.5 ★', desc: 'Chuletón de bœuf maturée sur pierre chaude et agneau rôti au feu de bois.', mapsUrl: 'https://www.google.com/maps/search/Asador+de+Aragon+Zaragoza' },
            { id: 'food_pasiego', cat: 'food', sub: 'Viandes & Grill', name: 'Asador Pasiego', area: 'Calle Inocencio Jiménez', price: '35–50 € / pers', rating: '4.6 ★', desc: 'Temple de la côte de bœuf XXL à partager pour éponger avant la boîte.', mapsUrl: 'https://www.google.com/maps/search/Asador+Pasiego+Zaragoza' },
            { id: 'food_albarracin', cat: 'food', sub: 'Viandes & Grill', name: 'La Parrilla de Albarracín', area: 'Plaza Nuestra Señora del Carmen', price: '30–45 € / pers', rating: '4.5 ★', desc: 'Grillades aragonaises réputées, grandes tablées et excellente cave à vins.', mapsUrl: 'https://www.google.com/maps/search/La+Parrilla+de+Albarracin+Zaragoza' },
            { id: 'food_fuelle', cat: 'food', sub: 'Resto Typique', name: 'El Fuelle', area: 'Calle Mayor', price: '25–35 € / pers', rating: '4.5 ★', desc: 'Taverne aragonaise authentique avec grands plats à partager et pichet de vin.', mapsUrl: 'https://www.google.com/maps/search/Restaurante+El+Fuelle+Zaragoza' },
            { id: 'food_republicana', cat: 'food', sub: 'Resto Typique', name: 'La Republicana', area: 'Calle Casto Méndez Núñez', price: '20–30 € / pers', rating: '4.5 ★', desc: 'Décor rétro déjanté, tapas généreuses et ambiance festive.', mapsUrl: 'https://www.google.com/maps/search/La+Republicana+Zaragoza' },

            { id: 'party_temple', cat: 'party', sub: 'Rue des Bars', name: 'Calle del Temple (Tournée des Bars)', area: 'Casco Antiguo', price: 'À vérifier', rating: '', desc: 'La rue incontournable de la fête à Saragosse : des dizaines de bars à shots côte à côte.', mapsUrl: 'https://www.google.com/maps/search/Calle+del+Temple+Zaragoza' },
            { id: 'party_chupiteria', cat: 'party', sub: 'Bar à Shots', name: 'Chupitería La Zona', area: 'Zona Centro', price: 'À vérifier', rating: '', desc: 'Ancienne suggestion, adresse non confirmée. Pour une autre option, cherchez Chupitería Boss dans Bars.', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chupiteria+La+Zona+Zaragoza' },
            { id: 'party_plata', cat: 'party', sub: 'Cabaret & Fête', name: 'El Plata Cabaret Ibérico', area: 'Calle Cuatro de Agosto (El Tubo)', price: 'À vérifier', rating: '', desc: 'Cabaret mythique de Saragosse avec spectacle décalé, musique et verres.', mapsUrl: 'https://www.google.com/maps/search/El+Plata+Cabaret+Zaragoza' },
            {"id": "party_kenbo", "name": "Kenbo", "area": "El Tubo", "address": "Calle de los Estébanes, 8", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Reggaeton", "Hits"], "desc": "Après les tapas à El Tubo, restez dans le quartier pour passer sur la piste. Vérifiez l’âge minimum de la session.", "link": "https://site.fourvenues.com/es/kenbozaragoza", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kenbo%2C%20Calle%20de%20los%20Est%C3%A9banes%2C%208%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_parros", "name": "Parros Club", "area": "El Temple", "address": "Calle del Temple, 7–9", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Hits", "Latino"], "desc": "Pour enchaîner les bars du Temple et les tubes latinos. Les sessions de l’après-midi et du soir peuvent avoir deux billets distincts.", "link": "https://www.parroszaragoza.com/entradas", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Parros%20Club%2C%20Calle%20del%20Temple%2C%207%E2%80%939%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_latin", "name": "Latin Palace 976", "area": "Gran Vía", "address": "Calle de Ricla, 9", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Latino", "Reggaeton"], "desc": "Le choix des danseurs du groupe pour alterner salsa, bachata et reggaeton.", "link": "https://www.latinpalace.es/eventos-fiestas", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Latin%20Palace%20976%2C%20Calle%20de%20Ricla%2C%209%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_hide", "name": "Hïde Club", "area": "Centre", "address": "Av. de César Augusto, 30", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["House", "Hits"], "desc": "Une option pour ceux qui veulent une soirée plus habillée, entre house et tubes du moment.", "link": "https://site.fourvenues.com/es/hide-club1", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=H%C3%AFde%20Club%2C%20Av.%20de%20C%C3%A9sar%20Augusto%2C%2030%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_loco", "name": "La Casa del Loco", "area": "Casco histórico", "address": "Calle Mayor, 10–12", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Concerts", "Soirées à thème"], "desc": "Sur Calle Mayor, concerts et soirées club se relaient. Regardez quel billet correspond à votre créneau.", "link": "https://www.locozaragozadiscoteca.com/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=La%20Casa%20del%20Loco%2C%20Calle%20Mayor%2C%2010%E2%80%9312%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_supernova", "name": "Supernova Club", "area": "Actur", "address": "Av. de José Atarés, 7", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Soirées à thème"], "desc": "Un changement de rive pour une soirée à thème. Pour douze, contactez la salle avant de quitter le centre.", "link": "https://supernovaclub.es/contacto/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Supernova%20Club%2C%20Av.%20de%20Jos%C3%A9%20Atar%C3%A9s%2C%207%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_reset", "name": "Reset Club", "area": "Universidad", "address": "Calle de Luis Bermejo, 9", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Techno", "House"], "desc": "Le plan électro du groupe. Choisissez la date en fonction du collectif et des DJ annoncés.", "link": "https://linktr.ee/resetclub", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Reset%20Club%2C%20Calle%20de%20Luis%20Bermejo%2C%209%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_babia", "name": "Babia", "area": "Camino de las Torres", "address": "Camino de las Torres, 42", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Reggaeton", "Hits"], "desc": "Pour les amateurs de sons urbains et de tubes récents. Vérifiez le thème et le public de la soirée.", "link": "https://site.fourvenues.com/es/babiazaragoza", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Babia%2C%20Camino%20de%20las%20Torres%2C%2042%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_lopez", "name": "Sala López", "area": "Arrabal", "address": "Calle de Sixto Celorrio, 2", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Concerts", "Soirées à thème"], "desc": "Traversez le pont de Pierre pour un concert ou une soirée DJ. Vérifiez le programme après le live.", "link": "https://salalopez.com/eventos/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sala%20L%C3%B3pez%2C%20Calle%20de%20Sixto%20Celorrio%2C%202%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_garden", "name": "Garden Discoteca", "area": "Universidad", "address": "Calle de San Juan Bosco, 5", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Latino", "Hits"], "desc": "Des soirées dansantes et des concerts selon la date. La salle propose un contact pour les réservations.", "link": "https://gardendiscoteca.es/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Garden%20Discoteca%2C%20Calle%20de%20San%20Juan%20Bosco%2C%205%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_embajada", "name": "La Embajada Club", "area": "Centre", "address": "Plaza de Aragón, 12", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Soirées à thème"], "desc": "Un club sur la place d’Aragón. Les soirées changent selon l’organisateur, regardez la programmation avant de voter.", "link": "https://site.fourvenues.com/es/la-embajada-club", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=La%20Embajada%20Club%2C%20Plaza%20de%20Arag%C3%B3n%2C%2012%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_oasis", "name": "Sala Oasis", "area": "Casco histórico", "address": "Calle de Basilio Boggiero, 28", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Concerts", "Soirées à thème"], "desc": "Le concert de Metrika du samedi 27 à 22 h est annoncé complet. Vérifiez séparément la programmation de nuit.", "link": "https://www.salaoasis.com/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sala%20Oasis%2C%20Calle%20de%20Basilio%20Boggiero%2C%2028%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_taboo", "name": "Taboo Club", "area": "Centre", "address": "Calle de San Vicente Mártir, 32", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Latino", "Hits"], "desc": "Pour réunir les fans de musique urbaine, de rythmes latinos et de tubes grand public sur la même piste.", "link": "https://tabooclub.es/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Taboo%20Club%2C%20Calle%20de%20San%20Vicente%20M%C3%A1rtir%2C%2032%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_daluxe", "name": "DaLuxe", "area": "El Pilar", "address": "Plaza del Pilar, 12", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Tardeo", "Soirées à thème"], "desc": "Démarrez près du Pilar. Regardez si le bingo musical est au programme avant de proposer ce défi à Thomas.", "link": "https://www.daluxe.es/eventos.html", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=DaLuxe%2C%20Plaza%20del%20Pilar%2C%2012%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_tardeolab", "name": "TardeoLAB", "area": "Coso", "address": "Calle del Coso, 164", "sub": "Boîte de Nuit", "kind": "clubs", "cat": "party", "tags": ["Tardeo"], "desc": "Un club pour danser dès l’après-midi. Pratique si le groupe veut garder la soirée libre pour le dîner.", "link": "https://www.tardeolab.es/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=TardeoLAB%2C%20Calle%20del%20Coso%2C%20164%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_cucaracha", "name": "La Cucaracha", "area": "El Temple", "address": "Calle del Temple, 25", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Shots", "Pub"], "desc": "Le bar du Temple connu pour ses « machacaos ». Une halte dans la même rue que La Encantadora et Parros.", "link": "https://www.privateaser.es/local/62052-la-cucaracha-zaragoza", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=La%20Cucaracha%2C%20Calle%20del%20Temple%2C%2025%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_superhits", "name": "SuperHits", "area": "Casco histórico", "address": "Calle de la Manifestación, 38", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Karaoké", "Tardeo"], "desc": "Pour faire chanter Thomas dès l’après-midi. Préparez le refrain que les onze autres reprendront avec lui.", "link": "https://tardeoo.com/local/superhits-zaragoza", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=SuperHits%2C%20Calle%20de%20la%20Manifestaci%C3%B3n%2C%2038%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_madonna", "name": "La Madonna", "area": "Centre", "address": "Calle de Miguel Allué Salvador, 11", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Cocktails", "Tardeo"], "desc": "Un bar à cocktails pour retrouver la bande avant le dîner ou prolonger la soirée du samedi.", "link": "https://tardeoo.com/local/la-madonna", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=La%20Madonna%2C%20Calle%20de%20Miguel%20Allu%C3%A9%20Salvador%2C%2011%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_gallagher", "name": "Gallagher Irish Tavern", "area": "El Pilar", "address": "Calle de las Murallas Romanas, 6", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Pub", "Bières"], "desc": "Un pub près des murailles romaines pour se donner rendez-vous avant de rejoindre le Temple.", "link": "https://www.hispano-irish.com/pubs/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Gallagher%20Irish%20Tavern%2C%20Calle%20de%20las%20Murallas%20Romanas%2C%206%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_smith", "name": "Señorita Smith", "area": "El Tubo", "address": "Calle de Casto Méndez Núñez, 18", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Tardeo", "Cocktails"], "desc": "Pour commencer à danser avant le dîner. Une option sur la même rue que Hoppy.", "link": "https://srtasmith.es/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Se%C3%B1orita%20Smith%2C%20Calle%20de%20Casto%20M%C3%A9ndez%20N%C3%BA%C3%B1ez%2C%2018%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_hoppy", "name": "Hoppy Craft Beer House", "area": "El Tubo", "address": "Calle de Casto Méndez Núñez, 36", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Bières"], "desc": "Un point de rencontre pour les amateurs de bières artisanales, avec plusieurs pressions au choix.", "link": "https://www.hoppy.es/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Hoppy%20Craft%20Beer%20House%2C%20Calle%20de%20Casto%20M%C3%A9ndez%20N%C3%BA%C3%B1ez%2C%2036%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_encantadora", "name": "La Encantadora", "area": "El Temple", "address": "Calle del Temple, 17", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Pub"], "desc": "Le point de ralliement rue du Temple avant de rejoindre Parros sur le même axe.", "link": "https://laencantadora.com/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=La%20Encantadora%2C%20Calle%20del%20Temple%2C%2017%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_umalas", "name": "Umalas Bar", "area": "El Tubo", "address": "Calle de Jussepe Martínez, 7", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Cocktails"], "desc": "Cocktails classiques et créations maison, sur fond de pop, rock et indie.", "link": "https://grupoumalas.es/umalas-bar/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Umalas%20Bar%2C%20Calle%20de%20Jussepe%20Mart%C3%ADnez%2C%207%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_moonlight", "name": "Moonlight Experimental Bar", "area": "El Pilar", "address": "Calle de Santiago, 30", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Cocktails"], "desc": "Des recettes expérimentales pour changer des classiques. Demandez si le groupe peut être accueilli ensemble.", "link": "https://www.kaseoreal.com/moonlight-experimental-bar", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Moonlight%20Experimental%20Bar%2C%20Calle%20de%20Santiago%2C%2030%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_dublin", "name": "Café Dublín", "area": "San Miguel", "address": "Calle de Juan Porcell, 12", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Pub", "Bières"], "desc": "Un pub irlandais pour se retrouver autour d’une table. Contact de réservation sur le site.", "link": "https://cafedublin.es/contacto/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9%20Dubl%C3%ADn%2C%20Calle%20de%20Juan%20Porcell%2C%2012%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_boss", "name": "Chupitería Boss", "area": "El Temple", "address": "Calle del Temple, 10", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Shots"], "desc": "Une adresse pour les amateurs de chupitos, dans la même rue que Parros et La Encantadora.", "link": "https://zaragoza.es/sede/servicio/equipamiento/29753", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chupiter%C3%ADa%20Boss%2C%20Calle%20del%20Temple%2C%2010%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_beer", "name": "Beer Corner", "area": "La Magdalena", "address": "Calle del Heroísmo, 2", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Bières"], "desc": "Une halte pour découvrir des bières artisanales dans le quartier de la Magdalena.", "link": "https://aragonbeers.com/beer-corner", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beer%20Corner%2C%20Calle%20del%20Hero%C3%ADsmo%2C%202%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_campana", "name": "La Campana Underground", "area": "El Pilar", "address": "Calle de Prudencio, 7", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Concerts"], "desc": "Une petite salle pour un live en centre-ville. Consultez la programmation avant de réunir les douze.", "link": "https://www.planomato.com/es/zaragoza/v/la-campana-underground", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=La%20Campana%20Underground%2C%20Calle%20de%20Prudencio%2C%207%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_verde", "name": "El Corazón Verde", "area": "Torrero", "address": "Calle África, 8", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Concerts"], "desc": "Un bar musical en dehors du centre. Consultez les horaires d’hiver avant de prévoir le déplacement.", "link": "https://elcorazonverdebar.com/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=El%20Coraz%C3%B3n%20Verde%2C%20Calle%20%C3%81frica%2C%208%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_crapula", "name": "El Refugio del Crápula", "area": "La Magdalena", "address": "Calle Mayor, 56", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Concerts", "Humour"], "desc": "Rock et stand-up dans la Magdalena. Vérifiez la langue du spectacle avant de réserver pour douze.", "link": "https://www.elcrapula.es/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=El%20Refugio%20del%20Cr%C3%A1pula%2C%20Calle%20Mayor%2C%2056%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_libertad", "name": "Terraza Libertad 6.8", "area": "El Tubo", "address": "Calle de la Libertad, 6–8", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Terrasse", "Vins"], "desc": "Une terrasse abritée pour se poser entre deux étapes. La fiche du Tubo mentionne les fêtes de groupe.", "link": "https://eltubo.org/listing/terraza-libertad-6-8/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Terraza%20Libertad%206.8%2C%20Calle%20de%20la%20Libertad%2C%206%E2%80%938%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_tuvoz", "name": "Karaoke Tu Voz", "area": "Centre", "address": "Calle de Francisco de Vitoria, 33", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Karaoké"], "desc": "Choisissez un duo pour le futur marié. Les horaires et le numéro pour joindre la salle sont sur la fiche.", "link": "https://www.karaoketuvoz.es/index.html", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Karaoke%20Tu%20Voz%2C%20Calle%20de%20Francisco%20de%20Vitoria%2C%2033%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_sarao", "name": "Sarao Pub", "area": "Casco histórico", "address": "Calle de Santa Isabel, 2", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Tardeo", "Pub"], "desc": "Une option pour danser avant le dîner, à deux pas de la rue du Temple.", "link": "https://tardeoo.com/local/sarao-pub", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sarao%20Pub%2C%20Calle%20de%20Santa%20Isabel%2C%202%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_almau", "name": "Bodegas Almau", "area": "El Tubo", "address": "Calle de los Estébanes, 10", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Vins", "Tapas"], "desc": "Pour une pause vin et tapas avant Kenbo, au numéro 8 de la même rue.", "link": "https://www.bodegasalmau.es/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Bodegas%20Almau%2C%20Calle%20de%20los%20Est%C3%A9banes%2C%2010%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_garbo", "name": "Garbo Gentlebar", "area": "Centre", "address": "Plaza de los Sitios, 18", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Cocktails", "Tapas"], "desc": "Pour dîner puis passer aux cocktails sans changer d’adresse. Carte en français et réservations sur le site.", "link": "https://www.garbogentlebar.com/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Garbo%20Gentlebar%2C%20Plaza%20de%20los%20Sitios%2C%2018%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_ultimo", "name": "Último Ensayo", "area": "Delicias", "address": "Calle de la Duquesa de Villahermosa, 111", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Karaoké", "Privatisation"], "desc": "Soirée privée avec karaoké et service au bar. Contactez la salle pour un devis à douze avant de vous déplacer.", "link": "https://ultimoensayo.com/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=%C3%9Altimo%20Ensayo%2C%20Calle%20de%20la%20Duquesa%20de%20Villahermosa%2C%20111%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_flahertys", "name": "Flaherty’s", "area": "El Pilar", "address": "Calle de Alfonso I, 39", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Pub", "Bières"], "desc": "Un pub irlandais sur l’axe piéton qui mène au Pilar. Facile à retrouver si le groupe se sépare.", "link": "https://www.hispano-irish.com/pubs/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Flaherty%E2%80%99s%2C%20Calle%20de%20Alfonso%20I%2C%2039%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_artesanal", "name": "La Artesanal", "area": "Universidad", "address": "Calle de Juan José Rivas, 6", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Bières", "Tapas"], "desc": "Une étape pour manger et découvrir la bière artisanale sur le site de l’ancienne Malteadora.", "link": "https://aragonbeers.com/apertura-de-la-artesanal-12-marzo", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=La%20Artesanal%2C%20Calle%20de%20Juan%20Jos%C3%A9%20Rivas%2C%206%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_veredita", "name": "La Veredita del Son", "area": "Universidad", "address": "Calle de Mariano Barbasán, 20", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Karaoké"], "desc": "Une autre piste pour un karaoké tardif près du quartier universitaire. Vérifiez les créneaux sur la fiche.", "link": "https://veredita-del-son.eatbu.com/?lang=es", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=La%20Veredita%20del%20Son%2C%20Calle%20de%20Mariano%20Barbas%C3%A1n%2C%2020%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_bull", "name": "Bull McCabe’s", "area": "Centre", "address": "Calle de Cádiz, 7", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Pub", "Bières"], "desc": "Un pub irlandais pour réunir les retardataires du centre avant de rejoindre la place d’Aragón.", "link": "https://www.hispano-irish.com/pubs/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Bull%20McCabe%E2%80%99s%2C%20Calle%20de%20C%C3%A1diz%2C%207%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_cebada", "name": "La Cebada", "area": "Rive gauche", "address": "Calle de los Caminos del Norte, 24", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Bières"], "desc": "Une cervecería à garder sous la main si la bande est déjà de l’autre côté de l’Èbre.", "link": "https://www.zaragoza.es/sede/portal/turismo/servicio/restaurante/32698", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=La%20Cebada%2C%20Calle%20de%20los%20Caminos%20del%20Norte%2C%2024%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_guinness", "name": "The Guinness House", "area": "Centre", "address": "Avenida de César Augusto, 16", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Pub", "Bières"], "desc": "Pour ceux qui veulent commencer dans un pub et rejoindre ensuite Hïde sur la même avenue.", "link": "https://www.hispano-irish.com/pubs/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=The%20Guinness%20House%2C%20Avenida%20de%20C%C3%A9sar%20Augusto%2C%2016%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_danohara", "name": "Dan O’Hara’s", "area": "Universidad", "address": "Calle de Tomás Bretón, 38", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Pub", "Bières"], "desc": "Une étape irlandaise dans le quartier universitaire, à combiner avec La Veredita del Son.", "link": "https://www.hispano-irish.com/pubs/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dan%20O%E2%80%99Hara%E2%80%99s%2C%20Calle%20de%20Tom%C3%A1s%20Bret%C3%B3n%2C%2038%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_patrickpub", "name": "St. Patrick’s", "area": "Delicias", "address": "Paseo de Calanda, 10–12", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Pub", "Bières"], "desc": "Une alternative pour les participants logés dans le quartier de Delicias.", "link": "https://www.hispano-irish.com/pubs/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=St.%20Patrick%E2%80%99s%2C%20Paseo%20de%20Calanda%2C%2010%E2%80%9312%2C%20Zaragoza%2C%20Espa%C3%B1a"},
            {"id": "party_rockblues", "name": "Rock & Blues Café", "area": "El Tubo", "address": "Calle del Cuatro de Agosto, 5", "sub": "Bar", "kind": "bars", "cat": "party", "tags": ["Concerts"], "desc": "Si vous restez le dimanche, Seven annonce un hommage à Sabina à 19 h le 28 février.", "link": "https://sevenenconcierto.es/event/seven-en-conciertorock-blues-cafe-tributo-a-sabinazaragoza/", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Rock%20%26%20Blues%20Caf%C3%A9%2C%20Calle%20del%20Cuatro%20de%20Agosto%2C%205%2C%20Zaragoza%2C%20Espa%C3%B1a"}
        ];

        // ==========================================
        // 5. ÉTAT GLOBAL & SAUVEGARDE LOCALE
        // ==========================================
        const STORAGE_KEY = 'vice_zaragoza_evg_thomas_v5';

        const DEFAULT_STATE = {
            wantedStars: 6,
            respect: 150,
            bleuBiteCount: 0,
            bleuBiteLastBy: '',
            thomasPhoto: '',
            votes: {},
            customPlaces: [],
            predictions: {
                firstOut: 'Thomas 👑',
                kartWinner: 'Clément',
                bedTime: '05h30 (le soleil se lève)'
            },
            challenges: [
                { id: 'ch_1', text: 'Placer « Bleu métal, bleu bite ! » devant 3 serveurs différents', pts: 150, done: false },
                { id: 'ch_2', text: 'Commander une tournée complète en espagnol sans utiliser le français', pts: 200, done: false },
                { id: 'ch_3', text: 'Finir sur le podium du Grand Prix Karting (ou payer sa tournée)', pts: 250, done: false },
                { id: 'ch_4', text: 'Faire une photo de groupe devant la Basilique del Pilar avec lunettes noires', pts: 100, done: false }
            ],
            drinks: {},
            bounties: [
                { id: 'b_1', title: 'Danser 30 secondes sur le podium / bar à Calle del Temple', reward: 300, claimed: false },
                { id: 'b_2', title: 'Tenir jusqu’à 5h00 du matin le samedi sans sieste', reward: 400, claimed: false }
            ],
            flashVote: null,
            quotes: [
                { id: 'q_1', author: 'Thomas', text: '« Pourquoi y’a le mot COOL dans ALCOOL ?! »', time: '21h15' }
            ],
            photos: [],
            expenses: []
        };

        const firebaseConfig = {
            apiKey: "AIzaSyAeAZT_WqQD1Gqh_HDo0J_gbWG0dwD2B_U",
            authDomain: "evg-thomas.firebaseapp.com",
            databaseURL: "https://evg-thomas-default-rtdb.europe-west1.firebasedatabase.app",
            projectId: "evg-thomas",
            storageBucket: "evg-thomas.firebasestorage.app",
            messagingSenderId: "790521689575",
            appId: "1:790521689575:web:b4a46ce4bd4207be753942"
        };

        let db = null;          // Données partagées de cette version
        window.vzQ=window.vzQ||[];let tree = {};          // copie locale de ce dossier
        let appState = buildState(tree);
        let currentUser = (() => {
            try {
                const saved = localStorage.getItem('evg_user');
                if (PARTICIPANTS.includes(saved)) return saved;
            } catch (e) {}
            return PARTICIPANTS[1];
        })();
        let placeFilter = 'bars';
        let placeSubFilter = 'all';
        let placeSearchQuery = '';
        let placeSortMode = 'default';
        let budgetSimulated = false;

        function esc(v) {
            return String(v ?? '').replace(/[&<>"'`]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'}[c]));
        }
        function newId(prefix) {
            return prefix + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
        }

        // Reconstruit l'état de l'appli à partir des données partagées
        function buildState(t) {
            t = t || {};
            const base = JSON.parse(JSON.stringify(DEFAULT_STATE));
            const list = o => Object.entries(o || {})
                .filter(([id, v]) => /^[\w-]+$/.test(id) && v && typeof v === 'object')
                .map(([id, v]) => ({ ...v, id }))
                .sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0));
            const img = u => typeof u === 'string' && /^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(u || '') ? u : '';
            const challenges = [...list(t.challenges), ...base.challenges]
                .map(c => ({ ...c, pts: Number(c.pts) || 0, done: !!(t.done || {})[c.id] }));
            const bounties = [...list(t.bounties), ...base.bounties]
                .map(b => ({ ...b, reward: Number(b.reward) || 0, claimed: !!(t.claimed || {})[b.id] }));
            const votes = {};
            Object.entries(t.votes || {}).forEach(([id, who]) => {
                votes[id] = Object.keys(who || {}).filter(n => PARTICIPANTS.includes(n));
            });
            let flashVote = null;
            if (t.flashVote && /^[\w-]+$/.test(t.flashVote.id || '')) {
                const answers = (t.flashVotes || {})[t.flashVote.id] || {};
                flashVote = {
                    ...t.flashVote,
                    yes: Object.keys(answers).filter(n => PARTICIPANTS.includes(n) && answers[n] === 'yes'),
                    no: Object.keys(answers).filter(n => PARTICIPANTS.includes(n) && answers[n] === 'no')
                };
            }
            let respect = 150 + (Number(t.respectBonus) || 0);
            challenges.forEach(c => { if (c.done) respect += c.pts; });
            bounties.forEach(b => { if (b.claimed) respect += b.reward; });
            const drinks = {};
            PARTICIPANTS.forEach(p => { drinks[p] = Math.max(0, Number((t.drinks || {})[p]) || 0); });
            return {
                ...base,
                wantedStars: Math.min(6, Math.max(1, Number(t.wantedStars) || 6)),
                respect,
                bleuBiteCount: Math.max(0, Number(t.bleuBiteCount) || 0),
                bleuBiteLastBy: String(t.bleuBiteLastBy || ''),
                thomasPhoto: sharedFace || img(t.thomasPhoto),
                votes, challenges, bounties, flashVote, drinks,
                predictions: { ...base.predictions, ...(t.predictions || {}) },
                customPlaces: list(t.customPlaces).map(p => {
                    const cat = ['stay', 'activity', 'food', 'party'].includes(p.cat) ? p.cat : 'stay';
                    return { ...p, cat,kind:cat==='party'&&['clubs','bars'].includes(p.kind)?p.kind:null,tags:null,address:'',link:null,
                        name: String(p.name || ''),
                        sub: cat === 'stay' ? 'Lien Groupe' : 'Ajout Groupe',
                        mapsUrl: /^https?:\/\//i.test(p.mapsUrl || '') ? p.mapsUrl : '#' };
                }),
                quotes: [...list(t.quotes), ...base.quotes],
                photos: list(t.photos).map(p => ({ ...p, dataUrl: img(p.dataUrl) })).filter(p => p.dataUrl),
                expenses: list(t.expenses).map(e => ({ ...e, amount: Number(e.amount) || 0 }))
            };
        }

        // Le classement se recalcule à partir des résultats, sans incrémenter de solde.
        const mwEl=id=>document.getElementById(id);
        const crew=n=>PARTICIPANTS.includes(n);
        const league=()=>tree.league||{};
        function firstNames(values){
            const valid=n=>Number.isSafeInteger(values?.[n])&&values[n]>0?values[n]:0;
            const top=Math.max(...PARTICIPANTS.map(valid));
            return top?PARTICIPANTS.filter(n=>valid(n)===top):[];
        }
        function titles(total){
            return ['Touriste','Petite frappe','Caïd du quartier','Parrain de Saragosse','El Patrón','Légende de Vice Zaragoza'][[250,500,1000,2000,3000].filter(x=>total>=x).length];
        }
        function mwRows(){
            const l=league(),logs=new Map(PARTICIPANTS.map(n=>[n,[]]));
            function credit(a,label,pts){
                if(crew(a?.name)&&crew(a.by)&&a.name!==a.by)logs.get(a.name).push({label:label+' · validé par '+a.by,pts});
            }
            credit(l.kart,'Karting',500);
            for(const g of appState.challenges)if(g.done&&g.id!=='ch_4')credit(l.done?.[g.id],g.text,150);
            for(const b of appState.bounties)if(b.claimed)credit(l.claimed?.[b.id],b.title,300);
            for(const n of firstNames(Object.fromEntries(Object.entries(tree.arcade?.fuga2||{}).filter(([k,v])=>!(l.fugaBase&&Number(l.fugaBase[k])>=Number(v))))))logs.get(n).push({label:'Leader de La Fuga',pts:250});
            const winners=firstNames(appState.drinks);
            for(const n of PARTICIPANTS)if(l.closed&&l.locked&&l.picks?.[n]!==n&&winners.includes(l.picks?.[n]))logs.get(n).push({label:'Bon pronostic · '+l.picks[n],pts:100});
            const rows=PARTICIPANTS.map(name=>({name,items:logs.get(name),total:logs.get(name).reduce((s,a)=>s+a.pts,0)})).sort((a,b)=>b.total-a.total);
            rows.forEach((v,i)=>v.rank=v.total?i&&v.total===rows[i-1].total?rows[i-1].rank:i+1:0);
            return rows;
        }
        function mwRender(){
            const rows=mwRows(),l=league(),me=rows.find(v=>v.name===currentUser),leaders=rows.filter(v=>v.rank===1);
            const summary=leaders.length?leaders.map(v=>v.name).join(' · ')+' — '+leaders[0].total+' pts':'12 participants · Première place à prendre';
            mwEl('mwLead').textContent=summary;
            mwEl('mwMine').textContent=(me.rank?'N° '+me.rank:'–')+' / 12';
            const keep=new Set(Array.from(mwEl('mwList').querySelectorAll('details[open]'),el=>el.dataset.person));
            mwEl('mwList').innerHTML=rows.map(v=>'<details data-person="'+v.name+'" '+(keep.has(v.name)?'open ':'')+'class="'+(v.name===currentUser?'myRank':'')+'"><summary><b>'+(v.rank||'–')+'</b><span>'+v.name+(v.name===currentUser?' · toi':'')+'<small>'+titles(v.total)+'</small></span><strong>'+v.total+' pts</strong><i>+</i></summary>'+(v.items.map(x=>'<p><b>+'+x.pts+'</b> '+esc(x.label)+'</p>').join('')||'<p>Aucun point pour le moment.</p>')+'</details>').join('');
            mwEl('mwPod').innerHTML=[2,1,3].map(rank=>{
                const names=rows.filter(v=>v.rank===rank);
                return '<div><b>'+['','★ 01','02','03'][rank]+'</b><span>'+(names.map(v=>v.name).join('<br>')||'—')+'</span><small>'+(names.length?names[0].total+' pts':'')+'</small></div>';
            }).join('');
            const race=firstNames(tree.arcade?.fuga2);
            mwEl('mwDriver').textContent=race.length?race.join(' · ')+' • +250 pts':'Aucun score enregistré';
            mwEl('mwKart').textContent=crew(l.kart?.name)?l.kart.name+' • Modifier':'Désigner le vainqueur';
            const top=firstNames(appState.drinks),pick=l.picks?.[currentUser];
            const valid=PARTICIPANTS.filter(n=>crew(l.picks?.[n])&&n!==l.picks[n]);
            const right=valid.filter(n=>top.includes(l.picks[n]));
            const state=l.closed?'Résultat final':l.locked?'Paris fermés':'Paris ouverts';
            mwEl('mwGlasses').textContent=top.length?top.join(' · ')+' • '+appState.drinks[top[0]]+' verre'+(appState.drinks[top[0]]>1?'s':''):'Aucun verre enregistré';
            mwEl('mwPick').textContent=state+' · '+valid.length+'/12 · Ton choix : '+(crew(pick)?pick:'aucun');
            mwEl('mwBet').disabled=!!l.locked;
            mwEl('mwBet').textContent=l.locked?'Paris fermés':pick?'Changer mon choix':'Faire mon pari';
            mwEl('mwLock').textContent=l.closed?'Corriger le compteur':l.locked?'Clôturer le week-end':'Verrouiller les paris';
            mwEl('mwOutcome').textContent=l.closed?(right.length?'Bon pronostic (+100) · '+right.join(', '):'Aucun bon pronostic'):l.locked?'Clôture quand tous les verres ont été saisis.':'Verrouillez les paris avant le premier verre. Le compteur reste ouvert.';
            mwEl('mwBetLink').textContent=state+' • '+(crew(pick)?pick:'Choisir un nom')+' →';
            document.querySelectorAll('#drinksList button').forEach(b=>b.disabled=!!l.closed);
            mwEl('mwFrozen').hidden=!l.closed;
        }
        // Une seule attribution par épreuve. Annuler ou remplacer retire les anciens points.
        let mwChoice;
        function mwAsk(kind,id=''){
            const l=league(),bet=kind==='picks',kart=kind==='kart',gage=kind==='done';
            const old=bet?l.picks?.[currentUser]:kart?l.kart:l[kind]?.[id];
            const exists=bet||kart?!!old:!!tree[kind]?.[id];
            if(bet&&l.locked)return showToast('Paris fermés');
            const item=gage?appState.challenges.find(x=>x.id===id):appState.bounties.find(x=>x.id===id);
            mwChoice={kind,id,old,exists,actor:currentUser};
            mwEl('mwQuestion').textContent=bet?'Qui aura bu le plus ?':kart?'Qui a gagné le karting ?':gage?'Qui a réussi ce gage ?':'Qui a rempli le contrat ?';
            mwEl('mwContext').textContent=(bet?'Pronostic personnel':kart?'Grand Prix • 500 pts':gage?item.text:item.title)+' · '+currentUser;
            mwEl('mwSelect').innerHTML='<option value="">Choisir un participant</option>'+PARTICIPANTS.filter(n=>n!==currentUser).map(n=>'<option>'+n+'</option>').join('');
            mwEl('mwSelect').value=(bet?old:old?.name)||'';
            mwEl('mwRemove').hidden=!exists;
            mwEl('mwRemove').textContent=bet?'Retirer mon pari':'Annuler la validation';
            mwEl('mwHint').textContent=bet?'Choisis un autre membre du groupe.':'Un témoin valide pour un autre joueur. Pour ton propre résultat, demande à un ami de le faire.';
            mwEl('mwDialog').showModal();
        }
        async function mwUpdate(change,auto){
            let result;
            const ok=await writeShared(async ref=>{
                result=await ref.transaction(t=>{
                    t=t||{}; t.league=t.league||{};
                    if(change(t,t.league)===false)return;
                    return t;
                },undefined,false);
            },auto);
            if(ok&&!result.committed&&!auto)showToast('Résultat déjà modifié ou verrouillé. Vérifie le classement.');
            return ok&&result.committed;
        }
        async function mwSubmit(remove=false){
            const {kind,id,actor,exists,old}=mwChoice,name=mwEl('mwSelect').value;
            if(!remove&&(!crew(name)||name===actor))return showToast('Choisis un autre participant.');
            if(remove&&!confirm('Retirer ce résultat pour le groupe ?'))return;
            mwEl('mwDialog').close();
            const ok=await mwUpdate((t,l)=>{
                if(kind==='picks'){
                    if(l.locked||l.picks?.[actor]!==old)return false;
                    l.picks=l.picks||{};
                    if(remove)delete l.picks[actor];else l.picks[actor]=name;
                    return;
                }
                const kart=kind==='kart',prev=kart?l.kart:l[kind]?.[id];
                if(prev?.name!==old?.name||prev?.by!==old?.by||(!kart&&!!t[kind]?.[id]!==exists))return false;
                const award={name,by:actor};
                if(kart){if(remove)delete l.kart;else l.kart=award;return}
                t[kind]=t[kind]||{};l[kind]=l[kind]||{};
                if(remove){delete t[kind][id];delete l[kind][id]}
                else{t[kind][id]=true;l[kind][id]=award}
            });
            if(!ok)return;
            if(!remove)radio.cue(kind==='picks'?'prediction':'done');
            showToast(remove?'Résultat retiré':kind==='picks'?'Pari enregistré':'Résultat validé pour '+name);
        }
        async function mwLockBets(){
            const {locked,closed}=league();
            if(!confirm(closed?'Rouvrir le compteur et retirer les bonus provisoirement ? Les paris restent bloqués.':locked?'Figer les verres et attribuer les bonus de pronostic ?':'Fermer les paris des 12 joueurs pour ce week-end ? Les choix seront définitifs.'))return;
            if(await mwUpdate((t,l)=>{
                if(l.locked!==locked||l.closed!==closed)return false;
                if(!locked)l.locked=true;
                else if(closed)delete l.closed;
                else l.closed=true;
            }))showToast(closed?'Compteur rouvert':locked?'Résultats enregistrés':'Paris verrouillés');
        }
        function mwLink(){showHQ('wanted');mwEl('mwDrinks').scrollIntoView({block:'start'})}

        function renderShared() {
            appState = buildState(tree);
            [renderWantedStars, renderBleuBite, renderPredictions, renderKartingPoll, renderPlaces,
             renderChallengesAndDrinks, renderFunModules, renderWheel, renderPhotoAlbum, renderExpenses, updateQG,mwRender]
                .forEach(f => { try { f(); } catch (e) { console.error(e); } });
        }

        // Lecture des deux anciens formats. Les données de Claude priment en cas de doublon.
        function reprise(source) {
            const old = source.state || {}, result = { version: 2 };
            const name = n => n === 'Thomas' ? 'Thomas 👑' : n === 'Theo' ? 'Théo' : n;
            const valid = id => !!id && /^[\w-]+$/.test(id) && !(id in Object.prototype);
            const rows = key => Object.values(old[key] || {}).filter(x => x && valid(x.id || ''));
            for (const key of ['wantedStars','bleuBiteCount','bleuBiteLastBy','thomasPhoto']) {
                if (old[key] != null) result[key] = old[key];
            }
            if (result.bleuBiteLastBy) result.bleuBiteLastBy = name(result.bleuBiteLastBy);
            result.predictions = {};
            for (const {key,options} of PREDICTION_CONFIG) {
                const v = name(old.predictions?.[key]);
                const match = options.find(o => o === v || (key === 'bedTime' && v && o.startsWith(v+' (')));
                if (match) result.predictions[key] = match;
            }
            result.votes = {};
            for (const [id, voters] of Object.entries(old.votes || {})) {
                if (!valid(id)) continue;
                for (const n of Object.values(voters || {}).map(name)) {
                    if (PARTICIPANTS.includes(n)) (result.votes[id] ||= {})[n] = true;
                }
            }
            result.drinks = {};
            for (const [n,count] of Object.entries(old.drinks || {})) {
                if (PARTICIPANTS.includes(name(n))) result.drinks[name(n)] = Number(count) || 0;
            }
            result.done = {};
            result.challenges = {};
            let bonus = (Number(old.respect) || 150) - 150;
            for (const c of rows('challenges')) {
                const preset = DEFAULT_STATE.challenges.find(x => x.id === c.id);
                if (!preset) result.challenges[c.id] = c;
                if (c.done) {
                    result.done[c.id] = true;
                    bonus -= Number(preset?.pts ?? c.pts) || 0;
                }
            }
            result.respectBonus = bonus;
            for (const key of ['expenses','customPlaces']) {
                result[key] = {};
                for (const item of rows(key)) {
                    result[key][item.id] = key === 'expenses' ? {...item, payer:name(item.payer || '')} : item;
                }
            }
            for (const key of ['wantedStars','bleuBiteCount','bleuBiteLastBy','thomasPhoto','respectBonus',
                    'predictions','drinks','votes','done','challenges','expenses','customPlaces','bounties',
                    'claimed','quotes','photos','flashVote','flashVotes','wheel','wheelLast']) {
                if (source[key] == null) continue;
                result[key] = result[key] && typeof result[key] === 'object'
                    ? {...result[key], ...source[key]} : source[key];
            }
            return result;
        }

        let connected = false, loaded = false, pending = 0, failure = '', seed, initializing;
        function statusSync() {
            const q=window.vzQ||[],wait=q.length?' · '+q.length+' en attente':'';
            setSyncBadge(failure || ((!loaded ? (window.vzCached ? '🟠 Hors ligne · dernières données' : '🟠 Connexion…') :
                !connected ? '🟠 Hors ligne' : pending ? '🟠 Enregistrement…' : '🟢 Synchro')+wait));
            if(loaded&&connected&&db&&q.length&&!window.vzFlushing)setTimeout(vzFlush,0);
        }
        async function vzFlush(){
            const q=window.vzQ;if(window.vzFlushing||!q.length)return;window.vzFlushing=true;let n=0;
            try{while(q.length&&loaded&&connected&&db){const it=q.shift();const ok=await writeShared(it.action);if(ok)n++;it.res(ok)}}
            finally{window.vzFlushing=false;statusSync();if(n)showToast('📶 De retour en ligne : '+n+(n>1?' actions envoyées.':' action envoyée.'))}
        }
        // Création à la première action seulement. Deux téléphones peuvent arriver ensemble.
        // auto = envoi de fond (score, présence…) : il échoue sans message, et n'insiste pas si Firebase refuse.
        const autoDenied = new Set();
        const refused = e => /permission.?denied/i.test(String(e?.code || '') + ' ' + String(e?.message || ''));
        // « set » / « maxretry » : deux envois se sont croisés, rien n'est parti, on peut recommencer sans doublon.
        async function sendShared(action) {
            for (let n = 0; ; n++) {
                try { return await action(db); }
                catch (e) {
                    if (n >= 5 || !['set', 'maxretry'].includes(e?.message)) throw e;
                    await new Promise(r => setTimeout(r, 120 * (n + 1) + Math.random() * 120));
                }
            }
        }
        async function writeShared(action, auto) {
            if (auto && (!loaded || !connected || !db || autoDenied.has(auto))) return false;
            if (!loaded || !connected || !db) {
                if (!window.firebase || String(failure).startsWith('🔴')) {
                    showToast('Connexion requise. Réessaie quand la synchro est verte.');
                    return false;
                }
                return new Promise(res => {
                    window.vzQ.push({action, res});
                    showToast(window.vzQ.length > 1 ? '📵 Hors ligne : ' + window.vzQ.length + ' actions en attente. Envoi automatique au retour du réseau, garde l’appli ouverte.' : '📵 Hors ligne : gardé sur ce téléphone. Envoi automatique au retour du réseau, garde l’appli ouverte.');
                    statusSync();
                });
            }
            pending++;
            if (!auto) failure = '';
            statusSync();
            try {
                if (seed) {
                    initializing ||= db.transaction(v => v == null ? seed : undefined, undefined, false);
                    await initializing;
                    seed = null;
                }
                await sendShared(action);
                return true;
            } catch (e) {
                initializing = null;
                console.error(e);
                const no = refused(e);
                if (auto) { if (no) autoDenied.add(auto); return false; }
                if (no) failure = '🔴 Écriture refusée';
                showToast(no ? 'Firebase a refusé cette modification. Préviens Cyprien.'
                    : e?.message === 'disconnect' ? '📵 Réseau coupé pendant l’envoi. Vérifie, puis recommence si besoin.'
                    : 'Modification non enregistrée. Réessaie.');
                return false;
            } finally {
                pending--;
                statusSync();
            }
        }
        function syncSet(path, value) {
            return writeShared(ref => ref.child(path).set(value));
        }
        function syncAdd(path, delta, neverNegative = false) {
            return writeShared(ref => ref.child(path).transaction(v => {
                const next = (Number(v) || 0) + delta;
                return neverNegative ? Math.max(0, next) : next;
            }));
        }
        function setSyncBadge(text) {
            const el = document.getElementById('syncBadge'), dot = document.getElementById('syncDot');
            if (dot) dot.style.background = text.startsWith('🟢') ? '#34d399' : text.startsWith('🔴') ? '#f43f5e' : '#f9c74f';
            if(el?.parentElement) el.parentElement.classList.toggle('syncProblem',text.startsWith('🔴'));
            if (el) el.textContent = text.startsWith('🟢') ? 'Synchro avec toute la team' : text.replace(/^(🟠|🔴)\s*/u, '');
        }
        async function initSync() {
            function denied(e) {
                loaded = false;
                failure = '🔴 Lecture impossible';
                console.error(e);
                statusSync();
            }
            try {
                try{if(!loaded){const c=JSON.parse(localStorage.getItem('vz-tree-v2')||'null');if(c&&typeof c==='object'){tree=c;window.vzCached=true;setTimeout(()=>{if(!loaded)renderShared()},0)}}}catch(e){}
                if (!window.firebase) throw new Error('SDK absent');
                firebase.initializeApp(firebaseConfig);
                initMedia();
                const root = firebase.database().ref('evg');
                firebase.database().ref('.info/connected').on('value', s => {
                    connected = !!s.val();
                    radio.network(connected);
                    resumeScores();
                    statusSync();
                });
                statusSync();
                db = root.child('v2');
                let current;
                try { current = await db.once('value'); }
                catch (e) {
                    if (e.code !== 'PERMISSION_DENIED') throw e;
                    db = root.child('state/v2');
                    current = await db.once('value');
                }
                if (!current.exists()) {
                    const source = db.parent.key === 'state'
                        ? {state:(await db.parent.once('value')).val()}
                        : (await root.once('value')).val() || {};
                    seed = reprise(source);
                }
                let timer;
                db.on('value', snap => {
                    if (snap.exists()) seed = null;
                    tree = snap.val() || seed || {};window.vzCached=false;clearTimeout(window.vzSaveT);window.vzSaveT=setTimeout(()=>{try{localStorage.setItem('vz-tree-v2',JSON.stringify(tree))}catch(e){}},900);
                    loaded = true;
                    renderRanks(); resumeScores();
                    statusSync();
                    appState = buildState(tree);
                    clearTimeout(timer);
                    timer = setTimeout(renderShared, 60);
                }, denied);
            } catch (e) { denied(e); }
        }

        function askWhoIsIt() {
            try { if (window.evgOnboard && window.evgOnboard(selectParticipant, PARTICIPANTS, () => radio.welcome())) return; } catch (e) {}
            try { if (PARTICIPANTS.includes(localStorage.getItem('evg_user'))) return; } catch (e) {}
            const box = document.createElement('div');
            box.id = 'whoModal';
            box.style.cssText = 'position:fixed;inset:0;z-index:48;background:rgba(6,4,14,.94);display:flex;align-items:center;justify-content:center;padding:20px';
            box.innerHTML = '<div style="max-width:360px;text-align:center"><p class="text-xl font-black text-white mb-4">T’es qui ? 😎</p><div class="flex flex-wrap gap-2 justify-center"></div></div>';
            PARTICIPANTS.forEach(name => {
                const b = document.createElement('button');
                b.type = 'button';
                b.textContent = name;
                b.className = 'px-4 py-2.5 rounded-xl text-sm font-extrabold bg-white/10 text-white border border-white/20';
                b.onclick = () => { box.remove(); selectParticipant(name);radio.welcome(); };
                box.querySelector('.flex').appendChild(b);
            });
            document.body.appendChild(box);
        }

        // ==========================================
        // 6. LOGIQUE NIVEAU DE BLEU & VISUEL THOMAS
        // ==========================================
        function getCurrentBleuLevel(score) {
            return BLEU_LEVELS.find(lvl => score >= lvl.min && score <= lvl.max) || BLEU_LEVELS[0];
        }

        function getThomasBlueVisualConfig(score) {
            if (score <= 2) {
                return {
                    filter: 'none',
                    stamp: '<span class="px-2 py-0.5 rounded bg-sky-400/85 text-black font-black text-[9px] uppercase">🩵 Bleu Clair</span>'
                };
            }
            if (score <= 5) {
                return {
                    filter: 'hue-rotate(12deg) saturate(1.25)',
                    stamp: '<span class="px-2 py-0.5 rounded bg-cyan-500/85 text-black font-black text-[9px] uppercase">🌊 Bleu Azur</span>'
                };
            }
            if (score <= 9) {
                return {
                    filter: 'hue-rotate(28deg) saturate(1.55) contrast(1.15)',
                    stamp: '<span class="px-2 py-0.5 rounded bg-sky-500/90 text-white font-black text-[9px] uppercase">⚙️ Bleu Métal</span>'
                };
            }
            if (score <= 14) {
                return {
                    filter: 'hue-rotate(52deg) saturate(1.9) contrast(1.25)',
                    stamp: '<span class="px-2 py-0.5 rounded bg-blue-600/90 text-cyan-200 font-black text-[9px] uppercase">⚡ Bleu Électrique</span>'
                };
            }
            if (score <= 19) {
                return {
                    filter: 'hue-rotate(85deg) saturate(2.1) contrast(1.35)',
                    stamp: '<span class="px-2 py-0.5 rounded bg-indigo-700/95 text-indigo-200 font-black text-[9px] uppercase">🌌 Bleu Nuit</span>'
                };
            }
            return {
                filter: 'hue-rotate(115deg) saturate(2.1) contrast(1.4)',
                stamp: '<span class="px-2 py-0.5 rounded bg-vice-pink text-white font-black text-[9px] uppercase">👑 Bleu Bite Suprême</span>'
            };
        }

        function buildThomasBlueIllustration(score, photoUrl = '') {
            const src = photoUrl || 'assets/thomas11.webp';
            return `
                <img src="${src}" onerror="this.onerror=null; this.src='assets/affiche-cases-v116.webp'; this.onerror=function(){ this.onerror=null; if(this.parentElement)this.parentElement.innerHTML='<div class=\\'w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-sky-500/20 to-indigo-950 text-sky-300 p-2 text-center\\'><span class=\\'text-2xl mb-1\\'>🔵</span><span class=\\'text-[10px] font-black uppercase\\'>THOMAS • NIVEAU BLEU</span></div>'; };" alt="Thomas Niveau de Bleu" class="w-full h-full object-contain">
            `;
        }

        async function triggerBleuBite() {
            const count = (appState.bleuBiteCount || 0) + 1;
            const author = currentUser;
            if(!await writeShared(ref => ref.update({
                bleuBiteCount: firebase.database.ServerValue.increment(1),
                bleuBiteLastBy: author,
                respectBonus: firebase.database.ServerValue.increment(25)
            })))return;

            const lvl = getCurrentBleuLevel(count);

            radio.cue(audioLinks.has('bleubite')?'blue':'friday');

            const card = document.getElementById('bleuBiteCard');
            if (card) {
                card.classList.remove('bleu-pop');
                void card.offsetWidth;
                card.classList.add('bleu-pop');
            }

            showMissionBanner(
                `🔵 « BLEU MÉTAL, BLEU BITE ! » #${count} • ${lvl.name.toUpperCase()}`,
                `${currentUser} a fait grimper Thomas au niveau ${lvl.name} (+25 Respect).`,
                25
            );
        }

        function adjustBleuBite(delta) {
            syncAdd('bleuBiteCount', delta, true);
            showToast(`Niveau de Bleu ajusté : ${appState.bleuBiteCount}`);
        }

        function previewBleuLevel(index) {
            const lvl = BLEU_LEVELS[index];
            if (!lvl) return;
            radio.cue('blue');
            showToast(`${lvl.emoji} ${lvl.name} (${lvl.min}${lvl.max < 900 ? '–' + lvl.max : '+'} pts) : ${lvl.desc}`);
        }

        function renderBleuBite() {
            const count = appState.bleuBiteCount || 0;
            const lvl = getCurrentBleuLevel(count);
            const vis = getThomasBlueVisualConfig(count);
            const pct = Math.min(100, Math.max(5, Math.round((count / 20) * 100)));

            const topCount = document.getElementById('topBleuCount');
            const countPill = document.getElementById('bleuCountPill');
            const titleEl = document.getElementById('bleuCurrentTitle');
            const descEl = document.getElementById('bleuCurrentDesc');
            const scoreEl = document.getElementById('bleuScoreText');
            const lastEl = document.getElementById('bleuLastTrigger');
            const barEl = document.getElementById('bleuProgressBar');
            const cardBadge = document.getElementById('thomasCardBleuBadge');
            const grid = document.getElementById('bleuLevelsGrid');

            if (topCount) topCount.textContent = String(count);
            if (countPill) countPill.textContent = String(count);
            if (titleEl) titleEl.textContent = lvl.name.toUpperCase();
            if (descEl) descEl.textContent = lvl.desc;
            if (scoreEl) scoreEl.textContent = String(count);

            const floatEmoji = document.getElementById('floatingBleuEmoji');
            const floatLvl = document.getElementById('floatingBleuLevelLabel');
            const floatCnt = document.getElementById('floatingBleuCount');
            if (floatEmoji) floatEmoji.textContent = lvl.emoji;
            if (floatLvl) floatLvl.textContent = lvl.name;
            if (floatCnt) floatCnt.textContent = String(count);

            const mediaBox = document.getElementById('thomasBlueMedia');
            const overlayBox = document.getElementById('thomasBlueOverlay');
            const statusLabel = document.getElementById('thomasBlueStatusLabel');
            if (mediaBox) {
                mediaBox.style.filter = vis.filter;
                mediaBox.innerHTML = buildThomasBlueIllustration(count, appState.thomasPhoto);
            }
            if (overlayBox) {
                overlayBox.innerHTML = vis.stamp;
            }
            if (statusLabel) {
                statusLabel.textContent = `${lvl.tag} • ${lvl.name}`;
            }

            if (lastEl) {
                lastEl.textContent = appState.bleuBiteLastBy
                    ? `Dernier déclenchement par ${appState.bleuBiteLastBy}`
                    : 'En attente du premier clic';
            }
            if (barEl) {
                barEl.style.width = `${pct}%`;
                barEl.className = `h-full rounded-full transition-all duration-300 bg-gradient-to-r ${lvl.barClass}`;
            }
            if (cardBadge) {
                cardBadge.textContent = `${lvl.emoji} ${lvl.name} (${count})`;
                cardBadge.className = `px-2.5 py-1 rounded-lg border text-[10px] font-black uppercase tracking-wider ${lvl.badgeClass}`;
            }
            if (grid) {
                grid.innerHTML = BLEU_LEVELS.map((item, idx) => {
                    const active = item.name === lvl.name;
                    const unlocked = count >= item.min;
                    return `<button type="button" onclick="previewBleuLevel(${idx})" class="dos-lvl ${active ? 'on' : unlocked ? 'ok' : ''}"><span>${item.emoji}</span><b>${item.name}</b><small>${item.min}${item.max < 900 ? '–' + item.max : '+'}</small></button>`;
                }).join('');
            }
        }

        // ==========================================
        // 7. NAVIGATION, TOASTS, CHEAT & ÉTOILES WANTED
        // ==========================================
                function dismissPanel(){ document.querySelectorAll('dialog[open]').forEach(d=>d.close()); }
        function panel(key){
            fuga.pause();
            if(dodgeGame.running&&!dodgeGame.paused)racePause();
            document.getElementById(key).showModal();
        }
        function day(i,manual=false){window.duoDay?.(i);
            if(manual&&i!==1)radio.visit(i===0?'friday':'sunday');
            document.querySelectorAll('.days button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
            document.querySelectorAll('.agenda').forEach((el,j)=>el.hidden=i!==j);
        }
        function showHQ(id,move=true){
            fuga.pause();
            dismissPanel();
            if(move && document.getElementById('tab-qg').classList.contains('hidden'))switchTab('qg');
            if(id!=='race'&&dodgeGame.running&&!dodgeGame.paused)racePause();
            document.querySelectorAll('#hqHome,.subview').forEach(el=>el.hidden=el.id!==id);
            if(move)window.scrollTo(0,0);
            if(id==='wanted')mwRender();if(move&&['target','bets'].includes(id))radio.visit(id==='target'?'dossier':'bets');
            if(id==='race') {
                if(!document.getElementById('fugaStage').hidden){fuga.enter();return}
                resizeDodgeCanvas();
                const c=document.getElementById('thomasDodgeCanvas');
                drawThomasDodgeScene(c.getContext('2d'),c.width,c.height,performance.now());
            }
        }
        const FXMAP={album:'album',mwCount:'drinks',mwContracts:'bounties',quests:'quests',wheelCard:'wheelch'};
        function focusCh(id){if(window.dx)dx.hub(undefined,FXMAP[id]||id)}
        function jumpTo(tab,id){
            if(tab==='challenges'&&FXMAP[id]){focusCh(id);return}
            switchTab(tab);
            const el=document.getElementById(id);
            if(el)el.scrollIntoView({block:'start',behavior:'instant'});
        }
        function placesHQ(filter){
            const search=document.querySelector('[oninput*="setPlaceSearch"]');
            if(search)search.value='';
            placeSearchQuery='';
            setPlaceFilter(filter); jumpTo('places','catalog');
        }
        document.addEventListener('click',event=>{
            if(event.target.closest('.tools button'))dismissPanel();
        },true);

        function switchTab(tabId) {
            document.querySelectorAll('.ch-focus').forEach(e=>e.classList.remove('ch-focus'));
            document.querySelectorAll('#tab-challenges .ch-on').forEach(e=>e.classList.remove('ch-on'));
            if(window.dx&&dx.unfocus)dx.unfocus();
            fuga.pause();
            dismissPanel();
            if(tabId==='qg') showHQ('hqHome',false);
            document.querySelectorAll('.mobile-tab-btn').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===tabId?'page':'false'));
            if(tabId!=='qg'&&dodgeGame.running&&!dodgeGame.paused)racePause();
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
            const target = document.getElementById(`tab-${tabId}`);
            if (target) target.classList.remove('hidden');

            document.querySelectorAll('.tab-btn').forEach(btn => {
                const isActive = btn.dataset.tab === tabId;
                btn.className = isActive
                    ? 'tab-btn px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer bg-vice-pink text-white shadow-[0_0_16px_rgba(255,42,133,0.5)]'
                    : 'tab-btn px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10';
            });

            document.querySelectorAll('.mobile-tab-btn').forEach(btn => {
                const isActive = btn.dataset.tab === tabId;
                btn.className = isActive
                    ? 'mobile-tab-btn bottom-nav-active flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[10px] font-black transition cursor-pointer'
                    : 'mobile-tab-btn flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[10px] font-bold text-slate-300 hover:text-white transition cursor-pointer';
            });

            window.scrollTo(0,0);
        }

        let toastTimer = null;
        function showToast(msg) {
            const box = document.getElementById('toastBanner');
            const label = document.getElementById('toastMessage');
            if (!box || !label) return;
            label.textContent = msg;
            box.classList.remove('hidden');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => box.classList.add('hidden'), 3200);
        }

        let missionTimer = null;
        function showMissionBanner(header, text, pts) {
            const banner = document.getElementById('missionBanner');
            const hEl = document.getElementById('missionHeader');
            const tEl = document.getElementById('missionText');
            if (!banner || !hEl || !tEl) return;
            hEl.innerHTML = `${header} • RESPECT +<span id="missionPts">${pts}</span>`;
            tEl.textContent = text;
            banner.classList.remove('hidden');
            clearTimeout(missionTimer);
            missionTimer = setTimeout(() => banner.classList.add('hidden'), 4200);
        }

        function activateViceCheat() {
            syncAdd('respectBonus', 500);
            syncSet('wantedStars', 6);
            evgPassed();
            const msgs = [
                'Code triche activé : tournée générale offerte par la maison !',
                'Mode Vice Zaragoza : immunité totale contre la gueule de bois !',
                'Respect +500 : Thomas est officiellement intouchable à El Tubo !'
            ];
            showMissionBanner('CHEAT ACTIVATED', msgs[Math.floor(Math.random() * msgs.length)], 500);
        }

        function setWantedStars(n) {
            syncSet('wantedStars', n);
            if (n === 6) {
                radio.cue('police');
                showToast('🚨 ALERTE 6 ÉTOILES : Tout Saragosse recherche Thomas !');
            }
        }

        function renderWantedStars() {
            const count = appState.wantedStars || 6;
            const buildHtml = () => Array.from({ length: 6 }, (_, i) => {
                const active = i < count;
                return `<button type="button" aria-label="${i+1} étoiles" onclick="setWantedStars(${i + 1})" class="cursor-pointer transition hover:scale-125 ${active ? 'text-vice-gold drop-shadow-[0_0_8px_rgba(255,209,102,0.85)]' : 'text-slate-600'}">★</button>`;
            }).join('');

            const dBar = document.getElementById('wantedStarsBar');
            const mBar = document.getElementById('wantedStarsBarMobile');
            if (dBar) dBar.innerHTML = buildHtml();
            if (mBar) mBar.innerHTML = buildHtml();
        }

        function shareWhatsApp() {
            const url = location.origin + location.pathname;
            window.open('https://wa.me/?text=' + encodeURIComponent('EVG de Thomas 🍻 ' + url), '_blank', 'noopener');
        }

        function shareGroupLink() {
            const url = window.location.href;
            const ta = document.createElement('textarea');
            ta.value = url;
            document.body.appendChild(ta);
            ta.select();
            try {
                document.execCommand('copy');
                showToast('🔗 Lien de l’appli copié !');
            } catch (e) {
                showToast('Copie l’adresse dans ton navigateur pour la partager.');
            }
            document.body.removeChild(ta);
        }

        // ==========================================
        // 8. PARTICIPANTS, COMPTE À REBOURS & QG
        // ==========================================
        function selectParticipant(name) {
            currentUser = name; mwRender();fuga.board(); dismissPanel(); renderRanks();
            try { localStorage.setItem('evg_user', name); } catch (e) {}
            renderParticipants();
            renderPlaces();
            renderKartingPoll();
            renderFunModules();
            showToast(`Connecté en tant que ${name}`);
        }

        function renderParticipants() {
            document.getElementById('crewName').textContent=currentUser;
            const bar = document.getElementById('participantsBar');
            const payerSel = document.getElementById('expensePayerSelect');
            if (bar) {
                bar.innerHTML = PARTICIPANTS.map(name => {
                    const active = name === currentUser;
                    return `<button type="button" onclick="radio.cue('crew');selectParticipant('${name.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                        active
                            ? 'bg-vice-pink text-white shadow-[0_0_12px_rgba(255,42,133,0.5)]'
                            : 'bg-white/5 hover:bg-white/15 text-slate-300 border border-white/10'
                    }">${name}</button>`;
                }).join('');
            }
            if (payerSel) {
                payerSel.innerHTML = PARTICIPANTS.map(p => `<option value="${p}" ${p === currentUser ? 'selected' : ''}>${p}</option>`).join('');
            }
        }

        function startCountdown() {
            const target = new Date('2027-02-26T14:00:00+01:00').getTime();
            const tick = () => {
                const diff = Math.max(0, target - Date.now());
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
                const mins = Math.floor((diff / (1000 * 60)) % 60);
                const secs = Math.floor((diff / 1000) % 60);
                const set = (id, val) => {
                    const el = document.getElementById(id);
                    if (el) el.textContent = String(val).padStart(2, '0');
                };
                if(!diff){document.getElementById('clock').textContent=Date.now()<Date.parse('2027-03-01T00:00:00+01:00')?'Bienvenue à Saragosse !':'Week-end terminé • Place aux souvenirs';return}
                set('cdDays', days);
                set('cdHours', hours);
                set('cdMins', mins);
                set('cdSecs', secs);
            };
            tick();
            setInterval(tick, 1000);
        }

        function uploadThomasPhoto(event){return importMedia(event,'avatar')}

        function getVoteCount(itemId) {
            const voters = appState.votes[itemId];
            return Array.isArray(voters) ? voters.length : 0;
        }

        function hasUserVoted(itemId) {
            const voters = appState.votes[itemId];
            return Array.isArray(voters) && voters.includes(currentUser);
        }

        async function toggleVote(itemId) {
            const remove=hasUserVoted(itemId);
            if(await syncSet(`votes/${itemId}/${currentUser}`,remove?null:true))radio.cue(remove?'no':'yes');
        }

        function updateQG() {
            document.getElementById('blueHome').textContent='• '+appState.bleuBiteCount+' 🔵';
            const respectEl = document.getElementById('respectScore');
            if (respectEl) respectEl.textContent = `${appState.respect || 150} pts`;

            const avatarBox = document.getElementById('thomasAvatarBox');
            if(avatarBox && !appState.thomasPhoto && avatarBox.dataset?.portrait){avatarBox.textContent='THOMAS 6★';delete avatarBox.dataset.portrait}
            if (avatarBox && appState.thomasPhoto) {
                avatarBox.dataset.portrait="1";
                avatarBox.innerHTML = `<img src="${appState.thomasPhoto}" alt="Thomas" class="w-full h-full object-contain">`;
            }

            const customStays = (appState.customPlaces || []).filter(p => p.cat === 'stay');
            const topStayEl = document.getElementById('qgTopStay');
            const topStayMeta = document.getElementById('qgTopStayMeta');
            if (topStayEl && topStayMeta) {
                if (customStays.length === 0) {
                    topStayEl.textContent = 'À ajouter par le groupe';
                    topStayMeta.textContent = 'Vos liens Airbnb / Booking';
                } else {
                    const sortedStays = [...customStays].sort((a, b) => getVoteCount(b.id) - getVoteCount(a.id));
                    const bestStay = sortedStays[0];
                    const v = getVoteCount(bestStay.id);
                    topStayEl.textContent = bestStay.name;
                    topStayMeta.textContent = `${v > 0 ? '🔥 ' : ''}${v} vote${v > 1 ? 's' : ''} • ${bestStay.price || 'Lien ajouté'}`;
                }
            }

            const allItems = [...PLACES_CATALOG, ...(appState.customPlaces || []).filter(p => p.cat !== 'stay')];
            const sortedSpots = [...allItems].sort((a, b) => getVoteCount(b.id) - getVoteCount(a.id));
            const topSpot = sortedSpots[0];
            const topVotes = topSpot ? getVoteCount(topSpot.id) : 0;
            const qgSpotEl = document.getElementById('qgTopSpot');
            const qgSpotMeta = document.getElementById('qgTopSpotMeta');
            if (qgSpotEl && qgSpotMeta) {
                if (topVotes > 0) {
                    qgSpotEl.textContent = topSpot.name;
                    qgSpotMeta.textContent = `🔥 ${topVotes} vote${topVotes > 1 ? 's' : ''} • ${topSpot.area || topSpot.sub}`;
                } else {
                    qgSpotEl.textContent = 'En attente de votes';
                    qgSpotMeta.textContent = '0 vote • Lieux & Acti';
                }
            }
        }

        // ==========================================
        // 9. PRÉDICTIONS & PARIS EVG
        // ==========================================
        const PREDICTION_CONFIG = [
            { key: 'firstOut', title: 'Qui craque en premier le vendredi ?', icon: 'fa-bed', color: 'text-vice-pink', options: PARTICIPANTS },
            { key: 'kartWinner', title: 'Vainqueur du Grand Prix Karting ?', icon: 'fa-trophy', color: 'text-vice-gold', options: PARTICIPANTS },
            { key: 'bedTime', title: 'Heure de coucher du samedi soir ?', icon: 'fa-moon', color: 'text-vice-cyan', options: ['02h30 (raisonnable)', '04h00 (mode El Tubo)', '05h30 (le soleil se lève)', 'Jamais couché (direct petit-déj)'] }
        ];

        async function setPrediction(key, val) {
            if (!await syncSet(`predictions/${key}`, val)) return;
            radio.cue('prediction');showToast(`Pronostic mis à jour : ${val}`);
        }

        function drawRandomPredictionToast() {
            const randomGuy = PARTICIPANTS[Math.floor(Math.random() * PARTICIPANTS.length)];
            const scenarios = [
                `La boule de cristal annonce que ${randomGuy} va lancer la plus grosse tournée d’El Tubo !`,
                `Verdict : ${randomGuy} finira avec les lunettes noires dès samedi 10h du matin.`,
                `Prédiction officielle : ${randomGuy} battra Thomas au premier virage du karting !`
            ];
            radio.cue('bets');showToast(scenarios[Math.floor(Math.random() * scenarios.length)]);
        }

        function renderPredictions() {
            const grid = document.getElementById('predictionsGrid');
            if (!grid) return;
            grid.innerHTML = PREDICTION_CONFIG.map(cfg => {
                const currentVal = appState.predictions[cfg.key] || cfg.options[0];
                return `
                    <div class="bg-black/45 border border-white/10 rounded-2xl p-3.5">
                        <p class="text-[11px] font-black uppercase ${cfg.color} mb-2">
                            <i class="fa-solid ${cfg.icon} mr-1"></i> ${cfg.title}
                        </p>
                        <select onchange="setPrediction('${cfg.key}', this.value)" class="w-full bg-[#130f26] border border-white/15 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-vice-pink">
                            ${cfg.options.map(opt => `<option value="${opt}" ${opt === currentVal ? 'selected' : ''}>${opt}</option>`).join('')}
                        </select>
                    </div>
                `;
            }).join('');
        }

        // ==========================================
        // 10. LIEUX, KARTING & FILTRES
        // ==========================================
        function renderKartingPoll() {
            const grid = document.getElementById('kartingPollGrid');
            if (!grid) return;
            grid.innerHTML = KARTING_CIRCUITS.map(k => {
                const votes = getVoteCount(k.id);
                const voted = hasUserVoted(k.id);
                return `
                    <div class="bg-black/50 border ${voted ? 'border-vice-gold shadow-[0_0_18px_rgba(255,209,102,0.28)]' : 'border-white/15'} rounded-2xl p-3.5 flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between gap-2 mb-1">
                                <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-vice-gold/15 text-vice-gold">${k.rating}</span>
                                <a href="${k.mapsUrl}" target="_blank" rel="noopener noreferrer" class="text-[11px] text-vice-cyan hover:underline font-bold">
                                    Maps <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                                </a>
                            </div>
                            <h3 class="font-extrabold text-sm text-white mb-1">${k.name}</h3>
                            <p class="text-[11px] font-bold text-vice-gold mb-1">${k.price}</p>
                            <p class="text-[11px] text-slate-400 mb-3">${k.format}</p>
                        </div>
                        <button type="button" onclick="toggleVote('${k.id}')" class="w-full py-2 rounded-xl text-xs font-black uppercase transition cursor-pointer ${
                            voted
                                ? 'bg-vice-gold text-black'
                                : 'bg-white/10 hover:bg-vice-gold/25 text-white border border-white/15'
                        }">
                            ${votes > 0 ? '🔥 ' : ''}${voted ? 'Voté' : 'Voter'} (${votes})
                        </button>
                    </div>
                `;
            }).join('');
        }

        let nzMineOnly=false,nzPath=-1,nzZone='';
        const nzZones={
           'Vieille ville':['El Temple','El Tubo','El Pilar','Casco histórico','La Magdalena'],
           'Centre et Gran Vía':['Centre','Gran Vía','San Miguel','Camino de las Torres','Coso'],
           'Universidad':['Universidad'],'Delicias':['Delicias'],'Rive gauche':['Rive gauche','Actur','Arrabal'],'Torrero':['Torrero']
        };
        const nzRoutes=[['hoppy','smith','kenbo'],['encantadora','boss','parros'],['moonlight','campana','daluxe'],['gallagher','superhits','sarao'],['bull','guinness','hide']];
        const nzTabs={clubs:'Boîtes',bars:'Bars',party:'Toute la nuit',food:'Restos',activity:'Activités',stay:'Logements',all:'Tout'};
        const nz=id=>document.getElementById(id);
        const nzKey=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
        function nzReset(){
            nzMineOnly=false;nzPath=-1;nzZone='';placeSubFilter='all';placeSearchQuery='';placeSortMode='default';
            nz('placeSearchInput').value='';nz('placeSortSelect').value='default';renderPlaces();
        }
        function nzRoute(i){
            setPlaceFilter('party');nzPath=i;nz('nzRoutes').open=false;renderPlaces();
            nz('nzCount').scrollIntoView({block:'center'});
        }
        function nzVotes(){
            setPlaceFilter('party');nz('placeSortSelect').value='votes';setPlaceSort('votes');
            nz('nzCount').scrollIntoView({block:'center'});
        }
        function setPlaceFilter(cat){
            if(cat==='food'||['party','bars','clubs'].includes(cat))radio.visit(cat==='food'?'food':'party');
            placeFilter=cat;nzReset();window.duoSpot?.(cat);
        }
        function setPlaceSubFilter(sub){placeSubFilter=sub;renderPlaces()}
        function setPlaceSearch(q){placeSearchQuery=nzKey(q);renderPlaces()}
        function setPlaceSort(mode){placeSortMode=mode;renderPlaces()}
        function renderPlaces(){
            const grid=nz('placesCatalogGrid');
            if(!grid)return;
            const all=[...appState.customPlaces,...PLACES_CATALOG];
            const night=all.filter(p=>p.cat==='party');
            const best=Math.max(0,...night.map(p=>getVoteCount(p.id)));
            const names=night.filter(p=>getVoteCount(p.id)===best).map(p=>p.name);
            nz('nzLeader').textContent=best?'★ '+names.slice(0,2).join(' / ')+(names.length>2?' +'+(names.length-2):'')+' · '+best+' vote'+(best>1?'s':'')+' →':'★ Choisir le spot du groupe →';
            nz('nzTabs').innerHTML=Object.entries(nzTabs).map(([k,t])=>`<button aria-pressed="${placeFilter===k}" onclick="setPlaceFilter('${k}')">${t}</button>`).join('');
            nz('nzNight').hidden=!['party','bars','clubs'].includes(placeFilter);
            nz('nzKart').hidden=!['activity','all'].includes(placeFilter);
            let list=all.filter(p=>placeFilter==='all'||p.cat===placeFilter||p.kind===placeFilter);
            if(nzPath>=0)list=nzRoutes[nzPath].map(k=>list.find(p=>p.id==='party_'+k)).filter(Boolean);
            const walk=nz('nzWalk');
            walk.hidden=nzPath<0;
            if(nzPath>=0&&list.length===3){
                const [origin,waypoints,destination]=list.map(p=>encodeURIComponent(p.name+', '+p.address+', Zaragoza, España'));
                walk.href='https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+origin+'&waypoints='+waypoints+'&destination='+destination;
            }
            nz('placeSortSelect').disabled=nzPath>=0;
            const zone=nz('nzZone');
            nz('nzZoneBox').hidden=nzPath>=0||!['clubs','bars','party'].includes(placeFilter);
            if(!nz('nzZoneBox').hidden){
                const options=Object.entries(nzZones).filter(([z,areas])=>list.some(p=>areas.includes(p.area)));
                zone.innerHTML='<option value="">Tous les secteurs</option>'+options.map(([z])=>'<option>'+esc(z)+'</option>').join('');
                zone.value=nzZone;
                if(nzZone)list=list.filter(p=>nzZones[nzZone]?.includes(p.area));
            }
            const tags=p=>p.tags||[p.sub];
            const subs=placeFilter==='all'||nzPath>=0?[]:[...new Set(list.flatMap(tags).filter(Boolean))];
            const bar=nz('placeSubFiltersBar');
            bar.innerHTML=subs.length>1?['all',...subs].map((s,i)=>`<button data-index="${i}" aria-pressed="${placeSubFilter===s}">${i?esc(s):'Tous'}</button>`).join(''):'';
            bar.onclick=e=>{const i=e.target.dataset.index;if(i!=null)setPlaceSubFilter(i==='0'?'all':subs[Number(i)-1])};
            if(placeSubFilter!=='all')list=list.filter(p=>tags(p).includes(placeSubFilter));
            if(nzMineOnly)list=list.filter(p=>hasUserVoted(p.id));
            if(placeSearchQuery)list=list.filter(p=>nzKey([p.name,p.area,p.address,p.desc,p.sub,...tags(p)].join(' ')).includes(placeSearchQuery));
            if(placeSortMode==='votes')list.sort((a,b)=>getVoteCount(b.id)-getVoteCount(a.id));
            if(placeSortMode==='alpha')list.sort((a,b)=>a.name.localeCompare(b.name,'fr'));
            nz('nzMine').setAttribute('aria-pressed',String(nzMineOnly));
            nz('nzCount').textContent=(nzPath>=0?'Parcours 0'+(nzPath+1)+' · ':'')+list.length+' lieu'+(list.length===1?'':'x');
            if(!list.length){grid.innerHTML='<p>'+(placeFilter==='stay'?'Ajoutez votre premier logement ou effacez les filtres.':'Aucun lieu trouvé. Essayez une autre catégorie ou effacez les filtres.')+'</p>';return}

            grid.innerHTML=list.map((p,i)=>{
                const votes=getVoteCount(p.id),on=hasUserVoted(p.id);
                const style=p.kind==='clubs'?'nzClub':p.kind==='bars'?'nzBar':'';
                const link=(url,txt)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${txt} ↗</a>`;
                const title=p.kind?tags(p).join(' · '):p.sub;
                const extra=p.kind?(p.kind==='bars'?'BAR':'CLUB'):[p.rating,p.price].filter(Boolean).join(' · ');
                return `<article class="${style} ${on?'nzChosen':''}">
                    <div class="nzMeta"><b>${esc(title)}</b><span>${esc(extra)}</span></div>
                    <h3>${nzPath>=0?String(nzRoutes[nzPath].indexOf(p.id.slice(6))+1)+' · ':''}${esc(p.name)}</h3>
                    <strong>${esc(p.area)}${p.address?' · '+esc(p.address):''}</strong>
                    <p>${esc(p.desc)}</p>
                    ${p.id==='party_oasis'&&votes?'<small>Inclut les anciens votes « Oasis / Kenbo ».</small>':''}
                    <div class="nzActions"><button aria-pressed="${on}" aria-label="${on?'Retirer mon vote pour':'Voter pour'} ${esc(p.name)} · ${votes}" onclick="toggleVote('${p.id}')">${on?'♥ Voté':'♡ Voter'} · ${votes}</button>
                    ${link(p.mapsUrl,p.link?'Plan':'Ouvrir')}${p.link?link(p.link,p.id==='party_supernova'?'Contact':p.kind==='clubs'?'Soirées':'Infos'):''}</div></article>`;
            }).join('');
        }
        async function addCustomPlace() {
            const category=nz('newPlaceCat').value||'stay',kind=['bars','clubs'].includes(category)?category:null,cat=kind?'party':category;
            const name = (document.getElementById('newPlaceName')?.value || '').trim();
            const price = (document.getElementById('newPlacePrice')?.value || '').trim() || 'À définir';
            const url = (document.getElementById('newPlaceUrl')?.value || '').trim();

            if (!name) {
                showToast('Indique un nom pour l’ajouter !');
                return;
            }
            const placeId = newId('cust_');
            if (!await syncSet(`customPlaces/${placeId}`, {
                at: Date.now(),
                cat, kind,
                sub: cat === 'stay' ? 'Lien Groupe' : 'Ajout Groupe',
                name,
                area: `Proposé par ${currentUser}`,
                price,
                rating: 'Groupe',
                desc: url ? 'Lien partagé par le groupe pour voter.' : `Suggestion ajoutée par ${currentUser}.`,
                mapsUrl: url ? (/^https?:\/\//i.test(url) ? url : 'https://' + url) : `https://www.google.com/maps/search/${encodeURIComponent(name + ' Zaragoza')}`
            })) return;

            document.getElementById('newPlaceName').value = '';
            document.getElementById('newPlacePrice').value = '';
            document.getElementById('newPlaceUrl').value = '';

            nz('nzAdd').open=false;setPlaceFilter(category);radio.cue('posted');showToast(`✅ « ${name} » ajouté !`);
        }

        // ==========================================
        // 11. ONGLET SUR PLACE (ROUE FESTIVE & MISSIONS)
        // ==========================================
        const SHOOTER_WHEEL_ITEMS = [
            '🔥 Tournée de Chupitos Tequila pour toute la table !',
            '🔵 Spécial « Bleu Bite » : Thomas choisit le shot le plus loufoque de la carte !',
            '🌶️ Shot Mezcal / Tabasco : celui qui grimace paie la prochaine !',
            '🍋 Shot Vodka Caramel / Citron : cul sec synchronisé des 12 !',
            '👑 Thomas désigne son binôme de tournée pour les 30 prochaines minutes !',
            '🍻 Pinte de Estrella Galicia / Ambar offerte au futur marié !'
        ];

        const CLUB_WHEEL_ITEMS = PLACES_CATALOG.filter(p=>p.kind==='clubs').map(p=>'🪩 '+p.name+' • '+p.address+' · Vérifiez la soirée');
        
        const INSTANT_MISSIONS = [
            '🔵 Mission Bleu Bite : Thomas doit placer « Bleu bite ! » en commandant au barman.',
            '📸 Photo collective avec un inconnu ou le serveur du bar en moins de 3 minutes.',
            '🇪🇸 Thomas doit faire un toast de 15 secondes en espagnol devant tout le groupe.',
            '🕺 Thomas lance une chorégraphie de 10 secondes sur la musique du bar.',
            '🥂 Le dernier qui pose son pouce sur la table paie la prochaine tournée d’eau ou de cañas !',
            '🎾 Thomas commande sa prochaine boisson en mimant un service de Federer.',
            '😱 Tout le bar doit crier « Allez Djoko ! ». Thomas n’a pas le droit de bouder.'
        ];

        function spinPartyWheel(mode) {
            const list = mode === 'shooter' ? SHOOTER_WHEEL_ITEMS : CLUB_WHEEL_ITEMS;
            const resEl = document.getElementById('wheelResultText');
            if (!resEl) return;
            resEl.textContent = '🎰 La roue tourne...';
            radio.cue('wheel');
            setTimeout(() => {
                const choice = list[Math.floor(Math.random() * list.length)];
                resEl.textContent = choice;
            }, 350);
        }

        function drawInstantMission() {
            const box = document.getElementById('instantMissionBox');
            if (!box) return;
            const mission = INSTANT_MISSIONS[Math.floor(Math.random() * INSTANT_MISSIONS.length)];
            box.textContent = mission;
            radio.cue('challenge');
        }

        // ==========================================
        // 12. DÉFIS, ALCOOL, PRIMES, VOTE ÉCLAIR, PUNCHLINES & PHOTOS
        // ==========================================
        async function addChallenge() {
            const input = document.getElementById('newChallengeInput');
            const text = (input?.value || '').trim();
            if (!text) return;
            if (!await syncSet(`challenges/${newId('ch_')}`, { text, pts: 150, at: Date.now() })) return;
            input.value = '';
            radio.cue('posted');showToast('Gage ajouté !');
        }

        async function toggleChallengeDone(id) {
            const ch = appState.challenges.find(c => c.id === id);
            if (!ch) return;
            if(id!=='ch_4')return mwAsk('done',id);
            const nowDone = !ch.done;
            if (!await syncSet(`done/${id}`, nowDone || null)) return;
            if (nowDone) {
                evgPassed();
                showMissionBanner('GAGE VALIDÉ', ch.text, ch.pts);
            }
        }

        async function changeDrinkCount(person, delta) {
            if(!crew(person)||league().closed)return;
            if(await mwUpdate((t,l)=>{
                if(l.closed)return false;
                t.drinks=t.drinks||{};
                t.drinks[person]=Math.max(0,(Number(t.drinks[person])||0)+delta);
            })&&delta>0)radio.cue('drinks');
        }

        function renderChallengesAndDrinks() {
            const chList = document.getElementById('challengesList');
            if (chList) {
                chList.innerHTML = appState.challenges.map(ch => `
                    <div class="bg-black/45 border ${ch.done ? 'border-emerald-400/50 bg-emerald-500/10' : 'border-white/10'} rounded-2xl p-3 flex items-center justify-between gap-2.5">
                        <div class="text-xs">
                            <p class="font-bold ${ch.done ? 'line-through text-slate-400' : 'text-white'}">${esc(ch.text)}</p>
                            <span class="text-[10px] font-black text-vice-gold">${ch.id==='ch_4'?'Hors classement':'+150 pts · '+esc(league().done?.[ch.id]?.name||(ch.done?'À attribuer':'Gage'))}</span>
                        </div>
                        <button type="button" onclick="toggleChallengeDone('${ch.id}')" class="px-3 py-1.5 rounded-xl text-[11px] font-black uppercase cursor-pointer shrink-0 ${
                            ch.done ? 'bg-emerald-500 text-black' : 'bg-vice-pink/20 hover:bg-vice-pink text-vice-pink hover:text-white border border-vice-pink/40'
                        }">
                            ${ch.done ? ch.id==='ch_4'?'Annuler':league().done?.[ch.id]?'Modifier':'Attribuer' : 'Valider'}
                        </button>
                    </div>
                `).join('');
            }

            const totalDrinks = Object.values(appState.drinks || {}).reduce((acc, n) => acc + (Number(n) || 0), 0);
            const badge = document.getElementById('totalDrinksBadge');
            if (badge) badge.textContent = `${totalDrinks} verre${totalDrinks > 1 ? 's' : ''}`;

            const sortedDrinkers = [...PARTICIPANTS].sort((a, b) => (appState.drinks[b] || 0) - (appState.drinks[a] || 0));
            const leader = sortedDrinkers[0];
            const leaderCount = appState.drinks[leader] || 0;
            const topDrinkerBadge = document.getElementById('topDrinkerBadge');
            if (topDrinkerBadge) {
                topDrinkerBadge.textContent = leaderCount > 0
                    ? `${firstNames(appState.drinks).join(' · ')} — ${leaderCount} verre${leaderCount>1?'s':''}`
                    : '👑 En attente du 1er verre';
            }

            const dList = document.getElementById('drinksList');
            if (dList) {
                dList.innerHTML = sortedDrinkers.map((p, idx) => {
                    const count = Number(appState.drinks[p] || 0);
                    return `
                        <div class="bg-black/45 border border-white/10 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs">
                            <div class="flex items-center gap-2 truncate">
                                <span class="font-black text-slate-400 w-4">${count?sortedDrinkers.findIndex(n=>appState.drinks[n]===count)+1:'–'}.</span>
                                <span class="font-extrabold text-white truncate">${p}</span>
                            </div>
                            <div class="flex items-center gap-1.5 shrink-0">
                                <button type="button" onclick="changeDrinkCount('${p.replace(/'/g, "\\'")}', -1)" class="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 font-black text-white cursor-pointer">-</button>
                                <span class="w-7 text-center font-black text-vice-cyan">${count}</span>
                                <button type="button" onclick="changeDrinkCount('${p.replace(/'/g, "\\'")}', 1)" class="w-7 h-7 rounded-lg bg-vice-cyan text-black font-black hover:brightness-110 cursor-pointer">+1</button>
                            </div>
                        </div>
                    `;
                }).join('');
            }
        }

        async function addBounty() {
            const titleEl = document.getElementById('bountyTitleInput');
            const rewEl = document.getElementById('bountyRewardInput');
            const title = (titleEl?.value || '').trim();
            const reward = Math.max(50, Number(rewEl?.value || 250));
            if (!title) return;
            if (!await syncSet(`bounties/${newId('b_')}`, { title, reward, at: Date.now() })) return;
            titleEl.value = '';
            radio.cue('bounty');showToast('Prime posée sur Thomas !');
        }

        function toggleBountyClaimed(id){mwAsk('claimed',id)}
        async function startFlashVote() {
            const inp = document.getElementById('flashVoteInput');
            const q = (inp?.value || '').trim();
            if (!q) return;
            if (!await syncSet('flashVote', { id: newId('fv_'), question: q, author: currentUser })) return;
            inp.value = '';
            radio.cue('vote');
            showToast('⚡ Vote éclair lancé !');
        }

        async function castFlashVote(choice) {
            if (!appState.flashVote) return;
            if(await syncSet(`flashVotes/${appState.flashVote.id}/${currentUser}`,choice))radio.cue(choice==='yes'?'yes':'no');
        }

        async function addQuoteProof() {
            const authEl = document.getElementById('quoteAuthorInput');
            const textEl = document.getElementById('quoteTextInput');
            const author = (authEl?.value || '').trim() || currentUser;
            const text = (textEl?.value || '').trim();
            if (!text) return;
            const now = new Date();
            const time = `${String(now.getHours()).padStart(2, '0')}h${String(now.getMinutes()).padStart(2, '0')}`;
            if (!await syncSet(`quotes/${newId('q_')}`, { author, text, time, at: Date.now() })) return;
            textEl.value = '';
            radio.cue('quote');showToast('Preuve à charge ajoutée !');
        }

        async function deleteAlbumPhoto(id) {
            if (!confirm('Supprimer cette photo pour tout le monde ?')) return;
            if (!await syncSet(`photos/${id}`, null)) return;
            showToast('Photo retirée de l’album.');
        }

        function renderPhotoAlbum() {
            const grid = document.getElementById('photoAlbumGrid');
            if (!grid) return;
            const photos = Array.isArray(appState.photos) ? appState.photos : [];
            if (!photos.length && document.getElementById('sharedGallery')?.childElementCount){grid.innerHTML='';return}
            if (photos.length === 0) {
                grid.innerHTML = `
                    <div class="sm:col-span-2 lg:col-span-3 bg-black/40 border border-dashed border-white/15 rounded-2xl p-6 text-center text-xs text-slate-400">
                        <i class="fa-solid fa-images text-2xl text-vice-pink mb-2 block"></i>
                        Aucune photo pour l’instant. Ajoute la première photo du groupe ou un dossier de Thomas !
                    </div>
                `;
                return;
            }
            grid.innerHTML = photos.map(ph => `
                <div class="bg-black/50 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between group">
                    <div class="relative aspect-video bg-black overflow-hidden">
                        <img src="${ph.dataUrl}" alt="${esc(ph.caption)}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
                        <span class="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-black/75 border border-vice-cyan/40 text-[10px] font-black text-vice-cyan">
                            ${esc(ph.author)} • ${esc(ph.time)}
                        </span>
                    </div>
                    <div class="p-3 flex items-center justify-between gap-2">
                        <p class="text-xs font-bold text-white truncate">${esc(ph.caption)}</p>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <a href="${ph.dataUrl}" download="evg-thomas-${ph.id}.jpg" class="px-2 py-1 rounded-lg bg-white/10 hover:bg-vice-cyan hover:text-black text-[10px] font-black text-slate-200 transition" title="Télécharger">
                                <i class="fa-solid fa-download"></i>
                            </a>
                            <button type="button" onclick="deleteAlbumPhoto('${ph.id}')" class="px-2 py-1 rounded-lg bg-white/10 hover:bg-rose-500 text-[10px] font-black text-slate-200 transition cursor-pointer" title="Supprimer">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function renderFunModules() {
            const bList = document.getElementById('bountiesList');
            if (bList) {
                bList.innerHTML = appState.bounties.map(b => `
                    <div class="bg-black/45 border ${b.claimed ? 'border-vice-gold/50' : 'border-white/10'} rounded-xl p-2.5 flex items-center justify-between gap-2 text-xs">
                        <div>
                            <p class="font-bold ${b.claimed ? 'line-through text-slate-400' : 'text-white'}">${esc(b.title)}</p>
                            <span class="text-[10px] font-black text-vice-gold">+300 pts · ${esc(league().claimed?.[b.id]?.name||(b.claimed?'À attribuer':'Contrat'))} · Groupe +${b.reward}</span>
                        </div>
                        <button type="button" onclick="toggleBountyClaimed('${b.id}')" class="px-2.5 py-1 rounded-lg font-black text-[10px] uppercase cursor-pointer ${
                            b.claimed ? 'bg-vice-gold text-black' : 'bg-white/10 hover:bg-vice-gold/25 text-vice-gold'
                        }">
                            ${b.claimed ? league().claimed?.[b.id]?'Modifier':'Attribuer' : 'Valider'}
                        </button>
                    </div>
                `).join('');
            }

            const fvBox = document.getElementById('flashVoteBox');
            if (fvBox) {
                if (!appState.flashVote) {
                    fvBox.textContent = 'Aucun vote éclair actif pour l’instant.';
                } else {
                    const fv = appState.flashVote;
                    fvBox.innerHTML = `
                        <p class="text-[10px] font-black uppercase text-vice-cyan mb-1">Lancé par ${esc(fv.author)}</p>
                        <p class="font-extrabold text-white text-xs mb-2.5">${esc(fv.question)}</p>
                        <div class="grid grid-cols-2 gap-2">
                            <button type="button" onclick="castFlashVote('yes')" class="py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 hover:text-black border border-emerald-400/50 text-emerald-300 font-black text-xs cursor-pointer">
                                OUI (${fv.yes.length})
                            </button>
                            <button type="button" onclick="castFlashVote('no')" class="py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500 hover:text-white border border-rose-400/50 text-rose-300 font-black text-xs cursor-pointer">
                                NON (${fv.no.length})
                            </button>
                        </div>
                    `;
                }
            }

            const qList = document.getElementById('quotesList');
            if (qList) {
                qList.innerHTML = appState.quotes.map(q => `
                    <div class="bg-black/45 border border-white/10 rounded-xl p-2.5 text-xs">
                        <div class="flex justify-between text-[10px] font-black text-vice-cyan mb-0.5">
                            <span>${esc(q.author)}</span>
                            <span class="text-slate-400">${esc(q.time)}</span>
                        </div>
                        <p class="text-slate-200 italic">${esc(q.text)}</p>
                    </div>
                `).join('');
            }
        }

        // ==========================================
        // 13. BUDGET (SIMULATEUR + DÉPENSES RÉELLES)
        // ==========================================
        function applyBudgetPreset(stay, transport, food, act) {
            document.getElementById('simStayRange').value = stay;
            document.getElementById('simTransportRange').value = transport;
            document.getElementById('simFoodRange').value = food;
            document.getElementById('simActRange').value = act;
            updateBudgetSimulator(true);
            showToast('Scénario chargé dans le simulateur !');
        }

        function updateBudgetSimulator(userTriggered = false) {
            if (userTriggered) budgetSimulated = true;
            const stay = Number(document.getElementById('simStayRange')?.value || 1400);
            const transport = Number(document.getElementById('simTransportRange')?.value || 70);
            const food = Number(document.getElementById('simFoodRange')?.value || 170);
            const act = Number(document.getElementById('simActRange')?.value || 85);

            const payingFriends = PARTICIPANTS.length - 1;
            const totalParticipants = PARTICIPANTS.length;
            const totalGroup = stay + (transport + food + act) * totalParticipants;
            const perFriend = Math.round(totalGroup / payingFriends);if(userTriggered)window.duoCost?.(perFriend);

            document.getElementById('simStayVal').textContent = `${stay.toLocaleString('fr-FR')} €`;
            document.getElementById('simTransportVal').textContent = `${transport} €`;
            document.getElementById('simFoodVal').textContent = `${food} €`;
            document.getElementById('simActVal').textContent = `${act} €`;
            document.getElementById('simPerFriendResult').textContent = `${perFriend} €`;
            document.getElementById('simTotalGroupResult').textContent = `${totalGroup.toLocaleString('fr-FR')} €`;

            const qgBudget = document.getElementById('qgBudgetPerHead');
            if (qgBudget && budgetSimulated) {
                qgBudget.textContent = `~${perFriend} €`;
            }
        }

        let savingExpense = false;
        async function addExpenseItem() {
            if (savingExpense) return;
            const payer = document.getElementById('expensePayerSelect')?.value || currentUser;
            const labelEl = document.getElementById('expenseLabelInput');
            const amountEl = document.getElementById('expenseAmountInput');
            const label = (labelEl?.value || '').trim();
            const amount = Number(amountEl?.value || 0);
            if (!label || !Number.isFinite(amount) || amount <= 0) {
                showToast('Indique un libellé et un montant valide.');
                return;
            }
            savingExpense = true;
            const saved = await syncSet(`expenses/${newId('exp_')}`, {
                at: Date.now(),
                payer,
                label,
                amount
            });
            savingExpense = false;
            if (!saved) return;
            labelEl.value = '';
            amountEl.value = '';
            radio.cue(amount>=100?'cost':'receipt');
            showToast(`Dépense de ${amount} € ajoutée !`);
        }

        function deleteExpenseItem(id) {
            if (!confirm('Supprimer cette dépense pour tout le monde ?')) return;
            syncSet(`expenses/${id}`, null);
        }

        function renderExpenses() {
            const total = appState.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
            const payingFriends = PARTICIPANTS.length - 1;
            const perHead = total / payingFriends;

            document.getElementById('realExpensesTotal').textContent = `${total.toLocaleString('fr-FR')} €`;
            document.getElementById('realExpensesPerHead').textContent = `${perHead.toFixed(2).replace('.', ',')} €`;

            const list = document.getElementById('expensesList');
            if (!list) return;
            if (appState.expenses.length === 0) {
                list.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">Aucune dépense enregistrée pour l’instant.</p>`;
                return;
            }
            list.innerHTML = appState.expenses.map(e => `
                <div class="bg-black/45 border border-white/10 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs">
                    <div>
                        <span class="font-extrabold text-white">${esc(e.label)}</span>
                        <span class="text-slate-400 ml-1">• payé par <strong class="text-vice-cyan">${esc(e.payer)}</strong></span>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                        <span class="font-black text-vice-gold">${Number(e.amount).toLocaleString('fr-FR')} €</span>
                        <button type="button" onclick="deleteExpenseItem('${e.id}')" class="text-slate-400 hover:text-rose-400 cursor-pointer" title="Supprimer">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }


        // ==========================================
        // ROUE DES DÉFIS
        // ==========================================
        const WHEEL_CHALLENGES = `Commande la prochaine tournée en espagnol avec l’accent le plus exagéré possible
Parle comme un commentateur de foot pendant 5 minutes
Obtiens un selfie avec quelqu’un qui s’appelle Pablo ou Javier
Fais un discours de 30 secondes sur la beauté du mariage, debout sur place
Appelle tout le monde « mon capitaine » jusqu’au prochain bar
Fais deviner un film en le mimant, sans un mot
Échange un vêtement avec ton voisin de gauche pendant 15 minutes
Demande au serveur son conseil pour réussir un mariage
Chante le refrain choisi par le groupe
Fais 10 pompes en comptant en espagnol
Porte tes lunettes de soleil jusqu’au prochain lieu, même la nuit
Invente un poème de 4 vers sur Thomas
Fais une déclaration d’amour à une croqueta
Marche au ralenti comme dans un film jusqu’au bout de la rue
Imite Thomas jusqu’à ce que quelqu’un le reconnaisse
Fais-toi prendre en photo en pose de couverture GTA
Apprends une expression espagnole à un serveur ou fais-t’en apprendre une
Interdiction de dire « oui » pendant 10 minutes
Interdiction de dire « non » pendant 10 minutes
Termine toutes tes phrases par « bleu bite » pendant 3 minutes
Fais un compliment sincère à chaque pote de la table
Raconte ta pire anecdote avec Thomas
Deviens le garde du corps de Thomas pendant 20 minutes
Présente Thomas à un inconnu comme une immense star française
Fais signer un autographe « de soutien au futur marié » par un passant
Danse 30 secondes sans musique
Lance une ola avec le groupe
Fais le guide touristique et invente l’histoire du prochain monument
Trouve un objet rose et garde-le 1 heure
Prends une photo de groupe où personne ne sourit
Fais une interview de Thomas façon conférence de presse
Bois un grand verre d’eau cul sec, pour la science
Offre une tapa à Thomas et fais-lui l’avion pour la lui donner
Parle à la troisième personne pendant 10 minutes
Fais un haka devant le groupe
Rejoue un penalty de finale de Coupe du monde, célébration comprise
Envoie au groupe WhatsApp un vocal en espagnol de 20 secondes
Fais tes vœux de mariage à la place de Thomas
Imite trois potes, le groupe doit deviner qui
Récupère un sous-bock et fais-le dédicacer par toute l’équipe
Fais la météo de la soirée façon journal de 20 h
Vends ta chaussure au groupe en téléachat
Pierre-feuille-ciseaux contre Thomas : le perdant porte le sac du groupe
Cite 10 joueurs de rugby en 20 secondes, sinon 10 squats
Cite 5 plats espagnols en 10 secondes, sinon tu débarrasses la table
Fais un slow de 30 secondes avec une chaise
Sois le serveur personnel de Thomas jusqu’à la fin du repas
Raconte une blague : si personne ne rit, tu en racontes une autre
Fais le bruit d’un kart à chaque virage de rue jusqu’au prochain bar
Choisis la prochaine musique et assume-la en dansant`.split('\n');

        function customWheelItems() {
            return Object.entries(tree.wheel || {})
                .filter(([id, v]) => /^[\w-]+$/.test(id) && v && v.text)
                .map(([id, v]) => ({ id, text: String(v.text) }));
        }

        let wheelSpinning = false, wheelAngle = 0;
        function renderWheel() {
            const sel = document.getElementById('wheelTarget');
            if (!sel) return;
            if (!sel.options.length) {
                ['🎲 Quelqu’un au hasard', ...PARTICIPANTS].forEach(n => sel.add(new Option(n, n)));
            }
            const custom = customWheelItems();
            document.getElementById('wheelCount').textContent = WHEEL_CHALLENGES.length + custom.length;
            if (!wheelSpinning) {
                const last = tree.wheelLast;
                document.getElementById('wheelResult').textContent = last && last.text
                    ? `${last.who} : ${last.text}` : 'La roue attend sa première victime...';
            }
            document.getElementById('wheelCustomList').innerHTML = custom.map(c => `
                <div class="flex items-center justify-between gap-2 bg-black/40 rounded-xl px-3 py-2 text-xs text-slate-200">
                    <span style="overflow-wrap:anywhere;min-width:0">${esc(c.text)}</span>
                    <button type="button" onclick="deleteWheelItem('${c.id}')" class="px-2 py-1 text-rose-400" aria-label="Supprimer">✕</button>
                </div>`).join('');
        }

        function spinChallengeWheel() {
            if (wheelSpinning) return;
            wheelSpinning = true;
            const all = [...WHEEL_CHALLENGES, ...customWheelItems().map(c => c.text)];
            const pick = l => l[Math.floor(Math.random() * l.length)];
            const chosen = document.getElementById('wheelTarget').value;
            const who = PARTICIPANTS.includes(chosen) ? chosen : pick(PARTICIPANTS);
            const text = pick(all);
            wheelAngle += 1800 + Math.random() * 360;
            document.getElementById('wheelDisc').style.transform = `rotate(${wheelAngle}deg)`;
            document.getElementById('wheelResult').textContent = '🎰 Ça tourne...';
            setTimeout(() => {
                wheelSpinning = false;
                syncSet('wheelLast', { who, text });
                renderWheel();
                radio.cue('target');
            }, 4100);
        }

        async function addWheelLines(raw) {
            const seen = new Set([...WHEEL_CHALLENGES, ...customWheelItems().map(c => c.text)]);
            const lines = [...new Set(String(raw).split(/\r?\n/)
                .map(l => l.trim().replace(/^"(.*)"$/, '$1').trim().slice(0, 240))
                .filter(Boolean))].filter(l => !seen.has(l)).slice(0, 500);
            const patch = Object.fromEntries(lines.map(text => ['wheel/' + newId('w_'), {text}]));
            if (lines.length && !await writeShared(ref => ref.update(patch))) return 0;
            showToast(lines.length ? `✅ ${lines.length} défi(s) ajouté(s) à la roue` : 'Rien de nouveau à ajouter.');
            return lines.length;
        }
        async function importWheelText() {
            const t = document.getElementById('wheelImportText');
            if (await addWheelLines(t.value)) t.value = '';
        }
        function importWheelFile(event) {
            const file = event.target.files && event.target.files[0];
            if (!file) return;
            file.text().then(addWheelLines);
            event.target.value = '';
        }
        function deleteWheelItem(id) {
            if (confirm('Supprimer ce défi pour tout le monde ?')) syncSet(`wheel/${id}`, null);
        }

        // ==========================================
        // 14. INITIALISATION GLOBALE
        // ==========================================
        function renderAll() {
            renderWantedStars();
            renderParticipants();
            renderBleuBite();
            mwRender();renderRanks(); initThomasDodgeControls();
            renderSoundboard();
            renderPredictions();
            renderKartingPoll();
            renderPlaces();
            renderChallengesAndDrinks();
            renderFunModules();
            renderWheel();
            renderPhotoAlbum();
            updateBudgetSimulator();
            renderExpenses();
            updateQG();
        }

        window.addEventListener('DOMContentLoaded', () => {
            try { startCountdown(); } catch (e) {}
            try { renderAll(); } catch (e) { console.error(e); }
            initSync();
            askWhoIsIt();
            radio.init();
            try { day(Math.max(0,Math.min(2,Math.floor((Date.now()-Date.parse('2027-02-26T00:00:00+01:00'))/86400000)))); startGtaTeaserAnimation(false); } catch (e) { closeGtaTeaser(); }
        });
    