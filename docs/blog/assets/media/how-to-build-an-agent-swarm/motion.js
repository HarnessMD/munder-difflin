/* Bright coded scenes for how-to-build-an-agent-swarm. Vanilla JS, no library.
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


  function envelope(p, x, y, color = YEL) {
    const g = group(p, x, y);
    box(g, -23, -16, 46, 32, color, 5);
    line(g, "M-21 -13 L0 1 21 -13", 2.5);
    return g;
  }
  cover("FIELD GUIDE   /   01", "How to build", "an agent swarm", "Tool calls, handoffs and workflows", g => {
    line(g, "M0 -88 V-55 H-85 V50 H0 V104 M0 -55 H85 V50 H0", 5);
    envelope(g, 0, -104);
    [-85,85].forEach((x,i) => {
      tile(g, x-33, -35, 66, 66, [MINT,SKY][i]);
      tickMark(g, x, 0, 1.5);
    });
    tile(g, -55, 89, 110, 42, YEL);
    label(g, 0, 117, "Report", 23);
  });

  scene("routes", 1, "Where does the request go?", svg => {
    const routes = ["Tool call","Handoff","Coded fan out"].map((name,i) => {
      const g = group(svg, 150 + 248*i, 109);
      const color = [SKY, LIL, MINT][i];
      tile(g, -106, 0, 212, 268, color, 23);
      label(g, 0, 40, name, 25);
      box(g, -88, 61, 176, 162, paper, 14);
      for (let k = 0; k < 3; k++) dot(g, 46+16*k, 245, 4, k === i ? YEL : paper);
      line(g, "M-78 245 H-39", 6);
      const d = ["M-52 139 V104 H52 V180 H-52 Z", "M-52 142 H52", "M-60 142 L0 96 60 142 0 188 Z"][i];
      line(g, d, 12, grey);
      line(g, d, 3);
      if (i === 0) line(g, "M-2 96 l10 8 -10 8 M2 172 l-10 8 10 8");
      if (i === 1) line(g, "M-7 130 l14 12 -14 12", 5);
      if (i === 2) [96,188].forEach(y=>box(g,-13,y-13,26,26,color,6));
      const x = i===2 ? 60 : 52;
      dot(g,-x,142,17,color);
      dot(g,x,142,17,color);
      label(g, 0, 329, ["Answer returns","Control moves","Results join"][i], 23);
      return [dot(g,0,0,10), i===2 ? dot(g,0,0,10) : null];
    });
    return t => {
      const k = io(seg(t % 4, .3, 3.4));
      const pts = [[-52,142],[-52,104],[52,104],[52,180],[-52,180],[-52,142]];
      const j = Math.min(4, Math.floor(5*k)), f = 5*k-j;
      const [x,y] = pts[j];
      tf(routes[0][0], x+(pts[j+1][0]-x)*f, y+(pts[j+1][1]-y)*f);
      tf(routes[1][0], -52+104*k, 142);
      routes[2].forEach((ball,i) => tf(ball, -60+120*k, 142+(i?46:-46)*(1-Math.abs(2*k-1))));
    };
  });

  scene("cost", 2, "The same SQL tests, two bills", svg => {
    const rolls = ["Mixed models","GPT-5.5 only"].map((name,i) => {
      const g = group(svg, 213+372*i, 120, i ? 2 : -2);
      tile(g,-155,0,310,65,i ? LIL : SKY);
      line(g,"M-128 44 H128",12);
      const sheet = group(g,0,44);
      line(sheet,"M-122 0 H122 V202 L103 188 82 202 61 188 41 202 20 188 0 202 -20 188 -41 202 -61 188 -82 202 -103 188 -122 202 Z",3,INK,paper);
      label(sheet,0,51,name,25);
      line(sheet,"M-94 76 H94",2).setAttribute("stroke-dasharray","6 8");
      label(sheet,0,141,["$1,339","$10,565"][i],45);
      const seal = group(svg,213+372*i,414);
      box(seal,-103,-22,206,44,MINT,22);
      tickMark(seal,-71,0);
      label(seal,16,8,"Tests passed",21);
      return {sheet,seal};
    });
    return t => rolls.forEach(({sheet,seal},i) => {
      sheet.setAttribute("transform","translate(0 44) scale(1 "+oc(seg(t,i*.6,i*.6+1.6))+")");
      tf(seal,213+372*i,414,ob(seg(t,2+i*.4,2.6+i*.4)));
    });
  });

  scene("office", 3, "Three desks, one assignment", svg => {
    const desks = ["Claude Code","Codex","Gemini CLI"].map((name,i) => {
      const g = group(svg,148+i*250,221);
      const c = [YEL, SKY, MINT][i];
      box(g,-21,29,42,53,c,2);
      box(g,-54,71,108,13,c,6);
      tile(g,-94,-85,188,132,c);
      box(g,-80,-70,160,86,paper,7);
      label(g,0,-19,name,23);
      const lamp = dot(g,65,32,5,paper);
      line(g,"M-43 28 H25",4);
      box(g,-108,86,216,20,c,5);
      line(g,"M-90 107 V133 M90 107 V133",7);
      label(g,0,147,["Plan","Write","Check"][i],27);
      return lamp;
    });
    line(svg,"M148 420 H648",4).setAttribute("stroke-dasharray","7 10");
    [148,398,648].forEach(x => dot(svg,x,420,8,paper));
    const mail = envelope(svg,148,420);
    return t => {
      const k = io(seg(t,1,2.3))+io(seg(t,3.3,4.6));
      tf(mail,148+k*250,420-24*Math.sin(k*Math.PI)**2,1.25);
      desks.forEach((d,i)=>d.setAttribute("fill",k>=i ? INK : paper));
    };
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
