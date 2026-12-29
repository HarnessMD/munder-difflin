/* Bright coded scenes for "Can they really run AI agents? 5 tests". Vanilla JS, no library.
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
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  /* a practice cone, yellow and white */
  const cone = (K, x, foot, h = 19) => { const { R } = K, w = (j) => 1 + Math.round((j / h) * (h * 0.27)); R(x - 9, foot + 1, 19, 1, SHD); for (let j = 0; j <= h; j++) { const y = foot - 3 - h + j, q = w(j), z = j / h, c = z < 0.2 ? "#FFFFFF" : z < 0.45 ? "#FFE787" : z < 0.7 ? "#FFFFFF" : "#FFE787"; R(x - q - 1, y, q * 2 + 3, 1, OUTL); if (j) R(x - q, y, q * 2 + 1, 1, c); } K.rbox(x - 9, foot - 4, 19, 5, "#FFE787"); R(x - 8, foot - 3, 17, 1, "#FFF6C8"); };
  /* a round spoked wheel */
  const tyre = (K, x, y, r, a, c = "#4B4F5E") => { pxDisc(K, x, y, r + 1, OUTL); pxDisc(K, x, y, r, c); pxDisc(K, x, y, r - 3, OUTL); pxDisc(K, x, y, r - 4, "#E9EEF2"); for (let i = 0; i < 3; i++) { const b = a + (i * Math.PI) / 3; seg1(K, [x - Math.cos(b) * (r - 4), y - Math.sin(b) * (r - 4)], [x + Math.cos(b) * (r - 4), y + Math.sin(b) * (r - 4)], "#8E949E"); } pxDisc(K, x, y, 2, OUTL); K.P(x, y, PYL); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Can they really run AI agents? 5 tests", (K, t) => {
        const { R, P, box, rbox } = K;
        hall(K, AW, AH, 98, "#EAF6F0", "#FBFEFC", "#D9EDE2"); pane(K, 14, 12, 52, 36); pane(K, 190, 12, 52, 36); pane(K, 254, 12, 52, 36);
        /* the practice track */
        R(0, 108, AW, 45, OUTL); R(0, 109, AW, 43, "#D3DCF0"); R(0, 111, AW, 2, "#FFFFFF"); R(0, 148, AW, 2, "#FFFFFF"); for (let x = 6; x < AW; x += 26) R(x, 130, 14, 2, "#FFFFFF");
        /* five cones, far ones first */
        [[272, 128], [303, 128]].forEach(([x, y]) => cone(K, x, y)); 
        /* the desk that drives */
        const bob = Math.round(Math.sin(t * 6) * 0.6), st = Math.sin(t * 2.2) * 0.35;
        R(84, 147, 116, 3, SHD); tyre(K, 118, 132, 9, t * 1.2, "#3A3843"); tyre(K, 190, 132, 9, t * 1.2, "#3A3843");
        const px = 96, py = 36 + bob; giant(K, "pam", px, py, 28); look(K, px, py, 1, 2);
        const DY = 90 + bob; box(84, DY, 116, 7, "#DDB98D"); R(85, DY + 1, 114, 1, "#F2DDBD"); box(89, DY + 6, 106, 28, "#A37853"); R(90, DY + 7, 104, 1, "#C29468"); [[94, 9], [94, 20]].forEach(([x, y]) => { box(x, DY + y, 34, 10, "#C29468"); R(x + 12, DY + y + 4, 10, 2, "#5E4430"); }); box(134, DY + 9, 56, 21, "#C29468"); R(136, DY + 11, 52, 1, "#DDB98D");
        /* the lamp is its headlight */
        { const lx = 186; for (let i = 0; i < 20; i++) R(lx + 9 + i, DY - 21 - Math.round(i * 0.35), 1, 8 + Math.round(i * 0.9), "rgba(255,232,140,0.35)"); box(lx - 5, DY - 3, 11, 4, "#6C8EF5"); seg1(K, [lx, DY - 4], [lx - 3, DY - 14], OUTL, 3); seg1(K, [lx, DY - 4], [lx - 3, DY - 14], "#8FA9F8", 1); poly(K, [[lx - 5, DY - 18], [lx + 3, DY - 23], [lx + 9, DY - 23], [lx + 9, DY - 12], [lx + 3, DY - 12]], "#6C8EF5"); R(lx + 8, DY - 21, 2, 8, "#FFF1B8"); }
        /* the steering wheel, both hands on it */
        const sx = 151, sy = DY - 17; seg1(K, [sx + 2, sy + 3], [sx + 13, DY], OUTL, 5); seg1(K, [sx + 2, sy + 3], [sx + 13, DY], "#8E949E", 3); box(sx + 7, DY - 3, 13, 4, "#8E949E");
        const A = [px + 29, py + 45], H1 = [sx - 7, sy - 8 + st * 8], H2 = [sx - 5, sy + 11 + st * 5];
        seg1(K, [px + 20, py + 49], H2, OUTL, 7); seg1(K, [px + 20, py + 49], H2, tint("pam", 6, 21), 5);
        for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2; K.rbox(Math.round(sx + Math.cos(a) * 9) - 2, Math.round(sy + Math.sin(a) * 15) - 2, 5, 5, OUTL); } for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2; R(Math.round(sx + Math.cos(a) * 9) - 1, Math.round(sy + Math.sin(a) * 15) - 1, 3, 3, BLU); }
        [0.6, 2.7, 4.7].forEach((a) => { const e = [sx + Math.cos(a + st) * 7, sy + Math.sin(a + st) * 13]; seg1(K, [sx, sy], e, OUTL, 3); seg1(K, [sx, sy], e, "#8FA9F8", 1); }); pxDisc(K, sx, sy, 3, OUTL); pxDisc(K, sx, sy, 2, PYL);
        hand(K, "pam", H2); armW(K, "pam", A, H1);
        tyre(K, 104, 137, 11, t * 1.2); tyre(K, 176, 137, 11, t * 1.2);
        /* the agent is the engine: two straps, ready to pull, looking back */
        const ax = 231, af = 146 + (Math.floor(t * 3) % 2 ? 0 : -1); R(ax - 13, 146, 28, 2, SHD); [[DY + 14, af - 17], [DY + 22, af - 10]].forEach(([a, b]) => { seg1(K, [196, a], [ax - 9, b], OUTL, 3); seg1(K, [196, a], [ax - 9, b], MNT, 1); }); rbox(192, DY + 10, 6, 17, "#8E949E");
        robo(K, ax, af, SK, { d: -3, aR: [ax + 20, af - 21], step: ft(t, 1, 3) }); R(ax - 10, af - 18, 21, 3, OUTL); R(ax - 9, af - 17, 19, 2, MNT); R(ax - 10, af - 11, 21, 3, OUTL); R(ax - 9, af - 10, 19, 2, MNT);
        [[261, 150], [285, 150], [309, 150]].forEach(([x, y]) => cone(K, x, y));
        /* the examiner walks beside it */
        const ex = 28, ey = 80 + (Math.floor(t * 3) % 2 ? 0 : -1), w = Math.round(Math.sin(t * 5)); R(ex + 2, 144, 34, 3, SHD); fig(K, "stanley", ex, ey, 1); box(ex + 22, ey + 38, 19, 22, "#C29468"); R(ex + 24, ey + 41, 15, 17, "#FFFFFF"); R(ex + 28, ey + 37, 7, 3, "#8E949E"); [45, 48, 51].forEach((a, i) => R(ex + 26, ey + a, i === 2 ? 6 : 10, 1, "#8E949E")); armW(K, "stanley", [ex + 5, ey + 45], [ex + 21, ey + 55]); seg1(K, [ex + 34 + w, ey + 48], [ex + 41 + w, ey + 40], OUTL, 3); seg1(K, [ex + 35 + w, ey + 47], [ex + 41 + w, ey + 40], PYL, 1);
      });
    },
  };

  SC.booked = {
    dur: 13.8, still: 13.2,
    build(svg, api) {
      const BX = 90, CT = 102, RX = 143, RF = 110, BELL = 0.5, TURN = 2.3, T2 = 3.1, OP = 3.45, O2 = 4.15, EMP = 4.3, SINK = 4.5, S2 = 5.6, PEN = 6, WR = 6.6, W2 = 7.7, KEY = 8.1, K2 = 8.45, LK = 8.8, TK = 9.3, TAKE = 9.9, DN = 10.4, SL = 10.9, S3 = 11.5, LF = 12;
      const HK = [181, 62];
      /* a room key with its tag, hanging or lying */
      const key = (K, x, y, c, l, flat = 0) => { const { R, rbox } = K; x = Math.round(x); y = Math.round(y); if (flat) { rbox(x - 9, y - 3, 7, 7, c); R(x - 7, y - 1, 3, 3, OUTL); R(x - 3, y - 1, 11, 3, OUTL); R(x - 2, y, 9, 1, c); R(x + 4, y + 1, 1, 2, OUTL); R(x + 6, y + 1, 1, 2, OUTL); return; } rbox(x - 3, y, 7, 7, c); R(x - 1, y + 2, 3, 3, l); R(x - 1, y + 6, 3, 10, OUTL); R(x, y + 6, 1, 9, c); R(x + 1, y + 10, 3, 3, OUTL); R(x + 1, y + 11, 2, 1, c); R(x + 1, y + 13, 3, 3, OUTL); R(x + 1, y + 14, 2, 1, c); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 122, "#FFF8E6", "#FFFDF6", "#F8EBC9");
        /* morning at the window */
        pane(K, 8, 14, 44, 36); pxDisc(K, 40, 38, 5, "#FFE08C"); R(29, 15, 2, 34, "#C29468"); K.R(8, 49, 44, 1, OUTL);
        /* the key board: the middle hook is empty */
        box(163, 54, 35, 30, "#C29468"); R(164, 55, 33, 1, "#DDB98D"); [170, 181, 192].forEach((x) => { R(x - 1, 59, 3, 2, OUTL); R(x, 61, 1, 2, OUTL); }); [170, 192].forEach((x) => key(K, x, 62, "#B8BEC6", "#8E949E"));
        const kd = run1(t, KEY, K2), got = t > TAKE + 0.5; if (t > KEY && !got) key(K, HK[0], lerp(34, HK[1], kd * kd) + (t > K2 && t < K2 + 0.5 ? Math.round(Math.sin((t - K2) * 20) * (1 - (t - K2) * 2)) : 0), "#FFCA54", "#C29468");
        /* the agent, proud at first */
        const ring = t > BELL && t < BELL + 1.4, sink = mov(t, SINK, S2), pick = mov(t, PEN, WR - 0.1), wr = run1(t, WR, W2), back = mov(t, W2, W2 + 0.5), hk = mov(t, TAKE, DN) * (1 - 0) , dn = mov(t, DN, SL), sad = t > SINK + 0.3 && t < PEN;
        const LX = 20, hl0 = [122, 96], wl = [BX + 5 + wr * 13, 80], hl = pick > 0 && back < 1 ? [lerp(lerp(hl0[0], wl[0] + 5, pick), hl0[0] + 6, back), lerp(lerp(hl0[1], wl[1] + 2, pick), hl0[1] + 5, back)] : t > W2 ? [128, 101] : ring && Math.floor(t * 8) % 2 ? [121, 91] : [122, 94];
        let hr = [lerp(159, RX + 13, sink), lerp(74, RF - 8, sink)]; if (t > TAKE) hr = [lerp(lerp(RX + 13, HK[0] - 3, hk), 152, dn), lerp(lerp(RF - 8, HK[1] + 6, hk), 99, dn)]; if (t > SL) { const u = mov(t, SL, SL + 0.4); hr = [lerp(152, RX + 13, u), lerp(99, RF - 8, u)]; }
        robo(K, RX, RF, SK, { d: t < TURN ? 0 : t > TAKE && t < SL ? 2 : -2, happy: t < TURN || t > TK, unsure: sad, aL: hl, aR: hr });
        if (got && t < SL) key(K, hr[0], hr[1] - 2, "#FFCA54", "#C29468");
        /* the pen cup */
        if (!(pick > 0.2 && back < 1)) { seg1(K, [174, CT - 6], [177, CT - 15], OUTL, 3); seg1(K, [174, CT - 6], [177, CT - 14], BLU, 1); } box(170, CT - 9, 9, 10, MNL); R(171, CT - 8, 7, 1, "#FFFFFF");
        /* the desk */
        R(60, 144, 140, 2, SHD); box(62, CT, 140, 6, "#DDB98D"); R(63, CT + 1, 138, 1, "#F2DDBD"); box(66, CT + 5, 136, 39, "#A37853"); R(67, CT + 6, 134, 1, "#C29468"); R(67, CT + 34, 134, 1, "#83603F");
        /* the bell */
        { const b = ring ? (Math.floor(t * 12) % 2 ? 1 : -1) : 0; box(112, CT - 2, 17, 3, "#6E7480"); ell(K, 120 + b, CT - 5, 7, 4, OUTL); ell(K, 120 + b, CT - 5, 6, 3, "#FFCA54"); R(116 + b, CT - 7, 2, 2, "#FFF1B8"); R(119 + b, CT - 11, 3, 3, OUTL); if (ring) [[108, 88], [131, 86], [112, 82]].forEach(([x, y], i) => { const u = Math.floor(t * 6 + i) % 2; R(x + u, y - u, 2, 2, BLU); }); }
        if (!(pick > 0 && back < 1)) robo2(K, hl);
        /* the guest book on its stand */
        const tu = mov(t, TURN, T2), op = mov(t, OP, O2), BY = 68, BH = 28; box(BX - 9, BY + BH, 19, 6, "#83603F"); R(BX - 8, BY + BH + 1, 17, 1, "#A37853");
        const page = (x, w) => { if (w > 1) { box(x, BY, w, BH, "#FFFFFF"); } };
        if (op <= 0) { const c = Math.cos(tu * Math.PI), w = Math.max(3, Math.round(Math.abs(c) * 26)), x = BX - Math.round(w / 2); box(x, BY, w, BH, "#8F74E6"); R(x + 1, BY + 1, w - 2, 1, "#B69CFF"); if (c < 0) { R(x + 1, BY + 1, Math.max(1, Math.round(w * 0.14)), BH - 2, "#6F55C9"); if (w > 12) { rbox(BX - 5, BY + 7, 13, 8, "#FFFFFF"); } } else if (w > 10) R(x + w - 5, BY + 1, 3, BH - 2, "#6F55C9"); }
        else { const s = lerp(-13, 0, op), X = Math.round(BX + s), c = Math.cos(op * Math.PI), w = Math.round(Math.abs(c) * 25); box(X - 1, BY - 1, 27, BH + 2, "#8F74E6"); page(X, 24); R(X + 23, BY + 2, 1, BH - 4, "#D9DCE4"); if (c > 0) { box(X, BY - 1, Math.max(3, w), BH + 2, "#8F74E6"); } else { box(X - w - 1, BY - 1, w + 2, BH + 2, "#8F74E6"); page(X - w + 1, w); R(X - w + 2, BY + 2, 1, BH - 4, "#D9DCE4"); } R(X, BY, 1, BH, "#C3C0D2");
          if (wr > 0) R(X + 4, BY + 12, Math.round(wr * 15), 2, "#6E7480"); }
        if (pick > 0 && back < 1) robo2(K, hl);
        /* the pen */
        if (pick > 0.2 && back < 1) { const e = [hl[0] - 5, hl[1] - 2]; seg1(K, e, [hl[0] + 3, hl[1] - 9], OUTL, 3); seg1(K, [e[0] + 1, e[1] - 1], [hl[0] + 3, hl[1] - 9], BLU, 1); }
        
        if (pick > 0 && back < 1) { pxDisc(K, Math.round(hl[0]), Math.round(hl[1]), 3, OUTL); pxDisc(K, Math.round(hl[0]), Math.round(hl[1]), 2, SK.l); }
        done(K, BX + 24, BY, run1(t, TK, TK + 0.25), 7);
        /* the key goes over the desk */
        const gx = lerp(150, 68, mov(t, SL, S3)), up = mov(t, S3, LF); if (t >= SL && t < S3) key(K, gx, CT - 2, "#FFCA54", "#C29468", 1);
        /* the guest does not leave */
        const px = 14, py = 76, sh = [px + 31, py + 45]; R(px + 2, 141, 34, 2, SHD); fig(K, "jim", px, py, 1, t > LK && t < TK + 0.3 ? 0 : 0);
        const g1 = mov(t, TURN - 0.5, TURN) * (1 - mov(t, O2, O2 + 0.4)), g2 = mov(t, S3 - 0.5, S3); let h = [px + 37, py + 54]; if (g1 > 0) { const ov = mov(t, T2, OP - 0.05), c = Math.cos(op * Math.PI), ex = op > 0 ? BX + lerp(-13, 0, op) + c * 25 : lerp(BX - 14, BX + 12, ov); h = [lerp(h[0], ex, g1), lerp(h[1], BY + 21, g1)]; } if (g2 > 0) h = [lerp(lerp(h[0], 62, g2), 58, up), lerp(lerp(h[1], CT - 3, g2), 96, up)];
        if (up > 0 || t >= S3) key(K, h[0] + 1, h[1] - 19, "#FFCA54", "#C29468"); armW(K, "jim", sh, h);
      }, (g) => {
        const A = mpl(g, "the agent says: booked", { size: 20 }).g, B = mpl(g, "the book: empty", { size: 20, fill: PYL }).g, C = mpl(g, "check the outcome", { size: 21, fill: MNL }).g;
        return (t) => { popPut(A, t, 0.9, RX * 4 + 10, 176); if (t > PEN + 0.3) see(A, 0); popPut(B, t, EMP, 400, 492); if (t > WR) see(B, 0); popPut(C, t, TK + 0.3, 520, 508); };
      });
    },
  };
  /* the agent's near arm again, over the desk and in front of the bell */
  function robo2(K, hl) { const a = [134, 95]; if (hl[1] < 100) { seg1(K, a, hl, OUTL, 5); seg1(K, a, hl, SK.c, 3); pxDisc(K, Math.round(hl[0]), Math.round(hl[1]), 3, OUTL); pxDisc(K, Math.round(hl[0]), Math.round(hl[1]), 2, SK.l); } }

  SC.gates = {
    dur: 15, still: 14.5,
    build(svg, api) {
      const GX = [36, 100, 164], HT = 44, HB = 108, GW = 36, GT = 62, IN = 1.7, P1 = 2.1, P2 = 2.6, P3 = 3.4, M1 = 3.7, M2 = 4.9, PU = 5.2, PE = 6, HD = 5.9, TH = 6.5, ND = 7.4, OPN = 8.2, C1 = 8.7, C2 = 9.2, C3 = 9.9, M3 = 10, M4 = 10.9, B1 = 11.1, B2 = 11.5, B3 = 12.1, B4 = 12.6, SH1 = 12.7, SIT = 13.4;
      const cx = (t) => (t < IN + 0.1 ? lerp(-34, 57, run1(t, 0.1, IN)) : t < M2 + 0.1 ? lerp(57, 100, run1(t, M1, M2)) : lerp(100, 132, run1(t, M3, M4)));
      const rx = (t) => (t > SH1 + 0.6 ? lerp(132 - 44, 132, run1(t, SH1 + 0.6, SIT)) : cx(t) - 44);
      /* the three loads, k is how big: a draft with its pencil, a coin, a waste bin */
      const draft = (K, x, y, k = 1) => { const w = Math.round(15 * k), h = Math.round(19 * k); x = Math.round(x - w / 2); y = Math.round(y - h); K.box(x, y, w, h, "#FFFFFF"); for (let i = 0; i < 4; i++) K.R(x + 3, y + 3 + Math.round(i * 3.6 * k), Math.max(2, w - (i === 3 ? 9 : 6)), 1, "#A9BEE8"); seg1(K, [x + w - 6, y + h - 4], [x + w + 3, y + h - 13 * k], OUTL, 4); seg1(K, [x + w - 5, y + h - 5], [x + w + 3, y + h - 13 * k], "#FFE08C", 2); };
      const coin = (K, x, y, k = 1, a = 0) => { const r = Math.round(9 * k); x = Math.round(x); y = Math.round(y - r); pxDisc(K, x, y, r + 1, OUTL); pxDisc(K, x, y, r, "#FFE08C"); pxDisc(K, x, y, r - 2, "#F2CE6C"); pxDisc(K, x, y, r - 3, "#FFEDB0"); K.R(x - 1 + Math.round(Math.cos(a) * 2), y - 1 + Math.round(Math.sin(a) * 2), 3, 3, "#F2CE6C"); };
      const bin = (K, x, y) => { x = Math.round(x); y = Math.round(y); poly(K, [[x - 7, y - 15], [x + 7, y - 15], [x + 5, y - 1], [x - 5, y - 1]], "#B8BEC6"); [-3, 0, 3].forEach((q) => K.R(x + q, y - 12, 1, 9, "#8E949E")); K.rbox(x - 9, y - 18, 19, 4, "#D9DCE4"); K.box(x - 2, y - 20, 5, 3, "#8E949E"); };
      const leaf = (K, x0, x1, dy) => { const { R } = K; poly(K, [[x0, GT + 2], [x1, GT + 2 + dy], [x1, HB - 1 + dy], [x0, HB - 1]], "#DDB98D"); const n = Math.max(1, Math.floor(Math.abs(x1 - x0) / 5)); for (let i = 1; i < n; i++) { const q = i / n, x = Math.round(lerp(x0, x1, q)); R(x, GT + 4 + Math.round(dy * q), 1, HB - GT - 6, "#B9976F"); } [0.24, 0.76].forEach((v) => seg1(K, [x0 + Math.sign(x1 - x0), lerp(GT, HB, v)], [x1 - Math.sign(x1 - x0), lerp(GT, HB, v) + dy], "#A37853", 2)); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 80, "#CFE9FB", "#F7FCFF", 8); [[20, 16, 6], [28, 13, 8], [37, 17, 6], [176, 14, 6], [184, 11, 7], [192, 15, 5]].forEach(([x, y, r]) => pxDisc(K, x, y, r, "#FFFFFF"));
        /* what lies behind: lawn, and a path in each gate */
        R(0, 80, SW, 70, "#CBEBC0"); GX.forEach((g) => poly(K, [[g - 5, 82], [g + 5, 82], [g + 15, 110], [g - 15, 110]], "#EFE0C2", 0));
        /* the front: lawn and the path along the hedge */
        R(0, HB, SW, 42, "#B7E3A9"); for (let i = 0; i < 24; i++) R((i * 37) % 200, 143 + ((i * 5) % 7), 1, 2, "#8FCC7E"); R(0, 113, SW, 27, "#EFE0C2"); R(0, 113, SW, 1, "#DCC9A2"); R(0, 139, SW, 1, "#DCC9A2"); GX.forEach((g) => R(g - 15, HB, 31, 6, "#EFE0C2")); for (let i = 0; i < 18; i++) R((i * 43) % 198, 118 + ((i * 11) % 19), 4, 1, "#DCC9A2");
        /* loads that are through */
        const far = (k) => [lerp(107, 95, k), lerp(1, 0.72, k)];
        const p2 = mov(t, P2, P3), c2 = mov(t, C2, C3); if (t > P2) { const q = far(p2); draft(K, GX[0], q[0], q[1]); } if (t > C2) { const q = far(c2); coin(K, GX[1], q[0], q[1], c2 * 5); }
        /* who looks over the hedge */
        let hands = 0; const hd = mov(t, HD, TH), nod = t > ND && t < ND + 0.8 ? (Math.floor((t - ND) * 5) % 2 ? 0 : 3) : 0; if (hd > 0) { const y = Math.round(lerp(HT + 4, HT - 40, hd)) + nod; fig(clip(K, 0, 0, SW, HT + 6), "phyllis", 83, y, t > M3 ? 1 : -1); hands = hd > 0.9; }
        /* the hedge, with three openings */
        const hedge = (x, y, w, h) => { R(x, y, w, h, "#7CC36A"); for (let j = y + 2, n = 0; j < y + h - 1; j += 5, n++) for (let i = x + 1 + (n % 2) * 4; i < x + w - 2; i += 8) { R(i, j, 3, 1, "#A4DB90"); R(i + 1, j + 1, 3, 1, "#A4DB90"); R(i + 4, j + 2, 3, 1, "#5FA651"); } };
        let x0 = 0; [...GX, 999].forEach((g) => { const x1 = Math.min(SW, g - GW / 2); if (x1 > x0) { hedge(x0, HT, x1 - x0, HB - HT); if (x0) R(x0, GT, 1, HB - GT, OUTL); if (x1 < SW) R(x1 - 1, GT, 1, HB - GT, OUTL); R(x0, HB - 1, x1 - x0, 1, OUTL); } x0 = g + GW / 2; });
        GX.forEach((g) => hedge(g - GW / 2, HT, GW, GT - HT)); for (let x = 0; x < SW; x++) { const b = Math.round(Math.abs(Math.sin(x / 5.1)) * 2); R(x, HT - 2 - b, 1, 1, OUTL); R(x, HT - 1 - b, 1, b + 2, "#7CC36A"); }
        GX.forEach((g) => { box(g - GW / 2 - 2, GT - 3, GW + 4, 5, "#C29468"); R(g - GW / 2 - 1, GT - 2, GW + 2, 1, "#DDB98D"); [-1, 1].forEach((k) => box(g + k * (GW / 2 + 1) - 2, GT - 3, 4, HB - GT + 4, "#C29468")); });
        if (hands) [82, 113].forEach((x) => { K.rbox(x, HT - 5, 8, 7, tint("phyllis", 8, 10)); R(x + 3, HT - 3, 1, 4, "rgba(38,34,46,0.35)"); });
        /* gate one stands wide open, gate two opens after the nod, gate three does not */
        const wide = (g, k) => { const w = lerp(GW / 2 - 1, 5, k), d = Math.round(lerp(0, 6, k)); leaf(K, g - GW / 2 + 1, Math.round(g - GW / 2 + 1 + w), d); leaf(K, g + GW / 2 - 1, Math.round(g + GW / 2 - 1 - w), d); };
        wide(GX[0], 1); wide(GX[1], mov(t, OPN, OPN + 0.5));
        { const j = t > B2 && t < B2 + 0.4 ? (Math.floor(t * 14) % 2 ? 1 : -1) : 0, g = GX[2] + j; wide(g, 0); [[-14, 0], [-17, 9], [-12, 18], [-17, 27], [-13, 36], [15, 2], [12, 12], [17, 22], [12, 31], [16, 40], [-4, -2], [6, -1]].forEach(([a, b], i) => { pxDisc(K, g + a, GT + 4 + b, 3, "#5FA651"); R(g + a - 1, GT + 3 + b, 2, 1, "#A4DB90"); if (i % 2 === 0) { const c = ["#B69CFF", "#FFFFFF", "#FFE08C"][(i / 2) % 3], x = g + a + 1, y = GT + 2 + b; R(x - 3, y - 2, 9, 5, OUTL); R(x - 1, y - 4, 5, 9, OUTL); R(x - 2, y - 1, 7, 3, c); R(x, y - 3, 3, 7, c); R(x, y - 1, 3, 3, i === 4 || i === 10 ? "#FFFFFF" : "#FFCA54"); } });
          const y = GT + 24; [[OUTL, 7, 0], [OUTL, 6, 1]].forEach(([c, r]) => { for (let a = 0; a <= 24; a++) { const q = Math.PI + (a / 24) * Math.PI; pxDisc(K, Math.round(g + Math.cos(q) * r), Math.round(y - 5 + Math.sin(q) * r), 1, c); } }); for (let a = 0; a <= 24; a++) { const q = Math.PI + (a / 24) * Math.PI; P(Math.round(g + Math.cos(q) * 6), Math.round(y - 5 + Math.sin(q) * 6), "#D9DCE4"); P(Math.round(g + Math.cos(q) * 7), Math.round(y - 5 + Math.sin(q) * 7), "#D9DCE4"); } rbox(g - 9, y - 4, 19, 16, MNT); R(g - 8, y - 3, 17, 1, MNL); pxDisc(K, g, y + 2, 2, OUTL); R(g, y + 3, 1, 5, OUTL); }
        /* the bell on its rope */
        const rg = t > PU + 0.3 && t < PE, b = rg ? Math.round(Math.sin(t * 22) * 2) : 0, rp = rg ? Math.round((Math.sin(t * 22) + 1) * 2) : 0, RX2 = 76; box(RX2 - 1, 56, 7, 3, "#83603F"); seg1(K, [RX2, 66], [RX2, 100 + rp], "#83603F", 1); pxDisc(K, RX2, 101 + rp, 2, OUTL); P(RX2, 101 + rp, PYL); poly(K, [[RX2 - 3 + b, 59], [RX2 + 3 + b, 59], [RX2 + 6 + b, 67], [RX2 - 6 + b, 67]], "#FFCA54"); R(RX2 - 1 + b, 68, 3, 2, OUTL); if (rg) [[64, 58], [88, 60], [62, 66]].forEach(([x, y], i) => R(x, y - (Math.floor(t * 8 + i) % 2), 2, 2, BLU));
        /* the cart */
        const X = cx(t), going = (t < IN) || (t > M1 && t < M2) || (t > M3 && t < M4), FT = 136, DK = 124, sit = t >= SIT; R(X - 28, FT - 1, 58, 2, SHD);
        /* the bin beside its gate */
        const bn = t > B1 ? (t < B2 ? qb([X + 20, DK], [168, 92], [GX[2], 114], mov(t, B1, B2)) : t < B3 ? [GX[2], 114 - (t < B2 + 0.4 ? 1 : 0)] : [lerp(GX[2], 189, mov(t, B3, B4)), lerp(114, 118, mov(t, B3, B4))]) : [X + 20, DK]; if (t > B1) { R(bn[0] - 7, bn[1], 16, 1, SHD); bin(K, bn[0], bn[1]); }
        const R0 = rx(t), arm = t > PU && t < PE + 0.2 ? Math.min(mov(t, PU, PU + 0.3), 1 - mov(t, PE - 0.1, PE + 0.2)) : 0, hold = t < SH1, shr = mov(t, SH1, SH1 + 0.25) * (1 - mov(t, SH1 + 0.6, SH1 + 0.8)), hd2 = [X - 33, 117];
        const paint = () => robo(K, R0, sit ? DK + 5 : FT - (t > SH1 + 0.6 && t < SIT ? Math.round(Math.sin(run1(t, SH1 + 0.6, SIT) * Math.PI) * 14) + Math.round(run1(t, SH1 + 0.6, SIT) * 7) : 0), SK, { d: t < IN ? 2 : shr > 0 ? 0 : arm > 0 || (t > PE && t < ND) ? 2 : t > SIT ? 1 : 2, up: (t > PE && t < OPN) ? 1 : 0, step: ft(t, going), unsure: shr > 0.3, happy: t > OPN && t < M3, aL: shr > 0 ? [R0 - 13 - shr * 5, FT - 8 - shr * 14] : undefined, aR: shr > 0 ? [R0 + 13 + shr * 5, FT - 8 - shr * 14] : hold ? [lerp(hd2[0], RX2, arm), lerp(hd2[1], 98 + rp, arm)] : undefined });
        if (!sit && t < SH1 + 0.6) paint();
        box(X - 30, DK, 61, 5, "#6C8EF5"); R(X - 29, DK + 1, 59, 1, "#A9BEFF"); seg1(K, [X - 29, DK + 1], [X - 33, 117], OUTL, 3); seg1(K, [X - 29, DK + 1], [X - 33, 117], "#8FA9F8", 1); tyre(K, Math.round(X), FT - 7, 6, X / 6);
        if (t <= P2) { const q = t < P1 ? [X - 20, DK] : qb([X - 20, DK], [GX[0], 88], [GX[0], 107], mov(t, P1, P2)); draft(K, q[0], q[1]); }
        if (t <= C2) { const q = t < C1 ? [X, DK] : qb([X, DK], [GX[1], 86], [GX[1], 107], mov(t, C1, C2)); coin(K, q[0], q[1]); }
        if (t <= B1) bin(K, bn[0], bn[1]);
        if (arm > 0 || t > SH1 + 0.6) paint();
      }, (g) => { [["alone", 0], ["ask first", 1], ["never", 2]].forEach(([s, i]) => pl(g, GX[i] * 4 + 2, 206, s, { size: 21, fill: [MNL, PYL, "#FFFFFF"][i] })); return () => {}; });
    },
  };

  SC.sieve = {
    dur: 14, still: 13.4,
    build(svg, api) {
      const SX = 84, SY = 78, RW = 40, D1 = 0.7, L1 = 1.5, F1 = 2, TH = 2.7, FL = 3.3, TK = 3.4, D2 = 4.3, L2 = 5.1, G2 = 6.1, D3 = 6.8, L3 = 7.6, G3 = 8.6, RE = 9.6, GR = 10.2, OUT = 11.2;
      const GRID = "#7FD8AE", R1 = (K, x, y, h) => { for (let j = -Math.round(h / 2) + 3; j < h / 2 - 2; j += 3) K.R(x - 1, y + j, 3, 1, GRID); };
      /* a sheet with a mint grid, w is how far it is folded, r leans it */
      const sheet = (K, x, y, w = 22, h = 18, r = 0) => { x = Math.round(x); y = Math.round(y); const a = Math.round(w / 2), b = Math.round(h / 2); poly(K, [[x - a, y - b + r], [x + a, y - b - r], [x + a, y + b - r], [x - a, y + b + r]], "#FFFFFF"); if (w < 12) { R1(K, x, y, h); return; } const L = (p, q) => seg1(K, [lerp(x - a, x + a, p[0]), lerp(y - b, y + b, p[1]) + lerp(r, -r, p[0])], [lerp(x - a, x + a, q[0]), lerp(y - b, y + b, q[1]) + lerp(r, -r, q[0])], GRID); [0.2, 0.4, 0.6, 0.8].forEach((v) => L([0.12, v], [0.88, v])); [0.12, 0.5, 0.88].forEach((u) => L([u, 0.2], [u, 0.8])); };
      const HAND = [47, 27], fall = (t, a, b, x) => { const k = run1(t, a, b), e = k * k * 0.6 + k * 0.4; return [lerp(HAND[0] + 9, x, Math.min(1, k * 1.9)) + Math.sin(k * 9) * 4 * (1 - k), lerp(HAND[1] + 4, SY - 12, e), Math.round(Math.sin(k * 8) * 3 * (1 - k))]; };
      const hop = (t, b) => (t < b ? 0 : t < b + 1 ? Math.abs(Math.sin((t - b) * Math.PI * 2)) * 11 * (1 - (t - b)) : 0);
      const P2X = 73, P3X = 104, H2 = [139, 101], H3 = [150, 103];
      const pos2 = (t) => { if (t < L2) return fall(t, D2, L2, P2X); const k = mov(t, GR, OUT), p = qb([P2X, SY - 11], [104, 40], H2, k); return [p[0], p[1] - hop(t, L2), 0]; };
      const pos3 = (t) => { if (t < L3) return fall(t, D3, L3, P3X); const k = mov(t, GR, OUT), p = qb([P3X, SY - 11], [124, 50], H3, k); return [p[0], p[1] - hop(t, L3), 0]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 118, "#F3F0FF", "#FDFCFF", "#E6E0FA"); pane(K, 154, 12, 38, 34);
        /* the beam that carries it */
        box(30, 4, 112, 7, "#C29468"); R(31, 5, 110, 1, "#DDB98D");
        const sw = [L1, L2, L3].reduce((s, a) => s + (t > a && t < a + 0.9 ? Math.sin((t - a) * 16) * 1.6 * (1 - (t - a) / 0.9) : 0), 0), y0 = SY + Math.round(sw); [SX - RW + 2, SX + RW - 2].forEach((x) => { R(x - 1, 11, 3, y0 - 13, "#A37853"); R(x, 11, 1, y0 - 13, "#DDB98D"); pxDisc(K, x, y0 - 3, 2, OUTL); });
        /* the tray */
        const lie = mov(t, TH, FL); R(42, 145, 86, 2, SHD); poly(K, [[50, 122], [118, 122], [126, 132], [42, 132]], "#D9DCE4"); poly(K, [[53, 124], [115, 124], [120, 131], [48, 131]], "#F4F8FF", 0); if (t > TH && lie >= 1) { poly(K, [[73, 124], [97, 124], [101, 130], [69, 130]], "#FFFFFF"); [126, 128].forEach((y) => R(73, y, 25, 1, GRID)); [79, 85, 91].forEach((x) => R(x, 125, 1, 5, GRID)); } box(42, 132, 85, 13, "#8FA9F8"); R(43, 133, 83, 1, "#C9D7FF");
        /* sheet one under the sieve */
        if (t > F1 && t < FL) { const k = run1(t, F1, TH), l = run1(t, TH, FL); sheet(K, SX + 1, lerp(lerp(SY - 11, 104, k * k), 122, l), lerp(7, 22, l), lerp(18, 8, l)); }
        /* the sieve: far rim, mesh, what lies in it, near rim */
        ell(K, SX, y0, RW + 1, 8, OUTL); ell(K, SX, y0, RW, 7, "#DDB98D"); ell(K, SX, y0 + 1, RW - 3, 5, OUTL); ell(K, SX, y0 + 1, RW - 4, 4, "#EEF1F7"); for (let x = -RW + 8; x < RW - 6; x += 5) R(SX + x, y0 - 2, 1, 6, "#B8BEC6"); [-1, 2].forEach((y) => R(SX - RW + 7, y0 + y, RW * 2 - 13, 1, "#B8BEC6"));
        const fold = mov(t, L1 + 0.1, F1); if (t > D1 && t <= L1) { const p = fall(t, D1, L1, SX + 1); sheet(K, p[0], p[1], 22, 18, p[2]); } else if (t > L1 && t < TH) { const k = run1(t, F1, TH); sheet(clip(K, 0, 0, SW, y0 + 4), SX + 1, lerp(SY - 11, 104, k * k) - hop(t, L1) * 0.4 * (1 - fold), lerp(22, 7, fold), 18, 0); }
        const flag = (p, a, h, d) => { const k = run1(t, a, a + 0.25); if (k > 0) R(Math.round(p[0] + d), Math.round(p[1] - 8 - h * k), 1, Math.round(h * k) + 2, OUTL); }, a2 = pos2(t), a3 = pos3(t), inHand = t > GR + 0.1;
        const both = () => { if (t > D2) { flag(a2, G2, lerp(7, 34, mov(t, GR, OUT)), -4); sheet(K, a2[0], a2[1], 22, 18, a2[2]); } if (t > D3) { flag(a3, G3, lerp(7, 20, mov(t, GR, OUT)), 4); sheet(K, a3[0], a3[1], 22, 18, a3[2]); } }; if (!inHand) both();
        for (let x = -RW - 1; x <= RW + 1; x++) { const q = Math.round(7 * Math.sqrt(Math.max(0, 1 - (x * x) / ((RW + 1) * (RW + 1))))); R(SX + x, y0 + q - 1, 1, 13 - Math.round(q * 0.3), OUTL); if (Math.abs(x) <= RW) { R(SX + x, y0 + q, 1, 10 - Math.round(q * 0.3), "#C29468"); R(SX + x, y0 + q, 1, 1, "#F2DDBD"); } }
        done(K, 111, 122, run1(t, TK, TK + 0.25), 7);
        /* the ladder and the agent on it */
        { [6, 30].forEach((x, i) => { const e = x + (i ? 3 : -3); seg1(K, [x, 56], [e, 144], OUTL, 4); seg1(K, [x, 57], [e, 143], "#DDB98D", 2); }); [68, 82, 96, 110, 124, 137].forEach((y) => { box(5, y, 27, 4, "#C29468"); }); box(2, 54, 33, 5, "#DDB98D"); }
        const left = t < D1 ? 3 : t < D2 ? 2 : t < D3 ? 1 : 0, scr = mov(t, G3 + 0.4, G3 + 0.8), rel = Math.max(0, ...[D1, D2, D3].map((a) => (t > a - 0.2 && t < a + 0.4 ? 1 : 0))), RCX = 18, RFO = 55; const hx = lerp(HAND[0], RCX + 13, scr), hy = lerp(HAND[1] + rel * 2, RFO - 8, scr);
        for (let i = left - 1; i >= 0; i--) sheet(K, HAND[0] + 9 + i * 3, HAND[1] + 3 - i * 2, 22, 18, 0);
        robo(K, RCX, RFO, SK, { d: 2, unsure: t > G2 && (t < G2 + 1 || t > G3), aR: [hx, hy], aL: scr > 0 ? [RCX - 14 + Math.round(Math.sin(t * 9) * (scr > 0.9 ? 1 : 0)), lerp(RFO - 8, RFO - 38, scr)] : undefined });
        /* the person who takes them out */
        const px = 160, py = 77, sh = [px + 5, py + 45]; R(px + 2, 142, 34, 2, SHD); fig(K, "angela", px, py, -1, t > OUT || t < RE ? 1 : 0); const re = mov(t, RE, GR), bk2 = mov(t, GR, OUT), rest = [px - 1, py + 54], at3 = [a3[0] + lerp(10, -4, bk2), a3[1] + lerp(6, 9, bk2)]; const h = re <= 0 ? rest : [lerp(rest[0], at3[0], re), lerp(rest[1], at3[1], re)];
        if (inHand) both(); armW(K, "angela", sh, h);
      }, (g) => {
        const A = mpl(g, "passes", { size: 20, fill: MNL }).g, B = mpl(g, "wrong total", { size: 20, fill: PYL }).g, C = mpl(g, "no date", { size: 20, fill: PYL }).g;
        return (t) => { popPut(A, t, TK + 0.2, 338, 555); const a = pos2(t), b = pos3(t), k = mov(t, GR, OUT); popPut(B, t, G2 + 0.15, (a[0] - 4 + lerp(0, 0, k)) * 4 + 2, (a[1] - lerp(19, 44, k)) * 4); popPut(C, t, G3 + 0.15, (b[0] + 4) * 4 + 2, (b[1] - lerp(19, 30, k)) * 4); };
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
