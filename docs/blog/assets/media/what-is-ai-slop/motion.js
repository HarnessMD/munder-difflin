/* Bright coded scenes for "What is AI slop?". Vanilla JS, no library.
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
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  const mv = (t, a, b) => io(cl((t - a) / (b - a)));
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
  const fig = (K, n, x, y, d = 0, up = 0) => { x = Math.round(x); y = Math.round(y); giant(K, n, x, y); if (d) look(K, x, y, d, 2, up); };
  const flatM = (K, n, x, y) => { K.R(x + 10, y + 25, 16, 5, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, "#9E5650"); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const word = (p, x, y, s, size) => txt(p, x, y + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL });
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", YLW = "#FFCA54", YLL = "#FFE08C", BLU = "#8FA9F8", LLC = "#B69CFF";
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, MNL); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" };
  /* the small robot: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, kick lifts its right foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0, kick } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    rbox(cx - 8, foot - 7, 7, 7, C.c); if (kick) { seg1(K, [cx + 5, foot - 6], kick, OUTL, 7); seg1(K, [cx + 5, foot - 6], kick, C.c, 5); } else rbox(cx + 2, foot - 7, 7, 7, C.c); if (!aL) limb(-1); if (!aR) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); R(cx - 1, foot - 47, 3, 3, YLW);
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, YLW)); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34, 3, 4, OUTL); P(x, foot - 34, "#FFFFFF"); } });
    R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  /* a hash sign, a tiny calendar, a speech bubble, three bars: what a fact looks like on this page */
  const HASH = [".##..##.", ".##..##.", "########", ".##..##.", ".##..##.", "########", ".##..##.", ".##..##."];
  const cal = (K, x, y, w = 11) => { K.box(x, y, w, 10, "#FFFFFF"); K.R(x + 1, y + 1, w - 2, 2, "#5B7BE0"); for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) K.R(x + 2 + a * 3, y + 5 + b * 2, 1, 1, a === 1 && b === 1 ? OUTL : "#8E949E"); };
  const mark = (K, k, cx, cy) => { const { R } = K; cx = Math.round(cx); cy = Math.round(cy); if (k === 0) K.rows(cx - 4, cy - 4, HASH, OUTL); else if (k === 1) cal(K, cx - 5, cy - 5); else if (k === 2) { K.rbox(cx - 6, cy - 5, 13, 9, "#FFFFFF"); R(cx - 3, cy + 3, 3, 1, "#FFFFFF"); R(cx - 4, cy + 4, 4, 1, OUTL); R(cx - 4, cy + 5, 2, 1, OUTL); [-3, 0, 3].forEach((a) => R(cx + a, cy - 1, 1, 1, OUTL)); } else [[-5, 3], [-1, 6], [3, 9]].forEach(([a, h]) => K.box(cx + a - 1, cy + 5 - h, 4, h, "#FFFFFF")); };
  const block = (K, k, x, y) => { x = Math.round(x); y = Math.round(y); K.box(x, y, 24, 20, [YLW, BLU, MNT, "#CDB8FF"][k]); K.R(x + 1, y + 1, 22, 2, ["#FFE9A0", "#C9D7FF", MNL, "#EBE2FF"][k]); K.R(x + 1, y + 18, 22, 1, ["#E8B84A", "#6C8EF5", MND, "#A98BEF"][k]); mark(K, k, x + 12, y + 10); };
  /* grey mush with soggy page corners in it */
  const MU = "#B4BAC4", MD = "#949AA6", ML = "#D3D7DE";
  const mush = (K, cx, y, w, s = 0) => { const { R } = K, D = [[-w * 0.34, 4, 5], [w * 0.34, 4, 5], [-w * 0.12, 1, 7], [w * 0.14, 2, 6]].map(([a, b, r]) => [Math.round(cx + a), Math.round(y - b), r]); D.forEach(([a, b, r]) => pxDisc(K, a, b, r + 1, OUTL)); poly(K, [[cx - 4 + s, y - 6], [cx + 1 + s, y - 16], [cx + 9 + s, y - 12], [cx + 6 + s, y - 4]], "#EEF0F3"); seg1(K, [cx + 1 + s, y - 11], [cx + 5 + s, y - 9], "#A9AFB9"); D.forEach(([a, b, r]) => pxDisc(K, a, b, r, MU)); D.forEach(([a, b, r]) => R(a - Math.floor(r / 2), b - r + 2, r, 1, ML)); poly(K, [[cx - w * 0.36, y - 6], [cx - w * 0.36 - 5, y - 12], [cx - w * 0.36 + 3, y - 14], [cx - w * 0.36 + 6, y - 6]], "#EEF0F3"); R(Math.round(cx - w * 0.3), y - 3, Math.round(w * 0.22), 1, MD); R(Math.round(cx + w * 0.1), y - 4, Math.round(w * 0.2), 1, MD); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What is AI slop?", (K, t) => {
        const { R, P, box, rbox } = K;
        /* the canteen: pale tiles, floor */
        R(0, 0, AW, 130, "#E3F5EE"); for (let y = 12; y < 128; y += 13) R(0, y, AW, 1, "#CFEADF"); for (let y = -1, k = 0; y < 128; y += 13, k++) for (let x = (k % 2) * 13; x < AW; x += 26) R(x, y, 1, 13, "#CFEADF"); R(0, 126, AW, 4, "#FFFFFF"); R(0, 130, AW, 1, "#D8C7A4"); R(0, 131, AW, AH - 131, "#EBD9BC"); for (let y = 139; y < AH; y += 9) R(0, y, AW, 1, "#DDC8A4");
        box(240, 6, 70, 42, "#C29468"); K.vgrad(243, 9, 64, 36, "#BFE0F7", "#FFF9E2", 6); R(274, 9, 2, 36, "#C29468"); box(236, 47, 78, 5, "#DDB98D");
        /* the machine */
        const sh = Math.floor(t * 8) % 2; R(4, 124, 86, 4, "rgba(38,34,46,0.14)"); rbox(2, 18, 82, 100, "#C9CFD6"); R(3, 19, 80, 3, "#EEF1F5"); R(3, 22, 3, 94, "#E2E6EC"); R(78, 22, 5, 94, "#AEB5BF"); poly(K, [[10, 2], [76, 2], [66, 18], [20, 18]], "#DDE2E8"); R(12, 4, 60, 2, "#F6F8FA"); [[7, 25], [74, 25], [7, 84], [74, 84]].forEach(([x, y]) => { R(x, y, 3, 3, "#8E949E"); P(x, y, "#FFFFFF"); });
        rbox(14, 32, 44, 34, "#EAF6FF"); R(15, 46 + sh, 42, 19 - sh, MU); for (let x = 15; x < 57; x += 7) { R(x + sh * 3, 45 + sh, 4, 1, MU); } R(20, 53, 10, 1, MD); R(36, 57, 12, 1, MD); poly(K, [[30, 46], [34, 38], [42, 41], [40, 48]], "#EEF0F3"); R(17, 34, 2, 10, "#FFFFFF");
        pxDisc(K, 69, 42, 7, OUTL); pxDisc(K, 69, 42, 6, "#FFFFFF"); seg1(K, [69, 42], [72, 38], OUTL); [[67, 58, MNT], [67, 67, YLL]].forEach(([x, y, c]) => { rbox(x, y, 6, 6, c); }); [74, 79].forEach((y) => R(16, y, 40, 2, "#8E949E"));
        /* the ladle, as big as a desk, tips its mush on the next tray */
        const ly = 48 + Math.round(Math.sin(t * 2) * 1.4); seg1(K, [82, 30], [112, 30], OUTL, 9); seg1(K, [82, 30], [112, 30], "#B8BEC6", 7); R(84, 28, 28, 1, "#EEF1F5"); seg1(K, [113, 30], [113, ly - 4], OUTL, 7); seg1(K, [113, 30], [113, ly - 4], "#B8BEC6", 5); pxDisc(K, 113, 30, 6, OUTL); pxDisc(K, 113, 30, 5, "#DDE2E8"); pxDisc(K, 113, 30, 1, OUTL);
        R(95, ly + 6, 15, 96 - ly, OUTL); R(96, ly + 6, 13, 96 - ly, MU); R(98, ly + 8, 2, 90 - ly, ML); R(105, ly + 14, 1, 70 - ly, MD); [0, 1].forEach((i) => { const y = ly + 12 + ((t * 26 + i * 20) % 34); poly(K, [[97, y], [105, y - 3], [107, y + 4], [99, y + 7]], "#EEF0F3"); });
        poly(K, [[84, ly + 2], [134, ly - 8], [132, ly + 8], [120, ly + 18], [104, ly + 20], [92, ly + 12]], "#DDE2E8"); poly(K, [[84, ly + 2], [134, ly - 8], [131, ly - 3], [92, ly + 6]], MU); seg1(K, [106, ly + 15], [122, ly + 12], "#F6F8FA", 2); pxDisc(K, 100, ly, 4, MU); pxDisc(K, 118, ly - 5, 4, MU); R(98, ly - 3, 4, 1, ML); R(115, ly - 8, 4, 1, ML);
        /* the queue, everyone turned to one plate */
        const Y = 55; [["dwight", 130, 1], ["phyllis", 222, -1], ["kevin", 268, -1]].forEach(([n, x, d]) => fig(K, n, x, Y, d, 1)); const mx = 176, hy = 38 + Math.round(Math.sin(t * 2.4)); fig(K, "pam", mx, Y, 0);
        /* the plate, clean, with one crisp page */
        const cx = 194, cy = hy - 8; [[-30, -14], [-34, 0], [30, -14], [34, 0], [-18, -27], [18, -27]].forEach(([a, b], i) => { const L = Math.hypot(a, b), u = [a / L, b / L], g = 29 + ((Math.floor(t * 3) + i) % 2); seg1(K, [cx + u[0] * g, cy + u[1] * g], [cx + u[0] * (g + 5), cy + u[1] * (g + 5)], YLW, 2); }); ell(K, cx, cy, 25, 23, OUTL); ell(K, cx, cy, 24, 22, "#FFFFFF"); ell(K, cx, cy, 19, 17, "#DCE6F2"); ell(K, cx, cy, 18, 16, "#FBFDFF"); box(cx - 10, cy - 14, 21, 28, "#FFFFFF"); R(cx - 7, cy - 10, 10, 2, "#6C8EF5"); R(cx - 9, cy - 5, 19, 5, YLL); [-3, 3, 7].forEach((q, i) => R(cx - 7, cy + q, i === 2 ? 9 : 14, 1, i ? "#A9AFB9" : OUTL)); R(cx - 7, cy - 3, 14, 1, OUTL);
        armW(K, "pam", [mx + 5, Y + 45], [cx - 23, cy + 7]); armW(K, "pam", [mx + 31, Y + 45], [cx + 23, cy + 7]);
        /* the belt, off both sides, a tray for everybody */
        for (let x = 14; x < AW; x += 72) box(x, 122, 6, 22, "#8E949E"); R(0, 111, AW, 12, OUTL); R(0, 112, AW, 10, "#8E949E"); R(0, 112, AW, 3, "#4B4F5E"); for (let x = 6; x < AW; x += 12) { pxDisc(K, x, 118, 2, OUTL); P(x, 118, "#C9CFD6"); }
        [10, 56, 102, 148, 240, 286, 332].forEach((c, i) => { mush(K, c, 107, 30, (i * 5) % 4 - 2); rbox(c - 20, 106, 40, 6, "#8FC3F7"); R(c - 19, 107, 38, 1, "#DCEEFF"); });
      });
    },
  };

  SC.facts = {
    dur: 13.6, still: 10.6,
    build(svg, api) {
      /* three facts come in, the robot builds the page, marks the gap, the person brings the last one */
      const BY = 106, ST = [[62, 86], [62, 66], [62, 46]], SL = [[106, 60], [130, 60], [106, 80], [130, 80]], IN = [0.5, 1.2, 1.9], GO = [3, 3.8, 4.6], T0 = 5.4, LID = 6, KI = 6.6, FL = 7.7, PW = 8.3, PO = 9, PB = 9.6, PA = 10.3, CK = 11.2, OK = 11.6;
      const src = [ST[0], ST[1], ST[2]], ord = [2, 1, 0], slot = [2, 1, 0];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 124); K.vgrad(0, 0, SW, 119, "#E9F3FF", "#F9FCFF", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 119, "#D9E8F8"); box(6, 8, 38, 32, "#C29468"); K.vgrad(8, 10, 34, 28, "#BFE0F7", "#FFF9E2", 5); R(24, 10, 2, 28, "#C29468"); R(8, 23, 34, 2, "#C29468");
        /* the filing cabinet */
        const op = Math.round(8 * mv(t, PW + 0.3, PO) * (1 - mv(t, PB, PB + 0.4))); R(0, 131, 28, 2, "rgba(38,34,46,0.2)"); box(0, 58, 24, 74, "#A9B4CC"); R(1, 59, 22, 1, "#E2E8F4"); [61, 84, 107].forEach((y, i) => { const e = i === 0 ? op : 0; box(2, y, 20 + e, 21, i === 0 ? "#D6DEEE" : "#C4CDE0"); rbox(8 + e, y + 8, 9, 4, "#6E7480"); });
        /* the bench and the page on it */
        R(62, 134, 138, 2, "rgba(38,34,46,0.18)"); box(66, BY + 5, 140, 26, "#A37853"); R(67, BY + 6, 138, 1, "#C29468"); box(60, BY, 146, 6, "#DDB98D"); R(61, BY + 1, 144, 1, "#F2DDBD");
        rbox(101, 38, 58, 68, "#FFFFFF"); R(106, 43, 26, 3, "#6C8EF5"); R(106, 49, 46, 2, "#C9CFD6"); R(106, 54, 36, 2, "#C9CFD6"); SL.forEach(([x, y]) => { R(x, y, 24, 20, "#EEF2FA"); for (let a = 0; a < 24; a += 4) { R(x + a, y, 2, 1, "#A9B4CC"); R(x + a, y + 19, 2, 1, "#A9B4CC"); } for (let b = 0; b < 20; b += 4) { R(x, y + b, 1, 2, "#A9B4CC"); R(x + 23, y + b, 1, 2, "#A9B4CC"); } });
        /* the tub of foam */
        const kx = mv(t, KI, KI + 0.7) * 34, X0 = 170 + kx, lid = cl((t - LID) / 0.35); if (X0 < 202) { if (lid < 1) { [[5, 0, 5], [13, -4, 6], [20, 0, 5]].forEach(([a, b, r]) => pxDisc(K, X0 + a, 83 + b, r + 1, OUTL)); [[5, 0, 5], [13, -4, 6], [20, 0, 5]].forEach(([a, b, r]) => pxDisc(K, X0 + a, 83 + b, r, "#C6CBD3")); R(X0 + 9, 76, 4, 1, "#EEF0F3"); } rbox(X0, 82, 26, 24, "#8E9BB4"); R(X0 + 1, 83, 24, 2, "#C4CDE0"); R(X0 + 1, 94, 24, 1, "#6E7A94"); }
        /* the person */
        const w1 = mv(t, PW, PO - 0.4), w2 = mv(t, PB, PA), w3 = mv(t, CK + 0.1, CK + 0.7), wk = (w1 > 0 && w1 < 1) || (w2 > 0 && w2 < 1), bob = wk ? Math.floor(t * 8) % 2 : 0; let X = 26 - w1 * 4 + w2 * 6, Y = 66 - bob; const back = t > PW && t < PB; R(X + 3, 130, 32, 2, "rgba(38,34,46,0.2)"); fig(K, "jim", X, Y, back ? -1 : 1);
        /* the blocks */
        const held = {}; [0, 1, 2].forEach((k) => { const p = mv(t, IN[k], IN[k] + 0.5); if (t < IN[k] - 0.1) return; const q = GO[ord.indexOf(k)], g = mv(t, q, q + 0.6), a = src[k], b = SL[slot[k]]; let x, y; if (p < 1) { x = lerp(60, a[0], p); y = lerp(112, a[1], p) - Math.sin(p * Math.PI) * 6; held.p = [x, y + 12]; } else if (g > 0 && g < 1) { [x, y] = qb(a, [92, 30], b, g); held.r = [x, y, g]; held.k = k; } else [x, y] = g >= 1 ? b : a; held["b" + k] = [x, y]; });
        [0, 1, 2].sort((a, b) => (held.k === a ? 1 : 0) - (held.k === b ? 1 : 0)).forEach((k) => { if (held["b" + k]) block(K, k, ...held["b" + k]); });
        /* the last block, from the cabinet */
        const last = t > PO + 0.1; let lp = null; if (last) { const u = mv(t, PO + 0.1, PB), v = mv(t, PA + 0.3, CK); lp = v > 0 ? qb([64, 85], [100, 44], SL[3], v) : w2 > 0 ? [lerp(22, 64, w2), lerp(70, 85, w2)] : [lerp(10, 22, u), lerp(56, 70, u)]; if (v < 1 || t >= CK) block(K, 3, ...lp); }
        /* the robot walks on the bench */
        const r1 = mv(t, T0 - 0.2, T0 + 0.4), r2 = mv(t, KI + 0.8, FL), rx = t < T0 - 0.2 ? 97 : lerp(97, 156, r1) + r2 * 18, rb = (r1 > 0 && r1 < 1) || (r2 > 0 && r2 < 1) ? Math.floor(t * 8) % 2 : 0, o = { d: t < 2.6 ? -2 : t < T0 ? (held.r ? (held.r[2] < 0.4 ? -2 : 2) : 0) : t < KI + 0.8 ? 2 : t < OK ? -2 : 0, happy: t > OK };
        if (held.r) { const [x, y, g] = held.r; if (g < 0.4) o.aL = [Math.min(x + 20, 74), y + 12]; else o.aR = [Math.max(112, Math.min(x + 4, 124)), y + 13]; }
        if (t > T0 + 0.3 && t < LID + 0.45) o.aR = [180, lerp(66, 78, lid)]; if (t > KI - 0.15 && t < KI + 0.35) o.kick = [X0 - 2, 99];
        if (t > FL - 0.1 && t < PA + 0.4) o.aL = [156, 84]; if (t > CK - 0.05 && t < CK + 0.5) o.aL = [155, 90];
        if (t > T0 + 0.2 && X0 < 202) { const ly = lerp(62, 79, lid); rbox(X0 - 2, ly, 30, 5, "#6C8EF5"); R(X0 - 1, ly + 1, 28, 1, "#C9D7FF"); rbox(X0 + 10, ly - 3, 7, 4, "#6C8EF5"); }
        robo(K, rx, BY - rb, SK, o);
        /* the arms of the person */
        const S0 = [X + 5, Y + 45], S1 = [X + 31, Y + 45]; if (back) { const u = mv(t, PO - 0.4, PO), h = lp ? [lp[0] + 6, lp[1] + 16] : [lerp(X + 2, 16, u), lerp(Y + 58, 68, u)]; armW(K, "jim", S0, h); armW(K, "jim", S1, [X + 34, Y + 56]); } else if (lp && t < CK) { const v = mv(t, PA + 0.3, CK); armW(K, "jim", S1, v > 0 ? [Math.min(lp[0] + 2, 100), lp[1] + 14] : [lp[0] + 2, lp[1] + 14]); armW(K, "jim", S0, [X + 2, Y + 56]); } else { const h = held.p && t < 2.5 ? [held.p[0] + 3, held.p[1]] : [X + 33, Y + 55]; armW(K, "jim", S1, h); armW(K, "jim", S0, [X + 2, Y + 56]); }
        if (t > OK - 0.2 && t < OK + 0.6) [[98, 34], [162, 34], [98, 98], [163, 96]].forEach(([a, b], i) => R(a, b - (Math.floor(t * 8) % 2), 2, 2, GRN));
      }, (g) => {
        const A = mpl(g, "my facts", { size: 22 }).g, F = mpl(g, "MISSING", { size: 19, fill: YLL }).g;
        return (t) => { const m = mv(t, 5, 5.6); popPut(A, t, 0.9, lerp(296, 520, m), lerp(140, 116, m)); if (t < CK - 0.35) popPut(F, t, FL + 0.1, 568, 362); else { const k = 1 - cl((t - CK + 0.35) / 0.25); see(F, k); put(F, 568, 362 - (1 - k) * 60); } };
      });
    },
  };

  SC.swap = {
    dur: 14, still: 13.4,
    build(svg, api) {
      /* the same slot test twice: a bar that takes every name, then a bar that takes only one */
      const LOAF = (K, x, y) => { const { R } = K; [[3, 0, 9], [1, 1, 13], [0, 2, 15], [0, 3, 15], [0, 4, 15], [0, 5, 15], [0, 6, 15], [0, 7, 15], [0, 8, 15], [1, 9, 13]].forEach(([a, b, w]) => R(x + a, y + b, w, 1, OUTL)); R(x + 3, y + 1, 9, 1, "#C99B66"); R(x + 1, y + 2, 13, 5, "#C99B66"); R(x + 1, y + 7, 13, 2, "#A97C4C"); [3, 7, 11].forEach((a) => { R(x + a, y + 2, 1, 2, "#FBEBCB"); R(x + a - 1, y + 4, 1, 2, "#FBEBCB"); }); };
      const DUMB = (K, x, y) => { const { R } = K; [[0, 2, 4, 8], [3, 0, 4, 12], [9, 0, 4, 12], [12, 2, 4, 8]].forEach(([a, b, w, h]) => R(x + a - 0, y + b - 0, w, h, OUTL)); R(x + 6, y + 4, 4, 4, OUTL); [[1, 3, 2, 6], [4, 1, 2, 10], [10, 1, 2, 10], [13, 3, 2, 6]].forEach(([a, b, w, h]) => R(x + a, y + b, w, h, "#6C8EF5")); R(x + 6, y + 5, 4, 2, "#C9CFD6"); };
      const TOOTH = [".###...###.", "###########", "###########", "###########", "###########", ".#########.", ".#########.", ".####.####.", "..###.###..", "..##...##.."];
      const TO = (K, x, y, c = "#FFFFFF", l = OUTL) => { if (l) TOOTH.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === "#") K.R(x + i - 1, y + j - 1, 3, 3, l); }); K.rows(x, y, TOOTH, c); if (c === "#FFFFFF") K.R(x + 2, y + 2, 1, 3, "#CDE4F7"); };
      const plate = (K, k, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x, y, 23, 18, ["#FFF3CF", "#DCE6FF", MNL][k]); if (k === 0) LOAF(K, x + 4, y + 4); else if (k === 1) DUMB(K, x + 4, y + 3); else TO(K, x + 6, y + 4); };
      const BX = 46, BYY = 27, HAND = [30, 56];
      /* a bar: its slot, its sentence. two = the one with facts in it */
      const bar = (K, x, y, two, gone) => { const { R, box, rbox, P } = K; x = Math.round(x); y = Math.round(y); rbox(x, y, 146, 22, gone ? "#EEF0F3" : "#FFFFFF"); R(x + 1, y + 20, 144, 1, "#D3D7DE"); if (two) { rbox(x + 3, y + 2, 23, 18, "#C9D7FF"); TO(K, x + 9, y + 6, "#6E7FB8", ""); } else rbox(x + 3, y + 2, 23, 18, "#AEB5C6"); if (!two) R(x + 31, y + 8, 108, 6, "#B8BEC6"); else { R(x + 31, y + 8, 22, 6, "#B8BEC6"); box(x + 56, y + 3, 24, 16, YLW); R(x + 57, y + 4, 22, 1, "#FFE9A0"); K.rows(x + 64, y + 7, HASH, OUTL); R(x + 84, y + 8, 14, 6, "#B8BEC6"); cal(K, x + 102, y + 6, 13); R(x + 119, y + 8, 20, 6, "#B8BEC6"); } [[1, 1], [142, 1]].forEach(([a, b]) => { R(x + a + (a < 9 ? 0 : 0), y + b + 0, 2, 2, "#8E949E"); }); };
      const A0 = [0.6, 1.7, 2.8], CUT = 4, OFF = 5.3, ON = 6.4, B0 = [7.4, 8.6, 9.8], KP = 11, LT = 11.7;
      /* where a plate is: hand, slot, back in the hand */
      const sl = [BX + 3, BYY + 2];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 128, "#CDE9FB", "#FBFDF4", 9); [[168, 9], [28, 12]].forEach(([x, y]) => { const q = Math.round((t * 1.2) % 14); R(x + q - 8, y, 18, 4, "#FFFFFF"); R(x + q - 4, y - 3, 10, 3, "#FFFFFF"); });
        R(0, 124, SW, 26, "#E3DDD0"); R(0, 124, SW, 1, "#B9AF9B"); for (let x = 12; x < SW; x += 28) R(x, 125, 1, 25, "#CFC7B6"); R(0, 137, SW, 1, "#CFC7B6");
        /* the shop */
        box(40, 16, 158, 109, "#E6DEFF"); R(41, 17, 156, 2, "#F5F1FF"); for (let y = 66; y < 124; y += 9) R(41, y, 156, 1, "#D6CBF7"); box(36, 12, 166, 6, "#8E7BD0"); R(37, 13, 163, 1, LLC);
        const lit = t > LT ? 1 : 0; box(42, 22, 154, 32, lit ? YLL : "#8E7BD0"); if (lit) R(43, 23, 152, 2, "#FFF3CF");
        box(52, 74, 58, 38, "#FFFFFF"); K.vgrad(54, 76, 54, 34, lit ? "#FFF9E2" : "#D3E9F9", lit ? "#FFF3CF" : "#F4FAFF", 4); rbox(64, 92, 12, 18, "#8FC3F7"); R(65, 93, 10, 1, "#DCEEFF"); seg1(K, [68, 92], [64, 80], OUTL, 3); seg1(K, [68, 92], [64, 80], MNT, 1); seg1(K, [72, 92], [75, 81], OUTL, 3); seg1(K, [72, 92], [75, 81], "#FFFFFF", 1); R(73, 78, 5, 4, OUTL); R(74, 79, 3, 2, MNT); pxPlant(K, 95, 110); box(50, 111, 62, 4, "#8E7BD0");
        box(128, 70, 34, 55, "#6C8EF5"); R(129, 71, 32, 1, "#A9BEFF"); box(133, 75, 24, 22, lit ? "#FFF3CF" : "#DCEEFF"); pxDisc(K, 155, 106, 2, OUTL); P(155, 106, YLW); box(124, 122, 42, 4, "#C9CFD6"); pxPlant(K, 180, 126);
        /* the bars */
        const of = mv(t, OFF, OFF + 0.9), on = mv(t, ON, ON + 0.7); if (t < OFF) bar(K, BX, BYY, 0); if (t > ON) bar(K, BX, lerp(-26, BYY, on), 1);
        /* the ladder */
        [[10, 34], [28, 34]].forEach(([x]) => { seg1(K, [x - 4 + (x > 20 ? 8 : 0), 138], [x, 66], OUTL, 4); seg1(K, [x - 4 + (x > 20 ? 8 : 0), 138], [x, 66], "#C29468", 2); }); for (let y = 76; y < 136; y += 11) { R(9, y, 22, 3, OUTL); R(10, y + 1, 20, 1, "#DDB98D"); } box(5, 88, 28, 4, "#DDB98D");
        /* the plates: phase one goes in and out, phase two bounces off */
        let hold = null; const o = { d: 2 };
        A0.forEach((a, k) => { if (t < a || t > a + 1.05) return; const i = mv(t, a, a + 0.35), u = mv(t, a + 0.75, a + 1.05); hold = u > 0 ? qb(sl, [36, 34], [HAND[0] - 8, HAND[1]], u) : [lerp(HAND[0] - 8, sl[0], i), lerp(HAND[1], sl[1], i)]; plate(K, k, ...hold); });
        const G = [[8, 126], [30, 128]]; B0.forEach((a, k) => { if (t < a) return; const i = cl((t - a) / 0.4), hit = [sl[0] - 5, sl[1] - 1]; let p; if (k < 2) { const u = cl((t - a - 0.45) / 0.65); p = i < 1 ? [lerp(HAND[0] - 8, hit[0], io(i)), lerp(HAND[1], hit[1], io(i))] : u < 1 ? [lerp(hit[0], G[k][0], u) - Math.sin(u * Math.PI) * 6, lerp(hit[1], G[k][1], u * u) - Math.sin(u * Math.PI) * 14] : G[k]; if (i < 1) hold = p; if (u > 0 && u < 0.3) [[-2, 2], [-3, 9], [-2, 16]].forEach(([x, y]) => R(sl[0] + x, sl[1] + y, 2, 2, "#FFFFFF")); } else { const j = mv(t, a, a + 0.5); p = [lerp(HAND[0] - 8, sl[0], j), lerp(HAND[1], sl[1], j)]; if (j < 1) hold = p; } plate(K, k, ...p); });
        if (hold) o.aR = [Math.min(hold[0] + 2, 44), hold[1] + 14]; if (t > CUT + 0.6 && t < OFF) o.aR = [45, 46]; if (t > ON && t < ON + 0.8) o.aR = [45, lerp(20, 44, on)]; o.happy = t > KP; robo(K, 19, 89, SK, o);
        /* the first bar comes down and lies on the pavement */
        if (t >= OFF) bar(K, lerp(BX, 52, of), lerp(BYY, 127, of * of), 0, 1);
        if (lit) [[44, 58], [70, 61], [100, 62], [192, 58]].forEach(([x, y], i) => { if ((i + Math.floor(t * 4)) % 2) { R(x, y - 1, 1, 3, YLW); R(x - 1, y, 3, 1, YLW); } });
      }, (g) => {
        const A = el("g", {}, g), B = el("g", {}, g), hang = (p, s, fill) => { [-60, 60].forEach((x) => el("rect", { x: x - 1.5, y: -2, width: 3, height: 16, fill: OUTL }, p)); pl(p, 0, 31, s, { size: 20, fill }); }, sw = (t, a) => { const k = cl((t - a) / 0.9); return k <= 0 ? -40 : -40 * Math.pow(1 - k, 2) * Math.cos(k * 9); };
        hang(A, "fits any company: cut", "#FFFFFF"); hang(B, "fits only yours: keep", MNL);
        return (t) => { const of = mv(t, OFF, OFF + 0.9); see(A, t > CUT ? 1 : 0); put(A, lerp(500, 560, of), lerp(214, 522, of * of), 1, 1, sw(t, CUT)); see(B, t > KP ? 1 : 0); put(B, 500, 214, 1, 1, sw(t, KP)); };
      });
    },
  };

  SC.parcel = {
    dur: 14, still: 13.4,
    build(svg, api) {
      /* a big parcel with nothing in it, then a small envelope with the one thing that is needed */
      const DY = 98, LA = 0.9, OP = [2.2, 3.1, 4, 4.9], LS = 5.6, SL = 6.9, EN = 8.3, EO = 9.2, WL = 9.9, WR = 11, C2 = 113, B = [[58, 54], [44, 40], [32, 28], [20, 16]], CX = 101;
      const COL = [["#CDB8FF", "#EBE2FF", LLC], ["#C9D7FF", "#EAF0FF", BLU], ["#D6F3E6", "#F1FCF7", MNT], ["#F2DDBD", "#FBF1E0", "#DDB98D"]];
      const pbox = (K, i, x, y, open) => { const { R, box } = K, [w, h] = B[i], [c, l, d] = COL[i]; x = Math.round(x - w / 2); y = Math.round(y - h); if (open) { poly(K, [[x, y], [x - 7, y - 7], [x + 3, y - 9], [x + 8, y]], l); poly(K, [[x + w - 1, y], [x + w + 6, y - 7], [x + w - 4, y - 9], [x + w - 9, y]], l); } box(x, y, w, h, c); R(x + 1, y + 1, w - 2, 2, l); R(x + 1, y + h - 3, w - 2, 2, d); if (open) { R(x + 1, y, w - 2, 1, OUTL); R(x + 2, y + 1, w - 4, 5, "#5F5872"); } else if (i === 0) { R(x + 4, y + 5, 3, h - 14, "#FFFFFF"); R(x + 9, y + 5, 2, h - 26, "#FFFFFF"); const m = x + w / 2; R(m - 5, y + 1, 10, h - 2, OUTL); R(m - 4, y + 1, 8, h - 2, "#6C8EF5"); R(m - 3, y + 1, 2, h - 2, "#A9BEFF"); [[-1, 1], [1, 1]].forEach(([k]) => { poly(K, [[m, y], [m + k * 6, y - 11], [m + k * 18, y - 12], [m + k * 19, y - 3], [m + k * 8, y]], "#6C8EF5"); seg1(K, [m + k * 7, y - 7], [m + k * 14, y - 8], "#A9BEFF", 2); }); K.rbox(m - 5, y - 6, 10, 8, BLU); } else { R(x + w / 2 - 2, y + 1, 4, h - 2, d); } };
      /* a ball of wrapping paper */
      const scrap = (K, x, y, r, i) => { const n = 7, V = [1.25, 0.8, 1.2, 0.95, 1.3, 0.85, 1.1], p = V.map((v, k) => { const a = (k / n) * 6.283 + i * 0.9, q = r * V[(k + i) % n]; return [Math.round(x + Math.cos(a) * q * 1.15), Math.round(y + Math.sin(a) * q)]; }), c = ["#FFFFFF", "#E6DEFF", "#DCE6FF", "#F4F5F8"][i % 4], o = [Math.round(x - 1 + (i % 3)), Math.round(y - (i % 2))]; poly(K, p, c); [0, 2, 4].forEach((k) => seg1(K, o, [lerp(o[0], p[k][0], 0.7), lerp(o[1], p[k][1], 0.7)], i % 4 === 1 ? "#B7A6E6" : i % 4 === 2 ? "#A3B4E6" : "#B8BEC6")); };
      const PL = [[60, 90, 5], [143, 91, 5], [52, 127, 6], [150, 125, 7], [66, 129, 5], [138, 129, 6], [130, 92, 5], [80, 130, 6], [124, 131, 5], [166, 131, 6], [70, 93, 4], [110, 131, 6]];
      const END = [[160, 131, 7], [174, 132, 7], [188, 131, 7], [152, 138, 6], [166, 138, 7], [181, 139, 7], [194, 138, 6], [166, 123, 7], [181, 123, 7], [173, 116, 6], [191, 124, 6], [156, 125, 5]];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 122); K.vgrad(0, 0, SW, 117, "#FFF8E6", "#FFFDF6", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 117, "#F8EBC9"); box(6, 8, 38, 36, "#C29468"); K.vgrad(8, 10, 34, 32, "#BFE0F7", "#FFF9E2", 5); R(24, 10, 2, 32, "#C29468"); R(8, 25, 34, 2, "#C29468");
        /* the clock, no digits, runs away while the boxes open */
        const sp = t < OP[0] ? 0 : t < LS ? (t - OP[0]) * 7 : (LS - OP[0]) * 7, ck = [173, 28]; pxDisc(K, ...ck, 14, OUTL); pxDisc(K, ...ck, 13, "#8FC3F7"); pxDisc(K, ...ck, 11, "#FFFFFF"); [[0, -9], [9, 0], [0, 9], [-9, 0]].forEach(([a, b]) => P(ck[0] + a, ck[1] + b, OUTL)); seg1(K, ck, [ck[0] + Math.cos(sp - 1.6) * 8, ck[1] + Math.sin(sp - 1.6) * 8], OUTL, 1); seg1(K, ck, [ck[0] + Math.cos(sp / 12 - 0.4) * 5, ck[1] + Math.sin(sp / 12 - 0.4) * 5], OUTL, 2);
        /* the colleague */
        const nod = t > WL && t < WR ? Math.round(Math.abs(Math.sin((t - WL) * 5)) * 2) : 0, X = 8, Y = 62; R(X + 3, 126, 32, 2, "rgba(38,34,46,0.2)"); fig(K, "phyllis", X, Y + nod, 1); if (t > LS && t < EO) flatM(K, "phyllis", X, Y);
        /* the desk */
        R(50, 137, 98, 2, "rgba(38,34,46,0.2)"); box(54, DY + 5, 90, 33, "#A37853"); R(55, DY + 6, 88, 1, "#C29468"); box(50, DY, 98, 6, "#DDB98D"); R(51, DY + 1, 96, 1, "#F2DDBD");
        const land = t < LA ? cl(t / LA) : 1, s = mv(t, SL, SL + 0.9), n = OP.filter((a) => t > a).length;
        /* boxes: the shell opens, its paper flies, the next one stands there */
        if (n < 4) { const f = n ? cl((t - OP[n - 1]) / 0.3) : 1; pbox(K, n, CX, t < LA ? lerp(-14, DY, land * land) : DY - (n ? Math.round(Math.sin(f * Math.PI) * 4) : 0), 0); }
        if (n === 4) { const bx = lerp(CX, 174, s), by = lerp(DY, 112, s) - Math.sin(s * Math.PI) * 16; pbox(K, 3, bx, by, 1); if (t < OP[3] + 0.9) { const u = (t - OP[3]) / 0.9; [[-5, 0], [4, -4], [0, -9]].forEach(([a, b], i) => pxDisc(K, Math.round(bx + a * (1 + u)), Math.round(by - 22 + b - u * 8), 2 - Math.floor(u * 1.6), "#D3D7DE")); } }
        PL.forEach(([x, y, r], i) => { const a = OP[Math.min(3, Math.floor(i / 3))] + (i % 3) * 0.08, u = cl((t - a) / 0.55); if (u <= 0) return; const e = END[i], q = mv(t, SL + (i % 4) * 0.06, SL + 0.75 + (i % 4) * 0.06), p = u < 1 ? qb([CX, 70], [(CX + x) / 2, 26], [x, y], u) : [lerp(x, e[0], q), lerp(y, e[1], q) - Math.sin(q * Math.PI) * 6]; scrap(K, p[0], p[1], Math.round(lerp(r, e[2], q)), i); });
        /* the envelope, then its card */
        if (t > EN - 0.4) { const d = cl((t - EN + 0.4) / 0.4), y = lerp(-14, DY, d * d), o = mv(t, EO, EO + 0.5), cy = Math.round(lerp(DY - 18, DY - 44, o)); if (o > 0) { const cw = 50, c0 = C2 - 25; rbox(c0, cy, cw, Math.min(36, DY - 5 - cy), "#FFFFFF"); if (o > 0.6) { poly(K, [[c0 + 17, cy + 17], [c0 + 11, cy + 10], [c0 + 11, cy + 14], [c0 + 4, cy + 14], [c0 + 4, cy + 20], [c0 + 11, cy + 20], [c0 + 11, cy + 24]], MNT); box(c0 + 20, cy + 9, 13, 16, YLW); R(c0 + 21, cy + 10, 11, 1, "#FFE9A0"); K.rows(c0 + 22, cy + 13, HASH, OUTL); cal(K, c0 + 36, cy + 11, 11); } } const ex = C2 - 15; box(ex, Math.round(y) - 18, 31, 18, "#F7EBD3"); if (o < 0.1) { seg1(K, [ex + 1, y - 17], [ex + 15, y - 8], "#A37853"); seg1(K, [ex + 29, y - 17], [ex + 15, y - 8], "#A37853"); } else { seg1(K, [ex + 1, y - 1], [ex + 12, y - 9], "#C9B48E"); seg1(K, [ex + 29, y - 1], [ex + 18, y - 9], "#C9B48E"); seg1(K, [ex + 1, y - 17], [ex + 15, y - 7], "#A37853"); seg1(K, [ex + 29, y - 17], [ex + 15, y - 7], "#A37853"); } }
        /* a sheet and a pen */
        const wr = mv(t, WR - 0.4, WR); if (t > WL) { const u = mv(t, WL, WL + 0.4); const dy = Math.round((1 - u) * 6); if (u > 0.05) poly(K, [[60, DY], [66, DY - 9 + dy], [92, DY - 9 + dy], [88, DY]], "#FFFFFF"); if (t > WR) { const k = cl((t - WR) / 1.6); R(75, DY - 6, Math.round(13 * cl(k * 2)), 1, "#6C8EF5"); R(74, DY - 3, Math.round(12 * cl(k * 2 - 1)), 1, "#6C8EF5"); } }
        /* the arm */
        const pull = n > 0 && n < 4 && t < LS ? Math.sin(cl((t - OP[n - 1]) / 0.5) * Math.PI) : 0, edge = CX - B[Math.min(n, 3)][0] / 2; let h = t < OP[0] - 0.5 ? [X + 36, Y + 54] : t < LS ? [edge + 2 - pull * 8, DY - 12 - pull * 14] : t < EO - 0.3 ? [X + 36, Y + 54] : t < WL ? [C2 - 13, DY - 8] : [lerp(C2 - 13, 68 + (t > WR && t < WR + 1.8 ? Math.sin(t * 9) * 3 : 0), wr), DY - 9]; if (t > WR - 0.4) { seg1(K, [h[0] + 6, h[1] + 4], [h[0] - 1, h[1] - 11], OUTL, 3); seg1(K, [h[0] + 6, h[1] + 4], [h[0] - 1, h[1] - 11], "#6C8EF5", 1); } armW(K, "phyllis", [X + 31, Y + 45], h);
      }, (g) => {
        const A = mpl(g, "looks good", { size: 22 }).g, B2 = mpl(g, "lacks substance", { size: 20 }).g, C = mpl(g, "what I need from you", { size: 20, fill: YLL }).g;
        return (t) => { const Q = [74, 176, 228, 250]; let y = Q[0]; OP.slice(0, 3).forEach((a, i) => { y = lerp(y, Q[i + 1], mv(t, a, a + 0.4)); }); if (t < LS) popPut(A, t, LA + 0.2, 404, y); else see(A, 0); const s = mv(t, SL, SL + 0.9); popPut(B2, t, LS, lerp(404, 690, s), lerp(250, 324, s)); popPut(C, t, EO + 0.5, C2 * 4, 186); };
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
