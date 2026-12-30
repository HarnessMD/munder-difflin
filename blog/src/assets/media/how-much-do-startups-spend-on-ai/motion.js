/* Bright coded scenes for "How much do startups spend on AI?". Vanilla JS, no library.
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
  wear("phyV", "phyllis", { 7: "#F2C6A4", 8: "#F2C6A4", 13: "#8FC3F7", 14: "#E9F6FF", 15: "#6FA3DC" });
  /* a plain yellow pay packet */
  const envY = (K, x, y, w = 15, h = 10) => { x = Math.round(x); y = Math.round(y); K.rbox(x, y, w, h, YLW); K.R(x + 1, y + 1, w - 2, 1, "#FFF6BF"); const m = Math.floor(w / 2); for (let i = 1; i <= m - 1; i++) { K.P(x + i, y + 1 + Math.round(i * 0.55), YLD); K.P(x + w - 1 - i, y + 1 + Math.round(i * 0.55), YLD); } };
  /* one raised eyebrow; side 0 left, 1 right */
  const brow = (K, n, x, y, side, up) => { const a = x + (side ? 20 : 10); K.R(a - 1, y + 13, 7, 4, tint(n, 8, 10)); K.R(a - 1, y + 14 - up, 7, 2, OUTL); if (up) { K.R(a - 1, y + 14 - up, 1, 1, tint(n, 8, 10)); K.R(a + 5, y + 14 - up, 1, 1, tint(n, 8, 10)); K.R(a - 2, y + 15 - up, 1, 2, OUTL); } };
  /* things for the beach; (x, f) the middle of their foot */
  const deskT = (K, x, f) => { x = Math.round(x); f = Math.round(f); [-17, 14].forEach((a) => K.rbox(x + a, f - 16, 4, 16, "#C9A777")); K.rbox(x + 4, f - 16, 13, 11, "#EBCFA3"); K.R(x + 9, f - 11, 3, 1, OUTL); K.rbox(x - 20, f - 19, 41, 5, "#EBCFA3"); K.R(x - 19, f - 18, 39, 1, "#FBE9C6"); K.rbox(x - 14, f - 31, 18, 11, "#C9D3E4"); K.R(x - 12, f - 29, 14, 7, "#F4FAFF"); K.R(x - 6, f - 21, 3, 2, OUTL); K.rbox(x + 9, f - 25, 6, 7, "#CDB8FF"); };
  const chairO = (K, x, f) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 8, f - 28, 17, 15, "#8FC3F7"); K.R(x - 7, f - 27, 15, 1, "#DCEEFF"); K.rbox(x - 10, f - 13, 21, 5, "#8FC3F7"); K.rbox(x - 1, f - 9, 3, 6, "#A9B4C8"); K.R(x - 8, f - 4, 17, 2, OUTL); [-8, 0, 8].forEach((a) => K.rbox(x + a - 1, f - 3, 4, 4, "#4E5164")); };
  const mailB = (K, x, f, up = 0) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 2, f - 17, 4, 17, "#C9A777"); K.R(x - 10, f - 28, 20, 13, OUTL); K.R(x - 9, f - 29, 18, 1, OUTL); K.R(x - 9, f - 28, 18, 12, "#CDB8FF"); K.R(x - 9, f - 28, 18, 1, "#F1EBFF"); K.R(x - 3, f - 27, 1, 11, "#A58BEF"); K.R(x - 8, f - 23, 4, 1, OUTL); K.rbox(x + 5, f - 34 + (up ? 0 : 5), 5, 4, YLW); K.R(x + 5, f - 31, 1, 6, OUTL); };
  const palmP = (K, x, f, sw = 0) => { x = Math.round(x); f = Math.round(f); const T = spline([[x, f - 8], [x + 1, f - 18], [x - 1 + sw, f - 28]]); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]), 5, 1, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]), 3, 1, i % 4 ? "#D6B98A" : "#B8925E")); const h = [x - 1 + sw, f - 29]; [[-15, 3, -9, -6], [15, 3, 9, -6], [-11, -9, -7, -9], [11, -9, 7, -9], [0, -13, 1, -7]].forEach(([a, b, c, d]) => { const p = spline([h, [h[0] + c, h[1] + d], [h[0] + a, h[1] + b]]); p.forEach((q) => K.R(Math.round(q[0]) - 2, Math.round(q[1]) - 2, 4, 5, OUTL)); p.forEach((q, i) => K.R(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 3, i % 3 ? "#7FD8AE" : "#5FC296")); }); poly(K, [[x - 7, f - 10], [x + 7, f - 10], [x + 5, f], [x - 5, f]], "#FFE27A"); };
  /* sunglasses for an agent of size s that stands at (x, f) */
  const shades = (K, x, f, s) => { const y = Math.round(f - 35 * s), w = Math.round(9 * s), h = Math.round(7 * s); x = Math.round(x); K.R(x - Math.round(12 * s), y, Math.round(24 * s) + 1, 1, OUTL); [-1, 1].forEach((k) => { const a = k < 0 ? x - 1 - w : x + 2; K.R(a, y, w, h, OUTL); K.R(a + 1, y + 1, 2, 1, "#8FC3F7"); }); };
  /* the office dog from the front; u 0 slim, 1 a ball. o.wink, o.d eyes, o.eat, o.tl tail, o.dy head */
  const dogR = (K, x, f, u, o = {}) => { x = Math.round(x); f = Math.round(f); const { d = 0, up = 0, eat = 0, tl = 0, wink = 0, joy = 0, dent = 0 } = o, rx = Math.round(lerp(8, 41, u)), ry = Math.round(lerp(13, 30, u)), cy = f - Math.round(lerp(15, 31, u)), hy = f - Math.round(lerp(38, 41, u)) + (o.dy || 0);
    { const w = Math.sin(tl) * 4, a = [x + rx - 3, cy + Math.round(ry * 0.35)], p = spline([a, [a[0] + 8, a[1] - 3], [a[0] + 12 + w, a[1] - 11]]); [[OUTL, 3], [DG, 2]].forEach(([c, r]) => p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), r, c))); }
    if (u < 0.6) { [-1, 1].forEach((k) => lump(K, [[x + k * Math.round(rx * 0.7 + 3), f - 5, 5, 5]], DG)); }
    ell(K, x, cy, rx + 1, ry + 1, OUTL); ell(K, x, cy, rx, ry, DG); if (dent) { ell(K, x - rx, cy + 4, 4, 9, OUTL); }
    ell(K, x, cy + Math.round(ry * 0.25), Math.round(rx * 0.62), Math.round(ry * 0.7), DL); if (u > 0.4) { [-1, 1].forEach((k) => { const a = x + k * Math.round(rx * 0.55); ell(K, a, f - 4, 7, 4, OUTL); ell(K, a, f - 4, 6, 3, DL); K.R(a - 2, f - 3, 1, 3, DE); K.R(a + 2, f - 3, 1, 3, DE); }); }
    if (u < 0.6) [-6, 1].forEach((a) => { const h = Math.round(lerp(18, 8, u)); K.rbox(x + a, f - h, 6, h, DG); K.rbox(x + a - 1, f - 4, 7, 4, DL); });
    K.rbox(x - 8, hy + 8, 17, 5, BLU); pxDisc(K, x, hy + 14, 2, OUTL); K.R(x - 1, hy + 13, 3, 3, YLW); const h = hy; [x - 14, x + 9].forEach((q) => K.rbox(q, h - 6, 6, 15, DE)); K.rbox(x - 9, h - 8, 19, 17, DG); K.R(x - 7, h - 7, 15, 1, DL); K.rbox(x - 5, h + 1, 11, 7, DL, DL); K.rbox(x - 2, h, 5, 4, OUTL); if (eat) { K.rbox(x - 3, h + 4, 7, 3 + (eat > 1 ? 2 : 0), "#9E5650"); } else { K.R(x, h + 4, 1, 2, OUTL); K.R(x - 3, h + 6, 7, 1, OUTL); K.P(x - 4, h + 5, OUTL); K.P(x + 4, h + 5, OUTL); }
    [x - 6, x + 4].forEach((q, i) => { if (joy || (wink && i)) { K.R(q - 1, h - 2, 5, 1, OUTL); K.P(q - 2, h - 1, OUTL); K.P(q + 4, h - 1, OUTL); if (wink) K.R(q, h - 3, 3, 1, OUTL); } else { K.R(q, h - 4, 3, 5, "#FFFFFF"); K.R(q + (d > 0 ? 1 : 0), h - 3 - up, 2, 3, OUTL); } }); K.R(x - 6, h - 6, 3, 1, DE); K.R(x + 4, h - 6, 3, 1, DE); };
  /* a dog biscuit */
  const bone = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.R(x - 5, y - 3, 3, 7, OUTL); K.R(x + 3, y - 3, 3, 7, OUTL); K.R(x - 6, y - 2, 13, 5, OUTL); K.R(x - 5, y - 2, 11, 5, "#FFFFFF"); K.R(x - 6, y, 13, 1, OUTL); K.R(x - 5, y, 11, 1, "#FFFFFF"); K.R(x - 2, y - 2, 5, 1, OUTL); K.R(x - 2, y + 2, 5, 1, OUTL); K.R(x - 4, y - 1, 2, 1, "#DDE4EE"); };
  /* an open umbrella; h the hand, (x, y) the top of its cloth, r half its width */
  const umbO = (K, h, x, y, r, c = "#7FD8AE", l = "#BFF0D8") => { x = Math.round(x); y = Math.round(y); seg1(K, h, [x, y + 2], OUTL, 3); seg1(K, h, [x, y + 2], "#EBCFA3", 1); const H = Math.round(r * 0.72), p = []; for (let i = 0; i <= 16; i++) { const a = Math.PI + (i / 16) * Math.PI; p.push([x + Math.cos(a) * r, y + H + Math.sin(a) * H]); } for (let i = 4; i > 0; i--) { const a = x - r + (i * r) / 2, b = a - r / 2; for (let j = 0; j <= 4; j++) { const u = j / 4; p.push([lerp(a, b, u), y + H - Math.sin(u * Math.PI) * r * 0.16]); } } poly(K, p, c); poly(K, [[x - r * 0.88, y + H * 0.8], [x - r * 0.62, y + H * 0.36], [x - r * 0.3, y + H * 0.14], [x - r * 0.44, y + H * 0.8]], l, null); [-0.5, 0, 0.5].forEach((k) => { const q = []; for (let j = 0; j <= 8; j++) { const u = j / 8; q.push([x + k * r * Math.sin((u * Math.PI) / 2), y + 1 + (H - 2) * (1 - Math.cos((u * Math.PI) / 2))]); } if (k) for (let j = 0; j < 8; j++) seg1(K, q[j], q[j + 1], "#5FC296", 1); }); K.rbox(x - 1, y - 4, 3, 5, "#EBCFA3"); };
  /* a snail, 22 wide and 15 high; k the way it goes, c its shell */
  const snailS = (K, x, f, k, c, o = {}) => { x = Math.round(x); f = Math.round(f); const { t = 0, st = 0 } = o, B = "#F1DDB4", D = clip(K, -50, -50, 500, f + 1), z = Math.round(st); poly(D, [[x - k * 11, f], [x - k * 6, f - 3], [x + k * (6 + z), f - 3], [x + k * (7 + z), f - 9], [x + k * (11 + z), f - 9], [x + k * (12 + z), f - 2], [x + k * (10 + z), f]], B); const w = Math.sin(t * 2) * 0.8; [[7, 8], [11, 12]].forEach(([a, b]) => { seg1(D, [x + k * (a + z), f - 9], [x + k * (b + z) + w, f - 14], OUTL, 1); D.R(Math.round(x + k * (b + z) + w) - 1, f - 15, 2, 2, OUTL); }); D.R(x + k * (9 + z), f - 7, 1, 2, OUTL); D.R(x + k * (9 + z) - (k < 0 ? 1 : 0), f - 4, 2, 1, "#9E5650"); pxDisc(D, x - k, f - 8, 7, OUTL); pxDisc(D, x - k, f - 8, 6, c); ring(D, x - k, f - 7, 3, 1, "#FFFFFF"); D.R(x - k, f - 8, 2, 2, "#FFFFFF"); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "How much do startups spend on AI?", (K, t) => {
        const { R, rbox } = K, w = (2 * Math.PI * t) / 4, sw = Math.sin(w), u = (1 - Math.cos(w)) / 2;
        hall(K, 320, 180, 98, "#E6F5FF", "#FFFDF4", "#D9ECF8", ["#F4E6CB", "#E9D7B4"]); winS(K, 108, 12, 60, 46); rbox(236, 12, 60, 46, "#FFFFFF"); K.vgrad(239, 15, 54, 40, "#BFE3FA", "#F4FBFF", 4); { const D = clip(K, 239, 15, 293, 55); ell(D, 252, 57, 22, 9, "#BFEBCB"); cloudS(D, 260, 28); R(265, 14, 2, 42, "#FFFFFF"); } poly(K, [[132, 104], [176, 104], [214, 180], [150, 180]], "#FBF1DC", null); poly(K, [[258, 104], [302, 104], [340, 180], [276, 180]], "#FBF1DC", null);
        rbox(184, 20, 36, 26, "#FFFFFF"); R(186, 22, 32, 22, "#EFE9FF"); lump(K, [[196, 36, 5, 4]], "#A6E6C8"); lump(K, [[208, 32, 4, 6]], "#FFE27A"); treeP(K, 302, 134, 74);
        /* the cash window */
        ell(K, 48, 144, 48, 2, "#DECBA2"); rbox(6, 20, 6, 120, "#C9A777"); rbox(80, 20, 6, 120, "#C9A777"); K.vgrad(12, 30, 68, 66, "#FFF6DC", "#FFFDF4", 4); rbox(16, 40, 24, 5, "#EBCFA3"); [[18, 9, "#CDB8FF"], [23, 11, "#8FC3F7"], [28, 8, "#A6E6C8"], [33, 10, "#FFE27A"]].forEach(([x, h, c]) => rbox(x, 41 - h, 5, h, c));
        /* the queue */
        { const n = "kelL", X = 112, f = 143, Y = f - 71; ell(K, X + 18, f + 1, 20, 2, "#DECBA2"); stand(K, n, X, f, { d: -2, up: 1, smile: 1 }); rest(K, n, X, Y, 1); const h = [X - 9, 101 + sw * 0.8]; arm2(K, n, [X + 5, Y + 46], [X - 4, Y + 48], h); R(Math.round(h[0]) - 8, Math.round(h[1]) - 2, 6, 2, tint(n, 8, 10)); R(Math.round(h[0]) - 8, Math.round(h[1]), 6, 1, OUTL); }
        { const n = "stanG", X = 242, f = 143, Y = f - 71; ell(K, X + 18, f + 1, 20, 2, "#DECBA2"); stand(K, n, X, f, { d: -2, up: 1 }); const h = [X + 18, Y + 50 + Math.round(u)]; [[-4, 0], [4, 0]].forEach(([q]) => seg1(K, [h[0] + q, h[1] + 1], [h[0] + q * 0.4, h[1] - 4], OUTL, 1)); rbox(h[0] - 9, h[1], 18, 17, "#E9CFA0"); R(h[0] - 8, h[1] + 1, 16, 4, "#F6E6C8"); R(h[0] - 8, h[1] + 5, 16, 1, "#C9A777"); R(h[0] + 4, h[1] + 8, 1, 7, "#D6B98A"); arm2(K, n, [X + 5, Y + 46], [X - 1, Y + 57], [X + 8, h[1] + 9]); arm2(K, n, [X + 31, Y + 46], [X + 37, Y + 57], [X + 28, h[1] + 9]); }
        /* the hiking backpack */
        { const x = 194, C = "#6FA8EE", L = "#A9D0FA", D = "#5B8FD6", o = Math.round(u * 1.5); ell(K, x, 144, 40, 3, "#DECBA2");
          poly(K, [[x - 28, 66], [x - 25, 44], [x - 18, 38], [x + 18, 38], [x + 25, 44], [x + 28, 66]], D); poly(K, [[x - 22, 62], [x - 20, 47], [x + 20, 47], [x + 22, 62]], L, null); [-9, 9].forEach((a) => rbox(x + a - 2, 40, 5, 8, "#FFE27A"));
          [-1, 1].forEach((k) => { lump(K, [[x + k * 34, 118, 7, 13]], C); R(x + k * 34 - 5, 109, 11, 2, L); }); rbox(x + 31, 84, 8, 26, "#DDF7EA"); rbox(x + 32, 80, 6, 5, "#7FD8AE"); lump(K, [[x + 34, 118, 7, 13]], C); R(x + 29, 109, 11, 2, L);
          poly(K, [[x - 31, 66], [x + 31, 66], [x + 34, 92], [x + 32, 134], [x + 26, 142], [x - 26, 142], [x - 32, 134], [x - 34, 92]], C); R(x - 31, 92, 1, 40, L);
          ell(K, x, 66, 33 + o, 9, OUTL); ell(K, x, 66, 32 + o, 8, L); ell(K, x, 67, 28 + o, 6, OUTL); ell(K, x, 67, 27 + o, 5, "#3F5E96"); ell(K, x, 69, 20, 2, "#35507F");
          rbox(x - 24, 84, 49, 5, "#FFE27A"); R(x - 3, 83, 7, 7, OUTL); R(x - 2, 84, 5, 5, "#FFF6BF"); rbox(x - 22, 98, 45, 38, D); R(x - 21, 99, 43, 1, L); R(x - 21, 105, 43, 1, L);
          /* the agent holds it open by two cords */
          const f = 144, s = 0.76, hs = [-1, 1].map((k) => [x + k * (20 + o), 102 - o]); [-1, 1].forEach((k, i) => { const a = [x + k * (30 + o), 71]; seg1(K, a, hs[i], OUTL, 3); seg1(K, a, hs[i], "#FFE27A", 1); rbox(Math.round(hs[i][0]) - 2, Math.round(hs[i][1]) + 1, 4, 6, "#FFE27A"); }); botS(K, x, f, s, MA, { na: 1, d: -2, up: 1, dy: -o * 0.6 }); [-1, 1].forEach((k, i) => armB(K, x, f, s, k, [x + k * 19, f - 21], hs[i], MA)); }
        /* the founder leans out */
        { const n = "oscB", X = 44, Y = 44, k = 0.42 + u * 0.05, dx = Math.round(26 * k), g = [97, 92 + Math.round(sw)]; bust(clip(K, 0, 0, 320, 100), n, X, Y, { lean: k, d: 2 }); brow(slide(K, dx, 0), n, X, Y, 1, 1 + Math.round(u * 0.7)); brow(slide(K, dx, 0), n, X, Y, 0, -1);
          rbox(2, 96, 90, 6, "#EBCFA3"); R(3, 97, 88, 1, "#FBE9C6"); rbox(6, 102, 82, 40, "#EBCFA3"); for (let x = 16; x < 86; x += 12) R(x, 103, 1, 38, "#D6B98A"); rbox(14, 108, 66, 27, "#F5E2BE"); [0, 1, 2, 3].forEach((i) => envY(K, 12 + (i % 2) * 2, 86 - i * 4, 18, 11)); envY(K, 36, 87, 17, 10);
          arm2(K, n, [X + 5 + Math.round(k * 18), Y + 47], [X + 2, Y + 52], [X + 10, 95]); envY(K, g[0] - 3, g[1] - 6, 17, 11); arm2(K, n, [X + 31 + Math.round(k * 18), Y + 48], [X + 42, Y + 58], g); }
        rbox(0, 10, 92, 14, "#EBCFA3"); R(1, 11, 90, 1, "#FBE9C6"); for (let i = 0; i < 7; i++) { const x = 1 + i * 13; poly(K, [[x, 23], [x + 12, 23], [x + 12, 29], [x + 6, 33], [x, 29]], i % 2 ? "#FFFFFF" : "#CDB8FF"); }
      }, () => () => {});
    },
  };
  SC.beachtowel = {
    dur: 21.6, still: 19.4,
    build(svg, api) {
      const A = "oscB", B = "kelL", s = 0.62, TY = 42, WY = 113, AR = 3.3, HI = 4.3, UN = 5.5, UN1 = 8.6, SET = [9.6, 10.4, 11.2, 12], LIE = 13.5, LIE1 = 14.6, NU = [16, 16.8, 17.6];
      const IT = [[deskT, 156, 84], [chairO, 122, 86], [mailB, 183, 110], [palmP, 86, 82]];
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, tide = Math.sin(t * 1.2) * 2;
        /* the sand, the dunes and the water */
        K.vgrad(0, 0, 200, 22, "#BFE6FF", "#EAF8FF", 3); R(0, 20, 200, 130, "#FDF1D2"); [[20, 26, 30, 9], [74, 24, 34, 8], [128, 26, 34, 9], [182, 25, 30, 9]].forEach(([x, y, a, b]) => { ell(K, x, y, a, b, "#FBE6BC"); ell(K, x - 4, y - 2, a - 8, b - 4, "#FFF6DF"); }); R(0, 30, 200, 120, "#FDF1D2");
        [[8, 24], [30, 20], [52, 25], [84, 19], [108, 24], [140, 20], [166, 25], [190, 20]].forEach(([x, y], i) => [-3, -1, 1, 3].forEach((a) => seg1(K, [x + a * 0.6, y + 4], [x + a * 1.3 + Math.sin(t * 1.5 + i), y - 5 + Math.abs(a)], a % 2 ? "#7FD8AE" : "#5FC296", 1)));
        for (let i = 0; i < 70; i++) { const x = (i * 47 + 11) % 196, y = 44 + ((i * 29) % 66); R(x, y, 2, 1, i % 3 ? "#F3DFB3" : "#FFFAEB"); }
        /* the low fence with one tall post for each third */
        for (let x = 10; x <= 190; x += 10) { const big = (x - 10) % 60 === 0; rbox(x - 1, big ? 26 : 30, 3, big ? 14 : 9, big ? "#C9A777" : "#EBCFA3"); if (big) { pxDisc(K, x, 25, 3, OUTL); pxDisc(K, x, 25, 2, "#FFFFFF"); } } R(10, 33, 181, 1, "#C9A777");
        const wy = Math.round(WY + tide * 0.7); R(0, wy + 1, 200, 40, "#A9DDF7"); R(0, wy + 14, 200, 26, "#8FD0F2"); for (let x = 0; x < 200; x++) { const q = Math.round(Math.sin(x / 7 + t * 0.8) * 1.5); R(x, wy + q - 1, 1, 3, "#FFFFFF"); R(x, wy + q + 3, 1, 1, "#D6F1FF"); } for (let i = 0; i < 16; i++) { const x = (i * 41 + t * 3) % 210 - 8, y = 124 + ((i * 11) % 22); R(Math.round(x), y, 8, 1, "#D6F1FF"); }
        /* old wooden breakwaters at both sides */
        [3, 197].forEach((x) => { for (let y = 40; y < 142; y += 9) { rbox(x - 4, y, 8, 10, "#D6B98A"); R(x - 3, y + 1, 6, 2, "#F5E2BE"); } });
        /* the towel */
        const un = mov(t, UN, UN1), ye = lerp(TY, WY + 3, un), nd = NU.reduce((q, a) => q + mov(t, a, a + 0.25), 0) * 2, YM = 83, edge = (y) => 70 + nd * Math.exp(-(((y - YM) / 17) ** 2));
        const towel = () => { for (let y = TY; y < ye; y++) { const e = Math.round(edge(y)), k = y - TY, st = k < 3 || (k > 5 && k < 8) || (y > WY - 8 && y < WY - 5) || y > WY - 2; R(10, y, e - 10, 1, st ? "#FFFFFF" : "#7FD8AE"); R(10, y, 1, 1, OUTL); R(e, y, 1, 1, OUTL); if (!st) { R(13, y, 1, 1, "#BFF0D8"); R(e - 3, y, 1, 1, "#BFF0D8"); } } R(10, TY - 1, 60, 1, OUTL); if (un >= 0.99) { R(10, Math.round(ye), 60, 1, OUTL); for (let x = 12; x < 70; x += 4) R(x, Math.round(ye) + 1, 1, 3, "#5FC296"); } };
        if (t > UN - 0.4) towel(); if (nd > 0.2) for (let y = YM - 12; y < YM + 13; y += 3) R(Math.round(edge(y)) + 2, y, 1, 1, "#E3CB97");
        /* who stands where */
        const cry = (i) => t < SET[i] ? 0 : mov(t, SET[i], SET[i] + 0.55), pA = kfE(t, [[0.4, 222, 104], [2.6, 104, 100], [9.2, 104, 100], [10.1, 132, 106], [11, 132, 106], [11.9, 100, 108], [40, 100, 108]]), pB = kfE(t, [[0.4, 262, 98], [2.9, 156, 104], [9.1, 156, 104], [9.6, 152, 106], [10.5, 152, 106], [11.1, 160, 108], [40, 160, 108]]), gA = goesK(t, [[0.4, 222, 104], [2.6, 104, 100], [9.2, 104, 100], [10.1, 132, 106], [11, 132, 106], [11.9, 100, 108], [40, 100, 108]]), gB = t > 0.4 && t < 2.9 ? 1 : 0;
        /* carried: the desk on the head, the letter box under an arm, the chair and the palm */
        const at = (i) => { const [x, y] = i === 0 ? [pB[0], pB[1] - 35] : i === 1 ? [pA[0] + 15, pA[1] - 5] : i === 2 ? [pB[0] + 17, pB[1] - 6] : [pA[0] - 14, pA[1] - 5], u = cry(i), [, tx, ty] = IT[i], q = u >= 1 ? [tx, ty] : arcP([x, y], [tx, ty], u, u > 0 ? 14 : 0), jog = u === 0 && (i === 1 || i === 3 ? gA : gB) ? Math.abs(Math.sin(t * 9)) * 1.5 : 0; return [q[0] + (i === 3 && u >= 1 ? nd * 0.6 : 0), q[1] - jog]; };
        const item = (i) => { const [x, y] = at(i), tilt = i === 3 && NU.some((a) => t > a + 0.1 && t < a + 0.5) ? 2 : 0; if (cry(i) >= 1) ell(K, x, IT[i][2], 14, 1, "#EBD6A6"); if (i === 3) palmP(K, x, y, tilt + Math.sin(t * 1.5) * 0.7); else IT[i][0](K, x, y, 1); };
        const who = (n, p, go, items, dirs) => { const [x, f] = p; ell(K, x, f, 10, 1, "#EBD6A6"); items.filter((i) => cry(i) < 1 && i !== 0).forEach(item); const y = Math.round(f) - 36, L = cry(items[1]) < 0.3, Rr = cry(items[0]) < 0.3, hd = items[0] === 0; const nudge = t > NU[0] + 0.2 && t < 19; smP(K, n, x, f, { d: dirs, up: 0, step: go ? 1 + (Math.floor(t * 8) % 2) : 0, aL: hd ? (Rr ? [x - 15, y - 1] : null) : L ? [x - 12, y + 24] : null, aR: hd ? (Rr ? [x + 15, y - 1] : L ? [x + 13, y + 24] : null) : Rr ? [x + 12, y + 24] : null }); void nudge; if (hd && cry(0) < 1) item(0); };
        const look1 = t < 2.7 ? -1 : t < HI ? (Math.floor(t * 1.5) % 2 ? 1 : -1) : t < 9 ? -1 : t < 12.6 ? 1 : t > NU[0] + 0.2 ? -1 : 0;
        [0, 1, 3].filter((i) => cry(i) >= 1).forEach(item); [[B, pB, gB, [0, 2]], [A, pA, gA, [1, 3]]].sort((a, b) => a[1][1] - b[1][1]).forEach(([n, p, g, it]) => who(n, p, g, it, look1)); if (cry(2) >= 1) item(2);
        if (t > 12.1 && t < 13.2) [[118, 58], [150, 50], [176, 72]].forEach(([x, y], i) => { if (Math.floor(t * 5 + i) % 2) plus(K, x, y, "#6C8EF5"); });
        /* the agent */
        const roll = (x, y, r) => { rbox(Math.round(x) - 31, Math.round(y) - r, 63, r * 2 + 1, "#7FD8AE"); R(Math.round(x) - 30, Math.round(y) - r + 1, 61, 1, "#BFF0D8"); [-31, 26].forEach((a) => { R(Math.round(x) + a + 1, Math.round(y) - r + 1, 3, r * 2 - 1, "#FFFFFF"); }); R(Math.round(x) - 29, Math.round(y) + Math.max(1, r - 2), 58, 1, "#5FC296"); };
        if (t > AR && t < LIE1) { const x = kfE(t, [[AR, 40], [UN1 + 0.4, 40], [LIE, 40], [40, 40]])[0], f = kfE(t, [[AR, 16], [AR + 0.9, 44], [UN, 44], [UN1, WY - 7], [LIE - 0.7, WY - 7], [LIE + 0.2, 92], [40, 92]])[0], go = t < AR + 0.9 || (t > UN && t < UN1) || (t > LIE - 0.7 && t < LIE + 0.2), hi = t > HI && t < UN - 0.3, down = mov(t, UN - 0.35, UN), D = t < AR + 0.6 ? clip(K, 0, 0, 200, 200) : K, push = t > UN - 0.35 && t < UN1 + 0.1;
          const kn = run1(t, LIE + 0.3, LIE1), pose = { na: 1, d: hi ? 2 : 0, step: ft(t, go, 9), happy: t > UN1 && t < LIE ? 1 : 0 }; const Y0 = f; if (push || t < UN) { const r = Math.round(lerp(7, 2, un)); if (t < UN - 0.35) { /* on its head */ botS(D, x, Y0, s, SK, pose); roll(x, Y0 - 33, 7); [-1, 1].forEach((k) => { const wv = hi && k > 0; armB(D, x, Y0, s, k, [x + k * 13, Y0 - 17], wv ? [x + 19 + Math.sin(t * 11) * 2.5, Y0 - 22] : [x + k * 12, Y0 - 27]); }); }
            else { const ry = lerp(lerp(Y0 - 33, TY + 6, down), ye, un > 0 ? 1 : down); botS(K, x, Y0 - (un > 0 ? 0 : 0), s, SK, pose); if (un < 0.995) roll(x, Math.max(ry, Y0 + 3), r); [-1, 1].forEach((k) => armB(K, x, Y0, s, k, [x + k * 11, Y0 - 8], [x + k * 10, Y0 - 1 + (Math.floor(t * 7) % 2 ? 1 : 0)])); } }
          else if (kn < 1) { spinB(K, x, Y0 - 12 * kn, -Math.PI / 2 * io(kn), (Q) => { botS(Q, x, Y0, s, SK, Object.assign(pose, { na: 0 })); if (kn > 0.1) shades(Q, x, Y0, s); }); } }
        if (t >= LIE1) { /* flat on its back in the middle, head to the left */
          const cx = 42, cy = 83, nu = NU.findIndex((a) => t > a - 0.45 && t < a + 0.4), ext = nu >= 0 ? mov(t, NU[nu] - 0.45, NU[nu] + 0.22) : t > NU[2] + 0.35 ? 1 : NU.some((a) => t > a) ? 0.8 : 0, br = Math.sin(t * 2) * 0.5; ell(K, cx - 3, cy + 9, 18, 2, "#5FC296"); rbox(14, cy - 9, 11, 19, "#CDB8FF"); R(15, cy - 8, 9, 1, "#F1EBFF");
          const tip = lerp(cx + 15, edge(cy + 4) - 2, ext); seg1(K, [cx + 9, cy + 4], [tip, cy + 4], OUTL, 5); seg1(K, [cx + 9, cy + 4], [tip, cy + 4], SK.c, 3); spinB(K, cx, cy, -Math.PI / 2, (Q) => { const f = cy + 14; botS(Q, cx, f, s, SK, { na: 1, happy: 0 }); shades(Q, cx, f, s); [-1, 1].forEach((k) => armB(Q, cx, f, s, k, [cx + k * 13, f - 17 + br], [cx + k * 8, f - 24])); }); if (ext > 0) { rbox(Math.round(tip) - 1, cy + 1, 4, 7, SK.c); }
          NU.forEach((a) => { if (t > a + 0.1 && t < a + 0.45) [[-8, 1], [0, 3], [8, 1]].forEach(([q, w]) => seg1(K, [edge(YM) + 5, YM + 4 + q], [edge(YM) + 6 + w, YM + 4 + q * 1.3], OUTL, 1)); }); }
      }, (g) => { const L = mpl(g, "about a third", { size: 19, fill: "#FFFFFF" }).g, M = mpl(g, "everything else", { size: 19, fill: "#FFFFFF" }).g; return (t) => { popQ(L, t, UN1 + 0.3, 40, 61); popQ(M, t, SET[3] + 0.8, 130, 44); }; });
    },
  };
  SC.snacks = {
    dur: 23.6, still: 21.6,
    build(svg, api) {
      const W = "stanG", L = "kelL", N = "oscB", F = 126, DX = 100, G1 = 2.2, G2 = 4.6, H = [6.6, 7.4, 8.2], CO = 9.3, CO1 = 10.5, LK = 11.6, SU = 12.7, EX = 13.2, RE = 14.2, RE1 = 15.1, AP = 15.4, BO = 17, SL = 17.4, SL1 = 19, PK = 19.2, WK = 20.6, EAT = [G1 + 0.35, G2 + 0.35, H[0] + 0.5, H[1] + 0.5, H[2] + 0.5];
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K;
        /* the sunny office */
        hall(K, 200, 150, 76, "#E6F5FF", "#FFFDF4", "#D9ECF8", ["#F4E6CB", "#E9D7B4"]); winS(K, 62, 5, 76, 44); poly(K, [[74, 82], [126, 82], [150, 150], [70, 150]], "#FBF1DC", null); rbox(6, 8, 30, 20, "#FFFFFF"); R(8, 10, 26, 16, "#EFE9FF"); lump(K, [[16, 21, 4, 3]], "#A6E6C8"); lump(K, [[25, 18, 3, 5]], "#FFE27A");
        const fat = t < SL ? EAT.reduce((q, a, i) => q + [0.08, 0.12, 0.22, 0.26, 0.32][i] * mov(t, a, a + 0.5), 0) : 1 - mov(t, SL, SL1), see = t > LK && t < PK, lunge = EAT.find((a) => t > a - 0.25 && t < a + 0.35), sl = t > PK;
        /* the two at their desks */
        { const X = 4, Y = 31, wt = see || t > LK; bust(clip(K, 0, 0, 200, 86), L, X, Y, { d: wt ? 2 : t > H[0] - 0.3 && t < H[0] + 0.7 ? -2 : -1, up: 0, wide: see && t < SU ? 1 : 0, dy: see && t < LK + 0.5 ? -2 : 0, smile: t > PK ? 1 : 0 }); const u = Math.min(mov(t, H[0] - 0.4, H[0]), 1 - mov(t, H[0] + 0.55, H[0] + 0.9)); if (u < 0.02) { rest(clip(K, 0, 0, 200, 84), L, X, Y, 1); } }
        const inS = t < EX; if (inS || t < RE) { const st = mov(t, SU, SU + 0.4), wx = mov(t, EX, RE - 0.1), X = Math.round(lerp(160, 204, wx)), Y = Math.round(31 - st * 7); bust(clip(K, 0, 0, 200, 86), N, X, Y, { d: t > LK && t < EX ? -2 : t > EX ? 2 : t > H[2] - 0.3 && t < H[2] + 0.8 ? 2 : 1, wide: see && t < SU ? 1 : 0, dy: see && t < LK + 0.5 ? -2 : 0 }); }
        /* the desks */
        [[-4, 62, 0], [140, 66, 1]].forEach(([x, w, r]) => { rbox(x, 84, w, 6, "#EBCFA3"); R(x + 1, 85, w - 2, 1, "#FBE9C6"); rbox(x + 3, 89, w - 6, 26, "#F5E2BE"); R(x + 4, 113, w - 8, 1, "#D6B98A"); const m = r ? x + 34 : x + 6; rbox(m, 64, 26, 17, "#C9D3E4"); R(m + 1, 65, 24, 1, "#EEF2F8"); pxDisc(K, m + 13, 72, 2, "#FFFFFF"); rbox(m + 10, 80, 6, 5, "#A9B4C8"); if (r) { rbox(x + 5, 76, 7, 9, "#CDB8FF"); [0, 3].forEach((q) => R(x + 7 + q, 71, 1, 6, q ? "#6C8EF5" : "#5FC296")); } else rbox(x + 40, 80, 15, 5, "#FFFFFF"); });
        /* the dog */
        const eat = lunge !== undefined ? (t < lunge ? 2 : Math.floor(t * 9) % 2 ? 1 : 0) : 0, hy = F - Math.round(lerp(38, 41, fat)); const DF = F - Math.round(8 * mov(t, SL, SL1)); ell(K, DX, DF, Math.round(lerp(16, 44, fat)), 2, "#DECBA2"); const push = t > CO1 && t < LK ? Math.sin((t - CO1) * 9) : 0;
        dogR(slide(K, push > 0 ? Math.round(push * 1.5) : 0, 0), DX, DF, fat, { d: t < G1 + 0.6 ? 0 : t < G2 + 0.6 ? 1 : 0, eat, tl: t * (t < 9 || t > SL1 ? 9 : 4), joy: (t > EAT[4] + 0.4 && t < BO + 0.2) || (lunge !== undefined && t > lunge) ? 1 : 0, wink: (t > WK && t < WK + 0.5) || t > WK + 0.9 ? 1 : 0, dy: Math.round(Math.sin(t * 2) * 0.6) });
        if (t > SL && t < SL1) [-1, 1].forEach((k) => { const u = run1(t, SL, SL1); puff(K, DX + k * (20 + u * 34), hy + 8 - u * 14, 4 * (1 - u)); puff(K, DX + k * (28 + u * 26), hy + 20 - u * 6, 3 * (1 - u)); });
        /* a hand that holds a biscuit out to the dog */
        const give = (n, a, sh, el0, from, to) => { const u = Math.min(mov(t, a - 0.45, a), 1 - mov(t, a + 0.55, a + 0.95)); if (u <= 0.02) return; const h = [lerp(from[0], to[0], u), lerp(from[1], to[1], u)]; if (t < a + 0.5) bone(K, h[0] + (to[0] < DX ? 7 : -7), h[1] - 1); arm2(K, n, sh, [lerp(from[0], el0[0], u), lerp(from[1], el0[1], u)], h); };
        const mx = Math.round(lerp(18, 20, fat)); give(L, H[0], [35, 77], [50, 74], [40, 82], [DX - mx, hy + 5]); if (inS) give(N, H[2], [165, 77], [146, 70], [156, 82], [DX + mx, hy + 3]);
        { const u = Math.min(mov(t, H[1] - 0.45, H[1]), 1 - mov(t, H[1] + 0.55, H[1] + 0.95)); if (u > 0.02) { const h = [lerp(150, DX + mx + 1, u), lerp(120, hy + 10, u)], e = [lerp(152, 138, u), lerp(120, 112, u)]; if (t < H[1] + 0.5) bone(K, h[0] - 7, h[1] - 1); K.R(143, 105, 16, 10, "#D6B98A"); arm2(K, "jimL", [150, 112], e, h); } }
        /* the colleague who walks past, and comes back with coffee */
        { const P = [[0.4, -46], [G1 - 0.4, 38], [G1 + 0.9, 38], [G1 + 2.2, -46], [CO, -46], [CO1, 16], [LK, 16], [SU, 14], [40, 14]], X = Math.round(kfE(t, P)[0] + (push > 0 ? push * 3 : 0)), go = (t > 0.4 && t < G1 - 0.4) || (t > G1 + 0.9 && t < G1 + 2.2) || (t > CO && t < CO1), f = 143, Y = f - 71, cof = t > CO;
          if (X > -44) { ell(K, X + 18, f, 19, 1, "#DECBA2"); stand(K, W, X, f, { d: t > G1 + 0.9 && t < CO ? -2 : 2, step: ft(t, go, 8), wide: see && t < SU ? 1 : 0, dy: see && t < LK + 0.5 ? -2 : 0, smile: t < G1 + 1 || sl ? 1 : 0 });
            if (!cof) { const u = Math.min(mov(t, G1 - 0.5, G1), 1 - mov(t, G1 + 0.6, G1 + 0.9)), h = [lerp(X + 36, DX - 17, u), lerp(Y + 57, hy + 7, u)]; if (t < G1 + 0.5) bone(K, h[0] + 6, h[1] - 2); if (u > 0.02) arm2(K, W, [X + 31, Y + 46], [X + 36, Y + 50], h); else arm2(K, W, [X + 31, Y + 46], [X + 35, Y + 52], [X + 36, Y + 57]); rest(K, W, X, Y, -1); }
            else { const pu = mov(t, PK, PK + 0.5), pk = [X + 27, Y + 60]; if (pu < 0.5) { const h = [X + 33, Y + 47]; mugE(K, h[0] + 6, h[1] + 2, "#8FC3F7"); [0, 1].forEach((i) => R(h[0] + 4 + i * 3, Math.round(h[1] - 12 + Math.sin(t * 4 + i)), 1, 3, "#A9C6DA")); arm2(K, W, [X + 31, Y + 46], [X + 37, Y + 55], h); } else { const sl0 = tint(W, 6, 21); [[OUTL, 7], [sl0, 5]].forEach(([c, w]) => { seg1(K, [X + 31, Y + 46], [X + 37, Y + 55], c, w); seg1(K, [X + 37, Y + 55], pk, c, w); }); R(pk[0] - 3, pk[1] + 1, 7, 2, OUTL); }
              if (pu < 0.5) rest(K, W, X, Y, -1); else { const sl0 = tint(W, 6, 21); [[OUTL, 7], [sl0, 5]].forEach(([c, w]) => { seg1(K, [X + 5, Y + 46], [X - 1, Y + 55], c, w); seg1(K, [X - 1, Y + 55], [X + 9, Y + 60], c, w); }); R(X + 6, Y + 61, 7, 2, OUTL); } } } }
        /* the agent */
        { const x = kfE(t, [[3, 218], [G2 - 0.4, 128], [G2 + 0.9, 128], [G2 + 2, 220], [40, 220]])[0], s = 0.8, f = 141, go = t > 3 && (t < G2 - 0.4 || (t > G2 + 0.9 && t < G2 + 2)); if (t > 3 && t < G2 + 2) { ell(K, x, f, 13, 1, "#DECBA2"); const u = Math.min(mov(t, G2 - 0.5, G2), 1 - mov(t, G2 + 0.6, G2 + 0.9)), h = [lerp(x - 11, DX + 18, u), lerp(f - 9, hy + 8, u)]; botS(K, x, f, s, SK, { na: 1, d: t > G2 + 0.9 ? 2 : -2, up: t < G2 + 0.9 ? 1 : 0, step: ft(t, go, 9), happy: t > G2 + 0.3 ? 1 : 0 }); if (t < G2 + 0.5) bone(K, h[0] - 6, h[1] - 2); armB(K, x, f, s, -1, [x - 14, f - 16], h); armB(K, x, f, s, 1, [x + 11, f - 9], [x + 11, f - 6]); } }
        /* one owner */
        if (t > RE - 0.1) { const X = Math.round(kfE(t, [[RE, 204], [RE1, 152], [40, 152]])[0]), f = 143, go = t < RE1 && t > RE, tie = t > AP && t < AP + 0.9, on = mov(t, AP, AP + 0.4), put = t > BO - 0.7 && t < BO + 0.4 ? Math.sin(run1(t, BO - 0.7, BO + 0.4) * Math.PI) : 0, Y = f - 71; ell(K, X + 18, f, 19, 1, "#DECBA2"); stand(K, N, X, f, { d: t > BO && t < SL1 ? -2 : t > AP && t < AP + 1 ? 0 : -2, step: ft(t, go, 8), dy: tie ? 1 : 0, smile: t > AP + 1 ? 1 : 0, lean: 0 });
          if (on > 0.02) { const h = Math.round(lerp(4, 23, on)); [-8, 8].forEach((a) => seg1(K, [X + 18 + a, Y + 41], [X + 18 + a * 0.9, Y + 46], "#5FC296", 2)); rbox(X + 8, Y + 45, 21, h, "#7FD8AE"); R(X + 9, Y + 46, 19, 1, "#BFF0D8"); }
          if (tie) { const q = Math.sin(t * 16) * 1.5; arm2(K, N, [X + 5, Y + 46], [X - 3, Y + 55], [X + 3, Y + 58 + q]); arm2(K, N, [X + 31, Y + 46], [X + 39, Y + 55], [X + 33, Y + 58 - q]); }
          else if (t < BO) { const h = [X + 2 - put * 6, Y + 58]; if (t > AP + 1) { const b = [lerp(X + 6, DX, run1(t, BO - 0.5, BO)), lerp(Y + 60, 146, run1(t, BO - 0.5, BO))]; void b; } rest(K, N, X, Y, 1); arm2(K, N, [X + 5, Y + 46], [X - 3, Y + 53], h); } else { rest(K, N, X, Y, 1); if (t < BO + 0.4) arm2(K, N, [X + 5, Y + 46], [X - 4, Y + 54], [lerp(130, X + 1, run1(t, BO, BO + 0.4)), lerp(132, Y + 57, run1(t, BO, BO + 0.4))]); else rest(K, N, X, Y, -1); } }
        /* the bowl with its line */
        if (t > BO - 0.55) { const u = mov(t, BO - 0.55, BO), x = Math.round(lerp(152, DX, u)), f = Math.round(lerp(136, 147, u) - Math.sin(u * Math.PI) * 6), w = 31; ell(K, x, f, w + 1, 2, "#DECBA2"); ell(K, x, f - 17, w, 4, OUTL); ell(K, x, f - 17, w - 1, 3, "#DDF7EA"); poly(K, [[x - w, f - 17], [x + w, f - 17], [x + w - 6, f], [x - w + 6, f]], "#FFFFFF"); ell(K, x, f - 18, w - 2, 2, "#C9D3E4"); if (t > SL1 - 0.3) [[-12, 0], [0, -1], [12, 0]].forEach(([a, b]) => bone(K, x + a, f - 18 + b)); R(x - w + 3, f - 10, w * 2 - 5, 2, "#6C8EF5"); }
      }, (g) => { const Q = (s, z = 18) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("one more seat"), B = Q("one more tool"), C = Q("one owner", 17), D = Q("monthly cap"); return (t) => { popQ(A, t, G1 - 0.1, 71, 57, SU); popQ(B, t, G2 - 0.1, 129, 57, SU); popQ(C, t, AP + 0.7, 170, 129); popQ(D, t, BO + 0.2, 100, 138); }; });
    },
  };
  SC.snails = {
    dur: 24.6, still: 22.6,
    build(svg, api) {
      const s = 1, CX = 70, F = 134, U1 = 5.6, S1 = 6.6, A1 = 7.7, A2 = 8.7, DY = 10, DY1 = 11.4, OP = 11.9, OP1 = 12.6, BI = 13.4, SI = 15.6, SI1 = 16.8, CD = 17.2, LK = 18, TU = 18.9, ER = 19.6, ER1 = 21, PAD = [34, 115, 73, 33], UI = [47, 118], SN = [92, 133];
      const SNL = [[130, 139, 1.4, "#CDB8FF", -1], [190, 139, 2.2, "#8FC3F7", -1], [146, 148, 3, "#FFE27A", -1], [161, 139, 3.7, "#A6E6C8", -1], [178, 148, 4.3, "#CDB8FF", -1]];
      const W1 = (t) => kfE(t, [[0.3, -52], [3.6, 108], [6.4, 126], [9.2, 236], [40, 236]])[0], W2 = (t) => kfE(t, [[1.2, 216], [5, 26], [6.6, 4], [8.6, -60], [40, -60]])[0];
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, day = mov(t, DY, DY1), rain = 1 - mov(t, DY - 0.2, DY + 0.7), W = clip(K, 0, 0, 200, 150);
        /* the office and its lawn: first a light shower, then sunshine */
        K.vgrad(0, 0, 200, 60, day > 0.5 ? "#BFE6FF" : "#D9E8F6", "#F6FCFF", 6); { const sy = lerp(44, 17, day); if (day > 0.02) { for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + t * 0.15; if (day > 0.9) seg1(K, [22 + Math.cos(a) * 14, sy + Math.sin(a) * 14], [22 + Math.cos(a) * 18, sy + Math.sin(a) * 18], YLW, 2); } sunC(K, 22, Math.round(sy), 9); } }
        const cl0 = (x, y, a) => { const q = Math.round(x + day * a); lump(K, [[q, y, 20, 6], [q - 9, y - 5, 10, 6], [q + 7, y - 7, 12, 8]], "#EEF3FA"); K.R(q - 16, y + 3, 30, 1, "#D5DFEE"); }; cl0(34, 14, -110); cl0(92, 10, -170); cl0(160, 14, 110);
        rbox(104, 30, 110, 46, "#FFFDF4"); poly(K, [[98, 32], [106, 22], [214, 22], [214, 32]], "#CDB8FF"); [112, 136, 160, 184].forEach((x) => { rbox(x, 40, 16, 18, "#DDF1FF"); R(x + 7, 41, 2, 16, "#FFFFFF"); if (day > 0.5) R(x + 2, 43, 3, 6, "#FFFFFF"); }); K.R(104, 74, 100, 3, "#DDE4EE");
        [[20, 76, 34, 13], [70, 78, 34, 10]].forEach(([x, y, a, b]) => ell(K, x, y, a, b, "#CDEFD8")); const g0 = day > 0.5 ? "#CBEFC9" : "#BFE9CC", g1 = day > 0.5 ? "#A9DBA6" : "#98D3AE"; R(0, 76, 200, 74, g0); R(0, 76, 200, 1, g1); poly(K, [[-2, 98], [202, 98], [202, 112], [-2, 112]], day > 0.5 ? "#FBF0D8" : "#EFE8DA", null); R(0, 97, 200, 1, "#DCCFAF"); R(0, 112, 200, 1, "#DCCFAF");
        for (let i = 0; i < 64; i++) { const x = (i * 53 + 7) % 200, y = i % 3 ? 117 + ((i * 31) % 32) : 80 + ((i * 7) % 15); R(x, y, 1, 3, g1); R(x + 2, y - 1, 1, 4, g1); R(x + 4, y + 1, 1, 2, g1); } if (day > 0.6) [[14, 88], [44, 84], [88, 90], [186, 88], [12, 122], [28, 144]].forEach(([x, y], i) => { R(x, y, 1, 4, "#5FC296"); pxDisc(K, x, y - 1, 2, ["#FFFFFF", "#CDB8FF", "#FFE27A"][i % 3]); K.P(x, y - 1, YLW); });
        if (rain > 0.1) [[24, 105, 12], [104, 107, 14], [168, 103, 11]].forEach(([x, y, a]) => { ell(K, x, y, a, 2, "#CFE6F8"); const q = (t * 1.6 + x) % 1; ell(K, x + 3, y, Math.round(1 + q * 5), 1, "#FFFFFF"); ell(K, x + 3, y, Math.round(q * 4), 0, "#CFE6F8"); });
        /* the rain behind the people */
        if (rain > 0.02) for (let i = 0; i < 46 * rain; i++) { const v = 95 + (i % 5) * 12, y = ((i * 37 + t * v) % 168) - 10, x = (((i * 61 + 13) - y * 0.22) % 210 + 210) % 210; if (y > 20 && (i * 7) % 11 !== 3) seg1(K, [x, y], [x - 1.5, y + 6], "#8FB8E6", 1); }
        /* people under mint umbrellas */
        const walker = (n, X, k) => { const f = 110, Y = f - 71; if (X < -50 || X > 215) return; X = Math.round(X); ell(K, X + 18, f, 18, 1, "#CFC6AE"); const bob = Math.abs(Math.sin(t * 5.5)), h = [X + (k > 0 ? 33 : 3), Y + 45 - bob]; umbO(K, h, X + 18 + k * 4, Y - 25 - bob, 31); stand(K, n, X, f, { d: k * 2, step: ft(t, 1, 6), smile: 1 }); seg1(K, h, [X + 18 + k * 13, Y + 38], OUTL, 1); arm2(K, n, [X + (k > 0 ? 31 : 5), Y + 46], [X + (k > 0 ? 38 : -2), Y + 54], h); rest(K, n, X, Y, -k); };
        walker("oscB", W2(t), -1); walker("stanG", W1(t), 1);
        /* the snails */
        SNL.forEach(([x, f, a, c, k], i) => { const u = mov(t, a, a + 0.8) * (1 - mov(t, DY - 0.6 + i * 0.1, DY + 0.1 + i * 0.1)); if (u > 0.03) { const q = x + k * (t - a) * 1.1, D = clip(W, 0, 0, 200, f + 1); snailS(D, q, f + (1 - u) * 16, k, c, { t: t + i, st: Math.max(0, Math.sin(t * 2.4 + i)) * 1.4 }); [-9, -3, 4, 10].forEach((p) => R(Math.round(x) + p, f - 2, 1, 3, g1)); } });
        /* the bird */
        if (t > BI && t < 40) { const u = mov(t, BI, BI + 0.7), away = mov(t, SI - 0.3, SI + 0.5), x = lerp(lerp(212, 150, u), 184, away), y = lerp(lerp(84, 130, u), 122, away) - Math.sin(away * Math.PI) * 12, fly = u < 1 || (away > 0 && away < 1), X = Math.round(x), Y = Math.round(y); ell(K, X, 131 - Math.round(away * 8), 7, 1, g1); if (!fly) [-2, 2].forEach((a) => R(X + a, Y - 3, 1, 4, OUTL)); poly(K, [[X + 5, Y - 9], [X + 13, Y - 12], [X + 12, Y - 7]], "#6FA8EE"); lump(K, [[X, Y - 7, 7, 5], [X - 5, Y - 12, 4, 4]], "#8FC3F7"); ell(K, X - 1, Y - 5, 4, 2, "#F4FAFF"); poly(K, [[X - 10, Y - 13], [X - 14, Y - 11], [X - 10, Y - 10]], YLW); const bl = Math.floor(t * 1.4) % 5 === 0; R(X - 7, Y - 14, 2, bl ? 1 : 3, OUTL); if (fly) poly(K, [[X - 2, Y - 9], [X + 6, Y - 9], [X + 3, Y - 9 - 10 * Math.sin(t * 24)]], "#6FA8EE"); else R(X, Y - 8, 5, 2, "#6FA8EE"); if (!fly && t < SI) { const tl = Math.floor(t * 1.2) % 2; if (tl) askM(K, X - 2, Y - 28); } }
        /* the person who sits down beside the agent */
        const px = kfE(t, [[SI - 0.9, 206], [SI, 126], [40, 126]])[0], sit = mov(t, SI + 0.1, SI1 - 0.3);
        if (t > SI - 0.9) { const n = "kelL", X = Math.round(px), f = 142; ell(K, X + 18, f, 22, 1, g1); if (sit < 0.03) { const Y = stand(K, n, X, f, { d: -2, step: ft(t, t < SI, 8), smile: 1 }); rest(K, n, X, Y, -1); rest(K, n, X, Y, 1); } else { const Y = Math.round(lerp(f - 71, f - 62, sit)); bust(clip(K, 0, 0, 200, f - 4), n, X, Y, { d: -2, smile: 1 }); [[X + 8, X + 34], [X + 28, X + 2]].forEach(([a, b]) => { tube(K, [[a, f - 8], [b, f - 4]], 7, "#363846", "#4E5164"); }); rbox(X - 5, f - 7, 11, 7, "#6C8EF5"); rbox(X + 30, f - 7, 11, 7, "#6C8EF5"); const u = mov(t, CD, CD + 0.5), h = [lerp(X + 1, X - 4, u), lerp(Y + 57, Y + 13, u)]; if (u > 0.05) { const cx = Math.round(h[0]) - 14, cy = Math.round(h[1]) - 9; rbox(cx - 16, cy - 11, 33, 25, "#FFFFFF"); R(cx - 14, cy - 9, 29, 21, "#EAF6FF"); lump(K, [[cx, cy + 2, 10, 3], [cx - 4, cy - 1, 5, 4], [cx + 4, cy - 2, 5, 4]], "#FFFFFF"); [-6, 0, 6].forEach((a) => { R(cx + a, cy + 8, 1, 3, "#6C8EF5"); }); } arm2(K, n, [X + 5, Y + 46], [X - 4, Y + 50], u > 0.05 ? h : [X + 1, Y + 56]); arm2(K, n, [X + 31, Y + 46], [X + 37, Y + 53], [X + 31, Y + 56]); } }
        /* the agent */
        const um = t > OP - 0.6 && t < SI1 + 0.6, opn = mov(t, OP, OP1) * (1 - mov(t, SI1 - 0.2, SI1 + 0.4)); ell(K, CX, F + 13, 40, 2, g1);
        const d = t < 1 ? 0 : t < U1 ? (Math.floor(t * 0.9) % 2 ? 2 : -2) : t < S1 ? 1 : t < S1 + 0.5 ? 2 : t < A2 + 0.2 ? 0 : t < DY ? 0 : t < OP ? 0 : t < SI - 0.3 ? (Math.floor((t - OP1) * 1.1) % 2 ? 2 : -2) : t < LK + 0.4 ? 2 : 0, up = t < U1 - 0.2 && t > 1 ? 1 : 0, hap = t > A2 + 0.2 && t < DY + 0.9;
        if (um && opn > 0.05) umbO(K, [CX + 19, F - 19], CX + 12, F - 78 + (1 - opn) * 12, Math.max(4, Math.round(33 * opn)));
        else if (um) { seg1(K, [CX + 19, F - 12], [CX + 21, F - 50], OUTL, 6); seg1(K, [CX + 19, F - 18], [CX + 21, F - 48], "#7FD8AE", 4); K.R(CX + 20, F - 54, 2, 4, OUTL); }
        if (t > SI1 + 0.5) { seg1(K, [2, 146], [24, 137], OUTL, 7); seg1(K, [2, 146], [24, 137], "#7FD8AE", 5); seg1(K, [4, 144], [22, 136], "#BFF0D8", 1); seg1(K, [24, 137], [29, 135], OUTL, 3); }
        const wr = t > U1 && t < A2, rub = t > ER && t < ER1; botS(K, CX, F, s, SK, { na: 1, d, up, happy: hap || t > ER1 + 0.4 ? 1 : 0, oh: t > LK && t < LK + 0.8 ? 1 : 0, hx: 0 });
        /* its notepad with the two drawings */
        { const [x, y, w, h] = PAD; rbox(x, y, w, h, "#FFFFFF"); R(x + 1, y + h - 2, w - 2, 1, "#DDE4EE"); R(x + 1, y + 1, w - 2, 2, "#CDB8FF"); for (let i = 0; i < 9; i++) { rbox(x + 3 + i * 8, y - 2, 3, 5, "#DDE4EE"); }
          const a = mov(t, U1 + 0.1, U1 + 0.8), b = mov(t, S1 + 0.1, S1 + 0.9); if (a > 0.02) { const D = clip(K, x, y, x + 5 + 20 * a, y + h); umbO(D, [UI[0], 134], UI[0], 122, 9); D.R(UI[0] - 3, 133, 3, 1, OUTL); } if (b > 0.02) snailS(clip(K, x, y, 78 + 28 * b, y + h), SN[0], SN[1], -1, "#CDB8FF");
          const g = mov(t, A1, A2 - 0.1), e = t > ER ? cl((t - ER) / (ER1 - ER)) : 0; if (g > 0.02 && e < 1) { const D = clip(K, x, y, lerp(78, 58, e), y + h), tip = lerp(60, 77, g); seg1(D, [60, 128], [tip, 128], "#4E6FD0", 2); if (g > 0.9) { seg1(D, [77, 128], [73, 124], "#4E6FD0", 2); seg1(D, [77, 128], [73, 132], "#4E6FD0", 2); } } if (e > 0) for (let i = 0; i < 10; i++) { const q = 78 - i * 2; if (q > lerp(78, 58, e)) R(q, 125 + ((i * 3) % 6), 2, 1, "#EEF1F6"); }
          if (rub || (e >= 1 && t < ER1 + 2.6)) [[62, 137], [70, 138], [66, 135], [75, 136]].forEach(([p, q], i) => { if (e > i * 0.22 && t < ER1) R(p, q, 2, 1, "#A9C6F0"); }); }
        /* its hands: one holds the pad, one has the pencil or the umbrella */
        { const lh = [45, 115]; armB(K, CX, F, s, -1, [53, 115], lh); let h, a = 0; const ph = (tip, tn) => { const v = [6 * Math.cos(-0.9), 6 * Math.sin(-0.9)], g = [tip[0] + v[0] * 1.3, tip[1] + v[1] * 1.3], o = [tip[0] + v[0] * 3, tip[1] + v[1] * 3]; if (tn) pencil(K, tip, o); else pencil(K, o, tip); return g; };
          if (wr) { let p; if (t < U1 + 0.9) { const q = (t - U1) * 9; p = [UI[0] + Math.cos(q) * 6, 124 + Math.sin(q) * 4]; } else if (t < S1 + 0.1) p = [lerp(52, 90, run1(t, U1 + 0.9, S1 + 0.1)), 124]; else if (t < S1 + 0.95) { const q = (t - S1) * 9; p = [SN[0] + Math.cos(q) * 6, 126 + Math.sin(q) * 4]; } else p = [lerp(60, 77, mov(t, A1, A2 - 0.1)), 128]; h = ph(p, 0); }
          else if (um) h = [CX + 19, F - 19]; else if (t > TU) { const tw = mov(t, TU, TU + 0.5), p = t > ER1 ? [88, 117] : rub ? [lerp(77, 61, (t - ER) / (ER1 - ER)) + Math.sin(t * 26) * 2.5, 128 + Math.cos(t * 26)] : t < ER ? [90, 116] : [94, 114]; if (tw < 1) { const c = [CX + 25, F - 25], an = lerp(0.9, 0.9 + Math.PI, tw); pencil(K, [c[0] + Math.cos(an) * 9, c[1] - Math.sin(an) * 9], [c[0] - Math.cos(an) * 9, c[1] + Math.sin(an) * 9]); h = c; } else h = ph(p, 1); }
          else { h = [CX + 26, F - 23]; pencil(K, [h[0] - 4, h[1] + 5], [h[0] + 6, h[1] - 8]); void a; }
          armB(K, CX, F, s, 1, h[1] < F - 14 ? [CX + 16, F - 17] : [Math.max(CX + 20, (CX + 10 + h[0]) / 2 + 6), F - 14], h); }
      }, (g) => { const Q = (q, z = 18) => mpl(g, q, { size: z, fill: "#FFFFFF" }).g, A = Q("more AI"), B = Q("fewer hires planned"), C = Q("at the same time", 17); return (t) => { popQ(A, t, 2.2, Math.max(-40, Math.min(240, W1(t) + 22)), 9, 7.5); popQ(B, t, 4.4, 156, 117, DY - 0.3); popQ(C, t, ER1 + 0.1, 70, 141); }; });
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
