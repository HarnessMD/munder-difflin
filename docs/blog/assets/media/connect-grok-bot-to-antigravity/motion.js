/* Bright coded scenes for "How to Connect Grok Bot to Antigravity". Vanilla JS, no library.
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
  const pageTitle = "How to Connect Grok Bot to Antigravity";
  SC.plug = scene("Where the address belongs", svg => {
    box(svg,340,122,396,228,SKY); label(svg,543,210,"Grok Bot",37);label(svg,543,270,"Remote HTTPS");
    box(svg,319,177,38,118,LIL); const plug=group(svg);path(plug,"M-272 0 H-90 M0 -26 H53 M0 26 H53");
    box(plug,-102,-55,107,110,YEL);path(plug,"M-71 -20 V20 M-49 -20 V20");
    return t=>tf(plug,225-50*Math.cos(t*Math.PI*.4),236);
  });
  SC.review = scene("What reaches Iris?", svg => {
    box(svg,42,149,264,167,MINT);label(svg,174,219,"Grok Bot");label(svg,174,259,"Risk review");
    box(svg,494,149,264,167,LIL);label(svg,626,219,"Inbox");label(svg,626,259,"Your approval");
    const card=group(svg);box(card,-58,-73,116,146,YEL);path(card,"M-32 -38 H32 M-32 -12 H19 M-21 26 L-6 42 L26 11");
    return t=>tf(card,400+24*Math.sin(t*Math.PI*.4),232,1,8*Math.cos(t*Math.PI*.4));
  });
  SC.dates = scene("Find the conflicting deadline", svg => {
    [211,589].forEach((x,i)=>{box(svg,x-146,131,292,183,"white");box(svg,x-146,131,292,70,i?YEL:SKY);
      path(svg,"M"+(x-90)+" 112 v38 m180 -38 v38");label(svg,x,179,i?"Page":"Brief");label(svg,x,268,i?"Thursday":"Friday",40);});
    const arrow=path(svg,"M0 0 L-23 27 H-9 V56 H9 V27 H23 Z",MINT);
    return t=>tf(arrow,400+189*Math.sin(t*Math.PI*.4),332);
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
