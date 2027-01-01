/* Bright coded scenes for "Claude's constitution, in plain words". Vanilla JS, no library.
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
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!o.na) { if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR); }
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (o.apr) { R(cx - 7, foot - 18, 15, 12, "#FFFFFF"); R(cx - 7, foot - 7, 15, 1, "#D9DCE4"); R(cx - 4, foot - 12, 9, 1, "#D9DCE4"); } R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (o.na) return; if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* a small picture made of rows, cx its middle, foot its last row, sx and sy its size (sx below 0 turns it round) */
  const spr = (K, rs, pal, cx, foot, sx = 1, sy = 1) => { const n = rs[0].length, w = Math.max(1, Math.round(n * Math.abs(sx))), h = Math.max(1, Math.round(rs.length * sy)), x0 = Math.round(cx - w / 2), y0 = Math.round(foot) - h + 1; for (let j = 0; j < h; j++) { const r = rs[Math.min(rs.length - 1, Math.floor((j + 0.5) / sy))]; for (let i = 0; i < w; i++) { let q = Math.min(n - 1, Math.floor((i + 0.5) / Math.abs(sx))); if (sx < 0) q = n - 1 - q; const c = pal[r[q]]; if (c) K.P(x0 + i, y0 + j, c); } } };
  /* a tall stool: x its middle, s the height of its seat, f the floor */
  const stool = (K, x, s, f, w = 13, c = "#C29468") => { const { R, rbox } = K; [-1, 1].forEach((k) => { for (let i = 0; i < 2; i++) seg1(K, [x + k * (w - 4), s + 3], [x + k * (w - 1), f], i ? c : OUTL, i ? 2 : 4); }); for (let y = s + (f - s > 24 ? 16 : 9); y < f - 3; y += 18) { R(x - w + 2, y - 1, w * 2 - 3, 4, OUTL); R(x - w + 2, y, w * 2 - 3, 2, "#DDB98D"); } rbox(x - w, s, w * 2 + 1, 5, "#EBCFA3"); R(x - w + 1, s + 1, w * 2 - 1, 1, "#F8E6C8"); };
  /* one arm of the agent alone, for work on top of a table */
  const limbR = (K, C, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); const x = Math.round(b[0]), y = Math.round(b[1]); pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, C.l); };
  const GB = "#C3CBD8";
  /* where a hand is: stops [time, point], eased in between */
  const way = (t, s) => { let p = s[0][1]; for (let i = 0; i + 1 < s.length; i++) { const [a, u] = s[i], [b, v] = s[i + 1]; if (t >= a) { const k = mov(t, a, b); p = [lerp(u[0], v[0], k), lerp(u[1], v[1], k)]; } } return p; };
  const nodK = (t, a) => (t > a && t < a + 0.55 ? Math.round(Math.abs(Math.sin(((t - a) / 0.55) * Math.PI * 2)) * 2) : 0);
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Claude's constitution, in plain words", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), FL = 104; hall(K, AW, AH, FL, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        pane(K, 168, 10, 36, 52); R(164, 62, 44, 3, "#DDB98D");
        /* the boss: two shoes, two trouser legs, nothing above */
        ell(K, 86, 144, 88, 4, SHD);
        [[44, -1], [125, 1]].forEach(([cx, m]) => {
          const U = "#8493C9", UL = "#9DAADA", UD = "#6F7DB4"; poly(K, [[cx - 25, -4], [cx + 25, -4], [cx + 27, 98], [cx - 27, 98]], U); R(cx - 23, 0, 7, 96, UL); R(cx + 17, 0, 8, 96, UD); R(cx - 1, 0, 2, 96, UD); [-14, 11].forEach((d) => R(cx + d, 0, 1, 97, "#B9C3E8")); rbox(cx - 28, 92, 57, 9, U); R(cx - 26, 93, 53, 1, UL);
          /* the shoe, seen from the front, polished */
          const S = "#5B7BE8"; for (let y = 98; y <= 141; y++) { const k = (y - 98) / 43, w = Math.round(24 + 15 * Math.sin(Math.min(1, k * 1.25) * Math.PI * 0.5) - (k > 0.92 ? (k - 0.92) * 30 : 0)); R(cx - w - 1, y, w * 2 + 3, 1, OUTL); R(cx - w, y, w * 2 + 1, 1, k > 0.8 ? "#4A66CC" : S); }
          R(cx - 24, 97, 49, 1, OUTL); for (let i = 0; i < 3; i++) { R(cx - 11, 103 + i * 5, 23, 2, "#3E57B0"); [-12, 12].forEach((d) => R(cx + d - 1, 102 + i * 5, 3, 3, "#DCE5FF")); } for (let i = -30; i <= 30; i++) { const y = 121 + Math.round(5 * (1 - (i * i) / 900) * -1) + 4; P(cx + i, y, "#3E57B0"); }
          const sh = Math.round(br * 2); ell(K, cx - 17 + sh, 127, 8, 3, "#A9BDFB"); ell(K, cx - 19 + sh, 126, 4, 1, "#FFFFFF"); R(cx + 14 + sh, 126, 7, 2, "#8FA8F8"); rbox(cx - 40, 139, 81, 6, "#474A5E"); });
        /* the sheet, as big as a sail, in one huge hand */
        const sw = Math.round(br * 1.6), T0 = 40, pts = [...Array(9)].map((_, i) => [214 + i * 12, T0 + Math.round(Math.sin((i / 8) * Math.PI) * -3)]), low = [...Array(9)].map((_, i) => [306 + sw - i * 12, 126 + Math.round(Math.sin((i / 8) * Math.PI * 2) * 3 + br)]); poly(K, [...pts, [314, 84], ...low, [207, 84]], "#FFFFFF"); poly(K, [[296, 43], [308, 43], [311, 84], [304 + sw, 124], [294 + sw, 122], [300, 84]], "#EDF2FB", null);
        [[56, 60], [66, 74], [76, 66], [86, 78], [96, 70], [106, 40]].forEach(([y, w], i) => R(219 + Math.round((sw * (y - 40)) / 90), y, w, 4, i ? GB : "#A9B6CE"));
        const SKN = "#F7C9AA", SKD = "#D49E7E"; poly(K, [[240, -4], [290, -4], [287, 15], [243, 15]], "#8493C9"); R(246, 0, 6, 14, "#9DAADA"); rbox(242, 13, 47, 7, "#FFFFFF"); rbox(245, 19, 41, 22, SKN); R(246, 20, 39, 3, "#FFDDBD"); [0, 1, 2, 3].forEach((i) => { const x = 243 + i * 11; rbox(x, 30, 12, 24 - (i === 3 ? 4 : i === 0 ? 2 : 0), SKN); R(x + 2, 32, 2, 12, "#FFDDBD"); R(x + 3, 49 - (i === 3 ? 4 : i === 0 ? 2 : 0), 6, 3, "#FFEBDC"); }); R(246, 29, 38, 3, SKN); R(280, 23, 5, 6, SKD);
        /* the tiny agent at its tiny desk: one polite finger up */
        const cx = 193, ft0 = 142, by = Math.round((br + 1) * 0.5); ell(K, cx, 144, 26, 2, SHD); const up = [cx - 20, ft0 - 38 - by]; robo(K, cx, ft0, SK, { d: 2, up: 3, aL: up, aR: [cx + 14, ft0 - 13] }); pxDisc(K, up[0], up[1], 4, OUTL); pxDisc(K, up[0], up[1], 3, SK.l); rbox(up[0] - 2, up[1] - 14, 5, 13, SK.l); R(up[0] - 1, up[1] - 4, 3, 4, SK.l);
        box(cx - 20, 127, 41, 4, "#EBCFA3"); R(cx - 19, 128, 39, 1, "#F8E6C8"); [cx - 18, cx + 15].forEach((x) => box(x, 130, 4, 15, "#C29468")); R(cx - 13, 136, 27, 3, OUTL); R(cx - 13, 137, 27, 1, "#DDB98D"); poly(K, [[cx - 11, 121], [cx, 123], [cx + 11, 121], [cx + 12, 127], [cx, 128], [cx - 12, 127]], "#FFFFFF"); seg1(K, [cx, 123], [cx, 127], OUTL); [[-9, 124], [-9, 126]].forEach(([d, y]) => { R(cx + d, y, 6, 1, GB); R(cx + d + 12, y, 6, 1, GB); }); limbR(K, SK, [cx + 9, ft0 - 15], [cx + 16, 125]);
      });
    },
  };
  /* a sheet of paper with two small eyes, stern brows, arms and feet; o.cap a general's cap that is far too big, o.pt where it points, o.flat no face */
  const cap = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 17, y - 14, 35, 11, "#5B66A8"); K.rbox(x - 14, y - 17, 29, 6, "#5B66A8"); K.R(x - 13, y - 16, 27, 7, "#5B66A8"); K.R(x - 14, y - 12, 14, 2, "#8A94D2"); K.rbox(x - 13, y - 5, 27, 5, "#FFCA54"); K.R(x - 12, y - 4, 25, 1, "#FFF3CC"); K.rbox(x - 11, y - 1, 23, 4, "#3E4678"); };
  const paperMan = (K, x, foot, o = {}) => { x = Math.round(x); foot = Math.round(foot); const { pt, stern = 1, legs = 1, tilt = 0 } = o, W = 24, H = 27, y0 = foot - H - (legs ? 5 : 0);
    if (legs) [-6, 4].forEach((d, i) => { K.R(x + d, foot - 6, 3, 5, OUTL); K.rbox(x + d - 1, foot - 3, 6, 3, "#6C8EF5"); }); K.rbox(x - W / 2, y0, W + 1, H, "#FFFFFF"); poly(K, [[x + W / 2 - 5, y0 + H - 1], [x + W / 2, y0 + H - 6], [x + W / 2, y0 + H - 1]], "#D9E2F0");
    [[17, 18], [20, 15], [23, 9]].forEach(([d, w]) => K.R(x - 9, y0 + d, w, 1, "#9AA6BC")); if (o.face !== 0) { [-6, 3].forEach((d) => K.R(x + d + (stern ? 1 : 0), y0 + 8, 3, 3, OUTL)); if (stern) { seg1(K, [x - 8, y0 + 5], [x - 3, y0 + 7], OUTL); seg1(K, [x + 2, y0 + 7], [x + 7, y0 + 5], OUTL); K.R(x - 3, y0 + 13, 7, 1, OUTL); } else { K.R(x - 2, y0 + 13, 5, 1, OUTL); } } else { [[5, 14], [8, 18], [11, 16], [14, 18]].forEach(([d, w]) => K.R(x - 9, y0 + d, w, 1, "#9AA6BC")); }
    if (pt) { const a = [x + W / 2, y0 + 20]; seg1(K, a, pt, OUTL, 4); seg1(K, a, pt, "#FFFFFF", 2); const q = pt.map(Math.round); K.rbox(q[0] - 2, q[1] - 3, 7, 6, "#FFFFFF"); K.rbox(q[0] + 3, q[1] - 2, 6, 3, "#FFFFFF"); K.R(q[0] + 3, q[1] - 1, 2, 1, "#FFFFFF"); }
    return y0; };
  SC.general = {
    dur: 14.8, still: 14.1,
    build(svg, api) {
      const L = { line: "a line in a file", info: "information, not an order", you: "you decide" };
      const N = "ryan", PX = 8, PY = 38, DT = 92, F0 = 95, HA = 0.5, HB = 1.3, OP = 1.6, J0 = 2.1, J1 = 2.7, CP = 2.9, CQ = 3.3, PT = 3.6, BU = 3.9, GR = 6.4, G1 = 7, CO = 7.2, C1 = 7.9, MV = 8.1, M1 = 9, PN = 9.2, BK = 9.7, B1 = 10.4, TU = 10.7, ND = 11.4, PC = 12, P1 = 12.4;
      const SPOT = 112, BD = [112, 26];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 126, "#E3F3FE", "#FBFDFF", "#D3E8F8");
        /* the open door, the board */
        box(160, 34, 36, 93, "#C29468"); K.vgrad(163, 37, 30, 60, "#BFE6FB", "#F3FBFF", 6); R(163, 97, 30, 29, "#CDEFD8"); pxDisc(K, 178, 49, 5, "#FFE9A0"); poly(K, [[163, 126], [193, 126], [184, 104], [172, 104]], "#F3E4C6", null); poly(K, [[160, 35], [151, 29], [151, 134], [160, 126]], "#DDB98D"); pxDisc(K, 154, 84, 1, "#FFCA54");
        box(84, 4, 57, 43, "#DDB98D"); box(87, 7, 51, 37, "#CFEFE0"); R(88, 8, 49, 1, "#EAFBF3");
        const pinned = t > PN, lifted = t > CO, step = mov(t, MV - 0.3, MV + 0.2) * (1 - mov(t, BK, BK + 0.5)), ax = Math.round(lerp(66, 80, mov(t, G1 - 0.7, G1 - 0.1) * (1 - mov(t, BK + 0.2, B1)))), af = F0 - Math.round(step * 16);
        /* the person */
        ell(K, 26, 128, 16, 2, SHD); const ny = nodK(t, ND) + nodK(t, ND + 0.6 + 2), hv = mov(t, HA, HB); fig(clip(K, 0, 0, SW, DT + 2), N, PX, PY + ny, 1, t > MV && t < BK ? 1 : 0); smile(K, N, PX, PY + ny);
        /* where the sheet is */
        const jk = mov(t, J0, J1), pp = t < J0 ? null : t < J1 ? [lerp(98, SPOT, jk), lerp(DT - 6, DT, jk) - Math.sin(jk * Math.PI) * 26] : t < MV ? [SPOT, DT - (t > CQ && t < BU + 0.3 && Math.floor(t * 8) % 2 ? 1 : 0)] : [lerp(SPOT, BD[0], mov(t, MV, M1)), lerp(DT, BD[1] + 14, mov(t, MV, M1))];
        /* the agent */
        const er = [lerp(ax - 13, 0, 0), 0]; let aL, aR = [ax + 14, DT - 2]; aL = [ax - 14, DT - 2];
        const env0 = [46, 84], env1 = [ax + 17, DT - 9], ek = mov(t, HA, HB), eo = mov(t, OP - 0.2, OP);
        if (t < HB) aL = [lerp(ax - 14, 53, ek), DT - 7]; if (t >= HB && t < J0) aL = way(t, [[HB, [53, DT - 7]], [HB + 0.25, [ax - 14, DT - 2]], [99, [ax - 14, DT - 2]]]);
        const corner = pp ? [pp[0] - 13, pp[1] - 26 + (t > PN - 0.1 ? 0 : 0)] : null;
        if (t > GR && t < MV) aR = way(t, [[GR, [ax + 14, DT - 2]], [G1, [SPOT - 13, DT - 14]], [99, [SPOT - 13, DT - 14]]]); else if (t >= MV && t < BK) aR = way(t, [[MV, [SPOT - 13, DT - 14]], [M1, [BD[0] - 13, BD[1] + 11]], [99, [BD[0] - 13, BD[1] + 11]]]); else if (t >= BK) aR = way(t, [[BK, [BD[0] - 13, BD[1] + 11]], [BK + 0.3, [ax + 14, DT - 2]], [TU, [ax + 14, DT - 2]], [TU + 0.4, [ax + 21, 65]], [99, [ax + 21, 65]]]);
        /* the cap: far too big; the agent's other hand takes it from behind and lays it down */
        const cy0 = DT - 29, capAt = t < CP ? null : t < CQ ? [SPOT + 1, lerp(-6, cy0, Math.pow(cl((t - CP) / (CQ - CP)), 1.6))] : t < CO ? [SPOT + 1, cy0] : [way(t, [[CO, [SPOT + 1, cy0]], [CO + 0.3, [SPOT + 4, cy0 - 12]], [C1, [131, DT - 3]], [99, [131, DT - 3]]])][0];
        const shake = t > 5.1 && t < 5.9 ? Math.round(Math.sin((t - 5.1) * 15) * 3) : 0, capHand = t > CO && t < CO + 0.38;
        const lookD = t < J0 ? (t < HB ? -4 : 3) : t < 4.6 ? 4 : t < 5.1 ? 4 : t < 5.9 ? shake : t < TU ? (t > MV && t < BK ? 3 : 4) : -4;
        if (step > 0.02) { rbox(ax - 13, af, 27, DT - af + 3, "#EBCFA3"); R(ax - 12, af + 1, 25, 1, "#F8E6C8"); R(ax - 4, af + 5, 9, 2, "#A37853"); } robo(K, ax, af, SK, { d: lookD, up: t > MV && t < BK ? 2 : 0, aL: step > 0.02 ? undefined : aL, aR: capHand ? [capAt[0] - 14, capAt[1] - 4] : aR, happy: t > ND + 0.3 && t < ND + 1.4 ? 1 : 0 });
        /* the desk */
        box(-2, DT, 151, 5, "#EBCFA3"); R(0, DT + 1, 148, 1, "#F8E6C8"); box(2, DT + 4, 142, 37, "#DDB98D"); R(3, DT + 5, 140, 2, "#C9A06F"); [50, 97].forEach((x) => R(x, DT + 7, 1, 33, "#C9A06F")); ell(K, 74, 134, 72, 2, SHD); box(2, DT + 4, 142, 37, "#DDB98D"); R(3, DT + 5, 140, 2, "#C9A06F"); [50, 97].forEach((x) => R(x, DT + 7, 1, 33, "#CFAA7C"));
        /* the envelope */
        const eg = t < HB ? env0 : null, envAt = t < HB ? [lerp(38, 56, ek), DT - 7] : t < OP ? [lerp(56, 98, mov(t, HB, OP)), DT - 7] : [98 - mov(t, J1, J1 + 0.4) * 9, DT - 1 - 6 * (1 - mov(t, J1, J1 + 0.3))];
        const env = (c) => { const x = Math.round(c[0]), y = Math.round(c[1]); if (t < J1) { if (eo > 0.5) poly(K, [[x - 11, y - 7], [x + 11, y - 7], [x, y - 15]], "#DCE5FF"); rbox(x - 11, y - 7, 23, 15, "#A9BDFB"); if (eo <= 0.5) { seg1(K, [x - 10, y - 6], [x, y + 1], OUTL); seg1(K, [x, y + 1], [x + 10, y - 6], OUTL); } else { seg1(K, [x - 10, y + 6], [x, y], "#6C8EF5"); seg1(K, [x, y], [x + 10, y + 6], "#6C8EF5"); } } else { rbox(x - 12, y - 3, 24, 5, "#A9BDFB"); R(x - 11, y - 2, 22, 1, "#DCE5FF"); } };
        if (t < J1 || !pp) env(envAt);
        /* the sheet that thinks it is a general */
        if (pp) { const point = t > PT && t < G1, pk = mov(t, PT, PT + 0.25), flat = t > MV, y0 = paperMan(K, pp[0], pp[1], { legs: flat ? 0 : 1, face: flat ? 0 : 1, stern: t < CO ? 1 : 0, pt: point ? [SPOT + 12 + 12 * pk, DT - 13 - 2 * pk + (t > BU && t < BU + 1 && Math.floor(t * 6) % 2 ? -1 : 0)] : null });
          if (pinned) { const x = BD[0], y = y0 + 2; pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, "#FFCA54"); } }
        if (capAt) cap(K, capAt[0], capAt[1]);
        if (capHand) { const q = [capAt[0] - 14, capAt[1] - 4].map(Math.round); pxDisc(K, q[0], q[1], 3, OUTL); pxDisc(K, q[0], q[1], 2, SK.l); } else if (t > GR + 0.3 && t < BK) { const q = aR.map(Math.round); pxDisc(K, q[0], q[1], 3, OUTL); pxDisc(K, q[0], q[1], 2, SK.l); }
        /* its speech bubble: grey bars and one big arrow */
        { const k = pop(t, BU) * (1 - mov(t, CO - 0.1, CO + 0.15)); if (k > 0.3) { const w = Math.round(17 * k), h = Math.round(10 * k), c = [148, 57]; rbox(c[0] - w, c[1] - h, w * 2, h * 2, "#FFFFFF"); if (k > 0.8) { poly(K, [[c[0] - 14, c[1] + h - 1], [c[0] - 6, c[1] + h - 1], [c[0] - 20, c[1] + h + 6]], "#FFFFFF"); R(c[0] - 13, c[1] + h - 2, 7, 2, "#FFFFFF"); [[-6, 13], [-2, 9]].forEach(([d, ww]) => R(c[0] - 13, c[1] + d, ww, 2, GB)); poly(K, [[c[0] - 10, c[1] + 3], [c[0] + 4, c[1] + 3], [c[0] + 4, c[1] - 1], [c[0] + 13, c[1] + 4.5], [c[0] + 4, c[1] + 9], [c[0] + 4, c[1] + 6], [c[0] - 10, c[1] + 6]], BLU, BLU); } } }
        /* the person's arms: the envelope first, a pencil at the end */
        const pk2 = mov(t, PC, P1), hr = t < HB + 0.4 ? way(t, [[0, [PX + 30, DT - 2]], [HA, [PX + 30, DT - 6]], [HB, [48, DT - 6]], [HB + 0.4, [PX + 33, DT - 2]]]) : [PX + 33, DT - 2 - Math.round(pk2 * 8)]; armW(K, N, [PX + 5, PY + 45], [PX + 3, DT - 1]); if (t > P1 - 0.2) { seg1(K, [hr[0] - 3, hr[1] + 6], [hr[0] + 5, hr[1] - 13], OUTL, 4); seg1(K, [hr[0] - 2, hr[1] + 5], [hr[0] + 5, hr[1] - 12], "#FFCA54", 2); } armW(K, N, [PX + 31, PY + 45], hr);
      }, (g) => {
        const A = mpl(g, L.line, { size: 17, fill: "#FFFFFF" }).g, B = mpl(g, L.info, { size: 17, fill: MNL }).g, C = mpl(g, L.you, { size: 18, fill: PYL }).g;
        return (t) => { if (t < MV) popPut(A, t, BU + 0.5, SPOT * 4, 424); else if (t < M1) { const k = 1 - mov(t, MV, MV + 0.2); see(A, k > 0.05 ? 1 : 0); put(A, SPOT * 4, 424, k || 0.01, k || 0.01); } else popPut(A, t, M1 + 0.05, 328, 62); /* beside the pinned sheet */ popPut(B, t, B1 - 0.05, 452, 216); popPut(C, t, ND + 0.1, 104, 122); };
      });
    },
  };
  /* a beard: a soft tail from the chin down. b bends all of it, c curls its end */
  const beard = (K, x, y, b, c) => { const n = 60, L = 50, p = []; let a = Math.PI / 2, q = [x, y]; for (let i = 0; i <= n; i++) { const s = i / n; p.push([q[0], q[1], (s < 0.75 ? 16 - s * 7 : 10.75 - (s - 0.75) * 27) * (1 - 0.62 * c * cl((s - 0.25) / 0.35)) + c * s * 1.2]); a += (b * 1.5 * (s < 0.35 ? 0.5 : 1) + c * (s < 0.4 ? -1.6 : 30 * (s - 0.4))) / n; const l1 = L + 34 * c; q = [q[0] + (Math.cos(a) * l1) / n, q[1] + (Math.sin(a) * l1) / n]; }
    const D = "#7A5638", M = "#A37853", LT = "#C29468"; p.forEach((v) => pxDisc(K, Math.round(v[0]), Math.round(v[1]), Math.max(1, Math.round(v[2])) + 1, OUTL)); p.forEach((v) => pxDisc(K, Math.round(v[0]), Math.round(v[1]), Math.max(1, Math.round(v[2])), M));
    [[-0.62, LT], [-0.2, D], [0.22, LT], [0.6, D]].forEach(([k, col]) => { for (let i = 3; i < n - 6; i++) { const v = p[i], u = p[i + 1], dx = u[0] - v[0], dy = u[1] - v[1], l = Math.hypot(dx, dy) || 1, w = v[2] * k + Math.sin(i * 0.35 + k * 9) * 0.9; K.R(Math.round(v[0] - (dy / l) * w), Math.round(v[1] + (dx / l) * w), 1, 2, col); } });
    return p; };
  /* a hand that shows a tiny gap between finger and thumb */
  const PINCH = ["........ooooooooo.........", ".....oooshhhhhhhsoooo.....", "..ooohhhhsssssssssssoo....", ".ohhsssssssssssssssssso...", ".ossssoooooooosssssssso...", ".ossso.......ossssssssso..", ".oossso......ossssssssso..", "..ooooo......ossssssssso..", ".............ossssssssso..", ".............ossssssssso..", "..ooooo......ossssssssso..", ".ossssoo....osssssssssso..", ".osssssooooossssssssssso..", ".oossssssssssssssssssso...", "...ooossssssssssssssoo....", "......oooooooooooooo......"];
  SC.barber = {
    dur: 14.8, still: 14.1,
    build(svg, api) {
      const L = { easy: "easy to undo: carry on", hard: "hard to undo: ask first" };
      const N = "kevin", PX = 72, PY = 34, X = 146, F = 104, CX = PX + 18, BY = PY + 46, A1 = 1, A2 = 2, A3 = 3.1, A4 = 5.1, A5 = 5.9, SC0 = 6.4, SC1 = 7, SO = 7.1, ST = 7.6, HF = 7.8, SW0 = 9.2, MI = 9.7, M1 = 10.1, TH = 10.4, FI = 11.3, F1 = 11.8, ND = 12.4;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 126, "#FFF6DE", "#FFFDF6", "#F6E8C6"); pane(K, 6, 8, 44, 44); R(2, 52, 52, 3, "#DDB98D");
        /* a shelf with bottles and a towel */
        box(4, 76, 46, 4, "#DDB98D"); [[8, "#7FD8AE", 12], [17, "#B69CFF", 9], [26, "#8FC3F7", 13]].forEach(([x, c, h]) => { rbox(x, 76 - h, 7, h, c); R(x + 2, 73 - h, 3, 4, OUTL); R(x + 1, 77 - h, 1, h - 3, "#FFFFFF"); }); rbox(37, 69, 11, 7, "#FFFFFF"); R(38, 72, 9, 1, "#A9BDFB");
        /* the chair */
        ell(K, CX, 144, 30, 3, SHD); rbox(CX - 4, 128, 9, 14, "#B8C0CE"); R(CX - 2, 129, 2, 12, "#FFFFFF"); rbox(CX - 18, 140, 37, 5, "#8E949E"); rbox(CX - 27, 58, 54, 66, "#8FA8F8"); R(CX - 25, 60, 50, 2, "#C9D7FF"); rbox(CX - 32, 118, 64, 12, BLU); R(CX - 30, 119, 60, 1, "#A9BDFB"); [[-37], [30]].forEach(([d]) => { rbox(CX + d, 100, 8, 21, "#DCE5FF"); rbox(CX + d - 1, 97, 10, 6, BLU); });
        /* the customer under a white cape */
        const nm = nodK(t, F1 + 0.2), think = t > TH && t < FI; fig(clip(K, 0, 0, SW, PY + 44), N, PX, PY, t < A5 ? 1 : t < SW0 ? 1 : t < TH ? 1 : think ? -1 : 1, think ? 1 : 0); smile(K, N, PX, PY);
        poly(K, [[CX - 13, PY + 40], [CX + 13, PY + 40], [CX + 25, PY + 54], [CX + 30, 122], [CX - 30, 122], [CX - 25, PY + 54]], "#FFFFFF"); [-20, -10, 10, 20].forEach((d) => seg1(K, [CX + d * 0.7, PY + 54], [CX + d * 1.2, 120], "#D5E2F5", 2));
        /* the beard */
        const e = (a, b, c) => mov(t, a, a + b) * (1 - (c ? mov(t, c, c + b) : 0)); let b = 0, c = 0; b = -e(A1 + 0.1, 0.5, A2) + e(A2 + 0.05, 0.5, A3); b = -b; c = e(A3 + 0.2, 0.8, A4); if (t > A4 && t < A5) b = Math.sin((t - A4) * 9) * 0.12; b += Math.sin(t * 1.7) * 0.03;
        const sc = t > SC0 && t < SW0 + 0.4, sk = mov(t, SC0, SC1) * (1 - mov(t, SW0, SW0 + 0.4)), op = mov(t, SO, ST) * (1 - mov(t, SW0 - 0.3, SW0)), pv = [lerp(118, 122, sk), lerp(168, 112, sk)], ang = 0.06 + 0.28 * op;
        const blade = (s) => { const d = [-Math.cos(ang), s * Math.sin(ang)], nn = [-d[1] * s, d[0] * s], tp = [pv[0] + d[0] * 52, pv[1] + d[1] * 52], q = (k, o) => [pv[0] + d[0] * k + nn[0] * o, pv[1] + d[1] * k + nn[1] * o]; poly(K, [q(-6, -2), q(8, -3), q(40, -2.5), tp, q(10, 2), q(-6, 2)], s < 0 ? MNT : "#A5E8C8"); seg1(K, q(8, -1), q(40, -1), "#E9FBF3"); }, grip = (s) => { const d = [Math.cos(ang), s * Math.sin(ang + 0.25)], h = [pv[0] + d[0] * 16, pv[1] + d[1] * 16]; seg1(K, pv, h, OUTL, 5); seg1(K, pv, h, MND, 3); for (let q = 0; q < 2; q++) for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; R(Math.round(h[0] + 5 + Math.cos(a) * 6) - (q ? 1 : 2), Math.round(h[1] + s * 2 + Math.sin(a) * 5) - (q ? 1 : 2), q ? 2 : 4, q ? 2 : 4, q ? MND : OUTL); } return h; };
        if (sc) blade(1);
        beard(K, CX, BY, b, c);
        /* cheeks and chin, so that the beard grows out of the face; the smile stays free */
        poly(K, [[PX + 4, PY + 21], [PX + 8, PY + 21], [PX + 11, PY + 32], [PX + 25, PY + 32], [PX + 28, PY + 21], [PX + 32, PY + 21], [PX + 34, PY + 46], [PX + 2, PY + 46]], "#A37853", null); [[[4, 21], [2, 46]], [[33, 21], [35, 46]]].forEach(([a, b]) => seg1(K, [PX + a[0], PY + a[1]], [PX + b[0], PY + b[1]], OUTL)); R(PX + 3, PY + 44, 31, 4, "#A37853"); seg1(K, [PX + 9, PY + 22], [PX + 11, PY + 31], "#C29468"); seg1(K, [PX + 27, PY + 22], [PX + 25, PY + 31], "#7A5638"); [[8, 36, 9], [13, 38, 12], [18, 35, 10], [23, 38, 12], [28, 36, 9]].forEach(([x, y, h], i) => R(PX + x, PY + y, 1, h, i % 2 ? "#C29468" : "#7A5638"));
        if (sc) blade(-1);
        /* the agent on its stool */
        const lean = Math.round(-1 * mov(t, MI - 0.3, MI + 0.1)), x = X - lean, nd = nodK(t, ND); ell(K, X, 143, 13, 2, SHD); stool(K, X, F, 143, 13);
        /* the comb and the hand that leads it */
        const cb = t < A1 - 0.2 ? [130, 94] : way(t, [[A1 - 0.2, [130, 94]], [A1, [110, 88]], [A1 + 0.6, [88, 106]], [A2 - 0.05, [80, 108]], [A2 + 0.05, [82, 100]], [A2 + 0.55, [116, 104]], [A3, [118, 100]], [A3 + 0.2, [112, 92]], [A3 + 0.5, [104, 114]], [A3 + 0.8, [100, 122]], [A3 + 1.1, [130, 104]], [A4 - 0.3, [130, 104]], [A4, [116, 100]], [A4 + 0.2, [106, 88]], [A4 + 0.4, [106, 114]], [A4 + 0.5, [104, 88]], [A5, [104, 114]], [A5 + 0.4, [140, 98]], [99, [140, 98]]]), comb = t < A5 + 0.35;
        let hr = null, hl = cb; if (!comb) hl = undefined; if (sc) { hl = [pv[0] + 21, pv[1] - 7]; }
        const mi = mov(t, MI, M1), mc = [lerp(130, 120, mi), lerp(100, 66, mi)]; if (t > MI) hl = [mc[0] + 1, mc[1] + 16];
        const held = t >= SW0 + 0.4, lift = Math.round(30 * (1 - mov(t, SW0 + 0.4, SW0 + 0.75)));
        robo(K, x, F + nd, SK, { d: t < MI ? -4 : -4, up: t < A5 ? -1 : t > SO && t < SW0 ? -1 : 0, happy: t > ND + 0.1 ? 1 : 0, aL: hl ? [Math.min(hl[0], x + 2), hl[1]] : undefined, aR: held ? [x + 15, F - 9 + lift] : undefined });
        if (sc) { grip(-1); grip(1); pxDisc(K, Math.round(pv[0]), Math.round(pv[1]), 3, OUTL); pxDisc(K, Math.round(pv[0]), Math.round(pv[1]), 2, "#FFCA54"); const q = [Math.round(pv[0] + 21), Math.round(pv[1] - 7)]; const sh = [x - 9, F - 15]; if (q[0] < x - 2) { seg1(K, sh, q, OUTL, 5); seg1(K, sh, q, SK.c, 3); } pxDisc(K, q[0], q[1], 3, OUTL); pxDisc(K, q[0], q[1], 2, SK.l); }
        if (held) { /* the scissors, closed, point down in the other hand */ const q = [x + 15, F - 9 + lift]; rbox(q[0] - 2, q[1] + 1, 6, 15, MNT); rbox(q[0] - 1, q[1] + 14, 4, 7, MNT); R(q[0] - 1, q[1] + 13, 4, 3, MNT); R(q[0], q[1] + 3, 1, 15, "#E9FBF3"); [-4, 5].forEach((d) => { pxDisc(K, q[0] + d, q[1] - 5, 4, OUTL); pxDisc(K, q[0] + d, q[1] - 5, 3, MND); pxDisc(K, q[0] + d, q[1] - 5, 1, "#FFFDF6"); }); pxDisc(K, q[0], q[1], 3, OUTL); pxDisc(K, q[0], q[1], 2, SK.l); }
        if (comb && t > 0.2) { const c1 = cb.map(Math.round); rbox(c1[0] - 14, c1[1] - 3, 17, 4, "#B69CFF"); for (let i = 0; i < 6; i++) R(c1[0] - 13 + i * 3, c1[1] + 1, 1, 5, OUTL); const sh = [x - 9, F - 15]; pxDisc(K, c1[0] + 2, c1[1], 3, OUTL); pxDisc(K, c1[0] + 2, c1[1], 2, SK.l); }
        /* one single hair falls */
        if (t > HF && t < HF + 1.6) { const k = (t - HF) / 1.6, hx = 96 + Math.sin(k * 9) * 5, hy = lerp(120, 141, k); for (let i = 0; i < 9; i++) { R(Math.round(hx + Math.sin(i * 0.5 + k * 5) * 2) - 1, Math.round(hy + i) - 1, 3, 3, "#FFFFFF"); } for (let i = 0; i < 9; i++) R(Math.round(hx + Math.sin(i * 0.5 + k * 5) * 2), Math.round(hy + i), 1, 1, "#7A5638"); }
        /* the mirror */
        if (t > MI) { const [a, d] = mc.map(Math.round); box(a - 1, d + 8, 4, 12, "#FFCA54"); pxDisc(K, a, d, 10, OUTL); pxDisc(K, a, d, 9, "#FFCA54"); pxDisc(K, a, d, 7, "#D6EEFB"); seg1(K, [a - 4, d + 2], [a + 2, d - 4], "#FFFFFF", 2); const q = [a + 1, d + 16]; pxDisc(K, q[0], q[1], 3, OUTL); pxDisc(K, q[0], q[1], 2, SK.l); }
        /* a thought, then a tiny gap between two fingers */
        if (think) [[60, 52, 2], [54, 45, 3]].forEach(([a, d, r], i) => { if (t > TH + 0.2 + i * 0.2) { pxDisc(K, a, d, r + 1, OUTL); pxDisc(K, a, d, r, "#FFFFFF"); } });
        if (t > FI) { const k = mov(t, FI, F1), h = [lerp(CX - 26, 47, k), lerp(118, 107, k)].map(Math.round), pal = { o: OUTL, s: tint(N, 8, 10), h: "#FFEBDC" }; seg1(K, [CX - 24, 116], [h[0] + 6, h[1] - 4], OUTL, 11); seg1(K, [CX - 24, 116], [h[0] + 6, h[1] - 4], "#FFFFFF", 9); spr(K, PINCH, pal, h[0] - 5, h[1] + 4); }
      }, (g) => {
        const A = mpl(g, L.easy, { size: 17.5, fill: MNL }).g, B = mpl(g, L.hard, { size: 17.5, fill: PYL }).g;
        return (t) => { popPut(A, t, A1 + 0.7, 640, 64); popPut(B, t, ST + 0.1, 640, 110); };
      });
    },
  };
  /* a painter that leans the picture over its foot line: k pixels sideways for each pixel up */
  const leanP = (K, foot, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round(k * (foot - (y + j))), y + j, w, 1, this.fillStyle); } });
  const castor = (K, x, y, ph) => { x = Math.round(x); K.R(x - 1, y - 6, 3, 3, OUTL); pxDisc(K, x, y - 2, 3, OUTL); pxDisc(K, x, y - 2, 1, "#DCE5FF"); const a = ph; K.P(x + Math.round(Math.cos(a) * 1.4), y - 2 + Math.round(Math.sin(a) * 1.4), "#FFFFFF"); };
  SC.wheels = {
    dur: 15, still: 14.4,
    build(svg, api) {
      const L = { tone: "tone", blunt: "blunt feedback", focus: "focus", hard: "hard constraints" };
      const N = "jim", F = 142, PC = 98, A0 = 0.5, A1 = 2.5, D0 = 3, D1 = 4.4, P0 = 4.1, P1 = 5.5, H0 = 6.2, H1 = 6.6, BK = 8.4, B1 = 8.9, GV = 10.7, CO = 11.6, C1 = 12.3;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 118, "#E3F3FE", "#FBFDFF", "#D3E8F8"); [[14, 40], [148, 40]].forEach(([x, w]) => { pane(K, x, 10, w, 36); R(x - 3, 46, w + 6, 3, "#DDB98D"); });
        { const x = Math.round(lerp(55, 184, mov(t, A0, A1))); poly(K, [[x - 13, 88], [x + 13, 88], [x + 20, 134], [x - 20, 134]], "rgba(255,232,150,0.45)", null); }
        /* the one pillar, bolted to the floor */
        rbox(PC - 25, -2, 51, 11, "#5FC296"); box(PC - 22, 8, 45, 118, MNT); R(PC - 20, 9, 5, 116, "#BFF0D8"); R(PC + 15, 9, 6, 116, "#5FC296"); [-10, 0, 10].forEach((d) => R(PC + d, 9, 1, 116, "#6CCB9F")); rbox(PC - 27, 123, 55, 9, "#5FC296"); R(PC - 25, 124, 51, 1, "#BFF0D8"); [-22, -8, 7, 21].forEach((d) => { pxDisc(K, PC + d, 128, 2, OUTL); P(PC + d, 128, "#FFFFFF"); P(PC + d - 1, 128, "#DCE5FF"); });
        /* a hook on the pillar */
        rbox(PC + 9, 70, 6, 4, "#FFCA54");
        /* where everything is */
        const lk = mov(t, A0, A1), lx = lerp(55, 184, lk), dk = mov(t, D0, D1), dx = lerp(108, 28, dk), pk = mov(t, P0, P1), fx = lerp(220, 65, pk);
        /* the desk */
        { const x = Math.round(dx), f = 138; ell(K, x, f, 26, 2, SHD); [-20, 20].forEach((d) => castor(K, x + d, f, -dk * 40)); [-22, 18].forEach((d) => box(x + d, 104, 5, 29, "#C29468")); box(x - 25, 100, 51, 5, "#EBCFA3"); R(x - 24, 101, 49, 1, "#F8E6C8"); box(x - 21, 104, 43, 16, "#DDB98D"); rbox(x - 9, 89, 21, 9, "#A7AEBB"); poly(K, [[x - 8, 86], [x + 10, 86], [x + 12, 98], [x - 10, 98]], "#A7AEBB"); pxDisc(K, x + 1, 92, 2, "#EAF4FF"); }
        /* the plant on a trolley */
        if (t > P0 - 0.2) { const x = Math.round(fx), f = 141; ell(K, x, f, 13, 2, SHD); [-8, 8].forEach((d) => castor(K, x + d, f, -pk * 40)); box(x - 12, 131, 25, 5, "#A9BDFB"); [[0, -34, 7], [-7, -25, 5], [7, -26, 5], [0, -21, 5]].forEach(([a, b, r]) => pxDisc(K, x + a, 131 + b - 1, r + 1, OUTL)); [[0, -34, 7], [-7, -25, 5], [7, -26, 5], [0, -21, 5]].forEach(([a, b, r]) => pxDisc(K, x + a, 131 + b - 1, r, "#8FDDB8")); pxDisc(K, x - 2, 94, 2, "#D3F6E5"); poly(K, [[x - 9, 115], [x + 9, 115], [x + 7, 131], [x - 7, 131]], "#FFFFFF"); box(x - 10, 113, 21, 4, "#DCE5FF"); }
        /* the lamp */
        const lamp = () => { const x = Math.round(lx), f = 143; ell(K, x, f, 11, 2, SHD); [-7, 7].forEach((d) => castor(K, x + d, f, lk * 46)); box(x - 1, 86, 4, 48, "#8E949E"); R(x, 87, 1, 46, "#FFFFFF"); rbox(x - 9, 133, 19, 5, "#B69CFF"); poly(K, [[x - 9, 68], [x + 9, 68], [x + 14, 88], [x - 14, 88]], "#FFE08C"); R(x - 8, 69, 16, 2, "#FFF3CC"); };
        /* the person */
        const push = t > H0 && t < BK, back = t >= BK && t < GV, strain = push && t > H1 || back && t > B1, sl = strain ? ((t - (push ? H1 : B1)) * 1.15) % 1 : 0, slide = strain ? Math.round(6 * io(cl(sl * 1.5)) * (1 - cl((sl - 0.8) * 5))) : 0;
        const wk = (t > A0 && t < A1) || (t > GV + 0.4 && t < CO), px0 = way(t, [[0, [0, 0]], [A0, [2, 0]], [A1, [136, 0]], [H0 - 0.3, [136, 0]], [H0, [134, 0]], [BK, [134, 0]], [B1, [124, 0]], [GV, [124, 0]], [CO, [130, 0]], [99, [130, 0]]])[0], px = Math.round(t < A1 ? lx - 48 : px0) + slide, y = F - 64 + (wk && Math.floor(t * 8) % 2 ? -1 : 0);
        const ln = push ? -0.16 * mov(t, H0, H1) - slide * 0.012 : back ? -0.2 * mov(t, BK, B1) - slide * 0.012 : 0, Q = ln ? leanP(K, F, ln) : K, sX = (yy) => Math.round(ln * (F - yy));
        ell(K, px + 18, F + 1, 16, 2, SHD);
        /* the far arm comes from behind the back */
        const wall = PC + 23, coatOn = t < CO - 0.5, arms = { l: [px + 1, y + 55], r: [px + 35, y + 55] };
        const nudD = t > D0 - 0.4 && t < D0 + 0.5, nudP = t > P0 + 0.35 && t < P0 + 1.3;
        if (push) { const a = [px + 16 + sX(y + 46), y + 46], b = [wall + 3, y + 30]; seg1(K, a, b, OUTL, 7); seg1(K, a, b, "#B69CFF", 5); hand(K, N, b); }
        fig(Q, N, px, y, t < A1 ? 1 : t < BK ? -1 : t < GV ? 1 : t < C1 ? -1 : 1, 0);
        const coat = (KK, x, yy, on) => { KK.R(x + 3, yy + 41, 9, 20, OUTL); KK.R(x + 24, yy + 41, 9, 20, OUTL); KK.R(x + 4, yy + 42, 7, 18, "#B69CFF"); KK.R(x + 25, yy + 42, 7, 18, "#B69CFF"); KK.R(x + 5, yy + 43, 2, 16, "#D5C6FF"); KK.R(x + 5, yy + 53, 4, 1, OUTL); KK.R(x + 27, yy + 53, 4, 1, OUTL); };
        if (coatOn) coat(Q, px, y);
        const laugh = t > GV + 0.2; if (laugh || t < H0) { smile(Q, N, px, y); } if (laugh && t < CO + 0.2 || t > C1 + 0.1) { R(px + 13, y + 27, 10, 4, "#9E5650"); R(px + 14, y + 27, 8, 1, "#FFFFFF"); } if (strain) { const o = px + sX(y + 18), sn = tint(N, 8, 10); [10, 20].forEach((c) => { Q.R(px + c, y + 17, 5, 4, sn); Q.R(px + c, y + 19, 5, 1, OUTL); }); Q.R(px + 11, y + 25, 14, 7, sn); Q.R(px + 13, y + 28, 9, 2, "#9E5650"); if (Math.floor(t * 5) % 2) [[-4, 6], [38, 10]].forEach(([a, b]) => R(o + a, y + b, 2, 3, "#8FC3F7")); }
        const slv = (a, b) => { const c = coatOn ? "#B69CFF" : tint(N, 6, 21); seg1(K, a, b, OUTL, 7); seg1(K, a, b, c, 5); hand(K, N, b); };
        const sl1 = [px + 5 + sX(y + 45), y + 45], sr1 = [px + 31 + sX(y + 45), y + 45];
        /* the coat on its way to the hook, and hanging there */
        const hang = (x, yy) => { x = Math.round(x); yy = Math.round(yy); poly(K, [[x - 3, yy], [x + 3, yy], [x + 10, yy + 6], [x + 12, yy + 26], [x + 7, yy + 27], [x + 7, yy + 33], [x - 7, yy + 33], [x - 7, yy + 27], [x - 12, yy + 26], [x - 10, yy + 6]], "#B69CFF"); seg1(K, [x, yy + 4], [x, yy + 32], OUTL); R(x - 5, yy + 6, 2, 24, "#D5C6FF"); [[-8, 9], [7, 9]].forEach(([d, h]) => R(x + d, yy + h, 1, 17, OUTL)); [12, 20].forEach((d) => R(x + 2, yy + d, 2, 2, "#FFCA54")); };
        const ck = mov(t, CO, C1), cc = [lerp(px + 4, PC + 11, ck), lerp(y + 30, 73, ck) - Math.sin(ck * Math.PI) * 6]; if (!coatOn) { hang(cc[0], cc[1]); if (t > C1) rbox(PC + 9, 70, 6, 5, "#FFCA54"); }
        if (t < A1 + 0.1) lamp();
        if (push) slv(sl1, [wall + 3, y + 43]); else if (back) { slv(sl1, [sl1[0] - 1, y + 56]); }
        else if (nudD) { const k = mov(t, D0 - 0.4, D0 - 0.1) * (1 - mov(t, D0 + 0.2, D0 + 0.5)); slv(sl1, [lerp(px + 1, px - 6, k), lerp(y + 55, y + 30, k)]); } else if (nudP) { const k = mov(t, P0 + 0.35, P0 + 0.65) * (1 - mov(t, P0 + 1, P0 + 1.3)); slv(sl1, [lerp(px + 1, px - 6, k), lerp(y + 55, y + 30, k)]); }
        else if (t > CO - 0.5 && t < C1 + 0.3) { const z = mov(t, C1, C1 + 0.3); slv(sl1, [lerp(cc[0] + 5, px + 1, z), lerp(cc[1] + 4, y + 55, z)]); } else slv(sl1, arms.l);
        if (t < A1 + 0.3 && t > 0.1) { const z = mov(t, A1, A1 + 0.3), h = [lerp(lx - 9, px + 35, z), lerp(y + 36, y + 55, z)]; slv(sr1, h); if (z < 0.4) { rbox(Math.round(h[0]) + 3, Math.round(h[1]) - 2, 6, 4, tint(N, 8, 10)); } } else if (!push) slv(sr1, back ? [sr1[0] + 11, y + 49] : arms.r);
        if (t >= A1 + 0.1) lamp();
        /* skid marks */
        if (strain && slide > 1) [[0, 3], [14, 4], [28, 3]].forEach(([a, w]) => R(px + a - 5, F - 1, w, 1, "#B9A27C"));
      }, (g) => {
        const A = mpl(g, L.tone, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, L.blunt, { size: 17, fill: "#FFFFFF" }).g, C = mpl(g, L.focus, { size: 17, fill: "#FFFFFF" }).g, D = mpl(g, L.hard, { size: 18, fill: "#FFFFFF" }).g;
        return (t) => { popPut(A, t, A1 + 0.1, 184 * 4 + 1, 314); popPut(B, t, D1 + 0.05, 28 * 4 + 2, 448); popPut(C, t, P1 + 0.05, 65 * 4 + 2, 494); popPut(D, t, H1 + 0.5, PC * 4 + 2, 226); };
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
