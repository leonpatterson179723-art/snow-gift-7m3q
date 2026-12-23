document.body.insertAdjacentHTML("beforeend","\n<style>* {box-sizing:border-box}\n:root {font-family:\"PingFang SC\",\"Microsoft YaHei\",system-ui,sans-serif;color:#fff9de;--h:1vh;--sky:#070f53}\n@supports(height:100dvh){:root{--h:1dvh}}\nbody,h1,h2,p {margin:0}\nbody {background:var(--sky);overflow:hidden;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}\nbutton {color:inherit;font:inherit;background:none;cursor:pointer;touch-action:manipulation;border:0;padding:0}\nbutton:focus-visible {outline:4px solid #ffdb4f;outline-offset:6px}\nh2:focus{outline:none}\n[hidden] {display:none!important}\nsvg {display:block;width:1.24em;height:1.24em;overflow:visible}\nbody>svg {width:0;height:0}\ncanvas,.world,#garland,main,.scene {position:absolute;inset:0;width:100%;height:100%;overflow:hidden}\nbody,main {height:calc(100 * var(--h))}\n.world {background:white center center/100% 100% no-repeat;transition:filter .6s}\n.world:after {content:\"\";position:absolute;inset:0;background:linear-gradient(transparent 70%,#29346c29);transition:background .4s}\nbody.soft .world {filter:blur(4px) brightness(.64)}\nbody.soft .world:after {background:#0c15483d}\ncanvas,#garland{pointer-events:none}\n#garland svg {width:100%;height:100%}\n#music{position:absolute;top:max(18px,3.6vh,env(safe-area-inset-top));right:max(20px,3.2vw,env(safe-area-inset-right));z-index:6;display:grid;place-items:center;width:clamp(44px,6vh,60px);aspect-ratio:1;border:1.5px solid #ffffff9c;background:linear-gradient(145deg,#4c6aadbd,#0a1b63db);border-radius:50%;box-shadow:0 3px 9px #030a3933,inset 0 1px 4px #ffffff54}\n#music svg {width:59%;height:59%}\n#music[aria-pressed=true] #slash{display:none}\n#music:active {scale:.93}\n.scene {display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;animation:come .24s ease-out}\n#home,#present {padding-top:calc(6 * var(--h));gap:min(4vw,3.4 * var(--h))}\n.intro {position:relative;z-index:1;display:grid;justify-items:center;gap:calc(1.1 * var(--h))}\nh1 {width:min(77vw,71 * var(--h));filter:drop-shadow(0 5px 4px #00073780)}\nh1 svg {width:100%;height:auto}\n.sub {display:flex;align-items:center;gap:1em;font-size:clamp(15px,min(3.8vw,2.45 * var(--h)),33px);letter-spacing:.14em;font-weight:600;text-shadow:0 2px 7px #09134a;color:#fff3cd}\n.sub:before,.sub:after{content:\"\";width:2.7em;height:.5em;background:radial-gradient(circle at 90% center,#ffe497 10%,transparent 11%),linear-gradient(90deg,transparent,#ffd671) left center/75% 2px no-repeat}\n.sub:after {transform:scaleX(-1)}\n#parcel {display:block;position:relative;width:min(92vw,74 * var(--h));aspect-ratio:1.5;flex:none;isolation:isolate;border-radius:30%}\n.shade,.magic,.group,.art {position:absolute;inset:0}\n.shade {inset:90% -4% -4%;background:radial-gradient(ellipse,#1d244aa6 13%,#1c2e68a8 42%,transparent 70%);filter:blur(5px)}\n.magic {background:radial-gradient(ellipse,#ffe097 10%,#ffcb6db0 30%,transparent 69%);inset:-14%;opacity:.56}\n.group {transition:transform .28s;transform-origin:50% 95%}\n.art {background:var(--hero,var(--hero-small)) center/100% 100%;filter:url(#cutout)}\n.lid {clip-path:polygon(29.8% 0,77.2% 0,77.2% 44%,30.6% 44%,30.6% 30%,34.6% 25.6%,30.6% 21%)}\n.base {clip-path:polygon(0 0,29.9% 0,30.7% 21%,34.7% 25.6%,30.7% 30%,30.7% 43.9%,77.1% 43.9%,77.1% 0,100% 0,100% 100%,0 100%)}\n.glint{width:6%;aspect-ratio:1.05;position:absolute;left:29%;top:20%;filter:drop-shadow(0 0 6px #ffbb28);animation:twinkle 2.3s ease-in-out infinite}\n.glint:before{content:\"\";display:block;width:100%;height:100%;background:#fffdd3;clip-path:polygon(50% 0,61% 37%,100% 50%,61% 60%,50% 100%,39% 61%,0 50%,38% 39%)}\n.glint:nth-child(4){left:74%;top:39%;animation-delay:-1.5s;width:5%}\n.glint:nth-child(5){left:6%;top:73%;animation-delay:-.7s;width:4.5%}\n.glint:nth-child(6){left:69%;top:2%;animation-delay:-1.85s;width:4%}\n.action {position:relative;display:flex;justify-content:center;align-items:center;gap:.42em;padding:0 1.6em;min-width:9.7em;height:2.72em;flex:none;border:.11em solid #fff4b2;border-radius:99px;background:linear-gradient(#fff5a1 0%,#ffdc52 45%,#ffb21c 100%);box-shadow:0 .22em 0 #ce5714,0 .32em .14em #932a1440,0 .48em .75em #1527574a,inset 0 -.14em 0 #ff9c1e,inset 0 .14em .18em #fffbc4;color:#892d10;font-size:clamp(19px,min(5.4vw,3 * var(--h)),38px);font-weight:900;letter-spacing:.08em;text-shadow:0 1px 1px #fff7ce;transition:transform .18s}\n.action:before {content:\"\";position:absolute;left:10%;top:9%;width:16%;height:6%;background:#fffff3;border-radius:100%;opacity:.89;transform:rotate(-4deg)}\n.action svg {filter:drop-shadow(0 1px 0 #ffe885)}\n@media (hover:hover){.action:hover,#speak:hover,#music:hover,.nav button:hover {transform:translateY(-2px) scale(1.04)}#parcel:hover .group {transform:scale(1.025)}}\n.action:active,#parcel:active .group {transform:translateY(3px) scale(.97)}\n.opening {pointer-events:none}\n.opening .group {animation:shake .56s ease-in-out both}\n.opening .lid{animation:fly .85s .52s ease-in both}\n.opening .magic {animation:light .9s .38s both}\n.opening .intro,.opening .action,.opening .base,.opening .shade,.opening .glint{animation:vanish .38s .85s both}\nh2 {font-size:min(8.4vw,6.4 * var(--h));letter-spacing:.04em;font-weight:900;line-height:1.35;text-shadow:0 .06em #cb5623,0 .12em #8a2920,0 .17em .32em #0911439c}\n#present {gap:calc(5 * var(--h))}\n#present .intro {gap:calc(2.2 * var(--h))}\n.prize {width:min(84vw,80 * var(--h));position:relative;animation:pop .48s cubic-bezier(.17,.95,.28,1.25)}\n.prize img{display:block;width:100%;border-radius:1.5%;position:relative;box-shadow:0 1.3vh .2vh #253057,0 2vh 2vh #0108327a,0 0 5vh #fff1a48a}\n.rays {position:absolute;inset:-55% -12%;background:repeating-conic-gradient(#fff5bd5e 0deg,transparent 10deg 20deg);mask-image:radial-gradient(ellipse,black 28%,transparent 70%);animation:spin 42s linear infinite}\n.paper,.coupon {width:min(90vw,71vh,750px);background:repeating-linear-gradient(135deg,#bb3840 0 14px,#ffefd6 14px 22px,#236c5d 22px 36px,#ffefd6 36px 44px);padding:8px;border-radius:24px;box-shadow:0 14px 35px #050d3e75;animation:pop .58s ease-out;color:#643a2b;font-size:clamp(16px,min(3.95vw,2.45vh),26px)}\n.sheet {background:radial-gradient(ellipse at 50% 0,#fffef3,#fff1d9);padding:1.7em 2em 1em;border-radius:17px;text-align:left}\n.heading,.sign,#secret,#speak,.nav {display:flex;align-items:center}\n.heading {justify-content:space-between;margin-bottom:.8em}\n.paper h2,.coupon h2 {color:#b12a27;font-size:1.35em;text-shadow:none}\n#speak {font-size:max(.76em,14px);font-weight:600;gap:.3em;padding:.5em .75em;border-radius:2em;background:#d8efdd;color:#17604d;white-space:nowrap}\n#words p {line-height:1.88;margin-top:.54em;font-weight:500;letter-spacing:.025em;text-align:justify}\n.sign {font-weight:bold;justify-content:flex-end;gap:.3em;color:#aa3227;margin-top:1em;font-size:.92em}\n#secret {margin:1em auto 0;gap:.36em;font-size:.86em;color:#8d4915;font-weight:700;border-top:1px dashed #d3ac77;padding:.8em 1em .2em}\n#secret svg {width:2em;height:2em;filter:drop-shadow(0 0 6px #ffc93f);animation:wiggle 2s infinite ease-in-out}\n#wish .sub {margin-top:2.6vh}\n#stars {display:flex;gap:min(6vw,8vh);margin:12vh 0 2vh}\n#stars button {width:min(22vw,17vh);display:grid;justify-items:center;gap:.8em;font-weight:bold;font-size:clamp(16px,min(4.8vw,3vh),30px)}\n#stars button:nth-child(2){transform:translateY(-6vh)}\n#stars svg {width:100%;height:auto;aspect-ratio:1;animation:float 2.6s infinite ease-in-out;filter:drop-shadow(0 0 .6em #ffc8319c)}\n#stars button:nth-child(2) svg{animation-delay:-1s}\n#stars button:nth-child(3) svg{animation-delay:-2s}\n#stars button:disabled svg{animation:pop .45s ease-out;filter:drop-shadow(0 0 .7em #ff634c)}\n#stars span,.nav button{padding:.35em 1em;background:#0c225cad;border:1px solid #ffffff6b;border-radius:3em}\n.coupon {position:relative;margin-top:4em;padding:3.5em 1em 2em;background:radial-gradient(ellipse at 50% 40%,#fffef2,#ffe2ad);border:.3em solid #ffeab9;outline:.1em solid #dd9b46;outline-offset:-.6em}\n.seal {position:absolute;width:6em;top:-3em;left:calc(50% - 3em);filter:drop-shadow(0 .28em .45em #a0371959)}\n.seal svg{width:100%;height:6em;animation:wiggle 2s infinite}\n.coupon h2 {font-size:2.15em;margin:.2em 0 .5em}\n.coupon p {line-height:1.85}\n.owner {color:#9a571f;font-weight:bold;letter-spacing:.28em}\n.dashes {margin:0 -1em 1.25em;border-top:2px dashed #e8b576}\n.coupon strong {display:inline-block;background:#b12a27;color:#fff3c0;font-size:.85em;border-radius:3em;margin-top:1.5em;padding:.48em 1.4em;letter-spacing:.1em}\n.nav {margin-top:5vh;gap:1em;font-size:clamp(16px,2.2vh,24px)}\n.nav button {padding:.7em 1.2em;background:#152252c9}\n@keyframes come {from{opacity:0}}\n@keyframes pop {from{opacity:0;transform:translateY(18%) scale(.59)}}\n@keyframes spin {to{transform:rotate(360deg)}}\n@keyframes vanish {to{opacity:0;transform:scale(.85)}}\n@keyframes float {50%{transform:translateY(-8%) rotate(4deg)}}\n@keyframes light {40%,80%{opacity:1;transform:scale(1.6)}100%{opacity:0}}\n@keyframes shake {0%,100%{transform:none}25%,65%{transform:rotate(-3deg)}45%,85%{transform:rotate(3deg) scale(1.03,.97)}}\n@keyframes fly {to{transform:translate(15%,-113%) rotate(24deg);opacity:0}}\n@keyframes twinkle {0%,100%,75%{transform:scale(.15);opacity:0}34%{transform:scale(1.05) rotate(90deg);opacity:1}}\n@keyframes wiggle {0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg) scale(1.12)}}\n@media(max-aspect-ratio:1/1){\n  .world{background-size:110% 84%;background-position:center bottom}\n  .world:before{content:\"\";position:absolute;inset:0;background:linear-gradient(#050635 0 16%,transparent 28%)}\n  #home,#present{gap:4.8vh;padding-top:4vh}\n  .intro{gap:1.7vh}\n  h1{width:min(92vw,67vh)}\n  .sub{letter-spacing:.08em;gap:.55em}\n  .sub:before,.sub:after{width:2.1em}\n  #parcel{width:min(94vw,71vh)}\n  .prize{width:89vw;max-width:76vh}\n  #present{gap:7.8vh}\n  #music{right:4vw;top:max(14px,2.2vh,env(safe-area-inset-top))}\n}\n@media(max-aspect-ratio:3/4){\n  .world{background-size:107% 64%;background-position:center 85%;background-color:#a6b7ee}\n  .world:before{background:linear-gradient(#050633 0%,#051057 27%,transparent 41%,transparent 87%,#8a9cdb 95%)}\n  #home {gap:min(6.7vh,13vw);padding-top:3vh}\n  .action {font-size:min(5.9vw,3.3vh)}\n  .sub{font-size:min(4.4vw,2.5vh)}\n  #stars{gap:7vw}\n}\n@media(max-width:560px){\n  .sheet{padding:1.3em 1.12em .9em}\n  #words p{line-height:1.72}\n  .paper,.coupon{width:92vw}\n  .coupon{font-size:min(4.2vw,2.6vh)}\n}\n@media(max-height:610px){\n  .action {font-size:min(3.6vh,5vw)}\n  #letter,#ticket{overflow-y:auto;justify-content:safe center;padding:16px 0}\n  .paper{width:min(80vw,680px);font-size:max(14px,2.8vh)}\n  .sheet{padding:1em 1.45em .8em}\n  #words p{line-height:1.55;margin-top:.35em}\n  #secret,.sign{margin-top:.5em}\n  #secret{padding-top:.3em}\n  .coupon{width:min(79vw,490px);font-size:14px;margin-top:2.5em;padding:1.9em 1em 1.2em}\n  .seal{font-size:.64em}\n  #music{width:38px;right:10px;top:10px}\n  .nav{font-size:14px;margin-top:3vh}\n  .sub{font-size:clamp(12px,3vh,16px)}\n}\n@media(prefers-reduced-motion:reduce){\n  *,*::before,*::after {animation:none!important;transition:none!important}\n}\n/* Keep the sky continuous above the village on tall screens. */\n@media(max-aspect-ratio:3/4){\n  .world{background-position:center 69%}\n  .world:before{background:linear-gradient(#040633 0%,#050a43 25.2%,transparent 37%,transparent 81%,#899bd7 88.7%,#8496d5 100%)}\n  #music{right:3.1vw}\n  .paper {font-size:clamp(16px,4.55vw,2.28vh)}\n}\n.shade {inset:92% -3% -2%;filter:blur(3px)}\n.shade:after{content:\"\";position:absolute;inset:27% 6% 19% 8%;background:radial-gradient(ellipse,#1e1227c4 5%,#1b27587a 55%,transparent 71%);filter:blur(3px)}\n#postmark {width:5.1em;height:2.9em;color:#af4c33;opacity:.75;margin-right:auto;transform:rotate(-10deg)}\n#secret {margin-top:.65em}\n@media(max-height:610px){\n  .paper{font-size:max(14px,2.8vh)}\n  #postmark{height:2em;width:4em}\n}\n@media(max-width:380px){\n  .paper,.coupon {width:93vw}\n  .sheet {padding:1.25em 1em .85em}\n  .heading h2 {font-size:1.16em;white-space:nowrap}\n  .sign {white-space:nowrap;font-size:.87em}\n  .coupon {font-size:4.25vw}\n  #present .sub {font-size:4.1vw}\n  #speak {padding:.56em .68em}\n}\n\n/* Christmas envelopes */\n#draw {margin:4.5vh 0 1vh;font-size:clamp(16px,min(5.1vw,2.8vh),32px)}\n#packets .sub{margin-top:2.6vh}\n.choices{display:flex;gap:.105em;margin:10vh 0 2vh;font-size:min(26vw,26 * var(--h),275px)}\n.packet,.opened{background:linear-gradient(135deg,#ff5c34,#d32318 50%,#aa0c17);box-shadow:inset 0 0 .035em #ffd284,0 .032em #94122a,0 .08em .13em #12072b61;position:relative;isolation:isolate}\n.packet{width:1em;height:1.44em;border-radius:.08em;overflow:hidden;transform-origin:bottom;transition:transform .32s,opacity .28s}\n.packet:first-child{rotate:-7deg}\n.packet:nth-child(2){translate:0 -12%}\n.packet:last-child{rotate:7deg}\n.packet:before,.packet:after{content:\"\";position:absolute;z-index:-1}\n.packet:before{inset:4% 5%;border:.009em solid #ffb95794;border-radius:.06em}\n.packet:after{inset:-28% -12% 61%;border-radius:0 0 50% 50%;background:radial-gradient(ellipse at 45% 95%,#ff7541,#f53927 48%,#c90918);border-bottom:.018em solid #ffbd50;box-shadow:0 .035em .05em #9001168f}\n.packet span{position:absolute;top:39%;left:50%;transform:translate(-50%,-50%);display:grid;place-items:center;width:2.15em;height:2.15em;border-radius:50%;font-size:.185em;font-weight:900;color:#ad4111;background:linear-gradient(145deg,#fffcd2,#ffc02c 76%);border:.11em solid #ffec9f;box-shadow:0 .12em #c2630d,0 .2em .3em #8020178a,inset 0 0 0 .055em #e69426;text-shadow:0 .05em #fff4b7}\n.packet svg{position:absolute;bottom:15%;left:34%;width:.32em;height:.32em;filter:drop-shadow(0 .015em .008em #84000055)}\n.packet:not(:disabled):is(:hover,:focus-visible){transform:translateY(-6%) scale(1.04)}\n.choices.picked .packet:not(.chosen){transform:translateY(15%) scale(.82);opacity:0}\n.packet.chosen{z-index:1;animation:pick .68s ease-in-out both}\n.packet:first-child{--move:110%}\n.packet:last-child{--move:-110%}\n@keyframes pick{60%{transform:translateX(var(--move,0)) scale(1.1);rotate:0deg}100%{transform:translateX(var(--move,0)) scale(1.35);rotate:0deg;opacity:0}}\n#reward{gap:4.6vh;padding-top:5vh}\n.opened{font-size:min(78vw,49 * var(--h),580px);width:1em;height:.77em;border-radius:.065em;margin-top:.29em;background:linear-gradient(175deg,#f54529,#8c0712 65%)}\n.opened:before{content:\"\";position:absolute;inset:-34% 0 75%;border-radius:60% 60% 0 0;background:#ee4125;z-index:-1}\n.money{position:absolute;inset:-38% 5% 15%;padding-top:6.8%;color:#9f4114;background:linear-gradient(120deg,#ffe9a2,#fffbe3 45%,#ffdc85);border-radius:.045em;outline:.004em solid #df973a;outline-offset:-.028em;box-shadow:0 0 .13em #ffb43499;animation:withdraw .68s cubic-bezier(.18,.85,.24,1.18) both}\n.money p{font-size:.065em;letter-spacing:.22em;font-weight:700}\n.money strong{font:bold .26em/1.15 Arial,sans-serif;color:#dc291d;display:block;text-shadow:0 .03em #ffcc78}\n.money strong span{font-size:.38em;vertical-align:.22em;margin-left:.13em}\n.pocket{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;background:linear-gradient(158deg,#ff7442,#e83020 60%,#bb0a1c);border-radius:inherit;clip-path:polygon(0 0,50% 35%,100% 0,100% 100%,0 100%);padding-bottom:9%}\n.pocket:before{content:\"\";position:absolute;inset:0;background:#ffc05f;clip-path:polygon(0 0,50% 35%,100% 0,100% 1.8%,50% 37%,0 1.8%)}\n.pocket svg{position:absolute;width:.235em;height:.235em;top:30%;left:38.25%;filter:drop-shadow(0 .01em .015em #90101d7d)}\n.pocket p{color:#ffedb4;font-size:.057em;font-weight:700;letter-spacing:.08em}\n#reward .nav{margin:0}\n@keyframes withdraw {from{transform:translateY(52%);opacity:.1}}\n@media(max-height:450px){\n  #draw{margin-top:3vh;font-size:14px}\n  #reward{gap:3.5vh}\n}\n\n/* Four family stars sit in pairs on a portrait screen. */\n#stars.four {gap:min(4vw,6vh)}\n#stars.four button {width:min(19vw,17vh)}\n#stars.four button:nth-child(3) {transform:translateY(-6vh)}\n#stars.four button:nth-child(4) svg {animation-delay:-.55s}\n#stars.four span {white-space:nowrap;padding-inline:.82em}\n.sign {white-space:nowrap}\n.sign svg:last-child {flex:none}\n@media(max-aspect-ratio: 1/1){\n  #stars.four {display:grid;grid-template-columns:repeat(2,auto);gap:4vh 13vw;margin:6vh 0 1vh}\n  #stars.four button:nth-child(n) {width:min(28vw,16vh);gap:.54em;transform:none}\n}\n@media(max-width:360px){\n  #postmark{width:3.5em}\n}\n\n/* Keep the opened envelopes in their original positions between draws. */\n.packet.used{cursor:default;background:linear-gradient(150deg,#b54735,#812131);box-shadow:inset 0 0 .04em #ffc37580,0 .032em #60172c}\n.packet.used:after{background:linear-gradient(#913133,#c55b45);border-color:#ffcf86}\n.packet.used span{font-size:.19em;white-space:nowrap;border-radius:.45em;width:4.25em;height:2.15em;letter-spacing:0}\n.packet.used svg{opacity:.65}\n#nextDraw{font-size:clamp(16px,min(5.4vw,3 * var(--h)),32px)}\n@media(max-height:450px){\n  #reward .opened{font-size:min(78vw,45 * var(--h))}\n}\nbody{font-family:\"PingFang SC\",\"Microsoft YaHei\",system-ui,sans-serif}\nh1{font-size:min(12vw,8.2 * var(--h),92px);width:auto;font-weight:1000;letter-spacing:.04em;line-height:1.4;color:#fff4bd;text-shadow:0 .065em 0 #ffbc56,0 .14em 0 #b12716,0 .17em .1em #360322;-webkit-text-stroke:.16em #c13822;paint-order:stroke fill}\n#home{gap:min(4.6vh,7vw);padding:4vh 0 0}\n#home .intro{gap:2.3vh}#home .sub{font-size:clamp(14px,min(4vw,2.5vh),25px);letter-spacing:.045em}\n#home .sub:before,#home .sub:after{width:1.55em}\n#parcel{width:min(97vw,74 * var(--h),840px)}\n#try,.ghost,.quiet{font-weight:650;font-size:clamp(15px,2.05vh,21px);border-radius:40px;padding:.56em 1.35em}\n#try{background:#162658c7;border:1px solid #fffb;border-radius:2em;margin-top:-1.2vh;color:#fffce9}\n#back{position:fixed;top:max(16px,2vh,env(safe-area-inset-top));left:4vw;z-index:9;background:#102357df;color:white;border:1px solid #fff8}\n#present .prize img{border-radius:6%}#present .globe img{box-shadow:none;filter:drop-shadow(0 1vh 2vh #0806266b)}\n#present .globe{width:min(84vw,55vh,660px)}#present .sub{font-size:min(4vw,2.5vh)}\n.scroll{justify-content:safe center;overflow:auto;overscroll-behavior:contain;padding: max(66px,8vh) 0 26px;scrollbar-width:none}\n.scroll .paper,.scroll .coupon{flex:none}#editor .paper,#share .paper{width:min(94vw,510px);font-size:16px}\n#editor .sheet,#share .sheet{padding:1.05em 1em 1.15em}#editor .heading,#share .heading{margin-bottom:.8em}\n#editor .heading h2,#share .heading h2{font-size:1.38em}\n.quiet{background:#f3e6cb;color:#755137;font-size:14px;padding:.5em 1em}\n#editor .row,.pair,.actions,.between,.shareLinks{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.pair>*,.row>*{flex:1;min-width:0}label,.legend{font-weight:700;color:#793626}\n.legend{margin-top:.85em;margin-bottom:.42em}\ninput,textarea{font:inherit;font-size:16px;color:#44282a;border-radius:10px;border:1px solid #dfc9a7;background:#fffef9;width:100%;padding:.61em .56em;display:block;user-select:text}\ninput:focus,textarea:focus{outline:2px solid #c54930;outline-offset:0}\n.pair input{margin-top:.34em}\n#count,small{font-size:14px;color:#886045;font-weight:400}\nsmall{display:block;text-align:center;margin-top:.8em}\n#gifts button{font-size:14px;font-weight:bold;color:#633523;padding-bottom:.3em;border-radius:11px;overflow:hidden;border:2px solid transparent;background:#f6e7cb}\n#gifts button[aria-pressed=true]{border-color:#c32e23;background:#c32e23;color:white}\n#gifts img{width:100%;aspect-ratio:1.36;object-fit:cover;display:block;background:#153675;margin-bottom:.15em}\n#gifts img[src=\"globe.svg\"]{object-fit:contain}\n#templates button{padding:.46em 0;background:#f6e5ca;color:#864f30;border-radius:22px;font-size:14px;font-weight:650}\n#templates button[aria-pressed=true]{background:#216854;color:white}\ntextarea{resize:vertical;margin:.55em 0;line-height:1.48}\nsummary{cursor:pointer;font-weight:bold;font-size:15px;color:#176151;padding:.6em 0}\ndetails[open]{padding-bottom:.75em}\ndetails input{padding:.6em .25em;text-align:center}\n.actions{margin-top:.85em;gap:.8em}.actions .action,#nextDraw{font-size:18px;min-width:0;padding:0 1em}\n.actions .action{flex:1}\n.line{border:1.5px solid #a53922;color:#992b15;font-weight:700;border-radius:3em;min-width:4.8em;height:2.9em}\n#share .sheet{text-align:center}.shareLinks{margin-top:1.15em;justify-content:center;gap:2em;color:#16624d;font-weight:700}\n#posterImage{width:100%;display:block;border-radius:15px;user-select:auto;-webkit-touch-callout:default}\n.postcard{width:min(100%,41vh);margin:auto}#saveTip{font-size:14px;margin:.75em 0}\n#words p{white-space:pre-wrap;overflow-wrap:anywhere;text-align:left}\n.sign span,.heading h2,.owner{overflow-wrap:anywhere;white-space:normal}\n.heading h2{min-width:0;margin-right:.3em}\n.sign span{max-width:68%;text-align:right}#speak{flex:none}\n#stars.four span{padding:.35em .65em}#stars.four button{font-size:clamp(14px,min(4vw,2.75vh),26px)}\n.packet.used span{font-size:.19em;width:4.3em}#amount{font:900 .245em/1.2 Arial,sans-serif;white-space:nowrap}\n#reread{background:#ffdf83;color:#872716;font-weight:bold}\n#toast{position:fixed;z-index:15;bottom:10%;left:50%;transform:translateX(-50%);width:max-content;max-width:94%;text-align:center;border-radius:25px;padding:.8em 1.2em;background:#10394df5;color:white;pointer-events:none}\n#toast:empty{display:none}\n@media(max-height:560px){#home{gap:3vh}#parcel{width:65vh}#try{font-size:14px}#home h1{font-size:8vh}#back{font-size:13px;padding:.5em .9em}#home .sub{font-size:3.3vh}#present .globe{width:46vh}}\n@media(max-width:355px){#editor .sheet{padding:.8em}#templates,#gifts{gap:4px!important}.actions .action{font-size:16px}.actions{gap:6px}.line{min-width:4em}}\n#home .sub{max-width:94vw;overflow-wrap:anywhere}\n#home .sub:before,#home .sub:after{flex-shrink:0}\n#speak{cursor:pointer}\n#stars.four span{max-width:100%}\n@media(max-aspect-ratio:1/1){#stars.four span{font-size:.96em}}\n#share .sheet{min-height:280px}\n#share input{margin-top:10px}\n#present .prize{aspect-ratio:1.5}\n#present .prize.globe{aspect-ratio:480/420}\n#present img{width:100%;height:100%;object-fit:contain}\n@media(max-height:420px){#home{gap:2.8vh;padding-top:1vh}#parcel{width:61vh}#home .intro{gap:1vh}#try{font-size:12px;margin-top:0;padding:.4em 1em}}\n\n.gameTip{font-size:clamp(14px,2vh,22px);color:#fff6de;margin-top:3vh;text-shadow:0 1px 5px #081448}\n#reward .pocket p{font-size:max(12px,.054em)}\n#editor,#share{padding:max(14px,env(safe-area-inset-top)) 0 max(18px,env(safe-area-inset-bottom))}\n#editor .paper{background:#f9f5ed;border-radius:19px;padding:0;box-shadow:0 12px 46px #050b32a6}\n#editor .sheet{background:#fffcf6;border-radius:19px;padding:18px}\n#editor .heading{border-bottom:1px solid #e7dfcf;padding-bottom:12px;margin-bottom:13px}\n#editor .heading h2,#editor label,#editor .legend{color:#402f25}\n#editor input,#editor textarea{background:#fff;border:1px solid #ddd4c6;border-radius:8px;padding:9px 10px}\n#upload,#audition,.chosenLabel button{color:#176152;font-size:14px;font-weight:600;min-height:32px}\n#upload{background:#e4eee8;padding:0 12px;border-radius:8px}\n#upload:before{content:'＋';margin-right:3px}\n#categories{display:grid;grid-template-columns:repeat(6,1fr);border-bottom:1px solid #e4dacb;margin-bottom:12px}\n#categories button{color:#7b695c;font-size:15px;height:36px;border-bottom:2px solid transparent}\n#categories button[aria-pressed=true]{border-bottom-color:#165f4c;color:#165f4c;font-weight:bold}\n#gifts{display:flex;gap:9px;scroll-snap-type:x mandatory;overflow-x:auto;scrollbar-width:none;padding:2px;overscroll-behavior-x:contain}\n#gifts::-webkit-scrollbar{display:none}\n#gifts button,#gifts button[aria-pressed=true]{flex:none;width:29%;border:0;background:none;border-radius:0;scroll-snap-align:start;position:relative;color:#574739;font-weight:500;overflow:visible;padding:0}\n#gifts button[aria-pressed=true]{color:#125644;font-weight:700}\n#gifts button[aria-pressed=true]:after{content:'✓';position:absolute;right:5px;top:5px;display:grid;place-items:center;width:21px;height:21px;color:white;border-radius:50%;font:bold 15px Arial;background:#145641;border:1px solid #fff}\n#gifts button[aria-pressed=true] :is(.tile,img:not(.tile img)){outline:2px solid #165f4c;outline-offset:0}\n#gifts button>img,#gifts .tile{width:100%;display:block;position:relative;aspect-ratio:1;overflow:hidden;margin:0 auto 6px;border-radius:9px;background:#efe6d8}\n#gifts .tile img{position:absolute;width:500%;max-width:none;height:200%;aspect-ratio:auto;object-fit:fill;margin:0;display:block}\n.chosenLabel{display:flex;align-items:center;gap:10px;font-size:13px;color:#615046;margin:5px 0 0;flex-wrap:wrap;row-gap:0}\n.chosenLabel strong:before{content:'已选 · ';font-weight:400;color:#947e6c}\n.chosenLabel .arrows{display:flex;gap:6px;margin-left:auto;order:4}\n.arrows button{font:24px/1 Arial;color:#745946;width:35px;background:#f3ede3;border-radius:7px}\n#removeImage{color:#993224}\n#detail{padding:12px;background:#fffcf6;margin:auto;width:min(92vw,60vh,480px);color:#402f25;border:0;border-radius:15px}\n#detail::backdrop{background:#0a102bba}\n#detailPic{display:block;width:100%;aspect-ratio:1;object-fit:contain;background:#eee6d9;border-radius:8px;margin-bottom:10px}\n#detailName{overflow-wrap:anywhere}\n#customGift{display:grid;grid-template-columns:74px 1fr;align-items:center;gap:12px;padding-top:8px}\n#myPicture{width:74px;height:74px;object-fit:contain;border-radius:8px;background:#eee6d9}\n#giftName{margin-top:5px}\n#templates{gap:5px}#templates button{font-size:14px;border-radius:7px;background:#f2ede5;color:#6b5240}\n#templates button[aria-pressed=true]{background:#185d4c;color:white}\n#editor .extras{float:right;padding-top:3px}\n#editor .actions{margin-top:10px}\n#editor .actions .action{background:#a22b29;color:white;text-shadow:none;box-shadow:none;border:0}\n#editor .actions button{border-radius:11px}\n#editor small{line-height:1.55;font-size:13px}\n#dedication{font-size:.92em;line-height:1.55;color:#1a6251;overflow-wrap:anywhere;margin-bottom:1em}\n#present .prize.square,#present .prize.photo{aspect-ratio:1;width:min(76vw,48vh,500px)}\n#present .prize.square img{aspect-ratio:inherit}\n#present .prize.square img,#present .prize.photo img{border-radius:4%;box-shadow:0 15px 36px #05092b88;border:5px solid #fff8ee;background:#fff8ee;object-fit:contain}\n#present h2{max-width:91vw;overflow-wrap:anywhere}\n@media(max-width:355px){#editor .sheet{padding:13px}#templates button{font-size:13px}#categories button{font-size:14px}.chosenLabel{gap:5px}}\n@media(max-height:480px){#present .prize.square,#present .prize.photo{width:min(60vw,41vh)}}\n#count{margin-left:auto;font-size:13px}\n#record{min-height:36px;font-size:14px;position:relative;color:white;background:#a22b29;padding:0 13px 0 30px;font-weight:650;border-radius:24px}\n#record:before{content:\"\";position:absolute;width:6px;height:10px;border-radius:6px;left:14px;top:10px;background:currentColor}\n#record:after{content:\"\";position:absolute;left:11px;top:16px;border:1.5px solid;border-top:0;border-radius:0 0 10px 10px;width:9px;height:6px}\n#record.live:before{width:11px;height:11px;border-radius:2px;left:12px;top:12px}\n#record.live:after{display:none}\n#editor button:disabled{opacity:.6}\n.voiceTools,#recordInfo{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14px}\n.voiceTools button,#removeNote{font-weight:650;color:#176152;min-height:36px}\n#recordInfo{background:#f7ead8;padding:4px 10px;border-radius:10px;min-height:44px}\n#removeNote{color:#a22b29;flex-shrink:0}\n#voiceHint{font-size:13px;line-height:1.65;color:#806652}\n#letterVoice{font-size:.86em;color:#a22b29;margin-bottom:.8em}\n@media(max-width:355px){#record{padding-right:9px;font-size:13px}#editor .between{gap:4px}}\n\n#voiceHelp,#liveTime{font-size:13px;color:#806652;margin:.15em 0 .42em}\n#liveTime{font-weight:700;color:#a22b29;font-size:16px;margin:.45em 0;font-variant-numeric:tabular-nums}\n#saveNote{order:1}#audition{order:2}\n:root{--hero-small:url(data:image/webp;base64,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);--circlet:url(data:image/webp;base64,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)}:root{--sky:#fff;--ink:#604832;--wine:#b10d23;--fir:#225644;--gold:#ae813e;color:var(--ink)}\n.world,body.soft .world{background:white;filter:none}\n.world:before,.world:after,#garland,.shade,.magic,#parcel .lid,.action:before{display:none}\n#snow{opacity:.26}\n#home{gap:min(3.6vh,7vw);padding:3vh 0 0}\n#home .intro{gap:1.5vh}\nh1,h2,#home h1{font-weight:700;letter-spacing:.025em;-webkit-text-stroke:0;filter:none;text-shadow:none;color:#966c38}\n#home h1{font-size:min(11vw,8.1vh,87px);line-height:1.35;display:flex;align-items:center;justify-content:center}\n#home h1:not(.brand){flex-direction:column;gap:1vh}\n#home h1.brand span,#home h1:not(.brand),.scene>.intro h2,.scene>h2{background:linear-gradient(112deg,#88613e 2%,#bc9158 43%,#987449 85%);background-clip:text;-webkit-background-clip:text;color:transparent}\n#home h1.brand{font-size:min(13.8vw,10vh,110px);font-weight:600;letter-spacing:.04em}\n#home h1 i,#home h1:not(.brand):before,#editor .heading h2:before,#share .heading h2:before{content:'';display:inline-block;background:var(--circlet) center/contain no-repeat;width:1.55em;height:1.55em;vertical-align:middle}\n#home h1 i{margin:0 .04em 0 0}\n#home h1:not(.brand):before{width:1.5em;height:1.5em}\n.sub,#home .sub,.gameTip{color:#745d4b;text-shadow:none;font-weight:500;letter-spacing:.055em}\n#home .sub{font-size:clamp(15px,min(4.25vw,2.5vh),25px)}\n.sub:before,.sub:after{width:1.55em;background:linear-gradient(90deg,transparent,#b88946) left center/70% 1px no-repeat,radial-gradient(circle at 90% center,#bd914f 0 2px,transparent 2.3px)}\n#parcel{width:min(92vw,62vh,740px);border-radius:8%;mix-blend-mode:multiply}\n#parcel .art{filter:none;clip-path:none}\n#parcel .group{animation:none}\n#parcel .glint:before{background:#f3cc74}\n#parcel .glint{left:44%;top:18%}\n#parcel .glint:nth-child(4){left:78%;top:9%}\n#parcel .glint:nth-child(5){left:12%;top:84%}\n#parcel .glint:nth-child(6){left:65%;top:51%}\n#home.opening #parcel .group{animation:shake .5s ease both}\n#home.opening #parcel .base{animation:openBox .51s .46s ease-in both}\n@keyframes openBox{to{opacity:0;scale:1.12;filter:brightness(1.5)}}\n#music,#shareHome{position:fixed;z-index:9;top:max(16px,env(safe-area-inset-top),2.4vh);width:42px;height:42px;display:grid;place-items:center;color:#584a3a;background:#f7f5f1;border:0;box-shadow:none;border-radius:50%}\n#music{right:max(16px,3vw)}\n#shareHome{right:calc(max(16px,3vw) + 52px)}\n#music svg,#shareHome svg{width:21px;height:21px}\n#home .action,.scene .action,#editor .actions .action{font-weight:650;letter-spacing:.05em;background:linear-gradient(112deg,#c92231,#ac061b);color:white;text-shadow:none;border:0;box-shadow:0 7px 18px #9a1c2221}\n.action svg{filter:none}\n#home .action{min-width:12em;height:2.95em;font-size:clamp(17px,min(5.1vw,2.85vh),25px)}\n#try,#back,.nav button,#stars.four span{background:#f7f4ed;border:1px solid #efe7da;color:#675038;box-shadow:none}\n#try{background:transparent;border:none;color:#805426;font-weight:550;margin-top:-1.9vh}\n#try:after{content:' ›';margin-left:.45em}\n#editor .paper,#share .paper,#letter .paper,.coupon{box-shadow:0 12px 55px #66502d16,0 1px 5px #a8997d18;border:1px solid #eadcc7;background:#fff;border-radius:22px}\n#editor .sheet,#share .sheet,#letter .sheet{background:#fff}\n#editor .heading h2:before,#share .heading h2:before{width:1.6em;height:1.6em;margin-right:.26em}\n#editor .heading h2,#share .heading h2,.paper h2{color:#976e38}\n#editor .heading{padding-bottom:9px;margin-bottom:10px}\n#editor .heading h2,#share .heading h2{font-weight:650}\n#editor button#record,#speak,.coupon strong{background:#b80e24;color:white}\n#letter .sheet{background:linear-gradient(#fff,#fffcf5);border:1px solid #efe0c7}\n#secret{color:#985a20}\n#present .prize img,#present .prize.square img,#present .prize.photo img{box-shadow:0 14px 35px #6f4a2024;border:0;border-radius:6%}\n#present .globe img{filter:drop-shadow(0 10px 22px #75543529);box-shadow:none}\n#present .rays{opacity:.4}#present .sub{letter-spacing:.04em}\n#stars svg,#stars.four button:disabled svg{filter:drop-shadow(0 5px 7px #ce7d1426)}\n#stars.four button:disabled span{color:#a31425;background:#fff3ef}\n#reward .nav button#reread{color:white;background:var(--wine)}\n.packet,.opened{box-shadow:0 .08em .16em #7b290d28}\n@media(max-height:620px){#home{gap:2.1vh;padding-top:7vh}#parcel{width:min(86vw,57vh)}#home h1.brand{font-size:min(11vw,8.7vh)}#home h1:not(.brand):before{display:none}#home #try{margin-top:0;padding:.3em 1em}#music,#shareHome{top:10px;width:36px;height:36px}}\n@media(max-height:460px){#home{padding-top:1vh;gap:1.4vh}#home h1.brand{font-size:8vh}#home .sub{font-size:3.5vh}#home .action{font-size:4vh;height:2.6em}#home #try{font-size:3.6vh}#parcel{width:63vh}#home .intro{gap:.3vh}#shareHome{right:60px}}\n@media(prefers-reduced-motion:reduce){#home.opening #parcel .base,#home.opening #parcel .group{animation:none}}\n#editor .voiceTools{margin-top:6px}\n\n/* The four buttons follow one gold arc. Keep the labels upright when the stars float. */\n#wish #stars.four{\n  position:relative;display:flex;align-items:flex-start;justify-content:space-between;\n  width:min(94vw,116 * var(--h),840px);gap:0;flex:none;\n  margin:min(7 * var(--h),12vw,78px) 0 min(2vh,24px)\n}\n#wish #stars.four::before{\n  content:\"\";position:absolute;inset:0 0 auto;aspect-ratio:1000/360;pointer-events:none;\n  background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 360'%3E%3Cpath d='M120 320Q500 -167 880 320' fill='none' stroke='%23e5bb65' stroke-opacity='.8' stroke-width='3'/%3E%3Cg fill='%23dfa637' stroke='white' stroke-width='4'%3E%3Cpath d='M500 49Q503 74 523 76Q503 79 500 104Q497 79 477 76Q497 74 500 49Z'/%3E%3Ccircle cx='230' cy='199.5' r='10'/%3E%3Ccircle cx='770' cy='199.5' r='10'/%3E%3C/g%3E%3C/svg%3E\") center top/100% auto no-repeat\n}\n#wish #stars.four button:nth-child(n){\n  position:relative;display:flex;flex-direction:column;align-items:center;gap:.5em;\n  width:24%;margin:0;transform:none;font-size:clamp(14px,min(4.1vw,3.6vh),26px)\n}\n#wish #stars.four button:is(:first-child,:last-child){margin-top:21.5%}\n#wish #stars.four svg{width:88%;height:auto}\n#wish #stars.four span{padding:.32em .48em;font-size:1em}\n@media(max-width:360px),(max-height:300px){\n  #wish #stars.four span{font-size:14px;padding-inline:.3em;white-space:normal;overflow-wrap:anywhere}\n}\n</style>\n\n<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs>\n  <filter id=\"cutout\" color-interpolation-filters=\"sRGB\"><feComponentTransfer><feFuncA type=\"linear\" slope=\"7\" intercept=\"-5.65\"/></feComponentTransfer></filter>\n  <radialGradient id=\"gold\" cx=\".34\" cy=\".2\" r=\".82\">\n    <stop stop-color=\"#ffffdc\"/><stop offset=\".36\" stop-color=\"#ffe567\"/><stop offset=\".7\" stop-color=\"#ffc535\"/><stop offset=\"1\" stop-color=\"#f88e18\"/>\n  </radialGradient>\n  <radialGradient id=\"berry\" cx=\".38\" cy=\".22\" r=\".75\">\n    <stop stop-color=\"#ffb8a0\"/><stop offset=\".25\" stop-color=\"#ff675e\"/><stop offset=\".65\" stop-color=\"#ed2c3b\"/><stop offset=\"1\" stop-color=\"#ab0d29\"/>\n  </radialGradient>\n  <symbol id=\"star\" viewBox=\"0 0 100 100\">\n    <path d=\"M42 11Q50 -2 58 11L69 30L89 34Q103 36 94 48L79 65L81 86Q82 100 69 94L50 85L30 94Q17 100 19 86L21 65L6 48Q-3 36 11 34L31 30Z\" fill=\"url(#gold)\" stroke=\"#ffdf7c\" stroke-width=\"2.8\"/>\n    <path d=\"M15 40L33 36Q37 35 39 31L48 15\" stroke=\"#fff9c8\" fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"heart\" viewBox=\"0 0 100 100\">\n    <path d=\"M50 92C43 92 4 61 4 34C4 6 35 1 50 22C65 1 96 6 96 34C96 61 57 92 50 92\" fill=\"url(#berry)\" stroke=\"#ffdba1\" stroke-width=\"3\"/>\n    <path d=\"M15 35Q16 21 29 20\" stroke=\"#ffe9d8\" fill=\"none\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"mail\" viewBox=\"0 0 32 32\">\n    <rect x=\"2\" y=\"6\" width=\"28\" height=\"21\" fill=\"#fffcdf\" stroke=\"#ae4527\" stroke-width=\"2.3\" rx=\"4\"/>\n    <path d=\"M3 9L16 19L29 9\" fill=\"none\" stroke=\"#ae4527\" stroke-width=\"2.3\"/>\n    <use href=\"#heart\" x=\"9\" y=\"11\" width=\"14\" height=\"14\"/>\n  </symbol>\n  <symbol id=\"gift\" viewBox=\"0 0 32 32\">\n    <g fill=\"none\" stroke=\"#fff4cb\" stroke-width=\"3\"><path d=\"M16 12C-6 11 12 -8 16 12C20 -8 38 11 16 12Z\"/></g>\n    <rect x=\"4\" y=\"13\" width=\"24\" height=\"17\" rx=\"3\" fill=\"#fff8dc\"/><rect x=\"1\" y=\"10\" width=\"30\" height=\"7\" rx=\"2\" fill=\"#ffdf9b\"/>\n    <path d=\"M16 10V30\" stroke=\"#bc1a28\" stroke-width=\"5\"/>\n  </symbol>\n</defs>\n</svg>\n<div class=\"world\" aria-hidden=\"true\"></div>\n<canvas id=\"snow\" aria-hidden=\"true\"></canvas>\n<div id=\"garland\" aria-hidden=\"true\"></div>\n<button id=\"music\" aria-label=\"开启音乐\" aria-pressed=\"false\">\n<svg viewBox=\"0 0 32 32\" fill=\"currentColor\"><path d=\"M12 7L27 4V22L24 23V11L15 13V25L12 26Z\"/><ellipse cx=\"9.7\" cy=\"25\" rx=\"5.3\" ry=\"4\" transform=\"rotate(-20 10 25)\"/><ellipse cx=\"21.8\" cy=\"22\" rx=\"5.3\" ry=\"4\" transform=\"rotate(-20 22 22)\"/><path id=\"slash\" d=\"M5 4L28 28\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"3.5\"/></svg>\n</button>\n<button id=\"shareHome\" aria-label=\"分享链接\"><svg viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"><path d=\"M8 10l8-5M8 14l8 5\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/></svg></button><main><section id=\"home\" class=\"scene\">\n  <header class=\"intro\">\n    <h1>圣诞礼物邮局</h1>\n    <p class=\"sub\">叮叮当，给在乎的人寄份惊喜</p>\n  </header>\n  <button id=\"parcel\" aria-label=\"点开圣诞礼盒\">\n    <span class=\"shade\"></span><span class=\"magic\"></span>\n    <span class=\"group\">\n      <span class=\"base art\"></span><span class=\"lid art\"></span>\n      <span class=\"glint\"></span><span class=\"glint\"></span><span class=\"glint\"></span><span class=\"glint\"></span>\n    </span>\n  </button>\n  <button class=\"action\" id=\"unpack\"><svg><use href=\"#gift\"/></svg><span>定制圣诞礼物</span></button>\n  <button id=\"try\" class=\"ghost\">先拆一份看看</button>\n</section>\n<section class=\"scene\" id=\"present\" hidden>\n  <header class=\"intro\"><h2 tabindex=\"-1\"></h2><p class=\"sub\"></p></header>\n  <div class=\"prize\"><div class=\"rays\"></div><img id=\"surprise\" alt=\"\"></div>\n  <button class=\"action\" id=\"read\"><svg><use href=\"#mail\"/></svg>打开祝福信</button>\n</section>\n<section class=\"scene scroll\" id=\"letter\" hidden>\n  <article class=\"paper\"><div class=\"sheet\">\n    <div class=\"heading\"><h2 tabindex=\"-1\"></h2><button id=\"speak\" hidden>听原声</button></div>\n    <p id=\"letterVoice\" hidden></p><p id=\"dedication\" hidden></p><div id=\"words\"><p></p></div>\n    <div class=\"sign\"><svg id=\"postmark\" viewBox=\"0 0 110 64\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><circle cx=\"32\" cy=\"32\" r=\"30\" stroke-dasharray=\"3 2\"/><circle cx=\"32\" cy=\"32\" r=\"26\"/><path d=\"M25 23L32 13L39 23H36L43 33H39L47 43H17L25 33H21L28 23ZM32 44V50M27 50H37M52 24C70 13 87 36 109 23M52 32C70 21 87 44 109 31M52 40C70 29 87 52 109 39\"/></g></svg><span id=\"signature\"></span></div>\n    <button id=\"secret\"><svg><use href=\"#star\"/></svg>点亮许愿星</button>\n  </div></article>\n</section>\n<section id=\"wish\" class=\"scene\" hidden>\n  <h2 tabindex=\"-1\">藏在星星里的爱</h2><p id=\"guide\" class=\"sub\" aria-live=\"polite\"></p><div id=\"stars\" class=\"four\"></div>\n</section>\n<section id=\"ticket\" class=\"scene scroll\" hidden>\n  <div class=\"coupon\"><div class=\"seal\"><svg aria-hidden=\"true\"><use href=\"#heart\"/></svg></div>\n    <p class=\"owner\"></p><h2 tabindex=\"-1\">圣诞抱抱券</h2><div class=\"dashes\"></div>\n    <p>拿着这张券，找送你礼物的人<br>换一个大大的拥抱吧！</p><strong>随时有效 · 次数不限</strong>\n  </div>\n  <button class=\"action\" id=\"draw\"><svg><use href=\"#gift\"/></svg>抽现金红包</button>\n</section>\n<section id=\"packets\" class=\"scene\" hidden>\n  <h2 tabindex=\"-1\">挑个现金红包吧！</h2>\n  <p id=\"roundHint\" class=\"sub\">点一下，看看里面藏着什么</p>\n  <div class=\"choices\">\n    <button class=\"packet\" aria-label=\"拆开星星红包\">\n      <span>开</span>\n      <svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><use href=\"#star\"/></svg>\n    </button>\n    <button class=\"packet\" aria-label=\"拆开圣诞树红包\">\n      <span>开</span>\n      <svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path fill=\"url(#gold)\" d=\"M50 2L79 42H67L88 65H73L95 87H57V98H43V87H5L27 65H12L33 42H21Z\"/></svg>\n    </button>\n    <button class=\"packet\" aria-label=\"拆开雪花红包\">\n      <span>开</span>\n      <svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"url(#gold)\" stroke-linecap=\"round\" stroke-width=\"7\"><path id=\"flake\" d=\"M50 5V95 M36 14L50 26L64 14 M36 86L50 74L64 86\"/><use href=\"#flake\" transform=\"rotate(60 50 50)\"/><use href=\"#flake\" transform=\"rotate(120 50 50)\"/></g></svg>\n    </button>\n  </div>\n  <p class=\"gameTip\">游戏模拟金额 · 不可提现</p>\n</section>\n<section id=\"reward\" class=\"scene\" hidden>\n  <h2 tabindex=\"-1\" aria-describedby=\"amount\">圣诞快乐！</h2>\n  <div class=\"opened\">\n    <div class=\"money\">\n      <p>恭喜你抽到</p>\n      <strong id=\"amount\"></strong>\n    </div>\n    <div class=\"pocket\"><svg aria-hidden=\"true\"><use href=\"#heart\"/></svg><p>愿你每天都有小惊喜</p></div>\n  </div>\n  <button id=\"nextDraw\" class=\"action\" hidden><svg aria-hidden=\"true\"><use href=\"#gift\"/></svg><span>再抽一个</span></button>\n  <div class=\"nav\"><button id=\"again\">再拆一次</button><button id=\"reread\">我也要做</button></div>\n</section>\n\n\n<section class=\"scene scroll\" id=\"share\" hidden>\n <div class=\"paper\"><div class=\"sheet\">\n   <div class=\"heading\"><h2 tabindex=\"-1\">礼物打包好啦！</h2><button id=\"editAgain\" class=\"quiet\">再改改</button></div>\n   <div class=\"postcard\"><canvas id=\"poster\" width=\"900\" height=\"1200\" hidden></canvas><img alt=\"圣诞礼物卡，长按可保存\" id=\"posterImage\" hidden><p id=\"posterStatus\">正在制作礼物卡…</p></div>\n   <p id=\"saveTip\">长按保存礼物卡，扫码就能拆礼物</p>\n   <input id=\"url\" aria-label=\"专属礼物链接\" readonly hidden>\n   <div class=\"actions\"><button class=\"line\" id=\"playMine\">试玩</button><button id=\"copy\" class=\"action\">复制礼物链接</button></div>\n   <div class=\"shareLinks\"><button id=\"save\">保存礼物卡</button><button id=\"native\" hidden>系统分享</button></div>\n </div></div>\n</section>\n</main><canvas id=\"fx\" aria-hidden=\"true\"></canvas><div id=\"toast\" role=\"status\"></div>");
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));

