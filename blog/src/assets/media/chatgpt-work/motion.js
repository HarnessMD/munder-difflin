/* Bright coded scenes for "ChatGPT Work". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, size, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": size, "font-weight": 700, "text-anchor": "middle" }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const about = (n, cx, cy, s = 1, dx = 0, dy = 0, r = 0) => n.setAttribute("transform", `translate(${cx + dx} ${cy + dy}) rotate(${r}) scale(${s}) translate(${-cx} ${-cy})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const hint = (svg, s) => txt(svg, 756, 58, s, { "text-anchor": "end", "font-family": MONO, "font-size": 18, "font-weight": 500, fill: MUTE });
  const land = (n, k, dy = 14) => { n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${dy * (1 - k)})`); };

  /* ---- a zipper drawn around its slider at 0,0; the tag hangs from 0,66 ---- */
  const pull = (p) => {
    const g = el("g", {}, p), tag = el("g", {}, g);
    el("path", { d: "M0 56 V86", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tag);
    el("rect", { x: -84, y: 84, width: 168, height: 46, rx: 15, fill: MINT, stroke: INK, "stroke-width": 3 }, tag);
    el("circle", { cx: 0, cy: 93, r: 4, fill: "#fff", stroke: INK, "stroke-width": 2 }, tag);
    mono(tag, 0, 120, "14 Dec 2026", 20);
    el("rect", { x: -11, y: 10, width: 22, height: 58, rx: 11, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -4, y: 46, width: 8, height: 13, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2 }, g);
    el("rect", { x: -24, y: -18, width: 48, height: 34, rx: 10, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("path", { d: "M-12 -4 H12", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
    return { g, tag };
  };

  const SC = {};

  /* ---- 1. a zipper closes Chat and Work into one conversation ---- */
  SC.zipper = {
    dur: 9, still: 9,
    build(svg, api) {
      const X0 = 140, X1 = 660, Y0 = 112, Y1 = 412, MID = 400, GAP = 14, CY = (Y0 + Y1) / 2;
      const tip = hint(svg, "tap the zipper pull");
      const panel = el("g", {}, svg);
      el("rect", { x: X0 + 12, y: Y0 + 12, width: X1 - X0, height: Y1 - Y0, rx: 28, fill: LIL }, panel);
      el("rect", { x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0, rx: 28, fill: SOFT, stroke: INK, "stroke-width": 3 }, panel);
      el("rect", { x: X0 + 16, y: Y0 + 16, width: X1 - X0 - 32, height: Y1 - Y0 - 32, rx: 18, fill: "none", stroke: MUTE, "stroke-width": 1.5, "stroke-dasharray": "7 7" }, panel);
      const one = mono(svg, MID, CY + 12, "one conversation", 36);
      const tab = (x, w, col, name, sx) => {
        const g = el("g", {}, svg);
        el("rect", { x: x + 12, y: Y0 + 12, width: w, height: Y1 - Y0, rx: 24, fill: LIL }, g);
        el("rect", { x, y: Y0, width: w, height: Y1 - Y0, rx: 24, fill: col, stroke: INK, "stroke-width": 3 }, g);
        el("rect", { x: x + 14, y: Y0 + 14, width: w - 28, height: Y1 - Y0 - 28, rx: 14, fill: "none", stroke: INK, "stroke-width": 1.5, "stroke-dasharray": "7 7" }, g);
        const l = el("g", {}, svg); mono(l, x + w / 2, CY + 14, name, 40);
        return { g, l, sx };
      };
      const tabs = [tab(X0, MID - GAP - X0, SKY, "Chat", -1), tab(MID + GAP, X1 - MID - GAP, LIL, "Work", 1)];
      const teeth = el("g", {}, svg), T = [];
      for (let y = Y0 + 20; y < Y1 - 18; y += 18) {
        T.push({ y, n: el("rect", { y: y - 4.5, width: 16, height: 9, rx: 3, fill: "#fff", stroke: INK, "stroke-width": 2 }, teeth), side: -1 });
        T.push({ y: y + 9, n: el("rect", { y: y + 4.5, width: 16, height: 9, rx: 3, fill: "#fff", stroke: INK, "stroke-width": 2 }, teeth), side: 1 });
      }
      const z = pull(svg);
      const hit = el("g", {}, z.g);
      el("rect", { x: -40, y: -32, width: 80, height: 110, rx: 22, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 6" }, hit);
      z.g.insertBefore(hit, z.g.firstChild);
      let tap = null, from = { s: 1, g: 1 }, last = { s: 0, g: 0 };
      button(z.g, "Zipper pull: open the Chat and Work tabs and close them again", () => { if (tap != null) return; tap = api.now(); from = Object.assign({}, last); api.poke(); });
      const top = Y0 + 6, bot = Y1 + 4;
      return (t, now) => {
        let s = io(seg(t, 1.4, 4.4)), g = seg(t, 4.5, 5.3), sw = t - 5.0, tagK = oc(seg(t, 4.8, 5.3)), oneK = oc(seg(t, 5.6, 6.2));
        if (tap != null) {
          const u = now - tap;
          if (u > 2) { tap = null; api.seek(1.4); return; }
          g = from.g * (1 - io(seg(u, 0, 0.4))); s = from.s * (1 - io(seg(u, 0.3, 1.4)));
          tagK = from.g * (1 - seg(u, 0, 0.3)); oneK = tagK; sw = 4;
        }
        last = { s, g };
        const py = top + (bot - top) * s;
        const enter = (d) => ob(seg(t, d, d + 0.6));
        tabs.forEach((b, i) => {
          const k = enter(0.1 + i * 0.1);
          about(b.g, MID + b.sx * 130, CY, 0.9 + 0.1 * k, 0, 30 * (1 - k)); b.g.setAttribute("opacity", seg(t, 0.1 + i * 0.1, 0.35 + i * 0.1) * (1 - g));
          land(b.l, oc(seg(t, 0.5 + i * 0.1, 0.9 + i * 0.1)) * (1 - seg(g, 0, 0.5)));
        });
        T.forEach((d) => {
          const m = oc(cl((py - d.y + 10) / 24)), x = d.side < 0 ? MID - GAP - 8 + 7 * m : MID + GAP - 8 - 7 * m;
          d.n.setAttribute("x", x);
        });
        teeth.setAttribute("opacity", seg(t, 0.3, 0.6) * (1 - g));
        panel.setAttribute("opacity", seg(g, 0, 0.35)); about(panel, MID, CY, 0.96 + 0.04 * ob(g));
        land(one, oneK, 16);
        const pk = ob(seg(t, 0.8, 1.3));
        tf(z.g, MID, py - 60 * (1 - pk)); z.g.setAttribute("opacity", seg(t, 0.8, 0.95));
        const ang = sw > 0 ? 22 * Math.exp(-1.9 * sw) * Math.cos(5.5 * sw) : 22;
        z.tag.setAttribute("transform", `rotate(${ang} 0 66)`); z.tag.setAttribute("opacity", tagK);
        land(tip, oc(seg(t, 6.4, 6.9)), 8);
      };
    },
  };

  /* ---- 2. a toolbox opens and four tool cards rise out ---- */
  SC.toolbox = {
    dur: 9, still: 9,
    build(svg, api) {
      const tip = hint(svg, "tap a card");
      const rim = el("g", {}, svg);
      el("rect", { x: 250, y: 384, width: 300, height: 30, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, rim);
      const lid = el("g", {}, svg);
      el("rect", { x: 232, y: 368, width: 336, height: 38, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, lid);
      el("rect", { x: 372, y: 356, width: 56, height: 14, rx: 7, fill: YEL, stroke: INK, "stroke-width": 2.5 }, lid);
      mono(lid, 400, 393, "medium reasoning or higher", 17);
      const CARDS = [["make slides", SKY], ["build sites", LIL], ["files in the cloud", MINT], ["take action on the web", BLUE]];
      const W = 320, H = 74, slots = [[230, 132], [570, 132], [230, 226], [570, 226]];
      const cards = CARDS.map(([s, col], i) => {
        const g = el("g", {}, svg), sh = el("rect", { x: -W / 2, y: -H / 2, width: W, height: H, rx: 18, fill: LIL }, g), body = el("g", {}, g);
        el("rect", { x: -W / 2 - 7, y: -H / 2 - 7, width: W + 14, height: H + 14, rx: 24, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 6" }, body);
        el("rect", { x: -W / 2, y: -H / 2, width: W, height: H, rx: 18, fill: col, stroke: INK, "stroke-width": 3 }, body);
        mono(body, 0, 8, s, 21);
        const c = { g, sh, body, x: slots[i][0], y: slots[i][1], st: 1.9 + i * 0.85, lift: 0, liftTo: 0, liftAt: -9, liftFrom: 0, drop: null };
        button(g, `${s}: tap to lift, tap again to drop it back in the box`, () => {
          const n = api.now(); if (live == null) live = { t: lastT, n };
          if (c.drop != null) return;
          if (c.liftTo === 0) { c.liftFrom = c.lift; c.liftTo = 1; c.liftAt = n; }
          else { c.drop = n; c.liftFrom = c.lift; c.liftTo = 0; c.liftAt = n; }
          api.poke();
        });
        return c;
      });
      const box = el("g", {}, svg);
      el("rect", { x: 250, y: 414, width: 320, height: 136, rx: 16, fill: LIL }, box);
      el("rect", { x: 240, y: 404, width: 320, height: 136, rx: 16, fill: YEL, stroke: INK, "stroke-width": 3 }, box);
      el("path", { d: "M240 468 H560", stroke: INK, "stroke-width": 2.5 }, box);
      el("rect", { x: 380, y: 452, width: 40, height: 32, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, box);
      [272, 528].forEach((x) => el("circle", { cx: x, cy: 436, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2 }, box));
      let live = null, lastT = 0;
      return (t, now) => {
        const T = live ? Math.min(9, live.t + now - live.n) : t; lastT = T;
        const bk = ob(seg(T, 0, 0.6)); about(box, 400, 540, 0.9 + 0.1 * bk, 0, 40 * (1 - bk)); box.setAttribute("opacity", seg(T, 0, 0.2));
        const lk = ob(seg(T, 0.08, 0.68)); about(rim, 400, 540, 0.9 + 0.1 * lk, 0, 40 * (1 - lk)); rim.setAttribute("opacity", seg(T, 0.08, 0.28));
        const ek = ob(seg(T, 0.16, 0.76)), open = ob(seg(T, 0.9, 1.7));
        lid.setAttribute("transform", `translate(0 ${40 * (1 - ek)}) rotate(${-13 * open} 232 406)`); lid.setAttribute("opacity", seg(T, 0.16, 0.36));
        cards.forEach((c, i) => {
          let r = seg(T, c.st, c.st + 0.8), ry = ob(r), rx = oc(r);
          if (c.drop != null) {
            const d = now - c.drop;
            if (d < 0.6) { ry = rx = 1 - io(seg(d, 0, 0.6)); r = 1 - seg(d, 0.3, 0.6); }
            else if (d < 1.1) { ry = rx = 0; r = 0; }
            else { const q = seg(d, 1.1, 1.9); ry = ob(q); rx = oc(q); r = q; if (q >= 1) c.drop = null; }
          }
          c.lift = c.liftFrom + (c.liftTo - c.liftFrom) * ob(seg(now - c.liftAt, 0, 0.45));
          const x = 400 + (c.x - 400) * rx, y = 478 + (c.y - 478) * ry, sc = 0.55 + 0.45 * cl(ry, 0, 1.2), rot = (i % 2 ? 7 : -7) * (1 - cl(ry));
          tf(c.g, x, y, sc, rot);
          c.body.setAttribute("transform", `translate(0 ${-22 * c.lift})`);
          c.sh.setAttribute("transform", `translate(${8 + 6 * c.lift} ${8 + 6 * c.lift})`);
          c.g.setAttribute("opacity", r > 0 || ry > 0.02 ? 1 : 0);
        });
        land(tip, oc(seg(T, 5.8, 6.3)), 8);
      };
    },
  };

  /* ---- 3. a gear gate shifts from Instant toward High ---- */
  const gear = (p, n, r, col) => {
    const st = (Math.PI * 2) / n, ro = r + 8, ri = r - 8, pts = [];
    for (let k = 0; k < n; k++) { const a = k * st; [[ri, -0.32], [ro, -0.16], [ro, 0.16], [ri, 0.32]].forEach(([rr, f]) => pts.push(`${(rr * Math.cos(a + f * st)).toFixed(2)} ${(rr * Math.sin(a + f * st)).toFixed(2)}`)); }
    const g = el("g", {}, p), w = el("g", {}, g);
    el("path", { d: `M${pts.join(" L")} Z`, fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, w);
    el("circle", { r: r * 0.42, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, w);
    el("circle", { r: 6, fill: INK }, w);
    return { g, w };
  };
  SC.gearbox = {
    dur: 10, still: 10,
    build(svg, api) {
      const tip = hint(svg, "tap the knob"); tip.setAttribute("y", 572);
      const gate = el("g", {}, svg);
      el("rect", { x: 72, y: 142, width: 270, height: 392, rx: 26, fill: LIL }, gate);
      el("rect", { x: 60, y: 130, width: 270, height: 392, rx: 26, fill: SOFT, stroke: INK, "stroke-width": 3 }, gate);
      el("rect", { x: 104, y: 170, width: 30, height: 316, rx: 15, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, gate);
      const STOPS = [["Instant", 466], ["Medium", 328], ["High", 190]];
      const pills = STOPS.map(([s, y], i) => {
        const g = el("g", {}, svg);
        el("path", { d: `M138 ${y} H156`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
        const bg = el("rect", { x: 162, y: y - 22, width: 148, height: 44, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        mono(g, 236, y + 8, s, 23);
        return { g, bg, y };
      });
      const BL = [452, 278], TH = (55 * Math.PI) / 180, SK = [BL[0] + 103 * Math.cos(TH), BL[1] + 103 * Math.sin(TH)];
      const gb = gear(svg, 12, 60, BLUE), gs = gear(svg, 8, 40, SKY);
      const ban = el("g", {}, svg);
      el("rect", { x: 418, y: 54, width: 330, height: 58, rx: 14, fill: LIL }, ban);
      el("rect", { x: 408, y: 44, width: 330, height: 58, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 3 }, ban);
      mono(ban, 573, 82, "higher reasoning", 26);
      const CARDS = [["Automatically", MINT, 250, 2.4], ["Suggested", LIL, 366, 5.2]];
      const cards = CARDS.map(([s, col, y, at]) => {
        const g = el("g", {}, svg), glow = el("rect", { x: 576, y: y - 41, width: 208, height: 82, rx: 22, fill: "none", stroke: col, "stroke-width": 6 }, g);
        const bg = el("rect", { x: 584, y: y - 33, width: 192, height: 66, rx: 16, fill: SOFT, stroke: INK, "stroke-width": 3 }, g);
        mono(g, 680, y + 8, s, 21);
        return { g, glow, bg, col, y, at };
      });
      const knob = el("g", {}, svg), wait = el("circle", { r: 30, fill: "none", stroke: LIL, "stroke-width": 4 }, knob);
      el("circle", { r: 40, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 6" }, knob);
      el("circle", { r: 26, fill: YEL, stroke: INK, "stroke-width": 3 }, knob);
      el("circle", { cx: -8, cy: -8, r: 6, fill: "#fff" }, knob);
      let tap = null, from = null, now0 = null, ang = 0, cur = { v: 0, b: 0, l: [0, 0] };
      button(knob, "Knob: shift back to Instant", () => { if (tap != null) return; tap = api.now(); from = JSON.parse(JSON.stringify(cur)); api.poke(); });
      const level = (t) => io(seg(t, 3, 4.1)) + 0.07 * Math.sin(Math.PI * seg(t, 3.9, 4.5));
      return (t, now) => {
        let v = level(t), b = ob(seg(t, 3.5, 4.2)), l = cards.map((c) => seg(t, c.at, c.at + 0.5));
        if (tap != null) {
          const u = now - tap;
          if (u > 1.6) { tap = null; api.seek(1.6); return; }
          const q = io(seg(u, 0, 0.9));
          v = from.v * (1 - q); b = from.b * (1 - io(seg(u, 0, 0.5))); l = from.l.map((x) => x * (1 - seg(u, 0.2, 0.7)));
        }
        cur = { v, b, l };
        const speed = (x) => 36 + 120 * x;
        if (!(now > 0) || now0 == null) { ang = 0; for (let s = 0; s < t; s += 0.05) ang += speed(level(s)) * Math.min(0.05, t - s); }
        else ang += speed(v) * (now - now0);
        now0 = now > 0 ? now : null;
        const gk = ob(seg(t, 0, 0.6)); about(gate, 195, 522, 0.92 + 0.08 * gk, 0, 30 * (1 - gk)); gate.setAttribute("opacity", seg(t, 0, 0.2));
        const active = v < 0.25 ? 0 : v < 0.75 ? 1 : 2;
        pills.forEach((p, i) => { const k = oc(seg(t, 0.3 + i * 0.09, 0.7 + i * 0.09)); land(p.g, k, 12); p.bg.setAttribute("fill", t > 0.8 && i === active ? YEL : "#fff"); });
        const kk = ob(seg(t, 0.6, 1.1)), ky = 466 - 276 * v;
        const pulse = seg(t, 5.8, 7.8), pw = (pulse * 2) % 1;
        wait.setAttribute("opacity", tap == null && pulse > 0 && pulse < 1 ? 1 - pw : 0); wait.setAttribute("r", 30 + 22 * oc(pw));
        tf(knob, 119, ky - 50 * (1 - kk), 1); knob.setAttribute("opacity", seg(t, 0.6, 0.75));
        [[gb, BL, 55 + ang, 0.7], [gs, SK, 257.5 - ang * 1.5, 0.79]].forEach(([g, c, a, d]) => { const k = ob(seg(t, d, d + 0.6)); tf(g.g, c[0], c[1], 0.6 + 0.4 * k); g.g.setAttribute("opacity", seg(t, d, d + 0.15)); g.w.setAttribute("transform", `rotate(${a})`); });
        ban.setAttribute("transform", `translate(0 ${-130 * (1 - b)})`); ban.setAttribute("opacity", cl(b * 3));
        cards.forEach((c, i) => {
          const k = ob(seg(t, 0.88 + i * 0.09, 1.4 + i * 0.09)), on = l[i];
          about(c.g, 680, c.y, (0.9 + 0.1 * k) * (1 + 0.07 * Math.sin(Math.PI * cl(on))), 30 * (1 - k)); c.g.setAttribute("opacity", seg(t, 0.88 + i * 0.09, 1.1 + i * 0.09));
          c.bg.setAttribute("fill", on > 0.5 ? c.col : SOFT); c.glow.setAttribute("opacity", on > 0.5 ? 1 : 0);
        });
        land(tip, oc(seg(t, 8, 8.6)), 8);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 3, still: 3,
    build(svg) {
      const title = txt(svg, 56, 196, "ChatGPT Work", { "font-size": 70, "font-weight": 700 });
      const sub = txt(svg, 58, 246, "Chat and Work became one conversation", { "font-size": 23, "font-weight": 500, fill: MUTE });
      const pill = el("g", {}, svg);
      el("rect", { x: 58, y: 276, width: 166, height: 42, rx: 21, fill: MINT, stroke: INK, "stroke-width": 2.5 }, pill);
      mono(pill, 141, 304, "14 Dec 2026", 19);
      const obj = el("g", {}, svg), CX = 662, PY = 236;
      el("path", { d: `M${CX - 80 + 8} ${PY + 8} V${92 + 18} Q${CX - 80 + 8} ${92 + 8} ${CX - 80 + 18} ${92 + 8} H${CX + 80 - 2} Q${CX + 80 + 8} ${92 + 8} ${CX + 80 + 8} ${92 + 18} V${PY + 8} Z`, fill: LIL }, obj);
      [[-1, SKY], [1, LIL]].forEach(([s, col]) => {
        const g = el("g", { transform: `rotate(${-9 * s} ${CX + 4 * s} ${PY})` }, obj), x = s < 0 ? CX - 4 - 76 : CX + 4;
        el("rect", { x: x + 8, y: PY - 12 + 8, width: 76, height: 150, rx: 14, fill: LIL }, g);
        el("rect", { x, y: PY - 12, width: 76, height: 150, rx: 14, fill: col, stroke: INK, "stroke-width": 3 }, g);
        for (let y = PY + 6; y < PY + 128; y += 16) el("rect", { x: s < 0 ? CX - 10 : CX - 4, y, width: 14, height: 8, rx: 3, fill: "#fff", stroke: INK, "stroke-width": 2 }, g);
      });
      el("path", { d: `M${CX - 80} ${PY} V${92 + 16} Q${CX - 80} 92 ${CX - 64} 92 H${CX + 64} Q${CX + 80} 92 ${CX + 80} ${92 + 16} V${PY} Z`, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, obj);
      for (let y = 106; y < PY - 10; y += 16) { el("rect", { x: CX - 9, y, width: 12, height: 8, rx: 3, fill: "#fff", stroke: INK, "stroke-width": 2 }, obj); el("rect", { x: CX - 3, y: y + 8, width: 12, height: 8, rx: 3, fill: "#fff", stroke: INK, "stroke-width": 2 }, obj); }
      const z = el("g", {}, obj);
      el("rect", { x: -9, y: 8, width: 18, height: 50, rx: 9, fill: YEL, stroke: INK, "stroke-width": 3 }, z);
      el("rect", { x: -3.5, y: 38, width: 7, height: 11, rx: 3.5, fill: "#fff", stroke: INK, "stroke-width": 2 }, z);
      el("rect", { x: -20, y: -14, width: 40, height: 28, rx: 9, fill: YEL, stroke: INK, "stroke-width": 3 }, z);
      tf(z, CX, PY);
      return (t) => {
        land(title, oc(seg(t, 0, 0.6)), 20); land(sub, oc(seg(t, 0.1, 0.7)), 16);
        const pk = ob(seg(t, 0.9, 1.4)); about(pill, 141, 297, 0.8 + 0.2 * pk); pill.setAttribute("opacity", seg(t, 0.9, 1.05));
        const k = ob(seg(t, 0.2, 0.9)); about(obj, CX, 250, 0.85 + 0.15 * k, 0, 30 * (1 - k)); obj.setAttribute("opacity", seg(t, 0.2, 0.4));
      };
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 18px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
