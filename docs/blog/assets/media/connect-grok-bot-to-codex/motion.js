/* Bright coded scenes for "How to Connect Grok Bot to Codex". Vanilla JS, no library.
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
  const pageTitle = "How to Connect Grok Bot to Codex";
  SC.accounts = scene("Two different sign ins", svg => {
    const keys=[200,600].map((x,i)=>{
      box(svg,x-160,115,320,257,i?SKY:LIL); label(svg,x,169,i?"Codex":"Grok Bot",31);
      label(svg,x,331,i?"ChatGPT":"Office account");
      const key=group(svg);path(key,"M-30 -12 H79 V16 H60 V5 H42 V16 H-30 Z",YEL);
      el("circle",{cx:-47,r:32,fill:YEL,stroke:INK,"stroke-width":4},key);
      el("circle",{cx:-53,r:9,fill:INK},key);return key;
    });
    return t=>keys.forEach((k,i)=>tf(k,200+i*400,240,1,19*Math.sin(t*Math.PI*.4+i*Math.PI)));
  });
  SC.files = scene("One folder for Tally", svg => {
    path(svg,"M146 351 V137 H331 L369 179 H655 V351 Z",LIL);
    const files=["shop.csv","ledger.csv"].map(s=>{const f=group(svg);box(f,-103,0,206,180,"white");label(f,0,55,s);path(f,"M-71 81 H71 M-71 112 H26");return f;});
    path(svg,"M120 242 H680 L654 384 H146 Z",MINT);label(svg,400,328,"Tally",36);
    return t=>files.forEach((f,i)=>tf(f,284+i*232,130+27*Math.sin(t*Math.PI*.4+i*2),1,i?5:-5));
  });
  SC.delta = scene("Compare order 002", svg => {
    ["Shop","Ledger"].forEach((name,i)=>{label(svg,124,176+i*90,name);box(svg,204,129+i*90,i?396:418,70,i?SKY:MINT);label(svg,404,174+i*90,i?"900 cents":"950 cents");});
    path(svg,"M600 295 V317 H622 V208"); const tag=group(svg);box(tag,-111,-30,222,60,YEL);label(tag,0,9,"50 cents apart");
    return t=>tf(tag,611,354,1+.045*Math.sin(t*Math.PI*.4));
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
