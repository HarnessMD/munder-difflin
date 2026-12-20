/* Corkboard pop up. Two parts, first copied from the approved round 3 design
   (blog-r3/index.html): the minimise only state machine, then the feature stage.
   3 Dec 2026 (founder): opens earlier (20% of the article or 10 seconds), one tab
   per feature with the landing's own drawing, and on phones the main button goes
   to the landing page (the Copy link button and its handler are gone).
   Storage key: md_blog_ad_minimised. */

/* The pop up. States: hidden, open, min (and off, a review switch only: #ad=off).
   Never opens on page load: it opens at 20% of the article or after 10 seconds, whichever comes first
   (founder, 3 Dec 2026; was 35% or 25 seconds).
   Readers can only minimise it. Once minimised, every later page view starts minimised, for good.
   13 Dec 2026 (founder): closing must work whatever fails to load. The X, the grab bar, the swipe and Esc
   are wired as soon as this deferred script runs, before window load and before anything else here, and
   the download button set up runs after them in its own try. When it opens is unchanged: the 20% and
   10 second rule still starts at window load. */
(function(){
  'use strict';
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var html=document.documentElement,ad=$('#mdad'),card=$('#adCard'),tab=$('#adTab');
  if(!ad||!card||!tab)return;
  var scroller=$('.ad-scroll',card);
  var KEY='md_blog_ad_minimised';
  function get(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
  function remember(){try{localStorage.setItem(KEY,'1')}catch(e){}}
  function closeMenus(){$$('.dl-menu').forEach(function(m){m.hidden=true});$$('.dl-more').forEach(function(b){b.setAttribute('aria-expanded','false')})}

  var state=ad.getAttribute('data-state')||'hidden';
  function setState(s,o){
    o=o||{};state=s;ad.setAttribute('data-state',s);
    tab.setAttribute('aria-expanded',String(s==='open'));
    card.setAttribute('aria-hidden',String(s!=='open'));
    if(s==='open')card.removeAttribute('inert');else card.setAttribute('inert','');
    if(s==='min')tab.removeAttribute('tabindex');else tab.setAttribute('tabindex','-1');
    card.style.removeProperty('--drag');
    if(s==='open'&&o.focus)setTimeout(function(){var f=$$('.dl-main,.ph-main',card).filter(function(x){return x.offsetParent})[0];if(f)f.focus();else card.focus()},60);
    if(s==='min'&&o.focus)setTimeout(function(){tab.focus()},60);
    if(s==='min'&&o.remember)remember();
    if(s!=='open')closeMenus();
  }
  function minimise(){var had=card.contains(document.activeElement);setState('min',{remember:true,focus:had})}

  /* closing: first, and before window load */
  $$('#adMin,.ad-grab',ad).forEach(function(b){b.addEventListener('click',minimise)});
  tab.addEventListener('click',function(){setState('open',{focus:true})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&state==='open')minimise()});

  /* phones: swipe the sheet down to minimise */
  var sy=null,dy=0;
  card.addEventListener('touchstart',function(e){if(state!=='open')return;if(scroller&&scroller.scrollTop>0&&!e.target.closest('.ad-grab'))return;sy=e.touches[0].clientY;dy=0;card.style.transition='none'},{passive:true});
  card.addEventListener('touchmove',function(e){if(sy===null)return;dy=Math.max(0,e.touches[0].clientY-sy);card.style.setProperty('--drag',dy+'px')},{passive:true});
  card.addEventListener('touchend',function(){if(sy===null)return;card.style.transition='';sy=null;if(dy>64)minimise();else card.style.removeProperty('--drag')});

  /* the download button: after closing is wired, and never able to stop it */
  try{
    var ua=navigator.userAgent,plat='';
    try{plat=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||''}catch(e){}
    var OS=/Win/i.test(plat+' '+ua)?'win':(/Linux|X11|CrOS/i.test(plat+' '+ua)&&!/Android/i.test(ua))?'linux':'mac';
    var NAME={mac:'Mac',win:'Windows',linux:'Linux'};
    $$('[data-dl-label]').forEach(function(l){if(l.closest('.dl-main')||l.closest('.uc-acts'))l.textContent='Download for '+NAME[OS]});
    $$('.dl-menu a[data-os]').forEach(function(a){if(a.getAttribute('data-os')===OS)a.setAttribute('aria-current','true')});
    $$('[data-dl-split]').forEach(function(sp){
      var more=$('.dl-more',sp),menu=$('.dl-menu',sp);
      if(more&&menu)more.addEventListener('click',function(){var o=menu.hidden;menu.hidden=!o;more.setAttribute('aria-expanded',String(o))});
    });
  }catch(e){}

  /* opening: unchanged, from window load */
  function onLoad(){
    var phone=function(){return html.classList.contains('ua-phone')||window.matchMedia('(max-width: 640px)').matches};
    $$('.nav-dl').forEach(function(a){a.addEventListener('click',function(e){if(phone()&&state!=='off'){e.preventDefault();setState('open',{focus:true})}})});

    var armed=false,timer=0,waiting=false;
    /* 19 Dec 2026: a page may hold the opening while something must not be covered (a post's pinned scroll
       scene sets data-ad-hold on <html>). It then opens as soon as the hold ends. No other page sets it. */
    function held(){return html.hasAttribute('data-ad-hold')}
    function fire(){if(!armed)return;if(held()){waiting=true;return}waiting=false;armed=false;clearTimeout(timer);window.removeEventListener('scroll',check);setState('open')}
    if(window.MutationObserver)new MutationObserver(function(){if(waiting&&!held())fire()}).observe(html,{attributes:true,attributeFilter:['data-ad-hold']});
    function check(){
      var art=$('article'),f;
      if(html.getAttribute('data-view')==='index'||!art||!art.offsetParent){var dh=document.documentElement.scrollHeight-innerHeight;f=dh>0?scrollY/dh:0}
      else{var r=art.getBoundingClientRect();f=(innerHeight*0.5-r.top)/r.height}
      if(f>=0.20)fire();
    }
    function arm(){armed=true;timer=setTimeout(fire,10000);window.addEventListener('scroll',check,{passive:true})}
    function boot(){
      var h;try{h=new URLSearchParams(location.hash.slice(1)).get('ad')}catch(e){h=null}
      armed=false;clearTimeout(timer);window.removeEventListener('scroll',check);
      if(h==='open'){setTimeout(function(){setState('open')},40);return}
      if(h==='min'){setState('min');return}
      if(h==='off'){setState('off');return} /* review switch only */
      if(get()){setState('min');return}
      if(state==='hidden')arm();
    }
    window.addEventListener('hashchange',function(){var h;try{h=new URLSearchParams(location.hash.slice(1)).get('ad')}catch(e){h=null}if(h)boot()});
    setState('hidden');boot();
  }
  if(document.readyState==='complete')onLoad();else window.addEventListener('load',onLoad);
})();

