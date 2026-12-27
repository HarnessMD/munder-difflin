/* Bright coded scenes for "Does Claude train on your data?". Vanilla JS, no library.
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

  /* page helpers: a filled shape with a 1 pixel dark edge, a turned rectangle, a sheet of paper, a folder, an arm that ends in a hand */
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
  const sheet = (K, cx, cy, w, h, d, n = 4) => { const T = turn(cx, cy, d), a = w / 2, b = h / 2; poly(K, [T(-a, -b), T(a, -b), T(a, b), T(-a, b)], "#FFFFFF"); for (let i = 0; i < n; i++) { const y = -b + 4 + i * 4; if (y < b - 2) seg1(K, T(-a + 3, y), T(a - (i % 2 ? 6 : 3), y), i ? "#B8BEC6" : "#6C8EF5"); } };
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const arm = (K, n, a, b) => { const c = tint(n, 4, 21), s = tint(n, 8, 10); seg1(K, a, b, OUTL, 5); K.R(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, OUTL); seg1(K, a, b, c, 3); K.R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, s); };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  /* a cast member at twice the size, corners smoothed the way old games did it, so the pixels stay as small as the rest */
  const giant = (K, n, x, y) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); });
    }
  };
  /* a round band: outer edge ro, hole ri */
  const band = (K, cx, cy, ro, ri, c) => { for (let y = -ro; y <= ro; y++) for (let x = -ro; x <= ro; x++) { const d = x * x + y * y; if (d <= (ro + 0.5) * (ro + 0.5) && d > (ri + 0.5) * (ri + 0.5)) K.P(cx + x, cy + y, c); } };
  /* a label of two or three lines in a box of a fixed size */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.24 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };


  /* the eyes of a cast member, turned to the left or the right */
  const look = (K, x, y, d, s = 1) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, s, s, d > 0 ? "#FAF8F4" : OUTL); K.R(x + (c + 1) * s, y + 9 * s, s, s, d > 0 ? OUTL : "#FAF8F4"); });
  /* a plain phone, wide top edge for its name; lit = screen on */
  const word = (p, x, y, s, size) => txt(p, x, y + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL });
  const YOU = "pam", MNT = "#7FD8AE";
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  /* the small helper of this page: a round head with two eyes, an aerial, two feet. w is odd. line = only its outline, for the plan on the wall */
  const helper = (K, cx, foot, w = 11, o = {}) => {
    const { R, P, rbox } = K, { c = "#B69CFF", d = 0, up = 0, line = "" } = o, h = (w - 1) / 2, hh = Math.round(w * 0.7), bh = Math.max(3, Math.round(w * 0.32)), b = Math.floor(w * 0.3), top = foot - 2 - bh - hh, L = line || OUTL;
    cx = Math.round(cx); R(cx, top - 2, 1, 2, L); if (line) P(cx, top - 3, L); else { R(cx - 1, top - 4, 3, 3, OUTL); P(cx, top - 3, "#FFCA54"); }
    if (line) { R(cx - h + 1, top, w - 2, 1, L); R(cx - h + 1, top + hh - 1, w - 2, 1, L); R(cx - h, top + 1, 1, hh - 2, L); R(cx + h, top + 1, 1, hh - 2, L); P(cx - 2, top + 3, L); P(cx + 2, top + 3, L); R(cx - b, top + hh, 1, bh + 1, L); R(cx + b, top + hh, 1, bh + 1, L); R(cx - b, foot - 1, b * 2 + 1, 1, L); return top; }
    const e = w > 13 ? 3 : 2, s = w > 13 ? 2 : 1; R(cx - b, foot - 2, 2, 2, OUTL); R(cx + b - 1, foot - 2, 2, 2, OUTL); rbox(cx - b - 1, top + hh - 1, b * 2 + 3, bh + 1, c);
    [-1, 1].forEach((k) => { const x0 = cx + k * (b + 1), y0 = top + hh + 1; if (up && (up === 2 || k === (d < 0 ? -1 : 1))) { const z = [x0 + k * Math.round(w * 0.3), y0 - Math.round(w * (w > 13 ? 0.5 : 0.35))]; seg1(K, [x0, y0], z, OUTL, w > 13 ? 4 : 2); if (w > 13) seg1(K, [x0, y0], z, c, 2); } else R(k > 0 ? x0 : x0 - 1, y0, 2, 2, OUTL); });
    rbox(cx - h, top, w, hh, c); R(cx - h + 1, top + 1, w - 2, 1, "#D6C8FF"); rbox(cx - h + 1, top + 2, w - 2, hh - 3, "#FFFFFF", "#FFFFFF"); [-e, e - s + 1].forEach((x) => R(cx + x + d, top + Math.round(hh * 0.42), s, s + 1, OUTL)); return top;
  };
  /* this page: the coding agent is one small robot in lilac, without a name. People are cast figures */
  const FR = "jim", LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F5E4" }, SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2); };
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10)); };
  /* a Muse: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold */
  const museB = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x) => rbox(x, foot - 7, 7, 7, C.c)); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34, 3, 4, OUTL); P(x, foot - 34, "#FFFFFF"); } });
    R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  /* this page: people are cast figures, the model is one small robot */
  const bub = (K, x, y, w, h, c = "#FFFFFF", side = 1) => { const { R, P, rbox } = K; x = Math.round(x); y = Math.round(y); const tx = side > 0 ? x + 4 : x + w - 8; R(tx, y + h - 1, 5, 2, OUTL); R(side > 0 ? tx : tx + 1, y + h + 1, 3, 1, OUTL); rbox(x, y, w, h, c); R(tx + 1, y + h - 1, 3, 1, c); R(side > 0 ? tx + 1 : tx + 2, y + h, 1, 1, c); const m = x + Math.floor(w / 2), d = w > 15 ? 4 : 3; [-d, 0, d].forEach((k) => R(m + k - 1, y + Math.floor(h / 2) - 1, 2, 2, "#8E949E")); };
  const padl = (K, cx, y) => { const { R, rbox } = K; R(cx - 3, y - 4, 7, 5, OUTL); R(cx - 2, y - 3, 5, 4, "#E6EAF2"); R(cx - 1, y - 2, 3, 3, OUTL); rbox(cx - 5, y, 11, 9, MNT); R(cx, y + 3, 1, 3, OUTL); };
  const fold = (K, x, y, w, h) => { const { R, box } = K; box(x, y - 3, Math.round(w * 0.45), 5, "#FFCA54"); box(x, y, w, h, "#FFCA54"); R(x + 1, y + 1, w - 2, 1, "#FFE9A0"); };
  const wheel = (K, x, y, r, a) => { pxDisc(K, x, y, r, OUTL); pxDisc(K, x, y, r - 1, "#C9CFD6"); K.P(Math.round(x + Math.cos(a) * (r - 2)), Math.round(y + Math.sin(a) * (r - 2)), OUTL); K.P(Math.round(x - Math.cos(a) * (r - 2)), Math.round(y - Math.sin(a) * (r - 2)), OUTL); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 2.5,
    build(svg) {
      return pxHero16(svg, "Does Claude train on your data?", (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, AW, 130, "#E4F3EC", "#F8FDFA", 8); for (let x = 9; x < AW; x += 16) R(x, 0, 1, 128, "#D9EDE4"); R(0, 126, AW, 5, "#FFFFFF"); R(0, 131, AW, 1, "#D8C7A4"); R(0, 132, AW, AH - 132, "#EBD9BC"); for (let y = 141; y < AH; y += 9) { R(0, y, AW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < AW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        box(140, 10, 92, 62, "#C29468"); K.vgrad(143, 13, 86, 56, "#BFE0F7", "#FFF9E2", 8); pxDisc(K, 206, 34, 12, "#FFF0B8"); pxDisc(K, 206, 34, 9, "#FFE08C"); R(152, 26, 22, 4, "#FFFFFF"); R(157, 23, 11, 3, "#FFFFFF"); R(184, 13, 3, 56, "#C29468"); R(143, 40, 86, 2, "#C29468"); box(136, 71, 100, 5, "#DDB98D");
        /* the switch */
        const sw = Math.round(Math.sin(t * 2.4)); R(24, 6, 104, 104, "rgba(38,34,46,0.13)"); rbox(20, 2, 104, 104, "#FFFFFF"); rbox(24, 6, 96, 96, "#F4F6FB", "#D9DCE4"); R(21, 103, 102, 2, "#D9DCE4"); [12, 96].forEach((y) => { pxDisc(K, 72, y, 4, OUTL); pxDisc(K, 72, y, 3, "#C9CFD6"); seg1(K, [70, y + 2], [74, y - 2], OUTL); });
        box(53, 21, 39, 48, "#8E949E"); R(54, 22, 37, 6, "#6E7480"); R(54, 28, 37, 40, "#B8BEC6");
        poly(K, [[60, 34], [84, 34], [95, 68], [49, 68]], "#FFD670"); poly(K, [[60, 34], [66, 34], [59, 68], [49, 68]], "#E8B84A"); seg1(K, [83, 36], [92, 66], "#FFE9A0", 2); rbox(43, 67, 58, 13, "#FFE08C"); R(44, 68, 56, 2, "#FFF3CF"); R(44, 76, 56, 3, "#F0C25A");
        [["jim", 48, 0], ["phyllis", 78, 1]].forEach(([n, x, i]) => { const y = 83, d = i ? -sw : sw; arm(K, n, [x + 1 + d, y + 21], [x - 1, 78]); arm(K, n, [x + 16 + d, y + 21], [x + 18, 78]); K.agent(n, x + d, y, 25); const s = CAST[n], e = Math.round(Math.sin(t * 5 + i * 2) * 2); for (let j = 25; j < 32; j++) for (let k = 0; k < 18; k++) if (s.r[j][k] !== ".") P(x + d + k + Math.round((e * (j - 24)) / 7), y + j, tint(n, k, j)); });
        R(46, 143, 24, 2, "rgba(38,34,46,0.16)"); R(76, 143, 24, 2, "rgba(38,34,46,0.16)");
        /* the wire to the belt */
        [[OUTL, 5], ["#8FA9F8", 3]].forEach(([c, w]) => { seg1(K, [124, 98], [133, 98], c, w); seg1(K, [133, 98], [133, 124], c, w); });
        /* the belt */
        R(130, 143, 116, 2, "rgba(38,34,46,0.18)"); [142, 186, 230].forEach((x) => box(x, 126, 5, 18, "#8E949E")); rbox(128, 117, 120, 12, "#8E949E"); R(129, 118, 118, 3, "#4B4F5E"); for (let x = 134; x < 246; x += 8) R(x, 118, 2, 3, "#6E7480"); for (let x = 134; x < 246; x += 12) { pxDisc(K, x, 125, 2, OUTL); P(x, 125, "#C9CFD6"); }
        bub(K, 137, 99, 20, 15, "#FFFFFF"); bub(K, 161, 99, 20, 15, "#D3F5E4", -1); bub(K, 185, 99, 20, 15, "#E6DEFF"); fold(K, 210, 96, 28, 21); padl(K, 224, 105);
        /* the classroom */
        R(248, 143, 72, 2, "rgba(38,34,46,0.18)"); box(250, 52, 66, 91, "#FFF3D6"); R(256, 58, 54, 78, "#EAF3FF"); for (let x = 262; x < 310; x += 10) R(x, 58, 1, 70, "#DCE8FA"); R(256, 128, 54, 8, "#DDB98D"); box(250, 136, 66, 7, "#DDB98D"); R(255, 57, 56, 1, OUTL); R(310, 57, 1, 79, OUTL); R(255, 57, 1, 34, OUTL); R(255, 118, 1, 18, OUTL); R(250, 91, 6, 26, "#EAF3FF"); R(249, 90, 7, 1, OUTL); R(249, 117, 7, 1, OUTL); R(250, 91, 1, 26, "#EAF3FF");
        poly(K, [[244, 53], [259, 32], [304, 32], [318, 53]], "#6C8EF5"); R(260, 33, 44, 2, "#A9BEFF"); [39, 46].forEach((y, i) => R(256 - i * 5, y, 52 + i * 10, 1, "#5877D8")); rbox(274, 16, 15, 17, "#FFFFFF"); poly(K, [[270, 17], [281, 8], [293, 17]], "#6C8EF5"); rbox(278, 21, 7, 7, "#FFCA54"); P(281, 28, OUTL); P(281, 29, OUTL);
        box(259, 61, 32, 20, "#C29468"); R(261, 63, 28, 16, "#5FA97F"); [[0, 4], [1, 3], [2, 2], [3, 1], [4, 0], [5, 1], [6, 2], [7, 3], [8, 4]].forEach(([a, b]) => P(264 + a, 67 + b, "#FFFFFF")); R(264, 72, 9, 1, "#FFFFFF"); box(278, 67, 7, 6, "#5FA97F", "#FFFFFF");
        const hu = Math.round(Math.sin(t * 6) * 1.4); museB(K, 283, 131, SK, { d: -2, aR: [301 + hu, 80] }); box(264, 119, 38, 5, "#DDB98D"); R(265, 120, 36, 1, "#EED3AC"); box(266, 123, 34, 9, "#A37853"); [267, 295].forEach((x) => box(x, 131, 4, 9, "#83603F")); K.box(270, 115, 14, 4, "#FFFFFF");
      });
    },
  };

  SC.train = {
    dur: 13, still: 12.6,
    build(svg, api) {
      const WI = 4.7, W2 = 5.7, PL = 6, PD = 6.5, GC = 7.3, A1 = 7.3, A2 = 8.5, L1 = 9.3, L2 = 10.6, C1 = 10.1, C2 = 11.4, RY = 95, WX = 84;
      const loco = (K, x, c, l, t, mv) => { const { R, box, rbox } = K; x = Math.round(x); box(x + 1, 68, 15, 21, c); R(x + 2, 69, 13, 1, l); rbox(x - 1, 64, 19, 5, "#FFCA54"); box(x + 4, 72, 8, 7, "#EAF3FF"); rbox(x + 15, 73, 23, 16, c); R(x + 16, 74, 21, 1, l); R(x + 26, 74, 2, 14, "#FFCA54"); box(x + 29, 62, 6, 12, "#4B4F5E"); rbox(x + 27, 59, 10, 5, "#4B4F5E"); pxDisc(K, x + 38, 79, 2, OUTL); K.P(x + 38, 79, "#FFF3CF"); box(x, 88, 40, 4, "#4B4F5E"); [7, 20, 32].forEach((d) => wheel(K, x + d, 91, 4, mv ? t * 6 : 0.6)); for (let i = 0; i < 3; i++) { const p = (t * 0.9 + i / 3) % 1; if (mv || i === 0) pxDisc(K, Math.round(x + 31 - p * 16), Math.round(55 - p * 14), 2 + Math.round(p * 3), "#FFFFFF"); } };
      const wag = (K, x, w, c, l, full, t, mv) => { const { R, box } = K; x = Math.round(x); R(x - 4, 87, 5, 2, OUTL); if (full) for (let i = 0; i * 15 + 14 < w; i++) bub(K, x + 2 + i * 15, 65 - (i % 2) * 2, 14, 11, ["#FFFFFF", "#D3F5E4", "#E6DEFF"][i % 3], i % 2 ? -1 : 1); else { box(x + 2, 72, w - 4, 6, "#5E4C9E"); } box(x, 76, w, 13, c); R(x + 1, 77, w - 2, 1, l); [8, w - 9].forEach((d) => wheel(K, x + d, 91, 4, mv ? t * 6 : 0.6)); };
      const x1 = (t) => (t < 3.2 ? 89 + t * 8 : 114.6 + (t - 3.2) * 8 + 40 * (t - 3.2) * (t - 3.2));
      const x2 = (t) => (t < A1 ? -200 : t < A2 ? lerp(-60, 72, oc(cl((t - A1) / (A2 - A1)))) : t < L1 ? 72 : 72 + 150 * Math.pow(cl((t - L1) / (L2 - L1)), 2));
      const cart = (K, x, C, t, mv) => { const { R, box } = K; x = Math.round(x); R(x, 146, 38, 2, "rgba(38,34,46,0.2)"); [[2, 107, 0], [18, 105, 1], [10, 113, 2], [24, 114, 0]].forEach(([a, b, i]) => bub(K, x + a, b, 13, 10, C[i], i === 1 ? -1 : 1)); [8, 30].forEach((d) => wheel(K, x + d, 142, 4, mv ? -x / 4 : 0.6)); box(x, 122, 38, 17, "#DDB98D"); R(x + 1, 123, 36, 1, "#EED3AC"); };
      const cx = (t) => -36 * io(cl((t - C1) / (C2 - C1)));
      const ang = (t) => (lerp(-64, -20, io(cl((t - PL) / (PD - PL)))) * Math.PI) / 180;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 100, "#BFE3FA", "#F4FBF2", 10); pxDisc(K, 104, 22, 9, "#FFF0B8"); pxDisc(K, 104, 22, 7, "#FFE08C"); for (let x = WX; x < SW; x++) { const h1 = Math.round(57 - Math.sin((x - 70) / 26) * 7); R(x, h1, 1, 100 - h1, "#CDEBD6"); } 
        /* far away: a low bridge, and later the first train on it */
        const fx = 116 + (t - 5) * 4.2; if (t > 4.9) { const X = Math.round(fx); box(X + 1, 38, 20, 6, "#FFFFFF"); [3, 8, 13].forEach((q, i) => { R(X + q, 34, 5, 5, OUTL); R(X + q + 1, 35, 3, 3, ["#FFFFFF", "#D3F5E4", "#E6DEFF"][i]); }); [4, 16].forEach((q) => R(X + q, 44, 2, 1, OUTL)); box(X + 22, 36, 5, 8, "#6C8EF5"); box(X + 26, 39, 8, 5, "#6C8EF5"); R(X + 30, 35, 2, 4, OUTL); R(X + 24, 44, 2, 1, OUTL); R(X + 31, 44, 2, 1, OUTL); for (let i = 0; i < 2; i++) { const p = (t * 0.7 + i / 2) % 1; pxDisc(K, Math.round(X + 30 - p * 9), Math.round(32 - p * 6), 1 + Math.round(p), "#FFFFFF"); } }
        R(WX, 45, 116, 1, OUTL); R(WX, 46, 116, 3, "#E6D3B3"); for (let x = WX + 12; x < SW; x += 18) R(x, 49, 4, 12, "#E6D3B3"); for (let x = WX; x < SW; x++) { const h2 = Math.round(66 + Math.sin(x / 13) * 4), h3 = x < 132 ? Math.round(30 + ((x - 104) * (x - 104)) / 22) : 99; R(x, h2, 1, 100 - h2, "#A9DDB9"); if (h3 < 66) R(x, h3, 1, 70 - h3, "#B9E3C6"); }
        /* the track and the two trains */
        R(WX, 88, 116, 16, "#E6D3B3"); for (let x = WX; x < SW; x += 9) R(x, 95, 5, 3, "#A37853"); R(WX, 95, 116, 1, OUTL); R(WX, 94, 116, 1, "#B8BEC6");
        if (t < 5.2) { const a = x1(t); wag(K, a, 76, "#FFFFFF", "#F4F6FB", 1, t, 1); loco(K, a + 80, "#6C8EF5", "#A9BEFF", t, 1); }
        if (t > A1 && t < L2) { const a = x2(t), mv = t < A2 - 0.1 || t > L1; wag(K, a, 40, "#8FC3F7", "#DCEEFF", 0, t, mv); wag(K, a + 44, 40, "#8FC3F7", "#DCEEFF", 0, t, mv); loco(K, a + 88, MNT, "#D3F5E4", t, mv); }
        /* the gate: two leaves that meet in the middle */
        const g = io(cl((t - PD) / (GC - PD))), lf = (x0) => { for (let i = 0; i < 9; i++) { const x = x0 + i * 7; box(x, 86, 5, 17, "#FFFFFF"); P(x, 86, "#A9DDB9"); P(x + 4, 86, "#A9DDB9"); } R(x0, 90, 60, 3, OUTL); R(x0, 91, 60, 1, MNT); R(x0, 97, 60, 3, OUTL); R(x0, 98, 60, 1, MNT); }; if (g > 0) { lf(Math.round(lerp(18, 80, g))); lf(Math.round(lerp(204, 143, g))); }
        /* the hall: wall, shelf, platform */
        R(WX, 102, 116, 1, OUTL); R(0, 103, SW, 47, "#EBD9BC"); R(WX, 103, 116, 3, "#FFE08C"); R(WX, 106, 116, 1, "#D8C7A4"); for (let y = 116; y < SH; y += 10) { R(0, y, SW, 1, "#DDC8A4"); for (let x = (y * 3) % 40; x < SW; x += 40) R(x, y - 9, 1, 9, "#DDC8A4"); } R(0, 0, WX, 108, "#FFF8E6"); for (let x = 8; x < WX; x += 14) R(x, 0, 1, 104, "#F8EBC9"); R(0, 103, WX, 5, "#FFFFFF"); R(0, 108, WX, 1, "#D8C7A4"); box(WX - 2, -1, 6, 110, "#C29468"); R(WX - 1, 0, 1, 108, "#E0BD92"); R(WX + 3, 0, 117, 4, "#C29468"); R(WX + 4, 4, 116, 1, OUTL);
        box(10, 16, 40, 34, "#C29468"); R(13, 19, 34, 28, "#FCFAF4"); [[17, 23, "#FFE08C"], [27, 23, "#C9D7FF"], [37, 23, "#D3F5E4"], [17, 34, "#E6DEFF"], [27, 34, "#FFE08C"]].forEach(([x, y, c]) => box(x, y, 7, 7, c));
        [10, 70].forEach((x) => { R(x, 86, 3, 9, OUTL); R(x + 1, 86, 1, 8, "#C29468"); }); box(3, 81, 77, 6, "#DDB98D"); R(4, 82, 75, 1, "#EED3AC"); box(10, 69, 9, 12, "#8FA9F8"); box(18, 66, 7, 15, MNT); box(24, 70, 10, 11, "#FFE08C"); box(56, 72, 12, 9, "#C29468"); pxDisc(K, 62, 66, 6, OUTL); pxDisc(K, 62, 66, 5, "#5E9A2E"); pxDisc(K, 60, 64, 2, "#7DB548");
        const c = cx(t), mv = t > C1 && t < C2; cart(K, 40 + c, ["#FFFFFF", "#D3F5E4", "#FFFFFF"], t, mv); cart(K, 81 + c, ["#E6DEFF", "#FFFFFF", "#DCEEFF"], t, mv);
        /* the lever and the agent */
        const a = ang(t), gx = 134 + Math.cos(a) * 34, gy = 129 + Math.sin(a) * 34, w = cl((t - WI) / (W2 - WI)), wk = w > 0 && w < 1, X = Math.round(lerp(202, 163, w)), Y = 80 - (wk ? Math.floor(t * 8) % 2 : 0); R(X + 2, 143, 32, 2, "rgba(38,34,46,0.2)"); if (w > 0) fig(K, "dwight", X, Y, t > PL - 0.2 && t < C1 ? -1 : -1);
        R(122, 138, 26, 2, "rgba(38,34,46,0.2)"); seg1(K, [134, 129], [gx, gy], OUTL, 5); seg1(K, [134, 129], [gx, gy], "#C9CFD6", 3); rbox(125, 126, 19, 12, "#6C8EF5"); R(126, 127, 17, 1, "#A9BEFF"); pxDisc(K, Math.round(gx), Math.round(gy), 5, OUTL); pxDisc(K, Math.round(gx), Math.round(gy), 4, "#FFCA54");
        const rc = io(cl((t - W2 + 0.1) / 0.3)); if (w > 0) armW(K, "dwight", [X + 5, Y + 45], [lerp(X + 4, gx + 3, rc), lerp(Y + 58, gy + 1, rc)]);
      }, (g) => {
        const A = el("g", {}, g), B = el("g", {}, g), L = el("g", {}, g); word(L, 0, 0, "training already started", 20); pl(A, 0, 0, "new chats", { size: 20, h: 38 }); pl(B, 0, 0, "old chats", { size: 20, h: 38 }); pl(g, 556, 576, "switch off", { size: 20, fill: "#FFE08C" }); const F = mpl(g, "training already started", { size: 20 }).g;
        return (t) => { const c = Math.round(cx(t)); put(A, (40 + c + 19) * 4, 524); put(B, (81 + c + 19) * 4, 524); put(L, (Math.round(x1(Math.min(t, 5.2))) + 38) * 4, 332); see(L, t < 5.1 ? 1 : 0); popPut(F, t, 4.75, 628, 62); };
      });
    },
  };

  SC.thumb = {
    dur: 11.8, still: 11.2,
    build(svg, api) {
      const RE = 0.9, TP = 1.5, LF = 1.9, TA = 7.4, DC = 7.7, DD = 8.3, C0 = 8.5, C1 = 9.8, SX = 68, HW = 8;
      /* the way the paper takes: out of the pile, up the desk, through the air, into the cabinet */
      const PT = []; for (let y = 150; y > 74; y -= 0.6) PT.push([SX, y]); { const A = [SX, 74], B = [SX, 40], C = [112, 12], D = [164, 74]; let p = A; for (let k = 0; k <= 1.0001; k += 0.002) { const q = 1 - k, n = [0, 1].map((i) => q * q * q * A[i] + 3 * q * q * k * B[i] + 3 * q * k * k * C[i] + k * k * k * D[i]); if (Math.hypot(n[0] - p[0], n[1] - p[1]) >= 0.6) { PT.push(n); p = n; } } }
      const N0 = Math.round((150 - 84) / 0.6), NE = PT.length - 1, TOT = 1150;
      const head = (t) => (t < LF ? N0 : N0 + TOT * (0.12 * cl((t - LF) / 0.5) ** 2 + 0.88 * cl((t - LF - 0.35) / (TA - LF - 0.35))));
      const left = (t) => TOT - (NE - N0) - 40;
      const pileH = (t) => { const k = (head(t) - N0) / (left(t) - N0); return k >= 1 ? 0 : Math.max(3, Math.round(26 * (1 - cl(k)))); };
      const ink = (u, j) => { if (u < 17) { if (u < 1.2) return OUTL; return u > 5 && u < 7.5 && j > -6 && j < 6 ? GRN : u > 9.5 && u < 12 && j > -6 && j < 2 ? GRN : "#BFF0D8"; } const v = (u - 17) % 40; if (v > 4 && v < 17) return j < 3 && j > -7 ? (v > 7 && v < 9 && j > -5 && j < 1) || (v > 12 && v < 14 && j > -5 && j < -1) ? "#8FA9F8" : "#E4ECFF" : "#FFFFFF"; if (v > 21 && v < 38) return j > -4 && j < 7 ? (v > 24 && v < 26) || (v > 28.5 && v < 30.5) || (v > 33 && v < 35 && j < 3) ? (j > -2 && j < 5 ? "#B8BEC6" : "#F1F2F6") : "#F1F2F6" : "#FFFFFF"; return "#FFFFFF"; };
      const THB = ["....##....", "...###....", "...###....", "..#######.", "#.########", "#.########", "#.#######.", "#.#######.", "#..#####.."];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 122); K.vgrad(0, 0, SW, 117, "#E6F1FD", "#F8FBFF", 8); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 117, "#D9E8F8"); box(6, 6, 34, 32, "#C29468"); K.vgrad(8, 8, 30, 28, "#BFE0F7", "#FFF9E2", 5); R(22, 8, 2, 28, "#C29468"); R(8, 21, 30, 2, "#C29468");
        pxPlant(K, 114, 140); const h = head(t), pressed = t > TP, wow = t > LF + 0.5;
        /* the cabinet, its paper inside */
        const CX = 137, CW = 54, o = 1 - io(cl((t - DC) / (DD - DC))), full = cl((h - NE) / (TOT * 0.62)), sh = t > LF + 1 && t < TA ? Math.floor(t * 9) % 2 : 0; R(133, 142, 64, 2, "rgba(38,34,46,0.2)"); box(CX, 38, CW, 104, "#8FA9F8"); R(CX + 1, 39, CW - 2, 2, "#C9D7FF"); box(CX + 3, 43, CW - 6, 94, "#E4ECFF"); const top = 134 - Math.round(full * 50); if (full > 0) { for (let y = 134; y > top; y -= 3) { const d = ((y * 7) % 3) - 1; R(CX + 6 + d, y - 2, CW - 13, 3, "#FFFFFF"); R(CX + 6 + d, y, CW - 13, 1, "#B8BEC6"); } R(CX + 6, top - 1, CW - 13, 1, OUTL); } R(CX + 1, 141, CW - 2, 1, OUTL);
        /* the person */
        fig(K, "jim", 0, 51, 1); { const b = wow ? 13 : 15, sk = tint("jim", 8, 10), br = "#52341D"; [5, 10].forEach((c) => { const x = c * 2; if (wow) { R(x, 51 + 13, 6, 4, sk); R(x, 51 + 17, 4, 4, "#FAF8F4"); R(x + 2, 51 + 18, 2, 2, OUTL); R(x - 1, 51 + b, 6, 2, br); } }); if (wow) { R(10, 51 + 26, 16, 4, sk); pxDisc(K, 17, 51 + 28, 2, "#9E5650"); } }
        /* the desk and the screen */
        R(2, 141, 92, 2, "rgba(38,34,46,0.2)"); box(64, 64, 8, 32, "#4B4F5E"); rbox(56, 93, 24, 4, "#4B4F5E"); rbox(46, 34, 44, 34, "#3A3843"); K.vgrad(49, 37, 38, 28, "#DCEEFF", "#FFFFFF", 5); [[52, 41, 18], [66, 46, 18], [52, 51, 12]].forEach(([x, y, w]) => R(x, y, w, 3, "#C9D7FF")); R(56, 63, 24, 3, OUTL);
        box(2, 97, 92, 6, "#DDB98D"); R(3, 98, 90, 1, "#EED3AC"); box(5, 102, 86, 36, "#A37853"); R(6, 103, 84, 1, "#C29468"); [8, 82].forEach((x) => box(x, 137, 6, 5, "#83603F"));
        /* the pile on the floor */
        const ph = pileH(t), py = 147 - ph; for (let y = 146; y > py; y -= 3) { const d = (y / 3) % 2 < 1 ? -1 : 1; R(SX - 11 + d, y - 2, 23, 3, "#FFFFFF"); R(SX - 11 + d, y, 23, 1, "#B8BEC6"); R(SX - 12 + d, y - 2, 1, 3, OUTL); R(SX + 12 + d, y - 2, 1, 3, OUTL); } if (ph) { R(SX - 11, py - 1, 23, 1, OUTL); R(SX - 12, 147, 25, 1, OUTL); }
        /* the paper */
        const first = Math.max(0, Math.round((150 - py) / 0.6)), tail = Math.max(first, h - left(t)), end = Math.min(NE, h); if (t < LF) R(SX - HW, 66, HW * 2 + 1, 20, "#FFFFFF"), R(SX - HW, 66, 1, 20, OUTL), R(SX + HW, 66, 1, 20, OUTL), [70, 74].forEach((y, i) => R(SX - 5, y, i ? 7 : 10, 2, "#B8BEC6"));
        if (tail < NE - 24) for (let i = Math.ceil(tail); i <= end; i++) { const p = PT[i], a = PT[Math.max(0, i - 3)], b = PT[Math.min(NE, i + 3)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, u = (h - i) * 0.6; for (let j = -HW; j <= HW; j += 0.5) { const x = Math.round(p[0] + nx * j), y = Math.round(p[1] + ny * j); if (x < 130 || y < 74) P(x, y, Math.abs(j) > HW - 0.6 || i >= h - 1 || (tail > first && i < tail + 1.5) ? OUTL : ink(u, j)); } }
        /* the front of the cabinet covers what has gone in */
        if (o > 0.5) { R(CX + 4, 74, CW - 8, 3, "#6C8EF5"); }
        /* the door */
        if (o > 0.02) { const w = Math.round(6 + (1 - o) * 30), e = Math.round(o * 5); poly(K, [[CX + CW - 2, 40], [CX + CW - 2 + (o > 0.5 ? 7 : -w), 40 - e], [CX + CW - 2 + (o > 0.5 ? 7 : -w), 140 + Math.min(e, 3)], [CX + CW - 2, 140]], "#A9BEFF"); }
        else { box(CX + 1, 41, CW - 2, 98, "#A9BEFF"); R(CX + 2, 42, CW - 4, 1, "#DCE6FF"); box(CX + 6, 46, CW - 12, 40, "#FFFFFF"); for (let y = 84; y > 49; y -= 3) { const d = ((y * 7) % 3) - 1; R(CX + 9 + d, y, CW - 19, 1, "#B8BEC6"); } seg1(K, [CX + 11, 62], [CX + 20, 49], "#DCE9FF", 2); rbox(CX + 2, 90, 4, 10, "#FFCA54");
          const cy = 91, f = t < C1 && t > C0 ? ((t - C0) * 5) % 1 : 0, cx = CX + 11; box(cx, cy, 33, 29, "#FFFFFF"); R(cx + 1, cy + 1, 31, 6, MNT); R(cx + 1, cy + 7, 31, 1, OUTL); [6, 24].forEach((x) => R(cx + x, cy - 2, 2, 6, OUTL)); for (let a = 0; a < 6; a++) for (let b = 0; b < 4; b++) R(cx + 3 + a * 5, cy + 10 + b * 5, 3, 2, "#C9D7FF"); if (t > C1) done(K, cx + 25, cy + 20, cl((t - C1) / 0.25), 8); if (f > 0) { const q = Math.round(f * 20); poly(K, [[cx, cy + 8], [cx + 32, cy + 8], [cx + 32 + Math.round(f * 3), cy + 28 - q], [cx + Math.round(f * 3), cy + 28 - q]], "#F4F6FB"); } }
        /* the button and the hand */
        const dn = t > TP && t < TP + 0.3 ? 1 : 0; box(44, 90, 8, 7, "#8E949E"); pxDisc(K, 48, 83 + dn, 9, OUTL); pxDisc(K, 48, 83 + dn, 8, pressed ? MNT : "#FFE08C"); K.rows(43, 78 + dn, THB, OUTL);
        const r = io(cl((t - RE) / (TP - RE))) * (1 - io(cl((t - TP - 0.3) / 0.4))); armW(K, "jim", [30, 95], [lerp(24, 39, r), lerp(97, 87, r)]); 
      }, (g) => {
        pl(g, 116, 480, "send feedback", { size: 20, fill: "#FFE08C" }); const A = mpl(g, "the entire conversation", { size: 20 }).g, B = mpl(g, "up to 5 years", { size: 20, fill: "#BFF0D8" }).g;
        return (t) => { const k = io(cl((t - DC) / 0.7)); popPut(A, t, LF + 0.9, lerp(440, 646, k), lerp(44, 112, k)); popPut(B, t, C1, 656, 520); };
      });
    },
  };

  SC.tray = {
    dur: 12, still: 11.4,
    build(svg, api) {
      const AX = [17, 49, 81, 113], T0 = -0.3, T1 = 6, G1 = 6.4, G2 = 7, G3 = 7.8, G4 = 8.3, F1 = 8.6, F2 = 9.6, OP = 9.9, BY = 108, EX = 147;
      const tx = (t) => lerp(-16, EX, cl((t - T0) / (T1 - T0))), lit = AX.map((x) => T0 + ((x + 10) / (EX + 16)) * (T1 - T0));
      const key = (K, x, y) => { const { R } = K; x = Math.round(x); y = Math.round(y); R(x + 3, y - 1, 13, 4, OUTL); R(x + 10, y + 2, 3, 3, OUTL); R(x + 13, y + 2, 3, 4, OUTL); pxDisc(K, x, y, 5, OUTL); pxDisc(K, x, y, 4, "#FFCA54"); R(x - 2, y - 3, 2, 1, "#FFF3CF"); pxDisc(K, x, y, 1, OUTL); R(x + 4, y, 11, 2, "#FFCA54"); R(x + 11, y + 2, 1, 2, "#FFCA54"); R(x + 14, y + 2, 1, 3, "#FFCA54"); };
      const bank = (K, x, y) => { const { R, rbox } = K; x = Math.round(x); y = Math.round(y); rbox(x, y, 19, 12, "#FFFFFF"); R(x + 1, y + 2, 17, 3, "#3B3D4C"); R(x + 3, y + 7, 4, 3, "#8FC3F7"); R(x + 10, y + 8, 6, 1, "#B8BEC6"); };
      const flat = (K, x, y) => { const { R } = K; x = Math.round(x); y = Math.round(y); K.box(x + 2, y - 2, 11, 4, "#B69CFF"); poly(K, [[x + 2, y], [x + 25, y], [x + 27, y + 7], [x, y + 7]], "#B69CFF"); R(x + 3, y + 1, 21, 1, "#E6DEFF"); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 124); R(0, 0, SW, 119, "#F1FAF4"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 119, "#E0F2E7"); [[6, 48], [70, 48], [144, 50]].forEach(([x, w]) => { box(x, 5, w, 26, "#C29468"); K.vgrad(x + 2, 7, w - 4, 22, "#BFE0F7", "#FFF9E2", 5); R(x + w / 2 - 1, 7, 2, 22, "#C29468"); });
        /* the one who lifts things out */
        const X = 129, Y = 43; fig(K, "phyllis", X, Y, t > F1 ? 1 : -1);
        /* the agent at the desk */
        const rd = t > OP; museB(K, 182, 109, SK, { d: t < OP ? -2 : 0 });
        /* arches and their light */
        AX.forEach((x, i) => { const on = t > lit[i], c = on ? MNT : "#C9CFD6"; [x - 15, x + 11].forEach((a) => { box(a, 56, 5, BY - 55, c); R(a + 1, 57, 1, BY - 57, on ? "#D3F5E4" : "#EEF0F4"); }); if (on) R(x - 10, 62, 21, BY - 62, "#DDF7EA"); box(x - 15, 55, 31, 7, c); R(x - 14, 56, 29, 1, on ? "#D3F5E4" : "#EEF0F4"); });
        /* belt */
        R(0, 141, 164, 2, "rgba(38,34,46,0.18)"); [6, 60, 112].forEach((x) => box(x, 116, 5, 26, "#8E949E")); rbox(-2, BY, 166, 11, "#8E949E"); R(-1, BY + 1, 164, 3, "#4B4F5E"); const rl = t < T1 ? Math.floor((tx(t) + 16) % 8) : 2; for (let x = -8 + rl; x < 162; x += 8) if (x > 0) R(x, BY + 1, 2, 3, "#6E7480"); for (let x = 4; x < 162; x += 12) { pxDisc(K, x, BY + 7, 2, OUTL); P(x, BY + 7, "#C9CFD6"); }
        /* the desk of the agent */
        R(164, 141, 36, 2, "rgba(38,34,46,0.18)"); box(165, BY, 40, 6, "#DDB98D"); R(166, BY + 1, 34, 1, "#EED3AC"); box(168, BY + 5, 34, 28, "#A37853"); R(169, BY + 6, 32, 1, "#C29468");
        /* the tray and what is in it */
        const c = Math.round(tx(t)), f = io(cl((t - F1) / (F2 - F1))), k1 = io(cl((t - G1) / (G2 - G1))), k2 = io(cl((t - G2) / (G3 - G2))); R(c - 16, BY - 9, 33, 2, "#6E7480");
        if (t < OP) flat(K, lerp(c - 13, 171, f), lerp(BY - 15, BY - 8, cl((f - 0.6) / 0.3)) - Math.sin(f * Math.PI) * 4);
        rbox(c - 17, BY - 8, 35, 8, "#B8BEC6"); R(c - 16, BY - 7, 33, 1, "#E6EAF2");
        const kp = k2 > 0 ? qb([126, 90], [122, 102], [131, 117], k2) : [lerp(c - 10, 126, k1), lerp(BY - 19, 90, k1) - Math.sin(k1 * Math.PI) * 3], bp = k2 > 0 ? qb([150, 86], [152, 100], [145, 112], k2) : [lerp(c - 5, 150, k1), lerp(BY - 26, 86, k1) - Math.sin(k1 * Math.PI) * 3]; if (k2 > 0.5) R(126, 120, 38, 3, "#83603F"); bank(K, ...bp); key(K, ...kp);
        if (t >= OP) { const w = Math.round(13 * io(cl((t - OP) / 0.4))), sk = SK.l; poly(K, [[182, 93], [182 - w, 90], [182 - w, 107], [182, 109]], "#B69CFF"); poly(K, [[182, 93], [182 + w, 90], [182 + w, 107], [182, 109]], "#D6C8FF"); [-1, 1].forEach((q) => { pxDisc(K, 182 + q * w, 103, 3, OUTL); pxDisc(K, 182 + q * w, 103, 2, sk); }); }
        /* the box beside the belt */
        R(122, 146, 46, 2, "rgba(38,34,46,0.2)"); box(124, 122, 42, 24, "#DDB98D"); R(125, 123, 40, 1, "#EED3AC"); if (k2 <= 0.5) R(126, 122, 38, 3, "#83603F");
        /* the arms */
        const g0 = io(cl((t - G1 + 0.4) / 0.35)), dn = io(cl((t - G3 - 0.1) / 0.4)), rest = [[X + 2, BY - 5], [X + 34, BY - 5]], hold = [[kp[0] - 2, Math.min(kp[1] + 2, 115)], [bp[0] + 17, Math.min(bp[1] + 6, 115)]]; [[X + 5, Y + 46], [X + 31, Y + 46]].forEach((a, i) => { const h = [0, 1].map((q) => lerp(lerp(rest[i][q], hold[i][q], g0), rest[i][q], dn)); armW(K, "phyllis", a, h); });
      }, (g) => {
        const W = [["right", "plan"], ["switch", "checked"], ["allowed", "to share"], ["names", "out"]], C = W.map((w, i) => [cardN(g, w, 20, 122, 60), cardN(g, w, 20, 122, 60, "#BFF0D8")]); C.forEach((c, i) => c.forEach((q) => put(q, AX[i] * 4 + 2, 186))); pl(g, 580, 542, "never paste", { size: 20, fill: "#FFE08C" });
        return (t) => C.forEach((c, i) => { const on = t > lit[i]; see(c[0], on ? 0 : 1); see(c[1], on ? 1 : 0); });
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