;
'use strict';
const $=id=>document.getElementById(id),one=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let scene='home',busy=false,speaking=false,source='start',current,selected=0,noticeTimer,epoch=0;
const gifts=[['初雪水晶球','一起等一场漂亮的雪','水晶球'],['星际积木飞船','倒数三声，一起飞向星星！','飞船'],['冬日公主娃娃','带上新朋友，去参加圣诞舞会吧','娃娃'],['星光小礼服','穿上它，转个漂亮的圈吧','礼服']];
const writings=[
 ['给孩子','这一年，你又学会了好多新本领。最想夸夸你的，是遇到难题还愿意再试一次。\n不管开心还是委屈，我都愿意听。圣诞快乐，宝贝！'],
 ['给朋友','谢谢你，连我说到一半就笑场的故事，你都会耐心听完。\n新的一年，继续一起吃好吃的，去看没看过的风景吧！'],
 ['给家人','每次听到你说“回来吃饭”，我就觉得，天再冷也没关系。\n这个圣诞节，换我给你做一顿热腾腾的饭。'],
 ['给恋人','今年最喜欢的时刻，是和你散步回家的那十分钟。\n想把这条路走得再慢一点，也想和你一起过好多好多次圣诞。'],
 ['自定义','这份礼物，只想送给独一无二的你。愿你有勇气尝试新事物，也有时间慢慢来。\n新的一年，愿你做喜欢的事，见想见的人。圣诞快乐！']
];
const sample=['小星星','圣诞老人','有一颗星星告诉我，你今年做了好多勇敢的事。\n\n我把四颗星和三个小红包装进了礼物。圣诞快乐！',54,['平安','快乐','勇气','温暖']];
let resume=window.resumeEditor?.();
const categories=[
 ['经典',gifts.map(g=>g[2])],
 ['毛绒',['小熊','垂耳兔','熊猫','小狗','橘猫','企鹅','小鹿','海豹','独角兽','狐狸'],'送你一个软乎乎的拥抱'],
 ['玩具',['赛车','挖掘机','小火车','机器人','城堡','飞机','木马','套圈塔','望远镜','魔方'],'一起去探索没见过的世界'],
 ['甜点',['草莓蛋糕','姜饼屋','马卡龙','甜甜圈','热可可','冰淇淋','巧克力','纸杯蛋糕','布丁','棒棒糖'],'愿你的每一天都有一点甜'],
 ['暖冬',['围巾','手套','绒帽','棉拖鞋','毛毯','保温杯','星星枕','耳罩','小夜灯','暖手宝'],'冬天再冷，也有人惦记你'],
 ['浪漫',['音乐盒','郁金香','拍立得','指南针','项链','耳机','小吉他','手账本','星愿瓶','皇冠'],'把这份小小的心动送给你']
];
const fullNames=[
 '红围巾小熊','软绵绵垂耳兔','抱竹熊猫','奶油小狗','橘子猫','耳罩小企鹅','森林小鹿','雪白小海豹','星光独角兽','小红狐',
 '复古小赛车','迷你挖掘机','蒸汽小火车','太空机器人','童话城堡','双翼小飞机','摇摇木马','彩虹套圈塔','星空望远镜','缤纷魔方',
 '草莓蛋糕','圣诞姜饼屋','彩虹马卡龙','巧克力甜甜圈','棉花糖热可可','双球冰淇淋','巧克力礼盒','圣诞纸杯蛋糕','焦糖布丁','彩虹棒棒糖',
 '针织红围巾','爱心手套','绒球毛线帽','小熊棉拖鞋','格纹毛毯','暖心保温杯','星星抱枕','冬日暖耳罩','兔兔小夜灯','猫咪暖手宝',
 '旋转木马音乐盒','郁金香花束','复古拍立得','探险指南针','爱心项链','头戴式耳机','尤克里里','星月手账本','星光许愿瓶','水晶皇冠'
];
categories.slice(1).forEach(([,labels,line],k)=>labels.forEach((label,n)=>gifts.push([fullNames[k*10+n],line,label])));
// IDs 14–23 stay readable in cards sent before the holiday collection.
const sets=[
 ['圣诞树小猫','把圣诞树上的星星送给你','圣诞小猫'],
 ['巡航机甲蟹','准备好了吗？一起出发！','机甲蟹'],
 ['暗夜圣枪骑士','愿你一直有守护梦想的勇气','暗夜骑士'],
 ['雪橇小兔','坐上雪橇，一起去看雪','雪橇兔'],
 ['金焰雄狮','勇敢向前，自有光芒','金焰雄狮'],
 ['姜饼小熊','给你一个甜甜的拥抱','姜饼熊'],
 ['冰翼机械龙','飞过雪山，去看北极光','冰翼龙'],
 ['抱星小火龙','晚安，祝你做个甜甜的梦','小火龙'],
 ['赤焰疾风跑车','下一站，去你最想去的地方','疾风跑车'],
 ['初雪企鹅音乐盒','送你一首冬天的小曲','企鹅乐盒']
];
gifts.push(...sets);categories[2][1]=sets.map(g=>g[2]);
const firstItem=index=>index===2?54:index?4+(index-1)*10:0;
const asset=file=>/^(item|thumb)/.test(file)?file+'?v=glow40':file;
const pic=(i,mini=false)=>asset(i<4?'classic'+i+(mini?'s':'')+'.webp':'item'+i+'.webp');
const giftPreviews={"0":"data:image/webp;base64,UklGRpACAABXRUJQVlA4IIQCAABQDACdASowADAAPulapE6pJSOiNUqpIB0JZgCpJ0E9QEB9S94/kn+/tD2Wd0cuXTNtFCsSs/wCtaJiMycktj9ntxWaaiSWF9w32qwbvOoJKcPGDHpgkpwTlTZMOCVkzUhjRpZAjGWAfaXsYAD+obOS/3cd4YZQGcYavvVngO1RB7fLAoAEySODCmep58dQhRNVSq9qkInfxKlBpRO0p4VV3q19gm5lc45wF5G6B3dG8FpyCrGEL42tZbj41/wfUamQsp3ossNF1PZ4RXcUvaRuhAjvbuhrYVhDDvNPEgjiky6OGPvASKkxVFtDbyQVrcmKSxWdTq3JIQNX7Im2pjxwC7n4l9O/85GAZgSpQz7fllLNBlLupnOyeHiRiaDKU1dLmYvLkZDbZa0IW0osVWsAe83oRaS/NEoNpVEcNulNvjNht1tWUsRs+KrdWOnvDDx/+SkoEY7iqc31MVhLDq5zCnTSUzCoYg7rUt4aPQxS+wGZprz8zT1nr1R1/pnwtjSJ+k7uoVA27Ljwmt2Ny0DmTKPW9mQLlgIGKN4ugDbVrx3obiBHKEteehp83LwOwAeznYZftfE50ug/AyLa4uTxUgQTdCTOtlej6idjm+yjy3i3DwziI1Zxl7OYLmLXKqAL9KOzV/674wi8VQCQOHfL/49NNuXwHKdZ42b47b+OjRxq1a0aFQU4x0Chsmr5AAyjRR/SlwhzhTY1CX7ZG330m9dX7K20j7Aer4+ADGGoky3OccjA0DkHJmFp9Wdv9Q2i/LP2tP9A7KZbCb0FVV2XOLEdVsl+7cfw7SGmf/03D7AVn/9ukzRYqUgkV5xw7qXIwrsWoZEXa6CApqUiHqFsitYAAA==","1":"data:image/webp;base64,UklGRmwCAABXRUJQVlA4IGACAABwCwCdASowADAAPwFmpk8rJSMiLisxYCAJbAC1IY3YnkwtdrdS1RKfHYToBXk3qjl6LPUVY0cnsKnfsU5jHj6zEE5B+V5YZHOhvVCMmV53UGFfzeaNz2k+fv21tlfN3LWf3BgAAP51xqRexZm/tt71E+Lps/5mhPRJEcB0b/MJv6eHHThajcqHCQvjnIafxKoN1JTaS8HBasIZLykWurhwlM9bUVst8dCYwAjnpkgVZ16fuaIZWQp1qo7Fk0uE3xUJRiPsyhmmBtcb0xqJQQ6tFMOHusoAdXHozxcn78otmxRxq0yfuwJFaxUx95UovHVnqs2dCtOGZFrRn6NhtGMejb4yqb+YND7tXZJARNzVYw3w89+qBRGINl7h8ISIOQxaWQ75JJ2KIHayhxVdLGWp+VylNGKEStgt9hyn2ByElL8zLAUTVxjQi/k08eEtk2M0I0nQ+Q4muxskU4S6dZJKyktgTmggUGnrA5MK1ufNrU69OTUKLmr8H4+WMgdZMa2LE2T10snnQbL7Ji6cj4zu/2sw5mbgg4cvjX5fhQ80ndmTOXyKe6i1Vm5iV7SbVpCPDrnw2M6QPbhmchV8olH4Lk60IEwy4TzfLce1DXybzLKCAn9HhQQqqYOVWdsIXPLn++mfaDiAPohYPLzNcoklWVc8Ky3rMJuA9FFHBkhcXoyIpmqG1JrwC7utIOtaBUUmTv3SF2jLC/ki3d65fBHD9hzvf6Jr9sHS8M7TbUgYYGCiJAQFQxjjLw6XOwYkpHXbioqwaVqKjbppZj87FBVxEs/C33djsOziJvCB5AAAAA==","2":"data:image/webp;base64,UklGRnACAABXRUJQVlA4IGQCAABwDACdASowADAAPtlYoE6oJSMiPHv4AQAbCWQAwRXA2MUZH1n3q+Oj8sbQb3Lc02bQ449kfkOr4mPbitvKmCkJHfhQJDc0MaKslEvMElN80/kFnVXxXr1zzXmLfJqY5W+YlLnAZk/JKpIZxoAA/j+G3SBzllBPiS3LtznAibM0bno103dCS287OAra9ITTXPehiknXEHurV1MPc6tRUNxinrxOr6BS+4eLQupoOzlNadMnghspjbrysRqPY0IB/1pOCP950QRUwgbTSSiKZWr4JCYBZ6Oc7pDxTvLx92UtsyVfDYwf3f2nCr9r1xklL0Ikr5zmZzTovWB8LeI6AugWsyHvzQ1bopaRofeKHa8hDxHXDKaiImt46uNtOkUkqr1V4U4GvZXK8FNP6T5m4DEH/km96x8ol4LLTxPqWu6aF8jRwBzGsMvPEBO3HERGFX5k0xiPgIZhsNkZycYgCSXd0EpTbxvf77KsA9SXc927fwcUl118gTyIb/TKrJ6/XjNuiWoZ0TPj0s2DFT3H5L/YOrq+KwfsatM/QXWjT4EoHGgNIJ7TK3U5FqifEqQq0vx1yjXAQyvEOmP3RCCWsLCGpNJQks2AgNvbhYCuKC0VyIMlcknVrjN0uRstACGqEjsw0du6Per2n++++rZ8WqzqT8RT3eIiEAxjCAXDvMgijK08Z/WGC1kTj2n2ZQuvB0xOfzq4yubV/+51byWtKsZJUs7FDvqv3GZkr5IXoxA1vD0jKRIMEUMFjkSXopkr27BgL+sG1C6WyRauOChzmbKf3D6p53Wv/7tG7qgK3wplBuldEAA=","3":"data:image/webp;base64,UklGRloCAABXRUJQVlA4IE4CAADwDACdASowADAAPtVUoE6oJKMiPH34AQAaiWwAnTPoyPl5fsDvV8kIG/O6lZXU5wCvxvSaFu1yYKcupUadlA8CERoL05aYEm68KjE5BoeIauV+Jx2tWd/2k9o1HQ5J5WTo8wEBHgSfQbGcyJzofglAAP7CU+tjxMYpa/bqnDD89b1ekJwgls9c1hi8xIMHwU7ZTaBQ4iYD7EGwiysn79tDWYapAzaYxNfptoiyG9efJHfloGVc68FDgjCTTMWV/18IZ/K2p1IKouw2QjqkkW47dtCc43oAjNU/nCBug58B0RBOVqpfAauCoMOFWJp691S3cIK/jZRVL5dkbPe+lU1K0n78Dem55BM7GI6NVZj3i8pL6shH7lXCmfvKAD3yBUJMa/PQRr6K5w+BlP5Fo2Ab1GROcd8irSi3WbJDRb7WPG/2jMeCQsCrHVD8lPlc64GVeRfesveTKblwWWLm4wqhXZK0mh12tW4n5UA459ylpOd70lp98dDtf6glrd7DXZFOgUH9kCa2BmgJpvNgMofZ9HD4or21ZJ6cSVLofXwUuT0jRwI6TDoLwfOqjUvSfWGBFwkOeY+82cWgfP9eI8Lw8Cv2ZAT95URBtTSv+f/YrHAZKpXalgLmcH/GXiV5NcylrnHMe4bpxsVoHbVsy2YxM//WGVtQsUGUpbAOTUVP9ut/UrwYx5LKvfrtvHzthPTAMqrh+hjBrROXwXPHJvE8Qhetii5CryeKh6EHvlihsT3n6Dkw2h98CeWbZL4iW6kLkVb8ukyw6HKpmAYAAA==","4":"data:image/webp;base64,UklGRk4CAABXRUJQVlA4IEICAACQDACdASowADAAPvFgqU6ppSQiNVqqqTAeCWwAnTMkvpRE9LNd81duxl2abZpcROH5EgdCfm7wbiDtBgRKTKEpWyZ3TI67XIq6M0LjV+XhsKG99GDM1xTI1IjmF9lwbU3jGM6YysxmtMcm3eJAAP7j43A7oAHGDNCbbltx9+f1Yod8wy6IBCX2lMU4j5103RM7RghKUyqvWf3wFOUggjU//YshJIuEvXBzNl1smW7O4dIiec/j+jOHpXrfHzUvEJ819rWjaAgUsVwPY8nDsoGaFfWGmaAdw526LJ9+DR5l1VtxAgSGKWxnsDVaft1gekU1sQ7zmU5j+reX4XZ4hn66m109SWF2zwsWyayMACjJT61q4n8aMGQ6l1mMqCmooz8IxgFOAO6jEGY03tz952lUGePpTkxRhEDFtRl6sU673VkwqNIzmo3qV6ZrfC9GsTErb45miIgyc88twJ1g3JQfjE0D9VY+438EKheQ2+1RBt4PEkMJSAumwUR++Ivm1WUdq/etUOWXDuLMpllEANyQ7hp61RdX6J/fFmtfGywr5LNRrxoKAr5hyZ74W/RYeMqNuXgNZ/h19VZN1fWAdndR9RvH91ZKKUJ3L+sJKSVMDLrmsfNHMnxNpGECfUImjYM9Nm341RIm+efsL5Stn4sm1x5TD2nqm13xE9GbXyQAxHO2LG4wYl2yT2jmXx+54Gij003ufQro5JrzMLujUzEx1fcedMlm6r9uGAaz6mIWTqgHcdxDa1V0l/dXISkWATAAAA==","5":"data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAACwCwCdASowADAAPwFop0+rJaMiLjv8yWAgCWgAqPusHuhxcc5dmcvSI/aiC6D3g9djLSXty1GFWdCDEkUlIdsMjI3U0qhg9NywUEh/Gno2pdtw0oHuFP1KARC0I1Newylfj5FQQ4AA/s9N4lLa3lD9MSEJYTNYJkTDFVbX5KQuP/3ZLBj53I9R5rK46VcL5H7C+M4TNC3zPw7ww/VUydb0so47a8Nik/yHLKllI5XyNunZsyPK9cMNagdYN1qEhM0H1y/nOSj+RvRFlVGj1ZDs33EvqdqtPxaYQjl5nzlX26i5WBtng4QpI2Wezs69Yz+b4M5nAmhwmO2mAsLQ8Qy+QMPfkFN2zOuM/fpUlwgzxpmORtt1rBjm1uekF4oHqX86pwP/JRhuUWUTfi4HHjQ6fMYjur/NDR9LJJmsfjoMjQ2poBn5PlfX7YziHtccwL1luk0LV4YSZWHX2z9YwTKlak0e8WfZ2IkE0j3vtqy0rqqy1nbAIoCBKJag3DF9oWIS6mnT3A2+barROyvkm++leWgCeuJzbAdnMiehH1idzCCnJ6mettW47JacXi0F5yiTtBN0cLNZUu7Wwe3qa7XblhM9JRaoRXk8HJbWPHbdmcH3r4FVxz0DJHfpGefCigOrXEiTo38A468D7Gbl3lLV0O5+XlV7UB+m3W67Q/8R9JAEyntOusFDXdZWRNTlusxaAAAA","6":"data:image/webp;base64,UklGRogCAABXRUJQVlA4IHwCAACwDACdASowADAAPulYpU6pJKOiNV1dUSAdCWwAsR+zRLBIfGnwZriGlJw8u3TnNDi2+yHaWVByweusrz5qV3/bAF6Yrwtmtp2HzjH4zWNpIxSddb70IrRV7PxEVAHFsltbzGjXcOpwQyLi8GbbwAD+28rzSAyaRHOWFSpL5gKEtDByZ7zyPSJr+UGogB+HFpPv7CuOBVJj5ev2IgXCM3TT9O+mjQ6pQcvavrsQ3FMmYOEDlZ9yzTiTFunlJYN7GmDg0d72+GqxUqeeq4A1oIRziJjaiBQb/WUQpJyqvemWd9kyvQA3Cr8gC0G/tYAabMJ5LC3dV8qKDXnpUDsX8K4M2RAnbmIuU5uSjfvHbctfO1Wdli77XzP262D3ivaclD+qPL2mzaFEHSJnVEjN2MMlBZ1Z0kfMxM/rOI+1YsuXASFHzXQm3n1IGOKOCCNY6e1lyg7DG3AMmnoKWKFe6Ob109tgYD98X4/2clb8MFiyz32wLkm2DnS/yb+i5B9BtH+PkhuO2ZCMeJ5H8ZMAdkqMAEjuYJB3znuv16/1LeDyJMy+bEGtoQejGkmQwxBJc5vSR3kgRnfjI/K82ZF1XmuOu3LPmvjKdJjFtvjTGBhAhW0rKdOycZil9UHavoQjl+dKbOdS14fgY4rZaoMZ2wkxRIjox4ZF+BiqgW0pu3zavQKBQ5YmwPESLlDf3HcF4sTcSsOe+M36xksGc+d5rmvhUEaVwMNg1XDRfRa2MvNjWhN5w+gzdqf8lJsCHGmiXKWOKy/6mNTMPtmASuTg1TAHfd1tn/R7HHWJpaCXPBEv9UkuyNDFdtrhlL8UfA1SYiCWhNSesnFTqLmQAAA=","7":"data:image/webp;base64,UklGRkYCAABXRUJQVlA4IDoCAADQCwCdASowADAAPv1urU6rJqSiLjgMyWAfiWQAxQty/Szdti1aD8qWVViI8Cx3uohcboryKe4qEcYfKWCbD6HXYin2PEbvK7HHtbb4dWt8m+ZtSequeN6XhKBqJINJLmF1Kcm3OwZkAP7bxK4xT2iaeUTnm94DX7/yPD4H09F1b9nxlLCBOG7ZOHrKK5pzykRq4lAkoS15javtCBXz67ENFtxnSt144r2Xjn02fFHpm6z2+dh4aLh3BtYsrUW9VvjqG38W/zEy1W294cEJlYR0PMkxyJqu2eCknp1gdKwKBl0O1xr9Hg/i0K5PJM6Gz8CNbK0fb0PwrzyWaB2ZLBsHTZfmL+1ec4LHiYKHSBMwFHEXhhO2V79e1CTME4ENF7V++gIE6IMq69NjpUv2Sk1DRzQ61pvPL8pa0OJCh3WFF6GBkVp7nhM7X8XDSR3kSgnT0G9/1J4zqcthV9OV0ES0g8Xztvxeoz8vwdoDiQrEBcr3OCd0jzjnpqOaeVJmLdxkhlYPl4LFBb7RtmishZTbPBH+MjOgvR5JtYqb2fhYgHx50xIZ6BNGehnyj33LrUnacHXaERvu4+ZeWmMJQASwEvhhXQR+9Www64rlPbkG8a8ARK3zUps1WBOmjAcGgObi+ZdZxIDjyL/Yo6RcG8ZfYdnaKvPfZuVLvmuUpgQedDaYIEqGkFk8IZCANYETYqrhFM4Dh2ZWm7I9jFXmeN2bvNK4uwk7H3DXHEQZtsbW6Wn3lRVRQgl3AAA=","8":"data:image/webp;base64,UklGRlYCAABXRUJQVlA4IEoCAAAwDACdASowADAAPvFmpU6ppiOiNV1YATAeCWwAnTMl+Y/X1GvdV9k8D62SsTvdl6cJ9QO0+K0UGfMIOYzRFvphOPf+dQNGUcNo8jn+Qdyhnrk5pDUv2XI1Xvpu0RrHC439KUWcyXK+zJyAAP7byWkp1Q3TL2Do6+pUUm+DMaGTGEyB80zuY89J3f1ZmtgDblhXcAeIZjatbCSxL1TRKNuAh8ucZTSBpOWEC0eRKgslOzqRwcuHc+/OI8fGzlPXVMswm7mjL8q+KeKlxc/x+GS7QDbez+4k5RC07KkFDz2NQX8AqeNTbGahEJhGSnnwPnsKO6NEubUodEXGWZMAGWwZpuFNrfTtAe0hdIOFW2p2IiFhaJ9bFxYujQmKSBhwd1bzDmv7zSLbboUFnvsLkpZ8hhwKs3gS5ZbkXjkXBNWQVohVo2g5GORI5w7bF7UN6dEUqsLRq36D50cKW5STi778DbnpmEgPPWnTfEyx2zQHqbabwxH1SDjwIdQEToc0frj5S3vQ6zf6BgaTYzhlRM3CBFjaRP8ZgPEe86FISKyEibpX//KFTzNIaYiWvwB5oSv/s/YZ62yPpp+2gPPFxlfTaR9Z34o2b3Erk4HIMVFF+iMkvZeFyCUVq27FbN/63cHZG16hQiyM0z3F0gBz6+YjuXtzojVQGNU0hL7taFuzlNCrBZ5A8a/SxEeZb51qyMzJ6d+MgAtNTyCRIyDn3OJUsyIVm+G6QbXV4xjvM+Q9aZoDOgN3bH8q/oAAZldMATLdxmycp6wzm4AA","9":"data:image/webp;base64,UklGRmACAABXRUJQVlA4IFQCAADQDACdASowADAAPvFopU6ppqOiMdzN+TAeCWwAtRscenkYDnKzNmjngZn7aHX9sdTMKexzzbAb49wscQgydpVTR1HC+065Qquqj8UHqObmHE8gSuyLDsFPcFn99MXICfKF1BauDlQ7jQmUfnLKpkAA/ryHSL6aLzJNgLxtJH2RsGO/NXMHc4TAv/17TDCSeM2SI3eq/sIQoTFTVhSrLbdtvkiVg4ONZZvJoJV+a7whlNwVRiWqYgoutesoWfktyvafZvRhIrBOd4tGiQayshZLZaN0hRtgzc9Yg6XD0dFB3hM+NPvUaI/swH/cSVaUVqPGr+M6uHdkQ1PEHyzsPm+RAsIbb9454KN/wVOvJQqnRm/LOvns7hvnOLHeqVMo5aYQAKDbpDbDjStfWFCG0zOOXks+KgoAdbzROT12aDKIVpwijMhRx3xIDav+sYwP+Pv6LPAcayb58caZuGY3CR+EvrtFTWaPMoOKIV5XlJn9xRHtpp8CjSRvKmZ+DJOW1vIPAZ/l1jZVSFdJbbGlO0vl0tmdEAw900dsBscs/RBeTpxlQDoa9P0OZ9/+aeD+QH1WHAepVy1Y2izsDUzA/pyKO1nBIXEGZXN26K6P/NwYVNB5Eb/UstmkF8sGWKu5rIqqBZ7UxKz5ukKPDYHiXUuOm8NiZ2QeSNO+8ZPD9mlYaAM9a9aWmPYaqvR0DUpy9WOPqMg8fD+BbS2SASHvq6UQ9eeuRL4OTd5fB9X82zc/U9HKHE/XprjJAdOIII4e7ijElqmtYvt4vU6jngjxjns9AgAAAA==","10":"data:image/webp;base64,UklGRoACAABXRUJQVlA4IHQCAAAwDQCdASowADAAPuFioU6opiMiON24ARAcCWwAuzO0iKip1AXdViL5tQoCo54C5fWTd+Zn7xt5FBzpAe8C4TkvSIJQBBbOVRPlvnEYp/SwFRsp0wfWt9IWSfty0WMLesHqKcpaegEIdfk28+gwWQo/sgAA/r6AJ3WQ6GztlN3kDGdxPwxC5JZlxFGRqy9hYaCKvf8fDK3O2av6s0aJswPvZCll9ThJWqz1Z9p3NOvSpXxuRcHl8fBSXhmamhtkCdircZF/sfcO+S4GB+nckoSlh8ytCgDHOAGPhm36loBXvsVtQJmHNHVOHdm4qNJRLapL8mGYpr5pqWj/XeT/vcVQmICu3y4WeSVwriUdI+pVd8o7oe0JXqOvTj0XDrr3d4CYyBkYO0NmyRKb55kocuFfJJf9cXVoqIgKFhz1Pbh70KMNadlTXr33+e0FgJlsINsUw/dt3OZ+sPB+9c5U5MrbUIYxUq8FzDx+PcVScrc8RG8w7aHbJqndHEB1TQdOHYfHmGv2XagSYmxr5qo2S09U/JGAEd7FQ0Bm/LertNleuNYAtZkUlJ9C91L5Tj4nAaSc2/vKgicIfqNksaFzhUjNL951iMqMiNgTkRO8fuK8+UNu1k8ffLQE1B/kL6jmGEOCVRbxHh6sv3LlfsAjeFxVWv9PqcAwXyT5xagm1KupMFBLj4PwSmoA3QLGP/1/52qHVtbNDIh0ZKiDSLD6o7rgpXEJWiAmgfxR7UqdLyHBtvx6TyFrtadAN7nQaOkr1ZGhlNzRyrQk482jdGhPtGZGSwBFL/4CPsfWnV74wFgIuoA7Ox4JZJWg8HFRnen75BOPdwAA","11":"data:image/webp;base64,UklGRjYCAABXRUJQVlA4ICoCAACQDACdASowADAAPv1kqE6rJSOiNVgIAWAfiWwApLQlPqp/3Ga7wvwHg/WgNkj00JfwdIMOdEx+ngSFhi+n/VMqrRZoxRa1N4WWDoAAPnhYR6AesI5Y3l21QcXaJ+R5QAtcOfWwrnJCvlD+An7AAP6mnAYgXg5UpFPe8tyFB2ZoEqv7IWQV+B/n3j6P8+rMQJA+tGTLaCVor3f8Eq3BQO1Dg4OxPzZQpcBDWvLBgLGdEpmMSxjaINIeNmcWLirpALnG33JfpmlAA5GV61gy+C5nyq6wqDhy9aKjvV3q+GM6Kj2kFo5kC+cHm75xanzEA7Nha2YR4jHi1Cx4Nk9JvMksY+5psQxsy1t5DLMRW/6GzaMVkXz62vF/FzO4+NNBnEbuMQFcU9t8eDSpAjmr9pxOITvAXSNipJCHxEwWkWHIRG1TR/3f95WXmms5LBgjN6b6TBtVOOiFuphFa83XNYsM3LzHGt/5d4lFf5MdgtsTQ0FsVANQkYhmm6jdijoqRwwpbZz6KNACMpXpwWZDs3WRTMKS1JYSjgZarSv8yJorKLpXCqIAr1kwqKBboCbg0yuqOCvQ+EeHibWmea/nS8z9AOhl64EKUj1J0wwWiKDp+DOPyDLiCFE37TbUo6ryJeTm7cwNRZc7ux8FCMbRvPq8C39cKXMHJizLEfxjEFbicmQszxWbW+6BOdGxN6dRMydgrwjc/jCHtkazPRmmid9gr9HXtY10fAAAAA==","12":"data:image/webp;base64,UklGRloCAABXRUJQVlA4IE4CAABQDACdASowADAAPulapk6pJSOiONksASAdCWwAnTN1gHBAfS/9u8C85piHGp+FTbe1GK3Aca6r08bE+eC8bHZlBOq/8a+g2ojRd1TWlSncp/QSF3RJyrkQvtreJrjPT5kFYHBYixNlgGXygAD+vmrCBmkI8YOpNJ4+lxzKiStz98TZKckruytqX0qn8nULZN8iGihVOYX0xCLMsetGU/DfZZJuWfIYCn1a4VBcAeqkbCVYjqcLxRzmyG83jpPeNBGbLn868lDWOpztJEjTXYKTr2SrsF5ZA9H4r/aG2c1R1CZQkYuWYjQ5HqQ3AbJx2Ah59JVr1IYIvnSHMZ+0ktPWO/qPNS54bngvtCaOTv29zJK1qkZD69/LevscpV0f5ABUMrVpsILsDj/Vb4Vokc56sMaXuZsbgaV0auMBQN0bGjdwFw7CXGopKBNZ12FmQkcjJv7YZrZqgkj9jAsnYWdRk8TmG7EUVy4nThg5DRu4rGAZEg91lTw6a6gENVFeBxOihf2ch6QbQ+t4Xazs01BNehHOoFVJ7TWyIo/1ezydUqzlK+TQrh2BzRaJNAwdcZrbPIGqtL0LrkrR0EPNKdqXD1MNmVJWDeYctr68S5xeTroqy03VN/15F3IhhWEFkBShYNVeDU+z9kpJ1IABjUw1HPSOugQ1ZAbpkQg4grQbVhSyUUqB4u6mGCIQdXvg0U37genvR16WA70s08ZK+b46LAL8cjKWsuBMcFI08B240GmzIf443lLQK41TyoyW1T5/jl8UnnbYyvdc1FMQAA==","13":"data:image/webp;base64,UklGRl4CAABXRUJQVlA4IFICAADwDQCdASowADAAPu1epk6ppSOiNVqtUTAdiWwAnTLCQeyO7R2afdPPwOMF3MYneeULVmLyjn7JO9cudxe2Ysp2eilihMcplC4pAb681nfuNaTbnREQVfvaqlbxHSEhRYEqkr4ezwlXMt8Qm1pQJZFnqUKhzFKrmQAA/s20y2pCYXSrnh0BV+6gBGv0TrVUq/Rfu7N3sdB4XANY0VN1eQPQfNtxumoxyX+0/3EHilBvJUj9pHWFaOWgARYgt+1QamiHJN/t5m9RoW8Dm+NpP73THsvZ4AG7h8h2xAXHqsX6kw6UU29235KyWm1a6UJDNUQfivdrKZjjtLG3Ay64yNYVOBPWofOU2zf79KrUQCqDDn06pr4EAkH3qDK0sshsNDaQYO8aR/+7912S+Tui6zRfgr31ghjnfCBLe0xslJ0KTq2ZMXk+eiB8j35ikkb/Ogdah2s9OEOChFZj8u/2Zrmmoh3WRBp9yGs8C7xDhFPyPWGtzH8JskIlHYuWhVq7zCTWtAPsKD7U6yhSMxK3N0vL/DQPkMjOtNEKvYi1AJeZoN2B6lXtzsHAy9d+EzsQMDdZRmDERgmv3defCI69ckRpxxG95PHeVrbizExoqplNh6yd/QzzVyaL6sC9jMVQGlcFE7aq60fE9uC523qrSaDIZZkVkRL2pGtvdcDSNwdX+7xBkfAI2+VysYREkPCOUfo+2GfKZ2njI1sCOZ4nU5NJxNVAlR9wWNJBNWg+6soD7ZW2XjaAHo+8eT8MqvVtu/zlZwdbZmdIVyxOlTul8QAAAAA=","24":"data:image/webp;base64,UklGRoICAABXRUJQVlA4IHYCAACwDACdASowADAAPu1apE6ppKMiNV1aqTAdiWwAnTNMDwvClOvPK2TNZu7U/T2VmZl3j1zLBi8iruWgNqhS7a1UQHC5rGpWb18uKtGYT9fJsgLBa8JlX/Tgj+ud9Aif9VDNy8HemGqgq3grfIEAwAD+5l9CIjadJh1HHuPMyF5gYmVITCvYxr1UKzzK43caBIBuZ/nvmqyMAg26nM+x1n+RzFh4r0qSSMBJ9Qi91KbAGGuG+Mo/Qt1zXclmsGnGYLqGb3t2jMDEICE9ikTPFLbtQPgXBbijsqqi9YsDyv2UrductVEKGCwFRn1/Xm0/aLTHc8OLWV43+aRPDKdR3rORnfAfZjm24gWNybRuVH5cW9ivnWqYu0p5mEhzYCNSTF2yDEbkFz9mT/8rccqhP+UbMAE2DrEXmxE812dXpee83uFUn9pwSlNkjXcHbafzGL3uzA2f7gdpnf7+5cBMtbXo1ZqalHBQAW0pi1/+l2d1k7CbWRK0ZesmMjt57A8Oqrt08q6QL/CGI2/sNcPRP43R7QuwVt+OvnNiwnRSpldDTzEAtNGTJCkTeIRwpsp1JmtpRh0k5DtkUuV6EjCNtmHx/4VRUulUXBRvL/fnB9gt5MfxG0l4XhGqR2NFAS35lqm/j47c7oSpKasA/YI+L/tSWyHzyeq4anY+sZeWPEnpjZIVi+dnUcqN3yBLO/oGatk5LLOJmaOm2K13ra2y8JGqshYvkSOcbnWEsmVb5+xzwkRGZ6O7lp1yZO8w0bxYcgiMxTb/fUvWXF8HwZPgyxvbBKtmM3aqt74jNJOLQkh9/dhK9UQGWBvqjwIMJ5gC6S0rM95EkAA=","25":"data:image/webp;base64,UklGRtACAABXRUJQVlA4IMQCAACQCwCdASowADAAPt1WoE6opKMiOMgBEBuJbACxH6m7jQXFMEot0l+L7+MbQdHLN40/ABwMQDKwyZYPB9LqQeyFBNzFfYoICgGgJC4jcm8kesIMEGSr+n+aW+CRwmFxno16ZaNYAAD+5mAfTKwQM73qZeMKLGyl/dFWYk0ChD2l0LouB4s0+C++/xWh1ymJQ+o8Ogx0ES4y69MtzQFCjYynLXToBvLNKF9BF1s2pLw3yxN7pbQSmYWbmp6V3+FSqps5diH+XLDVH1v5barX7Xt1stv4YgBFEW7s/FWgjx2k6z2C5XR+hpxdz3aLWehoumINprVxlugoPsAa2w5ODZcq6lDis4V/BrZFONVp+ID585L4HpGGvkn9GYJuOzqjrHzOZpS25GMrfl0R5R61i4fQ2hodJjj17uRbXUChdhY9/+yxt5cr6N7hHIYDQOjNa6+cxASvZLlPklDfrb2V4sk3mP0VMySDSMSc+7a77nxdIhyuQ2Eo00BAmhD9xavVKDg1REH4LWfZNOAe8LhZaYS8JTbjyzEq9aCZe9447FgwsSoJL5RCS9hkaLsb/WXclSvKbMt5reBZ050wOm8kCbKGXKWOrby3k6TQ0n2wsWfYlEIS2NH3rHO1z8dx/TOkoS+3TWGmtHUeOrwSQwFn+T81yVHffrnZ6OiDTz4AsT+IXAMy1QpKQRPdQH/Y9KI6PE2e5OYpYWQJqPwnVmXpsNzkKvHxsN9toRmlKA94+LRsMs0McXZzYZYSLyR/QQa8E8raAbu6LKHNb94/K2Hr8TNCrRqNhyzCnOeZhQuG2unCPlzETzOYf3nN9iyjpUqEvR+G5geVh+KI1mGkEb35Lawbh4QjNYpC5OhCjNwF9sz7Fv1b6ppL/YI/njI7XWRKrckjcqrQkpaRJCVc4YHuMPMoRala+vTGgbaWiBRMHQf8QJqiAAA=","26":"data:image/webp;base64,UklGRlICAABXRUJQVlA4IEYCAACwCwCdASowADAAPvFioU6ppaKiMc35MB4JbACsMtSTz6Dklc8vB+tbayXJy3tMw02Ju3zB6N7AQdWXCco7LJwT6kzTtqOy11YN+kGFzFso83N97u7ChTFfBmpcGbvDytZ1/etYKsAA/t1uuxATOZibQJo9yEB/uMcNBtkXf6Q9mw2r5cu2zy9HVJEoCPm/JuUyTl9gUUy13nYyQZ28X/GCNrU0SsDF3EJ5Ph3JbfFGMOMVzwfaLFr7jOJ9V8TZmZdHr1Ck8x8okcVsXPKcfGh1axm1c+rQdhu8sgGdRXPfsySLno6CU5kotyYY7rLMh/7faSHvNCRLeVL7HLQyInfb4K8Gz+1gq6sMsDLkK+uOacO7/MEx/59ujAwi7aARN2lkzqWJoLyRzMYLuswxmr9mJOe0KKiFl7TkRddetNoX/u6/CurhCLkPf6D0jPv8XIirsWCtI8IVFRGv3D3KxZXnwxF8Uq5MmAMo4vpoP9Zx28/Ok6G3eJYFnKGZ5ZwqewOG258p2YctSZFdl9Dgf+gdhVrUQ1kBEfolbRmxdwnw2p/X4O25E+y0gCnfwO+9x24/JCTFqN+P1SjG+Ymi5W/iK0gNPDKKuluSmH6unl+5dduOL78Rbf3LOucBrXi4uS2r1kym/k0pHCQ+xcepx//v3LaLKLwyOrDzfqCswy8ctu70xifTRrZ7tqBD0oapKUNv6vJLiQEaDSBMrhAY1cFf4l1YFSj4pDc/Dt1qF03wORjYNeTHBYsvCUsN4fU6caUTEnNsgAA=","27":"data:image/webp;base64,UklGRlwCAABXRUJQVlA4IFACAADQCgCdASowADAAPulmpE6pJiOiNV1aqSAdCWQAqo/3/Z9pr4qYu3N11XC7UAHHu+6GTo9CbJKZ2n96dfwQugn9b+6PvTQarhh0yWdRV1HHXm1KRHfMVE83vS9cPRuZAAD+5mAs3+BZwlexmbPCVrViZa7i5cqwhmu9JLvdOuEdJUekjpWG/QPqLKp20iBCojhjnXWT4IuAiVE59rQym/Aq+lL5GW91BVUrAvG80Znd2VOBquT0v4JQfNxgwGp5ltxHLe5Q9mrFl1NgeaN1DyN6qLlGsYcabGnoAYLwLHGRF+giR07akbetYMVAoiyvqJiyLbORofTbty7vE3gwTudmVPUJAriEfdV5Xy6L+whQJrQaBvDWloy49GTIofgaJ1eoYKjof7Y7ahVxsfSryJ4LAMTny1I9n8ajn/SckWqbXUWYXNQ9g8TptUyZhwmUPPqaOEdrILpZpOhJ72wBD/wU5wMTyVW2fGZoRff3Ovi175Mq7zR+Uk7b3+J7V/mD0nRtY8kcZ775BTBMzzHyYLMqW4CbdONmVdySUekrpByxwzAGw6FmPtyiuh1Z5hdzcJ81j/Ws7hCDV7dyotEF1RSwCO/bpnPkIO3ktW8c1L397DslpreZtBwYE4EhlMC2Dopdb1udg/+aFG+3HK+i0jk+bmM1eU/oJ+qQlkZGXhN3suVBAZfuoMokINEU8ZGEGVyeS3m8zANfQ28Zd1QsnYNGGO/pF0p2thC6qGFPi4sruhrVFCvIv1Ai6jskgVAiAZaDc1GvfF+AvfAeUWzigAAA","28":"data:image/webp;base64,UklGRnoCAABXRUJQVlA4IG4CAAAQDACdASowADAAPvFipk6ppaOiMcwBMB4JbAC9i94EbEt9S/3LwHrCmoNxKER3qjt+rnK6mvH+Gy0dy7xwpninAwXsrIXWfXbDLdUesqBRhWJwVjoVT5mrZ8unCzGKoc+lvnUaRGjvD4AA/t1tiBjlQILpN88BDZr8NQaC+oDCptlYyRrl/A3woUxh2crnAHM+npAUbChU21iOO7qFx84FhyE5PiM098QW/ye9pGilh0X7SWcuI2r5XDpDDrm8uMt8Ns+d1eGokgE1apbdUcuyKDm7MEHZaOqhzaXUurtpaDHeMsEDx4QBiSKxHaNTzIGnyw8iBUyu33IVNcsSs7gWDNZHMjjU8kpVe6bIWcpBvAMvalm+OLRSqZp5IhrX6YX4OaMsKpkqgRQHTkeoUopM0LeMyL1Lx72dR7vDLncJxvnFl/7Vwey0cjIZIlEiWwMsSPe9fGaieeZd0Z/vADDLnicG8rLW3kcLo7KRc/gl5LcFc2HvVD2zXA84K/4P4F5CKKFC7xwRjcH3t1oCLiVQctS5okWsxTTFtSSBp11ZQ1OEBcGAZjA4M/CxY1cGYuLhFzpEidXDNc2CBimB/UHEH9IQ9p2FjG/0b7jVOIes435J0zG2U8a8Tu+SRyWZQ+xHRg9v25hLzC6k45wyVJ94PPkx935asw3pDpYxrIEH7+EGi5I8/m46dC98N0IypJqssAo8NJ3oAeN5zUhDim00PYBzKOvAV0/cWYGMXt00jAcFesykppzUC5t2kMj5/IQ2tOVM64SzaIiDe0S3++tL1mMYjNAzKY7/1PIPC9Lzn+ULMFcybNFeOzRn+AAA","29":"data:image/webp;base64,UklGRlACAABXRUJQVlA4IEQCAAAQCwCdASowADAAPvlkqE6qpSOiMcgBUB8JbACxH6/MKBrGl2YJtixLs8qlJ6q5NWQ+ApXXL5EN7+H5ICyrXckxHDteNc7Rj3N5Oa67MUudybq9jeyCJ0eqNqLw03zA9ytgAP7l8qMlPuqTuU97QfsC3RQ92MzEmfi/1vW6eteVod1JcPzCuWqqquV9FguPOW/5Ad0zRKHZBvAc+6AxFOMNPjAto//Wz7rtTfGOHyadzob0jqDIMqPEhkTKG5ZqibNVxTFAkduimkbIFXsqL/lp7ynxeZINo+YsjUbpNtUnWVgvpD5ac/ktIwhl2z6CyNsKXv91Q+G0uU+WxgT1sfitUztuv4Fdu9tTGAyWrm21LqIVIQzkJe+c7GjkqCv04YmIe39kJBUnP/GvG++3Mn47aORRC0qwGTSSWXBOXejHlRlDoU9fKVQiibcdmv2P36qqX9B3sqRNk/c6fzxvxCEKQH14I3+xKqLEaqbK3D637mOPhYYHXIv4fQRn411u2rxYfL9IDEDfTl6XeX6hQQTxmRvjEzAgjq8XG/Aov1DTQTikg0NqxHe2qq3/Mi/c4LRy51g8W1Y9/21x4aHfNDh7cgqVIUOXIegL++39B/BTdFaex8XGLf2OGbGqrA2yM9Dgb4RqYd6QV3VqJF/la8TvafG+lthEyu9J59AwxapC6WzFKbMcBtETKv71gWDNKFMJ+shiwGaAhFFCuvKiC9m7xKwdSDzAjrT517045v23U0bPQhpocLOXLY6flOw+fPmf4AAA","30":"data:image/webp;base64,UklGRjgCAABXRUJQVlA4ICwCAADwCgCdASowADAAPuleo06pJSMiONksASAdCWwAnTNCiYgOb7+hpLInsxmrcRmWLPh/LLFY3irraiNC86r+918VPn7jmEjGSYpQk5zGwm9c8qaVGuafDIA53iNVjJkaYgAA/un5a4cUq4uwfqoB01vHHfBzTM/4rIDwpkdKbsFUWxPHc8s2dLrAWEHL0cidhuWD6NnujfSoE6ODYSAnoMXBkmPULrphRxQoIkJWtim9jS3uOxfeXV4RuyACgkUavr+GpVRoW8scPTBZJ4dCALvBQmZzfNT0HHM6k7YW8j16xwKmwlIe3uWxWTuk9UYekGWEI7yVLPP58/LEU/FimyintmwOnHQRMmDiJviUSK6Q46QsZtUJHIJdPpK54QG9QPqkf5TcBxQMtzLrUTdF2DUKrB6rYj19HYJgvc0oeKzUFcwQfbITTMQbfEWUKqiIQrOpZqoYVl36MAIqG7tEskml9HVh+wyzvh7NR6yoJzMU2ahfbkPBq72TNRvS11YQqnNHvvVjhlRfBpld4IPeYmLWaXtybdncSpVqsO3N2+0Q1vTd1u7mBCjHCTjI0uN96m6bpsgf8XBmidg9zn7yOMzZsiEnQyxYSXXQoVbFe6hrI8q722e7tv9+IjCy7iNJFRBOv8zc0pv1admqGoQon0fcL4cLlmDXg7GTghWCylJI8VtOFysgJZoERsPYjYY7klN9OttBUzkLZi+LY0WasngUrls6WtCItksp6gAA","31":"data:image/webp;base64,UklGRnACAABXRUJQVlA4IGQCAAAwCwCdASowADAAPv1uqE6rJyOiMdmaAWAfiWwAnTMAAr+OVGvcxigZPc1OS88Pc4rRO/wNjBr7bZTcJS4rf0ZjAvJooygp9t3n6qEEQLl80CcLAshbg3mVI/KQK8RQL2WQAAD+3N+gzW2gZwm9+/qdeR4/YPT7ZWWu4wbYU7O3n4o1GGKtKVnCVcZkBtj5zeStGO6VNBa2a5uYAjav4GomI9S/XtaDd21yZ//XLKvmzJYJ4iZaIpJz590KzrH/E9ZELKYlmSeKDIrUiTb/Jb8/3+5yIg4OoiaIM3NwREtHTPWNMEN9QQAYg43zkeFEHDGvLgOgsVatw++mYJtCbRxWCTzfjuvxVwcTYtNc8zSF02xk1HbS4tFbsdlBeO+ot5oQcsGSKhdDkdgV/V+Qv2LWANi92GnXGO6KlyH2Vk10D45AnB+dEfVfAsqGtiCMu5mvtdj4D4oA+e2zhHRMZWRQJ9CoOrkqr24QdXX3ql+J0cilv/Q90IxOKl6B5fVIEf3eM6X1WqJ45UY39AzdINvLzZVABsIgPh/xBIZY3GWs4483K/K1KXQSWFcr2QN+DSSpe0m0vntS85oAU1bBNjOAfIGS+oE71P0cp94pFTZptwaseZyVh8uqcJbBcJKOs2C0gbMUcfrv7xPAyrqRiOMC2AdnVno0cJX4yKmBMP26y415+Ffpqx88pwAwVWfoxtLe1AzYDKIJDT5m5KDLdluwPIoXMqITpZ2sMhyAe0Np2LCVg1kZP7m+GJOyrPb6//rfe0B8hRyE9J7bJSHsZ1gb1E6ai8CRsxqh4U6DPVPNp2mgAAA=","32":"data:image/webp;base64,UklGRmACAABXRUJQVlA4IFQCAAAwDACdASowADAAPvVgo06qpSKiNVqqqVAeiWwAsR80RZhbPb7drn2HHK5x+B9fE1h8AVIwoWtqJFS7NW7t7Q5oBxi1HcEdpuLEesyIUu+lBRBkbgHIBzVLxWjd6J+pwCtf/TQGV5r8nrIAAP7lzidZbMaEV+qIiYNHAoJzwTP4Y7ynyeLqM0cP5PoDzcLv7Y+W9EnJhr1BkmZ1V8RvtF8uFBOoC8LLMS+oRRozcqe/z7qFoJAHLHAQyB/w4bBksRjLoaiUUPAEP2JC55dr3RmrfmbO08krYk0+ZBG6bX8HtpsJBfGQNh1ti9e8LUIj9abC0iw+/bY4R95ei27MqNgp5ufr0N4EChWtCnO8c4vgIyqtbIDV+gbc1Aq+tkymhlN5eqP56rl8vIDC30DdrFe9YLYBEdt2+YdsYmRYnJ0F6gdLir4RR1M9Y27cFHVey0xYsmpoZW57VJNxJXtB82eyEMqsKNstHHAgedoPw8R60jMeJG5hncmzHX5M9spgf27yvrqmJoskUCu8wQPZpG26CE6zVh+No6WJTojcPH8r79MrtFny2gzd/VYr3LpdghbvIsepQujUjr0wiRczr6UdnIUYI8Vy3tvydA+hDZel2RB3LZ4Ha+28cz6asp5YEdj95Jy5DqvaQVfxFjCcdX2Mifd9jgFMs0iS9pG6pq/Iy0Bm1Mv7tJwdakBxU8q6V3VgtvOmpDA3y1E6+bMlHRpAeTwk7F0l/8EfqQyfMYYWDa1WZ/Xe6pnTyEKd/iP7TYwEtd5CWO1ifyujlzyi4a0z4oAAAA==","33":"data:image/webp;base64,UklGRoQCAABXRUJQVlA4IHgCAADQCwCdASowADAAPvFkqk6ppaQiMdzMATAeCWwAnTKEfOFrdDduqzARpN1wYi8zZ9XBzTotMBowfwr2ZpnY2qgeuapXA2Fu5A4X/Y9WKWuNPjnngwYTQXG7yb+tFanOAaIOc4HZ1HAAAP7l0NHKn7TVB+qJVMWDrcQuq1v4KJN8wh5zynpNo68C9bo84URNYNsVe34T1HFLTeGUZR6zZc+FpnDWuOT7ezn9XIlz7IoAV1uD7Xp+wSu7vwM3PgaiSnaaJDZUA8Bjut+jU44JlxVQ2N27QX9aGRIRWNawWu+dYHv6BR9xcqPuf0S6F0e1JVWU4NmNQkxB5zvih1Ds5jK3zx9LO3T0q8CXnNT1PkAt3rBh2Yv9BZ+f099zwOYduqAVI1LrK/8FPq/KFkySOE8zFeuJnvrJvrH6c/j6T9d3xbuIEoXPnFIx7pNulQBmavjxsmm9+Yn+gXU7hl8UnYWHlSweO9zac+kWvTT97BB9OQrfonTO//WOvzCqBJZ4TiwiFedCM9cjjmsNu9CiBWMI5sq3ChLIQ5GTBrpynfY0mzWhV6zuvHoIagZPFil9Q1LnU4iLHpZ2DyG5tZOYhhId5WVtR+kQj9uGWiiwilBFGB4CsBWIr0pnnbRVp1FQ2Y/Mp+GgJ0cKQ2Q69hnIcEwsegX2hDGflKOGiBBF5C6+XG/QHpsWzvuge4GDOYZAzI8tW4wl7TGb9F/BKUfjnR2f8ky3HTIo6uuWXG1NL/NIBmZ5v+jtO+SWbCG2wOa+FwC7KEAcxeEw1HFo9WM+LaX29CeQv/qBHCD2zvgB+rQbwfZTzWtiYpaZtGrnzo7WXeSaO/ueT8AAAA==","34":"data:image/webp;base64,UklGRvIBAABXRUJQVlA4IOYBAADwCgCdASowADAAPwFwsFGrJiSiqrVcAWAgCWwAnTNKw7ytM0Mmh2pyywU36RCrreHAMHRUTQnS5vTRJk3Ze9qTJi03XMgiTiTKKgNORGeqj3dZqKRskTC/71NuPYff2QAA/r5uc1OX3zLrxlNVnCh6ovUo+E0rc5WEF5Fbi5G8Ptb7IxMl7qzxm7hi6NGAkb2sMKP9UrXyB9SmE+ps4ojLy28aM7ScAnqekLkAv8Q/I3+YJ2xNv/Ko5sFRbt52PqXgUzjIuOwXkEXy+ve8gMyDnEy5vfnQSORqf+Z1D3oSDRmy9bsoHGKeuhouy1vbo6Med5u4ZCsIPjsOFRJXD768umWF0Zza21O7c2q475hmLLm1MTXrwi3+I+6xqub5sXa/nVPZZgmjnjNcbyCH8TSSrFUrePsRfbaoEHgSCXKvxMUKrEs3B3h94Bq+EQtcpGsNvah4OAOTJU9iwzBnGceZWaU4Gdt6DSJOQvBFZI6ZGzTHl8TPlhUb96Ir0dqj7ZFRl1CZ9sQjiKkzW7p0ZoPgvLeHZwl02abUmBjSHP5lB7qsIoV6cSzrukHpJ/BLTIyqWsIViUjLSwSDuno2Fviv7T7FyxroONidLY+ZYbTO/YLT1O0tTfYZxGcKciY3MgcbFmpAAAA=","35":"data:image/webp;base64,UklGRugBAABXRUJQVlA4INwBAABwCgCdASowADAAPv1yq06rJ6OiKrquqWAfiWYAuzOAR5Dh1MNHwq5ShEd9hHbr4e5AVF6e0+x3liitmT1jLWnQ4iF/Xjn87UmrsXX2ISvQpdG/+PlUiNy3yJ5sAAD+ppKFDCeTEGIKdUrd68b8cGfPaP9HpW7Gc8WSM4dZL/AL9Ut4QYGnLXjty4xNdm8XemJp/CQOrc5YJAI6pWRUzgdPCG7eBzoRjHVGJ46zYyv1MjEbcAVYxbshnuB2XUav8WUW3EVtwTylq3a0djlLwlmp4pffBDlN/TnP3J7geyaLy1xY4/8fYscTSMWR9Vc6mbX44bsbb6BeMsbyzJS3TyAXEs9hvuhgJ9dOF45cN28OEuj1HdOjHAdlgNXX5EGNN/KoFZ0BKTs3YE6uYNNhB/hGh9O8WDcqjg1L870nEmySuWyWMozVYaQEWhiGDi3fG41r2ObEZXWOvUSxiORXo6jsCg9ayGZZ5WF9FYaKXEUU/VVTc9mIoTF+08tDDpT3PlnLo62fjBkl3XBsKyPRGT/2XWxcbI4Z0FH0Y1hbbK4TXcRqSkAG36BIsySgeBggAEmACCuAAOZu7yOhFRt5wvi6XsfRenS2x07U5uXev0pvEIQYrCRyLuNYCJ6AAA==","36":"data:image/webp;base64,UklGRkICAABXRUJQVlA4IDYCAABQCwCdASowADAAPvFcqE6ppKQiMdzN+TAeCWoAuNwAh8hZVIliZoWV9Pdye61gsJfHaaBrdkRkAjioDHAbKmWEFV6Y9OW87oh2u2TB4huo9HHrudBCKL2idKRQ29YqWWGjUgAA/s9qPwPV1JCLbK0WiT4Yz06uR9hyyFzRwquyeRDjZTHBiMPtTtkeuQKljL0RnhVYATHb2eJUWezTV/lLOktAaUhsY+ax20ehRuPt6HpQ/p9P/qWigvgkAaBpXqKg9aJzFHtEHN1AABW7d4l1GyFqX0kr4yjfFruFAfW3LWjA6caYNi0cnK2AO4mdyQaaAch7GT8kX2zm1HT10W1NPUTsqmI3LjjRcWqYrHtSSxlkyUEW8bw03DrbSXSh3iiSHpZiWU7k7Y5nVV+37fq/IVjhDtsFANSBmtxrN4ZzyBP6wZKn8sSLdahG64W0tHAmtrgLuzr0UsUbUfRp+I+kDCaQsXeki0P8Y0C4SoOyiKpUIatukKmGVwYdXQDo1F8lWodfHBOfk/+8JN7V67LnsKz6Ncfg7OATVh/f8PB/JGe+hFa+ZlcjApcD0AcT1zUdxuB6YLEWdXCEmMI+/uv/fVRyEe0p6qk1tMMmrL8WLf5x8cLzzk5vfHDGUX5tQy/qMVa4tsDbzBio3UcH1e1AQUjdkf/uBja1b7oapQYMIMHENjnz49LQKswwaMD4kRhtRYG3p427V+MlQ6E5q6PZH5DwwKLnX/l6wj4f6wL6kAhKBkc0AA==","37":"data:image/webp;base64,UklGRnQCAABXRUJQVlA4IGgCAAAwDACdASowADAAPvlkpE6qpaMiNVgKqVAfCWQAnTMRvY1dFobNMdPZL94E5WOwSg66MKMktFxOr3sLGl7vf4rZKiUkOR2cLTwW+QjWrKN1hjyXuhFlosWuqWZZ9wawrMJQD42lXyGWHNgAAP6lT0ihWKhp24eQbJJqZ7T6zzl30pmMFqyO7P02DY/PI4vxPO3WjL9cbf8PjivInuZG/a+BCVkbLUB0tdbxMZkapnFG95uMdlRSZ8o+KXt9qwqXmyfPI4uNcOuQTEyM4t5ewKcOF5Bzz27g/sz40Upa5QMdQodSl3Xhi6OrAQkuAjgL1G37YHBKM08qM1VQlvOLTP/9s1aWLP+DOa4QpBXN1+PTLnn4b/EAMyjH11PG6WaFq/gJFyyyz/JMyA7zo1VUvry1LuJvL938qEbFYgmN8gispzeVYGOnN60aQZIErXWX2g9NTu6u899DxSD1lITI4Z4LFkNFRO0VOq1Wn1BloUh1nTIMia7kH5j6JiGS5tHjdBZ2wQDF6gU+NkWjHRDzBD6QObRe7ILmWZySyrCrMo5IFB/2jokZOD/qhkOebbUIDCpDr3CKnAd7Rw+Vtl1TqyR7a7oq9g6gQbUwNXEBhAxi0ntH3M1jNOt0p6UjAhamZcIfFOggLs3oPy47p3NBS3KhK2RPIJG2ITcytR2PAvKcd0pkzcFp73SOJeS8pAUPmNKa3odkzHUq4dni0rJEf+R6ZO/x1NUjpzubAK4FUpAfKZSL/2CzXu6AQhP/DVy4YvRN+u7O24+R3boAeXoZUMGqKilph/pSstpWAsYoE0qwjs3BD+bAdYAA","38":"data:image/webp;base64,UklGRmwCAABXRUJQVlA4IGACAADQCwCdASowADAAPv1mq06rJaQiLisxYB+JbACdMzkAcXS6T61Js5dzLS+quvG4pFeJU+IRKGGYmdPS66YGL9l2x/dD9OSROe4lK9wZTciRmksrfJbIa+ueARNV5JreGF++EVt8R6CAAP6mkJpv1PyGM4YfDRWcjt3rWqM3FkI61cdqBE4O1GQBJl4P6c9g9URHFJGR0xAh/K6kN/LYfHwEpEH8BFPyeJPjm5le/NbM2lKb8j4ld1tOUTOiOa182AUDM7TmmBO/Qs8qNGEDcSySFXXBKHHFnf3KFFBBiD+Ao/y2mK72qXGfQ0KhkVMuCrMXz0ppIr/p4EZfiOublYQ0k1+YHcKadLHG1qN1iLSt80L9nqR3D4n1n1pkF2zPqW+U3Vw3K/jyKOz8WeUfZXZhVFrzAyuHLc6ePBdALxZdIUTzKdxKlFGrIwvx1iBFFWBhsJq1mFOwVU8JeaHYvFOGbYsWl5Kgo3PwRMUc0NMiAirMXth+GsOGSj8ZXgMsHV5HzfhbathNE1YNIsMCsefD4CFyDNH7KgtnSFs9ZabWJ4bV7763E/lxoitUXJHavmdnI+vafiVJBg0J9BL8FPw5mEBcUuGSlUHgb28TNjOfi8J3+EmP2mn3YsZ3PPVWp1oAC9sgAKf8hP6ZIRJAbhrfET2oX0Xyhp8QH2WNdPI2ZOT21vngq1mQULnSB5vvacyOwl0Sj3iZYWgVrw5r1Iq3VXW1LdMMrTcsbVIoMeHFPdMZGJqjsIbmaSrH/Yn53NyB+jp3nE/kuPxZUrkM7XvQAgFc+KA0rrEcbVPiI8sAAA==","39":"data:image/webp;base64,UklGRhgCAABXRUJQVlA4IAwCAACwCgCdASowADAAPvVeqE6qpKOiNVqqqVAeiWwAqDfMRyCLYQDNPb3xux1XwpPSx1J/ddP29UkRPtGAu3QiuqqhlM5KmNOsa6UFqdVcW7e90wYEAjY43DfwKM+NrjJAAP4nqughsRCjApXTpjatFS4fTSdQmJgu2g3rWJOYm+v1e1mz8jX0NQH6DQSRmSU5KKMweKbRArcKEVfYhpsl0idXqniXt1BxSmefYTasH2VM3kqVQj9FWaKzwPgX7YgzIWNAyEIipgKTDES4RCJg/1DPT8QqLio7C7U/zwSyY5z487LgsZ8CdM9LKZTKvwfv6iLfmp/HYHm3fsjbOEJUEnvyd0yccVhirDM26V66SfAnYjl5uh0Mw20Kqu5k4d4/av7qYDYxzO9c5ZNd5QAz4GiBnd2/mSJM7gda97rRaNi021ABaYPTe2NBU3H1ftivpDir7fHT0nDymZ9KVBRYa27I2l2odMGElvogYLt6Ez+uMk1+/tioBfNHbUE/H/V4JG4BxJq10PeJzZy5LLtXfcW2bHtfxpGeBCK/2Z+FpS0+8rrabCeBttfLGoMw1Usmqib0MyYr4HAyfDq/FYDwOOpGZvIyOoWILyJv76VW59zfzeqmuslKvS7FdyjiLtBcG79i6f9uy8VicQ1puXkLLHS1MkY8VoCQm7/CUiC+013A4ZDZ69b9HOHAZgAAAA==","40":"data:image/webp;base64,UklGRi4CAABXRUJQVlA4ICICAADwCwCdASowADAAPvVaqE6qpKOiMdzMAVAeiWwAqSeJwskGPAo2Lj1lVfeoV92/CBASa8aWc8J5gA3nLADtrxZkAPeGvWbm918myt1rqh34ioEobwHW5y0UsEHvEuURsLm26L3pIwpwAAD+NG+09arbLOmGDXg2hyvigcghojpNGQAdB9174WSue65IE7gsOE+A7AhfRTe4AGz7bPybzb49s0TMZMdRJ+8qVz1u48VECEXfWUV2ZDXe7qs1IfbZfRlyCFL+KEafNIQ+wMbSXoC2wuWgC0yDffDDXF0CT+5ZgD+HsKoy/Dbp/52r/r2tycoucVZIPa4xoiqv5YNBefeJBwuDZ/CFjxJLBxJ6BKnWdCk7rJvp+gPDQnSpyi2H485zzqF+9pqezP8kEBNeMh11O4+TB/fBKJBZHswzUXu2wPtP5u7tgF7N6IZk71Y1DYL/u4ynGW0LQWuuhCwDFwgrYp/4B0xda1JnVVgHO1+ItJOBEQ+zsJmFFm06yXjWi1Q3P0+B40mdPZ8F8MaAyU83ysnZTkMdeuZfkORAKhHvr8qyDhm1duRmNzYCkLQ1GazM8kUxYr5/GgwewoWgjFUGi8sKS+dJGk3bJqsKbxXzVEy1jrNodwxzCESkUT9dSwaCT3Vp9JWIHqV+wUahLGMhJSEs64oiEiURF7Y3tpl57V7etdChSh42uqnKO+B/6QnkZLvLKf2tF0rzFxNrc+9xQAA=","41":"data:image/webp;base64,UklGRiQCAABXRUJQVlA4IBgCAABQCwCdASowADAAPvVkqE6qpaOiMdmd+VAeiWwAqSf3B333Tjk0awDVsOkbxVCAvsGuMoBUJ6p/633eGLtip/l/7jgaisAHA6M282QunTi93Nj5+V5bgnw1XFZKdNvj/Xe6F6QA/jRiV6ueLLTwFmGZpeZRlcmYvFavK7CszusjYy3cLAaWeN56bvNguTJRAWOl3YYD1rxDD4yacR8jFaDk3BjFK8MMLY5y1aS2Xt6zL6OgzTzFO92Qpt/jeZVy5265xJge+rDO3Y9nmFy0rHAbB2Ae1zjo2+igQvagTSuK2Tln47x1uqTM6w476btpx1Z9CFGfcW4qdlIShpIXZOGB551Pxk/dxsFPdmxuinqNy8hj/eBhB5RfqemnkCAOvknFdVSU00vdaUvJU9cSPDzZhwnohROD3tWQIfK7z86UNnTHIkdKup4x4ZkypKXAIfq61bCPS25gJOwz4D1WStbLOR53NgoxBJvvJ00tNO4Kv7CdfN6N97C12si6nmn6tqAI/IFyAzi1IUtNiZwkgHldaIvU+y3FJi+cEStFz8rBraFN1ZXFSXcP1N2lm/sfFU+aurApW96j7JCIJgdQ4BdWyJCInk54EGfbP9813BijoR+GS1yKjU7mklYBOWUlvEp/IuhIVOwQf4GUcizJZEoBBdEv4B4/bBAfjJETjI1rNP1bzYVNKcZgFgmut/qsBvDnANnn5nzwAA==","42":"data:image/webp;base64,UklGRkoCAABXRUJQVlA4ID4CAAAQDACdASowADAAPvVapU6qpKMiNVqqqVAeiWwApd/CwQkruVTjL2Pmn3sHH346ml/6Kn22cShvqVhr/GcOzgNvf+XYAMt8SkUdHO8ZXJGtJyqi6CkzzHvmzKATWJX3W8rwu8Suh6Y4tQAA/jRan0MdDKnnEBv3JzMVO0mGycFbLmvWyixoWVlo+rMK0Ixz0bL+4MuLDOgE+9+bIMfCyHsHaGtVfGTCDQqUi20Vjb62B+cZvCHzrwZKxVp+xFC4CDjMl73NFf+hvVfJh5casjWleGLLawZhjWYSoUIHdgpJ4zvuYjtx8eD7NfsOiNyk3f6qOGG9cNszqEt791WK2vrqvi4i1jfzOnJdt5SyU/x/wpS/vt7RsnAYL5chy4PcsoIvtpucLDf5rNS5izGheuzqnIijlKtpFblXi6xYCozTfa83/cPfktPs9GbzhT1/hCXbn/lI4FTMaZ6LYW/YgoZGytfWFUVL1+uW5rvCpR68j1xSaTnoV5nSadh34DJR75LVtvIXNNMyUCJlJOnKMUKfd9cpCJ6nWhJx1Iwra4Auo5sdamix6gld/+gp9ko8c1pb4xj49Kjrs3scz+M5l5od4SXizA2MPVzE/x8WCTRd3hQIQeU7oRhlWyCyQW1R36MRxv4Dn8WWNMas3rxe5Zw7Dug1Qp4ac38cRBy/UCaVHkxvzEhwa2c8egMnePebCR/nwwK9+/MT7IwqOwtYbkiHZ76brpdCNky4AAOdGYagREq8/rCQMN8my05ZMAAA","43":"data:image/webp;base64,UklGRgACAABXRUJQVlA4IPQBAAAwCwCdASowADAAPwFwsFCrJiSirjQLMWAgCWgAp0ebfu56lMjqsn/rnFXu37B7/9yzeLJVGv+nGqDf7D+YPVZcWd+c7fBeS7i7qg7b8xY3Pis0YpRATCjPH0P54ptP5U/roAD+ND5HyDAc/UmRVpfS362KeGN1Yp/rFP+bgJ60t5TPph3J+SxP7LzbDdyvE+MaTKEtl+LIV3wnSo2DNSyusHs1vw+XrPefCynqi3DhEO+dAmt6Ylo7/VOWCYjhtQJApnDL3AOIGKUvv1xEp3X+JBIeHdGkxF/s1bhOdmuoMaVyeZP3hRMLkDM4JmP4seMuPp5Z93BB5tewzk2lthnd7cQWSeSgyAmdUrpSKy4CKYXIgrN9nx3Ulj66EOZrCJ7aUn32B2P2+8WK38w3aswT+hRG2yA71UcVRBECsNZ912+CUkwY1rEquS3Oe135H5IHO73gl3PVLbXGYEa3I3gjAv0WIAAf80Waf0uQWRWEAjHJNf//fAIPFY5KceVYUAvu0Ns8H/Td5934nNd/YyTJNEBCyL/aEI4JBAIUmZ0iZzv5dBu7D7CAsCOGMn0MddkiFX3nqWChlt0HxMUcbyKe1AlzTHJAMsEZPVr3LCjI88yTkE2Hb+0Ym/6VxfgDMMqyVLTcxJYSgAIPQLOjYWADjKMAAA==","44":"data:image/webp;base64,UklGRm4CAABXRUJQVlA4IGICAAAQDACdASowADAAPulepk6pJSOiMc35IB0JZACnR5a/6EX9T949aCECcXnIjlxXa3+JK9SpKFT7LSih4ijSbRSr5rBLMHq2AWshk3fzILRtj6U6S/uBkwYy0pcZo82dKFOLi0ooMZskMoAA/uZ0ZjwzJzxT0kPMkCNFKTox7Z2Fkhlj+uGiMYtjZXCHB9mMc4ci/B8wUqDYwdYnEYYDTzo2V7ofj4vRbNbdzrJRgdiq4waBHWHH0/+pa06hC+eeX6krUiE4JD1mhNJGtLoakvP0GNIre1ND5Gjocgcd8BD2n4Qe0+6E5kDXQutUG7bcNP/O69Dx+mQo7zoC8moYIuD4X39CYafJ30B6RX7iK08B6LqVfek2G8cZCFW10x+cljbvfSZvwzrndVXzDUIqA+KJP9PfQQzaG9oUtftLFRIQ/dHi3Kf+BGkC5spu+5i8vfOB6MMZK3xF8K4ETD3tXtuHpZaHiyw7lieWzxUm70vo9Fcfme7JC8h1VeuRC0dVixHz0Pu73lM1ez3j/cazbc9/hN7+2XMUpAdPBd9AA2gk8GoQFbL+QY5NxQPVmy/rIi0b4CWYOcJFpW8VVKYTl9y/Z7KeiKPMYAVnWc/VG68W5ahVWa6i7rBMCr6BKNs6A7LUKTG5/mu73AvqEuHgHLdUS/hwWfX01aNltDvGRthU5McEFxq+Wwv7JlhzDzlKsdHPeiWnIvih6O7mgEZLN3O3I6AUoYCMmkiqqAHNz48CKHEHQ45HG/1x7b7bnrRwXG5yUr02KoFDRlAvu5REFWQNGXYnwuRoU7B5ybN6Z7NT/9AA","45":"data:image/webp;base64,UklGRoQCAABXRUJQVlA4IHgCAAAwDACdASowADAAPvVgqE6qpSOiMcoBUB6JbAC368O9BN0mJdnXVZPIyK63k9xKUelzbLIAnoAPxZW2RSeu9mGa/NmttkmXkxglv6clqf0dkiZUs34w1L3hV/4TX2Wl4W45QSLD+YUMY8YAAP7donK1rcQE5KfzbfTnr9tL8in8cJn2mNrdS7vlr53jiMYe3BW4yrAsomK+flQ73XkLFS9vT7ykPUPS9HtTijbqtoaA/IL28O5bxziYQyxD3tWh3fNJdPHWZKzzkTmUwzqHo60ys9zkDBoBUMrp3KUvhR+PyO4qGYeCACDOZPrVUMiy/26Kcm1Wmiym65+KAanJrVzCOEMtFtCZN5BTenP4D0eIWQiuLQka73QWSEXKE1nFYY8sOZZc02XgOytlQRcjtqU3rY+p0A1NVZCyy8IhvjDJzZBUuuwgokNTem8wBK/rvWt8HtxBIFbuRHui5VEexj+vobNs8h4vhn9RuwYlcZMW+rqesDKqC0Ym6RtzSp93iMgZsm9CSczN7lE/6OKVN3Searxgi8qcAod+1mMYaJS7C2Vt4HycvGUaWXmx98WtE4Axo493laRp2yA6zT6AfFk7tCFUIrA2UyyfqUFDJ1yclW2+SUf9TtaLHWx3xUjB7p8I6MyXhCFXFlXG29EX5FCcyz1P1Eu4cw3NSp92nUZVntvhOxO7v/UZXW7SZVbfI7v2lDTle54p+yVZTsAg9xzK9K1Uwwn+h0EUOmVUBP8RtNsKAbHWWUzbkxJAewxfhub14UhMzjUl6nnL8OWMlDTxV0ZkuCl4jaj+rG5hrWdKd1Ai9WF33HbSSypt0tFHf759tnfMuFAAAA==","46":"data:image/webp;base64,UklGRmICAABXRUJQVlA4IFYCAAAQDQCdASowADAAPv1qqU6rJiOiLjv8yWAfiWIAsR8RvwEM7RZggjSfT2U3eHOOD6Jy4r3cHSxhQHLN2vH+d2nLCLMFCvXdUx6AzMYAhNUjdIO+54D+mJKvJR/hbnFwjK8jBWBe+rYouEETfznjSpPQAAD+3YllZw80sZxDZwIYJIc+prnj6UMspFnFOaLPUJBIZYS8O+jikj78g/+WTQ6RP7xBoqTon6RcSfkJIVjczorjGAAptkGIaqzZIrVfMZyfRPu/09GqY61USOVHaNEA3r4KH/mnFK9UpQfl2fMGpZx7HVqJ9YZmnuMdojPvL9f3iVnToEDfzhbdYlI+o9i/JGC3veaNyDyKTiJdVPEXamR4ILND2f3sbDm48pTIBUXMsJCa/8SGtulSPZ1A7R+XOhKmHRfKe8eYbIGWw7dwTrCLfXwjZRHqd2V/ntWeLZuA2YR/cZgfAhocqMWGvsn4HVSi4NJaa6v85Ytwvf+dObd3ohdkoxQEMrflxsJ6r2twjQohExTdVJMOU0nXFQADUejTiee2Kt+KgLfLCZhbdKqerU6gAkZbA8xWnqEkQ7Y7z20VlRO5A67DNCvaEJXp2EFswy4DiXqa8eYFyk3AgNSlMQuVLCbU0LVwNhRxo0Pf5Pkhmc/zcBzLkRAnElgRerIRXl6S0qrjnufPDBK/gJOw6i+Lw0e4J4MXiIqNU9ZvNVai7uVyyd71vaQhM1oI3+MnbfksOBt/liVTm0FBvy7r1up7ZejKVYGmhaDOSVuxk2dsObrhfuqBMXW4XLI2ctzcAAAA","47":"data:image/webp;base64,UklGRjoCAABXRUJQVlA4IC4CAAAQDACdASowADAAPuVYpU6pJSOiNV1dUSAciWYArk/eAtREfVPerXWNdjfZdel9aVHA2YDKLp5WEJ2w7gJ6VX8SQLUNH+8Vsj9JeBX0lwQrSfduIEu+3Tp5QAQPSnfIvjehTXcnuhgk2gAA/uaIKzcQR+ew5PBDIApjRopWv9iD5inpFvu40Awysft9RaX6HXQuwGOAtChQBtRGzcen3mouuAXYoA5guhZ2DyNjk4FOBXidlEeQr7Gjr4XvI2g/WF88I7jlvmruwlhy/2inDx3Rv3fkfG9jK869Pq6f4VfTh5F+lGRZ9PffRil8mi6MqDghXPq+LFknpE3w2F/W2o8Xj3WNoTCYQNBpCb5fWM8va7iU84ERkNwwOFHApGKwmAfQ7eSDW2me9wzwAYkbV1JU7irZj6m085Zylw9Zfp8UXJxQRbug4bHDD9xvMRBxzb0ohIsjLwP7VcY8wz1tGBaFgL0awHIaN4g+Cxc5bN4ZOuZa1Q7uhFTTmS1ECpzs3BWzHA2jUsVvsa6qHGez/aEsEthzUG5mP6iuoblxNExPeIgOqYWcpuphv8iTDhsNy1H3Qz5OTHruz9iEfcE8HRLfaiNJWCkd6stIWLPEKBAg6L+UEmvQ3XM6ngddK4a+YVWhUrMOHw7glDt8RhyQGUDyYXY5waagxECdx2dE+UUTxe8lGCspThhBu8lZA8yqV/gGHh+ryq22j0takmTBuTR0fbOkOhuf84RPgCwIQAA=","48":"data:image/webp;base64,UklGRvYBAABXRUJQVlA4IOoBAAAwCgCdASowADAAPv1kqU6rJSOiONJMAWAfiWQAuzMy96g4ONfTVNFgkeVRZHpOl30VuoSXlhJZDe7z0a5Rg+ie7hnPwWWCQLzaT3QrzJ4TaSvqY2891FtzucAA/t2iuXzgAwZSYShTKycYE644D8E85mRJ1EnMwZyXKAhcGAGaAvlAKE+kVkHnebQNlwcFm8Jkzo4cOSfTmfGPoZjlFVLlgnE7wrpl57NsWy9Rfu7fARanMsn+dwPJjVKCMgTreTTproRETp9IaUacxJgyQ5JFT7h3qLmZsjH7MLrcrIIlIziwhtBk2n8j8FR++URyCB61avhDP/Gip5pnmKiapRnxl+UylSlrxOVrV2U471YR2rLvCKvgRu0ipzZRG8R4RVINo29IWqvZ6a20IERfKkXIDAcDJezc5UNk05kCPaTCPVYP5+1b3NlaCuGb1P6qg9xl0g3M+0I8ZK+D152W1NHCZ04NjA+q605gkSHYhRx7/7aZY9mdpr20lRa3n7Hw+igoLJ9rK4B9Q64gzq+rcZuiFsIIcEbJj4MQii/BXDf7bTIkY36ilxX7cgMAyzdyQH+b7OiwCzeZCtPSDEWwYrT9xYmEImxJrMDFcKbJfNrcUxGRghKkIJF1ZszF+1j5dw3uo+5w8HyG80AA","49":"data:image/webp;base64,UklGRhYCAABXRUJQVlA4IAoCAAAwCwCdASowADAAPv1qqk6rJiOiKq6pYB+JZgC7NDW9uN3n3nGStdjvUGXwRHlpioZAFggpDx2H1dDqtYvNVopvKJadG2507eqDFxGojNeaa+VI4rURbnilIZeyZl+mfIKhAAD+3THJsb879me3KP6BDD/Ug9PqJVqSqXcF5NIpprWqgRKGC7eqB9nS05YclsdFTEs3yBilis1x+vokNbSqvC4nGzTaN3FOfWVdxB9xm2Ynb9rqcKsncdY1zGn9aWjq0uDFjinjCliqku1XvecivJNThaSvuelWImTQl7c8vsJR9rgNr5cCqFosijva1sPqyx1aqgk5Q41rncN7ZNFCQX/Y6IWN5n5K4F1oxhLb3Xfee/HZtGvwZdZn17+8VCGO7/RtapcrFL/Y1wVejYOOttFca11MWy1kgcztg5hZmGIOgj95/B3m9fc7/hkzt8okj9G3SNcIZM5OAHEkxJlxMlcb+IEn0pvAKghb7k5OzAphKlqmoHi7nMxnPg6FJ34fFoinGdyAn4WblcdGpwIiWfGeGdNiq4B/011ipjF1IP/hxUOlh1jdM8q3tNeH9m0ACVfELIMCEgisYsaw24QVvTSlkiPVbR59O5TQs4g5h5c8bd97TZB/To58773j+VZv4BBWqK+XBN89FMsvuzbtFv8pDT0QvM7ks6n6Vve9+2ubLSRfa22jGAA=","50":"data:image/webp;base64,UklGRvwBAABXRUJQVlA4IPABAADQCgCdASowADAAPvVep06qpKOiNVqqqVAeiWwAnTMORSgX4WbjrdAJHGtP0etG1aCVZZ/nO3I2PM+r3zZnKy4wxv6e5RyZJbPQOY013JWLuWqjYrVcMdgcR4ED84khAAD+3dNJo9knLgL+lg3G+2Lc7de7kiyOV6Mbg7zXWaHLecmGBQsw5uCLHkNDAOxjHg/oBfyJ9TdaEMapMcehPmL5lngUAeshRvu6rMexJ2yY+JpgQVbkY3xmNjYbvTv/fR9HszuSbO7kj4vdU54bM+ybfRsxN+ADWvemKxCuw39fTkypwPtTsh9ngXml7Bzygxt3VuQNL7mBfHnAWGJBQPDQOjlHpd/XGB62jpMAfuYvJhTvfp9BQA1cpxvjw4CVR1KerXDdYVT4F4NEkYKe4MBIgBdFrWUg1jepHT4eGMsc5ww54nPonSfqgslpp6STaV113zKDm26iNxxtzGUzEydvg2ED1S8kZ5DiM1CK8rTm4jAVgviFnEBAW8fbecPYxsdOTsmItbgj20mVXAQuN28RB2npeefkUpAHm9R9BOIAerwpgyTfia4Hsr3Tq3LiujKnYj/DYwprntA1DTFvyFFC4ITuUE21aMfevxod7sZtFhXoA32Nm484GtHxH409X7MRsPHZVwbnGk/RXW6rAAAA","51":"data:image/webp;base64,UklGRigCAABXRUJQVlA4IBwCAAAQDACdASowADAAPwFurU+rJqQiLjQMyWAgCWwAsR8Ex4891DVjVnzVWPaSea5QPcjJMnAfpHk2M72Jh4hSp3SeHXNRvPixFJxQ7YNUjgdzLzYU8OE65E0fOVNdTHMLaFsb85z856Vb7AAA/t0wr9jJVAnqMSgjfNB+0qq3ugpNF9tIJCMx03Eaq1CGEQ7G5ckqK/knBeoTaddZQtY7YkSOgvexOgTqLPf4SZ/BDl6optlOptNw7qACL9CV9ZeRcaVU9nfZ21o+ZcJle9CRxclDghX1Ba7CSZMiTFaDCHjTLeMsqeL9Nicn6dIL+aThIX/SeIKFWFv+Yeq+4KYpzffm44vf/YagzyquhYcwRlGfVS12CkOvcwGkr46iG1Enmd9bpMvyvHJZiMJpNvE441o2GnAR8FYu+Q24gfX5pn9y7BCsdVZ0WlgPOdRSKIIw7VqIPyHx8nS++RnAki2jteq2iN2Tq7Rw71K+yC+PtfxhZyO7TlVVnJf6yhP7QK55dBY/HAALmufSG3oy0PaqYxSPd+DtUUWp4RvXExMVacvgwib+bEqSXBxHX+Ru/uO5UA16WBYhNnqgQ/bPJ/aa7rfa2tX/K+qk2jNWVaSRBsYhxdYp/tqLRjDkXtnL7vvZrfcZr7aXmP/39LpDcUkCqqc6E19AQKurb/J1SJH3ePbPnmg6eJ+8tsBYJHFE8lgPsK+SGktPHTCw7MIAAAA=","52":"data:image/webp;base64,UklGRiYCAABXRUJQVlA4IBoCAAAwDACdASowADAAPv1ork6rJaSiMdmaAWAfiWwArDO0iT37bjBWF2nhYyBjtIb4uPlOuN6qX5jIl2pQMYM+qDJ/1mujqEi0uZFZd3TJnd5pWmGY+/K2I4T01/9wuwZxm2PGyrguQEshW+NQAP7dIUwVOqlZiXENmRH3UxDMpS/biAa2eNN3iqyljOFXf59YDziPUZE91QOKp0IHB0DCIsR1EI+JLJ9brEzaQeCSTjt/sp947S5dTaIxt3fN5KC6qIZh6mK+ertZzhjK274apCLnKgMHsPKOT/fmIz0z2bnHO1UVpn82D9c9wu5HyJt7y4vaxZvevFMkMJPfrskPIzlw3u9geOmn61efPDASGnN9MS6HlZMMgcr1a4/NTWnbtNmGeFfANn6+qQQzcVxt8jkazemDQH8kKkiuRYpfuD7eWNw/Pgy4Vmkh4HGQpXlb7Zzg224OmN5cT8I7CCZj15iQON1Xc3s9r8a/BGF+4xQQ9Xb/UtEOpMlwaZgCU/zSnotRMlSvRsXT3k0LVBEPawQXP7qCs/64hoRA5p+E+v1FCur1IcOHtCJoGrbmLC7Y+392biUhIhXTg3LNrfm9uJUWnNNSQ+oAL+/0+VXc+1rrXhApr0SWz3DrvA7M+PzbnWYKV03eqNqabvHa4D4CBnNo26ctqmxRF3BEKqEXrQ968mxQneBjwknETZsIc2MCZ1AAtaEnVReh0LAA","53":"data:image/webp;base64,UklGRjwCAABXRUJQVlA4IDACAABQCwCdASowADAAPvVkqU6qpaOiLjv+YVAeiWwAp0d/AnUOHHliBOaDyRzur+78CmlhALtqPlVDbQuRol/MtCvAT3QgZiKDzsr7kQQgZPweOBg2hHJOFxvGdwOc//n/4I/FIAAA/uYBo6YqhXM0OLFyUUx4YzitZPsGJ8k2zuvECyfNbH8nIMG2R0inZ2ieunb52gLwiH4EOJzFpFgkkaRMnHucVDrF7t1Vt4Z5cjAar5A4HHrEiz1KRKzLCIJDG85YL7gg71Ab5J4nvf1o1JgCxnfl53z7l0npaX6FTbG3U24OeToEBTjat6gKGCv9+a5RuwY0U1Fe2mjvcbddEgogstO6/euwfR6zgRcDXSkZEm3gU5ZUihVdokU3Eehm73RrfEBaXCVVkbXKlN0S1plB+OncBRoJhA5Unf7OrqMOmcqbAIZqhCIayTPXsbSG05We1aQMtp3+Bc62Mmi2JJd9z7b/O0LqXcDYcVdLBW5/AMoYHu9vQOJx0z0ZwzUiJ68agSLWIkEl/Q9Up8eXiDV6CkDUXHbDGvAZx97rNRF9lX8azcqWU3qR6SgL9WigOHwX0UC5JTTC9M1i9DZzSDQGaRwmYRbqvatfDNMEBlWPS0+yWQahppFmNpL+xFqXyvNvBlw2vTFT7h3nBq7X5TMTqc+nzP1UhOjEEwjmEWB2vvhYe7SPOl56+pZP9l24IY/z/aOOsmKodB/nK/VR9OV1lDKMkD3CsoLGcyjlQSAAAA==","54":"data:image/webp;base64,UklGRnwDAABXRUJQVlA4IHADAACQEQCdASpAAEAAPu1iqU6ppaQiNfXeYTAdiWwAnTNCjCfPPUbf3ngNN0lIvtnvrry+1V8RUeoGzidYZ6Dw+uvvZJF2u4/6OWyqILhIuUe2ooZyatvp5khFRqk1iyXKHonfM44k6GNyBQ+SHao5/T0wx0WG/e2TfKGUUZeX40+2clzWuLk1I+Qclv8N+7n7KiSO63+iAAD6n/MEXRgBm4xQX74rrazfnKTu97zK0YPMY+dj+JBF5v9fJP+lfpivyfWGw5a45FidfhVgUaiTsPvScKdqySEtTDVfYBxi6YIbKtIYVYk/sHnMhafXrosvnvYX7AMYqutVSJVTMOABpjJWENW3n/RgLB6m+p9BkbhvmHaRqLg/FSVaSYxCutuErAodWBAGWagovNKvkk+BiMuo5iPU2b/PwsHgRuSnlQTa9OF0+jIm2ma9YaWdQ4AQ9aNLunMFLY0X4wmicEXD6NKijqRcD8FzZMD1U6VeCf6bhT/nd8SiBNyc1+663gCJXTbSnTpr6TeflpPU14crNLhf96Zbk0vCGJLToR1GeHAYzU6nnmpmP4mAcxGbLkwTzq7cMd1HuwYe1vZAW/4cDT6QDvJPI9/7MnvMpNzBh4jBdbj2OvWgm9LPnX71BJxE6wqafUuBTk+cB2H+rTriCkOWEY6jQ+lXcboK3nhctmWdw3Su4U3xRvWZoJlFAbRRG92VLHyG6808hr5CY0F8iIw1a74YEJoI4lgVHIpkS5gFj81TXj43uDMDZgoG8RiDsdvTt2hXsJnWXtZAfXBO933x/g8Ztuo+SNHAXNZi2DpgmXXXtRBQef42uF1FWvc6thpBAjSU4mjv+3ExAEC5sgmTnq5XpeXrvjCGeqVDpjK84SwmHTr+MH/7xZrCphg/mXYDe/U6L+KzjelajxItY9i2ejUUqX9b4iEXqHSp8xTSOuGk7r6RydWLg1bC+jSOaabskD8O3Fmd26XK/IXm4PmYppmdYDhT7GDhxYx5TF2taGXLc0iInPlk6mU45xmGcpurEMpEUBdEOzYBjtOvE8JbZF0qpJlgDZsWBLkkVP42m0O88ml7/qNU+glfQZFPQGCf4o9YYCs29bsO/2zHKB0lZg4ThfSMZu6RUBjCJ7JY/3Ow6XjI1RBaXWGuE1wmz7IUBC5QC1+QcAd6mzq1QAAA","55":"data:image/webp;base64,UklGRgADAABXRUJQVlA4IPQCAAAQEACdASpAAEAAPwFsrlCrJaQirhkpyWAgCWwAvzBeSmnWvR4n4eQ+aOwY0nzQSogEIhbosBryxdav+ZMb5Q+n+3+aGqdWWfqPwZLsiOH5aEWpJC7CPcUV/89e+I1aovNr7EEIVBfanZIGKPj+mwZd+LULtiuiiEJl1O7NpemQfOWTcwT2svyfAAD++KPg8s7hTtm7SvsuqI0x7L/paFP0kuGb4ss7nr2vuz/W/fA97SD4CzbJjkDtlKHqRWBqrXKE8CGgN+m3NdjJVC/PSZb1OwEW2IfSAVbmRwjgigYlO20dpzvwShaXEReY/q92bWUyTN9Ru6NBKs/ijf5kKOwc5h5pCxsiZgQAvrpcEI4CdX7PNv3i4PlXnAOH5+S7IjYAbe/Qy2M5oS/l5jI41n4uMOc58IaQ9EJn+xcwFlpxBZqMNhc3PCT7oWOzqxlktXHwUCJeCvtFtrfLWr9qJ2sxKdrIhwrNj+09joW1itJLIdYEhdmU8s5La11R5j924+5K81RGKoEZJQYdWL/OEFH+Qry2wBRD8Ge4bv+eqGsPXjdfWH8IkXzarYEI6sBiC7IVKQmor/4LLKKSsk/lqHjSYZ4ITI3F9HsQhHugHBPnqR8C4cABbZXqY1+TYH/BzIyMfBDDYwaVtv+7/Y1lRbQzoUzDZh/ZHzVCpsY1l8kC0bfem51anIxeex6SlCIuycLBTXh71afFWu9PK3q1GjtDP/V7zDFvwNnGC1MQB3ldvsKf7knOzzkVqtbQ1YsWsYly4feEqEdZUlswMh8ovk97KUIT+AYr+fYetQbd2NvJF2i2gNRK5Ve02FebCIJAQ/mu/QX9GxTY/xLL0JM8MR6hpHdYzTV8hQ3Ewrc00gR8maMfSyjmkmHqn+I6lU7WGG36TrtniYhn0kmNaLNP2wLiQKS9/8mX7gqg7LfkB9n7mcaIvCqeABkWQwrW9kCPMSbIM6FiEy5PPr9ism5pUbPRdzlgMAXRqwZeo9XD3iJ0hPAAAAA=","56":"data:image/webp;base64,UklGRkYCAABXRUJQVlA4IDoCAADQCwCdASpAAEAAPwF2sFOrJyQsJhqrsYAgCUAYV82jrH28Poa5vMECbqy/7jkpHYlshicYozLsQ3i9ZckfA0Hni8d4kfNBqnogzJz4vjOoNEDzvGvhQBgShfYG7CCF6c+/7thut/SIAP71OWSdG4Tdhh8Pj9PJHXxEohFOnus3U+UuL11s+vk8SloHz8ApGCQKPa2z2/hrwXdZr5ale6dNdy6qAxILkUICDfgvCQ3tsLnRfeSoF4rqCcZO5LanZdqO4kudPcZ7+GVrDFP/Eq26ITldaS9m9+5+AWRv7JI4IeZzWxGISBkEe+DzZ8U5RJqLlKQRffopP+qqpX/uFABGeUL5b+tb6tB14nZphNLTedQmL3KSfbAEs4gHhEvQ/CRmavoO6pZ8VCcPy4FG0YonnERfcNDj/IGas70L1o4NoaWTzIf+S4fFTY2xuLOp0HTAm9wimKN13qolAuw549vvMI2AbBnjTUdRlTU1+4W2RPYRZHuyPFBmXkeDsl5XbNQPltiyjtBeJYnfhGHnyGsX+6T/CTywYrR3XpADHe97Vn9USaR+dCeHOzoki5Z9TGzzEAUAWLeqFv09x1P5NQVb8nUvshgBivNWCnkUk/2BmdvIThWoUb4QQjAmn48+N62gsZBBq1ZyH58axAAAOaL+wpR4ykQXcz9z7YOGlWN6BALWpW0MdQA2ywTsBjd8bl5Jz1+dnPsDTZVxbexGbNbZTjYeyFQdY0HTTDLrTmqdc/p2If/nZzwAAAA=","57":"data:image/webp;base64,UklGRoQDAABXRUJQVlA4IHgDAACwEgCdASpAAEAAPu1kqU6ppaQiMfju2TAdiWwAp0c8eGHF33PR3t9OeQ8/95g+evhXXRtwoJhbU4Ik3dGfahawk541vIKkSB9gjFTyvO3p1dZ1pW1G4A+2TPRunD62hWVaQLVasve9h5JAi88gbEza9PUaek1sXMps32PDY+m490OeYXMdOwQSoTqG55MaYaIaDGxRJe2rbDh/0+1oAAD8ObWrUe2gXajXJz88wWd96K1nJv7NS6nr5E320ZTq6OridnByuGNh0Sf/LYjcyZwb6b5WCtfuLuZ8rjLGVxsTG90CZxsZfSahwHehTtsjiMqG6IFfOURRmFTmfNGqVBCMU4ghQ/rDHBIlFi+tS0UFMuIcnwzPtHZtTBYR+hhMqPOn5Lrh56AGlGpy6gyQmPGONEC6+udtfeSCY4nXYZmsAeNb2BGJfaxOWK99PrhLPRxMicATHYf5yRCIToarIHDh+tZ6Jy42u/NzJuG1L4H4S3mhPf9Xx+uC3+v2Opz4plp7/d3ZHnCqaq1M6tQvWBjW3S4DfTdOlcB80xgQEN1OpA6E9bbf7XY+Mu+Y8GzZZMhPqAPOvlBRbQPJ2LyEa5ulmV8gp6lQADQ/KOosLvUo2OM8voY6hsOAJDmt8mY6GO20QwnsdVrc4/yqiV/9a04iOyNdQAMn7ETZVDv2A1+eebGAt5f6voi+cce7+INieLfxbxqtKtl+zGVCcL/9R4v9JUMEN08xVVwxWJFJz+2hHUKoNr7bRNHuFMcgyj0DzRTCsG8aWQypaoKdg5zRmszMWFc81/VYAIqJgU1EwJYcA8zWWQUwmRsmAhRsaUoTa/m0xA0wXuoy2mP90ody88gGfqXogzv31uBgJOv1/KjXzzG7RgNzwFUSyaAs8vcvhrYkt2MxdnYXRUh/T6AZXu67gnPvr/S9O3VHt78JjakKDCX3bOBQSJs/7+zjGz7Pd7LzksgN1+GSM6KFZB/iRDOkhS2UCUfDgSoKL+nEeRRRTtPBU/PwbR1YGWQLqH7BeyjZf8Fr7sJ0921M+zDUP/mIMXQOq33KmfCOjIh1YKk5KL0SwaBt2p05sLopaaGOaRHyvIIghi+auIR+MpqxJ8wg6mi4xfJlfBynixIta0vhgfULYxJsQBeY/YZqqF2ZbPV6NhSdkVeO7OiP3Ox2gBIhcNQ8sIcQAAA=","58":"data:image/webp;base64,UklGRnQDAABXRUJQVlA4IGgDAADQEACdASpAAEAAPv1opk6rJiMiMBv8+WAfiWwAr0XA1n5XD6pZKBd9RxoC6eXBphmfloUSx4OdF9bWYShGnjAYpNgtHEdz+UNhjZZNZ56GcWjfRI+0mcTSegmNqezIEW9QqaLjzr9yAGWqCOXGMZXKzdsybUX6Hx60tQXi1qvnFSkdBljXs9oFoiYvoA7xAAD+/hVu9sI9C62sQ3MSfg+OIxhYuQVJOD6/ZE7+M8tep0rulT3mql/D9R20wc4s59CO6MMbPYZ4h9gfioEAhcIvkBkYPsRYSKZU6zXef6nRR+NXzwbsaQBcztcsfchdl8njydaFQSfB4stlDT+IEkvU7I05uk1U7bYokuvg3xiqp9hUEkw68Qg7RBWO8l+IbzxE91W+xVjOukAR53CzccgysnRciutOirsoW+rJ9z3U9r65aDkCylS+dU7cNdVjqdLZ5JjMTAQ83Qr/PyWQprEGPySpxi5f4qSt5aQEFZ8fowUkrRpapFT9vM1BwWcxl41HOplBTxRhw1TpmLL3fUQIqynPn5gpVhpKjOQhcAUKZ/zmiPM4jh4eTevKh74WHvwheGY1yKilHP8wxXFrz/b66v2fZkj8PazzMKj0sUezBIWl9qDXt5vAeGEj/vIvfDaIMFyvAMf++whTbpnJcW0NftuCzi7M2gqb1k+yY74mdhUAsxEiel5IIVIbC8oQNkt/hmPAQknxP0wHa8fPglXjdVyWbbqhizEWWeez0VNiP0qdu6VM4sAkKwxuoHS0hW24eN6WsQ7ZCi6y2ykJ4MyC41ljw8shXiCap5iP+P3CLIJsvS33tduWoE2GzKsFHCS0dHkeiCc/YKLnxRSmGfeDGQJCxc28KYcwkuc+e/IzPhtA0og4Vp8+2Z5fl4C85X/xUyAW32Zh9yjSbmbC6yFOrXETIkbQpULD9HzhqVpg2Dc6pNFKu84v5Pr8N5GurP279nNztM4hciD5P5sXfzPtwUI+5fEekfCrJv/FdwP1Bx+9ggiTP7FU8f/IxuFA7n7TgJVf8hDPBSudrmQr0cnfWRmeeZPbx06zrNKY+YwfVaqfc3QA3b+OTaqzc5CzSIPCe+rVRgjM2t/VcpCAsSJ76K0CoNB9Cq6BH1yuJyNTwLNUM//S/ibeiXbkWvbUv76psnBDeLAAAA==","59":"data:image/webp;base64,UklGRjgDAABXRUJQVlA4ICwDAACwEQCdASpAAEAAPv1oq06rJaOiM/TaqWAfiWwAnTLxyqBgVJXhv+Yx5fX0+dDbcERY+hZZ+/L0CmCW/y74wP7M7lNQ7/lMye0/WrK5DBRcUHilgx+SGM7Pj4k+sNWeM1vkLT/bDyKZF6TiA8OsiyNMUdU7ktnnKUD0R8p/9UMJ4TU5SIXqMwKWNjn5N+HApYg/4Jki1AAA/ujj7NIKVeM9kEUINTjkA7+EjwyUCP8RM7EPLUeLawEAqLgDtKR+YA9k5Wv8r7jLEyCpJKASml1iA5riIC5Uyh8iaY3F5K5cW5gBIpRx0qjhf41/E9ES4FXr7ICOkA/AIZ4rs7O8hOrx32gcHuWBD+5IP4an2YftpsYEbal1S+5UXKV34DLZnp5Ueojp/1gA6zs/9PAzYH7qivBg8JB98M6aFo8ANIPTFjRQHO9XR7xGkUmxvn+lCkXQj4KajkaHxYCqiDmHKMX+TN22cqy05t/XXLJdoY0WkWJfGgtCNgn+SlPPEDW/2TOrREnA/A7W0KxpnsSVpS5WCeOmqmWsgApND5Nn2oxcp+7RlcGR/SpfCY1Qlj5DTSab0Z/+rghFY2Z9G1lpDP2c8zJQBnI/0uwpLpDp1VogCxkeLO2Px1AdWq7A037N4i0u+KxvKtYBhh/R1PDg22jgXP28EnH/MtlqNh4hMw8kp08LIIcTgcxQal7v/Mw/qXaTCOnVvZPq1fKyI/gS6cVwUvnQRCSw6KCi2X4WVun2p9N5r2DPYJNs+f5KoeaO/1pMEoR9yuC1/PdvSshEtIGvxAz0hj+a7ru9g12z0khRxaORgT7olQcYNY3qEY1yc+FbWtPFZjC2NUBgr4SuSTBxCVlRFIetmWLbK6X2cR/vNmTTnSkPWvxqPvn/W8YYfrtg49YI5CMzFBpO3F5NWO61QEqoQdVzjv9ZINAPfGgRuqYLdzBeOpc+DxVg+UsL9DBw9f/cJxuLGpePqfXOh2P1FDR2kFRkxaZhp3/pYCJqWxGmC7ljrw3/Iq7JZEdTmJJ4bdoBAHTZQHoh+B6JHE6ZndOwJVAWD6/LSWtzczJMZZod94sBeRmcylwAAA==","60":"data:image/webp;base64,UklGRloDAABXRUJQVlA4IE4DAADQEACdASpAAEAAPv1uqk6rJqOiLh28cWAfiWwAs7P3DQkdVTFkRYLmcr05bOoHZ/9AA+T+6zN9u6ttr8ZqP7f+UDpe7sQmco76oJJFzGRHMQH+HlMppDsHcH0lSxa8JcPH5FmTHFz7cpGGB65w/3YCtdPqiwpOOyJFkOq9rwXI+yyf7oTUp7QkclM//6Y4YAD++QvZCsJQIRz0JH7Uyur/Z7t6BLZVlRVDky8CnB9ArW4fK4smpTAeGjeJe/cHCwaXE4BnYv/726f1nVWRvWsBCWwBudPdf4YBFUT1hIjl6j4Xv4RypM+0ZhAq/GPcSqQGYzHBap2PJHAMXZS7wDHgUCfpJIENayaRRzeH5HNCqHX5xBWA+dHf33AYvbQR4Pua1Pyidj9Vy3V6JdJN0WsakMTPu+LwToo60WbHlDW23BtiDHRpax1hm9VlgTP9v/KOd4LWQ+wZFplsB1O/0ybQoXOzS2G/0aK6ktnSMyjoT7lr6PdCnjIYZFLwI0s48tw0m43OSAeFlUE9ejs+MJJguTxcPlyKV1VUR+rix9MEkVVMjgjnu+30KJ5z0e83ONB0Dw5ztx8ymYiLVOFIdA/OI1YFZ8sLUvTlJHKxCab6XMFlmcbhBKp5N54icxciNybFRjqbg6pbT6B+GG+sq+TlCZpz0qPVmSSOLRH6nRMWpB9NHbpVEUzK8bFA91+oOzW7neuE4BQZi2hLTi5zY5NqbarIIAWLQsd98knXEjTNOCwX6RHYFI+dae8zbjtXQP5VvrlIbMnnC1jP6Og4/HcHtFcq5lgrEBTjCPRchvXVsmtp/wI0GRTIfvSL8DPb2bx7eTwMUEHGp4N/UJ+lOTV8j72iRRhFs0lRkiTFhbz5DBTmqHlxav3j9DAEQ1ewxEbsyPBdip+E5IZ6IHXUSU6av04Zl91PE9/tY/iaq/gzfl/9YP73I2Jv2euwt/4i9c5LbnJmtIr9ppR3j19rDgIf+zgmFd/KW3rxpzeVKv1hxA6Cdxvi/FPOxNze326aySJWIiJIJFf836x8cqRZ9pEyT0kKGmjVDVL4aOnWutQFif7JqYHt1xLeb4DiS5Qx+6p5Fc5lX0kMCpu4HLo2b9tQ0Or3MreMZY5SdZmoAAA=","61":"data:image/webp;base64,UklGRgoDAABXRUJQVlA4IP4CAACQEACdASpAAEAAPu1kqE6ppaQiMBv++TAdiWwAtvtjztGEza1hGZcNdvqzOzMsJA+a50I6DSf+2GwitOH3QM4jsrhCfzTJxn5F+x0JVvLo+DBFTQBDwAFiXGDxBgC6SHzQPPGdGtQrFvaFadZOpFOjBYU6jWYiLVT1BWoQK2abLMl3/8Ieal42gEAN8AAA/uyR6JJwn90MdKnrV3ZYS/v9MvIFjSaVZBmFIPucLOixP/AbmFLjSMIL+0CVew+LyWP1zOLLL20Id1vT8YIiHanGfJhbvJh+elHQAmWzNT0cVPopyAzNp2Rws0ms+X0XLukjRa5QISIU6TmF0Gke4WoNc2Uk6yHGd5vbZy5E1yyggiuqkiSFET/XKb1elN1IuxclbAEZ5KI8g2Qz1oAwLQi60nJXD3ulg0oBP9tm6iNnO6h2sw/AT9WqZVer3l5pwvCcORKIK3XgiwKK4nW0++Ei4gYGOVnhhytF3UXYMVO9TzEQOMLonW31FYLnUkfaS/uR1s2iIVYu8bdB5cFlbWk6lpv6IDxodfRj+usuUZGdfC9KrXjfJCJ6P7VwXiMmMhJJkT42NjzS0VxzkfB5mCCesK3sOaymky4rlb7JLDTKlqdpT3DrFymqX41SqR7yDEr2/GoUEKvrc9ZoJza8TTzJGMTvRM0PhvoNmtZOzeyYq98EdxUT+wW/QmStejl+eKt0322HXLkYlwfEvTE1SvJxFTN8LoEr8vt9MA0DSO8TSkpVgfImE5FGUleZvJdTtt1Z4G7TLdZ4ervXLefW70ppg+jKaAuZ5fNTqzID3wuPdUFNa3QOWgFuFBxaGIkqc512l8SedQkarYH1OttIZs9NkIJMNAZUZ/c29zC01Wb2FciNpFX3FkFpexvVqvCIl1Pq8+7Yz07PW08E7lGJzOG9YuZ6bBsMID4nezCV6BzvT9ZfVy96/zb+CeJBREVDpSRkwEnYIBANZbBLZzO6NaJkyzmh3X8mJMBw1jNeydFWddXtZNXntY0tbCnymAAA","62":"data:image/webp;base64,UklGRj4CAABXRUJQVlA4IDICAACwDQCdASpAAEAAPwFip1ArJKMtrhttUbAgCWwAvkAfIceezFtLXCvpjPlzoPYS8SENE8DLFi+ZwM793gAYGS0JSOzIfdHrRgtL6hW+//b+kBUN5nX3eaxh1/gukcnEBenFode8M753CO1CQDg649T4zghSqbCAAP74TOW8jk7KaCYmgH0mBX55LaGBPq+WidR9WcL/iVldtdZx6REYCA4RhsbyamzKehDsU3UTtoGVRJb+KeRobgTrpwK1W04KmomX4PUSQ+OiWlmsvKcjk/BBF/cXOE4lSpAlFlnWfJN1FbroX/75eEEnR+h4DJMvFCAKiYCeRP+KHtztjUNouiEIgQ8H0nkg6f6rgEfBd/rJeUC77rUh0Tz1R6ia4sDFUlctTqQKy+Kg/UQVyucqzm/KJ169/zv2HIT+4NsfI9mYb7JB3kRV8tOXZVn1/q1tAqi6SqxmkalL/yUQhfpU8mU+RDqhFuqAzPHU23fPCBryQ50tJXM7BQl4w7e0DlpqB9WX7AW0jTPOM5tPt8rYoJO5X34+zK6Oe1Q3PuzBeEdBdqX5/tXzNHpqrSVJ5NIX9X0IWbs7qIadWbQFipXaYsugWwdmXwWVaGznoFpoFr4ddOteocIfinK5x2B88M9y3yvtUDHGAe53LGzWz5nbkhUNn2pQsKZ/nFPRLC5aMQcxO+N9X3KYqplsECgEs4jhmvs3jsd6pG4p5U/XgZZ9wq+2bnpIeBCUhThlmm5uCi+jRwAA","63":"data:image/webp;base64,UklGRioDAABXRUJQVlA4IB4DAABQEQCdASpAAEAAPvFgqE6ppaQiM/s8ATAeCWwAtwFBUX6lD5uYIqQ3nuz6t4WNBuq7iyAmQNUDdNYmGl9rWW7ucOf+hBpdUCF9ileum+S/nG69DgH6nJ3reQhNuK6LOxpWmDihUTmLpbcM9ybpqbnB+JMn0OqBoEfLGw2NbnT70zVWK60u8s1Ogg+gC/QfgafdcIAA+TukT/8YXJflvtoTAhxw3SNNDbWgV6Qi96ebtQZC2cxw1A/Ew7XI4+JIRt/TOr87FYcbQXfuM14b65TGhvbsZquMxaciKrXq48zon+5REY0h3HsZsUtzZ9bKW6a0KZhbbJN2hG3DXYky+c/KgTQrqTDDdoaBVJrpkxZWG+WVpFbERqlPqCtM/hy5aQXdMYm90BWid4JQnCJOU39VAZlaGIqGRe9PSFs31uVxQd803HSOpdjJmmr8lia82kFFuu1mjRGxcbL4ewy43pWQfWU3uAQ5fmVz8a23NOmcQL57/h6YkC3sAgfqoesDkCIKbLct3Rr5r9swepRsniWh+2GqZ0+OXKLdPh44XpLaAHGngykdbWQwiaM2WfLyhdZVHPKtlR3ktXCJ6nB2y883+qP42ad7Ca+zRwc8xkjWyqSW8ke3BMoWhNnCQz3zTxKb6yALv4MUPEnFP+oBaoAG1oN03o7uEbOVGuupDovJgYeU18Sxgn9gQUDlD6ZzVCgshrpiq56qIsRgaFGxbyJ9peby+R9a7RNcFWnL8TzrmOs6ojB0Fmagp/kqo6IuPwEqMGZhIr5gUE7g3UYStqwqvzNP5bnrXT6MxfFkCt3tVL9Y7st0r3P5R1fXbaU0y527dtz8SnKz5siKbCP5CCPCZxN8pWmfaQtdUHnNVtkc9kQXphhIFgPXcs1yUYVplcNbPFNUXpmzk8ykIiawfSouxRAB9uaqse8vGRqw0sAXALTt/4Dw+AvyMBIbxWu89h4VyANYMQejr5d4aWFap69GZOM2J0nJU0A08tRHvs9FeP800hcE9u6dRFXG9F09p4klV2pvUSLdJ1ME/GzirbUJLEtWrS018anwx16sQAA="};
function giftImage(el,id,src){
 const preview=giftPreviews[id];
 el.style.backgroundImage=preview?'url('+preview+')':'';
 el.style.backgroundSize='cover';
 el.onload=()=>{el.style.backgroundImage=''};
 el.onerror=()=>{el.onerror=null;if(preview)el.src=preview};
 el.src=src;
}
let upload=null,processing=false,category=0;
function selectGift(i){
 selected=i;
 const custom=i===-1;
 $('customGift').hidden=!custom;$('usePhoto').hidden=!upload||custom;
 $('picked').textContent=custom?'我的照片':gifts[i][0];
 for(const b of $('gifts').children)b.setAttribute('aria-pressed',String(Number(b.dataset.item)===i));
 if(custom||!giftPreviews[i])giftImage($('detailPic'),i,custom?fromPhoto(upload.large):pic(i));
 else $('detailPic').src=giftPreviews[i];
 $('detailPic').alt=$('picked').textContent;
}
function displayCategory(index){
 category=index;$('gifts').scrollLeft=0;select('categories',index);$('gifts').replaceChildren();
 $('gifts').classList.toggle('many',index!==0);
 const first=firstItem(index);
 categories[index][1].forEach((label,n)=>{
   const i=first+n;
   const b=button($('gifts'),label,()=>{
      if(selected===i)return $('enlarge').click();
      selectGift(i);
      b.scrollIntoView({block:'nearest',inline:'nearest',behavior:reduce?'instant':'smooth'})
   });
   b.dataset.item=i;b.setAttribute('aria-label',gifts[i][0]);b.setAttribute('aria-pressed',String(i===selected));
   const img=new Image();
   img.alt='';img.src=giftPreviews[i];b.prepend(img);
   // Upgrade each tile only after its larger image is ready. Never hide the
   // built-in preview while the network is unavailable or the category changes.
   const hi=new Image();
   hi.alt='';
   hi.onload=()=>{
     if(!b.isConnected)return;
     if(i<4){img.replaceWith(hi);return}
     const slot=document.createElement('span');slot.className='tile';
     hi.style.left=-(n%5)*100+'%';hi.style.top=n<5?'0':'-100%';
     slot.append(hi);img.replaceWith(slot)
   };
   hi.fetchPriority='low';
   const upgrade=()=>{if(b.isConnected)hi.src=i<4?pic(i,true):asset(index===2?'toys.webp':'thumb'+index+'.webp')};
   if(resume)setTimeout(upgrade,1100);else upgrade();
 });
}
$('enlarge').onclick=()=>{
  $('detailName').textContent=selected===-1?$('giftName').value.trim()||'神秘礼物':gifts[selected][0];
  if(selected>=0)giftImage($('detailPic'),selected,pic(selected));
  $('detail').showModal()
};
$('detail').onclick=e=>{if(e.target===$('detail')||e.target.closest('button'))$('detail').close()};
function slide(dir){
 const row=$('gifts');
 row.scrollBy({left:dir*(row.children[1].offsetLeft-row.children[0].offsetLeft)*3,behavior:reduce?'instant':'smooth'})
}
$('prevItems').onclick=()=>slide(-1);
$('nextItems').onclick=()=>slide(1);
function mountCatalog(){
 categories.forEach(([name],i)=>button($('categories'),name,()=>displayCategory(i)));
 displayCategory(2);selectGift(54)
}
const safePhoto=s=>typeof s==='string'&&s.length<=34000&&/^[wj][a-zA-Z0-9_-]+$/.test(s)&&((s[0]==='w'&&s.startsWith('wUklGR'))||s.startsWith('j_9j_'));
function fromPhoto(s){
 const part=s.slice(1).replaceAll('-','+').replaceAll('_','/');
 return 'data:image/'+(s[0]==='w'?'webp':'jpeg')+';base64,'+part+'='.repeat((4-part.length%4)%4)
}
// Re-encode only decoded pixels. The large version travels in the link, the small one in the QR code.
function packPhoto(img,budget,edge){
 const c=document.createElement('canvas'),x=c.getContext('2d',{alpha:false});
 const w=img.naturalWidth,h=img.naturalHeight;
 const webp=c.toDataURL('image/webp').startsWith('data:image/webp');
 let best='';
 for(let size=Math.min(edge,Math.max(w,h));size>=1;size=Math.floor(size*.77)){
   c.width=Math.max(1,Math.round(w*size/Math.max(w,h)));c.height=Math.max(1,Math.round(h*size/Math.max(w,h)));
   x.fillStyle='#fff9ee';x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality='high';x.drawImage(img,0,0,c.width,c.height);
   for(const q of (budget>3000?[.82,.64,.47]:[.61,.39,.22,.13])){
     const encoded=c.toDataURL(webp?'image/webp':'image/jpeg',q).split(',')[1];
     best=(webp?'w':'j')+encoded.replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
     if(best.length<=budget)return best;
   }
 }
 return best
}
$('upload').onclick=()=>$('imageFile').click();
$('imageFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file||processing)return;
 if(file.size>25*1024*1024)return notice('请选择 25 MB 以内的图片');
 if(!/^image\/(jpeg|jpg|png|webp|gif|avif|heic|heif|bmp)$/i.test(file.type))return notice('请选择照片或 JPG、PNG、WebP 图片');
 const path=URL.createObjectURL(file);processing=true;$('upload').disabled=true;$('upload').textContent='处理中…';
 try{
   const img=await image(path);
   if(!img.naturalWidth||!img.naturalHeight)throw Error();
   const large=packPhoto(img,24500,720);
   const reduced=await image(fromPhoto(large));
   const small=packPhoto(reduced,1100,150);
   if(!safePhoto(large)||!safePhoto(small))throw Error();
   upload={large,small};$('myPicture').src=fromPhoto(large);$('giftName').value='';selectGift(-1);
   $('removeImage').hidden=false;$('customGift').scrollIntoView({block:'nearest'});
 }catch{notice('图片读取失败，请换一张 JPG 或 PNG 照片')}
 finally{URL.revokeObjectURL(path);processing=false;$('upload').disabled=false;$('upload').textContent=upload?'换张图片':'上传图片'}
};
$('removeImage').onclick=()=>{
 upload=null;$('giftName').value='';$('myPicture').removeAttribute('src');$('upload').textContent='上传图片';
 $('removeImage').hidden=true;$('usePhoto').hidden=true;if(selected===-1)selectGift(firstItem(category))
};
$('usePhoto').onclick=()=>selectGift(-1);
function renderGift(v){
 const [, , ,id, ,description,customName,photo]=v;
 const name=id===-1?customName:gifts[id][0];
 one('#present h2').textContent=name;
 one('#present .sub').textContent=id===-1?'为你准备的独家惊喜':gifts[id][1];

 one('.prize').classList.toggle('square',id>=0);
 one('.prize').classList.toggle('photo',id===-1);
 giftImage($('surprise'),id,id===-1?fromPhoto(photo):pic(id));$('surprise').alt=name;
 $('dedication').hidden=!description;$('dedication').textContent=description?'写给'+description:'';
}

