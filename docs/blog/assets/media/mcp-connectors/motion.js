/* Bright coded scenes for "MCP connectors". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const SC = {};
  const box = (g, x, y, width, height, fill, rx = 16) =>
    el("rect", { x, y, width, height, rx, fill, stroke: INK, "stroke-width": 4 }, g);
  const line = (g, d, fill = "none", stroke = INK, width = 4) =>
    el("path", { d, fill, stroke, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  const dot = (g, cx, cy, r, fill) => el("circle", { cx, cy, r, fill, stroke: INK, "stroke-width": 4 }, g);
  const label = (g, x, y, s, size = 28) => txt(g, x, y, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700 });

  function device(g, local) {
    if (local) {
      box(g, -68, -50, 136, 90, LIL, 10);
      box(g, -55, -37, 110, 63, "#fff", 5);
      line(g, "M-84 40 H84 Q82 58 65 58 H-65 Q-82 58 -84 40Z", LIL);
      line(g, "M-30 -20 l15 14 -15 14 M0 8 h27", "none", INK, 7);
    } else {
      line(g, "M-52 45 a32 32 0 0 1 -1 -64 a48 48 0 0 1 93 -5 a35 35 0 1 1 9 69Z", SKY);
      line(g, "M0 22 V-25 M-16 -9 L0 -25 L16 -9", "none", INK, 6);
    }
  }

  SC.routes = {
    dur: 8, still: 2,
    build(svg) {
      let choice = null;
      const wires = [212, 588].map(x => {
        const d = 'M400 129 V154 Q400 185 ' + (x < 400 ? 365 : 435) + ' 185 H' + x + ' V262';
        line(svg, d, "none", INK, 18);
        return line(svg, d, "none", SOFT, 11);
      });
      box(svg, 295, 50, 210, 81, YEL, 40);
      label(svg, 400, 101, "Your app", 32);
      const tip = label(svg, 400, 552, "", 26);
      const options = ["Remote", "Local"].map((name, i) => {
        const g = el("g", {}, svg);
        tf(g, i ? 588 : 212, 355);
        const ring = box(g, -169, -124, 338, 258, "transparent", 30);
        ring.setAttribute("class", "mg-ring");
        ring.setAttribute("stroke-dasharray", "4 9");
        const panel = box(g, -157, -112, 314, 234, "#fff", 24);
        const icon = el("g", {}, g);
        device(icon, i);
        label(g, 0, 55, name, 32);
        const action = i ? "Run a command" : "Enter a URL";
        label(g, 0, 93, action, 25);
        const packet = dot(svg, 0, 0, 13, YEL);
        const length = wires[i].getTotalLength();
        button(g, name + ". " + action, () => {
          choice = choice === i ? null : i;
          update(calm ? 2 : 0);
        });
        return { g, icon, panel, packet, length };
      });
      function update(t) {
        const active = choice ?? Math.floor(t / 4);
        tip.textContent = active ? "Your app starts the server on this computer." : "Your app connects to a server over HTTPS.";
        options.forEach(({ g, icon, panel, packet, length }, i) => {
          const on = active === i;
          g.setAttribute("aria-pressed", choice === i);
          panel.setAttribute("fill", on ? SOFT : "#fff");
          wires[i].setAttribute("stroke", on ? YEL : SOFT);
          const pos = wires[i].getPointAtLength(length * (0.08 + 0.75 * io((t % 4) / 4)));
          tf(packet, pos.x, pos.y, on ? 1 : 0);
          tf(icon, 0, -37, .86, on ? Math.sin(t * Math.PI) * 4 : 0);
        });
      }
      return update;
    },
  };

  SC.notes = {
    dur: 8, still: 5,
    build(svg) {
      box(svg, 130, 48, 540, 78, SKY, 39);
      label(svg, 400, 98, "When do we launch?", 34);
      const book = el("g", {}, svg);
      tf(book, 236, 347, 1, -6);
      box(book, -148, -158, 295, 329, LIL);
      box(book, -134, -166, 268, 320, "#fff");
      for (let y = -128; y < 135; y += 42) line(book, 'M-147 ' + y + ' h28', "none", INK, 8);
      label(book, 4, -103, "Launch plan", 29);
      for (let y = -68; y < 108; y += 32) {
        if (y === -4) continue;
        line(book, 'M-86 ' + y + ' h' + (y === 92 ? 115 : 173), "none", SOFT, 13);
      }
      const highlight = el("rect", { x: -94, y: -24, width: 187, height: 40, rx: 8, fill: YEL }, book);
      label(book, 0, 6, "12 May");
      label(book, 103, 133, "4", 21);
      const glass = el("g", {}, svg);
      box(glass, -13, 64, 26, 101, YEL, 12);
      dot(glass, 0, 0, 69, SKY).setAttribute("fill-opacity", .2);
      line(glass, "M-49 -6 Q-48 -35 -20 -45", "none", BLUE, 7);
      const result = el("g", {}, svg);
      box(result, -148, -90, 296, 180, MINT, 24);
      label(result, 0, -17, "12 May", 49);
      line(result, "M-120 8 H120", "none", INK, 2);
      label(result, 0, 54, "Launch plan, p. 4", 26);
      return t => {
        const find = seg(t, 2.5, 3.1) - seg(t, 7, 7.7);
        highlight.setAttribute("opacity", find);
        tf(glass, 236 + 61 * Math.sin(2 * Math.PI * t / 2.5) * (1 - find), 343 - 106 * (1 - io(seg(t, 0, 2.6))) - 106 * io(seg(t, 7, 8)), 1, -28);
        tf(result, 586, 342, ob(seg(t, 3, 3.8)) * (1 - io(seg(t, 7, 7.7))));
      };
    },
  };

  SC.office = {
    dur: 9, still: 6.2,
    build(svg) {
      label(svg, 400, 87, "Draft an email", 33);
      label(svg, 400, 538, "Email draft", 33);
      line(svg, "M189 222 Q189 149 265 149 H550 Q611 149 611 205 M593 190 L611 209 L629 190");
      line(svg, "M611 382 Q611 450 550 450 H258 Q189 450 189 392 M171 407 L189 388 L207 407");
      line(svg, "M112 234 H266 Q289 234 289 258 V328 Q289 352 266 352 H155 L112 382 V352 Q89 352 89 328 V258 Q89 234 112 234Z", SKY);
      const dots = [146, 189, 232].map(x => dot(svg, x, 293, 10, "#fff"));
      label(svg, 189, 491, "Chat", 25);
      box(svg, 526, 248, 170, 120, LIL, 7);
      line(svg, "M506 255 L539 213 H683 L716 255 Z", YEL);
      box(svg, 589, 302, 44, 66, "#fff", 4);
      const windows = [545, 646].map(x => box(svg, x, 274, 31, 42, SKY, 4));
      label(svg, 611, 491, "Munder Difflin", 25);
      const task = el("g", {}, svg);
      box(task, -43, -26, 86, 52, YEL, 9);
      line(task, "M-23 -7 H23 M-23 7 H6");
      const mail = el("g", {}, svg);
      box(mail, -43, -27, 86, 54, MINT, 7);
      line(mail, "M-41 -23 L0 6 L41 -23");
      return t => {
        const send = io(seg(t, .6, 3.2)), reply = io(seg(t, 4.9, 7.5));
        tf(task, 232 + 336 * send, 149, ob(seg(t, 0, .6)) * (1 - seg(t, 3.1, 3.6)));
        tf(mail, 568 - 336 * reply, 450, ob(seg(t, 4.3, 4.9)) * (1 - seg(t, 7.4, 7.9)));
        windows.forEach((n, i) => n.setAttribute("fill", t > 3 + i / 3 && t < 5 ? YEL : SKY));
        dots.forEach((n, i) => n.setAttribute("fill", t > 7.4 + i / 5 ? MINT : "#fff"));
      };
    },
  };

  SC.hero = {
    w: 960, h: 540, dur: 1, still: 0,
    build(svg) {
      txt(svg, 60, 190, "MCP", { "font-size": 88, "font-weight": 700 });
      txt(svg, 60, 277, "Connectors", { "font-size": 82, "font-weight": 700 });
      line(svg, "M67 305 H485", "none", YEL, 15);
      txt(svg, 60, 369, "Where to use them, what they do", { "font-size": 29, fill: MUTE });
      txt(svg, 60, 410, "and how to connect", { "font-size": 29, fill: MUTE });
      const d = "M747 155 H656 C554 155 554 271 656 271 H824 C926 271 926 387 824 387 H727";
      line(svg, d, "none", INK, 21);
      line(svg, d, "none", YEL, 12);
      const cloud = el("g", {}, svg), laptop = el("g", {}, svg);
      device(cloud, false);
      device(laptop, true);
      tf(cloud, 790, 139, 1.47, 9);
      tf(laptop, 653, 398, 1.36, -7);
      dot(svg, 740, 271, 24, MINT);
      line(svg, "M729 271 l8 8 15 -17");
      return () => {};
    },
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
