/* Bright coded scenes for "Cline joins Replit: your list before 15 January". Vanilla JS, no library.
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
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* the same painter, moved */
  const shft = (K, dx, dy) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x + dx, y + dy, w, h, this.fillStyle); } });
  /* a cast member at its own size, 18 wide and 32 high, with arms that reach a point */
  const small = (K, n, x, y, d = 0) => { x = Math.round(x); y = Math.round(y); K.agent(n, x, y, 32); if (d) look(K, x, y, d, 1); };
  const arm1 = (K, n, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, tint(n, 6, 21), 3); K.rbox(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, tint(n, 8, 10)); };
  /* the developer of this page: glasses, brown hair, and one set of clothes for each scene */
  const DR = CAST.dwight, dress = (key, m) => { const p = DR.p.slice(); [[1, "#6B4A33"], [2, "#553924"], [3, "#432B1B"]].forEach(([i, c]) => (p[i] = c)); Object.keys(m).forEach((i) => (p[+i] = m[i])); CAST[key] = { r: DR.r.map((q, j) => (j === 5 ? "..acccdeeeeeccca.." : q)), p }; };
  dress("devH", { 13: "#B69CFF", 14: "#8F78E0", 15: "#E6DEFF", 16: "#55679A", 17: "#43527E", 18: "#FFFFFF" });
  dress("devQ", { 13: "#6C8EF5", 14: "#4F6FD8", 15: "#A9BFFF", 16: "#6C8EF5", 17: "#4F6FD8", 18: "#FFFFFF" });
  dress("devS", { 1: "#A5E8CB", 2: "#7FD8AE", 3: "#5FC296", 13: "#FFFFFF", 14: "#DCE5F2", 15: "#FFFFFF", 16: "#6C8EF5", 17: "#4F6FD8", 18: "#F7C9AA" });
  dress("devC", { 13: "#B69CFF", 14: "#8F78E0", 15: "#CDB8FF", 16: "#55679A", 17: "#43527E", 18: "#7FD8AE" });
  const SKN = "#F7C9AA", YLW = "#FFDF45", YLD = "#D9B93A", LLC = "#B69CFF";
  /* mouth: 0 as it is, 1 smile, 2 a small round o, 3 a wavy one */
  const dev = (K, n, x, y, o = {}) => {
    const { d = 0, up = 0, m = 0, rows = 32 } = o; x = Math.round(x); y = Math.round(y); giant(K, n, x, y, rows); if (d) look(K, x, y, d, 2, up);
    if (m === 1) smile(K, n, x, y); if (m > 1) { K.R(x + 10, y + 25, 16, 6, SKN); if (m === 2) K.rbox(x + 15, y + 26, 6, 5, "#7A4A5C"); else { K.R(x + 13, y + 29, 4, 2, "#9E5650"); K.R(x + 17, y + 28, 4, 2, "#9E5650"); K.R(x + 21, y + 27, 3, 2, "#9E5650"); } }
  };
  /* the agent of this page: a small screen on legs with a leaf on top, no ears and no aerial ball. 27 wide, 47 high. aL and aR are the points its hands hold */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); rbox(cx - 5, foot - 17, 11, 7, "#FFFFFF"); R(cx - 3, foot - 14, 7, 1, C.c);
    /* the leaf */
    R(cx, foot - 45, 1, 5, OUTL); poly(K, [[cx, foot - 43], [cx + 3, foot - 47], [cx + 9, foot - 48], [cx + 7, foot - 43], [cx + 3, foot - 41]], "#7DB548"); poly(K, [[cx, foot - 43], [cx - 3, foot - 46], [cx - 7, foot - 46], [cx - 5, foot - 42]], "#9CCB6A");
    rbox(cx - 14, foot - 41, 29, 22, C.c); R(cx - 13, foot - 40, 27, 1, C.l); rbox(cx - 12, foot - 38, 25, 16, "#FFFFFF", "#FFFFFF");
    [cx - 8 + d, cx + 5 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 2, 1, OUTL); P(x + 3, foot - 32, OUTL); } else { rbox(x, foot - 35 - up, 4, 4, OUTL); P(x + 1, foot - 35 - up, "#FFFFFF"); } });
    R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); [cx - 11, cx + 9].forEach((x) => R(x, foot - 29, 3, 2, "#F9D3E0")); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a small plus star */
  const star = (K, x, y, c = "#FFCA54") => { K.R(x, y - 1, 1, 3, c); K.R(x - 1, y, 3, 1, c); };
  /* a round drop, shiny */
  const drop = (K, x, y, c, s = 1) => { x = Math.round(x); y = Math.round(y); K.R(x - 1, y - 4 - s, 3, 3, OUTL); K.R(x, y - 4 - s, 1, 4, c); pxDisc(K, x, y, 2 + s, OUTL); pxDisc(K, x, y, 1 + s, c); K.R(x - 1, y - 1, 1, 2, "#FFFFFF"); };
  const ladder = (K, x, y0, f, w = 16, st = 12) => { const { R } = K; [-1, 1].forEach((k) => { seg1(K, [x + k * (w - 3), y0], [x + k * w, f], OUTL, 5); seg1(K, [x + k * (w - 3), y0 + 1], [x + k * w, f - 1], "#DDB98D", 3); }); for (let y = f - st; y > y0 + 4; y -= st) { const h = Math.round(w - 3 * ((f - y) / (f - y0))); R(x - h, y - 1, h * 2 + 1, 5, OUTL); R(x - h, y, h * 2 + 1, 3, "#EBCFA3"); } };
  /* a page of a wall calendar: rings, a blue head, room for the date. turn 0 to 1 folds the old page up */
  const calen = (K, x, y, w, h, turn = 1) => { const { R, box, rbox } = K; R(x + 2, y + h, w - 2, 1, SHD); rbox(x, y, w, h, "#FFFFFF"); R(x + 1, y + 1, w - 2, 7, BLU); R(x + 1, y + 8, w - 2, 1, OUTL); for (let i = 0; i < 4; i++) { const a = x + Math.round(((i + 0.5) * w) / 4) - 1; R(a, y - 2, 3, 6, OUTL); R(a + 1, y - 1, 1, 4, "#FFFFFF"); }
    if (turn < 1) { const H = h - 10, k = Math.round(H * Math.cos((turn * Math.PI) / 2)); if (k > 1) { R(x + 1, y + 9, w - 2, k, "#FFFFFF"); const Z = clip(K, x + 1, y + 9, x + w - 1, y + 9 + k); for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) Z.R(x + 4 + i * Math.floor((w - 6) / 7), y + 9 + k - H + 3 + j * 7, 4, 4, (i + j * 7) < 15 ? "#BFE3FA" : "#E6EAF2"); R(x + 1, y + 8 + k, w - 2, 1, OUTL); if (turn > 0.02) R(x + 1, y + 9 + k, w - 2, 2, "#DCE5F2"); } } };
  /* the hand of the agent on a rim */
  const limbH = (K, x, y) => { pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, SK.l); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, ["Cline joins Replit:", "your list before 15 January"], (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, FL = 100, X = 160, MI1 = "#A5E8CB", MI2 = "#7FD8AE", VA = "#FFF3CF", VA2 = "#F3DFA8", CN = "#EBCB97", CN2 = "#CFA872";
        hall(K, AW, AH, FL, "#EAF5FF", "#FFFDF6", "#D9EAF8"); R(0, 0, AW, 3, "#FFFFFF"); R(0, 3, AW, 1, "#D5E3F0");
        /* the window with the sun in it, and its light across the room */
        rbox(6, 9, 56, 50, "#C29468"); K.vgrad(9, 12, 50, 44, "#A9D9FA", "#EAF7FF", 6); { const Z = clip(K, 9, 12, 59, 56); pxDisc(Z, 40, 28, 13, "#FFF6C9"); pxDisc(Z, 40, 28, 9, "#FFE97A"); for (let i = 0; i < 6; i++) ell(Z, 12 + i * 11, 56, 9, 6 + (i % 2) * 2, "#BFF0D8"); } R(33, 10, 2, 48, "#C29468"); R(7, 33, 54, 2, "#C29468"); R(2, 58, 62, 4, OUTL); R(3, 59, 60, 2, "#DDB98D");
        poly(K, [[66, 14], [142, 6], [142, 96], [66, 54]], "rgba(255,240,160,0.30)", null); poly(K, [[60, 104], [150, 104], [172, 126], [70, 126]], "rgba(255,240,160,0.35)", null);
        calen(K, 226, 12, 82, 40, 1);
        ell(K, X, 128, 36, 2, SHD); ell(K, 86, 127, 22, 2, SHD);
        /* the cone: a light waffle, down into the pot */
        poly(K, [[X - 32, 58], [X + 32, 58], [X + 11, 102], [X - 11, 102]], CN); { const Z = K; for (let y = 60; y < 100; y++) { const h = 31 - Math.round((y - 58) * 0.477); for (let x = -h; x <= h; x++) if ((x + y + 200) % 10 === 0 || (x - y + 200) % 10 === 0) Z.R(X + x, y, 1, 1, CN2); } }
        /* two scoops: vanilla below, mint on top, both whole */
        ell(K, X, 45, 32, 22, OUTL); ell(K, X, 45, 31, 21, VA2); ell(K, X - 2, 43, 28, 18, VA); [-26, -14, -1, 12, 25].forEach((a, i) => { pxDisc(K, X + a, 60 + (i % 2), 7, OUTL); }); [-26, -14, -1, 12, 25].forEach((a, i) => { pxDisc(K, X + a, 60 + (i % 2), 6, i > 2 ? VA2 : VA); }); ell(K, X, 52, 27, 8, VA);
        ell(K, X, 23, 26, 19, OUTL); ell(K, X, 23, 25, 18, MI2); ell(K, X - 2, 21, 22, 15, MI1); [-20, -8, 5, 18].forEach((a, i) => { pxDisc(K, X + a, 36 + (i % 2), 6, OUTL); }); [-20, -8, 5, 18].forEach((a, i) => { pxDisc(K, X + a, 36 + (i % 2), 5, i > 1 ? MI2 : MI1); }); ell(K, X, 29, 21, 7, MI1);
        [[-9, 13], [2, 10], [10, 18], [-14, 24], [-2, 22], [14, 28], [5, 32]].forEach(([a, b]) => { R(X + a, b, 3, 2, "#5E4430"); }); [[-16, 14, 4, 3], [-20, 18, 2, 4]].forEach(([a, b, w, h]) => R(X + a, b, w, h, "#FFFFFF")); R(X - 24, 42, 3, 5, "#FFFFFF"); R(X - 21, 39, 3, 3, "#FFFFFF");
        /* the first shiny drops, on their way down the side */
        { const k = (t / 4) % 1; [[-20, 62, 76, MI1], [22, 62, 71 + Math.round(Math.sin(w4)), VA], [2, 62, 70, VA]].forEach(([a, y0, y1, c]) => { R(X + a - 2, y0 + 2, 5, y1 - y0 - 2, OUTL); pxDisc(K, X + a, y1, 3, OUTL); R(X + a - 1, y0 - 1, 3, y1 - y0, c); pxDisc(K, X + a, y1, 2, c); R(X + a - 1, y1 - 3, 1, 3, "#FFFFFF"); }); drop(K, X + 2, 79 + Math.round(k * 9), VA, 1); }
        /* the big blue pot */
        poly(K, [[X - 27, 100], [X + 27, 100], [X + 20, 128], [X - 20, 128]], BLU); poly(K, [[X - 24, 104], [X - 17, 104], [X - 13, 126], [X - 18, 126]], "#A9BFFF", null); rbox(X - 31, 92, 63, 11, BLU); R(X - 30, 93, 61, 2, "#A9BFFF"); R(X - 30, 100, 61, 2, "#4F6FD8");
        /* the developer on the ladder: a tiny clean spoon and a very serious face */
        { const n = "devH", x = 69, f = 99, y = f - 64, b = Math.round(Math.sin(w4)), h = [x + 44, y + 32 + b]; ladder(K, x + 15, 8, 128, 19, 14); dev(K, n, x, y, { d: 1 });
          /* brows, and both feet on the rung */
          [[9, 13], [21, 13]].forEach(([a, c], i) => { R(x + a, y + c + (i ? 0 : 0), 7, 2, "#432B1B"); }); R(x + 14, y + 14, 2, 2, "#432B1B"); R(x + 21, y + 14, 2, 2, "#432B1B");
          rbox(x + 7, f - 5, 11, 6, "#FFFFFF"); rbox(x + 18, f - 5, 11, 6, "#FFFFFF"); armW(K, n, [x + 5, y + 45], [x - 2, y + 33]); armW(K, n, [x + 31, y + 45], h);
          seg1(K, [h[0] + 1, h[1] - 4], [h[0] + 5, h[1] - 13], OUTL, 3); seg1(K, [h[0] + 1, h[1] - 4], [h[0] + 5, h[1] - 13], "#DCE5F2", 1); ell(K, h[0] + 7, h[1] - 17, 3, 4, OUTL); ell(K, h[0] + 7, h[1] - 17, 2, 3, "#EAF1FA"); R(h[0] + 6, h[1] - 19, 1, 2, "#FFFFFF"); hand(K, n, h); }
        /* the bathtub on wheels, still empty, and the agent that pushes it */
        { const s = Math.round(Math.sin(w4 * 2) * 1), st = Math.floor(t * 4) % 2, bx = 200 + s, cx = 291 + s, f = 128; ell(K, bx + 34, 129, 40, 1, SHD); robo(K, cx, f, SK, { d: -2, step: st + 1, aL: [bx + 73, 98], aR: [cx + 13, f - 8] });
          poly(K, [[bx + 2, 98], [bx + 68, 98], [bx + 64, 114], [bx + 56, 121], [bx + 14, 121], [bx + 6, 114]], "#FFFFFF"); poly(K, [[bx + 10, 116], [bx + 60, 116], [bx + 55, 120], [bx + 15, 120]], "#DCE5F2", null); R(bx + 9, 103, 3, 9, "#EAF1FA"); rbox(bx - 2, 94, 74, 6, "#FFFFFF"); R(bx, 95, 70, 1, "#EAF6FF"); R(bx, 98, 70, 1, "#C9DBF0"); [bx + 15, bx + 55].forEach((q) => { pxDisc(K, q, 124, 5, OUTL); pxDisc(K, q, 124, 3, "#8FC3F7"); pxDisc(K, q, 124, 1, "#FFFFFF"); }); limbH(K, bx + 73, 96); }
      }, (g) => { txt(g, 801, 135, "15 January", { "text-anchor": "middle", "font-size": 38, "font-weight": 700, fill: OUTL }); });
    },
  };
  /* a paper bag of coffee: x its middle, f its foot; tip lays it on its side with the mouth to the left */
  const pbag = (K, x, f, tip = 0) => { x = Math.round(x); f = Math.round(f); const { R, rbox } = K, C = "#EBCB97"; if (tip) { rbox(x - 9, f - 12, 18, 12, C); R(x - 10, f - 11, 3, 10, OUTL); R(x - 10, f - 10, 2, 8, "#8A5F45"); ell(K, x + 2, f - 6, 3, 2, "#8A5F45"); R(x - 6, f - 11, 14, 1, "#F8E4C2"); return; } rbox(x - 6, f - 16, 13, 16, C); R(x - 5, f - 15, 11, 3, "#F8E4C2"); R(x - 5, f - 12, 11, 1, "#CFA872"); ell(K, x, f - 6, 3, 3, "#8A5F45"); R(x, f - 8, 1, 5, "#C29468"); };
  /* a glass jar of beans with a mint lid; lv how full; tip lays it down without its lid */
  const jarB = (K, x, f, lv, tip = 0) => { x = Math.round(x); f = Math.round(f); const { R, rbox } = K; if (tip) { rbox(x - 10, f - 13, 20, 13, "#EAF6FF"); R(x - 9, f - 6, 18, 5, "#8A5F45"); R(x - 11, f - 11, 3, 9, OUTL); R(x - 10, f - 10, 2, 7, "#EAF6FF"); R(x - 6, f - 11, 12, 1, "#FFFFFF"); return; } rbox(x - 7, f - 18, 15, 18, "#EAF6FF"); const h = Math.round(14 * lv); R(x - 6, f - 1 - h, 13, h, "#8A5F45"); for (let i = 0; i < 9; i++) { const a = x - 5 + ((i * 5) % 12), b = f - 3 - ((i * 7) % 12); if (b > f - 1 - h) R(a, b, 2, 1, "#B98B62"); } R(x - 5, f - 16, 1, 13, "#FFFFFF"); rbox(x - 8, f - 21, 17, 5, MNT); R(x - 7, f - 20, 15, 1, "#D3F6E5"); };
  const cupC = (K, x, f, full, t, st = 1) => { x = Math.round(x); f = Math.round(f); const { R, rbox } = K; rbox(x + 4, f - 9, 7, 6, "#FFFFFF"); rbox(x - 6, f - 11, 12, 11, "#FFFFFF"); R(x - 5, f - 10, 10, 3, full ? "#8A5F45" : "#DCE5F2"); if (full) R(x - 4, f - 10, 5, 1, "#B98B62"); R(x - 5, f - 2, 10, 1, "#DCE5F2"); if (full && st) [0, 1].forEach((i) => { const k = (t * 0.6 + i * 0.5) % 1; pxDisc(K, x - 2 + i * 3 + Math.round(Math.sin(t * 3 + i) * 1), Math.round(f - 15 - k * 9), k > 0.7 ? 1 : 2, "#E3EAF4"); }); };
  /* the bicycle with its rider, seen from the side, it drives to the right: x its middle, f the road */
  const bike = (K, x, f, t, mv, o = {}) => {
    x = Math.round(x); const { R, rbox } = K, a = x * 0.16, w = [x - 16, x + 16];
    w.forEach((q) => { pxDisc(K, q, f - 8, 8, OUTL); pxDisc(K, q, f - 8, 6, "#F4F8FF"); for (let i = 0; i < 3; i++) { const b = a + (i * Math.PI) / 3; seg1(K, [q - Math.cos(b) * 5, f - 8 - Math.sin(b) * 5], [q + Math.cos(b) * 5, f - 8 + Math.sin(b) * 5], "#B8BEC6"); } });
    [[[x - 16, f - 8], [x - 7, f - 20]], [[x - 16, f - 8], [x, f - 8]], [[x - 7, f - 20], [x, f - 8]], [[x - 6, f - 19], [x + 11, f - 20]], [[x, f - 8], [x + 11, f - 20]], [[x + 10, f - 24], [x + 16, f - 8]]].forEach(([p, q]) => seg1(K, p, q, OUTL, 4)); [[[x - 16, f - 8], [x - 7, f - 20]], [[x - 16, f - 8], [x, f - 8]], [[x - 7, f - 20], [x, f - 8]], [[x - 6, f - 19], [x + 11, f - 20]], [[x, f - 8], [x + 11, f - 20]], [[x + 10, f - 24], [x + 16, f - 8]]].forEach(([p, q]) => seg1(K, p, q, MNT, 2));
    seg1(K, [x + 10, f - 24], [x + 8, f - 28], OUTL, 3); rbox(x - 12, f - 23, 10, 4, "#55516A");
    const X = x - 15, Y = f - 50, p = mv ? Math.round(Math.sin(a) * 2) : 0; K.agent("devR", X, Y, 26); look(K, X, Y, 1); R(X + 7, Y + 14, 5, 1, "#9E5650"); R(X + 6, Y + 13, 1, 1, "#9E5650"); R(X + 12, Y + 13, 1, 1, "#9E5650");
    rbox(X + 2, Y, 14, 6, BLU); R(X + 3, Y + 1, 12, 1, "#A9BFFF"); rbox(X + 11, Y + 4, 9, 3, "#4F6FD8");
    seg1(K, [x - 6, f - 23], [x + 1, f - 16 + p], OUTL, 5); seg1(K, [x + 1, f - 16 + p], [x, f - 8 + p], OUTL, 5); seg1(K, [x - 6, f - 23], [x + 1, f - 16 + p], "#55679A", 3); seg1(K, [x + 1, f - 16 + p], [x, f - 8 + p], "#55679A", 3); rbox(x - 2, f - 7 + p, 8, 4, "#FFFFFF");
    /* the basket in front */
    if (o.bag) pbag(K, x + 20, f - 20); rbox(x + 12, f - 27, 17, 10, "#DDB98D"); R(x + 13, f - 24, 15, 1, "#A37853"); R(x + 13, f - 21, 15, 1, "#A37853");
    arm1(K, "devR", [X + 13, Y + 21], o.hand || [x + 8, f - 28]);
  };
  { const p = CAST.oscar.p.slice(); p[11] = "#FFFFFF"; p[12] = "#DCE5F2"; CAST.devR = { r: CAST.oscar.r, p }; }
  SC.coffee = {
    dur: 17, still: 16.2,
    build(svg, api) {
      const L = { a: "credits and ClinePass", b: "your own key" };
      const n = "devH", DX = 131, DY = 45, HP = [108, 60], CUP = [106, 101], JS = [181, 62], JD = [152, 107];
      const B1 = 1.7, G0 = 1.9, G1 = 2.6, T0 = 3.1, T1 = 3.6, T2 = 4.4, T3 = 4.8, S0 = 4.4, S1 = 5.1, C0 = 5.2, C1 = 5.6, C2 = 6.4, C3 = 6.8, FL0 = 7, FL1 = 7.5, W0 = 7.6, W1 = 8.6, BY = 10, H0 = 10.2, M0 = 11, J0 = 11.5, J1 = 11.9, J2 = 12.7, P0 = 12.8, P1 = 13.5, J3 = 14, N0 = 13.5, N1 = 14.2, U0 = 14.3, U1 = 14.6, U2 = 15, U3 = 15.3, A0 = 15, A1 = 15.4;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, FY = 122;
        hall(K, SW, SH, FY, "#FFF9E8", "#FFFDF6", "#F6ECD2");
        /* what is seen through the window: a sunny street */
        const Z = clip(K, 6, 12, 85, 78); K.vgrad(6, 12, 79, 50, "#BFE3FA", "#F3FBFF", 5); ell(Z, 26, 22, 10, 3, "#FFFFFF"); ell(Z, 23, 19, 5, 3, "#FFFFFF"); for (let i = 0; i < 10; i++) ell(Z, 8 + i * 9, 60, 8, 6 + (i % 3) * 2, i % 2 ? "#BFF0D8" : "#A5E8CB"); Z.R(6, 62, 79, 16, "#DDE3EE"); Z.R(6, 62, 79, 2, "#F2EADB");
        /* the bike: here before the page turns, gone for good after it */
        const bx = t < B1 ? lerp(-34, 40, 1 - Math.pow(1 - cl(t / B1), 2)) : t < W1 ? 40 : lerp(40, 140, Math.pow(run1(t, W1, BY), 1.6)), wave = t > W0 && t < W1 + 0.5;
        const sill = [71, 80], bask = [bx + 20, 56];
        if (t < BY) { const give = t > G0 - 0.3 && t < G1 + 0.35, u = mov(t, G0, G1), v = mov(t, G1, G1 + 0.35); let h; if (give) h = t < G0 ? [lerp(bx + 8, bask[0] - 2, mov(t, G0 - 0.3, G0)), lerp(48, 48, 1)] : t < G1 ? [lerp(bask[0] - 2, sill[0] - 5, u), lerp(48, 69, u) - Math.sin(u * Math.PI) * 7] : [lerp(sill[0] - 5, bx + 8, v), lerp(69, 48, v)]; if (wave) h = [bx + 13 + Math.round(Math.sin(t * 9) * 2), 33 + (Math.abs(Math.sin(t * 9)) > 0.7 ? 1 : 0)]; bike(Z, bx, 76, t, t < B1 || t > W1, { bag: t < G0, hand: h }); if (t >= G0 && t < G1) pbag(Z, lerp(bask[0], sill[0], u), lerp(bask[1], sill[1], u) - Math.sin(u * Math.PI) * 7); }
        /* the window: glass on the left, the hatch on the right */
        [[3, 9, 85, 3], [3, 9, 3, 71], [85, 9, 3, 71], [57, 9, 3, 71]].forEach(([x, y, w, h]) => R(x, y, w, h, "#C29468")); R(2, 8, 87, 1, OUTL); R(2, 8, 1, 72, OUTL); R(88, 8, 1, 72, OUTL); 
        for (let i = 0; i < 5; i++) { rbox(58 + i * 6, 9, 7, 9, i % 2 ? "#FFFFFF" : BLU); } R(58, 8, 31, 2, OUTL); rbox(0, 78, 91, 6, "#EED3AC"); R(1, 79, 89, 1, "#FFF6E6");
        /* the calendar */
        calen(K, 95, 7, 46, 30, t < FL0 ? 0 : t < FL1 ? run1(t, FL0, FL1) : 1);
        /* the shelf */
        rbox(166, 62, 32, 5, "#DDB98D"); R(167, 63, 30, 1, "#F2DDBD"); [170, 192].forEach((x) => R(x, 67, 2, 3, "#A37853")); if (t < J0 + 0.4) jarB(K, JS[0], JS[1], 1); rbox(190, 52, 7, 10, "#FFFFFF"); R(191, 55, 5, 2, "#8FC3F7");
        /* the developer behind the desk */
        const bag = t < G1 ? 0 : t < T0 ? 1 : t < T3 ? 2 : 0, drink = t > C0 + 0.3 && t < C3, jar = t > J0 + 0.4, d = t < 3.3 ? -1 : t < C1 ? -1 : t < C2 + 0.2 ? 0 : t < FL1 ? -1 : t < M0 ? -1 : t < J1 + 0.2 ? 1 : -1, up = t > M0 - 0.02 && t < J0 ? 0 : (t > T1 && t < C0) || (t > J2 && t < J3) ? -1 : (t > FL0 - 0.2 && t < FL1 + 0.5) || t < 0 ? 1 : 0;
        const look2 = t > H0 + 0.75 && t < M0 + 0.2; ell(K, 149, 122, 30, 2, SHD);
        /* the desk top and the machine on it */
        const X = DX, Y = DY, sL = [X + 5, Y + 45], sR = [X + 31, Y + 45];
        dev(K, n, X, Y, { d: look2 ? -1 : d, up: look2 ? -1 : up, m: drink ? 0 : 1 });
        ell(K, 142, 146, 60, 2, SHD); rbox(90, 108, 107, 38, "#F2DDBD"); for (let i = 0; i < 3; i++) { rbox(94 + i * 34, 122, 31, 20, "#FFF6E6"); R(106 + i * 34, 126, 7, 2, "#A37853"); } rbox(87, 104, 112, 6, "#DDB98D"); R(88, 105, 110, 1, "#F2DDBD");
        /* the machine: always here, its light always on */
        { const mx = 93, mf = 104, brew = (t > S0 && t < S1) || (t > N0 && t < N1); R(mx + 3, mf - 2, 24, 3, OUTL); rbox(mx, mf - 38, 30, 36, BLU); R(mx + 1, mf - 37, 28, 2, "#A9BFFF"); R(mx + 1, mf - 36, 2, 32, "#8FA9FA"); rbox(mx + 4, mf - 21, 20, 18, "#3E55B4"); rbox(mx + 10, mf - 24, 9, 7, "#DCE5F2"); R(mx + 5, mf - 4, 18, 1, "#A9BFFF"); rbox(mx + 3, mf - 34, 12, 7, "#DCE5F2"); R(mx + 5, mf - 32, 3, 2, "#8E9BB3"); R(mx + 10, mf - 32, 3, 2, "#8E9BB3");
          { const gl = t > H0 + 0.6 && t < J0 + 0.2 ? Math.round(Math.abs(Math.sin(t * 5)) * 2) : 0; pxDisc(K, mx + 23, mf - 30, 4 + gl, "#D3F6E5"); } pxDisc(K, mx + 23, mf - 30, 3, OUTL); pxDisc(K, mx + 23, mf - 30, 2, "#4FD69A"); P(mx + 22, mf - 31, "#FFFFFF");
          poly(K, [[mx + 6, mf - 46], [mx + 24, mf - 46], [mx + 20, mf - 38], [mx + 10, mf - 38]], "#EAF6FF"); const bl = t < T1 + 0.3 ? 0 : t < S1 ? 1 : t < P0 + 0.3 ? 0 : 1; if (bl) poly(K, [[mx + 9, mf - 42], [mx + 21, mf - 42], [mx + 19, mf - 39], [mx + 11, mf - 39]], "#8A5F45", null);
          if (brew) { R(mx + 14, mf - 17, 1, 9, "#8A5F45"); } if (t < C1 || (t > C3 && t < U1)) cupC(K, CUP[0], CUP[1], (t > S1 - 0.2 && t < C1) || t > N1 - 0.2, t, 0); if (t > S0 + 0.3 && t < C2 || t > N0 + 0.3) [0, 0.5].forEach((q) => { const k = (t * 0.6 + q) % 1; pxDisc(K, mx + 27 + Math.round(Math.sin(k * 5 + q) * 1), Math.round(mf - 41 - k * 12), k > 0.7 ? 1 : 2, "#E3EAF4"); }); }
        /* the bag on the sill, then over the machine */
        const sB = [sill[0] + 6, sill[1] - 9], hB = [HP[0] + 17, 57];
        let hl = null; const rest = [X - 1, Y + 57];
        if (bag === 1) pbag(K, sill[0], sill[1]);
        if (t > T0 - 0.4 && t < T3 + 0.3) { const a = mov(t, T0 - 0.4, T0), b = mov(t, T0, T1), c = mov(t, T2, T3), e = mov(t, T3, T3 + 0.3); hl = t < T0 ? [lerp(rest[0], sB[0] + 22, a), lerp(rest[1], sB[1] - 4, a)] : t < T2 ? [lerp(sB[0] + 22, hB[0], b), lerp(sB[1] - 4, hB[1], b)] : t < T3 ? [lerp(hB[0], X - 3, c), lerp(hB[1], 112, c)] : [lerp(X - 3, rest[0], e), lerp(112, rest[1], e)]; }
        if (bag === 2) { if (t < T1) { const u = mov(t, T0, T1); pbag(K, lerp(sill[0], HP[0] + 8, u), lerp(sill[1], 53, u) - Math.sin(u * Math.PI) * 8); } else if (t < T2) { pbag(K, HP[0] + 11, 55, 1); for (let i = 0; i < 4; i++) { const k = (t * 2.4 + i / 4) % 1; R(HP[0] - 1 + (i % 2) * 2, Math.round(49 + k * 11), 2, 2, "#8A5F45"); } } }
        if (t > C0 && t < C3 + 0.3) { const a = mov(t, C0, C0 + 0.35), b = mov(t, C1, C1 + 0.35), c = mov(t, C2, C3), at = [CUP[0] + 9, CUP[1] - 4], mo = [X + 11, Y + 34]; hl = t < C1 ? [lerp(rest[0], at[0], a), lerp(rest[1], at[1], a)] : t < C2 ? [lerp(at[0], mo[0], b), lerp(at[1], mo[1], b)] : t < C3 ? [lerp(mo[0], at[0], c), lerp(mo[1], at[1], c)] : [lerp(at[0], rest[0], mov(t, C3, C3 + 0.3)), lerp(at[1], rest[1], mov(t, C3, C3 + 0.3))]; }
        /* the right arm: on the desk, then up to the shelf for the jar */
        let hr = [X + 36, Y + 57], jp = null; const mid = [X + 42, 99], ho = [HP[0] + 13, 55];
        if (t > J0 && t < P0) { const a = mov(t, J0, J0 + 0.4), b = mov(t, J1, J1 + 0.45), c = mov(t, J1 + 0.45, J2), e = mov(t, J1 + 0.6, J2); hr = t < J1 ? [lerp(X + 36, JS[0] - 8, a), lerp(Y + 57, JS[1] - 6, a)] : t < J1 + 0.45 ? [lerp(JS[0] - 8, mid[0], b), lerp(JS[1] - 6, mid[1], b)] : [lerp(mid[0], X + 36, e), lerp(mid[1], Y + 57, e)]; if (t > J0 + 0.4) jp = t < J1 + 0.45 ? [lerp(JS[0], mid[0] - 8, b), lerp(JS[1], mid[1] + 6, b)] : c < 0.45 ? [lerp(mid[0] - 8, X - 1, c / 0.45), mid[1] + 6] : [lerp(X - 1, ho[0], (c - 0.45) / 0.55), lerp(mid[1] + 6, ho[1], (c - 0.45) / 0.55)]; if (t > J1 + 0.45) hl = [jp[0] + 7, jp[1] - 5]; else if (t > J1) hl = [lerp(rest[0], mid[0] - 15, b), lerp(rest[1], mid[1], b)]; }
        armW(K, n, sR, hr);
        if (t >= P0 && t < J3) { const c = mov(t, P1, J3); jp = t < P1 ? ho : [lerp(ho[0], JD[0], c), lerp(ho[1], JD[1], c) - Math.sin(c * Math.PI) * -4]; hl = t < P1 ? [ho[0] + 5, ho[1] + 2] : [jp[0] - 8, jp[1] - 6]; }
        const settle = t >= J3, CD = [127, 107]; let cp = null; if (settle) { const jh = [JD[0] - 9, JD[1] - 8], at = [CUP[0] + 9, CUP[1] - 4], pu = [CD[0] + 6, CD[1] - 5]; hl = t < U0 ? jh : t < U1 ? [lerp(jh[0], at[0], mov(t, U0, U1)), lerp(jh[1], at[1], mov(t, U0, U1))] : t < U2 ? [lerp(at[0], pu[0], mov(t, U1, U2)), lerp(at[1], pu[1], mov(t, U1, U2))] : pu; if (t >= U1) cp = [lerp(CUP[0], CD[0], mov(t, U1, U2)), lerp(CUP[1], CD[1], mov(t, U1, U2))]; }
        if (hl && t < C3 + 0.31 && t > C1 && t < C2) arm2(K, n, sL, [X, Y + 47], hl); else armW(K, n, sL, hl || rest);
        if (t >= C1 && t < C3) { const q = [hl[0] + (t < C1 + 0.35 ? lerp(-9, 7, mov(t, C1, C1 + 0.35)) : t < C2 ? 7 : lerp(7, -9, mov(t, C2, C3))), hl[1] + 3]; cupC(K, q[0], q[1], t < C2 - 0.2, t, 0); hand(K, n, hl); }
        if (jp && t < P0) { const tp = t > J2 - 0.12; jarB(K, jp[0], jp[1], 1, tp); hand(K, n, t < J1 + 0.45 ? hr : hl); }
        if (t >= P0 && t < P1) { jarB(K, ho[0], ho[1], 1, 1); hand(K, n, hl); for (let i = 0; i < 4; i++) { const k = (t * 2.4 + i / 4) % 1; R(HP[0] - 1 + (i % 2) * 2, Math.round(49 + k * 11), 2, 2, "#8A5F45"); } }
        if (t >= P1) { jarB(K, settle ? JD[0] : jp[0], settle ? JD[1] : jp[1], 0.6); if (cp) cupC(K, cp[0], cp[1], 1, t, t > U2); hand(K, n, hl); }
        /* the small agent with its own tiny cup */
        { const u = mov(t, A0, A1), b = t > A1 ? Math.round(Math.sin(t * 5) * 1) : 0, h = [lerp(74, 80, u), lerp(136, 112, u) + b], f = 147; ell(K, 60, f, 14, 1, SHD); robo(K, 60, f, SK, { d: t < H0 ? 1 : 2, up: t > A0 ? 1 : 0, happy: t > A1 || (t > W0 && t < W1), aL: t > W0 && t < W1 + 0.4 ? [42, 118 + Math.round(Math.sin(t * 9) * 2)] : undefined, aR: h }); const c = [Math.round(h[0]) + 1, Math.round(h[1]) - 3]; rbox(c[0] - 3, c[1] - 6, 7, 6, "#FFFFFF"); R(c[0] - 2, c[1] - 5, 5, 1, "#DCE5F2"); }
      }, (g) => {
        const D = txt(g, 118 * 4, 30.5 * 4, "15 January", { "text-anchor": "middle", "font-size": 27, "font-weight": 700, fill: OUTL }), A = mpl(g, L.a, { size: 20, fill: PYL }).g, B = mpl(g, L.b, { size: 20, fill: MNL }).g;
        return (t) => { see(D, t > FL1 - 0.12 ? 1 : 0); if (t < FL0 + 0.1) popPut(A, t, B1 + 0.1, 46 * 4, 91 * 4); else see(A, 0); popPut(B, t, J3, JD[0] * 4, 116 * 4); };
      });
    },
  };
  /* a costume arm: sleeve in its own colour, short sleeves leave the skin bare */
  const armD = (K, a, b, c, bare = 0) => { seg1(K, a, b, OUTL, 7); seg1(K, a, b, bare ? SKN : c, 5); if (bare) seg1(K, a, [lerp(a[0], b[0], 0.35), lerp(a[1], b[1], 0.35)], c, 5); K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, SKN); };
  /* a key hanging from its ring at x, y */
  const ckey = (K, x, y, c, k = 0) => { x = Math.round(x); y = Math.round(y); const dk = c[1]; if (k) { K.R(x + 3, y - 2, 12, 5, OUTL); K.R(x + 9, y, 6, 6, OUTL); } else { K.R(x - 2, y + 3, 5, 12, OUTL); K.R(x, y + 9, 6, 6, OUTL); } pxDisc(K, x, y, 5, OUTL); pxDisc(K, x, y, 4, c[0]); pxDisc(K, x, y, 1, OUTL); K.R(x - 2, y - 3, 3, 1, "#FFFFFF"); if (k) { K.R(x + 4, y - 1, 10, 3, c[0]); K.R(x + 10, y + 1, 1, 4, c[0]); K.R(x + 13, y + 1, 1, 4, c[0]); K.R(x + 4, y + 1, 5, 1, dk); } else { K.R(x - 1, y + 4, 3, 10, c[0]); K.R(x + 1, y + 10, 4, 1, c[0]); K.R(x + 1, y + 13, 4, 1, c[0]); K.R(x + 1, y + 4, 1, 5, dk); } };
  /* a key on a blue tag: x, y its ring */
  const keyT = (K, x, y) => { ckey(K, x, y, [YLW, YLD]); K.rbox(Math.round(x) - 9, Math.round(y) + 1, 6, 9, "#8FC3F7"); };
  /* a small bag of coins: x its middle, f its foot */
  const coins = (K, x, f) => { x = Math.round(x); f = Math.round(f); const { R, rbox } = K; pxDisc(K, x, f - 6, 7, OUTL); pxDisc(K, x, f - 6, 6, "#BFF0D8"); rbox(x - 4, f - 16, 9, 5, "#BFF0D8"); R(x - 3, f - 12, 7, 2, MND); pxDisc(K, x, f - 5, 3, OUTL); pxDisc(K, x, f - 5, 2, YLW); R(x - 4, f - 9, 2, 2, "#FFFFFF"); };
  const coatS = (K, x, y) => { x = Math.round(x); y = Math.round(y); const { R, rbox } = K; rbox(x - 9, y + 3, 5, 18, "#8F78E0"); rbox(x + 5, y + 3, 5, 18, "#8F78E0"); rbox(x - 6, y, 13, 26, LLC); R(x, y + 1, 1, 24, "#8F78E0"); rbox(x - 5, y - 1, 11, 4, "#FFFFFF"); rbox(x - 9, y + 19, 5, 4, "#FFFFFF"); rbox(x + 5, y + 19, 5, 4, "#FFFFFF"); };
  const boots = (K, x, f) => { x = Math.round(x); f = Math.round(f); [0, 9].forEach((a) => { K.rbox(x - 9 + a, f - 9, 6, 9, MNT); K.rbox(x - 9 + a, f - 5, 9, 5, MNT); K.R(x - 8 + a, f - 8, 4, 2, "#FFFFFF"); }); };
  SC.locker = {
    dur: 17.4, still: 16.2,
    build(svg, api) {
      const L = { a: "refund first", b: "account last" };
      const F = 130, YP = F - 64, XD = 101, XW = 43, XL = 47, XO = 11, KH = [149, 66];
      const K0 = 0.6, K1 = 1, H1 = 1.8, WA = 2.3, WB = 3.5, L1 = 4.2, L2 = 5, EA = 6.4, RW = 6.5, B0 = 7.7;
      const V0 = 7.8, V1 = 8.6, O0 = 8.8, O1 = 9.1, C0 = 9.3, C1 = 9.75, S0 = 9.9, S1 = 10.35, G0 = 10.5, G1 = 11.1, Q0 = 11.4, U0 = 11.7, U1 = 12.7, N0 = 12.8, N1 = 13.2, HK = 14, X0 = 14.1, X1 = 15.5, DO = 14.7;
      const px = (t, two) => two ? (t < V1 ? lerp(XD, XL, mov(t, V0, V1)) : t < U1 ? lerp(XL, XD, mov(t, U0, U1)) : lerp(XD, XO, mov(t, X0, X1))) : lerp(XD, XW, mov(t, WA, WB));
      const bagAt = (t) => { const X = px(t, 1); if (t < G0) return [98, 73]; if (t < G1) { const u = (t - G0) / (G1 - G0); return u < 0.5 ? [lerp(98, XL + 37, u * 2), lerp(73, 122, u * 2)] : [lerp(XL + 37, XL + 1, u * 2 - 1), 126]; } return [X + (t > X0 ? lerp(1, 4, mov(t, X0, X1)) : 1), 129]; };
      return pxStage(svg, api, (K, t0) => {
        const { R, P, box, rbox } = K, back = t0 > RW && t0 < B0, two = t0 >= B0, t = t0 < RW ? Math.min(t0, EA) : back ? lerp(EA, 0.1, (t0 - RW) / (B0 - RW)) : t0;
        /* the hall: white tiles, high windows full of sun, the pool in front */
        K.vgrad(0, 0, SW, 126, "#F4FBFF", "#FFFFFF", 4); for (let y = 8; y < 126; y += 9) R(0, y, SW, 1, "#E1EFFA"); for (let x = 6; x < SW; x += 12) R(x, 0, 1, 126, "#E1EFFA"); R(0, 36, SW, 4, "#A9D2FA"); R(0, 36, SW, 1, "#8FC3F7");
        [[4, 44], [54, 44], [104, 44]].forEach(([x, w], i) => { rbox(x, 4, w, 28, "#FFFFFF"); K.vgrad(x + 2, 6, w - 4, 24, "#BFE3FA", "#F2FAFF", 4); if (i === 2) { const Z = clip(K, x + 2, 6, x + w - 2, 30); pxDisc(Z, x + 32, 17, 9, "#FFF6C9"); pxDisc(Z, x + 32, 17, 6, "#FFE97A"); } else { const c = x + (i ? 33 : 12); ell(K, c, 18, 7, 2, "#FFFFFF"); ell(K, c - 1, 16, 4, 2, "#FFFFFF"); } R(x + w / 2 - 1, 5, 2, 26, "#FFFFFF"); });
        /* a swim ring on the wall */
        pxDisc(K, 176, 19, 14, OUTL); pxDisc(K, 176, 19, 13, "#FFFFFF"); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + 0.78; pxDisc(K, Math.round(176 + Math.cos(a) * 10), Math.round(19 + Math.sin(a) * 10), 3, BLU); } pxDisc(K, 176, 19, 7, OUTL); pxDisc(K, 176, 19, 6, "#F4FBFF");
        R(0, 126, SW, 10, "#E6F2FB"); R(0, 126, SW, 1, "#B9D6EE"); for (let x = 4; x < SW; x += 16) R(x, 127, 1, 9, "#CFE3F4"); R(0, 135, SW, 2, "#FFFFFF"); R(0, 137, SW, 13, "#8FD3F2"); R(0, 137, SW, 1, "#5FB3DC"); for (let i = 0; i < 14; i++) { const a = ((i * 31 + Math.round(t0 * 4)) % 212) - 8, b = 141 + (i % 3) * 3; R(a, b, 3, 1, "#C9EEFB"); R(a + 3, b - 1, 3, 1, "#C9EEFB"); R(a + 6, b, 3, 1, "#C9EEFB"); }
        /* the front door, with snow behind it */
        const op = two ? mov(t, DO, DO + 0.5) : 0, out = two && t > X1 - 0.12, D = [2, 44, 53, 86], Zo = clip(K, 5, 47, 52, F); K.vgrad(5, 47, 47, 60, "#C3DCF3", "#E4F0FB", 5); ell(Zo, 14, 112, 22, 14, "#F3F9FF"); ell(Zo, 46, 114, 20, 14, "#FFFFFF"); for (let i = 0; i < 3; i++) { const w = 5 + i * 3; for (let j = 0; j < 9; j++) Zo.R(40 - Math.round((w * j) / 9), 68 + i * 8 + j, Math.round((w * j) / 9) * 2 + 1, 1, j < 3 ? "#FFFFFF" : MND); } Zo.R(39, 100, 3, 6, "#A37853"); R(5, 112, 47, F - 112, "#FFFFFF"); for (let i = 0; i < 16; i++) { const x = 6 + ((i * 17 + Math.round(Math.sin(t0 + i) * 2)) % 45), y = 47 + ((i * 23 + Math.floor(t0 * 11)) % 78); Zo.R(x, y, 2, 2, "#FFFFFF"); }
        const X = px(t, two), walk = two ? (t > V0 && t < V1) || (t > U0 && t < U1) || (t > X0 && t < X1) : t > WA && t < WB, Y = YP - (walk ? Math.floor(t * 8) % 2 : 0);
        const coat = two && t > C1, shod = two && t > S1, man = (Z) => {
          const n = coat ? "devC" : "devS", xi = Math.round(X), c = coat ? LLC : "#8FA9FA", sL = [xi + 5, Y + 45], sR = [xi + 31, Y + 45];
          const d = !two ? (t < WA ? 1 : t < L2 ? -1 : 1) : t < V0 ? 1 : t < V1 ? -1 : t < X0 ? 1 : -1, up = !two && t > L1 && t < L2 ? -1 : two && ((t > S0 && t < S1)) ? -1 : 0, m = !two ? (t < WB ? 1 : t < L1 ? 2 : 3) : 1;
          Z.R(xi + 2, F, 32, 1, "rgba(38,34,46,0.14)"); dev(Z, n, xi, Y, { d: two && t > X1 ? 0 : d, up, m });
          if (!coat) { Z.R(xi + 6, Y + 41, 24, 2, BLU); Z.R(xi + 6, Y + 46, 24, 2, BLU); }
          if (!shod) { [10, 20].forEach((a) => Z.R(xi + a, Y + 56, 6, 5, SKN)); const st = walk ? Math.floor(t * 8) % 2 : 2; poly(Z, [[xi + 17, F - 5], [xi + 9, F - 7 - (st === 0 ? 2 : 0)], [xi - 3, F - 4 - (st === 0 ? 3 : 0)], [xi - 3, F - 1 - (st === 0 ? 3 : 0)], [xi + 17, F]], MNT); poly(Z, [[xi + 19, F - 5], [xi + 27, F - 7 - (st === 1 ? 2 : 0)], [xi + 39, F - 4 - (st === 1 ? 3 : 0)], [xi + 39, F - 1 - (st === 1 ? 3 : 0)], [xi + 19, F]], MNT); [[1, 0], [5, 0], [31, 1], [35, 1]].forEach(([a, k]) => Z.R(xi + a, F - 4 - (st === k ? 2 : 0), 1, 2, MND)); }
          else { Z.rbox(xi + 7, F - 9, 11, 9, MNT); Z.rbox(xi + 18, F - 9, 11, 9, MNT); Z.R(xi + 8, F - 8, 9, 2, "#FFFFFF"); Z.R(xi + 19, F - 8, 9, 2, "#FFFFFF"); }
          if (coat) { Z.rbox(xi + 5, Y + 47, 26, 10, LLC); Z.R(xi + 17, Y + 37, 2, 19, "#8F78E0"); [41, 47, 53].forEach((q) => Z.R(xi + 20, Y + q, 2, 2, "#FFFFFF")); Z.rbox(xi + 7, Y + 33, 22, 6, "#FFFFFF"); }
          else { /* a bathing cap that fits, a towel round the neck */ Z.R(xi + 6, Y + 4, 24, 11, MNT); Z.R(xi + 8, Y + 2, 20, 2, MNT); Z.R(xi + 9, Y + 4, 8, 2, "#D3F6E5"); Z.R(xi + 8, Y + 6, 3, 3, "#D3F6E5"); Z.R(xi + 6, Y + 13, 24, 2, "#FFFFFF"); Z.R(xi + 6, Y + 15, 24, 1, MND); Z.rbox(xi + 7, Y + 34, 8, 19, "#FFFFFF"); Z.rbox(xi + 21, Y + 34, 8, 19, "#FFFFFF"); [7, 21].forEach((a) => { Z.R(xi + a + 1, Y + 45, 6, 2, "#CDB8FF"); Z.R(xi + a + 1, Y + 49, 6, 1, "#CDB8FF"); }); }
          /* the arms */
          let hL = [xi + 1, Y + 57], hR = [xi + 35, Y + 57], key = 0; const cnt = [143, 92];
          if (!two || t < V0) { if (t < K1 || two) { const u = two ? 0 : mov(t, 0.1, K0); hR = [lerp(xi + 38, cnt[0], u), lerp(Y + 40, cnt[1], u)]; key = 1; } else if (t < K1 + 0.4) hR = [lerp(cnt[0], xi + 35, mov(t, K1, K1 + 0.4)), lerp(cnt[1], Y + 57, mov(t, K1, K1 + 0.4))]; if (!two && t > L2 + 0.3) { const k = mov(t, L2 + 0.3, L2 + 0.7); hL = [xi + 1 - k * 2, Y + 57 - k * 6]; } }
          else if (t < V1) { hR = [xi + 38, Y + 40]; key = 1; }
          else if (t < G1 + 0.1) { const lock = [89, 92]; if (t < O0) { const u = mov(t, V1, O0); hR = [lerp(xi + 38, lock[0] - 3, u), lerp(Y + 40, lock[1], u)]; key = 1; } else if (t < O1) hR = [lock[0] - 3, lock[1]]; else if (t < C1) hR = t < C0 ? [lerp(86, 92, mov(t, O1, C0)), 90] : [lerp(92, xi + 35, mov(t, C0, C1)), lerp(90, Y + 50, mov(t, C0, C1))]; else if (t < S1) hR = t < S0 ? [lerp(xi + 35, 92, mov(t, C1, S0)), lerp(Y + 50, 114, mov(t, C1, S0))] : [lerp(92, xi + 35, mov(t, S0, S1)), lerp(114, Y + 57, mov(t, S0, S1))]; else { const b = bagAt(t), u = (t - G0) / (G1 - G0); if (t < G0) hR = [lerp(xi + 35, 90, mov(t, S1, G0)), lerp(Y + 57, 66, mov(t, S1, G0))]; else if (u < 0.5) hR = [b[0] - 3, b[1] - 12]; else if (u < 1) hR = [Math.max(b[0], xi + 18), b[1] - 14]; if (u > 0.5) hL = [Math.min(b[0], xi + 14), b[1] - 14]; } }
          else if (t < Q0) hR = [lerp(xi + 35, 104, mov(t, G1 + 0.05, G1 + 0.25)), lerp(Y + 57, 100, mov(t, G1 + 0.05, G1 + 0.25))]; else if (t < U0) hR = [lerp(104, xi + 35, mov(t, Q0, U0)), lerp(100, Y + 57, mov(t, Q0, U0))];
          else if (t < U1) { hR = [xi + 38, Y + 40]; key = 1; } else if (t < N1) { const u = mov(t, U1, N0); hR = [lerp(xi + 38, cnt[0], u), lerp(Y + 40, cnt[1], u)]; key = 1; } else hR = [lerp(cnt[0], xi + 35, mov(t, N1, N1 + 0.4)), lerp(cnt[1], Y + 57, mov(t, N1, N1 + 0.4))];
          if (t >= G1 && two) hL = [bagAt(t)[0], Y + 50];
          armD(Z, sL, hL, c, !coat); armD(Z, sR, hR, c, !coat); if (coat) { [[sL, hL], [sR, hR]].forEach(([a, b]) => { const L0 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / L0, (b[1] - a[1]) / L0]; Z.rbox(Math.round(b[0] - u[0] * 6) - 4, Math.round(b[1] - u[1] * 6) - 2, 8, 4, "#FFFFFF"); }); [hL, hR].forEach((h) => Z.rbox(Math.round(h[0]) - 4, Math.round(h[1]) - 3, 8, 7, SKN)); }
          if (key) { keyT(Z, hR[0] + 3, hR[1] + 6); Z.rbox(Math.round(hR[0]) - 4, Math.round(hR[1]) - 3, 8, 7, SKN); }
          if (two && t >= G0) { const b = bagAt(t); coins(Z, b[0], t < G1 ? b[1] : Y + 62); if (t >= G1 || t > G0 + 0.3) Z.rbox(Math.round(hL[0]) - 4, Math.round(hL[1]) - 3, 8, 7, SKN); }
        };
        if (out) { man(Zo); ell(Zo, Math.round(X) + 18, F, 23, 2, "#FFFFFF"); [[7, 98], [47, 92], [9, 62], [44, 58], [26, 56]].forEach(([a, b], i) => Zo.R(a, 50 + ((b - 50 + Math.floor(t0 * 11)) % 16) + (i > 1 ? 0 : 30), 2, 2, "#FFFFFF")); }
        { const w = Math.round(23 * (1 - op)); [[5, 0], [29, 1]].forEach(([x, i]) => { if (w < 2) return; const a = i ? 52 - w : 5; R(a, 47, w, F - 47, "rgba(210,232,250,0.35)"); R(i ? a : a + w - 1, 47, 1, F - 47, "#8FA9C8"); if (w > 14) { seg1(K, [a + 5, 66], [a + 11, 56], "#FFFFFF", 1); R(i ? a + 3 : a + w - 5, 86, 2, 12, OUTL); } }); }
        R(2, 44, 53, 3, "#6C8EF5"); R(2, 44, 3, F - 44, "#6C8EF5"); R(52, 44, 3, F - 44, "#6C8EF5"); R(1, 43, 55, 1, OUTL); R(1, 43, 1, F - 42, OUTL); R(55, 43, 1, F - 42, OUTL); R(5, 47, 47, 1, OUTL);
        /* two lockers: the first one is theirs */
        const lo = two ? mov(t, O0 + 0.1, O1 + 0.1) * (1 - mov(t, Q0 - 0.3, Q0)) : 0; R(84, 119, 48, 8, OUTL); R(85, 119, 46, 7, "#DCE5F2"); [86, 108].forEach((x, i) => { rbox(x, 50, 23, 70, "#A9D2FA"); if (i || lo < 0.1) { R(x + 1, 51, 21, 2, "#DCEEFF"); [58, 62, 66].forEach((y) => R(x + 6, y, 11, 2, "#6FA8E0")); } });
        rbox(126, 82, 3, 7, "#FFFFFF");
        if (lo >= 0.1) { rbox(86, 50, 23, 70, "#5E86C4"); R(88, 52, 19, 66, "#EAF3FC"); R(88, 74, 19, 2, OUTL); R(93, 78, 9, 1, "#8E9BB3"); if (t < C0) coatS(K, 97, 81); if (t < S0) boots(K, 97, 118); if (t < G0) coins(K, 98, 73); const w = Math.round(lerp(2, 17, lo)); poly(K, [[108, 50], [108 + w, 47], [108 + w, 122], [108, 119]], "#CFE6FC"); if (w > 10) [58, 62, 66].forEach((y) => R(112, y, w - 8, 2, "#6FA8E0")); }
        else { rbox(88, 84, 5, 8, "#FFFFFF"); R(90, 87, 1, 3, OUTL); if (!two || t < O0 + 0.2) { /* a sleeve that did not fit in */ poly(K, [[88, 97], [94, 96], [92, 112], [84, 112]], LLC); rbox(82, 110, 11, 5, "#FFFFFF"); R(88, 98, 3, 1, "#8F78E0"); } }
        /* the board for the keys, the desk with the small agent */
        rbox(137, 56, 25, 30, "#DDB98D"); R(138, 57, 23, 1, "#F2DDBD"); [143, 149, 155].forEach((x) => { R(x, 60, 1, 4, OUTL); R(x, 63, 2, 1, OUTL); });
        const g0 = two ? N1 - 0.1 : K1 - 0.1, gH = two ? HK : H1, AX = 180, AF = 108; let aL = [AX - 14, 94], kp = null;
        if ((!two && t > g0 - 0.5 && t < gH + 0.4) || (two && t > g0 - 0.5 && t < gH + 0.4)) { const a = mov(t, g0 - 0.5, g0), b = mov(t, g0 + 0.1, gH), c = mov(t, gH, gH + 0.4), tk = [152, 91], hk = [KH[0] + 4, KH[1] + 1]; aL = t < g0 + 0.1 ? [lerp(AX - 14, tk[0], a), lerp(94, tk[1], a)] : t < gH ? [lerp(tk[0], hk[0], b), lerp(tk[1], hk[1], b)] : [lerp(hk[0], AX - 14, c), lerp(hk[1], 94, c)]; if (t >= g0 + 0.1 && t < gH) kp = [aL[0] - 4, aL[1] + 1]; }
        if ((!two && t >= gH) || (two && t >= gH)) kp = [KH[0], KH[1] + 1];
        const aup = aL[1] < 84; robo(K, AX, AF, SK, { d: t < gH + 0.3 || two ? -2 : -2, happy: (two && t > HK + 0.2) || (!two && t > H1 && t < WA + 0.6), aR: two && t > X1 - 0.2 ? [AX + 15, 78 + Math.round(Math.sin(t * 9) * 2)] : undefined, aL: aup ? undefined : aL });
        rbox(140, 97, 59, 6, "#FFFFFF"); R(141, 98, 57, 1, "#EAF6FF"); rbox(143, 102, 53, 28, "#BFF0D8"); for (let i = 0; i < 4; i++) R(149 + i * 12, 106, 5, 20, "#DDF7EA");
        if (kp) keyT(K, kp[0], kp[1]); { const a = [AX - 9, AF - 15]; if (t > g0 - 0.5 && t < gH + 0.4) { seg1(K, a, aL, OUTL, 5); seg1(K, a, aL, SK.c, 3); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 3, OUTL); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 2, SK.l); } }
        if (!out) man(K);
        /* the coat and the boots fly over, at chest height and below */
        if (two && t >= C0 && t < C1) { const u = mov(t, C0, C1); coatS(K, lerp(97, X + 18, u), lerp(81, Y + 38, u)); } if (two && t >= S0 && t < S1) { const u = mov(t, S0, S1); boots(K, lerp(97, X + 18, u), lerp(118, F, u)); }
        if (two) [[C1, 40], [S1, 58]].forEach(([a, q]) => { if (t > a && t < a + 0.45) [[-6, -4], [42, -6], [-9, 6], [45, 5]].forEach(([i, j]) => star(K, X + i, Y + q + j - 4, "#8F78E0")); });
        /* everything rolls back */
        if (back) { const on = Math.floor(t0 * 6) % 3; [0, 1, 2].forEach((i) => poly(K, [[61 + i * 11, 18], [70 + i * 11, 10], [70 + i * 11, 26]], i === 2 - on ? BLU : "#DCE5FF")); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: PYL }).g, B = mpl(g, L.b, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, G1, Math.max(24, Math.round(bagAt(t)[0]) + 6) * 4, 143 * 4); popPut(B, t, HK + 0.1, 153 * 4, 48 * 4); };
      });
    },
  };
  /* a trapeze: beam points a and b, the bar between p and q */
  const swing = (K, a, b, p, q) => { [[a, p], [b, q]].forEach(([m, n]) => { seg1(K, m, n, "#7A5C44", 1); seg1(K, [m[0] + 1, m[1]], [n[0] + 1, n[1]], "#B98B62", 1); }); K.rbox(Math.round(p[0]) - 3, Math.round(p[1]) - 2, Math.round(q[0] - p[0]) + 7, 5, "#FFFFFF"); K.R(Math.round(p[0]) - 2, Math.round(p[1]) + 1, Math.round(q[0] - p[0]) + 5, 1, "#C9D3E4"); [p, q].forEach((m) => K.rbox(Math.round(m[0]) - 2, Math.round(m[1]) - 3, 5, 7, "#8FC3F7")); };
  SC.trapeze = {
    dur: 16, still: 6.7,
    build(svg, api) {
      const L = { a: "ClinePass", b: "another provider" };
      const n = "devQ", BY = 6, LN = 33, HW = 23, P1 = 38, P2 = 126, PR = 2.8, CC = 82, FP = 108, LX = 121, AX = 181;
      const RL = 2.8, CT = 4.2, HG = 5.1, LG = 8.6, B2 = 9.4, RE = 10.2, LD = 10.7, W0 = 11.3, W1 = 11.8, W2 = 12.7, W3 = 13.2, PI2 = Math.PI * 2;
      const yOf = (dx) => BY + Math.sqrt(LN * LN - dx * dx), sway = (t) => Math.sin((t - HG) * 3.2) * 2 * cl((t - HG) / 0.6);
      /* where the two bars are, by their middle */
      const c1 = (t) => t < CT ? P1 - 13 * Math.cos((PI2 * t) / PR) : t < HG ? lerp(51, CC - 27 - 19, mov(t, CT, HG)) : t < LG ? CC - 46 + sway(t) : P1 + lerp(CC - 46 + sway(LG) - P1, 0, cl((t - LG) / 0.5)) - 12 * Math.sin((PI2 * (t - LG)) / PR) * cl((t - LG) / 0.5) * Math.max(0.45, 1 - (t - LG) / 16);
      const c2 = (t) => t < RL ? P2 + 19 : t < CT ? P2 + 19 * Math.cos((PI2 * (t - RL)) / PR) : t < HG ? lerp(P2 - 19, CC + 46, mov(t, CT, HG)) : t < LG ? CC + 46 + sway(t) : t < RE ? lerp(CC + 46 + sway(LG), 143, mov(t, LG + 0.1, RE)) : P2 + 17 * Math.cos((PI2 * (t - RE)) / PR) * Math.max(0, 1 - (t - RE) / 4.5);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, b1 = c1(t), b2 = c2(t), y1 = yOf(b1 - P1), y2 = yOf(b2 - P2);
        /* the tent: yellow and white cloth, a garland, a sandy floor */
        for (let i = -9; i <= 9; i++) poly(K, [[100 + i * 5, -8], [100 + (i + 1) * 5, -8], [100 + (i + 1) * 21, 126], [100 + i * 21, 126]], i % 2 ? "#FFFFFF" : "#FFF3A8", null);
        R(0, 122, SW, 28, "#F7EBCF"); R(0, 122, SW, 1, "#DDC8A4"); for (let i = 0; i < 12; i++) R((i * 37) % 196, 128 + ((i * 7) % 20), 3, 1, "#EBD9B4");
        R(0, BY - 4, SW, 5, OUTL); R(0, BY - 3, SW, 3, "#DDB98D"); R(0, BY - 3, SW, 1, "#F2DDBD");
        [[BLU, 0], [MNT, 1], ["#B69CFF", 2]].forEach(([c, k]) => { for (let i = k; i < 25; i += 3) poly(K, [[i * 8 + 1, BY + 1], [i * 8 + 6, BY + 1], [i * 8 + 3, BY + 6]], c, null); });
        /* the big soft net */
        { const nx0 = 7, nx1 = 107, ny = 117, sag = (x) => Math.round(Math.sin(((x - nx0) / (nx1 - nx0)) * Math.PI) * 6); ell(K, 57, 143, 52, 3, SHD); [nx0, nx1].forEach((x) => { rbox(x - 2, ny - 4, 5, 32, "#8FC3F7"); R(x - 1, ny - 3, 1, 29, "#DCEEFF"); }); for (let x = nx0; x <= nx1; x++) { const s0 = sag(x); R(x, ny + s0, 1, 13, "rgba(191,224,250,0.55)"); if ((x - nx0) % 6 === 0) R(x, ny + s0, 1, 13, "#6FA8E0"); [3, 7].forEach((q) => R(x, ny + s0 + q, 1, 1, "#6FA8E0")); R(x, ny + s0 - 1, 1, 3, BLU); R(x, ny + s0 + 12, 1, 2, BLU); } }
        /* the platform */
        [122, 190].forEach((x) => { rbox(x, FP + 3, 6, 38, "#DDB98D"); R(x + 1, FP + 6, 1, 33, "#F2DDBD"); }); [122, 134].forEach((y) => { R(128, y, 62, 4, OUTL); R(128, y + 1, 62, 2, "#EBCFA3"); }); rbox(114, FP, 85, 6, BLU); R(115, FP + 1, 83, 1, "#A9BFFF"); for (let i = 0; i < 10; i++) poly(K, [[116 + i * 8, FP + 6], [123 + i * 8, FP + 6], [119.5 + i * 8, FP + 11]], i % 2 ? "#FFFFFF" : YLW);
        /* the two bars on their ropes */
        swing(K, [P2 - HW, BY], [P2 + HW, BY], [b2 - HW, y2], [b2 + HW, y2]); swing(K, [P1 - HW, BY], [P1 + HW, BY], [b1 - HW, y1], [b1 + HW, y1]);
        /* the small agent, with a long hook to fetch and send the second bar */
        { const bow = t > W0 && t < W3 ? mov(t, W0, W1) * (1 - mov(t, W2, W3)) : 0, dy = Math.round(bow * 6), hook = t < RL + 0.5, cheer = t > LD && t < W0 - 0.1, st = { d: -2, happy: t > HG && t < LG ? 0 : t > LD, aL: hook ? [AX - 18, FP - 20 - (t > RL ? Math.round(run1(t, RL, RL + 0.5) * 2) : 0)] : undefined }; ell(K, AX, FP + 1, 13, 1, SHD);
          if (hook) { const k = run1(t, RL, RL + 0.5), hx = b2 + HW - 2, top = t < RL ? [165, y2 + 1] : [165 - Math.sin(k * Math.PI) * 4, 39]; if (t < RL || k < 1) { seg1(K, [AX - 18, FP - 8], top, OUTL, 4); seg1(K, [AX - 18, FP - 8], top, "#DDB98D", 2); rbox(Math.round(top[0]) - 3, Math.round(top[1]) - 3, 7, 4, "#8E9BB3"); } }
          if (dy) { robo(clip(K, 0, FP - 20, SW, SH), AX, FP, SK, st); const Q = shft(clip(K, 0, 0, SW, FP), 0, dy); robo(clip(Q, 0, 0, SW, FP - 19), AX, FP, SK, Object.assign({}, st, { happy: 1 })); } else robo(K, AX, FP - (cheer ? Math.round(Math.abs(Math.sin((t - LD) * 9)) * 3) : 0), SK, st); }
        /* the developer in the sequin suit */
        const fl = t >= RE, land = mov(t, RE, LD);
        const C = t < CT ? b1 : t < HG ? lerp(51, CC, mov(t, CT - 0.05, HG)) : t < LG ? CC + sway(t) : t < B2 ? lerp(CC + sway(LG), c2(B2), mov(t, LG, B2)) : t < RE ? b2 : lerp(143, LX + 18, land);
        const one = t > CT && t < B2 ? mov(t, CT, HG) * (1 - mov(t, LG, B2)) : 0, bar = t < CT ? y1 : t < LG ? (y1 + y2) / 2 : y2;
        const Y = fl ? lerp(yOf(17) - 8, FP - 64, land) - Math.sin(land * Math.PI) * 5 : bar - 8 - one * 6, X = Math.round(C - 18), y = Math.round(Y);
        const kick = t > HG - 0.2 && t < LG + 0.2, bow = t > W0 && t < W3 ? mov(t, W0, W1) * (1 - mov(t, W2, W3)) : 0, dy = Math.round(bow * 7);
        /* the hands, each on its own bar */
        let hL, hR; if (t < CT - 0.35) { hL = [b1 - 20, y1]; hR = [b1 + 20, y1]; } else if (t < CT) { const u = mov(t, CT - 0.35, CT); hL = [b1 - 20, y1]; hR = [lerp(b1 + 20, b2 - 20, u), lerp(y1, y2, u)]; } else if (t < HG) { hL = [b1 + lerp(-20, 19, mov(t, CT, CT + 0.5)), y1]; hR = [b2 - 20, y2]; } else if (t < LG) { hL = [b1 + 19, y1]; hR = [b2 - 19, y2]; } else if (t < B2) { const u = mov(t, LG, B2); hR = [b2 + lerp(-19, 20, u), y2]; hL = [lerp(c1(LG) + 19, b2 - 20, u), lerp(yOf(c1(LG) - P1), y2, u) + Math.sin(u * Math.PI) * 10]; } else if (t < RE) { hL = [b2 - 20, y2]; hR = [b2 + 20, y2]; }
          else { const u = mov(t, RE, LD), v = mov(t, W0 - 0.2, W0 + 0.1), z = mov(t, W3, W3 + 0.4), up = [[X - 5, y + 20], [X + 38, y + 15]], dn = [[X + 1, y + 57], [X + 35, y + 57]], bl = [X + 1, y + 57], br = [X + 21, y + 48]; const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; hL = z > 0 ? mix(bl, up[0], z) : v > 0 ? mix(up[0], bl, v) : mix([124, 36], up[0], u); hR = z > 0 ? mix(br, dn[1], z) : v > 0 ? mix(up[1], br, v) : mix([162, 36], up[1], u); }
        const sL = [X + 6, y + 42], sR = [X + 30, y + 42], slv = BLU, air = !fl || land < 1;
        const arm = (a, b) => { seg1(K, a, b, OUTL, 7); seg1(K, a, b, slv, 5); }, spark = (Z, pts) => pts.forEach(([a, b], i) => { if ((Math.floor(t * 4) + i) % 3) Z.R(X + a, y + b, 1, 1, "#FFFFFF"); else Z.R(X + a, y + b, 2, 1, "#DCEEFF"); });
        /* legs in the air: they swing, and kick while both bars are held */
        if (air) { const w = kick ? t * 8 : t * 2.2, a = kick ? 5 : 2, sw = t < CT ? Math.round(Math.sin((PI2 * t) / PR) * -4) : 0; [[13, 0], [23, 1]].forEach(([h, k]) => { const q = Math.sin(w + k * Math.PI), kn = [X + h + (k ? 2 : -2) * (kick ? 1 : 0) + sw * 0.5, y + 56 - (kick ? Math.max(0, q) * 2 : 0)], ft0 = [X + h + (k ? 1 : -1) * (kick ? 2 + q * a : 0) + sw, y + 62 - (kick ? Math.max(0, q) * 4 : 0)]; [[OUTL, 9], [BLU, 7]].forEach(([c, z]) => { seg1(K, [X + h, y + 50], kn, c, z); seg1(K, kn, ft0, c, z); }); rbox(Math.round(ft0[0]) - 5, Math.round(ft0[1]) - 1, 10, 5, "#FFFFFF"); K.R(Math.round(kn[0]) - 1, Math.round(kn[1]) - 2, 2, 1, "#DCEEFF"); }); }
        else ell(K, X + 18, FP + 1, 17, 1, SHD);
        const m = t > CT - 0.3 && t < HG + 0.3 ? 2 : 1, d = t < CT ? 1 : t < LG ? (Math.floor((t - HG) / 0.9) % 2 ? -1 : 1) : t < W0 ? 1 : t < W3 ? 0 : 1, body = [[9, 40], [13, 44], [24, 41], [21, 46], [27, 47], [10, 48], [15, 39]];
        if (air) { arm(sL, hL); arm(sR, hR); hand(K, n, hL); dev(K, n, X, y, { d, m, rows: 25 }); R(X + 9, y + 49, 18, 3, BLU); spark(K, body); if (t < CT || t > CT + 0.45) hand(K, n, hL); hand(K, n, hR); }
        else if (dy) { const Z = clip(K, 0, y + 36, SW, SH); dev(Z, n, X, y, {}); spark(Z, body.concat([[11, 54], [22, 58], [13, 60], [23, 53]])); const Q = clip(shft(K, 0, dy), 0, 0, SW, y + 36); dev(Q, n, X, y, { d: 0, m: 1 }); armW(K, n, [sL[0] - 1, sL[1] + 3], hL); arm2(K, n, [sR[0] + 1, sR[1] + 3], [X + 34, y + 53], hR); }
        else { const low = hL[1] > y + 40, lowR = hR[1] > y + 40; if (!low) arm(sL, hL); if (!lowR) arm(sR, hR); dev(K, n, X, y, { d, m }); spark(K, body.concat([[11, 54], [22, 58], [13, 60], [23, 53]])); rbox(X + 7, FP - 4, 11, 5, "#FFFFFF"); rbox(X + 18, FP - 4, 11, 5, "#FFFFFF"); if (low) armW(K, n, [sL[0] - 1, sL[1] + 3], hL); else hand(K, n, hL); if (lowR) armW(K, n, [sR[0] + 1, sR[1] + 3], hR); else hand(K, n, hR); }
        if (t > LD && t < LD + 0.6) [[-7, -6], [40, -5], [-10, -14], [41, -13]].forEach(([a, b]) => star(K, X + a, FP + b, "#6C8EF5"));
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: PYL }).g, B = mpl(g, L.b, { size: 20, fill: MNL }).g;
        return (t) => { const lab = (G, a, c, p) => { const k = 0.5, x = lerp(p, c(t), k); popPut(G, t, a, x * 4, 21 * 4); }; lab(A, 0.4, c1, P1); lab(B, 1.4, c2, P2); };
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