const back=document.createElement('button');back.className='ghost';back.id='back';back.hidden=true;document.body.append(back);
function notice(t){clearTimeout(noticeTimer);$('toast').textContent=t;noticeTimer=setTimeout(()=>$('toast').textContent='',2500)}
const cash=[20,50,100];
const tidy=s=>s.replace(/\s/g,'');
const texts=[sample[2],...writings.map(w=>w[1])].map(tidy);
// Only an explicit tap can play a recording attached by the sender.
const narrator=new Audio();
let runID=0;
function stop(){
 runID++;
 if(!narrator.paused)narrator.pause();
 speaking=false;update();voiceLabel()
}
narrator.onended=()=>{if(narrator.ended)stop()};
$('audition').onclick=$('speak').onclick=()=>{
 if(speaking)return stop();
 const note=scene==='editor'?myNote:current?.voice;
 if(note)playOriginal(note)
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});

// Voice notes stay on this device until the author chooses to generate a gift.
const noteAPI='https://north-post-7m3q.vibrantbasket4.chatgpt.site/api/voice';
let myNote=null,recSession=null,sendingNote=false;
const closeMic=s=>s?.getTracks().forEach(t=>t.stop());
const formatTime=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
function recordingUI(msg=''){
 const c=recSession;
 $('record').textContent=c?(c.live?'停止录音':c.finishing?'处理中…':'取消等待'):myNote?'重录':'录语音';
 $('record').disabled=!!c?.finishing||sendingNote;
 $('record').classList.toggle('live',!!c?.live);

 $('liveTime').hidden=!c; $('liveTime').textContent=msg;
 $('recordInfo').hidden=!!c||!(myNote||msg);
 $('recordStatus').textContent=msg||(myNote?'我的原声 · '+formatTime(myNote.duration):'');
 $('removeNote').hidden=!myNote||!!c;
 $('voiceHelp').hidden=!!c||!!myNote;
 $('saveNote').hidden=!myNote||!!c;
 $('voiceHint').hidden=!c&&!myNote;
 for(const id of ['create','preview','audition','removeNote','importNote'])$(id).disabled=!!c||sendingNote;
 $('create').textContent=sendingNote?'加密保存中…':'生成专属礼物';
 update()
}
function clearSession(c){
 clearInterval(c.timer);closeMic(c.stream);if(c===recSession)recSession=null;
}
function cancelRecording(){
 const c=recSession;if(!c)return;
 clearSession(c);if(c.recorder?.state==='recording')c.recorder.stop();
 recordingUI('录音已取消')
}
// Convert Safari AAC and Android Opus to the same mono WAV before sharing.
async function encodeNote(blob){
 if(blob.size>12000000)throw Error('long');
 const ctx=new (window.AudioContext||window.webkitAudioContext)();
 try{
  const buffer=await ctx.decodeAudioData(await blob.arrayBuffer());
  if(buffer.duration<.55)throw Error('short');
  if(buffer.duration>62)throw Error('long');
  const hz=16000,n=Math.min(60*hz,Math.ceil(buffer.duration*hz));
  const offline=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,n,hz);
  const source=offline.createBufferSource();source.buffer=buffer;source.connect(offline.destination);source.start();
  const samples=(await offline.startRendering()).getChannelData(0);
  let peak=0;for(const a of samples)peak=Math.max(peak,Math.abs(a));
  if(peak<.002)throw Error('quiet');
  const data=new ArrayBuffer(n*2+44),w=new DataView(data);
  const ascii=(pos,s)=>Array.from(s).forEach((ch,i)=>w.setUint8(pos+i,ch.charCodeAt(0)));
  ascii(0,'RIFF');w.setUint32(4,36+n*2,true);ascii(8,'WAVEfmt ');w.setUint32(16,16,true);w.setUint16(20,1,true);w.setUint16(22,1,true);
  w.setUint32(24,hz,true);w.setUint32(28,hz*2,true);w.setUint16(32,2,true);w.setUint16(34,16,true);
  ascii(36,'data');w.setUint32(40,2*n,true);
  const gain=Math.min(4,.93/peak);
  for(let i=0;i<n;i++)w.setInt16(44+2*i,Math.round(samples[i]*gain*32767*Math.min(1,i/90,(n-1-i)/120)),true);
  return {data,duration:Math.ceil(n/hz),src:noteURL(data)};
 }finally{ctx.close().catch(()=>{})}
}
const noteURL=data=>URL.createObjectURL(new Blob([data],{type:'audio/wav'}));
async function finishNote(c,blob){
 if(c!==recSession)return;
 clearInterval(c.timer);closeMic(c.stream);c.finishing=true;c.live=false;recordingUI('正在处理录音…');
 try{
  const note=await encodeNote(blob);
  if(c!==recSession){URL.revokeObjectURL(note.src);return}
  stop();if(myNote)URL.revokeObjectURL(myNote.src);myNote=note;clearSession(c);recordingUI()
 }catch(e){
  if(c!==recSession)return;
  clearSession(c);recordingUI(({short:'太短啦，请再多说一句',quiet:'没听到声音，请再录一次',long:'请选择 60 秒内的语音'})[e.message]||'无法读取，请重录或选择其他音频')
 }
}
$('record').onclick=async()=>{
 if(sendingNote)return;
 if(recSession){
  const c=recSession;
  if(!c.live)return cancelRecording();
  c.live=false;c.finishing=true;clearInterval(c.timer);recordingUI('正在保存…');
  if(c.recorder.state==='recording')c.recorder.stop();closeMic(c.stream);return
 }
 stop();
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){
  recordingUI('请用手机浏览器打开并允许麦克风，或选择录音文件');return
 }
 const c=recSession={};recordingUI('请允许使用麦克风');
 try{
  const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,channelCount:1},video:false});
  if(recSession!==c){closeMic(s);return}
  c.stream=s;const recorder=c.recorder=new MediaRecorder(s),chunks=[];
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  recorder.onerror=()=>{if(recSession===c){clearSession(c);recordingUI('录音中断，请重试')}};
  recorder.onstop=()=>finishNote(c,new Blob(chunks,{type:recorder.mimeType||chunks[0]?.type||'audio/mp4'}));
  recorder.start();c.live=true;const started=performance.now();
  recordingUI('正在录音  0:00 / 1:00');
  c.timer=setInterval(()=>{
   const seconds=Math.floor((performance.now()-started)/1000);
   if(seconds>=60){$('record').click();return}
   $('liveTime').textContent='正在录音  '+formatTime(seconds)+' / 1:00';
  },150)
 }catch{
  if(recSession===c){clearSession(c);recordingUI('麦克风不可用，请允许录音或选择录音文件')}
 }
};
$('saveNote').onclick=()=>{
 if(!myNote)return;
 const a=document.createElement('a');a.href=myNote.src;a.download='我的圣诞祝福'+'.'+ 'wav';a.click()
};
$('importNote').onclick=()=>$('voiceFile').click();
$('voiceFile').onchange=e=>{
 const file=e.target.files[0];e.target.value='';if(!file||recSession||sendingNote)return;
 stop();finishNote(recSession={},file)
};
$('removeNote').onclick=()=>{
 if(!myNote||recSession||sendingNote)return;
 stop();URL.revokeObjectURL(myNote.src);myNote=null;recordingUI()
};
window.addEventListener('pagehide',cancelRecording);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&recSession&&!recSession.finishing)cancelRecording()});
const asCode=bytes=>btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const asBytes=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),x=>x.charCodeAt(0));
const validTicket=t=>/^[a-z0-9]{8,11}-[a-f0-9-]{36}:[a-zA-Z0-9_-]{59}$/.test(t);
async function requestNote(path,options={}){
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),25000);
 try{
  const r=await fetch(noteAPI+path,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',...options,signal:abort.signal});
  if(!r.ok)throw Error('unavailable');
  return options.method==='POST'?await r.text():await r.arrayBuffer()
 }finally{clearTimeout(timer)}
}
async function sendNote(note){
 if(note.ticket&&Date.now()-note.savedAt<10*60*1000)return note.ticket;
 const bytes=crypto.getRandomValues(new Uint8Array(44));
 const key=await crypto.subtle.importKey('raw',bytes.slice(12),'AES-GCM',false,['encrypt']);
 const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,note.data);
 const id=await requestNote('',{method:'POST',headers:{'Content-Type':'text/plain'},body:encrypted});
 const ticket=id+':'+asCode(bytes);
 if(!validTicket(ticket))throw Error('invalid');
 note.ticket=ticket;note.savedAt=Date.now();return ticket
}
async function loadNote(note){
 if(note.loading||note.src)return;
 note.loading=true;note.failed=false;
 try{
  const [id,code]=note.ticket.split(':'),bytes=asBytes(code);
  const key=await crypto.subtle.importKey('raw',bytes.slice(12),'AES-GCM',false,['decrypt']);
  const sealed=await requestNote('/'+id);
  if(sealed.byteLength>1930000)throw Error();
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,sealed);
  note.src=noteURL(data)
 }catch{note.failed=true}
 finally{note.loading=false;if(current?.voice===note&&!speaking)voiceLabel()}
}
function voiceLabel(){
 const note=current?.voice;
 $('speak').textContent=note?.src?'听原声':note?.loading?'加载中…':'重试原声';
 $('speak').hidden=!note;
 $('letterVoice').hidden=!note;
 $('letterVoice').textContent=note?.failed?'原声加载失败或已过期，仍然可以读信。':'有一段专门录给你的祝福'
}
function playOriginal(note){
 if(!note.src){loadNote(note);voiceLabel();return}
 narrator.src=note.src;speaking=true;
 $('audition').textContent='停止试听';$('speak').textContent='停止播放';
 const here=++runID;
 narrator.play().catch(()=>{if(speaking&&here===runID&&narrator.paused){stop();notice('语音未播放，请再点一次')}})
}

