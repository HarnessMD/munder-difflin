/* Bright coded scenes for "Hy4.1 flash: can you run it?". Vanilla JS, no library.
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
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* a box with round corners, turned by a: c its middle */
  const turn2 = (c, a) => (x, y) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)];
  const rr = (K, c, w, h, a, r, fill, line = OUTL) => { const q = turn2(c, a), P0 = []; [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([i, j, d]) => { for (let k = 0; k <= 4; k++) { const z = ((d + k * 22.5) * Math.PI) / 180; P0.push(q(i * (w / 2 - r) + Math.cos(z) * r, j * (h / 2 - r) + Math.sin(z) * r)); } }); poly(K, P0, fill, line); };
  /* a soft tube through some points */
  const tube = (K, pts, w, c, l) => { [[OUTL, w + 2], [c, w]].forEach(([k, q]) => { for (let i = 0; i + 1 < pts.length; i++) { seg1(K, pts[i], pts[i + 1], k, q); } }); if (l) for (let i = 0; i + 1 < pts.length; i++) seg1(K, [pts[i][0] - 1, pts[i][1] - Math.floor(w / 4)], [pts[i + 1][0] - 1, pts[i + 1][1] - Math.floor(w / 4)], l, Math.max(1, Math.floor(w / 5))); };
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* a painter that turns the picture round a point: q quarter turns, then mirrored when m is set */
  const turnP = (K, cx, cy, q, m = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { let a = x - cx, b = y - cy, c = w, d = h; for (let i = 0; i < q; i++) { const n = [-(b + d), a, d, c]; a = n[0]; b = n[1]; c = n[2]; d = n[3]; } if (m) a = -(a + c); K.R(cx + a, cy + b, c, d, this.fillStyle); } });
  /* a cast member at its own size, 18 wide and 32 high, with arms that reach a point */
  const small = (K, n, x, y, d = 0) => { x = Math.round(x); y = Math.round(y); K.agent(n, x, y, 32); if (d) look(K, x, y, d, 1); };
  const arm1 = (K, n, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, tint(n, 6, 21), 3); K.rbox(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, tint(n, 8, 10)); };
  /* a paper cup */
  const cup = (K, x, f, c = MNT) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 3, f - 7, 7, 7, "#FFFFFF"); K.R(x - 2, f - 5, 5, 2, c); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Hy4.1 flash: can you run it?", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), FL = 112; hall(K, AW, AH, FL, "#FFF6DE", "#FFFDF6", "#F6E8C6"); R(0, 0, AW, 6, "#FFFFFF"); R(0, 6, AW, 1, "#E9D9B4");
        /* a window, a shelf with folders */
        pane(K, 12, 18, 42, 32); R(9, 50, 48, 3, "#DDB98D"); box(84, 44, 40, 4, "#DDB98D"); [[87, MNT], [93, "#CDB8FF"], [99, "#FFE08C"], [105, BLU]].forEach(([x, c], i) => { rbox(x, 28 + (i % 2) * 2, 6, 16 - (i % 2) * 2, c); R(x + 2, 32 + (i % 2) * 2, 2, 4, "#FFFFFF"); }); rbox(114, 36, 7, 8, "#FFFFFF"); pxDisc(K, 117, 32, 4, OUTL); pxDisc(K, 117, 32, 3, MNT);
        /* the doorway, as high as the room */
        box(222, 6, 94, 138, "#EBCFA3"); box(228, 12, 82, 132, "#EAF6FF"); K.vgrad(229, 13, 80, 100, "#BFE6FB", "#F7FDFF", 7); [[262, 64], [285, 52]].forEach(([x, y], i) => { K.R(x, y, 24, 60, i ? "#E6DEFF" : "#DDF1EA"); K.R(x - 1, y - 3, 26, 3, "#CDB8E8"); for (let j = y + 6; j < 110; j += 11) for (let q = x + 4; q < x + 20; q += 9) R(q, j, 5, 6, "#FFFFFF"); }); R(229, 113, 80, 30, "#E3E0DA"); R(229, 113, 80, 1, "#CFC5B2");
        /* the one who pushes from behind */
        { const n = "stanley", x = 263, y = 79 + (Math.sin(w4 * 2) > 0.4 ? 1 : 0); ell(K, x + 18, 143, 17, 2, SHD); fig(K, n, x, y, -1, 0); armW(K, n, [x + 31, y + 45], [x + 34, y + 55]); armW(K, n, [x + 5, y + 45], [257, y + 36]); }
        /* the crate on its trolley */
        const CX0 = 138, CW = 116, CT = 8, CB = 128; ell(K, CX0 + 58, 143, 62, 2, SHD); [CX0 + 12, CX0 + CW - 13].forEach((x) => { pxDisc(K, x, 138, 5, OUTL); pxDisc(K, x, 138, 4, "#8E949E"); pxDisc(K, x, 138, 1, "#FFFFFF"); }); box(CX0 - 5, CB, CW + 9, 6, BLU); R(CX0 - 4, CB + 1, CW + 7, 1, "#A9BFFF");
        box(CX0, CT, CW, CB - CT + 1, "#EBCFA3"); for (let i = 1; i < 9; i++) { const x = CX0 + 8 + Math.round((i * (CW - 16)) / 9); R(x, CT + 9, 1, CB - CT - 17, "#C29468"); R(x + 1, CT + 9, 1, CB - CT - 17, "#F6E2C2"); } poly(K, [[CX0 + 8, CB - 18], [CX0 + CW - 18, CT + 9], [CX0 + CW - 9, CT + 9], [CX0 + CW - 9, CT + 17], [CX0 + 17, CB - 9], [CX0 + 8, CB - 9]], "#DDB98D");
        [[CX0, CT, CW, 10], [CX0, CB - 9, CW, 10], [CX0, CT, 10, CB - CT + 1], [CX0 + CW - 10, CT, 10, CB - CT + 1]].forEach(([x, y, w, h]) => box(x, y, w, h, "#DDB98D")); [[CX0, CT], [CX0 + CW - 10, CT], [CX0, CB - 9], [CX0 + CW - 10, CB - 9]].forEach(([x, y]) => { R(x + 4, y + 4, 2, 2, "#8A7A66"); }); R(CX0 + 11, CT + 1, CW - 22, 1, "#F2DDBD");
        /* its tag, on a string */
        seg1(K, [212, 24], [184, 37], "#5B6478", 1); seg1(K, [212, 24], [240, 37], "#5B6478", 1); pxDisc(K, 212, 23, 2, OUTL); pxDisc(K, 212, 23, 1, "#B8BEC6"); rbox(172, 37, 80, 26, "#FFFFFF"); R(174, 60, 76, 1, "#DDE3EE");
        /* the long scroll with the small print */
        rbox(143, 27, 25, 6, "#CDB8FF"); R(144, 28, 23, 1, "#E6DEFF"); box(145, 32, 21, 102, "#FFFFFF"); R(146, 33, 19, 2, "#E4EAF4"); for (let y = 38; y < 130; y += 4) R(148, y, y % 12 === 2 ? 9 : 15 - (y % 5), 1, "#A9B4C6"); poly(K, [[145, 132], [166, 132], [172, 140], [150, 143], [128, 142], [134, 137]], "#FFFFFF"); [[139, 139], [148, 137], [157, 139]].forEach(([x, y]) => R(x, y, 6, 1, "#A9B4C6")); pxDisc(K, 128, 139, 3, OUTL); pxDisc(K, 128, 139, 2, "#EAF0FA");
        /* the colleague on the knees, with a big magnifying glass */
        { const n = "angela", x = 92, y = 82, lz = [153, Math.round(103 + br * 7)], h = [139, lz[1] + 14]; ell(K, x + 16, 143, 24, 2, SHD); rbox(x - 6, 135, 26, 8, tint(n, 7, 28)); rbox(x - 11, 134, 8, 9, "#474A5E"); fig(clip(K, 0, 0, AW, y + 50), n, x, y, 1, 0); rbox(x + 7, y + 47, 24, 13, tint(n, 7, 28)); armW(K, n, [x + 5, y + 45], [x + 4, y + 54]);
          seg1(K, [h[0] - 2, h[1] + 2], [lz[0] - 7, lz[1] + 7], OUTL, 6); seg1(K, [h[0] - 2, h[1] + 2], [lz[0] - 7, lz[1] + 7], "#B69CFF", 4); pxDisc(K, lz[0], lz[1], 12, OUTL); pxDisc(K, lz[0], lz[1], 11, "#B69CFF"); pxDisc(K, lz[0], lz[1], 9, OUTL); pxDisc(K, lz[0], lz[1], 8, "#F4FAFF"); const Q = clip(K, lz[0] - 7, lz[1] - 6, lz[0] + 8, lz[1] + 7), o = Math.round(br * 7); for (let i = -3; i < 4; i++) { const yy = lz[1] + i * 5 - (((o % 5) + 5) % 5); Q.R(lz[0] - 5, yy, i % 2 ? 8 : 11, 2, "#8895AC"); } R(lz[0] - 5, lz[1] - 6, 3, 1, "#FFFFFF"); arm2(K, n, [x + 31, y + 45], [x + 38, y + 50], h); }
        /* the tiny desk, the small laptop, the person with the tape measure */
        { const n = "ryan", x = 32, y = 57, atC = t < 2.5, top = Math.round(27 + (br + 1) * 2); ell(K, 44, 143, 38, 2, SHD); fig(K, n, x, y, atC ? 1 : -1, atC ? 1 : 0); 
          const hx = 77, hy = 90; box(hx - 2, top, 7, hy - top, "#FFE9A0"); for (let q = hy - 5; q > top + 1; q -= 4) R(hx - 1, q, (hy - q) % 3 ? 3 : 5, 1, "#8A7A66"); rbox(hx - 4, top - 3, 11, 4, "#B8BEC6"); rbox(hx - 6, hy - 4, 14, 12, "#FFCA54"); R(hx - 5, hy - 3, 12, 1, "#FFF3CC"); pxDisc(K, hx + 1, hy + 2, 2, "#FFFFFF"); arm2(K, n, [x + 31, y + 45], [x + 38, y + 47], [hx - 3, hy + 6]); armW(K, n, [x + 5, y + 45], [x + 2, 107]);
          box(10, 111, 70, 5, "#DDB98D"); R(11, 112, 68, 1, "#F2DDBD"); box(14, 115, 62, 21, "#EBCFA3"); R(15, 116, 60, 1, "#C29468"); [14, 70].forEach((q) => box(q, 115, 6, 28, "#C29468")); rbox(38, 121, 14, 5, "#DDB98D");
          poly(K, [[11, 97], [27, 97], [30, 110], [14, 110]], "#A7AEBB"); R(18, 102, 5, 3, "#EAF6FF"); box(14, 109, 24, 3, "#C9CFDC"); }
      }, (g) => { txt(g, 636, 164, "215.4 GB", { "text-anchor": "middle", "font-size": 46, "font-weight": 700, fill: OUTL }); });
    },
  };
  /* one elephant, seen from the side, looking right: x its middle, f the ground, s its scale. The small one is always drawn with s = 1.
     o: ph the step, tr the trunk (0 down, 1 up), band and medal, line the colour of its outline, plain for a shadow of itself */
  const eleph = (K, x, f, s, C, o = {}) => {
    const { ph = null, band = 0, medal = 0, line = OUTL, plain = 0, shut = 0 } = o, r = Math.round, X = (a) => r(x + a * s), Y = (b) => r(f + b * s), W = (w) => Math.max(1, r(w * s)); x = r(x); f = r(f);
    const E = (a, b, rx, ry, c, e = 0) => ell(K, X(a), Y(b), r(rx * s) + e, r(ry * s) + e, c);
    const leg = (a, i, far) => { const q = ph === null ? 0 : Math.sin(ph + i * Math.PI) * 2 * s, l = ph === null ? 0 : Math.max(0, Math.cos(ph + i * Math.PI)) * 1.6 * s, w = W(5.2), x0 = r(X(a) + q - w / 2), y1 = r(f - l); K.rbox(x0 - 1, Y(-11), w + 2, y1 - Y(-11), far ? C.d : C.c, line); if (!plain) { const n = s > 1.5 ? 3 : 2; for (let k = 0; k < n; k++) K.R(x0 + 1 + r((k * (w - 1)) / n), y1 - 1 - W(1), Math.max(1, W(1) - (s > 1.5 ? 0 : 0)), W(0.9), C.l); } };
    /* tail */
    { const p = spline([[X(-10), Y(-18)], [X(-12.5), Y(-15)], [X(-12.4), Y(-10)]]); [[line, 1], [C.c, 0]].forEach(([c, e]) => p.forEach((q) => pxDisc(K, r(q[0]), r(q[1]), W(0.4) - 1 + e, c))); E(-12.4, -9.4, 0.9, 1.5, line); }
    leg(-4, 1, 1); leg(6.6, 0, 1);
    E(-1.6, -14.6, 9.4, 8, line, 1); E(8, -18, 6, 6.2, line, 1); E(-1.6, -14.6, 9.4, 8, C.c);
    leg(-7.4, 0, 0); leg(3, 1, 0); E(-1.6, -14.6, 9.4, 7.2, C.c); if (!plain) { E(-3.5, -19.5, 5, 1.4, C.l); }
    /* trunk, then the head over its root */
    const T = spline([[11.5, -17], [13.8, -12.5], [13.2, -7.5], [14.2, -4.4]].map(([a, b]) => [X(a), Y(b)])), N = T.length - 1; [[line, 1], [C.c, 0]].forEach(([c, e]) => T.forEach((q, i) => pxDisc(K, r(q[0]), r(q[1]), Math.max(1, r(lerp(2.5, 1.2, i / N) * s)) + e, c))); if (!plain && s > 1.5) [0.35, 0.5, 0.65, 0.8].forEach((k) => { const q = T[Math.floor(N * k)]; K.R(r(q[0]) - 2, r(q[1]), 5, 1, C.d); });
    E(8, -18, 6, 6.2, C.c); if (!plain) E(8.6, -22.2, 3, 1, C.l);
    /* ear */
    const ea = s > 1.5 ? 3.2 : 2; E(ea, -17, 4, 5.4, line, 1); E(ea, -17, 4, 5.4, plain ? C.c : C.d); if (!plain) E(ea + 0.2, -16.6, 2.4, 3.6, C.i);
    if (plain) return;
    /* face: eye, cheek, tusk, a small smile */
    if (shut) K.R(s > 1.5 ? X(8.6) : X(9), s > 1.5 ? Y(-18.6) : Y(-18), s > 1.5 ? W(2) : 3, W(0.6), OUTL); else if (s > 1.5) { K.R(X(9), Y(-20), W(1.1), W(1.8), OUTL); K.R(X(9), Y(-20), W(0.5), W(0.5), "#FFFFFF"); } else K.R(X(10), Y(-19), 2, 3, OUTL); if (s > 1.5) { E(8.2, -15, 1.1, 0.7, "#F4C6D6"); K.R(X(8), Y(-12.9), W(2.2), 2, OUTL); K.R(X(7.6), Y(-13.6), 2, 2, OUTL); K.R(X(10.4), Y(-11.6) - 2, W(2.6), 4, OUTL); K.R(X(10.4) + 1, Y(-11.6) - 1, W(2.6) - 1, 2, "#FFFFFF"); } else { K.R(X(8), Y(-15), 2, 1, "#F4C6D6"); K.R(X(9), Y(-13), 2, 1, OUTL); }
    /* what the training left: a headband inside the outline, a medal on its side */
    if (band) { for (let j = 0; j < 3; j++) { const b = -22.6 + j, w = 6 * Math.sqrt(Math.max(0, 1 - ((b + 18) / 6.2) ** 2)); K.R(r(X(8) - w), Y(b), r(w * 2) + 1, 1, j === 0 ? "#FFE9A0" : "#FFCA54"); } }
    if (medal) { K.rbox(X(-7), Y(-18), 5, 5, "#6C8EF5"); K.R(X(-5), Y(-17), 1, 3, "#FFFFFF"); pxDisc(K, X(-5), Y(-11), 3, OUTL); pxDisc(K, X(-5), Y(-11), 2, "#FFCA54"); K.P(X(-6), Y(-12), "#FFFFFF"); }
  };
  const EM = { c: "#7FD8AE", l: "#BFF0D8", d: "#5FC296", i: "#D3F6E5" }, EB = { c: "#8FC3F7", l: "#DCEEFF", d: "#6FA8E8", i: "#CFE2FB" }, EG = { c: "#DDEBFA", l: "#DDEBFA", d: "#DDEBFA", i: "#DDEBFA" };
  /* the measuring stick: x the pole, f the ground, m how high its arm sits */
  const HI = 26, stick = (K, x, f, m) => { x = Math.round(x); const y = Math.round(f - m); K.box(x - 1, f - 42, 4, 42, "#FFFFFF"); for (let q = 4; q < 40; q += 4) K.R(x, f - q, q % 8 ? 1 : 2, 1, "#5B6478"); K.box(x - 13, y - 3, 14, 4, MNT); K.rbox(x - 3, y - 4, 8, 6, MND); };
  SC.elephants = {
    dur: 15.4, still: 14.6,
    build(svg, api) {
      const L = { a: "Hy4", b: "Hy4 flash", c: "Hy4.1 flash" };
      const F = 122, BX = 38, AX = 94, HX = 126, CX = 157, B1 = 2.2, S0 = 2.5, S1 = 4.1, P0 = 4.1, P1 = 4.9, M0 = 5, M1 = 5.4, PG = 6.5, PE = 7.7, G0 = 6.7, G1 = 7.6, D0 = 7.7, D1 = 9.1, K1 = 10.4, W1 = 11.2, O0 = 11.3, O1 = 12.2, N = "jim";
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 92, "#BFE6FB", "#F7FDFF", 8); pxDisc(K, 178, 18, 8, "#FFE9A0"); [[92, 18], [174, 42]].forEach(([x, y]) => { [[0, 0, 5], [7, -3, 6], [14, 0, 5]].forEach(([a, b, r]) => pxDisc(K, x + a, y + b, r, "#FFFFFF")); R(x - 3, y + 1, 21, 5, "#FFFFFF"); });
        /* park: a far row of trees, grass, a sandy path */
        [[24, 60, 15], [151, 56, 15]].forEach(([x, y, r]) => { box(x - 2, y + 8, 6, 90 - y, "#C29468"); [[-8, 4, r - 5], [8, 3, r - 5], [0, -5, r - 2]].forEach(([a, b, q]) => pxDisc(K, x + a, y + b, q, "#A6E3C6")); pxDisc(K, x - 4, y - 7, 4, "#CDEFD8"); }); for (let x = 2; x < 204; x += 9) pxDisc(K, x, 96, 5 + ((x * 7) % 3), "#B9E9CF"); R(0, 98, SW, 52, "#C9EFD6"); R(0, 98, SW, 1, "#A6E3C6"); for (let i = 0; i < 20; i++) R((i * 47) % 200, 101 + ((i * 13) % 10), 3, 1, "#A6E3C6"); R(0, 114, SW, 36, "#F3E4C6"); R(0, 114, SW, 1, "#DDC79C"); for (let i = 0; i < 16; i++) R((i * 61 + 9) % 200, 118 + ((i * 7) % 28), 4, 1, "#E6D4AE");
        /* the big one */
        const bx = lerp(-50, BX, io(cl(t / B1)) * 0.35 + cl(t / B1) * 0.65), bw = t < B1; ell(K, Math.round(bx), F + 1, 34, 3, SHD); eleph(K, bx, F, 2.7, EM, { ph: bw ? t * 5 : null, shut: t > 4.4 && t < 4.6 });
        /* the place where the small one stood first keeps its shape */
        const gh = mov(t, G0 + 0.25, G0 + 0.7); if (gh > 0.5) eleph(K, AX, F, 1, EG, { plain: 1, line: "#86A6D2" });
        /* the small one, first half: in, measured, off behind the hut */
        const go1 = t > G0 && t < G1, go2 = t > O0 && t < O1, tr = t > S0 && t < S1; let sx = t < S0 ? -30 : t < S1 ? lerp(-22, AX, (t - S0) / (S1 - S0)) : t < G0 ? AX : t < G1 ? lerp(AX, HX, (t - G0) / (G1 - G0)) : t < O0 ? HX : t < O1 ? lerp(HX, CX, (t - O0) / (O1 - O0)) : CX; const nw = t > W1, hop = tr ? Math.round(Math.abs(Math.sin(t * 12)) * 2) : 0;
        if (t > S0 && !(t >= G1 && t <= O0)) { ell(K, Math.round(sx), F + 1, 14, 2, SHD); eleph(K, sx, F - hop, 1, EB, { ph: tr || go1 || go2 ? t * 13 : null, band: nw, medal: nw, shut: t > 14 && t < 14.2 }); }
        /* training behind the hut: a dumbbell, a pile of books, a whistle */
        const T1 = t > D0 && t < D1, T2 = t > D1 && t < K1, T3 = t > K1 && t < W1, trunk = (y, x = HX) => tube(K, [[HX + 2, 92], [x + 3, (92 + y) / 2 + 4], [x, y]], 4, EB.c);
        if (T1) { const y = 69 - Math.round(Math.abs(Math.sin(((t - D0) / (D1 - D0)) * Math.PI * 3)) * 13); trunk(y + 2); R(HX - 11, y - 1, 23, 4, OUTL); R(HX - 10, y, 21, 2, "#C3CBD8"); [-13, 9].forEach((d) => { rbox(HX + d, y - 6, 5, 14, "#B69CFF"); R(HX + d + 1, y - 5, 1, 12, "#E6DEFF"); }); [-17, 14].forEach((d) => rbox(HX + d, y - 4, 4, 10, "#B69CFF")); }
        if (T2) { const n = 7 - Math.floor(((t - D1) / (K1 - D1)) * 7.2); for (let i = 0; i < n; i++) { const y = 80 - i * 6, w = 24 - ((i * 5) % 7); rbox(HX - Math.floor(w / 2) + ((i * 3) % 4) - 1, y, w, 7, ["#6C8EF5", "#FFE08C", "#7FD8AE", "#CDB8FF"][i % 4]); R(HX - Math.floor(w / 2) + ((i * 3) % 4) + w - 4, y + 1, 2, 5, "#FFFFFF"); } }
        if (T3) { const y = 70 + (Math.floor(t * 14) % 2); trunk(y + 3, HX + 6); rbox(HX - 1, y - 6, 9, 5, "#FFCA54"); pxDisc(K, HX - 4, y - 1, 5, OUTL); pxDisc(K, HX - 4, y - 1, 4, "#FFCA54"); pxDisc(K, HX - 4, y - 1, 1, OUTL); R(HX - 7, y - 4, 3, 1, "#FFF3CC"); [[-14, -10], [-17, -3], [-8, -15]].forEach(([a, b], i) => { if (Math.floor(t * 9 + i) % 2) { R(HX + a, y + b, 3, 2, "#6C8EF5"); } }); }
        /* the hut */
        ell(K, HX, F + 2, 20, 2, SHD); box(HX - 16, 97, 33, F - 96, "#E6DEFF"); for (let x = HX - 12; x < HX + 16; x += 5) R(x, 98, 1, F - 98, "#CDB8FF"); rbox(HX - 7, 103, 15, 10, "#EAF6FF"); R(HX, 104, 1, 8, OUTL); R(HX - 9, 113, 19, 3, OUTL); R(HX - 8, 114, 17, 1, "#FFFFFF"); poly(K, [[HX - 13, 84], [HX + 13, 84], [HX + 20, 97], [HX - 20, 97]], BLU); [88, 92].forEach((y, i) => R(HX - 14 - i * 3, y, 29 + i * 6, 1, "#A9BFFF"));
        /* the person with the measuring stick; its arm stays at the height it found the first time */
        const px = t < P0 ? 212 : t < P1 ? lerp(212, AX + 21, (t - P0) / (P1 - P0)) : t < PG ? AX + 21 : t < PE ? lerp(AX + 21, CX + 21, mov(t, PG, PE)) : CX + 21, wk = (t > P0 && t < P1) || (t > PG && t < PE), nod = t > 12.9 && t < 13.6 ? Math.round(Math.abs(Math.sin(((t - 12.9) / 0.7) * Math.PI * 2))) : 0, m = lerp(39, HI, mov(t, M0, M1)), py = F - 32 + (wk && Math.floor(t * 8) % 2 ? -1 : 0) + nod;
        if (t > P0) { ell(K, Math.round(px) + 9, F + 1, 9, 1, SHD); small(K, N, px, py, wk && t > PG && t < PE ? 1 : -1); arm1(K, N, [px + 15, py + 23], [px + 17, py + 28]); stick(K, px - 3, F, m); arm1(K, N, [px + 3, py + 23], [px - 2, py + 21]); }
        [[M1, AX], [12.4, CX]].forEach(([a, c]) => { if (t > a && t < a + 0.7) [[-2, -34], [16, -35], [7, -38]].forEach(([d, e], i) => { if (Math.floor(t * 8 + i) % 2) { R(c + d, F + e, 1, 3, MND); R(c + d - 1, F + e + 1, 3, 1, MND); } }); });
      }, (g) => {
        const A = mpl(g, L.a, { size: 26, fill: MNL }).g, B = mpl(g, L.b, { size: 22, fill: "#DCE5FF" }).g, C = mpl(g, L.c, { size: 22, fill: PYL }).g;
        return (t) => { popPut(A, t, B1 + 0.05, 152, 545); popPut(B, t, S1 + 0.1, 372, 545); popPut(C, t, O1 + 0.05, 634, 545); };
      });
    },
  };
  /* a plain grey and white cat: x its middle, f its foot, d where it looks */
  const catSit = (K0, x, f, d = 1, o = {}) => { x = Math.round(x); f = Math.round(f); const K = d < 0 ? turnP(K0, x, 0, 0, 1) : K0, G = "#A7AEBB", GD = "#8E949E", W0 = "#FFFFFF"; { const p = spline([[x - 5, f - 2], [x - 10, f - 4], [x - 10, f - 10 - (o.tail || 0)]]); [[OUTL, 2], [G, 1]].forEach(([c, r]) => p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), r, c))); }
    ell(K, x, f - 6, 7, 6, OUTL); K.R(x - 6, f - 5, 13, 5, OUTL); ell(K, x, f - 6, 6, 5, G); K.R(x - 5, f - 5, 11, 4, G); ell(K, x + 3, f - 6, 2, 4, W0); [x, x + 4].forEach((q) => K.rbox(q, f - 4, 4, 4, W0));
    const hx = x + 2, hy = f - 15 + (o.nod || 0); poly(K, [[hx - 6, hy - 2], [hx - 5, hy - 9], [hx - 1, hy - 5]], G); poly(K, [[hx + 6, hy - 2], [hx + 5, hy - 9], [hx + 1, hy - 5]], G); ell(K, hx, hy, 7, 5, OUTL); ell(K, hx, hy, 6, 4, G); ell(K, hx + 1, hy + 2, 3, 2, W0); [hx - 2, hx + 3].forEach((q) => K.R(q, hy - 1, 1, o.shut ? 1 : 2, OUTL)); K.P(hx + 1, hy + 1, "#E58FA8"); K.R(hx - 4, hy - 4, 2, 1, GD); K.R(hx + 2, hy - 4, 2, 1, GD); };
  const catLeap = (K0, x, y, d, a = 0) => { x = Math.round(x); y = Math.round(y); const K = d < 0 ? turnP(K0, x, 0, 0, 1) : K0, G = "#A7AEBB", q = Math.round(a * 4); [[-7, 4, -12, 8 - q], [-4, 5, -8, 10 - q], [6, 4, 11, 8 + q], [8, 3, 14, 6 + q]].forEach(([a1, b1, c1, d1], i) => { seg1(K, [x + a1, y + b1], [x + c1, y + d1], OUTL, 5); seg1(K, [x + a1, y + b1], [x + c1, y + d1], i % 2 ? "#FFFFFF" : G, 3); }); { const p = spline([[x - 8, y - 1 - q], [x - 14, y - 4 - q], [x - 18, y - 2 - q]]); [[OUTL, 2], [G, 1]].forEach(([c, r]) => p.forEach((z) => pxDisc(K, Math.round(z[0]), Math.round(z[1]), r, c))); } seg1(K, [x - 7, y - q], [x + 6, y + q], OUTL, 12); seg1(K, [x - 7, y - q], [x + 6, y + q], G, 10); const hx = x + 12, hy = y - 4 + q; poly(K, [[hx - 5, hy - 2], [hx - 5, hy - 8], [hx - 1, hy - 5]], G); poly(K, [[hx + 5, hy - 2], [hx + 5, hy - 8], [hx + 1, hy - 5]], G); ell(K, hx, hy, 6, 5, OUTL); ell(K, hx, hy, 5, 4, G); ell(K, hx + 2, hy + 2, 2, 1, "#FFFFFF"); K.R(hx, hy - 1, 1, 2, OUTL); K.R(hx + 4, hy - 1, 1, 2, OUTL); };
  /* a soft shape on the scale: c its middle, b its foot, w wide, h high, u how fluffy it is; ex makes the same shape a bit bigger for the bag */
  const soft = (c, b, w, h, u, ex = 0) => { const P0 = [], W2 = w / 2 + ex, H2 = h / 2 + ex; for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2, co = Math.cos(a), si = Math.sin(a), e = si > 0 ? lerp(0.5, 0.36, u) : lerp(0.5, 0.66, u), z = 1 + 0.075 * u * (Math.abs(Math.sin(a * 7)) - 0.6) + 0.02 * (1 - u) * Math.sin(a * 9); P0.push([c + Math.sign(co) * Math.pow(Math.abs(co), e) * W2 * z, Math.min(b, b - h / 2 + Math.sign(si) * Math.pow(Math.abs(si), e) * H2 * z)]); } return P0; };
  SC.duvet = {
    dur: 15.4, still: 14.6,
    build(svg, api) {
      const L = { l: "file size", v: ["440.5 GB", "215.4 GB", "168.3 GB", "126.1 GB"] };
      const C0 = 82, TOP = 117, S = [[140, 66, 1], [112, 45, 0.55], [92, 34, 0.3], [68, 18, 0.08]], B0 = 2.1, B1 = 3.3, SW1 = 4, T1 = 4.5, H0 = 6.4, H1 = 7.1, T2 = 7.2, J0 = 9.4, J1 = 9.95, T3 = 10, UP = 12, U1 = 12.5, N = "kelly";
      const st = (t) => { let a = S[0]; [[T1, 1], [T2, 2], [T3, 3]].forEach(([z, i]) => { if (t > z) { const k = bk(cl((t - z) / 0.45)); a = S[i].map((v, j) => lerp(S[i - 1][j], v, k)); } }); return a; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 124, "#E3F4FD", "#FBFEFF", "#D5EAF7", ["#E4EAF1", "#D3DCE7"]);
        /* the laundry room: a shelf with the cat, a washing machine, a line with socks */
        box(4, 46, 44, 4, "#DDB98D"); [[8, 50], [40, 50]].forEach(([x, y]) => box(x, y, 3, 5, "#C29468")); rbox(34, 34, 10, 12, "#CDB8FF"); rbox(36, 31, 6, 4, "#FFFFFF"); R(36, 38, 6, 4, "#FFFFFF");
        seg1(K, [116, 12], [196, 12], "#B8BEC6", 1); [[128, MNT], [148, "#FFE08C"], [168, "#CDB8FF"]].forEach(([x, c], i) => { const y = 11, q = Math.round(Math.sin(t * 1.6 + i) * 0.7); rbox(x, y, 3, 4, "#DDB98D"); rbox(x - 2 + q, y + 3, 7, 13, c); rbox(x - 2 + q, y + 13, 12, 6, c); R(x - 1 + q, y + 12, 5, 4, c); });
        rbox(150, 60, 46, 66, "#FFFFFF"); R(151, 61, 44, 9, "#E6EDF6"); R(151, 70, 44, 1, OUTL); pxDisc(K, 188, 65, 2, "#6C8EF5"); R(156, 64, 14, 3, MNT); pxDisc(K, 173, 95, 17, OUTL); pxDisc(K, 173, 95, 16, "#C9D3E0"); pxDisc(K, 173, 95, 12, OUTL); pxDisc(K, 173, 95, 11, "#D6EEFB"); R(166, 88, 3, 6, "#FFFFFF");
        const [w, h, u] = st(t), run = t > SW1 && t < 11.6, cx = C0, up = mov(t, UP, U1), hold = t > UP;
        /* the scale: its platform and its front with the display */
        ell(K, 82, 142, 70, 2, SHD); box(20, TOP, 124, 5, "#C9D3E0"); R(21, TOP + 1, 122, 1, "#FFFFFF"); box(24, TOP + 4, 116, 21, "#8FA9F0"); R(25, TOP + 5, 114, 1, "#C9D7FF"); [28, 130].forEach((x) => box(x, 141, 7, 3, "#6E7480")); box(80, TOP + 7, 56, 15, "#F2FFF9"); R(81, TOP + 8, 54, 1, "#CDEFDF");
        /* the person: beside the scale, on the bag, and at last under it */
        const hk = cl((t - H0) / (H1 - H0)), sit = t > H1 && t < UP, n = N, wx = t < 1.2 ? lerp(204, 158, cl((t - 0.2) / 1)) : 158; let x = Math.round(t < H0 ? wx : t < H1 ? lerp(158, 74, hk) : hold ? 66 : 74), y;
        const btop = TOP - h; if (t < H0) y = 78 + (t > 0.2 && t < 1.2 && Math.floor(t * 8) % 2 ? -1 : 0); else if (t < H1) y = Math.round(lerp(78, btop - 50, hk) - Math.sin(hk * Math.PI) * 7); else if (!hold) y = Math.round(btop - 50 + 1); else y = Math.round(lerp(btop - 49, TOP - 64, up));
        const body = (Q) => fig(Q, n, x, y, t < H0 ? -1 : hold ? -1 : t > J0 - 0.3 && t < J1 + 0.5 ? -1 : 1, t > J0 - 0.3 && t < J0 + 0.3 ? 1 : 0);
        if (hold) body(K);
        /* the duvet, and the clear bag round it */
        const tilt = hold ? Math.sin(t * 5) * 0.6 * (t < 14 ? 1 : 0) : 0, foot = hold ? Math.round(lerp(TOP, 108, up) + tilt) : TOP, bc = hold ? 84 : cx, pts = soft(bc, foot, w, h, u);
        if (u > 0.9 && t < T1) [[bc - w / 2 + 5, 1], [bc + w / 2 - 5, -1]].forEach(([q, k]) => { [[0, 0, 9], [k * 7, -2, 8]].forEach(([a, b, z]) => { pxDisc(K, Math.round(q + a), TOP + b, z, OUTL); }); [[0, 0, 8], [k * 7, -2, 7]].forEach(([a, b, z]) => { pxDisc(K, Math.round(q + a), TOP + b, z, "#7DB6F2"); }); });
        poly(K, pts, "#8FC3F7"); { const Q = clip(K, 0, 0, SW, foot), yy = (k) => foot - h * k; for (let i = 0; i < 5; i++) { const q = bc + (i - 2) * w * 0.19, p = spline([[q - 3 * u, yy(0.9 - Math.abs(i - 2) * 0.05)], [q + 3 * u, yy(0.5)], [q - 2 * u, yy(0.08)]]); p.forEach((z) => Q.R(Math.round(z[0]), Math.round(z[1]), 1, 1, "#5F98DC")); } [0.33, 0.66].forEach((k) => { for (let q = -w * 0.44; q < w * 0.44; q++) Q.R(Math.round(bc + q), Math.round(yy(k) - Math.sin((q / w) * 16) * 2 * u), 1, 1, "#5F98DC"); }); for (let i = 0; i < 4; i++) ell(Q, Math.round(bc + (i - 1.6) * w * 0.19), Math.round(yy(0.82)), Math.max(2, Math.round(w * 0.055)), Math.max(1, Math.round(h * 0.05)), "#D3EBFF"); }
        const bagK = mov(t, B0, B1); if (bagK > 0) { const bp = soft(bc, foot, w, h, u * 0.35, 3), yb = lerp(foot, foot - h - 9, bagK), Q = clip(K, 0, Math.round(yb), SW, 150); poly(Q, bp, "rgba(234,246,255,0.32)", "#7C93B8"); [[-0.36, 0.72], [-0.33, 0.6], [0.3, 0.76]].forEach(([a, b], i) => seg1(Q, [bc + w * a, foot - h * b], [bc + w * a - 3, foot - h * (b - 0.22)], "#FFFFFF", i === 1 ? 1 : 2)); if (bagK >= 1) { const zy = Math.round(foot - h - 2); R(Math.round(bc - w * 0.3), zy, Math.round(w * 0.6), 1, MND); rbox(Math.round(bc + w * 0.3) - 2, zy - 2, 6, 5, MNT); } else R(Math.round(bc - w * 0.42), Math.round(yb), Math.round(w * 0.84), 1, "#7C93B8"); }
        /* the small vacuum cleaner and its hose */
        const shk = run && Math.floor(t * 14) % 2 ? 1 : 0, vx = 158, vy = 146, on = t > B1 && !hold, vp = on ? [bc + w / 2 + 2, foot - Math.min(12, h * 0.45)] : [150, 139]; { const p = spline([[vx + 4, vy - 12 - shk], [vx - 1, vy - 22], [lerp(vx, vp[0], 0.5) + 2, Math.min(vp[1] + 2, vy - 16)], vp]); [[OUTL, 2], ["#CDB8FF", 1]].forEach(([c, r]) => p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), r, c))); if (on) rbox(Math.round(vp[0]) - 3, Math.round(vp[1]) - 3, 6, 7, "#FFFFFF"); }
        const vac = () => { rbox(vx - 8, vy - 14 - shk, 26, 12, "#B69CFF"); R(vx - 7, vy - 13 - shk, 24, 1, "#E6DEFF"); rbox(vx + 8, vy - 18 - shk, 8, 5, run ? MNT : "#C9CFDC"); [vx - 3, vx + 12].forEach((q) => { pxDisc(K, q, vy - 2, 3, OUTL); pxDisc(K, q, vy - 2, 1, "#FFFFFF"); }); if (run) [0, 1, 2].forEach((i) => { const k = (t * 1.6 + i / 3) % 1; pxDisc(K, Math.round(vx + 21 + k * 14), Math.round(vy - 8 - k * 8 + i * 2), 1 + Math.round(k * 2), "#FFFFFF"); }); };
        /* the person in front of the bag */
        const c = tint(n, 7, 28); if (!hold) {
          if (t < H1) { if (t > H0) { body(clip(K, 0, 0, SW, y + 50)); } else { ell(K, x + 18, 143, 16, 2, SHD); body(K); } } else body(clip(K, 0, 0, SW, y + 50));
          if (t > H0) [[6], [19]].forEach(([d]) => { rbox(x + d, y + 48, 12, 8, c); const ln = t > H1 ? 10 : 6; box(x + d + 1, y + 55, 9, ln, c); rbox(x + d - 1, y + 55 + ln - 1, 13, 5, "#5B6478"); });
          const pull = t > B0 - 0.3 && t < B1 + 0.1, ps = t > SW1 - 0.4 && t < SW1 + 0.3; let aL = [x + 2, y + 55], aR = [x + 35, y + 55]; if (t < H0) { if (pull) aL = [bc + w / 2 + 2, Math.max(y + 34, lerp(foot, foot - h - 5, bagK))]; else if (ps) aL = [vx + 10, lerp(y + 52, vy - 19, Math.sin(cl((t - SW1 + 0.4) / 0.7) * Math.PI))]; } else if (t < H1) { aL = [x - 4, y + 38]; aR = [x + 40, y + 38]; } else { aL = [x + 1, y + 51]; aR = [x + 36, y + 51]; } armW(K, n, [x + 31, y + 45], aR); vac(); armW(K, n, [x + 5, y + 45], aL);
        } else { vac(); [bc - 17, bc + 17].forEach((q) => { hand(K, n, [q, foot]); [-2, 1].forEach((d) => R(Math.round(q) + d, foot - 2, 1, 3, tint(n, 9, 11))); }); /* a round mouth and lifted brows */ if (t > U1) { const sk = tint(n, 8, 10); R(x + 10, y + 24, 16, 8, sk); rbox(x + 15, y + 26, 6, 5, "#9E5650", "#9E5650"); if (Math.floor(t * 3) % 2 && t < 14.2) { [[-0, 14], [38, 10]].forEach(([a, b], i) => { if (i) { R(x + a, y + b, 2, 3, "#6C8EF5"); R(x + a + 3, y + b + 6, 2, 3, "#6C8EF5"); } }); } } }
        /* the cat: on its shelf, in the air, on the bag */
        const cb = [bc - w / 2 + 7, foot - h + 1]; if (t < J0) catSit(K, 18, 46, 1, { tail: Math.round(Math.sin(t * 2) + 1), shut: t > 5.4 && t < 5.6 }); else if (t < J1) { const k = (t - J0) / (J1 - J0); catLeap(K, lerp(22, cb[0], k), lerp(34, cb[1] - 8, k * k) - Math.sin(k * Math.PI) * 6, 1, lerp(-0.6, 1, k)); } else catSit(K, cb[0], cb[1], 1, { tail: Math.round(Math.sin(t * 2) + 1), nod: t < J1 + 0.3 ? 1 : 0, shut: t > 13.4 });
        [T1, T2, T3].forEach((a, i) => { if (t > a && t < a + 0.45) { const q = S[i][0] / 2 + 6 + (t - a) * 14; [[-1, 0.7], [1, 0.7], [-1, 0.35], [1, 0.35]].forEach(([s, k]) => R(Math.round(bc + s * q) - 1, Math.round(foot - S[i][1] * k), 3, 2, "#FFFFFF")); } });
      }, (g) => {
        mpl(g, L.l, { size: 22, fill: PYL }).g.setAttribute("transform", "translate(206 528) rotate(0) scale(1 1)"); const V = L.v.map((s) => txt(g, 432, 542, s, { "text-anchor": "middle", "font-size": 38, "font-weight": 700, "font-family": MONO, fill: OUTL, opacity: 0 }));
        return (t) => { const i = t > T3 + 0.2 ? 3 : t > T2 + 0.2 ? 2 : t > T1 + 0.2 ? 1 : 0; V.forEach((v, j) => see(v, i === j ? 1 : 0)); };
      });
    },
  };
  SC.hatch = {
    dur: 16.4, still: 15.6,
    build(svg, api) {
      const L = { a: "internal use", b: "access for others", s1: "revenue above", s2: "US$50 million" };
      const F = 132, WX = 104, OP = 3.3, Q0 = 3.4, Q1 = 4.6, CU = 5, QX = 5.7, QE = 6.7, T0 = 6.7, T1 = 7.6, TK = 8, WV = 8.4, TL = 9.1, TE = 9.9, CL = 9.5, B0 = 9.9, B1 = 11.1, SG = 11.4, SD = 12.1, S0 = 12.6, S1 = 13.8, RO = 14, NC = 14.5, CK = "oscar", OW = "stanley";
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 110, "#BFE6FB", "#F7FDFF", 8); pxDisc(K, 180, 18, 8, "#FFE9A0"); [[30, 14], [128, 24]].forEach(([x, y]) => { [[0, 0, 5], [7, -3, 6], [14, 0, 5]].forEach(([a, b, r]) => pxDisc(K, x + a, y + b, r, "#FFFFFF")); R(x - 3, y + 1, 21, 5, "#FFFFFF"); });
        /* the street */
        [[112, 62, 24, "#FFF1D2"], [138, 72, 26, "#DDF1EA"], [166, 56, 30, "#E6DEFF"]].forEach(([x, y, w, c]) => { R(x, y, w, 76, c); R(x - 1, y - 3, w + 2, 3, "#CDB8E8"); for (let j = y + 6; j < 116; j += 11) for (let i = x + 4; i < x + w - 4; i += 9) { R(i, j, 5, 7, "#FFFFFF"); R(i + 1, j + 1, 3, 5, "#BFE3FA"); } }); R(WX, 118, 100, 32, "#EDE6DA"); R(WX, 118, 100, 1, "#CFC5B2"); R(WX, 140, 100, 10, "#C6CAD6"); R(WX, 139, 100, 2, "#FFFFFF"); for (let x = WX + 12; x < 200; x += 18) R(x, 145, 9, 1, "#FFFFFF");
        /* people outside, in a queue for a cup */
        const step = (on) => (on && Math.floor(t * 8) % 2 ? -1 : 0), qk = t < Q1 ? (t - Q0) / (Q1 - Q0) : t < QX ? 1 : 1 - (t - QX) / (QE - QX), qm = (t > Q0 && t < Q1) || (t > QX && t < QE);
        if (t > Q0 && t < QE) [["ryan", 172], ["phyllis", 146], ["kelly", 120]].forEach(([n, x], i) => { const X = lerp(x + 100, x, cl(qk)), y = F - 32 + step(qm), got = i === 2 && t > CU + 0.4; ell(K, Math.round(X) + 9, F, 9, 1, SHD); small(K, n, X, y, t > QX ? 1 : -1); arm1(K, n, [X + 15, y + 23], [X + 17, y + 28]); const h = i === 2 && t > CU - 0.2 ? (t < CU + 0.4 ? [X - 1, y + 20] : [X + 3, y + 27]) : [X + 1, y + 28]; arm1(K, n, [X + 3, y + 23], h); if (got) cup(K, h[0], h[1] - 1); });
        /* first a tiny stall with one stool */
        if (t > T0 && t < TE) { const mv = t < T1 || t > TL, X = t < T1 ? lerp(204, 124, io((t - T0) / (T1 - T0)) * 0.4 + 0.6 * ((t - T0) / (T1 - T0))) : t < TL ? 124 : lerp(124, 206, (t - TL) / (TE - TL)), x = Math.round(X), y = F - 32 + step(mv), n = "pam"; ell(K, x + 14, F, 20, 1, SHD); rbox(x, F - 40, 24, 5, "#FFFFFF"); for (let i = 0; i < 4; i++) { R(x + 1 + i * 6, F - 39, 3, 6, "#FFE08C"); } R(x, F - 34, 24, 1, OUTL); [x + 1, x + 21].forEach((q) => R(q, F - 34, 2, 18, "#83603F")); rbox(x - 1, F - 18, 26, 12, "#8FC3F7"); R(x, F - 17, 24, 1, "#DCEEFF"); rbox(x - 2, F - 20, 28, 4, "#DDB98D"); [x + 5, x + 18].forEach((q) => { pxDisc(K, q, F - 4, 4, OUTL); pxDisc(K, q, F - 4, 3, "#8E949E"); pxDisc(K, q, F - 4, 1, "#FFFFFF"); }); cup(K, x + 7, F - 20); 
          { const sx = x + 57; R(sx - 4, F - 12, 2, 12, OUTL); R(sx + 3, F - 12, 2, 12, OUTL); rbox(sx - 6, F - 14, 13, 4, "#EBCFA3"); } small(K, n, x + 28, y, -1); arm1(K, n, [x + 43, y + 23], [x + 45, y + 28]); arm1(K, n, [x + 31, y + 23], t > WV + 0.3 && t < WV + 0.75 ? [x + 29, y + 21] : [x + 27, y + 20]); if (t > WV + 0.35) cup(K, x + 16, F - 20, "#CDB8FF"); }
        /* then a stall as wide as a bus */
        if (t > B0) { const X = t < B1 ? lerp(208, 111, io((t - B0) / (B1 - B0)) * 0.4 + 0.6 * ((t - B0) / (B1 - B0))) : 111, x = Math.round(X), W0 = 87; ell(K, x + 43, F + 1, 44, 2, SHD); box(x + 3, F - 52, W0 - 6, 34, "#FFF6DE"); R(x + 4, F - 40, W0 - 8, 2, "#DDB98D"); for (let i = 0; i < 8; i++) cup(K, x + 12 + i * 9, F - 40, i % 2 ? "#CDB8FF" : MNT); [[44, 0], [62, 1]].forEach(([d, i]) => { rbox(x + d, F - 37, 12, 15, i ? "#B8C9FF" : "#CDEFDF"); R(x + d + 1, F - 36, 2, 12, "#FFFFFF"); R(x + d + 4, F - 24, 4, 3, OUTL); });
          rbox(x, F - 22, W0, 17, "#CDB8FF"); R(x + 1, F - 21, W0 - 2, 1, "#E6DEFF"); for (let i = 0; i < 6; i++) box(x + 5 + i * 14, F - 18, 9, 9, "#E6DEFF", "#B69CFF"); rbox(x - 1, F - 24, W0 + 2, 4, "#DDB98D"); [x + 10, x + 22, x + 65, x + 77].forEach((q) => { pxDisc(K, q, F - 4, 5, OUTL); pxDisc(K, q, F - 4, 4, "#8E949E"); pxDisc(K, q, F - 4, 1, "#FFFFFF"); });
          for (let i = 0; i < 11; i++) { const q = x - 1 + i * 8, e = i === 10 ? 9 : 8; R(q, F - 63, e, 11, i % 2 ? "#FFFFFF" : MNT); ell(K, q + 4, F - 52, 3, 2, i % 2 ? "#FFFFFF" : MNT); } R(x - 1, F - 64, W0 + 2, 1, OUTL); R(x - 1, F - 64, 1, 13, OUTL); R(x + W0, F - 64, 1, 13, OUTL); R(x, F - 62, W0, 1, "#FFFFFF");
          /* its owner: walks in front, sits down, signs the second sheet */
          const sd = mov(t, SD, SD + 0.35), ox = x + 5, oy = F - 32 + step(t < B1) + Math.round(sd * 5), n = OW; if (t > SD - 0.2) { rbox(ox + 2, F - 10, 15, 4, "#EBCFA3"); R(ox + 3, F - 6, 2, 6, OUTL); R(ox + 14, F - 6, 2, 6, OUTL); } ell(K, ox + 9, F + 1, 10, 1, SHD); if (sd < 0.5) small(K, n, ox, oy, t < SG ? -1 : -1); else { small(clip(K, 0, 0, SW, oy + 25), n, ox, oy, t > S0 - 0.2 && t < S1 ? 1 : -1); const lc = tint(n, 7, 28); [2, 10].forEach((d) => { rbox(ox + d, oy + 23, 7, 5, lc); R(ox + d, oy + 27, 6, F - oy - 27, OUTL); R(ox + d + 1, oy + 27, 4, F - oy - 29, lc); }); }
          const pw = mov(t, SD + 0.1, SD + 0.4); if (pw > 0) { /* a small desk with two sheets, the first one has its tick */ const dx = x + 26; box(dx, F - 13, 38, 3, "#DDB98D"); R(dx + 4, F - 10, 3, 10, OUTL); R(dx + 31, F - 10, 3, 10, OUTL); rbox(dx + 20, F - 32, 15, 19, "#FFFFFF"); [0, 1, 2].forEach((i) => R(dx + 23, F - 29 + i * 3, 9 - i * 2, 1, "#A9B4C6")); seg1(K, [dx + 24, F - 18], [dx + 26, F - 16], MND, 2); seg1(K, [dx + 26, F - 16], [dx + 30, F - 20], MND, 2); rbox(dx + 3, F - 32, 15, 19, "#FFFFFF"); [0, 1, 2].forEach((i) => R(dx + 6, F - 29 + i * 3, 9 - i, 1, "#A9B4C6")); R(dx + 5, F - 16, 11, 1, "#C3CBD8"); const k = cl((t - S0) / (S1 - S0 - 0.2)); for (let i = 0; i < Math.round(k * 10); i++) R(dx + 5 + i, F - 18 + [0, -1, -2, -1, 0, 1, 0, -2, -1, 0][i], 1, 2, BLU); }
          const sg = t > S0 && t < S1, k = cl((t - S0) / (S1 - S0 - 0.2)), rh = sg ? [x + 31 + k * 10, F - 19 + (Math.floor(t * 9) % 2)] : t > SD ? [ox + 17, oy + 25] : [ox + 17, oy + 28]; arm1(K, n, [ox + 3, oy + 23], [ox + 1, oy + (sd > 0.5 ? 25 : 28)]); arm1(K, n, [ox + 15, oy + 23], rh); if (sg) { seg1(K, [rh[0] + 1, rh[1] + 1], [rh[0] + 4, rh[1] - 5], OUTL, 2); } }
        /* the room, cut open: wall, ceiling, floor */
        const Q = clip(K, 0, 40, WX, 150); hall(Q, WX, 150, F - 6, "#FFF6DE", "#FFFDF6", "#F6E8C6"); box(-2, 35, WX + 10, 7, "#CDB8E8"); R(0, 36, WX + 7, 1, "#E6DEFF");
        box(36, 50, 32, 4, "#DDB98D"); [40, 47, 54, 61].forEach((x, i) => cup(K, x, 50, i % 2 ? "#CDB8FF" : MNT));
        /* the big shiny drinks machine, no name on it */
        ell(K, 18, F + 1, 16, 2, SHD); rbox(3, 58, 30, F - 58, BLU); R(4, 59, 28, 2, "#C9D7FF"); R(5, 62, 2, F - 66, "#A9BFFF"); rbox(8, 63, 20, 20, "#EAF6FF"); [[13, MNT], [23, "#CDB8FF"]].forEach(([x, c], i) => { rbox(x - 3, 67, 7, 14, "#FFFFFF"); const l = 8 + Math.round(Math.sin(t * 3 + i * 2)); R(x - 2, 80 - l, 5, l, c); }); R(9, 65, 2, 12, "#FFFFFF"); [10, 16, 22].forEach((x, i) => { rbox(x, 86, 5, 5, ["#FFE08C", MNT, "#CDB8FF"][i]); }); rbox(8, 94, 20, 16, "#DCE5FF"); R(16, 95, 4, 3, OUTL); R(9, 107, 18, 2, "#8E949E"); if (t % 2.4 < 1.5) { cup(K, 18, 107); if (t % 2.4 < 0.8) R(17, 98, 2, 4, MNT); } R(4, F - 5, 28, 4, "#4F6FD8");
        /* the sign comes up behind everybody, so it covers no face */
        { const sg = mov(t, SG, SG + 0.3), cx = 84; if (sg > 0) { const y = Math.round(lerp(100, 56, sg)); R(cx - 4, y + 16, 3, 108 - y, OUTL); R(cx - 3, y + 16, 1, 107 - y, "#DDB98D"); rbox(cx - 28, y, 48, 19, "#FFFFFF"); R(cx - 27, y + 1, 46, 1, "#E4EAF4"); } }
        /* colleagues at the table, each with a cup */
        [["kevin", 37, 0], ["angela", 58, 1.3]].forEach(([n, x, o]) => { const y = F - 34, s = Math.sin(t * 1.7 + o * 2) > 0.35; small(K, n, x, y, o ? -1 : 1); const h = s ? [x + 15, y + 19] : [x + 14, y + 23]; arm1(K, n, [x + 3, y + 23], [x + 2, y + 28]); arm1(K, n, [x + 15, y + 23], h); cup(K, h[0] + 1, h[1] - 1, o ? "#CDB8FF" : MNT); });
        ell(K, 57, F + 2, 26, 2, SHD); [38, 73].forEach((x) => box(x, F - 9, 4, 12, "#C29468")); box(34, F - 12, 47, 4, "#DDB98D"); R(35, F - 11, 45, 1, "#F2DDBD"); cup(K, 57, F - 12, "#FFE08C");
        /* the clerk at the hatch, with a clipboard, a hand to wave, and a sign on a stick */
        const cx = 84, nd = (t > S1 && t < S1 + 0.5) || (t > TK && t < TK + 0.35) ? Math.round(Math.abs(Math.sin(t * 9))) : 0, cy = F - 32 + nd, sg = mov(t, SG, SG + 0.3), wave = t > WV && t < WV + 0.8, give = (t > CU - 0.1 && t < CU + 0.5) || (t > WV + 0.05 && t < WV + 0.4) || (t > NC - 0.1 && t < NC + 0.4); ell(K, cx + 9, F, 9, 1, SHD); small(K, CK, cx, cy, 1);
        if (sg > 0) { arm1(K, CK, [cx + 3, cy + 23], [cx - 3, cy + 20]); } else { rbox(cx - 5, cy + 17, 9, 12, "#DDB98D"); R(cx - 4, cy + 19, 7, 9, "#FFFFFF"); R(cx - 2, cy + 16, 3, 2, "#8E949E"); [0, 1, 2].forEach((i) => R(cx - 3, cy + 21 + i * 2, 5, 1, "#A9B4C6")); if (t > TK + 0.2 && t < TL) { R(cx - 3, cy + 23, 2, 2, MND); R(cx - 1, cy + 21, 2, 2, MND); } arm1(K, CK, [cx + 3, cy + 23], [cx - 1, cy + 28]); }
        const op = t < CL ? mov(t, OP, OP + 0.35) : t < RO ? 1 - mov(t, CL, CL + 0.3) : mov(t, RO, RO + 0.35), hr = give && op > 0.9 ? [WX + 4, 112] : wave ? [cx + 19, cy + 15 + Math.round(Math.sin(t * 16) * 2)] : [cx + 17, cy + 28]; 
        /* the outer wall with the hatch, its shelf and its flap */
        box(WX, 40, 7, 58, "#EED3AC"); R(WX + 1, 41, 1, 56, "#FFF1D8"); box(WX, 117, 7, 34, "#EED3AC"); R(WX + 1, 118, 1, 32, "#FFF1D8"); box(WX - 4, 114, 15, 4, "#DDB98D"); R(WX - 3, 115, 13, 1, "#F2DDBD");
        { const a = lerp(Math.PI / 2, -0.32, op), e = [WX + 3 + Math.cos(a) * 17, 98 + Math.sin(a) * 17]; seg1(K, [WX + 3, 98], e, OUTL, 5); seg1(K, [WX + 3, 98], e, MNT, 3); }
        arm1(K, CK, [cx + 15, cy + 23], hr); if ((t > CU - 0.1 && t < CU + 0.4) || (t > WV + 0.05 && t < WV + 0.35)) cup(K, hr[0] + 2, hr[1] - 1, t > WV ? "#CDB8FF" : MNT); if (t > NC) cup(K, WX + 6, 114);
        if (t > NC && t < NC + 0.8) [[0, -20], [14, -16], [-8, -14]].forEach(([a, b], i) => { if (Math.floor(t * 8 + i) % 2) { R(WX + 8 + a, 114 + b, 1, 3, MND); R(WX + 7 + a, 115 + b, 3, 1, MND); } });
      }, (g) => {
        const A = mpl(g, L.a, { size: 21, fill: MNL }).g, B = mpl(g, L.b, { size: 20, fill: "#DCE5FF" }).g, T = [L.s1, L.s2].map((s) => txt(g, 0, 0, s, { "text-anchor": "middle", "font-size": 25, "font-weight": 700, fill: OUTL, opacity: 0 }));
        return (t) => { popPut(A, t, 1, 230, 352); popPut(B, t, OP + 0.7, 538, 244); const k = mov(t, SG, SG + 0.3), y = lerp(100, 56, k) * 4; T.forEach((q, i) => { see(q, k > 0.9 ? 1 : 0); q.setAttribute("x", 320); q.setAttribute("y", Math.round(y / 4) * 4 + 33 + i * 29); }); };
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
