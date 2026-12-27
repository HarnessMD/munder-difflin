/* Bright coded scenes for "How to Connect Grok Bot to Claude Code". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const box = (p,x,y,width,height,fill,rx=16) => el("rect",{x,y,width,height,rx,fill,stroke:INK,"stroke-width":3},p);
  const label = (p,x,y,s,size=25) => txt(p,x,y,s,{"text-anchor":"middle","font-size":size,"font-weight":700});
  const path = (p,d,fill="none") => el("path",{d,fill,stroke:INK,"stroke-width":4,"stroke-linejoin":"round","stroke-linecap":"round"},p);
  const group = p => el("g",{},p);
  const scene = (title,build) => ({w:800,h:450,dur:5,still:2.5,build(svg){
    label(svg,400,68,svg.closest(".hero") ? pageTitle : title,35);
    return build(svg);
  }});
  const SC = {};
  const pageTitle = "How to Connect Grok Bot to Claude Code";
  SC.fork = scene("Two ways to investigate", svg => {
    box(svg,50,183,190,90,YEL); label(svg,145,237,"Grok Bot");
    path(svg,"M240 228 H350 V164 H462 M449 151 L462 164 L449 177");
    box(svg,470,112,286,105,MINT); label(svg,613,157,"Scout"); label(svg,613,191,"Claude Code",22);
    box(svg,470,267,286,105,LIL); label(svg,613,311,"Open terminal"); label(svg,613,346,"Existing session",21);
    const task=box(svg,-19,-14,38,28,"white",5);
    return t=>{const u=io(t/5)*286; tf(task,240+Math.min(u,110)+Math.max(0,u-174),228-cl(u-110,0,64));};
  });
  SC.inbox = scene("Pause at the Inbox", svg => {
    const mail=group(svg);
    box(mail,-117,-68,234,136,YEL); path(mail,"M-111 -60 L0 16 L111 -60");
    path(svg,"M224 258 H333 L356 287 H444 L467 258 H576 V370 H224 Z",SKY);
    label(svg,400,341,"Inbox");
    return t=>tf(mail,400,212+36*Math.cos(t*Math.PI*.4),1,5*Math.sin(t*Math.PI*.4));
  });
  SC.zero = scene("Keep the leading zero", svg => {
    [..."02139"].forEach((c,i)=>{box(svg,133+i*110,157,94,123,i?SOFT:YEL);label(svg,180+i*110,239,c,58);});
    const lens=group(svg);
    path(lens,"M-50 50 L-108 108"); el("circle",{r:72,fill:"none",stroke:INK,"stroke-width":8},lens);
    return t=>tf(lens,180+220*(1+Math.cos(t*Math.PI*.4)),218);
  });
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let off = 0, raf = 0, seen = false, held = calm;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(held ? sc.still : (((now + off) % sc.dur) + sc.dur) % sc.dur, now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
