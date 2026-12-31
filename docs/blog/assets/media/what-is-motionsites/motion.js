/* Bright coded scenes for "What is MotionSites?". Vanilla JS, no library.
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
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, MNL); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* a label of two lines in a box of a fixed size */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.2 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  /* the office basket: paper, an ink bottle and a plant. x is its middle, y its foot */
  const bask = (K, x, y) => { const { R, box, rbox } = K; x = Math.round(x); y = Math.round(y); box(x - 13, y - 26, 10, 15, "#FFFFFF"); [23, 20, 17].forEach((a) => R(x - 11, y - a, 6, 1, "#A9BEE8")); rbox(x - 2, y - 20, 8, 10, BLU); rbox(x - 1, y - 23, 6, 4, OUTL); R(x - 1, y - 18, 2, 4, "#C9D7FF"); [[9, 24, 4], [6, 21, 3], [12, 21, 3]].forEach(([a, b, r]) => pxDisc(K, x + a, y - b, r + 1, OUTL)); [[9, 24, 4], [6, 21, 3], [12, 21, 3]].forEach(([a, b, r]) => pxDisc(K, x + a, y - b, r, "#5FA651")); R(x + 8, y - 26, 2, 1, "#A4DB90"); box(x + 5, y - 17, 9, 7, "#B69CFF"); poly(K, [[x - 17, y - 13], [x + 17, y - 13], [x + 14, y - 1], [x - 14, y - 1]], "#DDB98D"); for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) R(x - 14 + i * 4 + (j % 2) * 2, y - 11 + j * 3, 2, 2, "#B9976F"); R(x - 17, y - 14, 35, 3, OUTL); R(x - 16, y - 13, 33, 1, "#F2DDBD"); };
  /* a parcel, x is its middle, y its foot */
  const parcel = (K, x, y, w, h) => { const { R, box } = K; x = Math.round(x - w / 2); y = Math.round(y - h); box(x, y, w, h, "#E3C08F"); R(x + 1, y + 1, w - 2, 1, "#F2DDBD"); const m = x + Math.round(w / 2) - 2; R(m, y + 1, 4, h - 2, MNT); R(x + 1, y + Math.round(h * 0.4), w - 2, 3, MNT); R(m, y + 1, 1, h - 2, MNL); };

  const FND = "jim";
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* a person whose head can move on its own: dx to shake it, dy to nod */
  const person = (K, n, x, y, o = {}) => { const { dx = 0, dy = 0, d = 0, up = 0, step = 0, sm = 0 } = o; x = Math.round(x); y = Math.round(y) - (step ? step - 1 : 0); const cut = y + 38; if (!dx && !dy) { fig(K, n, x, y, d, up); if (sm) smile(K, n, x, y); return [x, y]; } fig(clip(K, x - 4, cut - 1, x + 40, y + 70), n, x, y); const H = clip(K, x - 6, y - 6, x + 44, cut + dy); fig(H, n, x + dx, y + dy, d, up); if (sm) smile(H, n, x + dx, y + dy); return [x, y]; };
  /* the big yellow teapot: x its middle, f its foot, s its size, dir the side of the spout */
  const teapot = (K, x, f, s = 1, dir = -1) => {
    x = Math.round(x); f = Math.round(f); const q = (n) => Math.round(n * s), cy = f - q(9); const Y = "#FFDC7A", H = "#FFF0B8", D = "#EBC25A";
    const sp = [[x + dir * q(7), cy + q(3)], [x + dir * q(14), cy - q(1)], [x + dir * q(17), cy - q(8)]], hd = [[x - dir * q(8), cy - q(5)], [x - dir * q(16), cy - q(5)], [x - dir * q(16), cy + q(3)], [x - dir * q(8), cy + q(4)]];
    [[OUTL, q(3) + 2], [Y, Math.max(1, q(3))]].forEach(([c, w]) => { for (let i = 0; i < 2; i++) seg1(K, sp[i], sp[i + 1], c, w + (i ? 0 : 1)); }); [[OUTL, q(2) + 2], [D, Math.max(1, q(2))]].forEach(([c, w]) => { for (let i = 0; i < 3; i++) seg1(K, hd[i], hd[i + 1], c, w); });
    ell(K, x, cy, q(12) + 1, q(9) + 1, OUTL); ell(K, x, cy, q(12), q(9), Y); ell(K, x - q(1), cy - q(2), q(9), q(5), "#FFE59A"); ell(K, x - q(5), cy - q(4), q(2), q(1), H); K.R(x - q(8), f - q(2), q(16), 1, D); K.R(x - q(8), f, q(16) + 1, 1, OUTL);
    ell(K, x, cy - q(9), q(7) + 1, q(2) + 1, OUTL); ell(K, x, cy - q(9), q(7), q(2), H); pxDisc(K, x, cy - q(12), q(2) + 1, OUTL); pxDisc(K, x, cy - q(12), q(2), Y);
  };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What is MotionSites?", (K, t) => {
        const { R, P, box, rbox } = K, FL = 112; hall(K, AW, AH, FL, "#EAF4FF", "#FFFDF6", "#DCEAF8"); [[8, 18], [282, 18]].forEach(([x, y]) => pane(K, x, y, 30, 40)); pxPlant(K, 10, 122);
        const X0 = 66, X1 = 240, Y0 = 3, Y1 = 90, roll = (t * 9) % 48;
        /* the laptop, as big as a cinema: screen, hinge, keyboard */
        R(48, 129, 214, 4, SHD); rbox(X0 - 6, Y0 - 3, X1 - X0 + 12, Y1 - Y0 + 8, "#C6CCD8"); R(X0 - 4, Y0 - 2, X1 - X0 + 8, 1, "#EEF1F6"); box(X0 - 1, Y0, X1 - X0 + 2, Y1 - Y0 + 1, "#F2FCF7");
        poly(K, [[X0 - 6, Y1 + 5], [X1 + 6, Y1 + 5], [X1 + 24, 126], [X0 - 24, 126]], "#D9DCE4"); box(X0 - 24, 126, X1 - X0 + 49, 5, "#B8BEC6"); for (let r = 0; r < 4; r++) { const y = 97 + r * 7, a = X0 - 5 - r * 4, b = X1 + 5 + r * 4; for (let i = 0; i < 15; i++) { const x = a + ((b - a) * i) / 15; R(x + 1, y, (b - a) / 15 - 2, 5, "#F6F8FB"); R(x + 1, y + 4, (b - a) / 15 - 2, 1, "#A7AEBB"); } }
        /* the web page on the screen: a bar, a sky with hills, and the page itself, which rolls out as a carpet */
        const S = clip(K, X0, Y0 + 1, X1, Y1); S.vgrad(X0, Y0 + 9, X1 - X0, 60, "#D5F0FF", "#FFFDF0", 6); pxDisc(S, 92, 28, 8, "#FFE9A0"); [[206, 26, 6], [214, 23, 8], [223, 27, 6]].forEach(([x, y, r]) => pxDisc(S, x + Math.round(Math.sin(t * 1.5) * 2), y, r, "#FFFFFF")); ell(S, 92, 84, 52, 26, "#CDEFDD"); ell(S, 220, 86, 56, 30, "#BCE8D2"); R(X0, 82, X1 - X0, 8, "#A9DFC4"); R(X0, Y0 + 1, X1 - X0, 9, "#FFFFFF"); R(X0, Y0 + 10, X1 - X0, 1, OUTL); [["#8FC3F7", 0], [MNT, 1], ["#B69CFF", 2]].forEach(([c, i]) => pxDisc(K, X0 + 6 + i * 7, Y0 + 5, 2, c));
        /* the carpet: up in the page it is narrow, at the front it is wide */
        const CX = 150, edge = (y) => (y < 90 ? lerp(13, 30, cl((y - 46) / 44)) : y < 128 ? lerp(30, 46, (y - 90) / 38) : lerp(46, 118, (y - 128) / 52)), row = (y) => { const e = Math.round(edge(y)), z = y < 90 ? (y - 46) * 1.5 : 66 + (y - 90) * 0.8, b = (((z - roll) % 48) + 48) % 48, L0 = Math.round(e * 0.66); R(CX - e - 1, y, e * 2 + 3, 1, OUTL); R(CX - e, y, e * 2 + 1, 1, MNT); const m = Math.max(1, Math.round(e * 0.09)); R(CX - e, y, m, 1, MND); R(CX + e + 1 - m, y, m, 1, MND);
          /* the page, printed on the carpet: a picture, two lines, a button */
          if (b < 18) { R(CX - L0, y, L0 * 2 + 1, 1, b < 1.5 || b > 16.5 ? MND : "#D5F0FF"); if (b > 1.5 && b < 16.5) { R(CX - L0, y, 1, 1, MND); R(CX + L0, y, 1, 1, MND); if (b > 8) R(CX - Math.round(L0 * 0.9 * cl((b - 6) / 9)), y, Math.round(L0 * 1.4 * cl((b - 6) / 9)), 1, MNL); } } else if (b > 22 && b < 26) R(CX - L0, y, Math.round(L0 * 1.7), 1, "#FFFFFF"); else if (b > 29 && b < 33) R(CX - L0, y, Math.round(L0 * 1.2), 1, "#FFFFFF"); else if (b > 36.5 && b < 43.5) R(CX - L0, y, Math.round(L0 * 0.8), 1, PYL); };
        for (let y = 46; y < AH; y++) row(y); R(CX - 14, 45, 29, 1, OUTL); R(CX - 31, 89, 63, 1, MND); R(CX - 30, 90, 61, 2, "#5FC296"); R(CX - 46, 127, 93, 1, MND); R(CX - 46, 128, 93, 2, "#5FC296");
        /* the browser window, open like a door, and the agent that holds it */
        const HX = X1 + 1, OXX = 280, sw = Math.round(Math.sin(t * 2) * 1); poly(K, [[HX, 7], [OXX + sw, 1], [OXX + sw, 112], [HX, 91]], "#FFFFFF"); poly(K, [[HX, 7], [OXX + sw, 1], [OXX + sw, 13], [HX, 17]], "#C9D7FF"); [0, 1, 2].forEach((i) => pxDisc(K, HX + 7 + i * 7, 11 - i, 2, ["#8FC3F7", MNT, "#B69CFF"][i])); poly(K, [[HX + 6, 23], [OXX - 6, 20], [OXX - 6, 53], [HX + 6, 49]], MNL, MND); [[58, 62], [66, 71]].forEach(([a, b], i) => seg1(K, [HX + 6, a], [OXX - 8 - i * 10, b], "#C9CFDC", 3)); poly(K, [[HX + 6, 74], [HX + 22, 77], [HX + 22, 87], [HX + 6, 83]], PYL, "#D9B45A"); [18, 78].forEach((y) => box(HX - 3, y, 5, 8, "#8E949E")); box(OXX + sw - 3, 94, 7, 5, "#8E949E");
        R(280, 142, 30, 3, SHD); robo(K, 301, 143, LI, { d: -3, up: 0, happy: 0, aL: [OXX + sw + 3, 97] });
        /* the founder, from behind, on the way in, the teapot under one arm */
        const bob = Math.floor(t * 4) % 2, fx = CX - 18, fy = 76 - bob, sk = tint(FND, 8, 10), hr = tint(FND, 8, 3); ell(K, CX, 140, 17, 2, "rgba(38,34,46,0.2)"); fig(K, FND, fx, fy); R(fx + 6, fy + 12, 24, 20, hr); R(fx + 8, fy + 14, 5, 16, "rgba(255,255,255,0.12)"); R(fx + 6, fy + 30, 24, 2, "rgba(38,34,46,0.25)"); R(fx + 12, fy + 32, 12, 5, sk); { const c = tint(FND, 6, 21); R(fx + 10, fy + 38, 16, 12, c); R(fx + 9, fy + 37, 18, 1, OUTL); } if (bob) R(fx + 19, fy + 61, 8, 4, OUTL); else R(fx + 9, fy + 61, 8, 4, OUTL);
        armW(K, FND, [fx + 5, fy + 45], [fx - 2, fy + 53 + bob]); teapot(K, fx + 45, fy + 58, 0.95, 1); armW(K, FND, [fx + 31, fy + 45], [fx + 47, fy + 50]);
      });
    },
  };

  SC.stage = {
    dur: 14.4, still: 13.8,
    build(svg, api) {
      const L = { set: "a finished design", words: "your words", pics: "your pictures" };
      const A0 = 0.3, A1 = 2.2, BW = 2.6, B2 = 3.2, U0 = 3.1, U1 = 3.9, G0 = 4.1, G1 = 4.5, HG = [4.8, 5.3, 5.8], V0 = 7, V1 = 7.5, V2 = 8.2, T0 = 8.5, T1 = 9.2, W0 = 9.5, W1 = 10.5, LA = 11.1, F = 120;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, lit = cl((t - LA) / 0.5), sway = Math.sin(t * 2) * (t > LA ? 2 : 0.6); K.vgrad(0, 0, SW, F, "#EEF0FB", "#FFFDF6", 6); for (let x = 6; x < SW; x += 12) R(x, 0, 1, F, "#E3E6F6");
        /* the stage floor, its front, and the first row */
        R(0, 110, SW, 10, "#EBCFA3"); R(0, 110, SW, 1, "#DDB98D"); for (let x = 0; x < SW; x += 22) R(x, 111, 1, 9, "#DDB98D"); box(-1, F, 202, 10, "#C29468"); R(0, F + 1, SW, 1, "#DDB98D"); R(0, 131, SW, 19, "#F3ECDD");
        /* the set rolls in from the left */
        const roll = mov(t, A0, A1), sx = Math.round(lerp(-150, 0, roll)), sett = t < A1 && t > A0, j = sett ? Math.floor(t * 10) % 2 : 0, X = 34 + sx, W = 114, TPY = 30 - j, BT = 110 - j;
        const PC = clip(K, X + 3, TPY + 3, X + W - 3, BT - 2), wip = mov(t, W0, W1);
        [X + 10, X + W - 18].forEach((x) => { pxDisc(K, x + 4, 115, 4, OUTL); pxDisc(K, x + 4, 115, 2, "#B8BEC6"); }); box(X, TPY, W, BT - TPY, "#C29468"); R(X + 1, TPY + 1, W - 2, 1, "#DDB98D");
        PC.vgrad(X + 3, TPY + 3, W - 6, 80, "#BFE3FA", "#F4FBFF", 6); pxDisc(PC, X + 100, TPY + 13, 6, "#FFE9A0"); [[X + 12, 84, 4], [X + 19, 81, 6], [X + 27, 84, 4]].forEach(([x, y, r]) => pxDisc(PC, x, y - 14, r, "#FFFFFF")); ell(PC, X + 26, 114, 46, 28, "#CBE9B8"); ell(PC, X + 88, 114, 50, 34, "#B5DEA4"); ell(PC, X + 60, 118, 40, 22, "#A3D394");
        /* the hills turn into a mint kitchen shelf */
        if (wip > 0) { const wx = Math.round(lerp(X + W - 3, X + 3, wip)), Q = clip(K, wx, TPY + 3, X + W - 3, BT - 2); Q.R(X, TPY, W, 90, "#CFF3E1"); for (let y = TPY + 3; y < BT; y += 9) { Q.R(X, y, W, 1, "#B4E6CD"); for (let x = X + ((y * 5) % 16); x < X + W; x += 16) Q.R(x, y, 1, 9, "#B4E6CD"); } Q.box(X + 6, 88, 84, 4, "#DDB98D"); Q.R(X + 7, 89, 82, 1, "#F2DDBD"); [14, 78].forEach((x) => Q.box(X + x, 91, 3, 6, "#A37853")); [[12, "#8FC3F7"], [28, "#FFFFFF"], [44, "#B69CFF"], [60, "#FFFFFF"], [76, "#8FC3F7"]].forEach(([x, c], i) => { if (i % 2) { Q.rbox(X + x - 2, 76, 11, 12, c); Q.R(X + x, 80, 7, 1, MND); Q.box(X + x, 74, 7, 3, "#C29468"); } else { Q.rbox(X + x + 6, 81, 4, 5, c); Q.rbox(X + x - 1, 79, 9, 9, c); } }); if (wip < 1) { K.R(wx - 1, TPY + 3, 3, BT - TPY - 5, OUTL); K.R(wx, TPY + 3, 1, BT - TPY - 5, "#FFFFFF"); } }
        /* the name board: empty, then with the founder's lines */
        const NB = [X + 10, 36 - j, 72, 24]; [NB[0] + 10, NB[0] + 60].forEach((x) => R(x, TPY + 3, 1, 4, OUTL)); rbox(NB[0], NB[1], NB[2], NB[3], "#FFFFFF"); box(NB[0] + 2, NB[1] + 2, NB[2] - 4, NB[3] - 4, "#FFFFFF", "#D9DCE4"); const LN = [[[0, 14], [17, 20], [40, 12]], [[0, 9], [12, 18], [33, 25]], [[0, 22], [25, 13]]], line = (x, y, i) => LN[i].forEach(([a, w]) => K.R(x + a, y, w, 3, i ? "#7E8CA8" : BLU));
        /* the plinth */
        const PX = X + 100, PT = 92 - j; box(PX - 10, PT + 4, 20, BT + 6 - PT, "#F2F4F8"); R(PX - 9, PT + 5, 4, BT + 4 - PT, "#FFFFFF"); R(PX + 5, PT + 5, 4, BT + 4 - PT, "#D9DCE4"); box(PX - 13, PT, 26, 5, "#F8F9FB"); 
        /* agents and founder */
        const bx = t < A1 ? X + W + 14 : lerp(X + W + 14, 78, mov(t, BW, B2)), bw = (t > BW && t < B2) || sett, ax = X - 13, up = mov(t, U0, U1), fx = 155, fy = lerp(92, 55, up) - Math.sin(up * Math.PI) * 5;
        robo(K, Math.max(-20, ax + (t > A1 ? 0 : 0)), F - 1, SK, { d: 2, happy: t > LA, step: ft(t, sett), aR: t < A1 + 0.3 ? [X, 98] : undefined });
        /* the founder's things: a sheet, a teapot; later the grey vase goes to the agent */
        const vase = (x, f) => { x = Math.round(x); f = Math.round(f); ell(K, x, f - 7, 7, 7, OUTL); ell(K, x, f - 7, 6, 6, "#B8BEC6"); ell(K, x - 2, f - 9, 2, 2, "#D9DCE4"); box(x - 3, f - 18, 7, 6, "#B8BEC6"); box(x - 5, f - 20, 11, 3, "#C9CED6"); R(x - 4, f, 9, 1, OUTL); };
        const gv = mov(t, G0, G1), sheetP = [lerp(fx - 5, 98, gv), lerp(fy + 36, 74, gv)], v1 = mov(t, V0, V1), v2 = mov(t, V1, V2), vp = [lerp(PX, 96, v2), lerp(PT, PT - 16, v1) + v2 * 36 - Math.sin(v2 * Math.PI) * 8];
        const hi = HG.findIndex((a) => t > a - 0.3 && t < a + 0.2), hb = hi >= 0 ? [NB[0] + 15, NB[1] + 9 + hi * 6] : null, has = t > V2;
        if (t < V0) vase(PX, PT); robo(K, bx, F - 1, LI, { d: t < A1 ? -2 : t < B2 ? -2 : t < G1 ? 3 : t < HG[2] + 0.2 ? 0 : 3, up: hi >= 0 ? 1 : 0, happy: (t > HG[2] + 0.3 && t < V0) || t > LA, step: ft(t, bw), aL: hb ? [hb[0], hb[1] + 3] : t < A1 + 0.2 ? [X + W, 98] : has ? [89, 106] : undefined, aR: t > G0 - 0.2 && t < HG[2] + 0.6 ? [98, 78] : t > V1 ? [lerp(98, 103, v2), lerp(80, 106, v2)] : undefined });
        /* lines on the board, each taken from the sheet */
        HG.forEach((a, i) => { const k = mov(t, a - 0.45, a); if (k > 0) line(lerp(sheetP[0] - 5, NB[0] + 8, k), lerp(sheetP[1] - 8, NB[1] + 5 + i * 6, k), i); }); if (hb) { pxDisc(K, Math.round(hb[0]), Math.round(hb[1] + 5), 3, OUTL); pxDisc(K, Math.round(hb[0]), Math.round(hb[1] + 5), 2, LI.l); }
        if (t < V2 + 0.0 || !has) { if (t >= V0) vase(vp[0], vp[1]); } else vase(96, vp[1]); if (has) [89, 103].forEach((x) => { pxDisc(K, x, 106, 3, OUTL); pxDisc(K, x, 106, 2, LI.l); });
        if (up > 0.98) R(fx + 3, F - 1, 32, 2, SHD); person(K, FND, fx, fy, { d: t > U1 && t < LA ? -1 : 0, sm: t > U1 });
        const tk = mov(t, T0, T1), tp = [lerp(fx + 18, PX, Math.pow(tk, 0.7)), lerp(fy + 62, PT, Math.pow(tk, 1.5)) - Math.sin(tk * Math.PI) * 3]; teapot(K, tp[0], tp[1], 0.95, -1);
        const e1 = t < T0 ? [fx + 26, fy + 56] : [lerp(fx + 26, fx + 34, tk), lerp(fy + 56, fy + 54, tk)]; armW(K, FND, [fx + 31, fy + 45], e1);
        let hl; if (t < G1) hl = [sheetP[0] + 2, sheetP[1] + 3]; else if (t < V0 - 0.5) hl = [lerp(100, fx - 1, mov(t, G1, G1 + 0.5)), lerp(77, fy + 54, mov(t, G1, G1 + 0.5))]; else if (t < V0) hl = [lerp(fx - 1, PX + 4, mov(t, V0 - 0.5, V0)), lerp(fy + 54, PT - 14, mov(t, V0 - 0.5, V0))]; else if (t < V2) hl = [vp[0] + 7, vp[1] - 12]; else if (t < T0) hl = [lerp(100, fx + 8, mov(t, V2, T0)), lerp(PT - 2, fy + 54, mov(t, V2, T0))]; else if (t < T1 + 0.1) hl = [tp[0] + 10, tp[1] - 8]; else hl = [lerp(PX + 10, fx - 1, mov(t, T1 + 0.1, T1 + 0.6)), lerp(PT - 8, fy + 54, mov(t, T1 + 0.1, T1 + 0.6))];
        const gone = mov(t, HG[2], HG[2] + 0.4); if (gone < 1) { const x = Math.round(sheetP[0]), y = Math.round(sheetP[1] - 8 - (gone > 0 ? 0 : 0)), h = Math.round(20 * (1 - gone)); if (h > 2) { box(x - 7, y - 3, 15, h, "#FFFFFF"); HG.forEach((a, i) => { if (t < a - 0.45 && i * 5 + 5 < h) R(x - 5, y + i * 5, 11 - i * 2, 2, i ? "#7E8CA8" : BLU); }); } } armW(K, FND, [fx + 5, fy + 45], hl); if (t > G1 && t < HG[2] + 0.2) { pxDisc(K, 98, 82, 3, OUTL); pxDisc(K, 98, 82, 2, LI.l); }
        /* the first row, in front of everything */
        for (let i = 0; i < 6; i++) { const x = -10 + i * 38; rbox(x, 138, 39, 16, "#B69CFF"); R(x + 2, 139, 35, 2, "#E6DEFF"); }
        /* curtains and lamps */
        [[0, 1], [SW, -1]].forEach(([x0, k]) => { for (let y = 0; y < F - 2; y++) { const w = Math.round(9 + Math.sin(y / 22 + t * 1.6) * sway * (y / F) - (y / F) * 1), a = k > 0 ? x0 : x0 - w; R(a, y, w, 1, MNT); for (let q = 3; q < w - 1; q += 5) R(k > 0 ? a + q : x0 - q, y, 2, 1, MND); R(k > 0 ? a + w : a - 1, y, 1, 1, OUTL); } }); R(0, 0, SW, 9, MNT); for (let x = 0; x < SW; x += 14) { ell(K, x + 7, 9, 7, 4, OUTL); ell(K, x + 7, 8, 7, 4, MNT); R(x + 7, 0, 2, 10, MND); }
        [52, 98, 146].forEach((x) => { if (lit > 0) poly(K, [[x - 4, 19], [x + 4, 19], [x + 22, 110], [x - 22, 110]], `rgba(255,240,170,${0.22 * lit})`, null); R(x - 1, 10, 3, 4, OUTL); poly(K, [[x - 4, 13], [x + 4, 13], [x + 7, 20], [x - 7, 20]], "#8E949E"); ell(K, x, 20, 5, 1, lit > 0 ? "#FFF3B0" : "#D9DCE4"); });
      }, (g) => {
        const A = mpl(g, L.set, { size: 19, fill: "#DCEEFF" }).g, B = mpl(g, L.words, { size: 19, fill: "#FFFFFF" }).g, C = mpl(g, L.pics, { size: 19, fill: PYL }).g;
        return (t) => { popPut(A, t, A1 + 0.2, 330, 104); popPut(B, t, HG[2] + 0.4, 316, 262); popPut(C, t, W1 + 0.1, 536, 500); };
      });
    },
  };

  SC.cake = {
    dur: 14.6, still: 13.9,
    build(svg, api) {
      const L = { sell: "sell the website", lib: "not the library's prompts" };
      const BT0 = 0.5, BT1 = 1.2, C0 = 0.9, C1 = 1.9, P0 = 2.1, P1 = 2.6, G0 = 3.1, G1 = 3.8, X0 = 4, X1 = 5.5, V0 = 5, V1 = 6, PT = 6.3, PU = 6.7, NO = 7.5, N1 = 8.4, CB = 8.7, CB2 = 9.2, SH = 9.4, SH2 = 10.2, SL = 10.9, SL2 = 11.6, DK = 100, F = 143;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 124, "#FFF8E6", "#FFFDF6", "#F8EBC9"); pane(K, 6, 12, 36, 36); R(3, 48, 42, 3, "#DDB98D");
        /* the shelf for the recipe book, and the stand under it */
        const bt = t > SH ? mov(t, SH, SH2) : 0, op = 1 - mov(t, CB, CB2); box(122, 42, 72, 4, "#DDB98D"); R(123, 43, 70, 1, "#F2DDBD"); [128, 186].forEach((x) => box(x, 45, 3, 5, "#A37853")); [[172, "#BFF0D8"], [184, "#C9D7FF"]].forEach(([x, c]) => { rbox(x - 4, 29, 9, 13, c); box(x - 3, 26, 7, 4, "#C29468"); });
        box(118, 78, 44, 4, "#DDB98D"); R(119, 79, 42, 1, "#F2DDBD"); [124, 154].forEach((x) => box(x, 81, 3, 19, "#A37853")); box(127, 75, 27, 3, "#CDB8FF");
        const book = () => { const cx = Math.round(lerp(140, 144, bt)), f = Math.round(lerp(75, 41, bt)); if (op > 0.5) { const w = Math.round(17 * (op * 2 - 1)) + 4; poly(K, [[cx - w - 3, f - 26], [cx - 1, f - 23], [cx + 1, f - 23], [cx + w + 3, f - 26], [cx + w + 3, f - 3], [cx + 1, f], [cx - 1, f], [cx - w - 3, f - 3]], "#8F74E6"); [-1, 1].forEach((k) => { const q = (a, y) => [cx + k * a, y]; poly(K, [q(0, f - 6), q(w, f - 9), q(w, f - 5), q(0, f - 2)], "#FFFFFF"); seg1(K, q(1, f - 4), q(w - 1, f - 7), "#C9CFDC"); poly(K, [q(0, f - 24), q(3, f - 27), q(w - 3, f - 29), q(w, f - 28), q(w, f - 9), q(0, f - 6)], "#FFFFFF"); if (w > 14) { if (k < 0) { poly(K, [[cx - 16, f - 17], [cx - 6, f - 16], [cx - 6, f - 23], [cx - 16, f - 21]], PYL, "#D9B45A"); [13, 10].forEach((y, i) => seg1(K, q(17, f - y), q(5 + i * 3, f - y + 1), "#A9BEE8")); } else [24, 21, 18, 15, 12].forEach((y, i) => seg1(K, q(4, f - y + 2), q(17 - (i % 3) * 2, f - y), "#A9BEE8")); } }); } else { box(cx - 11, f - 25, 22, 26, "#8F74E6"); R(cx - 10, f - 24, 4, 24, "#6F55C9"); R(cx - 5, f - 24, 15, 1, "#CDB8FF"); box(cx - 3, f - 20, 11, 9, "#FFFFFF"); R(cx - 1, f - 17, 7, 1, "#A9BEE8"); R(cx - 1, f - 15, 5, 1, "#A9BEE8"); box(cx + 10, f - 23, 5, 23, "#FFFFFF"); [0, 1].forEach((i) => R(cx + 12 + i, f - 22, 1, 21, i ? "#EDEFF4" : "#D9DCE4")); } }; if (bt <= 0) book();
        /* the founder behind the counter */
        const fx = 78, fy = 53, sk = t > NO && t < N1 ? Math.round(Math.sin(((t - NO) / (N1 - NO)) * Math.PI * 4) * 2) : 0; person(K, FND, fx, fy, { dx: sk, d: sk ? Math.sign(sk) : t < C0 ? -1 : t < X1 - 0.6 ? -1 : t > PT ? 1 : 0, sm: 1 });
        if (bt > 0) book();
        /* the counter */
        R(24, F, 134, 2, SHD); box(22, DK + 4, 136, F - DK - 4, "#F6E2C2"); for (let x = 30; x < 156; x += 16) R(x, DK + 6, 1, F - DK - 7, "#E6CDA2"); box(22, DK + 26, 136, 4, "#EBCFA3"); box(18, DK, 144, 5, "#DDB98D"); R(19, DK + 1, 142, 1, "#F2DDBD");
        /* a tall cake, iced like a web page */
        const cake = (x, f, btn = 1) => { x = Math.round(x); f = Math.round(f); ell(K, x, f - 1, 15, 2, OUTL); ell(K, x, f - 1, 14, 1, "#FFFFFF"); const T = f - 43; box(x - 12, T, 25, 42, "#FFF6E2"); R(x - 11, T + 1, 23, 7, "#8FC3F7"); [1, 5, 10, 15, 19].forEach((q, i) => R(x - 11 + q, T + 8, 3, 1 + (i % 2) * 2, "#8FC3F7")); [0, 1, 2].forEach((i) => R(x - 9 + i * 3, T + 3, 2, 2, "#FFFFFF")); box(x - 8, T + 13, 17, 13, "#D5F0FF", "#6FB79A"); pxDisc(K, x + 4, T + 17, 1, "#FFE08C"); ell(K, x - 3, T + 25, 4, 3, MNT); ell(K, x + 4, T + 25, 3, 2, "#A5E3C5"); R(x - 8, T + 25, 17, 1, "#6FB79A"); if (btn) { rbox(x - 7, T + 30, 15, 8, PYL); R(x - 5, T + 32, 11, 1, "#FFF3C9"); } [-9, -4, 1, 6].forEach((q, i) => { pxDisc(K, x + q + 1, T - 2, 2, OUTL); pxDisc(K, x + q + 1, T - 2, 1, i % 2 ? "#FFFFFF" : "#CDB8FF"); }); };
        cake(62, DK + 1); const lift = mov(t, G0, G1), walk = mov(t, X0, X1), cx = lerp(lerp(-40, 3, mov(t, C0, C1)), -46, walk), wk = (t > C0 && t < C1) || (t > X0 && t < X1), cb = wk ? Math.floor(t * 7) % 2 : 0, cp = [lerp(35, cx + 18, lift), lerp(DK + 1, 78 - cb, lift) - Math.sin(lift * Math.PI) * 6]; if (lift <= 0) cake(35, DK + 1, t > BT1 ? 1 : 0);
        /* a cut slice on a plate */
        const sl = mov(t, SL, SL2), sp = [lerp(129, 148, sl), DK + 1 - Math.sin(sl * Math.PI) * 3]; { const x = Math.round(sp[0]), y = Math.round(sp[1]); ell(K, x, y - 1, 10, 2, OUTL); ell(K, x, y - 1, 9, 1, "#FFFFFF"); poly(K, [[x - 7, y - 3], [x + 7, y - 3], [x + 7, y - 13], [x - 7, y - 9]], "#FFF6E2"); poly(K, [[x - 7, y - 9], [x + 7, y - 13], [x + 7, y - 17], [x - 7, y - 12]], "#8FC3F7"); R(x - 4, y - 6, 10, 2, MNT); }
        /* the founder's hands */
        const LS = [fx + 5, fy + 45], RS = [fx + 31, fy + 45], bk = mov(t, BT0, BT1); let hl = [fx - 2, DK - 2], hr = [fx + 36, DK - 2]; if (t < BT1 + 0.5) { const b = [lerp(64, 35, bk), lerp(76, 91, bk) - Math.sin(bk * Math.PI) * 5], r = mov(t, BT1 + 0.1, BT1 + 0.5); if (t < BT1) { rbox(b[0] - 7, b[1] - 24 + 20, 15, 8, PYL); } hl = [lerp(b[0] + 9, fx - 2, r), lerp(b[1], DK - 2, r)]; }
        if (t > CB - 0.4) { const a = mov(t, CB - 0.4, CB), bx = lerp(140, 144, bt), by = lerp(66, 31, bt), z = mov(t, SH2 + 0.1, SL - 0.1), h1 = [lerp(fx + 36, lerp(158, bx + 10, 1 - op), a), lerp(DK - 2, by, a)]; hr = [lerp(h1[0], 119, z), lerp(h1[1], DK - 3, z)]; if (t > SL - 0.1) hr = [sp[0] - 10, sp[1] - 2]; } armW(K, FND, LS, hl); armW(K, FND, RS, hr);
        /* the first client pays, lifts the cake over the head and walks out */
        if (t > C0 && t < X1) { const [x, y] = person(K, "phyllis", cx, 78, { step: ft(t, wk), sm: t > P1, d: t < G0 ? 1 : 0 }); const s = [[x + 5, y + 45], [x + 31, y + 45]], pay = mov(t, P0, P1) * (1 - mov(t, P1 + 0.1, G0)); if (lift > 0) cake(cp[0], cp[1]); armW(K, "phyllis", s[0], [lerp(x + 1, cp[0] - 15, lift), lerp(y + 54, cp[1] + 1, lift)]); armW(K, "phyllis", s[1], lift > 0 ? [lerp(x + 40, cp[0] + 15, lift), lerp(DK - 4, cp[1] + 1, lift)] : [lerp(x + 38, 49, pay), lerp(y + 54, DK - 2, pay)]); if (t > P0 && t < P1) { pxDisc(K, Math.round(lerp(x + 38, 49, pay)), Math.round(lerp(y + 50, DK - 6, pay)), 3, OUTL); pxDisc(K, Math.round(lerp(x + 38, 49, pay)), Math.round(lerp(y + 50, DK - 6, pay)), 2, PYL); } }
        if (t > P1) [[50, 0], [50, 3], [57, 0]].forEach(([x, q], i) => { rbox(x - 3, DK - 3 - q, 7, 4, PYL); R(x - 1, DK - 2 - q, 3, 1, "#FFF3C9"); });
        /* the second visitor points at the book, a purse in the other hand */
        if (t > V0) { const vx = lerp(204, 158, mov(t, V0, V1)), w = t < V1, [x, y] = person(K, "stanley", vx, 78, { step: ft(t, w), d: -1, up: t > PT && t < SL ? 1 : 0, sm: t > SL2 }), p = mov(t, PT, PT + 0.4) * (1 - mov(t, SH2, SH2 + 0.5)), u = mov(t, PU, PU + 0.4) * (1 - mov(t, SH2, SH2 + 0.5)), tk = mov(t, SL2, SL2 + 0.4); const hp = [lerp(x + 35, x + 34, u), lerp(y + 54, y + 41, u)]; armW(K, "stanley", [x + 31, y + 45], hp); { const a = Math.round(hp[0]), b = Math.round(hp[1]) - 4; ell(K, a, b - 5, 6, 5, OUTL); ell(K, a, b - 5, 5, 4, "#CDB8FF"); box(a - 4, b - 11, 9, 3, "#E6DEFF"); pxDisc(K, a, b - 13, 1, OUTL); } armW(K, "stanley", [x + 5, y + 45], [lerp(lerp(x - 1, x - 4, p), 157, tk), lerp(lerp(y + 54, 88, p), DK - 1, tk)]); if (p > 0.6) { const a = Math.round(x - 5), b = 82; box(a - 3, b - 1, 4, 5, tint("stanley", 8, 10)); } }
      }, (g) => {
        const A = mpl(g, L.sell, { size: 19, fill: MNL }).g, B = mpl(g, L.lib, { size: 19, fill: "#E6DEFF" }).g;
        return (t) => { popPut(A, t, 1.5, 262, 178); popPut(B, t, SH2 + 0.1, 620, 34); };
      });
    },
  };

  SC.reel = {
    dur: 14.6, still: 13.9,
    build(svg, api) {
      const L = { heavy: "too heavy", light: "a lighter copy", calm: "reduced motion" };
      const R0 = 0.2, R1 = 2, BK = 3.1, B2 = 3.9, W0 = 3.5, W1 = 4.3, T0 = 4.4, T1 = 4.8, T2 = 5.3, IN0 = 5.5, IN1 = 6.4, GO = 6.6, V0 = 7, V1 = 7.8, EY = 8.1, E2 = 8.5, SW0 = 9.1, SW1 = 9.5, ED = 10, E3 = 10.4, ND = 10.7, NE = 11.7, F = 136, RR = 38, PX = 106, PW = 48, PY = 14;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 122, "#EEF6FF", "#FDFEFF", "#DCE8F6"); pane(K, 164, 14, 30, 34); R(160, 48, 38, 3, "#DDB98D");
        /* the shelf with the small reel */
        box(66, 44, 34, 4, "#DDB98D"); R(67, 45, 32, 1, "#F2DDBD"); [71, 92].forEach((x) => box(x, 47, 3, 5, "#A37853")); rbox(69, 33, 9, 11, "#C9D7FF"); R(71, 36, 5, 1, "#FFFFFF");
        const reel = (Q, x, y, r, a, c, l) => { x = Math.round(x); y = Math.round(y); pxDisc(Q, x, y, r, OUTL); pxDisc(Q, x, y, r - 1, c); pxDisc(Q, x, y, r - 3, l); const n = r > 12 ? 6 : 4; for (let i = 0; i < n; i++) { const b = a + (i * Math.PI * 2) / n, hx = Math.round(x + Math.cos(b) * r * 0.58), hy = Math.round(y + Math.sin(b) * r * 0.58), hr = Math.max(1, Math.round(r * 0.19)); if (r > 12) pxDisc(Q, hx, hy, hr + 1, OUTL); pxDisc(Q, hx, hy, hr, r > 12 ? "#F4F7FC" : OUTL); } pxDisc(Q, x, y, Math.max(1, Math.round(r * 0.16)) + (r > 12 ? 1 : 0), OUTL); if (r > 12) pxDisc(Q, x, y, Math.round(r * 0.16), "#F4F7FC"); };
        /* the phone, as tall as a door */
        const stop = t > SW1, on = t > GO, ct = on ? Math.min(t, SW1) - GO : 0; R(PX + 2, F, PW + 4, 2, SHD); rbox(PX, PY, PW, F - PY, "#C6CCD8"); R(PX + 2, PY + 1, PW - 4, 1, "#F4F7FC"); const sx = PX + 4, sy = PY + 8, sw = PW - 8, sh = 86; box(sx - 1, sy - 1, sw + 2, sh + 2, "#FFFFFF"); rbox(PX + PW / 2 - 7, PY + 3, 14, 3, "#8E949E");
        const S = clip(K, sx, sy, sx + sw, sy + sh); if (on) S.vgrad(sx, sy, sw, sh, "#BFE3FA", "#F4FBFF", 7); else S.R(sx, sy, sw, sh, "#F1F4FA");
        if (on) { [[2, 14, 7, 1], [30, 46, 8, 1.25], [14, 74, 7, 0.8]].forEach(([x, y, r, v]) => { const q = ((x + ct * 13 * v) % 66) - 14; pxDisc(S, sx + q, sy + y, r - 2, "#FFFFFF"); pxDisc(S, sx + q + r, sy + y - 3, r, "#FFFFFF"); pxDisc(S, sx + q + r * 2, sy + y, r - 2, "#FFFFFF"); }); } else { [[8, 14], [20, 48], [12, 74]].forEach(([x, y]) => S.R(sx + x, sy + y, 12, 5, "#E3E8F1")); }
        /* the headline, always on top, and a button */
        [[5, 28, 30], [5, 35, 24]].forEach(([x, y, w]) => { S.R(sx + x, sy + y, w, 4, on ? "#3F4A60" : "#B8BEC6"); }); S.R(sx + 5, sy + 58, 20, 8, on ? OUTL : "#D9DCE4"); S.R(sx + 6, sy + 59, 18, 6, on ? MNT : "#E9ECF2");
        /* the way in for a reel, at the foot of the phone */
        const gx = PX - 1, gy = F - 24; box(PX + 4, gy - 2, PW - 8, 24, "#F4F7FC"); R(PX, gy, 5, 22, "#F4F7FC"); R(PX, gy - 1, 5, 1, OUTL); 
        const inn = mov(t, IN0, IN1), G = clip(K, PX, gy, PX + PW - 5, F - 3), rx = lerp(88, PX + 24, inn); if (inn > 0) reel(G, rx, F - 13, 9, ((rx - 88) / 9) + (on ? ct * 3 : 0), PYL, "#FFF3C9"); R(PX, F - 2, PW, 2, OUTL); R(PX + 1, F - 3, PW - 2, 1, "#8E949E");
        /* the switch on the side */
        const swy = 90; box(PX + PW - 1, swy - 7, 8, 15, "#FFFFFF"); box(PX + PW + 1, stop ? swy + 1 : swy - 5, 5, 5, stop ? "#B8BEC6" : MNT);
        /* the giant reel */
        const bump = t > R1 && t < R1 + 0.5 ? Math.round(Math.sin((t - R1) * 25) * 2 * (1 - (t - R1) / 0.5)) : 0, bx = lerp(lerp(-52, PX - RR - 1, run1(t, R0, R1) ** 0.9), 40, mov(t, BK, B2)) - Math.abs(bump), by = F - RR; R(Math.round(bx) - 26, F, 52, 2, SHD); reel(K, bx, by, RR, bx / RR, "#8FA9F8", "#C9D7FF"); if (t > R1 && t < R1 + 0.35) [[0, -8], [-6, -14], [-7, -2]].forEach(([a, b]) => { pxDisc(K, PX - 3 + a, by + b, 1, "#E3B93E"); });
        /* the agent */
        const rb = t < W0 ? bx - RR - 12 : lerp(PX - RR - 1 - RR - 12, 75, mov(t, W0, W1)), mv = (t > R0 && t < R1) || (t > W0 && t < W1), rc = mov(t, T0 - 0.3, T1), lo = mov(t, T1, T2); let small = [90, 34]; if (t > T1) small = [lerp(90, 97, lo), lerp(34, F - 10, lo)]; if (t > IN0) small = [lerp(97, PX + 24, inn), F - (inn > 0.3 ? 13 : 10)];
        if (t < T1) reel(K, 90, 34, 9, 0, PYL, "#FFF3C9");
        robo(K, t < W0 ? Math.max(-20, rb) : rb, F + 1, SK, { d: t < W0 ? 2 : t > V0 ? 3 : 2, up: t > T0 - 0.4 && t < T1 + 0.1 ? 1 : 0, unsure: t > R1 + 0.2 && t < W0, happy: (t > GO && t < V0 + 0.6) || t > ND, step: ft(t, mv), aR: t < W0 ? [bx - 34, 115] : t > T0 - 0.3 && t < IN0 + 0.35 ? [lerp(90, small[0] + (t > T1 ? lerp(9, 0, lo) : 9), rc), lerp(F - 8, small[1] - (t > T1 ? lerp(0, 9, lo) : 0), rc)] : undefined, aL: t < W0 ? [bx - 29, 124] : undefined });
        if (t >= T1 && t < IN1) { const Q = t > IN0 ? clip(K, 0, 0, PX, 150) : K; reel(Q, small[0], small[1], 9, (small[0] - 97) / 9, PYL, "#FFF3C9"); if (t < IN0 + 0.35) { const h = [small[0] + lerp(9, 0, lo), small[1] - lerp(0, 9, lo)]; pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); } }
        /* the visitor */
        if (t > V0) { const vx = lerp(204, 163, mov(t, V0, V1)), nod = t > ND && t < NE ? Math.round((1 - Math.cos(((t - ND) / (NE - ND)) * Math.PI * 4)) * 1.5) : 0, w = t < V1, n = "angela"; R(Math.round(vx) + 3, 143, 32, 2, SHD); const [x, y] = person(K, n, vx, 80, { step: ft(t, w), dy: nod, d: t < E3 ? 0 : -1, sm: t > E3 }), e = mov(t, EY, E2) * (1 - mov(t, ED, E3)), s = mov(t, SW0 - 0.4, SW0) * (1 - mov(t, SW1 + 0.4, SW1 + 0.9)); armW(K, n, [x + 5, y + 45], [lerp(x, PX + PW + 6, s), lerp(y + 54, swy + (t > (SW0 + SW1) / 2 ? 7 : 1), s)]); armW(K, n, [x + 31, y + 45], [lerp(x + 32, x + 24, e), lerp(y + 54, y + 25, e)]); if (e > 0.9) { const c = tint(n, 8, 10); rbox(x + 7, y + 14, 21, 11, c); [18, 21].forEach((q) => R(x + 8, y + q, 11, 1, "#C98F74")); R(x + 20, y + 24, 5, 3, c); R(x + 19, y + 24, 1, 3, OUTL); } }
      }, (g) => {
        const A = mpl(g, L.heavy, { size: 20, fill: "#C9D7FF" }).g, B = mpl(g, L.light, { size: 19, fill: PYL }).g, C = mpl(g, L.calm, { size: 19, fill: MNL }).g;
        return (t) => { popPut(A, t, R1 + 0.3, 140, 200); popPut(B, t, GO + 0.1, 520, 574); popPut(C, t, SW1 + 0.2, 704, 296); };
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
