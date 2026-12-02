/* Corkboard pop up. The first two parts are copied unchanged from the approved
   round 3 design (blog-r3/index.html): the minimise only state machine, then the
   Pro stage. The third is the design's copy link handler, which the phone sheet's
   Copy link button needs. Storage key: md_blog_ad_minimised. */

/* The pop up. Runs after load. States: hidden, open, min (and off, a review switch only: #ad=off).
   Never opens on page load: it opens at 35% of the article or after 25 seconds, whichever comes first.
   Readers can only minimise it. Once minimised, every later page view starts minimised, for good. */
window.addEventListener('load',function(){
  'use strict';
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var html=document.documentElement,ad=$('#mdad'),card=$('#adCard'),tab=$('#adTab'),scroller=$('.ad-scroll',card);
  var KEY='md_blog_ad_minimised';
  function get(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
  function remember(){try{localStorage.setItem(KEY,'1')}catch(e){}}

  var ua=navigator.userAgent,plat='';
  try{plat=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||''}catch(e){}
  var OS=/Win/i.test(plat+' '+ua)?'win':(/Linux|X11|CrOS/i.test(plat+' '+ua)&&!/Android/i.test(ua))?'linux':'mac';
  var NAME={mac:'Mac',win:'Windows',linux:'Linux'};
  $$('[data-dl-label]').forEach(function(l){if(l.closest('.dl-main')||l.closest('.uc-acts'))l.textContent='Download for '+NAME[OS]});
  $$('.dl-menu a[data-os]').forEach(function(a){if(a.getAttribute('data-os')===OS)a.setAttribute('aria-current','true')});
  $$('[data-dl-split]').forEach(function(sp){
    var more=$('.dl-more',sp),menu=$('.dl-menu',sp);
    more.addEventListener('click',function(){var o=menu.hidden;menu.hidden=!o;more.setAttribute('aria-expanded',String(o))});
  });
  function closeMenus(){$$('.dl-menu').forEach(function(m){m.hidden=true});$$('.dl-more').forEach(function(b){b.setAttribute('aria-expanded','false')})}

  var state='hidden';
  function setState(s,o){
    o=o||{};state=s;ad.setAttribute('data-state',s);
    tab.setAttribute('aria-expanded',String(s==='open'));
    card.setAttribute('aria-hidden',String(s!=='open'));
    if(s==='open')card.removeAttribute('inert');else card.setAttribute('inert','');
    if(s==='min')tab.removeAttribute('tabindex');else tab.setAttribute('tabindex','-1');
    card.style.removeProperty('--drag');
    if(s==='open'&&o.focus)setTimeout(function(){var f=$('.dl-main',card);if(f&&f.offsetParent)f.focus();else card.focus()},60);
    if(s==='min'&&o.focus)setTimeout(function(){tab.focus()},60);
    if(s==='min'&&o.remember)remember();
    if(s!=='open')closeMenus();
  }
  function minimise(){var had=card.contains(document.activeElement);setState('min',{remember:true,focus:had})}
  $$('#adMin,.ad-grab').forEach(function(b){b.addEventListener('click',minimise)});
  tab.addEventListener('click',function(){setState('open',{focus:true})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&state==='open')minimise()});

  /* phones: swipe the sheet down to minimise */
  var sy=null,dy=0;
  card.addEventListener('touchstart',function(e){if(state!=='open')return;if(scroller.scrollTop>0&&!e.target.closest('.ad-grab'))return;sy=e.touches[0].clientY;dy=0;card.style.transition='none'},{passive:true});
  card.addEventListener('touchmove',function(e){if(sy===null)return;dy=Math.max(0,e.touches[0].clientY-sy);card.style.setProperty('--drag',dy+'px')},{passive:true});
  card.addEventListener('touchend',function(){if(sy===null)return;card.style.transition='';sy=null;if(dy>64)minimise();else card.style.removeProperty('--drag')});

  var phone=function(){return html.classList.contains('ua-phone')||window.matchMedia('(max-width: 640px)').matches};
  $$('.nav-dl').forEach(function(a){a.addEventListener('click',function(e){if(phone()&&state!=='off'){e.preventDefault();setState('open',{focus:true})}})});

  var armed=false,timer=0;
  function fire(){if(!armed)return;armed=false;clearTimeout(timer);window.removeEventListener('scroll',check);setState('open')}
  function check(){
    var art=$('article'),f;
    if(html.getAttribute('data-view')==='index'||!art||!art.offsetParent){var dh=document.documentElement.scrollHeight-innerHeight;f=dh>0?scrollY/dh:0}
    else{var r=art.getBoundingClientRect();f=(innerHeight*0.5-r.top)/r.height}
    if(f>=0.35)fire();
  }
  function arm(){armed=true;timer=setTimeout(fire,25000);window.addEventListener('scroll',check,{passive:true})}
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
});