function show(id){
 if(scene==='editor')cancelRecording();stop();epoch++;busy=false;$(scene).hidden=true;scene=id;$(id).hidden=false;$(id).scrollTop=0;$('shareHome').hidden=id!=='home'||['edit','share'].includes(source);
 document.body.classList.toggle('soft',!['home','present'].includes(id));
 back.hidden=source==='link'||['home','editor','share'].includes(id)&&!(id==='home'&&['edit','share'].includes(source));
 back.textContent=source==='share'?'返回分享':source==='edit'?'返回编辑':'回首页';
 $('music').hidden=['editor','share'].includes(id);
 if(!resume)$(id).querySelector('h2')?.focus({preventScroll:true});
}
function after(ms,cb){const e=epoch;setTimeout(()=>{if(e===epoch)cb()},reduce?20:ms)}
// A drooping wire with individual lights and suspended ornaments.
function garland(w,h) {
  const small = w < h, u = Math.min(h/820,w/(small?590:1200)), middle = w/2;
  let out = '<svg viewBox="0 0 '+w+' '+h+'"><defs><radialGradient id="halo"><stop stop-color="#ffca5b" stop-opacity=".76"/><stop offset="1" stop-color="#ff9225" stop-opacity="0"/></radialGradient></defs>';
  const y = x => u * (-11+53*(1-Math.pow(2*x/middle-1,2)));
  for(const flip of [false,true]){
    out += '<g transform="'+(flip?'translate('+w+' 0) scale(-1 1)':'')+'">';
    out += '<path d="M0 '+y(0)+'Q'+(middle/2)+' '+95*u+' '+middle+' '+y(0)+'" stroke="#a78047" stroke-width="'+2*u+'" fill="none"/>';
    const count = Math.ceil(middle/(66*u));
    for(let j=0;j<count;j++) {
      const x = (j+.5)*middle/count;
      if ((small && flip && x<72) || (!small && flip && x<98 && w<1000))continue;
      const color = ['#ffbe50','#ff6450','#fff3a6','#ffcd58'][j%4];
      out+='<g transform="translate('+x+' '+y(x)+') scale('+u+') rotate('+(j%2?10:-7)+')"><circle cy="11" r="25" fill="url(#halo)"/><rect x="-3.4" y="-2" width="6.8" height="8" rx="2" fill="#735332"/><ellipse cy="11" rx="4.8" ry="7.1" fill="'+color+'"/><ellipse cx="-1" cy="10" rx="2.4" ry="4.6" fill="#fffad0"/></g>';
    }
    for(const [i,p] of (small?[.43,.71]:[.22,.39,.54]).entries()){
      const x = middle*p, length = [65,35,13][i], size = [43,31,24][i];
      out+='<g transform="translate('+x+' '+y(x)+') scale('+u+')"><path d="M0 0V'+length+'" stroke="#efc373" stroke-width="1.4"/><g transform="translate(0 '+length+')">';
      if(i===1)out+='<rect x="-5" y="-2" width="10" height="8" rx="2" fill="#efa846"/><circle cy="20" r="16" fill="url(#berry)"/><path d="M-16 17Q0 26 16 17" stroke="#ffd879" fill="none" stroke-width="3"/>';
      else out+='<circle cy="'+size*.5+'" r="'+size+'" fill="url(#halo)"/><use href="#star" x="'+(-size/2)+'" width="'+size+'" height="'+size+'"/>';
      out+='</g></g>';
    }
    out+='</g>';
  }
  $('garland').innerHTML = out+'</svg>';
}

