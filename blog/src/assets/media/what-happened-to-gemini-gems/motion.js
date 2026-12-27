/* Bright coded scenes for "Where did my Gems go?". Vanilla JS, no library.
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

  /* this page: people are cast figures, a program is a small robot */
  const FR = "jim", MI = { c: "#7FD8AE", l: "#D3F5E4" }, SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2); };
  const kind = (K, n, x, y) => ({ dwight: [7, 11], kevin: [6, 11], ryan: [6, 11] }[n] || []).forEach((c) => K.P(x + c, y + 13, tint(n, 9, 14)));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10)); };
  const laugh = (K, n, x, y) => { const s = tint(n, 8, 10), m = tint(n, 8, 14); [5, 10].forEach((c) => { K.R(x + c * 2 - 1, y + 16, 6, 4, s); K.R(x + c * 2, y + 18, 1, 1, OUTL); K.R(x + c * 2 + 1, y + 17, 2, 1, OUTL); K.R(x + c * 2 + 3, y + 18, 1, 1, OUTL); }); K.R(x + 12, y + 26, 12, 1, m); K.R(x + 12, y + 27, 12, 2, "#FFFFFF"); K.R(x + 13, y + 29, 10, 2, m); K.R(x + 15, y + 31, 6, 1, m); };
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
  const cup = (K, x, y, t, c = "#FFFFFF") => { const { R, rbox } = K; rbox(x, y, 8, 8, c); R(x + 1, y + 1, 6, 1, "#83603F"); R(x + 8, y + 2, 1, 4, OUTL); const s = Math.floor(t * 3) % 2; [2, 5].forEach((d, i) => R(x + d + ((s + i) % 2), y - 4 - i, 1, 2, "#B8BEC6")); };
  const cardK = (K, cx, cy, w, h, c = "#FFFFFF") => K.box(Math.round(cx - w / 2), Math.round(cy - h / 2), w, h, c);

  /* this page: a Gem is a small cut stone, a skill is an index card with the same stone in its corner. The person who looks for them is always ME */
  const ME = "kelly", ST = ["#9CC4FF", "#B69CFF", "#7FD8AE"];
  const gem = (K, cx, cy, r, c, line = OUTL) => {
    const a = Math.max(1, Math.round(r * 0.55)), b = Math.round(r * 1.05), W = (d) => (d < 0 ? Math.round(r * (0.62 + 0.38 * ((d + a) / a))) : Math.round(r * (1 - d / (b + 0.6)))), l = mix(c, "#FFFFFF", r < 6 ? 0.35 : 0.6), k = mix(c, "#26222E", 0.2); cx = Math.round(cx); cy = Math.round(cy);
    if (line) { K.R(cx - W(-a), cy - a - 1, W(-a) * 2 + 1, 1, line); for (let d = -a; d <= b; d++) K.R(cx - W(d) - 1, cy + d, W(d) * 2 + 3, 1, line); K.P(cx, cy + b + 1, line); }
    for (let d = -a; d <= b; d++) { const w = W(d), m = Math.round(w * 0.36); if (d < 0) { K.R(cx - w, cy + d, w * 2 + 1, 1, l); K.R(cx - m, cy + d, m * 2 + 1, 1, r < 6 ? mix(c, "#FFFFFF", 0.7) : "#FFFFFF"); } else { K.R(cx - w, cy + d, w * 2 + 1, 1, c); K.R(cx - m, cy + d, m * 2 + 1, 1, l); K.R(cx + m + 1, cy + d, w - m, 1, k); } }
  };
  /* an index card with its stone in the corner and ruled lines; k = how many of the lines are written */
  const skc = (K, cx, cy, w, h, c, n = 3, k = 1) => { const x = Math.round(cx - w / 2), y = Math.round(cy - h / 2); K.box(x, y, w, h, "#FFFFFF"); if (c) gem(K, x + 7, y + 5, 4, c); K.R(x + 14, y + 5, Math.round((w - 17) * cl(k * (n + 1))), 1, "#6C8EF5"); for (let i = 0; i < n; i++) K.R(x + 3, y + 13 + i * 3, Math.round((w - 6 - (i % 2 ? 5 : 0)) * cl(k * (n + 1) - i - 1)), 1, "#B8BEC6"); };
  const glint = (K, x, y, s = 2, c = "#FFFFFF") => { K.R(x - s, y, s * 2 + 1, 1, c); K.R(x, y - s, 1, s * 2 + 1, c); };
  const lean = (K, n, x, y, top) => { const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); }, sh = (j) => Math.round((1 - cl(j / 58)) * top); for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) { const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1), q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p]; q.forEach((v, k) => { const yy = j * 2 + (k > 1 ? 1 : 0); if (v) K.P(x + i * 2 + (k % 2) + sh(yy), y + yy, v); }); } return sh; };
  const eyes = (K, x, y, d = 1) => [0, 6].forEach((a) => { K.R(x + a, y, 4, 4, OUTL); K.R(x + a + 1 - (d < 0 ? 1 : 0), y + 1, 2, 2, "#FFFFFF"); K.R(x + a, y, 4, 4, "#FFFFFF"); K.R(x + a - 1, y, 1, 4, OUTL); K.R(x + a + 4, y, 1, 4, OUTL); K.R(x + a, y - 1, 4, 1, OUTL); K.R(x + a, y + 4, 4, 1, OUTL); K.R(x + a + (d > 0 ? 2 : 0), y + 1, 2, 2, OUTL); });
  const feet = (K, cx, foot, t, go, g = 3) => [-1, 1].forEach((k) => { const u = go && (Math.floor(t * 8) + (k > 0 ? 1 : 0)) % 2 ? 1 : 0; K.R(cx + k * g, foot - 4 - u, 1, 4, OUTL); K.R(cx + k * g - (k < 0 ? 0 : 0), foot - 1 - u, 3, 1, OUTL); });

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 2.5,
    build(svg) {
      const CX = 40, CW = 88, FT = 142, WX = 136, WY = 78, BX = 214, BW = 84;
      return pxHero16(svg, "Where did my Gems go?", (K, t) => {
        const { R, P, box, rbox, vgrad } = K; pxRoomAt(K, AW, AH, 120); R(0, 0, AW, 115, "#FFFAED"); for (let x = 7; x < AW; x += 14) R(x, 0, 1, 115, "#F8EFD8"); for (let x = 5; x < AW; x += 34) R(x, 149, 1, 1, "#C9A57A");
        /* a window and a picture */
        box(140, 10, 52, 46, "#C29468"); R(141, 11, 50, 1, "#E0BD92"); vgrad(143, 13, 46, 40, "#BFE0F7", "#FFF9E2", 8); [[150, 48, 11], [176, 50, 13]].forEach(([x, y, r]) => { for (let d = -r; d <= 0; d++) if (y + d < 53) { const hw = Math.floor(Math.sqrt((r + 0.5) ** 2 - d * d)), a = Math.max(143, x - hw), b = Math.min(189, x + hw + 1); R(a, y + d, b - a, 1, "#BFE6CB"); } }); R(143, 49, 46, 4, "#BFE6CB"); R(152, 22, 16, 3, "#FFFFFF"); R(155, 20, 9, 2, "#FFFFFF"); R(165, 13, 2, 40, "#C29468"); box(137, 55, 58, 5, "#DDB98D");
        pxPlant(K, 18, FT - 8);
        /* the light of the stones on the wall */
        const g = Math.floor(t * 3) % 3, cards = [[0, 0, 0], [1, 1, 5], [2, 2, 1], [1, 3, 6], [0, 4, 2]].map(([c, i, d]) => ({ c: ST[c], x: BX + 11 + i * 16, y: 58 - d, i }));
        cards.forEach((q) => { const r = 19 + ((g + q.i) % 3 === 0 ? 1 : 0); [[r, 0.2], [r - 6, 0.25], [r - 12, 0.3]].forEach(([a, o]) => { const v = [1, 3, 5].map((n) => parseInt(q.c.slice(n, n + 2), 16)).join(","); pxDisc(K, q.x - 2, q.y - 14, a, `rgba(${v},${o})`); }); });
        for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * 0.105), r0 = 47 + (i % 2) * 2, r1 = r0 + 7 + ((g + i) % 3); seg1(K, [BX + 42 + Math.cos(a) * r0, 58 + Math.sin(a) * r0 * 0.92], [BX + 42 + Math.cos(a) * r1, 58 + Math.sin(a) * r1 * 0.92], "#FFD978", 2); }
        /* the cabinet, its top drawer pulled out */
        R(BX - 4, FT - 1, BW + 9, 3, "rgba(38,34,46,0.2)"); box(BX, 70, BW, FT - 70, "#A9BEFF"); R(BX + 1, 71, BW - 2, 1, "#DCE5FF"); box(BX + 4, 74, BW - 8, 20, "#4B4F5E"); cards.forEach((q) => { const x = q.x - 7; box(x, q.y - 20, 15, 48, "#FFFFFF"); gem(K, x + 6, q.y - 13, 4, q.c); [0, 1, 2, 3].forEach((i) => R(x + 3, q.y - 4 + i * 3, i % 2 ? 7 : 9, 1, i ? "#B8BEC6" : "#6C8EF5")); if ((g + q.i) % 3 === 0) glint(K, x + 11, q.y - 17, 2, "#FFFFFF"); });
        R(BX - 2, 112, BW + 5, 3, "rgba(38,34,46,0.2)"); box(BX - 3, 84, BW + 6, 28, "#C9D7FF"); R(BX - 2, 85, BW + 4, 1, "#F1F5FF"); box(BX + 4, 118, BW - 8, 20, "#C9D7FF"); R(BX + 5, 119, BW - 10, 1, "#F1F5FF"); rbox(BX + 32, 126, 20, 4, "#8E949E");
        /* the glass case on its plinth, empty */
        R(CX - 6, FT - 1, CW + 12, 3, "rgba(38,34,46,0.2)"); box(CX - 4, 108, CW + 8, FT - 108, "#FFFFFF"); R(CX - 3, FT - 5, CW + 6, 4, "#E3E6EE"); box(CX - 8, 102, CW + 16, 7, "#EEF0F6"); R(CX - 7, 103, CW + 14, 1, "#FFFFFF");
        box(CX, 18, CW, 85, "#EAF4FF"); vgrad(CX + 1, 19, CW - 2, 83, "#FFFFFF", "#DCEEFF", 8); poly(K, [[CX + 30, 19], [CX + 58, 19], [CX + 80, 101], [CX + 8, 101]], "rgba(255,240,190,0.55)", null); box(CX - 4, 12, CW + 8, 7, "#FFD978"); R(CX - 3, 13, CW + 6, 1, "#FFF3CF"); rbox(CX + 36, 19, 16, 4, "#8E949E");
        /* the cushion with five dents in the shape of the stones */
        poly(K, [[CX + 12, 66], [CX + 76, 66], [CX + 84, 99], [CX + 4, 99]], "#8FA9F8"); R(CX + 13, 67, 63, 1, "#C9D7FF"); R(CX + 5, 96, 79, 3, "#6C8EF5"); const dent = (x, y, r) => { const a = Math.round(r * 0.55), b = Math.round(r * 1.05), e = r > 6 ? 2 : 1, W = (d) => (d < 0 ? Math.round(r * (0.62 + 0.38 * ((d + a) / a))) : Math.round(r * (1 - d / (b + 0.6)))), I = (u, d) => d >= -a && d <= b && Math.abs(u) <= W(d); for (let d = -a - e; d <= b + e; d++) for (let u = -r - e; u <= r + e; u++) { if (I(u, d)) P(x + u, y + d, !I(u, d - e) || !I(u - e, d) ? "#5A75D6" : "#7C96F0"); else { let n = 0; for (let q = 1; q <= e; q++) if (I(u + q, d) || I(u - q, d) || I(u, d + q) || I(u, d - q)) n = 1; if (n && (Math.floor((u + 40) / (e + 1)) + Math.floor((d + 40) / (e + 1))) % 2) P(x + u, y + d, "#FFFFFF"); } } }; [18, 31, 44, 57, 70].forEach((x, i) => dent(CX + x, 80 + (i % 2) * 5, 5));
        [[CX + 4, 60, 22], [CX + 9, 60, 12]].forEach(([x, y, n]) => seg1(K, [x, y], [x + n, y - n], "#FFFFFF", 2));
        /* the worker, nose at the glass, with a very large magnifying glass */
        R(WX - 2, FT - 1, 42, 3, "rgba(38,34,46,0.2)"); const nod = Math.floor(t * 1.5) % 2, sh = lean(K, ME, WX, WY + nod, -9); look(K, WX + sh(18), WY + nod, -1, 2); const lx = CX + 68, ly = 77 + nod;
        seg1(K, [lx + 12, ly + 12], [lx + 22, ly + 29], OUTL, 6); seg1(K, [lx + 12, ly + 12], [lx + 22, ly + 29], "#A37853", 4); pxDisc(K, lx, ly, 18, OUTL); pxDisc(K, lx, ly, 17, "#FFD978"); pxDisc(K, lx, ly, 15, OUTL); pxDisc(K, lx, ly, 14, "#A9BEFF"); dent(lx, ly - 1, 10); [[-10, -2], [-8, -6]].forEach(([a, b], i) => seg1(K, [lx + a, ly + b], [lx + a + 4 - i, ly + b - 5 + i], "#FFFFFF", 2));
        garm(K, ME, [WX + 3, WY + 47], [lx + 21, ly + 30]); garm(K, ME, [WX + 32, WY + 47], [WX + 35, WY + 58]);
      }, (g) => { pl(g, (CX + CW / 2) * 3, 125 * 3, "Gems", { size: 30 }); pl(g, (BX + BW / 2) * 3, 98 * 3, "Skills", { size: 30 }); });
    },
  };

  SC.check = {
    dur: 13.4, still: 12.8,
    build(svg, api) {
      const IN = 0.4, LID = 1.7, PG = 2.1, MK = 3, BK = 4.5, FL = 4.9, MISS = 6.4, DR = 7, WK = 8, SET = 9.3, BELL = 9.8, RUN = 10.3, OUT = 10.6, TOP = 98, BX = 84, BW = 34, MX = [132, 150, 168, 186], COL = ["#DCE5FF", "#E9E0FF", "#D3F5E4", "#FFF0C2"];
      const file = (K, x, foot, t, go, c) => { const { R, box } = K; x = Math.round(x); foot = Math.round(foot); if (go || foot > TOP + 6.5) feet(K, x - 1, foot, t, go); else foot += 2; box(x - 6, foot - 19, 13, 16, c); R(x + 3, foot - 19, 4, 4, OUTL); R(x + 4, foot - 19, 3, 3, "#FFFFFF"); [0, 1, 2].forEach((i) => R(x - 4, foot - 14 + i * 3, [6, 9, 7][i], 1, "#8E949E")); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K; pxRoom(K, 132); R(0, 0, SW, 127, "#FFFAED"); for (let x = 7; x < SW; x += 14) R(x, 0, 1, 127, "#F8EFD8");
        box(140, 5, 50, 34, "#C29468"); vgrad(142, 7, 46, 30, "#BFE0F7", "#FFF9E2", 6); R(150, 14, 14, 3, "#FFFFFF"); R(153, 12, 8, 2, "#FFFFFF"); R(164, 7, 2, 30, "#C29468"); box(137, 38, 56, 4, "#DDB98D");
        /* the worker behind a long desk */
        const X = 8, Y = 36, rd = t > PG && t < BK, dl = t > IN && t < PG + 0.2 ? 1 : rd ? 1 : t > DR && t < WK ? 0 : 1; fig(K, ME, X, Y, dl);
        box(-2, TOP - 6, 204, 26, "#DDB98D"); R(-1, TOP - 5, 202, 1, "#F2E0C2"); R(-1, TOP + 13, 202, 1, "#C9A57A"); box(2, TOP + 19, 196, 34, "#A37853"); R(3, TOP + 20, 194, 1, "#C29468");
        /* four marks on the desk */
        MX.forEach((x, i) => { const all = t > SET + 0.1, on = all || (i !== 2 && t > FL + 0.45 + [2, 1, 0, 0][i] * 0.35 + 0.35), bl = i === 2 && t > MISS - 0.3 && !all; ell(K, x, TOP + 5, 8, 3, OUTL); ell(K, x, TOP + 5, 7, 2, on ? "#7FD8AE" : bl ? (Math.floor(t * 4) % 2 ? "#FFCA54" : "#FFF0C2") : "#FFFFFF"); });
        /* the desk drawer */
        const o = io(cl((t - DR) / 0.35)) * (1 - io(cl((t - WK - 0.4) / 0.4))), dy = Math.round(o * 4); box(10, 122, 44, 18, "#83603F"); if (o > 0) R(12, 123, 40, dy + 3, "#4B3626"); const pk = t > DR + 0.2 && t < DR + 0.6 ? 1 : 0; if (pk) box(26, 117, 13, 12, COL[2]);
        box(10 - dy / 2, 124 + dy, 44 + dy, 16, "#C29468"); R(11 - dy / 2, 125 + dy, 42 + dy, 1, "#E0BD92"); rbox(26, 130 + dy, 12, 4, "#FFCA54");
        /* the parcel, then the skill card that stands in it */
        const px = Math.round(lerp(210, BX, oc(cl((t - IN) / 0.8)))), lid = io(cl((t - LID) / 0.4)), up = oc(cl((t - LID - 0.2) / 0.4)), run = t > RUN && t < RUN + 1.2 ? (Math.floor(t * 12) % 2 ? 1 : 0) : 0;
        const pp = oc(cl((t - OUT) / 1)), PH = 32; if (t > OUT) { const h = Math.round(PH * pp), y = 60 - Math.round(pp * 32); if (h > 3) { box(px + 4, y, 26, h, "#FFFFFF"); for (let i = 0; i < 7; i++) if (4 + i * 4 < h - 2) R(px + 7, y + 4 + i * 4, [12, 20, 18, 20, 15, 20, 11][i], 1, i ? "#B8BEC6" : "#6C8EF5"); } }
        if (up > 0) { const h = Math.round(26 * up); box(px + 1, 80 - h + run, 32, h + 6, "#FFFFFF"); if (up >= 1) { gem(K, px + 8, 62 + run, 4, ST[1]); R(px + 15, 58 + run, 15, 4, OUTL); R(px + 16, 59 + run, 13, 2, "#6E6A7A"); [0, 1].forEach((i) => R(px + 15, 65 + i * 3 + run, [14, 10][i], 1, "#B8BEC6")); if (t > RUN) [0, 1, 2].forEach((i) => R(px + 5 + i * 5, 73 + run, 3, 2, (Math.floor(t * 6) + i) % 3 === 0 || t > RUN + 1.2 ? "#7FD8AE" : "#C9D7FF")); } }
        box(px, 78, BW, 26, "#DDB98D"); R(px + 1, 79, BW - 2, 1, "#F2E0C2"); R(px + 14, 79, 6, 24, "#C9D7FF"); if (lid < 1) { const ly = 74 - Math.round(lid * 26), lx = px + Math.round(lid * 6); if (lid < 0.85) { box(lx - 2, ly, BW + 4, 7, "#E8CBA0"); R(lx + 14, ly + 1, 6, 5, "#C9D7FF"); gem(K, lx + 17, ly - 7, 6, ST[1]); if (Math.floor(t * 4) % 2) glint(K, lx + 22, ly - 11, 2); } }
        /* the page of instructions beside the old note, one marker down both */
        const pk2 = oc(cl((t - PG) / 0.5)) * (1 - io(cl((t - BK) / 0.35))), nk = t > PG - 0.2 && t < BK + 0.3, m = cl((t - MK) / 1.2);
        if (nk) { const nx = 54, ny = 60; poly(K, [[nx, ny], [nx + 24, ny], [nx + 24, ny + 24], [nx + 5, ny + 24], [nx, ny + 19]], "#FFE08C"); for (let i = 0; i < 5; i++) { if (m * 5 > i) R(nx + 3, ny + 3 + i * 4, Math.round(17 * cl(m * 5 - i)), 3, "#A9E8CB"); R(nx + 3, ny + 4 + i * 4, [15, 17, 12, 17, 14][i], 1, "#8A7A3E"); } armW(K, ME, [X + 32, Y + 47], [nx - 1, ny + 26]); }
        if (pk2 > 0.05) { const w = 26, h = 32, cx = lerp(px + 17, 97, pk2), cy = lerp(72, 57, pk2), hh = Math.round(h * pk2), x0 = Math.round(cx - w / 2), y0 = Math.round(cy - hh / 2); box(x0, y0, w, hh, "#FFFFFF"); if (pk2 > 0.95) { for (let i = 0; i < 6; i++) { if (m * 5 > i * 0.83) R(x0 + 3, y0 + 4 + i * 4, Math.round(20 * cl(m * 5 - i * 0.83)), 3, "#A9E8CB"); R(x0 + 3, y0 + 5 + i * 4, [16, 20, 14, 19, 20, 12][i], 1, "#8E949E"); } } }
        if (m > 0 && m < 1) { const q = m * 5, i = Math.floor(q), f = q - i; [[57 + f * 17, 65 + i * 4], [88 + f * 19, 47 + i * 4.6]].forEach(([x, y]) => { seg1(K, [x, y], [x + 7, y - 9], OUTL, 4); seg1(K, [x + 1, y - 1], [x + 7, y - 9], "#7FD8AE", 2); R(x - 1, y - 1, 2, 2, "#3F8F5E"); }); }
        /* the bell */
        { const r = t > BELL && t < BELL + 0.7 ? (Math.floor(t * 12) % 2 ? 1 : -1) : 0, x = 68 + r, y = TOP + 5; rbox(x - 7, y - 2, 15, 3, "#8E949E"); rbox(x - 5, y - 9, 11, 8, "#FFCA54"); R(x - 3, y - 8, 3, 1, "#FFF3CF"); R(x, y - 12, 1, 3, OUTL); R(x - 1, y - 13, 3, 2, OUTL); if (r) [-12, 11].forEach((d) => { R(68 + d, y - 12, 2, 1, OUTL); R(68 + d, y - 8, 2, 1, OUTL); }); }
        /* the files climb out and walk to their marks; the missing one comes from the drawer */
        [[3, 0], [1, 1], [0, 2]].forEach(([i, n]) => { const a = FL + n * 0.35, k = cl((t - a) / 0.35), w = cl((t - a - 0.35) / (0.25 + i * 0.12)); if (k <= 0) return; const p = w > 0 ? [lerp(120, MX[i], w), TOP + 6] : qb([px + 24, 84], [116, 60], [120, TOP + 6], k); file(K, p[0], p[1], t, w > 0 && w < 1, COL[i]); });
        if (t > DR + 0.6) { const w = cl((t - WK) / (SET - WK - 0.15)), p = t < WK ? qb([32, 126], [44, 112], [54, TOP + 12], io(cl((t - DR - 0.6) / 0.4))) : w < 1 ? [lerp(54, MX[2], w), TOP + (w > 0.9 ? lerp(12, 6, (w - 0.9) * 10) : 12)] : [MX[2], TOP + 6]; file(K, p[0], p[1], t, t > WK && w < 1, COL[2]); }
        /* the arms */
        const A = [X + 32, Y + 47], hb = Math.sin(cl((t - BELL + 0.25) / 0.6) * Math.PI); if (t > DR && t < WK + 0.1) { const k = cl((t - DR - 0.6) / 0.4), f = t < DR + 0.6 ? [40, lerp(110, 124, cl((t - DR) / 0.2))] : [lerp(38, 47, k) - 1, lerp(118, TOP + 3, k)]; armW(K, ME, A, f); } else if (!nk) armW(K, ME, A, hb > 0 ? [lerp(48, 62, hb), lerp(TOP, TOP - 9, hb)] : [48, TOP]); armW(K, ME, [X + 4, Y + 47], [X + 6, TOP + 1]);
        done(K, 118, 34, pop(t, OUT + 1.1), 9);
      }, (g) => {
        const L = [["open the skill", 118, 30, 1.2], ["read the instructions", 366, 30, MK - 0.5], ["look for missing files", 636, 510, MISS - 0.4], ["run one old request", 640, 214, RUN + 0.1]].map(([s, x, y, a], i) => [mpl(g, s, { size: 20, fill: i === 3 ? "#BFF0D8" : "#FFFFFF" }).g, x, y, a]);
        return (t) => L.forEach(([q, x, y, a]) => popPut(q, t, a, x, y));
      });
    },
  };

  SC.van = {
    dur: 13.6, still: 12.9,
    build(svg, api) {
      const T1 = 0.4, T2 = 1.2, T3 = 2, NO = 3, TAKE = 3.8, DOWN = 5, W0 = 5.5, WS = 1.2, GO = 9.3, FT = 134, PL = [25, 100, 76, 53], MV = ["dwight", "kevin"], OX = 132;
      const load = (t) => 0.22 * cl((t - T1 - 0.5) / 0.3) + 0.2 * cl((t - T2 - 0.5) / 0.3) + 0.5 * cl((t - T3 - 0.5) / 0.3) - 0.5 * cl((t - TAKE - 0.1) / 0.3) - 0.42 * cl((t - GO - 0.5) / 0.3);
      const papers = (K, x, y) => { K.box(x + 2, y - 2, 10, 14, "#FFFFFF"); K.box(x, y, 10, 14, "#FFFFFF"); [0, 1, 2].forEach((i) => K.R(x + 2, y + 3 + i * 3, [4, 6, 5][i], 1, i ? "#B8BEC6" : "#6C8EF5")); };
      const pic = (K, x, y) => { K.box(x, y, 14, 11, "#C29468"); K.R(x + 2, y + 2, 10, 7, "#BFE0F7"); K.R(x + 2, y + 6, 10, 3, "#7FD8AE"); K.R(x + 8, y + 3, 2, 2, "#FFCA54"); };
      const binder = (K, cx, foot, e) => { const { R, box } = K, x = Math.round(cx) - 11, y = Math.round(foot) - 25; box(x + 2, y - 1, 20, 25, "#FFFFFF"); for (let i = 0; i < 8; i++) R(x + 19, y + 1 + i * 3, 2, 1, "#B8BEC6"); box(x, y, 19, 25, "#B69CFF"); R(x + 1, y + 1, 17, 1, "#D6C8FF"); R(x + 1, y + 2, 4, 22, "#9A7FEA"); K.rbox(x + 1, y + 17, 5, 5, "#FFFFFF"); if (e) eyes(K, x + 7, y + 8); else { box(x + 7, y + 5, 10, 8, "#FFFFFF"); R(x + 9, y + 8, 6, 1, "#B8BEC6"); } };
      const tape = (K, cx, foot, t, go) => { const { R, rbox } = K, x = Math.round(cx) - 12, y = Math.round(foot) - 21; feet(K, x + 11, foot, t, go, 6); rbox(x, y, 24, 17, "#FFD978"); R(x + 1, y + 1, 22, 1, "#FFF0C2"); R(x + 3, y + 3, 18, 2, "#FFFFFF"); rbox(x + 3, y + 5, 18, 8, "#FFFFFF"); eyes(K, x + 7, y + 7); R(x + 7, y + 14, 10, 2, "#D9B34E"); };
      const reel = (K, cx, foot, t, go) => { const x = Math.round(cx), y = Math.round(foot) - 14; feet(K, x - 1, foot, t, go, 4); pxDisc(K, x, y, 11, OUTL); pxDisc(K, x, y, 10, "#9CC4FF"); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * Math.PI * 2) / 5; pxDisc(K, Math.round(x + Math.cos(a) * 7), Math.round(y + Math.sin(a) * 7), 2, "#FFFFFF"); } eyes(K, x - 5, y - 2); };
      const zip = (K, cx, foot, t, go) => { const { R, box } = K, x = Math.round(cx) - 10, y = Math.round(foot) - 21; feet(K, x + 9, foot, t, go, 5); box(x, y, 21, 18, "#DDB98D"); R(x + 1, y + 1, 19, 1, "#F2E0C2"); R(x + 10, y + 1, 1, 16, "#6E6A7A"); R(x + 1, y + 13, 19, 1, "#6E6A7A"); [[-3, -3], [1, -3]].forEach(([a, b]) => K.rbox(x + 10 + a, y + b, 4, 4, "#FFFFFF")); eyes(K, x + 6, y + 6); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K; vgrad(0, 0, SW, 100, "#BFE0F7", "#FFF9E2", 10); [[96, 14], [128, 34]].forEach(([x, y], i) => { const a = Math.round((t * 1.5 + i * 7) % 14); R(x + a, y, 22, 4, "#FFFFFF"); R(x + a + 4, y - 3, 12, 3, "#FFFFFF"); });
        [[100, 108, 26], [150, 112, 34], [196, 106, 26]].forEach(([x, y, r]) => { for (let d = -r; d <= 0; d++) { const hw = Math.floor(Math.sqrt((r + 0.5) ** 2 - d * d)); R(x - hw, y + d, hw * 2 + 1, 1, "#CDEFD8"); } });
        /* the office on the left */
        R(0, 14, 78, 88, "#FFF1C4"); for (let y = 20; y < 102; y += 6) R(0, y, 78, 1, "#F5DFA0"); R(77, 14, 1, 88, OUTL); box(-2, 8, 84, 7, "#C29468"); R(-1, 9, 82, 1, "#E0BD92"); [[8, 24], [44, 24]].forEach(([x, y]) => { box(x, y, 24, 26, "#FFFFFF"); box(x + 2, y + 2, 20, 22, "#DCEEFF"); R(x + 11, y + 2, 2, 22, "#FFFFFF"); R(x + 2, y + 12, 20, 2, "#FFFFFF"); }); box(46, 60, 22, 42, "#FFFFFF"); box(48, 62, 18, 40, "#7FD8AE"); box(51, 66, 12, 12, "#DCEEFF"); R(62, 84, 2, 3, "#FFCA54");
        R(0, 101, SW, 49, "#EFE8DA"); R(0, 101, SW, 1, "#B9A98A"); for (let x = 12; x < SW; x += 26) R(x, 102, 1, 48, "#DDD3BF"); R(0, 118, SW, 1, "#DDD3BF"); R(0, 136, SW, 1, "#DDD3BF");
        /* the scale: a dial on a post behind the van, a platform with its plate */
        const L = load(t), over = L > 0.8, sink = L > 0.6 ? 1 : 0; box(160, 30, 5, 84, "#8E949E"); pxDisc(K, 162, 24, 18, OUTL); pxDisc(K, 162, 24, 17, "#FFFFFF"); pxDisc(K, 162, 24, 14, "#EEF3FF"); for (let i = 0; i <= 8; i++) { const a = ((-210 + i * 30) * Math.PI) / 180; seg1(K, [162 + Math.cos(a) * 12, 24 + Math.sin(a) * 12], [162 + Math.cos(a) * 14, 24 + Math.sin(a) * 14], i > 5 ? "#E0A526" : "#8E949E", 2); }
        { const lim = (-48 * Math.PI) / 180; seg1(K, [162 + Math.cos(lim) * 9, 24 + Math.sin(lim) * 9], [162 + Math.cos(lim) * 16, 24 + Math.sin(lim) * 16], OUTL, 2); const a = ((-205 + L * 215 + (over ? Math.sin(t * 20) * 3 : 0)) * Math.PI) / 180; seg1(K, [162, 24], [162 + Math.cos(a) * 12, 24 + Math.sin(a) * 12], over ? "#E0A526" : GRN, 2); pxDisc(K, 162, 24, 2, OUTL); if (over && Math.floor(t * 4) % 2) [[140, 14], [184, 14], [138, 26], [186, 26]].forEach(([x, y]) => R(x - 1, y, 4, 2, "#FFCA54")); }
        R(120, 125, 80, 3, "rgba(38,34,46,0.2)"); box(122, 112, 78, 14, "#C9CFD6"); R(123, 113, 76, 1, "#F4F6FA"); poly(K, [[108, 125], [122, 112], [122, 125]], "#8E949E");
        /* the movers behind the van, later inside it */
        const sh = t > NO && t < NO + 0.8 ? [0, -1, 0, 1][Math.floor((t - NO) * 9) % 4] : 0, inn = io(cl((t - GO + 0.7) / 0.6)), ca = io(cl((t - TAKE - 0.4) / (DOWN - TAKE - 0.5))) - io(cl((t - DOWN - 0.2) / 0.8)), mx = [lerp(lerp(82, 36, ca), 140, inn), lerp(104, 150, inn)], my = [80 + Math.round(6 * cl(ca * 4)), 80];
        const st = (i, d) => { const b = (inn > 0 && inn < 1) || (!i && ca > 0 && ca < 1) ? Math.floor(t * 8) % 2 : 0; if (inn >= 1) return; R(Math.round(mx[i]) - 1, my[i] + 31, 20, 2, "rgba(38,34,46,0.2)"); K.agent(MV[i], Math.round(mx[i]) + (i ? 0 : sh), my[i] - b, mx[i] > 116 ? 25 : 32); kind(K, MV[i], Math.round(mx[i]) + (i ? 0 : sh), my[i] - b); look(K, Math.round(mx[i]) + (i ? 0 : sh), my[i] - b, d); };
        st(1, 1); if (my[0] <= 80) st(0, t > GO - 1 || t < T1 ? 1 : ca > 0 ? -1 : t > W0 ? -1 : 1);
        /* the van */
        const go = cl((t - GO) / 1.3), ox = OX + Math.round(go > 0 ? go * go * 30 + Math.max(0, t - GO - 1.3) * 3.2 : 0), by = sink; if (t > GO) [0, 1, 2].forEach((i) => { const k = (t * 1.2 + i / 3) % 1; pxDisc(K, Math.round(ox - 5 - k * 14), 104 - Math.round(k * 5), Math.round(2 + k * 2), "rgba(255,255,255,0.85)"); });
        rbox(ox, 52 + by, 46, 54 - by, "#FFFFFF"); R(ox + 1, 100, 44, 4, "#7FD8AE"); poly(K, [[ox + 45, 64 + by], [ox + 56, 64 + by], [ox + 64, 82 + by], [ox + 64, 105], [ox + 45, 105]], "#7FD8AE"); poly(K, [[ox + 48, 68 + by], [ox + 55, 68 + by], [ox + 60, 81 + by], [ox + 48, 81 + by]], "#DCEEFF"); if (inn >= 1) { const s = tint(MV[1], 8, 10); R(ox + 49, 72 + by, 7, 9, OUTL); R(ox + 50, 73 + by, 6, 8, s); R(ox + 49, 74 + by, 1, 4, "#5E4430"); R(ox + 53, 75 + by, 1, 2, OUTL); R(ox + 55, 75 + by, 1, 2, OUTL); R(ox + 53, 79 + by, 3, 1, tint(MV[1], 8, 14)); } R(ox + 62, 92, 2, 4, "#FFE08C");
        box(ox + 4, 58 + by, 38, 40, "#C9D7FF"); R(ox + 5, 59 + by, 36, 38, "#EEF3FF"); R(ox + 5, 94 + by, 36, 3, "#C9D7FF"); const ride = (a) => t > a + 0.5; if (ride(T1)) papers(K, ox + 7, 80 + by); if (ride(T2)) pic(K, ox + 7, 63 + by); if (ride(T3) && t < TAKE) binder(K, ox + 29, 94 + by, 0);
        [ox + 12, ox + 54].forEach((x) => { pxDisc(K, x, 105, 7, OUTL); pxDisc(K, x, 105, 5, "#6E6A7A"); pxDisc(K, x, 105, 2, "#E3E6EE"); if (t > GO) { const a = t * 9; P(Math.round(x + Math.cos(a) * 4), Math.round(105 + Math.sin(a) * 4), "#FFFFFF"); } });
        if (my[0] > 80) st(0, ca > 0.98 || t > DOWN ? 1 : -1);
        /* what is still to load, on a pallet, and what is on its way */
        if (t < T3 + 0.05) { box(42, 112, 34, 4, "#C29468"); [44, 57, 70].forEach((x) => R(x, 116, 3, 2, "#83603F")); if (t < T3) binder(K, 65, 112, 0); if (t < T2) pic(K, 43, 101); if (t < T1) papers(K, 44, 87); }
        const fly = [[T1, papers, [44, 87], [139, 80]], [T2, pic, [43, 101], [139, 63]], [T3, (KK, x, y) => binder(KK, x, y, 0), [65, 112], [161, 94]]]; fly.forEach(([a, f, p, q], i) => { const k = cl((t - a) / 0.5); if (k <= 0 || k >= 1) return; const low = i === 2 ? 124 : 100, u = k < 0.65 ? k / 0.65 : (k - 0.65) / 0.35, z = k < 0.65 ? [lerp(p[0], i === 2 ? 128 : 112, u), lerp(p[1], low, Math.min(1, u * 3))] : [lerp(i === 2 ? 128 : 112, q[0], u), lerp(low, q[1], u)]; f(K, Math.round(z[0]), Math.round(z[1])); const c = i === 2 ? z[0] - 11 : z[0], w = i === 2 ? 22 : 13, y = i === 2 ? z[1] - 20 : z[1] + 4; if (c < 94) arm(K, MV[0], [mx[0] + (c + w < 88 ? 3 : 14), 101], [c + w < 88 ? c + w : clampX(c + w / 2, 80, 102), y]); else arm(K, MV[1], [mx[1] + 14, 101], [Math.min(c + 2, 134), y + 2]); });
        /* the binder comes out first */
        if (t >= TAKE) { const k = io(cl((t - TAKE) / 0.4)), c = t < TAKE + 0.4 ? qb([161, 94], [138, 130], [91, 131], k) : t < DOWN ? [mx[0] + 9, 131] : [PL[0], 131 + Math.min(FT - 131, (t - DOWN) * 80)]; const z = t >= DOWN - 0.1 ? cl((t - DOWN + 0.1) / 0.2) : 0; const b = [lerp(c[0], PL[0], z), lerp(c[1], FT, z)]; if (b[1] > FT - 4) R(Math.round(b[0]) - 11, FT, 24, 2, "rgba(38,34,46,0.18)"); binder(K, b[0], b[1], t > GO - 0.4); if (t < DOWN) arm(K, MV[0], [mx[0] + 14, my[0] + 21], t < TAKE + 0.4 ? [b[0] - 9, b[1] - 13] : [b[0] + 6, b[1] - 24]); }
        /* the barrier with its yellow stripe */
        const hit = [0, 1, 2].some((i) => t > W0 + i * WS + 0.6 && t < W0 + i * WS + 0.85) ? (Math.floor(t * 12) % 2 ? 1 : -1) : 0; if (t > DOWN - 0.4) { [115, 133].forEach((x) => box(x, 116, 4, 20, "#8E949E")); box(114, 121 + hit, 24, 7, "#FFFFFF"); for (let i = 0; i < 3; i++) R(116 + i * 7, 122 + hit, 4, 5, "#FFCA54"); }
        /* three odd things walk up, one after another */
        [tape, reel, zip].forEach((f, i) => { const a = W0 + i * WS, k = cl((t - a) / 0.6), b = io(cl((t - a - 0.85) / 0.3)); if (k <= 0) return; const x = lerp(-14, PL[i + 1], k); R(Math.round(x) - 10, FT, 22, 2, "rgba(38,34,46,0.18)"); f(K, x + (k >= 1 && b <= 0 && hit ? hit : 0), FT, t, k < 1); });
      }, (g) => {
        pl(g, 170 * 4, 119 * 4, "100 MB limit", { size: 20, h: 36 }); const B = mpl(g, "largest files first", { size: 19, fill: "#FFE08C" }).g, S3 = ["audio", "video", ".zip"].map((s) => mpl(g, s, { size: 19 }).g);
        return (t) => { popPut(B, t, DOWN + 0.65, 120, 402); S3.forEach((q, i) => popPut(q, t, W0 + i * WS + 1.1, PL[i + 1] * 4 + 2, 570)); };
      });
    },
  };

  SC.rooms = {
    dur: 12.6, still: 12,
    build(svg, api) {
      const LK = 0.7, FLY = 2.1, T1 = 2.8, T2 = 3.3, TK = 4.3, CP = 5.4, CE = 8, UP = 8.4, L = { x: 14, y: 62 }, Q = { x: 150, y: 62 }, HL = [48, 40], HR = [152, 40], G = [82, 74], N = [122, 92], WR = "jim", CW = 30, CH = 24;
      const left = (t) => { if (t < FLY) return HL; if (t < TK) { const k = io(cl((t - FLY) / 0.7)), p = qb(HL, [66, 34], [80, 50], k); const tap = (a) => Math.sin(cl((t - a) / 0.3) * Math.PI) * 4; return [p[0] + (t > T1 ? 1 : 0) - (t > T1 + 0.15 ? tap(T2 - 0.15) : 0), p[1]]; } if (t < UP) { const k = io(cl((t - TK) / 0.5)); return [81, lerp(50, G[1], k)]; } return qb([81, G[1]], [84, 30], HL, io(cl((t - UP) / 0.8))); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K; pxRoom(K, 122); R(0, 0, 97, 117, "#EAF8F1"); R(103, 0, 97, 117, "#E9F2FF"); for (let x = 8; x < 97; x += 12) R(x, 0, 1, 117, "#D8F0E4"); for (let x = 109; x < SW; x += 12) R(x, 0, 1, 117, "#D6E5FC");
        [[2, 0], [178, 1]].forEach(([x]) => { box(x, 30, 20, 24, "#C29468"); vgrad(x + 2, 32, 16, 20, "#BFE0F7", "#FFF9E2", 5); R(x + 9, 32, 2, 20, "#C29468"); });
        const glow = (x, y, k) => { if (k <= 0) return; const s = Math.floor(t * 3) % 2; [[25 + s, 0.22], [21, 0.3]].forEach(([r, o]) => ell(K, x, y, r, Math.round(r * 0.78), `rgba(255,217,120,${o * k})`)); };
        const hook = (x, y) => { rbox(x - 2, y - CH / 2 - 6, 5, 4, "#8E949E"); R(x, y - CH / 2 - 3, 1, 4, OUTL); }, c = left(t), home = t < FLY || t > UP + 0.8, n = t > UP ? qb(N, [112, 28], HR, io(cl((t - UP) / 0.8))) : N, hung = t > UP + 0.8;
        glow(HL[0], HL[1], home ? 1 : 0); glow(HR[0], HR[1], hung ? 1 : 0); hook(HL[0], HL[1]); hook(HR[0], HR[1]);
        if (!hung) { const { x, y } = { x: HR[0] - CW / 2, y: HR[1] - CH / 2 }; for (let i = 0; i < CW; i += 4) { R(x + i, y, 2, 1, "#8FA9F8"); R(x + i, y + CH - 1, 2, 1, "#8FA9F8"); } for (let i = 0; i < CH; i += 4) { R(x, y + i, 1, 2, "#8FA9F8"); R(x + CW - 1, y + i, 1, 2, "#8FA9F8"); } }
        /* the glass wall, seen from its edge */
        const kn = (t > T1 && t < T1 + 0.25) || (t > T2 && t < T2 + 0.25); rbox(94, -2, 13, 6, "#8E949E"); box(97, 3, 7, 128, "#BFE0F7"); R(98, 3, 2, 127, "#F4FAFF"); box(93, 128, 15, 5, "#8E949E"); if (kn) [[108, 42], [108, 50], [108, 58]].forEach(([x, y], i) => R(x, y, i === 1 ? 6 : 4, 2, "#8E949E"));
        /* the two workers */
        [[L, ME], [Q, WR]].forEach(([p, w]) => R(p.x + 2, p.y + 63, 34, 2, "rgba(38,34,46,0.2)")); fig(K, ME, L.x, L.y, t > FLY - 0.2 ? 1 : 0);
        const seek = t > LK && t < LK + 0.8, wd = t < LK ? 0 : seek ? 0 : -1; fig(K, WR, Q.x, Q.y, wd); if (seek) [5, 10].forEach((e) => { R(Q.x + e * 2, Q.y + 18, 4, 2, "#FAF8F4"); R(Q.x + e * 2 + 1, Q.y + 17, 2, 2, OUTL); });
        /* a small table on the right with the fresh card */
        if (t > TK - 0.2) { const k = pop(t, TK - 0.2); if (k > 0.6) { box(105, 106, 36, 4, "#DDB98D"); R(106, 107, 34, 1, "#EED3AC"); [108, 134].forEach((x) => box(x, 109, 4, 17, "#83603F")); } }
        const w = cl((t - CP) / (CE - CP)); if (t > TK + 0.2) { skc(K, n[0], n[1], CW, CH, w > 0.02 ? ST[1] : "", 3, w); if (hung && Math.floor(t * 3) % 3 === 0) glint(K, HR[0] - 5, HR[1] - 12); }
        /* the line that is being copied, marked on the first card */
        skc(K, c[0], c[1], CW, CH, ST[1], 3, 1); if (home && Math.floor(t * 3) % 3 === 1) glint(K, HL[0] - 5, HL[1] - 12); if (w > 0 && w < 1) { const i = Math.min(3, Math.floor(w * 4)), y = Math.round(c[1] - CH / 2) + (i ? 10 + i * 3 : 5); R(Math.round(c[0] - CW / 2) + (i ? 2 : 13), y - 1, i ? CW - 4 : CW - 15, 3, "#A9E8CB"); R(Math.round(c[0] - CW / 2) + (i ? 3 : 14), y, i ? CW - 7 : CW - 17, 1, "#3F8F5E"); }
        /* arms */
        const hold = t > TK + 0.3 && t < UP + 0.1; armW(K, ME, [L.x + 4, L.y + 47], [L.x + 4, L.y + 57]); armW(K, ME, [L.x + 32, L.y + 47], hold ? [63, G[1] + 14] : [L.x + 33, L.y + 57]);
        armW(K, WR, [Q.x + 32, Q.y + 47], [Q.x + 33, Q.y + 57]); if (w > 0 && w < 1) { const i = Math.min(3, Math.floor(w * 4)), f = w * 4 - i, x0 = N[0] - CW / 2, ly = N[1] - CH / 2 + (i ? 10 + i * 3 : 5), px = x0 + (i ? 3 + f * 22 : 14 + f * 12); seg1(K, [px + 1, ly], [px + 9, ly + 3], OUTL, 3); seg1(K, [px + 2, ly], [px + 9, ly + 3], "#FFCA54", 1); armW(K, WR, [Q.x + 4, Q.y + 47], [Math.max(px + 13, 128), ly + 6]); } else armW(K, WR, [Q.x + 4, Q.y + 47], t > TK + 0.4 && t < UP ? [139, 99] : [Q.x + 4, Q.y + 57]);
      }, (g) => {
        pl(g, 160, 40, "Gemini app", { size: 21, fill: "#BFF0D8" }); pl(g, 640, 40, "Gmail and Docs", { size: 21, fill: "#C9D7FF" }); const A = mpl(g, "no automatic sync", { size: 20, fill: "#FFE08C" }).g, B = mpl(g, "copy it by hand", { size: 20 }).g;
        return (t) => { popPut(A, t, T1 + 0.1, 402, 40); popPut(B, t, CP - 0.3, 402, 562); };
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
