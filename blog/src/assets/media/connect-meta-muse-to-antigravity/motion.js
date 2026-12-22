/* Bright coded scenes for "Meta Muse to Antigravity". Vanilla JS, no library.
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
  SC.folder = { h:400, dur:5, still:1.6, build(svg){
    label(svg,400,50,"Kit’s source folder",34);
    const g=group(svg);
    const paint=(()=>{
    box(g,123,138,554,191,LIL);
    const pages=["notice.txt","hours.txt"].map((s,i)=>{
      const a=group(g);
      box(a,-116,-74,232,156,i?MINT:"white",10);
      label(a,0,-26,s);
      line(a,"M-80 0H80 M-80 26H26");
      return a;
    });
    box(g,108,216,584,133,YEL);
    label(g,400,295,"Kit’s folder",36);
    return t=>pages.forEach((a,i)=>tf(a,270+260*i,191-29*(i?t:1-t),1,i?5:-5));
    })();
    return seconds=>paint(.5-.5*Math.cos(seconds*Math.PI*2/5));
  }};
  SC.calendar = { h:400, dur:5, still:1.6, build(svg){
    label(svg,400,50,"One Saturday or every week?",34);
    const g=group(svg);
    const paint=(()=>{
    box(g,80,92,640,255,"#fff");
    box(g,80,92,640,61,SKY);
    label(g,400,133,"Saturdays in June 2026");
    const a=dot(g,324,238,52);
    [6,13,20,27].forEach((n,i)=>label(g,172+152*i,251,String(n),36));
    label(g,400,321,"Special hours on 13 June only",24);
    return t=>a.setAttribute("r",46+9*t);
    })();
    return seconds=>paint(.5-.5*Math.cos(seconds*Math.PI*2/5));
  }};
  SC.proof = { h:400, dur:5, still:1.6, build(svg){
    label(svg,400,50,"Check the date on the draft",34);
    const g=group(svg);
    const paint=(()=>{
    [["Approved hours",SKY],["Draft",MINT]].forEach(([s,c],i)=>{
      let x=56+366*i;
      box(g,x,101,322,232,c);
      label(g,x+161,157,s);
      box(g,x+28,192,266,93,"white");
      label(g,x+161,249,"13 June",32);
    });
    const a=group(g);
    line(a,"M48 48L98 98",INK,19);
    line(a,"M48 48L98 98",YEL,10);
    dot(a,0,0,71,"none");
    return t=>tf(a,217+366*io(t),238);
    })();
    return seconds=>paint(.5-.5*Math.cos(seconds*Math.PI*2/5));
  }};
  SC.hero = { w:960,h:540,still:1.6,dur:5,build(svg){
    label(svg,480,83,"Meta Muse to Antigravity",54);
    const g=group(svg);tf(g,80,111);
    return SC.folder.build(g);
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
