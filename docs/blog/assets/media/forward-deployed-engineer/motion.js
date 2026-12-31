/* Bright coded scenes for "Forward deployed engineer: do the job yourself". Vanilla JS, no library.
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
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, nL and nR leave an arm out, step lifts one foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, nL = 0, nR = 0, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!nL && (!aL || hi(aL))) limb(-1, aL); if (!nR && (!aR || hi(aR))) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F6E5" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* a person whose head can move on its own: dx to shake it, dy to nod */
  const person = (K, n, x, y, o = {}) => { const { dx = 0, dy = 0, d = 0, up = 0, step = 0, sm = 0 } = o; x = Math.round(x); y = Math.round(y) - (step ? step - 1 : 0); const cut = y + 38; if (!dx && !dy) { fig(K, n, x, y, d, up); if (sm) smile(K, n, x, y); return [x, y]; } fig(clip(K, x - 4, cut - 1, x + 40, y + 70), n, x, y); const H = clip(K, x - 6, y - 6, x + 44, cut + dy); fig(H, n, x + dx, y + dy, d, up); if (sm) smile(H, n, x + dx, y + dy); return [x, y]; };
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  const rrect = (K, x, y, w, h, r, fill, line = OUTL) => { for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, line); } if (fill) { x += 1; y += 1; w -= 2; h -= 2; r -= 1; for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, fill); } } };
  /* a long arm of the agent with a bend: from its shoulder over an elbow to the hand */
  const arm2 = (K, a, e, b, C) => { [[OUTL, 5], [C.c, 3]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
  /* the same scatter of numbers every time */
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const clp = (x, a, b) => Math.max(a, Math.min(b, x));
  /* a wavy line of writing, never a word */
  const wav = (K, x, y, w, c = "#8A641C") => { for (let i = 0; i < w; i++) K.R(x + i, y + [0, 0, 1, 1][i % 4], 1, 1, c); };
  /* round shapes that share one outline */
  const blob = (K, L, c, g = 1) => { L.forEach(([x, y, rx, ry]) => ell(K, x, y, rx + g, ry + g, OUTL)); L.forEach(([x, y, rx, ry]) => ell(K, x, y, rx, ry, c)); };

  /* a small office agent, 19 wide and 31 high */
  const mini = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, nL = 0, nR = 0, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 5, foot - 10], b = to || [cx + k * 9, foot - 6]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    [cx - 5, cx + 1].forEach((x, i) => rbox(x, foot - 5 - (step === i + 1 ? 1 : 0), 5, 5, C.c)); const hi = (q) => q && q[1] < foot - 18; if (!nL && (!aL || hi(aL))) limb(-1, aL); if (!nR && (!aR || hi(aR))) limb(1, aR);
    rbox(cx - 6, foot - 13, 13, 10, C.c); R(cx, foot - 30, 1, 4, OUTL); rbox(cx - 2, foot - 32, 5, 4, "#FFCA54"); rbox(cx - 9, foot - 26, 19, 15, C.c); R(cx - 8, foot - 25, 17, 1, C.l); R(cx - 7, foot - 24, 15, 11, "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, foot - 19, OUTL); P(x, foot - 20, OUTL); P(x + 1, foot - 20, OUTL); P(x + 2, foot - 19, OUTL); } else R(x, foot - 21 - up, 2, 3, OUTL); });
    if (unsure) { R(cx - 2 + d, foot - 15, 2, 1, OUTL); R(cx + d, foot - 16, 2, 1, OUTL); R(cx - 5 + d, foot - 23, 3, 1, OUTL); R(cx + 3 + d, foot - 23, 3, 1, OUTL); } else { R(cx - 1 + d, foot - 15, 3, 1, OUTL); P(cx - 2 + d, foot - 16, OUTL); P(cx + 2 + d, foot - 16, OUTL); } if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a person's arm with a bent elbow */
  const bend = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* along a list of points, each reached at its own time */
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)), trip = (t, Q) => { if (t <= Q[0][0]) return Q[0].slice(1); for (let i = 1; i < Q.length; i++) if (t < Q[i][0]) return mix(Q[i - 1].slice(1), Q[i].slice(1), mov(t, Q[i - 1][0], Q[i][0])); return Q[Q.length - 1].slice(1); };
  /* mouths of a person at twice the size: a wide open smile, and a small round oh */
  const grin = (K, n, x, y) => { x = Math.round(x); y = Math.round(y); K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.R(x + 12, y + 25, 12, 5, "#7A3B40"); K.R(x + 13, y + 30, 10, 1, "#7A3B40"); K.R(x + 13, y + 25, 10, 2, "#FFFFFF"); };
  const gasp = (K, n, x, y) => { x = Math.round(x); y = Math.round(y); K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); ell(K, x + 18, y + 28, 3, 2, "#4A2E34"); };
  /* a plain parcel: x its middle, f its foot, grey lines for the address, a coloured strip of tape */
  const pack = (K, x, f, w, h, c = "#9CC4F5") => { x = Math.round(x) - (w >> 1); f = Math.round(f); K.box(x, f - h + 1, w, h, "#E8CDA2"); K.R(x + 1, f - h + 2, w - 2, 1, "#F8E9CF"); const q = Math.max(2, Math.round(w * 0.16)); K.R(x + ((w - q) >> 1), f - h + 2, q, Math.round(h * 0.4), c); if (w > 15) { K.R(x + 3, f - 3, Math.round(w * 0.42), 1, "#9AA0AB"); K.R(x + 3, f - 5, Math.round(w * 0.3), 1, "#9AA0AB"); } };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, ["Forward deployed engineer:", "do the job yourself"], (K, t) => {
        const { R, P, box, rbox } = K, u = (((t % 4) + 4) % 4) / 4, w4 = Math.PI * 2 * u, s80 = Math.round(u * 80), DW = "#9CC4F5";
        /* the hall goes by: everything behind the belt repeats every 80 */
        K.vgrad(0, 0, AW, 100, "#FFF3D0", "#FFFDF6", 6); R(0, 100, AW, 1, "#D8C7A4"); R(0, 101, AW, 79, "#EFE2C8"); for (let i = -1; i < 5; i++) { const x = i * 80 - s80 + 20; box(x, 8, 48, 46, "#C29468"); K.vgrad(x + 2, 10, 44, 42, "#BFE3FA", "#FFF6DC", 5); R(x + 23, 9, 2, 44, "#C29468"); R(x + 1, 30, 46, 1, "#C29468"); R(x - 3, 54, 54, 3, "#DDB98D"); R(x + 60, 0, 7, 100, "#FBE6B4"); R(x + 60, 0, 1, 100, "#EBCF92"); poly(K, [[x + 2, 58], [x + 46, 58], [x + 20, 100], [x - 24, 100]], "rgba(255,236,150,0.22)", null); }
        for (let y = 128; y < AH; y += 11) R(0, y, AW, 1, "#E0D0AE"); for (let i = -1; i < 9; i++) { const x = i * 40 - (s80 % 40); seg1(K, [x + 12, 121], [x - 30, 180], "#E0D0AE"); }
        const step = Math.floor(u * 12) % 2, bob = step ? 1 : 0, nib = Math.round(Math.sin(w4 * 5) * 1);
        /* the packer walks beside the belt */
        const WX = 62, WY = 40 - bob, PK = "phyllis"; fig(K, PK, WX, WY, 1, 0); smile(K, PK, WX, WY);
        /* the belt: legs and rollers stand still in the hall, so they go by too */
        for (let i = -1; i < 5; i++) { const x = i * 80 - s80 + 40; box(x, 118, 8, 40, "#8E9BBB"); R(x + 1, 119, 2, 38, "#C3CDE2"); } box(-4, 100, AW + 8, 9, "#6D7AA0"); R(0, 101, AW, 2, "#8E9BBB"); for (let x = 6; x < AW; x += 20) R(x, 103, 8, 1, "#5B6788"); box(-4, 108, AW + 8, 12, "#C9D5E8"); R(0, 109, AW, 1, "#F1F5FC"); for (let i = -1; i < 21; i++) { const x = i * 16 - (s80 % 16) + 8; pxDisc(K, x, 114, 4, OUTL); pxDisc(K, x, 114, 3, "#EEF3FB"); const a = -w4 * 4; P(Math.round(x + Math.cos(a) * 2), Math.round(114 + Math.sin(a) * 2), "#6D7AA0"); }
        /* parcels in front and behind */
        pack(K, 12, 104, 30, 30, "#7FD8AE"); pack(K, 11, 75, 19, 15, DW); pack(K, 44, 104, 25, 19, "#FFCA54"); pack(K, 280, 104, 26, 20, "#7FD8AE"); pack(K, 311, 104, 33, 33, DW); pack(K, 308, 72, 21, 14, "#FFCA54");
        /* the packer's parcel, held up, and the thing on it: a yellow sticker */
        const ph = Math.round(Math.sin(w4 * 2)), qx = 112, qy = 63 - bob + ph; bend(K, PK, [WX + 31, WY + 46], [WX + 40, WY + 53], [qx - 8, qy + 2]); pack(K, qx, qy, 25, 19, "#B69CFF"); box(qx + 3, qy - 11, 7, 7, "#FFE79A"); R(qx + 5, qy - 9, 3, 1, OUTL); R(qx + 5, qy - 7, 3, 1, OUTL); hand(K, PK, [qx - 9, qy + 1]); armW(K, PK, [WX + 5, WY + 46], [WX - 1, WY + 57]);
        /* the desk that rides along: a stool, the person, the table */
        const X = 144, Y = 31, N = "dwight"; ell(K, 168, 105, 51, 2, "rgba(38,34,46,0.25)"); box(X + 1, 92, 34, 5, "#6C8EF5"); [X + 3, X + 29].forEach((x) => box(x, 96, 4, 9, "#4F6FD8")); fig(K, N, X, Y, -1, 0); grin(K, N, X, Y); [X + 10, X + 20].forEach((x, i) => { const k = Math.round(Math.sin(w4 * 2 + i * 2)); box(x, 90, 7, 11, "#4B5672"); rbox(x - 2 + k, 99, 9, 5, "#3F4A60"); });
        box(119, 80, 99, 5, "#EBCFA3"); R(120, 81, 97, 1, "#FFF1D8"); [121, 210].forEach((x) => { box(x, 84, 6, 21, "#C29468"); R(x + 1, 85, 1, 19, "#DDB98D"); }); box(191, 84, 20, 10, "#DDB98D"); R(198, 88, 6, 1, OUTL);
        /* laptop, plant, lamp */
        poly(K, [[172, 80], [190, 80], [193, 66], [175, 66]], "#D9DFEA"); R(181, 72, 4, 3, "#A7B2C8"); box(168, 78, 22, 3, "#B4BED0"); { const x = 210; box(x - 4, 73, 9, 8, "#8FD9B6"); [[-3, 68, 3], [3, 67, 3], [0, 63, 4]].forEach(([a, b, r]) => pxDisc(K, x + a, b, r, OUTL)); [[-3, 68, 2], [3, 67, 2], [0, 63, 3]].forEach(([a, b, r]) => pxDisc(K, x + a, b, r, "#6DBE5B")); }
        { rbox(194, 78, 10, 3, "#6C8EF5"); seg1(K, [199, 77], [203, 65], OUTL, 3); seg1(K, [203, 65], [195, 55], OUTL, 3); poly(K, [[190, 50], [199, 54], [196, 62], [183, 58]], "#6C8EF5"); poly(K, [[183, 59], [196, 63], [193, 65], [184, 62]], "#FFF3B8"); }
        /* the notebook and the writing hand */
        poly(K, [[124, 65], [141, 67], [139, 81], [122, 79]], BLU); poly(K, [[126, 67], [139, 69], [137, 79], [124, 77]], "#FFFFFF"); [0, 1, 2].forEach((i) => seg1(K, [127 - i * 0.4, 70 + i * 3], [[136, 135, 131][i], [71, 74, 76][i]], "#9AA0AB"));
        bend(K, N, [X + 31, Y + 46], [X + 33, Y + 52], [152 + nib, 80]); { const a = [139 + nib, 74], b = [150 + nib, 79]; seg1(K, a, b, OUTL, 3); seg1(K, a, b, "#FFCA54", 1); hand(K, N, [152 + nib, 80]); } armW(K, N, [X + 4, Y + 46], [133, 82]);
        /* the small agent on the next parcel */
        pack(K, 243, 104, 40, 27, "#FFCA54"); { const cx = 243, f = 79; mini(K, cx, f, MI, { d: -2, happy: 0, aL: [cx - 12, f - 4], aR: [cx + 12, f - 4] }); R(cx - 6, f - 4, 13, 3, MI.c); [-4, 3].forEach((a, i) => { const s = Math.round(Math.sin(w4 * 3 + i * Math.PI) * 3); seg1(K, [cx + a, f - 1], [cx + a + s, f + 8], OUTL, 5); seg1(K, [cx + a, f - 1], [cx + a + s, f + 8], MI.c, 3); rbox(cx + a + s - 2, f + 7, 6, 4, MI.l); }); }
      });
    },
  };

  /* a small office person, 18 wide and 32 high, with moving legs */
  const wee = (K, n, x, foot, o = {}) => { const { step = 0, dy = 0 } = o; x = Math.round(x); foot = Math.round(foot); K.R(x + 2, foot, 14, 2, SHD); K.agent(n, x, foot - 31 - (step ? 1 : 0) + dy, 32); if (step) { K.R(x + (step === 1 ? 5 : 9), foot - 1, 4, 2, OUTL); } };

  SC.footprints = {
    dur: 15.8, still: 15.2,
    build(svg, api) {
      const L = { tape: "on paper", trail: "in real life" };
      /* the way that is really walked, in parts between the stops */
      const TY = 126, S0 = [44, TY], PA = spline([S0, [56, TY], [64, 118], [54, 104], [38, 96], [32, 80], [44, 67], [60, 72], [66, 84], [78, 86], [90, 70]]), PB = spline([[90, 70], [104, 66], [118, 78], [132, 80], [145, 68]]), PC = spline([[145, 68], [159, 76], [150, 92], [130, 92], [118, 100], [124, 111], [140, 110], [154, 112], [160, TY]]), ALL = [...PA, ...PB, ...PC], NA = PA.length - 1, NB = NA + PB.length, NE = ALL.length - 1;
      const T0 = 1.2, VA = 4.6, WA = 5.7, VB = 7.2, WB = 8.9, VC = 11.4, END = 12.4, GAP = 38;
      const lin = (t, a, b, p, q) => lerp(p, q, cl((t - a) / (b - a))), at = (t) => (t < T0 ? 0 : t < VA ? lin(t, T0, VA, 0, NA) : t < WA ? NA : t < VB ? lin(t, WA, VB, NA, NB) : t < WB ? NB : t < VC ? lin(t, WB, VC, NB, NE) : NE);
      const DOT = []; { let d = 0, k = 0; for (let i = 1; i <= NE; i++) { d += Math.hypot(ALL[i][0] - ALL[i - 1][0], ALL[i][1] - ALL[i - 1][1]); if (d >= 7) { d = 0; const a = ALL[Math.max(0, i - 2)], b = ALL[Math.min(NE, i + 2)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, s = k++ % 2 ? 1 : -1; DOT.push([i, Math.round(ALL[i][0] - ((b[1] - a[1]) / m) * 2 * s), Math.round(ALL[i][1] + ((b[0] - a[0]) / m) * 2 * s), Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]), Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? Math.sign(b[0] - a[0]) : Math.sign(b[1] - a[1])]); } } }
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K;
        /* the office from slightly above: a low wall with windows, a calm floor */
        K.vgrad(0, 0, SW, 24, "#EAF6FF", "#FFFEF8", 4); [14, 78, 142].forEach((x) => { box(x, 3, 44, 15, "#C29468"); K.vgrad(x + 2, 5, 40, 11, "#BFE3FA", "#FFF6DC", 4); R(x + 21, 4, 2, 13, "#C29468"); }); R(0, 24, SW, 3, "#FFFFFF"); R(0, 27, SW, 1, "#D8C7A4"); R(0, 28, SW, 122, "#F8F1E2");
        /* the tape on the floor */
        R(42, TY - 2, 122, 5, "#FFCA54"); R(42, TY - 2, 122, 1, "#FFE79A"); R(42, TY + 2, 122, 1, "#D9A63A");
        const i = at(t), NM = "angela", VN = "jim", CO = "kevin";
        /* the blue trail */
        const seen = Math.floor(i); for (let q = 0; q <= seen; q++) { const p = ALL[q]; R(Math.round(p[0]) - 2, Math.round(p[1]) - 1, 5, 3, "#CFDBFF"); } DOT.forEach(([q, x, y, h, g]) => { if (q <= i - 3) { if (h) { R(x - 1, y - 1, 4, 2, "#3F63DC"); R(g > 0 ? x - 3 : x + 4, y - 1, 1, 2, "#3F63DC"); } else { R(x - 1, y - 1, 2, 4, "#3F63DC"); R(x - 1, g > 0 ? y - 3 : y + 4, 2, 1, "#3F63DC"); } } });
        const D = [];
        /* desk, out tray, plant, the colleague's desk, the drawer */
        D.push([120, () => { box(4, 106, 34, 5, "#EBCFA3"); R(5, 107, 32, 1, "#FFF1D8"); box(6, 111, 30, 18, "#DDB98D"); box(22, 115, 11, 4, "#C29468"); const n = 3; for (let q = 0; q < n; q++) box(10, 103 - q * 2, 16, 4, "#FFFFFF"); }]);
        const got = t > END; D.push([TY - 1, () => { box(168, 112, 28, 4, "#EBCFA3"); box(170, 116, 24, 15, "#DDB98D"); box(171, 104, 22, 9, "#8FD9B6"); box(173, 102, 18, 6, "#D3F6E5"); if (got) { box(174, 100, 16, 5, "#FFFFFF"); R(176, 102, 9, 1, "#9AA0AB"); } }]);
        D.push([90, () => { box(43, 82, 11, 9, "#A9C0FF"); R(41, 81, 15, 3, OUTL); R(42, 82, 13, 1, "#DCE5FF"); [[43, 74, 5], [53, 73, 5], [48, 67, 6]].forEach(([a, b, r]) => pxDisc(K, a, b, r + 1, OUTL)); [[43, 74, 5], [53, 73, 5], [48, 67, 6]].forEach(([a, b, r]) => pxDisc(K, a, b, r, "#6DBE5B")); R(46, 64, 3, 1, "#A6DE8E"); }]);
        const nod = t > VA + 0.3 && t < VA + 1 ? Math.round(Math.max(0, Math.sin((t - VA - 0.3) * 18)) * 2) : 0; D.push([52, () => { wee(K, CO, 94, 53, { dy: nod }); box(84, 44, 38, 5, "#EBCFA3"); R(85, 45, 36, 1, "#FFF1D8"); box(86, 49, 34, 8, "#DDB98D"); box(110, 37, 7, 7, "#B69CFF"); }]);
        const op = mov(t, VB + 0.7, VB + 1) * (1 - mov(t, WB - 0.35, WB - 0.1)), mg = mov(t, VB + 0.1, VB + 0.4) * (1 - mov(t, WB - 0.3, WB - 0.05)); D.push([54, () => { box(150, 34, 30, 22, "#A9B7D0"); R(151, 35, 28, 1, "#D6E0F0"); box(153, 37, 24, 7, "#C6D2E6"); R(162, 40, 6, 1, OUTL); const o = Math.round(op * 5); box(153, 46 + o, 24, 8, "#C6D2E6"); R(162, 49 + o, 6, 1, OUTL); if (o > 2) R(154, 46, 22, o, "#5B6788"); const mx = 170 + Math.round(mg * 6), my = 27 - Math.round(mg * 5); if (mg > 0.2) { pxDisc(K, 166, 31, 3, OUTL); pxDisc(K, 166, 31, 2, "#FFCA54"); R(166, 31, 1, 1, OUTL); R(169, 30, 8, 3, OUTL); R(169, 31, 7, 1, "#FFCA54"); R(173, 32, 1, 2, OUTL); } box(mx - 4, my, 8, 8, "#7FD8AE"); R(mx + 4, my + 2, 2, 4, OUTL); }]);
        /* the person who does the work, with the sheet, and the visitor one step behind */
        const B1 = END + 0.1, B2 = END + 0.9, bye = mov(t, B1, B2), mvB = (t > T0 && t < VA) || (t > WA && t < VB) || (t > WB && t < VC), mvA = (t > B1 && t < B2) || (t > T0 && t < VA) || (t > WA && t < VB) || (t > WB && t < VC), pos = (j) => ALL[Math.max(0, Math.min(NE, Math.round(j)))], p0 = pos(i), p = [lerp(p0[0], 186, bye), lerp(p0[1], 147, bye)];
        D.push([p[1], () => { wee(K, NM, p[0] - 9, p[1], { step: ft(t, mvA) }); if (!got) { const u = mov(t, VC + 0.4, END), a = [lerp(p[0] + 6, 182, u), lerp(p[1] - 12, 100, u) - Math.sin(u * Math.PI) * 5].map(Math.round), sh = t > 0.7 ? 1 : 0; if (sh) { box(a[0], a[1] - 5, 8, 10, "#FFFFFF"); R(a[0] + 2, a[1] - 3, 4, 1, "#9AA0AB"); R(a[0] + 2, a[1] - 1, 4, 1, "#9AA0AB"); } } }]);
        const j = i - GAP * (1 - cl((t - END - 0.25) / 0.75)), v = j > 0 ? pos(j) : [lerp(18, 24, 0), 142], s0 = i - GAP < 0 ? mov(t, T0 + 0.2, T0 + 0.9) : 1, b2 = mov(t, END + 1.05, END + 1.6), vx = lerp(j > 0 ? v[0] : lerp(24, 44, s0), 160, b2), vy = lerp(j > 0 ? v[1] : lerp(143, TY, s0), 147, b2), stop = [[VA + 0.35, WA - 0.05], [VB + 0.5, WB - 0.1], [VC + 0.1, END - 0.5]].findIndex(([a, b]) => t > a && t < b), lines = [VA + 0.9, VB + 1.2, VC + 0.4].filter((a) => t > a).length;
        D.push([vy, () => { wee(K, VN, vx - 9, vy, { step: ft(t, mvB || (t > END + 0.25 && t < END + 1.6)) }); const nx = Math.round(vx) - 13, ny = Math.round(vy) - 17; box(nx, ny, 10, 11, "#FFE79A"); [0, 1, 2].forEach((q) => { if (lines > q) R(nx + 2, ny + 2 + q * 3, 6, 1, OUTL); }); if (stop >= 0) { const w = Math.round((Math.sin(t * 16) + 1) * 2); seg1(K, [nx + 3 + w, ny + 3 + stop * 3], [nx + 3 + w, ny + 10 + stop * 2], "#6C8EF5", 2); R(nx + 1 + w, ny + 10 + stop * 2, 5, 4, tint(VN, 8, 10)); } }]);
        D.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
      }, (g) => {
        const A = mpl(g, L.tape, { size: 22, fill: PYL }).g, B = mpl(g, L.trail, { size: 22, fill: "#DCE5FF" }).g;
        return (t) => { popPut(A, t, 0.4, 408, 558); popPut(B, t, END + 1.1, 352, 412); };
      });
    },
  };

  /* a letter with grey lines; pale blue for a copy. x, y its middle */
  const lett = (K, x, y, copy = 0, s = 1) => { x = Math.round(x); y = Math.round(y); const w = s > 1 ? 13 : 9, h = s > 1 ? 9 : 7; K.box(x - (w >> 1), y - (h >> 1), w, h, copy ? "#BFD3FF" : "#FFFFFF"); K.R(x - (w >> 1) + 2, y - (h >> 1) + 2, w - 5, 1, copy ? "#6F87C9" : "#9AA0AB"); if (s > 1) K.R(x - (w >> 1) + 2, y - (h >> 1) + 4, w - 7, 1, copy ? "#6F87C9" : "#9AA0AB"); };

  SC.pigeonholes = {
    dur: 15.4, still: 14.6,
    build(svg, api) {
      const L = { old: "the old way", now: "the new way", no: "not the same" };
      /* the big wall: 6 by 3 holes of 15 by 18. the toy: the same, 8 by 9 */
      const BX = 4, BY = 12, TX = 142, TYY = 56, hb = (c, r) => [BX + 2 + c * 15 + 7, BY + 2 + r * 17 + 10], ht = (c, r) => [TX + 2 + c * 8 + 4, TYY + 2 + r * 9 + 5];
      const PR = [[1, 0], [4, 1], [2, 2], [4, 0]], WR = [1, 2], AT = [1.4, 3.2, 5, 6.8], FALL = 0.55, SPL = 0.45, PICK = 0.3, PUT = 0.45, HIT = AT.map((a) => a + FALL + SPL + PICK + PUT), BAD = HIT[3], WALK = BAD + 1.1, LK = BAD + 2, MV = BAD + 2.7, OKT = MV + 0.6, NT = OKT + 0.7;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 118, "#F1FAF6", "#FFFEF9", "#DDF0E7", ["#EFE4CE", "#E0D2B6"]);
        pane(K, 142, 6, 44, 24); R(139, 30, 50, 3, "#DDB98D");
        const good = HIT.findIndex((h, i) => i < 3 && t > h && t < h + 0.55), fix = t > OKT, yel = t > BAD && !fix;
        const lampB = good >= 0 || (fix && t < OKT + 1.2 && Math.floor(t * 5) % 2 === 0) || t > OKT + 1.2 ? MNT : "#E3E8F2", lampT = yel ? (Math.floor(t * 5) % 2 ? "#FFCA54" : "#FFE79A") : fix ? "#FFCA54" : lampB;
        /* the big wall, holes above and doors below */
        ell(K, 50, 131, 48, 2, SHD); box(BX, BY, 94, 118, "#D8AE7C"); R(BX + 1, BY + 1, 92, 1, "#F3D9B4"); for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = BX + 2 + c * 15, y = BY + 2 + r * 17; box(x, y, 16, 18, "#C9A57C"); R(x + 1, y + 1, 14, 3, "#A8845B"); R(x + 1, y + 15, 14, 2, "#E8CBA2"); } box(BX + 3, 68, 44, 58, "#E6C294"); box(BX + 47, 68, 44, 58, "#E6C294"); R(BX + 42, 96, 2, 6, OUTL); R(BX + 50, 96, 2, 6, OUTL);
        rbox(84, 5, 11, 8, lampB); R(86, 6, 3, 2, "#FFFFFF");
        /* the toy wall */
        ell(K, TX + 25, 131, 26, 2, SHD); box(TX, TYY, 52, 74, "#D8AE7C"); R(TX + 1, TYY + 1, 50, 1, "#F3D9B4"); for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = TX + 2 + c * 8, y = TYY + 2 + r * 9; box(x, y, 9, 10, "#C9A57C"); R(x + 1, y + 1, 7, 2, "#A8845B"); R(x + 1, y + 8, 7, 1, "#E8CBA2"); } box(TX + 3, 87, 23, 40, "#E6C294"); box(TX + 26, 87, 23, 40, "#E6C294"); rbox(TX + 41, TYY - 7, 9, 8, lampT); R(TX + 43, TYY - 6, 2, 2, "#FFFFFF");
        [[89, 5, lampB], [TX + 45, TYY - 7, lampT]].forEach(([x, y, c], i) => { if (c === "#E3E8F2") return; const q = c === MNT ? "#7FD8AE" : "#FFCA54"; if (good >= 0 || yel || (fix && t < OKT + 1.2)) { [[-9, 1], [9, 1]].forEach(([a, b]) => R(x + a - 1, y + b, 2, 1, q)); R(x, y - 3, 1, 2, q); } });
        /* letters that are in their holes already */
        PR.forEach((p, i) => { if (t > HIT[i]) { const a = hb(...p); lett(K, a[0], a[1], 0); } }); const cp = [];
        PR.forEach((p, i) => { if (i < 3 && t > HIT[i]) { const b = ht(...p); box(b[0] - 3, b[1] - 2, 7, 5, "#BFD3FF"); } });
        const wr = ht(...WR), rg = ht(...PR[3]); if (t > BAD) { const u = mov(t, MV, OKT), x = lerp(wr[0], rg[0], u), y = lerp(wr[1], rg[1], u) - Math.sin(u * Math.PI) * 4; box(Math.round(x) - 3, Math.round(y) - 2, 7, 5, "#BFD3FF"); }
        if (t > BAD) { const fr = (x, y, w, h, c) => { R(x, y, w, 2, c); R(x, y + h - 2, w, 2, c); R(x, y, 2, h, c); R(x + w - 2, y, 2, h, c); }; /* the yellow frame stays where the copy was, so that "not the same" stays true */ fr(wr[0] - 5, wr[1] - 6, 11, 12, "#FFCA54"); if (fix) { fr(rg[0] - 5, rg[1] - 6, 11, 12, MNT); const a = hb(...PR[3]); fr(a[0] - 8, a[1] - 11, 18, 20, MNT); } }
        /* the slide from above, the splitter, two small slides, the table */
        poly(K, [[111, -2], [127, -2], [130, 84], [108, 84]], "#E4ECFB"); for (let y = 6; y < 80; y += 12) R(113, y, 12, 1, "#C3D0EA"); poly(K, [[108, -2], [112, -2], [109, 84], [104, 84]], "#6C8EF5"); poly(K, [[126, -2], [130, -2], [134, 84], [129, 84]], "#6C8EF5"); rbox(104, 82, 31, 26, "#8FD9B6"); R(106, 84, 27, 1, MNL); box(109, 87, 21, 5, "#4B5672"); box(103, 96, 8, 9, "#4B5672"); box(128, 96, 8, 9, "#4B5672"); pxDisc(K, 119, 99, 3, OUTL); pxDisc(K, 119, 99, 2, "#FFF3B8");
        [102, 134].forEach((x) => { box(x, 112, 4, 26, "#C29468"); }); box(97, 108, 45, 5, "#EBCFA3"); R(98, 109, 43, 1, "#FFF1D8"); 
        /* who does what now */
        const AG = lerp(167, 181, mov(t, WALK, LK)), PX = lerp(38, 108, mov(t, WALK - 0.1, LK)), PY = 72, wk = t > WALK - 0.1 && t < LK, near = t > LK - 0.1, F = "pam";
        const seq = (i) => { const a = AT[i], q = [a + FALL, a + FALL + SPL, a + FALL + SPL + PICK, HIT[i]]; return q; }; let ph = [PX + 37, PY + 56], pe = [PX + 38, PY + 51], ah = [AG - 15, 128], ae = [AG - 13, 123]; const mv = [];
        AT.forEach((a, i) => { const q = seq(i); if (t < a || t > HIT[i] + 0.35) return; const h = hb(...PR[i]), k = ht(...(i === 3 ? WR : PR[i]));
          if (t < q[0]) { const u = cl((t - a) / FALL); mv.push([119, lerp(-6, 90, u * u), 0, 1]); }
          else if (t < q[1]) { const u = cl((t - q[0]) / SPL); const s = mov(u, 0, 0.6); mv.push([lerp(107, 99, s), 103, 0, 0]); mv.push([lerp(132, 140, s), 103, 1, 0]); }
          const up = [PX + 43, 68], au = [AG - 19, 86]; let g = 0; if (t > q[1] - 0.25 && t < q[1]) g = mov(t, q[1] - 0.25, q[1]); else if (t >= q[1]) g = 1;
          const lift = mov(t, q[1], q[2]), back = mov(t, HIT[i] - 0.15, HIT[i] + 0.35), rest = [PX + 37, PY + 56], ar = [AG - 15, 128];
          const tb = [98, 109], ta = [141, 109]; let b = t < q[1] ? [lerp(rest[0], tb[0], g), lerp(rest[1], tb[1], g)] : [lerp(tb[0], up[0], lift), lerp(tb[1], up[1], lift)], c = t < q[1] ? [lerp(ar[0], ta[0], g), lerp(ar[1], ta[1], g)] : [lerp(ta[0], au[0], lift), lerp(ta[1], au[1], lift)];
          if (t > HIT[i] - 0.15) { b = [lerp(up[0], rest[0], back), lerp(up[1], rest[1], back)]; c = [lerp(au[0], ar[0], back), lerp(au[1], ar[1], back)]; } ph = b; ah = c; pe = [PX + 41, PY + 52]; ae = [AG - 15, 121];
          if (t >= q[1] && t < q[2]) { mv.push([b[0] + 1, b[1] - 6, 0, 0]); mv.push([c[0] - 1, c[1] - 6, 1, 0]); } else if (t >= q[2] && t < HIT[i]) { const u = mov(t, q[2], HIT[i]); mv.push([lerp(up[0], h[0], u), lerp(up[1] - 6, h[1], u) - Math.sin(u * Math.PI) * 3, 0, 0]); mv.push([lerp(au[0], k[0], u), lerp(au[1] - 6, k[1], u) - Math.sin(u * Math.PI) * 3, 1, 0]); } });
        /* hands for the look at the copy together, then for the note */
        const pt = mov(t, LK, LK + 0.35) * (1 - mov(t, OKT + 0.05, OKT + 0.35)), note = mov(t, NT - 0.3, NT);
        ell(K, PX + 18, 139, 17, 2, SHD); ell(K, AG, 140, 14, 2, SHD);
        robo(K, AG, 139, SK, { d: t > BAD && t < WALK ? (Math.floor((t - BAD) * 2) % 2 ? 2 : -2) : near && t < NT ? -3 : t < BAD ? -2 : -2, up: near && t < NT ? 3 : t < BAD ? 1 : 0, happy: fix && t > OKT + 0.3, nL: near ? 0 : 1 });
        person(K, F, PX, PY, { d: 1, up: near && t < NT ? 1 : 0, step: ft(t, wk), sm: t > OKT || t < BAD });
        if (!near) { [[OUTL, 5], [SK.c, 3]].forEach(([c, w]) => { seg1(K, [AG - 8, 121], ae, c, w); seg1(K, ae, ah, c, w); }); pxDisc(K, Math.round(ah[0]), Math.round(ah[1]), 3, OUTL); pxDisc(K, Math.round(ah[0]), Math.round(ah[1]), 2, SK.l); }
        const SL = [PX + 5, PY + 46], SR = [PX + 31, PY + 46];
        if (pt > 0) { const u = mov(t, MV, OKT), h = [lerp(PX + 36, lerp(wr[0] - 3, rg[0] - 5, u), pt), lerp(PY + 56, lerp(wr[1] + 9, rg[1] + 13, u), pt)]; bend(K, F, SR, [PX + 42, PY + 44], h); armW(K, F, SL, [PX - 1, PY + 57]); }
        else if (note > 0) { const nx = Math.round(PX + 6), ny = Math.round(lerp(PY + 60, PY + 49, note)); bend(K, F, SL, [PX, PY + 56], [nx + 3, ny + 13]); box(nx, ny, 18, 14, "#FFE79A"); const w = [cl((t - NT) / 0.35), cl((t - NT - 0.4) / 0.35)]; w.forEach((k, i) => { if (k > 0) R(nx + 3, ny + 4 + i * 4, Math.round([12, 9][i] * k), 1, OUTL); }); const wr2 = t < NT + 0.8, hx = nx + 18 + (wr2 ? Math.round(Math.sin(t * 18)) : 3), hy = ny + 9; bend(K, F, SR, [PX + 37, PY + 55], [hx + 5, hy + 3]); seg1(K, [hx - 1, hy - 3], [hx + 5, hy + 2], OUTL, 2); }
        else { armW(K, F, SL, [PX - 1, PY + 57]); bend(K, F, SR, pe, ph); }
        mv.forEach(([x, y, c, two]) => { if (two) { const Z = clip(K, 109, 0, 130, 88); lett(Z, x, y, 0, 2); } else lett(K, x, y, c); });
        if (t > AT[0]) AT.forEach((a) => { const u = (t - a - FALL) / 0.35; if (u > 0 && u < 1) { pxDisc(K, 119, 99, 2, "#FFCA54"); } });
      }, (g) => {
        const A = mpl(g, L.old, { size: 20, fill: PYL }).g, B = mpl(g, L.now, { size: 20, fill: "#DCE5FF" }).g, C = mpl(g, L.no, { size: 20, fill: "#FFFFFF" }).g;
        return (t) => { popPut(A, t, 0.4, 200, 578); popPut(B, t, 0.8, 668, 578); popPut(C, t, BAD + 0.3, 652, 168); };
      });
    },
  };

  SC.cable = {
    dur: 15, still: 14.4,
    build(svg, api) {
      const L = { note: "one page note", stop: "how to stop it" };
      const GO = 1.5, TG = 2.7, BK = 3, HO = 3.9, GV = 4.5, RD = 5.1, PU = 6.5, UN = 7.1, PL = 8.1, PN = 8.7, P1 = 9.8, P2 = 11.4, OUTT = 12, GONE = 13.4, B = "dwight", O = "phyllis";
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 122, "#FFF6DC", "#FFFEF8", "#F6E9C6"); pane(K, 74, 10, 40, 32); R(71, 42, 46, 3, "#DDB98D"); poly(K, [[74, 47], [114, 47], [96, 122], [48, 122]], "rgba(255,232,150,0.22)", null);
        /* the open door on the right, with the sun outside */
        box(140, 36, 58, 88, "#C29468"); K.vgrad(143, 39, 52, 56, "#BFE6FB", "#F6FCFF", 5); pxDisc(K, 184, 50, 6, "#FFE79A"); pxDisc(K, 184, 50, 4, "#FFD35C"); R(143, 94, 52, 29, "#CDEFB9"); R(143, 94, 52, 1, "#A9D89B"); poly(K, [[162, 95], [176, 95], [194, 123], [146, 123]], "#EFE6D2", null); box(196, 34, 6, 90, "#A9C0FF");
        /* the wall socket */
        const SX = 122, SY = 104; box(SX - 6, SY - 6, 13, 13, "#FFFFFF"); if (t < PL) { P(SX - 2, SY, OUTL); P(SX + 2, SY, OUTL); R(SX - 2, SY - 1, 1, 3, OUTL); R(SX + 2, SY - 1, 1, 3, OUTL); }
        /* the table, with legs, and the friendly machine that folds paper boats */
        const off = t > P1 && t < P2, run = t < P1 ? t : t < P2 ? P1 : t - (P2 - P1), hum = off ? 0 : Math.floor(run * 8) % 2;
        ell(K, 34, 142, 36, 2, SHD); [4, 58].forEach((x) => { box(x, 110, 6, 32, "#C29468"); R(x + 1, 111, 1, 30, "#DDB98D"); }); box(7, 126, 54, 3, "#C29468"); box(0, 106, 68, 6, "#EBCFA3"); R(1, 107, 66, 1, "#FFF1D8");
        { const y = 64 - hum; rbox(6, y, 48, 42 + hum, "#A9C0FF"); R(8, y + 1, 44, 1, "#DCE5FF"); R(51, y + 3, 2, 36, "#8AA4EE"); box(11, y - 7, 24, 8, "#D9DFEA"); [0, 1].forEach((i) => box(14, y - 10 - i * 2, 18, 5, "#FFFFFF"));
          box(10, y + 6, 26, 15, "#FFFFFF"); const bl = !off && Math.floor(run * 1.3) % 4 === 3 && (run * 1.3) % 1 < 0.2; [17, 27].forEach((x) => { if (off) { R(x - 1, y + 13, 4, 1, OUTL); } else if (bl) R(x - 1, y + 12, 4, 1, OUTL); else R(x, y + 10, 2, 4, OUTL); }); if (off) R(21, y + 17, 4, 1, OUTL); else { R(20, y + 17, 6, 1, OUTL); P(19, y + 16, OUTL); P(26, y + 16, OUTL); }
          const a = run * 4; [14, 28].forEach((x, i) => { pxDisc(K, x, y + 30, 5, OUTL); pxDisc(K, x, y + 30, 4, "#FFCA54"); const q = a * (i ? -1 : 1); seg1(K, [x - Math.cos(q) * 3, y + 30 - Math.sin(q) * 3], [x + Math.cos(q) * 3, y + 30 + Math.sin(q) * 3], "#A97B1E"); });
          /* the big mint button on its side */ const pr = [P1, P2].some((q) => t > q - 0.06 && t < q + 0.22) ? 2 : 0; box(52, y + 12, 5, 23, "#D9DFEA"); rbox(56, y + 13, 10 - pr, 21, MNT); R(58, y + 15, 2, 15, MNL); pxDisc(K, 44, y + 10, 4, OUTL); pxDisc(K, 44, y + 10, 3, off ? "#E3E8F2" : "#FFF3B8"); if (t > PN + 0.45) { box(38, y + 18, 13, 16, "#FFFFFF"); [0, 1, 2, 3].forEach((i) => R(40, y + 21 + i * 3, 9 - (i % 2) * 3, 1, "#9AA0AB")); R(43, y + 17, 3, 2, "#6C8EF5"); } }
        /* paper boats: a new one every 0.8 seconds, they stand in a row on the table */
        const boat = (Z, x, y, c, u) => { x = Math.round(x); y = Math.round(y); if (u < 0.3) { Z.box(x - 6, y - 10, 13, 11, c); return; } if (u < 0.55) { poly(Z, [[x - 8, y], [x, y - 10], [x + 8, y]], c); return; } poly(Z, [[x - 4, y - 5], [x, y - 11], [x + 4, y - 5]], "#FFFFFF"); poly(Z, [[x - 9, y - 6], [x - 3, y - 4], [x + 3, y - 4], [x + 9, y - 6], [x + 5, y], [x - 5, y]], c); };
        { const w0 = run / 1.4 + 3, n = Math.floor(w0), C = ["#FFE79A", "#BFEFD8", "#D8CCFF", "#C3DEFF"], Z = clip(K, 0, 112, 57, 127); for (let i = n - 3; i <= n; i++) { const u = w0 - i, x = u < 0.7 ? 47 : 47 - 19 * (Math.floor(u - 0.7) + mov((u - 0.7) % 1, 0, 0.3)); boat(Z, x, 125, C[((i % 4) + 4) % 4], u); } }
        const free = t > UN, bx = t < BK ? trip(t, [[GO, 128], [TG, 148]])[0] : t < BK + 0.7 ? 148 - Math.sin(cl((t - BK) / 0.35) * Math.PI / 2) * 24 - Math.sin(cl((t - BK - 0.35) / 0.35) * Math.PI) * 3 : t < OUTT ? lerp(124, 134, mov(t, UN, UN + 0.5)) : lerp(134, 156, mov(t, OUTT, GONE)), hopy = t > BK && t < BK + 0.35 ? -Math.sin(((t - BK) / 0.35) * Math.PI) * 5 : 0, by = 76 + hopy - (t > OUTT ? mov(t, OUTT + 0.15, OUTT + 0.75) * 14 : 0), wk = (t > GO && t < TG) || (t > OUTT && t < GONE), far = t > OUTT + 0.75, Z = far ? clip(K, 143, 39, 195, 123) : K, bX = Math.round(bx), bY = Math.round(by), PKX = bX - 4, PKY = bY + 54;
        /* the cable: coiled, from the machine to the backpack, later to the wall */
        const M0 = [60, 104], pull = mov(t, PU, UN), plug = mov(t, UN, PL), end = t < PU ? [PKX - 6, PKY] : t < UN ? [lerp(PKX - 6, PKX - 9, pull), PKY] : [lerp(PKX - 9, SX, plug), lerp(PKY, SY, plug)], taut = t > TG - 0.25 && t < BK + 0.12 ? mov(t, TG - 0.25, TG) : 0, sag = lerp(t < PU ? 9 : 16, 0, taut), N = 60; box(54, 99, 7, 8, "#5B78D0");
        { let q = M0; for (let i = 1; i <= N; i++) { const u = i / N, coil = Math.sin(u * Math.PI * 22) * 2.2 * (1 - taut * 0.75) * Math.min(1, Math.min(u, 1 - u) * 8), p = [lerp(M0[0], end[0], u), lerp(M0[1], end[1], u) + Math.sin(u * Math.PI) * sag + lerp(0, 4, Math.sin(u * Math.PI)) + coil]; seg1(K, q, p, OUTL, 3); q = p; } q = M0; for (let i = 1; i <= N; i++) { const u = i / N, coil = Math.sin(u * Math.PI * 22) * 2.2 * (1 - taut * 0.75) * Math.min(1, Math.min(u, 1 - u) * 8), p = [lerp(M0[0], end[0], u), lerp(M0[1], end[1], u) + Math.sin(u * Math.PI) * sag + lerp(0, 4, Math.sin(u * Math.PI)) + coil]; seg1(K, q, p, "#6C8EF5", 1); q = p; } }
        /* the owner */
        const OX = 78, OY = 74, back = mov(t, PN + 0.2, P1 - 0.3), ox = OX, laugh = t > TG + 0.3 && t < GV, haha = laugh ? Math.floor(t * 7) % 2 : 0, reads = t > RD && t < PU - 0.2;
        ell(K, ox + 18, 140, 17, 2, SHD); person(K, O, ox, OY, { d: t < RD ? 1 : reads ? 0 : t < PN ? 1 : t < P2 + 0.4 ? -1 : 1, up: reads ? -1 : 0, dy: haha, sm: 1 }); if (laugh) grin(K, O, ox, OY + haha); if (reads) [11, 21].forEach((a) => { const x = ox + a - 1, y = OY + 17; R(x + 1, y + 2, 4, 1, OUTL); });
        /* the builder with a backpack and a folding desk under one arm */
        if (!far || true) { const kk = far ? Z : K; ell(kk, bX + 18, Math.round(by - hopy) + 65, 17, 2, SHD); /* backpack */ kk.rbox(bX - 9, bY + 39, 17, 23, "#8FD9B6"); kk.R(bX - 7, bY + 41, 12, 1, MNL); kk.box(bX - 8, bY + 49, 9, 9, "#6CC79A");
          const o = { d: t < 1.2 ? -1 : t < TG ? 1 : t < OUTT ? -1 : 1, step: ft(t, wk), sm: t < TG || t > GV }; person(kk, B, bX, bY, o); seg1(kk, [bX + 9, bY + 46], [bX + 9, bY + 60], OUTL, 4); seg1(kk, [bX + 9, bY + 46], [bX + 9, bY + 60], "#8FD9B6", 2); if (t > TG && t < BK + 0.8) gasp(kk, B, bX, bY); if (t > GONE - 0.3) grin(kk, B, bX, bY);
          /* the folding desk under the right arm */ const dx = bX + 14, dy = bY + 50; kk.box(dx, dy, 32, 9, "#EBCFA3"); kk.R(dx + 1, dy + 1, 30, 1, "#FFF1D8"); kk.R(dx + 3, dy + 5, 26, 1, "#A97B4F"); kk.box(dx + 26, dy + 2, 4, 5, "#C29468"); bend(kk, B, [bX + 31, bY + 46], [bX + 36, bY + 53], [bX + 27, bY + 59]); }
        /* the builder's other hand: a wave, then the note, then a wave again */
        const SL = [bX + 5, bY + 46], wave = (t > 0.2 && t < 1.2) || t > GONE, giv = mov(t, HO, GV - 0.1) * (1 - mov(t, GV + 0.2, RD));
        if (wave) { const w = Math.round(Math.sin(t * 12) * 3); bend(far ? Z : K, B, SL, [bX - 5, bY + 44], [bX - 6 + w, bY + 24]); } else if (giv > 0) bend(K, B, SL, [bX - 1, bY + 54], [lerp(bX - 1, 120, giv), lerp(bY + 56, 128, giv)]); else armW(far ? Z : K, B, SL, [bX - 1, bY + 57]);
        /* the note */
        const sheet = (x, y, w, h) => { x = Math.round(x); y = Math.round(y); box(x, y, w, h, "#FFFFFF"); for (let i = 0; i < 4 && 3 + i * 3 < h - 2; i++) R(x + 2, y + 3 + i * 3, w - 4 - (i % 2) * 3, 1, "#9AA0AB"); };
        rbox(Math.round(end[0]) - 3, Math.round(end[1]) - 3, 7, 7, "#FFCA54"); if (t > PL && t < PL + 0.5) [[-10, -8], [10, -8], [0, -12]].forEach(([a, b]) => R(SX + a - 1, SY + b, 2, 2, "#7FD8AE"));
        if (t > TG - 0.05 && t < BK + 0.3) [[-14, 40], [-16, 48]].forEach(([a, b]) => R(bX + a, bY + b, 4, 1, "#FFCA54"));
        /* the owner's hands */
        const OL = [ox + 5, OY + 46], OR = [ox + 31, OY + 46], ask = mov(t, TG + 0.7, HO) * (1 - mov(t, GV + 0.1, RD - 0.1)), rd = mov(t, GV + 0.1, RD) * (1 - mov(t, PU - 0.6, PU - 0.2)), grab = mov(t, PU - 0.35, PU) * (1 - mov(t, PL, PL + 0.3)), press = mov(t, PN + 0.75, P1 - 0.15), stick = mov(t, PN, PN + 0.4) * (1 - mov(t, PN + 0.5, PN + 0.75)), hit = [P1, P2].some((q) => t > q - 0.06 && t < q + 0.22) ? 2 : 0;
                if (rd > 0) { const nx = ox + 10, ny = lerp(OY + 50, OY + 46, rd); bend(K, O, OL, [ox + 1, OY + 55], [nx + 1, ny + 9]); bend(K, O, OR, [ox + 35, OY + 55], [nx + 17, ny + 9]); sheet(nx, ny, 17, 16); [nx - 1, nx + 18].forEach((x) => hand(K, O, [x, ny + 10])); }
        else {
          if (press > 0) { const h = [lerp(ox - 1, 70 - hit, press), lerp(OY + 57, 87, press)]; bend(K, O, OL, [ox - 4, OY + 50], h); } else if (stick > 0) { const h = [lerp(ox - 1, 57, stick), lerp(OY + 57, 92, stick)]; bend(K, O, OL, [ox - 6, OY + 44], h); if (t < PN + 0.45) { sheet(h[0] - 17, h[1] - 9, 13, 16); hand(K, O, h); } } else { armW(K, O, OL, [ox - 1, OY + 57]); if (t > RD && t < PN + 0.2) { sheet(ox - 12, OY + 53, 13, 16); hand(K, O, [ox, OY + 58]); } }
          const h = grab > 0 ? [lerp(ox + 37, end[0] - 3, grab), lerp(OY + 57, end[1] + 2, grab)] : ask > 0 ? [lerp(ox + 37, 112, ask), lerp(OY + 57, 127, ask)] : [ox + 37, OY + 57]; bend(K, O, OR, [ox + 35, OY + 54], h);
        }
        if (t > HO - 0.1 && t < GV + 0.3 && rd <= 0.05) { sheet(110, 114, 13, 16); hand(K, B, [122, 128]); hand(K, O, [111, 129]); }
      }, (g) => {
        const A = mpl(g, L.note, { size: 20, fill: "#FFFFFF" }).g, C = mpl(g, L.stop, { size: 20, fill: MNL }).g;
        return (t) => { if (t < PN) popPut(A, t, GV - 0.2, 470, 262); else popPut(A, t, PN + 0.45, 128, 160); popPut(C, t, P1 + 0.15, 356, 246); };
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