/* Round 3: the pop up's Pro stage. Loads nothing until the pop up first opens.
   Plays the landing's own drawing for the chosen tab, then the next one; a click holds.
   Under reduced motion it shows posters only. Pauses whenever the pop up is not open. */
window.addEventListener('load',function(){
  'use strict';
  var ad=document.getElementById('mdad'),stage=document.getElementById('adStage');
  if(!ad||!stage)return;
  var tabs=[].slice.call(document.querySelectorAll('.ad-pts .pt')),imgs=[].slice.call(stage.querySelectorAll('.pp'));
  var f=stage.querySelector('.pf'),cap=document.querySelector('.ad-fcap');
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cur=0,held=false,timer=0,booted=false,ready=false;
  function say(m){try{f.contentWindow.postMessage({md:m},'*')}catch(e){}}
  function open(){return ad.getAttribute('data-state')==='open'}
  function show(i,byHand){
    cur=i;clearTimeout(timer);ready=false;stage.classList.remove('live');
    tabs.forEach(function(t,j){t.setAttribute('aria-selected',String(j===i));t.classList.remove('run');t.tabIndex=j===i?0:-1});
    imgs.forEach(function(im,j){im.classList.toggle('on',j===i)});
    stage.setAttribute('aria-labelledby',tabs[i].id);
    var t=tabs[i];cap.querySelector('.plan').textContent=t.dataset.plan;cap.querySelector('.plan').dataset.plan=t.dataset.plan;cap.querySelector('.txt').textContent=t.dataset.line;
    if(byHand)held=true;
    if(RM){f.removeAttribute('src');return}
    f.src='/art/pixel4/'+t.dataset.id+'.html?embed='+t.dataset.id+'&end='+t.dataset.end;
  }
  function run(){
    if(!ready||!open())return;
    var t=tabs[cur];say('play');stage.classList.add('live');
    t.style.setProperty('--dur',t.dataset.end+'s');void t.offsetWidth;t.classList.add('run');
    clearTimeout(timer);
    timer=setTimeout(function(){if(held){say('restart');tabs[cur].classList.remove('run');void tabs[cur].offsetWidth;run();}else show((cur+1)%tabs.length)},(+t.dataset.end+0.5)*1000);
  }
  function stop(){clearTimeout(timer);if(ready)say('pause');tabs.forEach(function(t){t.classList.remove('run')})}
  window.addEventListener('message',function(e){var d=e.data||{};if(e.source!==f.contentWindow||d.md!=='ready')return;ready=true;run()});
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){show(i,true)});
    t.addEventListener('keydown',function(e){var k=e.key,j=null;if(k==='ArrowRight')j=(i+1)%tabs.length;if(k==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;if(k==='Home')j=0;if(k==='End')j=tabs.length-1;if(j!==null){e.preventDefault();show(j,true);tabs[j].focus()}});
  });
  function boot(){if(booted)return;booted=true;imgs.forEach(function(im){im.src=im.dataset.src});var k=0;try{k=Math.min(tabs.length-1,Math.max(0,+new URLSearchParams(location.hash.slice(1)).get('pt')||0))}catch(e){}show(k)} /* #pt=1 previews a tab */
  function sync(){if(open()){boot();if(ready)run()}else stop()}
  new MutationObserver(sync).observe(ad,{attributes:true,attributeFilter:['data-state']});
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else sync()});
  sync();
});

/* Copy link (from the design's page script). */
(function(){
  'use strict';
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  /* ---- copy link ---- */
  $$('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var v=b.getAttribute('data-copy'),old=b.textContent;
      function done(){b.textContent='Link copied';setTimeout(function(){b.textContent=old},2200)}
      function fb(){try{var ta=document.createElement('textarea');ta.value=v;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);done()}catch(e){b.textContent='Copy failed'}}
      try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(v).then(done,fb);return}}catch(e){}
      fb();
    });
  });
})();
