/* Bright coded scenes for "Ideal customer profile, from your own records". Vanilla JS, no library.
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
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (o.apr) { R(cx - 7, foot - 18, 15, 12, "#FFFFFF"); R(cx - 7, foot - 7, 15, 1, "#D9DCE4"); R(cx - 4, foot - 12, 9, 1, "#D9DCE4"); } R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* a small picture made of rows, cx its middle, foot its last row, sx and sy its size (sx below 0 turns it round) */
  const spr = (K, rs, pal, cx, foot, sx = 1, sy = 1) => { const n = rs[0].length, w = Math.max(1, Math.round(n * Math.abs(sx))), h = Math.max(1, Math.round(rs.length * sy)), x0 = Math.round(cx - w / 2), y0 = Math.round(foot) - h + 1; for (let j = 0; j < h; j++) { const r = rs[Math.min(rs.length - 1, Math.floor((j + 0.5) / sy))]; for (let i = 0; i < w; i++) { let q = Math.min(n - 1, Math.floor((i + 0.5) / Math.abs(sx))); if (sx < 0) q = n - 1 - q; const c = pal[r[q]]; if (c) K.P(x0 + i, y0 + j, c); } } };
  /* a plain sneaker, no mark on it */
  const SHOE = ["....oooo..........", "...obbbbo.........", "...obbbbwo........", "...obbbbbwo.......", "...obbbbbbwoo.....", "...olbbbbbbbboo...", "...ollbbbbbbbbbo..", "..oollbbbbbbbttto.", "..owwwwwwwwwwwwwo.", "...ooooooooooooo.."], SHP = { o: OUTL, b: "#6C8EF5", l: "#B69CFF", w: "#FFFFFF", t: "#C9D7FF" };
  /* a plain mint coin, lying down */
  const coin = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 2, y - 2, 6, 4, MNT); K.R(x - 1, y - 1, 3, 1, "#D3F6E5"); };
  /* a teapot: x its middle, f its foot, s its size, dir the side of the spout */
  const teapot = (K, x, f, s = 1, dir = -1, C = { Y: "#7FD8AE", H: "#D3F6E5", D: "#5FC296", M: "#A5E8C8" }) => {
    x = Math.round(x); f = Math.round(f); const q = (n) => Math.round(n * s), cy = f - q(9); const { Y, H, D, M } = C;
    const sp = [[x + dir * q(7), cy + q(3)], [x + dir * q(14), cy - q(1)], [x + dir * q(17), cy - q(8)]], hd = [[x - dir * q(8), cy - q(5)], [x - dir * q(16), cy - q(5)], [x - dir * q(16), cy + q(3)], [x - dir * q(8), cy + q(4)]];
    [[OUTL, q(3) + 2], [Y, Math.max(1, q(3))]].forEach(([c, w]) => { for (let i = 0; i < 2; i++) seg1(K, sp[i], sp[i + 1], c, w + (i ? 0 : 1)); }); [[OUTL, q(2) + 2], [D, Math.max(1, q(2))]].forEach(([c, w]) => { for (let i = 0; i < 3; i++) seg1(K, hd[i], hd[i + 1], c, w); });
    ell(K, x, cy, q(12) + 1, q(9) + 1, OUTL); ell(K, x, cy, q(12), q(9), Y); ell(K, x - q(1), cy - q(2), q(9), q(5), M); ell(K, x - q(5), cy - q(4), q(2), q(1), H); K.R(x - q(8), f - q(2), q(16), 1, D); K.R(x - q(8), f, q(16) + 1, 1, OUTL);
    ell(K, x, cy - q(9), q(7) + 1, q(2) + 1, OUTL); ell(K, x, cy - q(9), q(7), q(2), H); pxDisc(K, x, cy - q(12), q(2) + 1, OUTL); pxDisc(K, x, cy - q(12), q(2), Y);
  };
  /* a small office agent, 19 wide and 31 high */
  const mini = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 5, foot - 10], b = to || [cx + k * 9, foot - 6]; seg1(K, a, b, OUTL, 4); seg1(K, a, b, C.c, 2); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, OUTL); R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, C.l); };
    [cx - 5, cx + 1].forEach((x, i) => rbox(x, foot - 5 - (step === i + 1 ? 1 : 0), 5, 5, C.c)); const hi = (q) => q && q[1] < foot - 18; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 6, foot - 13, 13, 10, C.c); R(cx, foot - 30, 1, 4, OUTL); rbox(cx - 2, foot - 32, 5, 4, "#FFCA54"); rbox(cx - 9, foot - 26, 19, 15, C.c); R(cx - 8, foot - 25, 17, 1, C.l); R(cx - 7, foot - 24, 15, 11, "#FFFFFF");
    [cx - 4 + d, cx + 3 + d].forEach((x) => { if (happy) { P(x - 1, foot - 19, OUTL); P(x, foot - 20, OUTL); P(x + 1, foot - 20, OUTL); P(x + 2, foot - 19, OUTL); } else R(x, foot - 21 - up, 2, 3, OUTL); });
    R(cx - 1 + d, foot - 15, 3, 1, OUTL); P(cx - 2 + d, foot - 16, OUTL); P(cx + 2 + d, foot - 16, OUTL); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a heap of n coins, counted: x its middle, f its foot; m, when given, is the widest row, for a cup or a bucket */
  const heap = (K, x, f, n, m) => { if (m) { for (let row = 0, left = n; left > 0; row++) { const c = Math.min(m - (row % 2), left); for (let i = 0; i < c; i++) coin(K, x + (i - (c - 1) / 2) * 5 - 0.5, f - 2 - row * 3); left -= c; } return; } let b = 1; while ((b * (b + 1)) / 2 < n) b++; for (let row = 0, left = n; left > 0 && b - row > 0; row++) { const c = Math.min(b - row, left); for (let i = 0; i < c; i++) coin(K, x + (i - (c - 1) / 2) * 5 - 0.5, f - 2 - row * 3); left -= c; } };
  /* a box with round corners, turned by a: c its middle */
  const turn2 = (c, a) => (x, y) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)];
  const rr = (K, c, w, h, a, r, fill, line = OUTL) => { const q = turn2(c, a), P0 = []; [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([i, j, d]) => { for (let k = 0; k <= 4; k++) { const z = ((d + k * 22.5) * Math.PI) / 180; P0.push(q(i * (w / 2 - r) + Math.cos(z) * r, j * (h / 2 - r) + Math.sin(z) * r)); } }); poly(K, P0, fill, line); };
  /* a soft tube through some points */
  const tube = (K, pts, w, c, l) => { [[OUTL, w + 2], [c, w]].forEach(([k, q]) => { for (let i = 0; i + 1 < pts.length; i++) { seg1(K, pts[i], pts[i + 1], k, q); } }); if (l) for (let i = 0; i + 1 < pts.length; i++) seg1(K, [pts[i][0] - 1, pts[i][1] - Math.floor(w / 4)], [pts[i + 1][0] - 1, pts[i + 1][1] - Math.floor(w / 4)], l, Math.max(1, Math.floor(w / 5))); };
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* a tall stool: x its middle, s the height of its seat, f the floor */
  const stool = (K, x, s, f, w = 13, c = "#C29468") => { const { R, rbox } = K; [-1, 1].forEach((k) => { for (let i = 0; i < 2; i++) seg1(K, [x + k * (w - 4), s + 3], [x + k * (w - 1), f], i ? c : OUTL, i ? 2 : 4); }); for (let y = s + (f - s > 24 ? 16 : 9); y < f - 3; y += 18) { R(x - w + 2, y - 1, w * 2 - 3, 4, OUTL); R(x - w + 2, y, w * 2 - 3, 2, "#DDB98D"); } rbox(x - w, s, w * 2 + 1, 5, "#EBCFA3"); R(x - w + 1, s + 1, w * 2 - 1, 1, "#F8E6C8"); };
  /* a painter that turns the picture round a point: q quarter turns, then mirrored when m is set */
  const turnP = (K, cx, cy, q, m = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { let a = x - cx, b = y - cy, c = w, d = h; for (let i = 0; i < q; i++) { const n = [-(b + d), a, d, c]; a = n[0]; b = n[1]; c = n[2]; d = n[3]; } if (m) a = -(a + c); K.R(cx + a, cy + b, c, d, this.fillStyle); } });
  /* the founder, the same person in every picture */
  const FOU = "angela";
  const founder = (K, x, y, d = 0, up = 0) => { fig(K, FOU, x, y, d, up); smile(K, FOU, x, y); };
  /* a wooden step ladder seen from the front: x its middle, y0 its top, f the floor, w half its width at the foot */
  const ladder = (K, x, y0, f, w = 16, st = 12) => { const { R } = K; [-1, 1].forEach((k) => { seg1(K, [x + k * (w - 5), y0], [x + k * w, f], OUTL, 5); seg1(K, [x + k * (w - 5), y0 + 1], [x + k * w, f - 1], "#DDB98D", 3); }); for (let y = f - st; y > y0 + 4; y -= st) { const h = w - 5 * ((f - y) / (f - y0)); R(x - h, y - 1, h * 2 + 1, 5, OUTL); R(x - h, y, h * 2 + 1, 3, "#EBCFA3"); } K.rbox(x - w + 2, y0 - 1, w * 2 - 3, 5, "#EBCFA3"); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      /* the picture, one letter for each filing card: w b sky, s sun, r roof, y wall, g window, m ground, l leaf, o the block that is missing */
      const PIC = ["bbbbbbbbbbbbbbbbbbssss", "bwwwbbbbbbbbbbbbbbssss", "wwwwwbbbrrrbbbbbbbssss", "bbbbbbrrrrrrrbbbbbbssb", "bbbbrrrrrrrrrrrbbbbbbb", "bbrrrrrrrrrrrrrrrbbbbb", "brrrrrrrrrrrrrrrrrbbbb", "bbyyyyyyyyyyyyyyybbbbb", "bbyyggyyyyyyyyggybwwwb", "bbyyggyyyyyyyyggybbwww", "bbyyyyyyoooyyyyyybblbb", "bbyyggyooooyyyggyblllb", "bbyyggyyooooyyggyblllb", "blyyyyyyoooyyyyyyblllb", "llyyyyyyooooyyyyybblbb", "mmmmmmmmmmmmmmmmmmmmmm", "mmmmmmmmmmmmmmmmmmmmmm", "mmmmmmmmmmmmmmmmmmmmmm", "mmmmmmmmmmmmmmmmmmmmmm"], TON = { w: ["#FFFFFF", "#F4F9FF"], b: ["#D3E8FC", "#C6E1FA"], s: ["#FFD55E", "#FFCA54"], r: ["#6C8EF5", "#7C9BF6"], y: ["#FFE08C", "#FFDA78"], g: ["#FFFFFF", "#F4F9FF"], m: ["#9FE0C2", "#7FD8AE"], l: ["#7FD8AE", "#5FC296"] };
      return pxHero16(svg, ["Ideal customer profile,", "from your own records"], (K, t) => {
        const { R, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), X0 = 62, Y0 = 4; hall(K, AW, AH, 130, "#EDE7FC", "#F7F4FF", "#DED4F6");
        /* the barn sized wall: two posts, a filing cabinet with an open drawer, a tray of cards */
        [44, 268].forEach((x) => { R(x, 0, 6, 126, "#DDB98D"); R(x, 0, 1, 126, "#F2DDBD"); R(x + 5, 0, 1, 126, "#C29468"); });
        box(4, 78, 36, 62, "#7FD8AE"); [80, 100, 120].forEach((y, i) => { box(6, y, 32, 18, "#BFF0D8"); R(18, y + 8, 8, 2, "#3E9A72"); if (i === 0) { for (let q = 0; q < 6; q++) rbox(8 + q * 5, y - 9 + (q % 2) * 2, 7, 12, ["#FFFFFF", "#FFE08C", "#DCE5FF"][q % 3]); box(4, y, 36, 14, "#A9E6CB"); R(17, y + 6, 10, 2, "#3E9A72"); } });
        box(282, 112, 32, 28, "#EBCFA3"); R(283, 113, 30, 2, "#F8E6C8"); for (let q = 0; q < 5; q++) rbox(285 + q * 5, 102 + (q % 2) * 3, 8, 12, ["#FFE08C", "#FFFFFF", "#BFF0D8", "#DCE5FF"][q % 4]); R(283, 113, 30, 6, "#EBCFA3"); R(294, 124, 8, 2, "#A37853"); pane(K, 280, 20, 34, 40); R(277, 60, 40, 3, "#DDB98D");
        /* the portrait, card by card; the bare wall shows where the door should be */
        PIC.forEach((r, j) => { for (let i = 0; i < 22; i++) { const c = r[i], x = X0 + i * 9, y = Y0 + j * 7, h = (i * 37 + j * 91 + i * j * 13) % 11; if (!c || c === "o") continue; const f = TON[c][h % 2]; R(x, y, 9, 7, "#8A86A8"); R(x, y, 8, 6, f); R(x + 1, y + 1, 6, 1, "rgba(255,255,255,0.75)"); R(x + 2, y + 3, h % 3 ? 4 : 3, 1, "rgba(38,34,46,0.22)"); } });
        PIC.forEach((r, j) => { for (let i = 0; i < 22; i++) if (r[i] === "o") { const x = X0 + i * 9, y = Y0 + j * 7, q = (a, b) => (PIC[b] || "")[a] === "o"; R(x, y, 9, 7, "#F3EEFF"); if (!q(i, j - 1)) R(x, y, 9, 2, "#C9BDEB"); if (!q(i - 1, j)) R(x, y, 2, 7, "#C9BDEB"); R(x + 4, y + 2, 1, 1, "#8E74E0"); if (!q(i, j - 1)) R(x - 1, y - 1, 10, 1, OUTL); if (!q(i, j + 1)) R(x - 1, y + 6, 10, 1, OUTL); if (!q(i - 1, j)) R(x - 1, y - 1, 1, 8, OUTL); if (!q(i + 1, j)) R(x + 8, y - 1, 1, 8, OUTL); } });
        /* the agent on its ladder holds the card back */
        const cx = 206, ft0 = 104, ks = (Math.sin(w4) + 1) / 2, h = [cx - 27 + ks * 3, 89 - ks * 2]; ladder(K, cx, ft0, 166, 20, 13); robo(K, cx, ft0, SK, { d: -4, up: -1, unsure: 1, aL: h }); { const x = Math.round(h[0]) - 11, y = Math.round(h[1]) - 9; box(x, y, 14, 11, "#FFFFFF"); R(x + 1, y + 1, 12, 2, "#FFCA54"); R(x + 3, y + 5, 8, 1, "#A7AEBB"); R(x + 3, y + 7, 6, 1, "#A7AEBB"); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); }
        /* the founder below says no with a smile */
        { const s = Math.round(Math.sin(w4 * 2) * 1.4), x = 48 + s, y = 82; ell(K, 66, 146, 20, 2, SHD); founder(K, x, y, s < 0 ? -1 : 1, 1); armW(K, FOU, [50, y + 45], [47, y + 54]); arm2(K, FOU, [79, y + 45], [87, y + 50], [93, y + 34 - s]); }
      });
    },
  };
  /* a card on the wall, turned by a round its pin or its middle: c its middle, sx how wide it looks (below 0 its plain back), w how much is written */
  const wcard = (K, c, a, sx, w, W = 46, H = 27) => { const q = turn2(c, a), s = Math.abs(sx), P0 = [[-W / 2 * s, -H / 2], [W / 2 * s, -H / 2], [W / 2 * s, H / 2], [-W / 2 * s, H / 2]].map(([x, y]) => q(x, y)); poly(K, P0, sx < 0 ? "#EAF1FB" : "#FFFFFF"); if (sx < 0) { return; } seg1(K, q((-W / 2 + 2) * s, -H / 2 + 2), q((W / 2 - 2) * s, -H / 2 + 2), "#DCE5FF", 2); [[32, "#6C8EF5"], [34, "#A7AEBB"], [24, "#A7AEBB"]].forEach(([l, cc], i) => { const k = cl(w * 3 - i); if (k > 0.05) seg1(K, q((-W / 2 + 6) * s, -5 + i * 6), q((-W / 2 + 6 + l * k) * s, -5 + i * 6), cc, i ? 2 : 3); }); };
  SC.string = {
    dur: 15, still: 14.4,
    build(svg, api) {
      const L = { yes: "rows for", no: "rows against", un: "not known" };
      const F = 144, C1 = [139, 27], C2 = [139, 64], C3 = [139, 101], W0 = 0.4, W1 = 1.5, TH = [1.8, 2.2, 2.6, 3], ROW = [0, 1, 3, 5], BL = 3.9, W2 = 4.9, W3 = 5.7, S0 = 6, S1 = 7.8, SW0 = 8.3, DR = 9.1, DE = 9.6, J0 = 9.7, J1 = 10.4, PK = 10.7, UP = 10.9, PN = 11.9, G0 = 12.3, G1 = 13, LX = 86, LF = 84, ry = (i) => 13 + i * 9;
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; hall(K, SW, 150, 128, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        pane(K, 170, 14, 24, 40); R(167, 54, 30, 3, "#DDB98D");
        /* the list: twelve plain rows, a small building and a bar in each, a ring at the end */
        box(5, 5, 57, 113, "#FFFFFF"); R(6, 6, 55, 3, "#DCE5FF"); const BC = ["#FFE08C", "#BFF0D8", "#CDB8FF", "#BFE3FA"], used = (i) => (ROW.includes(i) && t > TH[ROW.indexOf(i)] + 0.35) ? "#FFCA54" : i === 8 && t > BL + 0.4 ? "#6C8EF5" : null, si = t > S0 && t < S1 ? Math.min(11, Math.floor(((t - S0) / (S1 - S0)) * 12)) : -1;
        for (let i = 0; i < 12; i++) { const y = ry(i); R(6, y - 4, 55, 9, i === si ? "#FFF0BF" : i % 2 ? "#F6F9FE" : "#FFFFFF"); box(9, y - 2, 7, 6, BC[(i * 3 + 1) % 4]); R(10, y - 3, 5, 1, OUTL); R(12, y + 1, 1, 2, OUTL); R(20, y, [30, 24, 33, 27, 31, 22][i % 6], 2, "#A7AEBB"); const u = used(i); pxDisc(K, 58, y, 2, u ? OUTL : "#8E97AA"); pxDisc(K, 58, y, 1, u || "#FFFFFF"); } R(5, 118, 57, 1, OUTL);
        /* the ladder in the gap, behind the threads */
        ladder(K, LX, 82, 145, 14, 13);
        /* the three cards */
        const pin = (x, y) => { pxDisc(K, x, y, 2, OUTL); R(x - 1, y - 1, 3, 3, "#7FD8AE"); };
        wcard(K, C3, 0, 1, 0); pin(C3[0], C3[1] - 13); wcard(K, C1, 0, 1, cl((t - W0) / (W1 - W0)));
        let c = C2.slice(), a = 0, sx = 1; if (t > SW0 && t < DR) { const u = (t - SW0) / (DR - SW0); a = Math.sin(u * Math.PI * 3.2) * 0.42 * Math.min(1, u * 3); c = [C2[0] + Math.sin(a) * -13, C2[1] - 13 + Math.cos(a) * 13]; }
        const flat = t > DE && t < UP + 0.05; if (t >= DR) { const k = Math.pow(cl((t - DR) / (DE - DR)), 2); c = [lerp(C2[0], 150, k), lerp(C2[1], 141, k)]; a = lerp(0.3, 0.02, k); } if (t > UP) { const k = mov(t, UP, PN); c = [lerp(150, C2[0], k), lerp(130, C2[1], k)]; a = 0; sx = Math.cos(cl((k - 0.15) / 0.7) * Math.PI); if (Math.abs(sx) < 0.08) sx = sx < 0 ? -0.08 : 0.08; }
        const card2 = () => { if (flat) { poly(K, [[128, 140], [172, 140], [176, 145], [124, 145]], "#FFFFFF"); R(132, 142, 28, 1, "#A7AEBB"); } else wcard(K, c, a, sx, t > W2 ? cl((t - W2) / (W3 - W2)) : 0); }; if (t < J0) card2(); if (t < DR || t > PN) pin(C2[0], C2[1] - 13); else pin(C2[0], C2[1] - 13); pin(C1[0], C1[1] - 13);
        /* threads: every one is fast on its card and on its row */
        const cord = (p, q, col, k, sag = 3) => { const e = [lerp(p[0], q[0], k), lerp(p[1], q[1], k)], pts = spline([p, [(p[0] + e[0]) / 2, (p[1] + e[1]) / 2 + sag], e]); pts.forEach((z) => R(Math.round(z[0]) - 1, Math.round(z[1]) - 1, 3, 3, OUTL)); pts.forEach((z) => R(Math.round(z[0]), Math.round(z[1]), 1, 1, col)); return e; };
        let tip = null; const from = (i) => [116, 19 + i * 4]; ROW.forEach((r, i) => { const k = mov(t, TH[i], TH[i] + 0.35); if (k > 0) { const e = cord(from(i), [58, ry(r)], "#FFCA54", k, k < 1 ? 5 : 2); if (k < 1 || t < TH[i] + 0.4) tip = e; } }); { const k = mov(t, BL, BL + 0.4); if (k > 0) { const e = cord([116, 36], [58, ry(8)], "#7C9BF6", k, k < 1 ? 5 : 2); if (k < 1 || t < BL + 0.5) tip = e; } }
        const lo = t > W3 + 0.1 && t < SW0; if (lo) { const k = t < S0 ? mov(t, W3 + 0.1, S0) : t < S1 + 0.2 ? 1 : 1 - mov(t, S1 + 0.2, SW0), yy = t < S0 ? ry(0) : ry(Math.min(11, ((t - S0) / (S1 - S0)) * 12)); tip = cord([116, 64], [66, yy], "#FFCA54", k, 6); }
        [0, 1, 2, 3].forEach((i) => { if (t > TH[i]) R(115, 18 + i * 4, 3, 3, "#FFCA54"); }); if (t > BL) R(115, 35, 3, 3, "#6C8EF5");
        /* the agent: on the ladder, then a hop to the floor, up with the card, a step aside */
        const jk = cl((t - J0) / (J1 - J0)), gone = t > G0; let x = LX, f = LF, o = { d: 0 }; const wr = (t > W0 && t < W1) || (t > W2 && t < W3); if (t > J0) { x = lerp(LX, 112, Math.min(1, jk * 1.4)); f = lerp(LF, F, jk * jk) - Math.sin(jk * Math.PI) * 9; } if (gone) x = lerp(112, 178, mov(t, G0, G1));
        if (wr) { const u = t < W1 ? [W0, W1, C1] : [W2, W3, C2], k = cl((t - u[0]) / (u[1] - u[0])) * 3, j = Math.min(2, Math.floor(k)); o.d = 4; o.up = u[2] === C1 ? 2 : 0; o.aR = [Math.min(125, u[2][0] - 23 + 3 + (k - j) * 5), u[2][1] - 3 + j * 6]; } else if (tip) { o.aL = [Math.max(62, tip[0]), tip[1]]; o.d = -4; o.up = tip[1] < 40 ? 2 : tip[1] > 80 ? -2 : 0; } if (lo && t > S0 + 0.8) o.unsure = 1; if (t > S1 && t < SW0) { o.d = Math.round(Math.sin(t * 16) * 3); }
        if (t > SW0 && t < J0) { o.d = 4; o.up = t > DR ? -2 : 0; o.unsure = 1; } if (t > J1 && t < UP) { o.d = 4; o.up = -2; if (t > PK - 0.2) o.aR = [131, 139]; } if (t > UP && t < G0) { o.d = 3; o.up = 2; o.aR = [t > PN ? 126 : c[0] - Math.abs(sx) * 20, c[1] + 13]; o.happy = t > PN ? 1 : 0; }
        if (gone) { o.step = ft(t, t < G1); o.d = t < G1 ? 3 : -2; if (t > G1) o.happy = 1; if (t > G1 + 0.1 && t < G1 + 1) { const z = Math.floor(t * 9) % 2 ? 2 : 0; o.aL = [x - 3 - z, F - 11 + z]; o.aR = [x + 3 + z, F - 11 - z]; } }
        if (t > J0) ell(K, Math.round(x), F + 1, 13, 2, SHD); const lift = t >= UP && t < PN; if (t >= J0 && !lift) card2(); if (t >= J0 && t < UP) { /* the card lies on the floor */ } if (lift) card2(); if (t > PN) pin(C2[0], C2[1] - 13); robo(K, x, f, SK, o);
        if (t > G1 + 0.1 && t < G1 + 1) [[-9, -20], [9, -19], [0, -4]].forEach(([p, q], i) => { if (Math.floor(t * 9 + i) % 2) R(Math.round(x) + p, F + q, 2, 2, "#D5DEEC"); });
        if (t > PN && t < PN + 0.5) [[-27, 0], [27, 0]].forEach(([p]) => R(C2[0] + p, C2[1], 3, 1, "#FFCA54"));
        if (wr && o.aR) { const h = o.aR; seg1(K, [h[0], h[1]], [h[0] + 4, h[1] - 6], OUTL, 3); seg1(K, [h[0], h[1]], [h[0] + 4, h[1] - 6], "#FFCA54", 1); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); }
      }, (g) => {
        const A = mpl(g, L.yes, { size: 19, fill: PYL }).g, B = mpl(g, L.no, { size: 17, fill: "#DCE5FF" }).g, C = mpl(g, L.un, { size: 22, fill: MNL }).g;
        return (t) => { popPut(A, t, TH[3] + 0.5, 352, 34); if (t < J0) popPut(B, t, BL + 0.6, 338, 374); else if (t < J1 + 0.1) { const k = 1 - mov(t, J0, J0 + 0.2); see(B, k > 0.05 ? 1 : 0); put(B, 338, 374, k || 0.01, k || 0.01); } else popPut(B, t, J1 + 0.1, 348, 244); /* on the blue thread as soon as the ladder is free */ popPut(C, t, PN + 0.1, 556, 260); };
      });
    },
  };
  /* a small company building, 13 wide and 18 high: x its middle, f its foot, i which one, sq how much it is squeezed */
  const firm = (K, x, f, i, sq = 0) => { x = Math.round(x); f = Math.round(f); const { R, box } = K, h = 18 - sq, y = f - h, C = ["#FFE08C", "#BFE3FA", "#FFFFFF", "#CDB8FF", "#BFF0D8"][i]; box(x - 6, y, 13, h, C);
    if (i === 0) { R(x - 5, y + 1, 11, 2, "#B69CFF"); for (let k = 0; k < 4; k++) R(x - 6 + k * 4, y + 6, 2, 3, "#6C8EF5"); R(x - 6, y + 5, 13, 1, OUTL); for (let k = 0; k < 3; k++) R(x - 4 + k * 4, y + 6, 2, 3, "#FFFFFF"); R(x - 6, y + 9, 13, 1, OUTL); box(x + 1, y + 11, 5, h - 11, "#C29468"); box(x - 5, y + 11, 5, 4, "#EAF6FF"); }
    if (i === 1) { [[-5], [-1], [3]].forEach(([d]) => { R(x + d, y + 1, 3, 1, "#6C8EF5"); R(x + d + 1, y + 2, 2, 1, "#6C8EF5"); }); R(x - 4, y + 5, 9, 2, "#FFFFFF"); box(x - 4, y + 8, 9, h - 8, "#8E949E"); [10, 12, 14].forEach((d) => { if (d < h - 1) R(x - 3, y + d, 7, 1, "#C9CFDC"); }); }
    if (i === 2) { R(x - 5, y + 1, 11, 2, "#7FD8AE"); R(x - 1, y + 4, 3, 7, "#5FC296"); R(x - 3, y + 6, 7, 3, "#5FC296"); box(x - 2, y + 12, 5, h - 12, "#BFE3FA"); }
    if (i === 3) { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) R(x - 4 + a * 3, y + 3 + b * 4, 2, 2, (a + b) % 2 ? "#FFF3CC" : "#FFFFFF"); box(x - 2, y + 14, 5, Math.max(2, h - 14), "#8E74E0"); }
    if (i === 4) { R(x - 5, y + 1, 11, 3, "#5FC296"); box(x - 5, y + 6, 6, 6, "#EAF6FF"); box(x + 2, y + 8, 4, h - 8, "#6C8EF5"); }
  };
  /* its big name sign, plain bars in place of a name: x its middle, y its top */
  const nsign = (K, x, y, i, w = 15) => { x = Math.round(x); y = Math.round(y); const c = ["#6C8EF5", "#5FC296", "#B69CFF", "#EBB840", "#6C8EF5"][i]; K.box(x - 7, y, w, 9, "#FFFFFF"); K.R(x - 6, y + 1, 13, 1, c); K.R(x - 4, y + 4, [9, 7, 9, 6, 8][i], 2, "#6E7480"); };
  SC.cloakroom = {
    dur: 15.2, still: 14.6,
    build(svg, api) {
      const L = { names: "names", num: "numbers", key: "the key stays with you" };
      const CT = 116, SX = (i) => 106 - i * 15, EX = (i) => 191 - i * 15, E0 = 0.2, P0 = 2.4, DP = 0.75, PE = P0 + 5 * DP, C0 = 6.6, C1 = 7.6, LK = 7.8, B0 = 8, B1 = 8.7, KP = 8.9, KQ = 9.3, H0 = 9.4, M0 = 11, M1 = 12.1, Q0 = 12.2, Q1 = 12.7, Q2 = 13.4, Q3 = 13.9, HK = [[107, 18], [89, 18], [71, 18], [98, 34], [80, 34]], N = FOU, FY = 50, pi = (i) => P0 + i * DP;
      const fx0 = (i) => SX(i) - 45, posB = (t, i) => { const st = E0 + i * 0.16, e = st + 1.1, h0 = H0 + i * 0.2, h1 = h0 + 0.95, hop = (k, n) => Math.abs(Math.sin(k * Math.PI * n)); if (t < e) { const k = cl((t - st) / 1.1); return [lerp(-12 - i * 4, SX(i), k), k < 1 ? hop(k, 6 - i) * 6 : 0]; } if (t < h0) return [SX(i), 0]; const k = cl((t - h0) / 0.95); return [lerp(SX(i), EX(i), k), k < 1 ? hop(k, 5) * 5 : 0]; };
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; K.vgrad(0, 0, SW, CT, "#FFF6DE", "#FFFDF6", 6); for (let x = 8; x < 118; x += 14) R(x, 0, 1, CT, "#F6E8C6"); K.vgrad(122, 0, 78, CT, "#E3F7EE", "#F7FFFB", 5); for (let x = 132; x < SW; x += 14) R(x, 0, 1, CT, "#CDEFE0"); pane(K, 7, 8, 36, 34); R(4, 42, 42, 3, "#DDB98D"); pane(K, 146, 8, 40, 34); R(143, 42, 46, 3, "#DDB98D");
        /* two rails with hooks, then the signs on them */
        [[64, 52, 16], [73, 34, 32]].forEach(([x, w, y]) => { box(x, y - 1, w, 3, "#DDB98D"); }); HK.forEach(([x, y]) => { R(x, y - 1, 1, 3, "#6E7480"); });
        const fly = (i) => mov(t, pi(i) + 0.22, pi(i) + 0.58); for (let i = 0; i < 5; i++) { const k = fly(i); if (k >= 1) { const w = t - pi(i) - 0.58, s = w < 0.4 ? Math.round(Math.sin(w * 22) * 1.2 * (1 - w / 0.4)) : 0; nsign(K, HK[i][0] + s, HK[i][1] + 2, i); R(HK[i][0], HK[i][1] + 1, 1, 1, OUTL); } }
        /* the curtain on its rod, and a small padlock */
        const ed = lerp(63, 116, mov(t, C0, C1)), cw = Math.round(ed - 58); if (t > C0 - 0.6 || t < 99) { const n = 7, fold = cw / n, top = 11, bot = 47; R(58, top, cw, bot - top, OUTL); for (let q = 0; q < n; q++) { const x0 = 59 + Math.round(q * fold), x1 = 59 + Math.round((q + 1) * fold); R(x0, top + 1, Math.max(1, x1 - x0 - 1), bot - top - 2, q % 2 ? "#B69CFF" : "#CDB8FF"); if (fold > 4) R(x0 + 1, top + 1, 1, bot - top - 2, "#E6DEFF"); } R(58 + cw - 1, top, 1, bot - top, OUTL); box(56, 9, 61, 3, "#8E949E"); pxDisc(K, 56, 10, 2, OUTL); pxDisc(K, 56, 10, 1, "#FFCA54"); }
        const lk = pop(t, LK); if (lk > 0.3) { const y = 40; [[-2], [2]].forEach(([d]) => R(112 + d, y - 4, 1, 4, OUTL)); R(110, y - 5, 5, 1, OUTL); rbox(108, y - 1, 9, 8, "#FFCA54"); R(112, y + 2, 1, 3, OUTL); if (t < LK + 0.4) [[-9, -4], [8, -6], [9, 5], [-8, 8]].forEach(([a, b]) => R(112 + a, y + b, 2, 2, "#FFCA54")); }
        /* the wall between the two rooms, open just above the counter */
        box(118, -1, 5, 66, "#EED3AC"); R(119, 0, 1, 64, "#FFF6E6"); box(116, 63, 9, 4, "#DDB98D");
        /* the founder behind the counter */
        let fx, d = 1, hR = null, up = 0; const ip = Math.floor((t - P0) / DP); if (t < P0) { fx = fx0(0); d = t < 2 ? -1 : 1; } else if (t < PE) { const u = (t - pi(ip)) / DP; fx = ip < 4 ? lerp(fx0(ip), fx0(ip + 1), mov(u, 0.86, 1)) : fx0(4); } else if (t < C0) fx = lerp(fx0(4), 24, mov(t, PE + 0.05, C0)); else if (t < B0) fx = lerp(24, 74, mov(t, C0, C1)); else { fx = lerp(74, 3, mov(t, B0, B1)); d = t < B1 ? -1 : 1; }
        const x = Math.round(fx), y = FY + ((t > PE && t < C0) || (t > B0 && t < B1) ? Math.floor(t * 8) % 2 : 0); founder(K, x, y, d, up); R(x + 6, y + 60, 24, 10, "#363846"); /* a shirt pocket */ const pk = [x + 27, y + 48]; armW(K, N, [x + 5, y + 45], [x + 2, y + 54]); box(pk[0] - 4, pk[1] - 1, 7, 7, "#B9B6D2"); if (t > KQ - 0.05) { pxDisc(K, pk[0] - 1, pk[1] - 3, 2, OUTL); pxDisc(K, pk[0] - 1, pk[1] - 3, 1, "#FFCA54"); R(pk[0] - 1, pk[1] - 1, 1, 1, OUTL); }
        const sh = [x + 31, y + 45]; if (!(t >= P0 && t < PE)) {
          if (t > C0 - 0.1 && t < B0) armW(K, N, sh, [ed - 1, 44]); else { const key = t > LK && t < KQ, k = mov(t, KP, KQ), h = key || t < KQ + 0.35 && t > LK ? [lerp(x + 42, pk[0] + 2, k), lerp(y + 30, pk[1] - 4, k)] : [x + 34, y + 55]; if (key) { const q = h.map(Math.round); pxDisc(K, q[0] + 1, q[1] - 13, 3, OUTL); pxDisc(K, q[0] + 1, q[1] - 13, 2, "#FFCA54"); R(q[0] + 1, q[1] - 13, 1, 1, OUTL); R(q[0], q[1] - 10, 3, 9, OUTL); R(q[0] + 1, q[1] - 10, 1, 8, "#FFCA54"); R(q[0] + 2, q[1] - 6, 3, 2, OUTL); } if (key && k < 0.5) arm2(K, N, sh, [x + 40, y + 48], h); else armW(K, N, sh, h); }
        }
        /* the counter */
        box(-2, CT, 204, 6, "#DDB98D"); R(0, CT + 1, SW, 1, "#F2DDBD"); box(-2, CT + 5, 204, 40, "#EBCFA3"); for (let q = 22; q < SW; q += 26) R(q, CT + 7, 1, 38, "#D2B385"); R(0, CT + 6, SW, 1, "#C9AC7E");
        /* the agent in the other room */
        const pk1 = mov(t, Q0, Q1) * (1 - mov(t, Q2, Q3)), ax = Math.round(lerp(160, 139, pk1)), mg = t > M0 && t < Q0, mk = cl((t - M0 - 0.1) / (M1 - M0 - 0.1)), stops = [191, 176, 191, 176], at = (u) => { const n = Math.min(3, Math.floor(u)), m = Math.min(3, n + 1); return lerp(stops[n], stops[m], mov(u - n, 0.55, 1)); }, lens = t > Q3 + 0.1 ? [at(Math.min(2.999, 1 + (t - Q3) * 0.8) > 2.5 ? 3 : Math.min(3, (t - Q3) * 1.6)), CT - 25] : mg ? [at(mk * 3), CT - 25] : null;
        box(126, 101, 54, 16, "#CDB8FF"); R(127, 102, 52, 2, "#E6DEFF"); const A1 = () => robo(clip(K, 0, 0, SW, CT), ax, 101, SK, { d: pk1 > 0.3 ? -4 : lens ? (lens[0] > ax ? 3 : -2) : t > H0 ? -3 : 0, up: pk1 > 0.3 ? 2 : lens ? -2 : 0, unsure: pk1 > 0.8 && t > Q1 + 0.25 ? 1 : 0, happy: t > Q3 + 0.2 && Math.floor(t * 1.2) % 2 === 0 && !lens ? 1 : 0, aR: lens ? [lens[0], lens[1] - 15] : undefined }); A1();
        /* the buildings on the counter, each with its sign, then its ticket */
        for (let i = 4; i >= 0; i--) { const [bx, by] = posB(t, i), land = by < 0.6 && t < E0 + i * 0.16 + 1.3 && t > E0 + i * 0.16 + 1.05 ? 2 : 0, f = CT - Math.round(by); ell(K, Math.round(bx), CT + 1, 7, 1, SHD); firm(K, bx, f, i, land); const k = fly(i), u = (t - pi(i)) / DP; if (k <= 0) { const l = cl((t - pi(i) - 0.08) / 0.14) * 4; [[-4], [4]].forEach(([q]) => { if (!l) R(Math.round(bx) + q, f - 20 + land, 1, 3, OUTL); }); nsign(K, bx, f - 28 + land - Math.round(l), i); } else if (k < 1) { const p = [lerp(bx, HK[i][0], k), lerp(f - 32, HK[i][1] + 2, k) - Math.sin(k * Math.PI) * 5]; nsign(K, p[0], p[1], i); }
          const tk = t > pi(i) + 0.52 ? pop(t, pi(i) + 0.42) : 0; if (tk > 0) { const cy = f - 25; R(Math.round(bx), cy + 5, 1, 3, OUTL); pxDisc(K, Math.round(bx), cy, 6, OUTL); pxDisc(K, Math.round(bx), cy, 5, "#FFF3CC"); } }
        /* the founder's working hand */
        if (t >= P0 && t < PE) { const u = t - pi(ip), bx = SX(ip), a = [bx - 7, CT - 24], b = [bx - 6, CT - 42], c = [bx - 7, CT - 19], rest = [x + 36, y + 55]; const h = u < 0.1 ? [lerp(rest[0], a[0], u / 0.1), lerp(rest[1], a[1], u / 0.1)] : u < 0.3 ? [lerp(a[0], b[0], (u - 0.1) / 0.2), lerp(a[1], b[1], (u - 0.1) / 0.2)] : u < 0.45 ? [lerp(b[0], c[0], (u - 0.3) / 0.15), lerp(b[1], c[1], (u - 0.3) / 0.15)] : u < 0.58 ? c : [lerp(c[0], rest[0], cl((u - 0.58) / 0.1)), lerp(c[1], rest[1], cl((u - 0.58) / 0.1))]; armW(K, N, sh, h); }
        /* the magnifying glass over the numbers */
        if (lens) { const q = lens.map(Math.round); R(q[0] - 1, q[1] - 17, 4, 9, OUTL); R(q[0], q[1] - 16, 2, 8, "#C29468"); for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2; R(Math.round(q[0] + Math.cos(a) * 8), Math.round(q[1] + Math.sin(a) * 8), 2, 2, OUTL); } pxDisc(K, q[0], q[1], 7, "rgba(191,227,250,0.22)"); R(q[0] - 5, q[1] - 4, 1, 3, "#FFFFFF"); pxDisc(K, q[0], q[1] - 15, 3, OUTL); pxDisc(K, q[0], q[1] - 15, 2, SK.l); }
      }, (g) => {
        const T = [0, 1, 2, 3, 4].map((i) => { const h = el("g", {}, g); txt(h, 0, 11, String(i + 1), { "text-anchor": "middle", "font-size": 31, "font-weight": 700, fill: OUTL }); return h; });
        const A = mpl(g, L.names, { size: 19, fill: PYL }).g, B = mpl(g, L.num, { size: 20, fill: MNL }).g, C = mpl(g, L.key, { size: 16.5, pad: 8, fill: "#E6DEFF" }).g, tw = (n, t, s) => { const c = s.find(([a, b]) => t >= a && t < b + 0.2); if (!c) { see(n, 0); put(n, 400, 300, 0.01, 0.01); return; } const [a, b, x, y] = c, k = pop(t, a) * (1 - mov(t, b, b + 0.2)); see(n, k > 0.05 ? 1 : 0); put(n, x, y, k || 0.01, k || 0.01); };
        return (t) => { T.forEach((n, i) => { const [bx, by] = posB(t, i), k = t > pi(i) + 0.52 ? 1 : 0; see(n, k); put(n, (Math.round(bx) + 0.5) * 4, (CT - Math.round(by) - 25 + 0.5) * 4, k || 0.01, k || 0.01); }); tw(A, t, [[1.8, P0 + 0.1, 186, 320], [P0 + 0.7, 99, 356, 20]]); tw(B, t, [[P0 + 0.7, H0 - 0.1, 306, 524], [H0 + 1.7, 99, 644, 524]]); popPut(C, t, B1 - 0.1, 352, 224); };
      });
    },
  };
  /* one coin: star side yellow, moon side violet. ph is how far it still turns, 0 = lies with its face to us */
  const STB = [".....o.....", "....ooo....", "....ooo....", "ooooooooooo", ".ooooooooo.", "..ooooooo..", "..ooooooo..", ".oooo.oooo.", ".ooo...ooo.", ".o.......o."], MOB = ["...ooooo...", "..ooooo....", ".ooooo.....", ".oooo......", "oooo.......", "oooo.......", "oooo.......", ".oooo......", ".ooooo.....", "..ooooo....", "...ooooo..."], STS = ["...o...", "..ooo..", "ooooooo", ".ooooo.", ".ooooo.", ".o...o."], MOS = ["..ooo..", ".oo....", "oo.....", "oo.....", "oo.....", ".oo....", "..ooo.."];
  const disc3 = (K, x, y, r, star, ph = 0) => { x = Math.round(x); y = Math.round(y); const c = Math.cos(ph), s = c >= 0 ? star : !star, q = Math.max(0.16, Math.abs(c)); const ry = Math.max(2, Math.round(r * q)); ell(K, x, y, r, ry, OUTL); ell(K, x, y, r - 1, ry - 1, s ? "#FFCA54" : "#8E74E0"); if (q > 0.45) { const b = r > 6, rs = s ? (b ? STB : STS) : b ? MOB : MOS; spr(K, rs, { o: s ? "#6B4E12" : "#FFFFFF" }, x + 0.5, y + Math.floor((rs.length * q) / 2), 1, q); } };
  const hammer = (K, h, a) => { const c = Math.cos(a), s = Math.sin(a), e = [h[0] + c * 9, h[1] + s * 9]; seg1(K, h, e, OUTL, 4); seg1(K, h, e, "#C29468", 2); seg1(K, [e[0] - s * 4, e[1] + c * 4], [e[0] + s * 4, e[1] - c * 4], OUTL, 6); seg1(K, [e[0] - s * 3, e[1] + c * 3], [e[0] + s * 3, e[1] - c * 3], "#8E949E", 4); };
  const pencil = (K, x, y) => { K.box(x - 2, y - 16, 5, 19, "#FFCA54"); K.R(x, y - 15, 1, 17, "#FFE08C"); K.box(x - 2, y + 1, 5, 4, "#CDB8FF"); K.box(x - 1, y - 19, 3, 4, "#F8E6C8"); K.R(x, y - 20, 1, 2, OUTL); };
  SC.coins = {
    dur: 14.8, still: 14.2,
    build(svg, api) {
      const L = { three: "three stars", one: "one time in eight", guess: "a working guess" };
      const WAY = [[1, 1, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]], FY = 142, TX = [101, 119, 137], TY = 107, TR = (i) => 16 + i * 24, CY = [13, 26, 39];
      /* throws: start, tray, who (0 the agent, 1 the founder), how long */
      const TH = [[0.6, 0, 0, 0.9], [4.1, 2, 1, 0.8], [5.7, 6, 1, 0.8], [7.3, 4, 1, 0.8], [8.8, 1, 1, 0.34], [9.2, 3, 1, 0.34], [9.6, 5, 1, 0.34], [10, 7, 1, 0.34]], res = (q) => q[0] + q[3] + (q[3] < 0.5 ? 0.02 : 0.35), FL = 0.4;
      const JP = 1.6, J2 = 2.5, CA = 3, CE = 10.6, ON = 10.9, HD = 11.4, PC = 12, PU = 12.4, EN = 2.7, EX = 3.7;
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; hall(K, SW, 150, 128, "#E6F6EE", "#F9FFFC", "#CDEFE0");
        /* eight trays on the wall */
        const done = (i) => { const q = TH.find((z) => z[1] === i); return t > res(q) + FL; }; for (let i = 0; i < 8; i++) { const x = TR(i), hot = i === 0 && t > ON - 0.1; if (hot) { R(x - 12, 2, 25, 49, OUTL); R(x - 11, 3, 23, 47, "#5FC296"); } box(x - 9, 5, 19, 43, done(i) ? "#FFFFFF" : "#F3EAD8"); CY.forEach((y, j) => { if (done(i)) disc3(K, x, y, 6, WAY[i][j]); else { pxDisc(K, x, y, 5, "#DFD0B2"); pxDisc(K, x, y + 1, 4, "#EADFC8"); } }); }
        /* the stone: a rough block, and out of it from the top down comes a star */
        const wk = cl((t - CA) / (CE - CA)), cut = Math.round(lerp(86, 109, wk)), S1 = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 7.5 : 15; S1.push([20 + Math.cos(a) * r, 102 + Math.sin(a) * r]); } ell(K, 20, FY + 2, 20, 2, SHD); if (wk > 0) { const Q = clip(K, 0, 0, 40, cut); poly(Q, S1, "#DCE2EC"); } box(4, cut, 33, 133 - cut, "#C9CFDC"); R(5, cut + 1, 31, 2, "#EDF1F7"); [[10, 114], [24, 119], [15, 126], [28, 112]].forEach(([a, b]) => { if (b > cut + 4) R(a, b, 4, 1, "#A7AEBB"); }); R(33, cut + 1, 3, 131 - cut, "#B4BCCB"); box(2, 132, 37, 10, "#B4BCCB"); R(3, 133, 35, 2, "#DCE2EC");
        /* the table */
        ell(K, 116, FY + 2, 34, 2, SHD); [[80, 0], [144, 0]].forEach(([x]) => box(x, 120, 6, 23, "#C29468")); box(75, 114, 80, 7, "#EBCFA3"); R(76, 115, 78, 2, "#F8E6C8");
        /* the agent */
        const cx = 58; let f = FY, o = { d: 3, up: 0 }, ham = null, lie = t < CA - 0.35 || t > HD; if (t < 0.6) o.aR = [80, t > 0.35 ? 106 : 104]; else if (t < 1) o.aR = [79, 98]; if (t > 0.7 && t < JP) o.up = 1; if (t > JP && t < J2) { const k = ((t - JP) / 0.45) % 1; f = FY - Math.round(Math.sin(k * Math.PI) * 8); o.happy = 1; o.aL = [cx - 18, f - 34]; o.aR = [cx + 18, f - 34]; o.d = 0; }
        if (t > J2) o.d = -4; if (t > CA - 0.35 && t < CE) { const w = t < CA ? 0 : Math.max(0, Math.sin((t - CA) * 9)), h = [41 + w * 2, cut + 12 - w * 3]; o.aL = h; ham = [h, lerp(-2.75, -1.55, w)]; o.up = -1; if (t > CA && w < 0.05) for (let i = 0; i < 4; i++) { const u = ((t * 9 + i * 1.7) % 3) / 3; R(Math.round(31 + (i % 2 ? 9 : 5) * u), Math.round(cut - 3 - Math.sin(u * 3) * (5 + i * 2)), 2, 2, i % 2 ? "#A7AEBB" : "#8E949E"); } }
        if (t > CE && t < HD) { const k = mov(t, ON + 0.1, HD), h = [lerp(41, 41, k), lerp(cut + 12, 137, k)]; o.aL = h; ham = [h, lerp(-2.75, -3.14, k)]; o.up = t < ON + 0.2 ? 2 : -2; o.unsure = 1; } if (t > HD && t < PC - 0.2) { o.d = -4; o.up = 0; o.unsure = 1; }
        const pu = mov(t, PC + 0.1, PU), pen = t > PC + 0.1; if (t > PC - 0.2) { o.d = 3; o.up = pu > 0.5 ? 1 : 0; o.aR = pen ? [lerp(82, 79, pu), lerp(110, 111, pu)] : [82, 111]; if (t > PU + 0.5) o.happy = Math.floor(t * 0.9) % 2 ? 0 : 1; }
        ell(K, cx, FY + 2, 14, 2, SHD); const lying = () => { R(27, 142, 13, 4, OUTL); R(28, 143, 12, 2, "#C29468"); rbox(23, 139, 6, 9, "#8E949E"); }; robo(K, cx, f, SK, o); if (t > HD) lying(); else if (lie) lying(); if (ham) { hammer(K, ham[0], ham[1]); pxDisc(K, Math.round(ham[0][0]), Math.round(ham[0][1]), 3, OUTL); pxDisc(K, Math.round(ham[0][0]), Math.round(ham[0][1]), 2, SK.l); }
        if (!pen) { box(78, 110, 14, 5, "#FFCA54"); R(79, 111, 12, 1, "#FFE08C"); R(91, 111, 3, 3, OUTL); R(91, 112, 2, 1, "#F8E6C8"); } else { const h = o.aR.map(Math.round); pencil(K, h[0], h[1] - 1); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, SK.l); }
        /* the founder comes from the right and throws the same three coins */
        const ek = cl((t - EN) / (EX - EN)), fx = Math.round(lerp(206, 160, io(ek))), wy = 77 + (ek > 0 && ek < 1 ? Math.floor(t * 8) % 2 : 0), th = TH.find((q) => t > q[0] - 0.25 && t < q[0] + q[3]), mine = th && th[2]; if (t > EN) { ell(K, fx + 18, FY + 2, 18, 2, SHD); founder(K, fx, wy, -1, mine && t > th[0] ? 0 : t > ON ? 0 : 1); armW(K, FOU, [fx + 31, wy + 45], [fx + 33, wy + 55]); const u = mine ? t - th[0] : 9, hh = u < 0 ? [148, 108] : u < 0.16 ? [149, lerp(108, 98, u / 0.16)] : u < 1 ? [150, 104] : [fx - 2, wy + 55]; armW(K, FOU, [fx + 5, wy + 45], ek < 1 ? [fx + 2, wy + 55] : hh); }
        /* the coins on the table and in the air */
        const last = TH.filter((q) => t >= q[0]).pop(), own = [1, 0, 1]; if (!last) TX.forEach((x, j) => disc3(K, 81 + (j % 2), (t > 0.35 ? 101 : 99) - j * 3, 8, 1, 1.3)); else { const u = (t - last[0]) / last[3], prev = TH[TH.indexOf(last) - 1]; TX.forEach((x, j) => { const k = cl(u * 1.12 - j * 0.06), up = last[3] < 0.5 ? 24 : 38, sx = last[2] ? 145 : 79, x0 = last[2] ? lerp(x, sx, last[3] < 0.5 ? 0.1 : 0.35) : sx; if (k < 1) { const b = k < 0.82 ? Math.sin((k / 0.82) * Math.PI) * up : Math.sin(((k - 0.82) / 0.18) * Math.PI) * 4, a = cl(k / 0.82); disc3(K, lerp(x0, x, a), TY - b, 8, WAY[last[1]][j], (1 - a) * Math.PI * (last[3] < 0.5 ? 2 : 4 + j)); } else { ell(K, x, TY + 8, 8, 1, "#D2B385"); disc3(K, x, TY, 8, WAY[last[1]][j]); } }); }
        /* each result goes up into its tray */
        TH.forEach((q) => { const k = (t - res(q)) / FL; if (k > 0 && k <= 1) { const e = io(k); [0, 1, 2].forEach((j) => disc3(K, lerp(TX[j], TR(q[1]), e), lerp(TY, CY[j], e), k < 0.25 ? 7 : 6, WAY[q[1]][j])); } }); if (t > ON && t < ON + 0.5) [[-14, 8], [14, 8], [14, 46]].forEach(([a, b]) => R(TR(0) + a, b, 2, 2, "#FFCA54"));
      }, (g) => {
        const A = mpl(g, L.three, { size: 20, fill: PYL }).g, A2 = mpl(g, L.three, { size: 17, fill: PYL }).g, B = mpl(g, L.one, { size: 18, fill: MNL }).g, C = mpl(g, L.guess, { size: 20, fill: "#E6DEFF" }).g;
        return (t) => { const o = t < 2.95 ? 1 : 1 - mov(t, 2.95, 3.1), k = pop(t, JP) * o; see(A, k > 0.05 ? 1 : 0); put(A, 476, 366, k || 0.01, k || 0.01); popPut(A2, t, 3.1, 80, 224); popPut(B, t, ON, 108, 262); popPut(C, t, PU + 0.1, 372, 336); };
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
