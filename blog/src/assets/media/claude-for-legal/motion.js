/* Bright coded scenes for "Claude for Legal: it drafts, a lawyer reads it". Vanilla JS, no library.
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
  const turn = (cx, cy, d) => { const a = (d * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return (x, y) => [cx + x * c - y * s, cy + x * s + y * c]; };
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  const gto = (t, a, b) => io(cl((t - a) / (b - a)));
  /* a cast member at twice the size, corners smoothed, so the pixels stay as small as the rest */
  const giant = (K, n, x, y) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); }; x = Math.round(x); y = Math.round(y);
    for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); });
    }
  };
  /* the eyes: d turns them left or right, up lifts the pupils (down when negative) */
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { x = Math.round(x); y = Math.round(y); K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const fig = (K, n, x, y, d = 0, up = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2, up); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7, c = "") => { const m = c || tint(n, 4, 21); seg1(K, a, b, OUTL, w); seg1(K, a, b, m, w - 2); hand(K, n, b); };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  /* a label of two lines in a box of a fixed size, drawn round 0 0 */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.24 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", YL = "#FFE08C";
  const LI = { c: "#B69CFF", l: "#E6DEFF" }, SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, MNL); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  /* the small robot: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold; no = that arm is behind its back; sit = legs hang over an edge at foot */
  const rob = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0, no = 0, sit = 0, up = 0, sw = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => (sit ? rbox(x + (i ? sw : -sw), foot - 6, 7, 12, C.c) : rbox(x, foot - 7, 7, 7, C.c))); if (!aL && !no) limb(-1); if (!aR && !no) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (o.flat) R(cx - 3 + d, foot - 26, 7, 1, OUTL); else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  /* this page: agents are small sky blue robots, the lawyer is one cast figure in a dark suit */
  const LW = "ryan", SU = "#3E4257";
  const law = (K, x, y, d, up = 0) => { fig(K, LW, x, y, d, up); x = Math.round(x); y = Math.round(y); const m = tint(LW, 8, 14); [[13, 27, 10], [11, 25, 2], [23, 25, 2]].forEach(([a, b, w]) => K.R(x + a, y + b, w, 2, m)); };
  const lines = (K, x, y, w, n, gap = 4, c = "#B8BEC6") => { for (let i = 0; i < n; i++) K.R(x, y + i * gap, i % 3 === 2 ? Math.round(w * 0.65) : w, 1, c); };
  /* a small robot for the big picture. dir = 1 upright; lay = on its belly, head to the right */
  const mini = (K, cx, foot, o = {}) => { const { R, P, rbox } = K, C = SK; const limb = (a, b) => { seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); K.R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    if (o.lay) { rbox(cx - 25, foot - 6, 6, 5, C.c); rbox(cx - 20, foot - 9, 15, 9, C.c); R(cx - 19, foot - 8, 13, 1, C.l); }
    else { [cx - 5, cx + 1].forEach((x) => rbox(x, foot - 4, 5, 4, C.c)); rbox(cx - 7, foot - 13, 15, 10, C.c); R(cx - 6, foot - 12, 13, 1, C.l); }
    const y = o.lay ? foot - 18 : foot - 27; R(cx, y - 3, 1, 3, OUTL); R(cx - 1, y - 5, 3, 3, OUTL); P(cx, y - 4, "#FFCA54"); rbox(cx - 9, y, 19, 15, C.c); R(cx - 8, y + 1, 17, 1, C.l); rbox(cx - 7, y + 2, 15, 11, "#FFFFFF", "#FFFFFF"); const d = o.d || 0; [cx - 4 + d, cx + 3 + d].forEach((x) => { if (o.happy) { P(x - 1, y + 7, OUTL); P(x, y + 6, OUTL); P(x + 1, y + 7, OUTL); } else R(x, y + 5, 2, 3, OUTL); }); R(cx - 1 + d, y + 10, 3, 1, OUTL);
    if (o.aL) limb(o.lay ? [cx - 9, foot - 4] : [cx - 6, foot - 9], o.aL); if (o.aR) limb(o.lay ? [cx - 7, foot - 3] : [cx + 7, foot - 9], o.aR); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Claude for Legal: it drafts, a lawyer reads it", (K, t) => {
        const { R, P, box, rbox } = K, V = 160, sw = Math.round(Math.sin(t * 2.2));
        /* sky, the stone front with its columns */
        K.vgrad(0, 0, AW, 60, "#BFE3FA", "#F3FAFF", 6); [[24, 14, 26], [290, 20, 30]].forEach(([x, y, w]) => { R(x - w / 2, y, w, 5, "#FFFFFF"); R(x - w / 3, y - 3, w / 2, 3, "#FFFFFF"); });
        poly(K, [[62, 10], [160, -14], [258, 10]], "#EEE9DC"); box(58, 9, 204, 6, "#F6F2E8"); box(66, 14, 188, 34, "#E3DDCC"); [70, 92, 114, 188, 210, 232].forEach((x) => { box(x, 14, 17, 34, "#FBF8F0"); [4, 8, 12].forEach((d) => R(x + d, 16, 1, 31, "#DED7C4")); box(x - 1, 13, 19, 4, "#F6F2E8"); }); box(136, 17, 48, 31, "#C29468"); R(138, 19, 44, 29, "#FFF9E2");
        /* the steps, wider and deeper on the way down */
        const ST = [44, 51, 59, 68, 78, 89, 101, 114]; R(0, 48, AW, AH - 48, "#CFE6C8"); ST.forEach((y, i) => { const w = 108 + i * 14, y1 = ST[i + 1] || 128, h = Math.round((y1 - y) * 0.45); box(V - w, y, w * 2, y1 - y + 1, "#DAD3C2"); R(V - w + 1, y + 1, w * 2 - 2, h, "#F6F2E8"); });
        R(0, 127, AW, AH - 127, "#E6E3EC"); R(0, 127, AW, 1, OUTL); for (let x = -140; x < 460; x += 40) seg1(K, [160 + (x - 160) * 0.86, 128], [x, 180], "#D3CFDC"); R(0, 143, AW, 1, "#D3CFDC");
        /* the contract: one page, out of the door, down every step, over the pavement */
        const hw = (y) => 20 + ((y - 24) / 121) * 82, yT = 24, yB = 145; for (let y = yT; y <= yB; y++) { const w = Math.round(hw(y)), i = ST.findIndex((s, k) => y >= s && y < (ST[k + 1] || 128)), y0 = ST[i], y1 = ST[i + 1] || 128, rise = i >= 0 && y >= y0 + Math.round((y1 - y0) * 0.45) + 1; R(V - w - 1, y, w * 2 + 3, 1, OUTL); R(V - w, y, w * 2 + 1, 1, rise ? "#EDF0F7" : "#FFFFFF"); if (rise && y === y0 + Math.round((y1 - y0) * 0.45) + 1) R(V - w, y, w * 2 + 1, 1, "#DCE1EC"); }
        R(V - hw(yB) - 1, yB, hw(yB) * 2 + 3, 1, OUTL);
        /* its lines, in clauses */
        [[28, 1], [31, 1], [34, .6], [41, 1], [46, .5], [54, 1], [61, .8], [66, 1], [71, 1], [80, .55], [84, 1], [91, 1], [96, .7], [104, 1], [109, 1], [117, .6]].forEach(([y, k]) => { const w = hw(y) - 5; R(V - w, y, Math.round(w * 2 * k), y > 60 ? 2 : 1, "#AEB4C0"); });
        /* one plants a flag in a line */
        { const x = 153, y = 55; R(x, y - 27, 2, 28, OUTL); poly(K, [[x + 2, y - 27], [x + 17, y - 23 + sw], [x + 2, y - 18]], MNT); mini(K, 137, 57, { d: 2, aR: [x, y - 10] }); }
        /* one measures a paragraph */
        { const x0 = 108, x1 = 158, y = 72; R(x0, y - 1, x1 - x0, 5, OUTL); R(x0, y, x1 - x0, 3, YL); for (let x = x0 + 3; x < x1; x += 4) R(x, y, 1, (x - x0) % 12 === 3 ? 3 : 2, OUTL); R(x0 - 1, y - 3, 2, 9, OUTL); mini(K, 175, 81, { d: -2, aL: [164, 74], happy: 1 }); rbox(x1 - 3, y - 5, 12, 12, "#FFCA54"); pxDisc(K, x1 + 3, y + 1, 3, "#FFF3CF"); }
        /* one lies on a clause and pulls a marker as big as a broom */
        { const T = turn(113, 121, -13 + sw); R(80, 119, 34, 5, YL); R(80, 121, 34, 2, "#CDB566"); mini(K, 143, 109, { lay: 1, d: -1, happy: 1 });
          poly(K, [T(0, 1), T(7, -5), T(7, 5), T(0, 4)], YL); poly(K, [T(7, -6), T(15, -7), T(15, 7), T(7, 6)], "#F4F6FB"); poly(K, [T(15, -8), T(58, -8), T(58, 8), T(15, 8)], "#FFCA54"); seg1(K, T(18, -5), T(55, -5), "#FFE9A0", 2); poly(K, [T(26, -4), T(48, -4), T(48, 4), T(26, 4)], "#FFFFFF", ""); poly(K, [T(58, -8), T(63, -6), T(63, 6), T(58, 8)], "#8E949E");
          [[[131, 105], T(20, -6)], [[137, 106], T(40, -7)]].forEach(([a, b]) => { seg1(K, a, b, OUTL, 4); seg1(K, a, b, SK.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, SK.l); }); }
        /* the signature line, the lawyer, and the only pen */
        R(166, 138, 86, 2, OUTL); [0, 1, 2, 3, 4].forEach((i) => { P(170 + i, 130 + i, OUTL); P(174 - i, 130 + i, OUTL); });
        { const px = 212, py = 74; R(px + 2, 138, 34, 3, "rgba(38,34,46,0.16)"); law(K, px, py, -1); poly(K, [[px + 15, py + 38], [px + 20, py + 38], [px + 19, py + 50], [px + 17, py + 53], [px + 15, py + 50]], "#6C8EF5");
          /* briefcase */ rbox(px + 40, py + 47, 20, 15, "#A37853"); R(px + 41, py + 48, 18, 1, "#C29468"); R(px + 41, py + 54, 18, 1, OUTL); R(px + 48, py + 53, 4, 3, "#FFCA54"); [[px + 46, py + 43], [px + 53, py + 43]].forEach(([x, y]) => R(x, y, 1, 4, OUTL)); R(px + 46, py + 43, 8, 1, OUTL); armW(K, LW, [px + 31, py + 44], [px + 48, py + 42], 7, SU);
          /* pen */ const x = px - 14, y = py - 2 + 0; poly(K, [[x - 4, y + 50], [x + 4, y + 50], [x, y + 64]], "#E6EAF2"); R(x, y + 56, 1, 8, OUTL); box(x - 5, y + 45, 11, 6, "#FFCA54"); box(x - 5, y + 6, 11, 40, "#6C8EF5"); R(x - 3, y + 7, 2, 38, "#A9BEFF"); rbox(x - 4, y, 9, 7, "#4B66C9"); R(x + 5, y + 4, 3, 1, OUTL); R(x + 5, y + 4, 2, 22, OUTL); R(x + 5, y + 5, 1, 20, "#FFCA54"); armW(K, LW, [px + 5, py + 44], [x + 1, py + 34], 7, SU); }
      });
    },
  };

  SC.interview = {
    dur: 13.4, still: 13,
    build(svg, api) {
      const Q = [0.6, 2.7], TR = 4.6, FE = 5.6, NP = 5, SN = 8, CW = 8.7, C1 = 9.9, OP = 10.3, TY = 106, BX = 88;
      const QM = [".####.", "##..##", "....##", "...##.", "..##..", "......", "..##.."];
      const scale = (K, x, y) => { const { R } = K; R(x + 8, y, 2, 12, "#4B66C9"); R(x + 5, y + 12, 8, 2, "#4B66C9"); R(x + 1, y + 2, 16, 1, "#4B66C9"); [1, 16].forEach((d) => { R(x + d, y + 3, 1, 3, "#8FA9F8"); R(x + d - 3, y + 6, 7, 1, "#4B66C9"); R(x + d - 2, y + 7, 5, 1, "#4B66C9"); }); };
      const page = (K, cx, cy, w, h, n = 4, c = "#FFFFFF") => { cx = Math.round(cx); cy = Math.round(cy); const x = Math.round(cx - w / 2), y = Math.round(cy - h / 2); K.box(x, y, w, h, c); for (let i = 0; i < n; i++) if (y + 4 + i * 4 < y + h - 3) K.R(x + 3, y + 4 + i * 4, i % 3 === 2 ? Math.round((w - 6) * 0.6) : w - 6, 1, "#AEB4C0"); };
      const nPages = (t) => Q.reduce((s, q) => s + (t > q + 1.9 ? 1 : 0), 0) + [...Array(NP).keys()].filter((i) => t > FE + i * 0.4 + 0.4).length;
      const wid = (t) => { const n = nPages(t); return 14 + Math.round(n * 2.6); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 128); K.vgrad(0, 0, SW, 123, "#EAF6F0", "#FBFFFD", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 123, "#D9EDE4");
        [[4, 34], [162, 34]].forEach(([x, w]) => { box(x, 6, w, 34, "#C29468"); K.vgrad(x + 2, 8, w - 4, 30, "#BFE0F7", "#FFF9E2", 5); R(x + w / 2 - 1, 8, 2, 30, "#C29468"); });
        /* the lawyer */
        law(K, 4, 52, 1);
        /* the small agent with its notebook */
        const cmp = t > OP, qk = Q.map((q) => gto(t, q, q + 0.3) * (1 - gto(t, q + 1.1, q + 1.4))), qa = Math.max(...qk), fb = Math.floor(cl((t - FE) / 0.4 / NP) * NP), feeding = t > FE && t < FE + NP * 0.4 + 0.1;
        const aL = qa > 0 ? [lerp(160, 158, qa), lerp(98, 82, qa)] : feeding ? [150, 92 - (Math.floor(t * 6) % 2) * 2] : t > SN - 0.2 && t < SN + 0.5 ? [150, 90] : cmp ? [159, 90] : [161, 101];
        rob(K, 176, 116, SK, { d: -2, aL, aR: [187, 101], happy: t > SN && t < CW + 0.4 });
        if (qa > 0) { const x = Math.round(aL[0]), y = Math.round(aL[1]); R(x - 1, y - 26, 3, 28, OUTL); R(x, y - 25, 1, 26, "#C29468"); pxDisc(K, x, y - 33, 9, OUTL); pxDisc(K, x, y - 33, 8, YL); K.rows(x - 3, y - 36, QM, OUTL); pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, SK.l); }
        /* the table */
        R(8, 145, 184, 3, "rgba(38,34,46,0.18)"); box(12, TY + 18, 8, 22, "#83603F"); box(180, TY + 18, 8, 22, "#83603F"); box(5, TY + 4, 190, 22, "#A37853"); R(6, TY + 5, 188, 1, "#C29468"); box(1, TY - 1, 198, 6, "#DDB98D"); R(2, TY, 196, 1, "#F2DDBD");
        /* notebook, coffee */
        box(182, TY - 6, 16, 5, "#B69CFF"); R(183, TY - 5, 14, 1, "#E6DEFF"); rbox(3, TY - 9, 8, 9, "#FFFFFF"); R(4, TY - 8, 6, 2, "#C29468"); { const s = Math.floor(t * 3) % 2; P(5 + s, TY - 12, "#C9CFD6"); P(7 - s, TY - 14, "#C9CFD6"); }
        /* the binder: a mint back, its rings and pages open to the right */
        const w = wid(t), n = nPages(t), H = 54, y0 = TY - 1 - H, shut = gto(t, SN - 0.25, SN), op = Math.max(1 - shut, gto(t, OP, OP + 0.4)), bw = t > SN ? 33 : w, x0 = BX - Math.round(bw / 2), pw = Math.round(26 * op);
        if (pw > 1) { rbox(x0 + bw - 2, y0 + 1, pw + 4, H - 1, MNT); R(x0 + bw - 1, y0 + 3, pw, H - 5, n ? "#FFFFFF" : "#DDF7EA"); if (n) { R(x0 + bw + pw - 1, y0 + 3, 1, H - 5, "#B8BEC6"); if (pw > 14) for (let i = 0; i < 10; i++) R(x0 + bw + 5, y0 + 8 + i * 4, i % 3 === 2 ? pw - 16 : pw - 9, 1, "#AEB4C0"); } if (pw > 6) [10, 26, 42].forEach((q) => { R(x0 + bw - 2, y0 + q, 6, 3, OUTL); R(x0 + bw - 1, y0 + q + 1, 4, 1, "#C9CFD6"); }); }
        rbox(x0, y0, bw, H, MNT); R(x0 + 1, y0 + 1, bw - 2, 1, MNL); R(x0 + 2, y0 + 3, 1, H - 6, MNL); pxDisc(K, x0 + (bw >> 1), y0 + H - 9, 4, OUTL); pxDisc(K, x0 + (bw >> 1), y0 + H - 9, 3, "#F4F6FB"); if (t > SN && t < SN + 0.35) [[-22, -30], [22, -34], [0, -36]].forEach(([a, b]) => R(BX + a, y0 + 30 + b, 2, 2, GRN));
        /* an answer: a bubble with a balance, which turns into a page and slots in */
        Q.forEach((q) => { const a = pop(t, q + 0.45), m = gto(t, q + 1.3, q + 1.9); if (a > 0 && t < q + 1.9) { if (m <= 0) { const s = Math.min(1, a); if (s > 0.7) { rbox(40, 52, 28, 24, "#FFFFFF"); R(41, 75, 5, 3, OUTL); R(42, 74, 4, 3, "#FFFFFF"); R(40, 77, 2, 2, OUTL); scale(K, 45, 57); } else box(48, 60, 12, 10, "#FFFFFF"); } else { const p = qb([54, 64], [84, 26], [BX + wid(t) / 2 + 14, 70], m); page(K, p[0], p[1], Math.round(lerp(26, 22, m)), Math.round(lerp(24, 40, m)), 6); } } });
        /* the signed stack on its tray */
        if (t > TR) { const x = Math.round(lerp(18, 42, gto(t, TR, TR + 0.6))), left = NP - [...Array(NP).keys()].filter((i) => t > FE + i * 0.4).length; for (let i = 0; i < left; i++) { box(x + 2, TY - 6 - i * 3, 26, 4, "#FFFFFF"); R(x + 18, TY - 5 - i * 3, 7, 1, "#6C8EF5"); } rbox(x, TY - 4, 30, 4, "#8E949E"); R(x + 1, TY - 3, 28, 1, "#C9CFD6"); if (t < TR + 1) hand(K, LW, [x + 3, TY - 7]);
          for (let i = 0; i < NP; i++) { const m = gto(t, FE + i * 0.4, FE + i * 0.4 + 0.4); if (m > 0 && m < 1) { const p = qb([57, TY - 14], [72, 28], [BX + wid(t) / 2 + 14, 72], m); page(K, p[0], p[1], 24, 32, 5); R(Math.round(p[0]) + 1, Math.round(p[1]) + 11, 8, 1, "#6C8EF5"); } } }
        /* the lawyer's arms */
        const sl = t > TR - 0.2 && t < TR + 1 ? gto(t, TR - 0.2, TR) * (1 - gto(t, TR + 0.7, TR + 1)) : 0; armW(K, LW, [35, 97], sl > 0 ? [lerp(36, lerp(20, 45, gto(t, TR, TR + 0.6)), sl), TY - 5] : [36, TY - 4], 7, SU);
        /* a new contract walks up and stands beside the binder */
        if (t > CW) { const k = cl((t - CW) / (C1 - CW)), h = gto(t, C1, C1 + 0.4), wk = k < 1 ? Math.floor(t * 8) % 2 : 0, x = Math.round(lerp(212, 144, k)), y = Math.round(lerp(144, TY - 1, h) - Math.sin(h * Math.PI) * 12) - wk, hh = 40;
          [[-6, wk], [3, 1 - wk]].forEach(([d, u]) => { R(x + d, y - 6, 3, 6 + (k < 1 ? u : 0), OUTL); R(x + d, y - 1 + (k < 1 ? u : 0), 5, 2, OUTL); }); box(x - 12, y - 6 - hh, 25, hh, "#FFFFFF"); for (let i = 0; i < 8; i++) R(x - 8, y - 6 - hh + 5 + i * 4, i % 3 === 2 ? 11 : 17, 1, "#AEB4C0"); 
          if (cmp) { const m = Math.floor(cl((t - OP - 0.5) / 1.4) * 7.99), yy = y - 6 - hh + 5 + m * 4; R(x - 9, yy - 1, 19, 3, YL); R(x - 8, yy, m % 3 === 2 ? 11 : 17, 1, "#8E7F4E"); if (pw > 14) { const by = y0 + 8 + m * 4; R(x0 + bw + 4, by - 1, pw - 7, 3, YL); R(x0 + bw + 5, by, m % 3 === 2 ? pw - 16 : pw - 9, 1, "#8E7F4E"); } } }
      }, (g) => {
        const A = mpl(g, "10 to 20 minutes", { size: 22, fill: YL }).g, B = mpl(g, "signed agreements", { size: 20 }).g, C = cardN(g, ["your", "playbook"], 20, 116, 60);
        return (t) => { popPut(A, t, 1, 400, 58); const x = lerp(18, 42, gto(t, TR, TR + 0.6)) + 15; popPut(B, t, TR + 0.5, Math.max(118, x * 4), (TY + 15) * 4); popPut(C, t, SN + 0.05, BX * 4 - 2, (TY - 36) * 4); };
      });
    },
  };

  SC.shelf = {
    dur: 13.6, still: 13.1,
    build(svg, api) {
      const BC = ["#8FA9F8", "#7FD8AE", "#B69CFF", "#8FC3F7"], SY = 66, BW = 22, BH = 34, C0 = [44, 86, 128, 170], C9 = [50, 96, 142];
      const PL = [1.1, 1.4, 1.7, 2.0], ST = [3.7, 5.2, 6.7, 8.2], LEN = 1.25, HO = 10, H1 = 10.7, GAP = 11, G2 = 11.7;
      const wx = (t) => { let x = -40; const P = [[2.7, 3.5, -40, -2], [ST[1] - 0.35, ST[1] - 0.02, -2, 40], [ST[2] - 0.35, ST[2] - 0.02, 40, 82], [ST[3] - 0.35, ST[3] - 0.02, 82, 122], [HO, H1, 122, 86]]; P.forEach(([a, b, u, v]) => { if (t > a) x = lerp(u, v, cl((t - a) / (b - a))); }); return x; };
      const moving = (t) => (t > 2.7 && t < 3.5) || (t > HO && t < H1) || [1, 2, 3].some((i) => t > ST[i] - 0.35 && t < ST[i]);
      /* a book seen from the front: cover, spine side, a pale plate without words */
      const book = (K, cx, y, c, k = 0) => { const { R, rbox } = K; cx = Math.round(cx); y = Math.round(y); const x = cx - BW / 2; rbox(x, y, BW, BH, c); R(x + 3, y + 1, 1, BH - 2, OUTL); R(x + 1, y + 1, 2, BH - 2, "rgba(38,34,46,0.18)"); R(x + 5, y + 1, BW - 6, 1, "#FFFFFF"); K.box(x + 7, y + 7, 11, 8, "#FFFFFF"); R(x + 9, y + 10, 7, 1, "#B8BEC6"); R(x + 9, y + 12, 5, 1, "#B8BEC6"); if (k > 0) done(K, cx + 3, y + 25, k, 7); };
      /* the same book held open. void = a cover with nothing in it */
      const open = (K, cx, y, c, k, bad) => { const { R, box, rbox } = K; cx = Math.round(cx); y = Math.round(y); const w = Math.round(20 * k); rbox(cx - w - 1, y, w * 2 + 2, BH, c); if (w < 8) return; if (!bad) { box(cx - w + 1, y + 2, w - 1, BH - 5, "#FFFFFF"); box(cx - 1, y + 2, w, BH - 5, "#FFFFFF"); for (let i = 0; i < 6; i++) { R(cx - w + 4, y + 6 + i * 4, i % 3 === 2 ? w - 11 : w - 7, 1, "#AEB4C0"); R(cx + 3, y + 6 + i * 4, i % 3 === 1 ? w - 11 : w - 7, 1, "#AEB4C0"); } } else { box(cx - w + 2, y + 3, w - 2, BH - 6, "#E4EAF6"); R(cx - w + 3, y + 4, w - 4, 3, "#C6D0E4"); R(cx - w + 3, y + 4, 3, BH - 8, "#C6D0E4"); box(cx, y + 3, w - 2, BH - 6, "#E4EAF6"); R(cx + 1, y + 4, w - 4, 3, "#C6D0E4"); R(cx + 1, y + 4, 3, BH - 8, "#C6D0E4"); R(cx - 1, y + 1, 1, BH - 2, OUTL); } };
      const moth = (K, x, y, f) => { const { P, R, rbox } = K; x = Math.round(x); y = Math.round(y); const h = f ? 7 : 4, u = f ? -5 : -1; [-1, 1].forEach((k) => { rbox(k < 0 ? x - 8 : x + 2, y + u, 7, h, "#D9CCFF"); P(k < 0 ? x - 5 : x + 5, y + u + 2, "#8E6FE0"); rbox(k < 0 ? x - 6 : x + 2, y + u + h - 1, 5, 4, "#D9CCFF"); }); R(x - 1, y - 3, 3, 9, OUTL); P(x - 2, y - 5, OUTL); P(x + 2, y - 5, OUTL); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 126); K.vgrad(0, 0, SW, 121, "#FFF8E6", "#FFFDF6", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 121, "#F8EBC9");
        /* the long shelf */
        box(8, 25, 184, 41, "#F1DFC2"); R(9, 26, 182, 2, "#E2CBA3"); box(4, SY, 192, 6, "#C29468"); R(5, SY + 1, 190, 1, "#E0BD92"); [16, 180].forEach((x) => box(x, SY + 5, 5, 6, "#A37853")); box(4, 22, 192, 4, "#C29468");
        /* the books */
        const by = SY - BH, g = gto(t, GAP, G2), ox = [0, 1, 2, 3].map((i) => (t < ST[i] + 0.15 ? 0 : Math.min(gto(t, ST[i] + 0.15, ST[i] + 0.45), i === 3 ? 1 : 1 - gto(t, ST[i] + LEN - 0.3, ST[i] + LEN))));
        C0.forEach((c, i) => { const cx = i < 3 ? lerp(c, C9[i], g) : c; if (t < PL[i] + 0.45 || (i === 3 && t > HO)) return; if (ox[i] <= 0.35) book(K, cx, by, BC[i], i < 3 ? cl((t - ST[i] - LEN + 0.05) / 0.2) : 0); });
        /* the trolley, the small agent */
        const inn = gto(t, 0, 1), tx = Math.round(lerp(230, 146, inn) + 90 * gto(t, 2.6, 3.4)), onT = PL.filter((p) => t < p).length, hold = t > H1 - 0.05; { const y = 116; R(tx - 17, 141, 36, 2, "rgba(38,34,46,0.2)"); for (let i = 0; i < onT; i++) { box(tx - 11, y - 7 - i * 7, 24, 8, BC[3 - i]); R(tx - 10, y - 3 - i * 7, 22, 2, "#FFFFFF"); } box(tx - 17, y, 36, 5, "#C9CFD6"); box(tx - 15, y + 12, 32, 4, "#8E949E"); [tx - 15, tx + 14].forEach((x) => R(x, y + 4, 2, 18, OUTL)); [tx - 13, tx + 14].forEach((x) => { pxDisc(K, x, y + 23, 3, OUTL); pxDisc(K, x, y + 23, 1, "#C9CFD6"); }); }
        const wk = t < 1 ? Math.floor(t * 8) % 2 : 0, rx = lerp(262, 183, inn), puf = t > ST[3] + 0.5 && t < HO; const push = t < 1; rob(K, rx, 142 - wk, SK, { d: t < H1 ? -2 : 0, up: t > 1 && t < HO ? 1 : 0, flat: puf, aL: push ? [rx - 18, 118] : PL.some((p) => t > p - 0.1 && t < p + 0.25) ? [rx - 17, 112] : hold ? [165, 128] : undefined });
        PL.forEach((p, i) => { const m = gto(t, p, p + 0.45); if (t >= p && t < p + 0.45) { const q = qb([148, 88], [148, 20], [C0[i], by], m); book(K, q[0], q[1], BC[i]); } });
        /* the lawyer walks along, one book after another */
        const X = wx(t), mv = moving(t), Y = 78 - (mv ? Math.floor(t * 9) % 2 : 0), cur = [3, 2, 1, 0].find((i) => t >= ST[i] - 0.05), give = gto(t, HO, H1), after = gto(t, H1, H1 + 0.4); if (X > -39) { R(X + 2, 142, 34, 2, "rgba(38,34,46,0.2)"); law(K, X, Y, 1, cur !== undefined && t < HO ? 1 : 0); }
        [0, 1, 2, 3].forEach((i) => { if (ox[i] > 0.35 && !(i === 3 && t > HO)) open(K, C0[i], by + (i === 3 ? 0 : 0), BC[i], ox[i], i === 3); if (i < 3 && ox[i] > 0.9) done(K, C0[i] + 11, by + 22, cl((t - ST[i] - 0.45) / 0.2), 7); });
        /* nothing inside but dust and a moth */
        const m0 = ST[3] + 0.45; if (t > m0) { const u = cl((t - m0) / 2.6); if (u < 1) moth(K, lerp(170, 206, u * u) + Math.sin(t * 5) * 3, lerp(48, 10, u * u) + Math.sin(t * 7) * 3, Math.floor(t * 9) % 2); if (t < m0 + 1) [[-16, 2], [-8, -5], [4, 1], [12, -3], [18, 5]].forEach(([a, b], i) => { const d = (t - m0) * 9; R(170 + a + (a > 0 ? d : -d) * 0.5, 58 + b - d, 2 + (i % 2), 2, "#C6D0E4"); }); }
        if (t > HO) { const q = give < 1 ? qb([170, by], [166, 70], [149, 106], give) : [149, 106]; open(K, q[0], q[1], BC[3], lerp(1, 0.75, give), 1); if (t > H1 - 0.05) { pxDisc(K, 165, 128, 3, OUTL); pxDisc(K, 165, 128, 2, SK.l); } }
        if (X > -39) { const s = [X + 31, Y + 45], rest = [X + 37, Y + 54]; let to = rest; if (cur !== undefined && t < HO) { const u = Math.min(gto(t, ST[cur] - 0.05, ST[cur] + 0.15), cur < 3 ? 1 - gto(t, ST[cur] + LEN - 0.1, ST[cur] + LEN + 0.08) : 1); to = [lerp(rest[0], C0[cur] - 11, u), lerp(rest[1], SY + 1, u)]; } else if (t >= HO) to = [lerp(lerp(C0[3] - 11, 133, give), rest[0], after), lerp(lerp(SY + 1, 122, give), rest[1], after)]; armW(K, LW, s, to, 7, SU); }
      }, (g) => {
        const A = mpl(g, "the draft cites four", { size: 22 }).g, B = mpl(g, "open each one", { size: 20, fill: YL }).g, C = mpl(g, "no such case", { size: 20 }).g;
        return (t) => { popPut(A, t, 2.4, 400, 46); popPut(B, t, 3.5, Math.max(86, (wx(t) + 18) * 4), 566); const m = gto(t, HO + 0.2, H1 + 0.1); popPut(C, t, ST[3] + 0.7, lerp(716, 596, m), lerp(340, 396, m)); };
      });
    },
  };

  SC.key = {
    dur: 13.6, still: 13.2,
    build(svg, api) {
      const BX = 90, BW2 = 54, CX = 117, FY = 78, FT = 134, R0 = 0.2, R1 = 1.2, TRY = 1.3, PT = 2.6, PT2 = 3.2, R2 = 3.4, R3 = 4.4, L0 = 4.2, L1 = 5.2, PK = 5.5, PK2 = 6, RD = 6.3, CR = 7.7, NW = 8.3, FO = 9.1, WL = 9.4, WL2 = 9.8, KY = 9.9, UN = 10.4, DR = 10.8, DR2 = 11.3, CLS = 11.7;
      const folded = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.box(x - 10, y - 7, 20, 14, "#FFFFFF"); K.R(x - 9, y, 18, 1, "#C9CFD6"); K.R(x - 7, y - 4, 12, 1, "#AEB4C0"); K.R(x - 7, y + 3, 14, 1, "#AEB4C0"); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 120); K.vgrad(0, 0, SW, 115, "#EAF2FF", "#FBFDFF", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 115, "#DCE7F8");
        box(154, 10, 38, 46, "#C29468"); K.vgrad(156, 12, 34, 42, "#BFE0F7", "#FFF9E2", 5); R(172, 12, 2, 42, "#C29468"); R(156, 32, 34, 2, "#C29468");
        /* the letterbox in the wall */
        const op = gto(t, UN + 0.1, UN + 0.35) * (1 - gto(t, CLS - 0.25, CLS)); R(BX - 2, 130, BW2 + 6, 2, "rgba(38,34,46,0.2)"); rbox(BX - 3, 8, BW2 + 6, 6, MND); box(BX, 13, BW2, 118, MNT); R(BX + 1, 14, 2, 116, MNL); R(BX + BW2 - 4, 14, 3, 116, MND); box(BX - 2, 124, BW2 + 4, 8, MND);
        box(BX + 6, FY - 5, BW2 - 12, 24, "#4B5563"); { const h = Math.round(22 * (1 - op)); const jg = t > TRY && t < TRY + 0.9 && Math.floor(t * 9) % 2 ? 1 : 0; if (h > 2) { box(BX + 7, FY - 4 - jg, BW2 - 14, h, MNL); R(BX + 8, FY - 3 - jg, BW2 - 16, 1, "#FFFFFF"); } else box(BX + 7, FY - 7, BW2 - 14, 4, MNL); }
        /* the page drops in */
        if (t > DR && t < DR2) { const u = gto(t, DR, DR2), y = Math.round(lerp(FY - 2, FY + 16, u)); box(CX - 10, FY - 4, 20, Math.max(2, FY + 18 - y - 4), "#FFFFFF"); }
        if (op > 0.4 && t > DR2 && t < CLS) [[-24, -12], [24, -14], [0, -20]].forEach(([a, b]) => R(CX + a, FY + b, 2, 2, GRN));
        /* the big padlock */
        const un = t > UN && t < CLS ? 1 : 0, ly = FY + 6, jig = t > TRY && t < TRY + 0.9 ? (Math.floor(t * 9) % 2 ? 1 : -1) : 0, lx = CX + jig + (un ? 0 : 0), dy = un ? 11 : 0; { const s = un ? 5 : 0; [[OUTL, 5], ["#C9CFD6", 3]].forEach(([c, w]) => { seg1(K, [lx - 6, ly + 4 + dy - (un ? 3 : 0)], [lx - 6, ly - 5 + dy - s], c, w); seg1(K, [lx - 6, ly - 5 + dy - s], [lx - 3, ly - 8 + dy - s], c, w); seg1(K, [lx - 3, ly - 8 + dy - s], [lx + 3, ly - 8 + dy - s], c, w); seg1(K, [lx + 3, ly - 8 + dy - s], [lx + 6, ly - 5 + dy - s], c, w); seg1(K, [lx + 6, ly - 5 + dy - s], [lx + 6, ly + (un ? -4 : 4) + dy], c, w); }); rbox(lx - 11, ly + dy, 23, 19, "#FFCA54"); R(lx - 10, ly + 1 + dy, 21, 2, "#FFE9A0"); pxDisc(K, lx, ly + 8 + dy, 3, OUTL); R(lx - 1, ly + 9 + dy, 3, 6, OUTL); }
        /* the small tray on the wall */
        rbox(43, 57, 34, 13, "#C9CFD6"); R(44, 58, 32, 1, "#EEF0F4"); if (t > PT2 && t < PK) folded(K, 60, 50);
        if (t > PK2 + 0.2) { const u = gto(t, PK2 + 0.2, PK2 + 0.5); if (u >= 1) { rbox(48, 48, 9, 10, "#FFFFFF"); R(49, 49, 7, 2, "#C29468"); R(57, 50, 2, 1, OUTL); R(58, 51, 1, 3, OUTL); R(57, 54, 2, 1, OUTL); P(51 + (Math.floor(t * 3) % 2), 45, "#C9CFD6"); } }
        /* the agent: tries, looks, leaves the page, steps aside */
        { const a = cl((t - R0) / (R1 - R0)), b = cl((t - R2) / (R3 - R2)), wk = (a > 0 && a < 1) || (b > 0 && b < 1), x = lerp(lerp(-20, 72, a), 172, b), hop = t > PT && t < PT2 ? Math.round(Math.sin(cl((t - PT) / (PT2 - PT)) * Math.PI) * 9) : 0, y = FT - (wk ? Math.floor(t * 9) % 2 : 0) - hop, tr = t > TRY - 0.1 && t < TRY + 1;
          R(x - 13, FT - 1, 27, 2, "rgba(38,34,46,0.2)"); const has = t < PT + 0.3, pg = [x - 1, y - 11]; rob(K, x, y, SK, { d: b > 0 ? (b < 1 ? 2 : -2) : t < TRY + 1 ? 2 : t < PT ? 2 : -1, happy: t > DR2 && t < CLS, flat: t > TRY + 0.8 && t < PT, aL: has ? [x - 9, y - 10] : undefined, aR: tr ? [97, FY + 14 + (Math.floor(t * 9) % 2)] : has ? [x + 9, y - 10] : undefined });
          if (has) { folded(K, pg[0], pg[1]); pxDisc(K, Math.round(x - 10), Math.round(y - 10), 3, OUTL); pxDisc(K, Math.round(x - 10), Math.round(y - 10), 2, SK.l); if (!tr) { pxDisc(K, Math.round(x + 9), Math.round(y - 10), 3, OUTL); pxDisc(K, Math.round(x + 9), Math.round(y - 10), 2, SK.l); } } else if (t < PT2) { const u = gto(t, PT + 0.3, PT2); folded(K, lerp(71, 60, u), lerp(112, 50, u) - Math.sin(u * Math.PI) * 6); } }
        /* the lawyer: a cup, the key on a cord */
        if (t > L0) { const a = cl((t - L0) / (L1 - L0)), b = cl((t - WL) / (WL2 - WL)), wk = a < 1 || (b > 0 && b < 1), X = lerp(lerp(-40, 18, a), 44, b), Y = 72 - (wk ? Math.floor(t * 9) % 2 : 0), rd = t > PK2 && t < FO; R(X + 2, FT + 1, 34, 2, "rgba(38,34,46,0.2)"); law(K, X, Y, 1, rd ? -1 : t > PK - 0.3 && t < PK2 ? 1 : 0);
          const kf = t > KY && t < CLS + 0.4; seg1(K, [X + 12, Y + 38], [X + 18, Y + 50], "#8FA9F8", 1); seg1(K, [X + 24, Y + 38], [X + 18, Y + 50], "#8FA9F8", 1); if (!kf) { pxDisc(K, Math.round(X + 18), Math.round(Y + 52), 3, OUTL); pxDisc(K, Math.round(X + 18), Math.round(Y + 52), 2, "#FFCA54"); R(X + 17, Y + 54, 3, 7, OUTL); R(X + 18, Y + 54, 1, 6, "#FFCA54"); R(X + 19, Y + 57, 2, 1, OUTL); }
          /* the page while it is read */
          const cup = t < PK2 + 0.5, sL = [X + 5, Y + 45], sR = [X + 31, Y + 45]; let hl = [X - 1, Y + 58], hr = [X + 37, Y + 58];
          if (t > PK - 0.3 && t < PK2) { const u = gto(t, PK - 0.3, PK), v = gto(t, PK, PK2); hr = [lerp(lerp(hr[0], 62, u), 64, v), lerp(lerp(hr[1], 56, u), 108, v)]; if (t > PK) folded(K, lerp(60, 72, v), lerp(50, 92, v)); }
          if (rd) { const k = gto(t, PK2, PK2 + 0.25), px = 58, py = 72, w = 30, h = Math.round(lerp(14, 38, k)); box(px, py, w, h, "#FFFFFF"); if (k >= 1) { for (let i = 0; i < 7; i++) R(px + 4, py + 5 + i * 4 + (i > 3 ? 3 : 0), i % 3 === 2 ? 14 : 22, 1, "#AEB4C0"); const c = cl((t - CR) / 0.4); if (c > 0) R(px + 3, py + 16, Math.round(24 * c), 2, "#3F6BE8"); const n = cl((t - NW) / 0.6); if (n > 0) R(px + 4, py + 20, Math.round(20 * n), 1, "#3F6BE8"), R(px + 4, py + 19, Math.round(20 * n), 1, "#3F6BE8"); }
            const li = Math.floor(cl((t - RD) / (CR - RD - 0.1)) * 6.99), ty = t < CR ? py + 7 + li * 4 + (li > 3 ? 3 : 0) : t < NW ? py + 18 : py + 21, tx = t < CR ? px + 12 + ((t - RD) * 9) % 14 : t < NW ? px + 4 + 24 * cl((t - CR) / 0.4) : px + 4 + 20 * cl((t - NW) / 0.6); hr = [Math.min(px + w - 1, tx + 5), ty + 5]; const dark = t > CR - 0.1; hl = [px + 1, py + h - 4]; hr[0] = Math.round(hr[0]); hr[1] = Math.round(hr[1]); armW(K, LW, sR, [hr[0] + 1, hr[1] + 2], 7, SU); if (dark) { seg1(K, [hr[0] - 3, hr[1] - 4], [hr[0] + 3, hr[1] - 12], OUTL, 3); seg1(K, [hr[0] - 3, hr[1] - 4], [hr[0] + 3, hr[1] - 12], "#6C8EF5", 1); } else rbox(hr[0] - 5, hr[1] - 4, 5, 4, tint(LW, 8, 10)); hr = null; }
          if (t >= FO && t < DR) { const f = [X + 44, Y + 46]; if (t < UN) { folded(K, X + 24, Y + 55); hl = [X + 14, Y + 57]; } }
          if (kf) { const u = gto(t, KY, UN - 0.1), v = gto(t, CLS, CLS + 0.4); hr = [lerp(lerp(X + 20, CX - 15, u), X + 37, v), lerp(lerp(Y + 52, un ? 104 : 93, u), Y + 58, v)]; if (t < CLS) { const kx = Math.round(hr[0]), ky = Math.round(hr[1]); R(kx + 2, ky - 2, 14, 4, OUTL); R(kx + 3, ky - 1, 12, 2, "#FFF3CF"); R(kx + 10, ky + 1, 2, 3, OUTL); R(kx + 13, ky + 1, 2, 3, OUTL); } }
          if (t >= UN && t < DR2) { const u = gto(t, UN, DR); if (t < DR) { const p = qb([X + 24, Y + 55], [96, 116], [CX, FY + 2], u); folded(K, p[0], p[1]); hl = [lerp(X + 14, X - 1, u), Y + 58]; } }
          if (t < PK2 + 0.5) { const u = gto(t, PK2 + 0.2, PK2 + 0.5); const c = [lerp(X - 1, 50, u), lerp(Y + 56, 58, u)]; if (t < PK2 + 0.2) { rbox(Math.round(c[0]) - 5, Math.round(c[1]) - 11, 9, 10, "#FFFFFF"); R(Math.round(c[0]) - 4, Math.round(c[1]) - 10, 7, 2, "#C29468"); hl = [c[0], c[1]]; } else { rbox(Math.round(c[0]) - 4, Math.round(c[1]) - 10, 9, 10, "#FFFFFF"); R(Math.round(c[0]) - 3, Math.round(c[1]) - 9, 7, 2, "#C29468"); } }
          armW(K, LW, sL, hl, 7, SU); if (hr) armW(K, LW, sR, hr, 7, SU); }
      }, (g) => {
        const B = mpl(g, "draft", { size: 20 }).g, C = mpl(g, "a lawyer reads it", { size: 22, fill: YL }).g; pl(g, CX * 4, 176, "file or send", { size: 22 });
        return (t) => { popPut(B, t, PT2, 240, 256); popPut(C, t, RD - 0.2, 236, 572); };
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