/* The feature stage. Loads nothing until the pop up first opens.
   Plays the landing's own drawing (or, for Simulations, the landing's recording) for the
   chosen tab, then moves to the next one; a click holds the tab and replays it.
   Under reduced motion it shows posters only. Pauses whenever the pop up is not open.
   #pt=N previews a tab (0 Remote office, 1 Webhooks, 2 Cloud Office, 3 Teams, 4 Simulations). */
window.addEventListener('load',function(){
  'use strict';
  var ad=document.getElementById('mdad'),stage=document.getElementById('adStage'),panel=document.getElementById('adPanel');
  if(!ad||!stage||!panel)return;
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var html=document.documentElement,list=ad.querySelector('.ad-pts');
  var tabs=$$('.pt',list),imgs=$$('.pp',stage),feats=$$('.ad-feat',panel);
  var f=stage.querySelector('.pf'),v=stage.querySelector('.pv'),site=ad.querySelector('.ad-site');
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone=function(){return html.classList.contains('ua-phone')||matchMedia('(max-width: 640px)').matches};
  var cur=0,held=false,timer=0,booted=false,ready=false;
  function vid(){return tabs[cur].dataset.kind==='video'}
  function say(m){try{f.contentWindow.postMessage({md:m},'*')}catch(e){}}
  function open(){return ad.getAttribute('data-state')==='open'}
  function orient(){list.setAttribute('aria-orientation',!phone()&&matchMedia('(min-width: 961px)').matches?'vertical':'horizontal')}
  function clip(){if(phone())return '/media/sim-switch-960.mp4';return v.canPlayType('video/mp4; codecs="av01.0.08M.08"')?'/media/sim-switch-1600-av1.mp4':'/media/sim-switch-1600.mp4'}
  function show(i,byHand){
    cur=i;clearTimeout(timer);ready=false;stage.classList.remove('live');
    var t=tabs[i];
    tabs.forEach(function(x,j){x.setAttribute('aria-selected',String(j===i));x.classList.remove('run');x.tabIndex=j===i?0:-1});
    imgs.forEach(function(im,j){im.classList.toggle('on',j===i)});
    feats.forEach(function(x,j){x.hidden=j!==i});
    panel.setAttribute('aria-labelledby',t.id);
    stage.setAttribute('data-kind',t.dataset.kind);
    if(site)site.href=site.dataset.base+'#'+t.dataset.sec;
    if(byHand)held=true;
    try{v.pause()}catch(e){}
    if(RM){f.removeAttribute('src');return}
    if(t.dataset.kind==='video'){
      f.removeAttribute('src');
      if(!v.getAttribute('src'))v.src=clip();
      try{v.currentTime=0}catch(e){}
      ready=true;run();
    }else{
      f.src='/art/pixel4/'+t.dataset.id+'.html?embed='+t.dataset.id+'&end='+t.dataset.end;
    }
  }
  function next(){
    if(!held){show((cur+1)%tabs.length);return}
    var t=tabs[cur];
    if(vid()){try{v.currentTime=0}catch(e){}}else say('restart');
    t.classList.remove('run');void t.offsetWidth;run();
  }
  function run(){
    if(!ready||!open())return;
    var t=tabs[cur];
    if(vid()){var p=v.play();if(p&&p.catch)p.catch(function(){})}else{say('play');stage.classList.add('live')}
    t.style.setProperty('--dur',t.dataset.end+'s');void t.offsetWidth;t.classList.add('run');
    clearTimeout(timer);
    timer=setTimeout(next,(+t.dataset.end+0.5)*1000);
  }
  function stop(){
    clearTimeout(timer);
    if(ready){if(vid()){try{v.pause()}catch(e){}}else say('pause')}
    tabs.forEach(function(t){t.classList.remove('run')});
  }
  v.addEventListener('playing',function(){if(vid())stage.classList.add('live')});
  window.addEventListener('message',function(e){var d=e.data||{};if(e.source!==f.contentWindow||d.md!=='ready')return;ready=true;run()});
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){show(i,true)});
    t.addEventListener('keydown',function(e){
      var k=e.key,j=null,n=tabs.length;
      if(k==='ArrowRight'||k==='ArrowDown')j=(i+1)%n;
      if(k==='ArrowLeft'||k==='ArrowUp')j=(i+n-1)%n;
      if(k==='Home')j=0;
      if(k==='End')j=n-1;
      if(j!==null){e.preventDefault();show(j,true);tabs[j].focus()}
    });
  });
  function boot(){
    if(booted)return;booted=true;
    imgs.forEach(function(im){im.src=im.dataset.src});
    var k=0;try{k=Math.min(tabs.length-1,Math.max(0,+new URLSearchParams(location.hash.slice(1)).get('pt')||0))}catch(e){}
    show(k);
  }
  function sync(){if(open()){boot();if(ready)run()}else stop()}
  orient();window.addEventListener('resize',orient);
  new MutationObserver(sync).observe(ad,{attributes:true,attributeFilter:['data-state']});
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else sync()});
  sync();
});
