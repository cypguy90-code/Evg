/* V55 : onglet Thomas, Le plan + Sur place réunis, menu sans texte rogné, jingle de fanfare pour le teaser. */
(()=>{
const $=s=>document.querySelector(s);
const css=`/* V98 Le plan / Sur place */
.p94h{font-size:12px!important;margin:-8px 4px 10px!important;opacity:.75!important}
#tab-places .nzHead{min-height:0!important}#tab-places .nzHead h2,#tab-places .nzHead h1{font-size:clamp(24px,7vw,32px)!important;margin:4px 0!important}#tab-places .nzHead p{display:none}
#tab-places .vzSeg,#tab-plan .vzSeg{margin-bottom:10px}
#nzTabs,#tab-places .nzSearch,#nzZoneBox,#placeSubFiltersBar{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;gap:8px!important;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding-bottom:2px}
#nzTabs::-webkit-scrollbar,#tab-places .nzSearch::-webkit-scrollbar,#nzZoneBox::-webkit-scrollbar,#placeSubFiltersBar::-webkit-scrollbar{display:none}
#nzTabs>*,#tab-places .nzSearch>*,#nzZoneBox>*,#placeSubFiltersBar>*{flex:none!important;white-space:nowrap}
#nzTabs{position:sticky;top:calc(66px + env(safe-area-inset-top));z-index:5;background:#140a22f2;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);margin:0 -12px!important;padding:8px 12px!important;border-bottom:1px solid #ff2a8533}
#tab-places .nzHead{padding-top:14px!important;padding-bottom:14px!important}
#placesCatalogGrid{gap:10px!important}
#placesCatalogGrid article.nzBar{padding:12px 14px!important;min-height:0!important}
#placesCatalogGrid article.nzBar h3{font-size:18px!important;margin:4px 0 2px!important}
#placesCatalogGrid article.nzBar>strong{font-size:12.5px!important;opacity:.8}
#placesCatalogGrid article.nzBar>p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:6px 0!important;font-size:13px!important;cursor:pointer}
#placesCatalogGrid article.nzBar.x98>p{display:block;-webkit-line-clamp:unset}
#placesCatalogGrid .nzActions{margin-top:8px!important;gap:6px!important}
#placesCatalogGrid .nzActions>*{padding:8px 12px!important;min-height:38px}
#vzBook,#vzNight{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px!important;padding-bottom:6px;scrollbar-width:none;margin:0 -12px;padding-left:12px;padding-right:12px}
#vzBook::-webkit-scrollbar,#vzNight::-webkit-scrollbar{display:none}
#vzBook>article,#vzNight>article{flex:0 0 78%!important;max-width:300px;scroll-snap-align:start}
#j98{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 0 12px;padding:2px 0}
#j98::-webkit-scrollbar{display:none}
#j98 button{flex:none;padding:9px 14px;border-radius:999px;border:1px solid #ffffff26;background:#ffffff0f;color:#fff;font:800 13px Inter,system-ui;white-space:nowrap}
#j98 button:active{background:#ff2a85}
.sw98hint{font:600 12px Inter;opacity:.6;margin:-4px 2px 8px}
.p94h{margin:-6px 4px 14px;font:600 12.5px/1.4 Inter,system-ui;color:#ffd166;opacity:.9}
#gl91{padding:8px 12px!important;margin:8px 0 4px!important;border:1px solid #ffd16655!important;background:#ffffff0d!important;box-shadow:none!important;border-radius:14px!important}
#gl91 i{font-size:20px!important}#gl91 b{font-size:13px!important;letter-spacing:0!important}#gl91 small{display:none}#gl91 em{padding:4px 10px!important;font-size:13px}
#gl91{display:flex;align-items:center;gap:12px;width:100%;margin:10px 0;padding:14px 16px;border-radius:18px;border:2px solid #ffd166;background:linear-gradient(90deg,#3a2400,#6b3a00);color:#fff;text-align:left;box-shadow:0 0 18px #ffd16655;font-family:Inter,system-ui}
#gl91 i{font-style:normal;font-size:32px}#gl91 b{display:block;font:900 17px Inter;color:#ffd166;letter-spacing:.5px}#gl91 small{opacity:.85;font-size:13px}#gl91 em{margin-left:auto;font-style:normal;background:#ffd166;color:#2a1600;font-weight:900;border-radius:12px;padding:8px 12px}
#sr61 .gl91s{background:linear-gradient(135deg,#ffb703,#a0522d)!important}
html{scroll-padding-top:calc(84px + env(safe-area-inset-top))}
#tab-plan h2,#tab-plan h3{font-size:clamp(22px,7.4vw,34px)!important}
.dx-h{font-family:'Bebas Neue',Impact,'Arial Narrow',sans-serif!important;font-weight:900!important;letter-spacing:1px;color:#fff!important;text-shadow:3px 3px 0 #000,0 0 16px #ff2a8599!important;text-transform:uppercase}
.bd61t{top:auto!important;bottom:calc(104px + env(safe-area-inset-bottom))!important;transform:translate(-50%,180%)!important;max-width:calc(100vw - 24px)}
.bd61t.on{transform:translate(-50%,0)!important}
#bb71 .lv b{font-size:clamp(15px,5.6vw,22px)!important;letter-spacing:1px!important}
#bb71 h1,#bb71 h2,#sr61 h1,#sr61 h2{font-size:clamp(26px,9vw,44px)!important;min-width:0;overflow-wrap:anywhere}
#bb71>header,#sr61>header,#bb71 .hd,#sr61 .hd{gap:8px;min-width:0}
.t55h{min-width:0}.t55h>*{min-width:0}.t55h h2{font-size:clamp(28px,10vw,40px)!important;overflow-wrap:anywhere}
#t55 .tx{min-width:0;flex:1}#t55 .tx b{font-size:clamp(20px,7.5vw,30px)!important;white-space:normal!important}
#t58pat,#t55 [id^=t58pat]{flex:none;max-width:44px}
@media (max-width:350px){#t55 .tx small{font-size:10px!important}.t55h img{width:52px!important;height:52px!important}}
html,body{overflow-x:hidden;-webkit-text-size-adjust:100%}
main>.brand{position:sticky!important;top:0;z-index:38;margin:-20px -12px 24px!important;padding:calc(env(safe-area-inset-top) + 10px) 12px 10px!important;background:linear-gradient(180deg,#120a1ef2,#120a1ed9);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid #ff2a8540;box-shadow:0 6px 18px #0008}
main>.brand .evg-logo{height:46px!important;width:92px!important;max-width:none!important;object-fit:cover!important;object-position:50% 52%;transform:scale(1.15);filter:drop-shadow(0 0 6px #ff2a8580)}
#navTop{display:none!important}
#dzHub .fun-intro{padding:10px 16px!important;min-height:0!important}
#dzHub .fun-intro p,#dzHub .fun-intro small{display:none!important}
#dzHub #v13-draw-text,#dzHub #v13-express>small{display:none!important}
#dzHub #v13-express{padding:14px 16px!important}
#dzHub .ex78{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
#dzHub .ex78 button{margin:0!important;width:100%;min-height:52px;padding:8px 4px!important;font-size:13px!important;line-height:1.15;display:flex;align-items:center;justify-content:center;text-align:center;border-radius:14px!important}
#dzHub .ex78 #v13-draw{background:linear-gradient(90deg,#ff2a85,#ffb703)!important;color:#fff!important}
@media (max-width:440px){.crewbar .vzWanted,.crewbar #cs62Btn{display:none!important}}
.crewbar .connection{margin-left:6px}
.crewbar .who{display:inline-flex!important;align-items:center!important;gap:6px}
#sr66Cast{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 10px;padding:12px 14px;border-radius:16px;border:1px solid #58fff266;background:#58fff214;color:#fff;font:800 14px Inter;text-align:left}
#sr66Cast i{font-style:normal;font-size:22px}
#navTop{background:linear-gradient(180deg,#1a0b2ef7,#100b1cf2)!important;border-bottom:0!important;box-shadow:0 2px 0 #ff2a85,0 3px 14px #ff2a8555}
#navTop::after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:2px;background:linear-gradient(90deg,#ff2a85,#ffd166,#58fff2)}
#navTop #ntTitle{flex:1;font-family:'Bebas Neue',Impact,sans-serif!important;font-size:26px!important;letter-spacing:2px;color:#ffd166!important;text-shadow:0 0 12px #ff2a8599;display:flex;align-items:center;gap:8px;text-transform:uppercase}
#navTop img.n76{height:30px;width:auto;filter:drop-shadow(0 0 6px #ff2a8588)}
body.t55on #navTop{display:none!important}
#t55 .t58pat{width:44px;height:44px;padding:0!important;border-radius:50%!important;font-size:20px!important;flex:0 0 44px}
#t55 h2{color:#fff;text-shadow:0 0 14px #ff2a85}
body>.pj71,#sr61>.pj71{position:fixed;z-index:97}
#bb71{--b:0;position:fixed;inset:0;z-index:61;display:flex;flex-direction:column;padding:calc(12px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom));color:#fff;font-family:Inter,system-ui;background:radial-gradient(circle at 50% 38%,rgb(calc(40 - 30*var(--b)) calc(60 + 40*var(--b)) calc(160 + 95*var(--b))),#07030c 72%);overflow:hidden}
#bb71 .hd{display:flex;justify-content:space-between;align-items:center}#bb71 .hd b{font-family:'Bebas Neue',Impact,sans-serif;font-size:34px;letter-spacing:3px;color:#58fff2;text-shadow:0 0 18px #1e6bff}
#bb71 .x{border:1px solid #ffffff33;background:#ffffff12;color:#fff;border-radius:12px;padding:10px 14px;font:800 14px Inter}
#bb71 .lv{text-align:center;margin-top:6px}#bb71 .lv b{display:block;font:900 22px Inter;letter-spacing:2px;color:#fff;text-shadow:0 0 14px #00c2ff}
#bb71 .pg{height:10px;border-radius:99px;background:#ffffff18;margin:8px auto 4px;max-width:320px;overflow:hidden}#bb71 .pg i{display:block;height:100%;background:linear-gradient(90deg,#00c2ff,#1e6bff,#8b3dff);transition:width .4s}
#bb71 .lv small{opacity:.8;font-size:13px}
#bb71 .st{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center}
#bb71 .st .hd63{position:relative;width:min(62vw,270px);aspect-ratio:300/357;border:0;background:none;padding:0;animation:wob71 2.6s ease-in-out infinite;filter:drop-shadow(0 0 calc(10px + 40px*var(--b)) #00c2ff)}
#bb71 .st .hd63 img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
#bb71 .st .hd63 img.bl{filter:grayscale(1) sepia(1) hue-rotate(175deg) saturate(7) brightness(.9)}
#bb71 .st .hd63.hit{animation:hit71 .45s}
@keyframes wob71{50%{transform:rotate(var(--wob,1deg)) translateY(-6px)}0%,100%{transform:rotate(calc(-1*var(--wob,1deg)))}}
@keyframes hit71{30%{transform:scale(1.15) rotate(-8deg)}60%{transform:scale(.95) rotate(6deg)}}
#bb71 .tip{opacity:.75;font-size:13px;margin:10px 0 0}
#bb71 .sp{position:absolute;left:50%;top:45%;font-style:normal;font-size:26px;pointer-events:none;animation:sp71 .9s ease-out forwards}
@keyframes sp71{to{transform:translate(var(--dx),var(--dy)) scale(.4);opacity:0}}
#bb71 .gl{text-align:center;font:900 11px Inter;letter-spacing:3px;color:#ffd166;margin:4px 0 6px}
#bb71 .bd{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
#bb71 .bd button{border:2px solid #ffd16699;background:#ffffff10;border-radius:14px;padding:4px 2px 6px;color:#fff;font:800 10px Inter;overflow:hidden}
#bb71 .bd button img{width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 12%;border-radius:10px;display:block;margin-bottom:3px}
#bb71 .bd button.lk{filter:grayscale(1) brightness(.4);border-color:#ffffff22}
.pj71{position:absolute;left:12px;right:12px;bottom:calc(120px + env(safe-area-inset-bottom));z-index:3;display:flex;gap:12px;align-items:flex-end;transform:translateY(140%);opacity:0;transition:transform .4s cubic-bezier(.2,1.4,.4,1),opacity .3s;pointer-events:none}
.pj71.on{transform:none;opacity:1}
.pj71 img{width:96px;height:128px;object-fit:cover;object-position:50% 10%;border-radius:16px;border:3px solid #ffd166;box-shadow:0 8px 24px #000a}
.pj71.big img{width:130px;height:170px}
.pj71 .bu{flex:1;background:#fff;color:#1a0b2e;border-radius:18px 18px 18px 4px;padding:10px 12px;box-shadow:0 8px 24px #000a}
.pj71 .bu small{display:block;font:900 10px Inter;letter-spacing:2px;color:#ff2a85}.pj71 .bu b{font:900 16px/1.25 Inter}
.pj71.big .bu b{font-size:19px}
.an70{position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top));z-index:99;padding:16px;border-radius:18px;background:linear-gradient(90deg,#ff2a85,#8b3dff);color:#fff;font-family:Inter,system-ui;box-shadow:0 10px 30px #000a;animation:an70 .4s cubic-bezier(.2,1.4,.4,1)}
.an70 small{display:block;font:900 11px Inter;letter-spacing:2px;opacity:.9}.an70 b{display:block;font:900 20px/1.25 Inter;margin:4px 0 10px}
.an70 button{padding:9px 18px;border-radius:10px;border:0;background:#fff;color:#1a0b2e;font:900 14px Inter}
@keyframes an70{from{transform:translateY(-140%)}}
#ad64 .an{display:flex;gap:8px;margin:6px 0}#ad64 .an input{flex:1;min-width:0;padding:12px;border-radius:12px;border:1px solid #ffffff33;background:#ffffff10;color:#fff;font:700 15px Inter}
#ad64 .an button{padding:12px 14px;border:0;border-radius:12px;color:#fff;font:900 14px Inter;background:linear-gradient(90deg,#ff2a85,#8b3dff)}
#tv67{position:fixed;inset:0;z-index:100;display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:2.5vw;padding:3vw;background:radial-gradient(circle at 70% 0,#3a0b12,#07030c 70%);color:#fff;font-family:Inter,system-ui;overflow:hidden}
#tv67 .ps{width:100%;height:100%;object-fit:contain;border-radius:2vw;box-shadow:0 0 4vw #ff2a8555}
#tv67 .r{display:flex;flex-direction:column;gap:1.2vw;min-width:0}
#tv67 .cd small{font:900 1.4vw Inter;letter-spacing:.4vw;color:#58fff2}#tv67 .cd b{display:block;font:900 5.2vw/1 Inter;color:#ffd166;text-shadow:0 0 2vw #ff2a85}
#tv67 .th{display:flex;gap:1.6vw;align-items:center;padding:1vw 1.4vw;border-radius:1.6vw;background:#1e6bff33;border:2px solid #58fff255}
#tv67 .hd63{position:relative;width:8vw;height:9.5vw}#tv67 .hd63 img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}#tv67 .hd63 img.bl{filter:grayscale(1) sepia(1) hue-rotate(175deg) saturate(7) brightness(.9)}
#tv67 .lv{display:block;font:900 2.2vw Inter}#tv67 .bc{font:700 1.6vw Inter;opacity:.85}
#tv67 h4{margin:.6vw 0 0;font:900 1.4vw Inter;letter-spacing:.3vw;color:#ff6fb5}
#tv67 ol,#tv67 ul{margin:0;padding-left:2.4vw;font:700 1.6vw/1.5 Inter}#tv67 ol li{display:flex;justify-content:space-between;gap:1vw}#tv67 ol li b{color:#ffd166}
#tv67 .rg{margin-top:auto;font:900 1.8vw Inter;color:#ffd166}
#tv67 .fs{position:absolute;right:1.4vw;bottom:1.4vw;padding:.8vw 1.2vw;border-radius:1vw;border:1px solid #ffffff44;background:#ffffff14;color:#fff;font:800 1.1vw Inter;opacity:.6}
@media (orientation:portrait){#tv67{grid-template-columns:1fr;grid-template-rows:42vh 1fr;padding:4vw}#tv67 .cd b{font-size:10vw}#tv67 .cd small,#tv67 h4{font-size:3vw}#tv67 ol,#tv67 ul,#tv67 .bc{font-size:3.4vw}#tv67 .lv,#tv67 .rg{font-size:4vw}#tv67 .hd63{width:16vw;height:19vw}#tv67 .fs{font-size:3vw}}
#cs62 .u{font:900 18px Inter;color:#ffd166;text-align:center;padding:12px;border-radius:12px;background:#ffffff10;border:1px dashed #ffd16688;margin:4px 0 8px;word-break:break-all}
#cs62 .bt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}#cs62 .bt button,#cs62 .tv{padding:12px;border-radius:12px;border:1px solid #ffffff33;background:#ffffff12;color:#fff;font:800 14px Inter}
#cs62 .tv{width:100%;margin:6px 0 8px}
#sr66Go{display:flex;align-items:center;gap:12px;width:100%;margin:12px 0 4px;padding:16px;border:0;border-radius:20px;color:#fff;text-align:left;background:linear-gradient(110deg,#ff2a85,#ff8a3d 55%,#ffd166);box-shadow:0 0 0 2px #ffd16655,0 8px 26px #ff2a8566;animation:sr66p 2.4s ease-in-out infinite}
#sr66Go i{font-style:normal;font-size:34px}#sr66Go b{display:block;font-family:'Bebas Neue',Impact,sans-serif;font-size:28px;letter-spacing:2px;line-height:1}#sr66Go small{font:700 12px Inter;opacity:.9}
@keyframes sr66p{50%{box-shadow:0 0 0 2px #ffd166aa,0 8px 34px #ff2a85aa}}
#sr66F{position:fixed;right:14px;bottom:calc(100px + env(safe-area-inset-bottom));z-index:38;width:58px;height:58px;border-radius:50%;border:0;font-size:28px;background:linear-gradient(135deg,#ff2a85,#ffd166);box-shadow:0 6px 20px #ff2a8588}
#sr61 .tp{display:flex;align-items:center;gap:12px;margin-bottom:10px;padding:8px 12px;border-radius:18px;background:#ffffff0d;border:1px solid #ffffff1a}
#sr61 .tp .hd63{position:relative;width:54px;height:62px;flex:0 0 54px}#sr61 .tp .hd63 img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
#sr61 .tp .hd63 img.bl{filter:grayscale(1) sepia(1) hue-rotate(175deg) saturate(7) brightness(.9)}
#sr61 .tp b{display:block;font:900 15px Inter}#sr61 .tp small{display:block;font-size:12px;opacity:.8}
#sr61 .pl{font:800 14px/1.3 Inter;color:#ffd166;text-align:center;min-height:36px;margin:0 0 8px}
#ad64 .md65 .mh{margin:14px 0 6px;font:900 13px Inter;letter-spacing:2px;color:#ffd166}
#ad64 .md65 .me{opacity:.6;font-size:13px;margin:0}
#ad64 .md65 .mr{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px 12px;margin-bottom:6px;border-radius:12px;background:#ffffff0d;border:1px solid #ffffff1a;font-size:13px}
#ad64 .md65 .mr button{flex:0 0 auto;padding:8px 10px;border-radius:10px;border:1px solid #ff6b6b88;background:#ff6b6b22;color:#fff;font:800 12px Inter}
#ad64{position:fixed;inset:0;z-index:64;background:#0a0512;display:flex;justify-content:center;overflow:auto;font-family:Inter,system-ui;color:#fff}
#ad64 .c{width:100%;max-width:440px;padding:calc(24px + env(safe-area-inset-top)) 16px 40px}
#ad64 h3{margin:0;font-family:'Bebas Neue',Impact,sans-serif;font-size:36px;letter-spacing:2px;color:#58fff2}
#ad64 .m{opacity:.8;font-size:14px}
#ad64 .f{display:flex;flex-wrap:wrap;gap:8px}#ad64 .f input{flex:1;min-width:0;padding:13px;border-radius:12px;border:1px solid #ffffff33;background:#ffffff10;color:#fff;font:700 16px Inter}
#ad64 .f button,#ad64 .x{padding:13px 16px;border:0;border-radius:12px;color:#fff;font:900 14px Inter;background:linear-gradient(90deg,#ff2a85,#8b3dff)}
#ad64 .e{width:100%;color:#ff6b6b;margin:4px 0 0;font-weight:700}
#ad64 .ac{display:flex;flex-direction:column;gap:8px;margin:10px 0}
#ad64 .ac button{display:flex;gap:12px;align-items:center;text-align:left;padding:14px;border-radius:16px;border:1px solid #ffffff22;background:#ffffff0d;color:#fff}
#ad64 .ac button.d{border-color:#ff6b6b66}
#ad64 .ac i{font-style:normal;font-size:26px}#ad64 .ac b{display:block;font:900 15px Inter}#ad64 .ac small{display:block;font-size:12px;opacity:.75}
#ad64 .x{width:100%;margin-top:14px;background:#ffffff14}
#t55 #t55Blue{flex-direction:row!important;gap:14px;text-align:left!important;justify-content:flex-start!important;padding:14px!important}
#t55 #t55Blue .bb63{position:relative;width:96px;height:114px;flex:0 0 96px}
#t55 #t55Blue .bb63 img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 4px 8px #0008)}
#t55 #t55Blue .bb63 img.bl{filter:grayscale(1) sepia(1) hue-rotate(175deg) saturate(7) brightness(.9);opacity:0;transition:opacity .4s}
#t55 #t55Blue .tx{display:flex;flex-direction:column;gap:3px}
#t55 #t55Blue .tx b{font-size:28px!important;white-space:nowrap}
#t55 #t55Blue .lv{font:900 12px Inter;letter-spacing:2px;color:#fff;background:#0006;border-radius:999px;padding:3px 9px;align-self:flex-start}
#t55 #t55Blue.pop .bb63{animation:bb63 .35s}
@keyframes bb63{30%{transform:rotate(-12deg) scale(1.12)}60%{transform:rotate(9deg)}}
#cs62{position:fixed;inset:0;z-index:63;background:rgba(6,4,14,.94);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Inter,system-ui;color:#fff}
#cs62 .c{max-width:400px;width:100%;border-radius:22px;padding:20px 18px;background:linear-gradient(160deg,#1a0b2e,#3a0b12);border:1px solid #58fff266;box-shadow:0 0 26px #58fff233}
#cs62 h3{margin:0 0 6px;font-family:'Bebas Neue',Impact,sans-serif;font-size:32px;letter-spacing:2px;color:#58fff2}
#cs62 .m{opacity:.85;font-size:14px;margin:0 0 10px}#cs62 ol{padding-left:18px;margin:0;font-size:14px;line-height:1.5}#cs62 li{margin-bottom:8px}
#cs62 .t{font-size:12.5px;opacity:.75;margin:8px 0 12px}
#cs62 .ok{width:100%;padding:13px;border:0;border-radius:14px;color:#fff;font:900 15px Inter;background:linear-gradient(90deg,#ff2a85,#8b3dff)}
#cs62Btn{display:inline-flex;align-items:center;justify-content:center}
.bd61t{position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translate(-50%,-140%);z-index:95;display:flex;gap:12px;align-items:center;padding:12px 18px;border-radius:18px;background:linear-gradient(90deg,#1a0b2e,#3a0b12);border:1px solid #ffd166;box-shadow:0 0 26px #ffd16688;color:#fff;font-family:Inter,system-ui;transition:transform .35s cubic-bezier(.2,1.4,.4,1)}
.bd61t.on{transform:translate(-50%,0)}
.bd61t i{font-style:normal;font-size:30px}.bd61t small{display:block;font:900 10px Inter;letter-spacing:2px;color:#ffd166}.bd61t b{font:900 15px Inter}
#pf61{position:fixed;inset:0;z-index:62;background:#0a0512;display:flex;justify-content:center;overflow:auto;font-family:Inter,system-ui;color:#fff}
#pf61 .c{position:relative;width:100%;max-width:440px;padding:calc(24px + env(safe-area-inset-top)) 16px 40px;text-align:center}
#pf61 .x{position:absolute;right:14px;top:calc(14px + env(safe-area-inset-top));width:40px;height:40px;border-radius:50%;border:1px solid #ffffff33;background:#ffffff12;color:#fff}
#pf61 .av{width:96px;height:96px;margin:8px auto 8px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 44px Inter;background:linear-gradient(135deg,#ff2a85,#ffd166);box-shadow:0 0 0 4px #1a0b2e,0 0 0 7px #ff2a85,0 0 30px #ff2a8588}
#pf61 h3{margin:0;font-family:'Bebas Neue',Impact,sans-serif;font-size:36px;letter-spacing:2px}
#pf61 .rk{color:#ffd166;font-weight:900;letter-spacing:2px;font-size:13px}
#pf61 .st{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:16px 0 6px}
#pf61 .st div{background:#ffffff10;border:1px solid #ffffff1f;border-radius:14px;padding:10px 4px}
#pf61 .st b{display:block;font:900 17px Inter}#pf61 .st small{font-size:11px;opacity:.7}
#pf61 .pt{opacity:.8;font-size:13px;margin:6px 0 14px}
#pf61 .bg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
#pf61 .bg div{border-radius:16px;padding:10px 6px;background:#ffffff08;border:1px dashed #ffffff26;opacity:.45;filter:grayscale(1)}
#pf61 .bg div.on{opacity:1;filter:none;border:1px solid #ffd166;background:linear-gradient(160deg,#3a0b12,#1a0b2e);box-shadow:0 0 14px #ffd16644}
#pf61 .bg i{display:block;font-style:normal;font-size:28px}#pf61 .bg b{display:block;font:800 11px/1.2 Inter;margin-top:4px}#pf61 .bg small{display:block;font-size:9.5px;opacity:.7;margin-top:2px}
#sr61{position:fixed;inset:0;z-index:58;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:radial-gradient(circle at 50% 0,#3a0b12,#07030c 75%);display:flex;flex-direction:column;padding:calc(12px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom));font-family:Inter,system-ui;color:#fff}
#sr61 .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
#sr61 .hd b{font-family:'Bebas Neue',Impact,sans-serif;font-size:30px;letter-spacing:2px;color:#ffd166}
#sr61 .x{border:1px solid #ffffff33;background:#ffffff12;color:#fff;border-radius:12px;padding:10px 14px;font:800 14px Inter}
#sr61 .gr{flex:none;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(112px,auto);gap:10px}
#sr61 .gr button{border:0;border-radius:22px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font:900 17px/1.15 Inter;text-align:center;padding:8px;box-shadow:0 8px 22px #0008;transition:transform .12s}
#sr61 .gr button.w{grid-column:1/-1}
#sr61 .gr button i{font-style:normal;font-size:38px}
#sr61 .gr button.hit{transform:scale(.95);filter:brightness(1.3)}
#sr61 .ft{text-align:center;font-size:12px;opacity:.6;margin:8px 0 0}
.fx61{position:fixed;inset:0;z-index:94;pointer-events:none;background:radial-gradient(circle,#ffd16655,transparent 60%);animation:fx61 .7s ease-out forwards}
@keyframes fx61{from{opacity:1;transform:scale(.6)}to{opacity:0;transform:scale(1.6)}}
#mx59{position:fixed;inset:0;z-index:60;background:rgba(6,4,14,.96);display:flex;justify-content:center;font-family:Inter,system-ui,sans-serif;color:#fff;overflow:auto}
#mx59 .mxc{width:100%;max-width:460px;padding:calc(16px + env(safe-area-inset-top)) 14px 40px}
#mx59 .mxh{display:flex;align-items:center;justify-content:space-between}
#mx59 h3{font-family:'Bebas Neue',Impact,sans-serif;font-size:28px;white-space:nowrap;letter-spacing:2px;margin:0;color:#ffd166}
#mx59 .mxx{width:40px;height:40px;border-radius:50%;border:1px solid #ffffff33;background:#ffffff12;color:#fff;font-size:18px}
#mx59 .mxr{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}
#mx59 .mxr button{padding:14px 8px;border:0;border-radius:14px;color:#fff;font:900 14px Inter;background:linear-gradient(90deg,#ff2a85,#8b3dff);box-shadow:0 0 16px #ff2a8555}
#mx59 .mxtabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:8px}
#mx59 .mxtabs button{flex:0 0 auto;padding:9px 12px;border-radius:999px;border:1px solid #ffffff2a;background:#ffffff10;color:#fff;font:800 13px Inter}
#mx59 .mxtabs button.on{background:#ffd166;color:#1a0b2e;border-color:#ffd166}
#mx59 .mxg{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#mx59 .mxg button{position:relative;min-height:78px;border-radius:16px;border:1px solid #ffffff22;color:#fff;text-align:left;padding:30px 10px 10px;font:800 13px/1.2 Inter;box-shadow:0 6px 16px #0006;transition:transform .12s}
#mx59 .mxg button i{position:absolute;top:8px;left:10px;font-style:normal;font-size:18px}
#mx59 .mxg button.hit{transform:scale(.94);filter:brightness(1.3)}
#b57{position:fixed;inset:0;z-index:60;background:rgba(6,4,14,.94);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Inter,system-ui,sans-serif;color:#fff}
#b57 .c{width:100%;max-width:380px;text-align:center;border-radius:22px;padding:22px 18px;background:linear-gradient(160deg,#3a0b12,#1a0b2e);border:1px solid #ffd16677;box-shadow:0 0 30px #ff2a8555}
#b57 h3{font-family:'Bebas Neue',Impact,sans-serif;font-size:36px;letter-spacing:2px;margin:0;color:#ffd166}
#b57 .k{font-size:12px;letter-spacing:3px;color:#58fff2;margin:6px 0 2px}
#b57 .t{font:900 24px/1.25 Inter,system-ui;margin:16px 0;min-height:90px;display:flex;align-items:center;justify-content:center}
#b57 .e{font-size:54px}
#b57 button{font:900 16px Inter,system-ui;border:0;border-radius:14px;padding:14px;width:100%;color:#fff;background:linear-gradient(90deg,#ff2a85,#8b3dff);margin-top:8px}
#b57 button.x{background:none;opacity:.7;font-weight:600}
.rg77{overflow:auto}#b57.rg77 .c{margin:auto}#b57.rg77 h3{font-size:clamp(20px,6.6vw,28px);white-space:nowrap;letter-spacing:1px}#b57.rg77 .t{min-height:70px;margin:10px 0;font-size:21px}#b57 .t small{display:block;font:600 15px/1.35 Inter,system-ui;margin-top:6px;opacity:.9}#b57 .jg{display:flex;align-items:center;gap:8px;font:800 12px Inter;margin-top:10px;white-space:nowrap}#b57 .jg div{flex:1;height:10px;border-radius:99px;background:#c9b037;overflow:hidden}#b57 .jg i{display:block;height:100%;width:50%;background:#ff2a85;transition:width .4s}
#b57 .os button{background:#ffffff12;border:1px solid #ffffff33;font-size:15px;line-height:1.25;color:#fff}#b57 .os button:disabled{opacity:.45}#b57 .os button.sel{opacity:1;border:2px solid #ffd166}#b57 .os button.ok{opacity:1;background:#16803f}#b57 .os button.ko{background:#a3162b}#b57 .re{min-height:44px;margin:12px 0 0;font:800 15px/1.35 Inter,system-ui;color:#ffd166}
#b57 .j{font-size:12px;opacity:.75;margin-top:10px}
#tab-qg .vzLoad>*:not(.gzt){display:none!important}
#tab-qg .vzLoad{margin-bottom:0!important}
#tab-qg .vzLoad>img.gzt{display:block;width:100%;height:auto}
.vzMHero button:not(:first-child) b,.vzMHero button:not(:first-child) span{padding-right:40px}
.vzMHero button:not(:first-child) i{font-size:28px}
#t55{position:fixed;inset:0;z-index:39;overflow:auto;padding:calc(18px + env(safe-area-inset-top)) 14px 120px;background:radial-gradient(circle at 50% 0,#3a1450,#0c0614 70%);color:#fff;font-family:Inter,system-ui,sans-serif}
#t55[hidden]{display:none}
#t55 .t55h{display:flex;align-items:center;gap:12px;margin:6px 2px 4px}
#t55 .t55h img{width:64px;height:64px;border-radius:50%;object-fit:cover;border:3px solid #ff2a85;box-shadow:0 0 18px #ff2a8599}
#t55 h2{font-family:"Bebas Neue",Impact,sans-serif;font-size:40px;letter-spacing:2px;margin:0;line-height:1}
#t55 .t55st{color:#ffd166;letter-spacing:3px;font-size:14px}
#t55 p.t55s{opacity:.75;font-size:13px;margin:2px 2px 14px}
#t55 .t55g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#t55 .t55g button{position:relative;min-height:112px;border-radius:20px;border:1px solid #ffffff22;color:#fff;text-align:left;padding:12px;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;box-shadow:0 8px 22px #0007}
#t55 .t55g button i{position:absolute;top:10px;left:12px;font-style:normal;font-size:30px}
#t55 .t55g button:not(#t55Blue){padding-top:50px;justify-content:flex-start}
#t55 .t55g button b{font:900 16px/1.1 Inter,system-ui}
#t55 .t55g button span{font:600 12px/1.25 Inter,system-ui;opacity:.85}
#t55 .t55g button em{position:absolute;top:10px;right:10px;font-style:normal;background:#ff2a85;border-radius:999px;padding:2px 8px;font-weight:900;font-size:12px}
#t55 .t55wide{grid-column:1/-1}
#t55 #t55Blue{min-height:150px;background:linear-gradient(135deg,#1e6bff,#00c2ff);align-items:center;justify-content:center;text-align:center;transition:transform .15s}
#t55 #t55Blue i{position:static;font-size:42px}
#t55 #t55Blue b{font-family:"Bebas Neue",Impact,sans-serif;font-size:34px;letter-spacing:2px}
#t55 #t55Blue.pop{transform:scale(1.06)}
#p55sw{display:flex;gap:6px;margin:0 0 14px;padding:4px;border-radius:14px;background:#ffffff10;border:1px solid #ffffff1a}
#p55sw button{flex:1;padding:10px 6px;border-radius:10px;border:0;background:none;color:#fff;font:800 13px Inter,system-ui;opacity:.7}
#p55sw button.on{background:linear-gradient(90deg,#ff2a85,#8b3dff);opacity:1;box-shadow:0 0 14px #ff2a8566}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const call=n=>{try{const f=new Function('return typeof '+n+'!=="undefined"?'+n+':null')();return f}catch(e){return null}};

/* ---- Onglet Thomas ---- */
const BLUES=['linear-gradient(135deg,#1e6bff,#00c2ff)','linear-gradient(135deg,#0033cc,#3d7bff)','linear-gradient(135deg,#00b4d8,#0077ff)','linear-gradient(135deg,#4b2bff,#00d4ff)','linear-gradient(135deg,#0a1f8f,#00e0ff)'];
let page=null,bi=0;
function blueCount(){const e=$('#blueHome');const m=e&&e.textContent.match(/\d+/);return m?m[0]:'0'}
/* ---- Voix d'El Patrón pour les réactions (via /api/fish-tts, phrases mises en cache) ---- */
const PAT={
 bleu:['Bleu bite ! Encore une, Thomas ?','Ay ay ay, Thomas… bleu bite.','Le compteur explose, señor.'],
 boit:['Bebe, Thomas, bebe !','Un vrai marié boit pour l’équipe.','Salud, cabrón !'],
 equipe:['Tout le monde boit. Sauf le marié, il regarde.','Por la familia… et pour Thomas !'],
 lent:['Lent comme une tortue après la sangria.','Thomas, tu dors ou tu réfléchis ?'],
 rapide:['Rapide ! Ambre va être fière.','Des réflexes de torero, señor.'],
 triche:['Tricheur ! On ne touche pas avant le vert.'],
 federer:['Thomas, tu as invité Federer au mariage ? Non. Il coûte trop cher.','Ambre a dit oui. Federer, lui, n’a jamais répondu.','Vingt Grands Chelems pour Roger. Zéro pour Thomas. Et zéro invitation.','Thomas pleure deux fois par an. À Noël, et devant la finale de Wimbledon 2019.','Attention, Thomas. Djokovic vient de réserver une table au Tubo.','Federer m’a appelé. Il voulait savoir qui est Thomas. J’ai dit : personne.','Moi, El Patrón, j’achète tout dans cette ville. Sauf Federer. Trop cher.','Un revers à une main, un marié à deux verres. Olé, Thomas.','Roger a pris sa retraite. Thomas, prends la tienne.','Ambre, si tu m’écoutes : cache les raquettes.','Le revers de Federer, c’est de l’art. Le revers de Thomas, c’est un accident.']
};
let patOn=true,patBusy=false;try{patOn=localStorage.getItem('t58_pat')!=='0'}catch(e){}
async function patron(kind){
  if(!patOn||patBusy)return;if(!/^(_one|federer|hola)$/.test(kind)&&Math.random()<.25)kind='federer';const list=PAT[kind];if(!list)return;const text=R(list);patBusy=true;
  try{
    const key=new Request('/__patron-cache/'+encodeURIComponent(text));let res=null,cache=null;
    try{cache=await caches.open('evg-patron-v1');res=await cache.match(key)}catch(e){}
    if(!res){const r=await fetch('/api/fish-tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});if(!r.ok)throw 0;res=r;if(cache)try{await cache.put(key,r.clone())}catch(e){}}
    if(sbA&&!sbA.paused&&!sbA.ended){await new Promise(r=>{sbA.addEventListener('ended',r,{once:true});setTimeout(r,8000)})}try{const rr=new Function('return typeof radio!=="undefined"?radio:null')();if(rr&&rr.busy){patBusy=false;return}}catch(_){}const url=URL.createObjectURL(await res.blob());const a=new Audio(url);window.__patA=a;a.onended=()=>{URL.revokeObjectURL(url);patBusy=false};try{const E=window.EVG_VOIX;if(E&&E.accompagner){E.accompagner('patron',text,a);const d=E.signal('patron');if(d)await new Promise(r=>setTimeout(r,d))}}catch(_){}await a.play();
  }catch(e){patBusy=false}
  setTimeout(()=>{patBusy=false},9000);
}
window.evgPatronReact=patron;window.evgPAT=PAT;

/* ---- V77 : « Ambre ou Roger ? », le test de fidélité du fan absolu de Federer ---- */
/* Dilemme : [question, [[réponse, points Ambre, points Roger, réaction, 'djoko'?], …]] */
const RG_D=[
 ['Ambre porte une robe blanche. Ta première pensée ?',[['Elle est magnifique',2,0,'Voilà. C’était facile.'],['Tenue réglementaire à Wimbledon',0,2,'Elle a entendu. Tout le domaine a entendu.'],['Je pleure sans réfléchir',2,0,'Comme en 2019, mais de joie.']]],
 ['El Patrón te propose Federer au mariage. Prix : ton pick-up.',[['Jamais, il me faut le pick-up pour Hawaï',1,0,'Hawaï est une île, Thomas.'],['Où je signe ?',0,2,'Tu as signé avant la fin de la phrase.'],['Non, Ambre me suffit',2,0,'El Patrón essuie une larme.']]],
 ['Ambre a appelé le chien Aïoli. Toi, tu voulais quoi ?',[['Aïoli, c’est parfait',2,0,'Aïoli confirme.'],['Rodgeur',0,2,'Un chien qui rapporte les balles et qui ne répond jamais. Comme l’original.'],['Djoko, pour pouvoir lui crier dessus',1,0,'Malin. Aïoli demande un avocat.']]],
 ['Tu as invité Federer à ton mariage ?',[['Non, il coûte trop cher',1,1,'Donc tu as demandé le prix.'],['Oui, il n’a pas répondu',0,2,'Trois relances et un faire-part en suisse allemand. On sait.'],['Non, c’est le jour d’Ambre',2,0,'Belle réponse. Personne n’y croit, mais belle réponse.']]],
 ['Le 13 mars à 15 h 30, Federer joue une exhibition à Perpignan.',[['Je me marie, évidemment',2,0,'Ta main tremble, Thomas.'],['On décale à 18 h',0,2,'Violette a déjà prévenu les invités. Pour rien.'],['Ambre viendra avec moi, en robe',1,1,'Romantique. Elle va te quitter au deuxième set.']]],
 ['Djokovic propose de payer tout le mariage.',[['Jamais. Plutôt manger des chips.',1,2,'Ambre avait déjà dit oui au traiteur.'],['J’accepte, pour Ambre',2,0,'Tu viens de perdre Roger. À vie.'],['Il est sympa, en fait',0,0,'SÉCURITÉ ! On a un traître !','djoko']]],
 ['La maison brûle. Tu sauves quoi en premier ?',[['Ambre',2,0,'Elle a dû te le souffler.'],['Aïoli',1,0,'Ambre comprendra. Aïoli aussi.'],['La raquette dédicacée',0,2,'Elle n’est même pas dédicacée. Tu as signé toi-même.']]],
 ['Prénom du premier enfant ?',[['On choisira ensemble',2,0,'Diplomate. Suisse, presque.'],['Roger',0,2,'Et si c’est une fille ? « Rogère », c’est ça ?'],['Novak',0,0,'Tu viens de faire pleurer ta mère, Ambre et la Suisse.','djoko']]],
 ['Federer t’envoie un message pendant les vœux.',[['Mon téléphone est rangé',2,0,'Ambre a vérifié. Il vibre dans ta chaussette.'],['Je réponds juste « ❤️ »',0,2,'À Ambre, tu réponds « ok ».'],['Je le lis à voix haute à tout le monde',1,1,'C’était ton opérateur : ton forfait est épuisé.']]],
 ['Quel poster au-dessus du lit conjugal ?',[['Notre photo de mariage',2,0,'Bien. Décroche l’autre, maintenant.'],['Roger, Wimbledon, en blanc',0,2,'Ambre dort dans le salon. Elle y est bien.'],['Les deux, côte à côte',1,1,'Un poster de Roger grandeur nature et une photo d’identité d’Ambre.']]],
 ['Ambre te demande d’arrêter de parler de Federer pendant une semaine.',[['D’accord, mon amour',2,0,'Record actuel : 11 minutes.'],['Une semaine de Grand Chelem ou normale ?',0,2,'La question était un piège. Tu as sauté dedans.'],['Qui ça ?',1,0,'Même Aïoli a levé un sourcil.']]],
 ['La lune de miel ?',[['Hawaï avec Ambre',2,0,'Sage. Il n’y a pas de musée Federer à Hawaï. Tu as vérifié.'],['Bâle, visite de sa ville natale',0,2,'Ambre rêve de plages. Pas d’un court couvert.'],['Hawaï, mais avec ma raquette',1,1,'Tu vas jouer contre un cocotier. Et perdre.']]],
 ['Ambre bat Federer au tennis. Tu fais quoi ?',[['Je la porte en triomphe',2,0,'Petit mais costaud. Respect.'],['Je demande la vidéo',1,1,'Tu contestes ta propre femme.'],['Je console Roger',0,2,'Il ne sait toujours pas qui tu es.']]]
];
/* Quiz : [question, bonnes réponses d'abord, réaction si juste, réaction si faux] */
const RG_Q=[
 ['Combien de Wimbledon pour Federer ?',['8','7','9'],'Juste, en 0,2 seconde. Et la pointure d’Ambre ?','Faux ! C’est 8. Rends ton bandeau « RF ».'],
 ['Combien de Grands Chelems pour Federer ?',['20','19','22'],'20, exact. Et Djokovic ? Plus. Voilà, c’est dit.','Faux, c’est 20. Djokovic en a plus, au passage.'],
 ['Finale de Wimbledon 2019 : combien de balles de match pour Federer ?',['2','1','3'],'Deux. Sur son service. Respire, Thomas. Respire.','Faux : deux. Sur son service. Contre Djokovic. Voilà, tu pleures.'],
 ['Comment s’appelle la femme de Federer ?',['Mirka','Martina','Heidi'],'Mirka, sans hésiter. Et la date d’anniversaire de TA femme ?','C’est Mirka ! Elle aussi, elle a oublié ton nom.'],
 ['Combien d’enfants a Federer ?',['4','2','3'],'Quatre, dont deux fois des jumeaux. Ambre vient de pâlir.','Faux : quatre, deux fois des jumeaux.'],
 ['Où est né Federer ?',['Bâle','Zurich','Genève'],'Bâle. Et Ambre, elle est née où ? … Voilà.','Faux, c’est Bâle. Tu n’es même plus un vrai fan.'],
 ['Avec qui Federer joue-t-il son dernier match, en 2022 ?',['Nadal','Djokovic','Wawrinka'],'En double avec Nadal, à Londres. Tout le monde pleurait. Surtout toi.','C’était Nadal, en double. Ils se tenaient la main. Toi, tu tenais un kebab.']
];
function rogerGame(){
  if(document.getElementById('b57'))return;
  const m=document.createElement('div');m.id='b57';m.className='rg77';document.querySelectorAll('body>.pj71').forEach(x=>x.remove());
  m.innerHTML='<div class="c"><h3>AMBRE OU ROGER ?</h3><div class="k"></div><div class="jg"><span>💍 Ambre</span><div><i></i></div><span>Roger 🎾</span></div><div class="t"></div><div class="os"></div><p class="re" aria-live="polite"></p><button type="button" class="nx" hidden>Question suivante</button><button type="button" class="x">Fermer</button><div class="j">🥤 Une gorgée = ce que tu veux, avec ou sans alcool.</div></div>';
  document.body.appendChild(m);
  const q=s=>m.querySelector(s),mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  let L,i,am,ro,sip;
  const pct=()=>am+ro?Math.round(am/(am+ro)*100):50;
  const bar=()=>{q('.jg i').style.width=pct()+'%'};
  function start(){const d=mix(RG_D).slice(0,5).map(x=>({d:x})),z=mix(RG_Q).slice(0,3).map(x=>({z:x}));L=[d[0],z[0],d[1],d[2],z[1],d[3],z[2],d[4]];i=0;am=ro=sip=0;bar();ask()}
  function ask(){const e=L[i];q('.k').textContent='QUESTION '+(i+1)+' / '+L.length+(e.z?' · QUIZ':' · DILEMME');q('.t').textContent=(e.d||e.z)[0];q('.re').textContent='';q('.nx').hidden=true;
    const os=q('.os');os.innerHTML='';
    mix(e.d?e.d[1]:e.z[1].map((a,k)=>[a,k])).forEach(o=>{const b=document.createElement('button');b.type='button';b.textContent=o[0];b.addEventListener('click',()=>pick(e,o,b));os.appendChild(b)})}
  function pick(e,o,b){
    q('.os').querySelectorAll('button').forEach(x=>{x.disabled=true;if(e.z&&x.textContent===e.z[1][0])x.classList.add('ok')});b.classList.add('sel');q('.os').querySelectorAll('button:not(.sel):not(.ok)').forEach(x=>x.remove());buzz(25);
    let r;if(e.d){am+=o[1];ro+=o[2];r=o[3];if(o[4]){sip+=2;r+=' 2 gorgées !';stat('djoko');fx('djoko',0)}}
    else if(o[1]===0){ro+=1;r=e.z[2];patOn&&window.evgPassed&&evgPassed()}else{sip++;r=e.z[3]+' 1 gorgée.';b.classList.add('ko')}
    q('.re').textContent=r;bar();const n=q('.nx');n.hidden=false;n.textContent=i+1<L.length?'Question suivante':'Voir le verdict'}
  function end(){const p=pct();
    const v=p>=60?['💍','BON POUR LE MARIAGE','Ambre passe devant Federer. De peu, mais elle passe.']:p>=45?['⚖️','ÉGALITÉ, BALLE DE MATCH','Ambre et Roger sont à égalité. Thomas a 24 h pour envoyer des fleurs. À Ambre.']:['🎾','MARIÉ À ROGER','C’est Federer que tu épouses le 13 mars. Dommage, il coûte trop cher.'];
    q('.k').textContent='VERDICT';q('.t').innerHTML='<div><div class="e"></div><b></b><small></small></div>';q('.t .e').textContent=v[0];q('.t b').textContent=v[1];q('.t small').textContent=v[2];
    q('.os').innerHTML='';q('.re').textContent='Ambre '+p+' % · Roger '+(100-p)+' %'+(sip?' · '+sip+' gorgée'+(sip>1?'s':'')+' à boire':' · aucune gorgée, suspect');
    const n=q('.nx');n.hidden=false;n.textContent='Rejouer';stat('ambre',Math.max(ST.ambre||0,p));stat('roger');fxLast=0;lastPat=0;p>=60&&patOn&&window.evgPassed?evgPassed():fx('roger',1)}
  q('.nx').addEventListener('click',()=>{if(i>=L.length){start();return}i++;i<L.length?ask():end()});
  q('.x').addEventListener('click',()=>m.remove());
  start();
}
window.evgRoger=rogerGame;
/* Quand c'est Thomas qui ouvre l'appli : Señor Roger l'accueille, une fois par jour. */
(()=>{const w=()=>{if(!/^Thomas/.test(me())||TVMODE)return;const d=new Date().toDateString();try{if(localStorage.getItem('evg_roger_jour')===d)return}catch(e){}
  if(!window.__introDone||document.hidden||document.querySelector('dialog[open]')){setTimeout(w,3000);return}
  try{localStorage.setItem('evg_roger_jour',d)}catch(e){}setTimeout(()=>{if(!document.getElementById('b57'))pjSay(Object.assign({},PJ.find(x=>x.id==='roger'),{snd:null,l:['Invité à ton mariage ? Je coûte trop cher, Thomas.','Bonjour Thomas. Toujours fan ? Ambre est au courant ?','Thomas ! Désolé, le 13 mars, j’ai piscine.']}),null,1)},6000)};setTimeout(w,5000)})();

/* ---- Test de réflexes de Thomas ---- */
function reflex(){
  if(document.getElementById('b57'))return;
  const m=document.createElement('div');m.id='b57';
  m.innerHTML='<div class="c"><h3>RÉFLEXES DE THOMAS</h3><div class="k">APPUIE DÈS QUE C’EST VERT</div><div class="rz" style="height:190px;border-radius:18px;margin:14px 0;display:flex;align-items:center;justify-content:center;font:900 22px Inter;background:#333">Touche pour commencer</div><div class="t" style="min-height:40px;font-size:18px"></div><button type="button" class="x">Fermer</button><div class="j">Plus de 400 ms : 1 gorgée (ou joker sans alcool).</div></div>';
  document.body.appendChild(m);
  const z=m.querySelector('.rz'),t=m.querySelector('.t');let st='idle',t0=0,to=0;
  z.addEventListener('click',()=>{
    if(st==='idle'||st==='done'){st='wait';z.style.background='#a3162b';z.textContent='Attends le vert…';t.textContent='';to=setTimeout(()=>{st='go';t0=performance.now();z.style.background='#16c172';z.textContent='MAINTENANT !'},1200+Math.random()*2600)}
    else if(st==='wait'){clearTimeout(to);st='done';z.style.background='#333';z.textContent='Rejouer';t.textContent='Faute de pied ! 1 gorgée pour le tricheur, ou un verre d’eau.';fx('triche')}
    else if(st==='go'){const ms=Math.round(performance.now()-t0);st='done';z.style.background='#333';z.textContent='Rejouer';
      const v=ms<250?'Réflexes de Federer à la volée 🎾':ms<400?'Encore frais 😎 Djokovic l’aurait eue quand même.':ms<600?'Ça commence à tanguer 🥴 Roger détourne le regard.':'Thomas, il est temps de boire de l’eau 💧';
      t.textContent=ms+' ms : '+v;if(ms>=600){bb();t.textContent+=' Bleu bite +1 🔵'}fx(ms<400?'rapide':'lent')}
  });
  m.querySelector('.x').addEventListener('click',()=>{clearTimeout(to);m.remove()});
}
function toJeuxABoire(){hide();const h=window.dx&&dx.hub;if(h)try{dx.hub()}catch(e){}else{const b=$('.mobile-tab-btn[data-tab=challenges]');b&&b.click()}
  setTimeout(()=>{const s=[...document.querySelectorAll('#tab-challenges .fx-sh')].find(x=>/boire/i.test(x.textContent));if(s){if(s.getAttribute('aria-expanded')!=='true')s.click();s.scrollIntoView({behavior:'smooth',block:'start'})}},400)}

function build(){
  page=document.createElement('section');page.id='t55';page.hidden=true;
  const img=($('#tab-qg .couple11 img')||{}).src||'';
  page.innerHTML='<div class="t55h">'+(img?'<img alt="" src="'+img+'">':'')+'<div><h2>THOMAS</h2><div class="t55st">★★★★★ RECHERCHÉ</div></div><button type="button" class="t58pat" style="margin-left:auto;border:1px solid #ffffff33;background:#ffffff12;color:#fff;border-radius:12px;padding:8px 10px;font:800 12px Inter"></button></div><button type="button" class="t61pf" style="display:block;width:100%;margin:4px 0 10px;padding:11px;border-radius:14px;border:1px solid #ffd16688;background:linear-gradient(90deg,#3a0b12,#1a0b2e);color:#ffd166;font:900 14px Inter">🏅 Mon profil et mes badges</button><p class="t55s">Le futur marié, ses bêtises et tout ce qu’on peut lui faire subir.</p>';
  page.querySelector('.t61pf').addEventListener('click',profile);const pb=page.querySelector('.t58pat');const pl=()=>{pb.textContent=patOn?'🔊':'🔇';pb.title=patOn?'Ambiance activée':'Ambiance coupée';pb.setAttribute('aria-label',pb.title)};pl();pb.addEventListener('click',()=>{patOn=!patOn;try{localStorage.setItem('t58_pat',patOn?'1':'0')}catch(e){}pl();if(patOn)patron('boit')});
  const sec=t=>{const h=document.createElement('p');h.className='t55s';h.style.cssText='margin:18px 2px 8px;opacity:1;font:900 13px Inter;letter-spacing:3px;color:#58fff2';h.textContent=t;page.appendChild(h);const g=document.createElement('div');g.className='t55g';page.appendChild(g);return g};
  const card=(g,ic,t,s,bg,fn,cls,id)=>{const b=document.createElement('button');b.type='button';if(cls)b.className=cls;if(id)b.id=id;b.style.background=bg;b.innerHTML='<i>'+ic+'</i><b></b><span></span>';b.querySelector('b').textContent=t;b.querySelector('span').textContent=s;b.addEventListener('click',fn);g.appendChild(b);return b};
  const chip=t=>()=>{hide();const c=[...document.querySelectorAll('#more .smChip')].find(x=>x.textContent.trim()===t);if(c)c.click()};
  const G=n=>'linear-gradient(135deg,'+n+')';
  // 1. Bleu Bite
  const g0=document.createElement('div');g0.className='t55g';page.appendChild(g0);
  const blue=card(g0,'🔵','BLEU BITE !','Appuie dès qu’il dit une bêtise','',()=>{bleuScreen();return;try{(call('triggerBleuBite')||(()=>{}))()}catch(e){}bi=(bi+1)%BLUES.length;blue.style.background=BLUES[bi];blue.classList.add('pop');setTimeout(()=>{blue.classList.remove('pop');upd();bleuUp()},350);if(navigator.vibrate)try{navigator.vibrate(30)}catch(e){}fx('bleu')},'t55wide','t55Blue');
  blue.style.background=BLUES[0];
  blue.innerHTML='<div class="bb63"><img alt="" src="assets/thomas-tete-v63.webp"><img class="bl" alt="" src="assets/thomas-tete-v63.webp"></div><div class="tx"><b>BLEU BITE !</b><span></span><small class="lv"></small></div>';
  // 2. À boire
  const g1=sec('🍻 À BOIRE');
  card(g1,'🍻','Thomas boit ou fait boire','Tire une carte : Thomas, un pote ou toute l’équipe',G('#ffb703,#e63946'),drink,'t55wide');
  card(g1,'🍺','Tous les jeux à boire','Roue folle, duel au shot, roulette…',G('#ff8a3d,#a3162b'),toJeuxABoire);
  card(g1,'😈','Gages de Thomas','Ce qu’il doit faire ce soir',G('#e63946,#7a0b2e'),chip('Gages de Thomas'));
  // 3. Mini-jeux
  const g2=sec('🕹️ TESTE THOMAS');
  card(g2,'🎾','Ambre ou Roger ?','Qui aime-t-il vraiment ? 8 questions pour le savoir',G('#1f7a3d,#c9b037'),rogerGame,'t55wide');
  card(g2,'⚡','Réflexes de Thomas','Appuie dès que c’est vert',G('#16c172,#0b5e45'),reflex);
  card(g2,'🧪','Test de sobriété','Peut-il encore marcher droit ?',G('#58fff2,#2a6bff'),chip('Test de sobriété'));
  card(g2,'🔎','Où est Thomas ?','Retrouve-le sur la photo',G('#2a6bff,#8b3dff'),chip('Où est Thomas ?'));
  card(g2,'🔮','Madame Irma','Son avenir de marié',G('#c9a6ff,#5b2a9e'),chip('Madame Irma'));
  card(g2,'🙊','Excuse-o-matic','Ses excuses pour Ambre',G('#43ffbe,#0f6e8f'),chip('Excuse-o-matic'));
  card(g2,'🕵️','Alibi express','Couvre-le en 30 s',G('#8b3dff,#2a0b5e'),chip('Alibi express'));
  card(g2,'🎮','La Fuga 3D','Aide-le à fuir jusqu’au mariage',G('#ff8a3d,#ff2a85'),chip('La Fuga 3D'));
  card(g2,'🌆','Vice Zaragoza','Il est recherché en ville',G('#ff2a85,#7b2ff7'),chip('Vice Zaragoza'));
  const g4=sec('🔊 AMBIANCE');
  card(g4,'🎛️','Table de mixage','Les '+SB.length+' sons de l’appli + les répliques d’El Patrón',G('#ffd166,#ff2a85'),mixer,'t55wide');
  card(g4,'🎙️','El Patrón parle de Federer','Appuie, il a un avis sur la question',G('#1f7a3d,#5b2a9e'),()=>{patOn?(patBusy=false,window.__patA&&__patA.pause(),patron('federer'),cameo('roger',1)):cameo('roger',1)},'t55wide');
  // 4. Son univers
  const g3=sec('📂 SON UNIVERS');
  const ph=card(g3,'📱','Son téléphone','Réponds à Ambre à sa place',G('#43ffbe,#0f8f6e'),()=>{window.openPhone&&openPhone()});
  card(g3,'🎙️','El Patrón','Écris, il le dit avec sa voix',G('#c9a6ff,#5b2a9e'),()=>{window.vzPatron&&vzPatron()});
  card(g3,'📁','Le dossier','Ses casseroles, ses aveux, ses fiches',G('#ff8a3d,#ff2a85'),()=>{hide();window.__fromT=1;const f=call('showHQ');f&&f('target')});
  card(g3,'💰','Paris & primes','Qui craque en premier ?',G('#ffd166,#c77d00'),()=>{hide();window.__fromT=1;const f=call('showHQ');f&&f('bets')});
  card(g3,'❓','Message mystère','Un vocal à écouter… si tu oses',G('#ff6fb5,#a3166b'),()=>{hide();const a=$('#ambreVm');const q=call('switchTab');q&&q('qg');setTimeout(()=>a&&a.scrollIntoView({behavior:'smooth',block:'center'}),150)},'t55wide');
  function upd(){const L=blueLvl();blue.querySelector('span').textContent='Compteur : '+L.c+' 🔵';blue.querySelector('.bl').style.opacity=L.o;blue.querySelector('.lv').textContent=L.t;const n=($('#tphoneBadge')||{}).textContent;let em=ph.querySelector('em');if(n&&+n>0){if(!em){em=document.createElement('em');ph.appendChild(em)}em.textContent=n}else if(em)em.remove()}
  page._upd=upd;document.body.appendChild(page);
}

function show(){if(!page)build();document.body.classList.add('t55on');if(Math.random()<.5)fx('thomas',.4);page._upd();page.hidden=false;page.scrollTop=0;const nb=$('[data-tab=places]');document.querySelectorAll('.mobile-tab-btn').forEach(b=>b.setAttribute('aria-current',b===nb?'page':'false'));}
function hide(){if(page)page.hidden=true;document.body.classList.remove('t55on')}
function nav(){
  const b=$('.mobile-tab-btn[data-tab=places]');if(!b||b.dataset.t55)return;b.dataset.t55=1;
  b.removeAttribute('onclick');b.setAttribute('aria-label','Thomas');
  const svg=b.querySelector('svg');if(svg)svg.innerHTML='<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.2l7.1-.6z"/>';
  [...b.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.trim())n.textContent='Thomas'});
  const sp=[...b.querySelectorAll('span')].find(s=>/Sortir/.test(s.textContent));if(sp)sp.textContent='Thomas';
  b.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();show()},true);
  document.querySelectorAll('.mobile-tab-btn').forEach(o=>{if(o!==b)o.addEventListener('click',hide,true)});
}


/* ---- Jeu à boire : Thomas boit ou fait boire ---- */
const POTES=['Antoine','Axel','Charles','Clément','Cyprien','Maxime','Nicolas','Romain','Théo','Valentin','Yohann'];
const R=a=>a[Math.floor(Math.random()*a.length)];
const CARTES=[
 ['👑','THOMAS BOIT',()=>'Thomas boit '+R([1,2,2,3])+' gorgée(s). Le futur marié montre l’exemple.'],
 ['👑','THOMAS BOIT',()=>'Thomas boit cul sec… ou raconte sa pire honte devant tout le monde.'],
 ['👑','THOMAS BOIT',()=>'Thomas boit autant de gorgées que de « Bleu Bite » ce soir (max 3).'],
 ['🎯','THOMAS FAIT BOIRE',()=>'Thomas désigne quelqu’un qui boit 2 gorgées.'],
 ['🎯','THOMAS FAIT BOIRE',()=>'Thomas fait boire '+R(POTES)+' : 2 gorgées, sans discuter.'],
 ['🎯','THOMAS FAIT BOIRE',()=>'Thomas distribue 4 gorgées comme il veut.'],
 ['🍻','TOUTE L’ÉQUIPE',()=>'Toute l’équipe boit ! Sauf Thomas, qui regarde.'],
 ['🍻','TOUTE L’ÉQUIPE',()=>'Santé au futur marié : tout le monde boit 1 gorgée, Thomas compris.'],
 ['🍻','TOUTE L’ÉQUIPE',()=>'Le dernier à lever son verre boit 2 gorgées.'],
 ['🤝','DUEL',()=>'Thomas contre '+R(POTES)+' : pierre-feuille-ciseaux, le perdant boit 2 gorgées.'],
 ['🤝','DUEL',()=>'Thomas et '+R(POTES)+' trinquent bras dessus bras dessous.'],
 ['🧠','QUIZ AMBRE',()=>'Thomas, donne la couleur préférée d’Ambre. Faux ? 2 gorgées. Juste ? Tu fais boire 2 gorgées.'],
 ['🧠','QUIZ AMBRE',()=>'Thomas, date de votre premier rendez-vous ? Faux : 3 gorgées.'],
 ['😇','JOKER',()=>'Carte joker : Thomas annule la prochaine carte qui le fait boire.'],
 ['🎤','GAGE',()=>'Thomas chante le refrain de son choix. Refus = 3 gorgées.'],
 ['🔵','BLEU BITE',()=>{bb();return 'Thomas est bleu bite ! Il boit 1 gorgée. Le compteur monte.'}],
 ['🔵','BLEU BITE',()=>{bb();return 'Bleu bite collectif : tout le monde crie « BLEU BITE » et Thomas boit.'}],
 ['🔵','BLEU BITE',()=>'Le dernier qui a dit une bêtise devient bleu bite : 2 gorgées, ou il fait boire Thomas.'],
 ['🫵','DÉSIGNÉ',()=>R(POTES)+' boit 1 gorgée et raconte une anecdote sur Thomas.'],
 ['🎾','ROGER',()=>'Thomas, as-tu invité Federer à ton mariage ? « Non, il coûte trop cher » = 1 gorgée. « Il n’a pas répondu » = 2 gorgées.'],
 ['🎾','ROGER',()=>'Thomas mime le revers de Federer au ralenti. Le groupe note sur 10. Moins de 7 : 2 gorgées.'],
 ['🎾','ROGER',()=>'Thomas dit trois qualités d’Ambre sans en donner une seule de Federer. S’il craque : 2 gorgées.'],
 ['😱','DJOKOVIC',()=>'Thomas dit une phrase gentille sur Djokovic, en le regardant dans les yeux ('+R(POTES)+' joue Djokovic). Refus : 3 gorgées.'],
 ['🥤','SANS ALCOOL',()=>'Pause Wimbledon : tout le monde boit un verre d’eau en silence, comme au changement de côté.'],
 ['🥤','SANS ALCOOL',()=>R(POTES)+' annonce le score « jeu, set et match » avec l’accent suisse. Raté : il sert de l’eau à tout le monde.'],
 ['🎾','ROGER',()=>'Thomas a 10 secondes : la couleur des yeux d’Ambre, puis l’année du premier Wimbledon de Federer (2003). S’il hésite sur Ambre : 3 gorgées.'],
 ['😱','DJOKOVIC',()=>'Le premier qui crie « Allez Djoko ! » fait boire 2 gorgées à Thomas.'],
 ['🎾','JEU DÉCISIF',()=>'Thomas contre '+R(POTES)+' : citez chacun un joueur de tennis, à tour de rôle. Le premier à sécher boit 2 gorgées.'],
];
let lastC=-1;
function bb(){blueN();bLoc++;try{(call('triggerBleuBite')||(()=>{}))()}catch(e){}stat('bleu');setTimeout(bleuUp,300)}
function drink(){
  if(document.getElementById('b57'))return;
  const m=document.createElement('div');m.id='b57';
  m.innerHTML='<div class="c"><h3>THOMAS BOIT OU FAIT BOIRE</h3><div class="k">TIRE UNE CARTE</div><div class="e">🍻</div><div class="t">Prêts ? Appuie sur « Tirer ».</div><button type="button" class="go">🎲 Tirer une carte</button><button type="button" class="x">Fermer</button><div class="j">🥤 Chaque gorgée peut se remplacer par un joker sans alcool : eau, soda ou gorgée de jus. Ça reste drôle pour tout le monde.</div></div>';
  document.body.appendChild(m);
  const t=m.querySelector('.t'),k=m.querySelector('.k'),e=m.querySelector('.e');
  m.querySelector('.go').addEventListener('click',()=>{let i;do{i=Math.floor(Math.random()*CARTES.length)}while(i===lastC);lastC=i;const c=CARTES[i];fx(/ÉQUIPE/.test(c[1])?'equipe':/DUEL/.test(c[1])?'duel':/QUIZ/.test(c[1])?'quiz':/JOKER/.test(c[1])?'joker':/GAGE/.test(c[1])?'gage':/BLEU/.test(c[1])?'bleu':/ROGER|DJOKO|DÉCISIF/.test(c[1])?'roger':'boit');e.textContent=c[0];k.textContent=c[1];t.textContent=c[2]();if(navigator.vibrate)try{navigator.vibrate(40)}catch(_){} });
  m.querySelector('.x').addEventListener('click',()=>m.remove());
  m.addEventListener('click',ev=>{if(ev.target===m)m.remove()});
}


/* ---- Table de mixage : tous les sons de l'appli + El Patrón ---- */
const SB=[{"id":"bambino","label":"OSS 117 : Bambino","file":"oss117-bambino.mp3","cat":"culte"},{"id":"empire","label":"OSS 117 : À notre empire colonial","file":"oss117-empire-colonial.mp3","cat":"culte"},{"id":"fermerossa","label":"OSS 117 : Mais il va la fermer","file":"oss117-fermer-sa-gueule.mp3","cat":"clash"},{"id":"tonpasse","label":"Tenue de soirée : On l’connaît ton passé","file":"tenue-de-soiree-ton-passe.mp3","cat":"clash"},{"id":"tenuejvais","label":"Tenue de soirée : J’vais t’…","file":"tenue-de-soiree-jvais.mp3","cat":"clash"},{"id":"menfin","label":"Tenue de soirée : M’enfin","file":"tenue-de-soiree-menfin.mp3","cat":"culte"},{"id":"viensboire","label":"Viens boire un p’tit coup","file":"viens-boire-un-ptit-coup.mp3","cat":"alcool"},{"id":"jaimeboire","label":"J’aime bien boire","file":"jaime-bien-boire.mp3","cat":"alcool"},{"id":"aqua","label":"Aquapute","file":"aquapute.mp3","cat":"culte"},{"id":"monsieur","label":"C’est moi, je suis un monsieur","file":"cest-moi-je-suis-un-monsieur.mp3","cat":"culte"},{"id":"melange","label":"Et je mélange · Kaaris","file":"et-je-melange-kaaris.mp3","cat":"culte"},{"id":"pasbien","label":"Pas bien, Monsieur · Damiens","file":"francois-damiens-pas-bien-mr.mp3","cat":"culte"},{"id":"hydro","label":"Hydropute","file":"hydropute.mp3","cat":"culte"},{"id":"casse","label":"Il nous casse les couilles","file":"il-nous-casse-les-couilles.mp3","cat":"culte"},{"id":"octoalk","label":"Octopute · Alkpote","file":"octopute-alkpote.mp3","cat":"culte"},{"id":"octo","label":"Octopute","file":"octopute.mp3","cat":"culte"},{"id":"presente","label":"Présentez-vous !","file":"presentez-vous.mp3","cat":"culte"},{"id":"vald","label":"Pute pute · Vald & Alkpote","file":"pute-pute-vald-alkapote.mp3","cat":"culte"},{"id":"refgitan","label":"Réf gitan","file":"ref-gitan.mp3","cat":"culte"},{"id":"malentendu","label":"Sur un malentendu, ça peut marcher","file":"sur-un-malentendu-ca-peut-marcher.mp3","cat":"culte"},{"id":"dalle","label":"T’as la dalle et t’as envie de ken","file":"ta-la-dalle-et-ta-envie-de-ken.mp3","cat":"culte"},{"id":"tchoin","label":"Tchoin tchoin tchoin","file":"tchoin-tchoin-tchoin.mp3","cat":"culte"},{"id":"bleubite","label":"Bleu Métal, Bleu Bite","cat":"alcool","file":"bleu-bite.mp3","freq":520},{"id":"alcoolcool","label":"Mot Cool dans Alcool","cat":"alcool","file":"lalcool-cest-pas-cool.mp3","freq":440},{"id":"sardines","label":"Les Sardines","cat":"alcool","file":"les-sardines.mp3","freq":587},{"id":"vendredibleu","label":"Vendredi Bleu Chicandier","cat":"alcool","file":"vendredi-apres-midi-bleu-chicandier.mp3","freq":494},{"id":"couscous","label":"Couscous Merguez","cat":"alcool","file":"couscous-merguez.mp3","freq":392},{"id":"branlette","label":"Branlette Collective","cat":"alcool","file":"je-propose-une-branlette-collective.mp3","freq":349},{"id":"fumer","label":"Mais Vous Fumez Monsieur","cat":"alcool","file":"mais-vous-fumez-monsieur.mp3","freq":415},{"id":"gtasan","label":"GTA San Andreas Intro","cat":"gta","file":"gta-san-andreas-abertura-oficial.mp3","freq":330},{"id":"gta6wasted","label":"GTA VI Wasted","cat":"gta","file":"gta-6-wasted-sound.mp3","freq":196},{"id":"gtavdeath","label":"GTA V Death","cat":"gta","file":"gta-v-death-sound-effect-102.mp3","freq":165},{"id":"policia","label":"Sirène Policía","cat":"gta","file":"sirene-da-policia-militar.mp3","freq":680},{"id":"ahshit","label":"Ah Shit Here We Go Again","cat":"gta","file":"y2mate_OQnyD9i.mp3","freq":293},{"id":"mission","label":"Mission Passed Respect+","cat":"gta","file":"mission-passed.mp3","freq":659},{"id":"perpignan","label":"Perpignan Saint-Germain","cat":"sport","file":"perpignan-saint-germain.mp3","freq":523},{"id":"messi","label":"Encara Messi Gol","cat":"sport","file":"gol-messi-vs-getafe-narrat-per-puyal-full-hd-1080p-audiotrimmer.mp3","freq":698},{"id":"mbappe","label":"Mbappé Football Changé","cat":"sport","file":"mbappe-le-football-il-a-change.mp3","freq":466},{"id":"nulgermin","label":"Nul Nul Germain","cat":"sport","file":"nul-nul-germain.mp3","freq":247},{"id":"paszinedine","label":"Pas Ça Zinédine","cat":"sport","file":"pas_ca_zinedine_ok.mp3","freq":311},{"id":"siuuuu","label":"Siuuuuu !","cat":"sport","file":"suuuuuuuuuuuuu.mp3","freq":784},{"id":"outusors","label":"Où Tu Sors ou Je Te Sors","cat":"culte","file":"francois-damiens-ou-tu-sors-ou-je-te-sors.mp3","freq":370},{"id":"riredamiens","label":"Rire François Damiens","cat":"culte","file":"francois-damiens-rire-real.mp3","freq":622},{"id":"terminebonsoir","label":"Terminé Bonsoir Damiens","cat":"culte","file":"termine-bonsoir-francois-damiens.mp3","freq":277},{"id":"jacquouille","label":"Jacquouille La Fripouille","cat":"culte","file":"jacquouille-la-fripouille.mp3","freq":440},{"id":"poulardes","label":"Où Sont Les Poulardes","cat":"culte","file":"les-visiteurs-ou-sont-les-poulardes.mp3","freq":493},{"id":"merdasse","label":"C’est De La Merdasse","cat":"culte","file":"les-visiteurs-la-merdasse.mp3","freq":220},{"id":"toctoc","label":"Toc Toc Qui Frappe","cat":"culte","file":"toc-toc-on-frappe-a-ma-porte.mp3","freq":554},{"id":"zizi","label":"Tu Veux Mon Zizi","cat":"culte","file":"tu-veux-mon-zizi_jwdSTZd.mp3","freq":659},{"id":"patrick","label":"Patrick Sébastien Échangistes","cat":"culte","file":"sans-titre_rXyNcXc.mp3","freq":392},{"id":"leboeuf","label":"Franck Leboeuf Voiture","cat":"culte","file":"salut-cest-frank-leboeuf-complet.mp3","freq":330},{"id":"bismillah","label":"Bismillah Le Soir","cat":"culte","file":"bismillah-le-soir.mp3","freq":261},{"id":"prejent","label":"Préjent !","cat":"culte","file":"mathieu-mateya-prejent.mp3","freq":587},{"id":"maladetoi","label":"T’es Malade Toi","cat":"culte","file":"tes_malade_toi.mp3","freq":349},{"id":"courir","label":"Je Vais Te Faire Courir","cat":"culte","file":"je-vais-te-faire-courrir-pd.mp3","freq":415},{"id":"benvoyons","label":"Ben Voyons Zemmour","cat":"clash","file":"_ben-voyons_-eric-zemmour.mp3","freq":311},{"id":"ohbizarre","label":"Oh Comme C’est Bizarre","cat":"clash","file":"zemmour-oh-comme-cest-bizarre.mp3","freq":466},{"id":"cestbizarre","label":"C’est Bizarre","cat":"clash","file":"zemmour-cest-bizzare.mp3","freq":440},{"id":"macron","label":"For Sure Macron","cat":"clash","file":"for-sure-macron.mp3","freq":370},{"id":"fermephys","label":"Ferme-La Physiquement","cat":"clash","file":"ferme-la-physiquement.mp3","freq":233},{"id":"fermegitan","label":"Ferme Ta Gueule Gitan","cat":"clash","file":"ferme-ta-geule-gitan.mp3","freq":207},{"id":"tagueule","label":"Ta Gueule !","cat":"clash","file":"ta-gueule_6iavH8Q.mp3","freq":196},{"id":"henninul","label":"Henni T’es Nul","cat":"clash","file":"henni-tes-nul_jb1Jn8Z.mp3","freq":261},{"id":"romanos","label":"Dehors Les Romanos","cat":"clash","file":"dehors-les-romanos.mp3","freq":293},{"id":"moigitan","label":"Moi Gitan","cat":"clash","file":"moi-gitantech_c0eRdQf.mp3","freq":493},{"id":"germany","label":"Germany March","cat":"clash","file":"germany-march.mp3","freq":220},{"id":"kaaris","label":"Kaaris","cat":"clash","file":"03078ec69b38dbbf83fe.mp3","freq":180},{"id":"risitas","label":"El Risitas (le rire)","cat":"culte","file":"2df5e526f11b9c7eaea9.mp3","freq":330},{"id":"eddy","label":"Eddy Malou","cat":"culte","file":"7ba6aa4cf3330d4a1d6c.mp3","freq":260},{"id":"republique","label":"La République, c’est moi","cat":"clash","file":"aabe0962b17f7da392a7.mp3","freq":240},{"id":"zemmour","label":"Avec mes abonnés","cat":"clash","file":"0c388593af0a919a2b50.mp3","freq":200},{"id":"finkielkraut","label":"Taisez-vous","cat":"clash","file":"38ac7a597afe93e6fc81.mp3","freq":210},{"id":"un-deux-trois","label":"Le 123","cat":"culte","file":"83d2e7bf820428591c22.mp3","freq":300},{"id":"papacito","label":"Papacito : Daronne","cat":"clash","file":"ceed2a2d219e34794f4c.mp3","freq":190}];
Object.assign(PAT,{
 bravo:['Mission réussie. Respect, amigos.','Ça, c’est du travail de professionnel.'],
 rate:['Wasted… comme Thomas samedi soir.','Raté. On recommence, et on boit.'],
 verdict:['Le tribunal de Saragosse a parlé.','Coupable ! Évidemment.'],
 chaos:['¡Qué locura! Ce groupe est incontrôlable.','Même la policía a peur de vous.'],
 hola:['Hola amigos, ici El Patrón. Bienvenue à Zaragoza.','Thomas est recherché. Récompense : une tournée.','Ce soir, personne ne rentre tôt. Personne.','À la santé du futur marié !','Silence ! El Patrón parle.']
});
const CATS=[['patron','🎙️','El Patrón','#c9a6ff,#5b2a9e'],['alcool','🍻','Apéro','#ffb703,#e63946'],['gta','🚨','GTA','#ff2a85,#2a6bff'],['sport','⚽','Foot','#16c172,#0b5e45'],['culte','🎬','Culte','#ff8a3d,#ff2a85'],['clash','🥊','Clash','#8b3dff,#2a0b5e']];
let sbA=null;
const SB_ALT={'bleu-bite.mp3':['bleubite','vendredi-apres-midi-bleu-chicandier.mp3']};
function sbPlay(file){const alt=SB_ALT[file];if(alt){try{const al=call('audioLinks'),pv=call('playViceSound');if(al&&pv&&al.has(alt[0])){if(sbA)sbA.pause();sbA=null;pv(alt[0]);return}}catch(e){}file=alt[1]}try{if(window.__patA&&!window.__patA.paused)return;if(sbA){sbA.pause()}sbA=new Audio('assets/'+file);sbA.play().catch(()=>{})}catch(e){}}
function patSay(text){const k=Object.keys(PAT).find(k=>PAT[k].includes(text));const old=PAT._one;PAT._one=[text];patron('_one');}
function mixer(){
  if(document.getElementById('mx59'))return;
  const m=document.createElement('div');m.id='mx59';
  m.innerHTML='<div class="mxc"><div class="mxh"><h3>🎛️ TABLE DE MIXAGE</h3><button type="button" class="mxx" aria-label="Fermer">✕</button></div><div class="mxr"><button type="button" class="mxrand">🎲 Son au hasard</button><button type="button" class="mxmix">🎙️ Patrón + son</button></div><div class="mxtabs"></div><div class="mxg"></div></div>';
  document.body.appendChild(m);
  const tabs=m.querySelector('.mxtabs'),g=m.querySelector('.mxg');
  function showCat(c){tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===c[0]));g.innerHTML='';
    const list=c[0]==='patron'?[].concat(...['hola','bleu','boit','bravo','rate','verdict','chaos','money','food','crew','rire','plan','nuit','thomas','federer'].map(k=>PAT[k]||[])).map(t=>({label:t,patron:1})):SB.filter(x=>x.cat===c[0]);
    list.forEach(x=>{const b=document.createElement('button');b.type='button';b.style.background='linear-gradient(135deg,'+c[3]+')';b.innerHTML='<i>'+c[1]+'</i><span></span>';b.querySelector('span').textContent=x.label;
      b.addEventListener('click',()=>{b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),200);if(x.patron){if(sbA)sbA.pause();patSay(x.label)}else sbPlay(x.file)});g.appendChild(b)})}
  CATS.forEach(c=>{const b=document.createElement('button');b.type='button';b.dataset.c=c[0];b.textContent=c[1]+' '+c[2];b.addEventListener('click',()=>showCat(c));tabs.appendChild(b)});
  showCat(CATS[1]);
  m.querySelector('.mxrand').addEventListener('click',()=>sbPlay(R(SB).file));
  m.querySelector('.mxmix').addEventListener('click',()=>{const x=R(SB);sbPlay(x.file);const a=sbA;const go=()=>patron(R(['hola','boit','chaos','verdict']));if(a){a.addEventListener('ended',go,{once:true})}});
  m.querySelector('.mxx').addEventListener('click',()=>{if(sbA)sbA.pause();m.remove()});
}
window.evgMixer=mixer;
/* El Patrón commente aussi certains moments de l'appli (1 fois sur 3, après le son) */
function hookRadio(){
  let r=null;try{r=new Function('return typeof radio!=="undefined"?radio:null')()}catch(e){}
  if(!r||r.__p59)return;r.__p59=1;const oc=r.cue;
  const MAP={passed:'bravo',fail:'rate',drinks:'boit',party:'boit',night:'boit',blue:'bleu',verdict:'verdict',guilty:'verdict',court:'verdict',chaos:'chaos',bets:'verdict',lost:'rate'};
  
}

/* V60 : El Patrón plus bavard (scripts écrits à l'avance, cooldown 20 s) */
Object.assign(PAT,{
 food:['On mange, et après on reboit. C’est la règle.','Tapas, jamón, et un Thomas qui digère mal.'],
 money:['Thomas ne paie jamais. C’est la loi de Zaragoza.','L’argent, c’est pour les témoins. Le marié, il boit.'],
 crew:['La famille est réunie. Que Dios nos ayude.','Douze hommes, une mission : sauver le foie de Thomas.'],
 oui:['Sí, señor. Excellente décision.','El Patrón approuve.'],
 non:['No, no y no.','Mauvaise idée. Mais je respecte.'],
 rire:['Ja ja ja ! Celle-là, je la garde.','Même El Patrón a ri. C’est rare.'],
 plan:['Le plan est simple : on boit, on rit, on ramène Thomas vivant.','Ne cherche pas l’horaire. Ici, l’horaire, c’est moi.'],
 jeux:['Que les jeux commencent. Le perdant boit.','Choisis bien ton jeu, amigo. Thomas te regarde.'],
 thomas:['Ah, Thomas. Le seul homme recherché qui sourit.','Tout le dossier Thomas est là. Et il est lourd.'],
 tel:['Le téléphone de Thomas ? Fais attention à ce que tu réponds à Ambre.','Ambre écrit. Thomas tremble.'],
 nuit:['Il est tard. Parfait, la fête commence.','La nuit de Zaragoza appartient aux témoins.'],
 matin:['Buenos días. Qui a vu Thomas hier soir ?','Le réveil pique ? Un café, et on repart.']
});
const MAP2={passed:'bravo',done:'bravo',fail:'rate',lost:'rate',drinks:'boit',party:'boit',night:'nuit',blue:'bleu',friday:'bleu',verdict:'verdict',guilty:'verdict',innocent:'oui',court:'verdict',chaos:'chaos',bets:'money',budget:'money',cost:'money',receipt:'money',bounty:'money',food:'food',crew:'crew',rollcall:'crew',squad:'crew',yes:'oui',no:'non',laughs:'rire',roast:'rire',plans:'plan',games:'jeux',wheel:'jeux',dossier:'thomas',scoreboard:'bravo',prediction:'verdict',oracle:'verdict',alibi:'thomas',road:'plan',silence:'non'};
let lastPat=0;
function patAuto(k,p,delay,lui){if(!k||Math.random()>p)return;const now=Date.now();if(now-lastPat<20000)return;lastPat=now;setTimeout(()=>{if(!lui&&window.EVG_VOIX&&EVG_VOIX.prend(k))return;patron(k)},delay||3500)}
window.evgPatronAuto=patAuto;
function hookMore(){
  let r=null;try{r=new Function('return typeof radio!=="undefined"?radio:null')()}catch(e){}
  if(r&&!r.__p60){r.__p60=1;const oc=r.cue;r.cue=function(ev,force){const regle=!force&&DJ_CUE.has(ev)&&!document.body.matches('.f-driving');let res=false;if(!regle||djOk(ev,false)&&Date.now()-(dj.vus[ev]||0)>=120000){res=oc.apply(this,arguments);if(regle&&res)djNote(ev)}patAuto(MAP2[ev],.75);return res};const ov=r.visit;r.visit=function(ev){if(!djOk(ev,true))return false;const res=ov.apply(this,arguments);if(res)djNote(ev);return res}}
  document.querySelectorAll('.mobile-tab-btn').forEach(b=>{if(b.__p60)return;b.__p60=1;const k={plan:'plan',challenges:'jeux',places:'thomas',qg:new Date().getHours()<12?'matin':(new Date().getHours()>=21?'nuit':null)}[b.dataset.tab];b.addEventListener('click',()=>patAuto(k,.45,600))});
  if(window.openPhone&&!window.openPhone.__p60){const op=window.openPhone;window.openPhone=function(){const r=op.apply(this,arguments);patAuto('tel',.6,1500);return r};window.openPhone.__p60=1}
}
if(!window.__p60w){window.__p60w=1;const w=()=>{if(window.__introDone){lastPat=0;patAuto('hola',1,1200)}else setTimeout(w,1000)};setTimeout(w,1500)}


/* ===== V61 : mode soirée plein écran, profil vivant avec badges, retours tactiles ===== */
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
/* -- Stats locales et badges -- */
const SK='evg_stats_v1';let ST={};try{ST=JSON.parse(localStorage.getItem(SK)||'{}')}catch(e){}
const BADGES=[
 ['bleu1','🔵','Premier Bleu Bite','Appuyer 1 fois sur Bleu Bite',s=>(s.bleu||0)>=1],
 ['bleu10','💙','Brigade Bleu Bite','10 Bleu Bite',s=>(s.bleu||0)>=10],
 ['carte5','🍻','Barman de Thomas','Tirer 5 cartes à boire',s=>(s.carte||0)>=5],
 ['carte25','🛢️','Tonneau humain','Tirer 25 cartes à boire',s=>(s.carte||0)>=25],
 ['reflex','⚡','Réflexes de torero','Moins de 300 ms aux réflexes',s=>(s.best||9999)<300],
 ['sons10','🎛️','DJ de Zaragoza','Jouer 10 sons',s=>(s.son||0)>=10],
 ['patron','🎙️','Ami d’El Patrón','Faire parler El Patrón 5 fois',s=>(s.pat||0)>=5],
 ['soiree','🔥','Roi de la soirée','Lancer le mode soirée',s=>(s.soiree||0)>=1],
 ['thomas','⭐','Fan de Thomas','Ouvrir l’onglet Thomas 5 fois',s=>(s.tho||0)>=5],
 ['nuit','🌙','A survécu à la nuit','Utiliser l’appli entre 2 h et 5 h',s=>!!s.nuit],
 ['matin','☕','Debout malgré tout','Utiliser l’appli avant 9 h le week-end',s=>!!s.matin],
 ['tubo','🍢','A survécu au Tubo','Ouvrir l’appli le samedi 27 février',s=>!!s.sam],
 ['roger','🎾','Groupie de Roger','Finir une partie d’« Ambre ou Roger ? »',s=>(s.roger||0)>=1],
 ['fidele','💍','Bon pour le mariage','60 % Ambre ou plus à « Ambre ou Roger ? »',s=>(s.ambre||0)>=60],
 ['traitre','😱','Traître à la nation','Choisir Djokovic. Sérieusement.',s=>(s.djoko||0)>=1]
];
function toast(b){setTimeout(()=>b[0]==='lv'?fx('niveau',.6):patOn&&window.evgPassed&&evgPassed(),50);const t=document.createElement('div');t.className='bd61t';t.innerHTML='<i>'+b[1]+'</i><div><small>BADGE DÉBLOQUÉ</small><b></b></div>';t.querySelector('b').textContent=b[2];document.body.appendChild(t);buzz([30,60,30,60,80]);setTimeout(()=>t.classList.add('on'),20);setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),400)},3200)}
function stat(k,v){if(v===undefined)ST[k]=(ST[k]||0)+1;else ST[k]=v;ST.got=ST.got||{};BADGES.forEach(b=>{if(!ST.got[b[0]]&&b[4](ST)){ST.got[b[0]]=1;toast(b)}});try{localStorage.setItem(SK,JSON.stringify(ST))}catch(e){}}
(()=>{const d=new Date(),h=d.getHours(),ds=d.toISOString().slice(0,10);if(h>=2&&h<5)ST.nuit=1;if(h<9&&(d.getDay()===6||d.getDay()===0))ST.matin=1;if(ds==='2027-02-27')ST.sam=1;setTimeout(()=>stat('_open'),4000)})();
/* -- Profil -- */
function me(){try{return localStorage.getItem('evg_user')||'Témoin'}catch(e){return 'Témoin'}}
function profile(){
  if(document.getElementById('pf61'))return;const m=document.createElement('div');m.id='pf61';
  const n=me(),got=ST.got||{},nb=BADGES.filter(b=>got[b[0]]).length;
  const pts=(($('#mwMine')||{}).textContent||'').trim();
  const title=nb>=9?'Légende de Zaragoza':nb>=6?'Capo':nb>=3?'Lieutenant':nb>=1?'Recrue':'Touriste';
  m.innerHTML='<div class="c"><button type="button" class="x" aria-label="Fermer">✕</button><div class="av"></div><h3></h3><div class="rk"></div><div class="st"><div><b>'+nb+'/'+BADGES.length+'</b><small>badges</small></div><div><b>'+(ST.bleu||0)+'</b><small>Bleu Bite</small></div><div><b>'+(ST.carte||0)+'</b><small>cartes</small></div><div><b>'+(ST.best?ST.best+' ms':'–')+'</b><small>réflexes</small></div></div><p class="pt"></p><div class="bg"></div></div>';
  m.querySelector('.av').textContent=n[0].toUpperCase();m.querySelector('h3').textContent=n;m.querySelector('.rk').textContent='★ '+title;
  m.querySelector('.pt').textContent=pts&&!/^–/.test(pts)?'Most Wanted : '+pts:'Most Wanted : pas encore classé';
  const g=m.querySelector('.bg');BADGES.forEach(b=>{const e=document.createElement('div');e.className=got[b[0]]?'on':'';e.innerHTML='<i>'+b[1]+'</i><b></b><small></small>';e.querySelector('b').textContent=b[2];e.querySelector('small').textContent=b[3];g.appendChild(e)});
  if(isAdmin()){const ab=document.createElement('button');ab.type='button';ab.className='ad';ab.textContent='🛠️ Espace admin';ab.style.cssText='width:100%;margin-top:16px;padding:13px;border-radius:14px;border:1px solid #58fff288;background:#58fff214;color:#58fff2;font:900 14px Inter';ab.addEventListener('click',()=>{m.remove();admin()});m.querySelector('.c').appendChild(ab)}document.body.appendChild(m);buzz(20);
  const close=()=>m.remove();m.querySelector('.x').addEventListener('click',close);m.addEventListener('click',e=>{if(e.target===m)close()});
}
window.evgProfile=profile;
function hookProfile(){const av=$('#more .vzMHead .av');if(av&&!av.__61){av.__61=1;av.style.cursor='pointer';av.title='Mon profil';av.addEventListener('click',()=>{try{$('#more').close()}catch(e){}setTimeout(profile,60)});const id=$('#more .vzMHead .id');if(id){id.style.cursor='pointer';id.addEventListener('click',()=>{try{$('#more').close()}catch(e){}setTimeout(profile,60)})}}}
/* -- Mode soirée plein écran -- */
let wl=null;
function soiree(){
  if(document.getElementById('sr61'))return;stat('soiree');
  const m=document.createElement('div');m.id='sr61';
  m.innerHTML='<div class="hd"><b>🔥 MODE SOIRÉE</b><button type="button" class="x">Quitter</button></div><div class="gr"></div><p class="ft">L’écran reste allumé. Pose le téléphone au milieu de la table.</p>';
  const g=m.querySelector('.gr');
  const B=(ic,t,bg,fn,w)=>{const b=document.createElement('button');b.type='button';if(w)b.className='w';b.style.background='linear-gradient(135deg,'+bg+')';b.innerHTML='<i>'+ic+'</i><span></span>';b.querySelector('span').textContent=t;b.addEventListener('click',()=>{b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),180);buzz(25);fn()});g.appendChild(b)};
  const fnc=()=>$('#fnCard');
  B('🍻','Thomas boit ou fait boire','#ffb703,#e63946',drink,1);
  B('🔵','Bleu Bite !','#1e6bff,#00c2ff',()=>{bb();fx('bleu');setTimeout(upTp,400)});
  B('🎙️','Gage pour Thomas','#ff2a85,#7b2ff7',()=>{const b=fnc()&&fnc().querySelector('.fn-big');b&&b.click()});
  B('⚡','Réflexes','#16c172,#0b5e45',reflex);
  B('🎾','Ambre ou Roger ?','#1f7a3d,#c9b037',rogerGame,1);
  B('🎲','Son au hasard','#ffd166,#c77d00',()=>{sbPlay(R(SB).file);stat('son')});
  B('🎛️','Table de mixage','#8b3dff,#2a0b5e',mixer);
  B('💰','Paris & comptes','#43ffbe,#0f6e8f',()=>{const b=fnc()&&[...fnc().querySelectorAll('.fn-grid button')].find(x=>/Paris/.test(x.textContent));b&&b.click()});
  B('⭐','Avis de recherche','#ff8a3d,#ff2a85',()=>{const b=fnc()&&[...fnc().querySelectorAll('.fn-grid button')].find(x=>/recherche/i.test(x.textContent));b&&b.click()});
  B('🏆','Récap','#c9a6ff,#5b2a9e',()=>{const b=fnc()&&[...fnc().querySelectorAll('.fn-grid button')].find(x=>/R.cap/.test(x.textContent));b&&b.click()});
  const L=blueLvl();const tp=document.createElement('div');tp.className='tp';tp.innerHTML='<div class="hd63"><img alt="" src="assets/thomas-tete-v63.webp"><img class="bl" alt="" src="assets/thomas-tete-v63.webp"></div><div><b></b><small></small></div>';
  const upTp=()=>{const l=blueLvl();tp.querySelector('.bl').style.opacity=l.o;tp.querySelector('b').textContent='Thomas : '+l.t.toLowerCase();tp.querySelector('small').textContent='Bleu Bite : '+l.c+' 🔵 · '+(ST.carte||0)+' cartes tirées'};upTp();
  const PL=['Règle n°1 : Thomas ne paie jamais.','Règle n°2 : celui qui regarde son téléphone boit.','Règle n°3 : on ne dit pas « mariage », on dit « fin de carrière ».','Règle n°4 : Thomas doit trinquer avec tout le monde.','Règle n°5 : interdit de dire « je rentre ».','Règle n°6 : la policía a toujours raison.','Règle n°7 : dire « Djokovic » devant Thomas coûte une gorgée. À Thomas.','Règle n°8 : non, Federer ne viendra pas. Il coûte trop cher.','Règle n°9 : Thomas a le droit de parler de Federer 30 secondes par heure.'];
  const pl=document.createElement('p');pl.className='pl';pl.textContent=R(PL);
  m.insertBefore(pl,g);m.insertBefore(tp,pl);
  const plT=setInterval(()=>{if(!m.isConnected)return clearInterval(plT);pl.textContent=R(PL);upTp()},9000);
  B('🎁','Surprise !','#58fff2,#8b3dff',()=>{fx('surprise',.3);const f=R([drink,reflex,rogerGame,()=>{bb();upTp()},()=>{sbPlay(R(SB).file)},()=>{const b=fnc()&&fnc().querySelector('.fn-big');b&&b.click()}]);f()},1);
  document.body.appendChild(m);
  try{window.evgSR&&evgSR(m)}catch(e){console.error(e)} /* V101 : onglets et jeux, fichier soiree-v100 */
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>wl=l).catch(()=>{})}catch(e){}
  setTimeout(()=>fx('soiree',.8),400);
  m.querySelector('.x').addEventListener('click',()=>{m.remove();try{wl&&wl.release()}catch(e){}wl=null});
}
window.evgSoiree=soiree;
function hookSoireeGo(){
  const mm=document.querySelector('#more .vzMMain');if(mm&&!document.getElementById('sr66Go')){const b=document.createElement('button');b.type='button';b.id='sr66Go';b.innerHTML='<i>🔥</i><span><b>MODE SOIRÉE</b><small>Jeux à boire, chronos, tests de sobriété</small></span>';b.addEventListener('click',()=>{try{document.getElementById('more').close()}catch(e){}setTimeout(soiree,60)});mm.insertBefore(b,mm.firstChild)}
}
setInterval(()=>{try{hookSoireeGo()}catch(e){}},2000);
function hookSoiree(){const t=$('#q52Soir');if(t&&!t.__61){t.__61=1;t.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();soiree()},true)}}
/* -- Retours tactiles et compteurs -- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,a,[role=button]');if(!b)return;
  if(b.id==='t55Blue')stat('bleu');else if(b.closest('#b57')&&b.classList.contains('go'))stat('carte');else if(b.closest('#mx59 .mxg,#mx59 .mxr'))stat('son');
  if(b.matches('.mobile-tab-btn[data-tab=places]'))stat('tho');
  if(!b.closest('#sr61'))buzz(12)},true);
const _pat=patron;patron=function(k){stat('pat');return _pat.apply(this,arguments)};
let _rr=null;
function hookPassed(){let r=null;try{r=new Function('return typeof radio!=="undefined"?radio:null')()}catch(e){}if(!r||r.__61)return;r.__61=1;const oc=r.cue;r.cue=function(ev){if(ev==='passed'||ev==='scoreboard'){buzz([40,40,120]);const f=document.createElement('div');f.className='fx61';document.body.appendChild(f);setTimeout(()=>f.remove(),700)}return oc.apply(this,arguments)}}


/* ===== V62 : bouton Cast (Presentation API si dispo, sinon recopie d'écran guidée) ===== */
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
function castHelp(msg){
  if(document.getElementById('cs62'))return;const m=document.createElement('div');m.id='cs62';
  const android='<li><b>Android :</b> fais glisser le haut de l’écran deux fois, puis appuie sur <b>Diffuser</b>, <b>Smart View</b> ou <b>Caster l’écran</b>, et choisis la télé.</li><li><b>Chromecast / Google TV :</b> appli <b>Google Home</b>, touche la télé, puis <b>Caster mon écran</b>.</li>';
  const ios='<li><b>iPhone :</b> ouvre le <b>Centre de contrôle</b> (glisse depuis le coin en haut à droite), appuie sur <b>Recopie de l’écran</b> et choisis l’Apple TV ou la télé AirPlay.</li><li>Télé sans AirPlay : un iPhone ne peut pas recopier son écran sur un Chromecast. Lance la recopie depuis le téléphone Android d’un pote.</li>';
  m.innerHTML='<div class="c"><h3>📺 SUR LA TÉLÉ</h3><p class="m"></p><ol>'+(isIOS?ios+android:android+ios)+'</ol><p class="t">Astuce : passe en <b>Mode soirée</b> avant de caster, les boutons seront énormes sur la télé.</p><button type="button" class="ok">Compris</button></div>';
  m.querySelector('.m').textContent=msg||'Ton téléphone va afficher l’appli sur la télé, comme sur YouTube.';
  document.body.appendChild(m);const c=()=>m.remove();m.querySelector('.ok').addEventListener('click',c);m.addEventListener('click',e=>{if(e.target===m)c()});
}
function cast(){
  buzz(20);
  if(!isIOS&&window.PresentationRequest&&!/Android/.test(navigator.userAgent)){
    try{new PresentationRequest([location.origin+'/?tv=1']).start().catch(err=>{if(err&&err.name==='NotAllowedError')return;castShare()});return}catch(e){}
  }
  castShare();
}
window.evgCast=cast;
function hookCast(){
  if(document.getElementById('cs62Btn'))return;
  const s=[...document.querySelectorAll('header button, .top-bar button, button')].find(b=>/Rechercher|recherche/i.test(b.getAttribute('aria-label')||'')&&b.getBoundingClientRect().top<90);
  if(!s)return;
  const b=document.createElement('button');b.type='button';b.id='cs62Btn';b.className=s.className;b.setAttribute('aria-label','Caster sur la télé');b.title='Caster sur la télé';
  b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 16.1A5 5 0 0 1 5.9 20M2 12.05A9 9 0 0 1 9.95 20M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><line x1="2" y1="20" x2="2.01" y2="20"/></svg>';
  b.addEventListener('click',cast);s.parentNode.insertBefore(b,s);
}


/* ---- Niveau de Bleu Bite : Thomas bleuit ---- */
const LV=[[0,'FRAIS COMME UN GARDON'],[3,'LÉGÈREMENT BLEUTÉ'],[7,'BLEU MÉTAL'],[12,'SCHTROUMPF'],[20,'AVATAR'],[30,'BLEU BITE ABSOLU']];
let bLoc=0,bFb=-1;function blueN(){const fb=+blueCount()||0;if(fb!==bFb){bFb=fb;bLoc=fb}return Math.max(fb,bLoc)}
function blueLvl(){const c=blueN();let t=LV[0][1],i=0;LV.forEach((l,j)=>{if(c>=l[0]){t=l[1];i=j}});return {c,t,i,o:Math.min(1,c/15)}}
let lastLv=-1;
function bleuUp(){const l=blueLvl();if(lastLv>=0&&l.i>lastLv){toast(['lv','🔵','Thomas est '+l.t.toLowerCase()])}lastLv=l.i}


/* ---- V65 : modération (paris, dépenses, signalements, gages) dans league.fun ---- */
function funData(){try{const t=call('tree');return ((t&&t.league)||{}).fun||{}}catch(e){return {}}}
function modDel(kind,id){const u=call('mwUpdate');if(!u)return Promise.reject(0);return u(function(t,l){l.fun=l.fun||{};const o=l.fun[kind];if(!o||!o[id])return false;delete o[id]})}
function moderation(host){
  const K=[['bets','🎲','Paris',x=>x.q+' · par '+(x.by||'?')],['exp','💶','Dépenses',x=>(x.what||'?')+' · '+(x.amt||0)+' € · payé par '+(x.by||'?')],['seen','📍','Signalements',x=>(x.txt||'?')+' · par '+(x.by||'?')],['gages','😈','Gages faits',x=>'Gage n°'+(x.g!=null?x.g:'?')+' · par '+(x.by||'?')]];
  const box=document.createElement('div');box.className='md65';host.innerHTML='';host.appendChild(box);
  const f=funData();let total=0;
  K.forEach(([k,ic,lab,fmt])=>{const o=f[k]||{};const ids=Object.keys(o).sort((a,b)=>(+o[b].at||0)-(+o[a].at||0));total+=ids.length;
    const h=document.createElement('p');h.className='mh';h.textContent=ic+' '+lab+' ('+ids.length+')';box.appendChild(h);
    if(!ids.length){const e=document.createElement('p');e.className='me';e.textContent='Rien pour l’instant.';box.appendChild(e)}
    ids.forEach(id=>{const r=document.createElement('div');r.className='mr';const sp=document.createElement('span');sp.textContent=fmt(o[id]);const b=document.createElement('button');b.type='button';b.textContent='Supprimer';
      b.addEventListener('click',async()=>{if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Sûr ?';setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent='Supprimer'}},4000);return}
        b.disabled=true;try{const ok=await modDel(k,id);if(ok===false)throw 0;r.remove();buzz(20)}catch(e){b.disabled=false;b.textContent='Échec (réseau ?)'}});
      r.appendChild(sp);r.appendChild(b);box.appendChild(r)})});
}

/* ---- V70 : Admin plus fin (annonce, qui est où, couper l'ambiance chez tous, récap en image) ---- */
function funUp(fn,auto){const u=call('mwUpdate');if(!u)return Promise.reject(0);return u(function(t,l){l.fun=l.fun||{};return fn(l.fun)},auto)}
const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'à l’instant':m<60?'il y a '+m+' min':'il y a '+Math.round(m/60)+' h'};
/* présence : dernier écran ouvert (au plus 1 écriture par minute) */
let presLast=0,presTab='';
function presence(tab){const n=me();if(!n||n==='Témoin'||TVMODE)return;presTab=tab||presTab;const now=Date.now();if(now-presLast<60000)return;presLast=now;funUp(f=>{f.pres=f.pres||{};f.pres[n.replace(/[.#$\[\]\/]/g,'')]={tab:presTab,at:now}},'presence').catch(()=>{})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.mobile-tab-btn');if(b)presence({qg:'QG',plan:'Le plan',challenges:'Jouer',places:'Thomas',menu:'Menu'}[b.dataset.tab]||'?')},true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){presLast=0;presence(presTab||'QG')}});
setTimeout(()=>presence('QG'),8000);
/* annonce et silence global, lus toutes les 5 s */
let annSeen=0;try{annSeen=+localStorage.getItem('evg_ann_seen')||0}catch(e){}
let muteAll=false;
function annonce(a){const d=document.createElement('div');d.className='an70';d.innerHTML='<small>📢 ANNONCE DE L’ORGA</small><b></b><button type="button">OK</button>';d.querySelector('b').textContent=a.txt;document.body.appendChild(d);buzz([60,60,60,60,200]);lastPat=0;fxLast=0;fx('wanted',0);d.querySelector('button').addEventListener('click',()=>d.remove())}
setInterval(()=>{const f=funData();const a=f.annonce;if(a&&a.at>annSeen&&Date.now()-a.at<6*3600e3){annSeen=a.at;try{localStorage.setItem('evg_ann_seen',a.at)}catch(e){}annonce(a)}
  const m=!!(f.cfg&&f.cfg.mute);if(m!==muteAll){muteAll=m;if(m){patOn=false;try{sbA&&sbA.pause()}catch(e){}try{const r=new Function('return typeof radio!=="undefined"?radio:null')();r&&r.stop&&r.stop()}catch(e){}}else{try{patOn=localStorage.getItem('t58_pat')!=='0'}catch(e){patOn=true}}}},5000);
/* récap en image */
async function recapImage(){
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
  const gr=x.createLinearGradient(0,0,0,1350);gr.addColorStop(0,'#3a0b12');gr.addColorStop(1,'#07030c');x.fillStyle=gr;x.fillRect(0,0,1080,1350);
  const img=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='assets/thomas-tete-v63.webp'});
  if(img)x.drawImage(img,60,60,200,240);
  x.fillStyle='#ffd166';x.font='900 72px Inter,Arial';x.fillText('RÉCAP EVG',300,140);x.fillStyle='#fff';x.font='700 36px Inter,Arial';x.fillText('Zaragoza · 26–28 février 2027',300,200);
  const L=blueLvl();x.fillStyle='#58fff2';x.font='800 34px Inter,Arial';x.fillText('Bleu Bite : '+L.c+' · Thomas '+L.t.toLowerCase(),300,260);
  let rows=[];try{rows=(window.mwRows?mwRows():[]).slice().sort((a,b)=>(b.total||0)-(a.total||0))}catch(e){}
  x.fillStyle='#ff6fb5';x.font='900 40px Inter,Arial';x.fillText('★ MOST WANTED',60,390);
  rows.slice(0,12).forEach((r,i)=>{const y=460+i*66;x.fillStyle=i<3?'#ffd166':'#fff';x.font='800 40px Inter,Arial';x.fillText((i+1)+'. '+r.name,80,y);x.textAlign='right';x.fillText((r.total||0)+' pts',1000,y);x.textAlign='left'});
  x.fillStyle='#ffffffaa';x.font='600 28px Inter,Arial';x.fillText('evg.cypguy90.workers.dev · Thomas ne paie jamais',60,1300);
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));const file=new File([blob],'recap-evg-thomas.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Récap EVG Thomas'});return 'Partagé ✅'}catch(e){}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();return 'Image téléchargée ✅';
}
function whoIsWhere(host){const f=funData(),p=f.pres||{};const L=Object.keys(p).map(k=>[k,p[k]]).sort((a,b)=>(b[1].at||0)-(a[1].at||0));
  host.innerHTML='<div class="md65"><p class="mh">👀 QUI EST OÙ</p></div>';const box=host.firstChild;
  if(!L.length){box.insertAdjacentHTML('beforeend','<p class="me">Personne pour l’instant (mis à jour quand chacun ouvre l’appli).</p>');return}
  L.forEach(([n,v])=>{const r=document.createElement('div');r.className='mr';const a=document.createElement('span');a.textContent=n+' · '+(v.tab||'?');const b=document.createElement('span');b.textContent=ago(v.at||0);b.style.opacity=(Date.now()-(v.at||0)<15*60000)?1:.5;r.appendChild(a);r.appendChild(b);box.appendChild(r)})}

/* ===== V64 : espace Admin (profil Cyprien + code des témoins) ===== */
const H_UNL='2cf17015adaf22bfc66471fba7a173885ddeb55b489953c8d530ea7371c8f492';
const isAdmin=()=>me()==='Cyprien';
async function sha(t){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return ''}}
let adminOk=false;
function admin(){
  if(!isAdmin()||document.getElementById('ad64'))return;
  const m=document.createElement('div');m.id='ad64';
  m.innerHTML='<div class="c"><h3>🛠️ ADMIN</h3><p class="m">Réservé à Cyprien. Entre le code des témoins pour déverrouiller.</p><form class="f"><input type="password" autocomplete="off" placeholder="Code des témoins" aria-label="Code des témoins"><button type="submit">Déverrouiller</button><p class="e" hidden></p></form><div class="ac" hidden></div><button type="button" class="x">Fermer</button></div>';
  document.body.appendChild(m);
  const f=m.querySelector('.f'),ac=m.querySelector('.ac'),er=m.querySelector('.e');
  const msg=t=>{er.hidden=false;er.textContent=t};
  const act=(ic,t,s,fn,danger)=>{const b=document.createElement('button');b.type='button';if(danger)b.className='d';b.innerHTML='<i>'+ic+'</i><span><b></b><small></small></span>';b.querySelector('b').textContent=t;b.querySelector('small').textContent=s;
    b.addEventListener('click',async()=>{if(danger&&!confirmBox(b))return;b.disabled=true;try{const r=await fn();b.querySelector('small').textContent=r||'Fait ✅'}catch(e){b.querySelector('small').textContent='Échec : connexion requise'}b.disabled=false});ac.appendChild(b)};
  function confirmBox(b){if(b.dataset.ok){delete b.dataset.ok;return true}b.dataset.ok=1;b.querySelector('small').textContent='Appuie encore une fois pour confirmer';setTimeout(()=>{delete b.dataset.ok},4000);return false}
  function open(){f.hidden=true;ac.hidden=false;m.querySelector('.m').textContent='Déverrouillé. Les remises à zéro partagées touchent tout le groupe.';
    const an=document.createElement('form');an.className='an';an.innerHTML='<input maxlength="120" placeholder="📢 Annonce à tout le groupe (ex : RDV hall dans 10 min)" aria-label="Annonce"><button type="submit">Envoyer</button>';ac.appendChild(an);
    an.addEventListener('submit',async e=>{e.preventDefault();const i=an.querySelector('input'),v=(i.value||'').trim();if(!v)return;const bt=an.querySelector('button');bt.disabled=true;try{const ok=await funUp(f=>{f.annonce={txt:v.slice(0,120),by:me(),at:Date.now()}});if(ok===false)throw 0;i.value='';bt.textContent='Envoyée ✅'}catch(_){bt.textContent='Échec'}setTimeout(()=>{bt.textContent='Envoyer';bt.disabled=false},2500)});
    act('👀','Qui est où','Dernier écran ouvert par chacun',async()=>{let h=m.querySelector('.wh');if(!h){h=document.createElement('div');h.className='wh';ac.parentNode.insertBefore(h,ac.nextSibling)}whoIsWhere(h);h.scrollIntoView({behavior:'smooth'});return 'Liste ouverte plus bas ⬇️'});
    act('🔇','Couper / remettre l’ambiance chez tous','El Patrón, sons et radio sur tous les téléphones',async()=>{const cur=!!((funData().cfg||{}).mute);const ok=await funUp(f=>{f.cfg=f.cfg||{};f.cfg.mute=!cur});if(ok===false)throw 0;return !cur?'Ambiance coupée chez tous 🔇':'Ambiance remise chez tous 🔊'});
    act('🖼️','Récap en image','Classement + Bleu Bite, à envoyer sur WhatsApp',recapImage);
    act('🔵','Réinitialiser Bleu Bite','Remet le compteur du groupe à 0',async()=>{const w=call('writeShared');if(!w)throw 0;const ok=await w(ref=>ref.update({bleuBiteCount:0,bleuBiteLastBy:null}));if(ok===false)throw 0;ST.bleu=0;try{localStorage.setItem(SK,JSON.stringify(ST))}catch(e){}lastLv=-1;if(page&&page._upd)page._upd();fx('reset');return 'Compteur remis à 0 ✅'},1);
    act('⭐','Remettre Most Wanted à zéro','Ouvre la remise à zéro du classement',async()=>{m.remove();window.vzMwReset&&vzMwReset();return ''});
    act('🧹','Modération','Supprimer un pari, une dépense, un signalement ou un gage',async()=>{let h=m.querySelector('.mdh');if(!h){h=document.createElement('div');h.className='mdh';ac.parentNode.insertBefore(h,ac.nextSibling)}moderation(h);h.scrollIntoView({behavior:'smooth'});return 'Liste ouverte plus bas ⬇️'});
    act('🏅','Effacer mes badges','Seulement sur ce téléphone',async()=>{ST={};try{localStorage.removeItem(SK)}catch(e){}return 'Badges effacés ✅'},1);
    act('👋','Rejouer l’accueil guidé','Choix du profil au prochain lancement',async()=>{window.evgOnboardReset&&evgOnboardReset();return 'Au prochain lancement ✅'});
    act('🎙️','Vider le cache d’El Patrón','Les voix seront regénérées',async()=>{try{await caches.delete('evg-patron-v1')}catch(e){}return 'Cache vidé ✅'},1);
    act('🔄','Forcer la mise à jour','Recharge la dernière version de l’appli',async()=>{try{const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()));const ks=await caches.keys();await Promise.all(ks.filter(k=>k!=='evg-patron-v1'&&!/^evg-(tecnico|debilo)-voix/.test(k)).map(k=>caches.delete(k)))}catch(e){}location.reload();return ''});
  }
  if(adminOk)open();
  f.addEventListener('submit',async e=>{e.preventDefault();const v=(f.querySelector('input').value||'').trim().toUpperCase();if((await sha(v))===H_UNL){adminOk=true;open()}else msg('Code incorrect.')});
  m.querySelector('.x').addEventListener('click',()=>m.remove());
}
window.evgAdmin=admin;


/* ===== V67 : écran télé (?tv=1 ou /tv) + Cast gratuit ===== */
const TV_URL=location.origin+'/tv';
const TVMODE=/[?&]tv=1/.test(location.search);
function tvScreen(){
  if(document.getElementById('tv67'))return;
  const m=document.createElement('div');m.id='tv67';
  m.innerHTML='<div class="l"><img class="ps" alt="" src="assets/affiche-cases-v145.webp"></div><div class="r"><div class="cd"><small>DÉPART DANS</small><b></b></div><div class="th"><div class="hd63"><img alt="" src="assets/thomas-tete-v63.webp"><img class="bl" alt="" src="assets/thomas-tete-v63.webp"></div><div><b class="lv"></b><span class="bc"></span></div></div><h4>★ MOST WANTED</h4><ol class="mw"></ol><h4>📍 DERNIERS SIGNALEMENTS</h4><ul class="sg"></ul><p class="rg"></p></div><button type="button" class="fs">Plein écran</button>';
  document.body.appendChild(m);document.body.style.overflow='hidden';
  m.querySelector('.fs').addEventListener('click',()=>{try{document.documentElement.requestFullscreen()}catch(e){}});
  const PL=['Règle n°1 : Thomas ne paie jamais.','Celui qui regarde son téléphone boit.','On ne dit pas « mariage », on dit « fin de carrière ».','Interdit de dire « je rentre ».','La policía a toujours raison.','Bleu Bite : on appuie, Thomas bleuit.','Federer au mariage ? Non, il coûte trop cher.','Dire « Djokovic » : une gorgée pour Thomas.'];
  let k=0;
  function tick(){
    const T=Date.parse('2027-02-26T15:00:00+01:00')-Date.now();const cd=m.querySelector('.cd b');
    if(T>0){const d=Math.floor(T/864e5),h=Math.floor(T/36e5)%24,mi=Math.floor(T/6e4)%60,s=Math.floor(T/1e3)%60;cd.textContent=d+' j '+String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0')+':'+String(s).padStart(2,'0')}else{cd.textContent='C’EST PARTI 🔥';m.querySelector('.cd small').textContent='EVG EN COURS'}
    if(k++%3)return;
    const L=blueLvl();m.querySelector('.th .bl').style.opacity=L.o;m.querySelector('.lv').textContent='Thomas : '+L.t.toLowerCase();m.querySelector('.bc').textContent='Bleu Bite : '+L.c+' 🔵';
    let rows=[];try{rows=(window.mwRows?mwRows():[]).slice().sort((a,b)=>(b.total||0)-(a.total||0)).slice(0,6)}catch(e){}
    const ol=m.querySelector('.mw');ol.innerHTML='';rows.forEach(r=>{const li=document.createElement('li');li.innerHTML='<span></span><b></b>';li.querySelector('span').textContent=r.name;li.querySelector('b').textContent=(r.total||0)+' pts';ol.appendChild(li)});
    if(!rows.length)ol.innerHTML='<li><span>Classement en attente…</span></li>';
    const f=funData();const sg=Object.values(f.seen||{}).sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,4);const ul=m.querySelector('.sg');ul.innerHTML='';
    sg.forEach(x=>{const li=document.createElement('li');li.textContent=(x.txt||'')+' — '+(x.by||'');ul.appendChild(li)});if(!sg.length)ul.innerHTML='<li>Personne n’a encore vu Thomas…</li>';
    if(k%15===1)m.querySelector('.rg').textContent=R(PL);
  }
  tick();setInterval(tick,1000);
}
if(TVMODE){try{localStorage.setItem('evg_onboard_v1','1')}catch(e){}const go=()=>{try{const s=document.getElementById('gtaTeaserSplash');if(s){s.style.display='none';document.body.classList.remove('teaser-active')}}catch(e){}tvScreen()};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(go,300));else setTimeout(go,300)}
function castShare(){
  if(document.getElementById('cs62'))return;const m=document.createElement('div');m.id='cs62';
  m.innerHTML='<div class="c"><h3>📺 SUR LA TÉLÉ</h3><p class="m">Gratuit et sans appli : la télé affiche un écran spécial (compte à rebours, Thomas qui bleuit, classement, signalements), qui se met à jour tout seul.</p><div class="u"></div><div class="bt"><button type="button" class="cp">📋 Copier le lien</button><button type="button" class="sh">📤 Envoyer</button></div><ol><li><b>Télé connectée</b> : ouvre son navigateur internet et tape le lien ci-dessus.</li><li><b>Ordinateur branché à la télé</b> (HDMI) : ouvre le lien dans Chrome, puis appuie sur « Plein écran ».</li><li><b>Chromecast</b> : sur un ordinateur, ouvre le lien dans Chrome, menu ⋮ puis « Caster… », puis choisis le Chromecast.</li><li><b>Depuis le téléphone</b> : recopie d’écran (Android : Diffuser ou Smart View. iPhone : Recopie de l’écran AirPlay).</li></ol><button type="button" class="tv">👀 Voir l’écran télé ici</button><button type="button" class="ok">Fermer</button></div>';
  m.querySelector('.u').textContent=TV_URL.replace(/^https?:\/\//,'');
  document.body.appendChild(m);const c=()=>m.remove();
  m.querySelector('.cp').addEventListener('click',e=>{try{navigator.clipboard.writeText(TV_URL);e.target.textContent='✅ Copié'}catch(_){}});
  m.querySelector('.sh').addEventListener('click',()=>{if(navigator.share)navigator.share({title:'EVG Thomas · Télé',url:TV_URL}).catch(()=>{});else{try{navigator.clipboard.writeText(TV_URL)}catch(_){}}});
  m.querySelector('.tv').addEventListener('click',()=>{location.href=TV_URL});
  m.querySelector('.ok').addEventListener('click',c);m.addEventListener('click',e=>{if(e.target===m)c()});
}

/* ---- V68 : réalisateur sonore : un son de la banque à chaque action, puis parfois El Patrón ---- */
const FX={
 bleu:[['bleubite','bleu'],['vendredibleu','bleu']],
 boit:[['viensboire','boit'],['jaimeboire','boit'],['alcoolcool','boit'],['sardines','boit'],['couscous','boit']],
 equipe:[['sardines','equipe'],['tchoin','equipe'],['bambino','equipe'],['viensboire','equipe'],['bismillah','nuit']],
 duel:[['courir','chaos'],['outusors','chaos'],['fermerossa','chaos']],
 quiz:[['cestbizarre','verdict'],['ohbizarre','verdict']],
 joker:[['malentendu','oui']],gage:[['presente','rire'],['jacquouille','rire']],
 rapide:[['mission','bravo']],lent:[['gta6wasted','lent'],['merdasse','lent'],['gtavdeath','rate']],
 triche:[['tagueule','triche'],['pasbien','triche'],['fermerossa','triche'],['menfin','triche']],
 badge:[['mission','bravo']],niveau:[['policia','bleu']],soiree:[['gtasan','nuit'],['tchoin','nuit'],['bambino','nuit']],
 thomas:[['tonpasse','thomas'],['toctoc','thomas'],['policia','thomas']],reset:[['terminebonsoir',null]],surprise:[['empire','rire'],['risitas','rire'],['riredamiens','rire'],['un-deux-trois','jeux']]
};
/* ---- V89 : équilibre des sons automatiques (la table de mixage et Mission Passed ne passent pas par ici) ----
   Changer d'écran : un son au plus toutes les 10 min pour le même écran, même en revenant d'un jeu.
   Agir : 20 s au moins entre deux sons. Jamais un des 12 derniers sons. */
const DJ_NAV=new Set(['accueil','plan','jeux','thomas','tel','sortir','recap','wanted','photo','ferme','rire']),DJ_LIBRE=new Set(['bleu','annonce']);
const DJ_CUE=new Set('crew rollcall dossier food party wheel bets prediction yes no proof cost receipt bounty drinks guilty innocent forbidden lost scoreboard chaos squad road fail night plans budget laughs games verdict silence roast done posted friday sunday quote vote target challenge oracle quiet fans'.split(' '));
let dj={t:0,vus:{},sons:[]};try{dj=Object.assign(dj,JSON.parse(sessionStorage.getItem('evg_dj')||'{}'))}catch(e){}
function djOk(k,nav){const n=Date.now();if(DJ_LIBRE.has(k))return true;return n-dj.t>=(nav?45000:20000)&&(!nav||n-(dj.vus[k]||0)>=600000)}
function djNote(k,son){dj.t=dj.vus[k]=Date.now();if(son){dj.sons=dj.sons.filter(x=>x!==son);dj.sons.push(son);dj.sons=dj.sons.slice(-12)}try{sessionStorage.setItem('evg_dj',JSON.stringify(dj))}catch(e){}}
let fxLast=1;
function fx(kind,patP){
  if(!patOn)return;try{const rr=new Function('return typeof radio!=="undefined"?radio:null')();if(rr&&rr.busy)return}catch(_){}if(window.__patA&&!window.__patA.paused)return;if(sbA&&!sbA.paused&&!sbA.ended)return;const now=Date.now();if(now-fxLast<1200)return;const force=fxLast===0;fxLast=now;
  if(!force&&!djOk(kind,DJ_NAV.has(kind)))return;
  const c=(FX[kind]||[]).filter(x=>force||DJ_LIBRE.has(kind)||!dj.sons.includes(x[0]));if(!c.length)return;const [id,pk]=R(c);const it=SB.find(x=>x.id===id);if(!it)return;
  sbPlay(it.file);const a=sbA;stat('son');djNote(kind,id);
  if(Math.random()<.45)setTimeout(()=>cameo(kind),250);
  if(pk&&a&&Math.random()<(patP==null?.5:patP)*.5){a.addEventListener('ended',()=>{patAuto(pk,1,1500)},{once:true})}
}
window.evgFx=fx;

/* ---- V69 : déclencheurs sonores dans toute l'appli ---- */
Object.assign(FX,{
 accueil:[['gtasan','hola'],['ahshit','hola']],plan:[['toctoc','plan'],['malentendu','plan']],jeux:[['un-deux-trois','jeux'],['melange','jeux']],
 tel:[['toctoc','tel'],['presente','tel']],roger:[['siuuuu','federer'],['ohbizarre','federer'],['malentendu','federer']],djoko:[['tagueule','federer'],['pasbien','federer'],['fermerossa','federer']],money:[['benvoyons','money'],['ohbizarre','money'],['menfin','money']],
 vote:[['macron','oui'],['prejent','oui']],photo:[['monsieur','rire'],['riredamiens','rire']],roue:[['melange','jeux']],
 recap:[['mission','bravo'],['perpignan','bravo']],sortir:[['tchoin','nuit'],['bismillah','nuit'],['bambino','nuit'],['viensboire','nuit']],wanted:[['policia','thomas'],['jacquouille','thomas']],
 ferme:[['terminebonsoir',null]],rire:[['empire','rire'],['menfin','rire'],['risitas','rire'],['riredamiens','rire']]
});
function fxFor(b){
  if(b.closest('#b57,#mx59,#sr61,#ad64,#pf61,#cs62,#evgTeaserVid')||b.id==='t55Blue')return null;
  const t=(b.textContent||'').toLowerCase(),tab=b.dataset&&b.dataset.tab;
  if(tab==='qg')return 'accueil';if(tab==='plan')return 'plan';if(tab==='challenges')return 'jeux';
  if(b.id==='tphoneSpot'||/téléphone|tél de thomas/.test(t))return 'tel';
  if(/bleu bite/.test(t))return 'bleu';
  if(b.id==='spWheelGo'||/tourner|roue/.test(t))return 'roue';
  if(b.id==='spDGo'||/duel/.test(t))return 'duel';
  if(/pari|mise|prime|dépense|compte|budget/.test(t))return 'money';
  if(/vote|voter|♥/.test(t))return 'vote';
  if(/photo/.test(t))return 'photo';
  if(/récap|classement|most wanted/.test(t))return 'recap';
  if(/gage|défi/.test(t))return 'gage';
  if(/recherche|signal|où est thomas|dossier/.test(t))return 'wanted';
  if(/bar|boîte|club|soirée|sortir|lieux/.test(t))return 'sortir';
  if(/^\s*(✕|fermer|quitter)\s*$/.test(t))return 'ferme';
  if(b.matches('.dz-tile,.vzStar,.smChip'))return 'jeux';
  return Math.random()<.12?'rire':null;
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,a,[role=button]');if(!b)return;
  let busy=false;try{const r=new Function('return typeof radio!=="undefined"?radio:null')();busy=r&&r.busy}catch(_){}
  if(busy)return;const k=fxFor(b);if(k)setTimeout(()=>fx(k,.6),60)});

/* ---- V71 : écran « Thomas Bleu Bite » interactif avec les protagonistes ---- */
const PJ=[
 {id:'policia',n:'La Policía',img:'assets/pj-policia-bd-v139.webp',snd:'policia',l:['Contrôle d’alcoolémie, señor !','Thomas, souffle dans le ballon.','Papiers, et une gorgée.']},
 {id:'fumadora',n:'La Fumadora',img:'assets/pj-fumadora-bd-v142.webp',snd:'fumer',l:['Encore bleu ? J’adore.','Mmh… un homme bleu, c’est mon style.','Tu fumes, Thomas ? Non, tu bleuis.']},
 {id:'toro',n:'El Toro',img:'assets/pj-toro-bd-v144.webp',snd:'courir',l:['Olé ! Le taureau a vu bleu.','Je charge, ou tu bois ?','Même dans l’arène, personne n’est aussi bleu.']},
 {id:'roger',n:'Señor Roger',img:'assets/pj-roger-bd-v142.webp',snd:'mission',l:['Jeu, set et bleu bite.','Service gagnant : une gorgée pour Thomas.','Même à Wimbledon, jamais vu ce bleu.','Ton mariage ? Désolé Thomas, j’ai piscine.','L’invitation ? Mon agent a bien ri du budget.','Tu m’aimes plus qu’Ambre ? Entre nous, elle a un doute.','Vingt Grands Chelems, et je finis à te regarder boire.']},
 {id:'patron',n:'El Patrón',img:'assets/pj-patron-bd-v142.webp',snd:null,l:null}
];
window.EVG_PJ=PJ;
function pjSay(p,host,big){
  (host||document.body).querySelectorAll('.pj71').forEach(x=>x.remove());const d=document.createElement('div');d.className='pj71'+(big?' big':'');d.innerHTML='<img alt=""><div class="bu"><small></small><b></b></div>';
  d.querySelector('img').src=p.img;d.querySelector('small').textContent=p.n;
  const line=p.l?R(p.l):R(PAT.bleu);d.querySelector('b').textContent=line;
  (host||document.body).appendChild(d);setTimeout(()=>d.classList.add('on'),20);setTimeout(()=>{d.classList.remove('on');setTimeout(()=>d.remove(),400)},big?3800:2600);
  if(p.id==='patron'){lastPat=0;patAuto('bleu',1,100,1)}else if(p.snd&&patOn){const it=SB.find(x=>x.id===p.snd);if(it)sbPlay(it.file)}
}
function bleuScreen(){
  if(document.getElementById('bb71'))return;
  const m=document.createElement('div');m.id='bb71';
  m.innerHTML='<div class="hd"><b>BLEU BITE</b><button type="button" class="x">Fermer</button></div><div class="lv"><b></b><div class="pg"><i></i></div><small></small></div><div class="st"><button type="button" class="hd63" aria-label="Rendre Thomas plus bleu"><img alt="" src="assets/thomas-tete-v63.webp"><img class="bl" alt="" src="assets/thomas-tete-v63.webp"></button><p class="tip">Touche Thomas à chaque bêtise 👆</p></div><p class="gl">LA BANDE DE ZARAGOZA</p><div class="bd"></div>';
  document.body.appendChild(m);
  const head=m.querySelector('.hd63'),st=m.querySelector('.st'),bd=m.querySelector('.bd');
  PJ.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<img alt=""><small></small>';b.querySelector('img').src=p.img;b.querySelector('small').textContent=p.n;b.dataset.i=i;b.addEventListener('click',()=>{if(b.classList.contains('lk')){b.querySelector('small').textContent='Niveau '+(i+1);setTimeout(()=>b.querySelector('small').textContent=p.n,1200);return}pjSay(p,m)});bd.appendChild(b)});
  let prev=blueLvl().i;
  function paint(){const L=blueLvl();const nx=LV[L.i+1];
    head.querySelector('.bl').style.opacity=L.o;m.style.setProperty('--b',Math.min(1,L.c/25));
    m.querySelector('.lv b').textContent=L.t;m.querySelector('.lv small').textContent=L.c+' 🔵'+(nx?' · prochain niveau à '+nx[0]:' · niveau max');
    const lo=LV[L.i][0],hi=nx?nx[0]:lo+1;m.querySelector('.pg i').style.width=Math.min(100,Math.round((L.c-lo)/(hi-lo)*100))+'%';
    bd.querySelectorAll('button').forEach(b=>b.classList.toggle('lk',+b.dataset.i+1>L.i));
    head.style.setProperty('--wob',(1+L.i*.6)+'deg');}
  paint();
  head.addEventListener('click',e=>{
    bb();fxLast=0;
    head.classList.remove('hit');void head.offsetWidth;head.classList.add('hit');buzz(25);
    for(let i=0;i<10;i++){const s=document.createElement('i');s.className='sp';s.textContent=R(['💧','🔵','💙','🫧']);s.style.setProperty('--dx',(Math.random()*2-1)*160+'px');s.style.setProperty('--dy',(-Math.random()*180-40)+'px');st.appendChild(s);setTimeout(()=>s.remove(),900)}
    setTimeout(()=>{paint();const L=blueLvl();
      if(L.i>prev&&L.i>=1){const p=PJ[Math.min(L.i,5)-1];pjSay(p,m,true)}
      else if(Math.random()<.55){const un=PJ.filter((p,i)=>i+1<=Math.max(1,L.i));pjSay(R(un),m)}
      else fx('bleu',.4);
      prev=L.i},350);
  });
  m.querySelector('.x').addEventListener('click',()=>{m.remove();if(page&&page._upd)page._upd()});
}
window.evgBleu=bleuScreen;

/* ---- V72 : la bande débarque partout ---- */
const CAM={
 accueil:[['policia','Bienvenue au QG. Personne ne sort sans Thomas.'],['patron','Hola amigos. Thomas est toujours recherché.'],['roger','Je passais. Non, je ne reste pas pour le mariage.']],
 plan:[['roger','Un bon plan, c’est comme un revers : il faut de la préparation.'],['roger','Le 13 mars ? Ah non, ce jour-là je lave ma raquette.'],['policia','Le programme ? On le respecte… à peu près.']],
 jeux:[['toro','On joue ? Le perdant boit, olé !'],['roger','Nouvelle partie, nouveau set.'],['roger','Concentre-toi, Thomas. Djokovic, lui, ne lâche jamais.']],
 thomas:[['fumadora','Ah, l’onglet de mon futur marié préféré.'],['policia','Dossier Thomas : très chargé.'],['roger','Encore toi ? Range ce poster, Ambre arrive.'],['policia','On a trouvé 14 posters de Federer. Et une photo d’Ambre. Petite.']],
 boit:[['toro','Bebe, bebe, bebe !'],['fumadora','Une gorgée pour moi aussi, chéri.'],['patron',null]],
 equipe:[['roger','Tout le monde lève son verre. Fair-play.'],['toro','La manada boit ensemble !']],
 duel:[['toro','Duel ! Que gagne le plus fort.'],['roger','Balle de match.']],
 money:[['patron',null],['fumadora','L’argent ? Thomas ne paie jamais, chéri.'],['roger','Mon cachet pour le mariage ? Vends le pick-up. Et la maison.']],
 vote:[['roger','Vote serré. Comme une finale.'],['roger','Ce vote se joue à deux balles de match. Ça ne te rappelle rien ?'],['policia','Le vote est enregistré. Pas de triche.']],
 wanted:[['policia','On l’a repéré ! Toutes les unités !'],['fumadora','Je l’ai vu passer… il était très bleu.']],
 sortir:[['fumadora','Ce bar ? Je connais le patron.'],['toro','On sort ! L’arène nous attend.']],
 recap:[['roger','Classement final : très beau tournoi.'],['patron',null]],
 rapide:[['roger','Réflexes de champion.'],['roger','Belle volée. Presque digne de moi. Presque.']],lent:[['toro','Même un taureau endormi est plus rapide.'],['roger','Djokovic l’aurait eue, celle-là.'],['policia','Réflexes : suspects. Souffle là-dedans.']],
 triche:[['policia','Tricheur ! Au poste !']],badge:[['roger','Bravo, trophée mérité.'],['patron',null]],
 soiree:[['fumadora','La nuit commence, mes chéris.'],['toro','Fiesta ! Olé !']],gage:[['fumadora','Un gage ? J’adore regarder.'],['toro','Gage ! Pas de pitié.']],
 photo:[['fumadora','Prends-moi en photo aussi.'],['roger','Un selfie ? Pour toi, Thomas, ce sera le tarif fan.']],quiz:[['policia','Interrogatoire. Réponds vite.']],joker:[['roger','Joker joué. Élégant.']],
 roger:[['roger','Invité au mariage ? Je coûte trop cher, Thomas.'],['roger','Tu connais mon palmarès par cœur. Et la date d’anniversaire d’Ambre ?'],['fumadora','Federer ? Joli revers. Mais il ne m’a jamais rappelée non plus.'],['policia','Fan de Federer au dernier degré. Aucun traitement connu.'],['toro','Moi je suis pour Djokovic. Olé !']]
};
let camLast=0;
function cameo(kind,force){
  if(!force){const a=document.getElementById('tab-places'),b=document.getElementById('tab-plan');if((a&&a.offsetParent)||(b&&b.offsetParent))return}
  const now=Date.now();if(!force&&now-camLast<15000)return;const c=CAM[kind];if(!c)return;
  if(document.querySelector('#bb71,#tv67,#ad64,#cs62'))return;
  camLast=now;const [id,line]=R(c);const p=PJ.find(x=>x.id===id);if(!p)return;
  const q=Object.assign({},p,line?{l:[line]}:{});const host=document.getElementById('sr61')||document.body;
  host.querySelectorAll('.pj71').forEach(x=>x.remove());
  const d=document.createElement('div');d.className='pj71';d.innerHTML='<img alt=""><div class="bu"><small></small><b></b></div>';d.querySelector('img').src=q.img;d.querySelector('small').textContent=q.n;d.querySelector('b').textContent=q.l?q.l[0]:R(PAT.bleu);
  host.appendChild(d);setTimeout(()=>d.classList.add('on'),20);setTimeout(()=>{d.classList.remove('on');setTimeout(()=>d.remove(),400)},2800);
  if(id==='patron'){lastPat=0;patAuto(kind==='money'?'money':kind==='recap'||kind==='badge'?'bravo':'boit',1,200,1)}
}
window.evgCameo=cameo;
setInterval(()=>{if(document.hidden)return;if(Math.random()<.5)cameo(R(['accueil','thomas','boit','wanted','sortir','roger','roger']))},200000);

/* ---- V75 : toutes les entrées « Dossier Thomas » mènent à l'onglet Thomas ---- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,a,[role=button]');if(!b||b.closest('#t55'))return;
  const oc=b.getAttribute('onclick')||'',t=(b.textContent||'').trim();
  if(/showHQ\(['"]target['"]\)/.test(oc)||/^★?\s*Dossier Thomas/.test(t)){e.preventDefault();e.stopImmediatePropagation();try{const m=document.getElementById('more');m&&m.open&&m.close()}catch(_){}setTimeout(show,40)}},true);
document.addEventListener('click',e=>{if(!window.__fromT)return;const b=e.target.closest&&e.target.closest('button,a');if(!b)return;if(/Retour au QG/.test(b.textContent||'')){window.__fromT=0;setTimeout(show,60)}else if(b.classList.contains('mobile-tab-btn'))window.__fromT=0});
function hookDossierTile(){document.querySelectorAll('#tab-qg .vzFiles button').forEach(b=>{if(b.__75)return;if(/showHQ\(['"]target['"]\)/.test(b.getAttribute('onclick')||'')){b.__75=1;const sp=b.querySelector('#blueHome');[...b.childNodes].forEach(n=>{if(n.nodeType===3&&/Dossier/.test(n.textContent))n.textContent='Espace Thomas'})}})}


setInterval(()=>{if(page&&!page.hidden){const nb=document.querySelector('.mobile-tab-btn[data-tab=places]');document.querySelectorAll('.mobile-tab-btn').forEach(b=>{const v=b===nb?'page':'false';if(b.getAttribute('aria-current')!==v)b.setAttribute('aria-current',v)})}
  const t=document.getElementById('ntTitle');if(t&&!document.querySelector('#navTop .n76')){const i=document.createElement('img');i.className='n76';i.alt='';i.src='assets/e9009ac18a086fafbd4c.webp';t.parentNode.insertBefore(i,t)}},400);
function hookJouer78(){
  const hub=document.getElementById('dzHub');if(!hub)return;
  const ex=document.getElementById('v13-express'),st=hub.querySelector('.vzStarsSec');
  if(ex&&st&&st.nextElementSibling!==ex&&!st.__78){st.__78=1;ex.parentNode.insertBefore(st,ex)}
  const d=document.getElementById('v13-draw');if(d&&ex){let row=ex.querySelector('.ex78');if(!row){row=document.createElement('div');row.className='ex78';d.parentNode.insertBefore(row,d)}
    [d,document.getElementById('g53Rand'),document.getElementById('mx59Btn')].forEach(b=>{if(b&&b.parentNode!==row){b.style.marginLeft='';row.appendChild(b)}})}
  const mm=document.querySelector('#more .vzMMain'),sg=document.getElementById('sr66Go');
  if(mm&&sg&&!document.getElementById('sr66Cast')){const c=document.createElement('button');c.type='button';c.id='sr66Cast';c.innerHTML='<i>📺</i><span>Mettre l’appli sur la télé</span>';c.addEventListener('click',()=>{try{document.getElementById('more').close()}catch(e){}setTimeout(cast,60)});sg.parentNode.insertBefore(c,sg.nextSibling)}
}
setInterval(()=>{try{hookJouer78()}catch(e){}},800);
function openGlasses(){try{const m=document.getElementById('sr61');if(m&&m.offsetParent!==null){const q=m.querySelector('.x');q&&q.click()}}catch(e){}
  try{switchTab('challenges')}catch(e){}
  setTimeout(()=>{const t=[...document.querySelectorAll('#dzHub .dz-tile')].find(b=>/Compteur de verres/.test(b.textContent));if(t){t.click();setTimeout(()=>{const c=document.getElementById('mwCount');c&&c.scrollIntoView({block:'start'})},400)}},250)}
window.evgGlasses=openGlasses;
function hookGlasses91(){
  const h=document.getElementById('hqHome');
  if(h&&!document.getElementById('gl91')){const cd=h.querySelector('.hero')||h.querySelector('.vzTimer');
    if(cd){const b=document.createElement('button');b.type='button';b.id='gl91';b.innerHTML='<i>🍺</i><span><b>COMPTEUR DE VERRES</b><small>Qui a bu le plus ce week-end ?</small></span><em>+1</em>';b.addEventListener('click',openGlasses);cd.parentNode.insertBefore(b,cd.nextSibling)}}
  const g=document.querySelector('#sr61 .gr');
  if(g&&!g.querySelector('.gl91s')){const b=document.createElement('button');b.type='button';b.className='w gl91s';b.textContent='🍺 Compteur de verres';b.addEventListener('click',openGlasses);g.insertBefore(b,g.children[1]||null)}
}
setInterval(()=>{try{hookGlasses91()}catch(e){}},800);
function hookPlan98(){
  const tp=document.getElementById('tab-plan');
  if(tp&&!document.getElementById('j98')){const a=tp.querySelector('.p94h')||document.getElementById('p55sw');
    if(a){const j=document.createElement('div');j.id='j98';
      const T=[['📌 À réserver','.vzPlanBook'],['🌙 Soirées','#vzNight'],['🗓️ Les 3 jours','#vzDays'],['💶 Budget','.vzPlanBudget'],['⏱️ Compte à rebours','#nowCard']];
      T.forEach(([l,q])=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.onclick=()=>{const e=tp.querySelector(q);e&&e.scrollIntoView({behavior:'smooth',block:'start'})};j.appendChild(b)});
      a.after(j)}}
  ['vzBook','vzNight'].forEach(id=>{const c=document.getElementById(id);if(c&&c.children.length>1&&!c.previousElementSibling?.classList?.contains('sw98hint')){const h=document.createElement('p');h.className='sw98hint';h.textContent='← fais glisser pour voir les '+c.children.length+' →';c.before(h)}});
  document.querySelectorAll('.vzSeg').forEach(v=>{const m=v.querySelector('[data-go=map]'),g=v.querySelector('[data-go=places]');if(m&&m.textContent.indexOf('Jouer sur place')<0)m.textContent='🎲 Jouer sur place';if(g&&g.textContent.indexOf('Sortir')<0)g.textContent='🍻 Sortir'});
}
document.addEventListener('click',e=>{const p=e.target.closest&&e.target.closest('#placesCatalogGrid article.nzBar>p');if(p)p.parentElement.classList.toggle('x98')});
setInterval(()=>{try{hookPlan98()}catch(e){}},800);
/* ---- Le plan + Sur place ---- */
function now94(){try{const q=new URLSearchParams(location.search).get('now');if(q)return new Date(q)}catch(e){}return new Date()}
function live94(){const t=now94().getTime();return t>=Date.parse('2027-02-26T00:00:00+01:00')&&t<=Date.parse('2027-02-28T20:00:00+01:00')}
let man94=0;
function navPlan94(){document.querySelectorAll('.mobile-tab-btn').forEach(x=>{const on=x.dataset.tab==='plan';x.setAttribute('aria-current',on?'page':'false');x.classList.toggle('active',on);x.classList.toggle('is-active',on)})}
setInterval(()=>{const tl=[document.getElementById('tab-places'),document.getElementById('tab-map')].find(x=>x&&x.offsetParent);if(tl&&!document.body.classList.contains('t55on'))navPlan94()},700);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#p55sw button');if(b)man94=Date.now();
  const n=e.target.closest&&e.target.closest('.mobile-tab-btn[data-tab=plan]');
  if(n&&live94()&&Date.now()-man94>20*60000){setTimeout(()=>{const f=window.switchTab;f&&f('places');navPlan94()},30)}},true);

function sw(panel,which){
  if(!panel||panel.querySelector('#p55sw'))return;
  const d=document.createElement('div');d.id='p55sw';
  d.innerHTML='<button type="button" data-k="plan">🧳 À préparer</button><button type="button" data-k="places">📍 Sur place</button>';
  d.querySelector('[data-k='+which+']').classList.add('on');
  d.addEventListener('click',e=>{const k=e.target.closest('button');if(!k||k.classList.contains('on'))return;
    if(k.dataset.k==='plan'){const p=$('.mobile-tab-btn[data-tab=plan]');p&&p.click()}
    else{const f=call('switchTab');f&&f('places');setTimeout(()=>{navPlan94()},60)}
    window.scrollTo(0,0)});
  panel.insertBefore(d,panel.firstChild);
  const h=document.createElement('p');h.className='p94h';h.textContent=which==='places'?(live94()?'🔥 Jour J : bars, boîtes, restos et activités, prêts à sortir.':'👀 Aperçu de ce qui vous attend sur place. À partir du ven. 26 fév., l’onglet s’ouvre ici.'):(live94()?'🔥 Jour J : le plan reste dispo ici, « Sur place » est à côté.':'🗓️ Avant l’EVG : ce qu’on prépare. Le ven. 26 fév., l’onglet passe tout seul sur « Sur place ».');d.after(h);
}
function plan(){
  const tp=$('#tab-plan'),tl=$('#tab-places');sw(tp,'plan');sw(tl,'places');
  const now=$('#nowCard'),s=$('#p55sw');
  const a=(tp&&(tp.querySelector('#j98')||tp.querySelector('.p94h')))||s;
  if(now&&tp&&a&&now.parentNode===tp&&now.previousElementSibling===a)return;
  if(now&&tp&&a)tp.insertBefore(now,a.nextSibling);
}

/* ---- Jingle de fanfare (original, généré dans le navigateur) ---- */
let ac=null,jg=null;
function jingle(){
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){return}
  stopJ();const out=ac.createGain();out.gain.value=.5;out.connect(ac.destination);jg=out;
  const t0=ac.currentTime+.05,B=60/152;
  const nf=m=>440*Math.pow(2,(m-69)/12);
  const brass=(m,t,d,v=.22)=>{const o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();
    o.type='sawtooth';o2.type='square';o.frequency.value=nf(m);o2.frequency.value=nf(m)*1.004;lf.frequency.value=6;lg.gain.value=4;lf.connect(lg);lg.connect(o.frequency);
    f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(600,t);f.frequency.linearRampToValueAtTime(2600,t+.06);f.frequency.linearRampToValueAtTime(1400,t+d);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.setValueAtTime(v*.8,t+d*.8);g.gain.linearRampToValueAtTime(0,t+d);
    o.connect(f);o2.connect(f);f.connect(g);g.connect(out);[o,o2,lf].forEach(x=>{x.start(t);x.stop(t+d+.05)})};
  const tuba=(m,t)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=nf(m);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+B*.9);o.connect(g);g.connect(out);o.start(t);o.stop(t+B)};
  const noise=(t,d,v,hp)=>{const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;n.buffer=b;const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=ac.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(f);f.connect(g);g.connect(out);n.start(t)};
  const whistle=t=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(1800,t);o.frequency.exponentialRampToValueAtTime(3200,t+.25);o.frequency.exponentialRampToValueAtTime(2200,t+.5);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.04);g.gain.linearRampToValueAtTime(0,t+.5);o.connect(g);g.connect(out);o.start(t);o.stop(t+.55)};
  // fa majeur, mélodie originale de fanfare (notes, durée en temps)
  const mel=[[65,.5],[69,.5],[72,1],[72,.5],[74,.5],[72,.5],[69,.5],[70,1],[67,1],[64,.5],[67,.5],[70,1],[70,.5],[72,.5],[70,.5],[67,.5],[69,1],[65,1],
             [65,.5],[69,.5],[72,1],[77,1],[76,.5],[74,.5],[72,1],[74,.5],[72,.5],[70,.5],[67,.5],[65,2]];
  let t=t0;mel.forEach(([m,d])=>{brass(m,t,d*B*.92);brass(m-12,t,d*B*.92,.08);t+=d*B});
  const beats=Math.ceil((t-t0)/B);const bass=[41,36,41,36,43,36,43,36,41,36,41,36,43,36,41,41];
  for(let i=0;i<beats;i++){const bt=t0+i*B;tuba(bass[Math.floor(i/2)%bass.length]-(i%2?0:0)+(i%2?7:0),bt);if(i%2){noise(bt,.12,.35,1500);}else noise(bt,.05,.15,6000);if(i>=beats-2)noise(bt+B/2,.12,.3,1500)}
  whistle(t0+B*8);whistle(t);noise(t,.8,.4,800);
}
function stopJ(){if(jg){try{jg.gain.setTargetAtTime(0,ac.currentTime,.05);const g=jg;setTimeout(()=>g.disconnect(),300)}catch(e){}jg=null}}
window.evgJingle=jingle;
new MutationObserver(ms=>{ms.forEach(m=>{/* V88 : plus de fanfare sur la vidéo d'ouverture, El Patrón la commente (voix-moteur). */m.removedNodes.forEach(n=>{if(n.id==='evgTeaserVid')stopJ()})})}).observe(document.body,{childList:true});
document.addEventListener('click',e=>{const s=e.target.closest&&e.target.closest('.vzIntroSnd');if(!s)return;if(jg)stopJ();else{const v=s.closest('.vzIntro')&&s.closest('.vzIntro').querySelector('video');if(v){try{v.currentTime=0;v.play()}catch(_){}}jingle()}});

function poster(){const l=$('#tab-qg .vzLoad');if(l&&!l.querySelector('.gzt')){const i=document.createElement('img');i.className='gzt';i.src='assets/affiche-cases-v145.webp';i.alt='Grand Zeste Toto : Zaragoza';i.width=780;i.height=1040;i.decoding='async';l.appendChild(i)}}
function jouerMix(){const d=document.getElementById('g53Rand');if(!d||document.getElementById('mx59Btn'))return;const b=d.cloneNode(false);b.id='mx59Btn';b.textContent='🎛️ Sons';b.addEventListener('click',mixer);d.parentNode.insertBefore(b,d.nextSibling)}
function run(){nav();plan();poster();hookRadio();hookMore();jouerMix();hookProfile();hookSoiree();hookPassed();hookCast();hookSoireeGo();hookDossierTile()}
[0,500,1500,3500,7000].forEach(t=>setTimeout(run,t));
})();
