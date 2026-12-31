// Blog download attribution (blog/src/assets/track.js): the slug, the link decoration and the event a click sends.
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const vm = require('node:vm');

const ROOT = join(__dirname, '..');
// blog/ is an ES module package, so the browser script is run as the page would run it, with a module object to hand
// its helpers back instead of a window to act on.
const track = (() => {
  const module = { exports: {} };
  vm.runInNewContext(readFileSync(join(ROOT, 'blog/src/assets/track.js'), 'utf8'), { module, URL });
  return module.exports;
})();
/** Objects made in the script's own realm, compared as plain data. */
const plain = (v) => JSON.parse(JSON.stringify(v));

/** A stand-in for a DOM element: only what eventFor reads. */
const el = (attrs) => ({ getAttribute: (k) => (k in attrs ? attrs[k] : null) });

test('the slug comes from the path under /blog/', () => {
  assert.equal(track.slugFromPath('/blog/ai-agent-office-github/'), 'ai-agent-office-github');
  assert.equal(track.slugFromPath('/blog/ai-agent-office-github/index.html'), 'ai-agent-office-github');
  assert.equal(track.slugFromPath('/blog/'), 'index');
  assert.equal(track.slugFromPath('/blog'), 'index');
  assert.equal(track.slugFromPath('/blog/topics/coding/'), 'topics/coding');
  assert.equal(track.slugFromPath('/blog/x/?utm_source=a#top'), 'x');
});

test('a value is cut to safe characters and 100 long, so nothing free form travels', () => {
  assert.equal(track.clean('Hello World!<script>'), 'hello-world-script');
  assert.equal(track.clean('a'.repeat(300)).length, 100);
  assert.equal(track.clean(null), '');
});

test('a link to the download page gets src, cta and tpl; any other link is left alone', () => {
  assert.equal(
    track.decorate('https://harnessmd.com/download', 'ai-agent-office-github', 'nav'),
    'https://harnessmd.com/download?src=ai-agent-office-github&cta=nav',
  );
  assert.equal(
    track.decorate('https://harnessmd.com/download/', 'x', 'popup', 'weekly-report'),
    'https://harnessmd.com/download/?src=x&cta=popup&tpl=weekly-report',
  );
  // An existing parameter is kept; the page's own source wins over a stale one.
  assert.equal(
    track.decorate('https://harnessmd.com/download?utm_source=news&src=old', 'new', 'footer'),
    'https://harnessmd.com/download?utm_source=news&src=new&cta=footer',
  );
  assert.equal(track.decorate('https://harnessmd.com/pricing', 'x', 'nav'), 'https://harnessmd.com/pricing');
  assert.equal(track.decorate('https://evil.example/download', 'x', 'nav'), 'https://evil.example/download');
  assert.equal(track.decorate('not a url', 'x', 'nav'), 'not a url');
});

test('a download click sends download_clicked with the surface, slug and placement', () => {
  const ev = track.eventFor(el({ 'data-event': 'download_clicked', 'data-placement': 'nav', href: 'https://harnessmd.com/download' }), 'ai-agent-office-github');
  assert.deepEqual(plain(ev), { name: 'download_clicked', props: { surface: 'blog', slug: 'ai-agent-office-github', placement: 'nav', link: 'download_page' } });
});

test('the platform menu, a template and the mail link travel too', () => {
  const ev = track.eventFor(el({ 'data-event': 'download_clicked', 'data-placement': 'popup', 'data-os': 'linux', 'data-tpl': 'Weekly Report', href: 'https://harnessmd.com/download' }), 's');
  assert.deepEqual(plain(ev.props), { surface: 'blog', slug: 's', placement: 'popup', tpl: 'weekly-report', os: 'linux', link: 'download_page' });
  const mail = track.eventFor(el({ 'data-event': 'download_clicked', 'data-placement': 'inline', href: 'mailto:?subject=x' }), 's');
  assert.equal(mail.props.link, 'mail');
});

test('a sign up click sends signup_clicked with its placement', () => {
  const ev = track.eventFor(el({ 'data-event': 'signup_clicked', 'data-placement': 'inline', href: 'https://harnessmd.com/signup' }), 'agent-swarm-vs-agent-team');
  assert.deepEqual(plain(ev), { name: 'signup_clicked', props: { surface: 'blog', slug: 'agent-swarm-vs-agent-team', placement: 'inline' } });
});

test('only the listed events are sent; shown and minimised marks are not clicks', () => {
  assert.equal(track.eventFor(el({ 'data-event': 'blog_ad_shown' }), 's'), null);
  assert.equal(track.eventFor(el({ 'data-event': 'blog_ad_minimised' }), 's'), null);
  assert.equal(track.eventFor(el({}), 's'), null);
  assert.equal(track.eventFor(null, 's'), null);
  assert.equal(track.eventFor(el({ 'data-event': 'landing_clicked', 'data-placement': 'popup' }), 's').name, 'landing_clicked');
});

test('every blog page loads the script, and the built pages carry it', () => {
  const base = readFileSync(join(ROOT, 'blog/src/_includes/base.njk'), 'utf8');
  assert.match(base, /<script defer src="\{\{ '\/assets\/track\.js' \| u \}\}"><\/script>/);
  const built = readFileSync(join(ROOT, 'docs/blog/index.html'), 'utf8');
  assert.match(built, /<script defer src="\/blog\/assets\/track\.js"><\/script>/);
  assert.equal(readFileSync(join(ROOT, 'docs/blog/assets/track.js'), 'utf8'), readFileSync(join(ROOT, 'blog/src/assets/track.js'), 'utf8'));
});
