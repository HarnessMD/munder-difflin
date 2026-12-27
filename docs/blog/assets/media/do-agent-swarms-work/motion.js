/* Bright coded scenes for do-agent-swarms-work. Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif';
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
  const paper = "#fff", grey = "#EDEAF4";
  const group = (p, x = 0, y = 0, r = 0) => el("g", {transform: "translate(" + x + " " + y + ") rotate(" + r + ")"}, p);
  const box = (p, x, y, width, height, fill, rx = 10, stroke = INK, sw = 3) =>
    el("rect", {x, y, width, height, rx, fill, stroke, "stroke-width": sw}, p);
  const line = (p, d, w = 3, stroke = INK, fill = "none") =>
    el("path", {d, stroke, fill, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round"}, p);
  const dot = (p, cx, cy, r, fill = YEL, stroke = INK) => el("circle", {cx, cy, r, fill, stroke, "stroke-width": 3}, p);
  const label = (p, x, y, text, size = 24, anchor = "middle", color = INK) =>
    txt(p, x, y, text, {"text-anchor": anchor, "font-size": size, "font-weight": 700, fill: color});
  function tile(p, x, y, w, h, color = paper, r = 14) {
    box(p, x + 4, y + 6, w, h, INK, r);
    return box(p, x, y, w, h, color, r);
  }
  function tickMark(p, x, y, scale = 1) {
    const g = group(p);
    tf(g, x, y, scale);
    line(g, "M-10 0 l7 7 14 -16", 5);
  }
  function heading(svg, n, title, api) {
    box(svg, 32, 28, 64, 44, YEL, 22);
    label(svg, 64, 59, "0" + n, 25);
    label(svg, 116, 62, title, 34, "start");
    if (frozen || calm) return;
    const replay = group(svg, 736, 50);
    dot(replay, 0, 0, 30, paper, BLUE).classList.add("mg-ring");
    dot(replay, 0, 0, 23, paper);
    line(replay, "M-10 -3 A11 11 0 1 1 -9 7 M-11 -12 V-2 H-2", 3.5);
    button(replay, "Replay " + title, () => api.seek(0));
  }
  function scene(key, n, title, draw, dur = 8) {
    SC[key] = {h: 480, dur, still: dur - 0.6, build(svg, api) {
      heading(svg, n, title, api);
      return draw(svg);
    }};
  }
  function cover(tag, a, b, subtitle, art) {
    SC.hero = {w: 960, h: 540, dur: 1, still: 0, build(svg) {
      const note = group(svg, 58, 70, -3);
      tile(note, 0, 0, 256, 48, YEL, 8);
      label(note, 128, 33, tag, 22);
      label(svg, 56, 231, a, 74, "start");
      label(svg, 56, 312, b, b.length > 13 ? 61 : 70, "start");
      line(svg, "M62 349 Q226 338 418 348", 13, YEL);
      label(svg, 58, 426, subtitle, 27, "start");
      const card = group(svg, 735, 267, 5);
      tile(card, -151, -170, 302, 340, grey, 22);
      const tape = group(card, 0, -166, -10);
      box(tape, -67, -15, 134, 30, "#FFE293", 1, "none");
      art(card);
      line(svg, "M903 99 l13 -20 M914 114 l21 -2 M885 91 l-1 -17", 5);
      return () => {};
    }};
  }


  cover("FIELD GUIDE   /   02", "Do agent", "swarms work?", "Six experiments and four rules", g => {
    line(g, "M0 -135 V135", 4);
    [-100,-50,50,100].forEach(x => line(g, "M"+x+" -120 v240",2,"#D3CCDE").setAttribute("stroke-dasharray","6 9"));
    tile(g, 0,-76,119,42,MINT,6);
    tile(g,-106,29,106,42,LIL,6);
    label(g, -63,-43, "+",58);
    label(g, 63,69,"−",58);
  });

  scene("split", 1, "Change against one agent", svg => {
    for (let i = -2; i <= 2; i++) {
      const x = 400+155*i;
      line(svg,"M"+x+" 119 V381",i===0?4:2,i===0?INK:"#DAD4E2");
      label(svg,x,426,["−100%","−50%","0","+50%","+100%"][i+2],22);
    }
    box(svg,40,139,321,85,paper,0,"none");
    label(svg,350,170,"Financial reasoning",28,"end");
    label(svg,350,208,"With a coordinator",22,"end",MUTE);
    box(svg,433,276,309,85,paper,0,"none");
    label(svg,451,305,"PlanCraft",28,"start");
    label(svg,451,342,"All team designs",22,"start",MUTE);
    const gain = group(svg,400,142);
    box(gain,0,0,80.9*3.1,73,MINT,7);
    label(gain,125,49,"+80.9%",35);
    const loss = group(svg,400,277);
    line(loss,"M-217 36 H0",3).setAttribute("stroke-dasharray","4 7");
    box(loss,-217,1,31*3.1,71,LIL,5);
    label(loss,-169,109,"−70% to −39%",24);
    return t => {
      gain.setAttribute("transform","translate(400 142) scale("+oc(seg(t,.1,1.4))+" 1)");
      loss.setAttribute("transform","translate(400 277) scale("+oc(seg(t,1,2.5))+" 1)");
    };
  });

  scene("errors", 2, "How much did errors grow?", svg => {
    const gauges = [17.2,4.4].map((v,i) => {
      const g = group(svg,68,190+172*i);
      label(g,0,-34,["Independent agents","With a coordinator"][i],28,"start");
      label(g,661,-34,v+"×",36,"end");
      tile(g,0,0,660,56,grey,9);
      const band = box(g,0,0,0,56,[LIL,MINT][i],8);
      for (let k=1;k<20;k++) line(g,"M"+k*33+" 2 v"+(k%5===0?26:12),2);
      for(let k=0;k<=20;k+=5) label(g,k*33,93,k+"×",21);
      const head = group(g);
      line(head,"M-9 -15 H9 L0 -3 Z",3,INK,YEL);
      return {band,head,v};
    });
    return t => gauges.forEach(({band,head,v},i) => {
      const pos = 33*v*oc(seg(t,.4*i,1.9+.4*i));
      band.setAttribute("width",pos);
      tf(head,pos,0);
    });
  });

  scene("restart", 3, "32 million weighted tokens", svg => {
    const blocks = [];
    ["One agent with restarts","Team of eight"].forEach((s,i) => {
      const g = group(svg,192+i*405,113);
      label(g,0,30,s,25);
      if (!i) line(g,"M-135 126 H135",4);
      for(let j=0;j<8;j++) {
        const x = i ? -99+(j%4)*66 : -140+40*j;
        const y = i ? 95+62*Math.floor(j/4) : 126;
        const b = group(g,x,y);
        box(b,i?-24:-16,-23,i?48:32,46,grey,7);
        const fill = box(b,i?-24:-16,-23,i?48:32,46,i?SKY:YEL,7);
        label(b,0,8,j+1,22);
        blocks.push({fill,start:i?.3:.3+j*.34});
      }
      label(g,0,232,["Eight sessions in order","Eight sessions at once"][i],21,"middle",MUTE);
      label(g,0,313,i?"93.2%":"97.0%",62);
    });
    line(svg,"M394 120 V425",2,"#D1C7E1").setAttribute("stroke-dasharray","6 9");
    return t => blocks.forEach(({fill,start})=>fill.setAttribute("opacity",seg(t,start,start+.35)));
  });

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
