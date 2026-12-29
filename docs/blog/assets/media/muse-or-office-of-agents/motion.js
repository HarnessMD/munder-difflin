/* Bright coded scenes for "Muse or the office?". Vanilla JS, no library.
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
  /* a label on two lines */
  const card2 = (p, a, b, size, fill = "#FFFFFF") => {
    const g = el("g", {}, p), r = el("rect", { fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g);
    const T = [a, b].map((s, i) => txt(g, 0, (i ? 0.98 : -0.26) * size, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL }));
    const w = Math.max(...T.map((e) => e.getComputedTextLength())) + size * 1.2, h = size * 2.9; at(r, { x: -w / 2, y: -h / 2, width: w, height: h }); return g;
  };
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
  /* an arm for the double size cast */
  const garm = (K, n, a, b) => { seg1(K, a, b, OUTL, 9); seg1(K, a, b, tint(n, 6, 21), 7); K.rbox(Math.round(b[0]) - 5, Math.round(b[1]) - 4, 10, 9, tint(n, 8, 10)); };
  /* a label of two or three lines in a box of a fixed size */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.24 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };


  /* the eyes of a cast member, turned to the left or the right */
  const look = (K, x, y, d, s = 1) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, s, s, d > 0 ? "#FAF8F4" : OUTL); K.R(x + (c + 1) * s, y + 9 * s, s, s, d > 0 ? OUTL : "#FAF8F4"); });
  /* a plain phone, wide top edge for its name; lit = screen on */
  const museph = (K, x, y, w, h, o = {}) => {
    const { R, rbox } = K, { bz = 9, a = "#9CC4FF", b = "#E4F0FF" } = o;
    R(x - 1, y + Math.round(h * 0.24), 2, Math.round(h * 0.1), OUTL); R(x + w - 1, y + Math.round(h * 0.28), 2, Math.round(h * 0.14), OUTL);
    rbox(x, y, w, h, "#3A3843"); R(x + 2, y + 1, w - 4, 1, "#6E6A7A"); const S = { x: x + 4, y: y + bz, w: w - 8, h: h - bz - 7 };
    K.vgrad(S.x, S.y, S.w, S.h, a, b, 8); R(S.x, S.y + S.h, S.w, 7, "#3A3843"); R(x + 1, y + h - 2, w - 2, 1, "#3A3843"); R(x + 1, y + h - 1, w - 2, 1, OUTL); R(x + Math.round(w / 2) - 5, y + h - 4, 10, 1, "#6E6A7A"); return S;
  };
  const word = (p, x, y, s, size) => txt(p, x, y + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL });
  const YOU = "pam", MNT = "#7FD8AE";
  const mix = (a, b, k) => { const h = (s, i) => parseInt(s.slice(i, i + 2), 16); return "#" + [1, 3, 5].map((i) => Math.round(lerp(h(a, i), h(b, i), cl(k))).toString(16).padStart(2, "0")).join(""); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  const env = (K, x, y, w = 24, h = 15, ok = 0) => { const { box, P } = K; x = Math.round(x); y = Math.round(y); box(x, y, w, h, "#FFFFFF"); for (let i = 0; i < w / 2 - 1; i++) { const d = Math.floor(i * 0.62); P(x + 1 + i, y + 1 + d, "#8E949E"); P(x + w - 2 - i, y + 1 + d, "#8E949E"); } if (ok) { pxDisc(K, x + 12, y + h - 7, 7, OUTL); pxDisc(K, x + 12, y + h - 7, 6, MNT); K.rows(x + 8, y + h - 10, ["......##", ".....##.", "#...##..", "##.##...", ".###....", "..#....."], OUTL); } };
  const garm2 = (K, n, a, e, b) => { seg1(K, a, e, OUTL, 9); seg1(K, e, b, OUTL, 9); seg1(K, a, e, tint(n, 6, 21), 7); seg1(K, e, b, tint(n, 6, 21), 7); K.rbox(Math.round(b[0]) - 5, Math.round(b[1]) - 4, 10, 9, tint(n, 8, 10)); };
  const TK2 = ["......#", ".....##", "#...##.", "##.##..", ".###...", "..#...."];
  /* a small mint tick for small things */
  const okS = (K, cx, cy, k) => { if (k <= 0) return; const r = Math.round(5 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= 5) K.rows(cx - 3, cy - 3, TK2, GRN); };
  /* the small helper of this page: a round head with two eyes, an aerial, two feet. w is odd. line = only its outline, for the plan on the wall */
  const helper = (K, cx, foot, w = 11, o = {}) => {
    const { R, P, rbox } = K, { c = "#B69CFF", d = 0, up = 0, line = "" } = o, h = (w - 1) / 2, hh = Math.round(w * 0.7), bh = Math.max(3, Math.round(w * 0.32)), b = Math.floor(w * 0.3), top = foot - 2 - bh - hh, L = line || OUTL;
    cx = Math.round(cx); R(cx, top - 2, 1, 2, L); if (line) P(cx, top - 3, L); else { R(cx - 1, top - 4, 3, 3, OUTL); P(cx, top - 3, "#FFCA54"); }
    if (line) { R(cx - h + 1, top, w - 2, 1, L); R(cx - h + 1, top + hh - 1, w - 2, 1, L); R(cx - h, top + 1, 1, hh - 2, L); R(cx + h, top + 1, 1, hh - 2, L); P(cx - 2, top + 3, L); P(cx + 2, top + 3, L); R(cx - b, top + hh, 1, bh + 1, L); R(cx + b, top + hh, 1, bh + 1, L); R(cx - b, foot - 1, b * 2 + 1, 1, L); return top; }
    const e = w > 13 ? 3 : 2, s = w > 13 ? 2 : 1; R(cx - b, foot - 2, 2, 2, OUTL); R(cx + b - 1, foot - 2, 2, 2, OUTL); rbox(cx - b - 1, top + hh - 1, b * 2 + 3, bh + 1, c);
    [-1, 1].forEach((k) => { const x0 = cx + k * (b + 1), y0 = top + hh + 1; if (up && (up === 2 || k === (d < 0 ? -1 : 1))) { const z = [x0 + k * Math.round(w * 0.3), y0 - Math.round(w * (w > 13 ? 0.5 : 0.35))]; seg1(K, [x0, y0], z, OUTL, w > 13 ? 4 : 2); if (w > 13) seg1(K, [x0, y0], z, c, 2); } else R(k > 0 ? x0 : x0 - 1, y0, 2, 2, OUTL); });
    rbox(cx - h, top, w, hh, c); R(cx - h + 1, top + 1, w - 2, 1, "#D6C8FF"); rbox(cx - h + 1, top + 2, w - 2, hh - 3, "#FFFFFF", "#FFFFFF"); [-e, e - s + 1].forEach((x) => R(cx + x + d, top + Math.round(hh * 0.42), s, s + 1, OUTL)); return top;
  };
  const clampX = (v, a, b) => Math.max(a, Math.min(b, v));


  /* this page: the person is always YOU, Muse is always MU with a plain phone, CAR carries the parcel, the office is always TEAM */
  const MU = "ryan", CAR = "jim", TEAM = ["stanley", "phyllis", "dwight", "oscar", "kevin"], SHC = ["#FFCA54", "#8FA9F8", "#B69CFF", "#7FD8AE"];
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); ({ dwight: [7, 11], kevin: [6, 11], ryan: [6, 11] }[n] || []).forEach((c) => K.R(x + c * 2, y + 26, 2, 2, tint(n, 9, 14))); if (d) look(K, x, y, d, 2); };
  /* a small cast member, h rows of it, eyes turned; the two with a flat mouth get a small smile */
  const sml = (K, n, x, y, h = 32, d = 0) => { K.agent(n, x, y, h); ({ dwight: [7, 11], kevin: [6, 11], ryan: [6, 11] }[n] || []).forEach((c) => K.P(x + c, y + 13, tint(n, 9, 14))); if (d) look(K, x, y, d); };
  /* the same, half faded into the wall colour w */
  const ghost = (K, n, x, y, h, w, k = 0.5) => sml({ ...K, agent: (a, X, Y, H) => { const c = CAST[a]; for (let j = 0; j < H; j++) for (let i = 0; i < 18; i++) if (c.r[j][i] !== ".") K.P(X + i, Y + j, mix(tint(a, i, j), w, k)); }, P: (X, Y, c) => K.P(X, Y, mix(c, w, k)) }, n, x, y, h);
  /* lines of a chart: every run of dark edge first, then the colour, so corners stay clean */
  const wires = (K, L, col) => { const on = []; L.forEach(([pts, k]) => { if (k <= 0) return; let T = 0; const s = pts.slice(1).map((p, i) => { const d = Math.abs(p[0] - pts[i][0]) + Math.abs(p[1] - pts[i][1]); T += d; return d; }); let left = T * cl(k); s.forEach((d, i) => { if (left <= 0) return; const u = Math.min(1, left / (d || 1)); left -= d; const a = pts[i], b = [lerp(a[0], pts[i + 1][0], u), lerp(a[1], pts[i + 1][1], u)]; on.push([Math.round(Math.min(a[0], b[0])), Math.round(Math.min(a[1], b[1])), Math.round(Math.abs(b[0] - a[0])) + 2, Math.round(Math.abs(b[1] - a[1])) + 2]); }); }); on.forEach(([x, y, w, h]) => K.R(x - 1, y - 1, w + 2, h + 2, OUTL)); on.forEach(([x, y, w, h]) => K.R(x, y, w, h, col)); };
  /* a point on a line of points, k from 0 to 1 at an even speed */
  const along = (pts, k) => { const s = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), T = s.reduce((a, b) => a + b, 0); let l = T * cl(k); for (let i = 0; i < s.length; i++) { if (l <= s[i] || i === s.length - 1) { const u = s[i] ? Math.min(1, l / s[i]) : 0; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; } l -= s[i]; } };
  const slp = (K, x, y, foot) => { const { R } = K; R(x - 1, y + 9, 3, foot - y - 9, OUTL); R(x, y + 9, 1, foot - y - 10, "#C29468"); K.rbox(x - 5, foot - 3, 11, 3, "#83603F"); poly(K, [[x - 4, y], [x + 4, y], [x + 7, y + 9], [x - 7, y + 9]], "#FFE08C"); };
  const phone = (K, x, y, w = 7, h = 12) => { K.rbox(x, y, w, h, "#3A3843"); K.R(x + 1, y + 2, w - 2, h - 4, "#A9DDF7"); };
  const mug = (K, x, y, t) => { const { R, rbox } = K; rbox(x, y, 6, 6, "#FFFFFF"); R(x + 1, y + 1, 4, 1, "#83603F"); R(x + 6, y + 1, 1, 3, OUTL); if (t !== undefined) R(x + 2 + (Math.floor(t * 3) % 2), y - 3, 1, 2, "#B8BEC6"); };

  const word2 = (p, s, size) => { const q = el("g", {}, p); word(q, 0, 0, s, size); return q; };

  /* the art of one picture moved by dx, for a picture that slides */
  const shift = (K, dx) => ({ ...K, R: (x, y, w, h, c) => K.R(x + dx, y, w, h, c), P: (x, y, c) => K.P(x + dx, y, c), box: (x, y, w, h, c, l) => K.box(x + dx, y, w, h, c, l), rbox: (x, y, w, h, c, l) => K.rbox(x + dx, y, w, h, c, l), agent: (n, x, y, h) => K.agent(n, x + dx, y, h), rows: (x, y, r, c) => K.rows(x + dx, y, r, c), vgrad: (x, y, ...a) => K.vgrad(x + dx, y, ...a) });
  const parcel = (K, x, y, w, h) => { K.box(x, y, w, h, "#DDB98D"); K.R(x + 1, y + 1, w - 2, 1, "#F2E0C2"); K.R(x + Math.floor(w / 2) - 1, y + 1, 3, h - 2, "#8FA9F8"); K.R(x + 1, y + Math.floor(h / 2) - 1, w - 2, 2, "#8FA9F8"); };
  /* a small wooden chair, seen from the front left; k is how much of it is built */
  const chair = (K, x, foot, u = 1, line = OUTL) => { const { R, box } = K, a = "#C29468", w = 12 * u, h = 18 * u; box(x - w / 2, foot - h, 3 * u, h, a, line); box(x + w / 2 - 3 * u, foot - h, 3 * u, h, a, line); box(x - w / 2, foot - h + u, w, 4 * u, "#DDB98D", line); box(x - w / 2 - u, foot - 9 * u, w + 2 * u, 3 * u, "#DDB98D", line); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Muse or the office?", (K, t) => {
        const { R, P, box, rbox, vgrad } = K; vgrad(0, 0, AW, 124, "#FFF3D0", "#FFFDF4", 9); [[22, "#FFF0B8"], [15, "#FFE08C"]].forEach(([r, c]) => pxDisc(K, 112, 36, r, c)); [[18, 26], [66, 14]].forEach(([x, y]) => { R(x, y, 26, 4, "#FFFFFF"); R(x + 5, y - 3, 14, 3, "#FFFFFF"); });
        [[0, 70, 24], [22, 56, 22], [42, 78, 28], [68, 64, 20], [86, 82, 26], [110, 72, 22], [130, 60, 24]].forEach(([x, y, w], j) => { R(x, y, w, 56, j % 2 ? "#D5EEDF" : "#E1F4E8"); for (let b = y + 6; b < 116; b += 9) for (let a = x + 4; a < x + w - 4; a += 7) R(a, b, 3, 5, "#F7FCF8"); });
        R(0, 122, AW, 58, "#D3E9DB"); R(0, 122, AW, 1, "#A9CDB6"); R(0, 123, AW, 1, "#EDF8F0"); R(0, 139, AW, 3, "#F3FAF5"); R(0, 142, AW, 1, "#A9CDB6"); R(0, 143, AW, 37, "#E4F2E8"); for (let x = 10; x < AW; x += 26) R(x, 144, 1, 36, "#CFE4D6");
        /* the lorry, its long side open: a whole office */
        const T0 = 118; R(150, 137, 168, 3, "rgba(38,34,46,0.2)"); box(146, 12, 138, 112, "#6C8EF5"); R(147, 13, 136, 2, "#A9BEFF"); box(150, 18, 130, 100, "#FFF6DC"); for (let x = 160; x < 278; x += 10) R(x, 19, 1, 55, "#FBEBC0"); R(151, 74, 128, 3, "#E2CBA3"); R(151, 77, 128, 40, "#D9B486"); R(151, 77, 128, 1, "#B9976F"); [86, 95, 104].forEach((y) => R(151, y, 128, 1, "#C9A57A"));
        pxBoard(K, 186, 21, 58, 28); [[191, 26, "#FFE08C"], [203, 26, "#C9D7FF"], [215, 26, "#BFF0D8"], [227, 26, "#E6DEFF"], [197, 35, "#BFF0D8"], [221, 35, "#FFE08C"]].forEach(([x, y, c]) => { box(x, y, 9, 7, c); }); [[166, 24], [262, 24]].forEach(([x, y]) => { R(x, 19, 1, 5, OUTL); poly(K, [[x - 3, y], [x + 3, y], [x + 7, y + 7], [x - 7, y + 7]], "#FFCA54"); });
        [163, 189, 215, 241, 267].forEach((c, i) => { rbox(c - 7, 53, 14, 10, "#5E6470"); R(c - 5, 55, 10, 6, "#DFF2FF"); R(c - 4, 57, 3 + (Math.floor(t * 5 + i) % 5), 1, SHC[i % 4]); R(c - 1, 63, 2, 3, OUTL); box(c - 11, 65, 23, 4, "#DDB98D"); R(c - 10, 66, 21, 1, "#EED3AC"); box(c - 9, 68, 19, 13, "#A37853"); });
        TEAM.forEach((n, i) => { const c = 165 + i * 25, b = Math.floor(t * 5 + i * 1.3) % 3 === 0 ? 1 : 0; sml(K, n, c - 9, 84 - b, 32, -1); });
        /* the low side board, and the hands that reach over it */
        box(148, 111, 134, 9, "#A9BEFF"); R(149, 112, 132, 1, "#E4EBFF"); TEAM.forEach((n, i) => { const c = 165 + i * 25, b = Math.floor(t * 5 + i * 1.3) % 3 === 0 ? 1 : 0; arm(K, n, [c - 6, 106 - b], [c - (i ? 13 : 23), (i ? 101 : 103) - b * 2]); arm(K, n, [c + 5, 107 - b], [c + 1, 114]); });
        /* cab and wheels */
        box(146, 119, 172, 6, "#4B68C4"); poly(K, [[286, 60], [306, 60], [316, 86], [318, 120], [286, 120]], "#6C8EF5"); poly(K, [[291, 66], [304, 66], [312, 86], [291, 86]], "#DFF2FF"); R(289, 92, 8, 2, "#A9BEFF"); box(312, 108, 7, 5, "#FFE08C"); [[172, 128], [198, 128], [299, 128]].forEach(([x, y]) => { pxDisc(K, x, y, 11, OUTL); pxDisc(K, x, y, 9, "#5E6470"); pxDisc(K, x, y, 4, OUTL); pxDisc(K, x, y, 3, "#E9EDF2"); });
        /* the cargo bicycle: small, light, one foot on the ground */
        R(10, 137, 74, 2, "rgba(38,34,46,0.18)"); [[23, 126, 11], [74, 128, 9]].forEach(([x, y, r]) => { band(K, x, y, r, r - 2, OUTL); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4; seg1(K, [x - Math.cos(a) * (r - 3), y - Math.sin(a) * (r - 3)], [x + Math.cos(a) * (r - 3), y + Math.sin(a) * (r - 3)], "#A9B3C4"); } pxDisc(K, x, y, 2, OUTL); });
        [[[23, 126], [31, 108]], [[23, 126], [42, 127]], [[31, 108], [42, 127]], [[33, 110], [48, 106]], [[42, 127], [50, 104]], [[50, 104], [54, 122]], [[54, 122], [74, 128]]].forEach(([a, b]) => { seg1(K, a, b, OUTL, 4); }); [[[23, 126], [31, 108]], [[23, 126], [42, 127]], [[31, 108], [42, 127]], [[33, 110], [48, 106]], [[42, 127], [50, 104]], [[50, 104], [54, 122]], [[54, 122], [74, 128]]].forEach(([a, b]) => { seg1(K, a, b, "#7FD8AE", 2); });
        seg1(K, [50, 106], [48, 94], OUTL, 3); seg1(K, [44, 94], [53, 94], OUTL, 3); box(53, 107, 27, 15, "#EED3AC"); R(54, 108, 25, 2, "#A37853"); R(54, 114, 25, 1, "#C9A57A"); rbox(25, 105, 13, 4, "#5E4430");
        sml(K, MU, 22, 76, 27, 1); rbox(25, 101, 12, 6, "#2E2F39"); seg1(K, [35, 105], [38, 122], OUTL, 6); seg1(K, [35, 105], [38, 122], "#3B3D4C", 4); seg1(K, [38, 121], [35, 135], OUTL, 6); seg1(K, [38, 121], [35, 135], "#3B3D4C", 4); rbox(32, 134, 10, 5, "#FFFFFF"); arm(K, MU, [36, 98], [46, 94]); R(50, 90, 2, 5, OUTL); phone(K, 47, 79, 8, 13);
        /* the person with one parcel */
        const x = 97, y = 80, d = t > 2 ? 1 : -1; R(x + 2, 144, 34, 2, "rgba(38,34,46,0.22)"); fig(K, YOU, x, y, d); garm(K, YOU, [x + 4, y + 45], [x + 3, y + 52]); garm(K, YOU, [x + 32, y + 45], [x + 33, y + 52]); parcel(K, x + 4, y + 37, 29, 21); [x + 3, x + 34].forEach((a) => rbox(a - 4, y + 48, 9, 8, tint(YOU, 8, 10)));
      });
    },
  };

  SC.fork = {
    dur: 12.2, still: 11.6,
    build(svg, api) {
      const X = [20, 60, 100, 140, 180], TA = (i) => 1 + i, SIDE = [1, 1, 0, 1, 1], AW1 = 5.8, SW1 = 7.2, GO = 7.6, FL = 9.2, OK1 = 10, NC = 4;
      const wx = (t) => { let x = lerp(-22, X[0], cl(t / TA(0))); for (let i = 1; i < 5; i++) x = lerp(x, X[i], io(cl((t - TA(i - 1) - 0.35) / 0.65))); return x; };
      const walker = (t) => { const a = io(cl((t - GO) / 1)), b = io(cl((t - GO - 0.95) / 0.5)); return [Math.round(lerp(lerp(wx(t), 187, cl((t - GO + 0.3) / 0.3)), 163, b)), Math.round(lerp(54, 143, a)), (t > 0 && t < TA(0)) || (a > 0 && b < 1) || [0, 1, 2, 3].some((i) => t > TA(i) + 0.35 && t < TA(i + 1))]; };
      const tro = (t) => { const k = io(cl((t - AW1) / 0.8)); return [Math.round(lerp(Math.max(32, Math.min(166, wx(t))), 29, k)), Math.round(lerp(116, 133, k))]; };
      const cnt = (t, s) => SIDE.filter((v, i) => v === s && t > TA(i) + 0.75).length, tilt = (t) => { let d = 0; SIDE.forEach((v, i) => { d += (v ? 1 : -1) * io(cl((t - TA(i) - 0.7) / 0.3)); }); return d; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K; vgrad(0, 0, SW, 46, "#CBE8F8", "#FFF9E4", 6); for (let i = 0; i < 9; i++) { pxDisc(K, i * 26, 42, 11 + (i % 3) * 2, "#CDEBD0"); } R(0, 44, SW, 106, "#D8F0D4"); [[14, 70], [52, 64], [90, 74], [130, 66], [34, 90], [72, 96], [116, 92], [158, 84], [8, 84], [148, 72]].forEach(([x, y], i) => { R(x, y, 1, 3, "#8CC98B"); R(x + 2, y + 1, 1, 2, "#8CC98B"); if (i % 2) { R(x + 5, y, 2, 2, SHC[i % 3]); } });
        /* the path: along the top, down on the right, two ways to the left */
        const way = (x, y, w, h) => { R(x, y, w, h, "#F6E8C6"); }, rise = io(cl((t - AW1 - 0.65) / 0.55)); R(0, 46, SW, 1, "#CDB896"); way(0, 47, SW, 11); R(0, 58, 180, 1, "#CDB896"); way(180, 47, 15, 98); R(179, 58, 1, 87, "#CDB896"); R(195, 47, 1, 98, "#CDB896"); if (rise > 0) { const a = Math.round(52 * rise); way(180 - a, 84, a, 10); R(180 - a, 83, a, 1, "#CDB896"); R(180 - a, 94, a, 1, "#CDB896"); way(180 - a, 134, a, 11); R(180 - a, 133, a, 1, "#CDB896"); } R(178 - 50 * rise, 145, 18 + 50 * rise, 1, "#CDB896");
        X.forEach((x) => { box(x - 1, 14, 4, 33, "#A37853"); R(x, 15, 1, 31, "#C29468"); });
        /* the kiosk and the office */
        if (rise > 0) { const dy = Math.round((1 - rise) * 40), clipB = (y, h) => Math.max(0, Math.min(h, 95 - y));
          { const y = 60 + dy, m = clipB(y, 35); if (m > 0) { box(92, y + 4, 38, Math.max(1, clipB(y + 4, 31)), "#FFF6DC"); if (dy < 8) { sml(K, MU, 97, y + 8, 21, 0); phone(K, 118, y + 13, 7, 12); arm(K, MU, [111, y + 27], [119, y + 24]); } if (clipB(y + 25, 10) > 9) { box(90, y + 25, 42, 10, "#7FD8AE"); } for (let i = 0; i < 6; i++) if (y < 90) R(89 + i * 7 + (i ? 1 : 0), y, 7, 6, i % 2 ? "#FFFFFF" : "#7FD8AE"); box(88, y - 1, 46, 7, null); R(88, y - 1, 46, 1, OUTL); R(88, y + 5, 46, 1, OUTL); R(88, y - 1, 1, 7, OUTL); R(133, y - 1, 1, 7, OUTL); for (let i = 0; i < 6; i++) R(89 + Math.round(i * 7.4), y, Math.round(7.4), 5, i % 2 ? "#FFFFFF" : "#7FD8AE"); } }
          { const y = 98 + dy; box(60, y, 88, 153 - y, "#C29468"); R(61, y + 1, 86, 1, "#E0BD92"); box(62, y + 3, 86, 150 - y, "#FFF6DC"); R(147, y + 4, 2, 150, "#FFF6DC"); for (let x = 70; x < 146; x += 9) R(x, y + 4, 1, 30, "#FBEBC0"); if (dy < 10) { box(78, y + 5, 54, 14, "#A37853"); R(80, y + 7, 50, 10, "#FCFAF4"); [[82, "#C9D7FF"], [90, "#E6DEFF"], [122, "#BFF0D8"]].forEach(([x, c]) => box(x, y + 8, 7, 7, c)); TEAM.slice(0, 4).forEach((n, i) => { const c = 74 + i * 20, b = Math.floor(t * 4 + i * 0.7) % 3 === 0 ? 1 : 0; sml(K, n, c - 9, y + 20 + b, 20 - b); box(c - 9, y + 39, 19, 4, "#DDB98D"); R(c - 8, y + 40, 17, 1, "#EED3AC"); box(c - 8, y + 42, 17, 12, "#A37853"); }); } }
          /* two barriers: when the office jar is the fuller one they change over */
          const sw = io(cl((t - SW1) / 0.4)), bar = (px, py, k) => { const a = (k * Math.PI) / 2, e = [px - Math.cos(a) * 22, py - Math.sin(a) * 22]; box(px - 2, py - 2, 6, 15, "#8E949E"); seg1(K, [px, py], e, OUTL, 5); for (let i = 0; i < 6; i++) { const f = (v) => [lerp(px, e[0], v), lerp(py, e[1], v)]; seg1(K, f(i / 6), f((i + 1) / 6), i % 2 ? "#FFFFFF" : "#7FD8AE", 3); } pxDisc(K, px, py, 2, OUTL); }; if (rise > 0.9) { bar(172, 82, 1 - sw); bar(174, 130, sw); } }
        /* the trolley with two jars */
        const [tx, ty] = tro(t), tl = tilt(t), L = [tx - 14, Math.round(ty - 5 - tl)], O = [tx + 14, Math.round(ty - 5 + tl)]; R(tx - 24, ty + 12, 49, 2, "rgba(38,34,46,0.15)"); [tx - 12, tx + 12].forEach((x) => { pxDisc(K, x, ty + 10, 3, OUTL); pxDisc(K, x, ty + 10, 1, "#C9CFD6"); }); box(tx - 20, ty + 5, 41, 4, "#8E949E"); poly(K, [[tx, ty - 2], [tx + 5, ty + 5], [tx - 5, ty + 5]], "#C9CFD6"); seg1(K, [tx - 26, ty - 3 - tl * 1.6], [tx + 26, ty - 3 + tl * 1.6], OUTL, 4); seg1(K, [tx - 25, ty - 3 - tl * 1.6], [tx + 25, ty - 3 + tl * 1.6], "#DDB98D", 2);
        const PB = [[-5, -4], [3, -4], [-1, -11], [6, -11]]; [L, O].forEach(([x, y], s) => { rbox(x - 11, y - 29, 23, 30, "#EEF8FF"); R(x - 9, y - 27, 2, 20, "#FFFFFF"); const n = cnt(t, s); for (let i = 0; i < n; i++) { const [a, b] = PB[i]; pxDisc(K, x + a, y + b, 4, OUTL); pxDisc(K, x + a, y + b, 3, s ? "#8FA9F8" : "#FFCA54"); P(x + a - 1, y + b - 2, "#FFFFFF"); } box(x - 9, y - 32, 19, 4, "#C9E6F7"); });
        /* the pebbles */
        X.forEach((x, i) => { const u = cl((t - TA(i) - 0.15) / 0.6); if (u <= 0 || u >= 1) return; const J = SIDE[i] ? O : L, sx = x - 15, p = qb([sx, 20], [sx - 2, 66], [J[0], J[1] - 28], u); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 4, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, SIDE[i] ? "#8FA9F8" : "#FFCA54"); P(Math.round(p[0]) - 1, Math.round(p[1]) - 2, "#FFFFFF"); });
        /* who carries the parcel */
        const [cx, foot, mov] = walker(t), b = mov ? Math.floor(t * 8) % 2 : 0; R(cx - 8, foot - 1, 17, 2, "rgba(38,34,46,0.2)"); sml(K, CAR, cx - 9, foot - 32 - b, 32, t > GO + 0.9 ? -1 : 1);
        const f = io(cl((t - FL) / 0.6)); if (f <= 0) { parcel(K, cx - 7, foot - 14 - b, 15, 11); [-8, 8].forEach((d) => arm(K, CAR, [cx + d * 0.7, foot - 11 - b], [cx + d, foot - 8 - b])); } else if (f < 1) { const p = along([[cx, foot - 11], [149, foot - 12], [149, 109], [109, 109]], f), w = Math.round(lerp(13, 9, cl(f * 2))), h = Math.round(lerp(10, 8, cl(f * 2))); parcel(K, Math.round(p[0] - w / 2), Math.round(p[1] - h / 2), w, h); } else { const k = pop(t, FL + 0.6) > 0.5; box(k ? 100 : 104, 105, k ? 19 : 9, 9, "#FFE08C"); if (k) { R(103, 108, 9, 1, "#8E949E"); R(103, 110, 6, 1, "#8E949E"); P(109, 105, OUTL); } }
      }, (g) => {
        const Q = [["how", "long?"], ["side by", "side?"], ["a", "specialist?"], ["who needs", "to see it?"], ["what if", "it's wrong?"]], W = Q.map((l) => cardN(g, l, 19, 146, 54, "#FFFFFF")), Y = Q.map((l) => cardN(g, l, 19, 146, 54, "#FFE08C")), J = [cardN(g, ["Muse"], 18, 84, 32), cardN(g, ["office"], 18, 84, 32)], KI = cardN(g, ["Muse"], 18, 84, 30), B = mpl(g, "3 or more: office", { size: 18, fill: "#BFF0D8" }).g;
        return (t) => { X.forEach((x, i) => { const on = t > TA(i) - 0.1; see(W[i], on ? 0 : 1); see(Y[i], on ? 1 : 0); put(W[i], x * 4, 32); put(Y[i], x * 4, 32); }); const [tx, ty] = tro(t), tl = tilt(t); J.forEach((q, s) => put(q, (tx + (s ? 14 : -14)) * 4 + 2, (ty - 5 + (s ? tl : -tl)) * 4 + 26)); see(KI, t > AW1 + 1.15 ? 1 : 0); put(KI, 444, 362); popPut(B, t, OK1, 695, 398); };
      });
    },
  };

  SC.brief = {
    dur: 11.2, still: 10.6,
    build(svg, api) {
      const SX = (i) => 18 + i * 32.8, SY = 109, G0 = 0.7, BB = [1.5, 1.7, 1.9], PO = 3.7, F = (i) => 4 + (i - 1) * 0.42, B2 = [6.4, 6.5, 6.6], MK = 7.2, SL = 8.1, AX = [56, 106, 156], WHOA = ["stanley", "phyllis", "kevin"], BC = ["#FFCA54", "#8FA9F8", "#B69CFF", "#7FD8AE", "#A9DDF7", "#FFE08C"];
      const boat = (K, cx, y) => { const { R } = K; R(cx, y - 17, 1, 12, OUTL); poly(K, [[cx + 1, y - 17], [cx + 9, y - 7], [cx + 1, y - 7]], "#FFFFFF"); poly(K, [[cx - 1, y - 15], [cx - 7, y - 7], [cx - 1, y - 7]], "#C9D7FF"); poly(K, [[cx - 10, y - 5], [cx + 10, y - 5], [cx + 6, y], [cx - 6, y]], "#6C8EF5"); }, cake = (K, cx, y) => { const { R, box } = K; box(cx - 9, y - 9, 19, 9, "#FFF1C4"); R(cx - 8, y - 5, 17, 2, "#B69CFF"); box(cx - 6, y - 14, 13, 6, "#FFFFFF"); [-3, 0, 3].forEach((d) => { R(cx + d, y - 17, 1, 3, "#6C8EF5"); R(cx + d, y - 19, 1, 2, "#FFCA54"); }); R(cx - 11, y, 23, 1, OUTL); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; R(0, 0, SW, 100, "#EFF9F3"); for (let x = 7; x < SW; x += 14) R(x, 0, 1, 100, "#E1F1E8");
        const turnE = t > BB[0] && t < PO ? (Math.floor(t * 2) % 2 ? 1 : -1) : t < BB[0] ? -1 : t > SL ? 1 : 0;
        AX.forEach((x, i) => { const w = t > B2[0] + 0.3 && t < SL ? Math.floor(t * 6 + i) % 2 : 0; fig(K, WHOA[i], x, 47 + w, turnE && t < PO ? (i === 1 ? turnE : i === 0 ? 1 : -1) : turnE); });
        /* the thought bubbles */
        const bub = (c, k, what) => { if (k <= 0) return; [[c + 9, 43, 1], [c + 6, 38, 2]].forEach(([x, y, r]) => { pxDisc(K, x, y, r + 1, OUTL); pxDisc(K, x, y, r, "#FFFFFF"); }); const w = Math.round(17 * k), h = Math.round(14 * k); rbox(c - w, 19 - h, w * 2 + 1, h * 2 + 1, "#FFFFFF"); if (k > 0.85) { if (what === 0) chair(K, c, 29); if (what === 1) boat(K, c, 28); if (what === 2) cake(K, c, 28); } };
        AX.forEach((x, i) => { const c = x + 18, a = pop(t, BB[i]), out = cl((t - PO - i * 0.08) / 0.15), b = pop(t, B2[i]); if (t < PO + 0.4) { if (out < 1) bub(c, Math.min(1, a) * (1 - out * 0.3), i); if (out > 0 && out < 1) [[-20, -8], [20, -8], [-18, 12], [18, 12]].forEach(([p, q]) => R(c + p, 19 + q, 2, 2, "#FFCA54")); } else bub(c, Math.min(1, b), 0); });
        /* the person at the head of the table */
        fig(K, YOU, 4, 47, t > F(1) - 0.3 ? 1 : 0);
        /* table, tray, six slots */
        box(-2, 97, 204, 60, "#EED3AC"); R(0, 98, SW, 1, "#FBE9CC"); R(0, 121, SW, 30, "#C29468"); R(0, 120, SW, 1, OUTL); R(0, 121, SW, 1, "#DDB98D"); box(0, 100, 200, 18, "#A37853"); R(1, 101, 198, 1, "#C29468"); for (let i = 0; i < 6; i++) box(Math.round(SX(i)) - 14, 103, 29, 12, "#83603F");
        const land = (i) => (i === 0 ? G0 + 0.35 : F(i) + 0.45); for (let i = 0; i < 6; i++) { const st = i === 0 ? G0 : F(i), k = cl((t - st) / (i ? 0.45 : 0.35)); if (k <= 0) continue; const e = io(k), hx = 30, X = i === 0 ? SX(0) : lerp(hx, SX(i), e), y = i === 0 ? lerp(92, SY, e) : k < 1 ? lerp(93, SY, cl((e - 0.8) / 0.2)) : SY; const x = Math.round(X), gl = cl(1 - (t - land(i)) / 0.5); if (k >= 1 && gl > 0) box(x - 15, 102, 31, 14, null, "#7FD8AE"); box(x - 13, Math.round(y) - 5, 27, 10, BC[i]); R(x - 12, Math.round(y) - 4, 25, 1, "#FFFFFF"); if (k >= 1) R(x - 12, Math.round(y) + 3, 25, 1, "rgba(38,34,46,0.15)"); }
        { let h = null; if (t > G0 - 0.4 && t < G0 + 0.6) h = [SX(0) + 2, lerp(88, 102, io(cl((t - G0) / 0.35)))]; for (let i = 1; i < 6; i++) { const u = t - F(i); if (u > -0.2 && u < 0.22) h = [lerp(34, 44, cl(u / 0.2)), 95]; } if (h) garm(K, YOU, [36, 91], h); }
        /* they start at once: the chair is built, then it slides to the last slot */
        if (t > MK) { const k = cl((t - MK) / 0.6), s = io(cl((t - SL) / 0.8)), x = Math.round(lerp(124, SX(5), s)), y = Math.round(lerp(99, 105, cl((s - 0.85) / 0.15))); if (k < 1) { box(x - 6, y - 4 - Math.round(k * 5), 13, 4, "#DDB98D"); [x - 6, x + 4].forEach((a) => box(a, y - Math.round(k * 14) - 3, 3, Math.round(k * 14) + 3, "#C29468")); } else chair(K, x, y); if (s < 0.4) garm(K, "phyllis", [110, 88], [x - 11, 95 - (k < 1 ? (Math.floor(t * 8) % 2) * 2 : 0)]); }
      }, (g) => {
        [["goal"], ["done", "means"], ["sources"], ["limits"], ["needs", "a yes"], ["answer", "goes to"]].forEach((l, i) => put(cardN(g, l, 20, 122, 56), Math.round(SX(i)) * 4 + 2, 532)); const A = mpl(g, "guessing", { size: 23, fill: "#FFE08C" }).g, B = mpl(g, "same picture", { size: 23, fill: "#BFF0D8" }).g;
        return (t) => { const k = pop(t, BB[2]) * (1 - cl((t - PO) / 0.2)); see(A, k > 0.02 ? 1 : 0); put(A, 96, 76, k || 0.01, k || 0.01); popPut(B, t, B2[2] + 0.1, 104, 76); };
      });
    },
  };

  SC.overkill = {
    dur: 13, still: 12.4,
    build(svg, api) {
      const FL = 116, RUN = 0.9, HOP = 1.9, GO = 2.9, BUMP = 3.6, MT = 4.2, PAN = 7, TK = 8.2, SH = 8.7, ND = 9.4, DR = 10.2, P0 = [62, 83, 104, 125, 146];
      const pan = (t) => Math.round(-200 * io(cl((t - PAN) / 0.9))), dx = (t) => { const g = io(cl((t - GO) / 0.7)) * 9, u = t - BUMP; return Math.round(g - (u > 0 && u < 0.5 ? Math.abs(Math.sin(u * 14)) * 4 * (1 - u / 0.5) : 0)); }, str = (t) => Math.round(lerp(112, 115, io(cl((t - MT + 0.1) / 0.3))));
      const envA = (t) => { const a = io(cl((t - HOP) / 0.4)), b = io(cl((t - HOP - 0.45) / 0.45)); if (a < 1) return qb([31, 86], [44, 78], [50, str(t) - 9], a); return [lerp(50, 104, b) + dx(t), str(t) - 9]; };
      const envB = (t) => { const a = io(cl((t - TK) / 0.5)), b = cl((t - DR) / 0.35); if (b > 0) return [139, lerp(82, 105, b * b)]; return qb([77, 76], [90, 112], [139, 82], a); };
      const wee = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.box(x - 6, y, 13, 9, "#FFFFFF"); for (let i = 0; i < 6; i++) { const d = Math.floor(i * 0.7); K.P(x - 5 + i, y + 1 + d, "#6C8EF5"); K.P(x + 5 - i, y + 1 + d, "#6C8EF5"); } };
      return pxStage(svg, api, (K0, t) => {
        const S = pan(t);
        if (S > -200) { const K = shift(K0, S), { R, P, box, rbox } = K; R(0, 0, SW, 112, "#EFF9F3"); for (let x = 7; x < SW; x += 14) R(x, 0, 1, 112, "#E1F1E8"); R(0, 109, SW, 4, "#E2CBA3"); R(0, 113, SW, 37, "#D9B486"); R(0, 113, SW, 1, "#B9976F"); [121, 130, 139].forEach((y) => R(0, y, SW, 1, "#C9A57A"));
          /* the door frame */
          R(172, 36, 28, 80, "#FFF1C4"); box(167, 32, 6, 86, "#C29468"); box(167, 30, 34, 6, "#C29468"); R(168, 31, 32, 1, "#E0BD92"); if (t > BUMP && t < BUMP + 0.5) [[162, 92], [160, 98], [163, 104]].forEach(([x, y], i) => R(x - Math.floor((t - BUMP) * 8), y + (i - 1) * 2, 3, 2, "#FFCA54"));
          /* the clock turns twice */
          const m = cl((t - MT) / 2.5) * 2; pxDisc(K, 84, 26, 15, OUTL); pxDisc(K, 84, 26, 14, "#FFFFFF"); for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; P(Math.round(84 + Math.sin(a) * 12), Math.round(26 - Math.cos(a) * 12), "#8E949E"); } { const a = m * Math.PI * 2, b = (m / 12) * Math.PI * 2 + 1.6; seg1(K, [84, 26], [84 + Math.sin(a) * 11, 26 - Math.cos(a) * 11], OUTL, 2); seg1(K, [84, 26], [84 + Math.sin(b) * 7, 26 - Math.cos(b) * 7], "#6C8EF5", 2); }
          /* flip chart, no text on it */
          const fc = pop(t, MT); if (fc > 0.3) { R(131, 70, 2, 46, OUTL); [[122, 116], [142, 116]].forEach((e) => seg1(K, [132, 72], e, OUTL)); const h = Math.round(38 * Math.min(1, fc)); box(112, 78 - h, 40, h, "#FFFFFF"); if (fc > 0.9) { R(113, 41, 38, 3, "#C9CFD6"); const n = Math.floor(cl((t - MT - 0.3) / 2) * 4); [[118, 50], [130, 58], [142, 50], [130, 69]].slice(0, n + 1).forEach(([x, y], i) => { pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, SHC[i]); }); } }
          /* the table with the coins */
          R(3, 117, 44, 2, "rgba(38,34,46,0.2)"); const coins = Math.round(lerp(14, 3, cl((t - MT) / 2.5))); for (let i = 0; i < coins; i++) { box(8 + (i % 2), 92 - i * 3, 13, 4, "#FFCA54"); R(9 + (i % 2), 93 - i * 3, 11, 1, "#FFE9A0"); } box(2, 95, 42, 4, "#DDB98D"); R(3, 96, 40, 1, "#EED3AC"); [5, 37].forEach((x) => box(x, 98, 4, 19, "#83603F"));
          /* five agents, one stretcher */
          const e = envA(t), sy = str(t), d = dx(t), run = oc(cl((t - RUN) / 0.8)); if (t < HOP) wee(K, e[0], e[1]); if (t > RUN) { P0.forEach((x0, i) => { const x = Math.round(lerp(x0 - 170, x0, run)) + d, mv = run < 1 || (t > GO && t < BUMP) ? Math.floor(t * 9 + i) % 2 : 0; R(x - 8, FL + 1, 17, 2, "rgba(38,34,46,0.2)"); sml(K, TEAM[i], x - 9, FL - 30 - mv, 32, t < HOP + 0.4 ? -1 : t < BUMP ? 1 : i < 2 ? 1 : i > 2 ? -1 : 0); }); const X0 = Math.round(lerp(46 - 170, 46, run)) + d; box(X0, sy, 113, 4, "#C29468"); R(X0 + 1, sy + 1, 111, 1, "#E0BD92"); box(X0 + 5, sy - 1, 102, 5, "#C9D7FF"); if (t < MT + 0.1) P0.forEach((x0, i) => { const x = Math.round(lerp(x0 - 170, x0, run)) + d; rbox(x - 9, sy - 1, 5, 5, tint(TEAM[i], 8, 10)); rbox(x + 5, sy - 1, 5, 5, tint(TEAM[i], 8, 10)); }); }
          if (t >= HOP) wee(K, e[0], e[1]);
          if (t > MT + 0.3) { const u = (t - MT - 0.3) / 0.5, i = Math.min(3, Math.floor(u)), k = u >= 4 ? 1 : io(cl((u - i) / 0.6)), x = lerp(P0[i], P0[i + 1], k) + d, y = 104 - Math.sin(k * Math.PI) * 1; [i, i + 1].forEach((j) => { const s = j === i ? 1 : -1; arm(K, TEAM[j], [P0[j] + d + s * 5, 108], [x - s * 5, y + 5]); }); box(Math.round(x) - 5, Math.round(y), 11, 9, "#FFFFFF"); R(Math.round(x) - 3, Math.round(y) + 3, 7, 1, "#6C8EF5"); R(Math.round(x) - 3, Math.round(y) + 5, 5, 1, "#B8BEC6"); } }
        if (S < 0) { const K = shift(K0, S + 200), { R, P, box, rbox, vgrad } = K; R(0, 0, SW, 116, "#FFF9E8"); for (let x = 7; x < SW; x += 14) R(x, 0, 1, 116, "#F8EFD0"); R(0, 109, SW, 4, "#E2CBA3"); R(0, 113, SW, 37, "#D9B486"); R(0, 113, SW, 1, "#B9976F"); [121, 130, 139].forEach((y) => R(0, y, SW, 1, "#C9A57A")); box(-3, 0, 6, 115, "#C29468");
          /* five faces at the window */
          box(5, 27, 74, 60, "#C29468"); box(8, 30, 68, 54, "#E4F4EC"); [[28, 33, 3], [56, 33, 4]].forEach(([c, y, n]) => sml(K, TEAM[n], c - 9, y + (Math.floor(t * 2 + n) % 3 === 0 ? 1 : 0), 27, 1)); [[19, 0], [42, 1], [65, 2]].forEach(([c, n]) => { const y = 56 + (Math.floor(t * 2.3 + n) % 4 === 0 ? 1 : 0); sml(K, TEAM[n], c - 9, y, 84 - y, 1); }); box(2, 84, 82, 5, "#DDB98D"); R(3, 85, 80, 1, "#EED3AC");
          /* one agent, one person, one post box */
          const nod = t > ND && t < ND + 0.8 ? Math.round(Math.abs(Math.sin((t - ND) * 8)) * 2) : 0; R(162, 121, 34, 2, "rgba(38,34,46,0.22)"); fig(K, YOU, 160, 58 + nod, -1); R(90, 121, 34, 2, "rgba(38,34,46,0.22)"); fig(K, MU, 88, 58, t < TK + 0.2 ? -1 : 1);
          const b = envB(t), a = cl((t - TK) / 0.5), drop = t > DR; if (drop && t < DR + 0.36) wee(K, b[0], b[1]);
          R(129, 121, 21, 2, "rgba(38,34,46,0.22)"); pxDisc(K, 139, 103, 9, OUTL); pxDisc(K, 139, 103, 8, "#8FA9F8"); R(130, 103, 19, 19, OUTL); R(131, 103, 17, 18, "#6C8EF5"); R(131, 103, 2, 18, "#A9BEFF"); box(129, 118, 21, 4, "#4B68C4"); rbox(132, 101, 15, 4, OUTL); R(133, 102, 13, 1, "#4B4F5E"); env(K, 134, 108, 11, 7);
          phone(K, 76, 93, 8, 14); garm(K, MU, [92, 104], [82, 110]);
          { const r = io(cl((t - TK + 0.35) / 0.3)), k = io(cl((t - DR - 0.2) / 0.3)); if (!drop) wee(K, b[0], b[1]); const h = drop ? [lerp(132, 125, k), lerp(89, 111, k)] : t < TK ? [lerp(125, 99, r), lerp(111, 101, r)] : [Math.max(99, b[0] - 7), a < 1 && b[0] < 106 ? 101 : b[1] + 7]; garm(K, MU, [120, 104], h); } }
      }, (g) => {
        const E1 = mpl(g, "one short email", { size: 21, fill: "#FFFFFF" }).g, F1 = mpl(g, "five agents", { size: 22, fill: "#E6DEFF" }).g, F2 = mpl(g, "five agents", { size: 22, fill: "#E6DEFF" }).g, M = mpl(g, "Muse", { size: 22, fill: "#FFFFFF" }).g, E2 = mpl(g, "one short email", { size: 21, fill: "#FFFFFF" }).g, O = mpl(g, "one agent", { size: 22, fill: "#BFF0D8" }).g;
        const pp = (q, t, a, x, y, on = 1) => { const k = pop(t, a); see(q, on && k > 0 ? 1 : 0); put(q, x, y, k || 0.01, k || 0.01); };
        return (t) => { const S = pan(t) * 4, e = envA(t); pp(E1, t, 0.2, Math.max(112, e[0] * 4) + S, 530, S > -780); pp(F1, t, HOP + 0.2, 252 + S, 250, S > -780); pp(M, t, 0, 420 + S + 800, 530, S < 0); pp(F2, t, 0, 168 + S + 800, 392, S < 0); pp(E2, t, SH, 588 + S + 800, 530, S < 0); pp(O, t, DR + 0.5, 424 + S + 800, 206, S < 0); };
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
