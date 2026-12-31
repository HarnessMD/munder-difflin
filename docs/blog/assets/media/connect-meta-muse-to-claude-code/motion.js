/* Bright coded scenes for "Meta Muse to Claude Code". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const box = (g,x,y,width,height,fill="#fff",rx=18) =>
    el("rect",{x,y,width,height,rx,fill,stroke:INK,"stroke-width":3},g);
  const label = (g,x,y,s,size=26) => txt(g,x,y,s,{"text-anchor":"middle","font-size":size,"font-weight":700});
  const line = (g,d,stroke=INK,width=4) => el("path",{d,stroke,"stroke-width":width,fill:"none","stroke-linecap":"round","stroke-linejoin":"round"},g);
  const dot = (g,cx,cy,r,fill=YEL) => el("circle",{cx,cy,r,fill,stroke:INK,"stroke-width":3},g);
  const group = g => el("g",{},g);
  function card(g,x,y,w,color,text){
    box(g,x,y,w,64,color);
    label(g,x+w/2,y+41,text);
  }
  const SC = {};
  SC.fork = { h:400, dur:5, still:1.6, build(svg){
    label(svg,400,50,"Two paths for a review",34);
    const g=group(svg);
    const paint=(()=>{
    card(g,48,164,200,YEL,"Review");
    line(g,"M248 196H334Q360 196 360 170V140Q360 114 386 114H458 M334 196Q360 196 360 222V252Q360 278 386 278H458");
    card(g,458,82,300,SKY,"Open session");
    card(g,458,246,300,MINT,"Rowan’s task");
    label(g,608,181,"Remote Control",21);
    label(g,608,345,"Muse via the office",21);
    const a=dot(g,0,0,14);
    return t=>{
      const x=260+74*seg(t,0,.3)+26*io(seg(t,.3,.5))+26*io(seg(t,.6,.8))+56*seg(t,.8,1);
      const y=196+26*io(seg(t,.34,.54))+30*seg(t,.54,.6)+26*io(seg(t,.6,.77));
      tf(a,x,y);
    };
    })();
    return seconds=>paint(.5-.5*Math.cos(seconds*Math.PI*2/5));
  }};
  SC.clicks = { h:400, dur:5, still:1.6, build(svg){
    label(svg,400,50,"Two clicks, one order?",34);
    const g=group(svg);
    const paint=(()=>{
    line(g,"M197 132H245L332 203H615 M197 278H245L332 203");
    card(g,42,100,155,SKY,"Pay");
    card(g,42,246,155,LIL,"Pay");
    const a=dot(g,0,0,15),b=dot(g,0,0,15);
    box(g,335,121,198,164,YEL);
    label(g,434,191,"Same");
    label(g,434,226,"order ID?");
    box(g,601,131,156,144,MINT);
    label(g,679,191,"One");
    label(g,679,227,"order");
    line(g,"M565 188L580 203L565 218",INK,6);
    return t=>{tf(a,210+109*t,132+60*seg(t,.32,1));tf(b,210+109*t*t,278-64*seg(t*t,.32,1))};
    })();
    return seconds=>paint(.5-.5*Math.cos(seconds*Math.PI*2/5));
  }};
  SC.inbox = { h:400, dur:5, still:1.6, build(svg){
    label(svg,400,50,"Where a review can wait",34);
    const g=group(svg);
    const paint=(()=>{
    line(g,"M300 235H590M570 216L590 235L570 254");
    const a=group(g);
    box(a,-85,-50,170,100,YEL,10);
    line(a,"M-82 -46L0 12L82 -46");
    box(g,62,206,238,100,SKY);
    label(g,181,268,"Inbox",32);
    card(g,592,203,168,MINT,"Rowan");
    dot(g,446,235,38,MINT);
    line(g,"M428 235L441 249L466 218",INK,7);
    label(g,446,320,"Approve");
    return t=>tf(a,181,130+78*t,1,8*(1-t));
    })();
    return seconds=>paint(.5-.5*Math.cos(seconds*Math.PI*2/5));
  }};
  SC.hero = { w:960,h:540,still:1.6,dur:5,build(svg){
    label(svg,480,83,"Meta Muse to Claude Code",54);
    const g=group(svg);tf(g,80,111);
    return SC.fork.build(g);
  }};
  /* ---- player ---- */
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
