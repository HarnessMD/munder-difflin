/*
 * Blog click tracking (download attribution, Gate 0 of the blog plan).
 *
 * The blog's buttons already say what they are: data-event="download_clicked"
 * (or "signup_clicked" for the phone buttons that open the sign up page)
 * and data-placement="nav|footer|inline|popup" in the Corkboard templates. Until
 * this file nothing read those marks, so a download click on the blog sent no
 * event at all. This file does two things:
 *
 *  1. On a click of a link or button that carries one of the allowed events,
 *     it sends that event to PostHog with surface 'blog', the page slug, the
 *     placement and, where the link names one, the template and the platform.
 *  2. It adds src=<slug>&cta=<placement>[&tpl=<template>] to every link to
 *     harnessmd.com/download on the page, so the download page knows which
 *     article sent the reader. The source names a page, never a person, so it
 *     needs no cookie and works across the two domains.
 *
 * It sends nothing when PostHog is not loaded (Do Not Track, blocked script):
 * the same posture as the PostHog block in base.njk. The links are decorated
 * either way; a page slug in a URL is not personal data.
 */
(function (root) {
  'use strict';

  var EVENTS = ['download_clicked', 'landing_clicked', 'feature_clicked', 'signup_clicked'];
  var DOWNLOAD = 'https://harnessmd.com/download';
  var SAFE = /[^a-z0-9/_-]+/g;

  /** One value as it may travel: lower case letters, digits, '-', '_' and '/', at most 100 characters. */
  function clean(v) {
    return String(v == null ? '' : v).toLowerCase().replace(SAFE, '-').replace(/-+/g, '-').replace(/^[-/]+|[-/]+$/g, '').slice(0, 100);
  }

  /** The page's slug from its path: '/blog/ai-agent-office-github/' gives 'ai-agent-office-github', the blog's front page 'index'. */
  function slugFromPath(path) {
    var p = String(path || '').split(/[?#]/)[0].replace(/\/index\.html$/, '/');
    var m = /^\/blog(?:\/(.*))?$/.exec(p);
    var rest = m ? m[1] || '' : p;
    return clean(rest) || 'index';
  }

  /** The download link with the source added. Any parameter already on it is kept, and one this page sets wins. */
  function decorate(href, slug, placement, tpl) {
    var u;
    try { u = new URL(href); } catch (e) { return href; }
    if (u.origin + u.pathname.replace(/\/$/, '') !== DOWNLOAD) return href;
    u.searchParams.set('src', clean(slug) || 'index');
    u.searchParams.set('cta', clean(placement) || 'inline');
    if (tpl && clean(tpl)) u.searchParams.set('tpl', clean(tpl));
    return u.toString();
  }

  /** The event a click sends, or null when the element carries none we send. */
  function eventFor(el, slug) {
    if (!el || !el.getAttribute) return null;
    var name = el.getAttribute('data-event');
    if (EVENTS.indexOf(name) < 0) return null;
    var props = { surface: 'blog', slug: slug, placement: clean(el.getAttribute('data-placement')) || 'inline' };
    var tpl = clean(el.getAttribute('data-tpl'));
    if (tpl) props.tpl = tpl;
    var os = clean(el.getAttribute('data-os'));
    if (os) props.os = os;
    var href = el.getAttribute('href') || '';
    if (name === 'download_clicked') props.link = /^mailto:/i.test(href) ? 'mail' : 'download_page';
    return { name: name, props: props };
  }

  var api = { EVENTS: EVENTS, clean: clean, slugFromPath: slugFromPath, decorate: decorate, eventFor: eventFor };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  var doc = root.document;
  var slug = slugFromPath(root.location.pathname);

  function decorateAll() {
    var links = doc.querySelectorAll('a[href^="' + DOWNLOAD + '"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      a.setAttribute('href', decorate(a.getAttribute('href'), slug, a.getAttribute('data-placement'), a.getAttribute('data-tpl')));
    }
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', decorateAll); else decorateAll();

  doc.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('a[data-event], button[data-event]') : null;
    var ev = eventFor(el, slug);
    if (!ev) return;
    try {
      // The page is about to be left: sendBeacon gets the event out before it is.
      if (root.posthog && root.posthog.capture) root.posthog.capture(ev.name, ev.props, { transport: 'sendBeacon' });
    } catch (err) { /* analytics is never the page's problem */ }
  }, true);
})(typeof window !== 'undefined' ? window : this);
