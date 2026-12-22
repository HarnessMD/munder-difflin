/* Bright coded scenes for "Meta Muse to Codex". Vanilla JS, no library.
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
  SC.accounts = { h:400, dur:5, still:1.6, build(svg){
    label(svg,400,50,"Which account goes where?",34);
    const g=group(svg);
    const paint=(()=>{
    const keys=[["ChatGPT","Codex",SKY],["Office account","Connector",MINT]].map(([s,d,c],i)=>{
      const y=136+144*i;
      card(g,40,y-32,240,c,s);
      box(g,495,y-48,264,96,c);
      dot(g,537,y,18,INK);
      label(g,651,y+9,d);
      const a=group(g);
      line(a,"M0 0H120M95 0V21M115 0V12",INK,20);
      line(a,"M0 0H120M95 0V21M115 0V12",YEL,12);
      dot(a,0,0,30);dot(a,0,0,10,"white");
      return a;
    });
    return t=>keys.forEach((a,i)=>tf(a,334+83*(i?t:1-t),136+i*144));
    })();
    return seconds=>paint(.5-.5*Math.cos(seconds*Math.PI*2/5));
  }};
  SC.orders = { h:400, dur:5, still:1.6, build(svg){
    label(svg,400,50,"Count each order once",34);
    const g=group(svg);
    const paint=(()=>{
    label(g,176,111,"Orders");
    label(g,630,111,"Shipments");
    line(g,"M275 162L404 202H535 M275 242L404 202");
    [162,242,322].forEach((y,i)=>card(g,78,y-32,197,i===2?YEL:SKY,i===2?"008":"007"));
    card(g,535,170,190,MINT,"007");
    line(g,"M275 322H504").setAttribute("stroke-dasharray","6 10");
    label(g,630,331,"No match");
    const a=dot(g,0,0,14,MINT),b=dot(g,0,0,14,LIL);
    return t=>{tf(a,292+t*223,162+40*Math.min(1,t*2));tf(b,292+t*223,242-40*Math.min(1,t*2))};
    })();
    return seconds=>paint(.5-.5*Math.cos(seconds*Math.PI*2/5));
  }};
  SC.counts = { h:400, dur:5, still:1.6, build(svg){
    label(svg,400,50,"What comes back to Muse",34);
    const g=group(svg);
    const paint=(()=>{
    box(g,137,89,538,277,LIL);
    box(g,122,76,538,277,"white");
    const stamps=["Missing orders","Repeated order IDs","Blank IDs"].map((s,i)=>{
      let y=135+80*i;
      txt(g,164,y+8,s,{"font-size":28});
      const a=group(g);
      dot(a,0,0,30,[YEL,SKY,MINT][i]);label(a,0,10,i===2?"0":"1",30);
      return a;
    });
    return t=>stamps.forEach((a,i)=>tf(a,595,135+80*i,1+.13*Math.sin(Math.PI*seg(t,.26*i,.26*i+.44))));
    })();
    return seconds=>paint(.5-.5*Math.cos(seconds*Math.PI*2/5));
  }};
  SC.hero = { w:960,h:540,still:1.6,dur:5,build(svg){
    label(svg,480,83,"Meta Muse to Codex",54);
    const g=group(svg);tf(g,80,111);
    return SC.accounts.build(g);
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
