/* Bright coded scenes for "Is Claude Opus 5.6 free?". Vanilla JS, no library.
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
  /* the person who wants to try it, and the friend who has a pass */
  const YOU = "jim", PAL = "pam";
  /* a plain five point star */
  const star5 = (cx, cy, r, q, a0 = -Math.PI / 2) => Array.from({ length: 10 }, (_, i) => { const a = a0 + (i * Math.PI) / 5, z = i % 2 ? r * q : r; return [cx + Math.cos(a) * z, cy + Math.sin(a) * z]; });
  const smile = (K, x, y) => [5, 10].forEach((c) => { const a = x + c * 2 - 1, b = y + 18; K.R(a, b - 1, 6, 4, tint(YOU, 8, 10)); K.R(a, b + 1, 1, 1, OUTL); K.R(a + 1, b, 3, 1, OUTL); K.R(a + 4, b + 1, 1, 1, OUTL); });

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Is Claude Opus 5.6 free?", (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, AW, 118, "#CFE8FB", "#FFF8E6", 9);
        /* morning clouds and the town below */
        [[22, 24, 1], [150, 86, 0.7]].forEach(([x, y, k]) => { [[0, 0, 7], [9, -3, 9], [20, 0, 7]].forEach(([a, b, r]) => pxDisc(K, x + a * k, y + b * k, Math.round(r * k), "#FFFFFF")); R(x - 6, y + 3, 34 * k, 5, "#FFFFFF"); });
        [[0, 92, 26], [24, 84, 20], [150, 90, 22], [170, 98, 26], [194, 88, 20], [246, 94, 24]].forEach(([x, y, w]) => { R(x, y, w, 40, "#DCE2F4"); for (let j = y + 4; j < 112; j += 7) for (let i = x + 3; i < x + w - 3; i += 6) R(i, j, 3, 4, "#FFFFFF"); });
        /* a small house of the usual size on the terrace, for scale */
        R(270, 126, 44, 2, SHD); box(272, 82, 40, 44, "#FFF8E6"); poly(K, [[266, 83], [292, 64], [318, 83]], "#B69CFF"); R(273, 84, 38, 1, "#E9DFC6"); box(278, 98, 12, 28, "#8FA9F8"); R(287, 112, 1, 3, OUTL); box(295, 98, 12, 12, "#DCEEFF"); R(300, 99, 1, 10, OUTL);
        /* the terrace */
        for (let x = 4; x < 268; x += 12) R(x, 108, 2, 16, "#B8BEC6"); R(0, 104, 270, 4, OUTL); R(0, 105, 270, 2, "#FFFFFF"); R(0, 124, AW, 1, "#C9BFA8"); R(0, 125, AW, 55, "#EFE6D3"); for (let y = 132; y < AH; y += 9) R(0, y, AW, 1, "#DFD3BA"); for (let i = -4; i < 14; i++) seg1(K, [i * 34 + 8, 125], [(i - 5) * 46 + 170, 180], "#DFD3BA");
        /* the star */
        const SX = 262, SY = 35 + Math.round(Math.sin(t * 1.6) * 1.4), gl = 1 + Math.sin(t * 2) * 0.03; [44, 37, 31].forEach((r, i) => pxDisc(K, SX, SY, Math.round(r * gl), ["rgba(255,236,160,0.28)", "rgba(255,236,160,0.35)", "rgba(255,240,180,0.45)"][i])); poly(K, star5(SX, SY + 1, 33, 0.52), OUTL); poly(K, star5(SX, SY + 1, 30, 0.53), "#FFE08C", null); poly(K, star5(SX - 1, SY, 22, 0.55), "#FFEDB0", null);
        [SX - 7, SX + 4].forEach((x) => { if (t % 4 > 3.75) R(x, SY + 1, 4, 1, OUTL); else { R(x, SY - 2, 4, 6, OUTL); R(x, SY - 2, 2, 2, "#FFFFFF"); } }); R(SX - 4, SY + 7, 9, 2, OUTL); [[-6, 5], [5, 5]].forEach(([a, b]) => R(SX + a, SY + b, 2, 2, OUTL)); [-12, 9].forEach((a) => R(SX + a, SY + 5, 4, 2, "#FFCFE0"));
        /* the giant coin telescope: foot, column, coin box, tube */
        R(92, 142, 74, 3, SHD); poly(K, [[100, 142], [108, 132], [148, 132], [156, 142]], "#6C8EF5"); R(109, 133, 38, 1, "#A9BEFF"); box(116, 52, 24, 81, "#8FA9F8"); R(118, 53, 3, 79, "#C9D7FF"); R(135, 53, 3, 79, "#6C8EF5"); rbox(108, 80, 40, 46, "#A9BEFF"); R(110, 81, 36, 1, "#DCE6FF"); R(144, 83, 3, 40, "#8FA9F8");
        rbox(114, 85, 22, 27, "#FFE08C"); R(115, 86, 20, 1, "#FFF3C4"); box(122, 89, 6, 19, OUTL); R(123, 90, 1, 17, "#6E6A7E"); rbox(120, 115, 12, 7, "#8FA9F8"); R(122, 117, 8, 3, OUTL);
        const A = [72, 60], B = [184, 37], L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, at = (d, o) => [A[0] + ux * d - uy * o, A[1] + uy * d + ux * o], tube = (d0, d1, r0, r1, c, hi, lo) => { poly(K, [at(d0, -r0), at(d1, -r1), at(d1, r1), at(d0, r0)], c); poly(K, [at(d0 + 2, -r0 * 0.66), at(d1 - 2, -r1 * 0.66), at(d1 - 2, -r1 * 0.36), at(d0 + 2, -r0 * 0.36)], hi, null); poly(K, [at(d0 + 2, r0 * 0.5), at(d1 - 2, r1 * 0.5), at(d1 - 2, r1 - 2), at(d0 + 2, r0 - 2)], lo, null); };
        pxDisc(K, 128, 54, 16, OUTL); pxDisc(K, 128, 54, 15, "#6C8EF5"); tube(-10, 2, 8, 8, "#6E7480", "#8E949E", "#4B4F5E"); tube(0, 40, 11, 12, "#8FA9F8", "#DCE6FF", "#6C8EF5"); tube(38, 46, 15, 15, "#FFE08C", "#FFF6D6", "#EFC968"); tube(44, 108, 16, 19, "#A9BEFF", "#EEF3FF", "#8FA9F8"); tube(104, 114, 23, 23, "#FFE08C", "#FFF6D6", "#EFC968"); tube(113, 126, 22, 24, "#8FA9F8", "#DCE6FF", "#6C8EF5");
        { const c = at(127, 0); for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, o = Math.sin(a) * 24, d = Math.cos(a) * 6; const p = at(127 + d, o), q = at(127 - d, o); if (Math.cos(a) >= 0) { seg1(K, q, p, OUTL, 3); } } for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI, o = Math.cos(a) * 21, d = Math.sin(a) * 4; seg1(K, at(127 - d, o), at(127 + d, o), "#DCF1FF", 2); } seg1(K, at(126, -13), at(128, -4), "#FFFFFF", 2); }
        pxDisc(K, 128, 54, 6, OUTL); pxDisc(K, 128, 54, 5, "#FFE08C"); R(125, 53, 7, 2, OUTL);
        /* on tiptoe at the slot, both pockets inside out */
        const tp = Math.floor(t * 2.2) % 2, px = 66, py = 76 - tp; R(px + 4, 142, 32, 2, SHD); [px + 7, px + 19].forEach((x) => { R(x, py + 62, 10, 143 - py - 62, OUTL); R(x + 1, py + 62, 8, 4, "#34303F"); }); fig(K, YOU, px, py, 1, 1);
        [[px + 7, -1], [px + 28, 1]].forEach(([x, k]) => { poly(K, [[x, py + 50], [x + k * 8, py + 53], [x + k * 9, py + 61], [x + k * 3, py + 62], [x, py + 57]], "#FFFFFF"); R(x + k * 5 - 1, py + 56, 2, 2, "#C9CFE0"); });
        armW(K, YOU, [px + 31, py + 44], [px + 45, py + 26]); armW(K, YOU, [px + 5, py + 45], [px - 7, py + 41]);
        /* the small stand, and the second person who already looks through the ordinary binoculars */
        const qx = 188, qy = 78; R(qx + 2, 142, 34, 2, SHD); fig(K, PAL, qx, qy);
        R(240, 142, 20, 2, SHD); box(248, 96, 4, 46, "#C29468"); box(241, 139, 18, 4, "#A37853"); box(243, 94, 14, 4, "#DDB98D"); R(243, 98, 2, 3, OUTL);
        { const a = [qx + 16, qy + 19], b = [qx + 37, qy + 11], n = [0.37, 0.93]; for (let i = 0; i <= 16; i++) { const q = qb([qx + 35, qy + 18], [qx + 44, qy + 44], [244, 101], i / 16); R(q[0], q[1], 2, 2, "#6E7480"); }
          [[-4, -3.4], [5, 3.6]].forEach(([, o], i) => { const s = [a[0] + n[0] * o + (i ? 1 : 0), a[1] + n[1] * o], e = [b[0] + n[0] * o, b[1] + n[1] * o]; seg1(K, s, e, OUTL, 7); seg1(K, s, e, "#4B4F5E", 5); seg1(K, [s[0], s[1] - 1], [e[0], e[1] - 1], "#8E949E", 1); pxDisc(K, Math.round(e[0] + 1), Math.round(e[1]), 4, OUTL); pxDisc(K, Math.round(e[0] + 1), Math.round(e[1]), 2, "#DCF1FF"); P(e[0], e[1] - 1, "#FFFFFF"); }); seg1(K, [a[0] + 12, a[1] - 4], [a[0] + 14, a[1] + 1], OUTL, 3); }
        armW(K, PAL, [qx + 31, qy + 46], [qx + 33, qy + 21]); armW(K, PAL, [qx + 5, qy + 45], [qx, qy + 55]);
      });
    },
  };

  SC.scoops = {
    dur: 13.8, still: 13.2,
    build(svg, api) {
      const L = { cup: "Free", tubs: ["Sonnet 5.6", "Haiku", "Opus 5.6"], tag: "paid plans" };
      const IN = 1.2, S1 = 1.7, L1 = 2.3, C1 = 2.9, D1 = 3.05, M2 = 3.5, S2 = 4, L2 = 4.5, C2 = 5.1, D2 = 5.25, SW1 = 5.8, SW2 = 6.3, PT = 6.4, P2 = 6.8, M3 = 6.2, M3b = 7, TAP = 8, TAP2 = 8.5, TG = 8.8, SH0 = 9.9, SH1 = 10.7, EA = 11, E2 = 11.5;
      const TX = [94, 134, 174], CT = 102, RF = 96, COL = [["#7FD8AE", "#BFF0D8", "#5FC296"], ["#8FC3F7", "#DCEEFF", "#6FA8E4"], ["#B69CFF", "#E6DEFF", "#947BE0"]];
      /* the person walks in, holds the cup out to the right, then takes it over to the left to have a hand free */
      const manAt = (t) => lerp(-78, 22, run1(t, 0, IN)), cupAt = (t) => { const k = mov(t, SW1, SW2), b = t < IN && Math.floor(t * 8) % 2 ? 1 : 0, q = qb([44, 114], [16, 164], [-5, 129], k); return [manAt(t) + q[0], q[1] - b]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 112, "#F1F8FF", "#FFFFFF", 6); for (let y = 10; y < 112; y += 12) R(0, y, SW, 1, "#DFEBF8"); for (let y = 0, k = 0; y < 112; y += 12, k++) for (let x = (k % 2) * 10 + 5; x < SW; x += 20) R(x, y - 2 < 0 ? 0 : y - 2, 1, 12, "#DFEBF8"); R(0, 112, SW, 1, "#C9D3E4"); R(0, 113, SW, 37, "#EBD9BC"); for (let y = 121; y < SH; y += 9) R(0, y, SW, 1, "#DDC8A4");
        /* a window, a shelf with cones and jars, a striped awning */
        pane(K, 8, 22, 40, 34); box(74, 40, 116, 4, "#DDB98D"); [[80, 0], [92, 1], [104, 0]].forEach(([x, k]) => { poly(K, [[x - 4, 30], [x + 4, 30], [x, 40]], "#E3C08F"); pxDisc(K, x, 27, 5, OUTL); pxDisc(K, x, 27, 4, COL[k][0]); R(x - 2, 24, 2, 2, COL[k][1]); }); [[146, "#FFE08C"], [160, "#BFF0D8"], [174, "#E6DEFF"]].forEach(([x, c]) => { rbox(x, 26, 11, 14, "#FFFFFF"); R(x + 1, 31, 9, 8, c); R(x + 1, 24, 9, 3, OUTL); R(x + 2, 25, 7, 1, "#C29468"); });
        for (let x = 60, i = 0; x < SW; x += 14, i++) { R(x, 0, 14, 12, i % 2 ? "#FFFFFF" : MNT); pxDisc(K, x + 7, 12, 6, i % 2 ? "#FFFFFF" : MNT); R(x, 0, 1, 12, OUTL); } R(60, 0, 140, 1, OUTL); for (let x = 60; x < SW; x += 14) for (let a = 0; a <= 12; a++) { const q = (a / 12) * Math.PI; P(x + 7 - Math.round(Math.cos(q) * 7), 12 + Math.round(Math.sin(q) * 6), OUTL); }
        /* the agent behind the counter, with its scoop */
        const F2 = [58, 100], cup = cupAt(t); const cx = t < M2 ? 94 : t < M3 ? lerp(94, 118, mov(t, M2, S2)) + (t > L2 ? -24 * mov(t, L2, C2 - 0.1) : 0) : lerp(94, 141, mov(t, M3, M3b));
        const rest = [cx + 15, RF - 12], dip1 = [TX[0] + 6, 88], dip2 = [TX[1] - 6, 88], over = [66 + 10, 84]; let h = rest, ball = null;
        const J = (a, b, k, hop = 0) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - Math.sin(k * Math.PI) * hop];
        if (t > S1 - 0.4 && t < M2) { h = t < S1 ? J(rest, dip1, mov(t, S1 - 0.4, S1)) : t < L1 ? [dip1[0] - 10 * mov(t, S1, L1), dip1[1] + Math.sin(run1(t, S1, L1) * Math.PI) * 2] : t < C1 ? J([dip1[0] - 10, dip1[1]], over, mov(t, L1, C1), 12) : t < D1 + 0.1 ? over : J(over, rest, mov(t, D1 + 0.1, M2)); if (t > S1 + 0.3 && t < D1) ball = [9, 0, run1(t, S1 + 0.3, L1)]; }
        else if (t >= M2 && t < M3) { h = t < S2 ? J(rest, dip2, mov(t, S2 - 0.4, S2)) : t < L2 ? [dip2[0] - 6 * mov(t, S2, L2), dip2[1]] : t < C2 ? J([dip2[0] - 6, dip2[1]], [over[0], 74], mov(t, L2, C2), 8) : t < D2 + 0.1 ? [over[0], 74] : J([over[0], 74], rest, mov(t, D2 + 0.1, D2 + 0.6)); if (t > S2 + 0.25 && t < D2) ball = [6, 1, run1(t, S2 + 0.25, L2)]; }
        else if (t >= M3) { const top = [TX[2] - 9, 70], up = [TX[2] - 12, 60], tp = (a) => { const k = run1(t, a - 0.2, a + 0.2); return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0; }; const k = mov(t, M3b - 0.3, M3b); h = J(rest, up, k); const q = Math.max(tp(TAP), tp(TAP2)); h = J(h, top, q); if (t > TG + 0.6) h = J(up, rest, mov(t, TG + 0.6, TG + 1.1)); }
        const lh = t > PT && t < SH0 ? undefined : undefined; robo(K, cx, RF, SK, { d: t < M2 ? -2 : t < L2 ? 2 : t < PT ? -2 : t < TG + 0.8 ? 3 : -2, happy: (t > D2 && t < PT) || t > E2 + 0.2, step: 0, aL: lh || [cx - 13, CT - 3], aR: h });
        /* the counter with the three tubs */
        R(72, 143, 128, 2, SHD); 
        TX.forEach((x, i) => { const [c, l, d] = COL[i], eat = i === 0 ? (t > L1 ? 1 : 0) : i === 1 ? (t > L2 ? 1 : 0) : 0; [[-9, 87, 7], [9, 87, 7], [0, 84, 9]].forEach(([a, b, r]) => pxDisc(K, x + a, b, r + 1, OUTL)); [[-9, 87, 7], [9, 87, 7], [0, 84, 9]].forEach(([a, b, r]) => pxDisc(K, x + a, b, r, c)); [[-11, 83], [-2, 78], [7, 83]].forEach(([a, b]) => R(x + a, b, 4, 2, l)); R(x - 12, 91, 25, 2, d); if (eat) { pxDisc(K, x + (i ? -6 : 3), 80, i ? 4 : 6, d); pxDisc(K, x + (i ? -6 : 3), 79, i ? 3 : 5, c); R(x + (i ? -9 : -2), 77, i ? 6 : 10, 2, "#F8FBFF"); } rbox(x - 19, 91, 38, 12, "#FFFFFF"); R(x - 18, 92, 36, 1, l); R(x - 18, 97, 36, 3, c); });
        /* the clear round lid on the third tub */
        { const x = TX[2], y = 91, rg = t > TAP && t < TAP2 + 0.5 ? (Math.floor(t * 14) % 2 ? 1 : 0) : 0; for (let dy = -22; dy <= 0; dy++) { const w = Math.round(18 * Math.sqrt(1 - (dy * dy) / 500)); R(x - w, y + dy, w * 2 + 1, 1, "rgba(214,238,255,0.5)"); R(x - w, y + dy, 1, 1, OUTL); R(x + w, y + dy, 1, 1, OUTL); if (dy < -14) { const w0 = Math.round(18 * Math.sqrt(Math.max(0, 1 - ((dy - 1) * (dy - 1)) / 500))); R(x - w, y + dy, w - w0 + 1, 1, OUTL); R(x + w0, y + dy, w - w0 + 1, 1, OUTL); } } R(x - 6, y - 23, 13, 1, OUTL); for (let a = 0; a < 9; a++) R(x - 14 + Math.round(a * 0.7), y - 8 - a, 2, 1, "#FFFFFF"); rbox(x - 20, y - 1, 41, 4, "#DCF1FF"); rbox(x - 3, y - 28 - rg, 7, 6, "#FFE08C"); R(x - 2, y - 27 - rg, 5, 1, "#FFF6D6"); if (rg || (t > P2 && t < M3b && Math.floor(t * 5) % 2)) [[-26, -20], [24, -20], [-20, -28], [18, -28]].forEach(([a, b]) => R(x + a, y + b, 2, 2, BLU)); }
        box(70, CT, 132, 5, "#FFFFFF"); R(71, CT + 1, 130, 1, "#F1F6FF"); box(74, CT + 4, 128, 38, "#C9D7FF"); R(75, CT + 5, 126, 1, "#EEF3FF"); for (let x = 84; x < SW; x += 12) R(x, CT + 6, 1, 35, "#B4C6FA");
        /* the string of the tag */
        { const x = TX[2]; let a = [x + 3, 65]; for (let i = 1; i <= 14; i++) { const q = qb([x + 3, 65], [x + 23, 68], [x + 13, 91], i / 14); seg1(K, a, q, OUTL); a = q; } }
        /* the scoop in the agent's right hand */
        { const x = Math.round(h[0]), y = Math.round(h[1]), l = t < TG ? (t >= M3 ? 1 : -1) : -1, tapping = t >= M3b - 0.3 && t < TG + 0.8; const e = tapping ? [x + 7, y + 4] : ball || (t > S1 - 0.3 && t < D2 + 0.2) ? [x - 8, y + 2] : [x + 2, y - 9]; seg1(K, [x, y], e, OUTL, 3); seg1(K, [x, y], e, "#D9DCE4", 1); pxDisc(K, e[0] + (tapping ? 2 : ball ? -2 : 0), e[1], 4, OUTL); pxDisc(K, e[0] + (tapping ? 2 : ball ? -2 : 0), e[1], 3, "#B8BEC6"); if (ball) { const r = Math.round(ball[0] * lerp(0.5, 1, ball[2])), c = COL[ball[1]]; pxDisc(K, e[0] - 3, e[1] - 2, r, OUTL); pxDisc(K, e[0] - 3, e[1] - 2, r - 1, c[0]); R(e[0] - 6, e[1] - 6, 3, 2, c[1]); } pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, SK.l); }
        /* the person with the cup */
        const px = Math.round(manAt(t)), wk = t < IN && Math.floor(t * 8) % 2 ? 1 : 0, shr = mov(t, SH0, SH0 + 0.25) * (1 - mov(t, SH1 - 0.3, SH1)), hap = t > D2 + 0.1 && t < D2 + 0.7 ? Math.round(Math.abs(Math.sin((t - D2) * 10)) * 2) : 0, py = 78 - wk - hap, good = t > E2 + 0.15; if (px > -40) { R(px + 2, 142, 34, 2, SHD); fig(K, YOU, px, py - Math.round(shr), 1, 0); if (good) smile(K, px, py); }
        const swp = mov(t, SW1, SW2), eat = mov(t, EA, EA + 0.35), pt = mov(t, PT, P2) * (1 - mov(t, TG + 0.6, SH0 - 0.1)), sL = [px + 5, py + 45 - Math.round(shr)], C = [cup[0], cup[1] + (py - 78) + wk];
        /* cup with its scoops */
        const n1 = t > D1 ? run1(t, D1, D1 + 0.15) : 0, n2 = t > D2 ? run1(t, D2, D2 + 0.15) : 0; if (n1 > 0) { const y = Math.round(lerp(88, C[1] - 11, n1)); pxDisc(K, Math.round(C[0]), y, 9, OUTL); pxDisc(K, Math.round(C[0]), y, 8, COL[0][0]); R(C[0] - 5, y - 5, 4, 2, COL[0][1]); } if (n2 > 0) { const y = Math.round(lerp(76, C[1] - 23, n2)); pxDisc(K, Math.round(C[0]) + 1, y, 6, OUTL); pxDisc(K, Math.round(C[0]) + 1, y, 5, COL[1][0]); R(C[0] - 2, y - 3, 3, 2, COL[1][1]); }
        poly(K, [[C[0] - 11, C[1] - 7], [C[0] + 11, C[1] - 7], [C[0] + 8, C[1] + 13], [C[0] - 8, C[1] + 13]], "#FFFFFF"); R(C[0] - 9, C[1] + 9, 19, 3, MNT); rbox(C[0] - 12, C[1] - 9, 25, 4, "#FFFFFF");
        /* one hand on the cup; the other hangs, points at the third tub, shrugs, brings the spoon */
        const sR = [px + 31, py + 46], grip = [C[0] + (swp < 0.5 ? -9 : 7), C[1] + 9]; if (swp < 0.5) { armW(K, YOU, sL, [lerp(px, C[0] - 7, swp * 2), lerp(py + 54, C[1] + 9, swp * 2)]); armW(K, YOU, sR, grip); } else { armW(K, YOU, sL, [C[0] + 8, C[1] + 8]); let hr = [lerp(px + 30, px + 36, cl(swp * 2 - 1)), py + 54]; if (shr > 0) hr = [lerp(px + 36, px + 41, shr), lerp(py + 54, py + 42, shr)]; if (eat > 0) hr = [lerp(px + 36, px + 30, eat), lerp(py + 54, py + 42, eat)]; if (pt > 0) hr = [lerp(px + 36, px + 50, pt), lerp(py + 54, py - 5, pt)];
          if (eat > 0.5) { seg1(K, [hr[0] - 2, hr[1] - 2], [px + 21, py + 35], OUTL, 3); seg1(K, [hr[0] - 2, hr[1] - 2], [px + 21, py + 35], "#D9DCE4", 1); if (!good) { pxDisc(K, px + 20, py + 35, 2, OUTL); pxDisc(K, px + 20, py + 35, 1, MNT); } } armW(K, YOU, sR, hr); if (pt > 0.6) { seg1(K, [hr[0] + 3, hr[1] - 1], [hr[0] + 10, hr[1] - 2], OUTL, 3); seg1(K, [hr[0] + 3, hr[1] - 1], [hr[0] + 9, hr[1] - 2], tint(YOU, 8, 10), 1); } }
        if (good) [[px - 4, py + 6, 0], [px + 39, py + 2, 0.5], [px + 34, py - 8, 0.2]].forEach(([x, y, q], i) => { const o = Math.floor(t * 3 + q * 4) % 3; if (o < 2) { R(x, y - o, 1, 3, MND); R(x - 1, y + 1 - o, 3, 1, MND); } });
      }, (g) => {
        TX.forEach((x, i) => pl(g, x * 4, 484, L.tubs[i], { size: 20, fill: [MNL, "#DCEEFF", "#E6DEFF"][i] }));
        const A = mpl(g, L.cup, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, L.tag, { size: 19, fill: PYL }).g, B0 = el("g", {}, g); el("rect", { x: -62, y: -17, width: 124, height: 34, fill: "#FFF6D6", stroke: OUTL, "stroke-width": 2.5, rx: 6 }, B0);
        return (t) => { const c = cupAt(t), k = run1(t, TG, TG + 0.6), a = Math.cos(k * Math.PI), sw = t < TG ? Math.sin(t * 2) * 2 : Math.sin(t * 7) * 6 * (1 - run1(t, TG + 0.6, TG + 1.6)); see(A, t > 0.9 ? 1 : 0); put(A, Math.round(c[0]) * 4 + 2, Math.round(c[1]) * 4 + 6); see(B0, a > 0 ? 1 : 0); put(B0, TX[2] * 4, 380, Math.max(0.05, a), 1, sw); see(B, a <= 0 ? 1 : 0); put(B, TX[2] * 4, 380, Math.max(0.05, -a), 1, sw); };
      });
    },
  };

  SC.umbrella = {
    dur: 15, still: 14.4,
    build(svg, api) {
      const L = { pass: "guest pass", week: "7 days of Pro", cancel: "cancel: back to Free", renew: "or it renews" };
      const FR = 0.4, F2 = 1, HD = 1.2, H2 = 1.7, OP = 1.95, O2 = 2.45, T0 = [2.8, 3.25, 3.7, 4.2, 4.75, 5.3], WK = 3.5, W2 = 5.7, C0 = 6.2, A1 = 6.3, A2 = 6.9, S7 = 7.4, FO = 8.1, FO2 = 8.6, BK = 8.7, A9 = 9.9, RW = 10.1, R2 = 11, B1 = 11.2, B2 = 11.8, S7B = 12.2, SL = 12.7, SL2 = 13.4;
      const FT = 138, PY = FT - 64, PXA = 84, PXS = 74, HL = 48, HR = 142, CAM = 200, UY = 28, UH = 36, UW = 46;
      /* the clock of the story: it runs back once, from the end of the first hook to the moment before it */
      const story = (t) => (t < A9 ? t : t < RW ? A9 : t < R2 ? lerp(A9, C0, io((t - RW) / (R2 - RW))) : t);
      const right = (t) => t >= R2;
      const st = (t) => {
        const q = story(t), rb = right(t), o = { q, rb }; o.cam = CAM * mov(q, WK, W2); let px = lerp(PXA, CAM + PXS, mov(q, WK, W2)); o.walk = q > WK && q < W2; let ux = px + 38, hung = 0, fold = 0, open = mov(q, OP, O2);
        if (!rb && q > A1) { const a = mov(q, A1, A2), b = mov(q, BK, BK + 0.6); px = CAM + lerp(lerp(PXS, HL - 38 + 6, a), PXS + 8, b); ux = CAM + lerp(PXS + 38, HL, a); hung = a; fold = mov(q, FO, FO2); o.walk = (q > A1 && q < A2) || (q > BK && q < BK + 0.6); }
        if (rb) { const a = mov(q, B1, B2); px = CAM + lerp(PXS, HR - 40, a); ux = CAM + lerp(PXS + 38, HR, a); hung = a; o.walk = q > B1 && q < B2; }
        o.px = px; o.ux = ux; o.hung = hung; o.open = open * (1 - fold); o.fold = fold; o.n = T0.filter((x) => q > x).length + ((rb ? q > S7B : q > S7 && q < 1e3) ? 1 : 0); o.last = rb ? S7B : S7; return o;
      };
      const TK5 = [".....#", "....##", "#..##.", "####..", ".##..."];
      /* the umbrella: seven panels side by side, each white until its day is over */
      const brolly = (Q, ux, top, open, n, q, last, ghost) => {
        ux = Math.round(ux); const W = lerp(5, UW, open), H = Math.round(lerp(46, UH, open)), c0 = ghost ? "#E4EBF7" : "#FFFFFF", c1 = ghost ? "#D8F0E6" : MNL, ln = ghost ? "#B9C4DA" : OUTL;
        /* shaft and handle */
        const hy = top + 82; Q.R(ux - 1, top - 4, 3, hy - top + 4, ln); if (!ghost) Q.R(ux, top - 3, 1, hy - top + 2, "#C29468"); const J = [[ux, hy], [ux, hy + 3], [ux + 2, hy + 6], [ux + 6, hy + 6], [ux + 8, hy + 3], [ux + 8, hy + 1]]; J.slice(1).forEach((b, i) => seg1(Q, J[i], b, ln, 3)); if (!ghost) J.slice(1).forEach((b, i) => seg1(Q, J[i], b, "#C29468", 1));
        const edge = (u) => { const v = ((u + 1) / 2) * 7, f = v - Math.floor(v); return -Math.round(Math.sin(f * Math.PI) * 4 * open); };
        let pw = -1; for (let y = 0; y <= H; y++) { const k = open > 0.5 ? Math.sqrt(1 - Math.pow(1 - y / H, 2)) : lerp(y / H, Math.sqrt(1 - Math.pow(1 - y / H, 2)), open * 2) * (y > H - 6 && open < 0.3 ? 0.7 : 1), w = Math.max(1, Math.round(W * k)); let was = -1; for (let x = -w; x <= w; x++) { const u = Math.max(-0.999, Math.min(0.999, x / (w + 0.5))), i = Math.floor(((u + 1) / 2) * 7); if (y > H + edge(u)) { was = -1; continue; } const bot = y >= H + edge(u), rib = was !== -1 && i !== was; Q.R(ux + x, top + y, 1, 1, x === -w || x === w || Math.abs(x) > pw || bot || (rib && open > 0.25) ? ln : i < n ? c1 : c0); was = i; } pw = w; }
        if (ghost) return; Q.R(ux - 1, top - 6, 3, 4, OUTL);
        if (open > 0.9) for (let i = 0; i < Math.min(7, n); i++) { const at0 = i < 6 ? T0[i] : last, k = cl((q - at0) / 0.2), a = ((i + 0.5) / 7) * 2 - 1, x = ux + Math.round(a * W * 0.96) - 3, y = top + H - 14 + Math.round(Math.abs(a) * 3) - Math.round((1 - k) * 4); Q.rows(x, y, TK5, "#3F8F5E"); }
      };
      return pxStage(svg, api, (K, t) => {
        const o = st(t), q = o.q, cam = Math.round(o.cam), { R } = K;
        /* the same painter, moved with the camera */
        const W = pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x - cam, y, w, h, this.fillStyle); } });
        K.vgrad(0, 0, SW, 112, "#DDEBFA", "#F8FBFF", 7); [[40, 12], [150, 8], [270, 14], [372, 9]].forEach(([x, y]) => { const X = Math.round(x - cam * 0.8); [[0, 0, 6], [10, -3, 8], [21, 0, 6]].forEach(([a, b, r]) => pxDisc(K, X + a, y + b, r, "#FFFFFF")); R(X - 5, y + 3, 32, 4, "#FFFFFF"); });
        for (let i = 0; i < 12; i++) { const x = Math.round(66 + i * 30 - cam * 0.9), h = 16 + ((i * 7) % 4) * 6; R(x, 112 - h, 24, h, "#E3E9F6"); for (let j = 112 - h + 4; j < 106; j += 7) for (let m = 3; m < 20; m += 6) R(x + m, j, 3, 4, "#FFFFFF"); }
        R(0, 112, SW, 38, "#E6EBF4"); R(0, 112, SW, 1, "#C3CBDD"); for (let x = -40; x < 460; x += 26) W.R(x, 113, 1, 37, "#D6DEEC"); R(0, 126, SW, 1, "#D6DEEC"); [[70, 140, 20], [160, 131, 16], [236, 144, 22], [330, 132, 14]].forEach(([x, y, w]) => { ell(W, x, y, w, 2, "#CFE2F8"); W.R(x - 6, y - 1, 8, 1, "#FFFFFF"); });
        /* the office with its bright door */
        W.box(-4, 0, 56, 113, "#FFF3D6"); for (let y = 8; y < 112; y += 8) W.R(-3, y, 54, 1, "#F4E3BC"); W.box(8, 44, 34, 69, "#C29468"); W.vgrad(11, 47, 28, 65, "#FFF8E0", "#FFE9A8", 5); W.box(-4, 34, 60, 6, "#B69CFF"); W.R(-3, 35, 58, 1, "#E6DEFF"); poly(W, [[8, 113], [42, 113], [58, 128], [0, 128]], "rgba(255,226,130,0.45)", null); W.box(12, 8, 26, 18, "#DCEEFF"); W.R(24, 9, 2, 16, OUTL);
        /* the stand with its two hooks, on the second screen */
        const S = CAM; W.R(S + 14, 140, 162, 2, SHD); [S + 18, S + 168].forEach((x) => { W.box(x, 96, 6, 45, "#A37853"); W.R(x + 1, 97, 1, 43, "#C29468"); }); W.box(S + 10, 98, 172, 7, "#C29468"); W.R(S + 11, 99, 170, 1, "#DDB98D");
        const hook = (x) => { for (const [c, w] of [[OUTL, 4], ["#8E949E", 2]]) { seg1(W, [x + 4, 104], [x + 4, 117], c, w); seg1(W, [x + 4, 117], [x + 11, 117], c, w); seg1(W, [x + 11, 117], [x + 11, 112], c, w); } }; const drawHooks = () => { hook(S + HL); hook(S + HR); };
        /* the till beside the second hook */
        { const x = S + 174, on = o.rb && q > SL - 0.2; W.box(x, 112, 24, 28, "#A9BEFF"); W.R(x + 1, 113, 22, 1, "#DCE6FF"); W.R(x + 8, 124, 8, 2, OUTL); W.box(x - 1, 92, 26, 21, "#D9DCE4"); W.R(x, 93, 24, 1, "#FFFFFF"); W.box(x + 3, 96, 18, 6, on ? MNL : "#EAF6FF"); [[4, 105], [9, 105], [14, 105], [4, 109], [9, 109], [14, 109]].forEach(([a, b]) => W.R(x + a, b, 4, 2, on && a === 14 ? MNT : "#8E949E"));
          const k = o.rb ? run1(q, SL, SL2) : 0, h = Math.round(k * 22); if (h > 0) { W.box(x + 5, 93 - h, 14, h, "#FFFFFF"); for (let y = 93 - h + 4, i = 0; y < 90; y += 4, i++) W.R(x + 8, y, i % 2 ? 5 : 8, 1, "#A9BEE8"); } W.R(x + 4, 91, 16, 2, OUTL); }
        /* the first outcome stays as a pale picture after the wind back */
        if (o.rb) { const g = cl((t - R2) / 0.4); if (g > 0.5) brolly(W, S + HL, UY, 0, 7, 0, 0, 1); }
        /* rain: soft blue, held off by the open umbrella and by the porch */
        const lite = !o.rb && q > FO ? mov(q, FO, FO2) : 0; for (let i = 0; i < 64; i++) { if (lite > 0 && i % 4 > 0 && (i % 4) * 0.33 < lite * 1.1) continue; const x = (i * 53 + Math.floor(i / 7) * 11) % 205, sp = 62 + (i % 5) * 9, y = ((t * sp + i * 37) % 170) - 14, wx = x + cam; if (wx < 56 && y > 30) continue; const u = (wx - o.ux) / (UW * o.open + 0.01); if (o.open > 0.3 && Math.abs(u) < 1 && y > UY - 3 + UH * (1 - Math.sqrt(1 - u * u))) continue; if (o.rb && wx > S + 170 && y > 60) continue; R(x, y, 1, 5, "#8FC3F7"); R(x, y + 3, 1, 2, "#6FA8E4"); }
        /* winding back: pale stripes behind everybody */
        if (t >= RW && t < R2) for (let y = (Math.floor(t * 14) % 3) * 7; y < SH; y += 21) R(0, y, SW, 2, "rgba(255,255,255,0.8)");
        /* the friend at the door */
        const wv = q > H2 + 0.4 && q < WK + 0.6, fx = lerp(6, 34, mov(q, FR, F2)); if (cam < 90 && q > FR - 0.2) { const y = PY - (q > FR && q < F2 ? Math.floor(q * 8) % 2 : 0); W.R(fx + 2, FT, 34, 2, SHD); fig(W, PAL, Math.round(fx), y, 1); }
        /* the person */
        const px = Math.round(o.px), back = t >= RW && t < R2, bob = o.walk ? Math.floor(t * (back ? 14 : 8)) % 2 : 0, py = PY - bob, face = q < H2 ? -1 : q < A1 ? 1 : o.rb ? 1 : q < BK ? -1 : 1; W.R(px + 2, FT, 34, 2, SHD); const shaft = [o.ux, UY + 74], held = mov(q, HD, H2);
        const beh = o.hung > 0.5; if (beh) { drawHooks(); }
        fig(W, YOU, px, py, face, q > 6.2 && q < A1 + 0.2 ? 1 : 0); if (!beh) drawHooks();
        const wet = q < OP; if (wet) [[-3, 6], [38, 10], [8, -5], [28, -4]].forEach(([a, b], i) => { const z = Math.floor(t * 6 + i) % 3; if (z < 2) W.R(px + a, py + b - z, 2, 1, "#6FA8E4"); });
        if (held <= 0) { if (q > F2 - 0.3) { const k = mov(q, F2 - 0.3, HD - 0.05); armW(W, PAL, [fx + 31, PY + 45], [lerp(fx + 36, fx + 44, k), lerp(PY + 54, PY + 44, k)]); foldU(W, lerp(fx + 36, fx + 44, k), lerp(PY + 54, PY + 44, k)); hand(W, PAL, [lerp(fx + 36, fx + 44, k), lerp(PY + 54, PY + 44, k)]); } armW(W, YOU, [px + 5, py + 45], [lerp(px, px - 3, mov(q, HD - 0.3, HD)), lerp(py + 54, py + 43, mov(q, HD - 0.3, HD))]); armW(W, YOU, [px + 31, py + 45], [px + 36, py + 54]); }
        else {
          if (cam < 90) armW(W, PAL, [fx + 31, PY + 45], wv ? [fx + 40, PY + 24 + (Math.floor(t * 6) % 2 ? 3 : 0)] : [fx + 36, PY + 54]);
          const go2 = o.hung >= 1 && ((!o.rb && q > S7 - 0.3) || (o.rb && q > B2 + 0.2)), hp = [lerp(px - 3, o.ux, held), lerp(py + 43, UY + 74, held)], rel = o.hung >= 1 ? (o.rb ? 0 : mov(q, S7 - 0.4, S7)) : 0;
          if (o.open <= 0.02 && q < OP) { foldU(W, hp[0], hp[1]); } else brolly(W, o.ux, UY - (o.hung > 0 ? 0 : bob), Math.max(o.open, q < FO ? 0.04 : 0), o.n, q, o.last);
          const early = held < 0.6, near = early ? [px + 5, py + 45] : [px + 31, py + 45]; if (early) armW(W, YOU, [px + 31, py + 45], [px + 36, py + 54]); armW(W, YOU, near, rel > 0 ? [lerp(o.ux, px + 36, rel), lerp(UY + 74, py + 54, rel)] : hp); if (o.hung > 0.5) { hookFront(o.rb ? HR : HL); } if (!early) armW(W, YOU, [px + 5, py + 45], [px, py + 54]);
        }
        function hookFront(x) { for (const [c, w] of [[OUTL, 4], ["#8E949E", 2]]) { seg1(W, [S + x + 11, 117], [S + x + 11, 112], c, w); } }
        /* a closed umbrella carried in the hand, tip up */
        function foldU(Q, x, y) { x = Math.round(x); y = Math.round(y); poly(Q, [[x, y - 40], [x + 5, y - 8], [x, y - 4], [x - 5, y - 8]], "#FFFFFF"); seg1(Q, [x, y - 38], [x - 1, y - 6], "#C3CBDD"); Q.R(x - 1, y - 44, 3, 5, OUTL); Q.R(x - 1, y - 4, 3, 14, OUTL); Q.R(x, y - 4, 1, 13, "#C29468"); Q.R(x, y + 9, 6, 3, OUTL); Q.R(x + 4, y + 6, 3, 4, OUTL); }
        /* winding back: two arrows to the left */
        if (back) [132, 148].forEach((x) => { poly(K, [[x, 133], [x + 14, 123], [x + 14, 143]], BLU); });
      }, (g) => {
        const A = mpl(g, L.pass, { size: 20, fill: PYL }).g, B = mpl(g, L.week, { size: 20, fill: MNL }).g, C = mpl(g, L.cancel, { size: 19, fill: "#FFFFFF" }).g, D = mpl(g, L.renew, { size: 19, fill: PYL }).g;
        return (t) => { const o = st(t), q = o.q; popPut(A, t, HD - 0.1, 212, 252); if (q > WK) see(A, 0); popPut(B, t, T0[0] - 0.2, Math.round(o.ux - o.cam) * 4, 58); popPut(C, t, FO2 + 0.05, 176, 574); popPut(D, t, SL + 0.3, 640, 574); };
      });
    },
  };

  SC.cups = {
    dur: 13.8, still: 13.2,
    build(svg, api) {
      const L = { flask: "$20 a month", cup: "$0.12 a question", top: "about 166 questions" };
      /* 166 cups in four stacks: 42 and 42 in front, 41 and 41 one step behind. A rim is 2 pixels, so every stack and the lid of the flask end on row TOP */
      const N = 166, PIT = 2, BODY = 12, BASE = 142, TOP = BASE - BODY - 41 * PIT, SX = [109, 81, 95, 67], SB = [BASE, BASE, BASE - PIT, BASE - PIT];
      const IN = 0.8, PUT = 1.3, P2 = 1.7, CO = 2, C2 = 2.5, LV = 2.9, LD = 3.5, T0 = 3.6, T1 = 9.3, HOP = 9.7, H2 = 10.3, LB = 10.5, CALM = 11.6;
      const LX = 134, arr = (i) => (i === 0 ? P2 : T0 + (T1 - T0) * Math.pow(i / (N - 1), 0.5)), slot = (i) => [SX[i % 4], SB[i % 4] - Math.floor(i / 4) * PIT], TINT = ["#FFFFFF", "#EAF6FF"];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 118, "#EEF8F2", "#FBFEFC", "#D9EDE2"); pane(K, 154, 54, 38, 30);
        /* a door behind the flask, as tall as the flask */
        box(4, TOP - 4, 36, 123 - TOP, "#C29468"); box(7, TOP - 1, 30, 120 - TOP, "#DDB98D"); box(11, TOP + 5, 22, 20, "#EAF6FF"); R(9, 92, 2, 4, OUTL);
        /* the steel flask */
        const fx = 16, fw = 38; R(fx - 1, 143, fw + 6, 2, SHD); box(fx, TOP + 18, fw, BASE - TOP - 17, "#C3CAD8"); R(fx + 1, TOP + 19, 5, BASE - TOP - 19, "#EEF2F8"); R(fx + 8, TOP + 19, 2, BASE - TOP - 19, "#DDE3EE"); R(fx + fw - 7, TOP + 19, 6, BASE - TOP - 19, "#A3ACBF"); box(fx + 2, TOP + 13, fw - 4, 6, "#8E98AE"); rbox(fx + 3, TOP, fw - 6, 14, "#7FD8AE"); R(fx + 4, TOP + 1, fw - 8, 1, "#BFF0D8"); R(fx + 5, TOP + 3, 3, 9, "#BFF0D8"); R(fx + fw - 8, TOP + 2, 4, 11, "#5FC296"); box(fx, BASE - 6, fw, 7, "#8E98AE"); [[TOP + 34, 1], [TOP + 60, 1]].forEach(([y]) => R(fx + 1, y, fw - 2, 1, "#A3ACBF"));
        /* the ladder rolls in */
        const lx = Math.round(lerp(210, LX, mov(t, LV, LD))); if (lx < 205) { [lx - 15, lx + 12].forEach((x) => { box(x, TOP - 6, 4, BASE - TOP + 7, "#DDB98D"); }); for (let y = TOP + 1; y < BASE - 3; y += 9) box(lx - 13, y, 27, 4, "#C29468"); R(lx - 16, 143, 36, 2, SHD); }
        /* cups at rest: the back stacks first, one body and then a rim for every cup */
        const cup = (x, f, c = TINT[0]) => { x = Math.round(x); f = Math.round(f); poly(K, [[x - 6, f - BODY + 2], [x + 6, f - BODY + 2], [x + 4, f], [x - 4, f]], c); R(x - 2, f - 6, 5, 3, MNT); rbox(x - 7, f - BODY, 15, 3, "#FFFFFF"); };
        const cnt = [0, 0, 0, 0]; for (let i = 0; i < N; i++) if (t >= arr(i)) cnt[i % 4]++;
        [2, 3, 0, 1].forEach((s) => { const n = cnt[s], x = SX[s], b = SB[s]; if (!n) return; if (s < 2) R(x - 7, 143, 17, 2, SHD); cup(x, b); for (let j = 1; j < n; j++) { const y = b - BODY - j * PIT; R(x - 6, y, 13, 1, OUTL); R(x - 5, y, 11, 1, "#FFFFFF"); R(x - 5, y + 1, 11, 1, OUTL); R(x - 4, y + 1, 9, 1, "#A9BBD2"); } if (n > 1) { const y = b - BODY - (n - 1) * PIT; R(x - 6, y, 13, 1, OUTL); } });
        /* cups in the air */
        for (let i = 1; i < N; i++) { const a = arr(i), k = (t - (a - 0.5)) / 0.5; if (k <= 0 || k >= 1) continue; const [x, f] = slot(i), q = qb([210, 40 + ((i * 17) % 50)], [150 + ((i * 7) % 20), -14 + ((i * 5) % 16)], [x, f], k); cup(q[0], q[1]); }
        /* the agent */
        const pr = cl((t - T0) / (T1 - T0)), hgt = (N - 1) * pr * pr / 4 * PIT, up = Math.max(0, hgt - 6), climb = t > LD + 0.3 && t < HOP; const sit = t >= H2, SEAT = TOP + 5, CX = 74;
        let cx = t < IN ? lerp(178, 90, run1(t, -0.6, IN)) : t < LV ? 90 : lerp(90, LX, mov(t, LV, LD)), f = 142, step = t < IN || (t > LV && t < LD) ? ft(t, 1, 8) : 0; if (climb || (t >= LD + 0.3 && t < HOP)) { f = 142 - Math.min(up + 4, 142 - TOP - 12); step = t < T1 ? ft(t, 1, 6 + pr * 6) : 0; } if (t >= HOP) { const k = run1(t, HOP, H2), a = 142 - Math.min(up + 4, 142 - TOP - 12), q = qb([LX, a], [104, TOP - 8], [CX, SEAT], io(k)); cx = q[0]; f = q[1]; }
        
        const c0 = [cx + 13, f - 12], down = mov(t, PUT, P2), coin = mov(t, P2 + 0.05, CO); let aR, aL; if (t < P2) aR = [lerp(cx + 15, SX[0] - 8, down), lerp(f - 14, 137, down)]; else if (t < LV) { const k = mov(t, C2, LV); aR = [lerp(lerp(SX[0] - 8, SX[0] - 1, coin), cx + 13, k), lerp(lerp(137, 118, coin), f - 8, k)]; }
        if (climb) { const w = Math.floor(t * (6 + pr * 6)) % 2; aL = [cx - 14, f - 18 - (w ? 8 : 0)]; aR = [cx + 14, f - 18 - (w ? 0 : 8)]; } if (sit) { aL = [48, TOP - 2]; aR = [cx + 14, TOP - 2]; }
        robo(K, cx, f, SK, { d: t < P2 ? 2 : t < LV ? 2 : climb ? -2 : t > LB + 0.4 ? -2 : 0, up: climb ? 1 : 0, unsure: sit && t < CALM, happy: sit && t >= CALM, step, aL, aR });
        if (sit && t < CALM + 0.3) [[-20, -22, 0], [19, -14, 1]].forEach(([a, b, i]) => { const k = ((t * 1.5 + i * 0.5) % 1), r = Math.round(1 + k * 2); pxDisc(K, Math.round(cx + a + (a > 0 ? k * 5 : -k * 5)), Math.round(f + b - k * 6), r + 1, "#C3D3E6"); pxDisc(K, Math.round(cx + a + (a > 0 ? k * 5 : -k * 5)), Math.round(f + b - k * 6), r, "#FFFFFF"); });
        /* the first cup in its hand, then one coin */
        if (t < P2) { const x = lerp(cx + 22, SX[0], down), y = lerp(f - 9, BASE, down); cup(x, y); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 2, SK.l); }
        else if (t < C2) { const k = run1(t, CO + 0.1, C2 - 0.05), y = Math.round(lerp(120, 131, k * k)); if (k < 1 && coin > 0.3) { pxDisc(K, SX[0], y, 4, OUTL); pxDisc(K, SX[0], y, 3, "#FFE08C"); R(SX[0] - 1, y - 1, 1, 3, "#FFF6D6"); } if (y > 126) cup(SX[0], BASE); }
        if (t > C2 - 0.05 && t < C2 + 0.35) [[-10, 0], [9, -1], [-6, -5], [6, -6]].forEach(([a, b]) => R(SX[0] + a, 128 + b, 2, 2, "#E3B93E"));
      }, (g) => {
        const A = mpl(g, L.flask, { size: 20, fill: "#FFFFFF" }).g, B = mpl(g, L.cup, { size: 19, fill: PYL }).g, C = mpl(g, L.top, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, 0.35, 140, 412); popPut(B, t, C2, lerp(590, 696, mov(t, LV, LD)), 540); popPut(C, t, LB, 548, 84); };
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
