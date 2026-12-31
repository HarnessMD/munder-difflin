/* Bright coded scenes for "Claude frontend design skill: stop the lookalike pages". Vanilla JS, no library.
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
  /* the agent of this page, one small lilac robot: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold */
  const museB = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0, unsure = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x) => rbox(x, foot - 7, 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34, 3, 4, OUTL); P(x, foot - 34, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  const LI = { c: "#B69CFF", l: "#E6DEFF" }, BLU = "#6C8EF5";
  /* a teapot, rx half as wide as its belly */
  const pot = (K, cx, cy, rx, c, l, knob = "#FFCA54", w = 3) => { cx = Math.round(cx); cy = Math.round(cy); const ry = Math.round(rx * 0.8), o = w + 2; [[OUTL, o], [c, w]].forEach(([q, n]) => { seg1(K, [cx - rx + 2, cy + 2], [cx - Math.round(rx * 1.55), cy - Math.round(ry * 0.55)], q, n); seg1(K, [cx + rx - 3, cy - Math.round(ry * 0.5)], [cx + Math.round(rx * 1.5), cy - Math.round(ry * 0.45)], q, n); seg1(K, [cx + Math.round(rx * 1.5), cy - Math.round(ry * 0.45)], [cx + Math.round(rx * 1.5), cy + Math.round(ry * 0.3)], q, n); seg1(K, [cx + Math.round(rx * 1.5), cy + Math.round(ry * 0.3)], [cx + rx - 3, cy + Math.round(ry * 0.5)], q, n); }); ell(K, cx, cy, rx + 1, ry + 1, OUTL); ell(K, cx, cy, rx, ry, c); if (rx > 6) ell(K, cx - Math.round(rx * 0.35), cy - Math.round(ry * 0.35), Math.round(rx * 0.3), Math.round(ry * 0.25), l); const kr = Math.max(1, Math.round(rx * 0.2)); K.R(cx - Math.round(rx * 0.5), cy - ry - 1, Math.round(rx * 0.5) * 2 + 1, 2, OUTL); pxDisc(K, cx, cy - ry - 1 - kr, kr + 1, OUTL); pxDisc(K, cx, cy - ry - 1 - kr, kr, knob); };
  const POTS = ["....#.....", "..#####...", "#.#######.", "#########.", ".#######.#", "..######.#", "..#######."];
  const LEAF = ["..##", ".###", "###.", "##.."];

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, ["Claude frontend design skill:", "stop the lookalike pages"], (K, t) => {
        const { R, P, box, rbox } = K, FL = 106, FT = 122;
        K.vgrad(0, 0, AW, FL, "#F2F6FF", "#FFFFFF", 6); for (let y = 10, i = 0; y < FL - 6; y += 9, i++) { R(0, y, AW, 1, i % 2 ? "#D3DEF4" : "#A9BEE8"); [3, 311].forEach((x) => R(x, y - 1, i % 2 ? 4 : 7, 3, "#8FA9F8")); } R(0, FL - 5, AW, 5, "#FFFFFF"); R(0, FL, AW, 1, "#D8C7A4"); R(0, FL + 1, AW, AH - FL, "#EBD9BC"); for (let y = FL + 9; y < AH; y += 9) { R(0, y, AW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < AW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        const legs = (x, w, l, tip) => [0.28, 0.72].forEach((q) => { const a = Math.round(x + w * q); R(a - 1, FT - l, 3, l, OUTL); if (tip) { R(a - 2, FT - 4, 5, 2, OUTL); R(a - 1, FT - 2, 3, 2, OUTL); } else R(a - 3, FT - 3, 7, 3, OUTL); });
        /* six pages with one and the same face */
        const same = (x) => { const w = 30, h = 64, y = FT - 10 - h; R(x + 1, FT, w, 2, "rgba(38,34,46,0.18)"); legs(x, w, 11, 0); rbox(x, y, w, h, "#FAF8FF"); R(x + 1, y + 1, w - 2, 3, "#E6DEFF"); R(x + 4, y + 8, 22, 5, "#5E5A78"); R(x + 8, y + 15, 14, 2, "#C3C0D2"); [[4, "#B69CFF"], [16, "#FFFFFF"]].forEach(([a, c]) => { rbox(x + a, y + 21, 10, 7, c, "#6F55C9"); R(x + a + 4 + (x < 118 ? 2 : -2), y + 23, 2, 3, OUTL); }); [3, 11, 19].forEach((a) => { rbox(x + a, y + 35, 8, 17, "#FFFFFF", "#A9A4C4"); R(x + a + 2, y + 38, 4, 4, "#D6C8FF"); R(x + a + 2, y + 44, 4, 1, "#C3C0D2"); R(x + a + 2, y + 47, 3, 1, "#C3C0D2"); }); R(x + 9, y + 57, 12, 1, "#C3C0D2"); };
        [6, 41, 76, 214, 249, 284].forEach(same);
        /* the one that is not like the others, on its toes */
        { const up = Math.round((Math.sin(t * 3) + 1) * 0.8), x = 113, w = 49, h = 88, y = FT - 13 - h - up; R(x + 8, FT, 33, 2, "rgba(38,34,46,0.18)"); legs(x, w, 15 + up, 1); [[x + 1, -1], [x + w - 2, 1]].forEach(([a, k]) => { [[OUTL, 5], [MNT, 3]].forEach(([c, n]) => { seg1(K, [a, y + 58], [a + k * 7, y + 67], c, n); seg1(K, [a + k * 7, y + 67], [a, y + 75], c, n); }); }); rbox(x, y, w, h, MNT); R(x + 1, y + 1, w - 2, 1, MNL); R(x + 1, y + 58, w - 2, h - 59, BLU); for (let a = 0; a < w - 2; a++) R(x + 1 + a, y + 57 + Math.round(Math.sin(a / 5) * 1.5), 1, 4, BLU); pot(K, x + 24, y + 37, 13, "#FFFFFF", "#EAF6FF", "#FFCA54", 3); [[-4, 0], [3, 3]].forEach(([a, b]) => { for (let i = 0; i < 9; i++) R(x + 24 + a + Math.round(Math.sin(i / 1.6 + t * 3 + b) * 1.4), y + 7 + i, 2, 1, "#FFFFFF"); }); R(x + 6, y + 68, 26, 5, "#FFFFFF"); R(x + 6, y + 76, 17, 3, "#C9D7FF"); }
        /* the one with the clipboard */
        const px = 171, py = 60; R(px + 2, FT + 2, 34, 2, "rgba(38,34,46,0.16)"); fig(K, "pam", px, py, -1); armW(K, "pam", [px + 5, py + 45], [px - 3, py + 33 + Math.round(Math.sin(t * 4))]); box(px + 21, py + 40, 17, 20, "#C29468"); R(px + 23, py + 43, 13, 15, "#FFFFFF"); R(px + 26, py + 39, 7, 3, "#8E949E"); [46, 49, 52].forEach((a, i) => R(px + 25, py + a, i === 2 ? 6 : 9, 1, "#8E949E")); armW(K, "pam", [px + 31, py + 45], [px + 35, py + 54]);
      });
    },
  };

  SC.wardrobe = {
    dur: 14, still: 13.4,
    build(svg, api) {
      const CX = [16, 35, 54, 73, 92], IN = 0.4, AR = 1.5, RE = 1.7, BL = 2.4, DOWN = 3, ASK = 3.6, TPA = 4.8, TPB = 5.5, MV = 5.9, SW0 = 6.8, SW1 = 8.4, FLY = 8.5, ON = 9.2, OUT = 10.1;
      /* five looks, each cut like a coat */
      const coat = (K, cx, y, i, sw = 0) => {
        const { R, P } = K, x = Math.round(cx + sw), c = ["#FFF6DC", "#34303F", "#FFFFFF", "#EFEAFF", "#FFFFFF"][i]; R(x, y - 6, 1, 4, OUTL); R(x + 1, y - 7, 2, 1, OUTL); seg1(K, [x, y - 2], [x - 6, y + 1], "#8E949E"); seg1(K, [x, y - 2], [x + 6, y + 1], "#8E949E");
        poly(K, [[x - 4, y], [x + 4, y], [x + 8, y + 4], [x + 9, y + 24], [x + 6, y + 24], [x + 6, y + 37], [x - 6, y + 37], [x - 6, y + 24], [x - 9, y + 24], [x - 8, y + 4]], c); [-6, 6].forEach((a) => R(x + a, y + 8, 1, 17, i === 1 ? "#5E5A70" : "#C3C0D2"));
        if (i === 0) { R(x - 4, y + 7, 9, 2, "#5E4430"); R(x - 4, y + 6, 1, 4, "#5E4430"); R(x + 4, y + 6, 1, 4, "#5E4430"); [13, 16, 19, 22].forEach((a) => R(x - 4, y + a, 9, 1, "#D8C7A4")); R(x - 2, y + 28, 5, 1, "#5E4430"); }
        if (i === 1) { R(x - 4, y + 7, 9, 2, "#FFFFFF"); R(x - 4, y + 11, 6, 1, "#8E8AA0"); R(x - 4, y + 14, 7, 1, "#8E8AA0"); R(x - 4, y + 20, 8, 5, MNT); }
        if (i === 2) { R(x - 4, y + 5, 9, 3, OUTL); R(x - 4, y + 10, 9, 1, OUTL); [-4, 1].forEach((a) => { for (let b = 13; b < 34; b += 2) R(x + a, y + b, 4, 1, "#A9ADB8"); }); }
        if (i === 3) [6, 16, 26].forEach((a) => { K.rbox(x - 5, y + a, 11, 8, "#FFFFFF", "#A9A4C4"); R(x - 3, y + a + 2, 3, 3, "#B69CFF"); R(x + 1, y + a + 3, 3, 1, "#C3C0D2"); });
        if (i === 4) [6, 12, 18, 24, 30].forEach((a, k) => { for (let b = 0; b < (k % 2 ? 3 : 4); b++) R(x - 5 + b * 3, y + a, 2, 2, BLU); R(x - 5, y + a + 3, 10, 1, "#D9DCE4"); });
      };
      const PX = (t) => lerp(216, 90, cl((t - IN - 0.4) / 1.6));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 110); K.vgrad(0, 0, SW, 105, "#FDF4FF", "#FFFDFF", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 105, "#F3E8F8"); R(0, 111, SW, 39, "#EBD9BC"); for (let y = 119; y < SH; y += 9) { R(0, y, SW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < SW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        /* the wardrobe */
        R(2, 127, 108, 2, "rgba(38,34,46,0.18)"); box(2, 17, 104, 110, "#C29468"); R(3, 18, 102, 1, "#E0BD92"); box(5, 21, 98, 83, "#FFF8E8"); R(6, 26, 96, 2, "#8E949E"); [6, 55].forEach((x) => { box(x, 107, 47, 16, "#DDB98D"); R(x + 1, 108, 45, 1, "#F2DDBD"); R(x + 19, 114, 9, 2, "#83603F"); });
        const cl1 = io(cl((t - ON - 0.8) / 0.8)); poly(K, [[105, 18], [lerp(116, 111, cl1), 13], [lerp(116, 111, cl1), 131], [105, 126]], "#DDB98D"); pxDisc(K, Math.round(lerp(113, 109, cl1)), 74, 1, OUTL);
        const sw = t > RE + 0.5 && t < 4 ? Math.sin((t - RE - 0.5) * 9) * 3 * Math.max(0, 1 - (t - RE - 0.5) / 1.5) : 0; CX.forEach((c, i) => { const s = i === 4 ? sw : 0; coat(K, c, 33, i, s); const y = i % 2 ? 86 : 73; R(Math.round(c + s * 0.7), 70, 1, y - 70, "#8E949E"); });
        /* the bell on top */
        const rg = t > BL && t < BL + 1 ? Math.round(Math.sin(t * 24)) : 0; box(85, 14, 17, 4, "#83603F"); { const b = 93 + rg; [[5, 7], [4, 11], [3, 13], [2, 13], [1, 15], [0, 15]].forEach(([u, w]) => { R(b - (w >> 1) - 1, 13 - u, w + 2, 1, OUTL); R(b - (w >> 1), 13 - u, w, 1, "#FFCA54"); }); R(b - 3, 7, 7, 1, OUTL); R(b - 4, 10, 2, 2, "#FFF3CF"); R(b - 1, 4, 3, 3, OUTL); } if (rg || (t > BL && t < BL + 1)) [[81, 8], [104, 8], [84, 3], [101, 3]].forEach(([x, y]) => R(x, y, 2, 2, "#6C8EF5"));
        /* the person on the stool */
        R(162, 129, 34, 2, "rgba(38,34,46,0.18)"); [165, 190].forEach((x) => box(x, 94, 4, 36, "#83603F")); box(168, 108, 23, 3, "#83603F"); rbox(159, 90, 40, 6, "#FFE08C"); const gv = io(cl((t - TPA + 0.4) / 0.4)) * (1 - io(cl((t - TPB) / 0.4))), nod = t > ON + 0.4 && t < ON + 1.2 ? Math.floor(t * 5) % 2 : 0; fig(K, "jim", 161, 36 + nod, -1);
        /* the small step by the wardrobe */
        box(115, 118, 24, 10, "#DDB98D"); R(116, 119, 22, 1, "#F2DDBD");
        /* the sign on a stick, later on its own foot */
        const sg = pop(t, ASK); if (sg > 0) { R(139, 50, 2, 72, OUTL); R(135, 122, 10, 2, OUTL); }
        /* the cloth flies over, behind the agent */
        const fk = cl((t - FLY) / (ON - FLY)); if (fk > 0 && fk < 1) { const p = qb([160, 126], [128, 34], [90, 126], fk); poly(K, [[p[0] - 11, p[1] - 5], [p[0] + 10, p[1] - 7], [p[0] + 11, p[1] + 6], [p[0] - 10, p[1] + 7]], "#6FBF73"); K.rows(Math.round(p[0]) - 5, Math.round(p[1]) - 3, POTS, "#FFFFFF"); }
        /* the agent */
        const a1 = io(cl((t - IN) / 1.1)), dn = io(cl((t - DOWN) / 0.4)), mv = io(cl((t - MV) / 0.7)), step = (t > IN && t < AR) || (t > MV && t < MV + 0.7) ? Math.floor(t * 8) % 2 : 0, rx = lerp(lerp(222, 127, a1), 146, mv), ry = lerp(lerp(lerp(126, 118, cl((a1 - 0.8) / 0.2)), 126, dn), 143, mv) - step, rch = io(cl((t - RE) / 0.4)) * (1 - io(cl((t - BL - 0.1) / 0.3))), sew = t > SW0 && t < SW1;
        const tk = io(cl((t - TPA) / (TPB - TPA))), tp = tk <= 0 ? [158, 90] : mv > 0 ? [lerp(145, 191, mv), lerp(100, 129, mv)] : [lerp(158, 145, tk), lerp(90, 100, tk)];
        const hR = mv >= 1 ? [165, 132 + (sew ? Math.floor(t * 9) % 2 : 0)] : tk > 0.6 ? [tp[0] - 3, tp[1] + 6] : sg > 0 ? [140, 104] : undefined;
        museB(K, rx, ry, LI, { d: t < BL ? -2 : t < ON ? 2 : -1, happy: t > ON + 0.3, aL: rch > 0 ? [lerp(rx - 13, 101 + sw, rch), lerp(ry - 8, 66, rch)] : undefined, aR: hR });
        if (gv > 0) armW(K, "jim", [166, 81], [lerp(163, 158, gv), lerp(94, 95, gv)]);
        /* the sewing machine */
        R(158, 147, 42, 2, "rgba(38,34,46,0.18)"); [162, 194].forEach((x) => box(x, 138, 4, 10, "#83603F")); box(158, 134, 44, 5, "#DDB98D"); R(159, 135, 42, 1, "#F2DDBD"); { const nd = sew ? Math.floor(t * 12) % 2 * 2 : 0; rbox(164, 130, 21, 4, "#8FC3F7"); rbox(178, 119, 7, 12, "#8FC3F7"); rbox(164, 117, 21, 6, "#8FC3F7"); R(165, 118, 19, 1, "#DCEEFF"); rbox(164, 121, 6, 5, "#8FC3F7"); R(167, 125 + nd, 1, 4, OUTL); pxDisc(K, 186, 122, 3, OUTL); pxDisc(K, 186, 122, 2, "#FFE08C"); box(173, 112, 4, 5, MNT); if (t > SW0 && t < FLY) { const w = Math.round(cl((t - SW0) / (SW1 - SW0)) * 13); R(165 - w, 129, w + 4, 3, OUTL); R(166 - w, 130, w + 2, 1, "#5FC296"); } }
        if (t > TPA - 0.4) pot(K, tp[0], tp[1], 5, "#8FC3F7", "#DCEEFF", "#FFCA54", 1);
        /* the page: a white shirt, then its own coat, then out it walks */
        const wo = cl((t - OUT) / 1.3), cx = Math.round(lerp(PX(t), 26, wo)), wk = (t > IN + 0.4 && t < IN + 2) || (wo > 0 && wo < 1), hop = t > ON && t < ON + 0.8 ? Math.round(Math.abs(Math.sin((t - ON) * 7.8)) * 4) : 0, st = wk ? 1 + (Math.floor(t * 8) % 2) : 0, ft = 147, y = ft - 43 - hop, on = t > ON; if (cx < 214) {
          R(cx - 15, ft, 31, 2, "rgba(38,34,46,0.18)"); [-7, 5].forEach((a, i) => { const l = st === i + 1 ? 2 : 0; R(cx + a, y + 33, 3, 10 - l, OUTL); R(cx + a - 1, y + 40 - l, 5, 3, OUTL); }); box(cx - 14, y, 29, 35, "#FFFFFF"); R(cx - 13, y + 1, 27, 2, "#E6DEFF"); [-5, 4].forEach((a) => R(cx + a, y + 5, 2, 4, OUTL)); R(cx - 1, y + 11, 3, 1, OUTL); if (on) { R(cx - 2, y + 11, 5, 1, OUTL); P(cx - 3, y + 10, OUTL); P(cx + 3, y + 10, OUTL); }
          if (!on) { poly(K, [[cx - 14, y + 16], [cx + 14, y + 16], [cx + 14, y + 34], [cx - 14, y + 34]], "#EDF2FF"); poly(K, [[cx - 7, y + 15], [cx, y + 21], [cx - 9, y + 23]], "#FFFFFF"); poly(K, [[cx + 7, y + 15], [cx, y + 21], [cx + 9, y + 23]], "#FFFFFF"); [24, 28].forEach((a) => R(cx, y + a, 1, 2, "#8E949E")); }
          else { poly(K, [[cx - 9, y + 14], [cx + 9, y + 14], [cx + 16, y + 17], [cx + 20, y + 32], [cx + 15, y + 33], [cx + 17, y + 38], [cx - 17, y + 38], [cx - 15, y + 33], [cx - 20, y + 32], [cx - 16, y + 17]], "#6FBF73"); poly(K, [[cx - 6, y + 14], [cx + 6, y + 14], [cx, y + 20]], "#FFFFFF"); [[-14, 20], [4, 20], [-5, 29]].forEach(([a, b]) => K.rows(cx + a, y + b, POTS, "#FFFFFF")); [[-14, 31], [9, 31], [-2, 23]].forEach(([a, b]) => K.rows(cx + a, y + b, LEAF, "#C7EDB4")); }
        }
        if (t > ON && t < ON + 0.8) [[-23, 8], [21, 6], [-24, 26], [24, 20]].forEach(([a, b], i) => { const d = Math.floor((t - ON) * 8) % 2; R(cx + a, y + b - d, 2, 2, i % 2 ? "#FFCA54" : MND); });
      }, (g) => {
        pl(g, 54 * 4, 42, "defaults", { size: 20, fill: "#FFE08C" });
        const T = [[["cream and", "serif"], 92], [["black and one", "bright accent"], 124], [["newspaper"], 94], [["rounded", "cards"], 76], [["all caps", "labels"], 78]].map(([L, w], i) => { const c = cardN(g, L, 16, w, L.length > 1 ? 46 : 30); put(c, CX[i] * 4 + (i === 0 ? -1 : i === 4 ? 3 : 1), i % 2 ? 368 : 314); return c; });
        const A = mpl(g, "who is it for?", { size: 20 }).g, B = mpl(g, "made for the subject", { size: 20, fill: MNL }).g;
        return (t) => { const s = t > RE + 0.5 && t < 4 ? Math.sin((t - RE - 0.5) * 9) * 2 * Math.max(0, 1 - (t - RE - 0.5) / 1.5) : 0; put(T[4], CX[4] * 4 + 3 + s * 3, 314); popPut(A, t, ASK, 556, 180); popPut(B, t, OUT + 1.3, 318, 556); };
      });
    },
  };

  SC.pots = {
    dur: 14, still: 13.4,
    build(svg, api) {
      const COL = ["#7FD8AE", "#8FC3F7", "#B69CFF", "#FFE08C", "#6C8EF5", "#C7EDB4", "#5FC296", "#D6C8FF", "#A9BEFF", "#FFF0B8", "#4F9E8A", "#7F63DB", "#BFE0F7", "#E3E86F", "#8E949E", "#2F4B8F", "#9BD64E"], PK = [[1.0, 3, 2, 2], [2.0, 2, 5, 3], [3.0, 4, 1, 13]], CARD = 4.3, SHUT = 5.1, SH2 = 6.2, SKT = 7.1, NOD = 8, PIN = 8.7, PA = 9.7, PB = 11.4, RD = 4.6, RD2 = 5.5;
      const px = (i) => 5 + i * 9.4, py = (j) => 10 + j * 7.8;
      const page = (K, x, y, w, h, mode, k = 1) => { const { R, box } = K; box(x, y, w, h, mode === "flat" ? k : "#FFFFFF"); if (mode === "sk") { const G = "#8E949E", big = w > 30; if (big) pot(K, x + 16, y + 19, 9, "#FFFFFF", "#FFFFFF", "#FFFFFF", 2); else pot(K, x + 12, y + 12, 6, "#FFFFFF", "#FFFFFF", "#FFFFFF", 1); R(x + 4, y + Math.round(h * 0.74), w - 9, 1, G); R(x + 4, y + Math.round(h * 0.84), w - 14, 1, G); } };
      const mine = (K, x, y, w, h) => { const { R } = K; R(x + 1, y + 1, w - 2, h - 2, MNT); R(x + 1, y + 33, w - 2, h - 34, BLU); pot(K, x + (w >> 1) - 1, y + 19, 9, "#FFFFFF", "#EAF6FF", "#FFCA54", 2); R(x + 4, y + 38, 22, 4, "#FFE08C"); R(x + 4, y + 44, 15, 2, "#FFFFFF"); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 116); K.vgrad(0, 0, SW, 111, "#FFF9E6", "#FFFEF8", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 111, "#F8EFCF"); R(0, 117, SW, 33, "#EBD9BC"); for (let y = 125; y < SH; y += 9) { R(0, y, SW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < SW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        /* a hundred pots */
        box(2, 6, 98, 84, "#C29468"); R(4, 8, 94, 80, "#FFF6E0"); for (let j = 0; j < 10; j++) { R(4, Math.round(py(j)) + 6, 94, 1, "#C29468"); for (let i = 0; i < 10; i++) { const x = Math.round(px(i)), y = Math.round(py(j)); R(x, y, 7, 6, "#6E6A7C"); R(x + 1, y + 1, 5, 4, COL[(i * 7 + j * 5 + ((i * j) % 3)) % COL.length]); R(x + 1, y, 5, 1, "#B8BEC6"); } }
        /* the ladder and the agent on it */
        const off = io(cl((t - RD) / (RD2 - RD))), lad = t < SHUT + 1.2; if (lad) { [66, 84].forEach((x) => { R(x, 18, 3, 92, OUTL); R(x + 1, 18, 1, 92, "#DDB98D"); }); for (let y = 26; y < 108; y += 10) { R(67, y, 19, 3, OUTL); R(68, y + 1, 17, 1, "#DDB98D"); } }
        const pk = PK.map(([a]) => io(cl((t - a + 0.4) / 0.35)) * (1 - io(cl((t - a - 0.35) / 0.3)))), z = pk.indexOf(Math.max(...pk)), tq = pk[z] > 0 ? [px(PK[z][1]) + 3, py(PK[z][2]) + 4] : null;
        const bot = () => { const q = off, x = q < 0.5 ? 77 : lerp(77, 110, (q - 0.5) * 2), y = q < 0.5 ? lerp(84, 108, q * 2) : lerp(108, 128, (q - 0.5) * 2), hold = io(cl((t - SKT) / 0.4)), pt = t > PA - 0.3 && t < PB + 0.1, by = lerp(32, 74, cl((t - PA) / (PB - PA))), bx = 131 + (pt && t > PA ? Math.round((Math.sin(t * 14) + 1) * 11) : 0); let aL, aR; if (tq && t < RD) { const s = tq[0] < 77 ? -1 : 1, h = [lerp(x + s * 13, tq[0] - s * -2, pk[z]), lerp(y - 8, tq[1], pk[z])]; if (s < 0) aL = h; else aR = h; } if (hold > 0 && t < PIN) aR = [lerp(123, 131, hold), lerp(118, 103, hold)]; const ph = [Math.max(134, bx - 6), by + 15]; if (pt) aR = ph;
          museB(K, x, y, LI, { d: t < RD ? (pk[z] > 0.3 ? -2 : 2) : 2, happy: t > PB, unsure: t > 1.3 && t < RD + 0.6, aL, aR }); if (pt) { seg1(K, ph, [bx + 3, by], OUTL, 3); R(bx + 2, by - 2, 4, 4, [MNT, "#FFE08C", BLU][Math.floor(t * 6) % 3]); } if (t > 3.5 && t < RD + 0.1) { rbox(101, 28, 18, 10, "#FFFFFF"); R(99, 38, 3, 2, OUTL); [0, 1, 2].forEach((i) => R(105 + i * 4, 33 - (Math.floor(t * 4) % 3 === i ? 1 : 0), 2, 2, "#6F55C9")); } };
        if (off < 0.5) bot();
        /* the shutter */
        const s = io(cl((t - SHUT) / (SH2 - SHUT))), sh = Math.round(82 * s); rbox(0, 2, 102, 8, "#8FA9F8"); R(1, 3, 100, 1, "#C9D7FF"); if (sh > 0) { box(2, 9, 98, sh, "#DCE6FF"); for (let y = 14; y < 9 + sh - 1; y += 5) R(3, y, 96, 1, "#A9BEE8"); R(3, 9 + sh - 4, 96, 3, "#8FA9F8"); R(45, 9 + sh - 3, 12, 1, OUTL); }
        /* the counter: three pots and a letter block stay */
        R(2, 143, 98, 2, "rgba(38,34,46,0.18)"); box(2, 112, 97, 31, "#A37853"); R(3, 113, 95, 1, "#C29468"); box(0, 106, 101, 7, "#DDB98D"); R(1, 107, 99, 1, "#F2DDBD");
        [[7, MNT], [24, BLU], [41, "#FFE08C"]].forEach(([x, c]) => { rbox(x, 93, 14, 14, "#C9CFD6"); R(x + 2, 97, 10, 7, c); rbox(x - 1, 92, 16, 3, c); }); rbox(71, 90, 17, 17, "#FFFFFF"); R(72, 105, 15, 1, "#D9DCE4"); K.rows(75, 94, ["...##....", "..####...", "..#..#...", ".##..##..", ".######..", ".#....#..", "##....##."], "#2F4B8F");
        /* the easel */
        const EX = 126, EY = 26, EW = 34, EH = 52; seg1(K, [131, 60], [125, 128], OUTL, 4); seg1(K, [131, 60], [125, 128], "#C29468", 2); seg1(K, [155, 60], [161, 128], OUTL, 4); seg1(K, [155, 60], [161, 128], "#C29468", 2); box(EX - 3, EY + EH, EW + 6, 4, "#C29468"); R(142, 18, 3, 9, OUTL);
        const cur = PK.filter(([a]) => t > a + 0.2).pop(); if (t < SHUT && cur) page(K, EX, EY, EW, EH, "flat", COL[cur[3]]); else page(K, EX, EY, EW, EH, "blank"); if (t < SHUT) { R(EX + 5, EY + 6, 20, 4, "rgba(38,34,46,0.35)"); R(EX + 5, EY + 14, 24, 2, "rgba(38,34,46,0.2)"); R(EX + 5, EY + 18, 18, 2, "rgba(38,34,46,0.2)"); }
        if (t > PIN + 0.4 && t < PB) page(K, EX, EY, EW, EH, "sk"); if (t > PA) { const yy = lerp(EY + 1, EY + EH - 1, cl((t - PA) / (PB - PA))); mine(clip(K, EX + 1, EY + 1, EX + EW - 1, yy), EX, EY, EW, EH); }
        if (t > PB + 0.2) done(K, 120, 29, cl((t - PB - 0.2) / 0.25), 8);
        /* the person with the card */
        const w = cl((t - 3.3) / 0.8), X = Math.round(lerp(206, 164, w)), nd = t > NOD && t < NOD + 0.8 ? Math.round(Math.abs(Math.sin((t - NOD) * 8)) * 2) : 0, Y = 66 - (w > 0 && w < 1 ? Math.floor(t * 8) % 2 : 0); if (w > 0) { R(X + 2, 130, 34, 2, "rgba(38,34,46,0.18)"); fig(K, "kevin", X, Y + nd, -1); const up = io(cl((t - CARD + 0.3) / 0.4)) * (1 - io(cl((t - CARD - 0.5) / 0.4))); if (up > 0) armW(K, "kevin", [X + 5, Y + 45], [lerp(X - 1, 164, up), lerp(Y + 58, 57, up)]); if (t > PB + 0.3) { const m = tint("kevin", 8, 14); R(X + 13, Y + 27, 10, 2, m); R(X + 11, Y + 25, 2, 2, m); R(X + 23, Y + 25, 2, 2, m); } }
        if (off >= 0.5) bot();
        /* the pencil sketch: shown first, then pinned up */
        const h = io(cl((t - SKT) / 0.4)), pn = io(cl((t - PIN) / 0.6)); if (h > 0) { const x = Math.round(lerp(lerp(126, 131, h), 168, cl((pn - 0.35) / 0.65))), y = Math.round(lerp(lerp(104, 82, h), 3, cl(pn / 0.6))); page(K, x, y, 26, 27, "sk"); if (pn >= 1) { pxDisc(K, x + 12, y + 1, 2, OUTL); P(x + 12, y + 1, "#FFE08C"); } else if (pn === 0) { pxDisc(K, x, y + 21, 3, OUTL); pxDisc(K, x, y + 21, 2, LI.l); } }
      }, (g) => {
        const A = mpl(g, "your rules", { size: 20, fill: "#FFE08C" }).g, B = mpl(g, "your colours", { size: 20 }).g, C = mpl(g, "your typeface", { size: 20 }).g, D = mpl(g, "plan first", { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, CARD, 726, 216); popPut(B, t, SH2 + 0.1, 98, 504); popPut(C, t, SH2 + 0.4, 284, 504); popPut(D, t, PIN + 0.6, 724, 146); };
      });
    },
  };

  SC.house = {
    dur: 14.4, still: 13.8,
    build(svg, api) {
      const OPN = 0.8, F0 = 2, F1 = 3.8, I0 = 4.4, I1 = 5.4, FA = 5.7, I2 = 6.2, I3 = 7, FB = 7.2, I4 = 7.7, I5 = 8.3, C0 = 8, C1 = 9.1, PO = 9.5, SA = 10, SB = 11, BK = 11.4;
      const HX = 56, HW = 88, HT = 36, HB = 96, DX = 108;
      /* a house that is a page: roof, a bar on top, a window, a door */
      const roof = [[HX - 7, HT + 1], [HX + HW / 2, 7], [HX + HW + 6, HT + 1]];
      const house = (K) => { const { R, P, box, rbox } = K; box(118, 11, 9, 16, "#B8BEC6"); box(HX, HT, HW, HB - HT, "#FFFFFF"); poly(K, roof, MNT); seg1(K, [HX - 3, HT], [HX + HW / 2, 10], MNL); pxDisc(K, HX + HW / 2, 26, 5, OUTL); pxDisc(K, HX + HW / 2, 26, 4, "#EAF6FF"); R(HX + 1, HT + 1, HW - 2, 7, "#C9D7FF"); R(HX + 1, HT + 8, HW - 2, 1, OUTL); [4, 9, 14].forEach((a) => R(HX + a, HT + 3, 3, 3, BLU)); R(HX + 62, HT + 4, 20, 2, "#8FA9F8"); R(HX + 7, HT + 14, 19, 4, OUTL); box(HX + 7, HT + 23, 32, 22, "#BFE0F7"); R(HX + 22, HT + 24, 2, 20, "#FFFFFF"); R(HX + 8, HT + 33, 30, 2, "#FFFFFF"); box(HX + 5, HT + 45, 36, 4, "#DDB98D"); box(HX + 9, HT + 50, 28, 5, "#5E9A2E"); [12, 19, 27, 33].forEach((a) => R(HX + a, HT + 49, 3, 3, "#FFE08C")); box(DX, 66, 18, HB - 66, BLU); R(DX + 1, 67, 16, 1, "#A9BEFF"); R(DX + 3, 70, 12, 1, "#4F6FD0"); R(DX + 3, 91, 12, 1, "#4F6FD0"); };
      const porch = (K, dy, nw) => { const { R, box, rbox } = K; if (nw) { [DX - 7, DX + 22].forEach((x) => box(x, 62 + dy, 4, 35, "#FFFFFF")); box(DX - 11, 55 + dy, 41, 8, "#FFFFFF"); for (let i = 0; i < 5; i++) R(DX - 10 + i * 8, 56 + dy, 4, 6, "#B69CFF"); R(DX - 10, 62 + dy, 39, 1, OUTL); box(DX - 9, 94 + dy, 37, 4, "#DDB98D"); } else { poly(K, [[DX - 10, 58 + dy], [DX + 27, 62 + dy], [DX + 27, 66 + dy], [DX - 10, 62 + dy]], "#A9ADB8"); R(DX - 6, 62 + dy, 3, 34, OUTL); R(DX - 5, 62 + dy, 1, 33, "#B8BEC6"); seg1(K, [DX + 23, 66 + dy], [DX + 21, 82 + dy], OUTL, 3); seg1(K, [DX + 20, 85 + dy], [DX + 23, 95 + dy], OUTL, 3); } };
      const flag = (K, x, y, k) => { if (k <= 0) return; const { R } = K; R(x, y - Math.round(13 * k), 1, Math.round(13 * k), OUTL); if (k > 0.6) { poly(K, [[x, y - 13], [x + 9, y - 10], [x, y - 7]], MNT); } };
      const man = (K, n, x, foot, d, up, wk, t) => { const y = foot - 32 - (wk ? Math.floor(t * 8) % 2 : 0); K.R(x, foot, 18, 2, "rgba(38,34,46,0.2)"); K.agent(n, Math.round(x), y, 32); look(K, Math.round(x), y, d, 1, up); return y; };
      const armS = (K, n, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, tint(n, 4, 21), 3); K.R(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, OUTL); K.R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, tint(n, 8, 10)); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 90, "#CFE9FB", "#F7FCFF", 8); [[20, 24, 7], [28, 20, 9], [38, 25, 6], [168, 16, 6], [176, 13, 8], [185, 17, 6]].forEach(([x, y, r]) => pxDisc(K, x, y, r, "#FFFFFF")); for (let x = 0; x < SW; x++) { const h = Math.round(80 + Math.sin(x / 23 + 1) * 4); R(x, h, 1, 100 - h, "#D3F0DA"); } R(0, 90, SW, 60, "#B5E3B0"); R(0, 90, SW, 1, "#8FCB93"); for (let i = 0; i < 40; i++) R((i * 53) % 200, 95 + ((i * 17) % 50), 1, 2, "#8FCB93");
        [[14, 90], [184, 92]].forEach(([x, y]) => { box(x - 1, y - 16, 4, 16, "#A37853"); pxDisc(K, x + 1, y - 24, 12, OUTL); pxDisc(K, x + 1, y - 24, 11, "#7DB548"); pxDisc(K, x - 3, y - 28, 4, "#9BD064"); });
        /* first only a dotted line, then the house fills in from the ground up */
        const k = io(cl((t - F0) / (F1 - F0))); if (k < 1) { const pts = [[HX, HB], [HX, HT + 1], roof[0], roof[1], roof[2], [HX + HW - 1, HT + 1], [HX + HW - 1, HB], [HX, HB]]; for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5); for (let j = 0; j <= n; j++) R(Math.round(lerp(a[0], b[0], j / n)) - 1, Math.round(lerp(a[1], b[1], j / n)) - 1, 2, 2, BLU); } [[DX, 66, 18, 30], [HX + 7, HT + 23, 32, 22]].forEach(([x, y, w, h]) => { for (let a = 0; a <= w; a += 4) { P(x + a, y, BLU); P(x + a, y + h, BLU); } for (let a = 0; a <= h; a += 4) { P(x, y + a, BLU); P(x + w, y + a, BLU); } }); }
        if (k > 0) { const y0 = lerp(98, 0, k), C = clip(K, 0, y0, SW, SH); R(HX + 2, HB, HW, 2, "rgba(38,34,46,0.18)"); house(C); const o = io(cl((t - SA) / 0.4)), n = cl((t - SA - 0.45) / 0.45); if (o < 1) porch(clip(K, 0, Math.max(y0, 0), SW, SH), -Math.round(o * 110), 0); if (n > 0) porch(K, Math.round((1 - bk(n)) * -34), 1); R(DX + 3, 82, 2, 3, "#FFE08C"); }
        flag(K, HX + 30, HT + 24, cl((t - FB) / 0.3)); flag(K, DX + 5, 85, cl((t - FA) / 0.3));
        /* the architect and the drawing */
        const back = t > BK ? 1 : 0; { const n = "jim", x = 14, y = man(K, n, x, 124, 1, back || t > F0 ? 1 : 0, 0, t), u = io(cl((t - OPN + 0.5) / 0.7)), w = Math.round(lerp(4, 27, u)); box(36, 97, w, 21, "#8FA9F8"); R(37, 98, w - 2, 1, "#C9D7FF"); if (u > 0.9) { const c = "#FFFFFF"; R(41, 107, 17, 1, c); R(41, 107, 1, 8, c); R(57, 107, 1, 8, c); R(41, 115, 17, 1, c); seg1(K, [40, 107], [49, 101], c); seg1(K, [49, 101], [58, 107], c); R(51, 110, 3, 5, c); R(44, 109, 4, 3, c); } R(35, 96, 2, 23, OUTL); R(35 + w, 96, 2, 23, OUTL); armS(K, n, [x + 14, y + 22], [37, 112]); }
        /* the inspector */
        if (t > I0) { const n = "angela", x = t < I1 ? lerp(206, 121, (t - I0) / (I1 - I0)) : t < I2 ? 121 : t < I3 ? lerp(121, 80, (t - I2) / (I3 - I2)) : t < I4 ? 80 : lerp(80, 88, cl((t - I4) / (I5 - I4))), wk = (t < I1) || (t > I2 && t < I3) || (t > I4 && t < I5), X = Math.round(x), y = man(K, n, X, 124, t < I4 ? -1 : 1, t > FA - 0.4 ? 1 : 0, wk, t), ra = Math.max(io(cl((t - FA + 0.4) / 0.3)) * (1 - io(cl((t - FA - 0.3) / 0.3))), io(cl((t - FB + 0.3) / 0.3)) * (1 - io(cl((t - FB - 0.3) / 0.3)))); box(X + 11, y + 18, 11, 13, "#C29468"); R(X + 13, y + 20, 7, 9, "#FFFFFF"); R(X + 14, y + 22, 5, 1, "#8E949E"); R(X + 14, y + 25, 4, 1, "#8E949E"); P(X + 20, y + 26, OUTL);
          const h = [lerp(X - 4, X - 6, ra), lerp(y + 24, y + 6, ra)]; seg1(K, h, [h[0] - 3, h[1] - 8], OUTL, 2); pxDisc(K, Math.round(h[0] - 4), Math.round(h[1] - 13), 6, OUTL); pxDisc(K, Math.round(h[0] - 4), Math.round(h[1] - 13), 5, "#FFE08C"); pxDisc(K, Math.round(h[0] - 4), Math.round(h[1] - 13), 4, "#EAF6FF"); armS(K, n, [X + 3, y + 22], h); }
        /* the repair cart and its worker */
        if (t > C0) { const n = "stanley", q = cl((t - C0) / (C1 - C0)), x = Math.round(lerp(208, 150, q)), wk = q < 1, y = man(K, n, x, 124, -1, back, wk, t), pt = io(cl((t - PO + 0.3) / 0.3)) * (1 - io(cl((t - SB) / 0.4))), cx = x + 22; R(x + 2, y - 2, 14, 4, OUTL); R(x + 3, y - 3, 12, 4, MNT); R(x + 1, y + 1, 17, 2, OUTL); R(x + 2, y + 1, 14, 1, MNT);
          R(cx, 124, 26, 2, "rgba(38,34,46,0.2)"); box(cx + 1, 105, 25, 14, "#FFE08C"); R(cx + 2, 106, 23, 1, "#FFF3CF"); box(cx + 5, 97, 4, 9, "#C29468"); box(cx + 3, 94, 8, 4, "#8E949E"); box(cx + 14, 99, 9, 7, "#B69CFF"); [7, 20].forEach((a) => wheelS(K, cx + a, 120, x)); seg1(K, [cx + 1, 109], [cx - 5, 106], OUTL, 2); armS(K, n, [x + 14, y + 22], [cx - 4, 107]); if (pt > 0) armS(K, n, [x + 3, y + 22], [lerp(x - 1, x - 9, pt), lerp(y + 26, y + 13, pt)]); }
        if (t > SB - 0.1 && t < SB + 0.8) [[DX - 14, 52], [DX + 32, 52], [DX - 14, 74], [DX + 32, 76]].forEach(([x, y], i) => { const d = Math.floor((t - SB) * 8) % 2; R(x, y - d - 1, 1, 3, "#FFCA54"); R(x - 1, y - d, 3, 1, "#FFCA54"); });
      }, (g) => {
        const L = [[["plan:", "frontend design"], 172, 104], [["review:", "Vercel guidelines"], 188, 388], [["refine:", "Impeccable"], 128, 674]].map(([s, w, x]) => ({ n: cardN(g, s, 19, w, 54), x })), A = [OPN + 0.4, I1 - 0.2, PO];
        return (t) => L.forEach((l, i) => popPut(l.n, t, A[i], l.x, 556));
      });
    },
  };
  function wheelS(K, x, y, a) { pxDisc(K, x, y, 5, OUTL); pxDisc(K, x, y, 4, "#C9CFD6"); K.P(Math.round(x + Math.cos(a / 4) * 3), Math.round(y + Math.sin(a / 4) * 3), OUTL); K.P(x, y, OUTL); }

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
