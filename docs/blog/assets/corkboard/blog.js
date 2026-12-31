/* Corkboard page script, adapted from the round 3 design's page script:
   reading progress, the contents rail with Kevin walking it, the phone contents,
   the board's masonry, and the #feature= review switch for the use case card.
   The pop up has its own script (popup.js). No random numbers: every timing is fixed. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  function hp() { try { return new URLSearchParams(location.hash.slice(1)); } catch (e) { return { get: function () { return null; } }; } }

  /* ---- reading progress, contents rail, Kevin walking ---- */
  var article = $('article.post'), bar = $('#progress'), rail = $('#tocRail');
  var walker = $('#walker'), pctEl = $('#walkPct');
  var heads = $$('.sheet h2[id]');
  var links = $$('#tocRail ol a').concat($$('.toc-m ol a'));
  var WALK = walker ? (walker.getAttribute('data-frames') || '').split(' ').filter(Boolean) : [];
  WALK.forEach(function (src) { var i = new Image(); i.src = src; });
  $$('.toc-m a').forEach(function (a) { a.addEventListener('click', function () { var d = $('.toc-m'); if (d) d.open = false; }); });
  var wf = 0, lastStep = 0, ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY, vh = window.innerHeight, p;
      if (article) { var r = article.getBoundingClientRect(); var tot = r.height - vh; p = tot > 0 ? (-r.top) / tot : 0; }
      else { var dh = document.documentElement.scrollHeight - vh; p = dh > 0 ? y / dh : 0; }
      p = Math.max(0, Math.min(1, p));
      if (bar) bar.style.setProperty('--p', p.toFixed(4));
      if (rail) rail.style.setProperty('--p', p.toFixed(4));
      if (pctEl) pctEl.textContent = Math.round(p * 100) + '%';
      if (walker && WALK.length && !RM.matches && Math.abs(y - lastStep) > 26) { lastStep = y; wf = (wf + 1) % WALK.length; walker.src = WALK[wf]; }
      if (links.length) {
        var cur = null; heads.forEach(function (h) { if (h.getBoundingClientRect().top < vh * 0.35) cur = h.id; });
        links.forEach(function (a) { a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + cur)); });
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---- the board: masonry that keeps reading order (newest first, left to right) ----
     Without this script the cards sit in a plain grid in the same order. */
  $$('.masonry').forEach(function (grid) {
    var ROW = 2, GAP = 30;
    function lay() {
      if (getComputedStyle(grid).gridTemplateColumns.split(' ').length < 2) { grid.classList.remove('laid'); $$(':scope > *', grid).forEach(function (c) { c.style.gridRowEnd = ''; }); return; }
      grid.classList.add('laid');
      $$(':scope > *', grid).forEach(function (c) { c.style.gridRowEnd = 'span ' + Math.ceil((c.offsetHeight + GAP) / ROW); });
    }
    var t = 0; function soon() { clearTimeout(t); t = setTimeout(lay, 60); }
    lay();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(lay);
    window.addEventListener('resize', soon);
    window.addEventListener('load', lay);
  });

  /* ---- use case card: a post picks its feature with one key (data-feature);
     #feature=team previews another without a rebuild ---- */
  var uc = $('#usecase');
  function applyFeature() {
    if (!uc) return;
    var k = hp().get('feature');
    if (!k || k === uc.getAttribute('data-shown-feature')) return;
    var src = uc.getAttribute('data-variants');
    if (!src || !window.fetch) return;
    fetch(src).then(function (r) { return r.json(); }).then(function (all) {
      var v = all[k]; if (!v) return;
      uc.setAttribute('data-shown-feature', k);
      var key = $('#ucKey'), h = $('#ucH'), p = $('#ucP'), mock = $('#ucMock');
      if (key) key.textContent = v.key;
      if (h) h.textContent = v.h;
      if (p) p.textContent = v.p;
      if (mock) mock.innerHTML = v.mock;
    }).catch(function () {});
  }
  if (uc) { uc.setAttribute('data-shown-feature', uc.getAttribute('data-feature') || ''); applyFeature(); window.addEventListener('hashchange', applyFeature); }
})();
