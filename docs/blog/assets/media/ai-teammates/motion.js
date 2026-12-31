/* Bright coded scenes for "Are AI teammates better than tools?". Vanilla JS, no library.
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
  const YLW = "#FFDF45", YLD = "#DDBF3A", YLL = "#FFF6BF", MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", GLS = "#EAF6FF";
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot, coat dresses it in white, sit puts it on the floor, strain screws up its eyes */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0, coat = 0, sit = 0, strain = 0, na = 0 } = o; cx = Math.round(cx); foot = Math.round(foot); const B = coat ? "#FFFFFF" : C.c;
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, B, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, coat ? C.c : C.l); };
    if (!sit) [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; if (!na) { if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR); }
    rbox(cx - 10, foot - 21, 21, 16, B); R(cx - 9, foot - 20, 19, 1, coat ? "#FFFFFF" : C.l);
    if (coat) { R(cx, foot - 19, 1, 14, "#C3CCDA"); [[-4, 3], [3, 4]].forEach(([a, h]) => R(cx + a - 1, foot - 20, 3, h, C.c)); R(cx + 3, foot - 13, 5, 4, "#C3CCDA"); R(cx + 4, foot - 12, 3, 2, "#EEF2F8"); }
    if (sit) [cx - 6, cx + 6].forEach((x) => { pxDisc(K, x, foot - 4, 5, OUTL); pxDisc(K, x, foot - 4, 4, C.c); pxDisc(K, x, foot - 4, 2, C.l); });
    R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, YLW);
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, YLW)); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x, i) => { if (strain) { const m = i ? -1 : 1, q = i ? x + 2 : x; [[0, 0], [1, 1], [2, 2], [1, 3], [0, 4]].forEach(([a, b]) => P(q + a * m, foot - 35 + b, OUTL)); } else if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (strain) { R(cx - 3 + d, foot - 28, 7, 4, OUTL); R(cx - 2 + d, foot - 27, 5, 2, "#FFFFFF"); P(cx + d, foot - 27, "#C3CCDA"); P(cx + d, foot - 26, "#C3CCDA"); } else if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const turn2 = (c, a) => (x, y) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)];
  const rr = (K, c, w, h, a, r, fill, line = OUTL) => { const q = turn2(c, a), P0 = []; [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([i, j, d]) => { for (let k = 0; k <= 4; k++) { const z = ((d + k * 22.5) * Math.PI) / 180; P0.push(q(i * (w / 2 - r) + Math.cos(z) * r, j * (h / 2 - r) + Math.sin(z) * r)); } }); poly(K, P0, fill, line); };
  const tube = (K, pts, w, c, l) => { [[OUTL, w + 2], [c, w]].forEach(([k, q]) => { for (let i = 0; i + 1 < pts.length; i++) { seg1(K, pts[i], pts[i + 1], k, q); } }); if (l) for (let i = 0; i + 1 < pts.length; i++) seg1(K, [pts[i][0] - 1, pts[i][1] - Math.floor(w / 4)], [pts[i + 1][0] - 1, pts[i + 1][1] - Math.floor(w / 4)], l, Math.max(1, Math.floor(w / 5))); };
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* round shapes that belong together, with one line round all of them: [x, y, rx, ry] */
  const lump = (K, E, c) => { E.forEach(([x, y, a, b]) => ell(K, Math.round(x), Math.round(y), a + 1, b + 1, OUTL)); E.forEach(([x, y, a, b]) => ell(K, Math.round(x), Math.round(y), a, b, c)); };
  const puff = (K, x, y, r, c = "#FFFFFF") => { if (r > 0) { pxDisc(K, Math.round(x), Math.round(y), Math.round(r) + 1, "#C9CFDC"); pxDisc(K, Math.round(x), Math.round(y), Math.round(r), c); } };
  const plus = (K, x, y, c = "#6C8EF5") => { x = Math.round(x); y = Math.round(y); K.R(x, y - 2, 1, 5, c); K.R(x - 2, y, 5, 1, c); K.P(x, y, "#FFFFFF"); };
  /* the same painter, moved to the side */
  const slide = (K, dx, dy = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x + dx, y + dy, w, h, this.fillStyle); } });
  /* the hand of an agent, on top of what it holds */
  const limb1 = (K, h) => { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); };
  /* the painter turned by quarter turns, or mirrored */
  const turnP = (K, cx, cy, q, m = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { let a = x - cx, b = y - cy, c = w, d = h; for (let i = 0; i < q; i++) { const n = [-(b + d), a, d, c]; a = n[0]; b = n[1]; c = n[2]; d = n[3]; } if (m) a = -(a + c); K.R(cx + a, cy + b, c, d, this.fillStyle); } });
  /* leans what it paints to the side, more the higher it is over f */
  const leanP = (K, f, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round(Math.max(0, f - y - j) * k), y + j, w, 1, this.fillStyle); } });
  /* tilts what it paints round cx */
  const tiltP = (K, cx, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let i = 0; i < w; i++) K.R(x + i, y + Math.round((x + i - cx) * k), 1, h, this.fillStyle); } });
  /* the grown up people of this page, in their own clothes */
  const wear = (key, from, m) => { const p = CAST[from].p.slice(); Object.keys(m).forEach((i) => (p[+i] = m[i])); CAST[key] = { r: CAST[from].r, p }; };
  wear("oscB", "oscar", { 11: "#8FC3F7", 12: "#6FA3DC" });
  wear("angM", "angela", { 12: "#7FD8AE", 13: "#5FC296", 14: "#FFFFFF" });
  wear("kelL", "kelly", { 14: "#CDB8FF", 15: "#E6DEFF", 16: "#A58BEF" });
  wear("jimM", "jim", { 10: "#BFF0D8", 11: "#5FC296", 12: "#7FD8AE" });
  wear("pamB", "pam", { 14: "#A9C6F0", 15: "#7FA6E0" });
  const MA = { c: "#7FD8AE", l: "#DDF7EA" };
  /* a very small agent: 15 wide, 28 high with its aerial */
  const mini = (K, cx, f, C, o = {}) => { cx = Math.round(cx); f = Math.round(f); const { R, P, rbox } = K, { d = 0, step = 0, aL, aR, happy = 0, phones = 0, legs = 1 } = o;
    const limb = (k, to) => { const a = [cx + k * 4, f - 8], b = to || [cx + k * 7, f - 5]; seg1(K, a, b, OUTL, 3); seg1(K, a, b, C.c, 1); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 1, C.l); };
    if (legs) [cx - 5, cx + 1].forEach((x, i) => rbox(x, f - 4 - (step === i + 1 ? 2 : 0), 5, 4, C.c)); const hi = (q) => q && q[1] < f - 16; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR); rbox(cx - 5, f - 11, 11, 8, C.c);
    R(cx, f - 25, 1, 3, OUTL); pxDisc(K, cx, f - 26, 2, OUTL); R(cx - 1, f - 27, 3, 3, YLW); rbox(cx - 8, f - 23, 17, 14, C.c); R(cx - 7, f - 22, 15, 1, C.l); rbox(cx - 6, f - 20, 13, 9, "#FFFFFF", "#FFFFFF");
    [cx - 3 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, f - 16, OUTL); P(x, f - 17, OUTL); P(x + 1, f - 16, OUTL); } else R(x - 1, f - 18, 2, 3, OUTL); }); R(cx - 1 + d, f - 13, 3, 1, OUTL); P(cx - 2 + d, f - 14, OUTL); P(cx + 2 + d, f - 14, OUTL);
    if (phones) { const H = [[cx - 9, f - 17], [cx - 8, f - 23], [cx - 3, f - 26], [cx + 3, f - 26], [cx + 8, f - 23], [cx + 9, f - 17]]; tube(K, H, 1, "#B69CFF"); [cx - 12, cx + 8].forEach((x) => rbox(x, f - 20, 5, 9, "#B69CFF")); }
    if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR); };
  /* small even waves in place of writing */
  const waves = (K, x, y, w, c = "#8E9BB3") => { for (let i = 0; i < w; i++) K.R(Math.round(x) + i, Math.round(y) + [0, 1, 2, 1][i % 4], 1, 1, c); };
  /* the right half as a mirror picture of the left half */
  const flip = (K, m) => turnP(K, m, 0, 0, 1);
  const CATC = { b: "#CBC6D8", s: "#9F98B4", w: "#FFFFFF", e: "#F2B8C6", n: "#E89BB0", l: OUTL };
  /* the fat office cat from the front, s is its size, d turns the face */
  const cat = (K, cx, f, s = 1, o = {}) => {
    const { d = 0, eyes = 1, tail = 0, C = CATC, stripes = 1, plain = 0 } = o, lumpL = (E, c) => { E.forEach(([x, y, a, b]) => ell(K, x, y, a + 1, b + 1, C.l)); E.forEach(([x, y, a, b]) => ell(K, x, y, a, b, c)); }, X = (v) => Math.round(cx + v * s), Y = (v) => Math.round(f + v * s), r = (v) => Math.max(1, Math.round(v * s)), E = (x, y, a, b, c) => ell(K, X(x), Y(y), r(a), r(b), c);
    const T = spline([[X(14), Y(-4)], [X(24), Y(-3)], [X(27), Y(-12)], [X(23 + tail), Y(-20)]]), tw = Math.max(2, r(5)); T.forEach((p) => K.R(Math.round(p[0] - tw / 2) - 1, Math.round(p[1] - tw / 2) - 1, tw + 2, tw + 2, C.l)); T.forEach((p, i) => K.R(Math.round(p[0] - tw / 2), Math.round(p[1] - tw / 2), tw, tw, stripes && Math.floor(i / Math.max(3, 6 * s)) % 3 === 2 ? C.s : C.b));
    const h = d * s * 2, ear = (k) => poly(K, [[X(k * 13) + h, Y(-37)], [X(k * 11) + h, Y(-50)], [X(k * 3) + h, Y(-44)]], C.b, C.l);
    lumpL([[X(0), Y(-13), r(19), r(13)], [X(0), Y(-24), r(14), r(10)]], C.b); if (!plain) E(0, -11, 11, 10, C.w); ear(-1); ear(1); lumpL([[X(0) + h, Y(-35), r(15), r(11)]], C.b); if (s > 0.8) [-1, 1].forEach((k) => poly(K, [[X(k * 11) + h, Y(-41)], [X(k * 10) + h, Y(-46)], [X(k * 6) + h, Y(-43)]], C.e, null));
    if (stripes) { [-5, 0, 5].forEach((x, i) => K.R(X(x) + h, Y(-46), r(2), r(i === 1 ? 6 : 4), C.s)); [-1, 1].forEach((k) => [-17, -12].forEach((y) => K.R(k > 0 ? X(13) : X(-18), Y(y), r(5), r(2), C.s))); }
    ell(K, X(0) + h + Math.round(d), Y(-30), r(7), r(4), C.w); K.R(X(-1) + h + Math.round(d), Y(-33), r(3), r(2), C.n); if (s > 0.8) { K.R(X(0) + h + d, Y(-31), 1, 2, C.l); [[-3, -29], [-2, -28], [-1, -28], [1, -28], [2, -28], [3, -29]].forEach(([a, b]) => K.P(X(a) + h + d, Y(b), C.l)); } else K.R(X(-2) + h, Y(-29), r(5), 1, C.l);
    [-8, 5].forEach((x) => { const a = X(x) + h + d, b = Y(-37); if (eyes === 1) { K.R(a, b, r(5), 1, C.l); K.R(a + r(1), b + 1, r(3), 2, C.l); } else if (eyes === 2) { K.R(a, b - 2, r(5), r(5), C.l); K.R(a + (d < 0 ? 0 : d > 0 ? r(3) : r(1)), b - 1, 2, 2, "#FFFFFF"); } else K.R(a, b + 1, r(5), 1, C.l); });
    [-8, 8].forEach((x) => { E(x, -3, 7, 4, C.l); ell(K, X(x), Y(-3), r(6), r(3), C.w); });
  };
  /* the same cat asleep, rolled up: 34 wide, 18 high */
  const catNap = (K, cx, f, o = {}) => { cx = Math.round(cx); f = Math.round(f); const C = CATC, br = o.br || 0; const T = spline([[cx + 13, f - 6], [cx + 17, f - 2], [cx + 6, f - 2], [cx - 2, f - 2]]);
    lump(K, [[cx + 3, f - 7 - br, 13, 7 + br]], C.b); [2, 7, 12].forEach((x) => K.R(cx + x, f - 14 - br * 2, 2, 5, C.s)); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 4) % 3 === 2 ? C.s : C.b));
    const hx = cx - 9, hy = f - 7; [-1, 1].forEach((k) => poly(K, [[hx + k * 7, hy - 2], [hx + k * 6, hy - 10], [hx + k, hy - 6]], C.b)); lump(K, [[hx, hy, 8, 6]], C.b); [-3, 0, 3].forEach((x) => K.R(hx + x, hy - 6, 1, 3, C.s)); ell(K, hx, hy + 3, 4, 2, C.w); K.R(hx - 1, hy + 1, 2, 1, C.n); [-5, 2].forEach((x) => { K.R(hx + x, hy, 3, 1, OUTL); K.P(hx + x - 1 + (x > 0 ? 4 : 0), hy - 1, OUTL); }); };
  /* a chat: a white speech bubble with grey waves. face gives it eyes, happy closes them, legs lets it stand on two feet */
  const bub = (K, cx, cy, w, h, o = {}) => {
    cx = Math.round(cx); cy = Math.round(cy); const { R, P } = K, { face = 0, d = 0, up = 0, lines = 2, tail = -1, happy = 0, step = 0, legs = 0, mouth = 0 } = o, x = cx - Math.floor(w / 2), y = cy - Math.floor(h / 2), tx = cx + tail * Math.round(w * 0.26), W = o.tint || "#FFFFFF";
    if (legs) [[-4, 1], [4, 2]].forEach(([a, k]) => { const f = y + h + legs - (step === k ? 2 : 0); R(cx + a, y + h - 1, 2, f - y - h, OUTL); K.rbox(cx + a - 2, f - 2, 7, 4, YLW); });
    if (tail) poly(K, [[tx - 3, y + h - 2], [tx + 3, y + h - 2], [tx + tail * 3, y + h + 4]], W);
    R(x + 2, y, w - 4, h, OUTL); R(x, y + 2, w, h - 4, OUTL); R(x + 1, y + 1, w - 2, h - 2, OUTL); R(x + 2, y + 1, w - 4, h - 2, W); R(x + 1, y + 2, w - 2, h - 4, W); if (tail) R(tx - 2, y + h - 1, 5, 1, W);
    if (face) { const e = cy - Math.max(1, Math.floor(h * 0.12)); [-4, 3].forEach((a) => { if (happy) { P(cx + a + d - 1, e, OUTL); P(cx + a + d, e - 1, OUTL); P(cx + a + d + 1, e - 1, OUTL); P(cx + a + d + 2, e, OUTL); } else { R(cx + a + d, e - 2 - up, 2, 3, OUTL); } }); if (mouth) { R(cx - 2 + d, e + 3, 4, 1, OUTL); P(cx - 3 + d, e + 2, OUTL); P(cx + 2 + d, e + 2, OUTL); } if (lines && h > 17) waves(K, x + 5, cy + Math.floor(h * 0.24), w - 11, "#A9AFBF"); }
    else for (let i = 0; i < lines; i++) waves(K, x + 4, y + 3 + i * 4, i === lines - 1 && lines > 1 ? Math.floor((w - 8) * 0.6) : w - 8, "#A9AFBF");
  };
  /* a cast member at four times the size: a friendly giant. The corners are smoothed twice */
  const quad = (K, n, x, y, rows = 32) => {
    let g = []; for (let j = 0; j < rows; j++) { g.push([]); for (let i = 0; i < 18; i++) { const c = CAST[n].r[j] && CAST[n].r[j][i]; g[j].push(!c || c === "." ? "" : tint(n, i, j)); } }
    for (let z = 0; z < 2; z++) { const o = [], at = (i, j) => (g[j] && g[j][i]) || ""; for (let j = 0; j < g.length; j++) { const u = [], v = []; for (let i = 0; i < g[j].length; i++) { const p = at(i, j), a = at(i, j - 1), b = at(i + 1, j), c = at(i - 1, j), d = at(i, j + 1); u.push(c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p); v.push(d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p); } o.push(u, v); } g = o; }
    g.forEach((r, j) => { for (let i = 0; i < r.length; ) { let k = i; while (k < r.length && r[k] === r[i]) k++; if (r[i]) K.R(x + i, y + j, k - i, 1, r[i]); i = k; } });
  };
  /* only the outline of a shape */
  const rim = (K, pts) => pts.forEach((p, i) => seg1(K, p, pts[(i + 1) % pts.length], OUTL));
  /* a sheet of paper with waves on it */
  const paper = (K, x, y, w, h, c = "#FFFFFF", l = "#A9AFBF") => { x = Math.round(x); y = Math.round(y); K.rbox(x, y, w, h, c); for (let q = y + 3; q < y + h - 3; q += 4) waves(K, x + 3, q, w - 6, l); };
  /* a question mark, 5 wide and 8 high */
  const askM = (K, x, y, c = "#4E6FD0", s = 1) => { x = Math.round(x); y = Math.round(y); [[1, 0, 3, 1], [0, 1, 2, 1], [3, 1, 2, 2], [2, 3, 2, 1], [2, 4, 1, 1], [2, 6, 1, 1]].forEach(([a, b, w, h]) => K.R(x + a * s, y + b * s, w * s, h * s, c)); };
  /* a painter that makes everything smaller or larger round one point */
  const zoomP = (K, cx, cy, kx, ky = kx) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.round(cx + (x - cx) * kx), b = Math.round(cy + (y - cy) * ky), c = Math.round(cx + (x + w - cx) * kx), d = Math.round(cy + (y + h - cy) * ky); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* one arm of an agent, drawn by hand: k is the side, h the hand */
  const rArm = (K, cx, f, k, h, C) => { const q = [Math.round(cx) + k * 9, Math.round(f) - 15]; seg1(K, q, h, OUTL, 5); seg1(K, q, h, C.c, 3); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, C.l); };
  const mugE = (K, x, f, c) => { x = Math.round(x); f = Math.round(f); K.rbox(x + 2, f - 7, 4, 5, "#FFFFFF"); K.rbox(x - 4, f - 9, 8, 9, c); K.R(x - 3, f - 8, 6, 1, "#FFFFFF"); K.R(x - 2, f - 5, 1, 3, "#FFFFFF"); };
  const bush = (K, x, f, c = "#CDB8FF", s = 1) => { [[-6, -19, 5, 4], [6, -21, 5, 4], [0, -26, 5, 5], [0, -17, 5, 4]].forEach(([a, b, p, q]) => { ell(K, Math.round(x + a * s), Math.round(f + b * s), p + 1, q + 1, OUTL); }); [[-6, -19, 5, 4], [6, -21, 5, 4], [0, -26, 5, 5], [0, -17, 5, 4]].forEach(([a, b, p, q]) => { ell(K, Math.round(x + a * s), Math.round(f + b * s), p, q, "#7FD8AE"); K.R(Math.round(x + a * s) - 2, Math.round(f + b * s) - 2, 3, 1, "#BFF0D8"); }); poly(K, [[x - 7, f - 11], [x + 7, f - 11], [x + 5, f], [x - 5, f]], c); };
  const DG = "#F0CF94", DL = "#FBE9C6", DE = "#A37853";
  const dogF = (K, x, f, k, ex, tl) => { x = Math.round(x); f = Math.round(f); const { rbox } = K; { const w = Math.sin(tl) * 3, p = spline([[x + 7, f - 3], [x + 13, f - 5], [x + 15 + w, f - 10]]); [[OUTL, 2], [DG, 1]].forEach(([c, r]) => p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), r, c))); }
    ell(K, x, f - 8, 10, 8, OUTL); K.R(x - 9, f - 7, 19, 7, OUTL); ell(K, x, f - 8, 9, 7, DG); K.R(x - 8, f - 7, 17, 6, DG); ell(K, x, f - 9, 4, 6, DL); [x - 7, x + 1].forEach((q) => rbox(q, f - 5, 7, 5, DL)); K.rbox(x - 6, f - 17, 13, 4, BLU);
    const T = tiltP(K, x, k), h = f - 25; [x - 13, x + 8].forEach((q) => T.rbox(q, h - 6, 6, 14, DE)); T.rbox(x - 9, h - 8, 19, 17, DG); T.R(x - 7, h - 7, 15, 1, DL); T.rbox(x - 5, h + 1, 11, 7, DL, DL); T.rbox(x - 2, h, 5, 4, OUTL); T.R(x, h + 4, 1, 2, OUTL); T.R(x - 2, h + 6, 5, 1, OUTL);
    [x - 6, x + 4].forEach((q) => { T.R(q, h - 4, 3, 4, "#FFFFFF"); T.R(q + ex, h - 4, 2, 3, OUTL); }); T.R(x - 6, h - 6, 3, 1, DE); T.R(x + 4, h - 7, 3, 1, DE); };
  /* a cast member at the size of the drawing, 18 wide and 32 high */
  const small = (K, n, x, y, o = {}) => { x = Math.round(x); y = Math.round(y); const c0 = CAST[n]; for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) { const c = c0.r[j] && c0.r[j][i]; if (c && c !== ".") K.P(x + i, y + j, tint(n, i, j)); } const sl = tint(n, 6, 21), sk = tint(n, 8, 10); [[-1, o.aL || [x + 1, y + 28], [x + 3, y + 22]], [1, o.aR || [x + 16, y + 28], [x + 15, y + 22]]].forEach(([k, h, q]) => { seg1(K, q, h, OUTL, 4); seg1(K, q, h, sl, 2); K.R(Math.round(h[0]) - 2, Math.round(h[1]) - 2, 4, 4, OUTL); K.R(Math.round(h[0]) - 1, Math.round(h[1]) - 1, 2, 2, sk); }); };
  /* people behind a table: the head can move on its own. dy lowers it, shut closes the eyes, sq screws them up */
  const headP = (K, n, x, y, o = {}) => { const { dx = 0, dy = 0, d = 0, up = 0, shut = 0, sq = 0, wide = 0 } = o, H = slide(K, Math.round(dx), Math.round(dy)), sk = tint(n, 8, 10); fig(clip(H, x - 4, y - 4, x + 42, y + 39), n, x, y, d, up); [5, 10].forEach((c, i) => { const a = x + c * 2; if (shut || (o.one && i)) { H.R(a, y + 17, 4, 4, sk); H.R(a, y + 19, 4, 1, OUTL); } else if (sq) { H.R(a, y + 17, 5, 4, sk); const m = i ? -1 : 1, z = i ? a + 3 : a; [[0, 0], [1, 1], [2, 1], [1, 2], [0, 3]].forEach(([u, v]) => H.P(z + u * m, y + 17 + v, OUTL)); } else if (wide) { H.R(a, y + 17, 4, 4, "#FAF8F4"); H.R(a + 1 + (d > 0 ? 1 : d < 0 ? -1 : 0), y + 18, 2, 2, OUTL); } }); if (o.smile) smile(H, n, x, y); if (o.ah) { H.R(x + 10, y + 25, 16, 7, sk); H.rbox(x + 13, y + 25, 10, 8, "#9E5650"); } };
  const bust = (K, n, x, y, o = {}) => { const k = o.lean || 0, B = k ? leanP(K, y + 64, k) : K; fig(clip(B, x - 4, y + 38, x + 42, 400), n, x, y); for (let j = Math.round(o.dy || 0); j < 0; j++) fig(clip(slide(B, 0, j), x - 4, y + 38, x + 42, y + 39), n, x, y); headP(K, n, x, y, k ? Object.assign({}, o, { dx: (o.dx || 0) + Math.round(26 * k) }) : o); };
  const bump = (t, a, h = 5, l = 0.5) => (t > a && t < a + 2 * l ? Math.abs(Math.sin((Math.PI * (t - a)) / l)) * h : 0);
  const pencil = (K, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, YLW, 3); const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / n, (b[1] - a[1]) / n]; seg1(K, a, [a[0] + u[0] * 2, a[1] + u[1] * 2], "#F7C6DD", 3); seg1(K, [b[0] - u[0], b[1] - u[1]], b, OUTL, 1); };
  const cup = (K, x, f) => { x = Math.round(x); f = Math.round(f); poly(K, [[x - 5, f - 12], [x + 5, f - 12], [x + 3, f], [x - 3, f]], "#FFFFFF"); K.R(x - 3, f - 7, 7, 3, "#A6E6C8"); K.R(x - 4, f - 11, 9, 1, "#E3E7EE"); };
  wear("stanG", "stanley", { 12: "#A6E6C8", 13: "#7FD8AE", 14: "#FFFFFF" });
  /* shared by the pictures of this page */
  const winS = (K, x, y, w, h) => { K.rbox(x, y, w, h, "#FFFFFF"); K.vgrad(x + 3, y + 3, w - 6, h - 6, "#BFE3FA", "#F4FBFF", 4); const D = clip(K, x + 3, y + 3, x + w - 3, y + h - 3); pxDisc(D, x + 14, y + 13, 7, YLL); pxDisc(D, x + 14, y + 13, 5, YLW); ell(D, x + w - 16, y + h, 20, 8, "#BFEBCB"); K.R(x + Math.floor(w / 2) - 1, y + 2, 2, h - 4, "#FFFFFF"); };
  const sunC = (K, x, y, r) => { pxDisc(K, x, y, r + 2, YLL); pxDisc(K, x, y, r, YLW); };
  const cloudS = (K, x, y) => { ell(K, x, y, 11, 3, "#FFFFFF"); ell(K, x + 4, y - 3, 6, 4, "#FFFFFF"); };
  /* a standing person with legs and shoes; f is the ground */
  const stand = (K, n, X, f, o = {}) => { const Y = f - 71; [X + 6, X + 20].forEach((x, i) => { const l = o.step === i + 1 ? 3 : 0; K.rbox(x, Y + 58, 11, 10 - l, o.pants || "#363846"); if (!o.bare) K.rbox(x - 1, Y + 66 - l, 13, 6, "#6C8EF5"); }); bust(K, n, X, Y, o); return Y; };
  /* a sitting person: X, top of the head Y, seat line s, ground f */
  const sitP = (K, n, X, Y, s, f, o = {}) => { bust(clip(K, 0, 0, 400, s + 4), n, X, Y, o); [X + 5, X + 20].forEach((x) => { K.rbox(x, s, 11, f - s - 5, o.pants || "#363846"); K.rbox(x - 1, f - 7, 14, 6, "#6C8EF5"); }); };
  const barsT = (K, x, y, w, n, c = "#A9AFBF", g = 3) => { for (let i = 0; i < n; i++) K.R(Math.round(x), Math.round(y) + i * g, i === n - 1 && n > 1 ? Math.round(w * 0.6) : w, 1, c); };

  const rest = (K, n, X, Y, k) => armW(K, n, [X + (k < 0 ? 5 : 31), Y + 46], [X + (k < 0 ? 1 : 35), Y + 57]);
  const frm = (K, x, y, w, h, c = OUTL) => { K.R(x + 1, y, w - 2, 1, c); K.R(x + 1, y + h - 1, w - 2, 1, c); K.R(x, y + 1, 1, h - 2, c); K.R(x + w - 1, y + 1, 1, h - 2, c); };
  wear("ryanW", "ryan", { 10: "#FFFFFF", 11: "#C9CFDC", 12: "#FFFFFF", 13: "#EEF2F8", 14: "#EEF2F8", 15: "#C9CFDC" });
  wear("jimL", "jim", { 10: "#DCCDFF", 11: "#A58BEF", 12: "#CDB8FF" });
  const rArm2 = (K, cx, f, k, e, h, C = SK) => { const q = [Math.round(cx) + k * 9, Math.round(f) - 15]; [[OUTL, 5], [C.c, 3]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, C.l); };
  const platF = (K, x, y, food = 1) => { x = Math.round(x); y = Math.round(y); if (food) { lump(K, [[x - 2, y - 4, 6, 4], [x + 3, y - 3, 4, 3]], "#FFE27A"); [[-5, -5], [0, -7], [3, -4]].forEach(([a, b]) => K.R(x + a, y + b, 3, 1, "#DDBF3A")); K.R(x - 1, y - 3, 2, 2, "#7FD8AE"); K.R(x + 4, y - 5, 2, 2, "#7FD8AE"); K.R(x - 5, y - 2, 2, 2, "#CDB8FF"); } ell(K, x, y + 1, 11, 2, OUTL); ell(K, x, y + 1, 10, 1, "#FFFFFF"); K.R(x - 9, y, 19, 1, "#EEF2F8"); };
  const forkF = (K, a, b) => { seg1(K, a, b, OUTL, 3); seg1(K, a, b, "#C9CFDC", 1); const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / n, (b[1] - a[1]) / n], v = [-u[1], u[0]]; [-2, 0, 2].forEach((k) => seg1(K, [b[0] + v[0] * k, b[1] + v[1] * k], [b[0] + v[0] * k + u[0] * 4, b[1] + v[1] * k + u[1] * 4], OUTL)); seg1(K, [b[0] - v[0] * 2, b[1] - v[1] * 2], [b[0] + v[0] * 2, b[1] + v[1] * 2], OUTL); };

  /* light bulbs of every shape; y is the middle of the glass */
  const bulbK = (K, x, y, k, c, gl = 1) => { const { R, rbox } = K, base = (h, w = 3) => { rbox(x - w + 1, y + h, w * 2 - 1, 5, "#A9B4C8"); R(x - w + 2, y + h + 2, w * 2 - 3, 1, "#DDE4EE"); }, shine = (a, b) => R(x + a, y + b, 2, 2, "#FFFFFF"); if (gl) { const g = [9, 5, 9, 9, 9, 8, 8, 9][k]; pxDisc(K, x, y, g, YLL); }
    if (k === 0) { base(4); lump(K, [[x, y, 6, 6]], c); shine(-3, -3); }
    if (k === 1) { base(2, 2); lump(K, [[x, y, 2, 2]], c); }
    if (k === 2) { base(6); lump(K, [[x, y - 2, 3, 7]], c); shine(-2, -6); }
    if (k === 3) { base(5); const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 4 : 9; p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } poly(K, p, c); shine(-1, -3); }
    if (k === 4) { base(5); rbox(x - 6, y - 6, 12, 12, c); shine(-4, -4); }
    if (k === 5) { base(5); lump(K, [[x, y + 2, 5, 4], [x, y - 3, 3, 4]], c); shine(-2, -4); }
    if (k === 6) { base(4); poly(K, [[x, y - 9], [x + 5, y], [x + 4, y + 5], [x - 4, y + 5], [x - 5, y]], c); shine(-1, -3); }
    if (k === 7) { base(5); [-4, 0, 4].forEach((b) => rbox(x - 6, y + b - 2, 12, 5, c)); [-4, 0, 4].forEach((b) => R(x - 4, y + b - 1, 3, 1, "#FFFFFF")); } };
  const potato = (K, x, y) => { x = Math.round(x); y = Math.round(y); lump(K, [[x - 3, y + 1, 7, 5], [x + 4, y - 2, 6, 5], [x, y - 1, 6, 5]], "#FFDF7A"); [[-6, 1], [1, -3], [6, 0], [-1, 3]].forEach(([a, b]) => K.R(x + a, y + b, 2, 1, "#C9A24B")); K.R(x - 5, y - 2, 4, 1, "#FFF6BF"); K.R(x + 3, y - 5, 4, 1, "#FFF6BF"); };

  const spinB = (K, cx, cy, a, draw) => { const m = new Map(), cs = Math.cos(a), sn = Math.sin(a); let x0 = 1e4, y0 = 1e4, x1 = -1e4, y1 = -1e4; draw(pxPaint({ fillStyle: "", fillRect(x, y, w, h) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) m.set((y + j + 500) * 4000 + x + i + 500, this.fillStyle); [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([p, q]) => { const u = cx + (p - cx) * cs - (q - cy) * sn, v = cy + (p - cx) * sn + (q - cy) * cs; x0 = Math.min(x0, u); y0 = Math.min(y0, v); x1 = Math.max(x1, u); y1 = Math.max(y1, v); }); } })); for (let y = Math.floor(y0) - 1; y <= y1 + 1; y++) for (let x = Math.floor(x0) - 1; x <= x1 + 1; x++) { const u = x - cx, v = y - cy, q = m.get((Math.round(cy - u * sn + v * cs) + 500) * 4000 + Math.round(cx + u * cs + v * sn) + 500); if (q) K.R(x, y, 1, 1, q); } };
  const botS = (K, cx, f, s, C = SK, o = {}) => { cx = Math.round(cx); f = Math.round(f); const { R, P, rbox } = K, r = (v) => Math.round(v * s), { d = 0, up = 0, step = 0, happy = 0, wide = 0, unsure = 0, strain = 0, tongue = 0, sit = 0, shut = 0, aL, aR, eL, eR, na = 0, dy = 0, hx = 0 } = o, w1 = Math.max(1, r(3)), D = r(d);
    const limb = (k, e, h) => { const q = [cx + k * r(9), f - r(15)]; h = h || [cx + k * r(13), f - r(8)]; e = e || [(q[0] + h[0]) / 2, (q[1] + h[1]) / 2]; [[OUTL, w1 + 2], [C.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(2, r(3)), OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(1, r(3) - 1), C.l); };
    if (!sit) [-8, 2].forEach((a, i) => rbox(cx + r(a), f - r(7) - (step === i + 1 ? Math.max(1, r(2)) : 0), r(7), r(7), C.c)); else [-6, 6].forEach((a) => { const x = cx + r(a), q = Math.max(3, r(5)); pxDisc(K, x, f - q + 1, q, OUTL); pxDisc(K, x, f - q + 1, q - 1, C.c); pxDisc(K, x, f - q + 1, Math.max(1, q - 3), C.l); });
    const hi = (q) => q && q[1] < f - r(27); if (!na) { if (!aL || hi(aL)) limb(-1, eL, aL); if (!aR || hi(aR)) limb(1, eR, aR); }
    const b = f - r(21), c0 = cx, hw = r(13), H = f - r(41) + Math.round(dy), hh = r(22); rbox(cx - r(10), b, r(10) * 2 + 1, r(16), C.c); R(cx - r(10) + 1, b + 1, r(10) * 2 - 1, 1, C.l);
    cx += Math.round(hx); R(cx - (s > 1.4 ? 1 : 0), H - r(5), s > 1.4 ? 2 : 1, r(5) + 1, OUTL); pxDisc(K, cx, H - r(5) - 1, Math.max(2, r(2)), OUTL); pxDisc(K, cx, H - r(5) - 1, Math.max(1, r(2) - (s > 1.4 ? 1 : 0)), YLW); [-1, 1].forEach((k) => rbox(k < 0 ? cx - hw - r(2) : cx + hw, H + r(7), r(3), r(8), YLW));
    rbox(cx - hw, H, hw * 2 + 1, hh, C.c); R(cx - hw + 1, H + 1, hw * 2 - 1, 1, C.l); rbox(cx - hw + Math.max(2, r(2)), H + r(3), hw * 2 + 1 - 2 * Math.max(2, r(2)), hh - r(6), "#FFFFFF", "#FFFFFF");
    const ew = Math.max(2, r(3)), eh = Math.max(3, r(4)), ey = H + r(7) - up; [-5, 5].forEach((a) => { const x = cx + r(a) + D - Math.floor(ew / 2); if (shut) { R(x, ey + eh - 1, ew + 1, 1, OUTL); } else if (happy) { P(x - 1, ey + 2, OUTL); R(x, ey + 1, ew, 1, OUTL); P(x + ew, ey + 2, OUTL); if (s > 1.3) { R(x, ey, ew, 1, OUTL); P(x - 1, ey + 1, OUTL); P(x + ew, ey + 1, OUTL); } } else if (strain) { const m = a < 0 ? 1 : -1, z = a < 0 ? x : x + ew - 1; for (let i = 0; i < eh; i++) P(z + m * (i < eh / 2 ? i : eh - 1 - i), ey + i, OUTL); } else { if (wide) rbox(x - 1, ey - 1, ew + 2, eh + 2, "#FFFFFF"); R(x, ey, ew, eh, OUTL); R(x, ey, Math.max(1, r(1)), Math.max(1, r(1)), "#FFFFFF"); } });
    const my = H + r(15), mw = Math.max(1, r(2)); if (unsure) { R(cx - mw + D, my + 1, mw, 1, OUTL); R(cx + D, my, mw + 1, 1, OUTL); } else if (wide || o.oh) { rbox(cx - 1 + D, my - 1, Math.max(3, r(3)), Math.max(3, r(4)), "#9E5650"); } else { R(cx - mw + D, my, mw * 2 + 1, 1, OUTL); P(cx - mw - 1 + D, my - 1, OUTL); P(cx + mw + 1 + D, my - 1, OUTL); } if (tongue) { R(cx + D + 1, my + 1, 2, 2, "#F2A9BC"); } cx = c0;
    if (!na) { if (aL && !hi(aL)) limb(-1, eL, aL); if (aR && !hi(aR)) limb(1, eR, aR); } };
  const paw1 = (K, h, s, C = SK) => { const q = Math.max(2, Math.round(3 * s)); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q - 1, C.l); };
  const armB = (K, cx, f, s, k, e, h, C = SK) => { const r = (v) => Math.round(v * s), w1 = Math.max(1, r(3)), q = [Math.round(cx) + k * r(9), Math.round(f) - r(15)]; [[OUTL, w1 + 2], [C.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); paw1(K, h, s, C); };
  const popQ = (g, t, a, x, y, off = 1e9) => { const k = t < off ? pop(t, a) : 1 - cl((t - off) / 0.25); see(g, k > 0.25 ? 1 : 0); put(g, x * 4, y * 4, k || 0.01, k || 0.01); };
  const ring = (K, cx, cy, r, w, c) => { for (let y = -r; y <= r; y++) { const a = Math.round(Math.sqrt(Math.max(0, (r + 0.4) ** 2 - y * y))), q = r - w, b = Math.abs(y) > q ? -1 : Math.round(Math.sqrt(Math.max(0, (q + 0.4) ** 2 - y * y))); if (b < 0) K.R(cx - a, cy + y, a * 2 + 1, 1, c); else { K.R(cx - a, cy + y, a - b, 1, c); K.R(cx + b + 1, cy + y, a - b, 1, c); } } };
  const kfE = (t, q) => { if (t <= q[0][0]) return q[0].slice(1); for (let i = 0; i + 1 < q.length; i++) if (t < q[i + 1][0]) { const u = io(run1(t, q[i][0], q[i + 1][0])); return q[i].slice(1).map((v, j) => lerp(v, q[i + 1][j + 1], u)); } return q[q.length - 1].slice(1); };
  const goesK = (t, q) => { for (let i = 0; i + 1 < q.length; i++) if (t >= q[i][0] && t < q[i + 1][0]) return Math.abs(q[i][1] - q[i + 1][1]) + Math.abs(q[i][2] - q[i + 1][2]) > 3 ? 1 : 0; return 0; };
  const arcP = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * h];
  const kf1 = (t, a) => kfE(t, a)[0];
  const treeP = (K, x, f, h, c = "#CDB8FF") => { K.rbox(x - 2, f - h, 5, h - 8, "#C9A97C"); [[-13, 4, 10, 6], [13, 3, 10, 6], [-7, -8, 9, 7], [8, -9, 9, 7], [0, 1, 11, 7]].forEach(([a, b, p, q]) => ell(K, x + a, f - h + b, p + 1, q + 1, OUTL)); [[-13, 4, 10, 6], [13, 3, 10, 6], [-7, -8, 9, 7], [8, -9, 9, 7], [0, 1, 11, 7]].forEach(([a, b, p, q]) => { ell(K, x + a, f - h + b, p, q, "#7FD8AE"); K.R(x + a - 4, f - h + b - 3, 5, 1, "#BFF0D8"); K.R(x + a, f - h + b + 2, 4, 1, "#5FC296"); }); poly(K, [[x - 10, f - 13], [x + 10, f - 13], [x + 7, f], [x - 7, f]], c); K.rbox(x - 11, f - 16, 23, 5, c); K.R(x - 10, f - 15, 21, 1, "#FFFFFF"); };
  const clipD = (K, cx, cy, r) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = Math.round(y); j < Math.round(y) + h; j++) { const d = r * r + r - (j - cy) ** 2; if (d < 0) continue; const q = Math.floor(Math.sqrt(d)), a = Math.max(Math.round(x), cx - q), b = Math.min(Math.round(x) + w, cx + q + 1); if (b > a) K.R(a, j, b - a, 1, this.fillStyle); } } });
  const lawn = (K, W, H, h, sx = 40) => { K.vgrad(0, 0, W, h, "#C6E9FF", "#F6FCFF", 6); sunC(K, sx, 18, 9); [[W * 0.2, 60, 12], [W * 0.62, 80, 15], [W * 0.95, 50, 11]].forEach(([x, a, b]) => ell(K, Math.round(x), h + 3, a, b, "#D5F2DF")); K.R(0, h, W, H - h, "#C6EED2"); K.R(0, h, W, 1, "#A9DDBB"); for (let i = 0; i < W * (H - h) / 420; i++) { const x = (i * 67 + 13) % W, y = h + 6 + ((i * 37) % Math.max(1, H - h - 8)); K.R(x, y, 1, 2, "#A3DAB6"); K.R(x + 2, y - 1, 1, 3, "#A3DAB6"); } };
  const smP = (K, n, x, f, o = {}) => { x = Math.round(x); f = Math.round(f); const y = f - 36, X = x - 9, dy = Math.round(o.dy || 0); if (!o.noLegs) [[-5, 1], [1, 2]].forEach(([a, i]) => { const l = o.step === i ? 2 : 0; K.rbox(x + a, f - 8, 5, 6 - l, "#363846"); K.rbox(x + a - 1, f - 3 - l, 6, 4, "#6C8EF5"); }); const H = slide(K, 0, dy); [[0, y + 18, 400, 400], [0, 0, X - 1, y + 18], [X + 19, 0, 400, y + 18]].forEach((q) => small(clip(K, ...q), n, X, y, { aL: o.aL, aR: o.aR })); { const D = clip(H, X - 2, y - 2, X + 21, y + 19), c0 = CAST[n]; for (let j = 0; j < 19; j++) for (let i = 0; i < 18; i++) { const c = c0.r[j] && c0.r[j][i]; if (c && c !== ".") D.P(X + i, y + j, tint(n, i, j)); } if (o.d || o.up) look(D, X, y, o.d || 0, 1, o.up || 0); } return y; };
  const armS = (K, n, q, h, e) => { const sl = tint(n, 6, 21), sk = tint(n, 8, 10), m = e || q; [[OUTL, 4], [sl, 2]].forEach(([c, w]) => { seg1(K, q, m, c, w); seg1(K, m, h, c, w); }); K.R(Math.round(h[0]) - 2, Math.round(h[1]) - 2, 5, 5, OUTL); K.R(Math.round(h[0]) - 1, Math.round(h[1]) - 1, 3, 3, sk); };
  const bunting = (K, x0, x1, y, sag) => { const C = ["#7FD8AE", "#CDB8FF", "#8FC3F7", "#FFE27A"], n = Math.round((x1 - x0) / 13); for (let x = x0; x < x1; x++) K.R(x, Math.round(y + sag * 4 * ((x - x0) / (x1 - x0)) * (1 - (x - x0) / (x1 - x0))), 1, 1, "#8E9BB3"); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = Math.round(x0 + (x1 - x0) * u), b = Math.round(y + sag * 4 * u * (1 - u)); poly(K, [[x - 4, b + 1], [x + 4, b + 1], [x, b + 9]], C[i % 4]); } };
  const treeV = (K, x, f, h, s = 1) => { K.rbox(x - 2, f - h * 0.5, 5, Math.round(h * 0.5), "#C9A777"); const E = [[-9, 3, 7, 6], [9, 3, 7, 6], [-5, -5, 7, 6], [6, -6, 7, 6], [0, 0, 9, 7]].map(([a, b, p, q]) => [x + a * s, f - h * 0.62 + b * s, Math.round(p * s), Math.round(q * s)]); lump(K, E, "#7FD8AE"); E.slice(2, 4).forEach(([a, b]) => K.R(Math.round(a) - 3, Math.round(b) - 3, 4, 1, "#BFF0D8")); };
  const bodyR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 30, y, x + 30, y + 60), x, y + Math.round(21 * s), s, C, { na: 1, ...o })); };
  const headR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 40, y - 60, x + 40, y + Math.round(2 * s)), x, y + Math.round(20 * s), s, C, { na: 1, ...o })); };
  const limR = (K, q, e, h, s, C) => { [[OUTL, 5], [C.c, 3]].forEach(([c, z]) => { seg1(K, q, e, c, z); seg1(K, e, h, c, z); }); paw1(K, h, s, C); };
  const beam = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.R(x + 11, y + 25, 14, 1, "#9E5650"); K.R(x + 12, y + 26, 12, 2, "#FFFFFF"); K.R(x + 12, y + 28, 12, 1, "#9E5650"); K.R(x + 14, y + 29, 8, 1, "#9E5650"); K.R(x + 9, y + 24, 2, 1, "#9E5650"); K.R(x + 25, y + 24, 2, 1, "#9E5650"); };
  const canW = (K, x, f, c, a = 0) => { x = Math.round(x); f = Math.round(f); const D = (Q) => { seg1(Q, [x + 7, f - 5], [x + 15, f - 13], OUTL, 4); seg1(Q, [x + 7, f - 5], [x + 15, f - 13], c, 2); Q.rbox(x + 13, f - 17, 6, 5, c); ring(Q, x - 8, f - 8, 5, 3, OUTL); ring(Q, x - 8, f - 8, 4, 1, c); Q.rbox(x - 7, f - 14, 15, 14, c); Q.R(x - 5, f - 12, 2, 9, "#FFFFFF"); seg1(Q, [x - 5, f - 15], [x, f - 20], OUTL, 3); seg1(Q, [x, f - 20], [x + 5, f - 15], OUTL, 3); }; a ? spinB(K, x, f - 18, a, D) : D(K); };
  const lensM = (K, m, g) => { seg1(K, g, m, OUTL, 4); seg1(K, g, m, "#CDB8FF", 2); const x = Math.round(m[0]), y = Math.round(m[1]); pxDisc(K, x, y, 9, OUTL); pxDisc(K, x, y, 8, "#CDB8FF"); pxDisc(K, x, y, 6, OUTL); pxDisc(K, x, y, 5, "#EAF8FF"); K.R(x - 3, y - 3, 3, 1, "#FFFFFF"); K.R(x - 4, y - 2, 1, 3, "#FFFFFF"); };
  const snailB = (K, x, f, k) => { x = Math.round(x); f = Math.round(f); const c = "#FFE9B0"; ell(K, x, f + 1, 18, 1, SHD); K.rbox(x - 15, f - 4, 31, 5, c); K.rbox(x + 10, f - 14, 8, 14, c); K.R(x + 9, f - 3, 6, 3, c); [0, 5].forEach((a) => { seg1(K, [x + 11 + a, f - 14], [x + 11 + a + k * 3, f - 21], OUTL, 1); pxDisc(K, x + 11 + a + k * 3, f - 22, 2, OUTL); pxDisc(K, x + 11 + a + k * 3, f - 22, 1, "#FFFFFF"); K.P(x + 11 + a + k * 4, f - 22, OUTL); }); K.R(x + 13 + k * 2, f - 9, 3, 1, OUTL); pxDisc(K, x - 1, f - 11, 10, OUTL); pxDisc(K, x - 1, f - 11, 9, "#CDB8FF"); pxDisc(K, x - 1, f - 11, 6, "#8F72E8"); pxDisc(K, x - 1, f - 11, 5, "#E6DEFF"); pxDisc(K, x - 1, f - 11, 2, "#8F72E8"); K.R(x - 6, f - 18, 4, 1, "#F1EBFF"); };
  wear("kelY", "kelly", { 14: "#FFDF7A", 15: "#FFF0B8", 16: "#DDBF3A" });
  wear("angB", "angela", { 12: "#8FC3F7", 13: "#CFE4FF", 14: "#6FA3DC", 15: "#8FC3F7" });
  wear("oscY", "oscar", { 11: "#FFDF7A", 12: "#DDBF3A" });
  /* a leg with a knee and a blue shoe; k is where the toe points */
  const legJ = (K, a, e, b, w, c, k, shoe = "#6C8EF5") => { [[OUTL, w + 2], [c, w]].forEach(([q, z]) => { seg1(K, a, e, q, z); seg1(K, e, b, q, z); }); const x = Math.round(b[0]), y = Math.round(b[1]); K.rbox(x - 6 + k * 2, y - 2, 13, 6, shoe); K.R(x - 4 + k * 2, y - 1, 5, 1, "#A9BDFA"); };
  /* a duck: k is the way it looks, up lifts its head, sit folds the legs away */
  const duckW = (K, x, f, k, o = {}) => { x = Math.round(x); f = Math.round(f); const { step = 0, up = 0, sit = 0, happy = 0, t = 0 } = o, by = f - (sit ? 5 : 9), W = "#FFFFFF"; if (!sit) [[-2, 1], [3, 2]].forEach(([a, i]) => { const u = step === i ? 2 : 0; K.R(x + a, f - 5, 1, 5 - u, OUTL); K.R(x + a - (k < 0 ? 3 : 0), f - 1 - u, 4, 1, YLD); });
    const tl = sit && happy ? Math.round(Math.sin(t * 9)) : 0, hx = x + k * (up ? 7 : 8), hy = by - (up ? 13 : 11); poly(K, [[x - k * 6, by - 3], [x - k * 14, by - 7 + tl], [x - k * 9, by + 2]], W); lump(K, [[x, by, 9, 5], [x + k * 6, by - 5, 3, 5], [hx, hy, 4, 4]], W); K.R(x + k * 6 - 2, by - 4, 5, 2, "#CDB8FF"); K.R(x - 5, by - 1, 8, 1, "#C9CFDC"); K.R(x - 4, by + 1, 6, 1, "#C9CFDC");
    if (up) poly(K, [[hx + k * 3, hy - 3], [hx + k * 8, hy - 7], [hx + k * 5, hy + 1]], YLW); else poly(K, [[hx + k * 4, hy - 1], [hx + k * 10, hy + 1], [hx + k * 4, hy + 3]], YLW); const ex = hx + k; if (happy) { K.R(ex - 1, hy - 1, 3, 1, OUTL); K.P(ex - 2, hy, OUTL); K.P(ex + 2, hy, OUTL); } else K.R(ex - (k < 0 ? 1 : 0), hy - 2, 2, 2, OUTL); };
  /* a tea cup on a saucer */
  const teaC = (K, x, y, c = "#8FC3F7") => { x = Math.round(x); y = Math.round(y); K.rbox(x - 5, y, 11, 3, "#FFFFFF"); K.rbox(x + 2, y - 4, 4, 4, c); K.rbox(x - 3, y - 5, 7, 6, c); K.R(x - 2, y - 4, 5, 1, "#FFFFFF"); };
  /* a small leaf from a tree */
  const leafT = (K, x, y, c, k = 1, s = 1) => { x = Math.round(x); y = Math.round(y); const D = c ? ["#FFE27A", "#B08F26"] : ["#7FD8AE", "#3F9A72"], q = (a, b) => [x + k * a * s, y + b * s]; seg1(K, q(-6, 4), q(-3, 1), D[1], 1); poly(K, [q(-4, 2), q(-3, -2), q(0, -4), q(5, -4), q(4, 0), q(1, 3)], D[0], D[1]); seg1(K, q(-4, 2), q(2, -2), D[1], 1); };
  /* a rake: a is the end of the handle, b the head on the ground, k the side its teeth point to */
  const rakeT = (K, a, b, c = "#8FAAF8", v = 1) => { seg1(K, a, b, OUTL, 4); seg1(K, a, b, "#EBCFA3", 2); const x = Math.round(b[0]), y = Math.round(b[1]); [-8, -4, 0, 4, 8].forEach((q) => { seg1(K, [x, y], [x + q, y + 8 * v], OUTL, 3); }); [-8, -4, 0, 4, 8].forEach((q) => { seg1(K, [x, y], [x + q, y + 8 * v], c, 1); }); K.rbox(x - 7, y + (v > 0 ? 2 : -5), 15, 4, c); };
  /* small sound lines round a point */
  const burst1 = (K, x, y, r, c = "#6C8EF5", D = [[-1, -0.7], [1, -0.7], [-1, 0.6], [1, 0.6]]) => D.forEach(([a, b]) => seg1(K, [x + a * r, y + b * r], [x + a * (r + 3), y + b * (r + 3)], c, 2));
  /* a small snail on its way to the right; k moves its eyes */
  const snailR = (K, x, f, k) => { x = Math.round(x); f = Math.round(f); const c = "#FFE9B0"; K.R(x - 11, f, 24, 1, "#A3DAB6"); K.R(x - 11, f - 4, 21, 4, OUTL); K.R(x - 10, f - 3, 20, 2, c); K.rbox(x + 6, f - 10, 6, 10, c); K.R(x + 4, f - 3, 5, 2, c); [[7, 5], [10, 13]].forEach(([a, b]) => { const e = [x + b + Math.round(k), f - 15]; seg1(K, [x + a, f - 10], e, OUTL, 1); K.R(e[0] - 1, e[1] - 1, 2, 2, OUTL); }); K.R(x + 9, f - 7, 1, 1, OUTL); K.R(x + 9, f - 5, 2, 1, OUTL); pxDisc(K, x - 2, f - 7, 7, OUTL); pxDisc(K, x - 2, f - 7, 6, "#CDB8FF"); pxDisc(K, x - 2, f - 7, 4, "#8F72E8"); pxDisc(K, x - 2, f - 7, 3, "#E6DEFF"); pxDisc(K, x - 2, f - 7, 1, "#8F72E8"); };
  /* a fist with the thumb up; h is the wrist, on its left */
  const thumbU = (K, n, h) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10), d = "#8C5A3C"; K.rbox(x, y - 11, 5, 9, c); K.rbox(x - 1, y - 5, 12, 11, c); K.R(x + 1, y - 7, 3, 5, c); [-2, 1, 4].forEach((q, i) => i < 3 && K.R(x + 5, y + q - 1, 5, 1, d)); K.R(x + 4, y - 3, 1, 7, d); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "Are AI teammates better than tools?", (K, t) => {
        const { R, rbox } = K, w = (2 * Math.PI * t) / 4, sw = Math.sin(w), LN = "#B9C3D6", up = Math.round(Math.abs(Math.sin(w * 2 + 0.0 - Math.PI / 2 + Math.PI * 0)) * 7);
        /* the sunny lawn of the office */
        K.vgrad(0, 0, 320, 88, "#BFE6FF", "#F6FCFF", 7); sunC(K, 24, 22, 11); cloudS(K, 78 + Math.round(sw * 1.5), 26); cloudS(K, 296 + Math.round(sw), 28); [[60, 90, 14], [250, 110, 16]].forEach(([x, a, b]) => ell(K, x, 90, a, b, "#D5F2DF"));
        { const x = 104, y = 40; rbox(x, y, 112, 50, "#FFFFFF", LN); rbox(x - 4, y - 6, 120, 8, "#E6DEFF", LN); for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { rbox(x + 7 + i * 17, y + 7 + j * 18, 13, 13, "#EEF7FE", LN); R(x + 13 + i * 17, y + 8 + j * 18, 1, 11, "#FFFFFF"); } }
        R(0, 88, 320, 92, "#C6EED2"); R(0, 88, 320, 1, "#A9DDBB"); [232].forEach((x) => { rbox(x - 1, 4, 3, 92, "#FFFFFF", LN); });
        for (let i = 0; i < 40; i++) { const x = (i * 67 + 13) % 320, y = 94 + ((i * 37) % 56); R(x, y, 1, 2, "#A3DAB6"); R(x + 2, y - 1, 1, 3, "#A3DAB6"); }
        /* the chalk lanes */
        [110, 145].forEach((y) => { R(0, y, 236, 2, "#FFFFFF"); }); bunting(K, -6, 232, 4, 8);
        /* the bench with the polite hammer */
        { const x = 238, W = 76, f = 116; ell(K, x + 38, 139, 44, 2, "#A3DAB6"); [x + 6, x + W - 10].forEach((a) => rbox(a, f - 28, 4, 51, "#EBCFA3")); [f - 27, f - 17].forEach((y) => { rbox(x, y, W, 7, "#F6DFB8"); R(x + 1, y + 1, W - 2, 1, "#FFFFFF"); });
          const cx = 276, b = f + 1, n = Math.round(sw * 0.6); rbox(cx - 7, 74, 15, b - 74, "#EBCFA3"); R(cx - 5, 76, 2, b - 78, "#FBE9C6"); R(cx + 5, 76, 2, b - 78, "#D6B98A");
          rbox(x - 2, f, W + 4, 6, "#F6DFB8"); R(x - 1, f + 1, W + 2, 1, "#FFFFFF");
          [[-6, -1], [6, 1]].forEach(([a, k]) => { seg1(K, [cx + a, f + 3], [cx + a + k, f + 14], OUTL, 5); seg1(K, [cx + a, f + 3], [cx + a + k, f + 14], "#EBCFA3", 3); rbox(cx + a + k - 5, f + 13, 11, 6, "#6C8EF5"); R(cx + a + k - 3, f + 14, 5, 1, "#A9BDFA"); });
          const H = slide(K, 0, n); poly(H, [[cx + 8, 48], [cx + 20, 48], [cx + 32, 53], [cx + 40, 63], [cx + 42, 72], [cx + 35, 67], [cx + 26, 65], [cx + 18, 70], [cx + 8, 74]], "#C9D3E4"); H.R(cx + 12, 50, 9, 2, "#FFFFFF"); seg1(H, [cx + 30, 60], [cx + 38, 66], "#8E9BB3", 1); H.rbox(cx - 22, 46, 36, 30, "#C9D3E4"); H.R(cx - 21, 47, 34, 2, "#FFFFFF"); H.R(cx - 21, 72, 34, 3, "#A9B4C8"); H.rbox(cx - 27, 49, 7, 24, "#B7C2D6"); H.rbox(cx - 36, 45, 11, 32, "#C9D3E4"); H.R(cx - 35, 46, 9, 2, "#FFFFFF"); H.R(cx - 35, 73, 9, 3, "#A9B4C8");
          [-12, 1].forEach((a) => { H.R(cx + a - 1, 57, 4, 5, OUTL); H.R(cx + a - 1, 57, 2, 2, "#FFFFFF"); }); H.R(cx - 8, 67, 6, 1, OUTL); H.P(cx - 9, 66, OUTL); H.P(cx - 2, 66, OUTL); [-16, 5].forEach((a) => H.R(cx + a, 64, 3, 1, "#A9BDFA"));
          /* the bib */
          rbox(cx - 12, 81, 25, 21, "#FFFFFF"); [[-10, 83], [9, 83], [-10, 98], [9, 98]].forEach(([a, y]) => R(cx + a, y, 2, 2, "#8E9BB3")); seg1(K, [cx - 9, 81], [cx - 7, 77], OUTL, 1); seg1(K, [cx + 9, 81], [cx + 7, 77], OUTL, 1); R(cx - 3, 85, 8, 3, "#6C8EF5"); R(cx + 2, 88, 3, 4, "#6C8EF5"); R(cx, 92, 3, 6, "#6C8EF5");
          /* hands folded in the lap */
          [[-1, -13], [1, 14]].forEach(([k, a]) => { const q = [cx + k * 7, 104], e = [cx + a, 110], h = [cx + k * 3, 113]; [[OUTL, 4], ["#EBCFA3", 2]].forEach(([c, z]) => { seg1(K, q, e, c, z); seg1(K, e, h, c, z); }); }); [-3, 3].forEach((a) => { pxDisc(K, cx + a, 113, 4, OUTL); pxDisc(K, cx + a, 113, 3, "#FFFFFF"); }); }
        /* the two pairs, exactly level */
        const Y = 62 - up, G = 145, tie = (x, y) => { rbox(x - 14, y - 2, 28, 6, "#5FC296"); R(x - 13, y - 1, 26, 1, "#BFF0D8"); [-1, 1].forEach((k) => { seg1(K, [x + k * 2, y + 2], [x + k * 5, y + 7], OUTL, 4); seg1(K, [x + k * 2, y + 2], [x + k * 5, y + 7], "#7FD8AE", 2); poly(K, [[x, y + 1], [x + k * 10, y - 6], [x + k * 10, y + 5]], "#7FD8AE"); seg1(K, [x + k * 4, y], [x + k * 8, y], "#DDF7EA", 1); }); rbox(x - 3, y - 2, 6, 6, "#FFFFFF"); };
        [[62, 40], [175, 42]].forEach(([x, r]) => ell(K, x, G, r - up, 2, "#A3DAB6"));
        const PANT = "#363846", pers = (n, X, k, kick) => { /* k: the side of the free leg */ const hO = [X + (k < 0 ? 10 : 25), Y + 58], hI = [X + (k < 0 ? 25 : 10), Y + 58], m = X + (k < 0 ? 37 : -1); legJ(K, hO, [hO[0] + k * 10, Y + 61], [hO[0] + k * 19, Y + 57 - kick], 8, PANT, k); legJ(K, hI, [lerp(hI[0], m + k * 6, 0.75), Y + 65], [m + k * 6, Y + 79], 8, PANT, k); bust(K, n, X, Y, { d: 0 }); beam(K, n, X, Y); };
        const kick = Math.round(up * 0.6);
        /* one person and one agent */
        { const X = 24, cx = 78, f = Y + 71, s = 1.12; legJ(K, [cx + 5, f - 9], [cx + 13, f - 8], [cx + 20, f - 13 - kick], 6, SK.c, 1, SK.c); legJ(K, [cx - 5, f - 9], [X + 45, Y + 66], [X + 44, Y + 79], 6, SK.c, 1, SK.c); pers("kelY", X, -1, kick); arm2(K, "kelY", [X + 5, Y + 46], [X - 7, Y + 44], [X - 13, Y + 31]);
          seg1(K, [X + 31, Y + 46], [cx + 10, f - 24], OUTL, 7); seg1(K, [X + 31, Y + 46], [cx + 10, f - 24], tint("kelY", 6, 21), 5);
          botS(clip(K, 0, 0, 320, f - 7), cx, f, s, SK, { na: 1, happy: 1, d: 0 }); armB(K, cx, f, s, 1, [cx + 19, f - 22], [cx + 25, f - 37], SK); armB(K, cx, f, s, -1, [cx - 16, f - 13], [X + 29, Y + 55], SK); tie(X + 38, Y + 70); }
        /* two people */
        { const X = 137, X2 = 175; pers("jimM", X, -1, kick); pers("pamB", X2, 1, kick); arm2(K, "jimM", [X + 5, Y + 46], [X - 6, Y + 44], [X - 11, Y + 31]); arm2(K, "pamB", [X2 + 31, Y + 46], [X2 + 42, Y + 44], [X2 + 47, Y + 31]); arm2(K, "jimM", [X + 31, Y + 46], [X + 37, Y + 52], [X2 + 6, Y + 54]); tie(X + 37, Y + 70); }
      }, () => () => {});
    },
  };
  SC.gazebo = {
    dur: 26.4, still: 25.6,
    build(svg, api) {
      const CX = [34, 100, 166], FB = 101, FF = 129, EV = 60, BF = 109, JF = 127;
      const H0 = 1.7, H1 = 6, SET = 6.2, J1 = 7.2, J2 = 8.9, W0 = 9, D0 = 9.9, D1 = 12.1, M2 = 12.6, M2b = 14, N2 = 15.2, M3 = 16.3, M3b = 17.7, N3 = 18.9, OUT = 19.9, OUTb = 21.2, K0 = 19.9, K1 = 24, SITS = 24.4;
      const JP = [[0, -14, JF], [J1, -14, JF], [J2, CX[0] + 11, JF], [M2, CX[0] + 11, JF], [M2b, CX[1] + 11, JF], [M3, CX[1] + 11, JF], [M3b, CX[2] + 11, JF], [OUT, CX[2] + 11, JF], [OUTb, 232, JF], [40, 232, JF]];
      const WX = (t) => kf1(t, [[0, CX[0]], [M2 + 0.2, CX[0]], [M2b + 0.2, CX[1]], [M3 + 0.2, CX[1]], [M3b + 0.2, CX[2]], [OUT + 0.1, CX[2]], [K1 - 1, CX[0]], [40, CX[0]]]);
      const DX = CX[0];
      const roof = (K, cx, dy, a) => { const D = (Q) => { const y = EV + dy; poly(Q, [[cx - 31, y], [cx - 21, y - 12], [cx, y - 23], [cx + 21, y - 12], [cx + 31, y]], "#CDB8FF", null); [[-20, -6], [6, 20]].forEach(([p, q], i) => poly(Q, [[cx + p, y - 1], [cx + (i ? 3 : -13), y - (i ? 21 : 16)], [cx + (i ? 13 : -3), y - (i ? 16 : 21)], [cx + q, y - 1]], "#EFE9FF", null)); rim(Q, [[cx - 31, y], [cx - 21, y - 12], [cx, y - 23], [cx + 21, y - 12], [cx + 31, y]]); Q.rbox(cx - 32, y - 1, 65, 5, "#FFFFFF"); for (let i = 0; i < 8; i++) { const x = cx - 31 + i * 8; Q.R(x, y + 3, 7, 3, OUTL); Q.R(x + 1, y + 3, 5, 2, i % 2 ? "#FFFFFF" : "#CDB8FF"); } pxDisc(Q, cx, y - 25, 3, OUTL); pxDisc(Q, cx, y - 25, 2, YLW); }; a ? spinB(K, cx, EV + dy, a, D) : D(K); };
      const hamS = (K, h, a) => { const q = turn2(h, a); seg1(K, q(0, 4), q(0, -9), OUTL, 4); seg1(K, q(0, 4), q(0, -9), "#EBCFA3", 2); poly(K, [q(-6, -13), q(6, -13), q(6, -7), q(-6, -7)], "#C9D3E4"); };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K;
        K.vgrad(0, 0, 200, 76, "#BFE6FF", "#F6FCFF", 7); sunC(K, 186, 16, 8); cloudS(K, 28 + Math.round(t * 0.4), 14); cloudS(K, 128 + Math.round(t * 0.3), 20); [[40, 70, 12], [160, 70, 14]].forEach(([x, a, b]) => ell(K, x, 80, a, b, "#D5F2DF")); R(0, 78, 200, 72, "#C6EED2"); R(0, 78, 200, 1, "#A9DDBB"); [67, 133].forEach((x) => treeV(K, x, 92, 30, 0.7)); for (let i = 0; i < 22; i++) { const x = (i * 53 + 6) % 200, y = 84 + ((i * 31) % 62); R(x, y, 1, 2, "#A3DAB6"); R(x + 2, y - 1, 1, 3, "#A3DAB6"); }
        const hu = [0, 1, 2].map((i) => { const u = run1(t, H0 + i * 0.12, H1 + i * 0.1 - 0.1), n = 8, k = Math.floor(u * n), v = u >= 1 ? 1 : (k + io(cl((u * n - k) * 1.4))) / n; return (1 - v) * 41; }), tl = -0.12 * mov(t, H1 - 0.5, SET), done = t > SET + 0.2;
        CX.forEach((cx, i) => {
          /* floor, back posts */
          ell(K, cx, 135, 34, 2, "#A3DAB6"); poly(K, [[cx - 25, FB], [cx + 25, FB], [cx + 31, FF], [cx - 31, FF]], "#FBEFD6"); [107, 114, 121].forEach((y) => { const w = lerp(25, 31, (y - FB) / (FF - FB)); R(Math.round(cx - w + 1), y, Math.round(w * 2 - 2), 1, "#EBD9BC"); }); rbox(cx - 32, FF, 65, 6, "#F0DDB8"); R(cx - 31, FF + 1, 63, 1, "#FFFFFF");
          [-23, 20].forEach((a) => rbox(cx + a, EV, 4, FB - EV + 2, "#EEF2F8"));
          /* the mast with its wheel, away when the roof is up */
          const ms = mov(t, SET + 0.1, SET + 0.7); if (ms < 1) { const D = clip(K, 0, 0, 200, FB + 2), dy = ms * 80; D.rbox(cx - 1, 26 + dy, 3, 90, "#EBCFA3"); D.rbox(cx - 1, 25 + dy, 14, 3, "#EBCFA3"); pxDisc(D, cx + 11, Math.round(30 + dy), 3, OUTL); pxDisc(D, cx + 11, Math.round(30 + dy), 2, "#C9CFDC"); }
          roof(K, cx, hu[i], i ? 0 : tl); if (ms <= 0) { const y = EV - 28 + hu[i]; seg1(K, [cx, y], [cx + 9, 28], "#8E9BB3", 1); }
        });
        /* the builders */
        const pull = t > H0 && t < H1, hu1 = (k) => Math.sin(t * 7 + k * Math.PI), glad = (a) => (t > a && t < a + 1 ? Math.round(Math.abs(Math.sin((t - a) * Math.PI * 2)) * 3) : 0);
        const rope = (cx, h) => { if (t < SET) seg1(K, [cx + 14, 30], [cx + 17, h], "#8E9BB3", 1); };
        const pose = (n, cx, x0, x1, act, i, lk) => { const u = mov(t, SET + 0.4, SET + 1.2), x = lerp(cx + x0, cx + x1, u), f = BF - (i ? glad(i === 1 ? N2 : N3) : 0), o = { step: ft(t, u > 0 && u < 1, 8), d: 0 }; if (act === "pull" && t < SET) { rope(cx, 118); const a = [cx + 16, 88 + (pull ? hu1(0) * 5 : 0)], b = [cx + 16, 96 + (pull ? hu1(1) * 5 : 0)]; o.aL = b; o.aR = a; o.up = 1; o.d = 1; } if (act === "ham" && t < SET) { const z = pull ? Math.max(0, Math.sin(t * 9)) : 0; o.aL = [x - 9, f - 22 - z * 8]; o.d = -1; } if (lk) Object.assign(o, lk(x, f)); smP(K, n, x, f, o); if (act === "ham" && t < SET) hamS(K, [o.aL[0], o.aL[1] - 1], -1.1 + (pull ? Math.max(0, Math.sin(t * 9)) : 0) * 0.9); return o; };
        const drp = t > D0 && t < M2 + 0.6, back = t > K1 - 0.4;
        pose("jimM", CX[0], 8, -16, "pull", 0, (x, f) => (drp && t > D0 + 0.8 ? { aL: [x - 11, f - 18], d: 1, up: 0 } : back ? { d: 1 } : t > M2b ? { d: 1 } : {}));
        pose("oscY", CX[1], -11, -17, "ham", 1, (x, f) => (glad(N2) ? { aL: [x - 9, f - 32] } : {})); pose("pamB", CX[1], 8, 17, "pull", 1, (x, f) => (glad(N2) ? { aR: [x + 9, f - 32] } : {}));
        { const n = "kelY"; pose(n, CX[2], 8, 17, "pull", 2, (x, f) => (glad(N3) ? { aR: [x + 9, f - 32] } : {})); const cx = CX[2] + (t < SET ? -12 : lerp(-12, -17, mov(t, SET + 0.4, SET + 1.2))), f = BF - glad(N3), z = pull ? Math.max(0, Math.sin(t * 9 + 1)) : 0, h = t < SET ? [cx - 9, f - 13 - z * 8] : glad(N3) ? [cx - 11, f - 28] : [cx - 9, f - 7]; ell(K, cx, BF, 9, 1, "#EBD9BC"); botS(K, cx, f, 0.7, SK, { d: t < SET ? -1 : 1, happy: glad(N3) ? 1 : 0, aL: h }); if (t < SET) hamS(K, [h[0], h[1] - 1], -1.1 + z * 0.9); }
        /* the judges */
        const [jx] = kfE(t, JP), go = goesK(t, JP), inP = !go && t > J2 && t < OUT, nod = (a) => (t > a && t < a + 1 ? Math.round(Math.abs(Math.sin((t - a) * Math.PI * 2)) * 2) : 0), nd = nod(N2) + nod(N3), wet = inP && t < M2, st = ft(t, go, 8), cupA = [jx + 6, JF - 13], cupB = [jx - 22 - 7, JF - 13];
        const jud = (n, x, k, cup, st) => { smP(K, n, x, JF, { step: st, d: go ? 1 : wet && t > D0 + 0.8 && t < M2 - 0.4 ? (n === "stanG" ? -1 : 1) : 0, up: inP && !wet && t < (t < M3 ? N2 : N3) ? 1 : 0, dy: nd + (wet && t > D0 + 1 && t < M2 - 0.5 && n === "stanG" ? 1 : 0), [k > 0 ? "aR" : "aL"]: [cup[0], cup[1] + 1] }); teaC(K, cup[0], cup[1], k > 0 ? "#8FC3F7" : n === "stanG" ? "#FFE27A" : "#CDB8FF"); };
        if (t > J1 && t < OUTb) { const cx = [DX, 0][0]; const a = wet || t < M2 ? [lerp(jx + 6, DX, t > J2 ? 1 : 0), JF - 13] : cupA; jud("angB", jx - 22, -1, cupB, st ? 3 - st : 0); jud("stanG", jx, -1, wet ? [DX, JF - 12] : [jx - 11, JF - 12], st); }
        /* the front posts */
        CX.forEach((cx, i) => { [-30, 27].forEach((a) => { const h = !i && a < 0 ? Math.round(tl * -30) : 0; rbox(cx + a, EV + 6 + (t < SET ? 0 : h), 4, FF - EV - 6 - (t < SET ? 0 : h) + 1, "#FFFFFF"); }); });
        /* the drops that come through the first roof */
        const land = t < M2 + 0.7 ? JF - 18 : JF - 21; if (drp || back) for (let i = 0; i < 2; i++) { const p = ((t - D0) / 1.1 + i / 2) % 1, y0 = 67, y = y0 + (land - y0) * p * p; if (t - D0 > p * 1.1 - 0.01) { R(DX, Math.round(y) - 4, 2, 5, "#4F9FDB"); R(DX - 1, Math.round(y) - 2, 4, 2, "#4F9FDB"); K.P(DX, Math.round(y) - 2, "#FFFFFF"); } if (p > 0.92 || p < 0.1) { [[-5, -2], [5, -2], [-3, -5], [4, -5]].forEach(([a, b]) => R(DX + a, land + b, 1, 1, "#4F9FDB")); } }
        /* the duck */
        if (t > K0) { const DP = [[0, 214, 137], [K0, 214, 137], [K0 + 1, CX[2] + 4, 137], [K0 + 1.5, CX[2] + 4, 137], [K0 + 2.3, CX[1] + 4, 137], [K0 + 2.7, CX[1] + 4, 137], [K1 - 0.4, CX[0] + 26, 137], [K1, CX[0] + 26, 137], [SITS, DX + 8, JF], [40, DX + 8, JF]], [x, f] = kfE(t, DP), g = goesK(t, DP), s = t > SITS + 0.1; duckW(K, x, f - (g && t > K1 ? Math.round(Math.sin(run1(t, K1, SITS) * Math.PI) * 4) : 0), -1, { step: ft(t, g, 10), up: !g && !s ? 1 : 0, sit: s ? 1 : 0, happy: s ? 1 : 0, t }); }
        /* the sprinkler and its water */
        { const x = 67, f = 148, T = 1.15, on = t > W0, N = 30; if (on) for (let i = 0; i < N; i++) { const c = (t - W0) / T + i / N, p = c % 1, t0 = t - p * T; if (t0 < W0) continue; const id = Math.floor(c) * 7 + i, sp = ((id * 37) % 61) - 30, tx = WX(t0) + sp, ry = Math.abs(sp) > 30 ? 130 : EV - 23 + Math.abs(sp) * 0.72, bz = (a, b, c, d) => { const v = 1 - p; return v * v * v * a + 3 * v * v * p * b + 3 * v * p * p * c + p * p * p * d; }, q = [bz(x, x, tx, tx), bz(137, 4, 2, ry)], X = Math.round(q[0]), Y = Math.round(q[1]); R(X, Y, 2, 2, "#5AA9E0"); K.P(X, Y, "#DDF3FD"); if (p > 0.9) [[-2, -2], [3, -2]].forEach(([a, b]) => R(X + a, Y + b, 1, 1, "#5AA9E0")); }
          const a = on ? cl((WX(t) - 34) / 132) * 2 - 1 : 0; rbox(x - 6, f - 4, 13, 4, "#8FAAF8"); rbox(x - 1, f - 8, 3, 5, "#8FAAF8"); seg1(K, [x, f - 8], [x + a * 4, f - 12], OUTL, 4); seg1(K, [x, f - 8], [x + a * 4, f - 12], YLW, 2); }
        /* little posts for the signs */
        CX.forEach((cx, i) => { if (t > 0.4 + i * 0.4) rbox(cx - 1, 143, 3, 9, "#EBCFA3"); });
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, L = [Q("alone"), Q("two people"), Q("one person with AI")]; return (t) => L.forEach((q, i) => popQ(q, t, 0.4 + i * 0.4, CX[i] + (i === 2 ? 4 : 0), 142)); });
    },
  };
  SC.sunflowers = {
    dur: 24.6, still: 23.4,
    build(svg, api) {
      const PX = 56, PF = 141, PT = 117, M = 100;
      const W1 = 4.2, G0 = 4.6, G1 = 6.2, L0 = 7.6, L1 = 10, WD = 9.8, T0 = 10.4, T1 = 12, N0 = 12.2, N1 = 13.8, A0 = 14.4, A1 = 16, B0 = 17, B1 = 18.6, P0 = 19.6, P1 = 20.6, BE = 20.8, BE1 = 22.2;
      const grow = (t) => { const k = run1(t, G0, G1); return k <= 0 ? 0.1 : 0.1 + 0.9 * Math.min(1.06, bk(k)); };
      /* a sunflower: h of 1 is full grown, sw its lean */
      const sunF = (K, x, h, sw, o = {}) => { const top = PT - 4 - 78 * h, p = [x + sw, top], S0 = spline([[x, PT], [x + sw * 0.1, lerp(PT, top, 0.35)], [x + sw * 0.5, lerp(PT, top, 0.7)], p]), c = "#5FC296", r = Math.max(2, Math.round(17 * cl((h - 0.2) / 0.8))); S0.forEach((q) => K.R(Math.round(q[0]) - 2, Math.round(q[1]) - 2, 5, 5, OUTL)); S0.forEach((q) => K.R(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, c));
        if (h > 0.4) { const z = cl((h - 0.4) / 0.6); [[-1, 0.3], [1, 0.48]].forEach(([m, u]) => { const y = lerp(PT, top, u), a = x + sw * u * 0.4; poly(K, [[a + m, y], [a + m * 8 * z, y - 9 * z], [a + m * 17 * z, y - 8 * z], [a + m * 12 * z, y + 1]], "#7FD8AE"); seg1(K, [a + m * 3, y - 1], [a + m * 12 * z, y - 6 * z], c, 1); }); }
        const cx = Math.round(p[0]), cy = Math.round(p[1]); if (h < 0.35) { [-1, 1].forEach((m) => poly(K, [[cx, cy], [cx + m * 7, cy - 5], [cx + m * 5, cy + 1]], "#7FD8AE")); return; } const n = 12, q = Math.max(2, Math.round(r * 0.3)); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; pxDisc(K, Math.round(cx + Math.cos(a) * (r - q)), Math.round(cy + Math.sin(a) * (r - q)), q + 1, OUTL); } for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; pxDisc(K, Math.round(cx + Math.cos(a) * (r - q)), Math.round(cy + Math.sin(a) * (r - q)), q, i % 2 ? "#FFDF45" : "#FFE98A"); } const m = Math.max(2, Math.round(r * 0.58)); pxDisc(K, cx, cy, m + 1, OUTL); pxDisc(K, cx, cy, m, "#B58E62"); if (h > 0.85) { const e = (o.k || 0) * 2; [-4, 4].forEach((a) => { if (o.shut) K.R(cx + a + e - 1, cy - 1, 3, 1, OUTL); else { pxDisc(K, cx + a + e, cy - 2, 2, "#FFFFFF"); K.R(cx + a + e + (o.k > 0 ? 0 : o.k < 0 ? -2 : -1), cy - 3, 2, 3, OUTL); } }); K.R(cx + e - 2, cy + 4, 5, 1, OUTL); K.P(cx + e - 3, cy + 3, OUTL); K.P(cx + e + 3, cy + 3, OUTL); } };
      const potB = (K, x) => { ell(K, x, PF + 1, 18, 2, "#D5DCE9"); poly(K, [[x - 14, PT + 4], [x + 14, PT + 4], [x + 11, PF], [x - 11, PF]], "#CDB8FF"); K.R(x - 11, PT + 9, 2, PF - PT - 12, "#EFE9FF"); K.rbox(x - 16, PT - 1, 33, 7, "#E6DEFF"); K.R(x - 15, PT, 31, 1, "#FFFFFF"); };
      const beeS = (K, x, y, t, fly) => { x = Math.round(x); y = Math.round(y); const f = fly ? Math.floor(t * 12) % 2 : 0; [[-2, -4], [3, -4]].forEach(([a, b]) => { ell(K, x + a, y + b - f, 3, 2, "#8E9BB3"); ell(K, x + a, y + b - f, 2, 1, "#FFFFFF"); }); lump(K, [[x, y, 5, 3]], YLW); [-1, 2].forEach((a) => K.R(x + a, y - 3, 1, 7, OUTL)); K.R(x - 4, y - 1, 1, 2, OUTL); K.P(x - 6, y - 4, OUTL); K.P(x - 5, y - 3, OUTL); };
      const tagP = (t, x0) => { const u = run1(t, T0, T1), a = [x0, 131], v = io(u), x = lerp(x0, x0 + 34, v), y = 131 - Math.sin(Math.min(1, u * 1.15) * 1.75) * 104 + (u > 0.8 ? (u - 0.8) * 60 : 0); return [u <= 0 ? x0 : x, u <= 0 ? a[1] : y, u <= 0 ? 1 : lerp(1, 0.45, v), u]; };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, Fz = flip(K, M);
        K.vgrad(0, 0, 200, 92, "#BFE6FF", "#F6FCFF", 7); sunC(K, 100, 18, 9); cloudS(K, 24 + Math.round(t * 0.4), 14); cloudS(K, 158 + Math.round(t * 0.3), 22); [[30, 70, 13], [165, 80, 15]].forEach(([x, a, b]) => ell(K, x, 88, a, b, "#D5F2DF")); treeV(K, 12, 92, 34, 0.9); treeV(K, 188, 92, 34, 0.9);
        /* the wall and the terrace */
        rbox(-2, 84, 204, 22, "#FFFFFF"); R(0, 90, 200, 1, "#E3E9F4"); for (let x = 6; x < 200; x += 24) R(x, 91, 1, 14, "#E3E9F4"); rbox(-2, 81, 204, 5, "#EEF2F8"); R(0, 106, 200, 44, "#FBF3E2"); R(0, 105, 200, 1, "#D8CDB4"); [114, 125, 138].forEach((y, j) => { R(0, y, 200, 1, "#EDE1C8"); for (let x = (j % 2) * 14 + 2; x < 200; x += 28 + j * 5) R(x, y + 1, 1, [10, 12, 12][j], "#EDE1C8"); }); for (let x = 9; x < 200; x += 31) R(x, 107, 1, 7, "#EDE1C8");
        const h = grow(t), gust = t > WD && t < T1 + 0.6 ? Math.sin(run1(t, WD, T1 + 0.6) * Math.PI) : 0, sw = gust * 9 + Math.sin(t * 1.6) * (t > G1 ? 1 : 0), ek = t < N0 ? 0 : t < N1 ? 1 : 0;
        const lookL = t > A0 - 0.2 && t < A1 + 0.1, lookR = t > B0 - 0.2 && t < B1 + 0.1, tp = lookL || lookR;
        /* both plants, drawn with the same lines */
        [PX, 2 * M - PX].forEach((x, i) => { sunF(K, x, h, sw, { shut: gust > 0.4 ? 1 : 0, k: t > N1 ? (i ? -1 : 1) : 0 }); potB(K, x); });
        /* the gardeners */
        const pour = t < W1, gone = mov(t, L0, L1), tip = t > L0 && t < L1, st = ft(t, tip, 5), can = (D, c, x, y) => { const a = pour ? 0.5 : 0.5 * (1 - run1(t, W1, W1 + 0.4)); canW(D, x, y + 18, c, a); if (pour) for (let i = 0; i < 5; i++) { const p = (t * 1.8 + i / 5) % 1; D.R(Math.round(x + 14 + p * 3), Math.round(y + 12 + p * 9), 2, 3, "#5AA9E0"); } };
        const up = t > G0 && t < L0 ? 1 : 0, joy = t > G1 - 0.3 && t < L0 - 0.2 ? Math.round(Math.abs(Math.sin((t - G1) * 5)) * 3) : 0;
        const man = (D, n, c, dx) => { const X = 1 - gone * 52 + dx, f = 146 - joy; ell(D, Math.round(X) + 18, 147, 17, 2, "#E3D6BA"); const Y = stand(D, n, Math.round(X), f, { step: st, d: tip ? -1 : 1, up }), lw = mov(t, W1, W1 + 0.4), hn = [X + lerp(43, 25, lw), Y + lerp(24, 50, lw)]; can(D, c, hn[0], hn[1]); arm2(D, n, [X + 31, Y + 46], [X + lerp(44, 34, lw), Y + lerp(45, 53, lw)], [hn[0], hn[1] - 1]); if (joy && !tip) arm2(D, n, [X + 5, Y + 46], [X - 1, Y + 40], [X + 1, Y + 30]); };
        if (t < L1) { man(K, "kelL", "#8FC3F7", 0); man(Fz, "jimM", "#FFE27A", 0);
          const ax = 88 - mov(t, L0 + 0.2, L1 + 0.1) * 116, f = 147 - joy, lw = mov(t, W1, W1 + 0.4), hd = [ax + lerp(-14, 1, lw), f + lerp(-49, -19, lw)]; ell(K, Math.round(ax), 147, 12, 2, "#E3D6BA"); const ag = () => botS(K, ax, f, 0.92, SK, { d: tip ? -2 : -1, up, happy: joy ? 1 : 0, step: st, aL: hd, eL: pour || lw < 0.6 ? [ax - 18, f - 26] : [ax - 12, f - 12], aR: joy ? [ax + 15, f - 30] : undefined }); { const xx = hd[0], yy = hd[1]; const Fl = pxPaint({ fillStyle: "", fillRect(x, y, w, hh) { K.R(Math.round(2 * xx) - x - w, y, w, hh, this.fillStyle); } }); ag(); canW(Fl, xx, yy + 18, MNT, 0.5 * (1 - lw)); if (pour) for (let i = 0; i < 4; i++) { const p = (t * 1.8 + i / 4) % 1; Fl.R(Math.round(xx + 14 + p * 2), Math.round(yy + 12 + p * 7), 2, 3, "#5AA9E0"); } paw1(K, hd, 0.92, SK); } }
        /* the wind */
        if (gust > 0) for (let i = 0; i < 7; i++) { const p = run1(t, WD + i * 0.18, WD + 1.1 + i * 0.18); if (p > 0 && p < 1) { const x = -50 + p * 290, y = 22 + ((i * 29) % 100); for (let q = 0; q < 26; q++) R(Math.round(x + q), Math.round(y + Math.sin((x + q) * 0.11) * 2), 1, 1, "#7FB4DE"); R(Math.round(x + 26), y - 3, 1, 3, "#7FB4DE"); R(Math.round(x + 23), y - 4, 3, 1, "#7FB4DE"); } }
        /* the sticks of the two name tags */
        [PX, 2 * M - PX].forEach((x0) => { const [x, y, k, u] = tagP(t, x0); if (t > 0.3 && u < 1) { const l = u > 0 ? 9 * k + 3 : 18; rbox(Math.round(x) - 1, Math.round(y), 3, Math.round(l), "#EBCFA3"); } });
        /* the neighbor with the clipboard */
        if (t > N0) { const n = "oscB", u = mov(t, N0, N1), X = Math.round(lerp(208, 82, u)), go = u < 1, rise = tp ? Math.round(3 * Math.min(1, (lookL ? run1(t, A0 - 0.2, A0 + 0.2) - run1(t, A1 - 0.2, A1 + 0.1) : run1(t, B0 - 0.2, B0 + 0.2) - run1(t, B1 - 0.2, B1 + 0.1)))) : 0, wr = (t > A1 + 0.1 && t < B0 - 0.2) || (t > B1 + 0.1 && t < P0 - 0.2), bee = t > BE1 - 0.1, f = 148 - rise, le = lookL ? -1 : lookR ? 1 : 0;
          ell(K, X + 18, 149, 17, 1, "#E3D6BA"); if (rise) [X + 6, X + 20].forEach((x) => rbox(x, 140, 11, 6, "#363846")); const Y = stand(K, n, X, f, { step: ft(t, go, 8), d: le || (bee ? 1 : go ? -1 : 0), up: tp ? 1 : wr ? -1 : 0, dx: le * 2 }); { const q = X + le * 2; R(q + 10, Y + 24, 16, 8, tint(n, 8, 10)); R(q + 13, Y + 27, 10, 2, "#9E5650"); [9, 20].forEach((a) => R(q + a, Y + 13, 7, 2, "#241C1A")); }
          /* pages that turn over the top, then the board from behind */
          const cx = X + 18, by = f - 32, pg = run1(t, P0, P1), pg2 = run1(t, P0 + 0.5, P1 + 0.4); rbox(cx - 22, by - 4, 44, 10, "#FFFFFF"); rbox(cx - 21, by - 2, 44, 8, "#FFFFFF"); const sheets = () => [pg, pg2].forEach((q) => { if (q > 0) { const e = q < 0.25 ? -7 * (q / 0.25) : lerp(-7, 22, io((q - 0.25) / 0.75)), y0 = by - 1, w = 21 + (q < 1 ? 1 : 0); poly(K, [[cx - 21, y0], [cx + 21, y0], [cx + w, y0 + e], [cx - w, y0 + e]], "#FFFFFF"); if (e > 8) for (let y = y0 + 4; y < y0 + e - 2; y += 4) R(cx - 16, y, 32, 1, "#D5DCE9"); } });
          rbox(cx - 26, by, 52, 27, MNT); R(cx - 25, by + 1, 50, 1, "#DDF7EA"); R(cx - 25, by + 24, 50, 2, "#5FC296"); sheets(); rbox(cx - 8, by - 4, 16, 6, "#C9D3E4"); R(cx - 6, by - 3, 12, 1, "#FFFFFF");
          armW(K, n, [X + 5, Y + 46], [cx - 24, by + 14]);
          const wg = wr ? Math.sin(t * 14) * 2 : 0, H = wr ? [cx + 17 + wg, by - 1] : bee || t > BE ? [cx + 29, by + 2] : [cx + 26, by + 10], u2 = 1, hx = H[0], hy = H[1]; const ptip = wr ? [hx - 5, hy + 1] : null, pend = wr ? [hx + 6, hy - 13] : t > BE ? [hx + 4, hy - 13] : [hx + 4, hy - 13], ps = wr ? ptip : [hx - 2, hy + 4]; pencil(K, pend, ps); arm2(K, n, [X + 31, Y + 46], [X + 39, Y + 50], [hx, hy]);
          if (t > BE) { const p = kfE(t, [[BE, 204, 40], [BE + 0.5, 176, 66], [BE + 0.9, 160, 58], [BE1, pend[0] + 1, pend[1] - 6]]); beeS(K, p[0], p[1] + (bee ? 0 : Math.sin(t * 11) * 2), t, bee ? 0 : 1); } }
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, A = Q("with AI"), B = Q("without AI"), C = Q("same score sheet"); return (t) => { [[A, PX, 0.4], [B, 2 * M - PX, 0.8]].forEach(([q, x0, a]) => { const [x, y, k, u] = tagP(t, x0); if (u <= 0) popQ(q, t, a, x, y); else { see(q, u < 1 ? 1 : 0); put(q, x * 4, y * 4, k, k); } }); popQ(C, t, N1 + 0.1, 100, 129); }; });
    },
  };
  SC.rake = {
    dur: 25.4, still: 24.2,
    build(svg, api) {
      const DV = 82, R0 = 1.6, R1 = 8.4, H0 = 8.8, H1 = 9.8, BL = 10.6, BL1 = 12, C0 = 12.4, C1 = 14.2, LF = 14.9, LF1 = 15.5, F0 = 16.4, F1 = 17.4, PK = 17.7, F2 = 18.1, F3 = 19.2, DP = 19.5, P0 = 16.6, P1 = 18.4, TH = 20.4, SN = 23;
      const AF = 137, POT = [161, 140], BK = [104, 145], LV = [[122, 112, 1], [124, 127, 0], [129, 141, 1], [132, 106, 0], [133, 119, 1], [137, 132, 0], [141, 146, 0], [142, 110, 1], [145, 124, 0], [148, 138, 1], [150, 104, 0], [152, 116, 1], [154, 129, 0], [155, 145, 1]];
      const agX = (t) => t < R0 ? 183 : t < R1 ? lerp(183, 150, run1(t, R0, R1)) + Math.sin(t * 5) * 3 : kf1(t, [[R1, 150 + Math.sin(R1 * 5) * 3], [H1 + 0.1, 150], [BL - 0.1, 133], [F0, 133], [F1, 138], [F2, 138], [F3, 133], [40, 133]]);
      const ckX = (t) => kf1(t, [[C0, 214], [C1, 184], [40, 184]]);
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, tuft = (D, x0, x1) => { for (let i = 0; i < 16; i++) { const x = x0 + ((i * 53 + 6) % (x1 - x0)), y = 72 + ((i * 31) % 74); D.R(x, y, 1, 2, "#A3DAB6"); D.R(x + 2, y - 1, 1, 3, "#A3DAB6"); } };
        const sky = (D) => { D.vgrad(0, 0, 200, 64, "#BFE6FF", "#F6FCFF", 6); D.R(0, 64, 200, 86, "#C6EED2"); D.R(0, 64, 200, 1, "#A9DDBB"); };
        /* the left half: a rake that waits */
        { const D = clip(K, 0, 0, DV, 150); sky(D); cloudS(D, 54 + Math.round(t * 0.3), 16); tuft(D, 0, DV); D.rbox(-6, 26, 40, 98, "#FFF6DC"); for (let y = 36; y < 122; y += 9) D.R(-5, y, 38, 1, "#F2E4BE"); poly(D, [[-8, 27], [-8, 12], [26, 12], [40, 27]], "#CDB8FF"); D.R(-4, 14, 28, 1, "#EFE9FF"); D.rbox(3, 40, 20, 24, "#FFFFFF"); D.vgrad(5, 42, 16, 20, "#BFE3FA", "#F4FBFF", 4); D.R(12, 41, 2, 22, "#FFFFFF"); D.rbox(1, 64, 24, 4, "#FFFFFF"); ell(D, 18, 125, 26, 2, "#A3DAB6");
          [[44, 78, 0], [66, 88, 1], [58, 104, 0], [74, 116, 0], [40, 118, 1], [70, 140, 1], [22, 134, 0], [48, 145, 0], [8, 144, 1], [76, 74, 1]].forEach(([x, y, c], i) => leafT(D, x, y, c, i % 2 ? 1 : -1)); ell(D, 55, 127, 12, 1, "#A3DAB6"); rakeT(D, [33, 48], [54, 116]);
          const sx = lerp(-8, 62, run1(t, 1, SN)), sk = Math.sin(t * 3) * (t < SN ? 1 : 0.3); snailR(D, sx, 140, sk); }
        /* the right half: a patch with a fence */
        const E = clip(K, DV, 0, 200, 150); { const D = E; sky(D); sunC(D, 184, 15, 8); cloudS(D, 112 + Math.round(t * 0.3), 14); ell(D, 150, 66, 60, 10, "#D5F2DF"); D.R(DV, 64, 120, 90, "#C6EED2"); tuft(D, DV, 200); }
        /* the person behind the fence */
        const th = t > TH; if (t > P0) { const u = mov(t, P0, P1), X = Math.round(lerp(204, 141, u)), n = "kelY", Y = 30 + (u < 1 ? Math.round(Math.abs(Math.sin(t * 7))) : 0); bust(clip(E, DV, 0, 200, 92), n, X, Y, { d: u < 1 ? -1 : t < F3 ? 0 : 0, up: t < TH ? -1 : 0 }); if (th) { smile(E, n, X, Y); const k = pop(t, TH), h = [X + 44, Y + 44 - k * 8]; arm2(E, n, [X + 31, Y + 46], [X + 37, Y + 54], h); thumbU(E, n, h); } }
        /* the low white fence, with the rake behind it when the work is done */
        { const D = E; if (t > H1 + 0.4) rakeT(D, [122, 98], [122, 67], "#8FAAF8", -1); [80, 87].forEach((y) => { D.R(88, y - 1, 112, 4, OUTL); D.R(88, y, 112, 2, "#FFFFFF"); }); for (let x = 92; x < 200; x += 11) { poly(D, [[x - 2, 95], [x - 2, 76], [x, 73], [x + 2, 76], [x + 2, 95]], "#FFFFFF"); } }
        /* the sign with a leaf, and the bell on it */
        { const D = E, ring1 = t > BL && t < BL1, a = ring1 ? Math.sin(t * 22) * 0.35 : 0; D.rbox(94, 98, 4, 36, "#EBCFA3"); D.rbox(86, 92, 20, 18, "#FFFFFF"); leafT(D, 96, 101, 0, 1, 1.7); D.rbox(105, 93, 9, 3, "#EBCFA3"); const c = [111, 97]; spinB(D, c[0], c[1], a, (Q) => { poly(Q, [[c[0] - 2, c[1]], [c[0] + 2, c[1]], [c[0] + 3, c[1] + 5], [c[0] + 5, c[1] + 8], [c[0] - 5, c[1] + 8], [c[0] - 3, c[1] + 5]], YLW); Q.R(c[0] - 1, c[1] + 2, 1, 4, "#FFFFFF"); Q.R(c[0] - 1, c[1] + 9, 3, 2, OUTL); }); if (ring1) { const q = Math.floor(t * 8) % 2; burst1(D, 111, 101, 8 + q, "#6C8EF5", [[-0.4, -1.4], [0.6, -1.4], [1, -0.4]]); } }
        /* where the rake head is, and what it has swept */
        const ax = agX(t), hd = t < R1 ? [ax - 26, 134] : [124, 134], swept = t > R0 && t < H1 + 0.6; let heap = 0; const inB = t > H1;
        const bask = (front) => { const [x, f] = BK; if (!front) { ell(E, x, f + 1, 14, 1, "#A3DAB6"); ell(E, x, f - 13, 13, 4, OUTL); ell(E, x, f - 13, 12, 3, "#D6B98A"); return; } poly(E, [[x - 13, f - 13], [x + 13, f - 13], [x + 10, f], [x - 10, f]], "#EBCFA3"); for (let y = f - 10; y < f - 1; y += 4) for (let a = -10; a < 10; a += 5) E.R(x + a + (y % 2), y, 3, 1, "#C9A777"); E.rbox(x - 14, f - 15, 29, 4, "#F6DFB8"); };
        bask(0); if (inB || t > H0) { const n = Math.floor(run1(t, H0, H1) * LV.length); for (let i = 0; i < Math.min(n, 9); i++) leafT(E, BK[0] - 9 + (i * 5) % 19, BK[1] - 15 - (i % 3) * 2 - (i > 5 ? 2 : 0), LV[i][2], i % 2 ? 1 : -1); }
        const fly = []; LV.map((q, i) => [q, i]).sort((a, b) => a[0][1] - b[0][1]).forEach(([[x, y, c], i]) => { const px = 127 + ((i * 7) % 15) - 4, py = 140 - ((i * 5) % 9) + (i % 2 ? 2 : 0); const reach = t > R0 && hd[0] - 2 < x; const uz = t < R0 ? 0 : cl((x - hd[0] + 2) / 14); let X = x, Yy = y; if (reach) { X = Math.min(x, Math.max(hd[0] - 6 + ((i * 7) % 11) - 5, px)); Yy = lerp(y, py, cl((x - X) / 26)); } if (t > H0) { const a = H0 + (i / LV.length) * (H1 - H0), u = run1(t, a, a + 0.4); if (u >= 1) return; if (u > 0) { const q = arcP([px, py], [BK[0], BK[1] - 14], u, 24); fly.push([q[0], q[1], c, i]); return; } X = px; Yy = py; } leafT(E, X, Yy, c, i % 2 ? 1 : -1); });
        bask(1); fly.forEach(([x, y, c, i]) => leafT(E, x, y, c, i % 2 ? 1 : -1));
        /* the flower pot and the last leaf */
        const up = mov(t, LF, LF1), dn = mov(t, F3 - 0.2, F3 + 0.4), lift = up * (1 - dn) * 32, got = t > PK; if (t > LF && !got) { leafT(E, POT[0], POT[1] - 2, 1, 1, 1.3); if (t < LF1 + 1.2) burst1(E, POT[0], POT[1] - 3, 9, "#8F72E0"); }
        const pot = () => { const x = POT[0], f = Math.round(POT[1] - lift), D = E; if (lift < 1) ell(D, x, f + 1, 10, 1, "#A3DAB6"); D.R(x - 1, f - 26, 3, 14, OUTL); D.R(x, f - 26, 1, 14, "#5FC296"); for (let i = 0; i < 6; i++) { const a = i * 1.047; pxDisc(D, Math.round(x + Math.cos(a) * 5), Math.round(f - 28 + Math.sin(a) * 5), 3, OUTL); } for (let i = 0; i < 6; i++) { const a = i * 1.047; pxDisc(D, Math.round(x + Math.cos(a) * 5), Math.round(f - 28 + Math.sin(a) * 5), 2, "#FFFFFF"); } pxDisc(D, x, f - 28, 3, OUTL); pxDisc(D, x, f - 28, 2, YLW); poly(D, [[x - 8, f - 11], [x + 8, f - 11], [x + 6, f], [x - 6, f]], "#8FAAF8"); D.rbox(x - 9, f - 14, 19, 5, "#C9D6FF"); };
        pot();
        /* the checker */
        if (t > C0) { const cx = ckX(t), go = t < C1, f = AF + 4, look1 = t > LF1 && t < PK, H = lift > 1 || (t > LF - 0.4 && t < F3 + 0.5) ? [POT[0] + 9, POT[1] - 10 - lift] : null, L = go ? [cx - 17 + Math.sin(t * 4) * 3, f - 9] : t < LF - 0.4 ? [cx - 12, f - 15 + Math.sin(t * 4) * 2] : [cx + 2, f - 14]; ell(E, Math.round(cx), f, 13, 1, "#A3DAB6"); botS(E, cx, f, 1, LI, { step: ft(t, go, 7), d: t < F3 ? -2 : th ? 0 : -1, up: 0, happy: th ? 1 : 0, aL: H || undefined, na: 0, aR: [cx + 12, f - 12] }); if (!H) { const hx = [cx + 3, f - 9]; lensM(E, L, [L[0] + 14, L[1] + 5]); armB(E, cx, f, 1, 1, [cx + 13, f - 6], [L[0] + 14, L[1] + 5], LI); } else { lensM(E, [cx + 7, f - 23 + 14], [cx + 13, f - 2]); armB(E, cx, f, 1, 1, [cx + 14, f - 9], [cx + 13, f - 3], LI); } }
        /* the agent with its own patch */
        { const f = AF + (t > F0 && t < F3 ? 2 : 0), mv = (t > H1 + 0.1 && t < BL - 0.1) || (t > F0 && t < F1) || (t > F2 && t < F3), ring1 = t > BL && t < BL1, hold = got && t < DP, happyA = (t > BL && t < BL1 + 0.3) || th; let o = { step: ft(t, mv || (t > R0 && t < R1), t < R1 ? 4 : 8), d: t < R1 ? -1 : t < F0 && t > C0 ? 2 : t > F0 && t < F2 ? 2 : -1, happy: happyA ? 1 : 0 }; const rk = t < H1 + 0.1;
          if (rk) { const s = Math.sin(t * 5), a = [ax - 5, f - 22], b = [ax - 13, f - 13]; o.aL = b; o.aR = [ax + 6, f - 24 + 8]; ell(E, Math.round(ax), f, 13, 1, "#A3DAB6"); botS(E, ax, f, 1, SK, { ...o, na: 1 }); const top = [ax + 9, f - 23]; rakeT(E, top, [hd[0], t > R1 && t < H1 ? 133 - Math.abs(Math.sin(t * 12)) * 5 : 132]); const at = (u) => [lerp(top[0], hd[0], u), lerp(top[1], 132, u)]; armB(E, ax, f, 1, 1, [ax + 13, f - 15], at(0.14), SK); armB(E, ax, f, 1, -1, [ax - 12, f - 11], at(0.5), SK); }
          else { if (t < H1 + 0.4) { const u = run1(t, H1 + 0.1, H1 + 0.4); rakeT(E, [lerp(159, 122, u), lerp(114, 98, u)], [lerp(124, 122, u), lerp(132, 67, u)], "#8FAAF8", u < 0.5 ? 1 : -1); } ell(E, Math.round(ax), f, 13, 1, "#A3DAB6"); if (ring1) (o.aL = [113, 107 + Math.sin(t * 22)], o.eL = [116, 120]); else if (hold) o.aL = t > F3 ? [lerp(ax - 14, BK[0] + 10, mov(t, F3, F3 + 0.2)), lerp(f - 14, f - 23, mov(t, F3, F3 + 0.2))] : [ax - 13, f - 16]; if (t > F1 && t < F2) o.aR = [lerp(ax + 13, POT[0] - 5, mov(t, F1, PK) * (1 - mov(t, PK, F2))), lerp(f - 8, POT[1] - 3, mov(t, F1, PK) * (1 - mov(t, PK, F2)))]; if (th) { o.aL = [ax - 15, f - 27]; } botS(E, ax, f, 1, SK, o); if (hold) { const h = t < F2 ? (o.aR || [ax + 13, f - 8]) : o.aL; leafT(E, h[0], h[1] - 5, 1, 1, 1.3); } if (t >= DP && t < DP + 0.4) { const u = run1(t, DP, DP + 0.4); leafT(E, BK[0] + 4, lerp(BK[1] - 28, BK[1] - 17, u * u), 1, 1, 1.3); } if (t >= DP + 0.4) leafT(E, BK[0] + 3, BK[1] - 17, 1, 1, 1.3); } }
        /* one thin line between the two halves */
        R(DV - 1, 0, 3, 150, "#FFFFFF"); R(DV, 0, 1, 150, OUTL);
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, A = Q("tool"), B = Q("teammate"), C = Q("checker"); return (t) => { popQ(A, t, 0.5, 58, 62); const ax = t < R1 ? lerp(183, 150, run1(t, R0, R1)) : agX(t); popQ(B, t, R0 + 0.2, Math.min(ax, 185), 83); popQ(C, t, C1 - 0.2, Math.min(187, ckX(t)), 86); }; });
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
