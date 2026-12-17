/* Chaat Da Chaska · opening animation
   Logo draws in -> brand name appears letter by letter -> tagline -> the page opens through a closing "iris".
   Shows once per browser tab session (so locking/reloading the admin does not replay it). Tap / key = skip.
   Add ?splash to any address to force it again. Used by admin.html, billdesk.html and counter.html. */
(function(){
 'use strict';
 var de=document.documentElement,force=/[?&]splash\b/.test(location.search);
 try{if(!force&&sessionStorage.getItem('cc_splash')==='1')return}catch(e){}
 try{sessionStorage.setItem('cc_splash','1')}catch(e){}

 var path=location.pathname.toLowerCase(),
  label=/admin/.test(path)?'Admin Console':/billdesk/.test(path)?'Bill Desk':'Billing Counter',
  sub=/admin/.test(path)?'Opening secure login…':'Getting the counter ready…',
  reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,
  T_EXIT=reduce?1100:4100;

 var css='\
@font-face{font-family:"CCSplash";src:url(rozha.woff) format("woff");font-weight:400;font-display:block}\
html.cc-lock,html.cc-lock body{overflow:hidden!important}\
#ccSplash{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;overflow:hidden;color:#fff7e6;\
 background:radial-gradient(120% 90% at 50% 38%,#a21a30 0%,#7a1022 38%,#3b050f 100%);clip-path:circle(150% at 50% 42%);cursor:pointer;\
 font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-tap-highlight-color:transparent}\
#ccSplash.out{animation:ccIris .9s cubic-bezier(.7,0,.25,1) forwards}\
@keyframes ccIris{to{clip-path:circle(0% at 50% 42%)}}\
#ccSplash .cc-dots{position:absolute;inset:0;opacity:.5;background-image:radial-gradient(rgba(240,183,58,.28) 1.4px,transparent 1.6px);background-size:26px 26px;\
 -webkit-mask-image:radial-gradient(70% 60% at 50% 45%,#000 0%,transparent 100%);mask-image:radial-gradient(70% 60% at 50% 45%,#000 0%,transparent 100%)}\
#ccSplash .cc-rays{position:absolute;left:50%;top:42%;width:170vmax;height:170vmax;margin:-85vmax 0 0 -85vmax;opacity:0;\
 background:repeating-conic-gradient(from 0deg,rgba(240,183,58,.12) 0 5deg,transparent 5deg 18deg);\
 -webkit-mask-image:radial-gradient(closest-side,#000 0%,transparent 62%);mask-image:radial-gradient(closest-side,#000 0%,transparent 62%);\
 animation:ccFade 1.6s .1s forwards,ccSpin 60s linear infinite}\
@keyframes ccSpin{to{transform:rotate(360deg)}}@keyframes ccFade{to{opacity:1}}\
#ccSplash .cc-glow{position:absolute;left:50%;top:42%;width:520px;height:520px;margin:-260px 0 0 -260px;border-radius:50%;\
 background:radial-gradient(circle,rgba(255,196,80,.34),transparent 66%);opacity:0;animation:ccFade 1.4s .2s forwards,ccBreath 3.2s 1.4s ease-in-out infinite}\
@keyframes ccBreath{50%{transform:scale(1.18);opacity:.75}}\
#ccSplash .cc-fl{position:absolute;bottom:-60px;opacity:0;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35));animation:ccRise linear infinite;pointer-events:none}\
@keyframes ccRise{0%{transform:translate(0,0) rotate(0);opacity:0}12%{opacity:.5}50%{transform:translate(18px,-55vh) rotate(160deg)}88%{opacity:.4}100%{transform:translate(-14px,-115vh) rotate(330deg);opacity:0}}\
#ccSplash .cc-stage{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 18px;margin-top:-2vh}\
#ccSplash .cc-emblem{position:relative;width:176px;height:176px;display:grid;place-items:center;margin-bottom:22px}\
#ccSplash .cc-emblem svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);overflow:visible}\
#ccSplash .cc-ring{fill:none;stroke:#f0b73a;stroke-width:3;stroke-linecap:round;stroke-dasharray:530;stroke-dashoffset:530;animation:ccDraw 1.5s .25s cubic-bezier(.6,.05,.2,1) forwards;filter:drop-shadow(0 0 6px rgba(240,183,58,.8))}\
#ccSplash .cc-ring2{fill:none;stroke:rgba(255,226,160,.45);stroke-width:1;stroke-dasharray:3 7;opacity:0;animation:ccFade 1s 1.3s forwards;transform-origin:50% 50%;animation-name:ccFade,ccSpin;animation-duration:1s,26s;animation-delay:1.3s,1.3s;animation-iteration-count:1,infinite;animation-timing-function:ease,linear;animation-fill-mode:forwards,none}\
@keyframes ccDraw{to{stroke-dashoffset:0}}\
#ccSplash .cc-logo{width:140px;height:140px;border-radius:50%;object-fit:cover;background:#fffdf7;opacity:0;transform:scale(.2) rotate(-200deg);\
 box-shadow:0 0 0 4px rgba(255,247,230,.9),0 0 0 7px rgba(224,162,27,.9),0 18px 50px rgba(0,0,0,.55),0 0 70px rgba(255,190,70,.45);\
 animation:ccPop 1.15s .55s cubic-bezier(.2,1.25,.35,1) forwards}\
@keyframes ccPop{60%{opacity:1}to{opacity:1;transform:scale(1) rotate(0)}}\
#ccSplash .cc-shine{position:absolute;width:140px;height:140px;border-radius:50%;overflow:hidden;pointer-events:none}\
#ccSplash .cc-shine:after{content:"";position:absolute;top:-20%;bottom:-20%;width:38%;left:-60%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);animation:ccShine 1.1s 1.75s ease-out forwards}\
@keyframes ccShine{to{left:140%}}\
#ccSplash .cc-sp{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:#ffd36b;box-shadow:0 0 10px 2px rgba(255,200,80,.9);opacity:0;animation:ccBurst .95s 1.45s cubic-bezier(.1,.7,.3,1) forwards}\
@keyframes ccBurst{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(.2)}}\
#ccSplash .cc-brand{display:flex;flex-wrap:wrap;justify-content:center;gap:0 .32em;font:400 clamp(34px,9.2vw,64px)/1.1 "CCSplash","Rozha One",Georgia,serif;color:#ffe9b0;\
 text-shadow:0 2px 0 #b9770b,0 6px 22px rgba(0,0,0,.55),0 0 28px rgba(255,190,70,.35);perspective:600px}\
#ccSplash .cc-w{display:inline-flex;white-space:nowrap}\
#ccSplash .cc-c{display:inline-block;opacity:0;transform:translateY(34px) scale(.6) rotateX(70deg);filter:blur(9px);animation:ccLetter .75s cubic-bezier(.2,.9,.25,1.2) forwards;animation-delay:calc(1.55s + var(--i)*.06s)}\
@keyframes ccLetter{to{opacity:1;transform:none;filter:blur(0)}}\
#ccSplash .cc-flourish{display:flex;align-items:center;gap:10px;margin:14px 0 12px;opacity:0;animation:ccFade .6s 2.55s forwards}\
#ccSplash .cc-flourish i{display:block;height:2px;width:0;background:linear-gradient(90deg,transparent,#f0b73a);border-radius:2px;animation:ccLine .9s 2.55s cubic-bezier(.2,.8,.2,1) forwards}\
#ccSplash .cc-flourish i:last-child{background:linear-gradient(270deg,transparent,#f0b73a)}\
#ccSplash .cc-flourish b{width:11px;height:11px;background:#f0b73a;transform:rotate(45deg) scale(0);border-radius:2px;box-shadow:0 0 12px rgba(240,183,58,.9);animation:ccDia .6s 2.65s cubic-bezier(.2,1.6,.4,1) forwards}\
@keyframes ccLine{to{width:clamp(50px,16vw,110px)}}@keyframes ccDia{to{transform:rotate(45deg) scale(1)}}\
#ccSplash .cc-tag{font-size:clamp(15px,4.2vw,21px);letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:#ffdca0;opacity:0;transform:translateY(12px);animation:ccUp .7s 2.75s ease-out forwards}\
@keyframes ccUp{to{opacity:1;transform:none}}\
#ccSplash .cc-mood{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:18px}\
#ccSplash .cc-mood span{display:inline-flex;align-items:center;gap:7px;padding:7px 14px;border-radius:999px;font-size:14px;font-weight:600;color:#fff7e6;\
 background:rgba(255,255,255,.1);border:1px solid rgba(255,225,160,.35);backdrop-filter:blur(4px);opacity:0;transform:translateY(14px) scale(.85);animation:ccChip .55s cubic-bezier(.2,1.4,.4,1) forwards;animation-delay:calc(3.05s + var(--k)*.17s)}\
#ccSplash .cc-mood span:before{content:"";width:9px;height:9px;border-radius:50%;background:var(--d);box-shadow:0 0 9px var(--d)}\
@keyframes ccChip{to{opacity:1;transform:none}}\
#ccSplash .cc-page{margin-top:26px;font-size:12.5px;letter-spacing:.32em;text-transform:uppercase;color:#f0b73a;opacity:0;animation:ccFade .6s 3.4s forwards}\
#ccSplash .cc-bar{position:absolute;left:50%;bottom:9vh;width:min(260px,58vw);transform:translateX(-50%);text-align:center;font-size:12px;color:#ecc98a;opacity:0;animation:ccFade .5s 2.4s forwards}\
#ccSplash .cc-bar i{display:block;height:4px;border-radius:4px;margin-bottom:9px;background:rgba(255,255,255,.14);overflow:hidden}\
#ccSplash .cc-bar i:after{content:"";display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#f0b73a,#ffe08a);box-shadow:0 0 10px rgba(240,183,58,.9);animation:ccLoad '+((T_EXIT-2400)/1000)+'s 2.4s cubic-bezier(.35,.1,.3,1) forwards}\
@keyframes ccLoad{to{width:100%}}\
#ccSplash .cc-skip{position:absolute;right:16px;bottom:14px;font-size:11.5px;color:rgba(255,235,200,.55);letter-spacing:.08em}\
/* quiet version for people who turned animations off */\
@media(prefers-reduced-motion:reduce){#ccSplash *{animation-duration:.01s!important;animation-delay:0s!important}#ccSplash .cc-logo{opacity:1;transform:none}#ccSplash .cc-c,#ccSplash .cc-tag,#ccSplash .cc-mood span,#ccSplash .cc-page,#ccSplash .cc-flourish,#ccSplash .cc-bar{opacity:1;transform:none;filter:none}}\
/* the page itself arrives after the curtain: header drops in, content rises, login card pops up */\
html.cc-wait body>header{opacity:0;transform:translateY(-22px)}\
html.cc-wait nav.tabs,html.cc-wait .app,html.cc-wait .page.view,html.cc-wait main{opacity:0;transform:translateY(22px)}\
html.cc-wait #gate .box{opacity:0;transform:translateY(34px) scale(.94)}\
html.cc-in body>header,html.cc-in nav.tabs,html.cc-in .app,html.cc-in .page.view,html.cc-in main{transition:opacity .7s ease,transform .8s cubic-bezier(.2,.9,.25,1)}\
html.cc-in nav.tabs{transition-delay:.12s}html.cc-in .app,html.cc-in .page.view,html.cc-in main{transition-delay:.24s}\
html.cc-in #gate .box{transition:opacity .7s .15s ease,transform .9s .15s cubic-bezier(.2,1.2,.3,1)}';

 var st=document.createElement('style');st.id='ccSplashCss';st.textContent=css;(document.head||de).appendChild(st);

 /* build the scene */
 var el=document.createElement('div');el.id='ccSplash';el.setAttribute('role','presentation');
 var words=['Chaat','Da','Chaska'],i=0,brand='';
 words.forEach(function(w){brand+='<span class="cc-w">'+w.split('').map(function(ch){return '<span class="cc-c" style="--i:'+(i++)+'">'+ch+'</span>'}).join('')+'</span>'});
 var bits=['🥟','🌶️','🍋','🥔','🌿','🥟','✨','🌶️','🍋','🥟','🌿','✨','🥔','🥟'],fl='';
 bits.forEach(function(b,n){var l=4+(n*7.1)%92,s=18+(n*5)%18,d=6+(n*1.3)%5,dl=(n*0.37)%3.2;
  fl+='<span class="cc-fl" style="left:'+l.toFixed(1)+'%;font-size:'+s+'px;animation-duration:'+d.toFixed(1)+'s;animation-delay:'+dl.toFixed(2)+'s">'+b+'</span>'});
 var sp='';for(var a=0;a<14;a++){var ang=a/14*Math.PI*2,r=96+(a%2)*34;sp+='<i class="cc-sp" style="--x:'+Math.round(Math.cos(ang)*r)+'px;--y:'+Math.round(Math.sin(ang)*r)+'px"></i>'}
 el.innerHTML='<div class="cc-dots"></div><div class="cc-rays"></div><div class="cc-glow"></div>'+fl+
  '<div class="cc-stage"><div class="cc-emblem"><svg viewBox="0 0 176 176" aria-hidden="true"><circle class="cc-ring2" cx="88" cy="88" r="84"/><circle class="cc-ring" cx="88" cy="88" r="84"/></svg>'+
  '<img class="cc-logo" src="logo.png" alt="Chaat Da Chaska"><span class="cc-shine"></span>'+sp+'</div>'+
  '<h1 class="cc-brand" style="margin:0" aria-label="Chaat Da Chaska">'+brand+'</h1>'+
  '<div class="cc-flourish"><i></i><b></b><i></i></div>'+
  '<div class="cc-tag">Har Bite Mein Desi Delight!</div>'+
  '<div class="cc-mood"><span style="--k:0;--d:#f0b73a">Kuch Meetha</span><span style="--k:1;--d:#ef5a4a">Kuch Teekha</span><span style="--k:2;--d:#46c58a">Kuch Khatta</span></div>'+
  '<div class="cc-page">'+label+'</div></div>'+
  '<div class="cc-bar"><i></i>'+sub+'</div><div class="cc-skip">Tap to skip</div>';

 de.classList.add('cc-lock','cc-wait');
 de.appendChild(el);
 try{var im=new Image();im.src='logo.png'}catch(e){}

 var done=false,t1,t2;
 function finish(){
  if(done)return;done=true;clearTimeout(t1);clearTimeout(t2);
  el.classList.add('out');
  de.classList.add('cc-in');
  setTimeout(function(){de.classList.remove('cc-wait')},260);  // page starts arriving as the iris closes
  var end=function(){if(el.parentNode)el.parentNode.removeChild(el);de.classList.remove('cc-lock');
   setTimeout(function(){de.classList.remove('cc-in');if(st.parentNode)st.parentNode.removeChild(st)},1600);
   try{var p=document.getElementById('lPw');if(p&&!document.getElementById('gate').classList.contains('hide'))p.focus({preventScroll:true})}catch(e){}};
  el.addEventListener('animationend',function h(ev){if(ev.animationName==='ccIris'){el.removeEventListener('animationend',h);end()}});
  setTimeout(end,1500)};
 el.addEventListener('click',finish);
 addEventListener('keydown',function k(e){if(!done){finish();removeEventListener('keydown',k)}});
 t1=setTimeout(finish,T_EXIT);
 // safety: never trap the screen if something odd happens
 t2=setTimeout(function(){done=false;finish()},T_EXIT+6000);
})();
