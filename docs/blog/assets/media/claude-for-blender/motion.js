/* Bright coded scenes for "Claude for Blender: tell it what to build". Vanilla JS, no library.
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
  /* the agent: a small robot, 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, ey lifts or lowers its eyes */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0, ey = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x) => rbox(x, foot - 7, 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFE08C");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFE08C")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 + ey, 3, 4, OUTL); P(x, foot - 34 + ey, "#FFFFFF"); } });
    R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", GLS = "#EAF6FF", SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const walk = (t, on) => (on ? Math.floor(t * 8) % 2 : 0);
  const eio = (t, a, b) => io(cl((t - a) / (b - a)));
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  const flat = (K, n, x, y) => { K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, "#9E5650"); };
  /* the arm of a cast member at its small size */
  const armS = (K, n, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, tint(n, 4, 21), 3); K.rbox(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, tint(n, 8, 10)); };
  /* this page: a plain 3D workshop in grey, lilac, mint and sky. No orange, no brown near the solids */
  const GR = "#8E949E", GL = "#C9CFDD", LIC = "#B69CFF", LIL2 = "#E0D6FF", PY = "#FFE08C";
  const lens = (K, cx, cy, r) => { for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.sqrt(x * x + y * y); if (d <= r + 1.2) K.P(cx + x, cy + y, d > r + 0.3 ? OUTL : d > r - 1.7 ? "#8FA9F8" : d > r - 2.6 ? OUTL : "rgba(207,228,245,0.4)"); } };
  /* a cube seen a little from the right and above: w wide, h high, e deep */
  const cube = (K, x, y, w, h, e, c = ["#E9ECF4", "#C3CADB", "#F8F9FC"]) => { x = Math.round(x); y = Math.round(y); const u = Math.round(e * 0.6); poly(K, [[x, y], [x + e, y - u], [x + w + e, y - u], [x + w, y]], c[2]); poly(K, [[x + w, y], [x + w + e, y - u], [x + w + e, y + h - u], [x + w, y + h]], c[1]); K.box(x, y, w + 1, h + 1, c[0]); K.R(x + 1, y + 1, w - 1, 1, "#FFFFFF"); };
  /* a wall with a fine grid */
  const gridWall = (K, W, H, fy) => { K.vgrad(0, 0, W, fy, "#F3F7FF", "#FCFDFF", 6); for (let x = 9; x < W; x += 10) K.R(x, 0, 1, fy, "#E3EBFA"); for (let y = 8; y < fy; y += 10) K.R(0, y, W, 1, "#E3EBFA"); };
  const tripod = (K, x, foot, left) => { const { R, rbox: rb } = K, rbox = (a, b, w, h, c) => rb(left ? 2 * x - a - w : a, b, w, h, c); [[-6, 0], [6, 0], [0, 0]].forEach(([d]) => seg1(K, [x, foot - 16], [x + d, foot], OUTL, 2)); rbox(x - 6, foot - 25, 12, 9, "#6E7480"); rbox(x + 5, foot - 23, 6, 5, "#CFE4F5"); rbox(x - 5, foot - 30, 6, 6, GR); rbox(x + 1, foot - 29, 5, 5, GR); R(x - 5, foot - 24, 10, 1, "#A9B0BC"); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Claude for Blender: tell it what to build", (K, t) => {
        const { R, P, box, rbox } = K, HZ = 104;
        K.vgrad(0, 0, AW, HZ, "#E9F3FF", "#FBFDFF", 8); for (let x = 9; x < AW; x += 16) R(x, 0, 1, HZ, "#DDEAFB");
        [[8, 8, 50], [262, 6, 50]].forEach(([x, y, w]) => { box(x, y, w, 40, "#A9B0BC"); K.vgrad(x + 3, y + 3, w - 6, 34, "#BFE0F7", "#FFF9E2", 5); R(x + w / 2 - 1, y + 3, 2, 34, "#A9B0BC"); });
        /* the grid floor */
        R(0, HZ, AW, AH - HZ, "#F1F5FD"); for (let i = -22; i <= 22; i++) seg1(K, [166 + i * 9, HZ], [166 + i * 34, AH], "#CBD8F0"); [0, 5, 12, 21, 32, 46, 62].forEach((d) => R(0, HZ + d, AW, 1, "#CBD8F0")); R(0, HZ, AW, 1, "#A9B8D6");
        /* the second cube, untouched, under its dome */
        { const x = 258, y = 74; ell(K, x + 24, 122, 34, 4, "rgba(38,34,46,0.12)"); cube(K, x, y, 36, 40, 13); for (let q = -58; q <= 0; q++) { const w = q < -26 ? Math.round(31 * Math.sqrt(Math.max(0, 1 - ((q + 26) * (q + 26)) / 1040))) : 31; R(x + 24 - w, 120 + q, w * 2 + 1, 1, "rgba(190,222,250,0.28)"); R(x + 24 - w, 120 + q, 1, 1, OUTL); R(x + 24 + w, 120 + q, 1, 1, OUTL); if (q < -26) { const w2 = Math.round(31 * Math.sqrt(Math.max(0, 1 - ((q + 25) * (q + 25)) / 1040))); if (w - w2 > 1) { R(x + 24 - w, 120 + q, w - w2, 1, OUTL); R(x + 24 + w2, 120 + q, w - w2, 1, OUTL); } } } R(x - 1, 84, 2, 22, "#FFFFFF"); R(x + 2, 76, 2, 6, "#FFFFFF"); rbox(x - 9, 119, 67, 5, LIC); R(x - 8, 120, 65, 1, LIL2); rbox(x + 21, 57, 7, 6, LIC); }
        /* the big cube on its way to a cosy house */
        const X = 124, Y = 74, WW = 84, B = 142, RY = 34, M = X + WW / 2, E = 20, U = 11; R(X + 6, B, WW + 26, 3, "rgba(38,34,46,0.14)");
        poly(K, [[X + WW, Y], [X + WW + E, Y - U], [X + WW + E, B - U], [X + WW, B]], "#C3CADB"); poly(K, [[M, RY], [M + E, RY - U], [X + WW + E, Y - U], [X + WW, Y]], "#D9CEFF"); poly(K, [[X, B], [X, Y], [M, RY], [X + WW, Y], [X + WW, B]], "#EDF0F7"); for (let i = 1; i < 4; i++) seg1(K, [M + i * 10 + 1, RY + i * 9.5], [M + E + i * 10 + 1, RY - U + i * 9.5], "#B8A6F0");
        seg1(K, [X + 2, Y + 1], [M, RY + 2], "#FFFFFF", 1);
        /* a mint door, one window in place, the round hole for the next */
        rbox(M - 11, 106, 23, 37, MNT); R(M - 10, 107, 21, 1, MNL); R(M + 6, 125, 2, 3, PY); box(M - 7, 111, 15, 11, "#DDF1FF"); R(M, 112, 1, 9, OUTL);
        box(X + WW - 23, 84, 17, 17, "#FFFFFF"); R(X + WW - 21, 86, 13, 13, PY); R(X + WW - 15, 86, 1, 13, OUTL); R(X + WW - 21, 92, 13, 1, OUTL); pxDisc(K, X + 14, 92, 9, OUTL); pxDisc(K, X + 14, 92, 8, "#A9B2C6"); pxDisc(K, X + 15, 93, 7, "#BCC5D8");
        /* the scaffold */
        const pole = (x, a, b) => { R(x, a, 3, b - a, OUTL); R(x + 1, a, 1, b - a, "#DCE3F2"); }, plank = (x, y, w) => { box(x, y, w, 4, LIL2); R(x + 1, y + 1, w - 2, 1, "#FFFFFF"); };
        pole(89, 44, 144); pole(112, 44, 144); [[89, 112, 70, 101], [89, 112, 128, 101]].forEach(([a, b, c, d]) => seg1(K, [a + 1, c], [b + 1, d], GR, 1)); plank(80, 103, 42); plank(80, 66, 50); pole(232, 26, 134); pole(254, 26, 134); plank(226, 60, 34);
        /* one rolls the round window along the plank */
        const rl = Math.round(Math.sin(t * 1.5) * 1.5); K.agent("kevin", 82, 71, 32); look(K, 82, 71, 1); { const c = 110 + rl, y = 93, a = t * 0.8; pxDisc(K, c, y, 9, OUTL); pxDisc(K, c, y, 8, "#FFFFFF"); pxDisc(K, c, y, 6, "#BFE0F7"); seg1(K, [c - Math.cos(a) * 6, y - Math.sin(a) * 6], [c + Math.cos(a) * 6, y + Math.sin(a) * 6], OUTL); seg1(K, [c + Math.sin(a) * 6, y - Math.cos(a) * 6], [c - Math.sin(a) * 6, y + Math.cos(a) * 6], OUTL); armS(K, "kevin", [95, 92], [c - 9, 90]); }
        /* one hangs a lamp over the roof */
        K.agent("angela", 92, 34, 32); look(K, 92, 34, 1, 1, 1); { const sw = Math.round(Math.sin(t * 2)); seg1(K, [108, 54], [160, 10], OUTL, 3); seg1(K, [108, 54], [160, 10], "#DCE3F2", 1); armS(K, "angela", [106, 55], [117, 46]); seg1(K, [160, 11], [160 + sw, 17], OUTL); const lx = 160 + sw; poly(K, [[lx - 3, 17], [lx + 3, 17], [lx + 8, 24], [lx - 8, 24]], MNT); R(lx - 3, 25, 7, 3, PY); [[-10, 27], [10, 27], [-6, 30], [6, 30]].forEach(([a, b]) => R(lx + a, b, 2, 1, "#F2C94C")); }
        /* one lifts off a corner like cheese */
        const up = Math.round(Math.sin(t * 1.8)); K.agent("phyllis", 236, 28, 32); look(K, 236, 28, -1); { const x = 194, y = 22 + up; poly(K, [[x + 30, y], [x + 38, y - 5], [x + 38, y + 25], [x + 30, y + 30]], "#C3CADB"); poly(K, [[x, y], [x + 8, y - 5], [x + 38, y - 5], [x + 30, y]], "#FFFFFF"); poly(K, [[x, y], [x + 30, y], [x + 30, y + 30]], "#EDF0F7"); [[17, 7, 2], [25, 15, 2]].forEach(([a, b, r]) => { pxDisc(K, x + a, y + b, r, "#C3CADB"); }); armS(K, "phyllis", [239, 49], [x + 36, y + 24]); armS(K, "phyllis", [239, 46], [x + 38, y + 8]); }
        /* the first corner lies on the floor like a piece of cheese */
        R(80, 143, 36, 2, "rgba(38,34,46,0.14)"); { const x = 82, y = 121; poly(K, [[x + 22, y], [x + 30, y - 5], [x + 30, y + 17], [x + 22, y + 22]], "#C3CADB"); poly(K, [[x, y + 22], [x + 22, y], [x + 22, y + 22]], "#EDF0F7"); poly(K, [[x, y + 22], [x + 22, y], [x + 30, y - 5], [x + 8, y + 17]], "#FFFFFF"); poly(K, [[x, y + 22], [x + 22, y], [x + 22, y + 22]], "#EDF0F7"); pxDisc(K, x + 16, y + 16, 2, "#C3CADB"); pxDisc(K, x + 19, y + 9, 1, "#C3CADB"); }
        /* the creator on a stool, with a small megaphone */
        const px = 18, py = 74; R(px - 1, 146, 40, 3, "rgba(38,34,46,0.14)"); [px + 6, px + 28].forEach((x) => box(x, 130, 4, 18, GR)); box(px + 8, 140, 22, 3, GR); fig(K, "jim", px, py, 1, 1); R(px + 2, 128, 34, 24, "rgba(0,0,0,0)"); rbox(px + 1, 127, 36, 6, LIC); R(px + 2, 128, 34, 1, LIL2);
        { const mx = 58, my = 101; poly(K, [[mx, my - 3], [mx + 14, my - 10], [mx + 14, my + 8], [mx, my + 2]], LIL2); rbox(mx + 13, my - 12, 4, 22, LIC); rbox(mx - 4, my - 3, 5, 6, GR); armW(K, "jim", [px + 31, py + 45], [mx + 2, my + 8]); const k = Math.floor(t * 4) % 3; [0, 1].forEach((i) => { const r = 4 + i * 4; for (let a = -0.6; a <= 0.6; a += 0.06) P(Math.round(mx + 17 + Math.cos(a) * r), Math.round(my - 1 + Math.sin(a) * r * 1.3), i <= k || t < 1.3 ? "#7562D6" : "#CFC4F7"); }); }
      });
    },
  };

  SC.bridge = {
    dur: 12, still: 11.5,
    build(svg, api) {
      const A0 = 0.8, A1 = 1.7, B0 = 2.6, B1 = 3.5, WK = 4, W2 = 4.8, PR = 6, LK = 6.5, L1 = 7, RU = 7.5, R2 = 8.6, TP = 8.9, TB = 92, LX = 46, RX = 132, MID = 89;
      const half = (t, a, b) => 1 - oc(cl((t - a) / (b - a)));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; gridWall(K, SW, SH, 128); R(0, 128, SW, 22, "#E9EFFB"); R(0, 128, SW, 1, "#B9C6E2"); for (let i = -9; i <= 9; i++) seg1(K, [100 + i * 14, 129], [100 + i * 24, 150], "#CBD8F0"); [134, 142].forEach((y) => R(0, y, SW, 1, "#CBD8F0"));
        [[30, 44], [92, 44]].forEach(([x, w]) => { box(x, 7, w, 27, "#A9B0BC"); K.vgrad(x + 2, 9, w - 4, 23, "#BFE0F7", "#FFF9E2", 5); R(x + w / 2 - 1, 9, 2, 23, "#A9B0BC"); });
        const tab = (x, w) => { R(x + 2, 141, w, 3, "rgba(38,34,46,0.14)"); [x + 3, x + w - 9].forEach((q) => box(q, TB + 11, 6, 38, "#A9B0BC")); };
        tab(-6, LX + 6); tab(RX, 74);
        /* the creator behind the workshop table */
        const cx = 156, press = eio(t, PR - 0.35, PR), rel = eio(t, PR + 0.5, PR + 0.9); fig(K, "phyllis", cx, 34, t < PR - 0.5 ? -1 : t < PR + 0.7 ? 1 : -1);
        /* left table: a computer. Right table: a grid floor, a cube, a camera */
        box(-6, TB, LX + 6, 12, LIL2); R(-5, TB + 1, LX + 4, 1, "#FFFFFF"); box(RX, TB, 74, 12, "#F1F5FD"); for (let i = 0; i < 8; i++) seg1(K, [RX + 5 + i * 9, TB + 1], [RX + 1 + i * 10, TB + 10], "#A9BCE6"); [3, 6].forEach((y) => R(RX + 1, TB + y, 72, 1, "#A9BCE6")); R(RX, TB, 74, 1, OUTL); R(RX, TB + 11, 74, 1, OUTL);
        rbox(1, TB - 24, 20, 17, "#3A3843"); R(3, TB - 22, 16, 12, "#DCEEFF"); R(5, TB - 20, 9, 2, "#8FA9F8"); R(5, TB - 16, 12, 1, "#A9BCE6"); R(5, TB - 14, 8, 1, "#A9BCE6"); R(9, TB - 7, 4, 5, "#4B4F5E"); rbox(5, TB - 3, 12, 3, "#4B4F5E");
        /* the two halves */
        const deck = (x0, dir, k, L) => { const a = (-86 * k * Math.PI) / 180, n = Math.round(L); for (let i = 0; i <= n; i++) { const x = x0 + dir * Math.cos(a) * i, y = TB + 1 + Math.sin(a) * i, v = k > 0.6; R(Math.round(x) - (v ? 3 : 0), Math.round(y), v ? 7 : 1, v ? 1 : 7, OUTL); R(Math.round(x) - (v ? 2 : 0), Math.round(y) + (v ? 0 : 1), v ? 5 : 1, v ? 1 : 5, i % 6 === 0 ? "#8FA9F8" : dir > 0 ? "#BFD9FA" : MNL); } };
        const lk = eio(t, LK, L1), kA = half(t, A0, A1), kB = half(t, B0, B1), LA = lerp(37, 43, lk), LB = lerp(37, 43, lk); deck(LX, 1, kA, LA); deck(RX - 1, -1, kB, LB); [LX - 3, RX - 3].forEach((x) => { pxDisc(K, x + 2, TB + 4, 4, OUTL); pxDisc(K, x + 2, TB + 4, 3, GR); });
        if (kA < 0.02) [LX + 9, LX + 27].forEach((x) => { R(x, TB + 8, 1, 10, OUTL); }); if (kB < 0.02) [RX - 28, RX - 10].forEach((x) => R(x, TB + 8, 1, 24, OUTL));
        /* the lock in the middle */
        if (lk >= 1) { rbox(MID - 7, TB - 1, 15, 11, MNT); R(MID - 6, TB, 13, 1, MNL); [MID - 5, MID + 4].forEach((x) => R(x, TB + 4, 2, 2, OUTL)); R(MID - 1, TB + 3, 3, 4, OUTL); if (t < L1 + 0.7) [[-12, -8], [12, -8], [-14, 12], [14, 12], [0, -12]].forEach(([a, b]) => { R(MID + a, TB + b + 3, 2, 2, GRN); }); }
        /* the camera, the cube that becomes a stool */
        const sq = t > TP && t < TP + 0.25 ? 2 : 0, st = t > TP + 0.25; if (!st) cube(K, 141, TB - 18 + sq, 20, 20 - sq, 7); else { [[145, 0, 2], [163, 0, -2], [154, 2, 0]].forEach(([x, d, k]) => { seg1(K, [x + k, TB - 11], [x, TB + 3 + d], OUTL, 4); seg1(K, [x + k, TB - 11], [x, TB + 2 + d], "#E9ECF4", 2); }); rbox(141, TB - 17, 27, 7, MNT); R(142, TB - 16, 25, 2, MNL); if (t < TP + 1.1) [[-6, -14], [30, -14], [-8, -4], [33, -4], [12, -26]].forEach(([a, b]) => R(140 + a, TB + b, 2, 2, GRN)); }
        tripod(K, 180, TB + 6, true);
        /* the big button and the hand of the creator */
        const dn = t > PR && t < PR + 0.4 ? 2 : 0; rbox(188, TB + 2, 12, 5, GR); rbox(189, TB - 3 + dn, 10, 6 - dn, t > PR ? MNT : "#5FC296"); R(190, TB - 2 + dn, 8, 1, MNL); const hk = press * (1 - rel); if (t < PR + 0.9) armW(K, "phyllis", [cx + 31, 79], [lerp(cx + 34, 194, hk), lerp(86, TB - 6 + dn, hk)]);
        /* the agent */
        const run = cl((t - RU) / (R2 - RU)), x = t < WK ? 32 : t < RU ? lerp(32, 68, eio(t, WK, W2)) : lerp(68, 117, run), mv = (t > WK && t < W2) || (run > 0 && run < 1), dk = t > WK + 0.25 && x > LX - 4 ? 1 : 0, lookD = t > W2 && t < PR - 0.1, tap = eio(t, R2, TP) - eio(t, TP + 0.3, TP + 0.6);
        robo(K, x, TB + 1 + (x < LX ? 0 : 0) - (run > 0 && run < 1 ? Math.floor(t * 10) % 2 : walk(t, mv)), SK, { d: t < A0 ? -2 : 2, ey: lookD ? 3 : 0, happy: t > TP + 0.4 ? 1 : 0, aR: tap > 0.02 ? [lerp(130, 140, tap), lerp(TB - 8, TB - 11, tap)] : undefined });
      }, (g) => {
        const A = mpl(g, "connector in Claude", { size: 20, fill: "#DCEEFF" }).g, B = mpl(g, "add on in Blender", { size: 20, fill: "#BFF0D8" }).g, C = mpl(g, "start MCP server", { size: 20 }).g;
        return (t) => { popPut(A, t, A1 + 0.1, 256, (TB + 21) * 4); popPut(B, t, B1 + 0.1, 448, (TB + 35) * 4); popPut(C, t, PR + 0.05, 686, (TB + 21) * 4); };
      });
    },
  };

  SC.tags = {
    dur: 12.4, still: 11.9,
    build(svg, api) {
      const C = [21, 58, 95, 132], SY = 58, G0 = 0.8, ST = 1.35, END = G0 + ST * 4, AK = END + 0.6, ND = AK + 1, DR = ND + 0.9, SN = DR + 0.35, TY = 71, OFF = [-3, 3, -2, 3];
      const stop = (i) => G0 + ST * i, rx = (t) => { if (t > END) return lerp(C[3] + 4, 124, eio(t, END, END + 0.4)); const i = Math.max(0, Math.min(3, Math.floor((t - G0) / ST))), u = t - stop(i), from = i ? C[i - 1] + 4 : -22; return u < 0.45 ? lerp(from, C[i] - (i ? 7 : 3), io(cl(u / 0.45))) : lerp(C[i] - (i ? 7 : 3), C[i] + 4, eio(u, 0.65, 0.95)); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; gridWall(K, SW, SH, 124); R(0, 124, SW, 26, "#E9EFFB"); R(0, 124, SW, 1, "#B9C6E2"); for (let i = -9; i <= 9; i++) seg1(K, [100 + i * 14, 125], [100 + i * 24, 150], "#CBD8F0"); [131, 140].forEach((y) => R(0, y, SW, 1, "#CBD8F0"));
        box(158, 8, 36, 34, "#A9B0BC"); K.vgrad(160, 10, 32, 30, "#BFE0F7", "#FFF9E2", 5); R(175, 10, 2, 30, "#A9B0BC");
        /* the shelf */
        [14, 136].forEach((x) => { R(x, SY + 5, 4, 7, OUTL); R(x + 1, SY + 5, 2, 6, GL); }); box(2, SY, 150, 6, LIL2); R(3, SY + 1, 148, 1, "#FFFFFF");
        const o = C.map((c, i) => c + Math.round(OFF[i] * (1 - eio(t, SN, SN + 0.4))));
        /* four plain solids: a chair, a lamp, a plant, a mug */
        { const x = o[0] - 11, y = SY; [[1, -16], [16, -16]].forEach(([a, b]) => box(x + a, y + b, 4, 16, "#C3CADB")); box(x + 6, y - 19, 3, 16, "#A9B2C6"); poly(K, [[x, y - 16], [x + 5, y - 20], [x + 25, y - 20], [x + 20, y - 16]], "#F8F9FC"); box(x, y - 17, 21, 5, "#E9ECF4"); poly(K, [[x + 4, y - 40], [x + 24, y - 40], [x + 24, y - 21], [x + 4, y - 21]], "#D6DBE8"); R(x + 6, y - 38, 16, 1, "#FFFFFF"); R(x + 7, y - 33, 14, 2, "#A9B2C6"); R(x + 7, y - 28, 14, 2, "#A9B2C6"); }
        { const x = o[1], y = SY; ell(K, x - 1, y - 3, 9, 3, OUTL); ell(K, x - 1, y - 4, 8, 2, "#BFD9FA"); seg1(K, [x - 2, y - 6], [x - 6, y - 20], OUTL, 4); seg1(K, [x - 2, y - 6], [x - 6, y - 20], "#8FC3F7", 2); seg1(K, [x - 6, y - 20], [x + 2, y - 33], OUTL, 4); seg1(K, [x - 6, y - 20], [x + 2, y - 33], "#8FC3F7", 2); poly(K, [[x + 1, y - 37], [x + 7, y - 34], [x + 13, y - 22], [x - 2, y - 26]], "#8FC3F7"); ell(K, x + 5, y - 22, 5, 1, PY); }
        { const x = o[2], y = SY; [[0, -28, 8], [-7, -21, 6], [7, -21, 6]].forEach(([a, b, q]) => pxDisc(K, x + a, y + b, q + 1, OUTL)); [[0, -28, 8], [-7, -21, 6], [7, -21, 6]].forEach(([a, b, q]) => pxDisc(K, x + a, y + b, q, MNT)); R(x - 5, y - 21, 11, 6, MNT); [[-3, -31, 3], [-9, -23, 2]].forEach(([a, b, q]) => pxDisc(K, x + a, y + b, q, MNL)); poly(K, [[x - 9, y - 15], [x + 9, y - 15], [x + 6, y - 1], [x - 6, y - 1]], LIC); R(x - 8, y - 14, 17, 2, LIL2); }
        { const x = o[3] - 10, y = SY; [[OUTL, 5], [PY, 3]].forEach(([c, w]) => { seg1(K, [x + 17, y - 17], [x + 23, y - 15], c, w); seg1(K, [x + 23, y - 15], [x + 23, y - 8], c, w); seg1(K, [x + 23, y - 8], [x + 17, y - 5], c, w); }); box(x, y - 21, 18, 21, PY); R(x + 1, y - 20, 16, 2, "#FFF3CF"); R(x + 2, y - 17, 2, 13, "#FFF3CF"); }
        /* strings of the tags */
        const fall = t > DR; C.forEach((c, i) => { if (!fall || t > SN) { R(c, SY + 5, 1, 7, OUTL); } });
        if (t > SN && t < SN + 0.7) C.forEach((c) => [[-15, -6], [15, -6], [-16, 7], [16, 7]].forEach(([a, b]) => R(c + a, TY + b, 2, 2, GRN)));
        /* the creator */
        const nod = t > ND && t < ND + 0.8 ? Math.round(Math.abs(Math.sin((t - ND) * 7.85)) * 3) : 0; R(163, 141, 34, 2, "rgba(38,34,46,0.14)"); fig(K, "pam", 162, 77 + nod, -1, t > AK && t < ND ? 1 : 0); R(163, 77 + 60, 26, 4, "rgba(0,0,0,0)");
        /* the agent with its new tags */
        const x = rx(t), mv = t < END && (t - G0 < 0 || ((t - G0) % ST) < 0.45), wait = t > END + 0.4, i = Math.max(0, Math.min(3, Math.floor((t - G0) / ST))), u = t - stop(i), show = t < END && u > 0.45, hold = t > END && t < SN; const f = 142 - walk(t, mv);
        ell(K, Math.round(x), 143, 12, 1, "rgba(38,34,46,0.14)"); robo(K, x, f, SK, { d: wait && t < SN ? 2 : 0, ey: show ? -2 : t > SN ? -1 : 0, happy: t > SN + 0.6 ? 1 : 0, aR: show ? [x + 12, f - 15] : hold ? [x + 11, f - 15] : undefined, aL: hold ? [x - 11, f - 15] : undefined });
        if (show) { const q = [x + 20, 110], e = [Math.min(C[i] + 12, x + 19), 91]; [[OUTL, 5], [SK.c, 3]].forEach(([c, w]) => { seg1(K, [x + 11, f - 14], q, c, w); seg1(K, q, e, c, w); }); pxDisc(K, Math.round(e[0]), 91, 3, OUTL); pxDisc(K, Math.round(e[0]), 91, 2, SK.l); }
        /* all four new tags, held but not tied on */
        if (hold) { [0, 1, 2, 3].forEach((q) => { rbox(Math.round(x) - 13 + q * 2, f - 20 + q * 2, 21, 9, MNL); }); R(Math.round(x) - 4, f - 10, 13, 1, "#5FC296"); [-14, 15].forEach((q) => { pxDisc(K, Math.round(x) + q, f - 11, 3, OUTL); pxDisc(K, Math.round(x) + q, f - 11, 2, SK.l); }); }
      }, (g) => {
        const S = ["Cube.001", "Cube.002", "", ""], N = ["chair", "desk lamp", "", ""], bar = (fill, c) => { const q = el("g", {}, g); el("rect", { x: -46, y: -17, width: 92, height: 34, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, q); [[-32, 60], [-32, 38]].forEach(([x, w], i) => el("rect", { x, y: -8 + i * 10, width: w, height: 5, fill: c }, q)); return q; };
        const O = S.map((s) => (s ? mpl(g, s, { size: 18, fill: "#DDE1EA" }).g : bar("#DDE1EA", "#8E949E"))), M = N.map((s) => (s ? mpl(g, s, { size: 20, fill: MNL }).g : bar(MNL, MND))), W = mpl(g, "wait for my yes", { size: 20 }).g;
        return (t) => { C.forEach((c, i) => {
          const d = t < DR ? 0 : t - DR - i * 0.05, y = Math.min(TY + Math.max(0, d) * Math.max(0, d) * 260, 145), x = c * 4; put(O[i], x, y * 4, 1, 1, d > 0 ? Math.min(d * 20, 5) * (i % 2 ? 1 : -1) : 0); see(O[i], i === 3 || i === 2 ? 1 - cl((t - DR - 0.4) / 0.3) : 1);
          const a = stop(i) + 0.5, on = t > a && t < stop(i + 1) - 0.02, k = on ? pop(t, a) : 0; if (t > SN) popPut(M[i], t, SN + i * 0.06, x, TY * 4); else { see(M[i], k > 0 ? 1 : 0); put(M[i], x, 85 * 4, k || 0.01, k || 0.01); }
        }); popPut(W, t, AK, 700, 283); };
      });
    },
  };

  SC.dome = {
    dur: 14, still: 13.5,
    build(svg, api) {
      const TB = 98, AX = 28, BX = 96, D0 = 0.6, D1 = 1.5, M0 = 2.3, M1 = 3.5, PR = 3, OUT0 = 3.7, OUT1 = 4.5, A0 = 4.8, A1 = 5.8, HU = 6, TK0 = 6.7, TK1 = 7.1, RD0 = 7.4, RD1 = 9.1, GB0 = 9.4, GB1 = 9.9, FD0 = 10.1, FD1 = 11, UP = 11.2, SLOT = 158;
      const house = (K, cx, y, o = {}) => { const { R, box, rbox } = K, { n = 0 } = o; cx = Math.round(cx); y = Math.round(y); if (n > 0) { box(cx + 4, y - 31 + Math.round((1 - n) * 10), 6, 14, "#C3CADB"); R(cx + 5, y - 30 + Math.round((1 - n) * 10), 4, 1, "#FFFFFF"); } box(cx - 10, y - 15, 21, 15, "#EDF0F7"); R(cx - 9, y - 14, 19, 1, "#FFFFFF"); if (n > 0) { const h = Math.round(lerp(9, 14, n)); poly(K, [[cx - 15, y - 14], [cx, y - 14 - h], [cx + 15, y - 14]], MNT); for (let q = 0; q < 3; q++) R(cx - 10 + q * 3, y - 17 - q * 3, 21 - q * 6, 1, MNL); } else poly(K, [[cx - 13, y - 14], [cx, y - 23], [cx + 13, y - 14]], "#8FC3F7"); box(cx - 2, y - 9, 6, 9, LIC); box(cx - 8, y - 11, 5, 5, PY); box(cx + 5, y - 11, 5, 5, PY); };
      const strip = (K, x, y, w, off = 0) => { const { R, box } = K; x = Math.round(x); y = Math.round(y); box(x, y, w, 13, "#FFFFFF"); const L = [[9, 0], [5, 1], [12, 0], [7, 1], [4, 0], [10, 1]]; let p = 3, i = off; while (p < w - 5) { const [a, c] = L[i % 6], q = Math.min(a, w - 3 - p); if (q > 1) { R(x + p, y + 3, q, 2, c ? "#6C8EF5" : "#5FC296"); R(x + p, y + 8, Math.max(2, Math.round(q * 0.7)), 2, c ? "#5FC296" : "#6C8EF5"); } p += a + 3; i++; } };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; gridWall(K, SW, SH, 128); R(0, 128, SW, 22, "#E9EFFB"); R(0, 128, SW, 1, "#B9C6E2"); for (let i = -9; i <= 9; i++) seg1(K, [100 + i * 14, 129], [100 + i * 24, 150], "#CBD8F0"); R(0, 138, SW, 1, "#CBD8F0");
        [[8, 40], [156, 38]].forEach(([x, w]) => { box(x, 5, w, 22, "#A9B0BC"); K.vgrad(x + 2, 7, w - 4, 18, "#BFE0F7", "#FFF9E2", 4); R(x + w / 2 - 1, 7, 2, 18, "#A9B0BC"); });
        /* the creator, behind the bench */
        const mv = t > M0 && t < M1, X = Math.round(lerp(42, 117, eio(t, M0, M1))), nod = t > GB0 && t < GB0 + 0.5 ? Math.round(Math.abs(Math.sin((t - GB0) * 6.3)) * 3) : 0, Y = 36 - walk(t, mv) + nod; fig(K, "jim", X, Y, t < M0 ? -1 : 1);
        /* the agent */
        const ax = lerp(222, 183, eio(t, A0, A1)), af = 106 - walk(t, t > A0 && t < A1), wt = t > TK0 && t < GB1;
        const sx = t < A1 ? ax - 27 : t < HU ? lerp(156, 150, eio(t, A1, HU)) : t < TK0 ? 150 : t < TK1 ? lerp(150, 111, eio(t, TK0, TK1)) : t < GB0 ? 111 : lerp(111, 150, eio(t, GB0, GB1)), sy = 82, SWD = 46;
        robo(K, ax, af, SK, { d: -2, ey: t > RD0 && t < RD1 ? 1 : 0, happy: t > UP + 0.3 ? 1 : 0, aL: t > A0 && !wt && t < FD0 ? [ax - 12, af - 15] : t >= FD0 && t < FD1 ? [SLOT + 8, lerp(76, 92, eio(t, FD0, FD1))] : undefined, aR: t > A0 && !wt && t < FD0 ? [ax + 12, af - 15] : undefined });
        /* the bench */
        box(-2, TB, 204, 10, "#F1F5FD"); R(0, TB + 1, SW, 1, "#FFFFFF"); for (let i = 0; i < 17; i++) seg1(K, [6 + i * 12, TB + 2], [2 + i * 12.4, TB + 8], "#C5D3F0"); R(0, TB + 5, SW, 1, "#C5D3F0"); box(4, TB + 9, 192, 34, LIL2); R(5, TB + 10, 190, 1, "#FFFFFF"); R(4, 142, 192, 2, "rgba(38,34,46,0.14)");
        /* the slot, and a wire to the copy */
        rbox(SLOT - 10, TB + 2, 21, 5, GR); R(SLOT - 8, TB + 4, 17, 1, OUTL);
        /* the machine that presses the copy */
        const pr = t > PR && t < PR + 0.5 ? Math.round(Math.sin(((t - PR) / 0.5) * Math.PI) * 5) : 0; box(51, TB - 18, 29, 22, "#BFD9FA"); R(52, TB - 17, 27, 1, "#FFFFFF"); box(55, TB - 14, 21, 14, "#4B4F5E"); R(56, TB - 13, 19, 3 + pr, GR); R(63, TB - 24 + pr, 5, 7 - pr, OUTL); R(64, TB - 24 + pr, 3, 6 - pr, "#C9CFDD"); rbox(56, TB - 26 + pr, 19, 4, LIC); R(57, TB - 25 + pr, 17, 1, LIL2); if (t > PR + 0.35 && t < PR + 0.8) [[47, -22], [82, -22], [47, -12], [82, -12]].forEach(([a, b]) => R(a, TB + b, 2, 2, GRN));
        /* the house on its turntable, and its dome */
        ell(K, AX, TB + 3, 15, 2, OUTL); ell(K, AX, TB + 2, 14, 1, LIC); house(K, AX, TB + 2); const dy = Math.round(lerp(-46, 0, eio(t, D0, D1)));
        for (let q = -31; q <= 0; q++) { const w = q < -14 ? Math.round(18 * Math.sqrt(Math.max(0, 1 - ((q + 14) * (q + 14)) / 300))) : 18, y = TB + 4 + q + dy; if (y < 0) continue; R(AX - w, y, w * 2 + 1, 1, "rgba(190,222,250,0.3)"); const w2 = q < -14 ? Math.round(18 * Math.sqrt(Math.max(0, 1 - ((q + 13) * (q + 13)) / 300))) : 18, e = Math.max(1, w - w2); R(AX - w, y, e, 1, OUTL); R(AX + w - e + 1, y, e, 1, OUTL); } R(AX - 14, TB - 14 + dy, 2, 11, "#FFFFFF"); R(AX - 18, TB + 4 + dy, 37, 1, OUTL); if (TB - 31 + dy > -4) { pxDisc(K, AX, TB - 30 + dy, 3, OUTL); pxDisc(K, AX, TB - 30 + dy, 2, LIC); }
        if (t < M0) { const k = eio(t, D1 + 0.15, D1 + 0.5), g = [AX + 5, Math.max(20, TB - 30 + dy)]; armW(K, "jim", [X + 5, Y + 45], [lerp(g[0], X, k), lerp(g[1], Y + 58, k)]); }
        /* the copy comes out onto the open bench */
        if (t > OUT0) { const k = eio(t, OUT0, OUT1), n = t > UP ? pop(t, UP) : 0, x = lerp(66, BX, k); ell(K, Math.round(x), TB + 6, 14, 1, "rgba(38,34,46,0.16)"); if (k < 1) { const c = pxPaint({ fillStyle: "", fillRect(a, b, w, h) { const p = Math.max(a, 80); if (a + w > p) K.R(p, b, a + w - p, h, this.fillStyle); } }); house(c, x, TB + 5); } else house(K, x, TB + 5, { n }); if (n > 0) { for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; pxDisc(K, Math.round(BX + 7 + u * 5), Math.round(TB - 28 - u * 13), 1 + Math.round(u * 2), "#CFDCF2"); } if (t < UP + 0.8) [[-19, -20], [19, -20], [-18, -6], [18, -6]].forEach(([a, b]) => R(BX + a, TB + b, 2, 2, GRN)); } }
        /* the script, a long strip of paper */
        if (t > A0 && t < FD0) { strip(K, sx, sy, SWD); }
        if (t >= FD0 && t < FD1) { const k = eio(t, FD0, FD1), top = Math.round(lerp(TB - 38, TB + 4, k)), h = TB + 4 - top; if (h > 2) { box(SLOT - 6, top, 13, h, "#FFFFFF"); for (let y = top + 3, i = 0; y < TB + 2; y += 4, i++) { R(SLOT - 3, y, 3 + ((i * 3) % 5), 2, i % 2 ? "#6C8EF5" : "#5FC296"); } } }
        /* hands on the strip, the raised hand, the glass */
        const S0 = [X + 5, Y + 45], S1 = [X + 31, Y + 45]; if (t > HU - 0.35 && t < TK0) { const k = eio(t, HU - 0.35, HU); armW(K, "jim", S1, [lerp(X + 34, 157, k), lerp(Y + 57, 73, k)]); if (k > 0.8) { const h = [157, 73]; [-3, -1, 1].forEach((d) => R(h[0] + d, h[1] - 7, 2, 5, OUTL)); rbox(h[0] - 4, h[1] - 7, 8, 6, tint("jim", 8, 10)); R(h[0] - 2, h[1] - 6, 1, 4, OUTL); R(h[0] + 1, h[1] - 6, 1, 4, OUTL); } }
        else if (t >= TK0 && t < GB1) armW(K, "jim", S0, [sx + 3, sy + 8]);
        if (t > RD0 - 0.35) { const u = io(cl((t - RD0) / (RD1 - RD0))), out = eio(t, RD1 + 0.05, GB0), g = [lerp(lerp(122, 141, u), 127, out), lerp(88, 85, out)].map(Math.round), h = [g[0] + 13, g[1] + 10]; lens(K, g[0], g[1], 9); if (t < RD1 + 0.05) { R(g[0] - 6, g[1] - 3, 11, 2, "#6C8EF5"); R(g[0] - 6, g[1] + 2, 8, 2, "#5FC296"); } seg1(K, [g[0] + 7, g[1] + 6], h, OUTL, 4); armW(K, "jim", S1, h, 6); }
        if (t > A0 && !wt && t < FD0) [[sx + SWD - 1, sy + 7]].forEach(([a, b]) => { pxDisc(K, Math.round(a), b, 3, OUTL); pxDisc(K, Math.round(a), b, 2, SK.l); });
      }, (g) => {
        const A = mpl(g, "the original", { size: 20 }).g, B = mpl(g, "a copy", { size: 20 }).g, C = mpl(g, "read it first", { size: 20, fill: "#FFE08C" }).g;
        return (t) => { popPut(A, t, D1 + 0.1, 122, 494); popPut(B, t, OUT1 + 0.1, 384, 494); popPut(C, t, RD0 + 0.2, 612, 494); };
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
