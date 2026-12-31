/* Bright coded scenes for "What Is T3 Code?". Vanilla JS, no library.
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
  const lawn = (K, W, H, h, sx = 40) => { K.vgrad(0, 0, W, h, "#C6E9FF", "#F6FCFF", 6); sunC(K, sx, 18, 9); [[W * 0.2, 60, 12], [W * 0.62, 80, 15], [W * 0.95, 50, 11]].forEach(([x, a, b]) => ell(K, Math.round(x), h + 3, a, b, "#D5F2DF")); K.R(0, h, W, H - h, "#C6EED2"); K.R(0, h, W, 1, "#A9DDBB"); for (let i = 0; i < W * (H - h) / 420; i++) { const x = (i * 67 + 13) % W, y = h + 6 + ((i * 37) % Math.max(1, H - h - 8)); K.R(x, y, 1, 2, "#A3DAB6"); K.R(x + 2, y - 1, 1, 3, "#A3DAB6"); } };
  /* the office cat, walking. x is the middle of its body, k the way it goes, s the step */
  const catW = (K, x, f, k = 1, o = {}) => { x = Math.round(x); f = Math.round(f); const { s = 0, wide = 0, up = 0, d = 0, paw = 0 } = o, C = CATC, T = spline([[x - k * 10, f - 12], [x - k * 17, f - 14], [x - k * 18, f - 22], [x - k * 14, f - 26]]); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 5) % 3 === 2 ? C.s : C.b));
    [[-9, 0], [-4, 1], [4, 1], [9, 0]].forEach(([a, q], i) => { const l = s && Math.floor(s) % 2 === q ? 2 : paw && i === 3 ? paw : 0; K.rbox(x + k * a - 2, f - 7 - l, 5, 7, i % 3 ? C.s : C.b); K.R(x + k * a - 1, f - 3 - l, 3, 2, C.w); });
    lump(K, [[x, f - 11, 12, 5]], C.b); [-6, -1, 4].forEach((a) => K.R(x + a, f - 16, 2, 5, C.s)); const hx = x + k * 12, hy = f - 18 - up; [-1, 1].forEach((q) => poly(K, [[hx + q * 8, hy - 3], [hx + q * 7, hy - 12], [hx + q * 2, hy - 7]], C.b)); lump(K, [[hx, hy, 9, 7]], C.b); [-3, 0, 3].forEach((a) => K.R(hx + a, hy - 7, 1, 3, C.s)); ell(K, hx + d, hy + 4, 4, 2, C.w); K.R(hx - 1 + d, hy + 2, 2, 1, C.n); [-5, 3].forEach((a) => { if (wide) { K.R(hx + a + d - 1, hy - 3, 4, 4, "#FFFFFF"); K.R(hx + a + d, hy - 2, 2, 3, OUTL); } else { K.R(hx + a + d - 1, hy - 1, 4, 1, OUTL); K.R(hx + a + d, hy, 2, 2, OUTL); } }); };
  /* an agent of any size, with lines as thin as everywhere: s 1 is 27 wide and 47 high */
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
  /* one hand of such an agent, on top of what it holds */
  const paw1 = (K, h, s, C = SK) => { const q = Math.max(2, Math.round(3 * s)); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q - 1, C.l); };
  /* one arm of such an agent, drawn by hand */
  const armB = (K, cx, f, s, k, e, h, C = SK) => { const r = (v) => Math.round(v * s), w1 = Math.max(1, r(3)), q = [Math.round(cx) + k * r(9), Math.round(f) - r(15)]; [[OUTL, w1 + 2], [C.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); paw1(K, h, s, C); };
  /* a label that pops up, hidden while it is still a dot; off lets it go again */
  const popQ = (g, t, a, x, y, off = 1e9) => { const k = t < off ? pop(t, a) : 1 - cl((t - off) / 0.25); see(g, k > 0.25 ? 1 : 0); put(g, x * 4, y * 4, k || 0.01, k || 0.01); };
  wear("phyM", "phyllis", { 13: "#A9C6F0", 14: "#DCEEFF", 15: "#7FA6E0" });
  /* the apron of the shop owner, over the clothes */
  const apron = (K, x, y, c = "#FFFFFF") => { x = Math.round(x); y = Math.round(y); seg1(K, [x + 12, y + 41], [x + 12, y + 47], OUTL, 3); seg1(K, [x + 24, y + 41], [x + 24, y + 47], OUTL, 3); seg1(K, [x + 12, y + 41], [x + 12, y + 47], c, 1); seg1(K, [x + 24, y + 41], [x + 24, y + 47], c, 1); K.rbox(x + 8, y + 46, 21, 20, c); K.R(x + 9, y + 47, 19, 1, "#FFFFFF"); K.rbox(x + 12, y + 55, 13, 6, "#7FD8AE"); };
  /* a little shop front on wheels: (x, f) is the lower left corner of the wall, w wide and h high, all in lines and flat colors */
  const stripes = (K, x, y, w, h, a, b, n) => { const s = w / n; for (let i = 0; i < n; i++) K.rbox(Math.round(x + i * s), y, Math.round(x + (i + 1) * s) - Math.round(x + i * s) + 1, h, i % 2 ? b : a); for (let i = 0; i < n; i++) ell(K, Math.round(x + (i + 0.5) * s), y + h - 1, Math.round(s / 2) - 1, 2, i % 2 ? b : a); };
  const ring = (K, cx, cy, r, w, c) => { for (let y = -r; y <= r; y++) { const a = Math.round(Math.sqrt(Math.max(0, (r + 0.4) ** 2 - y * y))), q = r - w, b = Math.abs(y) > q ? -1 : Math.round(Math.sqrt(Math.max(0, (q + 0.4) ** 2 - y * y))); if (b < 0) K.R(cx - a, cy + y, a * 2 + 1, 1, c); else { K.R(cx - a, cy + y, a - b, 1, c); K.R(cx + b + 1, cy + y, a - b, 1, c); } } };
  /* a path of key times: [time, a, b, ..], eased between them */
  const kfE = (t, q) => { if (t <= q[0][0]) return q[0].slice(1); for (let i = 0; i + 1 < q.length; i++) if (t < q[i + 1][0]) { const u = io(run1(t, q[i][0], q[i + 1][0])); return q[i].slice(1).map((v, j) => lerp(v, q[i + 1][j + 1], u)); } return q[q.length - 1].slice(1); };
  const goesK = (t, q) => { for (let i = 0; i + 1 < q.length; i++) if (t >= q[i][0] && t < q[i + 1][0]) return Math.abs(q[i][1] - q[i + 1][1]) + Math.abs(q[i][2] - q[i + 1][2]) > 3 ? 1 : 0; return 0; };
  /* a teapot; f is where it stands */
  const teapot = (K, x, f) => { x = Math.round(x); f = Math.round(f); ring(K, x + 8, f - 6, 4, 1, OUTL); seg1(K, [x - 5, f - 4], [x - 12, f - 10], OUTL, 4); seg1(K, [x - 5, f - 4], [x - 12, f - 10], "#7FD8AE", 2); lump(K, [[x, f - 6, 7, 5]], "#7FD8AE"); K.R(x - 4, f - 10, 6, 1, "#D3F6E5"); K.R(x - 5, f - 5, 11, 2, "#FFFFFF"); K.rbox(x - 4, f - 13, 9, 3, "#5FC296"); K.rbox(x - 1, f - 15, 3, 3, YLW); };
  /* the same person from behind: hair where the face is */
  const backOf = (key, from) => { CAST[key] = { r: CAST[from].r.map((q, j) => (j < 18 ? q.replace(/[^.abcd]/g, "b") : q)), p: CAST[from].p }; };
  backOf("kelLb", "kelL");
  /* a thin limb with a glove or a shoe at its end */
  const hose = (K, a, e, h, glove = 1) => { seg1(K, a, e, OUTL, 2); seg1(K, e, h, OUTL, 2); if (glove) { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, "#FFFFFF"); } };
  /* a lunch box; (x, y) is the hand that carries it */
  const lunch = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); K.R(x - 3, y, 7, 1, OUTL); K.R(x - 3, y, 1, 4, OUTL); K.R(x + 3, y, 1, 4, OUTL); K.rbox(x - 7, y + 3, 15, 10, c); K.R(x - 6, y + 4, 13, 1, "#FFFFFF"); K.R(x - 6, y + 7, 13, 1, OUTL); K.rbox(x - 1, y + 6, 3, 3, YLW); };
  /* two eyes and a mouth */
  const faceE = (K, x, y, o = {}) => { const { d = 0, happy = 0, g = 4 } = o; x = Math.round(x); y = Math.round(y); [-g, g - 1].forEach((a) => { if (happy) { K.P(x + a - 1 + d, y + 1, OUTL); K.R(x + a + d, y, 2, 1, OUTL); K.P(x + a + 2 + d, y + 1, OUTL); } else { K.R(x + a - 1 + d, y - 1, 4, 4, "#FFFFFF"); K.R(x + a + d + (d > 0 ? 1 : 0), y - 1, 2, 4, OUTL); } }); K.R(x - 1 + d, y + 5, 4, 1, OUTL); K.P(x - 2 + d, y + 4, OUTL); K.P(x + 3 + d, y + 4, OUTL); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What Is T3 Code?", (K, t) => {
        const { R, P, rbox } = K, w4 = (Math.PI * 2 * t) / 4, sw = Math.sin(w4), MN = "#7FD8AE", ML = "#BFF0D8", MD = "#5FC296", G = 140;
        K.vgrad(0, 0, 180 * 2, 112, "#BFE6FF", "#F6FCFF", 7); sunC(K, 28, 26, 12); cloudS(K, 78, 22); cloudS(K, 116, 40); [[20, 70, 15], [110, 90, 20], [250, 120, 24]].forEach(([x, a, b]) => ell(K, x, 116, a, b, "#D2F1DC")); R(0, 112, 320, 14, "#C6EED2"); R(0, 124, 320, 3, "#FFFFFF"); R(0, 127, 320, 53, "#E3E8F1"); R(0, 127, 320, 1, "#C3CCDA"); for (let x = 6; x < 320; x += 34) R(x, 134, 16, 2, "#FFFFFF");
        /* the bus: a big mint body, cut off at the right edge */
        ell(K, 236, G, 110, 2, SHD);
        poly(K, [[176, 30], [180, 23], [188, 19], [330, 19], [330, 119], [176, 119]], MN); R(182, 21, 140, 7, "#FFFFFF"); R(180, 28, 140, 1, OUTL); R(178, 30, 142, 2, ML); R(177, 100, 143, 6, "#FFFFFF"); R(177, 99, 143, 1, MD); R(177, 106, 143, 1, MD); [[244, 100]].forEach(() => 0);
        /* the open driver's window with the person at the wheel */
        const n = "phyM", X = 199, Y = 35; rbox(184, 33, 57, 60, "#FFFFFF"); K.vgrad(187, 36, 51, 54, "#DDF1FF", "#F8FCFF", 4); { const C = clip(K, 187, 34, 238, 90); C.rbox(229, 60, 14, 40, "#CDB8FF"); bust(C, n, X, Y + (sw > 0.4 ? 1 : 0), { d: -1, smile: 1 }); }
        [[249, 0], [289, 1]].forEach(([x]) => { rbox(x, 33, 34, 36, "#FFFFFF"); K.vgrad(x + 3, 36, 28, 30, "#CFEAFB", "#F4FBFF", 4); K.rbox(x + 12, 52, 16, 14, "#CDB8FF"); seg1(K, [x + 5, 56], [x + 16, 38], "#FFFFFF", 2); }); R(252, 78, 60, 2, ML);
        /* the steering wheel, both hands on it */
        seg1(K, [192, 82], [200, 93], OUTL, 3); lump(K, [[192, 80, 4, 11]], "#5B6780"); ell(K, 192, 80, 2, 8, "#DDF1FF"); arm2(K, n, [X + 31, Y + 46], [X + 22, Y + 56], [196, 87]); arm2(K, n, [X + 5, Y + 46], [X + 1, Y + 48], [193, 72]);  rbox(184, 91, 57, 5, "#FFFFFF");
        /* the nose of the bus: open, clean and empty, only a cushion */
        rbox(130, 78, 48, 41, MN); R(131, 79, 46, 1, ML); rbox(138, 81, 38, 33, "#FFFFFF"); K.vgrad(139, 82, 36, 31, "#E8F4FF", "#FFFFFF", 4); R(139, 82, 36, 2, "#C9DDF2"); R(139, 82, 2, 31, "#D8E8F7");
        poly(K, [[143, 104], [147, 102], [168, 102], [172, 104], [171, 108], [172, 112], [168, 113], [147, 113], [143, 112], [144, 108]], "#CDB8FF"); R(148, 104, 18, 1, "#F1EBFF"); [[142, 104], [173, 104], [142, 112], [173, 112]].forEach(([x, y]) => { pxDisc(K, x, y, 2, OUTL); pxDisc(K, x, y, 1, YLW); }); R(156, 107, 3, 2, "#A58BEF");
        R(131, 100, 6, 5, "#FFFFFF"); pxDisc(K, 131, 93, 5, OUTL); pxDisc(K, 131, 93, 4, YLW); pxDisc(K, 130, 92, 2, YLL); rbox(111, 114, 69, 7, "#DDE4EE"); R(112, 115, 67, 1, "#FFFFFF");
        /* the lid stands wide open, held by a thin rod */
        seg1(K, [172, 81], [160, 58], OUTL, 1); poly(K, [[178, 79], [172, 81], [147, 43], [150, 38], [155, 38]], MN); seg1(K, [153, 41], [174, 74], ML, 1); [[176, 79]].forEach(([x, y]) => { pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, "#FFFFFF"); });
        /* wheels */
        [[192, 126], [290, 126]].forEach(([x, y]) => { pxDisc(K, x, y, 16, OUTL); pxDisc(K, x, y, 13, "#5B6780"); pxDisc(K, x, y, 8, OUTL); pxDisc(K, x, y, 7, "#FFFFFF"); pxDisc(K, x, y, 3, "#C3CCDA"); });
        /* the cat lies on the edge of the lid and looks down into the hole */
        { const C = CATC, x = 151, y = 29, tl = spline([[172, 26], [180, 22], [181, 12], [186 + sw * 2, 7]]); tl.forEach((p) => R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); lump(K, [[166, 29, 12, 7]], C.b); tl.forEach((p, i) => R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 5) % 3 === 2 ? C.s : C.b)); [163, 168, 173].forEach((a) => R(a, 22, 2, 5, C.s)); [-1, 1].forEach((k) => poly(K, [[x + k * 9, y - 3], [x + k * 8, y - 13], [x + k * 2, y - 8]], C.b)); lump(K, [[x, y, 10, 8]], C.b); [-3, 0, 3].forEach((a) => R(x + a, y - 8, 1, 4, C.s)); [-6, 2].forEach((a) => { rbox(x + a - 1, y - 4, 6, 6, "#FFFFFF"); R(x + a, y - 1, 3, 2, OUTL); }); ell(K, x - 1, y + 5, 4, 2, C.w); R(x - 2, y + 3, 2, 1, C.n); [[146, 40], [157, 40]].forEach(([a, b]) => lump(K, [[a, b, 3, 4]], C.w)); }
        /* the engines, each with its own lunch box */
        eng(K, 1, 88, G, { d: 2, ph: 0.6 }); eng(K, 2, 53, G, { d: 2, ph: 1.7 }); eng(K, 3, 19, G, { d: 2, ph: 2.9 }); lunch(K, 138, G - 12, "#8FC3F7");
        eng(K, 0, 122, 116, { climb: 1, d: 0, ph: 0 });
        function eng(Q, k, x, f, o = {}) {
          const y0 = Math.round(Math.max(0, Math.sin(w4 * 2 + (o.ph || 0))) * 1.4), B = f - (o.climb ? 8 : 13) - y0, { d = 0, climb = 0 } = o, r = Q.rbox, C = ["#FFE08C", "#8FC3F7", "#CDB8FF", "#F7C6DD", "#FFFFFF"][k], D = ["#DDBF3A", "#6FA3DC", "#A58BEF", "#DE9FBE", "#C3CCDA"][k], sh = (a, q) => { lump(Q, [[a, q - 2, 4, 1]], ["#6C8EF5", "#FFDF45", "#7FD8AE", "#6C8EF5", "#B69CFF"][k]); };
          if (!climb) { ell(Q, x, f, 12, 1, SHD); [-5, 5].forEach((a) => { seg1(Q, [x + a, B - 1], [x + a, f - 3], OUTL, 2); sh(x + a - 0 + 1, f); }); } else { seg1(Q, [x - 5, B - 1], [x - 5, f - 3], OUTL, 2); sh(x - 4, f); hose(Q, [x + 6, B - 2], [x + 15, B - 8], [x + 20, B - 3], 0); sh(x + 21, B - 0); }
          const lunchC = ["#8FC3F7", "#CDB8FF", "#FFE08C", "#7FD8AE", "#8FC3F7"][k];
          if (k === 0) { [-6, 0, 6].forEach((a) => { Q.R(x + a, B - 32, 2, 4, OUTL); r(x + a - 1, B - 29, 4, 5, "#FFFFFF"); }); r(x - 11, B - 25, 23, 9, "#C3CCDA"); [-23, -21, -19].forEach((v) => Q.R(x - 10, B + v, 21, 1, "#FFFFFF")); r(x - 10, B - 18, 21, 18, C); Q.R(x - 9, B - 17, 19, 1, YLL); faceE(Q, x, B - 11, { d, happy: 1 }); }
          if (k === 1) { r(x + 5, B - 31, 6, 12, "#DDE4EE"); r(x + 4, B - 33, 8, 3, "#FFFFFF"); lump(Q, [[x, B - 11, 12, 12]], C); ell(Q, x, B - 11, 9, 9, D); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + t * 0.8; seg1(Q, [x, B - 11], [x + Math.cos(a) * 8, B - 11 + Math.sin(a) * 8], "#BFE0FA", 2); } pxDisc(Q, x, B - 11, 7, OUTL); pxDisc(Q, x, B - 11, 6, "#EAF6FF"); faceE(Q, x, B - 13, { d: 1, g: 3 }); }
          if (k === 2) { Q.R(x, B - 41, 2, 5, OUTL); r(x - 2, B - 38, 6, 5, "#FFFFFF"); [0, 4, 8, 12].forEach((v) => r(x - 10, B - 34 + v, 21, 4, v % 8 ? "#E6DEFF" : "#CDB8FF")); r(x - 7, B - 18, 15, 18, C); Q.R(x - 6, B - 17, 13, 1, "#F1EBFF"); faceE(Q, x, B - 12, { d: 1, g: 3 }); }
          if (k === 3) { [-1, 1].forEach((q) => { const u = (a, b) => [x + q * a, B - b]; poly(Q, [u(1, 15), u(9, 32), u(17, 28), u(10, 12)], C); [[3, 19, 11, 15], [5, 23, 13, 19], [7, 27, 15, 23]].forEach(([a, b, c, e]) => seg1(Q, u(a, b), u(c, e), D, 1)); poly(Q, [u(11, 32), u(15, 30), u(17, 34), u(13, 36)], "#FFFFFF"); }); r(x - 10, B - 17, 21, 17, C); Q.R(x - 9, B - 16, 19, 1, "#FFEAF3"); faceE(Q, x, B - 11, { d, g: 4 }); }
          if (k === 4) { const p = Math.abs(Math.cos(t * 3)); Q.R(x, B - 25, 2, 7, OUTL); lump(Q, [[x - 3 - 5 * p, B - 25, 1 + 5 * p, 1], [x + 4 + 5 * p, B - 25, 1 + 5 * p, 1]], "#7FD8AE"); lump(Q, [[x, B - 9, 9, 9]], C); r(x - 9, B - 13 - 4, 19, 4, D); faceE(Q, x, B - 9, { d, g: 3 }); }
          /* arms */
          if (climb) { hose(Q, [x - 10, B - 9], [x - 17, B - 12], [x - 15 + Math.round(sw * 2), B - 25]); hose(Q, [x + 10, B - 9], [x + 14, B - 4], [x + 12, B + 1]); }
          else { const w = k === 1 ? 11 : k === 2 ? 7 : 10, yh = B - 1; lunch(Q, x + w + 4, yh, lunchC); hose(Q, [x + w - 1, B - 9], [x + w + 5, B - 7], [x + w + 4, yh]); hose(Q, [x - w + 1, B - 9], [x - w - 3, B - 6], [x - w - 3, B - 1]); }
        }
      }, () => () => {});
    },
  };
  SC.potluck = {
    dur: 22.6, still: 21.2,
    build(svg, api) {
      const n = "oscB", TB = 92, TF = 108, DY = 105, AF = 96, X = 164, Y = 60, RO = 0.3, RO1 = 1.9, CL = 2, CL1 = 2.7, LA = 3.7, GO = 2.9, PL = 3.6, PL1 = 5, BE = 5.3, BE1 = 6.5, AG = 6.5, LB = 8.2, LI = 10.4, LI1 = 10.8, LD = 11.9, LD1 = 12.3, PE = 10.9, PE1 = 12.2, SI = 12.5, HOP = 12.9, EAT = 14, ND = 16.6, JU = 15.6, JU1 = 17.8, PO = 18, PO1 = 19.2, CA = 19.7, CA1 = 20.1;
      const SL = [140, 119, 97, 76], KN = [2, 3, 1, 0], MN = "#7FD8AE";
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, roll = Math.round((1 - mov(t, RO, RO1)) * 176), cloth = mov(t, CL, CL1), wob = t > LI ? Math.sin((t - LI) * 13) * 2.4 * Math.max(0.25, 1 - (t - LI) / 5) : 0;
        /* a sunny roof with a view */
        K.vgrad(0, 0, 200, 92, "#BFE6FF", "#F6FCFF", 7); sunC(K, 24, 22, 10); cloudS(K, 68, 20); cloudS(K, 170, 30); [[0, 66, 22], [26, 74, 16], [48, 58, 18], [78, 72, 22], [108, 64, 16], [130, 76, 20], [156, 60, 18], [180, 70, 22]].forEach(([x, y, w], i) => { const c = ["#D3E2F5", "#DDE8F8", "#CFE9E3"][i % 3]; R(x, y, w, 24, c); for (let a = x + 3; a < x + w - 3; a += 5) for (let b = y + 4; b < 86; b += 6) R(a, b, 2, 2, "#F4FAFF"); });
        rbox(-2, 84, 204, 12, "#F6E3BC"); R(0, 85, 200, 2, "#FFFFFF"); R(0, 96, 200, 54, "#EEF2F8"); for (let y = 104; y < 150; y += 11) R(0, y, 200, 1, "#DCE3EE"); for (let y = 96, i = 0; y < 150; y += 11, i++) for (let x = (i % 2) * 11; x < 200; x += 22) R(x, y, 1, 11, "#DCE3EE");
        /* a garland for the party */
        { const G = spline([[-4, 4], [50, 15], [100, 7], [150, 16], [204, 5]]); G.forEach((q) => R(Math.round(q[0]), Math.round(q[1]), 1, 1, OUTL)); for (let i = 0; i < 15; i++) { const q = G[Math.min(G.length - 1, Math.round(((i + 0.5) / 15) * G.length))], x = Math.round(q[0]), y = Math.round(q[1]) + 1; poly(K, [[x - 4, y], [x + 4, y], [x + Math.round(Math.sin(t * 2 + i)), y + 9]], ["#FFE08C", "#8FC3F7", "#CDB8FF", "#7FD8AE", "#F7C6DD"][i % 5]); } }
        /* the stairs come up through the roof on the left */
        rbox(2, 98, 34, 19, "#A9C6F0"); poly(K, [[34, 101], [27, 101], [27, 105], [20, 105], [20, 109], [13, 109], [13, 113], [6, 113], [6, 116], [34, 116]], "#FFFFFF", "#8E9BB3"); [4, 18, 32].forEach((x) => R(x, 84, 2, 15, OUTL)); rbox(2, 81, 34, 4, "#FFFFFF");
        /* the chair of the person */
        rbox(183, 86, 14, 36, "#CDB8FF"); R(184, 87, 12, 1, "#F1EBFF"); rbox(169, 119, 28, 5, "#CDB8FF"); [171, 192].forEach((x) => rbox(x, 123, 4, 21, "#D9B98C")); rbox(173, 134, 21, 3, "#D9B98C");
        /* the four agents behind the table; the first one goes furthest */
        const ST = [0, 1, 2, 3].map((i) => { const a = AG + i * 0.75, x1 = SL[i], D = (x1 - 19) / 62, T1 = a + 0.7; return { a, x1, T1, T2: T1 + D, k: KN[i] }; });
        [3, 2, 1, 0].forEach((i) => { const q = ST[i], k = q.k; if (t < q.a) return; const rs = mov(t, q.a, q.T1), wk = t < q.T2, x = lerp(19, q.x1, run1(t, q.T1, q.T2)), pr = k === 2 && t > LI1, f = AF + Math.round((1 - rs) * 60) - (wk && Math.floor(t * 7) % 2 ? 1 : 0) - (pr && t % 1.2 < 0.6 ? 1 : 0), Q = rs < 1 ? clip(K, 0, 0, 200, 116) : K, sd = t > PE ? 2 : 0;
          ag(Q, k, x, f, { d: wk ? 2 : sd, happy: (t > LI && t < PE) || pr || t > ND ? 1 : 0, walk: wk && rs >= 1 ? 1 + (Math.floor(t * 7) % 2) : 0 });
          if (wk) { ell(Q, Math.round(x), f - 4, 10, 2, OUTL); ell(Q, Math.round(x), f - 5, 9, 1, "#FFFFFF"); lid(Q, x, f - 6, 8); hands(Q, k, x, f, [[x - 10, f - 6], [x + 10, f - 6]]); }
          else if (t > LD) { const dn = mov(t, LD, LD1); if (dn < 1) lid(K, q.x1, TB + dn * 16, 8); if (pr) { hands(K, k, x, f, null, 1); if (t % 1.4 < 0.7) [[18, 62], [21, 72]].forEach(([a, b]) => { R(q.x1 + a, b - 2, 1, 5, YLD); R(q.x1 + a - 2, b, 5, 1, YLD); }); } } });
        /* the host, a small agent in an apron */
        const back = t > GO + 0.5 && t < JU + 0.5; if (back) host(K);
        /* the person comes and sits down at the head of the table */
        if (t > PE) { const u = run1(t, PE, PE1), nd = t > ND && t < ND + 1.3 ? (Math.floor((t - ND) * 4) % 2 ? 2 : 0) : 0, s = mov(t, PE1, SI), bite = t > EAT && t < ND ? Math.floor((t - EAT) / 0.65) : -1, up = bite >= 0 ? Math.sin(cl(((t - EAT) % 0.65) / 0.65) * Math.PI) : 0;
          if (s < 1) { const x = lerp(204, X, u); stand(K, n, x, 143 - Math.round(s * 12), { d: -1, smile: 1, step: u < 1 ? ft(t, 1) : 0 }); rest(K, n, x, 72 - Math.round(s * 12), -1); rest(K, n, x, 72 - Math.round(s * 12), 1); }
          else sitP(K, n, X, Y, 119, 135, { d: -1, dy: nd, smile: 1, shut: nd ? 1 : 0 }); person = { up, bite, s }; } else person = null;
        /* the table: wood on wheels, then the smooth white cloth */
        { const T = slide(K, roll), wheels = (Q) => [46, 155].forEach((x) => { pxDisc(Q, x + 2, 142, 4, OUTL); pxDisc(Q, x + 2, 142, 2, "#C3CCDA"); }); if (cloth < 1) { [46, 155].forEach((x) => T.rbox(x, TF + 4, 5, 32, "#D9B98C")); wheels(T); T.rbox(39, TB, 129, 17, "#F1D9B0"); T.R(40, TB + 1, 127, 2, "#FBE9C6"); T.rbox(39, TF, 129, 6, "#EBCFA3"); }
          if (cloth > 0) { if (cloth >= 1) wheels(K); const x0 = Math.round(lerp(166, 39, cloth)), wv = (1 - mov(t, CL1 - 0.2, CL1 + 0.4)) * 4; for (let x = x0; x < 168; x++) { const b = 138 + Math.round(Math.sin(x * 0.35 + t * 9) * wv); R(x, TB, 1, b - TB, "#FFFFFF"); R(x, b, 1, 1, OUTL); if (x % 13 === 6) R(x, TF + 3, 1, b - TF - 5, "#E6EBF3"); } R(x0, TB, 168 - x0, 1, OUTL); R(x0 + 1, TF, 166 - x0, 1, "#C9D3E3"); R(x0, TB, 1, 47, OUTL); R(167, TB, 1, 47, OUTL); if (wv < 0.3) R(x0 + 1, 134, 166 - x0, 2, "#BFE0FA"); } }
        /* the step in front of the table */
        if (t > CL1) { const u = pop(t, CL1); rbox(Math.round(112 + 11 * (1 - u)), 138, Math.max(3, Math.round(24 * u)), 9, "#CDB8FF"); if (u > 0.9) R(113, 139, 22, 1, "#F1EBFF"); }
        /* the plates; the big lid has stood at the end of the table from the start */
        SL.forEach((x, i) => { const a = PL + i * 0.34; if (t > a && t < ST[i].T2 + 0.2) { const y = DY - Math.round((1 - mov(t, a, a + 0.18)) * 6); ell(K, x, y, 9, 2, OUTL); ell(K, x, y, 8, 1, "#EAF6FF"); } });
        if (t > CL1) { ell(K, 158, DY, 7, 2, OUTL); ell(K, 158, DY, 6, 1, "#EAF6FF"); }
        /* the dishes on the cloth. The four lids go up together */
        ST.forEach((q) => { if (t < q.T2) return; const on = mov(t, q.T2, q.T2 + 0.25), y = lerp(AF - 4, DY, on), li = mov(t, LI, LI1), x = q.x1; if (t > LI) food(K, q.k, x, DY, q.k === 1 ? wob : 0, t); else { ell(K, x, Math.round(y), 10, 2, OUTL); ell(K, x, Math.round(y) - 1, 9, 1, "#FFFFFF"); } if (t < LD) { const ly = lerp(y - 2, TB, li); lid(K, x, ly, 8); hands(K, q.k, x, AF, [[x - 9, ly - 1], [x + 9, ly - 1]]); } else if (q.k !== 2 && t > LD1) hands(K, q.k, x, AF, [[x - 9, TB + 1], [x + 9, TB + 1]]); });
        if (t > CL1) { const u = mov(t, CA, CA1), bob = t > CA1 ? Math.round(Math.sin(t * 3) * 0.6) : 0; if (u > 0) cat(clip(K, 30, 0, 72, DY + 2), 53, DY + 1 + Math.round((1 - u) * 16), 0.55, { eyes: 2, d: 1 }); lid(K, 53, DY - Math.round(u * 25) - bob, 11); }
        /* a little of everything on the person's plate, then one bite after the other */
        if (person && person.s >= 1) { const FC = ["#C5F0A4", "#7FD8AE", "#FFD978", "#F6E3BC"], O = [SL[0], SL[2], SL[1], SL[3]]; O.forEach((x, i) => { const a = HOP + i * 0.22, u = run1(t, a, a + 0.5); if (t > a && person.bite < i && !(t > ND)) { const px = lerp(x, 154 + i * 3, u), py = lerp(DY - 5, DY - 1, u) - Math.sin(u * Math.PI) * 11; rbox(Math.round(px) - 1, Math.round(py) - 1, 4, 4, ["#5FC296", "#A6E6C8", "#FFD978", "#EBCFA3"][i]); } void FC; });
          const q = person.up, h = [lerp(166, 168, q), lerp(103, 99, q)], tip = [lerp(158, 176, q), lerp(104, 90, q)]; if (t > EAT - 0.3 && t < ND + 0.1) { forkF(K, h, [tip[0], tip[1]]); if (person.bite >= 0 && person.bite < 4 && q > 0.2) rbox(Math.round(tip[0]) - 2, Math.round(tip[1]) - 3, 4, 4, ["#5FC296", "#A6E6C8", "#FFD978", "#EBCFA3"][person.bite]); arm2(K, n, [X + 5, Y + 46], [X, Y + 53], h); } else arm2(K, n, [X + 5, Y + 46], [X + 1, Y + 53], [X + 6, Y + 58]); arm2(K, n, [X + 31, Y + 46], [X + 31, Y + 54], [X + 25, Y + 59]); }
        /* a glass for the person; the water comes at the end */
        if (t > CL1 + 0.6) { const w = mov(t, PO + 0.2, PO1); rbox(129, DY - 4, 7, 9, "#F4FBFF"); if (w > 0) R(130, DY + 4 - Math.round(w * 6), 5, Math.round(w * 6), "#8FC3F7"); }
        if (!back) host(K);
        function host(Q) {
          let x = 0, f = 147, s = 0, d = 0, hap = 0, up = 0; const C = { c: MN, l: "#DDF7EA" }; if (t < CL) { x = 182 + roll * 0 - 0; x = 181 + roll; s = ft(t, t > RO && t < RO1, 8); d = -2; } else if (t < GO) { x = 181; d = -2; } else if (t < PL) { const u = run1(t, GO, PL); x = lerp(181, SL[0] + 8, u); f = Math.round(lerp(147, 104, cl(u * 1.6))); s = ft(t, 1, 8); d = -2; } else if (t < BE - 0.2) { const u = run1(t, PL, PL1); x = lerp(SL[0] + 8, 53, u); f = 104; s = ft(t, u < 1, 8); d = -2; up = -1; } else if (t < JU) { x = 53; f = 104; d = t < AG ? 2 : t < LI ? -2 : 2; hap = t > LI && t < PE ? 1 : 0; up = t < AG ? -1 : 0; } else if (t < JU1) { const q = kfE2(t, [[JU, 53, 104], [JU + 0.55, 30, 122], [JU + 1, 38, 147], [JU1 - 0.3, 108, 147], [JU1, 119, 138]]); x = q[0]; f = q[1]; s = ft(t, 1, 8); d = x > 36 ? 2 : -2; } else if (t < PO1 + 0.5) { x = 119; f = 138; d = 2; up = 2; } else { const u = run1(t, PO1 + 0.5, PO1 + 0.9); x = lerp(119, 105, u); f = Math.round(lerp(138, 147, u)); d = -2; hap = t > CA1 ? 1 : 0; s = ft(t, u < 1, 8); }
          const sc = 0.9; botS(Q, x, f, sc, C, { na: 1, step: s, d, up, happy: hap }); Q.rbox(Math.round(x) - 7, f - 18, 15, 12, "#FFFFFF"); Q.R(Math.round(x) - 4, f - 13, 9, 1, "#BFE0FA"); poly(Q, [[x - 5, f - 21], [x, f - 19], [x - 5, f - 17]], "#6C8EF5"); poly(Q, [[x + 5, f - 21], [x, f - 19], [x + 5, f - 17]], "#6C8EF5");
          let l = [x - 11, f - 6], r = [x + 11, f - 6], el = [x - 13, f - 10], er = [x + 13, f - 10];
          if (t < CL) { l = [x - 14, 121]; el = [x - 12, f - 14]; r = [x - 10, 128]; er = [x + 4, f - 8]; } else if (t < GO) { const u = cloth; l = [lerp(x - 14, x - 20, u), lerp(116, 122, u) + Math.sin(t * 14) * 3]; el = [x - 15, f - 14]; }
          else if (t > PL && t < PL1) { const p = Math.sin(run1((t - PL) % 0.34, 0, 0.34) * Math.PI); l = [x - 11, f - 12 + p * 5]; r = [x + 11, f - 12]; if (t < PL1 - 0.3) { for (let i = 0; i < 3; i++) { ell(Q, Math.round(x) + 12, f - 14 - i * 3, 7, 1, OUTL); ell(Q, Math.round(x) + 12, f - 15 - i * 3, 6, 1, "#FFFFFF"); } } }
          else if (t > BE && t < BE1) { const w = Math.sin(t * 20) * 2; l = [x - 15 + w * 0.5, f - 30]; el = [x - 17, f - 18]; bell(Q, l[0] - 1, l[1] - 8, w); }
          else if (t > JU && t < PO) { r = [x + 9, f - 14]; er = [x + 14, f - 9]; jug(Q, x + 12, f - 16, 0); }
          else if (t >= PO) { const u = t < PO1 + 0.1 ? mov(t, PO, PO + 0.3) : 1 - mov(t, PO1 + 0.1, PO1 + 0.5); const hy = lerp(f - 14, 98, u); const o = Math.sin(u * Math.PI) * 7; r = [x + lerp(9, 16, u) + o, hy]; er = [lerp(x + 14, x + 18, u) + o * 0.6, lerp(f - 9, f - 22, u)]; jug(Q, u > 0.6 ? x + 6 + o * 1.4 : r[0] + 5, hy - lerp(2, 8, u), u); if (u >= 1) { seg1(Q, [132, 91], [132, DY], "#8FC3F7", 1); } if (u > 0.5) { l = [x - 10, f - 14]; } }
          armB(Q, x, f, sc, -1, el, l, C); armB(Q, x, f, sc, 1, er, r, C);
        }
        function kfE2(q, L) { if (q <= L[0][0]) return L[0].slice(1); for (let i = 0; i + 1 < L.length; i++) if (q < L[i + 1][0]) { const u = run1(q, L[i][0], L[i + 1][0]); return [lerp(L[i][1], L[i + 1][1], u), Math.round(lerp(L[i][2], L[i + 1][2], u))]; } return L[L.length - 1].slice(1); }
        function bell(Q, x, y, w) { x = Math.round(x + w * 0.6); y = Math.round(y); Q.R(x, y + 5, 2, 4, OUTL); poly(Q, [[x - 2, y - 4], [x + 3, y - 4], [x + 5, y + 4], [x - 4, y + 4]], YLW); Q.R(x - 1, y - 3, 1, 5, YLL); pxDisc(Q, x + Math.round(w), y + 6, 1, OUTL); if (Math.abs(w) > 1) { Q.R(x - 9, y - 2, 2, 1, YLD); Q.R(x - 9, y + 2, 2, 1, YLD); Q.R(x + 9, y - 2, 2, 1, YLD); } }
        function jug(Q, x, y, u) { x = Math.round(x); y = Math.round(y); if (u > 0.6) { poly(Q, [[x - 5, y - 4], [x + 3, y - 9], [x + 9, y - 1], [x + 1, y + 5]], "#EAF6FF"); poly(Q, [[x - 1, y + 1], [x + 7, y - 3], [x + 9, y - 1], [x + 1, y + 5]], "#8FC3F7", null); poly(Q, [[x + 3, y - 9], [x + 10, y - 4], [x + 9, y - 1]], "#EAF6FF"); } else { ring(Q, x + 6, y - 2, 3, 1, OUTL); poly(Q, [[x - 5, y - 8], [x + 4, y - 7], [x + 5, y + 4], [x - 5, y + 4]], "#EAF6FF"); Q.R(x - 4, y - 3, 8, 7, "#8FC3F7"); Q.R(x - 4, y - 3, 8, 1, "#BFE0FA"); } }
        function lid(Q, x, y, r) { x = Math.round(x); y = Math.round(y); const h = Math.round(r * 0.95); for (let j = 0; j <= h; j++) { const w = Math.round(r * Math.sqrt(Math.max(0, 1 - ((j) / (h + 0.4)) ** 2))); Q.R(x - w - 1, y - j - 1, w * 2 + 3, 2, OUTL); } for (let j = 0; j <= h; j++) { const w = Math.round(r * Math.sqrt(Math.max(0, 1 - ((j) / (h + 0.4)) ** 2))); Q.R(x - w, y - j, w * 2 + 1, 1, j < 2 ? "#C3CCDA" : "#DDE4EE"); } Q.R(x - r + 3, y - h + 3, 2, Math.max(2, h - 5), "#FFFFFF"); Q.R(x - r - 1, y, r * 2 + 3, 1, OUTL); pxDisc(Q, x, y - h - 2, 2, OUTL); pxDisc(Q, x, y - h - 2, 1, YLW); }
        function food(Q, k, x, f, w, q) { ell(Q, x, f, 10, 2, OUTL); ell(Q, x, f - 1, 9, 1, k === 2 ? "#DDE4EE" : "#FFFFFF");
          if (k === 0) { for (let i = 0; i < 5; i++) { const o = [0, 1, -1, 1, 0][i]; Q.rbox(x - 7 + o, f - 4 - i * 3, 15, 4, "#EBCFA3"); Q.R(x - 6 + o, f - 3 - i * 3, 13, 1, "#FBE9C6"); } Q.rbox(x - 2, f - 18, 5, 3, "#FFF6BF"); [[-5, 4], [4, 6], [6, 3]].forEach(([a, h]) => Q.R(x + a, f - 14, 2, h, YLD)); }
          if (k === 1) { for (let j = 0; j < 12; j++) { const r = 7 - Math.floor(j / 4), o = Math.round(w * (j / 11)); Q.R(x - r + o - 1, f - 2 - j, r * 2 + 3, 1, OUTL); Q.R(x - r + o, f - 2 - j, r * 2 + 1, 1, j > 9 ? "#D3F6E5" : j % 4 === 0 ? "#5FC296" : "#8FE3BC"); } const o = Math.round(w); Q.R(x - 5 + o, f - 14, 11, 1, OUTL); Q.R(x - 4 + Math.round(w * 0.6), f - 10, 2, 4, "#FFFFFF"); }
          if (k === 2) { pxDisc(Q, x, f - 4, 3, OUTL); pxDisc(Q, x, f - 4, 2, "#5FC296"); Q.R(x - 1, f - 5, 1, 1, "#FFFFFF"); }
          if (k === 3) { poly(Q, [[x - 9, f - 6], [x + 9, f - 6], [x + 6, f - 1], [x - 6, f - 1]], "#C9D3E3"); lump(Q, [[x, f - 7, 8, 2]], "#FFD978"); Q.R(x - 4, f - 8, 3, 1, "#DDBF3A"); Q.R(x + 2, f - 8, 3, 1, "#DDBF3A"); [-4, 1, 5].forEach((a, i) => { for (let j = 0; j < 5; j++) Q.R(x + a + Math.round(Math.sin(q * 4 + j * 1.1 + i)), f - 11 - j, 1, 1, "#C9D3E3"); }); } }
        /* the four agents, each of another shape. f is where they stand */
        function geo(k) { return [[8, 21, "#CDB8FF", "#F1EBFF"], [12, 20, "#FFE08C", "#FFF6BF"], [13, 20, "#8FC3F7", "#DCEEFF"], [9, 26, "#F7C6DD", "#FFEAF3"]][k]; }
        function ag(Q, k, x, f, o) { x = Math.round(x); f = Math.round(f); const [hw, , c, l] = geo(k), r = Q.rbox, st = o.walk || 0, leg = (a) => r(x + a - 2, f - 8 - (st === (a > 0 ? 1 : 2) ? 2 : 0), 5, 8, c);
          if (k === 0) { [-4, 4].forEach(leg); Q.R(x, f - 57, 1, 5, OUTL); pxDisc(Q, x, f - 58, 2, OUTL); pxDisc(Q, x, f - 58, 1, YLW); r(x - 9, f - 53, 19, 46, c); Q.R(x - 8, f - 52, 17, 1, l); r(x - 7, f - 50, 15, 15, "#FFFFFF", "#FFFFFF"); faceE(Q, x - 0, f - 44, { d: o.d ? Math.sign(o.d) : 0, happy: o.happy, g: 3 }); [-30, -27, -24].forEach((v) => Q.R(x - 5, f + v, 11, 1, "#A58BEF")); }
          if (k === 1) { [-5, 5].forEach(leg); Q.R(x, f - 38, 1, 4, OUTL); pxDisc(Q, x, f - 39, 2, OUTL); pxDisc(Q, x, f - 39, 1, "#6C8EF5"); lump(Q, [[x, f - 20, 13, 13]], c); ell(Q, x, f - 24, 10, 7, "#FFFFFF"); Q.R(x - 6, f - 32, 6, 1, l); faceE(Q, x, f - 26, { d: o.d, happy: o.happy, g: 4 }); }
          if (k === 2) { [-8, 8].forEach(leg); [-7, 7].forEach((a) => { Q.R(x + a, f - 39, 1, 5, OUTL); pxDisc(Q, x + a, f - 40, 2, OUTL); pxDisc(Q, x + a, f - 40, 1, YLW); }); r(x - 14, f - 35, 29, 28, c); Q.R(x - 13, f - 34, 27, 1, l); r(x - 11, f - 32, 23, 14, "#FFFFFF", "#FFFFFF"); faceE(Q, x, f - 27, { d: o.d, happy: o.happy, g: 5 }); }
          if (k === 3) { if (!st && !o.lift && f >= 103) r(x - 9, f - 9, 19, 9, "#EBCFA3"); const g = st ? f : f - 8; [-4, 4].forEach((a) => r(x + a - 2, g - 6 - (st === (a > 0 ? 1 : 2) ? 2 : 0), 5, 6, c)); Q.R(x, g - 38, 1, 4, OUTL); pxDisc(Q, x, g - 38, 2, OUTL); pxDisc(Q, x, g - 38, 1, YLW); poly(Q, [[x - 3, g - 35], [x + 3, g - 35], [x + 11, g - 5], [x - 11, g - 5]], c); Q.R(x - 2, g - 34, 5, 1, l); ell(Q, x, g - 19, 6, 6, "#FFFFFF"); faceE(Q, x, g - 21, { d: o.d ? Math.sign(o.d) : 0, happy: o.happy, g: 3 }); } void hw; }
        function hands(Q, k, x, f, P2, hip = 0, tips = 0) { const [hw, , c, l] = geo(k), lift = k === 3 ? 4 : 0, sy = f - 18 - lift; [-1, 1].forEach((q, i) => { const a = [x + q * hw, sy], h = hip ? [x + q * (hw - 1), f - 11 - lift] : P2[i], e = hip ? [x + q * (hw + 4), f - 14 - lift] : [x + q * (hw + 3), (sy + h[1]) / 2 + 1]; if (!tips) [[OUTL, 4], [c, 2]].forEach(([z, w]) => { seg1(Q, a, e, z, w); seg1(Q, e, h, z, w); }); pxDisc(Q, Math.round(h[0]), Math.round(h[1]), 2, OUTL); pxDisc(Q, Math.round(h[0]), Math.round(h[1]), 1, l); }); }
      }, (g) => { const A = mpl(g, "T3 Code", { size: 17, fill: "#E3F1FF" }).g, B = mpl(g, "your agents", { size: 15, fill: "#FFF6CF" }).g; return (t) => { popQ(A, t, LA, 150, 124); popQ(B, t, LB, 111, 31); }; });
    },
  };
  let person = null;
  SC.giftwrap = {
    dur: 23.8, still: 20.3,
    build(svg, api) {
      const n = "kelL", nb = "kelLb", F = 138, A0 = 50, PX = 77, LX = 119, CX = 16, TX = 98, KX = 176, LS = 92, CS = 43, KS = 149;
      const ASK = 0.6, GO = 2, GO1 = 2.8, W = [[3.3, 4], [4.9, 5.5], [6.6, 7.2], [8.1, 9.4], [10.1, 10.7]], HO = 10.9, HO1 = 11.8, TU = 12.1, RE = 13.2, RE1 = 13.8, FL = 14.1, FL1 = 14.6, UN = 14.9, UN1 = 15.9, H1 = 16.5, N1 = 17.3, N1E = 18, WR = 18.1, WR1 = 18.7, MV = 18.9, MV1 = 19.4, H2 = 19.6, N2 = 20.1, N2E = 21, DN = 21.1, DN1 = 21.5, KT = 21.7, KT1 = 22.4;
      const BL = "#9FD0FA";
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, un = mov(t, UN, UN1), wr = (i) => (t < UN1 ? mov(t, W[i][0], W[i][1]) * (1 - un) : i === 0 ? mov(t, WR, WR1) : 0);
        hall(K, SW, 150, 118, "#FFFDF4", "#F2F8FF", "#F4F1E6"); winS(K, 8, 8, 46, 42); rbox(152, 26, 40, 4, "#EBCFA3"); [[156, "#CDB8FF", 13], [162, "#FFE08C", 10], [168, "#8FC3F7", 14], [174, "#7FD8AE", 11]].forEach(([x, c, h]) => rbox(x, 27 - h, 7, h, c)); mugE(K, 186, 26, "#FFFFFF");
        /* the hook of the sign; the sign with its words is on top */
        { const s = Math.abs(Math.cos(mov(t, FL, FL1) * Math.PI)), w = Math.max(3, Math.round(40 * s)); pxDisc(K, 108, 46, 1, OUTL); seg1(K, [108, 46], [108 - Math.round(12 * s), 58], OUTL, 1); seg1(K, [108, 46], [108 + Math.round(12 * s), 58], OUTL, 1); void w; }
        /* the coffee corner */
        rbox(170, 100, 34, 42, "#FFFFFF"); rbox(173, 106, 26, 15, "#EEF2F8"); rbox(173, 123, 26, 15, "#EEF2F8"); rbox(168, 97, 36, 5, "#EBCFA3"); rbox(178, 68, 24, 30, "#7FD8AE"); R(179, 69, 22, 1, "#DDF7EA"); rbox(182, 78, 16, 16, "#EEF2F8"); R(188, 77, 4, 4, OUTL); pxDisc(K, 184, 73, 1, YLW); if (t > GO1 + 0.5 && t < TU) { mugE(K, 190, 94, "#CDB8FF"); if (t < 9) R(190, 81, 1, 5, "#A37853"); [0, 1].forEach((i) => { for (let j = 0; j < 4; j++) R(188 + i * 4 + Math.round(Math.sin(t * 4 + j + i * 2)), 65 - j * 1, 1, 1, "#C9D3E3"); }); }
        /* the roll of sky blue paper */
        { const out = [0, 1, 2, 3, 4].reduce((a, i) => a + wr(i), 0), r = 8 - Math.round(out * 0.5); ell(K, 36, 136, 13, 1, SHD); rbox(36 - r, 92, r * 2 + 1, 42, BL); dots(clip(K, 37 - r, 93, 36 + r, 133), 27, 92, 20, 42); lump(K, [[36, 92, r - 1, 2]], "#DCEEFF"); ell(K, 36, 92, 2, 0, OUTL); rbox(26, 133, 21, 4, "#EBCFA3"); }
        /* the things in the room; each can wear the paper */
        dress(plant, 3, TX, 137); dress(chair, 2, CX, 146);
        rbox(PX - 13, 128, 27, 4, "#EBCFA3"); [PX - 11, PX + 8].forEach((x) => rbox(x, 131, 4, 13, "#D9B98C")); dress(parcel, 0, PX, 128);
        rbox(LX - 10, 133, 21, 11, "#FFFFFF"); rbox(LX - 7, 136, 15, 5, "#EEF2F8"); dress(lamp, 1, LX, 133);
        /* the person */
        person();
        /* the cat; the paper on the floor at the end is its new place */
        const kt = mov(t, KT, KT1), kx = lerp(KX, 122, kt);
        if (t < DN1 - 0.05 || t > DN) { if (t > DN) { const u = mov(t, DN, DN1); if (u > 0.95) { poly(K, [[102, 142], [145, 142], [151, 149], [96, 149]], BL); dots(clip(K, 101, 143, 146, 149), 98, 142, 52, 7); } } }
        if (t < KT || t >= KT1) dressCat(kx, t >= KT1 ? 148 : 147); else catW(K, kx, 148, -1, { s: 1 + t * 8 });
        agent();
        function dots(Q, x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((i + (Math.floor(j / 4) % 2) * 3) % 6 === 2 && j % 4 === 1) Q.R(x + i, y + j, 1, 1, "#FFFFFF"); }
        /* everything that is painted through this has the color of the paper */
        function skin(Q) { return pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const c = this.fillStyle; if (c === OUTL) { Q.R(x, y, w, h, OUTL); return; } for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = x + i, b = y + j; Q.R(a, b, 1, 1, b % 4 === 1 && (a + (Math.floor(b / 4) % 2) * 3) % 6 === 2 ? "#FFFFFF" : BL); } } }); }
        function dress(f, i, x, y) { const w = wr(i), top = 52; if (i === 3) { f(K, x, y, w); return; } if (w <= 0) { f(K, x, y); return; } if (w >= 1) f(skin(K), x, y); else { const yy = Math.round(lerp(y + 1, y - top, w)); f(clip(K, 0, 0, 200, yy), x, y); f(skin(clip(K, 0, yy, 200, 150)), x, y); } if (w > 0.9) bow(K, x + [0, 0, -1][i], y - [17, 27, 26][i], cl((w - 0.9) * 10)); }
        function bow(Q, x, y, k = 1, s = 1) { x = Math.round(x); y = Math.round(y); if (k < 0.3) return; if (s < 1) { Q.R(x - 2, y - 1, 2, 2, "#A58BEF"); Q.R(x + 1, y - 1, 2, 2, "#A58BEF"); Q.R(x, y, 1, 1, OUTL); return; } [-1, 1].forEach((q) => { seg1(Q, [x, y + 1], [x + q * 4, y + 6], "#A58BEF", 2); lump(Q, [[x + q * 5, y - 1, 3, 2]], "#CDB8FF"); Q.R(x + q * 5 - 1, y - 2, 2, 1, "#F1EBFF"); }); pxDisc(Q, x, y, 2, OUTL); pxDisc(Q, x, y, 1, "#A58BEF"); }
        function parcel(Q, x, y) { Q.rbox(x - 11, y - 16, 23, 17, "#E3C08E"); Q.R(x - 10, y - 15, 21, 1, "#F6E3BC"); Q.R(x - 2, y - 15, 5, 15, "#F6E3BC"); Q.R(x - 10, y - 10, 21, 1, "#C9A56E"); }
        function lamp(Q, x, y) { Q.rbox(x - 5, y - 3, 11, 4, "#CDB8FF"); Q.rbox(x - 1, y - 13, 4, 11, "#CDB8FF"); poly(Q, [[x - 5, y - 26], [x + 6, y - 26], [x + 10, y - 13], [x - 9, y - 13]], "#7FD8AE"); Q.R(x - 5, y - 24, 2, 9, "#DDF7EA"); }
        function chair(Q, x, y) { Q.rbox(x - 11, y - 40, 21, 27, "#CDB8FF"); Q.rbox(x - 7, y - 36, 13, 16, "#E6DEFF"); Q.rbox(x - 12, y - 16, 24, 6, "#CDB8FF"); [x - 11, x + 7].forEach((a) => Q.rbox(a, y - 11, 4, 11, "#D9B98C")); }
        /* a plant on a stand; every leaf gets its own little parcel */
        function plant(Q, x, y, w) { const L = [[-9, -31, 6, 4], [10, -33, 6, 4], [-8, -42, 6, 4], [8, -43, 5, 4], [0, -51, 5, 5]], P = L.length + 1; seg1(Q, [x, y - 14], [x, y - 48], "#3F9E74", 2); L.forEach((l) => seg1(Q, [x, y + l[1] + 8], [x + l[0] * 0.6, y + l[1] + 2], "#3F9E74", 1)); L.forEach(([a, b, p, q], i) => { const on = w * P > i + 0.6; lump(on ? skin(Q) : Q, [[x + a, y + b, p, q]], "#7FD8AE"); if (on) bow(Q, x + a, y + b, 1, 0.5); else Q.R(x + a - 3, y + b - 2, 4, 1, "#BFF0D8"); }); const S2 = w * P > P - 0.4 ? skin(Q) : Q; poly(S2, [[x - 8, y - 16], [x + 8, y - 16], [x + 6, y], [x - 6, y]], "#FFFFFF"); if (S2 === Q) Q.R(x - 6, y - 10, 13, 2, "#8FC3F7"); else bow(Q, x, y - 9); }
        function dressCat(x, y) { const w = wr(4), o = { eyes: w > 0.5 && t < UN ? 0 : 2, d: t > KT1 ? 1 : -1, tail: Math.round(Math.sin(t * 2) * 2) }; ell(K, Math.round(x), y, 13, 1, SHD); cat(K, x, y, 0.6, o); if (w > 0) { const ch = y - 14; cat(skin(clip(K, 0, Math.round(lerp(y + 1, ch, w)), 200, 150)), x, y, 0.6, o); if (w > 0.9) bow(K, x, ch + 2); } }
        /* the sheet between two hands */
        function sheet(Q, a, b, h) { a = a.map(Math.round); b = b.map(Math.round); const sg = Math.round(Math.sin(t * 5)); poly(Q, [[a[0], a[1]], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 3], [b[0], b[1]], [b[0] + 1, b[1] + h + sg], [a[0] - 1, a[1] + h - sg]], BL); dots(clip(Q, a[0] + 1, a[1] + 4, b[0], a[1] + h - 1), a[0], a[1], b[0] - a[0], h); }
        function person() {
          const X0 = 130, X1 = 134, Xs = 130; let x = X0, st = 0, o = { d: -1, smile: 1 }, back = 0; if (t < GO) o.dy = 0; else if (t < GO1) { x = lerp(X0, X1, run1(t, GO, GO1)); st = ft(t, 1); o.d = 1; } else if (t < TU) { x = X1; back = 1; } else if (t < RE) { x = X1; o = t < TU + 0.25 ? { d: -1, wide: 1 } : { shut: 1, ah: 1, dy: Math.floor(t * 6) % 2 ? -1 : 0 }; } else if (t < RE1) { x = lerp(X1, Xs, run1(t, RE, RE1)); st = ft(t, 1); } else { x = Xs; if (t > N1 && t < N1E) { o.dy = Math.floor((t - N1) * 5) % 2 ? 2 : 0; o.shut = o.dy ? 1 : 0; } if (t > N2 && t < N2E) { o.dx = Math.round(Math.sin((t - N2) * 14) * 2); o.d = 0; } if (t > KT1) o.d = -1; }
          const Y = F - 71; ell(K, Math.round(x) + 18, F, 17, 1, SHD); if (back) { stand(K, nb, x, F, {}); const mv = t > 9.4 && t < TU ? mov(t, 9.4, 9.9) : 0; arm2(K, n, [x + 5, Y + 46], [x + 1, Y + 53], [x + 6, Y + 59]); arm2(K, n, [x + 31, Y + 46], [x + 40, Y + 47], [x + 45, Y + 34 - mv * 8 + (t < 9.4 && t % 1.6 < 0.3 ? -1 : 0)]); return; }
          stand(K, n, x, F, Object.assign(o, { step: st })); const mug = t >= TU, rh = [x + 27, Y + 52]; if (mug) { arm2(K, n, [x + 31, Y + 46], [x + 38, Y + 54], [x + 30, Y + 56]); mugE(K, x + 26, Y + 57, "#CDB8FF"); hand(K, n, [x + 30, Y + 54]); } else rest(K, n, x, Y, 1); void rh;
          if (t > ASK && t < GO - 0.2) { const u = mov(t, ASK, ASK + 0.3); arm2(K, n, [x + 5, Y + 46], [x - 3, Y + 53], [lerp(x + 1, x - 16, u), lerp(Y + 57, Y + 50, u)]); }
          else if (t > FL - 0.3 && t < FL1 + 0.4) { const u = mov(t, FL - 0.3, FL) * (1 - mov(t, FL1, FL1 + 0.4)), v = mov(t, FL, FL1); arm2(K, n, [x + 5, Y + 46], [x - 6, Y + 40 + (1 - u) * 14], [lerp(x + 1, x - 3 - v * 6, u), lerp(Y + 57, 74, u)]); } else rest(K, n, x, Y, -1);
        }
        function agent() {
          const sc = 0.9; let x = A0, s = 0, d = 2, hap = 0, up = 0, uns = 0, hold = null; const P = [[3.3, A0], [4.1, A0], [4.8, LS], [5.6, LS], [6.5, CS], [7.3, CS], [8, TX], [9.5, TX], [10, KS], [HO, KS], [HO1, A0], [MV, A0], [MV1, LS]]; for (let i = 0; i + 1 < P.length; i++) if (t >= P[i][0] && t < P[i + 1][0]) { x = lerp(P[i][1], P[i + 1][1], run1(t, P[i][0], P[i + 1][0])); if (P[i][1] !== P[i + 1][1]) { s = ft(t, 1, 9); d = P[i + 1][1] > P[i][1] ? 2 : -2; } } if (t >= MV1) x = LS;
          const f = 147; let l = [x - 11, f - 6], r = [x + 11, f - 6], el = [x - 14, f - 10], er = [x + 14, f - 10];
          const busy = W.findIndex(([a, b]) => t > a - 0.05 && t < b + 0.1), go = t > 2.9 && t < HO; if (t < 2.9) { up = 1; hap = t > ASK + 0.4 && t < GO ? 1 : 0; }
          if (go && busy < 0) { /* the next piece of paper is already in its hands */ hold = [[x - 9, f - 13], [x + 9, f - 13], 9]; hap = 1; }
          if (busy >= 0 && busy !== 3) { const [a, b] = W[busy], u = mov(t, a, b), B = [[PX, 128, 16], [LX, 133, 26], [CX, 146, 34], 0, [KX, 146, 15]][busy]; if (busy === 2) d = -2; if (u < 0.92) hold = over(B[0], lerp(B[1] - 2, B[1] - B[2], u), 11 * (1 - u) + 4); }
          if (busy === 3) { const u = mov(t, W[3][0], W[3][1]), i = Math.min(4, Math.floor(u * 6)), T = [[88, 106], [109, 104], [89, 96], [107, 95], [98, 94]][i], q = i % 2 ? 1 : -1; d = q; up = 2; l = [x - 13, 114]; r = [x + 13, 114]; if (q < 0) l = [T[0] - 4, T[1] + 1]; else r = [T[0] + 4, T[1] + 1]; if (i === 4) { l = [x - 14, 102]; r = [x + 14, 102]; } el = [x - 18, f - 20]; er = [x + 18, f - 20]; }
          if (t > HO1 && t < UN) { hap = t < FL ? 1 : 0; d = 2; up = 1; if (t < FL) { l = [x - 5, f - 9]; r = [x + 5, f - 9]; el = [x - 14, f - 8]; er = [x + 14, f - 8]; } }
          if (t > UN && t < H1 - 0.4) { d = 2; up = 1; }
          const mix = (A, B, u) => { const a = cl(u * 1.9), b = cl((u - 0.45) / 0.55), dn = B[0][1] > A[0][1]; return [[lerp(A[0][0], B[0][0], dn ? u : a), lerp(A[0][1], B[0][1], dn ? u : b)], [lerp(A[1][0], B[1][0], dn ? u : a), lerp(A[1][1], B[1][1], dn ? u : b)], lerp(A[2], B[2], u), B[3], B[4]]; }, own = [[x - 9, f - 13], [x + 9, f - 13], 9, 0];
          if (t > H1 - 0.4 && t < WR1) { const u = mov(t, H1 - 0.4, H1), v = mov(t, WR, WR1); hold = u < 1 ? mix(own, over(PX, 108, 10), u) : over(PX, lerp(108, 124, v), 10 - v * 4); if (v > 0.92) hold = null; up = t > H1 && t < WR ? 2 : 0; hap = t > N1 + 0.3 ? 1 : 0; d = 3; }
          if (t >= WR1 && t < DN1) { const u = mov(t, MV1, H2); hold = mix(own, over(LX, 103, 11), u); d = t > H2 ? 3 : d; up = t > H2 ? 2 : 0; if (t < MV + 0.05) hold = null; if (t > DN) { const v = mov(t, DN, DN1); hold = mix(over(LX, 103, 11), [[106, 139], [128, 141], 5, 1], v); d = 2; if (v > 0.95) hold = null; } }
          if (t >= DN1) { hap = 1; d = 2; }
          /* the near hand comes from the far side of the body, under the chin, so that no arm is ever before the face */
          function over(cx, y, h) { const k = cx > x ? 1 : -1, near = [k * Math.max(15, k * (cx - x) - 12) + x, y + 3], far = [cx + k * 12, y - 2]; return k > 0 ? [near, far, h, 1, k] : [far, near, h, 1, k]; }
          if (hold) { l = hold[0]; r = hold[1]; const k = hold[3] ? (hold[4] || 1) : 0; if (!k) { el = [x - 15, f - 13]; er = [x + 15, f - 13]; } else { const ne = [x + k * 13, f - 13], fe = [(x + k * 11 + (k > 0 ? r[0] : l[0])) / 2 + k * 2, Math.max(f - 14, (f - 14 + (k > 0 ? r[1] : l[1])) / 2 + 6)]; if (k > 0) { el = ne; er = fe; } else { er = ne; el = fe; } } }
          ell(K, Math.round(x), 148, 12, 1, SHD); botS(K, x, f, sc, YE, { na: 1, step: s, d, up, happy: hap, unsure: uns }); if (hold && hold[2] > 1) sheet(K, hold[0], hold[1], hold[2]); armB(K, x, f, sc, -1, el, l, YE); armB(K, x, f, sc, 1, er, r, YE);
          /* it asks: a small bubble with a question mark */
          [[H1 + 0.1, N1E - 0.2, A0], [H2 + 0.1, N2E - 0.1, LS]].forEach(([a, b, c]) => { if (t > a && t < b) { const k = pop(t, a); if (k > 0.4) { const x0 = c - 20, y0 = 96; bub(K, x0, y0, 15, 14, { lines: 0, tail: 1 }); askM(K, x0 - 2, y0 - 4); } } });
        }
      }, (g) => { const A = mpl(g, "Full access", { size: 20, fill: "#FFF6CF" }).g, B = mpl(g, "Supervised", { size: 20, fill: "#E3F1FF" }).g; return (t) => { const u = mov(t, FL, FL1), s = Math.abs(Math.cos(u * Math.PI)), a = u < 0.5; see(A, a && s > 0.2 ? 1 : 0); see(B, !a && s > 0.2 ? 1 : 0); [A, B].forEach((q) => put(q, 108 * 4, 62 * 4, Math.max(0.01, s), 1)); }; });
    },
  };
  SC.trainspotter = {
    dur: 22.6, still: 12.7,
    build(svg, api) {
      const n = "jimM", V = 20, X0 = 112, PT = 54, WW = 47, NL = 9, DK = 78, AX = 90, LA = 0.7, LB = 2, PE = 8.4, PE1 = 9.7, PE2 = 10.7, SG = 11, SG1 = 11.7, CL = 13.2, CL1 = 13.7, PC = 13.8, PC1 = 14.4, FK = 14.9, FK1 = 15.4, P1 = 15.6, P1E = 16.6, GV = 16.7, GV1 = 17.3, P2 = 17.6, P2E = 18.5, SP = 18.9, SP1 = 19.4;
      const wx = (k, t) => X0 + V * t - PT * k, CO = ["#CDB8FF", "#8FC3F7", "#FFE08C", "#7FD8AE", "#F7C6DD"], CL2 = ["#E6DEFF", "#DCEEFF", "#FFF6BF", "#DDF7EA", "#FFEAF3"];
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K;
        /* a green valley in the sun */
        K.vgrad(0, 0, 200, 104, "#BFE6FF", "#F6FCFF", 7); sunC(K, 24, 22, 10); cloudS(K, 58 + t * 0.4, 16); cloudS(K, 176 - t * 0.3, 26); [[30, 100, 62, 26], [120, 104, 80, 34], [196, 102, 54, 24]].forEach(([x, y, a, b]) => ell(K, x, y, a, b, "#D5F2DF")); [[-6, 108, 60, 20], [84, 112, 70, 22], [180, 110, 64, 20]].forEach(([x, y, a, b]) => ell(K, x, y, a, b, "#C0EBCE")); R(0, 108, 200, 42, "#B4E6C4"); [[12, 92], [26, 96], [180, 92]].forEach(([x, y]) => { R(x, y - 2, 1, 5, "#8A6B4A"); ell(K, x, y - 6, 4, 5, "#8FDDB2"); });
        /* the footbridge: posts, floor and the railing at the back */
        [[52, 78], [160, 78]].forEach(([x]) => { rbox(x, DK + 4, 7, 60, "#EBCFA3"); R(x + 1, DK + 5, 2, 58, "#F6E3BC"); }); seg1(K, [58, 98], [70, 84], OUTL, 3); seg1(K, [58, 98], [70, 84], "#EBCFA3", 1); seg1(K, [160, 98], [148, 84], OUTL, 3); seg1(K, [160, 98], [148, 84], "#EBCFA3", 1);
        for (let x = 49; x <= 166; x += 13) { R(x, 60, 1, 18, "#8E9BB3"); } rbox(47, 57, 122, 4, "#FFFFFF"); R(48, 68, 119, 1, "#8E9BB3");
        /* rails; the train rolls on top of them */
        R(0, 133, 200, 17, "#E6DDC8"); for (let x = 3; x < 200; x += 9) R(x, 136, 5, 4, "#C9B48F"); R(0, 134, 200, 2, "#8E9BB3"); R(0, 134, 200, 1, "#DDE4EE");
        /* the little engine at the front, then nine closed wagons */
        { const x = Math.round(wx(0, t)); if (x < 210) { rbox(x, 102, 50, 26, "#6C8EF5"); poly(K, [[x + 34, 102], [x + 44, 102], [x + 56, 116], [x + 56, 128], [x + 34, 128]], "#6C8EF5"); R(x + 1, 103, 40, 1, "#A9BFFF"); rbox(x + 36, 106, 9, 9, "#EAF6FF"); [6, 17].forEach((a) => rbox(x + a, 107, 8, 8, "#EAF6FF")); R(x + 1, 119, 54, 3, "#FFFFFF"); pxDisc(K, x + 53, 123, 2, YLW); wheels(x + 2); wheels(x + 34); } }
        for (let k = 1; k <= NL; k++) { const x = Math.round(wx(k, t)); if (x > 204 || x < -60) continue; const c = CO[k % 5], l = CL2[k % 5], j = Math.floor(t * 5 + k) % 6 === 0 ? 1 : 0; R(x + WW, 124, 8, 2, OUTL); rbox(x, 102 - j, WW, 26, c); R(x + 1, 103 - j, WW - 2, 1, l); [6, 12, 35, 41].forEach((a) => R(x + a, 105 - j, 1, 21, l)); rbox(x + 15, 105 - j, 17, 20, l); R(x + 23, 106 - j, 1, 18, c); rbox(x + 21, 113 - j, 6, 5, YLW); R(x + 22, 111 - j, 4, 1, OUTL); R(x + 21, 112 - j, 1, 2, OUTL); R(x + 26, 112 - j, 1, 2, OUTL); wheels(x + 3); wheels(x + 30);
          if (k === NL) { const cx = x + 24, f = 102 - j; if (t < SP) catNap(K, cx, f, { br: Math.floor(t) % 2 }); else catLie(cx, f); } }
        function wheels(x) { [x + 3, x + 11].forEach((a) => { pxDisc(K, a, 130, 4, OUTL); pxDisc(K, a, 130, 3, "#8E9BB3"); pxDisc(K, a, 130, 1, "#FFFFFF"); }); }
        /* the cat lies on the roof and looks up */
        function catLie(cx, f) { const C = CATC, T = spline([[cx - 13, f - 4], [cx - 20, f - 3], [cx - 23, f - 8 + Math.round(Math.sin(t * 3))]]); T.forEach((p) => R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); lump(K, [[cx - 3, f - 5, 13, 5]], C.b); T.forEach((p, i) => R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 4) % 3 === 2 ? C.s : C.b)); [-9, -4, 1].forEach((a) => R(cx + a, f - 10, 2, 4, C.s)); const hx = cx + 11, hy = f - 8; [-1, 1].forEach((q) => poly(K, [[hx + q * 7, hy - 2], [hx + q * 6, hy - 9], [hx + q, hy - 6]], C.b)); lump(K, [[hx, hy, 8, 6]], C.b); [-3, 0, 3].forEach((a) => R(hx + a, hy - 6, 1, 3, C.s)); [-5, 2].forEach((a) => { R(hx + a - 1, hy - 3, 5, 4, "#FFFFFF"); R(hx + a, hy - 3, 2, 2, OUTL); }); ell(K, hx, hy + 3, 3, 1, C.w); R(hx - 1, hy + 2, 2, 1, C.n); lump(K, [[cx + 5, f - 1, 3, 1], [cx + 14, f - 1, 3, 1]], C.w); }
        /* the floor of the bridge and the steps in front */
        rbox(42, DK, 132, 6, "#F6E3BC"); R(43, DK + 1, 130, 1, "#FFFFFF"); for (let x = 54; x < 172; x += 12) R(x, DK + 3, 1, 2, "#DDC8A4");
        [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => { rbox(172 + i * 6, DK + 2 + i * 8, 36, 10, i % 2 ? "#F6E3BC" : "#EBCFA3"); R(173 + i * 6, DK + 3 + i * 8, 34, 1, "#FFFFFF"); });
        /* the sign on the railing: a plain back at first */
        const u1 = mov(t, SG, SG1); { const s = Math.abs(Math.cos(u1 * Math.PI)), w = Math.max(2, Math.round(17 * s)); [-5, 5].forEach((a) => R(116 + Math.round(a * s), 56, 1, 5, OUTL)); if (u1 < 0.5) { rbox(116 - Math.floor(w / 2), 60, w, 11, "#FFFFFF"); if (w > 12) { R(112, 63, 9, 1, "#C3CCDA"); R(112, 66, 9, 1, "#C3CCDA"); } } }
        /* the person comes up the steps */
        const X = 128, Y0 = DK - 71; if (t > PE) { let x, f, st = 0, o = { d: -1, smile: 1 }; if (t < PE1) { const u = run1(t, PE, PE1); x = lerp(206, 158, u); f = lerp(DK + 52, DK, u); st = ft(t, 1); } else if (t < PE2) { const u = run1(t, PE1, PE2); x = lerp(158, X, u); f = DK; st = ft(t, 1); } else { x = X; f = DK; if (t > SP1) { o.d = -1; o.dy = 1; o.up = -1; } } f = Math.round(f) - (st ? Math.floor(t * 7) % 2 : 0); const Y = f - 71; stand(K, n, x, f, Object.assign(o, { step: st })); const a = [x + 5, Y + 46];
          if (t > SG - 0.3 && t < SG1 + 0.4) { const u = mov(t, SG - 0.3, SG) * (1 - mov(t, SG1, SG1 + 0.4)); arm2(K, n, a, [x - 1, Y + 55], [lerp(x + 1, x - 5, u), lerp(Y + 57, 65, u)]); } else if (t > GV - 0.4) { const u = mov(t, GV - 0.4, GV), v = mov(t, GV1, GV1 + 0.6); const h = [lerp(lerp(x + 1, x - 9, u), x - 1, v), lerp(lerp(Y + 57, 61, u), Y + 51, v)]; arm2(K, n, a, [x - 4 - v, Y + 54 + v * 2], h); if (t > GV1 - 0.3) { tea(h[0], h[1] - 2, t > GV1); rbox(Math.round(h[0]) - 3, Math.round(h[1]) - 5, 4, 5, tint(n, 8, 10)); } } else rest(K, n, x, Y, -1); rest(K, n, x, Y, 1); }
        /* the small agent in its folding chair, flask beside it */
        { const f = DK - 1, sc = 0.86, hed = f - Math.round(41 * sc), open = 1 - mov(t, CL, CL1); seg1(K, [AX - 14, f], [AX + 8, f - 14], OUTL, 2); seg1(K, [AX + 12, f], [AX - 12, f - 14], OUTL, 2); rbox(AX - 17, f - 34, 5, 24, "#7FD8AE"); rbox(AX - 15, f - 14, 29, 4, "#7FD8AE"); R(AX - 14, f - 13, 27, 1, "#DDF7EA");
          let k = -1; for (let i = 1; i <= NL; i++) { const at = (AX - 22 - X0 + PT * i) / V; if (t > at && t < at + 0.5 && t < SG) k = (t - at) / 0.5; } const cnt = (() => { let c = 0; for (let i = 1; i <= NL; i++) if (t > (AX - 22 - X0 + PT * i) / V + 0.25 && (AX - 22 - X0 + PT * i) / V < SG) c++; return c; })();
          const look1 = t > PE1 && t < CL1; botS(K, AX, f - 9, sc, SK, { na: 1, sit: 1, d: look1 ? 2 : t > SP ? -1 : t > FK ? 2 : 1, up: look1 ? 0 : -1, happy: t > CL1 && t < FK ? 1 : 0, tongue: t < PE1 && t > 0.3 ? 1 : 0 });
          const S2 = [AX + 9, f - 9 - 13], S1 = [AX - 9, f - 9 - 13]; void S1; void S2; const bx = AX + 1, by = f - 16;
          if (open > 0.05) { const w = Math.round(12 * open); poly(K, [[bx - 11, by - 4], [bx, by - 2], [bx, by + 7], [bx - 11, by + 5]], "#FFFFFF"); poly(K, [[bx, by - 2], [bx + w, by - 4], [bx + w, by + 5], [bx, by + 7]], "#FFFFFF"); for (let i = 0; i < Math.min(6, cnt + 3); i++) R(bx - 9 + (i % 3) * 3, by - 1 + Math.floor(i / 3) * 4, 1, 3, "#4F7BEF"); if (w > 9) for (let i = 0; i < Math.max(0, cnt); i++) R(bx + 2 + (i % 3) * 3, by - 1 + Math.floor(i / 3) * 4, 1, 3, "#4F7BEF"); }
          else { const v = mov(t, PC, PC1), nx = lerp(bx - 8, AX - 6, v); rbox(Math.round(nx) - 4, by - 3, 14, 10, "#6C8EF5"); R(Math.round(nx) - 3, by - 2, 12, 1, "#A9BFFF"); R(Math.round(nx) - 2, by - 3, 1, 10, "#4F7BEF"); }
          /* the pencil: at work, then behind the ear */
          const L = (e, h) => armB(K, AX, f - 9, sc, -1, e, h), Q = (e, h) => armB(K, AX, f - 9, sc, 1, e, h); let lh = [AX - 11, by + 2], le = [AX - 14, by - 1], rh = [AX + 13, by + 2], re = [AX + 15, by - 2];
          if (t < CL) { const z = k >= 0 ? Math.sin(k * Math.PI) * 3 : 0; rh = [bx + 10, by - 2 + z]; re = [AX + 16, by - 4]; pencil(K, [rh[0] + 5, rh[1] - 7], [rh[0] - 3, rh[1] + 3]); }
          else if (t < PC1) { const u = mov(t, PC, PC1), g = mov(t, CL, CL1); rh = u > 0 ? [lerp(AX + 11, AX + 18, u), lerp(by, hed + 8, u)] : [lerp(bx + 10, AX + 11, g), by]; re = [AX + 19, by - 6]; const p = [rh[0] - 1, rh[1] - 1]; pencil(K, [p[0] + 4, p[1] - 6], [p[0] - 3, p[1] + 4]); }
          if (t >= PC1) pencil(K, [AX + 19, hed + 1], [AX + 11, hed + 11]);
          /* the flask and two cups of tea */
          const flask = (x, y, tl) => { x = Math.round(x); y = Math.round(y); if (tl) { poly(K, [[x - 1, y - 6], [x + 7, y - 1], [x - 1, y + 12], [x - 9, y + 7]], "#CDB8FF"); poly(K, [[x + 1, y - 9], [x + 8, y - 5], [x + 7, y - 1], [x - 1, y - 6]], "#FFFFFF"); } else { rbox(x - 4, y - 14, 9, 15, "#CDB8FF"); R(x - 3, y - 9, 7, 2, "#F1EBFF"); rbox(x - 3, y - 18, 7, 5, "#FFFFFF"); } };
          if (t < FK) flask(AX - 24, f, 0);
          let cupA = null, pour = 0;
          if (t >= FK) { const u = mov(t, FK, FK1), a = t > P1 && t < P1E, b = t > P2 && t < P2E, dn = mov(t, P2E, P2E + 0.4), g = mov(t, GV, GV1); if (u < 1) { flask(lerp(AX - 24, AX - 15, u), lerp(f, by + 3, u), 0); lh = [lerp(AX - 24, AX - 15, u), lerp(f - 9, by - 5, u)]; le = [AX - 17, by + 2]; rh = [AX + 16, by - 1]; re = [AX + 16, by + 4]; }
            else if (t < P2E) { const tl = a || b; if (tl) { lh = [AX - 3, by + 4]; le = [AX - 14, by + 6]; flask(AX + 2, by + 3, 1); } else { lh = [AX - 13, by - 4]; le = [AX - 18, by + 2]; flask(AX - 13, by + 4, 0); } rh = [AX + 15, by + 7]; re = [AX + 17, by + 1]; if (t < GV + 0.01) cupA = [rh[0], rh[1] - 1, t > P1 + 0.4]; else if (t < GV1) { rh = [lerp(AX + 15, 118, g), lerp(by + 7, 61, cl(g * 2))]; re = [AX + 20, by + 3]; cupA = [rh[0], rh[1] - 1, 1]; } else { const v = mov(t, GV1, P2); rh = [lerp(118, AX + 15, v), lerp(61, by + 7, cl(v * 2 - 1))]; re = [AX + 17, by + 1]; cupA = [rh[0], rh[1] - 1, t > P2 + 0.4]; } if (tl && t < (a ? P1E : P2E) - 0.2) pour = 1; }
            else { flask(lerp(AX - 13, AX - 24, dn), lerp(by + 4, f, dn), 0); lh = [AX - 11, by + 2]; le = [AX - 15, by - 1]; rh = [AX + 15, lerp(by + 7, by + 2, dn)]; re = [AX + 17, by + 1 + dn * 5]; cupA = [rh[0], rh[1] - 1, 1]; } }
          L(le, lh); Q(re, rh); if (cupA) { tea(cupA[0], cupA[1], cupA[2]); if (pour) { R(AX + 10, by - 6, 5, 1, "#C9954F"); R(AX + 14, by - 5, 1, 4, "#C9954F"); } } }
        function tea(x, y, full) { x = Math.round(x); y = Math.round(y); rbox(x - 4, y - 8, 9, 9, "#FFFFFF"); R(x - 3, y - 3, 7, 2, "#7FD8AE"); if (full) { R(x - 3, y - 7, 7, 1, "#C9954F"); [0, 1].forEach((i) => { for (let j = 0; j < 4; j++) R(x - 1 + i * 3 + Math.round(Math.sin(t * 4 + j + i)), y - 10 - j, 1, 1, "#C3CCDA"); }); } }
      }, (g) => { const A = mpl(g, "code and prompts", { size: 16, fill: "#FFFFFF" }).g, B = mpl(g, "usage events", { size: 15, fill: "#FFF6CF" }).g, C = mpl(g, "Off", { size: 17, fill: "#E3F1FF" }).g; return (t) => { popQ(A, t, LA, 24, 74); popQ(B, t, LB, 53, 45, CL - 0.1); const u = mov(t, SG, SG1), s = Math.abs(Math.cos(u * Math.PI)); see(C, u > 0.55 ? 1 : 0); put(C, 116 * 4, 65 * 4, Math.max(0.01, s), 1); }; });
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
