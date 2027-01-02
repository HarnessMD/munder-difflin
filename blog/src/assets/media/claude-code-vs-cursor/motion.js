/* Bright coded scenes for "Claude Code or Cursor?". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88", PALE = "#FFF3D2";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const S = { stroke: INK, "stroke-width": 2.5 };
  const head = (p, s) => txt(p, 48, 66, s, { "font-size": 22, "font-weight": 500, fill: MUTE });
  const box = (p, x, y, w, h, fill = "#fff", rx = 14, a = {}) => el("rect", Object.assign({ x, y, width: w, height: h, rx, fill }, S, a), p);
  const pill = (p, cx, y, w, s, fill = MINT, a = {}) => {
    const g = el("g", a, p);
    el("rect", Object.assign({ x: cx - w / 2, y, width: w, height: 48, rx: 24, fill }, S), g);
    txt(g, cx, y + 31, s, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    return g;
  };
  const tag = (p, cx, y, s, fill = YEL, a = {}) => {
    const w = 22 + s.length * 9.6, g = el("g", a, p);
    el("rect", { x: cx - w / 2, y, width: w, height: 30, rx: 15, fill, stroke: INK, "stroke-width": 2 }, g);
    txt(g, cx, y + 21, s, { "text-anchor": "middle", "font-size": 16, "font-weight": 700 });
    return g;
  };
  const tick = (p, cx, cy, r = 18) => {
    const g = el("g", {}, p);
    const c = el("circle", Object.assign({ cx, cy, r, fill: SOFT }, S), g);
    const k = r / 18, d = `M${cx - 9 * k} ${cy + 1 * k} L${cx - 2 * k} ${cy + 8 * k} L${cx + 10 * k} ${cy - 7 * k}`;
    const t = el("path", { d, stroke: INK, "stroke-width": 3.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": 40, "stroke-dashoffset": 40 }, g);
    return { g, set(v) { c.setAttribute("fill", v > 0 ? MINT : SOFT); t.setAttribute("stroke-dashoffset", 40 * (1 - oc(cl(v)))); } };
  };
  /* a small office building; lit(k) fades its windows between pale (0) and yellow (1) */
  const building = (p, x, base, w, h, label, roof = BLUE) => {
    const g = el("g", {}, p), y = base - h, wins = [];
    el("path", Object.assign({ d: `M${x - 10} ${y} L${x + w / 2} ${y - 46} L${x + w + 10} ${y} Z`, fill: roof, "stroke-linejoin": "round" }, S), g);
    box(g, x, y, w, h, "#fff", 6);
    const cols = 3, rows = Math.max(2, Math.round((h - 80) / 56)), gw = (w - 40 - (cols - 1) * 14) / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) wins.push(el("rect", { x: x + 20 + c * (gw + 14), y: y + 20 + r * 52, width: gw, height: 36, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2 }, g));
    el("rect", Object.assign({ x: x + w / 2 - 17, y: base - 46, width: 34, height: 46, rx: 4, fill: SOFT }, S), g);
    if (label) txt(g, x + w / 2, base + 34, label, { "text-anchor": "middle", "font-size": 20, "font-weight": 600 });
    el("path", Object.assign({ d: `M${x - 26} ${base} H${x + w + 26}`, "stroke-linecap": "round" }, S), g);
    return { g, x, y, w, h, base, lit(k) { wins.forEach((n) => n.setAttribute("fill", k > 0.5 ? YEL : SOFT)); g.setAttribute("opacity", 0.55 + 0.45 * cl(k)); } };
  };
  /* a folder with a tab */
  const folder = (p, x, y, w, h, fill, label, a = {}) => {
    const g = el("g", a, p);
    const body = el("path", Object.assign({ d: `M${x} ${y + 14} Q${x} ${y} ${x + 14} ${y} H${x + w * 0.38} L${x + w * 0.46} ${y + 20} H${x + w - 14} Q${x + w} ${y + 20} ${x + w} ${y + 34} V${y + h - 14} Q${x + w} ${y + h} ${x + w - 14} ${y + h} H${x + 14} Q${x} ${y + h} ${x} ${y + h - 14} Z`, fill, "stroke-linejoin": "round" }, S), g);
    const t = label ? txt(g, x + w / 2, y + h / 2 + 18, label, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 }) : null;
    return { g, body, t, fill(c) { body.setAttribute("fill", c); } };
  };
  /* a paper card with two lines */
  const card = (p, w = 92, h = 60) => {
    const g = el("g", {}, p);
    box(g, 0, 0, w, h, "#fff", 8);
    el("path", { d: `M12 20 H${w - 14}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
    el("path", { d: `M12 36 H${w - 34}`, stroke: MUTE, "stroke-width": 3, "stroke-linecap": "round" }, g);
    return { g, at(x, y, r = 0) { g.setAttribute("transform", `translate(${x} ${y}) rotate(${r} ${w / 2} ${h / 2})`); } };
  };
  /* a calendar leaf */
  const leaf = (p, x, y, s, w = 64, fill = "#fff") => {
    const g = el("g", {}, p);
    const r = box(g, x, y, w, w, fill, 10);
    el("path", { d: `M${x} ${y + 18} H${x + w}`, stroke: INK, "stroke-width": 2.5 }, g);
    el("rect", { x, y, width: w, height: 18, rx: 9, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
    const t = txt(g, x + w / 2, y + w - 14, s, { "text-anchor": "middle", "font-family": MONO, "font-size": w > 70 ? 22 : 20, "font-weight": 700 });
    return { g, r, t };
  };
  /* make a group a real control: mouse, touch, Enter and Space */
  const hit = (g, label, fn, ring) => {
    if (ring) el("rect", { class: "mg-ring", x: ring[0], y: ring[1], width: ring[2], height: ring[3], rx: 14, fill: "none", stroke: BLUE, "stroke-width": 4 }, g);
    g.classList.add("mg-hit"); g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", label);
    g.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* the whole scene as one control, laid over everything drawn so far */
  const cover = (svg, label, fn) => { const g = el("g", {}, svg); el("rect", { width: 800, height: 600, fill: "#fff", "fill-opacity": 0 }, g); hit(g, label, fn, [5, 5, 790, 590]); return g; };
  const titleCard = (svg, kicker, l1, l2, sub) => {
    el("rect", Object.assign({ x: 64, y: 52, width: 40 + kicker.length * 12, height: 42, rx: 21, fill: YEL }, S), svg);
    txt(svg, 84 + kicker.length * 6, 80, kicker, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    txt(svg, 64, 208, l1, { "font-family": MONO, "font-size": 46, "font-weight": 700 });
    if (l2) txt(svg, 64, 268, l2, { "font-family": MONO, "font-size": 46, "font-weight": 700 });
    el("path", { d: `M68 ${l2 ? 300 : 240} H250`, stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
    txt(svg, 64, l2 ? 362 : 302, sub, { "font-size": 26, "font-weight": 500, fill: MUTE });
  };
  const SC = {};

  /* ---- a conveyor with three stations and a parcel ---- */
  const conveyor = (svg, y, names) => {
    el("path", { d: `M70 ${y} H730`, stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    for (let x = 90; x <= 710; x += 62) el("circle", { cx: x, cy: y + 16, r: 8, fill: SOFT, stroke: INK, "stroke-width": 2 }, svg);
    const st = names.map((s, i) => {
      const x = 200 + i * 200, g = el("g", {}, svg);
      const r = box(g, x - 82, y - 190, 164, 70, "#fff", 16);
      txt(g, x, y - 146, s, { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      el("path", { d: `M${x} ${y - 120} V${y - 74}`, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 6" }, g);
      return { x, r };
    });
    const parcel = el("g", {}, svg);
    box(parcel, -32, -56, 64, 54, YEL, 8);
    el("path", { d: "M0 -56 V-2 M-32 -34 H32", stroke: INK, "stroke-width": 2.5 }, parcel);
    return (t, t0, t1) => {
      const x = lerp(60, 740, seg(t, t0, t1));
      parcel.setAttribute("transform", `translate(${x} ${y - 4})`);
      st.forEach((s) => s.r.setAttribute("fill", x > s.x ? MINT : "#fff"));
    };
  };
  /* ---- shared by the scenes below ---- */
  const at = (n, a) => { for (const k in a) n.setAttribute(k, a[k]); return n; };
  const see = (n, k) => n.setAttribute("opacity", cl(k));
  const move = (n, x, y, r = 0, s = 1) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const bk = (x) => { x = cl(x); return 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
  const ln = (p, d, a = {}) => el("path", Object.assign({ d, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, a), p);
  const restart = (svg, api) => cover(svg, "Restart the animation", () => api.seek(0));
  /* a label in a rounded box, sized to its own text; an = s, m or e */
  const chip = (p, x, cy, s, o = {}) => {
    const { fill = "#fff", size = 20, an = "m", mono = 0, h = size * 2, pad = size * 0.8, rx = h / 2 } = o;
    const g = el("g", {}, p), r = el("rect", { fill, stroke: INK, "stroke-width": 2 }, g);
    const t = txt(g, 0, 0, s, { "font-size": size, "font-weight": 700, "font-family": mono ? MONO : SANS });
    const w = t.getComputedTextLength() + pad * 2, x0 = an === "s" ? x : an === "e" ? x - w : x - w / 2;
    at(r, { x: x0, y: cy - h / 2, width: w, height: h, rx }); at(t, { x: x0 + pad, y: cy + size * 0.35 });
    return { g, r, t, w, x: x0 };
  };
  /* a round faced helper: two eyes and a mouth */
  const bot = (p, x, y, w, fill = LIL) => {
    const g = el("g", {}, p), u = w / 60;
    ln(g, `M${x} ${y - 30 * u} V${y - 42 * u}`); el("circle", { cx: x, cy: y - 45 * u, r: 4.5 * u, fill: YEL, stroke: INK, "stroke-width": 2 }, g);
    const f = box(g, x - 30 * u, y - 30 * u, w, 52 * u, fill, 16 * u);
    [-11, 11].forEach((d) => el("circle", { cx: x + d * u, cy: y - 6 * u, r: 4 * u, fill: INK }, g));
    ln(g, `M${x - 8 * u} ${y + 8 * u} Q${x} ${y + 14 * u} ${x + 8 * u} ${y + 8 * u}`);
    return { g, f };
  };
  /* a magnifying glass, lens centred on 0 0 */
  const glass = (p, r, fill = SKY) => {
    const g = el("g", {}, p), a = r * 0.72;
    ln(g, `M${a} ${a} L${a + r * 0.95} ${a + r * 0.95}`, { "stroke-width": r * 0.34 });
    el("circle", { r, fill, "fill-opacity": 0.45, stroke: INK, "stroke-width": 4 }, g);
    ln(g, `M${-r * 0.58} ${-r * 0.2} Q${-r * 0.48} ${-r * 0.56} ${-r * 0.12} ${-r * 0.64}`, { stroke: "#fff", "stroke-width": 4 });
    return g;
  };
  /* the kit's tick, drawn at its own size and then scaled, so its dash always hides the whole stroke */
  const tickAt = (p, x, y, r) => tick(el("g", { transform: `translate(${x} ${y}) scale(${r / 18})` }, p), 0, 0);
  /* the office cast, as the app draws them (src/renderer/src/scene/office/portraitArt.ts, MIT), front frame 18 by 32 */
  const CAST = {"pam":{"p":["#26222e","#784c2a","#925d33","#52341d","#ffddbd","#f7c9aa","#d49e7e","#a87052","#362830","#fcfaf8","#2e262a","#faf8f4","#eb958c","#9e5650","#ecaec0","#a07683","#f4f2ee","#363846","#252630","#2c2830"],"r":["..................","...aaaaaaaaaaaa...","..abcccccbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..",".abbbebbffbbgbbba.",".abbbhgfffghgbbba.",".abbbiifffiiibbba.",".abbbjkfffjlgbbba.",".abbbeffffffgbbba.",".abbbeffgfffgbbba.",".abbbmfggfffmbbba.",".abbbfnffffngbbba.",".abbbffnnnnfgbbba.",".abbbffffffffbbba.",".abbbffgggggfbbba.",".abbbaafffgaabbba.",".abbbopggggpobbba.","..abboooqqooobba..","..apooooqqoooppa..","..apooooqqoooppa..","..apooooqqoooppa..","..apooooqqoooppa..","..apooooqqoooppa..","...aarrsaarrsaa...","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....atttaattta...."]},"jim":{"p":["#26222e","#704929","#5c3c22","#ffddbd","#a87052","#f7c9aa","#d49e7e","#faf8f4","#2e262a","#9e5650","#acc4e0","#758598","#788296","#363846","#252630","#2c2830"],"r":["..................","....aaaaaaaaaa....","...abbbbbbbbbba...","..acccccccccccca..","..acccccccccccca..","..acccccccccccca..","..accdcbbbccccca..","..acceeffcccgcca..","..accdffffffgcca..","..affhifffihgffa..","..affdffffffgffa..","..agfdffgfffgfga..","...afffggfffgfa...","...affjffffjgfa...","...afffjjjjfgfa...","...affffffffffa...","....affgggggfa....","....aaafffgaaa....","...akklgggglkka...","..akkkklmmlkkkka..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","..alkkkkmmkkklla..","...aannoaannoaa...","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....apppaapppa...."]},"kevin":{"p":["#26222e","#f7c9aa","#ffddbb","#cba58b","#ffddbd","#271e14","#3a2c1e","#d49e7e","#a87052","#faf8f4","#2e262a","#9e5650","#6e8cb4","#4b5f7a","#363846","#252630","#2c2830"],"r":["..................","......aaaaaa......",".....abcccbba.....","....adccbbbbda....","...abbbbbbbbbda...","...aabeebbbbbaa...","..afgebbbbbbhgfa..","..afgiibbbiihgfa..","..afgebbbbbbhgfa..","..afgjkbbbkjhgfa..","..afgebbbbbbhgfa..","..abbebbhbbbhbba..","..abbbbhhbbbhbba..","..abbbbbbbbbhbba..","..abbbbllllbhbba..","..ahbbbbbbbbbbha..","...aabbhhhhbbaa...","...aaabhbbhbaaa...","..ammmhhhhhhmmma..",".ammmmmmnmmmmmmma.",".anmmmmmmmmmmmnna.",".anmmmmmnmmmmmnna.",".anmmmmmmmmmmmnna.",".anmmmmmmmmmmmnna.",".anmmmmmmmmmmmnna.","..aaaoopaaoopaaa..","....aoopaaoopa....","....aoopaaoopa....","....aoopaaoopa....","....aoopaaoopa....","....aoopaaoopa....","....aqqqaaqqqa...."]},"dwight":{"p":["#26222e","#4e3b22","#40301c","#2c2113","#f7c9aa","#ffddbd","#d49e7e","#a87052","#ecf0f6","#3c363e","#faf8f4","#2e262a","#9e5650","#b89b3e","#7d692a","#78522e","#363846","#252630","#2c2830"],"r":["..................","....aaaaaaaaaa....","...abbbbbbbbbba...","..acbbdeeeeeccca..","..acccdeeeeeccca..","..acccdeceeeccca..","..accfeeeeeegcca..","..accfheeehegcca..","..acijjjjijjjcca..","..ajjkljejlkjjea..","..aeejjeeejjgeea..","..agefeegeeegega..","...aeeeggeeegea...","...aeeeeeeeegea...","...aeeemmmmegea...","...aeeeeeeeeeea...","....aeegggggea....","....aaaeeegaaa....","...annoggggonna...","..annnnopponnnna..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","..aonnnnppnnnooa..","...aaqqraaqqraa...","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....asssaasssa...."]},"angela":{"p":["#26222e","#ba9a5a","#e3bc6e","#ffddbd","#f7c9aa","#d49e7e","#a87052","#362830","#fcfaf8","#2e262a","#faf8f4","#9e5650","#9692aa","#666374","#ebe9e2","#363846","#252630","#2c2830"],"r":[".......aaaa.......","......abbbba......","....aaabbbbaaa....","...acccccccccca...","..abbbbbbbbbbbba..","...abbbbbbbbbba...","...abdbbeebbfba...","...abdgeeegefba...","...abgheeehghba...","..aeeijeeeikfeea..","..aeedeeeeeefeea..","..afedeefeeefefa..","...aeeeffeeefea...","...aeeeeeeeefea...","...aeeleeeelfea...","...aeeelllleeea...","....aeefffffea....","....aaaeeefaaa....","...ammnffffnmma...","..ammmmmoommmmma..","..anmmmmoommmnna..","..anmmmmoommmnna..","..anmmmmoommmnna..","..anmmmmoommmnna..","..anmmmmoommmnna..","...aappqaappqaa...","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....arrraarrra...."]},"stanley":{"p":["#26222e","#3c3630","#292521","#785038","#8e6246","#5e3e2a","#402a1c","#ecf0f6","#3c363e","#faf8f4","#2e262a","#9e5650","#967856","#66523a","#784e34","#363846","#252630","#2c2830"],"r":["..................","..................","..................","...aaaaaaaaaaaa...","..abccccccccccba..","..abbbddddddbbba..","..abbeddddddfbba..","..abbggdddggfbba..","..abhiiiihiiibba..","..aiijkidikjiiba..","..addiidddiifdda..","..addeddfdddfdda..","..adddbffdbdfdda..","..adddbbbbbdfdda..","..addddlllldfdda..","..afddddddddddfa..","...aaddffffddaa...","...aaadfddfdaaa...","..ammmffffffmmma..",".ammmmmnoonmmmmma.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.",".anmmmmmoommmmnna.","..aaappqaappqaaa..","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....appqaappqa....","....arrraarrra...."]},"oscar":{"p":["#26222e","#221b16","#1c1612","#130f0c","#e8b688","#d6a274","#b07e56","#8a5c3c","#faf8f4","#2e262a","#9e5650","#7a3c4a","#532932","#363846","#252630","#2c2830"],"r":["..................","....aaaaaaaaaa....","...abbbbbbbbbba...","..acbbdcccccccca..","..acccdcccccccca..","..acccdcccccccca..","..acceffffffgcca..","..acchhfffhhgcca..","..acceffffffgcca..","..affijfffjigffa..","..affeffffffgffa..","..agfeffgfffgfga..","...afffggfffgfa...","...affkffffkgfa...","...afffkkkkfgfa...","...affffffffffa...","....affgggggfa....","....aaafffgaaa....","...allmggggmlla...","..alllllllllllla..","..amlllllllllmma..","..amlllllllllmma..","..amlllllllllmma..","..amlllllllllmma..","..amlllllllllmma..","...aannoaannoaa...","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....annoaannoa....","....apppaapppa...."]},"phyllis":{"p":["#26222e","#efc686","#c4a26e","#ffddbd","#f7c9aa","#a87052","#d49e7e","#ecf0f6","#3c363e","#fcfaf8","#2e262a","#faf8f4","#9e5650","#caa0c0","#f6c3ea","#896d83","#363846","#252630","#2c2830"],"r":["..................",".....a.a.a.a......","....ababababaa....","...acccccccccca...","..acccccccccccca..","..acccccccccccca..","..accdcceecccca...","..accfgeeegfgca...","...ahiiiihiiiea...","..aiijkieijliiea..","..aeeiieeeiigeea..","..aeedeegeeegeea..","..aeeeeggeeegeea..","..aeeemeeeemgeea..","..aeeeemmmmegeea..","..ageeeeeeeeeega..","...aaeeggggeeaa...","...aaaegeegeaaa...","..annnggggggnnna..",".annnoooggooonnna.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.",".apnnnnnnnnnnnppa.","..aaaqqraaqqraaa..","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....aqqraaqqra....","....asssaasssa...."]},"ryan":{"p":["#26222e","#33271d","#2a2018","#ffddbd","#f7c9aa","#d49e7e","#a87052","#faf8f4","#2e262a","#9e5650","#3a3a44","#27272e","#eeeeec","#31313d","#282832","#1b1b1f","#2c2830"],"r":[".......a...a......",".....aabaaaba.....","....abbabbbaba....","...acccccccccca...","..acccccccccccca..","...acccccccccca...","...acdcceeccfca...","...acggeeeggfca...","...aedeeeeeefea...","..aeehieeeihfeea..","..aeedeeeeeefeea..","..afedeefeeefefa..","...aeeeffeeefea...","...aeeeeeeeefea...","...aeeejjjjefea...","...aeeeeeeeeeea...","....aeefffffea....","....aaaeeefaaa....","...akkkffffkkka...","..akkklmnomlkkka..","..alkkkloolkklla..","..alkkkkookkklla..","..alkkkkookkklla..","..alkkkkookkklla..","..alkkkkookkklla..","...aallpaallpaa...","....allpaallpa....","....allpaallpa....","....allpaallpa....","....allpaallpa....","....allpaallpa....","....aqqqaaqqqa...."]},"kelly":{"p":["#26222e","#181216","#1d161b","#100c0f","#e8b688","#d6a274","#b07e56","#8a5c3c","#362830","#fcfaf8","#2e262a","#faf8f4","#eb958c","#9e5650","#d45a9e","#ff6ec1","#903d6b","#363846","#252630","#2c2830"],"r":["..................","...aaaaaaaaaaaa...","..abcccccbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..","..abbbbbbbbbbdba..","..abbebbffbbgbba..","..abbhgfffghgbba..","..abbiifffiiibba..","..abbjkfffjlgbba..","..abbeffffffgbba..","..abbeffgfffgbba..","..abbmfggfffmbba..","..abbfnffffngbba..","..abbffnnnnfgbba..","..abbffffffffbba..","..abbffgggggfbba..","..abbaafffgaabba..","..abbooggggoobba..","..abbpppggpppbba..","..abboooooooobba..","..abboooooooobba..","..aqoooooooooqqa..","..aqoooooooooqqa..","..aqoooooooooqqa..","...aarrsaarrsaa...","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....arrsaarrsa....","....atttaattta...."]}};
  /* the Grok mark (as the app ships it) and the Meta mark (Simple Icons, CC0), rasterised at 28 px. Marks belong to their owners. */
  const MARKS = {"grok":["......................#",".......#########.....#.",".....############...##.","....############...##..","...#####..........###..","...###...........####..","..####..........#####..","..###..........######..",".###..........##..###..",".###.........##....###.",".###........##.....###.",".###.......#.......###.",".###......#........###.",".###...............##..","..###.............###..","..###.............###..","..####...........###...","..###...........####...","..##....#.....#####....",".##...############.....",".#....##########.......","#........#####........."],"meta":[".....######......######.....","....########....########....","...##########..####..####...","..####....#######......###..","..###......#####.......###..",".####.......####........###.",".###........####........###.",".###........#####........###","###........#######.......###","###.......###..###.......###","###.......###..####......###","###......###....####.....###","###.....####....####.....###","###.....###......####....###","####...####.......####...###",".#########........#########.",".########..........########.","..######............######.."]};
  /* ---- pixel office kit: art is painted on a small canvas and scaled up by whole pixels ---- */
  const PXK = 3, AW = 320, AH = 180, OUTL = "#26222E";
  const pxCanvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; return { c, g }; };
  const pxPaint = (g) => {
    const F = Math.floor;
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(F(x), F(y), F(w), F(h)); };
    const P = (x, y, c) => R(x, y, 1, 1, c);
    const box = (x, y, w, h, fill, line) => { R(x, y, w, h, line || OUTL); if (fill) R(x + 1, y + 1, w - 2, h - 2, fill); };
    const rbox = (x, y, w, h, fill, line) => { R(x + 1, y, w - 2, h, line || OUTL); R(x, y + 1, w, h - 2, line || OUTL); if (fill) R(x + 1, y + 1, w - 2, h - 2, fill); };
    const vgrad = (x, y, w, h, a, b, steps = 8) => { const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16)); for (let s = 0; s < steps; s++) { const k = s / (steps - 1); R(x, y + (h * s) / steps, w, Math.ceil(h / steps) + 1, `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`); } };
    const rows = (x, y, rs, col) => rs.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === "#") P(x + i, y + j, typeof col === "function" ? col(i, j, r.length, rs.length) : col); });
    const agent = (name, x, y, n) => { const s = CAST[name]; for (let j = 0; j < n; j++) { const r = s.r[j]; for (let i = 0; i < r.length; i++) if (r[i] !== ".") { const k = r.charCodeAt(i), ix = k >= 97 ? k - 97 : k - 65 + 26; P(x + i, y + j, s.p[ix]); } } };
    return { R, P, box, rbox, vgrad, rows, agent, F };
  };

  /* the vendor marks, as faithful small pixel versions */
  const pxMark = (K, kind, cx, cy) => {
    const { R, P, rows, F } = K;
    if (kind === "claude") {
      /* the Claude spark: uneven rays round a small core, in Anthropic's own coral */
      const C = "#D97757", rays = [[-90, 13], [-57, 11], [-25, 13], [8, 11], [40, 13], [72, 12], [104, 13], [136, 11], [168, 13], [200, 12], [232, 12]];
      rays.forEach(([a, L]) => { const r = (a * Math.PI) / 180; for (let s = 0; s <= L; s += 0.5) { const x = cx + Math.cos(r) * s, y = cy + Math.sin(r) * s, w = s < L - 1.5 ? 2 : 1; R(F(x - w / 2 + 0.5), F(y - w / 2 + 0.5), w, w, C); } });
      for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (x * x + y * y <= 5) P(cx + x, cy + y, C);
      return;
    }
    if (kind === "grok") {
      const m = MARKS.grok, w = m[0].length, h = m.length, x0 = F(cx - w / 2), y0 = F(cy - h / 2);
      /* one pixel strokes in the slash are doubled so the mark holds at this size */
      const on = (i, j) => m[j] && m[j][i] === "#";
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (on(i, j)) { P(x0 + i, y0 + j, "#FFFFFF"); if (!on(i - 1, j) && !on(i + 1, j)) P(x0 + i - 1, y0 + j, "#FFFFFF"); }
      return;
    }
    if (kind === "meta") {
      /* the Meta infinity in Meta's two blues, darker at the left as in the mark's gradient */
      const m = MARKS.meta, w = m[0].length, h = m.length;
      rows(F(cx - w / 2), F(cy - h / 2), m, (i) => (i < w * 0.42 ? "#0064E0" : "#0082FB"));
    }
  };

  /* a hosted app as a screen on a stand, its mark on the screen */
  const APPS = {
    claude: { name: "Claude Duet", screen: "#F0EEE6", frame: "#3A3843" },
    grok: { name: "Grok Bot", screen: "#17161C", frame: "#3A3843" },
    meta: { name: "Meta Muse", screen: "#FFFFFF", frame: "#3A3843" },
  };
  const pxDevice = (K, kind, cx, top, foot) => {
    const { R, box, rbox } = K, a = APPS[kind], w = 50, h = 40, x = cx - w / 2;
    R(cx - 2, top + h, 4, foot - top - h - 2, "#4B4F5E"); R(cx - 1, top + h, 1, foot - top - h - 2, "#646979");
    rbox(cx - 9, foot - 3, 18, 3, "#4B4F5E");
    rbox(x, top, w, h, a.frame); R(x + 3, top + 3, w - 6, h - 6, a.screen);
    R(cx - 1, top + h - 2, 2, 1, "#FFC94F");
    pxMark(K, kind, cx, top + h / 2 - 0.5);
    return { cx, top, w, h };
  };

  /* the cable from an app into the office, with data running along it toward the office */
  const pxCable = (K, pts, t, seed) => {
    const { R, P, F } = K, seg = [];
    let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; R(Math.min(x0, x1) - 1, Math.min(y0, y1) - 1, Math.abs(x1 - x0) + 2, Math.abs(y1 - y0) + 2, OUTL); }
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; if (y0 === y1) R(Math.min(x0, x1), y0 - 1, Math.abs(x1 - x0), 1, "#4A4855"); else R(x0 - 1, Math.min(y0, y1), 1, Math.abs(y1 - y0), "#4A4855"); }
    const at = (s) => { for (let i = 0; i < seg.length; i++) { if (s <= seg[i]) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], k = seg[i] ? s / seg[i] : 0; return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]; } s -= seg[i]; } return pts[pts.length - 1]; };
    for (let n = 0; n < 3; n++) { const s = ((t * 22 + seed * 9 + (n * L) / 3) % L + L) % L, [x, y] = at(s); R(F(x) - 1, F(y) - 1, 2, 2, "#FFC94F"); P(F(x) - 1, F(y) - 1, "#FFE9A0"); }
  };

  /* the office: one building, three agents at their desks upstairs */
  const pxOffice = (K, t, cast) => {
    const { R, P, box, rbox, vgrad, agent } = K, ox = 108, ow = 104, top = 34, base = 148;
    R(ox, top, ow, base - top, "#EBCB9C");
    for (let y = top + 4; y < base; y += 5) { R(ox, y, ow, 1, "#DDB886"); for (let x = ox + ((y / 5) % 2 ? 4 : 0); x < ox + ow; x += 9) R(x, y - 4, 1, 4, "#DDB886"); }
    R(ox, top, 1, base - top, OUTL); R(ox + ow - 1, top, 1, base - top, OUTL); R(ox + 1, top, 3, base - top, "#F6DCAE");
    R(ox - 3, top - 8, ow + 6, 9, "#7A5638"); R(ox - 3, top - 8, ow + 6, 1, OUTL); R(ox - 3, top - 7, ow + 6, 2, "#A37853"); R(ox - 3, top, ow + 6, 1, "#5E4430"); R(ox - 3, top - 8, 1, 9, OUTL); R(ox + ow + 2, top - 8, 1, 9, OUTL);
    for (let x = ox; x < ox + ow; x += 8) R(x + 2, top - 3, 4, 2, "#5E4430");
    /* roof sign posts; the sign's words are crisp text laid on top */
    R(ox + 26, top - 18, 2, 10, "#5E4430"); R(ox + ow - 28, top - 18, 2, 10, "#5E4430");
    /* upstairs: three windows, an agent at each desk */
    cast.forEach((name, i) => {
      const wx = ox + 8 + i * 32, wy = top + 10, ww = 26, wh = 38;
      box(wx - 1, wy - 1, ww + 2, wh + 2, "#7A5638"); vgrad(wx + 1, wy + 1, ww - 2, wh - 2, "#FFF1D2", "#F6D49E", 6);
      R(wx + 1, wy + 1, ww - 2, 7, "#E9D3B0"); for (let y = wy + 1; y < wy + 8; y += 2) R(wx + 1, y, ww - 2, 1, "#D9BE96");
      const bob = Math.sin(t * 9 + i * 2) > 0.6 ? 1 : 0;
      agent(name, wx + 4, wy + 9 + bob, 22 - bob);
      if (i !== 1) { const bx = wx + 15, by = wy + 1, k = Math.floor(t * 3 + i) % 3; rbox(bx, by, 12, 8, "#FFFFFF"); P(bx + 2, by + 8, OUTL); P(bx + 3, by + 8, "#FFFFFF"); P(bx + 3, by + 9, OUTL);
        if (i === 0) [0, 1, 2].forEach((d) => R(bx + 3 + d * 3, by + 3, 2, 2, d === k ? "#26222E" : "#B8BEC6")); else { P(bx + 3, by + 4, "#3F8F5E"); P(bx + 4, by + 5, "#3F8F5E"); P(bx + 5, by + 4, "#3F8F5E"); P(bx + 6, by + 3, "#3F8F5E"); P(bx + 7, by + 2, "#3F8F5E"); P(bx + 5, by + 5, "#3F8F5E"); } }
      /* desk and the back of a laptop */
      R(wx + 1, wy + 30, ww - 2, 2, "#DDB98D"); R(wx + 1, wy + 32, ww - 2, wh - 33, "#A37853");
      box(wx + 7, wy + 24, 12, 7, "#8E949E"); R(wx + 8, wy + 25, 10, 1, "#B8BEC6"); P(wx + 13, wy + 27, "#FFC94F");
      R(wx - 3, wy + wh + 1, ww + 6, 2, "#F6DCAE"); R(wx - 3, wy + wh + 3, ww + 6, 1, "#B9976F");
    });
    R(ox + 1, top + 54, ow - 2, 5, "#D9B486"); R(ox + 1, top + 54, ow - 2, 1, "#F6DCAE"); R(ox + 1, top + 58, ow - 2, 1, "#B9976F");
    /* ground floor: two windows and the door */
    [[ox + 8, 0], [ox + ow - 38, 1]].forEach(([wx, k]) => {
      box(wx - 1, top + 67, 32, 32, "#7A5638"); R(wx + 1, top + 69, 28, 28, "#F4E4C6"); R(wx + 1, top + 69, 28, 7, "#EAD2A8"); R(wx + 1, top + 88, 28, 9, "#CDA173");
      R(wx + 15, top + 69, 2, 28, "#7A5638");
      if (k) { box(wx + 4, top + 78, 7, 10, "#9FD3F2"); box(wx + 4, top + 87, 7, 10, "#E9EEF2"); R(wx + 20, top + 80, 7, 2, "#A37853"); R(wx + 21, top + 76, 2, 4, "#4F9FD9"); R(wx + 24, top + 77, 2, 3, "#FFC94F"); }
      else { R(wx + 4, top + 80, 8, 2, "#A37853"); R(wx + 5, top + 76, 2, 4, "#3F8F5E"); R(wx + 8, top + 77, 2, 3, "#4F9FD9"); box(wx + 20, top + 84, 7, 6, "#83603F"); R(wx + 21, top + 79, 5, 5, "#5E9A2E"); P(wx + 19, top + 80, "#5E9A2E"); P(wx + 26, top + 78, "#5E9A2E"); }
      R(wx - 3, top + 99, 36, 2, "#F6DCAE"); R(wx - 3, top + 101, 36, 1, "#B9976F");
    });
    const dx = ox + ow / 2 - 9; box(dx, top + 70, 18, base - top - 70, "#7A5638"); R(dx + 2, top + 72, 14, base - top - 72, "#A37853"); vgrad(dx + 4, top + 75, 10, 20, "#FFE9C2", "#F2C68A", 4); R(dx + 13, top + 100, 2, 3, "#FFC94F");
    R(ox, base - 4, ow, 4, "#C9A57A"); R(ox, base - 4, ow, 1, "#F6DCAE");
    return { ox, ow, top, base };
  };

  /* a socket on the office wall where a cable plugs in */
  const pxSocket = (K, x, y) => { K.rbox(x - 3, y - 3, 7, 7, "#E9EEF2"); K.R(x - 1, y - 1, 1, 2, OUTL); K.R(x + 1, y - 1, 1, 2, OUTL); };

  /* the street the office stands on */
  const pxStreet = (K, t) => {
    const { R, P, vgrad, rbox } = K;
    vgrad(0, 0, AW, 150, "#BFDDF2", "#EEF3EE", 10);
    /* a pale town far off */
    [[0, 112, 26, 38], [24, 100, 20, 50], [44, 118, 30, 32], [230, 104, 24, 46], [252, 116, 30, 34], [282, 96, 22, 54], [302, 112, 18, 38]].forEach(([x, y, w, h]) => { R(x, y, w, h, "#DCE2EE"); for (let j = y + 4; j < y + h - 4; j += 7) for (let i = x + 3; i < x + w - 3; i += 6) R(i, j, 2, 3, "#EEF1F7"); });
    /* two slow clouds */
    [[40, 22, 0], [250, 14, 1]].forEach(([x, y, k]) => { const dx = ((t * 3 + k * 40) % 30) - 15, cx = x + dx; [[8, 6, 6], [18, 4, 8], [29, 6, 6], [36, 8, 4]].forEach(([dx, dy, r]) => pxDisc(K, cx + dx, y + dy, r, "#FFFFFF")); R(cx + 3, y + 10, 36, 4, "#FFFFFF"); R(cx + 4, y + 13, 34, 1, "#DCE8F2"); });
    /* sidewalk and road */
    R(0, 148, AW, 14, "#E6D3B3"); for (let x = 0; x < AW; x += 20) { R(x, 148, 1, 14, "#CDB896"); R(x + 1, 149, 1, 12, "#F2E4CA"); } R(0, 148, AW, 1, "#F6EAD4");
    R(0, 162, AW, 2, "#B8A27E"); R(0, 164, AW, 16, "#6E6A7A"); for (let x = 6; x < AW; x += 28) R(x, 171, 12, 1, "#E8E2D6");
  };

  /* a small street tree and a lamp, for the edges */
  const pxDisc = (K, cx, cy, r, c) => { for (let dy = -r; dy <= r; dy++) { const hw = Math.floor(Math.sqrt((r + 0.5) * (r + 0.5) - dy * dy)); K.R(cx - hw, cy + dy, hw * 2 + 1, 1, c); } };
  const pxTree = (K, x, y) => { const { R } = K; R(x - 1, y - 24, 3, 24, "#83603F"); R(x, y - 24, 1, 24, "#A37853");
    [[0, -40, 13], [-9, -32, 9], [9, -31, 9]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, y + dy, r + 1, OUTL));
    [[0, -40, 13], [-9, -32, 9], [9, -31, 9]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, y + dy, r, "#5E9A2E"));
    [[-3, -44, 6], [-10, -34, 4], [6, -35, 4]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, y + dy, r, "#7DB548"));
    R(x - 6, y, 13, 1, "#CDB896"); };
  const pxLamp = (K, x, y) => { const { R, P } = K; R(x, y - 46, 2, 46, "#3A3448"); R(x - 3, y - 50, 8, 4, "#3A3448"); R(x - 2, y - 46, 6, 1, "#FFE9A8"); };

  /* a hero: paints the art, scales it by whole pixels, lays crisp words on top */
  const pxHero = (svg, o) => {
    const art = pxCanvas(AW, AH), big = pxCanvas(AW * PXK, AH * PXK), im = el("image", { x: 0, y: 0, width: AW * PXK, height: AH * PXK, preserveAspectRatio: "none" }, svg);
    let last = -1;
    const draw = (t) => {
      const K = pxPaint(art.g);
      pxStreet(K, t); pxTree(K, 11, 148); pxLamp(K, 306, 150);
      const O = pxOffice(K, t, o.cast), L = [];
      o.apps.forEach(([kind, where]) => {
        if (where === "left") { const d = pxDevice(K, kind, 54, 78, 150); L.push([kind, d]); pxSocket(K, O.ox - 1, 138); pxCable(K, [[54, 147], [54, 155], [O.ox - 6, 155], [O.ox - 6, 138], [O.ox - 3, 138]], t, 0); }
        if (where === "right") { const d = pxDevice(K, kind, 266, 78, 150); L.push([kind, d]); pxSocket(K, O.ox + O.ow, 138); pxCable(K, [[266, 147], [266, 155], [O.ox + O.ow + 5, 155], [O.ox + O.ow + 5, 138], [O.ox + O.ow + 3, 138]], t, 1); }
        if (where === "front") { pxSocket(K, 192, 143); pxCable(K, [[160, 157], [192, 157], [192, 146]], t, 2); const d = pxDevice(K, kind, 160, 106, 160); L.push([kind, d]); }
      });
      big.g.clearRect(0, 0, big.c.width, big.c.height); big.g.drawImage(art.c, 0, 0, big.c.width, big.c.height);
      im.setAttribute("href", big.c.toDataURL("image/png"));
      return L;
    };
    const devs = draw(o.t0 || 3);
    /* crisp words: the roof sign, each app's name, the title */
    const plate = (cx, cy, s, size, fill = "#FFFFFF", mono = 1) => { const c = chip(svg, cx, cy, s, { fill, size, mono, h: size * 1.9, rx: 6, pad: size * 0.6 }); c.r.setAttribute("stroke", OUTL); c.r.setAttribute("stroke-width", 3); return c; };
    plate(160 * PXK, 21 * PXK, "Munder Difflin", 22);
    devs.forEach(([kind, d]) => plate(d.cx * PXK, (d.top + d.h + 7) * PXK, APPS[kind].name, 19, "#FFFFFF", 0));
    plate(480, 506, o.title, 25, YEL);
    return (t) => { const f = Math.floor(t * 12); if (f !== last) { last = f; draw(t); } };
  };

  /* ---- pixel scenes: 200 by 150 art, 4 screen pixels to an art pixel, crisp words on top, 12 frames a second ---- */
  const PS = 4, SW = 200, SH = 150, GRN = "#3F8F5E", DUSK = "#6C8EF5";
  const pxStage = (svg, api, paint, words) => {
    const art = pxCanvas(SW, SH), big = pxCanvas(SW * PS, SH * PS);
    const im = el("image", { x: 0, y: 0, width: SW * PS, height: SH * PS, preserveAspectRatio: "none" }, svg);
    const top = el("g", {}, svg), upd = words ? words(top) : () => {};
    restart(svg, api);
    let last = -1;
    return (t) => {
      const f = Math.round(t * 12), q = f / 12;
      if (f !== last) { last = f; art.g.clearRect(0, 0, SW, SH); paint(pxPaint(art.g), q); big.g.clearRect(0, 0, big.c.width, big.c.height); big.g.drawImage(art.c, 0, 0, big.c.width, big.c.height); im.setAttribute("href", big.c.toDataURL("image/png")); }
      upd(q);
    };
  };
  /* a crisp word plate with an even dark border */
  const pl = (p, x, cy, s, o = {}) => { const size = o.size || 17, c = chip(p, x, cy, s, Object.assign({ size, h: size * 1.85, pad: size * 0.62, rx: 6 }, o)); c.r.setAttribute("stroke", OUTL); c.r.setAttribute("stroke-width", 2.5); return c; };
  /* a plate that moves: drawn round 0 0, placed with put() */
  const mpl = (p, s, o) => { const g = el("g", {}, p); const c = pl(g, 0, 0, s, o); return { g, c }; };
  const put = (g, x, y, sx = 1, sy = 1, r = 0) => g.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${sx} ${sy})`);
  const qb = (a, c, b, k) => [(1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * c[0] + k * k * b[0], (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * c[1] + k * k * b[1]];

  /* the room: warm wall, skirting, wooden floor */
  const pxRoom = (K, fy = 116, wall = ["#FBF4E6", "#F2E4CB"]) => {
    const { R, vgrad } = K;
    vgrad(0, 0, SW, fy, wall[0], wall[1], 8);
    for (let x = 7; x < SW; x += 14) R(x, 0, 1, fy - 5, "rgba(214,190,150,0.25)");
    R(0, fy - 5, SW, 5, "#E2CBA3"); R(0, fy - 5, SW, 1, "#FFF6E6"); R(0, fy, SW, 1, "#B9976F");
    R(0, fy + 1, SW, SH - fy - 1, "#D9B486");
    for (let y = fy + 7, k = 0; y < SH; y += 7, k++) R(0, y, SW, 1, "#C9A57A");
    for (let y = fy + 1, k = 0; y < SH; y += 7, k++) for (let x = (k % 2) * 17 + 5; x < SW; x += 34) R(x, y, 1, 6, "#C9A57A");
  };
  const pxDesk = (K, x, y, w, foot) => { const { R, box } = K; box(x, y, w, 4, "#DDB98D"); R(x + 1, y + 1, w - 2, 1, "#EED3AC"); box(x + 3, y + 3, 4, foot - y - 3, "#83603F"); box(x + w - 7, y + 3, 4, foot - y - 3, "#83603F"); box(x + w - 26, y + 3, 19, 12, "#A37853"); R(x + w - 18, y + 8, 4, 1, "#5E4430"); };
  const pxMon = (K, cx, top, w, h, scr, kind) => { const { R, rbox } = K, x = cx - w / 2; R(cx - 2, top + h, 4, 4, "#4B4F5E"); rbox(cx - 9, top + h + 3, 18, 3, "#4B4F5E"); rbox(x, top, w, h, "#3A3843"); R(x + 3, top + 3, w - 6, h - 6, scr); if (kind) pxMark(K, kind, cx, top + h / 2 - 0.5); return { x: x + 3, y: top + 3, w: w - 6, h: h - 6 }; };
  /* a desktop app window: grey title dots, the app's own screen colour, its mark */
  const pxWin = (K, kind, x, y, w, h, mark = 1) => { const { R, P, rbox } = K, a = APPS[kind]; rbox(x, y, w, h, "#FFFFFF"); R(x + 1, y + 1, w - 2, 7, "#E6E3EC"); R(x + 1, y + 8, w - 2, 1, OUTL); [0, 1, 2].forEach((i) => R(x + 4 + i * 4, y + 3, 2, 2, "#A9A4B4")); R(x + 1, y + 9, w - 2, h - 10, a.screen); if (mark) pxMark(K, kind, x + w / 2, y + 9 + (h - 10) / 2 - 0.5); return { x: x + 1, y: y + 9, w: w - 2, h: h - 10 }; };
  const pxPhone = (K, cx, top, w = 36, h = 58, scr = "#FFFFFF", kind = "meta") => { const { R, rbox } = K, x = cx - w / 2; rbox(x, top, w, h, "#2E2A38"); R(x + 2, top + 6, w - 4, h - 12, scr); R(cx - 4, top + 2, 8, 2, "#55516A"); R(cx - 4, top + h - 4, 8, 1, "#55516A"); if (kind) pxMark(K, kind, cx, top + 6 + (h - 12) / 2 - 0.5); return { x: x + 2, y: top + 6, w: w - 4, h: h - 12 }; };
  const pxTile = (K, kind, cx, cy, s = 38) => { K.rbox(cx - s / 2, cy - s / 2, s, s, APPS[kind].screen); K.R(cx - s / 2 + 1, cy + s / 2, s - 2, 1, "rgba(38,34,46,0.25)"); pxMark(K, kind, cx, cy - 0.5); };
  const pxBoard = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#A37853"); R(x + 1, y + 1, w - 2, 1, "#C29468"); box(x + 3, y + 3, w - 6, h - 6, "#FCFAF4"); box(x + 4, y + h - 1, w - 8, 3, "#83603F"); };
  const pxStand = (K, name, x, foot) => K.agent(name, x, foot - 32, 32);
  /* a straight run of pixels along a polyline, solid or dashed, drawn up to fraction k */
  const pxLine = (K, pts, col, k = 1, dash = 0, ph = 0) => {
    const { R, F } = K, seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    const at = (s) => { for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const u = seg[i] ? Math.min(1, s / seg[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } s -= seg[i]; } };
    const on = []; for (let s = 0; s <= L * cl(k); s += 1) if (!dash || ((((s + ph) % (dash * 2 + 3)) + dash * 2 + 3) % (dash * 2 + 3)) < dash) on.push(at(s).map(F));
    on.forEach(([x, y]) => R(x - 1, y - 1, 4, 4, OUTL)); on.forEach(([x, y]) => R(x, y, 2, 2, col));
    return at(L * cl(k));
  };
  const pxCloud = (K, cx, cy, lit) => { const D = [[0, 0, 12], [-14, 5, 8], [14, 5, 8], [-7, -6, 8], [8, -5, 7]]; D.forEach(([x, y, r]) => pxDisc(K, cx + x, cy + y, r + 1, OUTL)); D.forEach(([x, y, r]) => pxDisc(K, cx + x, cy + y, r, lit ? "#FFFFFF" : "#CBD3DE")); K.R(cx - 21, cy + 10, 43, 4, OUTL); K.R(cx - 20, cy + 9, 41, 4, lit ? "#FFFFFF" : "#CBD3DE"); if (lit) [[-24, -10], [26, -8], [0, -22], [-30, 6], [31, 10]].forEach(([x, y], i) => { K.R(cx + x, cy + y - 1, 1, 3, "#FFC94F"); K.R(cx + x - 1, cy + y, 3, 1, "#FFC94F"); }); };
  const pxTray = (K, x, y, w = 34) => { const { R, box } = K; box(x, y, w, 9, "#8E949E"); R(x + 1, y + 1, w - 2, 3, "#6E7480"); R(x + 1, y + 5, w - 2, 1, "#B8BEC6"); };
  const pxEnv = (K, x, y) => { const { box, P } = K; box(x, y, 16, 11, "#FFFFFF"); for (let i = 0; i < 7; i++) { P(x + 1 + i, y + 1 + Math.floor(i * 0.7), "#8E949E"); P(x + 14 - i, y + 1 + Math.floor(i * 0.7), "#8E949E"); } };
  const pxSwitch = (K, x, y, k) => { K.rbox(x, y, 22, 11, k > 0.5 ? GRN : "#B8BEC6"); K.rbox(x + 1 + Math.round(k * 11), y + 1, 9, 9, "#FFFFFF"); };
  const CUR = ["#", "##", "#.#", "#..#", "#...#", "#....#", "#.....#", "#......#", "#...####", "#.#.#", "##..#", "#...#", "....##"];
  const pxCursor = (K, x, y) => CUR.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== " " && !(r[i] === "." && (j === 12))) K.P(x + i, y + j, r[i] === "#" ? OUTL : "#FFFFFF"); });
  const TICK = ["..........##", ".........###", "........###.", "##.....###..", "###...###...", ".###.###....", "..#####.....", "...###......"];
  const pxTick = (K, x, y) => { TICK.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === "#") { K.R(x + i - 1, y + j - 1, 3, 3, OUTL); } }); K.rows(x, y, TICK, GRN); };
  const pxPlant = (K, x, foot) => { const { R, box } = K; box(x - 6, foot - 12, 13, 12, "#A37853"); R(x - 5, foot - 11, 11, 2, "#C29468"); [[0, -20, 6], [-5, -16, 4], [5, -16, 4]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, foot + dy, r + 1, OUTL)); [[0, -20, 6], [-5, -16, 4], [5, -16, 4]].forEach(([dx, dy, r]) => pxDisc(K, x + dx, foot + dy, r, "#5E9A2E")); pxDisc(K, x - 2, foot - 23, 2, "#7DB548"); };
  /* a small office building: two lit windows upstairs with an agent in each, the door below */
  const pxShop = (K, cx, base, cast, lit) => {
    const { R, P, box, vgrad, agent } = K, w = 64, x = cx - w / 2, top = base - 62;
    R(x, top, w, base - top, "#EBCB9C"); for (let y = top + 4; y < base; y += 5) R(x, y, w, 1, "#DDB886");
    R(x, top, 1, base - top, OUTL); R(x + w - 1, top, 1, base - top, OUTL); R(x + 1, top, 2, base - top, "#F6DCAE");
    R(x - 3, top - 7, w + 6, 8, "#7A5638"); R(x - 3, top - 7, w + 6, 1, OUTL); R(x - 3, top - 6, w + 6, 2, "#A37853"); R(x - 3, top - 7, 1, 8, OUTL); R(x + w + 2, top - 7, 1, 8, OUTL); R(x - 3, top, w + 6, 1, "#5E4430");
    cast.forEach((n, i) => { const wx = x + 6 + i * 28, wy = top + 6; box(wx - 1, wy - 1, 26, 30, "#7A5638"); if (lit) vgrad(wx, wy, 24, 28, "#FFF1D2", "#FFD98A", 5); else R(wx, wy, 24, 28, "#D9CDB8"); agent(n, wx + 3, wy + 7, 21); R(wx, wy + 22, 24, 2, "#DDB98D"); R(wx, wy + 24, 24, 4, "#A37853"); });
    R(x + 1, top + 37, w - 2, 3, "#D9B486"); R(x + 1, top + 37, w - 2, 1, "#F6DCAE");
    const dx = cx - 8; box(dx, base - 20, 16, 20, "#7A5638"); vgrad(dx + 2, base - 18, 12, 18, lit ? "#FFE9C2" : "#C7B79C", lit ? "#F2C68A" : "#B5A487", 3); R(dx + 11, base - 9, 2, 2, "#FFC94F");
    [x + 5, x + w - 19].forEach((wx) => { box(wx, base - 18, 14, 12, "#7A5638"); R(wx + 1, base - 17, 12, 10, lit ? "#FFF1D2" : "#D9CDB8"); R(wx + 7, base - 17, 1, 10, "#7A5638"); });
    R(x - 4, base, w + 8, 2, "#B9976F");
    return { x, w, top, base };
  };

  /* ---- this set: a room of any size, a wall clock, and a 16 by 9 title card ---- */
  const pxRoomAt = (K, W, H, fy) => {
    const { R, vgrad } = K;
    vgrad(0, 0, W, fy, "#FBF4E6", "#F2E4CB", 8);
    for (let x = 7; x < W; x += 14) R(x, 0, 1, fy - 5, "rgba(214,190,150,0.25)");
    R(0, fy - 5, W, 5, "#E2CBA3"); R(0, fy - 5, W, 1, "#FFF6E6"); R(0, fy, W, 1, "#B9976F");
    R(0, fy + 1, W, H - fy - 1, "#D9B486");
    for (let y = fy + 7; y < H; y += 7) R(0, y, W, 1, "#C9A57A");
    for (let y = fy + 1, k = 0; y < H; y += 7, k++) for (let x = (k % 2) * 17 + 5; x < W; x += 34) R(x, y, 1, 6, "#C9A57A");
  };
  const pxClock = (K, cx, cy, r, step) => {
    pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#FFFFFF"); K.P(cx, cy - r + 1, OUTL); K.P(cx + r - 1, cy, OUTL); K.P(cx, cy + r - 1, OUTL); K.P(cx - r + 1, cy, OUTL);
    const a = (step % 8) * (Math.PI / 4) - Math.PI / 2;
    for (let s = 0; s <= r - 2; s += 0.5) K.P(Math.round(cx + Math.cos(a) * s), Math.round(cy + Math.sin(a) * s), OUTL);
    K.R(cx, cy - 3, 1, 3, OUTL);
  };
  /* art is 320 by 180, shown at 960 by 540. paint(K, t) draws it 12 times a second. title is one or two lines; words(g) may add crisp text. */
  const pxHero16 = (svg, title, paint, words, t0 = 2.5) => {
    const art = pxCanvas(AW, AH), big = pxCanvas(AW * PXK, AH * PXK), im = el("image", { x: 0, y: 0, width: AW * PXK, height: AH * PXK, preserveAspectRatio: "none" }, svg);
    const draw = (t) => { art.g.clearRect(0, 0, AW, AH); paint(pxPaint(art.g), t); big.g.clearRect(0, 0, big.c.width, big.c.height); big.g.drawImage(art.c, 0, 0, big.c.width, big.c.height); im.setAttribute("href", big.c.toDataURL("image/png")); };
    draw(t0); if (words) words(svg);
    const L = [].concat(title), n = L.length, g = el("g", {}, svg);
    const size = Math.min(n > 1 ? 44 : 48, Math.floor(860 / (Math.max(...L.map((s) => s.length)) * 0.6)));
    const lh = size * 1.22, h = n * lh + size * 0.62, y = 528 - h;
    const r = el("rect", { fill: YEL, stroke: OUTL, "stroke-width": 4, rx: 8 }, g);
    const T = L.map((s, i) => txt(g, 480, y + size * 0.31 + lh * i + size * 0.94, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, "font-family": MONO, fill: OUTL }));
    const w = Math.max(...T.map((e) => e.getComputedTextLength())) + size;
    at(r, { x: 480 - w / 2, y, width: w, height: h });
    let last = -1;
    return (t) => { const f = Math.floor(t * 12); if (f !== last) { last = f; draw(t); } };
  };

  /* page helpers */
  const seg1 = (K, a, b, c, w = 1) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))), o = Math.floor(w / 2); for (let i = 0; i <= n; i++) K.R(Math.round(a[0] + ((b[0] - a[0]) * i) / n) - o, Math.round(a[1] + ((b[1] - a[1]) * i) / n) - o, w, w, c); };
  const poly = (K, pts, fill, line = OUTL) => {
    const ys = pts.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const X = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], m = y + 0.5; if (p[1] > m !== q[1] > m) X.push(p[0] + ((m - p[1]) / (q[1] - p[1])) * (q[0] - p[0])); });
      X.sort((a, b) => a - b); for (let i = 0; i + 1 < X.length; i += 2) K.R(Math.round(X[i]), y, Math.round(X[i + 1]) - Math.round(X[i]) + 1, 1, fill);
    }
    if (line) pts.forEach((p, i) => seg1(K, p, pts[(i + 1) % pts.length], line));
  };
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  /* a cast member at twice the size, corners smoothed, so the pixels stay as small as the rest */
  const giant = (K, n, x, y, rows = 32) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < rows; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); });
    }
  };
  /* the eyes: d turns them left or right, up lifts the pupils */
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const fig = (K, n, x, y, d = 0, up = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2, up); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", GLS = "#EAF6FF";
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (o.apr) { R(cx - 7, foot - 18, 15, 12, "#FFFFFF"); R(cx - 7, foot - 7, 15, 1, "#D9DCE4"); R(cx - 4, foot - 12, 9, 1, "#D9DCE4"); } R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const MI = { c: "#7FD8AE", l: "#DDF7EA" };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* a small office agent, 19 wide and 31 high */
  const mini = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 5, foot - 10], b = to || [cx + k * 9, foot - 6]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    [cx - 5, cx + 1].forEach((x, i) => rbox(x, foot - 5 - (step === i + 1 ? 1 : 0), 5, 5, C.c)); const hi = (q) => q && q[1] < foot - 18; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 6, foot - 13, 13, 10, C.c); R(cx, foot - 30, 1, 4, OUTL); rbox(cx - 2, foot - 32, 5, 4, "#FFCA54"); rbox(cx - 9, foot - 26, 19, 15, C.c); R(cx - 8, foot - 25, 17, 1, C.l); R(cx - 7, foot - 24, 15, 11, "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, foot - 19, OUTL); P(x, foot - 20, OUTL); P(x + 1, foot - 20, OUTL); P(x + 2, foot - 19, OUTL); } else R(x, foot - 21 - up, 2, 3, OUTL); });
    R(cx - 1 + d, foot - 15, 3, 1, OUTL); P(cx - 2 + d, foot - 16, OUTL); P(cx + 2 + d, foot - 16, OUTL); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* the same painter, moved */
  const shft = (K, dx, dy) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x + dx, y + dy, w, h, this.fillStyle); } });
  /* the same painter, leaning: rows above y0 slide sideways, k to the right for each row */
  const lean = (K, y0, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round(Math.max(0, y0 - y - j) * k), y + j, w, 1, this.fillStyle); } });
  /* a yellow coin seen from the front */
  const gold = (K, x, y, r = 4) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, r, OUTL); pxDisc(K, x, y, r - 1, "#FFCA54"); K.R(x - 1, y - r + 2, 2, 1, "#FFF3CC"); K.R(x, y - 1, 1, 3, "#D9A63A"); };
  /* puffs of steam going up: x, y where they start, n how many, h how far */
  const steam = (K, t, x, y, n, h, c = "#FFFFFF", s = 1) => { for (let i = 0; i < n; i++) { const k = (t * 0.55 + i / n) % 1; if (k < 0.93) pxDisc(K, Math.round(x + Math.sin(k * 6 + i * 2) * 3), Math.round(y - k * h), Math.max(1, Math.round((1 + Math.sin(k * Math.PI) * 2) * s)), c); } };
  /* a mug: x its middle, f its foot */
  const mug = (K, x, f, c = "#FFFFFF") => { x = Math.round(x); f = Math.round(f); K.rbox(x + 3, f - 7, 6, 5, c); K.R(x + 5, f - 5, 2, 1, "#EAF6FF"); K.rbox(x - 4, f - 9, 9, 9, c); K.R(x - 3, f - 8, 7, 2, "#A87052"); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Claude Code or Cursor?", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, b1 = Math.sin(w4 * 2) > 0 ? 1 : 0, b2 = Math.sin(w4 * 2 + 2) > 0 ? 1 : 0, FL = 106, SILL = 95, YC = "#FFD34F", YL = "#FFEDAE", YD = "#EDB93A";
        hall(K, AW, AH, FL, "#FFF6DE", "#FFFDF6", "#F6E8C6"); R(0, 0, AW, 4, "#FFFFFF"); R(0, 4, AW, 1, "#E9D9B4");
        /* the office behind: two windows, a desk on the left, a cupboard with folders and a plant on the right */
        pane(K, 60, 9, 46, 24); R(57, 33, 52, 3, "#DDB98D"); pane(K, 214, 9, 46, 24); R(211, 33, 52, 3, "#DDB98D");
        box(2, 80, 40, 4, "#DDB98D"); box(5, 84, 4, 28, "#C29468"); rbox(8, 52, 28, 21, "#5B6478"); R(10, 54, 24, 16, "#DCEEFF"); [0, 1, 2, 3].forEach((i) => R(12, 57 + i * 3, 18 - ((i * 5) % 9), 1, i % 2 ? MND : BLU)); R(20, 73, 4, 5, "#8E949E"); rbox(15, 77, 14, 3, "#8E949E");
        rbox(286, 58, 32, 56, "#EBCFA3"); [[60, 0], [77, 1]].forEach(([y, k]) => { box(288, y, 28, 15, "#FFF6DE"); [[290, MNT], [295, "#CDB8FF"], [300, "#FFE08C"], [305, BLU]].forEach(([x, c], i) => { rbox(x + k * 3, y + 3 + ((i + k) % 2), 5, 11 - ((i + k) % 2), c); }); }); pxDisc(K, 302, 45, 8, OUTL); pxDisc(K, 302, 45, 7, MND); pxDisc(K, 299, 42, 3, MNT); rbox(296, 50, 12, 9, "#CDB8FF");
        /* light from both ends, shadow */
        [[1, 0], [-1, 320]].forEach(([d, x0]) => { for (let i = 0; i < 14; i++) R(d > 0 ? 13 - i : x0 - 14 + i, 98 - Math.round(i * 0.45), 1, 10 + i, i % 2 ? "rgba(255,240,180,0.75)" : "rgba(255,240,180,0.95)"); }); ell(K, 160, 144, 148, 2, SHD);
        /* the cabin, seen through its open side */
        poly(K, [[54, 97], [69, 42], [251, 42], [266, 97]], "#EFF8FF"); R(66, 86, 188, 10, "#DDEBFA");
        const wheel = (x, d) => { seg1(K, [x - d * 8, 95], [x, 86], OUTL, 3); seg1(K, [x - d * 3, 77], [x + d * 4, 94], OUTL, 5); seg1(K, [x - d * 3, 77], [x + d * 4, 94], BLU, 3); };
        rbox(56, 87, 10, 10, "#C9CFDC"); rbox(254, 87, 10, 10, "#C9CFDC");
        /* the seats: two in front, a soft bench behind on the right */
        rbox(100, 66, 10, 32, "#CDB8FF"); rbox(209, 74, 10, 24, "#CDB8FF"); rbox(164, 58, 12, 40, "#CDB8FF"); R(165, 60, 3, 34, "#E6DEFF"); rbox(166, 90, 50, 8, "#CDB8FF");
        /* left: a person drives, close to the wheel; an agent points at the map */
        { const n = "kelly", x = 74, y = 44 + b1; wheel(69, 1); fig(lean(K, 93, -0.09), n, x, y, -1, 0); armW(K, n, [x + 5, y + 45], [69, 85]);
          robo(K, 142, 109 + b2, SK, { d: -2, aR: [152, 104] });
          poly(K, [[107, 70], [114, 73], [121, 70], [128, 73], [128, 92], [121, 89], [114, 92], [107, 89]], "#FFFFFF"); R(108, 72, 6, 16, "#E3F6EC"); R(121, 72, 6, 16, "#E3F6EC"); R(114, 74, 1, 17, "#C3CBD8"); R(121, 71, 1, 18, "#C3CBD8"); [[110, 85], [112, 85], [114, 83], [116, 81], [118, 81], [120, 79], [122, 77], [124, 77]].forEach(([a, b]) => R(a, b, 2, 2, BLU)); pxDisc(K, 125, 75, 1, MND);
          armW(K, n, [x + 31, y + 45], [x + 34, y + 47]); { const h = [130, 81 + b2]; seg1(K, [134, 94], h, OUTL, 5); seg1(K, [134, 94], h, SK.c, 3); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, SK.l); R(h[0] - 5, h[1] - 2, 3, 3, OUTL); R(h[0] - 5, h[1] - 1, 3, 1, SK.l); } }
        /* right: an agent drives, a person lies on the back seat with a coffee */
        { const n = "kevin", x = 171, y = 49, c = "#8C9CC4", Z = lean(K, 98, -0.17); fig(Z, n, x, y, 1, 0); smile(Z, n, x, y);
          [[0, 0], [1, 1]].forEach(([i]) => { const w = i && Math.sin(w4 * 2) > 0.5 ? -1 : 0, e = i ? [208, 77 + w] : [213, 84]; [[OUTL, 9], [c, 7]].forEach(([q, z]) => { seg1(K, [193, 95], [201, i ? 88 : 92], q, z); seg1(K, [201, i ? 88 : 92], e, q, z); }); rbox(e[0] + 1, e[1] - 11, 8, 14, "#FFFFFF"); R(e[0] + 2, e[1] - 9, 6, 2, MNT); R(e[0] + 2, e[1] - 5, 6, 1, MNT); });
          const m = [185, 94]; mug(K, m[0], m[1]); armW(K, n, [x + 4, y + 44], [m[0] - 7, m[1] - 2]); }
        robo(K, 234, 109 + b1, SK, { d: 2, aL: [224, 104] }); wheel(251, -1); { const h = [250, 86 + b1]; seg1(K, [243, 94], h, OUTL, 5); seg1(K, [243, 94], h, SK.c, 3); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, SK.l); }
        /* pillars and roof */
        [[[54, 97], [69, 42]], [[266, 97], [251, 42]]].forEach(([a, b]) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, YC, 3); }); box(157, 42, 6, 56, YC); R(158, 43, 1, 54, YL);
        rbox(62, 37, 196, 8, YC); R(64, 38, 192, 2, YL); R(63, 43, 194, 1, YD);
        /* the body: the same front at both ends */
        poly(K, [[14, 104], [17, 95], [24, 91], [48, 88], [56, 95], [264, 95], [272, 88], [296, 91], [303, 95], [306, 104], [306, 131], [14, 131]], YC); R(25, 92, 24, 1, YL); R(271, 92, 24, 1, YL); R(57, 96, 206, 2, YL); R(15, 126, 290, 5, YD); R(15, 126, 290, 1, OUTL); [112, 160, 208].forEach((x) => R(x, 98, 1, 28, YD)); [[118, 1], [195, 1]].forEach(([x]) => { rbox(x, 103, 8, 4, "#FFFFFF"); });
        R(112, 98, 1, 28, OUTL); R(207, 98, 1, 28, OUTL); R(159, 98, 1, 28, OUTL);
        [18, 302].forEach((x) => { pxDisc(K, x, 101, 6, OUTL); pxDisc(K, x, 101, 5, "#FFFBEA"); pxDisc(K, x, 101, 2, "#FFE08C"); });
        [[10, 1], [272, 0]].forEach(([x]) => { rbox(x, 126, 38, 6, "#DCE5F2"); R(x + 2, 127, 34, 1, "#FFFFFF"); });
        /* wheels turn in two directions */
        [[96, -1], [224, 1]].forEach(([x, d]) => { pxDisc(clip(K, 0, 100, AW, 131), x, 130, 16, YD); for (let i = 0; i < 3; i++) { const k = (t * 1.5 + i / 3) % 1; pxDisc(K, Math.round(x - d * (15 + k * 16)), Math.round(141 - k * 9), 1 + Math.round(Math.sin(k * Math.PI) * 3), "#FFFFFF"); } pxDisc(K, x, 130, 13, OUTL); pxDisc(K, x, 130, 12, "#4F5568"); pxDisc(K, x, 130, 8, "#FFFFFF"); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + d * t * Math.PI; seg1(K, [x, 130], [x + Math.cos(a) * 7, 130 + Math.sin(a) * 7], "#A9B4C6", 2); } pxDisc(K, x, 130, 3, OUTL); pxDisc(K, x, 130, 2, YC); });
        /* the two number plates, their words are set on top */
        rbox(23, 107, 46, 16, "#FFFFFF"); R(24, 108, 44, 1, "#E4EAF4"); rbox(243, 107, 62, 16, "#FFFFFF"); R(244, 108, 60, 1, "#E4EAF4");
        /* the cat on the roof, in the middle */
        { const G = "#5B6684", GL = "#7886A8", x = 160, tw = Math.sin(w4) * 3, bl = t % 4 > 3.3 && t % 4 < 3.5; const tail = spline([[x + 7, 34], [x + 17, 34], [x + 21, 27], [x + 17 + tw, 19]]); [[OUTL, 3], [G, 2]].forEach(([c, r]) => tail.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), r - 0, c)));
          ell(K, x, 30, 10, 8, OUTL); ell(K, x, 30, 9, 7, G); ell(K, x, 31, 5, 6, "#FFFFFF"); [[x - 8, 0], [x + 1, 0]].forEach(([q]) => rbox(q, 33, 8, 5, "#FFFFFF"));
          poly(K, [[x - 11, 1], [x - 4, 6], [x - 11, 12]], G); poly(K, [[x + 11, 1], [x + 4, 6], [x + 11, 12]], G); R(x - 10, 5, 2, 4, "#F4C6D6"); R(x + 9, 5, 2, 4, "#F4C6D6"); ell(K, x, 14, 12, 9, OUTL); ell(K, x, 14, 11, 8, G); R(x - 5, 7, 10, 1, GL); ell(K, x, 19, 5, 3, "#FFFFFF"); [x - 7, x + 4].forEach((q) => { if (bl) R(q, 14, 4, 1, OUTL); else { R(q, 12, 4, 4, "#FFE08C"); R(q + 1, 12, 2, 4, OUTL); P(q + 1, 12, "#FFFFFF"); } }); R(x - 1, 17, 3, 1, "#E9A9BE"); P(x - 2, 19, OUTL); P(x + 2, 19, OUTL); R(x - 1, 20, 3, 1, OUTL); rbox(x - 6, 22, 13, 3, MNT); }
      }, (g) => { [[46 * 3, "Cursor"], [274 * 3, "Claude Code"]].forEach(([x, s]) => txt(g, x, 355, s, { "text-anchor": "middle", "font-size": 28, "font-weight": 700, fill: OUTL })); });
    },
  };
  /* the silver cover of a plate: x its middle, f its foot */
  const cover0 = (K, x, f) => { x = Math.round(x); f = Math.round(f); for (let j = 0; j < 12; j++) { const w = Math.round(12 * Math.sqrt(1 - ((11 - j) / 12.5) ** 2)); K.R(x - w, f - 12 + j, w * 2 + 1, 1, OUTL); if (j > 0) K.R(x - w + 1, f - 12 + j, w * 2 - 1, 1, "#DCE5F2"); } K.R(x - 12, f - 1, 25, 1, OUTL); K.R(x - 7, f - 9, 2, 5, "#FFFFFF"); K.R(x - 5, f - 10, 4, 1, "#FFFFFF"); K.rbox(x - 2, f - 16, 5, 5, "#FFCA54"); };
  /* a plate with a small tower of food, or covered; q turns it once */
  const plate = (K, x, f, cov, q) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 14, f - 3, 29, 4, "#FFFFFF"); K.R(x - 9, f - 1, 19, 1, "#C9D7F2"); if (cov) { cover0(K, x, f - 2); return; } const a = q * Math.PI * 2, c = Math.cos(a), dx = Math.round(Math.sin(a) * 6); K.rbox(x - 10, f - 8, 21, 6, "#FFE08C"); K.R(x - 9, f - 7, 19, 1, "#FFF3CC"); K.rbox(x - 7, f - 12, 15, 5, MNT); K.R(x - 6, f - 11, 13, 1, "#D3F6E5"); pxDisc(K, x, f - 13, 2, OUTL); pxDisc(K, x, f - 13, 1, "#B69CFF"); if (c > -0.2) { K.R(x + dx - 1, f - 6, 3, 3, BLU); K.R(x + Math.round(dx * 0.7), f - 10, 2, 2, "#FFFFFF"); } };
  /* four things for the pot */
  const bit = (K, i, x, y) => { x = Math.round(x); y = Math.round(y); if (i === 0) { K.rbox(x - 4, y - 4, 9, 9, MNT); K.R(x - 2, y - 3, 1, 6, "#D3F6E5"); K.R(x, y - 6, 2, 3, MND); } else if (i === 1) { K.rbox(x - 3, y - 6, 7, 12, "#FFD978"); for (let j = 0; j < 4; j++) K.R(x - 2, y - 4 + j * 2, 5, 1, "#FFF3CC"); K.R(x - 4, y + 3, 9, 3, MND); } else if (i === 2) { K.rbox(x - 4, y - 5, 9, 11, "#B69CFF"); K.R(x - 2, y - 3, 1, 6, "#E6DEFF"); K.R(x - 2, y - 7, 5, 3, MND); } else { K.rbox(x - 6, y - 3, 13, 7, "#8FC3F7"); K.R(x - 4, y - 2, 8, 1, "#DCEEFF"); K.R(x + 4, y, 1, 1, OUTL); } };
  /* a pan with a handle, turned a little by a */
  const pan = (K, x, y, a = 0, c = "#8E9BB3") => { const e = [x + Math.cos(a) * 12, y + Math.sin(a) * 12]; seg1(K, [x, y], e, OUTL, 3); seg1(K, [x, y], e, "#A9B4C6", 1); ell(K, Math.round(x), Math.round(y), 7, 3, OUTL); ell(K, Math.round(x), Math.round(y), 6, 2, c); K.R(Math.round(x) - 4, Math.round(y) - 1, 6, 1, "#DCE5F2"); };
  SC.kitchen = {
    dur: 16.4, still: 15.4,
    build(svg, api) {
      const L = { a: "see each change", b: "hand over the task", c: "review the result" };
      const TP = 108, WX = 92, HX = 101, HW = 36, TC = 2.7, W0 = 2.2, W1 = 4, P0 = 4.1, P1 = 4.7, P2 = 5.2, K0 = 5.4, K1 = 6.7, B0 = 5.6, B1 = 9.9, O0 = 9.9, O1 = 10.3, SL = 11.1, LD = 11.5, LE = 12, V1 = 12.1, V2 = 13, V3 = 13.9, FK = 14.1, FE = 14.6, PA = "phyllis", PB = "dwight";
      const BITS = [["#7FD8AE", "#CDEFDF"], ["#FFD978", "#FFF0BE"], ["#B69CFF", "#E1D8FF"], ["#8FC3F7", "#D6EAFE"]];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K;
        /* ---- left: every step is tasted ---- */
        { const Q = clip(K, 0, 0, WX, 150); hall(Q, WX, 150, 116, "#FFF6DE", "#FFFDF6", "#F6E8C6");
          /* the hood over the stove, and a rail with a ladle and a sieve */
          poly(Q, [[38, -2], [58, -2], [58, 8], [70, 20], [26, 20], [38, 8]], "#CDB8FF"); R(39, 0, 2, 8, "#E6DEFF"); rbox(25, 19, 46, 5, "#B69CFF"); R(26, 20, 44, 1, "#E6DEFF"); 
          const cyc = Math.floor(t / TC), q = t - cyc * TC, add = [0.15, 0.75], n0 = BITS[cyc % 4], pr = BITS[(cyc + 3) % 4], soup = t < add[1] ? "#FFF6DC" : q > add[1] ? n0[0] : pr[0], puff = t < add[1] ? "#FFFFFF" : q > add[1] ? n0[1] : pr[1];
          /* the person: dips the spoon, tastes, nods */
          const up = mov(q, 1.35, 1.65) * (1 - mov(q, 2.1, 2.4)), nod = q > 1.75 && q < 2.35 ? Math.round(Math.abs(Math.sin((q - 1.75) * 10.4)) * 1.4) : 0, x = 1, y = 57 + nod, n = PA; fig(K, n, x, y, 1, 0); if (q > 1.75) smile(K, n, x, y);
          /* the agent: brings the next thing */
          const lift = q < add[1] ? mov(q, 0, 0.35) : 1 - mov(q, add[1], add[1] + 0.35), hx = lerp(62, 57, lift), hy = lerp(101, 74, lift); robo(K, 76, 119, SK, { d: -2, aL: [hx, hy], aR: [86, 112], happy: q > 1.9 });
          if (q < 0.6) { const h = [hx - 1, hy - 5]; bit(K, cyc % 4, h[0] - 3, h[1]); } else if (q < add[1]) bit(K, cyc % 4, 52, lerp(70, 86, (q - 0.6) / 0.15));
          /* counter, hob and pot */
          box(-1, TP, WX + 1, 4, "#DDB98D"); R(0, TP + 1, WX, 1, "#F2DDBD"); box(-1, TP + 3, WX + 1, 44, "#F2DDBD"); [2, 66].forEach((a) => { box(a, TP + 8, 23, 32, "#FFF6DE"); rbox(a + (a < 9 ? 17 : 3), TP + 20, 3, 8, BLU); }); rbox(27, TP + 5, 37, 37, "#FFFFFF"); rbox(31, TP + 17, 29, 20, "#DCEEFF"); R(33, TP + 19, 25, 2, "#FFFFFF"); R(32, TP + 14, 27, 2, "#A9B4C6"); [33, 42, 51].forEach((a, i) => { pxDisc(K, a + 2, TP + 10, 2, OUTL); pxDisc(K, a + 2, TP + 10, 1, [MNT, "#FFE08C", BLU][i]); });
          box(29, TP - 2, 33, 3, "#5B6478"); for (let i = 0; i < 6; i++) { const h = 2 + ((Math.floor(t * 8) + i) % 2); R(35 + i * 4, TP - 2 - h, 2, h, i % 2 ? "#8FC3F7" : BLU); }
          steam(K, t, 47, 82, 4, 26, puff, 1.1); [[33, 0], [60, 1]].forEach(([a]) => rbox(a - 2, 91, 6, 5, "#5B78D8")); rbox(35, 86, 25, 19, BLU); R(37, 90, 2, 11, "#C9D7FF"); ell(K, 47, 87, 12, 2, OUTL); ell(K, 47, 87, 11, 1, soup); if (q > add[1] && q < add[1] + 0.35) [[-7, 6], [0, 9], [7, 6]].forEach(([a, b]) => R(47 + a, 86 - Math.round(b * Math.sin(((q - add[1]) / 0.35) * Math.PI)), 2, 2, soup));
          /* the spoon: bowl first in the pot, then at the mouth */
          const dk = mov(q, 0.85, 0.97) * (1 - mov(q, 1.3, 1.4)), B = [lerp(lerp(43, 29, up), 46 + Math.sin(q * 14) * 2, dk), lerp(lerp(78, y + 27, up), 88, dk)], H = [lerp(36, 37, dk), lerp(lerp(92, 96, up), 82, dk)]; seg1(K, H, [B[0], B[1]], OUTL, 3); seg1(K, H, [B[0], B[1]], "#DDB98D", 1); if (dk < 0.7) { ell(K, Math.round(B[0]), Math.round(B[1]), 3, 2, OUTL); ell(K, Math.round(B[0]), Math.round(B[1]), 2, 1, q > 1.3 && q < 2.1 ? soup : "#DDB98D"); } arm2(K, n, [x + 31, y + 45], [36, Math.min(100, H[1] + 10)], H); armW(K, n, [x + 5, y + 45], [x + 3, 104]); }
        /* ---- right: one slip goes in, one plate comes out ---- */
        { const Q = clip(K, WX, 0, 200, 150), OX = HX + HW / 2; hall(Q, SW, 150, 116, "#EAF6FF", "#FBFDFF", "#DCEBF8"); pane(K, 158, 8, 32, 30); R(155, 38, 38, 3, "#DDB98D");
          /* the kitchen behind the glass */
          const busy = t > B0 && t < B1; box(HX - 3, 41, HW + 6, 68, "#DDB98D"); R(HX - 2, 42, HW + 4, 1, "#F2DDBD"); box(HX, 44, HW, 40, "#D3E9FC"); { const G = clip(K, HX + 1, 45, HX + HW - 1, 83); G.R(HX, 76, HW, 8, "#A9CDEE"); G.R(HX, 75, HW, 1, "#7FB0DC"); if (busy) { steam(G, t * 1.6, OX - 8, 78, 4, 34, "#FFFFFF", 1.2); steam(G, t * 1.6 + 0.4, OX + 9, 78, 4, 34, "#FFFFFF", 1.2); }
            const f = (o) => { const k = (t * 1.25 + o) % 1; return { k, y: 63 - Math.sin(k * Math.PI) * 11 }; }, a = f(0), b = f(0.5), hb = busy ? Math.round(Math.sin(t * 12)) : 0;
            if (busy) { const ar = (x0, y0, x1, y1) => { seg1(G, [x0, y0], [x1, y1], OUTL, 5); seg1(G, [x0, y0], [x1, y1], SK.c, 3); pxDisc(G, Math.round(x1), Math.round(y1), 3, OUTL); pxDisc(G, Math.round(x1), Math.round(y1), 2, SK.l); }; }
            mini(G, OX, 95 + (busy ? hb : 0), SK, { d: busy ? Math.round(Math.sin(t * 6)) : 0, happy: t > O0, aL: busy ? [OX - 12, 68 + hb] : undefined, aR: busy ? [OX + 12, 68 - hb] : undefined });
            if (busy) { pan(G, OX - 9, a.y - 2, a.k * 6.28); pan(G, OX + 9, b.y - 2, 3.14 - b.k * 6.28, "#B69CFF"); [[a, -9, MNT], [b, 9, "#FFE08C"]].forEach(([p, d, c]) => { G.rbox(Math.round(OX + d * 0.55) - 2, Math.round(p.y - 11 - Math.sin(p.k * Math.PI) * 4), 5, 4, c); }); } }
          seg1(K, [HX + 3, 54], [HX + 8, 47], "#FFFFFF", 1);
          /* the flap under the glass */
          const op = t < O0 ? mov(t, P0 + 0.25, P1) * (1 - mov(t, P2, P2 + 0.25)) : mov(t, O0, O1) * (1 - mov(t, SL + 0.1, SL + 0.4)), fh = Math.round(lerp(20, 4, op)); box(HX, 87, HW, 21, "#5B78A8"); 
          /* the order slip */
          const px = lerp(137, 160, mov(t, K0, K1)), wk = t > K0 && t < K1, sit = mov(t, K1, K1 + 0.3), n = PB, slk = mov(t, P0, P1), slp = [lerp(px + 17, OX + 1, slk), 98];
          const slip = (Z, x0, y0) => { x0 = Math.round(x0); y0 = Math.round(y0); Z.rbox(x0 - 6, y0 - 8, 12, 15, "#FFFFFF"); const k = cl((t - W0) / (W1 - W0)) * 4; for (let i = 0; i < 4; i++) { const w = Math.round(cl(k - i) * [8, 6, 8, 5][i]); if (w) Z.R(x0 - 4, y0 - 5 + i * 3, w, 1, BLU); } };
          /* the covered plate */
          const o1 = mov(t, O0 + 0.1, O1 + 0.1), sl = mov(t, O1 + 0.1, SL), pcx = lerp(OX, 178, sl), pf = lerp(105, TP, sl), out = t > O0 + 0.05;
          if (op > 0 && t > P1 && t < O0) slip(clip(K, HX + 1, 88, HX + HW - 1, 107), OX + 1, lerp(97, 108, mov(t, P1, P2)));
          if (out && sl < 0.02) plate(clip(K, HX + 1, 88, HX + HW - 1, 108), OX, lerp(96, 105, o1), 1, 0);
          rbox(HX, 87, HW, fh, MNT); R(HX + 1, 88, HW - 2, 1, "#D3F6E5"); if (fh > 10) rbox(OX - 5, 87 + fh - 8, 10, 3, "#FFFFFF");
          /* the person */
          const v = t < V1 ? 0 : t < V2 ? -mov(t, V1, V1 + 0.3) : t < V3 ? lerp(-1, 1, mov(t, V2, V2 + 0.35)) : 1 - mov(t, V3, V3 + 0.3), x = Math.round(px), y = 55 + (wk ? -(Math.floor(t * 7) % 2) : 0) + Math.round(sit * 2), see0 = t > LE && t < V3 + 0.1, Z = v ? lean(K, y + 48, v * 0.14) : K; fig(Z, n, x, y, t < W0 ? 0 : t < W1 ? -1 : t < K0 ? -1 : wk ? 1 : t < O0 ? (Math.floor(t * 0.9) % 2 ? -1 : 0) : t < SL ? -1 : see0 ? (v < 0 ? 1 : -1) : 0, see0 ? -1 : 0); if (t > V3) smile(Z, n, x, y);
          /* the hatch's own counter, and the table with its cloth */
          box(WX + 3, TP, 47, 4, "#DDB98D"); R(WX + 4, TP + 1, 45, 1, "#F2DDBD"); box(WX + 3, TP + 3, 47, 44, "#F2DDBD"); [99, 120].forEach((a) => { box(a, TP + 8, 18, 32, "#FFF6DE"); rbox(a === 99 ? 112 : 122, TP + 20, 3, 8, MND); });
          box(142, TP, 59, 46, "#E6DEFF"); R(143, TP + 1, 58, 1, "#FFFFFF"); for (let a = 146; a < 200; a += 8) R(a, TP + 2, 3, 40, "#D8CCFF"); R(142, TP + 36, 58, 1, "#B69CFF");
          /* what the hands do */
          const sL = [x + 5, y + 45], sR = [x + 31, y + 45], rest = [x + 35, 105]; if (t < P1) { slip(K, slp[0], slp[1]); armW(K, n, sL, slk > 0 ? [slp[0] + 4, slp[1] + 5] : [slp[0] - 8, slp[1] + 3]); if (t > W0 - 0.2 && t < W1 + 0.1) { const k = cl((t - W0) / (W1 - W0)) * 4, h = [slp[0] - 4 + (k % 1) * 7, 94 + Math.floor(Math.min(k, 3.9)) * 3]; seg1(K, [h[0] + 6, h[1] + 4], h, OUTL, 3); seg1(K, [h[0] + 6, h[1] + 4], [h[0] + 1, h[1] + 1], BLU, 1); armW(K, n, sR, [h[0] + 9, Math.min(103, h[1] + 6)]); } else armW(K, n, sR, rest); }
          else { const lid = mov(t, LD, LE), dn = mov(t, V3 - 0.2, V3 + 0.1); if (sl >= 0.02) plate(K, pcx, pf, lid < 0.05 ? 1 : 0, t > V1 && t < V3 ? (t - V1) / (V3 - V1) : 0); 
            const lp = lid <= 0 ? null : [lerp(178, 153, lid), lerp(TP, TP, lid) - Math.sin(lid * Math.PI) * 4]; if (lp && lid >= 0.05) cover0(K, lp[0], lp[1] - 1); const hl = lid > 0 && lid < 1 ? [lerp(lp[0] - 12, x + 2, lid * lid), Math.min(103, lp[1] - 5)] : lid >= 1 && t < V3 ? [x + 2, 104] : t > LD - 0.4 && t < LD ? [lerp(x + 1, 166, mov(t, LD - 0.4, LD)), 103] : [x + 1, 105]; armW(K, n, sL, t < P1 + 0.35 ? [lerp(OX + 4, x + 1, mov(t, P1, P1 + 0.35)), 102] : hl);
            /* the fork waits beside the plate until the looking is done */
            const fk = mov(t, FK, FE), F0 = (a, b) => { seg1(K, [a, b], [a, b - 9], OUTL, 3); rbox(a - 3, b - 15, 7, 7, "#DCE5F2"); R(a - 1, b - 15, 1, 4, OUTL); R(a + 1, b - 15, 1, 4, OUTL); R(a, b - 8, 1, 8, "#DCE5F2"); }; if (t > K1 && fk <= 0) { R(190, TP - 3, 9, 3, OUTL); R(191, TP - 2, 7, 1, "#DCE5F2"); } const turnp = t > V1 && t < V3; if (fk > 0) { const h = [194, lerp(104, 98, fk)]; F0(h[0], Math.round(h[1]) - 3); armW(K, n, sR, h); } else armW(K, n, sR, turnp ? [191 + Math.round(Math.sin(t * 5)), 104] : t > K1 ? [194, 103] : rest); } }
        /* the wall between the two */
        box(WX - 1, -1, 6, 152, "#EED3AC"); R(WX, 0, 1, 150, "#FFF1D8");
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: MNL }).g, B = mpl(g, L.b, { size: 20, fill: "#DCE5FF" }).g, C = mpl(g, L.c, { size: 20, fill: PYL }).g;
        return (t) => { popPut(A, t, 0.8, 190, 136); popPut(B, t, P2 + 0.1, 502, 136); popPut(C, t, LE, 682, 498); };
      });
    },
  };
  SC.arcade = {
    dur: 16.8, still: 15.8,
    build(svg, api) {
      const L = { a: "Premium, $30", b: "Grok: weekly pool", c: "Claude: prepaid credit" };
      const F = 141, CS = 0.7, CE = 1.4, G0 = 1.5, W0 = 1.8, W1 = 3.2, R0 = 3.5, RP = 0.95, M0 = 7.5, M1 = 8.2, C0 = 9, CP = 1.9, N = "jim";
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 124, "#EDF3FF", "#FBFCFF", "#DCE4F8", ["#DDEBE4", "#C9DDD3"]);
        /* a bright games room: bunting, a window, a dart board without numbers */
        for (let i = 0; i < 13; i++) { const x = i * 16 + 2, y = 4 + Math.round(Math.sin((i / 12) * Math.PI) * 4); R(x - 8, y, 16, 1, "#A9B4C6"); poly(K, [[x - 4, y + 1], [x + 4, y + 1], [x, y + 9]], [MNT, "#FFE08C", "#CDB8FF", "#8FC3F7"][i % 4]); } pane(K, 104, 22, 28, 34); R(101, 56, 34, 3, "#DDB98D");
        /* the gate at the way in */
        const open = mov(t, G0, G0 + 0.4) * (1 - mov(t, 3, 3.4)); box(1, 58, 43, 5, "#CDB8FF"); R(2, 59, 41, 1, "#E6DEFF"); box(1, 62, 4, F - 61, "#CDB8FF");
        const mi = (q) => [131, 123];
        /* how the rounds go */
        const r1 = t < R0 ? -1 : Math.min(4, Math.floor((t - R0) / RP)), q1 = r1 >= 0 && r1 < 4 ? (t - R0 - r1 * RP) / RP : 0, play = r1 >= 0 && r1 < 4 && q1 < 0.82, used = t < R0 ? 0 : Math.min(4, r1 + cl(q1 / 0.82) * (r1 < 4 ? 1 : 0));
        const cy = t < C0 ? -1 : Math.floor((t - C0) / CP), q = cy >= 0 && cy < 3 ? t - C0 - cy * CP : -1, on2 = q > 0.72 && q < 1.52;
        /* the second machine: big, shiny, asleep until a coin drops */
        const MX = 153; ell(K, MX + 22, F + 1, 24, 2, SHD); rbox(MX, 38, 45, F - 38, "#B69CFF"); R(MX + 2, 40, 2, F - 44, "#E6DEFF"); R(MX + 41, 40, 2, F - 44, "#9C80EC"); rbox(MX + 3, 41, 39, 12, on2 ? "#FFF3CC" : "#E6DEFF"); for (let i = 0; i < 6; i++) { const lit = on2 && (Math.floor(t * 9) + i) % 2; pxDisc(K, MX + 7 + i * 6, 47, 2, lit ? "#FFCA54" : on2 ? "#FFFFFF" : "#C3B4EE"); }
        rbox(MX + 5, 56, 35, 31, on2 ? "#4F6FD8" : "#C9D3E6"); { const G = clip(K, MX + 6, 57, MX + 39, 86); if (on2) { const a = (q - 0.72) / 0.8; G.vgrad(MX + 6, 57, 33, 29, "#8FC3F7", "#DCEEFF", 5); [[4, 6], [14, 3], [25, 9], [9, 16], [29, 18]].forEach(([u, v], i) => { const k = (u + a * 26 + i) % 33; G.R(MX + 6 + 33 - Math.floor(k), 58 + v, 2, 2, "#FFFFFF"); }); const ry = 74 - Math.round(Math.sin(a * Math.PI * 3) * 8); poly(G, [[MX + 13, ry - 4], [MX + 27, ry], [MX + 13, ry + 4]], MNT); G.R(MX + 17, ry - 1, 3, 2, "#FFFFFF"); G.R(MX + 8 + (Math.floor(t * 12) % 2), ry - 1, 5, 3, "#FFCA54"); } else { G.R(MX + 6, 57, 33, 1, "#DDE5F2"); [MX + 13, MX + 26].forEach((x) => { G.R(x, 70, 7, 1, "#5B6478"); G.R(x, 69, 1, 1, "#5B6478"); G.R(x + 6, 69, 1, 1, "#5B6478"); }); G.R(MX + 21, 77, 4, 1, "#5B6478"); } seg1(G, [MX + 9, 66], [MX + 16, 58], "rgba(255,255,255,0.7)", 1); }
        rbox(MX - 2, 91, 49, 9, "#DCE5F2"); R(MX - 1, 92, 47, 1, "#FFFFFF"); [[24, MNT], [31, "#FFE08C"], [38, "#8FC3F7"]].forEach(([d, c]) => rbox(MX + d, 93, 5, 4, c)); seg1(K, [MX + 11, 93], [MX + 11, 88], OUTL, 2); pxDisc(K, MX + 11, 87, 2, OUTL); pxDisc(K, MX + 11, 87, 1, "#FFFFFF");
        /* its coin slot */
        const ask = !on2 && t > M1 && Math.floor(t * 2.5) % 2; rbox(MX + 3, 104, 15, 19, ask ? "#FFE08C" : "#FFF3CC"); R(MX + 9, 107, 3, 9, OUTL); R(MX + 5, 119, 11, 1, "#D9A63A"); rbox(MX + 22, 104, 19, 28, "#CDB8FF"); [0, 1, 2].forEach((i) => R(MX + 25, 109 + i * 7, 13, 2, "#9C80EC"));
        /* the first machine: a pinball table with a tank on its side */
        const PX = 57, body = () => { ell(K, PX + 14, F + 1, 26, 2, SHD); [PX + 1, PX + 29].forEach((x) => box(x, 118, 4, F - 118, "#8E9BB3")); rbox(PX + 1, 54, 32, 26, "#8FC3F7"); rbox(PX + 4, 57, 26, 14, "#FFFFFF"); const n = Math.min(4, Math.floor(used + 0.01)); for (let i = 0; i < 4; i++) { const lit = i < n || (i === r1 && play && Math.floor(t * 10) % 2); pxDisc(K, PX + 8 + i * 6, 64, 2, lit ? MND : "#D5DEEC"); if (lit) pxDisc(K, PX + 8 + i * 6, 64, 1, MNT); } for (let i = 0; i < 6; i++) R(PX + 5 + i * 4 + 1, 74, 2, 3, play && (Math.floor(t * 9) + i) % 2 ? "#FFE08C" : "#DCEEFF");
          poly(K, [[PX + 5, 80], [PX + 29, 80], [PX + 35, 114], [PX - 1, 114]], "#DFF5EA"); rbox(PX - 2, 112, 38, 10, "#8FC3F7"); R(PX - 1, 113, 36, 1, "#DCEEFF"); [[12, 89, "#CDB8FF"], [22, 88, "#FFE08C"], [17, 97, MNT]].forEach(([d, y, c], i) => { const h = play && Math.floor(q1 * 9) % 3 === i; pxDisc(K, PX + d, y, h ? 4 : 3, OUTL); pxDisc(K, PX + d, y, h ? 3 : 2, h ? "#FFFFFF" : c); });
          const fl = play && Math.floor(q1 * 12) % 4 === 0 ? -3 : 2; seg1(K, [PX + 8, 107], [PX + 14, 107 + fl], OUTL, 3); seg1(K, [PX + 26, 107], [PX + 20, 107 + fl], OUTL, 3); R(PX + 8, 107, 2, 1, "#FFFFFF"); R(PX + 25, 107, 2, 1, "#FFFFFF");
          if (play) { const u = q1 / 0.82, bx = PX + 17 + Math.sin(u * 17 + r1) * 10, by = 95 - Math.sin(u * 14 + r1 * 2) * 9; pxDisc(K, Math.round(bx), Math.round(by), 2, OUTL); pxDisc(K, Math.round(bx), Math.round(by), 1, "#FFFFFF"); } else { pxDisc(K, PX + 31, 108, 2, OUTL); pxDisc(K, PX + 31, 108, 1, "#FFFFFF"); }
          /* the tank */
          const lv = lerp(0.94, 0.42, used / 4), h = Math.round(38 * lv); box(PX - 7, 106, 8, 3, "#8E9BB3"); rbox(PX - 13, 76, 11, 44, "#EAF6FF"); R(PX - 12, 119 - h, 9, h, BLU); R(PX - 12, 119 - h, 9, 2, "#A9BFFF"); if (play) { const k = (t * 2) % 1; R(PX - 9, 118 - Math.round(k * (h - 4)), 2, 2, "#DCEEFF"); } [0, 1, 2, 3].forEach((i) => R(PX - 5, 83 + i * 9, 2, 1, OUTL)); R(PX - 11, 78, 1, 38, "rgba(255,255,255,0.8)"); rbox(PX - 14, 73, 13, 5, "#CDB8FF"); rbox(PX - 14, 118, 13, 5, "#CDB8FF"); };
        /* the person */
        const wk = (t > W0 && t < W1) || (t > M0 && t < M1), x = Math.round(t < W1 ? lerp(4, 92, mov(t, W0, W1)) : lerp(92, 94, mov(t, M0, M1))), y = F - 64 + (wk ? -(Math.floor(t * 7) % 2) : 0), n = N, coins = 4 - (cy < 0 ? 0 : Math.min(3, cy + (q > 0.02 || cy > 2 ? 1 : 0))), last = t > C0 + 3 * CP + 0.3, wal = t > M1 - 0.2, sL = [x + 5, y + 45], sR = [x + 31, y + 45];
        const person = () => { ell(K, x + 18, F + 1, 15, 2, SHD); fig(K, n, x, y, t < CS ? 0 : t < W1 ? 1 : t < M0 ? -1 : last ? 0 : 1, 0); if (last) { [5, 10].forEach((c) => { R(x + c * 2, y + 18, 4, 2, "#FAF8F4"); R(x + c * 2 + 1, y + 19, 2, 2, OUTL); }); [[8, 0], [21, 1]].forEach(([d]) => R(x + d, y + 14, 6, 1, OUTL)); } if (t > R0 && t < M0) smile(K, n, x, y); if (last) { R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); R(x + 13, y + 28, 10, 2, "#9E5650"); } };
        body(); if (t < W0) person();
        /* the front post of the gate with its reader and its bar */
        { const ok = t > CE - 0.2 && t < 3.4; if (open < 0.95) { const a = open * 1.4; seg1(K, [41, 123], [41 - Math.cos(a) * 30, 123 - Math.sin(a) * 30], OUTL, 5); seg1(K, [41, 123], [41 - Math.cos(a) * 30, 123 - Math.sin(a) * 30], MNT, 3); } else { seg1(K, [41, 123], [37, 94], OUTL, 5); seg1(K, [41, 123], [37, 94], MNT, 3); } box(40, 62, 4, F - 61, "#CDB8FF"); rbox(36, 103, 11, 15, "#FFFFFF"); R(38, 105, 7, 5, ok ? MNT : "#D5DEEC"); R(38, 113, 7, 1, "#A9B4C6"); } if (t >= W0) person();
        /* hands */
        const pull = q >= 0 ? (q < 0.18 ? q / 0.18 : q < 0.42 ? 1 - (q - 0.18) / 0.24 : 0) : 0, wp = [x + 16, y + 47], palm = [129, 124 + (ask && q < 0 ? -1 : 0)], giveH = [x + 35, y + 44];
        if (t < W1) { armW(K, n, sL, [x + 1, y + 55]); const cd = t < CS ? mov(t, CS - 0.4, CS) : 1 - mov(t, W0, W0 + 0.3), h = [lerp(x + 35, x + 36, cd), lerp(y + 55, y + 38, cd)]; armW(K, n, sR, h); if (t < W0 + 0.3) { rbox(Math.round(h[0]) - 5, Math.round(h[1]) - 9, 12, 8, MNT); R(Math.round(h[0]) - 3, Math.round(h[1]) - 7, 4, 2, "#FFFFFF"); } }
        else if (!wal) { armW(K, n, sR, [x + 35, y + 55]); const on = t > R0 - 0.2 && t < M0, h = on ? [x - 1, y + 40 + (play && Math.floor(t * 8) % 2 ? 1 : 0)] : [x + 1, y + 55]; armW(K, n, sL, h); }
        else { /* the wallet: fat with four coins, thin with one */
          const w = [0, 9, 14, 19, 24][coins], h = [0, 8, 10, 11, 12][coins], cxw = wp[0], by = y + 57; for (let i = 0; i < coins; i++) gold(K, cxw + (i - (coins - 1) / 2) * 6, by - h - 3, 4); rbox(Math.round(cxw - w / 2) - 1, by - h, w + 3, h, "#CDB8FF"); R(Math.round(cxw - w / 2), by - h + 1, w + 1, 1, "#F0EAFF"); rbox(Math.round(cxw) - 2, by - h + 4, 5, 3, "#FFFFFF"); armW(K, n, sL, [Math.round(cxw - w / 2) - 3, by - 4]);
          const r0 = [Math.round(cxw + w / 2) + 4, by - 4]; let h1 = r0; if (q >= 0) { if (q < 0.42) h1 = [lerp(r0[0], giveH[0], cl((q - 0.08) / 0.24)), lerp(by - h - 1, giveH[1], cl((q - 0.08) / 0.24))]; else h1 = [lerp(giveH[0], r0[0], cl((q - 0.42) / 0.25)), lerp(giveH[1], r0[1], cl((q - 0.42) / 0.25))]; } if (q >= 0.02 && q < 0.34) gold(K, h1[0] + 1, h1[1] - 6, 4); armW(K, n, sR, h1); }
        /* the agent who collects: takes the coin, throws it over into the slot */
        const thr = q > 0.34 && q < 0.72, got = q >= 0.3 && q < 0.4, hop = q > 0.36 && q < 0.6 ? 1 : 0, aw = t > M0 - 0.3; ell(K, 141, F + 1, 10, 1, SHD); mini(K, 141, F - hop, SK, { d: aw ? (thr ? 1 : -1) : 0, happy: on2, up: thr ? 1 : 0, aL: aw && !on2 ? palm : undefined, aR: thr ? [152, 118] : undefined });
        if (aw && !on2) { R(palm[0] - 4, palm[1] - 1, 4, 3, OUTL); R(palm[0] - 3, palm[1], 4, 1, SK.l); }
        if (thr) { const k = (q - 0.34) / 0.38, p = qb([palm[0], palm[1] - 5], [143, 82], [MX + 10, 109], k); gold(K, p[0], p[1], k > 0.85 ? 3 : 4); } if (q > 0.68 && q < 0.85) [[-7, -3], [9, -4], [1, -9]].forEach(([a, b]) => R(MX + 10 + a, 108 + b, 2, 2, "#FFCA54"));
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: MNL }).g, B = mpl(g, L.b, { size: 18, fill: "#DCE5FF" }).g, C = mpl(g, L.c, { size: 18, fill: PYL }).g;
        return (t) => { popPut(A, t, CS + 0.2, 90, 226); popPut(B, t, R0, 294, 190); popPut(C, t, M1, 670, 126); };
      });
    },
  };
  /* half of a small house, 40 wide and 38 high: s 0 the left half with the door, 1 the right half with the window; k how much is painted */
  const half = (K, x, y, s, k) => {
    x = Math.round(x); y = Math.round(y); K.R(x, y, 40, 38, "#FFFFFF"); if (k <= 0) return; const Q = clip(K, x, y, x + 40, y + 38), D = shft(Q, x - s * 40, y), a = cl(k / 0.35), b = cl((k - 0.35) / 0.3), c = cl((k - 0.65) / 0.35);
    if (a > 0) { const W = clip(D, 0, 0, 80, Math.round(a * 38)); W.R(0, 0, 80, 33, "#CDE8FB"); W.R(0, 32, 80, 6, MNT); W.R(0, 32, 80, 1, "#BFF0D8"); W.R(12, 14, 56, 20, "#FFF0C4"); W.R(12, 33, 56, 1, "#E9D08F"); }
    if (b > 0) { const V = clip(D, s ? 40 : 0, 0, s ? 40 + Math.round(b * 40) : Math.round(b * 40), 38); if (s) V.box(56, 4, 7, 10, "#CDB8FF"); poly(V, [[5, 16], [40, 3], [75, 16], [75, 18], [5, 18]], "#B69CFF"); V.R(12, 15, 56, 1, "#D9CCFF"); }
    if (c > 0) { if (s) { const V = clip(D, 48, 21, 48 + Math.round(c * 15), 32); V.box(48, 21, 14, 10, BLU); V.R(50, 23, 10, 6, "#DCEEFF"); V.R(54, 22, 2, 8, BLU); V.R(49, 25, 12, 1, BLU); } else { const V = clip(D, 18, 34 - Math.round(c * 14), 32, 34); V.box(19, 20, 12, 14, MND); V.R(20, 21, 10, 12, MNT); V.R(28, 27, 2, 2, "#FFFFFF"); } }
  };
  /* where the brush is while half a house is painted */
  const tip = (s, k, t) => { const w = Math.sin(t * 7); return k < 0.35 ? [20 + w * 15, 3 + (k / 0.35) * 33] : k < 0.65 ? [s ? ((k - 0.35) / 0.3) * 34 + 2 : 6 + ((k - 0.35) / 0.3) * 32, 11 + w * 3] : s ? [10 + ((k - 0.65) / 0.35) * 12, 26 + w * 3] : [25 + w * 3, 33 - ((k - 0.65) / 0.35) * 12]; };
  /* an easel on small wheels: x its middle */
  const easel = (K, x, F, rl) => { x = Math.round(x); [[OUTL, 4], ["#C29468", 2]].forEach(([c, w]) => { seg1(K, [x, 66], [x, F - 16], c, w); }); [[OUTL, 5], ["#DDB98D", 3]].forEach(([c, w]) => { seg1(K, [x - 3, 64], [x - 17, F - 5], c, w); seg1(K, [x + 3, 64], [x + 17, F - 5], c, w); }); K.rbox(x - 5, 62, 11, 9, "#DDB98D"); K.R(x - 4, 63, 9, 1, "#F2DDBD"); K.rbox(x - 23, 109, 47, 5, "#DDB98D"); K.R(x - 22, 110, 45, 1, "#F2DDBD"); [x - 17, x + 17].forEach((q) => { pxDisc(K, q, F - 2, 3, OUTL); pxDisc(K, q, F - 2, 2, "#8E9BB3"); K.R(q + Math.round(Math.cos(rl) * 1), F - 2 + Math.round(Math.sin(rl)), 1, 1, "#FFFFFF"); }); };
  /* a brush from hand h to its tip b, with paint c on it */
  const brush = (K, h, b, c) => { seg1(K, h, b, OUTL, 3); seg1(K, h, b, "#DDB98D", 1); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 1, c); };
  SC.canvas = {
    dur: 16.6, still: 15.6,
    build(svg, api) {
      const L = { a: "same folder", b: "one worktree each" };
      const F = 144, CT = 71, CX = 76, D0 = 0.4, D1 = 1.7, U0 = 1.8, U1 = 4.2, CL = 5, S0 = 5.3, S1 = 6, E0 = 5.6, E1 = 6.9, Q0 = 7.4, Q1 = 11, H0 = 11.1, H1 = 11.6, Y0 = 11.7, YM = 12.35, Y1 = 13.1, G0 = 13.2, G1 = 13.9, N = "angela";
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 120, "#F2FBF6", "#FDFFFE", "#DDF1E6");
        /* a studio corner: a window, a shelf with paint, a plant */
        pane(K, 164, 16, 26, 36); R(161, 52, 32, 3, "#DDB98D"); box(1, 44, 28, 4, "#DDB98D"); [[3, MNT], [11, "#8FC3F7"], [19, "#CDB8FF"]].forEach(([x, c]) => { rbox(x, 35, 7, 9, "#FFFFFF"); R(x + 1, 38, 5, 3, c); }); 
        /* the rail with its two wheels */
        R(20, 4, 142, 3, OUTL); R(21, 5, 140, 1, "#C9CFDC");
        const roll = mov(t, E0, E1), ax = lerp(CX, 100, roll), nx = lerp(-34, 52, roll), pk = t < Q0 ? 0 : (t - Q0) / (Q1 - Q0), up = t < YM ? 0.5 * mov(t, Y0, YM - 0.1) : 0.5 + 0.5 * mov(t, YM, Y1), hk = mov(t, H0, H1), hung = t > Y0, two = t > E0;
        const ay = lerp(CT, 11, up), bx = lerp(100, 96, up), lx = lerp(52, 56, up);
        /* cords and hooks */
        if (hk > 0) [[lx, 56], [bx, 96]].forEach(([x, wx]) => { const y = hung ? ay - 3 : lerp(8, CT - 3, hk); seg1(K, [wx, 7], [x, y], "#5B6478", 1); rbox(Math.round(x) - 3, Math.round(y) - 2, 7, 5, "#FFCA54"); }); [56, 96, 153].forEach((x) => { pxDisc(K, x, 5, 3, OUTL); pxDisc(K, x, 5, 2, "#DCE5F2"); K.P(x, 5, OUTL); });
        /* the easels */
        easel(K, ax, F, t > E0 && t < E1 ? t * 9 : 0); if (two) easel(K, nx, F, t > E0 && t < E1 ? t * 9 : 0);
        /* the canvases */
        const frame = (x, y) => { x = Math.round(x); y = Math.round(y); rbox(x - 21, y - 1, 42, 40, "#FFFFFF"); return [x - 20, y]; };
        const A = frame(bx === 100 && up === 0 ? ax : bx, ay);
        if (t < S1) { /* one canvas for two: a door, then a window right over it */
          const Z = shft(clip(K, A[0], A[1], A[0] + 40, A[1] + 38), A[0], A[1]), d = mov(t, D0, D1), w = cl((t - U0) / (U1 - U0)); if (d > 0) { const V = clip(Z, 0, 36 - Math.round(d * 31), 40, 38); V.box(11, 5, 18, 31, MND); V.R(12, 6, 16, 29, MNT); V.R(14, 9, 5, 9, "#BFF0D8"); V.R(21, 9, 5, 9, "#BFF0D8"); V.R(25, 22, 2, 3, "#FFFFFF"); }
          if (w > 0) { const W = Math.round(6 + w * 24), H = Math.round(5 + w * 18), x0 = 33 - W, y0 = 7; Z.box(x0, y0, W, H, "#4F6FD8"); Z.R(x0 + 2, y0 + 2, W - 4, H - 4, "#A9D2FA"); Z.R(x0 + Math.floor(W / 2) - 1, y0 + 1, 2, H - 2, BLU); Z.R(x0 + 1, y0 + Math.floor(H / 2) - 1, W - 2, 2, BLU); if (w > 0.4) [[4, 5], [11, 8], [19, 4]].forEach(([a, b]) => { if (a < W - 2) Z.R(x0 + a, y0 + H, 2, Math.round(b * cl((w - 0.4) / 0.5)), BLU); }); }
          if (t > 2.8) [[4, 30], [34, 32], [31, 5], [6, 5]].forEach(([a, b], i) => { if (t > 2.8 + i * 0.35) Z.R(a, b, 3, 2, i % 2 ? BLU : MNT); });
          const s = mov(t, S0, S1); if (s > 0) { const yy = Math.round(s * 38); Z.R(0, 0, 40, yy, "#FFFFFF"); rbox(A[0] - 1, A[1] + yy - 2, 42, 4, "#E6DEFF"); } }
        else half(K, A[0], A[1], 1, pk);
        if (two) { const B = frame(up > 0 ? lx : nx, ay); half(K, B[0], B[1], 0, pk); }
        if (up >= 1) { /* one house in one frame */ half(K, 36, 11, 0, 1); half(K, 76, 11, 1, 1); R(36, 10, 80, 1, OUTL); R(36, 49, 80, 1, OUTL); const s = (t - Y1) / 0.7; if (s < 1) [[34, 6], [118, 10], [76, 2], [120, 40], [31, 42]].forEach(([a, b], i) => { if ((Math.floor(t * 9) + i) % 2) { R(a, b - 2, 1, 5, "#FFCA54"); R(a - 2, b, 5, 1, "#FFCA54"); } }); }
        /* the person on the right: claps once, later pulls the cord */
        { const n = N, x = 158, y = F - 65, cp = t > CL - 0.35 && t < CL + 0.5, k = cp ? Math.min(mov(t, CL - 0.35, CL), 1 - mov(t, CL + 0.2, CL + 0.5)) : 0, pulling = t > Y0 - 0.5; ell(K, x + 18, F, 16, 2, SHD); const dy = pulling && ((t > Y0 && t < YM - 0.1) || (t > YM && t < Y1)) ? 1 : 0; fig(K, n, x, y + dy, t > Y1 + 0.2 ? -1 : -1, t > Y0 ? 1 : 0); if (t > E1) smile(K, n, x, y + dy);
          const hy = t < Y0 ? lerp(134, 88, mov(t, Y0 - 0.5, Y0 - 0.05)) : t < YM ? lerp(88, 124, mov(t, Y0, YM - 0.1)) : lerp(96, 126, mov(t, YM, Y1)); if (hk > 0) { seg1(K, [153, 9], [153, F - 6], "#5B6478", 1); for (let i = 0; i < 9; i++) R(153, 14 + ((i * 14 + Math.round(up * 62)) % 124), 1, 3, "#CDB8FF"); }
          const sL = [x + 5, y + 45 + dy], sR = [x + 31, y + 45 + dy]; armW(K, n, sR, [lerp(x + 35, x + 23, k), lerp(y + 55, y + 44, k)]); if (pulling) arm2(K, n, sL, [x - 2, Math.min(y + 47, hy + 14)], [154, hy]); else armW(K, n, sL, [lerp(x + 1, x + 15, k), lerp(y + 55, y + 44, k)]);
          if (t > CL - 0.02 && t < CL + 0.35) [[-7, -7], [-11, 1], [-7, 9], [36, -7], [36, 9]].forEach(([a, b]) => { R(x + a, y + 45 + b, 5, 2, "#FFCA54"); }); }
        /* the two agents */
        { const g1 = mov(t, G0, G1), wk = t > G0 && t < G1, wb = t > S0 && t < E1, l = t < G0 ? lerp(40, 16, mov(t, S0, S1 + 0.3)) : lerp(16, 59, g1), r = t < G0 ? lerp(112, 136, roll) : lerp(136, 93, g1), sad = t > 2.6 && t < CL + 0.3, mess = t < CL - 0.1, bmp = t > G1; let a1, a2, b1, b2;
          if (mess) { const d = mov(t, D0, D1), w = cl((t - U0) / (U1 - U0)), tg = t > 3 ? Math.round(Math.sin(t * 13)) : 0; b1 = t < U0 ? [A[0] + 20 + Math.sin(t * 9) * 6, A[1] + 36 - d * 28] : [A[0] + lerp(20, 27, cl((t - U0) / 0.6)) + Math.sin(t * 8) * 2 + tg, A[1] + 14 + Math.sin(t * 6) * 3]; a1 = [b1[0] - 7, b1[1] + 9]; if (t > U0 - 0.45) { const e = mov(t, U0 - 0.45, U0); b2 = [A[0] + lerp(38, 30 - 24 * w, e) + (Math.sin(t * 9 + 1) - tg) * e, A[1] + lerp(20, 8 + 18 * w, e) + Math.sin(t * 7) * 1.5 * e]; a2 = [b2[0] + 8, b2[1] + 9]; } }
          else if (t > Q0 && t < Q1) { const p = tip(0, pk, t), q = tip(1, pk, t + 0.3); b1 = [32 + p[0], CT + p[1]]; a1 = [b1[0] - 7, b1[1] + 8]; b2 = [80 + q[0], CT + q[1]]; a2 = [b2[0] + 7, b2[1] + 8]; }
          const c1 = t < S1 ? MNT : pk < 0.35 ? "#CDE8FB" : pk < 0.65 ? "#B69CFF" : MNT, c2 = t < S1 ? BLU : pk < 0.35 ? "#CDE8FB" : pk < 0.65 ? "#B69CFF" : BLU, idle1 = [l + 13, F - 8], idle2 = [r - 13, F - 8]; ell(K, Math.round(l), F + 1, 13, 1, SHD); ell(K, Math.round(r), F + 1, 13, 1, SHD);
          robo(K, l, F, SK, { d: 2, unsure: sad, happy: (t > Q0 && t < Q0 + 0.4) || bmp || (t > Q1 && t < G0), up: t > Y0 && t < G0 ? 2 : 0, step: ft(t, wk || wb), aR: bmp ? [75, F - 17] : a1 || idle1, aL: [l - 12, F - 8] }); robo(K, r, F, MI, { d: -2, unsure: sad, happy: (t > Q0 && t < Q0 + 0.4) || bmp || (t > Q1 && t < G0), up: t > Y0 && t < G0 ? 2 : 0, step: ft(t, wk || wb), aL: bmp ? [77, F - 17] : a2 || idle2, aR: [r + 12, F - 8] });
          if (b1) brush(K, a1, b1, c1); if (b2) brush(K, a2, b2, c2); if (bmp && t < G1 + 0.5) [[-3, -8], [0, -11], [4, -8]].forEach(([a, b]) => R(76 + a, F - 17 + b, 2, 3, "#FFCA54")); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 21, fill: PYL }).g, B = mpl(g, L.b, { size: 21, fill: MNL }).g;
        return (t) => { if (t < S0) popPut(A, t, 0.6, 304, 226); else see(A, 0); if (t > Y0 + 0.05 && t < Y1) see(B, 0); else popPut(B, t, t < Y1 ? E1 : Y1, 304, 228); };
      });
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
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, hold: () => { held = true; tick(); }, poke: () => { held = false; tick(); }, redraw: () => frame() };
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
