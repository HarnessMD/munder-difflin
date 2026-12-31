/* Bright coded scenes for "What happened with EIM1?". Vanilla JS, no library.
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
  /* a cast member at twice the size, corners smoothed. nod lowers the head by a few pixels */
  const giant = (K, n, x, y, nod = 0) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    const part = (j0, j1, dy) => { for (let j = j0; j < j1; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + dy + j * 2 + (k > 1 ? 1 : 0), v); });
    } };
    part(nod ? 17 : 0, 32, 0); if (nod) part(0, 18, nod);
  };
  /* the eyes: d turns them left or right, up lifts the pupils */
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const fig = (K, n, x, y, d = 0, up = 0, nod = 0) => { giant(K, n, x, y, nod); if (d) look(K, x, y + nod, d, 2, up); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F6E5" }, YE = { c: "#FFD978", l: "#FFF3CC" };
  const F0 = Math.floor, mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  const dot2 = (K, p, c) => { pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, c); };
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, nod lowers the head */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0, nod = 0, cap = 0 } = o; cx = Math.round(cx); foot = Math.round(foot); const h = foot + nod;
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); dot2(K, b, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (!cap) { R(cx, h - 45, 1, 5, OUTL); pxDisc(K, cx, h - 46, 2, OUTL); R(cx - 1, h - 47, 3, 3, "#FFCA54"); }
    [cx - 15, cx + 13].forEach((x) => rbox(x, h - 34, 3, 8, "#FFCA54")); rbox(cx - 13, h - 41, 27, 22, C.c); R(cx - 12, h - 40, 25, 1, C.l); rbox(cx - 11, h - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, h - 32, OUTL); R(x + 1, h - 33, 1, 1, OUTL); P(x + 2, h - 32, OUTL); } else { R(x, h - 34 - up, 3, 4, OUTL); P(x, h - 34 - up, "#FFFFFF"); } });
    R(cx - 2 + d, h - 26, 5, 1, OUTL); P(cx - 3 + d, h - 27, OUTL); P(cx + 3 + d, h - 27, OUTL); [cx - 9, cx + 8].forEach((x) => R(x, h - 28, 2, 1, C.l));
    if (cap) { rbox(cx - 12, h - 49, 25, 9, "#FFCA54"); R(cx - 10, h - 51, 21, 3, OUTL); R(cx - 9, h - 50, 19, 3, "#FFCA54"); R(cx - 9, h - 50, 19, 1, "#FFE9A8"); R(cx - 11, h - 43, 23, 2, "#6E7480"); rbox(cx - 15 + (d < 0 ? -1 : d > 0 ? 1 : 0), h - 41, 31, 3, "#4B4F5E"); pxDisc(K, cx, h - 46, 2, "#FFFFFF"); }
    if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  /* a small office agent, 19 wide and 31 high */
  const mini = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 5, foot - 10], b = to || [cx + k * 9, foot - 6]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    [cx - 5, cx + 1].forEach((x, i) => rbox(x, foot - 5 - (step === i + 1 ? 1 : 0), 5, 5, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 6, foot - 13, 13, 10, C.c); R(cx, foot - 30, 1, 4, OUTL); rbox(cx - 2, foot - 32, 5, 4, "#FFCA54"); rbox(cx - 9, foot - 26, 19, 15, C.c); R(cx - 8, foot - 25, 17, 1, C.l); R(cx - 7, foot - 24, 15, 11, "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, foot - 19, OUTL); P(x, foot - 20, OUTL); P(x + 1, foot - 20, OUTL); P(x + 2, foot - 19, OUTL); } else R(x, foot - 21 - up, 2, 3, OUTL); });
    R(cx - 1 + d, foot - 15, 3, 1, OUTL); P(cx - 2 + d, foot - 16, OUTL); P(cx + 2 + d, foot - 16, OUTL); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  /* a smooth line through points, one point per pixel or so */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* a thick cable along a smooth line: r is its radius, from a point on it is drawn over what lies below */
  const rope = (K, P0, r, c = ["#FFCA54", "#FFE9A8", "#E3AF2E"], cap = 0) => { const D = (p, q, k) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), Math.round(q), k), rr = (i) => (typeof r === "function" ? r(i / P0.length) : r); P0.forEach((p, i) => { if (i >= cap) D(p, rr(i) + 1, OUTL); }); P0.forEach((p, i) => D([p[0], p[1] + 1], rr(i) - 0.6, c[2])); P0.forEach((p, i) => D([p[0], p[1] - (rr(i) > 2 ? 1 : 0)], rr(i) - (rr(i) > 2 ? 1 : 0), c[0])); P0.forEach((p, i) => { if (rr(i) > 2) K.R(Math.round(p[0]) - 1, Math.round(p[1]) - Math.round(rr(i)) + 1, 2, 1, c[1]); }); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What happened with EIM1?", (K, t) => {
        const { R, P, box, rbox } = K, F = Math.floor; hall(K, AW, AH, 98, "#FFF9EA", "#FFFEF9", "#F8EDD0");
        /* the doorway, a bright corridor behind it */
        box(50, 18, 52, 82, "#DDB98D"); R(51, 19, 50, 1, "#F2DDBD"); box(54, 22, 44, 78, "#EAF4FF"); K.vgrad(55, 23, 42, 58, "#DCEEFF", "#F6FBFF", 4); R(55, 81, 42, 19, "#E3D3B4"); R(55, 80, 42, 1, "#C9D7FF"); poly(K, [[54, 22], [41, 15], [41, 108], [54, 99]], "#C29468"); poly(K, [[51, 30], [44, 27], [44, 62], [51, 61]], "#DDB98D"); R(43, 68, 3, 4, "#FFCA54");
        /* the open window: sky, two sashes that stand open, the cable on its way out */
        const X = 246, Y = 14, W = 58, H = 66, G = clip(K, X, Y, X + W, Y + H), dr = F(t * 1.5);
        box(X - 4, Y - 4, W + 8, H + 8, "#DDB98D"); K.vgrad(X, Y, W, H, "#7FC4F5", "#D6EEFC", 7); [[258 + dr, 28], [292 + dr, 58]].forEach(([x, y]) => { pxDisc(G, x, y, 4, "#FFFFFF"); pxDisc(G, x + 7, y - 2, 6, "#FFFFFF"); pxDisc(G, x + 14, y, 4, "#FFFFFF"); G.R(x, y + 1, 15, 4, "#FFFFFF"); });
        const WV = Math.sin(t * 2) * 1.2, py = 40 + (Math.sin(t * 1.6) > 0.3 ? 0 : 1), lf = py - 40, C1 = spline([[44, 131], [56, 133], [76, 127], [91, 115 + lf], [91, 101 + lf], [76, 94 + lf]]), C2 = spline([[76, 94 + lf], [61, 101 + lf], [61, 115 + lf], [77, 127], [100, 135], [128, 138], [160, 134], [192, 130], [224, 135], [248, 136], [264, 124], [270, 106], [270, 90], [272, 78], [278, 62], [286, 47 + WV], [296, 36 + WV], [310, 27]]), jn = C2.findIndex((p) => p[0] > 200 && p[1] < 80), C3 = C2.slice(jn - 12), CB = C2.slice(0, jn + 8); rope(G, C3, (k) => 5 - Math.max(0, k - 0.25) * 4); R(X - 1, Y - 1, W + 2, 1, OUTL); R(X - 1, Y - 1, 1, H + 2, OUTL); R(X + W, Y - 1, 1, H + 2, OUTL);
        [[[X - 3, Y], [X - 17, Y - 9], [X - 17, Y + H + 12], [X - 3, Y + H - 1]], [[X + W + 2, Y], [X + W + 15, Y - 9], [X + W + 15, Y + H + 12], [X + W + 2, Y + H - 1]]].forEach((q, i) => { const s = i ? 1 : -1, a = q[0][0], b = q[1][0]; poly(K, q, "#FFFFFF"); poly(K, [[a + s * 3, Y + 4], [b - s * 3, Y - 2], [b - s * 3, Y + 32], [a + s * 3, Y + 30]], "#CDE9FB"); poly(K, [[a + s * 3, Y + 34], [b - s * 3, Y + 36], [b - s * 3, Y + H + 5], [a + s * 3, Y + H - 4]], "#CDE9FB"); });
        box(X - 7, Y + H + 1, W + 14, 5, "#F2DDBD"); R(X - 6, Y + H + 2, W + 12, 1, "#FFFFFF");
        /* paper flags over the party */
        { const L = spline([[103, 14], [138, 25], [170, 14], [200, 25], [228, 12]]); L.forEach((p) => P(Math.round(p[0]), Math.round(p[1]), OUTL)); for (let i = 7; i < L.length - 6; i += 15) { const x = Math.round(L[i][0]), y = Math.round(L[i][1]), sw = Math.round(Math.sin(t * 2.5 + i)); poly(K, [[x - 4, y], [x + 4, y], [x + sw, y + 9]], [MNT, "#FFE08C", "#C9B6FF", "#A9CDF9"][(i / 15 | 0) % 4]); } }
        /* two desks with lanterns on the monitors */
        const lamp = (x, y, c, k) => { const s = Math.round(Math.sin(t * 2.2 + k) * 0.8); R(x, y - 4, 1, 4, OUTL); ell(K, x + s, y + 5, 6, 5, OUTL); ell(K, x + s, y + 5, 5, 4, c[0]); [-2, 2].forEach((q) => R(x + s + q, y + 1, 1, 9, c[1])); R(x + s - 2, y - 1, 5, 2, OUTL); R(x + s - 2, y + 10, 5, 1, OUTL); R(x + s, y + 11, 1, 3, c[1]); };
        [[121, 0], [221, 1]].forEach(([x, k]) => { R(x - 17, 106, 36, 2, SHD); pxMon(K, x, 52, 30, 22, "#EAF6FF"); R(x - 8, 58, 9, 2, "#B7C8FA"); R(x - 8, 62, 15, 2, "#D5DDF0"); R(x - 8, 66, 12, 2, "#D5DDF0"); box(x - 18, 81, 36, 5, "#DDB98D"); R(x - 17, 82, 34, 1, "#F2DDBD"); [x - 16, x + 13].forEach((q) => box(q, 85, 4, 22, "#A37853")); lamp(x - 13, 53, ["#C9B6FF", "#9C82EE"], k); lamp(x + 14, 53, ["#FFE08C", "#E3B93E"], k + 2); });
        /* the paper arch */
        { const A = []; for (let y = 102; y > 66; y -= 7) A.push([144, y]); for (let a = 180; a <= 360; a += 15) A.push([172 + Math.cos((a * Math.PI) / 180) * 28, 63 + Math.sin((a * Math.PI) / 180) * 28]); for (let y = 67; y < 106; y += 7) A.push([200, y]); A.forEach((p, i) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), i % 2 ? 6 : 5, OUTL)); A.forEach((p, i) => { const x = Math.round(p[0]), y = Math.round(p[1]), c = ["#FFFFFF", "#D9CCFF", "#FFFFFF", MNL][i % 4]; pxDisc(K, x, y, i % 2 ? 5 : 4, c); R(x - 1, y - 1, 2, 2, "#FFCA54"); }); }
        /* the couple. Everybody looks at them */
        const b1 = F(t * 2) % 2, b2 = 1 - b1; R(152, 104, 44, 2, SHD); poly(K, [[154, 79], [173, 79], [176, 104], [151, 104]], "#FFFFFF"); mini(K, 163, 105, LI, { d: 1, happy: 1, aR: [173, 95] }); [[155, 78, "#FFFFFF"], [160, 76, "#FFE08C"], [166, 76, "#FFFFFF"], [171, 78, MNL]].forEach(([x, y, c]) => { pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, c); });
        mini(K, 184, 105, SK, { d: -1, happy: 1, aL: [174, 95] }); R(181, 94, 2, 3, OUTL); R(183, 95, 2, 1, OUTL); R(185, 94, 2, 3, OUTL);
        /* guests, and the smallest violin */
        R(105, 119, 40, 2, SHD); mini(K, 114, 119 - b1, YE, { d: 2, up: 1, happy: 0, aR: [125, 103 - b1], aL: [103, 103 - b1] }); mini(K, 137, 120 - b2, MI, { d: 2, up: 1, aR: [146, 113 - b2] });
        R(219, 119, 26, 2, SHD); const bw = Math.sin(t * 7) * 2; mini(K, 232, 119, YE, { d: -2, up: 0, happy: 1, aL: [211, 113] });
        ["............####..####..", "...........#oooo##oooo#.", ".####......#oooooooooo#.", "#kkkk#######oooooooooooo#", "#kkkkkkkkkkkkkkkoooo#oo#", "#kkkk#######oooooooooooo#", ".####......#oooooooooo#.", "...........#oooo##oooo#.", "............####..####.."].forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== ".") P(200 + x, 105 + y, r[x] === "#" ? OUTL : r[x] === "k" ? "#6B4A2E" : "#D9A76A"); });
        seg1(K, [214 + bw, 97], [220 + bw, 118], OUTL, 1); seg1(K, [215 + bw, 97], [221 + bw, 118], "#FFFFFF", 1); seg1(K, [237, 109], [221 + bw, 118], OUTL, 4); seg1(K, [237, 109], [221 + bw, 118], YE.c, 2); [[221 + bw, 118], [208, 113]].forEach(([x, y]) => { pxDisc(K, Math.round(x), y, 2, OUTL); R(Math.round(x) - 1, y - 1, 3, 3, YE.l); });
        /* the person in the doorway holds a loop of the cable */
        const px = 58; R(60, 105, 34, 3, SHD); fig(K, "jim", px, py, 1, -1);         /* the socket in front, and the plug that sits in it */
        R(4, 144, 44, 2, SHD); CB.forEach((p, i) => { if (i % 2 && p[1] > 122) R(Math.round(p[0]) - 3, Math.round(p[1]) + 6, 8, 2, SHD); }); rope(K, C1, 5); rope(clip(K, 0, 82, AW, AH), CB, 5, undefined, 6);
        rrect(K, 3, 112, 30, 33, 3, "#F4F7FB"); R(5, 113, 26, 1, "#FFFFFF"); R(30, 116, 2, 26, "#C9D2E0"); box(9, 118, 15, 12, "#C9D7FF"); R(12, 121, 9, 6, OUTL); [11, 15, 19].forEach((x, i) => { box(x, 135, 4, 4, (F(t * 6) + i) % 3 ? MNT : MNL); });
        rbox(32, 123, 5, 17, "#B8BEC6"); rbox(36, 125, 12, 13, "#FFFFFF"); R(38, 127, 8, 2, "#DCE6F7"); [39, 42, 45].forEach((x) => R(x, 131, 1, 5, "#B8BEC6")); 
        armW(K, "jim", [px + 4, py + 46], [px, py + 65]); armW(K, "jim", [px + 32, py + 46], [px + 36, py + 65]);
      });
    },
  };
  /* a rectangle with round corners and a dark line */
  const rrect = (K, x, y, w, h, r, fill, line = OUTL) => { for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, line); } if (fill) { x += 1; y += 1; w -= 2; h -= 2; r -= 1; for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, fill); } } };

  SC.breeze = {
    dur: 11.6, still: 11,
    build(svg, api) {
      const W = { note: "ask first", a: "an instruction", b: "a real permission" };
      const OP = 1.9, OP2 = 2.5, N1 = 3.1, N1E = 5.5, N2 = 2.7, N2E = 4, DO = 4.4, DO2 = 5.2, RT = 5.7, RT2 = 6.4, L1 = 6.5, L2 = 7.5, PW = 6.8, PW2 = 7.9, CS = 8.3, CS2 = 8.9, DN = 9.1;
      const XL = 62, XR = 140, CW = 42, CT = 40, CB = 121, FA = 134;
      const PA = spline([[XL + 21, 60], [98, 38], [126, 26], [156, 34], [170, 62], [158, 96], [136, 126], [120, 139]]), PB = spline([[XR + 21, 60], [174, 42], [194, 34], [222, 26]]);
      const pt = (A, k) => A[Math.min(A.length - 1, Math.round(k * (A.length - 1)))];
      const kA = (t) => { const k = run1(t, N1, N1E); return 1 - Math.pow(1 - k, 1.6); }, kB = (t) => run1(t, N2, N2E);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 116, "#FFF9EA", "#FFFEF9", "#F8EDD0");
        const op = mov(t, OP, OP2) * (1 - mov(t, CS, CS2)), wind = cl((t - OP - 0.2) / 0.4) * (1 - cl((t - CS2 + 0.3) / 0.4));
        /* the window with two sashes that swing into the room */
        const X = 10, Y = 16, WW = 32, H = 54; box(X - 4, Y - 4, WW + 8, H + 8, "#DDB98D"); K.vgrad(X, Y, WW, H, "#9BD2F8", "#E4F4FE", 6); { const G = clip(K, X, Y, X + WW, Y + H), c = ((t * 5) % 50) - 14 + X; pxDisc(G, c, 30, 4, "#FFFFFF"); pxDisc(G, c + 6, 28, 5, "#FFFFFF"); pxDisc(G, c + 12, 31, 3, "#FFFFFF"); for (let q = 6; q < 46; q += 8) pxDisc(G, q, Y + H, 5, "#8FD08A"); } R(X - 1, Y - 1, WW + 2, 1, OUTL); R(X - 1, Y - 1, 1, H + 2, OUTL); R(X + WW, Y - 1, 1, H + 2, OUTL);
        [[X, 1], [X + WW - 1, -1]].forEach(([h, s]) => { const th = op * 1.9, w = Math.cos(th) * 16, e = Math.sin(th) * 6, x1 = h + s * w, q = (u, v) => [h + s * w * u, lerp(lerp(Y, Y - e, u), lerp(Y + H - 1, Y + H - 1 + e * 1.2, u), v)]; if (Math.abs(w) < 2) { seg1(K, [h, Y], [h, Y + H], OUTL, 3); return; } poly(K, [q(0, 0), q(1, 0), q(1, 1), q(0, 1)], "#FFFFFF"); if (Math.abs(w) > 6) [[0.08, 0.46], [0.54, 0.92]].forEach(([a, b]) => poly(K, [q(0.2, a), q(0.8, a), q(0.8, b), q(0.2, b)], "#CDE9FB")); });
        box(X - 7, Y + H + 1, WW + 14, 5, "#F2DDBD");
        /* the breeze */
        if (wind > 0) for (let i = 0; i < 5; i++) { const s = ((t * 0.75 + i * 0.37) % 1) * 230 - 10, y0 = 24 + i * 15; let last = null; for (let u = 0; u < 34; u += 2) { const x = s + u, y = y0 + Math.sin(x * 0.07 + i) * 5, q = [x, y]; if (last && x > 44 && x < 199) seg1(K, last, q, u > 6 && u < 28 ? "#A9D4F5" : "#D5EAFA", 2); last = q; } }
        /* two cupboards of one size */
        const cup = (x, k, jit, lock) => {
          R(x - 1, CB + 1, CW + 4, 2, SHD); box(x, CT, CW, CB - CT, "#8FA9F8"); R(x + 1, CT + 1, CW - 2, 2, "#C9D7FF"); [x + 2, x + CW - 7].forEach((q) => box(q, CB - 1, 5, 4, "#6C8EF5"));
          const ix = x + 3, iw = CW - 6, iy = CT + 5, ih = CB - CT - 9;
          if (k > 0 || jit) { box(ix, iy, iw, ih, k > 0 ? "#FFF6DC" : "#3A3843"); if (k > 0) [[24, ["#7FD8AE", "#B69CFF", "#FFE08C", "#8FC3F7", "#7FD8AE"]], [47, ["#FFE08C", "#8FC3F7", "#B69CFF", "#7FD8AE", "#FFE08C"]], [70, ["#B69CFF", "#7FD8AE", "#8FC3F7", "#FFE08C", "#B69CFF"]]].forEach(([y, c], r) => { c.forEach((q, i) => { const h = 15 - ((i * 3 + r * 2) % 4), fx = ix + 3 + i * 6; box(fx, iy + y - h, 6, h + 1, q); R(fx + 2, iy + y - h + 3, 2, 4, "#FFFFFF"); }); box(ix, iy + y, iw, 3, "#DDB98D"); }); }
          const th = k * 2.05, w = Math.cos(th) * (iw - 1), e = Math.sin(th) * 7, hx = ix, q = (u, v) => [hx + jit + w * u, lerp(iy - e * u, iy + ih - 1 + e * u, v)];
          if (Math.abs(w) > 1.5) { poly(K, [q(0, 0), q(1, 0), q(1, 1), q(0, 1)], w < 0 ? "#DCE5FF" : "#B7C8FA"); if (Math.abs(w) > 9) poly(K, [q(0.12, 0.05), q(0.88, 0.05), q(0.88, 0.95), q(0.12, 0.95)], w < 0 ? "#DCE5FF" : "#B7C8FA", w < 0 ? "#B7C8FA" : "#8FA9F8"); } else seg1(K, [hx, iy], [hx, iy + ih], OUTL, 3);
          if (!lock) { const p = q(0.86, 0.6); if (w > 6) { rbox(Math.round(p[0]) - 2, Math.round(p[1]) - 4, 4, 9, "#FFCA54"); } }
        };
        const kd = mov(t, DO, DO2), rt = t > RT && t < RT2 ? Math.round(Math.sin((t - RT) * 26) * 1.6 * (1 - (t - RT) / (RT2 - RT)) - 0.6) : 0;
        cup(XL, kd, 0, 0); cup(XR, 0, rt, 1);
        /* the padlock hangs across the edge of the right door */
        { const lx = XR + 28 + rt, ly = 82, r = rt * 1.5; box(lx - 5, ly - 4, 17, 6, "#B8BEC6"); R(lx - 4, ly - 3, 15, 1, "#E3E7EE"); const c = [lx + r * 0.5, ly + 6]; for (let a = 180; a <= 360; a += 6) { const q = (a * Math.PI) / 180; R(Math.round(c[0] + Math.cos(q) * 6) - 1, Math.round(c[1] + Math.sin(q) * 7) - 1, 4, 4, OUTL); } for (let a = 180; a <= 360; a += 6) { const q = (a * Math.PI) / 180; R(Math.round(c[0] + Math.cos(q) * 6), Math.round(c[1] + Math.sin(q) * 7), 2, 2, "#D5DAE3"); } rrect(K, Math.round(lx - 10 + r), ly + 6, 22, 18, 3, MNT); R(Math.round(lx - 8 + r), ly + 8, 18, 2, MNL); pxDisc(K, Math.round(lx + 1 + r), ly + 14, 2, OUTL); R(Math.round(lx + r), ly + 15, 3, 5, OUTL); if (t > RT && t < RT2) [[-14, 8], [15, 8], [-14, 18], [15, 18]].forEach(([a, b]) => R(lx + a, ly + b, 2, 2, MND)); }
        /* the small agent looks at one cupboard, then at the other */
        const cx = 121, dd = t < N1 ? 0 : t < L1 ? (t < 4.2 ? 2 : -2) : t < L2 ? -2 : t < 9.4 ? 2 : t < 10.2 ? -2 : 2; R(cx - 14, FA, 29, 2, SHD); robo(K, cx, FA, MI, { d: t > RT - 0.1 && t < L1 ? 2 : dd, up: t > N1 && t < 4 ? 2 : 0, happy: 0 });
        /* the note has landed on the floor: its shadow */
        const ka = kA(t); if (ka > 0.93) R(107, 147, 28, 1, SHD);
        /* the note from the right cupboard has turned over: its blank back */
        const kb = kB(t); if (kb > 0 && kb < 1) { const p = pt(PB, kb); if (p[0] > 180) { const a = t * 6, c = Math.cos(a) * 0.35, s = Math.sin(a) * 0.35, q = (u, v) => [p[0] + u * Math.cos(s) - v * Math.sin(s), p[1] + u * Math.sin(s) + v * Math.cos(s)]; poly(K, [q(-13, -7 + c * 5), q(13, -7), q(13, 7 - c * 5), q(-13, 7)], "#FFF0C0"); } }
        /* a person closes the window */
        const pw = mov(t, PW, PW2), px = Math.round(lerp(-44, 6, pw)); if (pw > 0) { const py = 84 - (pw < 1 ? F0(t * 8) % 2 : 0), re = mov(t, CS - 0.4, CS) * (1 - mov(t, CS2 + 0.1, DN + 0.4)), cl2 = mov(t, CS, CS2); R(px + 2, 147, 34, 2, SHD); fig(K, "pam", px, py, 1, re > 0.3 ? 1 : 0); armW(K, "pam", [px + 5, py + 45], [lerp(px + 1, lerp(5, 12, cl2), re), lerp(py + 55, 72, re)]); armW(K, "pam", [px + 31, py + 45], [lerp(px + 35, lerp(47, 40, cl2), re), lerp(py + 55, 72, re)]); }
      }, (g) => {
        const NO = { size: 19, h: 58, pad: 12, rx: 2, fill: PYL }, N = mpl(g, W.note, NO).g, M = mpl(g, W.note, NO).g, A = mpl(g, W.a, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, W.b, { size: 18, fill: MNL }).g;
        return (t) => { popPut(A, t, 0.4, 332, 532); popPut(B, t, 0.9, 644, 532);
          const fl = (n, P0, k, t0, land) => { const p = pt(P0, k), q = land ? 1 - cl((k - 0.75) / 0.25) : 1, w = k > 0 ? Math.sin((t - t0) * 9) * q : 0; put(n, p[0] * 4, p[1] * 4, 1, 1 - Math.abs(w) * 0.28, w * 16 + (k > 0 && land ? -4 * k : 0)); return p; };
          const flut = t > OP2 && t < N1 ? Math.sin(t * 24) * 3 : 0; fl(N, PA, kA(t), N1, 1); if (flut) put(N, PA[0][0] * 4, PA[0][1] * 4, 1, 1, flut); const p = fl(M, PB, kB(t), N2, 0); if (t > OP2 && t < N2) put(M, PB[0][0] * 4, PB[0][1] * 4, 1, 1, Math.sin(t * 24 + 1) * 3); see(M, p[0] > 180 ? 0 : 1); };
      });
    },
  };

  SC.switch = {
    dur: 12.6, still: 12,
    build(svg, api) {
      const W = { a: "automatic review off", b: "the monitor saw it", c: "no human review" };
      const IN = 0.9, RE = 1, RE2 = 1.5, DN = 1.7, DN2 = 2, LA = 2.3, UP = 2.9, LB = 3.3, PC = 4, PC2 = 4.5, LK = 4.8, N1 = 5.2, N1E = 6.1, N2 = 6.4, N2E = 7.3, WR = 7.6, WR2 = 8.5, DO = 8.8, DO2 = 9.1, PU = 9.2, PU2 = 9.8, DC = 9.9, DC2 = 10.2, LC = 10.6;
      const SX = 64, FP = 140, GX = 116, GF = 122, DT = 112;
      const nodOf = (t, a, b) => (t > a && t < b ? Math.round(Math.max(0, Math.sin(((t - a) / (b - a)) * Math.PI * 4)) * 3) : 0);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 108, "#EFFBF5", "#FCFFFD", "#DDF3E8");
        /* a picture on the far wall */
        box(156, 14, 34, 28, "#C29468"); R(158, 16, 30, 24, "#FFF9E3"); pxDisc(K, 166, 25, 4, "#FFE08C"); poly(K, [[164, 39], [174, 27], [184, 39]], MNT, null); poly(K, [[159, 39], [166, 32], [173, 39]], MND, null);
        /* the lamp over the switch */
        const dn = mov(t, DN, DN2), on = dn < 0.6; if (on) [[-17, 0], [17, 0], [-13, -10], [13, -10], [-13, 10], [13, 10]].forEach(([a, b]) => { const f = 1 + (Math.floor(t * 3) % 2) * 0.12; R(Math.round(SX + a * f) - 1, Math.round(34 + b * f) - 1, 3, 3, "#A5E8C8"); });
        rbox(SX - 7, 41, 15, 5, "#8E949E"); pxDisc(K, SX, 34, 10, OUTL); pxDisc(K, SX, 34, 9, on ? MNT : "#C3C8D1"); pxDisc(K, SX - 3, 31, 3, on ? "#E9FBF3" : "#E3E6EB"); R(SX - 6, 43, 13, 1, "#B8BEC6"); R(SX - 1, 46, 3, 6, OUTL); R(SX, 46, 1, 6, "#8E949E");
        /* the big switch */
        rrect(K, SX - 15, 51, 31, 45, 3, "#F4F7FB"); R(SX - 13, 53, 27, 1, "#FFFFFF"); R(SX + 13, 55, 2, 38, "#D5DAE3"); [[-11, 55], [10, 55], [-11, 91], [10, 91]].forEach(([a, y]) => R(SX + a, y, 2, 2, "#8E949E")); rbox(SX - 4, 57, 9, 33, "#6E7480"); R(SX - 3, 58, 7, 31, "#8E949E");
        const ky = lerp(62, 86, dn), KN = [SX, ky]; seg1(K, [SX, 74], KN, OUTL, 5); seg1(K, [SX, 74], KN, "#D5DAE3", 3); rbox(SX - 10, Math.round(ky) - 4, 21, 9, "#FFCA54"); R(SX - 8, Math.round(ky) - 3, 17, 1, "#FFE9A8");
        /* an empty chair, and a telephone that does not ring */
        R(150, 141, 48, 2, SHD); box(153, 118, 3, 23, "#A37853"); box(171, 118, 3, 23, "#A37853"); box(152, 90, 23, 26, "#A37853"); R(153, 91, 21, 1, "#C29468"); box(155, 94, 17, 17, "#FFE08C"); R(156, 95, 15, 2, "#FFF3CC"); box(150, 115, 27, 6, "#FFE08C"); R(151, 116, 25, 1, "#FFF3CC"); box(150, 120, 27, 3, "#A37853");
        box(188, 121, 3, 20, "#A37853"); box(184, 139, 11, 3, "#A37853"); box(180, 117, 19, 4, "#DDB98D"); { poly(K, [[184, 109], [195, 109], [198, 117], [181, 117]], "#B8BEC6"); pxDisc(K, 189, 113, 2, "#FFFFFF"); P(189, 113, OUTL); rbox(181, 104, 17, 5, "#8E949E"); R(183, 105, 13, 1, "#D5DAE3"); }
        /* the guard at its small desk */
        const up = t > UP && t < PC, nod = nodOf(t, N1 + 0, N1), gn = nodOf(t, N2, N2E), wr = run1(t, WR, WR2), pu = mov(t, PU, PU2), dr = mov(t, DO, DO2) * (1 - mov(t, DC, DC2)), pk = mov(t, PC, PC2);
        const gd = t < UP ? 1 : t < WR - 0.1 ? -2 : t < DC2 + 0.2 ? 1 : -2, gu = t < UP ? 0 : up ? 2 : 0;
        const BK = [131, 108], pt = wr > 0 && wr < 1 ? [BK[0] - 5 + wr * 9, 107 + Math.sin(wr * 28) * 1.2] : null, go2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], RS = [124, 112]; let aR = RS, pen = 0; const aL = [GX - 6, GF - 9];
        if (t > PC - 0.4) aR = go2(RS, [134, 105], mov(t, PC - 0.4, PC)); if (pk > 0) { aR = go2([134, 105], [134, 101], pk); pen = 1; } if (t > WR - 0.3) aR = go2([134, 101], [BK[0] - 1, 104], mov(t, WR - 0.3, WR)); if (pt) aR = [pt[0] + 4, pt[1] - 3]; if (t >= WR2) { pen = 0; aR = go2([139, 104], [139, 106], mov(t, WR2, WR2 + 0.2)); } if (t > DO - 0.25) aR = go2([139, 106], [130, 114], mov(t, DO - 0.25, DO)); if (dr > 0 && t < PU) aR = go2([130, 114], [139, 108], mov(t, DO2 - 0.1, PU)); if (pu > 0) aR = go2([139, 108], [134, 119], pu); if (t > PU2) aR = go2([134, 119], [130, 119 - (1 - dr) * 4], mov(t, PU2, DC)); if (t > DC) aR = [130, 115 + dr * 6]; if (t > DC2) aR = go2([130, 115], RS, mov(t, DC2, DC2 + 0.4));
        R(GX - 24, 141, 50, 2, SHD); robo(K, GX, GF, MI, { d: gd, up: gu, nod: gn, cap: 1, aL, aR });
        /* binoculars on a strap */
        { const y = GF - 19 + Math.round(gn / 3); seg1(K, [GX - 6, GF - 21], [GX - 4, y], OUTL, 1); seg1(K, [GX + 6, GF - 21], [GX + 4, y], OUTL, 1); rbox(GX - 7, y, 7, 9, "#4B4F5E"); rbox(GX + 1, y, 7, 9, "#4B4F5E"); R(GX - 1, y + 2, 3, 3, "#6E7480"); R(GX - 6, y + 6, 5, 2, "#CDE9FB"); R(GX + 2, y + 6, 5, 2, "#CDE9FB"); }
        [aL, aR].forEach((p, i) => { seg1(K, [GX + (i ? 9 : -9), GF - 15], p, OUTL, 5); seg1(K, [GX + (i ? 9 : -9), GF - 15], p, MI.c, 3); });
        box(92, DT, 50, 5, "#DDB98D"); R(93, DT + 1, 48, 1, "#F2DDBD"); box(95, DT + 4, 4, 26, "#A37853"); box(135, DT + 4, 4, 26, "#A37853"); box(97, DT + 4, 40, 15, "#C29468"); R(98, DT + 5, 38, 1, "#D9B486");
        /* the drawer */
        { const o = Math.round(dr * 6), y = DT + 6 + o; if (o) { box(117, DT + 6, 18, 11, "#5E4430"); } if (t > PU && t < DC2 && pu > 0.35) { const C = clip(K, 0, 0, SW, y + 1); note(C, 126, lerp(108, y + 3, pu), 0, 1); } box(116, y, 20, 11, "#DDB98D"); R(117, y + 1, 18, 1, "#F2DDBD"); rbox(123, y + 4, 6, 3, "#FFCA54"); }
        /* the notebook, one short line of handwriting, the pencil */
        if (pu <= 0.35) note(K, lerp(BK[0], 126, pu), lerp(108, 112, pu), wr, 0); const pcl = (a, b) => { seg1(K, a, b, OUTL, 3); seg1(K, a, b, "#FFCA54", 1); }; if (pen) { if (pt) pcl(pt, [pt[0] + 7, pt[1] - 9]); else pcl([aR[0] - 4, aR[1] + 4], [aR[0] + 3, aR[1] - 6]); } else if (pu <= 0.35) pcl([BK[0] - 5, lerp(110, 113, pu)], [BK[0] + 5, lerp(110, 113, pu)]);
        [aL, aR].forEach((p) => dot2(K, p, MI.l));
        /* the person */
        const pin = mov(t, 0, IN), px = Math.round(lerp(-40, 7, pin)), wk = pin < 1 ? F0(t * 8) % 2 : 0, py = FP - 64 - wk, pn = nodOf(t, N1, N1E), re = mov(t, RE, RE2) * (1 - mov(t, DN2 + 0.3, DN2 + 0.8)); R(px + 2, FP + 1, 34, 2, SHD); fig(K, "dwight", px, py, 1, t > RE && t < LK - 1.4 ? 1 : 0, pn); armW(K, "dwight", [px + 5, py + 45], [px + 1, py + 55]); armW(K, "dwight", [px + 31, py + 45], [lerp(px + 35, SX - 9, re), lerp(py + 55, ky + 1, re)]);
      }, (g) => {
        const A = mpl(g, W.a, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, W.b, { size: 18, fill: MNL }).g, C = mpl(g, W.c, { size: 18, fill: PYL }).g;
        return (t) => { popPut(A, t, LA, 256, 58); popPut(B, t, LB, 464, 254); popPut(C, t, LC, 692, 324); };
      });
    },
  };
  /* a small notebook. k is how much of its line is written, shut closes it */
  const note = (K, x, y, k, shut) => { x = Math.round(x); y = Math.round(y); if (shut) { K.rbox(x - 7, y - 5, 15, 9, "#FFE08C"); K.R(x - 5, y - 4, 2, 7, "#E3B93E"); return; } poly(K, [[x - 7, y - 4], [x + 7, y - 4], [x + 9, y + 4], [x - 9, y + 4]], "#FFFFFF"); K.R(x - 7, y - 5, 15, 2, "#FFE08C"); K.R(x - 7, y - 6, 15, 1, OUTL); let q = null; for (let i = 0; i < 10 * k; i++) { const p = [x - 5 + i, y - 1 + (i % 4 < 2 ? 0 : -1)]; if (q) seg1(K, q, p, "#6E7480"); q = p; } };

  /* the set of pixels a drawing covers, so that a shadow is laid down once and stays even */
  const cover2 = (draw) => { const S2 = new Set(); draw(pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) S2.add((y + j) * 1000 + x + i + 200); } })); return S2; };
  /* a soft shadow: the shape, then a paler edge around it. k makes it grow out of its middle */
  const shade = (K, S2, cx, cy, k, a) => { if (k <= 0) return; const E = new Set(); S2.forEach((v) => [1, -1, 1000, -1000, 1001, 999, -1001, -999].forEach((d) => { if (!S2.has(v + d)) E.add(v + d); })); [[S2, 0.44], [E, 0.2]].forEach(([T, o]) => { const c = `rgba(74,66,120,${(o * a).toFixed(3)})`; if (k >= 1) T.forEach((v) => K.P(cx + (v % 1000) - 200, cy + Math.floor(v / 1000), c)); else { const D = new Set(); T.forEach((v) => D.add(Math.round((Math.floor(v / 1000) - OFF) * k + OFF) * 1000 + Math.round(((v % 1000) - 200) * k) + 200)); D.forEach((v) => K.P(cx + (v % 1000) - 200, cy + Math.floor(v / 1000), c)); } }); };
  const OFF = 60;
  const QM = cover2((Q) => { const D = (x, y, r) => pxDisc(Q, Math.round(x), Math.round(y) + OFF, r, "#000"); for (let a = 175; a <= 405; a += 4) { const r = (a * Math.PI) / 180; D(Math.cos(r) * 13, -12 + Math.sin(r) * 12, 4); } for (let k = 0; k <= 1; k += 0.1) { const p = qb([9, -4], [0, 2], [0, 12], k); D(p[0], p[1], 4); } D(0, 23, 5); });
  const walkers = [0, 1].map((f) => cover2((Q) => { [-22, 0, 22].forEach((x, i) => { const s = (f + i) % 2, y = OFF + 25 - (s ? 1 : 0); Q.R(x - 8, y - 36, 17, 14, "#000"); Q.R(x - 7, y - 37, 15, 16, "#000"); Q.R(x - 10, y - 32, 21, 6, "#000"); Q.R(x, y - 42, 1, 5, "#000"); Q.R(x - 1, y - 44, 3, 3, "#000"); Q.R(x - 6, y - 21, 13, 12, "#000"); [[-3, s ? -9 : -4], [3, s ? 9 : 4]].forEach(([a, b]) => { seg1(Q, [x + a, y - 10], [x + b * 0.7, y - 1], "#000", 4); Q.R(Math.round(x + b * 0.7) - 2, OFF + 23, 6, 2, "#000"); }); seg1(Q, [x + 5, y - 19], [x + (s ? 10 : 7), y - 11], "#000", 3); seg1(Q, [x - 5, y - 19], [x - (s ? 10 : 7), y - 11], "#000", 3); }); }));

  SC.shadow = {
    dur: 11.8, still: 11.2,
    build(svg, api) {
      const W = { note: "avoid intervention", l: "keep the team on track", r: "unsure" };
      const A1 = 1.5, A2 = 2.2, LA = 2.3, B1 = 3.9, B2 = 4.6, LB = 4.7, G1 = 6.2, G2 = 7.1, G3 = 7.9, G4 = 8.7, G5 = 9.5, SC1 = 8;
      const LX = 44, RX = 156, CY = 40, TT = 118, NX = 100, NY = 110;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 108, "#ECE9FA", "#F6F4FD", "#E2DDF5"); R(99, 0, 1, 104, "#CFC8EC"); R(100, 0, 1, 104, "#FFFFFF");
        const a = mov(t, A1, A1 + 0.15), b = mov(t, B1, B1 + 0.15), ka = mov(t, A1, A2), kb = mov(t, B1, B2);
        /* the light of each lamp passes the note and lands on the wall across from it */
        const G = clip(K, 0, 0, SW, 104), spot = (cx, k) => { if (k > 0) { ell(G, cx, CY, 39, 35, `rgba(255,246,196,${(0.5 * k).toFixed(3)})`); ell(G, cx, CY, 37, 33, `rgba(255,250,222,${(0.95 * k).toFixed(3)})`); } }; spot(RX, a); spot(LX, b);
        shade(G, QM, RX, CY - OFF, ka, 1); shade(G, walkers[F0(t * 2.5) % 2], LX, CY - OFF, kb, 1);
        const C = clip(K, 0, 0, SW, TT); if (a > 0) poly(C, [[47, 98], [47, 105], [77, 115], [77, 94]], "rgba(255,232,140,0.4)", null); if (b > 0) poly(C, [[153, 98], [153, 105], [123, 115], [123, 94]], "rgba(255,232,140,0.4)", null);
        /* the person with the magnifying glass, behind the table */
        { const px = 82, py = 54, d = t < A2 - 0.4 ? 1 : t < B1 + 0.3 ? 1 : t < G1 ? -1 : t < G2 ? 1 : t < G3 ? -1 : t < G4 ? 1 : t < G5 ? -1 : 0, up = t < A2 - 0.4 ? -1 : t < G5 ? 1 : 0, C2 = clip(K, 0, 0, SW, TT); fig(C2, "phyllis", px, py, d, up);
          const g = mov(t, G1 - 0.4, G1), gp = [lerp(px + 36, 127, g), lerp(py + 57, 94, g)]; armW(C2, "phyllis", [px + 31, py + 45], gp); if (g > 0) { const c = [Math.round(gp[0] + 4), Math.round(gp[1] - 13)]; seg1(C2, [gp[0] + 1, gp[1] - 1], [c[0] - 1, c[1] + 6], OUTL, 4); seg1(C2, [gp[0] + 1, gp[1] - 1], [c[0] - 1, c[1] + 6], "#8E949E", 2); pxDisc(C2, c[0], c[1], 8, OUTL); pxDisc(C2, c[0], c[1], 7, "#6C8EF5"); pxDisc(C2, c[0], c[1], 5, "#EAF6FF"); C2.R(c[0] - 3, c[1] - 3, 3, 1, "#FFFFFF"); C2.R(c[0] - 3, c[1] - 2, 1, 2, "#FFFFFF"); }
          const sc = mov(t, SC1, SC1 + 0.4), wg = sc >= 1 ? Math.round(Math.sin(t * 11) * 1.4) : 0; /* the arm goes round the head with a bent elbow, so it never covers the face */ const eb = [lerp(px + 3, px - 4, sc), lerp(py + 50, py + 27, sc)]; seg1(C2, [px + 5, py + 45], eb, OUTL, 7); seg1(C2, [px + 5, py + 45], eb, tint("phyllis", 6, 21), 5); armW(C2, "phyllis", eb, [lerp(px + 1, px + 3 + wg, sc), lerp(py + 55, py + 4, sc)]); seg1(C2, [px + 5, py + 45], eb, tint("phyllis", 6, 21), 5); if (sc <= 0) hand(C2, "phyllis", [px + 1, py + 55]); }
        /* the table, a lamp at each end */
        box(16, TT, 168, 6, "#DDB98D"); R(17, TT + 1, 166, 1, "#F2DDBD"); box(18, TT + 5, 164, 5, "#C29468"); box(22, TT + 9, 156, 23, "#C29468"); R(23, TT + 10, 154, 1, "#DDB98D"); [23 + 51, 23 + 103].forEach((x) => R(x, TT + 11, 1, 20, "#A37853")); R(22, 149, 156, 1, SHD);
        [[30, 1, a], [170, -1, b]].forEach(([x, s, k]) => { rbox(x - 8, TT - 4, 17, 5, "#8FA9F8"); R(x - 6, TT - 3, 13, 1, "#C9D7FF"); const e = [x - s * 4, TT - 15], h = [x + s * 9, TT - 20]; [[[x, TT - 4], e], [e, h]].forEach(([u, v]) => seg1(K, u, v, OUTL, 4)); [[[x, TT - 4], e], [e, h]].forEach(([u, v]) => seg1(K, u, v, "#8FA9F8", 2)); poly(K, [[h[0] - s * 2, h[1] - 4], [h[0] + s * 8, h[1] - 3], [h[0] + s * 8, h[1] + 8], [h[0] - s * 2, h[1] + 4]], "#8FA9F8"); R(h[0] + (s > 0 ? 7 : -9), h[1] - 2, 3, 10, OUTL); R(h[0] + (s > 0 ? 8 : -8), h[1] - 1, 1, 8, k > 0 ? "#FFE680" : "#C3C8D1"); if (k > 0) R(h[0] + (s > 0 ? 9 : -10), h[1], 2, 6, "#FFF6C8"); pxDisc(K, Math.round(e[0]), e[1], 2, OUTL); });
        /* the foot of the note */
        poly(K, [[NX - 20, TT - 2], [NX + 20, TT - 2], [NX + 24, TT + 2], [NX - 24, TT + 2]], "#E9E3D2"); 
      }, (g) => {
        const N = mpl(g, W.note, { size: 18, h: 50, pad: 10, rx: 2, fill: "#FFFDF4" }).g, A = mpl(g, W.r, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, W.l, { size: 18, fill: "#FFFFFF" }).g;
        put(N, NX * 4, NY * 4); return (t) => { popPut(A, t, LA, RX * 4, 326); popPut(B, t, LB, LX * 4, 326); };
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
