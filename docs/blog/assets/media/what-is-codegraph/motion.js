/* Bright coded scenes for "What is CodeGraph?". Vanilla JS, no library.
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
  /* the office basket: paper, an ink bottle and a plant. x is its middle, y its foot */
  const bask = (K, x, y) => { const { R, box, rbox } = K; x = Math.round(x); y = Math.round(y); box(x - 13, y - 26, 10, 15, "#FFFFFF"); [23, 20, 17].forEach((a) => R(x - 11, y - a, 6, 1, "#A9BEE8")); rbox(x - 2, y - 20, 8, 10, BLU); rbox(x - 1, y - 23, 6, 4, OUTL); R(x - 1, y - 18, 2, 4, "#C9D7FF"); [[9, 24, 4], [6, 21, 3], [12, 21, 3]].forEach(([a, b, r]) => pxDisc(K, x + a, y - b, r + 1, OUTL)); [[9, 24, 4], [6, 21, 3], [12, 21, 3]].forEach(([a, b, r]) => pxDisc(K, x + a, y - b, r, "#5FA651")); R(x + 8, y - 26, 2, 1, "#A4DB90"); box(x + 5, y - 17, 9, 7, "#B69CFF"); poly(K, [[x - 17, y - 13], [x + 17, y - 13], [x + 14, y - 1], [x - 14, y - 1]], "#DDB98D"); for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) R(x - 14 + i * 4 + (j % 2) * 2, y - 11 + j * 3, 2, 2, "#B9976F"); R(x - 17, y - 14, 35, 3, OUTL); R(x - 16, y - 13, 33, 1, "#F2DDBD"); };
  /* a parcel, x is its middle, y its foot */
  const parcel = (K, x, y, w, h) => { const { R, box } = K; x = Math.round(x - w / 2); y = Math.round(y - h); box(x, y, w, h, "#E3C08F"); R(x + 1, y + 1, w - 2, 1, "#F2DDBD"); const m = x + Math.round(w / 2) - 2; R(m, y + 1, 4, h - 2, MNT); R(x + 1, y + Math.round(h * 0.4), w - 2, 3, MNT); R(m, y + 1, 1, h - 2, MNL); };

  const ENG = "dwight";
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* a line along any curve f(k), k from 0 to 1 */
  const curve = (K, f, c, w = 1, k0 = 0, k1 = 1, n = 60) => { let a = f(k0); for (let i = 1; i <= n; i++) { const b = f(k0 + ((k1 - k0) * i) / n); seg1(K, a, b, c, w); a = b; } };
  /* a sheet of code: white with pale lines */
  const sheet = (K, x, y, w, h, fill = "#FFFFFF", ln = "#A9BEE8") => { x = Math.round(x); y = Math.round(y); K.box(x, y, w, h, fill); for (let i = 3, j = 0; i < h - 2; i += 3, j++) K.R(x + 2 + (j % 3 === 1 ? 2 : 0), y + i, w - 4 - (j % 3) * 2, 1, ln); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What is CodeGraph?", (K, t) => {
        const { R, P, box, rbox } = K, FL = 116, tug = (Math.sin(t * 2.6) + 1) / 2, tg = Math.round(tug * 2);
        /* the far wall of the library: shelves up to the ceiling, all full of small files */
        R(0, 0, AW, FL, "#EBD9BC"); const COL = ["#FFFFFF", "#EAF0FA", "#DCE6F8", "#ECE6FB", "#E0F4EA", "#FFF8E2", "#F4F7FC"];
        for (let s = 0; s < 9; s++) { const y = 2 + s * 13; let x = 1, i = s * 31; while (x < AW) { const w = 3 + ((i * 7 + s * 5) % 3), h = 8 + ((i * 5 + s) % 3); R(x, y + 10 - h, w, h, COL[(i * 11 + s * 3) % 7]); R(x + w - 1, y + 10 - h, 1, h, "#C9CFE0"); if ((i * 3 + s) % 4 === 0) R(x, y + 13 - h, w - 1, 1, "#A9BEE8"); x += w; i++; } R(0, y + 10, AW, 3, "#C29468"); R(0, y + 10, AW, 1, "#DDB98D"); }
        [0, 40, 80, 120, 200, 240, 280, 317].forEach((x) => { R(x, 0, 3, FL, "#A37853"); R(x, 0, 1, FL, "#C29468"); });
        /* one tall window, and the sun that comes through it */
        box(140, -2, 42, 104, "#C29468"); K.vgrad(143, 0, 36, 99, "#BFE3FA", "#FFF9E6", 8); pxDisc(K, 168, 22, 6, "#FFE9A0"); R(160, 0, 2, 99, "#C29468"); [24, 50, 76].forEach((y) => R(143, y, 36, 2, "#C29468")); box(136, 100, 50, 4, "#DDB98D"); R(138, 104, 46, 12, "#DDB98D"); R(138, 104, 46, 1, "#A37853");
        /* the floor */
        R(0, FL, AW, 1, "#A37853"); R(0, FL + 1, AW, AH - FL, "#EBD9BC"); for (let y = FL + 6, d = 6; y < AH; y += d, d += 2) R(0, y, AW, 1, "#DDC8A4"); for (let i = -9; i <= 9; i++) seg1(K, [160 + i * 26, FL + 1], [160 + i * 46, AH], "#DDC8A4"); poly(K, [[146, FL + 1], [178, FL + 1], [214, AH], [96, AH]], "rgba(255,240,180,0.6)", null);
        /* two ladders on wheels */
        [[92, 0], [222, 1]].forEach(([x, k]) => { for (let y = 4; y < 118; y += 8) { R(x, y, 13, 3, OUTL); R(x, y + 1, 13, 1, "#DDB98D"); } [x - 2, x + 11].forEach((q) => { R(q, 0, 4, 122, OUTL); R(q + 1, 0, 2, 121, k ? "#DDB98D" : "#DDB98D"); pxDisc(K, q + 2, 123, 2, OUTL); }); });
        /* one thread: from the agent's hands to the ceiling, then through the whole library */
        const HX = 60, A = [116, 34 + tg], B = [204, 82 + tg], C = [279, 26 + tg];
        const file = (p, a, w, h) => { const c = Math.cos(a), s = Math.sin(a), q = (x, y) => [p[0] + x * c - y * s, p[1] + x * s + y * c]; pxDisc(K, Math.round(q(0, h / 2)[0]), Math.round(q(0, h / 2)[1]), 24, "rgba(255,228,140,0.5)"); poly(K, [q(-w / 2, -3), q(w / 2, -3), q(w / 2, h - 3), q(-w / 2, h - 3)], "#FFE08C"); [0.3, 0.48, 0.66, 0.84].forEach((k, i) => seg1(K, q(-w / 2 + 4, h * k), q(w / 2 - (i % 2 ? 8 : 4), h * k), "#B98F2E")); };
        file(A, -0.3 - tug * 0.05, 26, 31); file(B, 0.3 + tug * 0.05, 26, 31); file(C, -0.26 - tug * 0.05, 26, 31);
        const path = [(k) => [HX, lerp(141, 5, k)], (k) => qb([HX, 5], [82, 52], A, k), (k) => qb(A, [158, 112], B, k), (k) => qb(B, [256, 104], C, k), (k) => [C[0] + Math.sin(k * 5) * 2, C[1] + k * 0]];
        [[OUTL, 4], [MNT, 2]].forEach(([c, w]) => path.slice(0, 4).forEach((f) => curve(K, f, c, w)));
        rbox(HX - 4, 1, 9, 7, "#8E949E"); R(HX - 1, 3, 3, 3, MNT); [A, B, C].forEach(([x, y]) => { [[-5, -2], [5, -2]].forEach(([a, b]) => { pxDisc(K, x + a, y + b, 3, OUTL); pxDisc(K, x + a, y + b, 2, MNT); }); pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, MNL); });
        /* what the agent has already pulled down */
        ell(K, HX + 1, 143, 11, 3, OUTL); ell(K, HX + 1, 143, 10, 2, MNT); ell(K, HX + 1, 142, 6, 1, OUTL); ell(K, HX + 1, 142, 5, 0, MNL);
        /* the agent pulls */
        R(24, 144, 28, 3, SHD); robo(K, 38, 145, SK, { d: 3, up: 1, happy: 0, aR: [HX, 104 + tg * 2], aL: [HX, 124 + tg * 2] });
        /* the engineer looks up, mouth open */
        const px = 262, py = 81; R(px + 2, 145, 36, 3, SHD); fig(K, ENG, px, py); look(K, px, py, -1, 2, 1); R(px + 11, py + 24, 14, 9, tint(ENG, 8, 10)); ell(K, px + 17, py + 28, 5, 4, OUTL); ell(K, px + 17, py + 29, 3, 2, "#6B4A46");
        armW(K, ENG, [px + 31, py + 45], [px + 36, py + 54]); { const x = px - 12, y = py + 34; rbox(x, y, 11, 14, "#FFFFFF"); R(x + 1, y + 5, 9, 4, "#6C8EF5"); R(x - 1, y - 1, 13, 3, OUTL); R(x, y, 11, 1, "#A37853"); const q = Math.floor(t * 4) % 2; R(x + 4 + q, y - 6, 1, 2, "#A9B4C6"); R(x + 5 - q, y - 9, 1, 2, "#A9B4C6"); armW(K, ENG, [px + 5, py + 45], [x + 6, y + 11]); }
      });
    },
  };

  SC.bells = {
    dur: 13.4, still: 12.8,
    build(svg, api) {
      const L = { ask: "one question", src: "the source", calls: "the call paths", chg: "what a change could affect" };
      const HN = 0.8, H2 = 1.4, PL = 1.8, P2 = 2.1, P3 = 2.6, LIT = 2.4, FO = 3.1, FI = 4.5, W0 = 5.6, W1 = 7.2, BL = 9, B2 = 9.5;
      /* the house: a hall on the left, then four floors of rooms */
      const HX = 3, RX = 66, RR = 197, F = [17, 48, 79, 110, 143], MX = 131, SA = 98, SB = 164;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 144, "#CFE9FB", "#F8FDFF", 7); pxDisc(K, 20, 16, 8, "#FFE08C"); [[40, 26, 5], [47, 23, 7], [55, 26, 5]].forEach(([x, y, r]) => pxDisc(K, x, y, r, "#FFFFFF")); R(37, 27, 21, 5, "#FFFFFF"); R(0, 143, SW, 7, "#A9DDB4"); R(0, 143, SW, 1, "#7FB98C");
        const lit = cl((t - LIT) / 0.4), pull = t > PL ? (t < P2 ? run1(t, PL, P2) : 1 - mov(t, P2, P3)) : 0, wv = run1(t, W0, W1), sw = t > W1 - 0.15, bl = cl((t - BL) / 0.5), ring = t > PL && t < P3 + 0.5;
        /* one room: pale until its light comes on */
        const DIM = "#E7EAF2", room = (x0, x1, f, on, c1, c2) => { const y = F[f], h = F[f + 1] - y; R(x0, y, x1 - x0, h, DIM); for (let x = x0 + 5; x < x1; x += 9) R(x, y, 1, h - 5, "#DDE1EC"); if (on > 0) { R(x0, y, x1 - x0, h, c1); for (let x = x0 + 5; x < x1; x += 9) R(x, y, 1, h - 5, c2); } R(x0, y + h - 5, x1 - x0, 5, on > 0 ? c2 : "#D3D7E3"); };
        const win = (cx, y, on, w = 0) => { box(cx - 11, y, 23, 15, "#FFFFFF"); R(cx - 9, y + 2, 19, 11, "#CFE9FB"); R(cx, y + 1, 1, 13, "#C9CFDC"); const a = w ? Math.round((Math.sin(t * 5) + 1) * 2) : 0, c = on ? "#FFFFFF" : "#F4F6FB", e = on ? "#8FC3F7" : "#C9CFDC"; [[cx - 13, 1], [cx + 13, -1]].forEach(([x, k]) => { for (let j = 0; j < 19; j++) { const q = Math.round((a * j) / 19 + (w ? Math.sin(t * 5 + j / 3) * 0.8 : 0)), X = k > 0 ? x + q * k : x - 6 + q * k; R(X, y - 2 + j, 7, 1, c); R(X + (k > 0 ? 0 : 6), y - 2 + j, 1, 1, OUTL); R(X + (k > 0 ? 6 : 0), y - 2 + j, 1, 1, OUTL); R(X + 3, y - 2 + j, 1, 1, e); } }); R(cx - 15, y - 3, 31, 2, OUTL); };
        const table = (cx, fl, file, c) => { box(cx - 11, fl - 10, 23, 3, c ? "#DDB98D" : "#CDBFAE"); [cx - 9, cx + 7].forEach((x) => box(x, fl - 8, 3, 8, c ? "#C29468" : "#BBAE9F")); if (file) { sheet(K, cx - 5, fl - 23, 11, 14, c ? c : "#F7F8FC", c ? "#8E98AE" : "#C3CADA"); } };
        room(RX, MX, 0, bl, "#CFE8FF", "#B9DBFA"); room(MX, RR, 0, bl, "#CFE8FF", "#B9DBFA"); room(RX, MX, 1, sw ? 1 : 0, "#E3F7EE", "#CFEFE0"); room(MX, RR, 1, sw ? 1 : 0, "#E3F7EE", "#CFEFE0");
        room(RX, SA, 2, 0); room(SA, SB, 2, lit, "#FFF0B8", "#FFE59A"); room(SB, RR, 2, 0); room(RX, MX, 3, 0); room(MX, RR, 3, 0);
        if (bl > 0) [[98, 0], [164, 1]].forEach(([x]) => { const g = 0.5 + 0.25 * Math.sin(t * 3); ell(K, x, 32, 28, 13, `rgba(255,255,255,${0.55 * bl * g + 0.1})`); });
        if (lit > 0) { ell(K, MX, 96, 28, 14, `rgba(255,250,220,${0.75 * lit})`); }
        win(112, F[0] + 6, bl > 0, bl > 0); win(150, F[0] + 6, bl > 0, bl > 0); table(84, F[1] - 1, 1, bl > 0 ? "#EAF5FF" : 0); table(179, F[1] - 1, 1, bl > 0 ? "#EAF5FF" : 0);
        table(82, F[2] - 1, 1, sw ? "#DDF6EA" : 0); table(181, F[2] - 1, 1, sw ? "#DDF6EA" : 0); table(82, F[3] - 1, 1, 0); table(181, F[3] - 1, 1, 0); table(86, F[4] - 1, 1, 0); table(111, F[4] - 1, 1, 0); table(151, F[4] - 1, 1, 0); table(177, F[4] - 1, 1, 0);
        table(MX, F[3] - 1, t < FO, lit > 0 ? "#FFE08C" : 0);
        /* the wires from the source room, up through its ceiling to one bell on each side */
        const WA = [[MX, F[2] + 4], [106, F[2] + 4], [106, F[1] + 5]], WB = [[MX, F[2] + 4], [156, F[2] + 4], [156, F[1] + 5]];
        /* walls and floors */
        F.forEach((y, i) => { R(RX - 2, y - 1, RR - RX + 4, 3, OUTL); R(RX - 1, y, RR - RX + 2, 1, "#FFFFFF"); }); const wall = (x, a, b) => { R(x - 1, F[a], 3, F[b] - F[a], OUTL); R(x, F[a], 1, F[b] - F[a], "#FFFFFF"); }; wall(MX, 0, 2); wall(SA, 2, 3); wall(SB, 2, 3); wall(MX, 3, 4); wall(RR, 0, 4);
        /* the roof */
        box(RX - 5, 13, RR - RX + 8, 5, "#B69CFF"); R(RX - 4, 14, RR - RX + 6, 1, "#E6DEFF");
        const len = (W) => W.slice(1).map((p, i) => Math.abs(p[0] - W[i][0]) + Math.abs(p[1] - W[i][1])), along = (W, k) => { const l = len(W); let s = cl(k) * l.reduce((a, b) => a + b, 0); for (let i = 0; i < l.length; i++) { if (s <= l[i] || i === l.length - 1) { const u = Math.min(1, s / l[i]); return [lerp(W[i][0], W[i + 1][0], u), lerp(W[i][1], W[i + 1][1], u)]; } s -= l[i]; } };
        [WA, WB].forEach((W) => { curve(K, (k) => along(W, k), OUTL, 4); curve(K, (k) => along(W, k), "#D9DCE4", 2); if (wv > 0) { curve(K, (k) => along(W, k), MNT, 2, 0, wv); const p = along(W, wv); if (wv < 1) { pxDisc(K, Math.round(p[0]), Math.round(p[1]), 4, "rgba(127,216,174,0.45)"); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, "#FFFFFF"); } } }); pxDisc(K, MX, F[2] + 4, 3, OUTL); pxDisc(K, MX, F[2] + 4, 2, wv > 0 ? MNT : "#D9DCE4");
        const bell = (x, y, a, c) => { const s = Math.round(Math.sin(a) * 3), q = (dx, dy) => [x + dx + (s * dy) / 12, y + dy]; poly(K, [q(-3, 1), q(3, 1), q(6, 11), q(-6, 11)], c); seg1(K, q(-7, 12), q(7, 12), OUTL, 2); pxDisc(K, Math.round(x + s * 1.3), y + 14, 1, OUTL); };
        [106, 156].forEach((x, i) => { bell(x, F[1] + 5, sw ? t * 11 + i : 0, sw ? "#FFE08C" : "#DDE1EC"); if (sw && Math.floor(t * 6) % 2) [[-11, 8], [10, 8]].forEach(([a, b]) => { R(x + a, F[1] + 5 + b, 2, 2, MND); R(x + a - Math.sign(a) * -2, F[1] + b, 2, 2, MND); }); });
        /* the hall with the old bell board */
        R(HX, 40, RX - HX, 103, OUTL); R(HX + 1, 41, RX - HX - 2, 102, "#FFF8E6"); for (let x = HX + 8; x < RX - 2; x += 10) R(x, 42, 1, 96, "#F6EACB"); R(HX + 1, 138, RX - HX - 2, 5, "#EBD9BC"); box(HX - 3, 36, RX - HX + 3, 5, "#B69CFF"); R(HX - 2, 37, RX - HX + 1, 1, "#E6DEFF");
        box(8, 45, 53, 19, "#A37853"); R(9, 46, 51, 1, "#C29468"); [16, 28, 40].forEach((x, i) => { const q = ring ? Math.round(Math.sin(t * 14 + i) * 2) : 0; R(x, 47, 1, 3, OUTL); poly(K, [[x - 1 + (q >> 1), 49], [x + 1 + (q >> 1), 49], [x + 3 + q, 57], [x - 3 + q, 57]], "#FFE08C"); R(x - 4 + q, 57, 9, 1, OUTL); P(x + q, 59, OUTL); });
        const cy = 108 + Math.round(pull * 9); R(51, 55, 5, cy - 55, OUTL); R(52, 55, 3, cy - 55, "#B69CFF"); for (let y = 57 + Math.round(pull * 9) % 4; y < cy; y += 4) R(52, y, 3, 1, "#E6DEFF"); rbox(49, cy - 1, 9, 9, "#B69CFF"); R(50, cy, 7, 1, "#E6DEFF");
        /* the agent: one hand holds the tray, the other pulls once */
        const up = mov(t, HN, H2) * (1 - mov(t, P3, P3 + 0.5)), CX = 21, FT = 143, TX = 49, TY = 127, aR = [lerp(TX - 12, 52, up), lerp(TY + 1, 102 + pull * 9, up)], got = t > FI;
        robo(K, CX, FT, SK, { d: t < P3 ? 2 : 3, up: t > LIT && t < FI - 0.4 ? 1 : t > W0 ? 1 : 0, happy: t > FI && t < FI + 0.9 || t > B2 + 0.6, aR });
        const fk = io(run1(t, FO, FI)), fp = t < FO ? null : qb([MX - 5, F[3] - 24], [74, 40], [TX - 6, TY - 15], fk);
        if (fp && got) sheet(K, fp[0], fp[1], 13, 15, "#FFE08C", "#B98F2E");
        /* the tray on its stand */
        R(TX - 2, TY + 2, 5, 15, OUTL); R(TX - 1, TY + 2, 3, 14, "#C29468"); box(TX - 7, 140, 15, 3, "#C29468");
        rbox(TX - 13, TY - 1, 27, 4, "#8FA9F8"); R(TX - 12, TY, 25, 1, "#C9D7FF"); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 2, SK.l);
        if (fp && !got) { pxDisc(K, Math.round(fp[0] + 6), Math.round(fp[1] + 7), 12, "rgba(255,228,140,0.45)"); sheet(K, fp[0], fp[1], 13, 15, "#FFE08C", "#B98F2E"); }
      }, (g) => {
        const A = mpl(g, L.ask, { size: 19, fill: PYL }).g, B = mpl(g, L.src, { size: 19, fill: PYL }).g, C = mpl(g, L.calls, { size: 19, fill: MNL }).g, D = mpl(g, L.chg, { size: 20, fill: "#DCEEFF" }).g;
        return (t) => { popPut(A, t, 0.4, 104, 292); popPut(B, t, FI + 0.1, 188, 578); popPut(C, t, W1 + 0.1, 524, 292); popPut(D, t, B2, 524, 32); };
      });
    },
  };

  /* a pigeon. x is its middle, y its feet, s its size, dir the side it looks at */
  const pigeon = (K, x, y, o = {}) => {
    const { s = 1, dir = -1, fly = -1, nap = 0, up = 0, legs = 1, cap = 1, c = "#B7C1D3", w = "#8E9BB5", nk = "#B69CFF" } = o, q = (n) => Math.max(1, Math.round(n * s)); x = Math.round(x); y = Math.round(y);
    const by = y - q(nap ? 6 : 10), hx = x + dir * q(nap ? 6 : 8), hy = by - q(nap ? 5 : 9);
    if (legs && !nap && fly < 0) [-2, 3].forEach((a) => K.R(x + Math.round(a * s), y - q(4), 1, q(4) + 1, "#B98F2E"));
    const parts = [[x, by, q(9), q(6)], [hx, hy, q(4), q(4)]]; poly(K, [[x - dir * q(6), by - q(2)], [x - dir * q(15), by + q(2)], [x - dir * q(14), by + q(5)], [x - dir * q(5), by + q(4)]], w);
    parts.forEach(([a, b, rx, ry]) => ell(K, a, b, rx + 1, ry + 1, OUTL)); seg1(K, [x + dir * q(5), by - q(2)], [hx, hy + q(2)], OUTL, q(7)); seg1(K, [x + dir * q(5), by - q(2)], [hx, hy + q(2)], nk, Math.max(1, q(7) - 2)); parts.forEach(([a, b, rx, ry]) => ell(K, a, b, rx, ry, c));
    K.R(hx + dir * q(5) - (dir < 0 ? q(3) - 1 : 0), hy, q(3), q(2), "#E3B93E"); if (nap) K.R(hx + dir * q(1) - 1, hy, 3, 1, OUTL); else K.R(hx + dir * q(1), hy - q(1), q(2), q(2), OUTL);
    if (fly >= 0) { const v = fly ? -1 : 1; poly(K, [[x - q(5), by - q(2)], [x + q(5), by - q(2)], [x - dir * q(4) + q(2), by + v * q(15) * (v < 0 ? 1 : 0.7)], [x - dir * q(7), by + v * q(13) * (v < 0 ? 1 : 0.7)]], w); }
    else if (up > 0) [-1, 1].forEach((k) => poly(K, [[x + k * q(3), by - q(1)], [x + k * q(8), by + q(2)], [x + k * q(14), by - q(3) - Math.round(up * 5)], [x + k * q(9), by - q(5) - Math.round(up * 4)]], w));
    else { ell(K, x - dir * q(3), by + q(1), q(7), q(3) + 1, OUTL); ell(K, x - dir * q(3), by + q(1), q(6), q(3), w); }
    if (cap) { K.R(hx - q(4), hy - q(5), q(9), q(3), OUTL); K.R(hx - q(3), hy - q(6), q(7), q(3), OUTL); K.R(hx - q(3), hy - q(5), q(7), q(2), BLU); K.R(hx + (dir < 0 ? -q(7) : q(3)), hy - q(3), q(5), 1, OUTL); }
    return { leg: [x + Math.round(3 * s), y - q(3)] };
  };

  SC.pigeon = {
    dur: 15, still: 12.6,
    build(svg, api) {
      const L = { jar: "the index stays here", use: "usage statistics", off: "telemetry off" };
      const TK = [0.7, 1.05, 1.4], CL = 1.9, C2 = 2.5, FO = 2.9, F1 = 4.4, B0 = 4.9, B1 = 6.3, T2 = [5.1, 5.5, 5.9], SW0 = 6.7, SW1 = 7.2, PA = 7.9, P2 = 8.6, SHR = 9, S2 = 9.9, SIT = 10.1, TB = 11, TE = 13.6;
      const WX = 84, OX = WX + 5, OY = 44, OW = 46, SILL = 80, DT = 113, AX = 72, BX = [122, 108];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 122, "#FFF8E6", "#FFFDF6", "#F8EBC9");
        const gone = t > SW1, wind = Math.sin(t * 2.2);
        /* the big sash window: the lower half is wide open from the first frame to the last */
        box(WX, 6, 56, 77, "#DDB98D"); R(WX + 1, 7, 54, 1, "#F2DDBD"); const O = clip(K, OX, 11, OX + OW, SILL); O.vgrad(OX, 11, OW, 70, "#BFE3FA", "#F4FBFF", 7); [[OX + 9, 57, 4], [OX + 15, 54, 6], [OX + 22, 57, 4]].forEach(([x, y, r]) => pxDisc(O, x + Math.round((t * 1.5) % 40) - 6, y, r, "#FFFFFF")); O.R(OX, 73, OW, 8, "#BFE6C9"); pxDisc(O, OX + 40, 74, 6, "#A4D9B1");
        const fpos = (a, b, k, h) => qb(a, h, b, k), SL = [WX + 30, SILL], FAR = [OX + 9, 36 + 14];
        /* birds outside, small and far away */
        const flap = Math.floor(t * 9) % 2; let home = 1; if (t > FO && t < F1) { home = 0; const k = io(run1(t, FO, F1)), p = fpos(SL, [OX - 14, 62], k, [OX + 32, 58]); pigeon(O, p[0], p[1], { s: lerp(1, 0.5, k), dir: -1, fly: flap }); const f = lerp(1, 0.5, k); O.R(p[0] - 3, p[1] - 3 * f, 8 * f + 1, 7 * f + 1, OUTL); O.R(p[0] - 2, p[1] - 3 * f + 1, 8 * f - 1, 7 * f - 1, "#FFFFFF"); }
        else if (t >= F1 && t < B0) home = 0; else if (t >= B0 && t < B1) { home = 0; const k = io(run1(t, B0, B1)), p = fpos([OX + OW + 14, 60], SL, k, [OX + 26, 68]); pigeon(O, p[0], p[1], { s: lerp(0.5, 1, k), dir: -1, fly: flap }); }
        /* the small bird: out, round and in again, with nothing on its legs */
        const PER = [WX - 2, SILL], tb = run1(t, TB, TE), out = tb > 0.12 && tb < 0.86; let bp = PER, bs = 0.62, bd = 1; if (tb > 0 && tb < 1) { const A = [OX + 11, 62], C1 = [OX + OW + 9, 60], N1 = [WX + 2, 58]; if (tb < 0.2) bp = qb(PER, N1, A, tb / 0.2), bd = 1; else if (tb < 0.5) { bp = qb(A, [OX + 26, 66], C1, (tb - 0.2) / 0.3); bd = 1; bs = lerp(0.62, 0.45, (tb - 0.2) / 0.3); } else if (tb < 0.8) { bp = qb(C1, [OX + 26, 58], A, (tb - 0.5) / 0.3); bs = lerp(0.45, 0.62, (tb - 0.5) / 0.3); bd = -1; } else { bp = qb(A, N1, PER, (tb - 0.8) / 0.2); bd = -1; } }
        const small = (Q) => pigeon(Q, bp[0], bp[1], { s: bs, dir: bd, fly: tb > 0 && tb < 1 ? Math.floor(t * 12) % 2 : -1, cap: 0, c: "#FFE9A0", w: "#FFD45E", nk: "#FFE9A0" });
        if (tb > 0.2 && tb < 0.8) small(O);
        /* the two sashes, both pushed up */
        box(OX - 1, 11, OW + 2, 31, null); [[OX, 12], [OX + 2, 16]].forEach(([x, y], i) => { const w = OW - i * 4; box(x, y, w, 27, "#FFFFFF"); box(x + 3, y + 3, w - 6, 20, "#DFF1FC"); R(x + Math.floor(w / 2) - 1, y + 3, 2, 20, "#FFFFFF"); }); seg1(K, [OX + 8, 33], [OX + 17, 22], "#FFFFFF", 2); R(OX - 1, 42, OW + 2, 2, OUTL); [OX + 14, OX + 28].forEach((x) => rbox(x, 40, 6, 3, "#8E949E"));
        [OX - 1, OX + OW].forEach((x) => R(x, 42, 1, 38, OUTL)); box(WX - 5, SILL, 66, 5, "#F2DDBD"); R(WX - 4, SILL + 3, 64, 1, "#DDB98D");
        /* curtains that move in the breeze */
        R(WX - 9, 5, 74, 2, OUTL); [[WX - 8, 1, 0], [WX + 64, -1, 1]].forEach(([x, k, i]) => { const G = i ? 0.3 : 1; let XL = 0, WL = 0; for (let j = 0; j < 62; j++) { const a = (j / 62) * (j / 62) * G, w = 9 + Math.round(a * (4 + wind * 4 + Math.sin(t * 3.1 + j / 9 + i) * 2)), q = Math.round(a * (5 + 5 * wind)) * (i ? 1 : -1), X = i ? x - 9 + (i ? 0 : 0) + q : x + q; R(X, 7 + j, w, 1, "#DFF6EC"); R(X, 7 + j, 1, 1, OUTL); R(X + w, 7 + j, 1, 1, OUTL); R(X + 3, 7 + j, 1, 1, "#BFF0D8"); R(X + 6, 7 + j, 1, 1, "#BFF0D8"); XL = X; WL = w; } R(XL, 69, WL + 1, 1, OUTL); });
        /* the shelf and the jar, closed all the time */
        box(3, 62, 62, 5, "#DDB98D"); R(4, 63, 60, 1, "#F2DDBD"); [10, 54].forEach((x) => box(x, 66, 4, 6, "#A37853")); { const x = 12, y = 16; rbox(x, y, 44, 46, "#EAF6FF"); R(x + 2, y + 1, 40, 1, "#FFFFFF"); [[4, 24, 13, 18], [15, 20, 13, 22], [27, 25, 13, 17], [8, 12, 12, 13], [23, 9, 13, 14]].forEach(([a, b, w, h], i) => sheet(K, x + a, y + b, w, h, i % 2 ? "#FFFFFF" : "#F4F7FC")); const th = (k) => [x + 5 + k * 34, y + 27 + Math.sin(k * 15) * 9]; curve(K, th, MND, 3); curve(K, th, MNT, 1); R(x + 3, y + 6, 2, 30, "#FFFFFF"); R(x + 6, y + 6, 1, 12, "#FFFFFF"); rbox(x - 2, y - 6, 48, 8, "#B69CFF"); R(x - 1, y - 5, 46, 1, "#E6DEFF"); for (let i = 0; i < 11; i++) R(x + 1 + i * 4, y - 3, 1, 3, "#947BE0"); rbox(x + 17, y - 10, 10, 5, "#B69CFF"); }
        /* the switch, with a picture of the card over it */
        { const x = 155, y = 56; R(x + 5, 67, 1, 45, "#D9DCE4"); box(x - 1, y - 13, 13, 11, gone ? "#EEF0F5" : "#FFFFFF"); [0, 1].forEach((i) => mkT(K, x + 1 + i * 5, y - 9, gone ? "#B8BEC6" : "#3F8F5E")); rbox(x, y, 11, 17, "#F4F6FA"); R(x + 3, y + 3, 5, 11, "#C9CFDC"); box(x + 2, gone ? y + 8 : y + 2, 7, 6, gone ? "#B8BEC6" : MNT); }
        /* the engineer */
        const px = 162, py = 78, r = mov(t, SW0, SW1) * (1 - mov(t, SW1 + 0.5, SW1 + 1)), push = t > SW1 ? 6 : 0; R(px + 2, 142, 34, 2, SHD); fig(K, ENG, px, py, -1, t > SW0 && t < SW1 + 0.6 ? -1 : 0); if (t > SW1 + 0.6) smile(K, ENG, px, py); armW(K, ENG, [px + 31, py + 45], [px + 34, py + 54]); armW(K, ENG, [px + 5, py + 45], [lerp(px - 1, 160, r), lerp(py + 54, 64 + push, r)]);
        /* the pigeon at home, the small bird next to it */
        if (tb <= 0.2 || tb >= 0.8) small(K);
        const sh = t > SHR && t < S2 ? Math.abs(Math.sin(((t - SHR) / (S2 - SHR)) * Math.PI * 2)) : 0, nap = t > SIT; if (home) { const o = nap ? { nap: 1 } : { up: sh, dir: t > SW1 && t < SHR ? 1 : -1 }; pigeon(K, SL[0], SL[1] - (nap ? -1 : 0) - Math.round(sh), o); }
        if (t > SIT + 0.6) [0, 0.5].forEach((q) => { const k = (t * 0.45 + q) % 1; pxDisc(K, Math.round(SL[0] - 16 - k * 5), Math.round(SILL - 14 - k * 12), 1 + Math.round(k * 2), "#A9BEE8"); pxDisc(K, Math.round(SL[0] - 16 - k * 5), Math.round(SILL - 14 - k * 12), Math.round(k * 2), "#FFFFFF"); });
        /* the agent at the desk ticks marks on a card */
        const card = (x, y, n, big) => { x = Math.round(x); y = Math.round(y); if (big) { rbox(x - 8, y - 15, 17, 16, "#FFFFFF"); for (let i = 0; i < 3; i++) { R(x - 6, y - 12 + i * 4, 6, 1, "#D9DCE4"); if (n > i) mkT(K, x + 2, y - 13 + i * 4, "#3F8F5E"); } } else { box(x - 4, y - 4, 8, 8, "#FFFFFF"); mkT(K, x - 2, y - 2, "#3F8F5E"); } };
        const CX = 98, CY = DT - 1, two = t > B0, TT = two ? T2 : TK, n = TT.filter((a) => t > a + 0.15).length, act = TT.find((a) => t > a - 0.2 && t < a + 0.25); let aR = [CX - 13, DT - 3], aL = [AX - 12, DT - 3], pen = 0; const idx = Math.min(2, TT.filter((a) => t > a - 0.15).length - 1);
        if ((t > 0.3 && t < 1.7) || (t > B0 && t < 6.3)) { pen = 1; aR = [CX - 1 + (act ? Math.round(Math.sin(t * 25)) : 0), CY - 9 + Math.max(0, idx) * 4]; }
        const LG = [SL[0] + 2, SILL - 2], cl0 = mov(t, CL - 0.15, C2), bk = mov(t, C2 + 0.15, C2 + 0.6), hold = t >= CL - 0.15 && t < C2 + 0.6; if (hold) aR = [lerp(lerp(CX, LG[0] - 5, cl0), CX - 13, bk), lerp(lerp(CY - 6, LG[1] + 6, cl0), DT - 3, bk)];
        const pw = mov(t, PA, P2), pwb = mov(t, P2 + 0.1, P2 + 0.6); if (t > PA && t < P2 + 0.6) aR = [lerp(lerp(CX, BX[0] + 5, pw), CX - 13, pwb), lerp(lerp(CY - 8, DT - 22, pw), DT - 3, pwb) - Math.sin(pw * Math.PI) * 6];
        robo(K, AX, 131, SK, { d: t < CL || (two && t < 6.4) ? 3 : t < F1 ? 3 : t > TB && t < TE ? 3 : 2, up: (t > CL && t < B0) || (t > SHR && t < TE) ? 1 : 0, happy: (t > FO + 0.3 && t < F1) || t > TE, aL, aR });
        /* the desk, the card on it, the box for the cards */
        R(42, 143, 112, 2, SHD); box(40, DT, 112, 5, "#DDB98D"); R(41, DT + 1, 110, 1, "#F2DDBD"); box(43, DT + 4, 106, 26, "#A37853"); R(44, DT + 5, 104, 1, "#C29468");
        const bx = BX[0] + 6, lid = mov(t, P2 + 0.05, P2 + 0.5); if (t < P2 + 0.05) { sheet2(K, bx - 7, DT - 16); sheet2(K, bx - 1, DT - 18); }
        if (pw > 0 && t < P2 + 0.1) card(lerp(CX, bx, pw), lerp(CY, DT - 6, pw * pw) - Math.sin(pw * Math.PI) * 14, 3, 1);
        rbox(bx - 11, DT - 11, 23, 12, "#B69CFF"); R(bx - 10, DT - 10, 21, 1, "#E6DEFF"); if (lid > 0) { const y = Math.round(lerp(DT - 34, DT - 14, lid)); rbox(bx - 13, y, 27, 5, "#8F74E6"); R(bx - 12, y + 1, 25, 1, "#CDB8FF"); } else { seg1(K, [bx + 11, DT - 11], [bx + 17, DT - 25], OUTL, 4); seg1(K, [bx + 11, DT - 11], [bx + 17, DT - 25], "#8F74E6", 2); }
        const show = t < CL - 0.15 || (t > B0 && t < PA); if (show) card(CX, CY, n, 1); if (hold && t < C2 + 0.15) card(lerp(CX, LG[0], cl0), lerp(CY - 7, LG[1], cl0), 3, 0); if (t >= C2 + 0.15 && t < FO) card(LG[0], LG[1], 3, 0);
        const reh = (b) => { seg1(K, [AX + 9, 116], b, OUTL, 5); seg1(K, [AX + 9, 116], b, SK.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, SK.l); }; if (pen) { seg1(K, [aR[0] + 3, aR[1] - 3], [aR[0] - 3, aR[1] - 9], OUTL, 3); seg1(K, [aR[0] + 2, aR[1] - 4], [aR[0] - 3, aR[1] - 9], BLU, 1); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 2, SK.l); } else if (hold || (t > PA && t < P2 + 0.6)) { pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 2, SK.l); }
      }, (g) => {
        const A = mpl(g, L.jar, { size: 19, fill: MNL }).g, B = mpl(g, L.use, { size: 20, fill: PYL }).g, C = mpl(g, L.off, { size: 19, fill: "#E6DEFF" }).g;
        return (t) => { popPut(A, t, 0.3, 136, 306); popPut(B, t, 1.5, 392, 516); popPut(C, t, SW1 + 0.1, 688, 146); };
      });
    },
  };
  SC.desk = {
    dur: 14, still: 13.4,
    build(svg, api) {
      const L = { small: "small reads get cleared", big: "one big answer stays" };
      const D = [5, 105], DW = 90, TOP = 100, FR = 112, AY = 109, BK = 1.2, BL = 1.7, OP = 2.4, O2 = 2.9, FND = 3.6, LBR = 9.2;
      /* left desk: a slip every 0.7 s, and after every third one the brush */
      const DROP = [1, 1.7, 2.4, 4.4, 5.1, 5.8, 7.8, 8.5, 9.2], SW = [3.2, 6.6, 10], SPOT = [27, 44, 61], CL2 = 11.4;
      /* right desk: the next sheet */
      const SH = 5.2, SX1 = 5.9, SX2 = 6.4, CM = 7, CM2 = 7.7, PUT = 8.2, PU2 = 8.7;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, 200, 150, 124, "#EEF6FF", "#FDFEFF", "#DCE8F6"); [32, 132].forEach((x) => { pane(K, x, 29, 37, 25); box(x - 3, 54, 43, 3, "#DDB98D"); });
        const thump = t > BL && t < BL + 0.25 ? 1 : 0;
        const desk = (x, j = 0) => { R(x, 144, DW + 2, 2, SHD); R(x, TOP - 1 + j, DW, FR - TOP + 2, OUTL); R(x + 1, TOP + j, DW - 2, FR - TOP, "#EBCFA3"); R(x + 1, TOP + j, DW - 2, 1, "#F6E2C2"); box(x, FR + j, DW, 5, "#DDB98D"); R(x + 1, FR + 1 + j, DW - 2, 1, "#F2DDBD"); box(x + 3, FR + 4 + j, DW - 6, 28 - j, "#A37853"); R(x + 4, FR + 5 + j, DW - 8, 1, "#C29468"); };
        const cup = (x, y) => { x = Math.round(x); y = Math.round(y); rbox(x + 4, y - 9, 4, 7, "#FFFFFF"); rbox(x - 5, y - 11, 10, 12, "#FFFFFF"); R(x - 4, y - 7, 8, 4, BLU); const q = Math.floor(t * 3) % 2; R(x - 2 + q, y - 15, 1, 2, "#A9B4C6"); R(x + 1 - q, y - 18, 1, 2, "#A9B4C6"); };
        const hnd = (p, C) => { const x = Math.round(p[0]), y = Math.round(p[1]); pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, C.l); };
        const limb = (a, b, C) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); hnd(b, C); };
        /* a slip: upright while it falls, flat on the desk */
        const slip = (x, y, a = 0) => { x = Math.round(x); y = Math.round(y); if (a) { box(x - 6, y - 11, 13, 12, "#FFFFFF"); [3, 5, 7].forEach((q) => R(x - 4, y - 11 + q, 9, 1, "#A9BEE8")); } else { poly(K, [[x - 5, y - 8], [x + 9, y - 8], [x + 7, y], [x - 7, y]], "#FFFFFF"); R(x - 3, y - 6, 9, 1, "#A9BEE8"); R(x - 3, y - 4, 8, 1, "#A9BEE8"); R(x - 4, y - 2, 7, 1, "#A9BEE8"); } };
        const ax = [D[0] + 48, D[1] + 40];
        /* ---- left ---- */
        const now = DROP.map((a, i) => { const s = Math.floor(i / 3), b = SW[s], sweep = i % 3 < 2 ? run1(t, b + 0.1 + (i % 3) * 0.24, b + 0.62 + (i % 3) * 0.24) : i < 6 ? run1(t, SW[s + 1] + 0.62, SW[s + 1] + 0.98) : 0; return { on: t > a, k: run1(t, a, a + 0.5), sp: SPOT[i % 3], sweep, i }; });
        const bi = SW.findIndex((b) => t > b - 0.4 && t < b + 1.5); let lh = null; if (bi >= 0) { const b = SW[bi], k = run1(t, b, b + 0.95), inn = mov(t, b - 0.4, b), out = mov(t, b + 1.05, b + 1.5); lh = [lerp(lerp(lerp(D[0] + 34, D[0] + 62, inn), D[0] + 9, k), D[0] + 34, out), TOP + 3 - Math.sin(inn * Math.PI) * 5]; }
        robo(K, ax[0], AY, SK, { d: lh ? -3 : 0, up: DROP.some((a) => t > a - 0.3 && t < a + 0.1) ? 1 : 0, happy: t > CL2 });
        desk(D[0]); cup(D[0] + 80, TOP + 8);
        const paper = now.filter((o) => o.sweep >= 1).length;
        now.forEach((o) => { if (!o.on) return; const y0 = TOP + 10, x0 = D[0] + o.sp - 4; if (o.sweep > 0) { const s = o.sweep; if (s < 0.6) slip(lerp(x0, D[0] + 7, s / 0.6), y0); else { const q = (s - 0.6) / 0.4; if (q < 1) slip(lerp(D[0] + 7, 10, q), lerp(y0, 128, q * q), 1); } } else if (o.k < 1) { const e = [D[0] + 14, D[0] + 16, D[0] + 80][o.i % 3], q = qb([e, -6], [e, 96], [x0, y0], o.k); slip(q[0], q[1], 1); } else slip(x0, y0); });
        /* the bin */
        if (paper > 2) [[4, 117], [11, 115]].slice(0, paper > 4 ? 2 : 1).forEach(([x, y]) => { box(x, y, 8, 7, "#FFFFFF"); R(x + 2, y + 2, 4, 1, "#A9BEE8"); }); poly(K, [[1, 123], [20, 123], [18, 144], [3, 144]], "#C9D7FF"); R(0, 120, 22, 4, OUTL); R(1, 121, 20, 2, "#E6EDFF"); [6, 11, 15].forEach((x) => R(x, 127, 1, 15, "#A9BEF5"));
        if (lh) { const [x, y] = lh, h = [x + 5, y - 9]; box(x - 6, y, 13, 4, "#8FA9F8"); for (let i = 0; i < 6; i++) { R(x - 5 + i * 2, y + 4, 1, 5, "#FFE9A0"); R(x - 4 + i * 2, y + 4, 1, 5, "#E3C873"); } R(x - 6, y + 4, 1, 5, OUTL); R(x + 7, y + 4, 1, 5, OUTL); R(x - 5, y + 9, 12, 1, OUTL); seg1(K, [x + 1, y], h, OUTL, 4); seg1(K, [x + 1, y], h, "#C29468", 2); limb([ax[0] - 8, AY - 16], h, SK); } else limb([ax[0] - 8, AY - 16], [ax[0] - 14, TOP + 1], SK); limb([ax[0] + 8, AY - 16], [ax[0] + 14, TOP + 1], SK);
        /* ---- right ---- */
        const bk = run1(t, BK, BL), op = mov(t, OP, O2), BX = D[1] + 40, by = lerp(-26, TOP + 10, bk * bk) + thump, cm = mov(t, CM + 0.2, CM2), cx = lerp(D[1] + 80, D[1] + 87, cm);
        const trying = t > SX1 && t < CM - 0.1, look2 = t < BK ? 0 : t < FND ? (t > O2 ? (Math.floor(t * 4) % 2 ? 2 : -2) : 0) : t < SH ? 2 : t < PU2 + 0.3 ? 3 : 0;
        robo(K, ax[1], AY, LI, { d: look2, up: t > BK - 0.3 && t < BL ? 1 : 0, happy: (t > FND && t < SH) || t > LBR + 0.5, unsure: t > SX2 && t < CM, aL: bk > 0 && bk < 1 ? [ax[1] - 18, AY - 24] : undefined, aR: bk > 0 && bk < 1 ? [ax[1] + 18, AY - 24] : undefined });
        desk(D[1], thump); if (thump) [[-33, 8], [33, 8], [-37, 4], [37, 4]].forEach(([x, y]) => pxDisc(K, BX + x, TOP + y, 2, "#FFFFFF"));
        const book = (x, f) => { x = Math.round(x); f = Math.round(f); if (op < 0.5) { const b = f - 19; box(x - 25, b, 50, 20, "#8F74E6"); R(x - 24, b + 1, 48, 2, "#CDB8FF"); box(x - 21, b + 4, 47, 12, "#FFFFFF"); for (let q = 0; q < 5; q++) R(x - 20, b + 6 + q * 2, 45, 1, "#D9DCE4"); R(x - 24, b + 1, 3, 18, "#6F55C9"); } else { box(x - 34, f - 1, 69, 3, "#8F74E6"); [-1, 1].forEach((k) => { const a = k < 0 ? x - 32 : x + 1, w = 32, on = k > 0 && t > FND; box(a, f - 11, w, 11, "#FFFFFF"); for (let q = 0; q < 4; q++) R(a + 1, f - 9 + q * 2, w - 2, 1, "#D9DCE4"); poly(K, k < 0 ? [[a, f - 11], [a + w - 1, f - 11], [a + w - 1, f - 20], [a + 5, f - 20]] : [[a, f - 11], [a + w - 1, f - 11], [a + w - 6, f - 20], [a, f - 20]], on ? "#FFF0B8" : "#FFFFFF"); [18, 16, 14].forEach((q, i) => R(a + 7, f - q, w - 14 - (i % 2) * 5, 1, on ? "#C99F35" : "#A9BEE8")); }); R(x, f - 20, 1, 20, OUTL); } };
        const HL = [ax[1] - 9, AY - 16], HR = [ax[1] + 9, AY - 16]; if (bk > 0) book(BX, by);
        cup(cx, TOP + 8);
        /* hands: at rest on the desk, then on the book, then the right one takes the next sheet */
        const flip = t > OP - 0.1 && t < O2 + 0.1 ? Math.sin(op * Math.PI) * 6 : 0, rl = bk >= 1 ? [BX - 29, TOP - 7] : [ax[1] - 14, TOP + 1], rr = bk >= 1 ? [lerp(BX + 20, BX + 14, t > O2 && t < FND ? (Math.sin(t * 8) + 1) / 2 : 0), TOP - 8 - flip] : [ax[1] + 14, TOP + 1];
        const up = mov(t, SH, SX1), dn = mov(t, SX1, SX2), bp = mov(t, SX2 + 0.1, CM), pt = mov(t, PUT, PU2), bq = Math.sin(bp * Math.PI) * 4, sx = lerp(lerp(BX + 26, BX + 37, dn), BX + 24, bp), sy = lerp(lerp(lerp(TOP - 2, TOP - 8, up), TOP - 2 + (t > SX2 && t < SX2 + 0.35 ? Math.round(Math.sin(t * 40)) : 0), dn), TOP - 3, bp) - bq, px = lerp(sx, BX + 38, pt), py = lerp(sy, TOP + 8, pt);
        if (bk <= 0 || bk >= 1) { if (t < SH) { limb(HL, rl, LI); limb(HR, rr, LI); } else { const sheetAt = [px, py]; { const x = Math.round(sheetAt[0]), y = Math.round(sheetAt[1]); box(x - 5, y - 13, 10, 14, "#FFFFFF"); [3, 5, 7, 9].forEach((q, i) => R(x - 3, y - 13 + q, 6 - (i % 2) * 2, 1, "#A9BEE8")); }
          /* the sheet waits on the open page while the hand moves the cup */
          const g1 = mov(t, CM - 0.05, CM + 0.2), g2 = mov(t, CM2 + 0.05, PUT + 0.1), hs = [px - 1, py - 13], hc = [cx - 1, TOP - 4], hold = g1 * (1 - g2), a = t < PU2 + 0.1 ? hs : [lerp(hs[0], BX + 20, mov(t, PU2 + 0.1, PU2 + 0.6)), lerp(hs[1], TOP - 8, mov(t, PU2 + 0.1, PU2 + 0.6))]; limb(HL, rl, LI); if (hold > 0.02) { limb(HR, [lerp(a[0], hc[0], hold), lerp(a[1], hc[1], hold)], LI); } else limb(HR, a, LI); } }
        if (t > FND) done(K, D[1] + 11, 72, cl((t - FND) / 0.25), 8); if (t > CL2) done(K, D[0] + 14, 72, cl((t - CL2) / 0.25), 8);
      }, (g) => {
        const A = mpl(g, L.small, { size: 19, fill: MNL }).g, B = mpl(g, L.big, { size: 19, fill: "#E6DEFF" }).g;
        return (t) => { popPut(A, t, SW[0] + 0.9, 200, 72); popPut(B, t, LBR, 600, 72); };
      });
    },
  };
  function mkT(K, x, y, c) { x = Math.round(x); y = Math.round(y); [[0, 1], [1, 2], [2, 1], [3, 0]].forEach(([a, b]) => K.R(x + a, y + b, 1, 1, c)); }
  function sheet2(K, x, y) { K.box(x, y, 9, 12, "#FFFFFF"); mkT(K, x + 2, y + 3, "#3F8F5E"); }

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
