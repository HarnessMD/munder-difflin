/*
 * Blog search.
 *
 * The build writes one small file with every post's title, description, keywords
 * and section headings, and the pages by kind of work (src/search-index.njk,
 * /blog/search.json). This script
 * loads that file the first time a reader opens the search, and does the rest in
 * the browser: nothing a reader types leaves the page.
 *
 * It opens from any element with data-search (the nav button and the field on the
 * front page), with / and with Command K or Control K. Without the script those
 * elements are plain links to the topics page.
 */
(function (root) {
  'use strict';

  var STOP = ' a an and are as at be by can do does for from how i in is it its me my of on or the to vs what when which who why with you your ';
  var LIMIT = 20;

  /** Lower case words split by one space. Keeps the dot in a version ("5.6"), drops accents and apostrophes. */
  function norm(s) {
    return String(s == null ? '' : s).normalize('NFKD').replace(/[\u0300-\u036f'\u2019]/g, '').toLowerCase()
      .replace(/[^a-z0-9.]+/g, ' ').replace(/(^|\s)\.+/g, '$1').replace(/\.+(?=\s|$)/g, '').replace(/\s+/g, ' ').trim();
  }

  /** The words that count in a query. Small words only count when there is nothing else. */
  function words(q) {
    var all = norm(q).split(' ').filter(Boolean);
    var main = all.filter(function (w) { return STOP.indexOf(' ' + w + ' ') < 0; });
    return (main.length ? main : all).filter(function (w, i, a) { return a.indexOf(w) === i; });
  }

  /** How well a word sits in a field: 3 whole word, 2 start of a word, 1 inside a word, 0 not there. */
  function hit(field, w) {
    if (field.indexOf(' ' + w + ' ') >= 0) return 3;
    if (field.indexOf(' ' + w) >= 0) return 2;
    if (w.length > 4 && /[^s]s$/.test(w) && field.indexOf(' ' + w.slice(0, -1) + ' ') >= 0) return 2; // "themes" finds "theme"
    return w.length > 2 && field.indexOf(w) >= 0 ? 1 : 0;
  }

  /** How many posts carry a word as a whole word in the title or the keywords. */
  function posts(entries, w) {
    return entries.filter(function (e) { return hit(e.f.t, w) === 3 || hit(e.f.k, w) === 3; }).length;
  }

  /** "chat gpt" becomes "chatgpt" and "gta6" becomes "gta 6" where that is how the posts write it. */
  function respell(entries, ws) {
    var out = [];
    for (var i = 0; i < ws.length; i++) {
      var both = i + 1 < ws.length ? ws[i] + ws[i + 1] : '';
      var pair = both && posts(entries, both);
      if (pair && pair > entries.filter(function (e) { return hit(e.f.t, ws[i] + ' ' + ws[i + 1]) > 1; }).length) { out.push(both); i++; continue; }
      var parts = /^([a-z]{2,})(\d[\d.]*)$/.exec(ws[i]);
      if (parts && !posts(entries, ws[i])) out.push(parts[1], parts[2]); else out.push(ws[i]);
    }
    return out;
  }

  var WEIGHT = { t: [0, 6, 13, 16], k: [0, 4, 9, 12], h: [0, 1, 4, 6], d: [0, 1, 3, 5] };

  /** The index with its search fields added, newest post first as the build wrote it. */
  function prepare(list) {
    return list.map(function (p) {
      var f = { t: ' ' + norm(p.t) + ' ', k: ' ' + (p.k || []).map(norm).join(' ') + ' ', h: ' ' + (p.h || []).map(norm).join(' ') + ' ', d: ' ' + norm(p.d) + ' ' };
      return { post: p, f: f, main: norm((p.k || [])[0]), daily: /^agent-tools-today-/.test(p.u) };
    });
  }

  function score(e, ws, phrase) {
    var sum = 0, found = 0;
    ws.forEach(function (w) {
      var s = 0;
      for (var n in WEIGHT) s += WEIGHT[n][hit(e.f[n], w)];
      if (s) found++;
      sum += s;
    });
    if (found && phrase) {
      if (e.main === phrase) sum += 40;
      if (hit(e.f.t, phrase) > 1) sum += 24;
    }
    return { found: found, sum: e.daily ? sum * 0.5 : sum };
  }

  /** Letters to change, add, drop or swap to turn a into b; stops counting above max. */
  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var before = [], prev = [], row, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      row = [i];
      for (j = 1; j <= b.length; j++) {
        row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
      }
      if (Math.min.apply(null, row) > max) return max + 1;
      before = prev; prev = row;
    }
    return prev[b.length];
  }

  /** The closest word from titles and keywords for a word no post has, or null. */
  function nearest(entries, w) {
    if (w.length < 4) return null;
    var max = w.length > 7 ? 2 : 1, count = {}, best = null;
    entries.forEach(function (e) { (e.f.t + e.f.k).split(' ').forEach(function (v) { if (v.length > 2) count[v] = (count[v] || 0) + 1; }); });
    Object.keys(count).forEach(function (v) {
      var d = distance(w, v, max);
      if (d <= max && (!best || d < best.d || (d === best.d && count[v] > best.n))) best = { v: v, d: d, n: count[v] };
    });
    return best && best.v;
  }

  /**
   * Posts for a query, best first: { items, total, words, kind }.
   * kind: 'all' every word found; 'fixed' after correcting a typing mistake;
   * 'some' only part of the words found; 'none'.
   */
  function search(entries, q) {
    var typed = words(q), ws = respell(entries, typed), phrase = ws.join() === typed.join() ? norm(q) : ws.join(' ');
    if (!ws.length) return { items: [], total: 0, words: [], kind: 'none' };
    function run(list, ph, need) {
      return entries.map(function (e, i) { var s = score(e, list, ph); return { e: e, i: i, found: s.found, sum: s.sum }; })
        .filter(function (r) { return r.found >= need; })
        .sort(function (a, b) { return b.found - a.found || b.sum - a.sum || a.i - b.i; });
    }
    function out(rows, list, kind) { return { items: rows.slice(0, LIMIT).map(function (r) { return r.e.post; }), total: rows.length, words: list, kind: rows.length ? kind : 'none' }; }
    var rows = run(ws, phrase, ws.length);
    if (rows.length) return out(rows, ws, 'all');
    var fixed = ws.map(function (w) {
      var known = entries.some(function (e) { return hit(e.f.t, w) || hit(e.f.k, w) || hit(e.f.h, w) || hit(e.f.d, w); });
      return known ? w : nearest(entries, w) || w;
    });
    if (fixed.join() !== ws.join()) {
      rows = run(fixed, fixed.join(' '), fixed.length);
      if (rows.length) return out(rows, fixed, 'fixed');
    }
    rows = run(fixed, '', 1);
    if (rows.length) rows = rows.filter(function (r) { return r.found === rows[0].found; });
    return out(rows, fixed, 'some');
  }

  var api = { norm: norm, words: words, prepare: prepare, search: search, distance: distance };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  /* ---- the page part ---- */
  var doc = root.document;
  var openers = Array.prototype.slice.call(doc.querySelectorAll('[data-search]'));
  if (!openers.length || typeof root.HTMLDialogElement !== 'function' || !root.fetch) return;

  var src = openers[0].getAttribute('data-search');
  var base = src.replace(/search\.json$/, '');
  var entries = null, loading = null, box, input, note, list;

  function el(tag, cls, text) { var n = doc.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  function build() {
    box = el('dialog', 'find');
    box.setAttribute('aria-label', 'Search the blog');
    var bar = el('div', 'find-bar');
    var icon = openers[0].querySelector('svg').cloneNode(true);
    input = el('input', 'find-in');
    input.type = 'search'; input.placeholder = 'Search the blog'; input.autocomplete = 'off'; input.spellcheck = false;
    input.setAttribute('aria-label', 'Search the blog'); input.setAttribute('enterkeyhint', 'go');
    var close = el('button', 'find-x', 'Close');
    close.type = 'button';
    bar.append(icon, input, close);
    note = el('p', 'find-note'); note.setAttribute('role', 'status');
    list = el('ul', 'find-list');
    box.append(bar, note, list);
    doc.body.appendChild(box);
    close.addEventListener('click', function () { box.close(); });
    input.addEventListener('input', draw);
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); box.close(); return; }
      var links = Array.prototype.slice.call(list.querySelectorAll('a'));
      var at = links.indexOf(doc.activeElement);
      if (e.key === 'Enter' && doc.activeElement === input && !e.isComposing) { if (links[0] && input.value.trim()) { e.preventDefault(); links[0].click(); } return; }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      var next = at + (e.key === 'ArrowDown' ? 1 : -1);
      if (next < 0) input.focus(); else if (links[next]) links[next].focus();
    });
  }

  /** The title with the words that matched marked, built from text only. */
  function title(text, ws) {
    var h = el('span', 'find-t');
    text.split(/(\s+)/).forEach(function (part) {
      var n = norm(part);
      var on = n && ws.some(function (w) { return n.split(' ').some(function (x) { return x.indexOf(w) === 0; }); });
      h.appendChild(on ? el('mark', '', part) : doc.createTextNode(part));
    });
    return h;
  }

  function rows(items, ws) {
    list.replaceChildren.apply(list, items.map(function (p) {
      var li = el('li'), a = el('a');
      a.href = base + p.u + '/';
      a.append(title(p.t, ws), el('span', 'find-m', [p.c, p.p].filter(Boolean).join(' \u00b7 ')), el('span', 'find-d', p.d));
      li.appendChild(a);
      return li;
    }));
    list.scrollTop = 0;
  }

  function draw() {
    if (!entries) return;
    var q = input.value.trim();
    if (!norm(q)) {
      note.textContent = q ? 'Nothing found. Try other words.' : 'Newest posts';
      rows(q ? [] : entries.slice(0, 6).map(function (e) { return e.post; }), []);
      return;
    }
    var r = search(entries, q);
    var n = r.total + (r.total === 1 ? ' result' : ' results');
    note.textContent = r.kind === 'none' ? 'Nothing found. Try other words.'
      : r.kind === 'fixed' ? n + ' for \u201c' + r.words.join(' ') + '\u201d'
      : r.kind === 'some' ? 'Nothing has all of these words. The closest:'
      : r.total > LIMIT ? n + ', the best ' + LIMIT + ' shown' : n;
    rows(r.items, r.words);
  }

  function load() {
    if (loading) return;
    note.textContent = 'Loading\u2026';
    loading = root.fetch(src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { entries = prepare(d); draw(); })
      .catch(function () {
        loading = null;
        note.textContent = 'The search could not load. ';
        var a = el('a', '', 'Browse the topics'); a.href = base + 'topics/'; note.appendChild(a);
      });
  }

  function open() {
    if (!box) build();
    if (!box.open) box.showModal();
    input.focus(); input.select();
    if (entries) draw(); else load();
  }

  openers.forEach(function (o) {
    o.setAttribute('role', 'button'); o.setAttribute('aria-haspopup', 'dialog');
    o.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(); });
    o.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); open(); } });
  });
  doc.addEventListener('keydown', function (e) {
    var t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    var k = (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && String(e.key).toLowerCase() === 'k';
    var slash = e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey;
    if (!k && !slash) return;
    e.preventDefault(); open();
  });
})(typeof window !== 'undefined' ? window : globalThis);