// Falling snow and the particles that burst from the lid and stars.
let W,H,flakes=[],pieces=[],last=0;
const snow=$('snow').getContext('2d'), fx=$('fx').getContext('2d');
function resize() {
  W = innerWidth; H = innerHeight;
  const ratio=Math.min(devicePixelRatio,2);
  for(const ctx of [snow,fx]) {
    ctx.canvas.width=W*ratio;ctx.canvas.height=H*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
  }
  garland(W,H);
  flakes=Array.from({length:Math.min(180,Math.round(W*H/5200)+35)},()=>({
    x:Math.random()*W,y:Math.random()*H,r:.5+Math.random()**2*2.9,s:Math.random()*6.28
  }));
  if(reduce) draw(0);
}
function burst(x,y,hearts=false,n=70) {
  if(reduce)return;
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2, v=Math.min(W,H)*(.25+.42*Math.random());
    pieces.push({x,y,dx:Math.cos(a)*v,dy:Math.sin(a)*v-H*.26,
      r:Math.random()*6+4,ttl:1.35+Math.random()*.7,angle:a,hearts,
      color:(hearts?['#ff947e','#ff4552','#ffce66']:['#f84240','#ffcc35','#fff09c','#46d6b2','#ff8f48'])[i%(hearts?3:5)]});
  }
}
function draw(t) {
  const dt=Math.min(.04,(t-last)/1000);last=t;
  snow.clearRect(0,0,W,H);
  snow.fillStyle='#d3a253';
  for(const f of flakes) {
    f.y+=dt*(13+f.r*12);
    f.x+=dt*(5+Math.sin(t/1600+f.s)*10);
    if(f.y>H+3)f.y=-4;
    if(f.x>W+5)f.x=-4;
    snow.globalAlpha=.28+.32*(1+Math.sin(t/1300+f.s));
    snow.beginPath();snow.arc(f.x,f.y,f.r,0,Math.PI*2);snow.fill();
  }
  fx.clearRect(0,0,W,H);
  pieces=pieces.filter(p=>p.ttl>0&&p.y<H+20);
  for(const p of pieces){
    p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=H*.93*dt;p.ttl-=dt;p.angle+=6*dt;
    fx.save();fx.globalAlpha=Math.min(1,Math.max(0,p.ttl*1.7));fx.translate(p.x,p.y);
    fx.fillStyle=p.color;
    if(p.hearts){
      fx.scale(p.r,p.r);fx.rotate(.35*Math.sin(p.angle));
      fx.beginPath();fx.moveTo(0,1);fx.bezierCurveTo(-2,-.4,-.65,-1.6,0,-.6);fx.bezierCurveTo(.65,-1.6,2,-.4,0,1);fx.fill();
    } else {
      fx.rotate(p.angle);fx.fillRect(-p.r*.5,-p.r,p.r*Math.cos(p.angle),p.r*1.6);
    }
    fx.restore();
  }
  if(!reduce)requestAnimationFrame(draw);
}
addEventListener('resize',resize);
resize();if(!reduce) requestAnimationFrame(draw);

