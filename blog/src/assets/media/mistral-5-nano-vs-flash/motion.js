/* Bright coded scenes for "Mistral 5 Nano vs Flash". Vanilla JS, no library.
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
  const strip = (svg, y, w = 680) => {
    el("rect", { x: (800 - w) / 2, y, width: w, height: 48, rx: 24, fill: SOFT }, svg);
    return txt(svg, 400, y + 31, "", { "text-anchor": "middle", "font-size": 20, "font-weight": 500 });
  };

  const box = (g,x,y,width,height,fill,rx=16) =>
    el("rect",{x,y,width,height,fill,rx,stroke:INK,"stroke-width":3},g);
  const line = (g,d,fill="none",weight=3,stroke=INK) =>
    el("path",{d,fill,stroke,"stroke-width":weight,"stroke-linejoin":"round","stroke-linecap":"round"},g);
  const label = (g,x,y,s,size=28) => txt(g,x,y,s,{"font-size":size,"text-anchor":"middle","font-weight":700});
  const stage = (title,build) => ({dur:8,still:7,build(svg,api){
    label(svg,400,78,title,40);
    const draw=build(svg);
    const replay=el("g",{},svg);
    box(replay,320,503,160,54,YEL,27);
    label(replay,400,539,"Replay",24);
    el("rect",{x:314,y:497,width:172,height:66,rx:32,fill:"none",stroke:BLUE,"stroke-width":4,class:"mg-ring"},replay);
    button(replay,"Replay",()=>api.seek(0));
    return draw;
  }});
  function prices(svg) {
    const drops=[];
    [220,580].forEach((x,i)=>{
      box(svg,x-133,358,280,84,SOFT);
      const coins=[];
      for(let j=0;j<(i?6:3);j++){
        const g=el("g",{},svg);
        box(g,-88,-12,176,34,YEL,14);
        el("ellipse",{rx:88,ry:16,fill:"#FFE4A6",stroke:INK,"stroke-width":3},g);
        for(let k=-3;k<=3;k++) line(g,"M"+(k*18)+" 16v5","none",2);
        coins.push(g);
      }
      box(svg,x-140,346,280,84,i?LIL:SKY);
      label(svg,x,398,i?"Flash":"Nano",34);
      coins.forEach((g,j)=>drops.push(t=>{
        const k=seg(t,0.4+j*.55+i*.1,1.1+j*.55+i*.1);
        tf(g,x,105+(225-j*32)*ob(k),oc(k),-16*(1-k));
      }));
    });
    return t=>drops.forEach(f=>f(t));
  }
  const SC = {
    coins:stage("Cost at equal token counts",prices),
    hero:{w:800,h:450,dur:8,still:7,build(svg){
      label(svg,400,79,"Mistral 5 Nano vs Flash",52);
      label(svg,400,128,"Cost per support reply",30);
      const g=el("g",{},svg); tf(g,84,69,.79);
      return prices(g);
    }},
    mail:stage("Two requests in one email",svg=>{
      box(svg,179,241,468,218,SOFT);
      line(svg,"M166 228L400 119L634 228V437H166Z",YEL);
      const slips=["Courier","Supervisor"].map((s,i)=>{
        const g=el("g",{},svg);
        box(g,-106,-46,212,162,i?MINT:SKY);
        label(g,0,3,s,29);
        line(g,"M-65 33H65M-65 53H25");
        return g;
      });
      line(svg,"M166 228L400 357L634 228V444H166Z",YEL);
      line(svg,"M166 444L350 331M634 444L450 331");
      return t=>slips.forEach((g,i)=>{
        const k=ob(seg(t,.4+i*1.7,2+i*1.7));
        tf(g,400+(i?1:-1)*(90+37*k),362-k*168,.52+.48*k,(i?7:-7)*k);
      });
    }),
    timer:stage("Reading and editing time",svg=>{
      box(svg,394,158,246,300,SOFT);
      box(svg,384,148,246,300,"white");
      box(svg,447,130,120,40,LIL);
      const checks=[216,296,376].map(y=>{
        box(svg,433,y-18,42,42,MINT,8);
        line(svg,"M500 "+y+"h88M500 "+(y+15)+"h54");
        return line(svg,"M444 "+y+"l11 11l25 -33","none",6);
      });
      box(svg,202,134,56,55,YEL);
      for(const [r,fill] of [[139,SKY],[119,"white"]])
        el("circle",{cx:230,cy:308,r,fill,stroke:INK,"stroke-width":3},svg);
      for(let i=0;i<12;i++) line(svg,"M230 202v12").setAttribute("transform","rotate("+i*30+" 230 308)");
      const hand=line(svg,"M230 308V223","none",10,BLUE);
      el("circle",{cx:230,cy:308,r:12,fill:YEL,stroke:INK,"stroke-width":3},svg);
      return t=>{
        hand.setAttribute("transform","rotate("+io(seg(t,0,5))*305+" 230 308)");
        checks.forEach((n,i)=>{
          n.setAttribute("stroke-dasharray",65);
          n.setAttribute("stroke-dashoffset",65*(1-seg(t,1+i*1.5,1.6+i*1.5)));
        });
      };
    })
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
