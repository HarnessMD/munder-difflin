/* Bright coded scenes for "What is Hindsight?". Vanilla JS, no library.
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
  const path1 = (K, Q, c, w) => { for (let i = 1; i < Q.length; i++) seg1(K, Q[i - 1], Q[i], c, w); };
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
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  const gasp = (K, n, x, y) => { K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); ell(K, x + 18, y + 28, 4, 3, "#4A2E34"); K.R(x + 16, y + 30, 5, 1, "#B9838A"); };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", PYL = "#FFE08C", BLU = "#6C8EF5", BLL = "#C9D7FF", LIL2 = "#B69CFF", LLL = "#E6DEFF", SHD = "rgba(38,34,46,0.16)";
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F6E5" }, YE = { c: "#FFD978", l: "#FFF3CC" };
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  /* along a list of points, each reached at its own time */
  const trip = (t, Q) => { if (t <= Q[0][0]) return Q[0].slice(1); for (let i = 1; i < Q.length; i++) if (t < Q[i][0]) return mix(Q[i - 1].slice(1), Q[i].slice(1), mov(t, Q[i - 1][0], Q[i][0])); return Q[Q.length - 1].slice(1); };
  const dot2 = (K, p, c) => { pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, c); };
  /* the agent of this page: 27 wide, 41 high, 47 with its aerial. aL and aR are the points its hands hold; a hand held high goes up behind the head */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0, oh = 0, ae = 1, legs = 1 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); dot2(K, b, C.l); }, hi = (q) => q && q[1] < foot - 28;
    if (legs) [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (ae) { R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); R(cx - 1, foot - 47, 3, 3, "#FFCA54"); }
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, ae ? "#FFCA54" : C.l)); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (oh) { R(cx - 1 + d, foot - 28, 3, 4, OUTL); P(cx + d, foot - 26, "#8E949E"); } else if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); }
    [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  /* a rectangle with round corners and a dark line */
  const rrect = (K, x, y, w, h, r, fill, line = OUTL) => { const one = (x, y, w, h, r, c) => { for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, c); } }; one(x, y, w, h, r, line); if (fill) one(x + 1, y + 1, w - 2, h - 2, Math.max(0, r - 1), fill); };
  const cloud = (K, x, y, c = "#FFFFFF") => [[0, 0, 4], [7, -3, 6], [15, 0, 4]].forEach(([a, b, r]) => pxDisc(K, Math.round(x + a), Math.round(y + b), r, c));

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What is Hindsight?", (K, t) => {
        const { R, P, box, rbox } = K; hall(K, AW, AH, 118, "#EAF4FF", "#FFFDF6", "#DCEAF8");
        /* the same desk in the office and in the mirror: x its left side, y its top */
        const desk = (Q, x, y, w, h) => { const pw = Math.round(w * 0.3); Q.box(x + 3, y + 5, w - 6, h - 8, "#A37853"); [x + 3, x + w - 3 - pw].forEach((a) => { Q.box(a, y + 5, pw, h, "#C29468"); [0, 1].forEach((j) => { Q.box(a + 2, y + 8 + j * 16, pw - 4, 15, "#D2A67A"); Q.R(a + (pw >> 1) - 3, y + 14 + j * 16, 6, 2, "#7A5A3E"); }); }); Q.box(x, y, w, 6, "#DDB98D"); Q.R(x + 1, y + 1, w - 2, 1, "#F2DDBD"); };
        const win = (Q, x, y, sky) => { Q.box(x, y, 34, 34, "#C29468"); Q.vgrad(x + 2, y + 2, 30, 30, sky[0], sky[1], 4); Q.R(x + 16, y + 1, 2, 32, "#C29468"); Q.R(x - 3, y + 34, 40, 3, "#DDB98D"); };
        win(K, 34, 26, ["#BFE3FA", "#FFF6DC"]); pxPlant(K, 13, 138); desk(K, 24, 96, 74, 40); R(24, 137, 74, 2, SHD);
        /* ahead: the open way with a water cooler */
        pane(K, 262, 24, 40, 40); R(258, 64, 48, 3, "#DDB98D"); rbox(272, 96, 24, 40, "#F4F7FC"); rrect(K, 274, 76, 20, 22, 5, "#BFE3FA"); R(277, 79, 3, 14, "#FFFFFF"); box(278, 104, 12, 9, "#C6CCD8"); R(281, 105, 2, 4, BLU); R(286, 105, 2, 4, MND); R(274, 128, 20, 1, "#C6CCD8"); R(271, 137, 27, 2, SHD);
        /* speed */
        for (let i = 0; i < 6; i++) { const y = 100 + i * 7, k = (t * 1.5 + i * 0.37) % 1, x = Math.round(124 - k * 26); if (y > 137) continue; R(x - 14, y, 14 - Math.round(k * 8), 1, "#A9BEE8"); }
        const bb = Math.floor(t * 8) % 2, y0 = bb ? 1 : 0, sway = Math.round(Math.sin(t * 3));
        /* the chair */
        R(126, 144, 70, 2, SHD); rrect(K, 129, 92 + y0, 62, 44, 8, LIL2); R(136, 93 + y0, 48, 1, LLL); box(156, 134, 9, 8, "#6E7480"); seg1(K, [134, 141], [186, 141], OUTL, 4); seg1(K, [134, 141], [186, 141], "#A7AEBB", 2); [135, 160, 185].forEach((x, i) => { pxDisc(K, x, 143, 4, OUTL); pxDisc(K, x, 143, 3, "#FFFFFF"); const a = t * 12 + i; R(Math.round(x + Math.cos(a) * 1.5) - 1, Math.round(143 + Math.sin(a) * 1.5) - 1, 2, 2, "#6E7480"); });
        /* a driver's scarf in the wind */
        { const Q = [[146, 113 + y0]]; for (let i = 1; i < 9; i++) Q.push([146 - i * 5, 113 + y0 - i * 0.6 + Math.sin(t * 9 - i * 0.9) * i * 0.6]); path1(K, Q, OUTL, 9); path1(K, [...Q.slice(0, 8), mix(Q[7], Q[8], 0.8)], MNT, 7); [2, 4, 6].forEach((i) => R(Math.round(Q[i][0]), Math.round(Q[i][1]) - 3, 2, 7, "#FFFFFF")); }
        /* the agent: body, legs stretched out ahead, hands on the arm rests */
        rrect(K, 142, 108 + y0, 37, 28, 5, "#8FC3F7"); R(147, 109 + y0, 27, 1, "#DCEEFF"); rrect(K, 128, 130 + y0, 64, 8, 3, "#9A7DEB"); R(132, 131 + y0, 56, 1, LLL);
        [[[154, 130], [184, 128], [204, 136]], [[166, 130], [192, 124], [214, 130]]].forEach((Q, i) => { const q = Q.map(([a, b]) => [a, b + y0 - (i ? sway : -sway) * (a > 200 ? 1 : 0)]); path1(K, q, OUTL, 9); path1(K, q, "#8FC3F7", 7); path1(K, q.map(([a, b]) => [a, b - 2]), "#DCEEFF", 1); const e = q[2].map(Math.round); rbox(e[0] - 2, e[1] - 9, 9, 13, "#FFFFFF"); rbox(e[0] + 5, e[1] - 10, 4, 15, BLU); });
        [[-1, 144, 128], [1, 177, 192]].forEach(([s, a, e]) => { rbox(e - 7, 118 + y0, 14, 5, "#9A7DEB"); R(e - 2, 123 + y0, 4, 8, OUTL); const Q = [[a, 113 + y0], [e + s * 1, 112 + y0], [e, 117 + y0]]; path1(K, Q, OUTL, 8); path1(K, Q, "#8FC3F7", 6); rbox(e - 4, 113 + y0, 9, 8, "#DCEEFF"); });
        rrect(K, 145, 109 + y0, 31, 8, 3, MNT); R(149, 110 + y0, 22, 1, "#D3F6E5"); [152, 160, 168].forEach((x) => R(x, 110 + y0, 2, 6, "#FFFFFF"));
        /* the head, eyes on the way ahead */
        rrect(K, 133, 74 + y0, 55, 37, 7, "#8FC3F7"); R(140, 75 + y0, 41, 1, "#DCEEFF"); [128, 187].forEach((x) => rbox(x, 86 + y0, 6, 12, "#FFCA54")); rrect(K, 138, 79 + y0, 45, 27, 5, "#FFFFFF", "#FFFFFF"); [156, 172].forEach((x) => { if (t % 4 > 3 && t % 4 < 3.15) R(x, 89 + y0, 5, 1, OUTL); else { R(x, 85 + y0, 5, 8, OUTL); R(x + 2, 85 + y0, 2, 3, "#FFFFFF"); } }); [[153, 82], [173, 82]].forEach(([x, y], i) => seg1(K, [x, y + y0 - (i ? 0 : 1)], [x + 7, y + y0 - (i ? 1 : 0)], OUTL, 1)); R(161, 98 + y0, 11, 2, OUTL); R(159, 96 + y0, 2, 2, OUTL); R(172, 96 + y0, 2, 2, OUTL); [147, 177].forEach((x) => R(x, 96 + y0, 4, 2, "#C9E2FF"));
        /* the mirror, three times too big, on a bracket on the head */
        const mx = 82, my = 3, mw = 157, mh = 62; rbox(154, 68 + y0, 13, 8, "#A7AEBB"); box(157, 62 + y0, 7, 9, "#6E7480"); pxDisc(K, 160, 66 + y0, 4, OUTL); pxDisc(K, 160, 66 + y0, 3, "#C6CCD8"); rrect(K, mx, my, mw, mh, 13, "#6E7480"); R(mx + 13, my + 1, mw - 26, 1, "#C6CCD8"); rrect(K, mx + 4, my + 4, mw - 8, mh - 8, 10, "#FFF7D9");
        /* yesterday, seen in it */
        const ix = mx + 5, iy = my + 5, iw = mw - 10, ih = mh - 10, cut = [[0, 7], [1, 5], [2, 4], [3, 3], [4, 2], [5, 1], [6, 1]], q0 = { fillStyle: "", fillRect(x, y, w, h) { for (let j = Math.max(y, iy); j < Math.min(y + h, iy + ih); j++) { const e = Math.min(j - iy, iy + ih - 1 - j), d = e < 7 ? cut[e][1] : 0, a = Math.max(x, ix + d), b = Math.min(x + w, ix + iw - d); if (b > a) R(a, j, b - a, 1, this.fillStyle); } } }, M = pxPaint(q0);
        M.vgrad(ix, iy, iw, 40, "#FFE9A6", "#FFFBEA", 5); for (let x = ix + 6; x < ix + iw; x += 14) M.R(x, iy, 1, 44, "#FFE08C"); M.R(ix, iy + 43, iw, 3, "#FFFFFF"); M.R(ix, iy + 46, iw, 8, "#EBD9BC");
        win(M, 100, iy + 2, ["#8FD0FA", "#E3F6FF"]); M.R(106, iy + 9, 6, 6, "#FFD95E");
        /* another plant: a tall flower in a blue pot */
        { const px = 216, py = 57; seg1(M, [px, py - 12], [px - 1, py - 30], MND, 3); [[-6, -20], [5, -24]].forEach(([a, b]) => { ell(M, px + a, py + b, 5, 2, OUTL); ell(M, px + a, py + b, 4, 1, MNT); }); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; pxDisc(M, Math.round(px - 1 + Math.cos(a) * 6), Math.round(py - 34 + Math.sin(a) * 6), 4, OUTL); } for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; pxDisc(M, Math.round(px - 1 + Math.cos(a) * 6), Math.round(py - 34 + Math.sin(a) * 6), 3, "#FFCA54"); } pxDisc(M, px - 1, py - 34, 3, "#A37853"); M.box(px - 8, py - 13, 17, 5, BLU); M.box(px - 6, py - 9, 13, 12, BLU); }
        /* the engineer waves from behind the desk */
        const ex = 141, ey = 9, wv = Math.round(Math.sin(t * 7) * 4); { const e = [184, 38], h = [187 + wv, 21]; [["o", 7], ["c", 5]].forEach(([k, w]) => path1(M, [[ex + 31, ey + 44], e, h], k === "o" ? OUTL : tint("angela", 6, 21), w)); M.rbox(h[0] - 4, h[1] - 5, 9, 9, tint("angela", 8, 10)); [-2, 1].forEach((k) => M.R(h[0] + k, h[1] - 6, 2, 3, tint("angela", 8, 10))); }
        giant(M, "angela", ex, ey); smile(M, "angela", ex, ey);
        desk(M, 124, 48, 74, 40); const sheets = (x, n, c) => { for (let i = 0; i < n; i++) M.box(x + (i % 2), 46 - i * 2, 17, 3, i % 2 ? "#FFFFFF" : c); }; sheets(126, 5, "#C9D7FF"); sheets(178, 3, MNL); M.rbox(168, 41, 8, 8, "#FFFFFF"); M.R(170, 44, 4, 2, MNT);
        /* a shine on the glass */
        [[0, 3], [6, 2]].forEach(([a, w]) => { for (let j = 0; j < ih; j++) M.R(ix + 22 + a - Math.round(j * 0.5), iy + j, w, 1, "rgba(255,255,255,0.55)"); });
      });
    },
  };

  /* a small jar with one sweet: x its middle, f its foot */
  const jar = (K, x, f, c, o = {}) => { const { lid = 1, sweet = 1 } = o; x = Math.round(x); f = Math.round(f); K.rbox(x - 4, f - 10, 9, 10, "#EAF6FF"); K.R(x - 3, f - 9, 1, 7, "#FFFFFF"); if (sweet) { K.rbox(x - 2, f - 6, 5, 5, c); K.R(x - 1, f - 5, 1, 1, "#FFFFFF"); } if (lid) K.box(x - 4, f - 13, 9, 4, "#C6CCD8"); };
  const SWT = [MNT, "#FFCA54"];

  SC.jam = {
    dur: 15, still: 14.2,
    build(svg, api) {
      const L = { session: "yesterday's session", facts: "facts", bank: "one bank per repo" };
      const IN = 0.3, IN2 = 2.1, LA = 2.3, FD = 3, FD2 = 3.4, CR = 3.6, CR2 = 7, JT = [4.1, 4.8, 5.5, 6.2], LF = 4.5, GO = 7.3, GO2 = 8, PT = [8.2, 8.55, 8.9, 9.25], LB = 9.6, NT = 10.4, MO = 11.2, N1 = 11.4, N2 = 12.3, TK = 12.6, TK2 = 13, OP = 13.2, WK = 13.5;
      const PX = 60, TT = 118, BF = 128, JX = [87, 96, 105, 114], SPOT = [[129, 85], [140, 85], [129, 104], [140, 104]], UN = [[123, 24], [148, 24], [173, 24]];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, morn = t > MO; hall(K, SW, SH, 122, "#FFF8E2", "#FFFEF8", "#F8EBC8");
        /* the window tells the time of day */
        box(8, 14, 36, 38, "#C29468"); if (t < NT + 0.2) K.vgrad(10, 16, 32, 34, "#A8DAF8", "#FFF6DC", 5); else if (!morn) { K.vgrad(10, 16, 32, 34, "#4F5F9E", "#8C9AD6", 5); pxDisc(K, 32, 25, 4, "#FFF3CC"); [[15, 22], [22, 34], [36, 40]].forEach(([x, y]) => P(x, y, "#FFFFFF")); } else { K.vgrad(10, 16, 32, 34, "#BFE9FF", "#FFF0B8", 5); pxDisc(K, 19, Math.round(lerp(48, 38, mov(t, MO, MO + 0.8))), 6, "#FFD95E"); } R(25, 15, 2, 36, "#C29468"); R(5, 52, 42, 3, "#DDB98D");
        /* cups and a kettle on a board */
        R(54, 50, 50, 3, "#C29468"); R(54, 53, 50, 1, OUTL); [[60, MNT], [70, LIL2]].forEach(([x, c]) => { rbox(x, 42, 7, 8, c); R(x + 7, 44, 2, 3, OUTL); }); ell(K, 91, 44, 8, 6, OUTL); ell(K, 91, 44, 7, 5, "#8FC3F7"); R(84, 49, 15, 1, OUTL); seg1(K, [84, 43], [80, 38], OUTL, 3); seg1(K, [84, 43], [81, 39], "#8FC3F7", 1); R(88, 34, 7, 2, OUTL); R(90, 36, 3, 2, OUTL);
        /* three shelves, each with its own sign */
        const fold = [BLU, MND, LIL2]; UN.forEach(([x, w], u) => { R(x - 1, 128, w + 2, 2, SHD); box(x, 68, w, 60, "#DDB98D"); [[71, 16], [90, 16], [109, 17]].forEach(([y, h]) => R(x + 2, y, w - 4, h, "#FFF6E2")); [87, 106].forEach((y) => R(x + 1, y, w - 2, 2, "#C29468")); R(x + 11, 58, 2, 11, OUTL); rbox(x + 2, 48, 20, 14, "#FFFFFF"); R(x + 6, 52, 5, 2, fold[u]); R(x + 6, 53, 12, 6, fold[u]); R(x + 7, 55, 10, 1, "rgba(255,255,255,0.6)"); });
        [[154, 85, 1], [165, 85, 0], [154, 104, 0], [179, 85, 0], [179, 104, 1], [190, 104, 0]].forEach(([x, y, c]) => jar(K, x, y, SWT[c]));
        [[151, "#E6DEFF"], [176, "#D3F6E5"]].forEach(([x, c]) => { box(x, 117, 18, 10, c); for (let i = 0; i < 3; i++) R(x + 2, 114 + i, 14, 1, i % 2 ? "#C9D3E8" : "#FFFFFF"); R(x + 1, 113, 16, 1, OUTL); });
        /* the paper is folded into a box under the table; then the box goes under the shelf */
        const cr = run1(t, CR, CR2), bx = mov(t, GO + 0.1, GO2 + 0.1), box0 = () => { const x = Math.round(lerp(51, 126, bx)), y = Math.round(lerp(129, 117, mov(t, GO2 - 0.35, GO2 + 0.1))), n = Math.min(4, Math.floor(cr * 5)); for (let i = 0; i < n; i++) R(x + 1, y - 1 - i, 16, 1, i % 2 ? "#C9D3E8" : "#FFFFFF"); if (n) { R(x + 1, y - 1 - n, 16, 1, OUTL); R(x, y - n, 1, n, OUTL); R(x + 17, y - n, 1, n, OUTL); } box(x, y, 18, 10, "#C9D7FF"); R(x + 1, y + 1, 16, 1, "#FFFFFF"); };
        const at = JT.map((a, i) => { if (t < a || (i === 0 && t >= TK)) return null; const k = mov(t, a, a + 0.45), p = PT[i]; if (t < p) return [lerp(PX + 22, JX[i], k), TT - Math.sin(k * Math.PI) * 5]; return qb([JX[i], TT], [Math.max(JX[i], 124), 114], SPOT[i], mov(t, p, p + 0.3)); });
        const col = (i) => SWT[i % 2], ang = -2.6 + (t > CR ? Math.min(t, CR2) - CR : 0) * 6.2, piv = [PX - 7, 80], kx = piv[0] + Math.cos(ang) * 8, ky = piv[1] - 3 + Math.sin(ang) * 4;
        /* the first agent behind the table puts the jars on the shelf */
        const ax = t < GO ? lerp(226, 25, mov(t, IN, IN2)) : t < NT ? lerp(25, 103, mov(t, GO, GO2)) : lerp(103, 226, mov(t, NT, NT + 0.8)), mv = (t > IN && t < IN2) || (t > GO && t < GO2) || t > NT, back = t >= GO && t < NT, first = t < NT + 0.8;
        if (back) { const i = PT.findIndex((p) => t >= p - 0.05 && t < p + 0.32), g = i >= 0 && at[i] ? [at[i][0] - 4, at[i][1] - 5] : null; robo(K, ax, lerp(138, BF, mov(t, GO, GO + 0.3)) - (mv ? ft(t, 1) - 1 : 0), SK, { step: ft(t, mv), d: i >= 0 ? 2 : 0, happy: t > PT[3] + 0.4, aR: g || undefined }); }
        /* the other agent of the next morning takes one jar */
        const other = t > N1, ox = lerp(-20, 99, mov(t, N1, N2)), ow = other && t < N2, tk = mov(t, TK2, TK2 + 0.3), jp = t < TK2 ? SPOT[0] : qb(SPOT[0], [122, 110], [117, TT], tk), jq = t < TK2 + 0.3 ? jp : [117, TT], open = t > OP + 0.2;
        if (other) { const typ = t > WK, k = Math.floor(t * 9) % 2, rc = t > TK - 0.2 && t < TK2 + 0.3; robo(K, ox, BF - (ow ? ft(t, 1) - 1 : 0), YE, { step: ft(t, ow), d: rc ? 2 : 0, happy: open && t < WK, aL: typ ? [90, 114 - k] : undefined, aR: rc ? (t < TK2 ? mix([112, 120], [126, 81], mov(t, TK - 0.2, TK)) : [jp[0] - 3, jp[1] - 5]) : typ ? [105, 113 + k] : undefined }); }
        /* the table, the box under it, the pot */
        if (t < GO2 + 0.1) box0(); [44, 113].forEach((x) => box(x, TT + 4, 5, 20, "#A37853")); R(42, 142, 80, 1, SHD);
        if (t > CR + 0.2 && t < CR2) for (let i = 0; i < 3; i++) { const o = (Math.floor(t * 8) + i) % 2; R(54 + o * 2, TT + 5 + i * 2, 11, 2, OUTL); R(55 + o * 2, TT + 5 + i * 2, 9, 1, "#FFFFFF"); }
        if (t >= GO2 + 0.1) box0();
        box(40, TT, 82, 5, "#DDB98D"); R(41, TT + 1, 80, 1, "#F2DDBD"); { const sh = t > CR && t < CR2 ? Math.floor(t * 10) % 2 : 0, x = PX + sh, y = TT - 28; rrect(K, x - 14, y, 30, 28, 6, LIL2); R(x - 9, y + 1, 20, 1, LLL); rbox(x - 9, y + 9, 20, 12, "#FFFFFF"); pxDisc(K, x - 3, y + 15, 3, MNT); pxDisc(K, x + 5, y + 15, 3, "#FFCA54"); box(x - 16, y - 4, 34, 6, "#9A7DEB"); R(x - 15, y - 3, 32, 1, LLL); rbox(x - 20, y + 6, 8, 9, "#6E7480"); R(x - 19, y + 10, 5, 2, OUTL); rbox(x + 13, y + 11, 9, 5, "#C6CCD8"); rbox(x + 18, y + 13, 5, 5, "#C6CCD8"); box(piv[0] - 2 + sh, y - 11, 4, 8, "#A7AEBB"); }
        const crank = () => { seg1(K, [piv[0], piv[1] - 1], [kx, ky], OUTL, 4); seg1(K, [piv[0], piv[1] - 1], [kx, ky], "#C6CCD8", 2); }; crank();
        at.forEach((p, i) => { if (p) jar(K, p[0], p[1], col(i)); });
        if (t >= TK) { jar(K, jq[0], jq[1], col(0), { lid: !open, sweet: !open }); if (open) { const k = mov(t, OP + 0.2, OP + 0.5), q = Math.round(lerp(TT - 6, TT - 20, k) + (k >= 1 ? Math.sin(t * 4) : 0)); rbox(jq[0] - 3, q - 3, 7, 7, col(0)); R(jq[0] - 2, q - 2, 2, 2, "#FFFFFF"); [[0, -7], [4, -5], [5, 1]].forEach(([a, b]) => R(jq[0] + a - 1, q + b, 2, 2, "#FFCA54")); } }
        /* the laptop of the second agent */
        if (t > N2 + 0.05) { const h = Math.round(lerp(3, 12, mov(t, N2 + 0.05, N2 + 0.3))); rbox(88, 118 - h, 20, h, "#C6CCD8"); if (h > 10) { R(90, 108, 16, 1, "#FFFFFF"); pxDisc(K, 98, 112, 2, "#FFFFFF"); } R(86, 117, 24, 2, OUTL); }
        /* the first agent with the paper, in front of everything */
        if (first && t < GO) {
          const inw = t < IN2, end = inw ? ax + 165 : lerp(190, 42, cr), wv = (x) => 140 + Math.sin((x + (inw ? 190 - end : 0) + (inw ? 0 : 190 - end)) * 0.13) * 3.2, fd = mov(t, FD, FD2), h0 = [ax + 15, 122], hp = mix(h0, [PX - 18, TT - 17], fd), Q = [];
          if (cr < 1) { for (let x = end; x > ax + 23; x -= 3) Q.push([x, wv(x)]); Q.push([ax + 18, 134], [ax + 16, 126]); if (fd > 0) Q.push(hp); path1(K, Q, OUTL, 9); path1(K, Q, "#FFFFFF", 7); for (let i = 3; i < Q.length - 3; i += 3) R(Math.round(Q[i][0]) - 2, Math.round(Q[i][1]) - 1, 5, 1, "#A9BEE8"); if (end > ax + 26) [[7, OUTL], [6, "#FFFFFF"], [3, "#C9D3E8"], [2, "#FFFFFF"]].forEach(([r, c]) => pxDisc(K, Math.round(end), Math.round(wv(end)) - 2, r, c)); }
          const crk = t > CR - 0.15; robo(K, ax, 138 - (mv ? ft(t, 1) - 1 : 0), SK, { step: ft(t, mv), d: inw ? -2 : 2, happy: t > CR2 - 0.1, aL: t < FD ? [ax + 5, 124] : undefined, aR: crk ? [kx, ky] : t < FD ? [ax + 15, 121] : hp });
        } else if (first && t >= NT) robo(K, ax, 144 - (mv ? ft(t, 1) - 1 : 0), SK, { step: ft(t, mv), happy: 1, d: 2 });
        /* night falls, the next morning comes */
        const dk = t < MO ? mov(t, NT + 0.2, NT + 0.6) * 0.42 : 0.42 * (1 - mov(t, MO, MO + 0.5)); if (dk > 0.02) R(0, 0, SW, SH, `rgba(62,74,140,${dk.toFixed(2)})`); if (morn) { const k = 0.16 * mov(t, MO, MO + 0.6); poly(K, [[10, 52], [42, 52], [92, 140], [44, 140]], `rgba(255,226,140,${k.toFixed(2)})`, null); }
      }, (g) => {
        const A = mpl(g, L.session, { size: 20, fill: BLL }).g, B = mpl(g, L.facts, { size: 20, fill: MNL }).g, C = mpl(g, L.bank, { size: 20, fill: PYL }).g;
        return (t) => { popPut(A, t < CR + 0.9 ? t : 0, LA, 440, 560); popPut(B, t < GO ? t : 0, LF, 404, 390); popPut(C, t, LB, 636, 164); };
      });
    },
  };

  SC.chute = {
    dur: 14.8, still: 14.2,
    build(svg, api) {
      const L = { cloud: "Hindsight Cloud", db: "a local database", prov: "your model provider", loc: "a local model" };
      const I1 = 0.8, F1 = 1.3, F2 = 2.1, LC = 2.3, V1 = 3.4, V2 = 3.9, I2 = 4.45, G1 = 4.95, G2 = 5.8, LD = 6, S2 = 6.6, LP = 6.8, DO = 8, ST = 8.8, CK = 9.2, CK2 = 9.6, I3 = 10.1, H1 = 10.6, H2 = 11.5, RD = 11.9, PUT = 12.8, PUT2 = 13.2, LM = 12;
      const DX = 52, DY = 78, CX = 105, TY = 84, GL = "rgba(191,227,250,0.62)", CK0 = [130, TY];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, tube = (Q, w = 11) => { path1(K, Q, OUTL, w); path1(K, Q, "#F4FAFF", w - 2); path1(K, Q, "#D3E9F9", w - 4); };
        K.vgrad(0, 0, SW, 130, "#BFE3FA", "#F6FBFF", 7); cloud(K, 166 + Math.sin(t * 0.4) * 2, 14);
        /* outside on the right: the provider's own house */
        R(158, 130, 42, 20, "#A4DB90"); R(158, 130, 42, 1, OUTL); box(170, 45, 29, 86, "#E6DEFF"); R(171, 46, 27, 2, "#FFFFFF"); for (let r = -1; r < 5; r++) for (let c = 0; c < 3; c++) if (!(r === 2 && c === 0)) { box(173 + c * 8, 62 + r * 11, 7, 7, "#FFFFFF"); R(174 + c * 8, 63 + r * 11, 5, 3, "#BFE3FA"); } box(180, 118, 10, 13, "#9A7DEB");
        /* the room */
        R(0, 48, 162, 102, "#FFF9E6"); K.vgrad(0, 48, 158, 72, "#FFF6DA", "#FFFEF8", 5); for (let x = 9; x < 156; x += 14) R(x, 48, 1, 72, "#F8EDCF"); R(0, 119, 158, 4, "#FFFFFF"); R(0, 123, 162, 27, "#EBD9BC"); R(0, 123, 158, 1, "#D8C7A4"); [132, 141].forEach((y) => R(0, y, 158, 1, "#DDC8A4")); box(-2, 43, 167, 6, "#9A8FD0"); R(0, 44, 163, 1, "#C3BAEC"); box(157, 48, 6, 103, "#F6EBD3");
        /* the door at the back */
        const dr = t > DO - 0.25 && t < ST - 0.1; box(127, 92, 26, 32, "#C29468"); if (dr) { R(129, 94, 22, 29, "#FFFFFF"); R(129, 94, 22, 29, "#E3F6FF"); box(127, 92, 5, 32, "#DDB98D"); } else { box(130, 95, 9, 12, "#D2A67A"); box(141, 95, 9, 12, "#D2A67A"); R(147, 110, 2, 2, "#FFCA54"); }
        /* the tubes: one to the cloud, one to the cabinet, a small one out of the cabinet's side */
        tube([[DX, DY], [DX, 24]]); tube([[DX, DY], [DX, 58]]); box(DX - 9, 43, 19, 6, "#C6CCD8"); tube([[DX, 58], [DX, 36]], 11); box(DX - 8, 49, 17, 3, "#C6CCD8"); tube([[DX, DY], [DX, 116]]); tube([[DX, DY - 14], [CX, DY - 14], [CX, 82]]); [[78, 1], [96, 1]].forEach(([x]) => box(x, DY - 21, 4, 14, "#C6CCD8"));
        const wake = t > G2 - 0.1 && t < G2 + 0.35 ? Math.floor(t * 14) % 2 : 0; tube([[118, TY + wake], [168, TY + wake]], 9); box(155, TY - 6, 4, 13, "#C6CCD8"); rbox(166, TY - 7, 7, 14, "#C6CCD8");
        /* the capsules on their way */
        const cap = (p, a = 0) => { const x = Math.round(p[0]), y = Math.round(p[1]); if (a) { rbox(x - 6, y - 4, 13, 9, "#FFFFFF"); R(x - 5, y - 3, 3, 7, MNT); R(x + 3, y - 3, 3, 7, MNT); } else { rbox(x - 4, y - 6, 9, 13, "#FFFFFF"); R(x - 3, y - 5, 7, 3, MNT); R(x - 3, y + 3, 7, 3, MNT); R(x - 1, y - 1, 3, 1, "#7E97CF"); R(x - 1, y + 1, 3, 1, "#7E97CF"); } };
        const fly = (a, b, Q) => { if (t < a || t >= b) return; const k = Math.pow(cl((t - a) / (b - a)), 1.25), S = []; let n = 0; for (let i = 1; i < Q.length; i++) { const d = Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]); S.push(d); n += d; } let d = k * n, i = 0; while (i < S.length - 1 && d > S[i]) d -= S[i++]; const p = mix(Q[i], Q[i + 1], cl(d / S[i])); cap(p, Q[i][1] === Q[i + 1][1]); };
        const up = [[DX, 114], [DX, 16]], over = [[DX, 114], [DX, DY - 14], [CX, DY - 14], [CX, 84]];
        fly(F1, F2, up); fly(G1, G2, over); fly(H1, H2, over);
        /* the friendly cloud takes the first one */
        { const c = [DX, 17], b = t > F2 - 0.05 && t < F2 + 0.4 ? Math.round(Math.sin(((t - F2 + 0.05) / 0.45) * Math.PI) * -3) : Math.round(Math.sin(t * 1.6)); const B = [[-18, 4, 8], [-7, -3, 11], [8, -2, 10], [19, 4, 8]]; B.forEach(([a, e, r]) => pxDisc(K, c[0] + a, c[1] + e + b, r + 1, OUTL)); R(c[0] - 18, c[1] + 11 + b, 38, 3, OUTL); B.forEach(([a, e, r]) => pxDisc(K, c[0] + a, c[1] + e + b, r, "#FFFFFF")); R(c[0] - 18, c[1] + 4 + b, 38, 9, "#FFFFFF"); R(c[0] - 16, c[1] + 11 + b, 34, 1, "#E3EEF8"); const hp = t > F2 && t < F2 + 0.9; [-6, 5].forEach((a) => { if (hp) { P(c[0] + a, c[1] + b, OUTL); R(c[0] + a + 1, c[1] - 1 + b, 1, 1, OUTL); P(c[0] + a + 2, c[1] + b, OUTL); } else R(c[0] + a, c[1] - 2 + b, 2, 4, OUTL); }); R(c[0] - 2, c[1] + 5 + b, 5, 1, OUTL); P(c[0] - 3, c[1] + 4 + b, OUTL); P(c[0] + 3, c[1] + 4 + b, OUTL); [-11, 9].forEach((a) => R(c[0] + a, c[1] + 4 + b, 3, 1, "#C9E2FF")); }
        /* the cabinet: three drawers */
        const land = (t > G2 && t < G2 + 0.15) || (t > H2 && t < H2 + 0.15) ? 1 : 0, put1 = mov(t, PUT - 0.3, PUT) - mov(t, PUT2, PUT2 + 0.3), cy = 80 + land; R(86, 137, 38, 2, SHD); box(87, cy, 36, 58 - land, "#8FC3F7"); R(88, cy + 1, 34, 1, "#DCEEFF"); box(CX - 8, cy - 3, 17, 5, "#C6CCD8"); [0, 1, 2].forEach((i) => { const y = cy + 6 + i * 17, o = i === 1 ? Math.round(put1 * 5) : 0; if (o) { box(90, y, 30, 15, "#5E93D6"); R(94, y + 1, 20, 4, "#FFFFFF"); } box(90, y + o, 30, 15, "#C9E2FF"); R(91, y + o + 1, 28, 1, "#FFFFFF"); if (i !== 1) box(100, y + o + 6, 10, 4, "#FFFFFF"); });
        /* the copy of round two leaves through the side while the capsule lands */
        const slip = (x, y) => { x = Math.round(x); y = Math.round(y); box(x - 5, y - 4, 11, 9, "#FFFFFF"); [-2, 0, 2].forEach((a, i) => R(x - 3, y + a, i === 2 ? 4 : 7, 1, "#7E97CF")); };
        if (t > G2 && t < S2) { const k = mov(t, G2, S2), C = clip(K, 120, 0, 176, SH), x = Math.round(lerp(118, 178, k)); C.box(x - 5, TY - 3, 11, 7, "#FFFFFF"); C.R(x - 3, TY - 1, 7, 1, "#7E97CF"); C.R(x - 3, TY + 1, 5, 1, "#7E97CF"); box(172, 82, 4, 8, "#E6DEFF"); }
        if (t > S2) { box(173, 84, 7, 7, "#FFFFFF"); R(174, 85, 5, 5, t < S2 + 0.5 ? "#FFCA54" : "#FFE9A8"); R(175, 86, 3, 1, "#7E97CF"); R(175, 88, 3, 1, "#7E97CF"); }
        /* the big round lever: its arrow shows the open way */
        const tn = mov(t, V1, V2), an = lerp(-Math.PI / 2, 0, tn), g = [DX - Math.cos(an) * 19, DY - Math.sin(an) * 19]; pxDisc(K, DX, DY, 14, OUTL); pxDisc(K, DX, DY, 13, "#FFE08C"); pxDisc(K, DX, DY, 10, "#FFFFFF"); const ar = (r, w = 0) => [DX + Math.cos(an) * r - Math.sin(an) * w, DY + Math.sin(an) * r + Math.cos(an) * w]; poly(K, [ar(9), ar(2, 6), ar(2, -6)], MND); seg1(K, [DX, DY], g, OUTL, 5); seg1(K, [DX, DY], g, "#C6CCD8", 3); pxDisc(K, Math.round(g[0]), Math.round(g[1]), 4, OUTL); pxDisc(K, Math.round(g[0]), Math.round(g[1]), 3, LIL2); pxDisc(K, DX, DY, 2, OUTL);
        /* the mouth of the tube and its stand */
        rbox(DX - 8, 112, 17, 6, "#C6CCD8"); box(DX - 3, 118, 7, 18, "#A7AEBB"); box(DX - 9, 134, 19, 4, "#A7AEBB");
        /* the small robot comes in, sits down, puts in the cork */
        if (t > DO) { const w = mov(t, DO, ST - 0.2), sit = t > ST - 0.1, rx = 141, ry = Math.round(lerp(123, 138, w)) - (sit ? 3 : 0), wk = t < ST - 0.2, ck = mov(t, CK, CK2), rd = t > H2 + 0.15 && t < PUT, tr = mov(t, H2 + 0.15, RD), pz = mov(t, PUT, PUT2);
          if (sit) { [132, 146].forEach((x) => box(x, 134, 4, 10, "#C29468")); }
          let aL, aR; if (t > CK - 0.3 && t < CK2 + 0.1) aL = mix([129, 118], [CK0[0], TY - 9], cl((t - CK + 0.3) / 0.3)); else if (t > H2 + 0.15 && t < PUT2) { const sp = rd ? mix([124, 119], [139, 123], tr) : qb([139, 123], [122, 122], [116, 106], pz); aL = rd ? [sp[0] - 6, sp[1] + 1] : [sp[0] + 3, sp[1] + 1]; if (rd) aR = [sp[0] + 6, sp[1] + 1]; }
          robo(K, rx, ry, MI, { step: ft(t, wk), aL, aR, d: t > CK - 0.2 && t < CK2 ? -2 : rd ? (Math.floor(t * 4) % 2 ? 0 : -1) : t > PUT && t < PUT2 ? -2 : 0, up: 0, happy: t > PUT2 + 0.1 || (t > CK2 && t < I3) });
          { const d = rd ? (Math.floor(t * 4) % 2 ? 0 : -1) : (t > CK - 0.2 && t < CK2) || (t > PUT && t < PUT2) ? -2 : 0; [rx - 7 + d, rx + 3 + d].forEach((x) => { R(x - 1, ry - 36, 7, 1, "#9A7DEB"); R(x - 1, ry - 29, 7, 1, "#9A7DEB"); R(x - 2, ry - 35, 1, 6, "#9A7DEB"); R(x + 6, ry - 35, 1, 6, "#9A7DEB"); }); R(rx + 0 + d, ry - 33, 1, 1, "#9A7DEB"); }
          if (sit) { box(rx - 12, 134, 25, 4, "#DDB98D"); R(rx - 11, 135, 23, 1, "#F2DDBD"); }
          if (t > CK - 0.3) { const y = Math.round(lerp(TY - 16, TY, ck)); box(CK0[0] - 4, y - 7, 9, 12, "#C29468"); R(CK0[0] - 3, y - 6, 7, 2, "#DDB98D"); [[-1, -2], [2, 0], [-2, 2]].forEach(([a, b]) => P(CK0[0] + a, y + b, "#7A5A3E")); if (aL && t < CK2 + 0.1) dot2(K, [CK0[0] - 1, y - 8], MI.l); }
          if (t > H2 + 0.15 && t < PUT2) { const sp = rd ? mix([124, 119], [139, 123], tr) : qb([139, 123], [122, 122], [114, 106], pz); slip(sp[0], sp[1]); if (rd) { dot2(K, [sp[0] - 6, sp[1] + 1], MI.l); dot2(K, [sp[0] + 6, sp[1] + 1], MI.l); } else dot2(K, [sp[0] + 5, sp[1] + 1], MI.l); } }
        /* the agent */
        const RN = [[I1, F1], [I2, G1], [I3, H1]], AX = 21, AF = 139; let hR = null, c = null; 
        RN.forEach(([a, b], i) => { const s0 = i === 0 ? 0 : a - 0.35; if (t >= s0 && t < b) { const k = mov(t, a, b - 0.12), r0 = i ? mov(t, s0, s0 + 0.28) : 1, p = t < a ? mix([31, 138], [38, 121], r0) : mix([38, 121], [DX, 114], k); hR = [p[0] - 5, p[1] + 3]; c = p; } });
        const tk = t > V1 - 0.35 && t < V2 + 0.2; if (tk) hR = t < V1 ? mix([34, 126], g, mov(t, V1 - 0.35, V1)) : t > V2 ? mix(g, [34, 126], mov(t, V2, V2 + 0.2)) : g;
        const sur = t > G2 + 0.15 && t < DO - 0.2; robo(K, AX, AF, SK, { aR: hR || undefined, aL: sur ? [AX - 12, AF - 22] : undefined, d: t > DO - 0.2 && t < I3 - 0.4 ? 2 : t > H2 ? 2 : t < F1 || (t > V1 - 0.4 && t < G1) || (t > I3 - 0.4 && t < H1) ? 2 : t < F2 + 0.8 ? 1 : 2, up: t > F1 && t < F2 + 1 ? 1 : 0, oh: sur, happy: (t > F2 && t < V1 - 0.5) || t > RD });
        [[9, 2], [18, 1], [27, 0]].forEach(([x, n]) => { if (t < (n === 0 ? I2 - 0.35 : n === 1 ? I3 - 0.35 : 99)) cap([x, 142]); }); box(3, 141, 31, 8, "#DDB98D"); R(4, 142, 29, 1, "#F2DDBD"); R(4, 145, 29, 1, "#C29468");
        if (c) { cap(c); dot2(K, [c[0] - 5, c[1] + 3], SK.l); if (t > 0 && c[0] > DX - 4) { rbox(DX - 8, 112, 17, 6, "#C6CCD8"); } }
      }, (g) => {
        const A = mpl(g, L.cloud, { size: 20, fill: "#FFFFFF" }).g, B = mpl(g, L.db, { size: 20, fill: BLL }).g, C = mpl(g, L.prov, { size: 20, fill: LLL }).g, D = mpl(g, L.loc, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, LC, 424, 60); popPut(B, t, LD, 408, 576); popPut(C, t, LP, 678, 146); popPut(D, t, LM, 606, 576); };
      });
    },
  };

  /* a stack of notebooks that do not fit together: x its middle, f its foot, k which one, w the wobble */
  const BOOKS = [[[20, 6, BLU], [14, 5, "#FFE08C"], [23, 6, MNT], [16, 5, LIL2]], [[17, 5, LIL2], [24, 6, "#FFFFFF"], [13, 6, MND], [19, 6, "#8FC3F7"]], [[23, 6, MNT], [15, 6, BLU], [21, 5, "#FFE08C"], [12, 6, "#FFFFFF"]], [[14, 6, "#8FC3F7"], [22, 5, MND], [17, 6, LIL2], [24, 6, "#FFE08C"]]];
  const stack = (K, x, f, k, w = 0) => { let y = Math.round(f); BOOKS[k % 4].forEach(([b, h, c], i) => { const a = Math.round(x - b / 2 + [0, 2, -2, 1][(i + k) % 4] + w * i * 0.5); y -= h; K.box(a, y, b, h + 1, c); K.R(a + 1, y + h - 2, b - 2, 1, "#FFFFFF"); K.R(a + 2, y + 1, 2, h - 2, "rgba(38,34,46,0.25)"); }); };
  const nte = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); K.R(x + 1, y - 6, 3, 11, OUTL); K.R(x + 1, y - 6, 7, 4, OUTL); K.R(x + 5, y - 4, 3, 5, OUTL); ell(K, x - 1, y + 4, 4, 3, OUTL); ell(K, x - 1, y + 4, 3, 2, c); K.R(x + 2, y - 5, 1, 9, c); K.R(x + 2, y - 5, 5, 2, c); K.R(x + 6, y - 4, 1, 4, c); };

  SC.truck = {
    dur: 15.4, still: 14.6,
    build(svg, api) {
      const L = { one: "one memory file", many: "many repos, several agents" };
      const B0 = 0.4, B1 = 2.4, R1 = 2.6, R2 = 3.1, SHW = 3.4, EM = 4, PK = 4.6, PK2 = 5, LA = 5.1, WF = 6.3, WF2 = 7.4, OD = 7.3, G0 = 7.5, GAP = 0.75, LM = 8.7, RU = 12, RU2 = 12.4, DR = 12.7, DR2 = 13.7;
      const FL = 110, RK = 68, SLX = [152, 129, 106, 83], C4 = [SK, MI, YE, LI];
      return pxStage(svg, api, (K, t) => {
        const { P } = K, cam = Math.round(62 * mov(t, DR, DR2)), go = t > DR, W = pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x - cam, y, w, h, this.fillStyle); } }), { R, box, rbox } = W;
        /* sky, far houses, street */
        K.vgrad(0, 0, SW, 112, "#BFE3FA", "#FFFBEA", 7); pxDisc(K, 182, 16, 9, "#FFE59A"); pxDisc(K, 182, 16, 7, "#FFD95E"); cloud(K, 20 - cam * 0.2 + 60, 12); cloud(K, 142 - cam * 0.2, 22);
        const drive = go ? (t - DR) * 34 : 0; for (let i = 0; i < 9; i++) { const x = Math.round(((i * 38 - cam * 0.5 - drive * 0.4) % 342 + 342) % 342 - 60), h = [34, 26, 42, 30, 38, 24, 44, 28, 36][i]; K.R(x, 118 - h, 34, h, ["#DCE8F6", "#E6E2F6", "#DDF1EA"][i % 3]); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) K.R(x + 5 + a * 10, 124 - h + b * 9, 4, 5, "#F6FAFF"); }
        K.R(0, 118, SW, 1, OUTL); K.R(0, 119, SW, 12, "#ECE6DA"); K.R(0, 131, SW, 1, OUTL); K.R(0, 132, SW, 18, "#C3C8D3"); for (let i = 0; i < 12; i++) { const x = Math.round((((i * 22 - cam - drive * 1.4) % 264) + 264) % 264 - 40); K.R(x, 121, 1, 10, "#DAD2C1"); if (i % 2) K.R(x, 142, 16, 2, "#F4F6FA"); }
        /* our office with two doors side by side */
        if (cam < 62) { R(-4, 0, 66, 119, "#FFF3CF"); R(62, 0, 1, 119, OUTL); for (let y = 8; y < 118; y += 8) R(-4, y, 66, 1, "#FAE6B0"); for (let i = 0; i < 2; i++) { box(6 + i * 28, 8, 20, 22, "#FFFFFF"); W.vgrad(8 + i * 28, 10, 16, 18, "#BFE3FA", "#F6FBFF", 3); R(15 + i * 28, 9, 2, 20, "#FFFFFF"); } R(-4, 38, 66, 3, "#C3BAEC"); R(-4, 41, 66, 1, OUTL); const open = t > OD; box(1, 50, 29, 70, "#C29468"); if (open) { R(3, 52, 25, 67, "#5A5570"); R(3, 52, 25, 67, "#FFFBEA"); R(3, 104, 25, 15, "#EBD9BC"); box(0, 50, 5, 70, "#8FC3F7"); } else { box(3, 52, 25, 68, "#8FC3F7"); R(4, 53, 23, 1, "#DCEEFF"); box(7, 58, 17, 20, "#DCEEFF"); W.R(24, 88, 2, 3, "#FFCA54"); } box(33, 50, 26, 70, "#C29468"); box(35, 52, 22, 68, "#FFE08C"); R(36, 53, 20, 1, "#FFF3CC"); box(39, 58, 14, 20, "#FFF9E6"); R(53, 88, 2, 3, BLU); box(-3, 119, 66, 5, "#E3DACB"); R(-2, 120, 64, 1, "#FFFFFF"); }
        /* the truck: it backs up with care, later it leaves with a bounce */
        const rev = t < B1 ? 140 * (1 - (0.62 * mov(t, B0, B0 + 0.9) + 0.26 * mov(t, B0 + 1, B0 + 1.5) + 0.12 * mov(t, B0 + 1.6, B1))) : 0, tx = Math.round(rev + 28 * mov(t, DR, DR2 + 0.2)), hop = go ? Math.abs(Math.sin((t - DR) * 6.5)) * 3 * (t < DR2 + 0.4 ? 1 : 0.45) : 0, ty = -Math.round(hop), wheel = go ? t * 14 : t < B1 ? -rev * 0.2 : 0;
        const T = (Q = W) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { Q.R(x + tx, y + ty, w, h, this.fillStyle); } }), V = T();
        W.R(74 + tx, 136, 126, 3, SHD);
        /* the hold, cut open so that everybody can see how much room there is */
        V.box(69, 33, 97, 86, MNT); V.R(70, 34, 95, 1, MNL); V.vgrad(72, 38, 91, 73, "#F4FBFF", "#FFFFFF", 4); V.R(72, 37, 91, 1, OUTL); V.R(71, 37, 1, 74, OUTL); V.R(163, 37, 1, 74, OUTL); for (let x = 88; x < 160; x += 16) V.R(x, 38, 1, 72, "#DCE8F6"); V.R(72, FL, 91, 1, OUTL); V.R(72, FL + 1, 91, 2, "#DDB98D"); V.R(70, 114, 95, 2, "#5FC296");
        /* a long board for the stacks */
        const rack = () => { V.R(72, RK, 91, 1, OUTL); V.R(72, RK + 1, 91, 2, "#C29468"); V.R(72, RK + 3, 91, 1, OUTL); }; rack();
        /* the ramp: closed it is the back door */
        const rk = mov(t, R1, R2) - mov(t, RU, RU2), th = lerp(-90, -221, rk) * (Math.PI / 180), rl = lerp(72, 31, Math.min(1, rk * 1.3)), rp = [70 + Math.cos(th) * rl, FL + 2 + Math.sin(th) * rl];
        const ramp = () => { seg1(V, [70, FL + 2], rp, OUTL, 5); seg1(V, [70, FL + 2], rp, "#5FC296", 3); }; if (t < R1 || t > RU2) { V.box(67, 36, 5, 77, "#5FC296"); V.R(68, 37, 1, 75, MNL); } else ramp();
        /* the four agents come out of the next door, one after the other, up the ramp and in */
        const RB = [70 + Math.cos(-221 * Math.PI / 180) * 31, FL + 2 - Math.sin(221 * Math.PI / 180) * -31];
        [0, 1, 2, 3].forEach((i) => { const a = G0 + i * GAP; if (t < a) return; const q = trip(t, [[a, 16, 120], [a + 0.5, 24, 130], [a + 1, RB[0] + 2, 130], [a + 1.6, 74, FL], [a + 1.6 + 0.24 * (4 - i), SLX[i], FL]]), end = a + 1.6 + 0.24 * (4 - i), wk = t < end, inn = t >= a + 1.6, x = q[0], f = q[1] - (wk ? ft(t, 1) - 1 : 0), PT = inn ? V : W, set = t > end + 0.1;
          const drawer = t < a + 0.45 ? clip(W, 3, 0, 200, 150) : PT; robo(drawer, x, f, C4[i], { ae: 0, step: ft(t, wk), happy: set, d: wk ? 2 : 0, aL: set ? undefined : [x - 9, f - 42], aR: set ? undefined : [x + 9, f - 42] }); stack(drawer, x, set ? RK : f - 41, i, wk ? Math.sin(t * 9 + i) : 0); if (!set) [-9, 9].forEach((d) => dot2(drawer, [x + d, f - 41], C4[i].l)); });
        if (t > G0 + 1.6) { V.R(72, RK + 1, 91, 2, "#C29468"); V.R(72, RK + 3, 91, 1, OUTL); }
        /* the cab with the driver */
        V.rbox(165, 64, 32, 55, LIL2); V.R(167, 65, 28, 1, LLL); V.box(169, 69, 26, 26, "#BFE3FA"); V.vgrad(170, 70, 24, 24, "#D9EEFB", "#F6FBFF", 3); { const C = SK, look1 = t > R2 && t < SHW + 0.2 ? -2 : t >= SHW + 0.2 && t < EM ? -3 : t >= EM && t < PK ? -2 : t < B1 ? -3 : go ? 2 : -1, uns = t > SHW + 0.3 && t < LA, hy = 73; V.rbox(171, hy, 22, 18, C.c); V.R(172, hy + 1, 20, 1, C.l); V.rbox(173, hy + 3, 18, 12, "#FFFFFF", "#FFFFFF"); const hap = t > RU; [178, 185].forEach((x) => { const e = x + (look1 < 0 ? -2 : look1 > 0 ? 2 : 0); if (hap) { V.P(e - 1, hy + 8, OUTL); V.P(e, hy + 7, OUTL); V.P(e + 1, hy + 8, OUTL); } else V.R(e, hy + 5 + (t >= SHW && t < EM ? 1 : t >= EM && t < PK ? -1 : 0), 2, 4, OUTL); }); const m = look1 < 0 ? -2 : 1; if (uns) { V.R(180 + m, hy + 12, 3, 1, OUTL); V.R(183 + m, hy + 11, 2, 1, OUTL); } else { V.R(180 + m, hy + 12, 4, 1, OUTL); V.P(179 + m, hy + 11, OUTL); V.P(184 + m, hy + 11, OUTL); } V.R(170, hy + 18, 24, 3, C.c); V.R(170, hy + 17, 24, 1, OUTL); seg1(V, [189, 94], [193, 86], OUTL, 2); }
        V.R(169, 94, 26, 1, OUTL); V.R(172, 100, 8, 2, OUTL); V.box(192, 104, 6, 6, "#FFF3CC"); V.R(166, 113, 31, 1, "#9A7DEB"); if (t < B1 && Math.floor(t * 5) % 2) { V.rbox(66, 108, 5, 5, "#FFCA54"); } else V.rbox(66, 108, 5, 5, "#FFF3CC");
        [92, 180].forEach((x) => { const cx = x + tx, cy = 127; pxDisc(W, cx, cy, 11, OUTL); pxDisc(W, cx, cy, 8, "#8E949E"); pxDisc(W, cx, cy, 5, "#FFFFFF"); for (let i = 0; i < 4; i++) { const a = wheel + (i * Math.PI) / 2; W.R(Math.round(cx + Math.cos(a) * 3) - 1, Math.round(cy + Math.sin(a) * 3) - 1, 2, 2, "#6E7480"); } });
        if (go) for (let i = 0; i < 4; i++) { const k = (t * 1.6 + i * 0.25) % 1; pxDisc(W, Math.round(64 + tx - k * 26), Math.round(126 - k * 7 - (i % 2) * 3), Math.round(1 + k * 3), "rgba(255,255,255,0.8)"); }
        /* the engineer with one small notebook */
        if (t < WF2) { const w = mov(t, WF, WF2), ex = Math.round(lerp(12, -46, w)), wk = t > WF, ey = 66 - (wk ? ft(t, 1) - 1 : 0), pr = mov(t, SHW, SHW + 0.35), pk = mov(t, PK, PK2), n = "stanley", rest = [ex + 38, ey + 52], shw = [ex + 41, ey + 34], poc = [ex + 25, ey + 51]; fig(W, n, ex, ey, t > SHW - 0.2 && t < PK ? 1 : 0); W.box(ex + 20, ey + 49, 10, 9, tint(n, 6, 21)); W.R(ex + 21, ey + 50, 8, 1, "#B9966E"); armW(W, n, [ex + 5, ey + 45], [ex + 2, ey + 58]);
          const h = pk > 0 ? qb(shw, [ex + 40, ey + 48], poc, pk) : mix(rest, shw, pr), bk1 = (x, y) => { W.box(x - 4, y - 9, 9, 11, MNT); W.R(x - 2, y - 7, 5, 2, "#FFFFFF"); W.R(x - 3, y - 8, 1, 9, MND); }; if (t < PK2) { bk1(Math.round(h[0]), Math.round(h[1]) - 1); armW(W, n, [ex + 31, ey + 45], h); } else { W.box(ex + 21, ey + 44, 8, 7, MNT); W.R(ex + 23, ey + 46, 4, 1, "#FFFFFF"); W.box(ex + 20, ey + 50, 10, 8, tint(n, 6, 21)); armW(W, n, [ex + 31, ey + 45], mix(poc, [ex + 35, ey + 58], mov(t, PK2, PK2 + 0.3))); }
          if (wk) { W.R(ex + 10, ey + 25, 16, 7, tint(n, 8, 10)); ell(W, ex + 18, ey + 28, 2, 2, "#4A2E34"); [0, 1].forEach((i) => { const k = (t * 1.2 + i * 0.5) % 1; nte(W, ex + 38 + i * 9, ey + 22 - k * 12, i ? LIL2 : "#FFCA54"); }); } }
      }, (g) => {
        const A = mpl(g, L.one, { size: 20, fill: MNL }).g, B = mpl(g, L.many, { size: 20, fill: PYL }).g;
        return (t) => { popPut(A, t < WF - 0.1 ? t : 0, LA, 144, 540); popPut(B, t, LM, lerp(470, 400, mov(t, DR, DR2)), 66); };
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
