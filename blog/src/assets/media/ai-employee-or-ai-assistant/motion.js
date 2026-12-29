/* Bright coded scenes for "Do you need an AI employee?". Vanilla JS, no library.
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
  /* a parcel, x is its middle, y its foot */
  const parcel = (K, x, y, w, h) => { const { R, box } = K; x = Math.round(x - w / 2); y = Math.round(y - h); box(x, y, w, h, "#E3C08F"); R(x + 1, y + 1, w - 2, 1, "#F2DDBD"); const m = x + Math.round(w / 2) - 2; R(m, y + 1, 4, h - 2, MNT); R(x + 1, y + Math.round(h * 0.4), w - 2, 3, MNT); R(m, y + 1, 1, h - 2, MNL); };

  /* the founder is the same person all through this page */
  const YOU = "ryan";
  /* an envelope, x and y its top left corner */
  const env = (K, x, y, w = 17, h = 11) => { x = Math.round(x); y = Math.round(y); K.rbox(x, y, w, h, "#FFFFFF"); const m = Math.floor(w / 2); for (let i = 1; i < m; i++) { const q = y + 1 + Math.round((i / m) * h * 0.5); K.P(x + i, q, "#8E9BC4"); K.P(x + w - 1 - i, q, "#8E9BC4"); } K.R(x + w - 5, y + h - 4, 3, 2, MNT); };
  /* a cast member at any height h, for people further back in the room */
  const tall = (K, n, cx, foot, h) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); }, w = Math.round((h * 18) / 32), x0 = Math.round(cx - w / 2), y0 = Math.round(foot) - h;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = Math.floor(((x + 0.5) * 36) / w), v = Math.floor(((y + 0.5) * 64) / h), i = u >> 1, j = v >> 1, k = (u & 1) + (v & 1) * 2;
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1), q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p][k];
      if (q) K.P(x0 + x, y0 + y, q);
    }
    return { x: x0, y: y0, w, s: h / 64 };
  };
  const mug = (K, x, y, t, st = 1) => { const { R, rbox } = K; x = Math.round(x); y = Math.round(y); rbox(x, y, 11, 14, "#FFFFFF"); R(x + 1, y + 5, 9, 4, BLU); R(x + 1, y, 9, 2, "#A37853"); if (st) for (let i = 0; i < 6; i++) R(x + 4 + Math.round(Math.sin(i / 1.5 + t * 3) * 1.5), y - 3 - i, 1, 1, "#B8BEC6"); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Do you need an AI employee?", (K, t) => {
        const { R, P, box, rbox } = K; hall(K, AW, AH, 124, "#FFF8E6", "#FFFDF6", "#F8EBC9");
        /* a sunny window, a shelf with plants, a door of the usual size */
        pane(K, 10, 14, 58, 42); pxDisc(K, 26, 28, 6, "#FFE08C"); poly(K, [[14, 57], [38, 57], [62, 118], [26, 118]], "rgba(255,226,130,0.3)", null);
        R(8, 137, 52, 2, SHD); box(8, 92, 50, 45, "#C29468"); [[95, 18], [116, 18]].forEach(([y, h]) => { box(11, y, 44, h, "#F6E7CF"); }); [[14, 9, "#8FC3F7", 13], [19, 9, "#B69CFF", 15], [24, 9, "#7FD8AE", 12], [29, 9, "#FFE08C", 14]].forEach(([x, , c, h]) => box(x, 112 - h, 6, h + 1, c)); [[40, "#B69CFF", 12], [45, "#7FD8AE", 14]].forEach(([x, c, h]) => box(x, 133 - h, 6, h + 1, c)); box(15, 124, 16, 9, "#DCEEFF"); R(18, 127, 10, 1, "#8FA9F8"); pxPlant(K, 44, 92);
        box(264, 62, 36, 62, "#C29468"); box(267, 65, 30, 59, "#8FA9F8"); R(268, 66, 28, 1, "#C9D7FF"); box(272, 71, 20, 18, "#EAF6FF"); R(291, 97, 3, 4, "#FFE08C"); R(268, 124, 28, 1, OUTL);
        /* the blank name badge on its lanyard, as tall as that door, still swinging a little */
        const s = Math.sin(t * 1.7) * 2.6, X = Math.round(128 + s), BW = 78, BT = 23, BB = 90, x0 = X - BW / 2;
        [[100, -1], [156, 1]].forEach(([x, k]) => { for (const [c, w] of [[OUTL, 8], ["#FFE08C", 6]]) seg1(K, [x, -4], [X + k * 2, 17], c, w); seg1(K, [x - 1, -4], [X + k * 2 - 1, 15], "#FFF3C4", 1); });
        rbox(X - 5, 12, 11, 9, "#B8BEC6"); R(X - 3, 14, 7, 1, "#FFFFFF"); R(x0 + 4, 143, BW - 8, 2, SHD);
        rbox(x0, BT, BW, BB - BT, "#FFFFFF"); R(x0 + 1, BT + 1, BW - 2, 13, MNT); R(x0 + 2, BT + 1, BW - 4, 1, MNL); R(x0 + 1, BT + 14, BW - 2, 1, OUTL); rbox(X - 9, BT + 4, 19, 6, "#FFF8E6"); rbox(X - 2, 18, 5, 13, "#8E949E"); R(X - 1, 19, 1, 11, "#D9DCE4");
        /* nothing on it: an empty photo box and one empty line */
        rbox(X - 13, BT + 19, 27, 25, "#EAF3FF", "#A9BEE8"); R(x0 + 9, BB - 10, BW - 18, 2, OUTL); R(x0 + 1, BB - 3, BW - 2, 2, "#E9EEF7");
        /* the small agent on tiptoe */
        const F = 139 + (Math.floor(t * 2.5) % 2 ? 0 : -1); [120, 130].forEach((x) => { R(x, F - 1, 7, 143 - F + 1, OUTL); R(x + 1, F - 1, 5, 143 - F, SK.c); }); robo(K, 128, F, SK, { d: 0, up: 2, happy: 0, aL: [X - 24, BB + 2], aR: [X + 24, BB + 2] });
        /* the founder with a coffee and a huge pen: has not written anything yet */
        const px = 206, py = 79; R(px + 2, 142, 36, 2, SHD); fig(K, YOU, px, py, -1, 1);
        const a = [181, 72], b = [205, 134], dx = b[0] - a[0], dy = b[1] - a[1], q = (k) => [a[0] + dx * k, a[1] + dy * k]; [[0.2, 1, OUTL, 11], [0.22, 0.98, "#6C8EF5", 9]].forEach(([k0, k1, c, w]) => seg1(K, q(k0), q(k1), c, w)); seg1(K, [q(0.24)[0] - 3, q(0.24)[1]], [q(0.96)[0] - 3, q(0.96)[1]], "#A9BEFF", 1); seg1(K, q(0.3), q(0.36), "#FFFFFF", 9);
        [[0.17, 9], [0.12, 7], [0.07, 5], [0.03, 3]].forEach(([k, w]) => seg1(K, q(k), q(k + 0.04), OUTL, w)); [[0.17, 7], [0.12, 5], [0.08, 3]].forEach(([k, w]) => seg1(K, q(k), q(k + 0.03), "#FFE08C", w)); seg1(K, q(0), q(0.03), OUTL, 1);
        armW(K, YOU, [px + 5, py + 45], [197, 113]); armW(K, YOU, [px + 31, py + 45], [px + 46, py + 38]); mug(K, px + 41, py + 21, t); hand(K, YOU, [px + 46, py + 38]);
      });
    },
  };

  SC.doorbell = {
    dur: 14.6, still: 14,
    build(svg, api) {
      const L = { a: "alone", b: "ask me first", c: "stop and tell me" };
      const CT = 104, DX = 86, BK = 107, W1 = 1.2, W2 = 2.4, TK = 2.7, T2 = 3.05, G1 = 3.2, G2 = 4.1, PU = 4.3, P2 = 4.75, HO = 4.9, PR = 5.1, PR2 = 5.5, UP = 5.5, U2 = 5.9, GV = 6.2, NO = 7.2, KEY = 7.5, K2 = 7.9, TN = 8.2, OP = 8.3, O2 = 8.8, FL = 8.9, F2 = 9.6, B1 = 9.7, B2 = 10.6, CL1 = 9.8, FO = 10.8, FO2 = 11.15, FP = 11.4, SIT = 12, S2 = 12.35, FG = 12.4, FG2 = 12.75;
      const D0 = 160, D1 = 194;
      /* where the agent is: behind its desk, at the bell, under the hatch, and back */
      const path = [[50, BK], [104, 118], [110, 136], [126, 142]], at = (k) => { k = cl(k) * 3; const i = Math.min(2, Math.floor(k)), u = k - i; return [lerp(path[i][0], path[i + 1][0], u), lerp(path[i][1], path[i + 1][1], u)]; };
      const where = (t) => (t < G1 ? 0 : t < G2 ? lerp(0, 2 / 3, run1(t, G1, G2)) : t < HO ? 2 / 3 : t < B1 ? lerp(2 / 3, 1, mov(t, HO, HO + 0.5)) : lerp(1, 0, run1(t, B1, B2)));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 112, "#EEF8F2", "#FBFEFC", "#D9EDE2"); pane(K, 8, 5, 40, 26); pxDisc(K, 19, 14, 4, "#FFE08C");
        /* the street behind the door */
        const op = mov(t, OP, O2) * (1 - mov(t, CL1, CL1 + 0.5)); box(D0 - 4, 46, D1 - D0 + 8, 74, "#C29468"); R(D0 - 3, 47, D1 - D0 + 6, 1, "#DDB98D"); box(D0 - 1, 49, D1 - D0 + 2, 71, "#BFE3FA");
        if (op > 0) { const C = clip(K, D0, 50, D1, 119); C.vgrad(D0, 50, 34, 46, "#BFE3FA", "#F4FBFF", 5); [[D0 + 1, 74, 11, 26], [D0 + 13, 66, 12, 34], [D0 + 26, 78, 9, 22]].forEach(([x, y, w, h]) => { C.R(x, y, w, h, "#DCE2F4"); for (let j = y + 3; j < y + h - 4; j += 6) for (let i = x + 2; i < x + w - 2; i += 4) C.R(i, j, 2, 3, "#FFFFFF"); }); C.R(D0, 98, 34, 21, "#E9E4F4"); C.R(D0, 98, 34, 1, "#C3C0D2"); C.R(D0, 108, 34, 1, "#D3CEE4");
          /* the post box out there */
          C.R(171, 112, 14, 3, SHD); C.box(176, 104, 5, 10, "#6E7480"); C.rbox(170, 85, 17, 20, MNT); C.R(171, 86, 15, 2, MNL); C.box(173, 91, 11, 3, OUTL); C.R(174, 98, 9, 3, "#FFFFFF"); }
        /* the letter flies through the open door into the post box */
        if (t >= FL && t < F2) { const k = run1(t, FL, F2), p = qb([145, 74], [166, 52], [178, 92], k), w = Math.round(lerp(17, 9, k)); if (k < 0.96) env(K, p[0] - w / 2, p[1] - w * 0.3, w, Math.round(w * 0.64)); }
        /* the door, hinged at the right */
        { const w = Math.round(lerp(D1 - D0, 7, op)), d = Math.round(op * 3), x0 = D1 - w; poly(K, [[D1, 50], [D1, 119], [x0, 119 + d], [x0, 50 - Math.round(op)]], "#8FA9F8"); if (w > 20) { box(x0 + 5, 56, w - 10, 22, "#C9D7FF"); box(x0 + 5, 97, w - 10, 16, "#A9BEFF"); } R(x0 + 1, 51, 1, 67, "#C9D7FF"); if (w > 14) { rbox(x0 + 2, 84, 7, 10, "#FFE08C"); R(x0 + 5, 88, 1, 3, OUTL); } }
        /* the hatch in the wall, and the person who leans in */
        const HX = 106, HY = 33, HW = 44, HB = 88, ho = mov(t, HO, HO + 0.3), pr = mov(t, PR, PR2); box(HX - 3, HY - 3, HW + 6, HB - HY + 6, "#C29468"); R(HX - 2, HY - 2, HW + 4, 1, "#DDB98D"); box(HX, HY, HW, HB - HY, "#FFF3D6"); { const C = clip(K, HX + 1, HY + 1, HX + HW - 1, HB - 1); C.R(HX + 6, HY + 8, 12, 9, "#DCEEFF"); C.R(HX + 28, HY + 6, 10, 14, "#E6DEFF"); }
        const py = Math.round(lerp(96, 36, pr)), pX = 109, nod = t > NO && t < NO + 0.3 ? 1 : 0; if (pr > 0) { const C = clip(K, HX + 1, HY + 1, HX + HW - 1, HB); fig(C, YOU, pX, py + nod, t > FG ? -1 : t > KEY && t < B1 ? 1 : -1, t > GV - 0.2 && t < NO ? -1 : 0); }
        { const h = Math.round((HB - HY - 2) * (1 - ho)); if (h > 0) { R(HX + 1, HY + 1, HW - 2, h, "#DDB98D"); for (let y = HY + 5; y < HY + h; y += 6) R(HX + 1, y, HW - 2, 1, "#C29468"); R(HX + 1, HY + h, HW - 2, 1, OUTL); } } box(HX - 5, HB - 1, HW + 10, 5, "#DDB98D"); R(HX - 4, HB, HW + 8, 1, "#F2DDBD");
        if (t >= B1) [pX + 4, pX + 32].forEach((x) => hand(K, YOU, [x, HB - 2]));
        /* the bell and its cord */
        const pull = mov(t, PU, PU + 0.15) * (1 - mov(t, P2, P2 + 0.2)), rg = t > PU && t < P2 + 0.7 ? (Math.floor(t * 12) % 2 ? 1 : -1) : 0, ce = 98 + Math.round(pull * 5); box(82, 39, 14, 4, "#A37853"); R(88, 43, 2, 3, OUTL); { const x = 89 + rg; poly(K, [[x - 3, 46], [x + 3, 46], [x + 6, 57], [x - 6, 57]], "#FFE08C"); R(x - 3, 48, 1, 7, "#FFF6D6"); R(x - 7, 57, 15, 2, OUTL); R(x - 1, 59, 3, 3, OUTL); } R(94, 43, 1, ce - 43, "#8E949E"); pxDisc(K, 94, ce, 2, OUTL); P(94, ce, "#FFE08C"); if (rg) [[78, 48], [77, 55], [101, 50], [102, 57]].forEach(([x, y], i) => R(x + ((Math.floor(t * 8) + i) % 2), y, 2, 2, BLU));
        /* the agent */
        const w = where(t), [ax, af] = at(w), behind = ax < 101, walk = (t > G1 && t < G2) || (t > HO && t < HO + 0.5) || (t > B1 && t < B2), desk = t < TK - 0.1 || t > B2;
        const wk = t < TK - 0.2 ? Math.sin(t * 16) : 0, n1 = mov(t, W1 - 0.35, W1), n2 = mov(t, W2 - 0.35, W2), lay = t < W1 + 0.4 ? n1 * (1 - mov(t, W1, W1 + 0.3)) : n2 * (1 - mov(t, W2, W2 + 0.25)); let aL, aR;
        const PX = 19, cnt = 3 + (t > W1 ? 1 : 0) + (t > W2 ? 1 : 0) - (t > T2 - 0.05 ? 1 : 0), ptop = CT - cnt * 3;
        if (t < TK - 0.1) { aL = [lerp(43, PX + 7, lay), lerp(CT - 5, ptop - 3, lay)]; aR = [58 + Math.round(wk * 2), CT - 6]; }
        else if (t < G1) { const k = mov(t, TK - 0.1, T2 - 0.05) * (1 - mov(t, T2, G1)); aL = [lerp(38, PX + 7, k), lerp(CT - 6, ptop - 2, k)]; aR = [63, CT - 5]; }
        else if (t < U2 + 0.3 && t >= G1) { const pl2 = t > PU - 0.25 && t < P2 + 0.2; aL = pl2 ? [95, ce + 1] : undefined; const u = mov(t, UP, U2) * (1 - mov(t, U2, U2 + 0.3)); aR = [lerp(ax + 15, ax + 13, u), lerp(af - 14, HB + 6, u)]; }
        else if (t < B2) { if (t > OP && t < B1) { const c = Math.floor(t * 6) % 2 ? 2 : 0; aL = [ax - 4 - c, af - 13]; aR = [ax + 4 + c, af - 13]; } }
        /* after the walk back: the empty folder, the hands go under, one comes up with a flag */
        const fo = mov(t, FO, FO2), fl = mov(t, FP, FP + 0.35), sit = mov(t, SIT, S2), fg = mov(t, FG, FG2);
        if (t > B2) { aL = [lerp(lerp(40, 44, fo), 44, sit), lerp(lerp(CT - 4, CT - 12, fo), CT + 6, Math.max(sit, fl * 0.6))]; aR = [lerp(lerp(60, 66, fo), 58, sit), lerp(lerp(CT - 4, CT - 12, fo), CT + 6, sit)]; if (fg > 0) aL = [lerp(44, 31, cl(fg * 2.2)), lerp(CT - 4, 73, fg)]; }
        const FX = 72, fX = lerp(lerp(FX, 52, fo), 68, fl), fY = lerp(lerp(CT, CT - 1, fo), CT, fl); if (t > B2 && fo > 0 && fl <= 0) { aL = [lerp(40, fX - 15, fo), lerp(CT - 4, fY - 6, fo)]; aR = [lerp(60, fX + 16, fo), lerp(CT - 4, fY - 6, fo)]; }
        const drawA = () => robo(K, ax, af, SK, { d: t < TK ? -1 : t < G2 ? 2 : t < P2 ? -1 : t < B1 ? (t > OP ? 2 : 0) : t < B2 ? -2 : t > FG2 ? 3 : t < SIT ? 0 : 1, up: (t > HO && t < OP) || t > FG2 ? 1 : 0, unsure: t > FO2 + 0.15, happy: t > OP && t < B1, step: walk ? ft(t, 1, 8) : 0, aL, aR });
        /* the desk with the pile, the pen and the next folder */
        const table = () => { R(4, 142, DX - 2, 2, SHD); box(3, CT, DX - 3, 6, "#DDB98D"); R(4, CT + 1, DX - 5, 1, "#F2DDBD"); box(6, CT + 5, DX - 9, 38, "#A37853"); R(7, CT + 6, DX - 11, 1, "#C29468"); box(12, CT + 12, 26, 24, "#B98A5E"); box(50, CT + 12, 26, 24, "#B98A5E"); [25, 63].forEach((x) => R(x - 3, CT + 18, 6, 2, OUTL));
          for (let i = 0; i < cnt; i++) { const x = PX - 9 + (i % 2), y = CT - 3 - i * 3; box(x, y, 19, 4, "#FFFFFF"); R(x + 1, y + 2, 17, 1, "#D9DCE4"); } };
        const folder = (x, y, k) => { x = Math.round(x); y = Math.round(y); const w = Math.round(lerp(4, 17, k)); if (k <= 0) { box(x - 9, y - 4, 20, 5, "#8FC3F7"); R(x - 8, y - 3, 18, 1, "#DCEEFF"); return; } box(x - w, y - 14, w + 1, 15, "#8FC3F7"); box(x, y - 14, w + 1, 15, "#8FC3F7"); if (w > 6) { box(x - w + 2, y - 12, w - 3, 11, "#F4FAFF", "#5E93D1"); box(x + 2, y - 12, w - 3, 11, "#F4FAFF", "#5E93D1"); R(x + 6, y - 11, 5, 2, "#8E949E"); } R(x, y - 14, 1, 15, OUTL); };
        if (!behind) table(); drawA(); if (behind) table();
        const arm = (k, to) => { const a = [ax + k * 9, af - 15]; seg1(K, a, to, OUTL, 5); seg1(K, a, to, SK.c, 3); pxDisc(K, Math.round(to[0]), Math.round(to[1]), 3, OUTL); pxDisc(K, Math.round(to[0]), Math.round(to[1]), 2, SK.l); };
        /* the page being written, then laid on the pile as a letter */
        if (t < TK - 0.1) { const sh = (t < W1 - 0.35) || (t > W1 + 0.35 && t < W2 - 0.35); if (sh) { const x = 40, y = CT - 9; poly(K, [[x + 2, y], [x + 19, y], [x + 16, CT], [x - 1, CT]], "#FFFFFF"); const u = t < W1 ? run1(t, 0, W1 - 0.4) : run1(t, W1 + 0.35, W2 - 0.4); [2, 4, 6].forEach((q, i) => { const l = Math.round(cl(u * 3 - i) * 11); if (l > 0) R(x + 4 - Math.floor(q / 3), y + q, l, 1, "#8FA9F8"); }); } else if (lay > 0.02 && !(t > W1 && t < W1 + 0.4) && !(t > W2)) env(K, aL[0] - 6, aL[1] - 6); arm(-1, aL); arm(1, aR); seg1(K, [aR[0] - 2, aR[1] + 3], [aR[0] + 4, aR[1] - 7], OUTL, 3); seg1(K, [aR[0] - 1, aR[1] + 2], [aR[0] + 4, aR[1] - 7], BLU, 1); }
        else if (t < G1) { if (t > T2) env(K, aL[0] - 4, aL[1] - 9); arm(-1, aL); }
        /* the letter in its hand, then with the person */
        if (t >= G1 && t < U2) { env(K, aR[0] - 3, aR[1] - 9); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 2, SK.l); }
        if (pr > 0.9 && t < B1) {
          const tk = mov(t, UP + 0.1, U2), rd = mov(t, U2, GV), aw = mov(t, KEY - 0.3, KEY), go2 = mov(t, FL, FL + 0.3), sh = [pX + 5, py + 45], s2 = [pX + 31, py + 45];
          const LH = [lerp(pX + 4, lerp(138, 124, rd), tk), lerp(HB - 2, lerp(91, 89, rd), tk)]; const lp = [lerp(LH[0], 132, 0), LH[1]];
          const kk = mov(t, KEY, K2) * (1 - mov(t, O2, O2 + 0.4)), RH = [lerp(pX + 32, D0 + 1, kk), lerp(HB - 2, 91, kk)];
          if (t < U2) { armW(K, YOU, sh, [lerp(pX + 4, 134, tk), HB - 1]); } else if (t < FL) { rbox(lp[0] - 1, lp[1] - 14, 18, 16, "#FFFFFF"); [11, 8, 5].forEach((q, i) => R(lp[0] + 2, lp[1] - q, i === 2 ? 7 : 12, 1, i ? "#A9BEE8" : BLU)); hand(K, YOU, lp); } else hand(K, YOU, [lerp(124, pX + 4, mov(t, FL, FL + 0.3)), HB - 2]);
          if (kk > 0) { if (kk > 0.9 && t < OP) { const tn = t > TN - 0.25 ? 1 : 0; R(D0 + 1, tn ? 88 : 87, 5, tn ? 3 : 2, "#FFE08C"); } armW(K, YOU, s2, RH); if (t < OP) { rbox(RH[0] + 1, RH[1] - 5, 5, 5, "#FFE08C"); } } else hand(K, YOU, [pX + 32, HB - 2]);
        }
        /* the next folder is empty: only a moth comes out */
        if (t < B2 || fo <= 0) { folder(FX, CT, 0); } else { const k = mov(t, FO2, FO2 + 0.25), x = fX, y = fY; folder(x, y, k); if (fl <= 0) { arm(-1, aL); arm(1, aR); } if (t > FO2 + 0.2) { const u = run1(t, FO2 + 0.2, SIT + 0.7), a = u * Math.PI * 2.5, m = [Math.round(lerp(x + Math.sin(a) * 9 * (1 - u), 82, u)), Math.round(lerp(y - 14, CT - 17, u) - Math.sin(u * Math.PI) * 26)], f = u < 1 ? Math.floor(t * 9) % 2 : Math.floor(t * 1.5) % 2; K.rows(m[0] - 5, m[1] - 1, f ? ["##.......##", "####...####", ".####.####.", "..###.###..", "...##.##..."] : [".##.....##.", ".###...###.", "..###.###..", "..###.###..", "...#...#..."], (a, b) => (b < 2 ? "#8F74E6" : "#6F55C9")); R(m[0], m[1], 1, 5, OUTL); } }
        /* the pen lies down, the flag goes up */
        if (t > TK && !(t > B2 && fo <= 0 && 0)) { seg1(K, [38, CT - 2], [50, CT - 2], OUTL, 3); seg1(K, [39, CT - 2], [49, CT - 2], BLU, 1); }
        if (fg > 0) { const x = Math.round(aL[0]), y = Math.round(aL[1]), wv = Math.floor(t * 4) % 2, h = Math.round(24 * cl(fg * 2 - 1)); R(x - 1, y - h, 3, h + 4, OUTL); R(x, y - h + 1, 1, h + 2, "#F2DDBD"); if (h > 14) poly(K, [[x - 2, y - h], [x - 5 - Math.round(h * 0.6), y - h + 5 + wv], [x - 2, y - h + 12]], "#FFE08C"); arm(-1, aL); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: MNL }).g, B = mpl(g, L.b, { size: 20, fill: PYL }).g, C = mpl(g, L.c, { size: 20, fill: "#FFFFFF" }).g;
        return (t) => { popPut(A, t, 0.7, 76, 324); popPut(B, t, PU + 0.2, 300, 118); popPut(C, t, FG2, 132, 162); };
      });
    },
  };

  SC.map = {
    dur: 13.8, still: 13.2,
    build(svg, api) {
      const L = { a: "you ask", b: "it answers", c: "you do the rest" };
      const PT = 0.5, UNR = 1.9, U2 = 2.5, DR = 2.8, D2 = 4.4, HD = 5, H2 = 5.6, GO = 6.3, END = 11, PK = 11.3, P2 = 11.9, FL = 34;
      /* the way through the maze on the floor: x and foot row. The plan shows the same way, smaller */
      const WAY = [[98, 142], [176, 142], [176, 106], [96, 106], [96, 72], [166, 72]], seg = WAY.slice(1).map((p, i) => Math.abs(p[0] - WAY[i][0]) * 0.8 + Math.abs(p[1] - WAY[i][1]) * 1.5), SUM = seg.reduce((a, b) => a + b, 0);
      const along = (k) => { let s = cl(k) * SUM; for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const u = Math.min(1, s / seg[i]); return [lerp(WAY[i][0], WAY[i + 1][0], u), lerp(WAY[i][1], WAY[i + 1][1], u), i]; } s -= seg[i]; } };
      /* people get smaller towards the back wall */
      const size = (f) => Math.round(lerp(34, 64, cl((f - 72) / 70)));
      const DX = 68, CT = 100, RX = 30, RF = 108;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, FL - 4, "#EAF4FF", "#FBFDFF", 4); for (let x = 8; x < SW; x += 14) R(x, 0, 1, FL - 4, "#DCEAF8"); [[8, 26], [76, 26]].forEach(([x, w]) => { box(x, 4, w, 20, "#C29468"); K.vgrad(x + 2, 6, w - 4, 16, "#BFE3FA", "#FFF6DC", 4); R(x + 12, 5, 2, 18, "#C29468"); }); R(0, FL - 4, SW, 4, "#FFFFFF"); R(0, FL, SW, 1, "#C3C9DC");
        R(0, FL + 1, SW, SH - FL, "#EEF1FB"); for (let y = FL + 6, h = 7; y < SH; y += h, h += 1.6) R(0, y, SW, 1, "#DDE3F4"); for (let i = -6; i < 16; i++) seg1(K, [100 + (i - 5) * 15, FL + 1], [100 + (i - 5) * 32, SH], "#DDE3F4");
        const k = t < GO ? 0 : run1(t, GO, END), [wx, wf, leg] = along(k), h = size(wf), walk = t > GO && t < END;
        /* the yellow line on the floor grows behind the walker */
        if (k > 0) { let s = k * SUM, i = 0; while (i < seg.length && s > 0) { const u = Math.min(1, s / seg[i]), a = WAY[i], b = [lerp(a[0], WAY[i + 1][0], u), lerp(a[1], WAY[i + 1][1], u)]; seg1(K, [a[0], a[1] - 1], [b[0], b[1] - 1], "#E3B93E", 4); s -= seg[i]; i++; } s = k * SUM; i = 0; while (i < seg.length && s > 0) { const u = Math.min(1, s / seg[i]), a = WAY[i], b = [lerp(a[0], WAY[i + 1][0], u), lerp(a[1], WAY[i + 1][1], u)]; seg1(K, [a[0], a[1] - 1], [b[0], b[1] - 1], "#FFE08C", 2); s -= seg[i]; i++; } }
        /* the parcel at the far end, on a small stand */
        const got = mov(t, PK, P2); R(177, 73, 20, 2, SHD); box(178, 58, 18, 15, "#C9D7FF"); R(179, 59, 16, 1, "#FFFFFF"); if (got <= 0) parcel(K, 187, 58, 15, 12);
        const man = () => {
          const top = Math.round(wf) - h - (walk && Math.floor(t * 8) % 2 ? 1 : 0), q = h / 64, d = leg === 3 && walk ? -1 : 1; R(Math.round(wx - 17 * q), Math.round(wf) - 1, Math.round(34 * q), 2, SHD);
          const big = h > 60; if (big) fig(K, YOU, Math.round(wx) - 18, top, t < U2 ? (t < PT + 0.9 ? 1 : -1) : t < GO ? (t > H2 ? 1 : -1) : d, t > UNR && t < H2 ? -1 : 0); else tall(K, YOU, wx, top + h, h);
          const wA = Math.max(3, Math.round(7 * q)), arm = (a, b) => { seg1(K, a, b, OUTL, wA); if (wA > 2) seg1(K, a, b, tint(YOU, 6, 21), wA - 2); const m = Math.max(2, Math.round(4 * q)); rbox(Math.round(b[0]) - m, Math.round(b[1]) - m + 1, m * 2, m * 2 - (m > 2 ? 1 : 0), tint(YOU, 8, 10)); };
          const S = [wx + 13 * q, top + 45 * q], S2 = [wx - 13 * q, top + 45 * q], hp = mov(t, HD, H2), pt = mov(t, PT, PT + 0.4) * (1 - mov(t, UNR, UNR + 0.4));
          /* the plan in one hand, open in front of the chest */
          const pw = Math.max(9, Math.round(19 * q)), ph = Math.max(8, Math.round(15 * q)); if (hp >= 1 && t < PK) { const x = Math.round(wx + 1 * q), y = Math.round(top + 40 * q); arm(S, [x + pw - 1, y + ph - 2]); box(x, y, pw, ph, "#FFFFFF"); mini(K, x + 1, y + 1, pw - 2, ph - 2); const m = Math.max(2, Math.round(4 * q)); rbox(x + pw - 1 - m, y + ph - 1 - m, m * 2, m * 2 - (m > 2 ? 1 : 0), tint(YOU, 8, 10)); }
          else if (t < HD) arm(S, pt > 0 ? [lerp(wx + 18, wx + 34, pt), lerp(top + 54, top + 40, pt)] : [wx + 18, top + 54]);
          else if (t < H2) arm(S, [wx + 18, top + 52]);
          else { const c = [lerp(187, wx + 1, got), lerp(58, top + 59 * q, got)]; parcel(K, c[0], c[1], 14, 11); arm(S, [c[0] + lerp(-7, 6, got), c[1] - 4]); arm(S2, [lerp(wx + 6, c[0] - 6, got), lerp(top + 47 * q, c[1] - 4, got)]); }
          if (!(t >= PK)) arm(S2, t < H2 && t > HD - 0.3 ? [lerp(wx - 18, wx - 20, mov(t, HD - 0.3, HD)), lerp(top + 54, top + 46, mov(t, HD - 0.3, HD))] : [wx - 18 * q, top + 54 * q]);
        };
        /* two shelves and three plants make the maze */
        const shelf = (x, foot, w, hh, C) => { R(x - 1, foot - 1, w + 4, 3, SHD); box(x, foot - hh, w, hh, "#C29468"); R(x + 1, foot - hh + 1, w - 2, 2, "#F2DDBD"); const n = Math.round(w / 26), cw = (w - 3) / n; for (let i = 0; i < n; i++) { const a = Math.round(x + 2 + i * cw), b = Math.round(cw) - 2; box(a, foot - hh + 5, b, hh - 7, "#F6E7CF"); for (let m = 0, z = a + 2; z < a + b - 5; m++) { const bw = 4 + ((m * 7 + i * 3) % 3), bh = Math.min(hh - 10, Math.round((hh - 9) * (0.62 + ((m * 5 + i * 2) % 4) * 0.12))); if ((m + i) % 5 !== 3) box(z, foot - 3 - bh, bw, bh + 1, C[(m + i) % C.length]); z += bw; } } };
        const COL = ["#8FC3F7", "#B69CFF", "#7FD8AE", "#FFE08C", "#C9D7FF"], bush = (x, foot, s) => { const w = Math.round(6 * s); R(x - w - 1, foot - 1, w * 2 + 4, 2, SHD); poly(K, [[x - w, foot - 11 * s], [x + w, foot - 11 * s], [x + w - 2, foot - 1], [x - w + 2, foot - 1]], "#D9DCE4"); const D = [[0, -22, 8], [-7, -16, 6], [7, -16, 6]]; D.forEach(([a, b, q]) => pxDisc(K, Math.round(x + a * s), Math.round(foot + b * s), Math.round(q * s) + 1, OUTL)); D.forEach(([a, b, q]) => pxDisc(K, Math.round(x + a * s), Math.round(foot + b * s), Math.round(q * s), "#5FA651")); pxDisc(K, Math.round(x - 3 * s), Math.round(foot - 25 * s), Math.round(3 * s), "#8CC97A"); };
        const DR2 = [[73, () => bush(76, 72, 0.8)], [92, () => shelf(112, 92, 86, 17, COL)], [127, () => shelf(82, 127, 84, 23, COL)], [wf, man]];
        const desk = () => {
          /* the desk with the agent behind it: it stays here to the end */
          const wv = t > PK - 0.2, dr = run1(t, DR, D2), un = mov(t, UNR, U2), pen = t > DR - 0.3 && t < D2 + 0.3; const X0 = 6, W = 58, Y0 = CT + 4, H = Math.round(36 * un);
          const M = (x, y) => [X0 + 4 + ((x - 78) / 122) * (W - 8), Y0 + 3 + ((y - 62) / 88) * 31], tip = (q) => { const [a, b] = along(q); return M(a, b); };
          let aL, aR; if (t > UNR - 0.3 && t < DR - 0.3) { aL = [RX - 18, CT - 1]; aR = [RX + 18, CT - 1]; } if (pen) { const p = tip(dr), u = mov(t, DR - 0.3, DR) * (1 - mov(t, D2, D2 + 0.3)); aL = [RX - 18, CT - 1]; aR = [lerp(RX + 18, p[0] + 3, u), lerp(CT - 1, p[1] - 5, u)]; } if (t > D2 + 0.3 && t < HD) { aL = [RX - 18, CT - 1]; aR = [RX + 18, CT - 1]; } if (t >= HD && t < H2 + 0.5) { const u = 1 - mov(t, H2, H2 + 0.5); aR = [lerp(RX + 13, RX + 34, u), lerp(CT - 1, CT - 8, u)]; aL = [RX - 13, CT - 2]; } if (wv) { aL = [RX - 13, CT - 2]; aR = [RX + 21 + (Math.floor(t * 5) % 2 ? 3 : 0), CT - 32]; }
          robo(K, RX, RF, SK, { d: t < UNR ? 2 : pen ? 0 : 2, up: pen ? -1 : 0, happy: wv || (t > H2 && t < H2 + 0.8), aL: aL || [RX - 13, CT - 2], aR: aR || [RX + 13, CT - 2] });
          R(2, 145, DX, 2, SHD); box(0, CT, DX + 2, 5, "#FFFFFF"); R(1, CT + 1, DX, 1, "#DCEAF8"); box(0, CT + 4, DX, 42, "#A9BEFF"); R(1, CT + 5, DX - 2, 1, "#DCE6FF"); for (let x = 11; x < DX - 4; x += 12) R(x, CT + 8, 1, 35, "#8FA9F8");
          /* the floor plan: unrolled over the front of the desk, one line drawn, then handed over */
          const hp = mov(t, HD, H2); if (un > 0 && hp <= 0) { box(X0, Y0, W, H + 2, "#FFFFFF"); if (H > 32) { [[112, 75, 86, 17], [82, 107, 84, 20]].forEach(([x, y, w, hh]) => { const a = M(x, y), b = M(x + w, y + hh); R(a[0], a[1], b[0] - a[0], b[1] - a[1], "#C29468"); R(a[0], a[1], b[0] - a[0], 1, "#DDB98D"); }); const b = M(187, 72); R(b[0] - 2, b[1] - 3, 6, 6, OUTL); R(b[0] - 1, b[1] - 2, 4, 4, MNT); } rbox(X0 - 2, Y0 + H, W + 4, 4, "#DCEEFF");
            if (dr > 0) { for (const [c, w] of [["#D9A92E", 4], ["#FFD45E", 2]]) { let a = tip(0); for (let i = 1; i <= 40 * dr; i++) { const b = tip(i / 40); seg1(K, a, b, c, w); a = b; } seg1(K, a, tip(dr), c, w); } }
            if (pen) { const to = aR; seg1(K, [RX + 9, RF - 15], to, OUTL, 5); seg1(K, [RX + 9, RF - 15], to, SK.c, 3); if (t > DR - 0.05 && t < D2 + 0.05) { seg1(K, [to[0] - 3, to[1] + 4], [to[0] + 3, to[1] - 6], OUTL, 3); seg1(K, [to[0] - 2, to[1] + 3], [to[0] + 3, to[1] - 6], "#FFE08C", 1); } pxDisc(K, Math.round(to[0]), Math.round(to[1]), 3, OUTL); pxDisc(K, Math.round(to[0]), Math.round(to[1]), 2, SK.l); } else [RX - 18, RX + 18].forEach((x) => { pxDisc(K, x, CT + 1, 3, OUTL); pxDisc(K, x, CT + 1, 2, SK.l); }); }
          box(4, CT - 9, 7, 10, MNL); [[6, 14], [8, 16]].forEach(([x, y]) => R(x, CT - y, 1, 6, OUTL));
        };
        DR2.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f()); desk();
        /* the plan on its way from the desk to the person's hand */
        const hp = mov(t, HD, H2); if (hp > 0 && hp < 1) { const p = qb([35, 122], [74, 132], [108, 125], hp), w = Math.round(lerp(58, 19, hp)), hh = Math.round(lerp(38, 15, hp)), x = Math.round(p[0] - w / 2), y = Math.round(p[1] - hh / 2); box(x, y, w, hh, "#FFFFFF"); mini(K, x + 1, y + 1, w - 2, hh - 2); }
        /* the plan at any size: two blocks and the yellow way */
        function mini(Q, x, y, w, hh) { const M = (a, b) => [Math.round(x + ((a - 78) / 122) * w), Math.round(y + ((b - 62) / 88) * hh)]; if (w > 14) [[112, 78, 86, 14], [82, 111, 84, 16]].forEach(([a, b, c, d]) => { const p = M(a, b), q = M(a + c, b + d); Q.R(p[0], p[1], q[0] - p[0], Math.max(1, q[1] - p[1]), "#C29468"); }); for (let i = 1; i < WAY.length; i++) seg1(Q, M(...WAY[i - 1]), M(...WAY[i]), w > 30 ? "#FFD45E" : "#F2B93C", w > 30 ? 2 : 1); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: PYL }).g, B = mpl(g, L.b, { size: 20, fill: MNL }).g, C = mpl(g, L.c, { size: 20, fill: "#FFFFFF" }).g;
        return (t) => { popPut(A, t, PT + 0.3, 392, 572); popPut(B, t, HD + 0.2, 136, 496); const k = t < GO ? 0 : run1(t, GO, END), [x, f] = along(k), p = pop(t, GO + 0.5); see(C, p > 0 ? 1 : 0); put(C, Math.max(120, Math.min(690, Math.round(x) * 4)), (Math.round(f) - size(f) - 8) * 4, p || 0.01, p || 0.01); };
      });
    },
  };

  SC.phone = {
    dur: 13.8, still: 13.2,
    build(svg, api) {
      const L = { a: "no contract", b: "you answer for it" };
      const HO = 1.3, H2 = 2, TK = 2.3, T2 = 2.8, OP = 3.1, O2 = 3.6, SC1 = 3.8, SC2 = 5.1, PK = 5.3, P2 = 5.8, GO = 6.1, RG = 8, DN = 8.5, D2 = 8.9, UP = 9.1, U2 = 9.6, LB = 9.7, TR = 10;
      const WX = 58, CT = 106, AX = 92, RF = 112, FX = 153, PX = 141;
      /* the cable: out of the street phone, through the wall, along the floor past the agent, up to the mint phone */
      const CB = [[52, 124], [52, 146], [131, 146], [131, 100], [PX - 6, 100]], len = CB.slice(1).map((p, i) => Math.abs(p[0] - CB[i][0]) + Math.abs(p[1] - CB[i][1])), SUM = len.reduce((a, b) => a + b, 0);
      const along = (k) => { let s = cl(k) * SUM; for (let i = 0; i < len.length; i++) { if (s <= len[i] || i === len.length - 1) { const u = Math.min(1, s / len[i]); return [lerp(CB[i][0], CB[i + 1][0], u), lerp(CB[i][1], CB[i + 1][1], u)]; } s -= len[i]; } };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 114, "#FFF8E6", "#FFFDF6", "#F8EBC9");
        /* outside: sky, two pale houses, the pavement */
        { const C = clip(K, 0, 0, WX, SH); C.vgrad(0, 0, WX, 114, "#BFE3FA", "#F6FCFF", 7); pxDisc(C, 14, 16, 7, "#FFE08C"); [[30, 24, 6], [39, 21, 8], [48, 25, 5]].forEach(([x, y, q]) => pxDisc(C, x, y, q, "#FFFFFF")); C.R(26, 26, 28, 5, "#FFFFFF"); [[0, 66, 20, 48], [22, 52, 22, 62], [46, 74, 12, 40]].forEach(([x, y, w, h]) => { C.R(x, y, w, h, "#DCE2F4"); for (let j = y + 5; j < y + h - 6; j += 9) for (let i = x + 3; i < x + w - 3; i += 6) C.R(i, j, 3, 4, "#FFFFFF"); }); C.R(0, 114, WX, 36, "#E9E4F4"); C.R(0, 114, WX, 1, "#C3C0D2"); for (let y = 123; y < SH; y += 9) C.R(0, y, WX, 1, "#D3CEE4"); [[12, 114], [40, 123], [20, 132], [46, 141]].forEach(([x, y]) => C.R(x, y, 1, 9, "#D3CEE4")); }
        /* the wall between, with its open window */
        R(WX, 0, 8, SH, OUTL); R(WX + 1, 0, 6, SH, "#E3C08F"); R(WX + 1, 0, 1, SH, "#F2DDBD"); for (let y = 5; y < SH; y += 7) R(WX + 1, y, 6, 1, "#CDA673");
        { const y0 = 70, y1 = 102; R(WX, y0, 8, y1 - y0, OUTL); R(WX, y0 + 2, 8, y1 - y0 - 4, "#EAF6FF"); box(WX - 3, y1 - 2, 14, 4, "#DDB98D"); box(WX - 3, y0 - 2, 14, 4, "#DDB98D"); }
        /* the empty frame behind the agent */
        box(AX - 17, 8, 34, 26, "#C29468"); R(AX - 16, 9, 32, 1, "#DDB98D"); box(AX - 13, 12, 26, 18, "#FFFFFF"); K.vgrad(AX - 12, 13, 24, 16, "#FFFFFF", "#F1F5FF", 3); { const g = (t * 0.35) % 1.6; if (g < 1) for (let i = 0; i < 9; i++) { const x = AX - 14 + Math.round(g * 28) - i; if (x > AX - 13 && x + 2 < AX + 12) R(x, 14 + i * 1.6, 2, 2, "#DCEAFB"); } } R(AX, 5, 1, 4, OUTL);
        /* a window over the right desk */
        pane(K, 128, 8, 60, 26);
        /* the founder at the right desk */
        const ring = t > RG && t < UP + 0.1, py = 58, look1 = t < RG ? 1 : -1; fig(K, YOU, FX, py, look1, t > RG && t < D2 ? -1 : 0);
        /* the agent on its chair at the left desk */
        const tr = mov(t, TR, TR + 0.5), AXX = AX + Math.round(tr * 3); rbox(AXX - 17 - Math.round(tr * 4), RF - 32, 6, 30, "#8E949E"); R(AXX - 16 - Math.round(tr * 4), RF - 31, 1, 28, "#D9DCE4");
        const ho = mov(t, HO, H2), rel = mov(t, T2, T2 + 0.5), A0 = [AX - 13, CT - 5]; let aL = [lerp(lerp(A0[0], 63, ho), A0[0], rel), lerp(lerp(A0[1], 94, ho), A0[1], rel)], aR = [AXX + 13, CT - 4]; if (t < HO) { aR = [AX + 8 + Math.round(Math.sin(t * 15) * 2), CT - 6]; aL = [AX - 8, CT - 5]; } if (tr > 0) { aL = [AXX - 10, CT - 4]; aR = [lerp(AX + 13, AXX + 16, tr), lerp(CT - 4, CT - 14, tr)]; }
        const busy = t > T2 + 0.6 && t < TR; if (busy) { aR = [AX + 9 + Math.round(Math.sin(t * 13) * 2), CT - 6]; aL = [AX - 10, CT - 5]; }
        robo(K, AXX, RF, SK, { d: t < HO ? 0 : t < T2 + 0.4 ? -3 : t > TR ? 3 : 0, up: 0, happy: t > H2 && t < T2 + 0.3, unsure: 0, aL, aR });
        /* a page and a pen while it writes */
        const pen = (x, y) => { seg1(K, [x - 2, y + 3], [x + 4, y - 7], OUTL, 3); seg1(K, [x - 1, y + 2], [x + 4, y - 7], BLU, 1); };
        /* the desks */
        const tbl = (x, w, c0, c1) => { R(x + 1, 143, w, 2, SHD); box(x, CT, w, 5, "#DDB98D"); R(x + 1, CT + 1, w - 2, 1, "#F2DDBD"); box(x + 3, CT + 4, w - 6, 38, c0); R(x + 4, CT + 5, w - 8, 1, c1); }; tbl(70, 52, "#A37853", "#C29468"); tbl(134, 66, "#A37853", "#C29468"); [[75, 42], [139, 26], [167, 28]].forEach(([x, w]) => box(x + 1, CT + 10, w - 2, 26, "#B98A5E"));
        if (t < HO || busy) { box(AX - 7, CT - 3, 17, 4, "#FFFFFF"); pen(aR[0], aR[1]); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]), 2, SK.l); }
        for (let i = 0; i < 3; i++) box(107 - (i % 2), CT - 3 - i * 3, 13, 4, ["#8FC3F7", "#B69CFF", "#BFF0D8"][i]);
        /* the cable, and the yellow light that runs along it */
        const cab = (c, w, k0 = 0, k1 = 1) => { const n = 120; for (let i = Math.round(k0 * n); i < Math.round(k1 * n); i++) seg1(K, along(i / n), along((i + 1) / n), c, w); }; cab(OUTL, 5); cab(MNL, 3);
        const g = run1(t, GO, RG); if (g > 0 && g < 1) { cab("#FFE08C", 3, Math.max(0, g - 0.22), g); const p = along(g); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 5, "rgba(255,224,140,0.55)"); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 4, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, "#FFE08C"); R(p[0] - 1, p[1] - 2, 2, 2, "#FFFFFF"); } else if (g >= 1) { const o = Math.floor(t * 3) % 2; cab(o ? "#FFE08C" : "#FFF0C0", 3); }
        /* the big mint phone */
        const jy = ring ? -(Math.floor(t * 10) % 2 ? 4 : 0) : 0, jx = ring ? (Math.floor(t * 10) % 4 < 2 ? -1 : 1) : 0, base = CT + jy, bx = PX + jx, lift = mov(t, UP, U2); if (ring && jy) R(PX - 9, CT - 1, 20, 1, OUTL);
        poly(K, [[bx - 7, base - 13], [bx + 7, base - 13], [bx + 12, base - 1], [bx - 12, base - 1]], MNT); R(bx - 6, base - 12, 13, 1, MNL); pxDisc(K, bx, base - 6, 4, OUTL); pxDisc(K, bx, base - 6, 3, "#FFFFFF"); P(bx, base - 6, "#5FC296"); [-8, 5].forEach((q) => R(bx + q, base - 15, 4, 3, OUTL));
        const hs = (x, y, v) => { x = Math.round(x); y = Math.round(y); if (v) { rbox(x - 2, y - 8, 5, 17, MNT); rbox(x - 5, y - 10, 8, 6, MNT); rbox(x - 5, y + 5, 8, 6, MNT); R(x - 1, y - 4, 1, 9, MNL); } else { rbox(x - 11, y - 3, 23, 5, MNT); rbox(x - 13, y - 3, 8, 7, MNT); rbox(x + 6, y - 3, 8, 7, MNT); R(x - 8, y - 2, 17, 1, MNL); } };
        if (lift < 0.35) hs(bx, base - 18 - lift * 20, 0);
        if (ring) [[-19, -20], [-21, -12], [18, -22], [20, -14], [-9, -29], [9, -29]].forEach(([a, b], i) => { const o = Math.floor(t * 8 + i) % 2; R(PX + a + (a > 0 ? o : -o), CT + b - o, 2, 3, "#E3B93E"); });
        /* the founder's arms: coffee down, phone up */
        const dn = mov(t, DN, D2), dh = mov(t, D2, D2 + 0.3), sL = [FX + 5, py + 45], sR = [FX + 31, py + 45], sip = t < RG ? (Math.sin(t * 1.3) > 0.6 ? 1 : 0) : 0, mg = [lerp(190, 191, dn), lerp(92, CT - 6, dn)]; mug(K, mg[0] - 2, mg[1] - 8, t); armW(K, YOU, sR, dh > 0 ? [lerp(mg[0], FX + 34, dh), lerp(mg[1], CT - 3, dh)] : mg);
        const gr = mov(t, UP - 0.35, UP), hh = lift > 0 ? [lerp(PX + 4, FX - 1, lift), lerp(CT - 17, py + 32, lift)] : [lerp(FX + 1, PX + 4, gr), lerp(CT - 3, CT - 17, gr)]; if (lift >= 0.35) { const a = [bx + 9, base - 6], b = [hh[0] - 1, hh[1] + 10]; for (let i = 0; i <= 14; i++) { const u = i / 14, q = qb(a, [bx + 14, base - 2], b, u); R(q[0] + (i % 2 ? 1 : -1), q[1], 2, 2, MND); } } armW(K, YOU, sL, hh); if (lift >= 0.35) { hs(hh[0] - 1, hh[1] - 6, 1); hand(K, YOU, hh); }
        /* the customer in the street */
        const cx = 8, cy = 78, tk = mov(t, TK - 0.4, TK), gv = mov(t, TK, T2), op = mov(t, OP, O2), pk = mov(t, PK, P2), dwn = mov(t, SC2, PK), WHO = "angela"; R(cx + 2, 142, 34, 2, SHD); fig(K, WHO, cx, cy, t < OP ? 1 : t < SC2 ? 1 : 1, t > OP && t < SC2 ? -1 : 0);
        /* the street phone on the outside of the wall */
        box(47, 112, 11, 15, "#FFFFFF"); R(48, 113, 9, 2, MNT); [[49, 117], [52, 117], [55, 117], [49, 120], [52, 120], [55, 120]].forEach(([x, y]) => R(x, y, 2, 2, "#8E949E")); if (pk <= 0.05) { rbox(45, 109, 14, 5, MNT); } R(52, 126, 1, 1, OUTL);
        const fold = (x, y, k) => { x = Math.round(x); y = Math.round(y); if (k <= 0) { box(x - 8, y - 11, 17, 13, "#B69CFF"); R(x - 7, y - 10, 15, 1, "#E6DEFF"); R(x - 5, y - 6, 7, 2, "#FFFFFF"); return; } const w = Math.round(lerp(4, 14, k)); box(x - w, y - 13, w + 1, 16, "#B69CFF"); box(x, y - 13, w + 1, 16, "#B69CFF"); if (w > 6) { R(x - w + 2, y - 11, w - 3, 12, "#FFFFFF"); R(x + 2, y - 11, w - 3, 12, "#FFFFFF"); [9, 6, 3].forEach((q, i) => { R(x - w + 3, y - q, w - 6, 1, "#A9BEE8"); R(x + 3, y - q, i === 1 ? w - 9 : w - 6, 1, "#A9BEE8"); }); } };
        const s1 = [cx + 5, cy + 45], s2 = [cx + 31, cy + 45]; const FP = [lerp(56, cx + 18, gv), lerp(96, 134, gv)], foldIn = t > HO && gv <= 0;
        const scr = mov(t, SC1, SC1 + 0.3) * (1 - mov(t, SC2 - 0.3, SC2)), sw = Math.round(Math.sin(t * 14) * 2);
        let hr = [cx + 36, cy + 54], hl = [cx, cy + 54]; if (tk > 0) hr = [lerp(hr[0], 55, tk), lerp(hr[1], 97, tk)]; if (gv > 0) { hr = [lerp(55, cx + 30, gv), lerp(97, 134, gv)]; hl = [lerp(cx, cx + 6, gv), lerp(cy + 54, 134, gv)]; } if (scr > 0) { hr = [lerp(cx + 30, cx + 37, scr) + sw * (scr > 0.9 ? 1 : 0) * 0.5, lerp(134, cy + 8, scr) + (scr > 0.9 ? sw : 0)]; }
        if (foldIn) { const p = t < TK ? [aL[0] - 2, aL[1] + 1] : [56, 97]; fold(p[0], p[1], 0); if (t < TK) { pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 3, OUTL); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 2, SK.l); } }
        if (gv > 0) { const fd = [FP[0], lerp(FP[1], 137, op)]; fold(fd[0], fd[1], op); }
        /* the receiver goes to the ear */
        const lf = mov(t, P2, GO + 0.1); if (pk > 0) { hr = lf > 0 ? [lerp(50, cx + 38, lf), lerp(112, cy + 34, lf)] : [lerp(cx + 30, 50, pk), lerp(134, 112, pk)]; if (lf > 0) { const a = [50, 116], b = [hr[0], hr[1] + 6]; for (let i = 0; i <= 10; i++) { const q = qb(a, [54, 122], b, i / 10); R(q[0] + (i % 2), q[1], 2, 2, MND); } } }
        armW(K, WHO, s1, hl); armW(K, WHO, s2, hr); if (pk > 0 && lf > 0) { const x = Math.round(hr[0]), y = Math.round(hr[1] - 6); rbox(x - 1, y - 8, 5, 17, MNT); rbox(x - 3, y - 10, 7, 6, MNT); rbox(x - 3, y + 5, 7, 6, MNT); hand(K, WHO, hr); }
        if (scr > 0.8) [[46, 74], [49, 80]].forEach(([x, y], i) => R(x + (Math.floor(t * 6 + i) % 2), y, 2, 2, BLU));
      }, (g) => {
        const A = mpl(g, L.a, { size: 20, fill: "#FFFFFF" }).g, B = mpl(g, L.b, { size: 20, fill: MNL }).g;
        return (t) => { popPut(A, t, 0.6, 368, 162); popPut(B, t, LB, 648, 186); };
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
