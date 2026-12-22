/* Bright coded scenes for ai-agent-swarms-without-tests. Vanilla JS, no library.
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


  function draft(g, x, y) {
    const sheet = group(g,x,y,-5);
    tile(sheet,-66,-81,132,162,paper,4);
    box(sheet,-48,-60,55,12,LIL,4);
    line(sheet,"M-48 -27 H47 M-48 -9 H47 M-48 9 H12",5);
    return sheet;
  }
  function stamp(g,x,y,color) {
    const h = group(g,x,y);
    line(h,"M-20 0 Q-5 -12 -22 -37 Q-29 -63 0 -63 Q29 -63 22 -37 Q5 -12 20 0 Z",3,INK,color);
    box(h,-36,-4,72,18,color,6);
    box(h,-30,14,60,7,INK,2);
    return h;
  }
  cover("FIELD GUIDE   /   03", "Who checks", "the draft?", "How to test AI agent swarms", g => {
    const d = draft(g,-22,11);
    tf(d,-22,11,1.5,-13);
    dot(d,17,43,24,MINT);
    tickMark(d,17,43,1.2);
    tf(stamp(g,0,0,YEL),77,-31,1.45,19);
  });

  scene("branches", 1, "The same branch name", svg => {
    const cells = [];
    for (let i=0;i<30;i++) {
      const x = 75+i%10*72, y = 147+Math.floor(i/10)*72;
      const g = group(svg,x,y);
      const card = box(g,-28,-28,56,56,grey,12);
      line(g, "M-8 15 V-15 M-8 4 Q10 4 10 -12",3);
      [[-8,-15],[-8,15],[10,-12]].forEach(([a,b])=>dot(g,a,b,4,paper));
      if(i<18) cells.push(card);
    }
    box(svg,96,367,608,72,"#FFF4D9",36,"none");
    label(svg,400,413,"18 of 30 agents chose one name",30);
    return t=>cells.forEach((c,i)=>c.setAttribute("fill",t>.14*i+.15?YEL:grey));
  });

  scene("rubric", 2, "Who answered the survey?", svg => {
    const marks = ["Draft","Source"].map((name,i)=>{
      const g = group(svg,211+i*374,217,i?2:-2);
      tile(g,-156,-101,312,211,paper,7);
      box(g,-135,-81,114,39,i?SKY:LIL,7);
      label(g,-78,-53,name,23);
      label(g,-128,2,i?"We surveyed":"Most",26,"start");
      const mark = box(g,-133,11,251,36,YEL,2,"none");
      label(g,-128,38,i?"email respondents":"customers",25,"start");
      label(g,-128,74,i?"about support.":"prefer phone help.",24,"start");
      return mark;
    });
    const verdict = group(svg,400,409,-2);
    tile(verdict,-221,-30,442,60,YEL,10);
    label(verdict,0,10,"Hold for a narrower claim",28);
    return t=>{
      marks.forEach((bar,i)=>bar.setAttribute("width",(i?236:143)*oc(seg(t,.4+i,1.3+i))));
      tf(verdict,400,409,ob(seg(t,2.5,3.1)),-2);
    };
  });

  scene("stamps", 3, "A draft goes through review", svg => {
    const ink = [LIL,SKY,YEL,MINT];
    box(svg,39,352,722,51,grey,25);
    const wheels = Array.from({length:16},(_,i)=>{
      const rotor = group(svg,68+44*i,377);
      dot(rotor,0,0,14,paper);
      line(rotor,"M-7 0 H7",3);
      return rotor;
    });
    const heads = ["Writer","Checker","Script","Person"].map((name,i)=>{
      const x=118+i*188;
      label(svg,x,111,name,27);
      label(svg,x,448,["Draft","Evidence","Counts","Decision"][i],23);
      return stamp(svg,x,208,ink[i]);
    });
    const sheet = draft(svg,118,269);
    heads.forEach(h=>svg.appendChild(h));
    const marks = ink.map((c,i)=>{
      const mark=group(sheet,-45+30*i,46);
      dot(mark,0,0,13,c);
      tickMark(mark,0,0,.65);
      return mark;
    });
    return t=>{
      let stage=0;
      heads.forEach((h,i)=>{
        const s=t-1.8*i;
        if(i<3) stage+=io(seg(s,1.1,1.7));
        const press=io(seg(s,.25,.6))-io(seg(s,.65,1));
        tf(h,118+i*188,174+100*press,.7);
        marks[i].setAttribute("opacity",s>.55?1:0);
      });
      tf(sheet,118+188*stage,269,.94);
      wheels.forEach((w,i)=>tf(w,68+i*44,377,1,stage*360));
    };
  },9);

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
