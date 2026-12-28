/* Bright coded scenes for "Agent Tools Today". Vanilla JS, no library.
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
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const SC = {};
  const box = (p,x,y,width,height,fill,rx=16) =>
    el("rect",{x,y,width,height,rx,fill,stroke:INK,"stroke-width":3},p);
  const items = [["TinyASR",YEL],["Gemini safeguards",SKY],["OpenAI preprints",LIL]];
  SC.press = {
    dur: 9, still: 6,
    build(svg,api) {
      box(svg,116,89,590,426,SOFT,36);
      box(svg,100,72,590,426,MINT,36);
      const slots = items.map(([name,color],i) => {
        const y=157+i*128;
        box(svg,142,y-16,508,32,INK);
        const card=el("g",{},svg);
        box(card,-234,-44,468,88,"white",10);
        box(card,-221,-31,58,62,color,8);
        for(let j=0;j<3;j++) el("circle",{cx:-192,cy:j*14-14,r:3.5,fill:INK},card);
        txt(card,-141,10,name,{"font-size":31,"font-weight":700});
        return {card,y};
      });
      const rollers=el("g",{},svg);
      button(rollers,"Print again",()=>api.seek(0));
      box(rollers,654,219,76,130,YEL,32);
      const wheel=el("g",{},rollers);
      el("circle",{r:29,stroke:INK,"stroke-width":3,fill:"white"},wheel);
      el("circle",{cx:15,r:8,fill:INK},wheel);
      return t=>{
        slots.forEach(({card,y},i)=>{
          const k=oc(seg(t,i*.72,i*.72+.82))*(1-io(seg(t,8,9)));
          card.setAttribute("transform","translate(396 "+(y+23*k)+") scale(1 "+k+")");
        });
        tf(wheel,692,284,1,360*io(seg(t,0,2.5)));
      };
    }
  };
  SC.hero = {
    w:960,h:540,dur:3,still:3,
    build(svg){
      box(svg,55,57,860,440,SKY,28);
      box(svg,42,42,860,440,"white",28);
      box(svg,94,94,240,55,MINT,26);
      txt(svg,118,131,"28 Dec 2026",{"font-size":30});
      txt(svg,92,247,"Agent Tools Today",{"font-size":76,"font-weight":700});
      items.forEach(([name,color],i)=>{
        box(svg,98,300+i*50,28,28,color,7);
        txt(svg,146,325+i*50,name,{"font-size":30});
      });
      return ()=>{};
    }
  };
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