// A small music box, started by the first user gesture.
let ctx,master,enabled=false,beat=0,timer;
const melody=[76,0,76,0,76,0,0,0,76,0,76,0,76,0,0,0,76,0,79,0,72,0,74,0,76,0,0,0,0,0,0,0,77,0,77,0,77,0,77,0,77,0,76,0,76,0,76,76,76,0,74,0,74,0,76,0,74,0,0,0,79,0,0,0];
function ring(midi,delay=0,volume=.1) {
  if(!ctx||!enabled)return;
  const at=ctx.currentTime+delay;
  for(const harmonic of [1,2,3.01]){
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.frequency.value=440*Math.pow(2,(midi-69)/12)*harmonic;
    gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(volume/(harmonic**2),at+.015);
    gain.gain.exponentialRampToValueAtTime(.0001,at+1.5/harmonic);
    osc.connect(gain);gain.connect(master);osc.start(at);osc.stop(at+1.6);
  }
}
function music() {
  if(!enabled)return;
  try {
    if(!ctx){
      ctx=new (window.AudioContext||window.webkitAudioContext)();
      master=ctx.createGain();master.connect(ctx.destination);
    }
    if(ctx.state==='suspended')ctx.resume();
    master.gain.value=1;
    if(!timer)timer=setInterval(()=>{
      if(speaking||document.hidden||busy)return;
      if(melody[beat])ring(melody[beat],0,.037);
      if(beat%8===0)ring([48,55,48,55,53,48,50,55][beat/8],0,.025);
      beat=(beat+1)%melody.length;
    },182);
  }catch{}
}
function chime(notes){music();notes.forEach((note,i)=>ring(note,i*.115,.085))}
$('music').onclick=()=>{
  enabled=!enabled;
  $('music').setAttribute('aria-pressed',String(enabled));
  $('music').setAttribute('aria-label',enabled?'关闭音乐':'开启音乐');
  if(enabled)music();
  else {clearInterval(timer);timer=null;if(master)master.gain.value=0}
};

function button(parent,label,handler){
 const el=document.createElement('button');el.type='button';el.textContent=label;el.onclick=handler;parent.append(el);return el;
}
function select(parent,i){Array.from($(parent).children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
function update(){
 $('audition').hidden=!myNote||!!recSession;
 $('audition').textContent='试听原声';
 $('count').textContent=$('msg').value.length+' / 160' }
for(const [i,[label,text]] of writings.entries())button($('templates'),label,()=>{stop();if(i!==4||texts.includes(tidy($('msg').value))||!$('msg').value.trim())$('msg').value=text;select('templates',i);update();if(i===4)$('msg').focus()});

if(!resume)sample[4].forEach((v,i)=>{
 const el=document.createElement('input');el.maxLength=4;el.placeholder=v;el.value=v;el.setAttribute('aria-label','星星'+(i+1));$('starFields').append(el)
});
$('msg').oninput=()=>{stop();select('templates',4);update()};
if(!resume)$('templates').firstChild.click();
let returnScene='home',editingFrom=source;
function editor(){
 returnScene=scene;editingFrom=source;
 if(!$('categories').childElementCount)mountCatalog();show('editor');
}
$('closeEdit').onclick=()=>{if(returnScene==='home')reset();else{source=editingFrom;show(returnScene)}};
$('editAgain').onclick=()=>{source='start';start();editor()};
function valid(v){
 const ok=(s,n)=>typeof s==='string'&&s.trim()&&s.length<=n;
 return Array.isArray(v)&&v.length>=5&&v.length<=8&&ok(v[0],12)&&ok(v[1],16)&&ok(v[2],160)&&Number.isInteger(v[3])&&v[3]>=-1&&v[3]<gifts.length&&(v[3]!==-1||(ok(v[6],14)&&safePhoto(v[7])))&&(v.length===5||typeof v[5]==='string'&&v[5].length<=36||v.length===6&&Array.isArray(v[5]))&&Array.isArray(v[4])&&v[4].length===4&&v[4].every(t=>ok(t,4));
}
function form(){
 if(recSession||sendingNote)return;
 for(const id of (myNote?['to','from']:['to','from','msg'])){
 const input=$(id);if(!input.value.trim()){notice({to:'请填写收礼人的昵称',from:'请填写你的署名',msg:'请写一句祝福'}[id]);input.focus();return}
 }
 const values=id=>Array.from($(id).children,x=>x.value.trim()||x.placeholder);
 if(processing)return notice('照片还在处理中，请稍等');
 const data=[$('to').value.trim(),$('from').value.trim(),$('msg').value.trim()||'点一下「听原声」，有一段话想亲口说给你听。',selected,values('starFields')];
 // Keep the legacy description slot empty so photo links retain their original format.
 if(selected===-1)data.push('',$('giftName').value.trim()||'神秘礼物',upload.large);
 if(myNote)data.voice=myNote;return data;
}
const toCode=v=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(v)))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
function decode(str){
 if(!str.startsWith('#s=')||str.length>38000)return;
 const [base,ticket]=str.split('~');str=base.replace(/^#s=m\./,'#s=');
 try{const v=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(str.slice(3).split('.')[0].replaceAll('-','+').replaceAll('_','/')),x=>x.charCodeAt(0))));if(v.length===7&&v[3]===-1)v.push(str.split('.')[1]);if(valid(v)){if(ticket&&validTicket(ticket))v.voice={ticket};return Array.isArray(v[5])?v.slice(0,5):v}}catch{}
}
function start(v,where='start'){
 current=v||sample;source=where;if(current.voice&&!current.voice.src)loadNote(current.voice);
 const [name,from,text,g]=current;
 const title=v?(name.length<=5?name+'的圣诞礼物':'圣诞礼物到了'):'圣诞礼物邮局';
 one('h1').classList.toggle('brand',!v);
 if(v)one('h1').textContent=title;
 else one('h1').innerHTML='<span>圣诞</span><i aria-hidden="true"></i><span>邮局</span>';one('h1').style.fontSize=title.length>6?'min('+(84/title.length)+'vw,7.8 * var(--h),78px)':'';
 one('#home .sub').textContent=v?(name.length<=5?'来自 '+from+' 的圣诞惊喜':'收件人 · '+name):'送一份藏着祝福的圣诞礼物';
 one('#unpack span').textContent=v?'拆开礼物':'定制圣诞礼物';
 $('try').hidden=!!v;
 renderGift(current);
 one('#letter h2').textContent=name+'，';one('#words p').textContent=text;$('signature').textContent=from;
 one('.owner').textContent=name+'专属';
 $('reread').textContent=where==='edit'?'去生成礼物':where==='share'?'返回分享':'我也要做';
 $('home').classList.remove('opening');show('home');
}
function reset(){if(location.hash)history.replaceState(null,'',location.pathname+location.search);start()}
back.onclick=()=>{if(source==='edit')show('editor');else if(source==='share')show('share');else reset()};
function openGift(){
 if(scene!=='home'||busy)return;
 busy=true;$('home').classList.add('opening');chime([72,76,79,84,88]);
 after(505,()=>{burst(W*.5,H*.5,false,92);chime([79,84,88,91])});
 after(1030,()=>{show('present');$('home').classList.remove('opening')});
}
$('parcel').onclick=$('try').onclick=()=>{if(source==='start')source='demo';openGift()};
$('unpack').onclick=()=>{if(!busy)source==='start'?editor():openGift()};
$('preview').onclick=()=>{const v=form();if(v)start(v,'edit')};
$('read').onclick=()=>{show('letter');chime([76,79,84])};
$('secret').onclick=()=>{
 $('stars').replaceChildren();$('guide').textContent='点亮四颗星，收下所有祝福';let n=0;
 for(const name of current[4]){
  const b=button($('stars'),'',()=>{
    if(b.disabled)return;b.disabled=true;b.querySelector('use').setAttribute('href','#heart');n++;
    const r=b.querySelector('svg').getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height/2,true,22);chime([72+3*n,79+3*n]);
    $('guide').textContent='收到了「'+name+'」！  '+n+' / 4';
    if(n===4)after(740,()=>{show('ticket');burst(W*.5,H*.45,true,70);chime([72,76,79,84,91])})
  });
  b.innerHTML='<svg viewBox="0 0 100 100"><use href="#star"/></svg><span></span>';b.lastChild.textContent=name;
 }
 show('wish');chime([79,84,88])
};
const packets=[...document.querySelectorAll('.packet')],labels=packets.map(b=>b.getAttribute('aria-label'));
let prizes=[],n=0;
function choose(){
 one('.choices').classList.remove('picked');
 packets.forEach((b,i)=>{
 b.classList.remove('chosen');b.disabled=b.classList.contains('used');b.firstElementChild.textContent=b.disabled?prizes[i]+'元':'开';b.setAttribute('aria-label',b.disabled?'已拆开 '+prizes[i]+'元':labels[i]);
 });
 $('roundHint').textContent=['第 1 次 · 三个红包都能拆','第 2 次 · 再选一个红包','第 3 次 · 拆开最后一个吧'][n];show('packets');chime([72,76,79,84])
}
$('draw').onclick=()=>{
 n=0;prizes=cash.slice();for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[prizes[i],prizes[j]]=[prizes[j],prizes[i]]}
 packets.forEach(b=>b.classList.remove('used'));choose()
};
$('nextDraw').onclick=choose;
packets.forEach((b,i)=>b.onclick=()=>{
 if(b.disabled||busy||scene!=='packets')return;
 busy=true;packets.forEach(t=>t.disabled=true);b.classList.add('chosen');one('.choices').classList.add('picked');chime([79,83,86]);
 after(640,()=>{
  n++;b.classList.add('used');const unit=document.createElement('span');unit.textContent='元';$('amount').replaceChildren(String(prizes[i]),unit);
  one('#reward h2').textContent=n===3?'圣诞快乐！':'收到一份小惊喜！';
  one('.money p').textContent='第 '+n+' 个现金红包';one('.pocket p').textContent='游戏模拟金额 · 不可提现';
  $('nextDraw').hidden=n===3;one('#nextDraw span').textContent=n===1?'再抽一个':'拆最后一个';
  one('#reward .nav').hidden=n<3;show('reward');chime([72,76,79]);burst(W*.5,H*.43,false,prizes[i]===100?130:85)
 })
});
$('again').onclick=()=>{if(source==='demo')reset();else start(current,source)};
$('reread').onclick=()=>{if(source==='edit')share(current);else if(source==='share')show('share');else{reset();editor()}};
let url='',shared,posterHero,serial=0;
function embeddedImage(key){
 const css=getComputedStyle(document.documentElement).getPropertyValue(key).trim();
 return image(css.slice(4,-1).replaceAll('"',''))
}
function image(src){return new Promise((yes,no)=>{const a=new Image();a.onload=()=>yes(a);a.onerror=no;a.src=src})}
async function poster(v,link,num){
 // The poster can be generated even if the high-resolution art never arrives.
 const [hero,bow]=await Promise.all([posterHero||embeddedImage('--hero-small'),embeddedImage('--circlet')]);
 if(num!==serial)return;
 const c=$('poster'),x=c.getContext('2d');
 const q=qrcode(0,'M');q.addData(link);q.make();
 const N=q.getModuleCount(),scale=Math.floor(488/(N+8)),side=(N+8)*scale;
 x.fillStyle='#fff';x.fillRect(0,0,900,1200);
 x.fillStyle='#fcf8f0';x.fillRect(0,680,900,520);
 x.textAlign='center';x.fillStyle='#a87d44';x.font='600 39px sans-serif';
 x.fillText('圣诞',365,86);x.fillText('邮局',535,86);x.drawImage(bow,404,18,92,92);
 x.font='bold 55px sans-serif';x.fillStyle='#644026';x.fillText('送给 '+v[0],450,176,790);
 x.drawImage(hero,90,195,720,480);
 x.textAlign='left';x.fillStyle='#b73321';x.font='900 50px sans-serif';x.fillText('圣诞快乐！',48,863,310);
 x.fillStyle='#643121';x.font='bold 32px sans-serif';x.fillText('扫码拆开礼物',52,941);x.font='28px sans-serif';x.fillText('来自 '+v[1],52,1030,305);
 const X=634-Math.floor(side/2),Y=940-Math.floor(side/2);
 x.fillStyle='white';x.fillRect(X,Y,side,side);x.fillStyle='#06183a';
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(q.isDark(i,j))x.fillRect(X+(j+4)*scale,Y+(i+4)*scale,scale,scale);
 $('posterImage').src=c.toDataURL('image/png');$('posterImage').hidden=false;$('posterStatus').hidden=true;$('save').hidden=false;$('saveTip').hidden=false
}
async function share(v){
 if(sendingNote)return;
 if(v.voice){
  const here=epoch;
  stop();sendingNote=true;recordingUI('正在加密保存原声…');
  try{await sendNote(v.voice)}
  catch{notice('语音保存失败，请重试或点「保存录音」单独发送');return}
  finally{sendingNote=false;recordingUI()}
  if(here!==epoch)return;
 }
 shared=v;
 const photo=v[3]===-1;
 const suffix=v.voice?'~'+v.voice.ticket:'';
 const root=location.origin+location.pathname.replace(/make[.]html$/,'')+'?v=arc54'+'#s='+toCode(photo?v.slice(0,7):v);
 url=root+(photo?'.'+v[7]:'')+suffix;
 let scanLink=root;
 if(photo){
   let mini=upload.small;
   if(mini.length+root.length+suffix.length+1>2050)mini=packPhoto($('myPicture'),2048-root.length-suffix.length,112);
   scanLink+='.'+mini;
 }
 $('saveTip').textContent=photo?'贺卡扫码看缩略图，复制完整链接看清晰版。链接较长，建议同时保存贺卡。':'长按保存礼物卡，扫码就能拆礼物';
 scanLink+=suffix;
 if(v.voice)$('saveTip').textContent='原声已附上，扫码或打开链接就能听，有效期 30 天。'+(photo?'扫码看缩略图。':'');
 $('url').value=url;$('url').hidden=true;
 $('posterStatus').hidden=false;$('posterStatus').textContent='正在制作礼物卡…';$('posterImage').hidden=$('save').hidden=$('saveTip').hidden=true;
 $('native').hidden=!navigator.share;
 show('share');const num=++serial;
 poster(v,scanLink,num).catch(()=>{if(num===serial)$('posterStatus').textContent='礼物卡没能加载，可以复制链接发送。'});
}
$('letterForm').onsubmit=e=>{e.preventDefault();const v=form();if(v)share(v)};
$('playMine').onclick=()=>start(shared,'share');
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(url);notice('链接已复制，发给收礼人就好啦')}catch{
 $('url').hidden=false;$('url').select();$('url').setSelectionRange(0,url.length);
 try{if(document.execCommand('copy'))return notice('链接已复制')}catch{}
 notice('长按下方链接即可复制')
 }
};
$('url').onclick=()=>$('url').select();
$('save').onclick=()=>{const a=document.createElement('a');a.href=$('posterImage').src;a.download='圣诞礼物卡.png';a.click();notice('也可以长按礼物卡保存图片')};
$('native').onclick=async()=>{try{await navigator.share({title:'你收到一份圣诞礼物',url})}catch(e){if(e.name!=='AbortError')notice('可复制链接后分享')}};
function boot(){const v=decode(location.hash);start(v,v?'link':'start');if(location.hash&&!v)notice('礼物链接不完整，请重新打开完整链接')}
window.addEventListener('hashchange',boot);if(!resume)boot();
if(source==='start'&&!location.hash&&true)editor();

if(resume){const finish=resume;resume=null;finish();delete window.resumeEditor}

function loadHero(){image(asset('velvet.webp')).then(img=>{
 posterHero=img;document.documentElement.style.setProperty('--hero','url('+asset('velvet.webp')+')')
}).catch(()=>{})}
if(scene==='editor')setTimeout(loadHero,4200);else loadHero();
$('shareHome').onclick=async()=>{
 const url=location.href;
 try{
  if(navigator.share)return await navigator.share({title:document.title,url});
  await navigator.clipboard.writeText(url);notice('链接已复制')
 }catch(e){if(e.name!=='AbortError')notice('请用浏览器的分享按钮')}
};
