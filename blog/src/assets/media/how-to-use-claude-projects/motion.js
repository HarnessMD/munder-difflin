/* Bright coded scenes for "How to use Claude projects". Vanilla JS, no library.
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
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; /* a hand held high goes up behind the head, so the arm never crosses the face */ if (!o.na) { if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR); }
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (o.apr) { R(cx - 7, foot - 18, 15, 12, "#FFFFFF"); R(cx - 7, foot - 7, 15, 1, "#D9DCE4"); R(cx - 4, foot - 12, 9, 1, "#D9DCE4"); } R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (o.na) return; if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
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
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  /* one arm of the agent alone, for work on top of a table */
  const limbR = (K, C, a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); const x = Math.round(b[0]), y = Math.round(b[1]); pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, C.l); };
  const FC = ["#6C8EF5", "#FFCA54", "#7FD8AE", "#B69CFF"], GB = "#C3CBD8";
  const spark = (K, x, y, c = "#FFCA54") => { K.R(x, y - 1, 1, 3, c); K.R(x - 1, y, 3, 1, c); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "How to use Claude projects", (K, t) => {
        const { R, P, box, rbox } = K, br = Math.sin((Math.PI * 2 * t) / 4), u = Math.round(br), FL = 92; hall(K, AW, AH, FL, "#DDF0FD", "#FBFDFF", "#CBE4F7");
        [[14, 40], [266, 40]].forEach(([x, w]) => { pane(K, x, 10, w, 40); R(x - 4, 50, w + 8, 3, "#DDB98D"); });
        /* the book, open on the floor: cover, page block, two pages */
        ell(K, 171, 146, 122, 5, SHD); poly(K, [[88, 92], [254, 92], [290, 150], [52, 150]], BLU); R(88, 93, 166, 1, "#A9BDFB");
        poly(K, [[63, 137], [171, 141], [279, 137], [281, 146], [171, 149], [61, 146]], "#E3E8F3"); [140, 143].forEach((y) => { seg1(K, [63, y], [171, y + 3], "#B8C2D6"); seg1(K, [171, y + 3], [280, y], "#B8C2D6"); });
        poly(K, [[95, 95], [171, 99], [171, 141], [63, 137]], "#FFFFFF"); poly(K, [[171, 99], [247, 95], [279, 137], [171, 141]], "#F6F9FF"); [[0, 0]].forEach(() => seg1(K, [171, 100], [171, 140], "#C9D2E4", 2));
        [[76, 131, 20], [73, 135, 14]].forEach(([x, y, w]) => R(x, y, w, 2, GB)); [[244, 131, 22], [250, 135, 16]].forEach(([x, y, w]) => R(x, y, w, 2, GB));
        /* the paper room that sprang up: two walls with a white cut edge and a fold in the middle */
        const top = 14 + u, L0 = [[99, 108], [99, 26 + u], [171, top], [171, 97]], R0 = [[171, 97], [171, top], [243, 26 + u], [243, 108]]; poly(K, L0, "#FFFFFF"); poly(K, R0, "#FFFFFF");
        poly(K, [[102, 104], [102, 29 + u], [169, 18 + u], [169, 94]], "#D6F4E6", null); poly(K, [[173, 94], [173, 18 + u], [240, 29 + u], [240, 104]], "#BFEBD7", null); seg1(K, [171, top], [171, 97], "#8FDDB8", 1);
        [[[99, 108], [171, 97], [171, 102], [104, 113]], [[171, 97], [243, 108], [238, 113], [171, 102]]].forEach((p) => poly(K, p, "#FFFFFF"));
        const sl = 0.165, wl = (x, y) => [x, y + u - (x - 99) * sl], wr = (x, y) => [x, y + u + (x - 171) * sl];
        /* the sheet of rules, pinned to the left wall */
        poly(K, [wl(110, 46), wl(142, 46), wl(142, 86), wl(110, 86)], "#FFFFFF"); [22, 24, 17, 22, 12].forEach((w, i) => seg1(K, wl(115, 57 + i * 6), wl(115 + w, 57 + i * 6), GB, 2)); { const p = wl(126, 48).map(Math.round); pxDisc(K, p[0], p[1], 3, OUTL); pxDisc(K, p[0], p[1], 2, "#FFCA54"); }
        /* the shelf full of folders on the right wall */
        [38, 62].forEach((y, j) => { for (let i = 0; i < 7; i++) { const x = 187 + i * 7, h = 14 - ((i * 3 + j * 2) % 4), a = wr(x, y), b = wr(x + 6, y); poly(K, [[a[0], a[1] - h], [b[0], b[1] - h], b, a], FC[(i + j * 2) % 4]); R(x + 2, a[1] - h + 3, 3, 3, "#FFFFFF"); } poly(K, [wr(183, y), wr(238, y), wr(238, y + 4), wr(183, y + 4)], "#FFFFFF"); });
        /* the desk, the lamp that is already on, the agent ready to start */
        const cx = 171, ft0 = 134, bob = Math.round((br + 1) * 0.5), DT = 119; robo(K, cx, ft0 - bob, SK, { na: 1, d: 0, up: 0 });
        const lit = 0.55 + 0.12 * br; poly(K, [[131, 105], [147, 105], [158, 119], [122, 119]], `rgba(255,224,120,${lit.toFixed(2)})`, null);
        box(120, DT, 104, 5, "#FFE9B8"); R(121, DT + 1, 102, 1, "#FFFFFF"); poly(K, [[125, DT + 4], [219, DT + 4], [219, 142], [125, 142]], "#FFFFFF"); poly(K, [[128, DT + 7], [216, DT + 7], [216, 139], [128, 139]], "#FFF3CC", null); [156, 188].forEach((x) => R(x, DT + 5, 1, 17, "#EBD199"));
        rbox(134, DT - 3, 11, 4, "#6C8EF5"); R(138, 104, 3, 13, OUTL); R(139, 104, 1, 13, "#A9BDFB"); poly(K, [[135, 95], [143, 95], [149, 105], [129, 105]], "#FFCA54"); R(135, 97, 3, 6, "#FFF3CC");
        rbox(160, DT - 2, 20, 4, "#FFFFFF"); limbR(K, SK, [cx - 9, ft0 - 15 - bob], [cx - 14, DT - 1]); const pn = [cx + 22, DT - 9 - bob]; limbR(K, SK, [cx + 9, ft0 - 15 - bob], pn);
        [[cx - 13, ft0 - 13 - bob], [cx + 12, ft0 - 18 - bob]].forEach(([x, y]) => R(x, y, 3, 3, "#FFFFFF")); seg1(K, [pn[0] - 3, pn[1] + 5], [pn[0] + 4, pn[1] - 11], OUTL, 4); seg1(K, [pn[0] - 2, pn[1] + 4], [pn[0] + 4, pn[1] - 10], "#FFCA54", 2); R(pn[0] - 3, pn[1] + 5, 2, 2, OUTL); pxDisc(K, pn[0], pn[1], 3, OUTL); pxDisc(K, pn[0], pn[1], 2, SK.l);
        /* the owner on their knees, one hand still on the cover */
        const n = "phyllis", x = 14, y = 72; ell(K, x + 18, 143, 24, 3, SHD); poly(K, [[88, 92], [52, 150], [47, 132], [80, 86]], "#8FA8F8"); fig(clip(K, 0, 0, AW, y + 52), n, x, y - bob, 1, 0); rbox(x + 1, y + 50, 34, 13, "#474A5E"); R(x + 18, y + 52, 1, 9, OUTL); rbox(x - 4, y + 59, 14, 7, "#5B6478"); smile(K, n, x, y - bob); R(x + 14, y + 29 - bob, 8, 2, "#FFFFFF");
        armW(K, n, [x + 5, y + 45 - bob], [x + 6, y + 53]); armW(K, n, [x + 31, y + 45 - bob], [60, 113]);
        [[92, 22], [252, 18], [82, 64], [258, 74], [150, 8], [204, 7]].forEach(([a, b], i) => { if ((Math.floor(t * 3) + i) % 3) spark(K, a, b); });
      });
    },
  };
  SC.boardgame = {
    dur: 15.2, still: 14.7,
    build(svg, api) {
      const L = { rules: "instructions: the rules", files: "files: look it up", chat: "chat: today's task" };
      const N = "kelly", X = 74, F = 88, PX = 146, PY = 34, CY = 102, A0 = 0.3, A1 = 1.1, TP = 1.2, B0 = 2, B1 = 2.7, OP = 2.9, C0 = 3.8, C1 = 4.3, C2 = 4.9, RU = 5.6, RE = 6.8, FO = 6.9, W0 = 7.4, W1 = 8.5, FB = 8.9, G0 = 9.1, G1 = 9.8, T1 = 10.2, T2 = 10.7, K0 = 10.7, K1 = 11.1, K2 = 11.6, D1 = 11.9, D2 = 12.5, AG = 12.7;
      const CARD = [131, 99], PILE = [156, 110], AWAY = [180, 98];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 122, "#FFF6DE", "#FFFDF6", "#F6E8C6"); K.vgrad(0, 0, SW, 118, "#E6F5FE", "#FCFEFF", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 117, "#D8EBF9");
        pane(K, 14, 6, 80, 40); R(10, 46, 88, 3, "#DDB98D"); R(52, 7, 2, 38, "#C29468"); poly(K, [[18, 49], [90, 49], [112, 76], [30, 76]], "rgba(255,244,200,0.55)", null);
        /* a card: x and y its middle */
        const card = (c, col) => { const x = Math.round(c[0]), y = Math.round(c[1]); rbox(x - 9, y - 6, 18, 13, "#FFFFFF"); R(x - 8, y - 5, 16, 3, col); R(x - 6, y, 11, 1, GB); R(x - 6, y + 3, 8, 1, GB); }, page = (c, k = 1) => { const x = Math.round(c[0]), y = Math.round(c[1]); rbox(x - 8, y - 6, 16, 13, "#FFFFFF"); [11, 9, 11, 6].forEach((w, i) => { const q = Math.round(w * cl(k * 4 - i)); if (q > 0) R(x - 6, y - 4 + i * 3, q, 1, i ? "#8E9AB4" : BLU); }); };
        /* where the hands are */
        const seqp = (s) => { let p = s[0][1]; for (let i = 0; i + 1 < s.length; i++) { const [a, u] = s[i], [b, v] = s[i + 1]; if (t >= a) { const k = mov(t, a, b); p = [lerp(u[0], v[0], k), lerp(u[1], v[1], k)]; } } return p; };
        const lr = [PX - 1, 92], rr0 = [PX + 38, 92], pl0 = [PILE[0] - 4, PILE[1] - 3];
        const pL = seqp([[0, lr], [C0 - 0.4, lr], [C0, pl0], [C1 - 0.3, pl0], [C2, [CARD[0] + 8, CARD[1] + 2]], [C2 + 0.2, [CARD[0] + 8, CARD[1] + 2]], [C2 + 0.6, lr], [G0, lr], [G1 - 0.2, [132, 82]], [G1, [132, 82]], [T1, [PX + 14, 92]], [T2 - 0.2, [PX + 14, 92]], [K0 + 0.1, [CARD[0] + 8, CARD[1] + 2]], [K1, [PX + 14, 94]], [K1 + 0.15, [PX + 14, 94]], [D1 - 0.2, pl0], [D1, pl0], [D2, [CARD[0] + 8, CARD[1] + 2]], [D2 + 0.2, [CARD[0] + 8, CARD[1] + 2]], [D2 + 0.6, lr], [99, lr]]);
        const pR = seqp([[0, rr0], [T1 - 0.3, rr0], [T1, [PX + 24, 93]], [T2, [AWAY[0] + 5, AWAY[1] - 1]], [K1 - 0.2, [PX + 24, 95]], [K1, [PX + 24, 95]], [K2, [AWAY[0] + 5, AWAY[1] + 1]], [K2 + 0.4, rr0], [99, rr0]]);
        const rul = (a) => { const k = (t - a) / (RE - RU), i = Math.min(3, Math.floor(k * 4)), f = k * 4 - i; return [29 + 18 * cl(f), 95 + i * 4]; };
        const aL0 = [X - 16, 86], again = t > AG + 0.3; let aL = seqp([[0, aL0], [RU - 0.4, aL0], [RU, rul(RU)], [99, rul(RU)]]); if (t > RU && t < RE) aL = rul(RU); else if (t >= RE && t < AG) aL = seqp([[RE, [53, 101]], [W0, [64, 94]], [99, [64, 94]]]); if (t > W0 && t < W1) { const k = ((t - W0) / (W1 - W0)) * 4, i = Math.min(3, Math.floor(k)); aL = [58 + 10 * (k - i), 92 + i * 3]; } if (t >= W1 && t < AG) aL = seqp([[W1, [66, 101]], [W1 + 0.4, aL0], [99, aL0]]); if (t >= AG) { const z = t < AG + 0.3 ? null : AG + 0.3; aL = z ? (t - z < RE - RU ? rul(z) : [53, 101]) : seqp([[AG, aL0], [AG + 0.3, rul(AG + 0.3).map((v, i) => [29, 95][i])], [99, [29, 95]]]); }
        const fold = [92, 71], fIn = [92, 84], aR0 = [X + 14, 84]; const aR = seqp([[0, aR0], [FO - 0.3, aR0], [FO, fIn], [FO + 0.35, fold], [FB - 0.4, fold], [FB, fIn], [FB + 0.05, fIn], [G0 + 0.15, [72, 93]], [G0 + 0.2, [72, 93]], [G1 - 0.2, [114, 79]], [G1, [114, 79]], [G1 + 0.5, aR0], [99, aR0]]);
        const out = t > FO && t < FB, busy = t > RU - 0.2 && t < RE || t > AG, cardSeen = (t > C2 - 0.2 && t < RU - 0.2) || (t > D1 + 0.3 && t < AG);
        /* the person who brings the tasks */
        fig(K, N, PX, PY + (t > G1 && t < G1 + 0.5 ? Math.round(Math.abs(Math.sin(((t - G1) / 0.5) * Math.PI * 2)) * 2) : 0), -1, 0); smile(K, N, PX, PY); 
        robo(K, X, F, SK, { na: 1, d: cardSeen ? 4 : busy ? -3 : out && t < W0 ? 3 : t > W0 && t < W1 ? -2 : t > G0 && t < T1 ? 3 : t < B0 ? -3 : 2, up: busy || cardSeen || (t > W0 && t < W1) ? -1 : 0, happy: t > G1 && t < D1 ? 1 : 0 });
        /* the round table */
        ell(K, 100, 137, 64, 4, SHD); rbox(90, 124, 21, 14, "#C29468"); ell(K, 100, CY + 5, 95, 27, OUTL); ell(K, 100, CY + 5, 94, 26, "#C29468"); ell(K, 100, CY, 95, 27, OUTL); ell(K, 100, CY, 94, 26, "#EBCFA3"); ell(K, 100, CY, 88, 23, "#F8E6C8");
        /* the sheet of rules, unrolled and taped down: once it lies there it never moves */
        { const k = mov(t, A0, A1), y1 = lerp(90, 114, k), q = (y) => lerp(26, 19, (y - 88) / 26); poly(K, [[26, 88], [55, 88], [q(y1) + 31, y1], [q(y1), y1]], "#FFFFFF"); [95, 99, 103, 107].forEach((y, i) => { if (y < y1 - 1) { R(q(y) + 4, y, 2, 2, BLU); R(q(y) + 8, y, [18, 15, 19, 13][i], 2, GB); } }); if (k < 1) { rbox(Math.round(q(y1)) - 2, Math.round(y1) - 2, 35, 6, "#EEF3FC"); R(Math.round(q(y1)), Math.round(y1) - 1, 31, 1, "#FFFFFF"); } if (t > TP) box(20, 86, 12, 5, "#FFE08C"); if (t > TP + 0.2) box(49, 86, 12, 5, "#FFE08C"); }
        /* the box of folders: once it stands there it never moves */
        if (t > B0) { const dy = Math.round((1 - mov(t, B0, B1)) * 70), o = mov(t, OP, OP + 0.3), bx = 83, by = 93 + dy; if (o > 0.4) { const h = Math.round(11 * o); rbox(bx + 1, by - 6 - h, 32, h + 2, "#A9BDFB"); R(bx + 3, by - 5 - h, 28, 1, "#DCE5FF"); } if (o > 0.6) { const up = Math.round((1 - pop(t, OP + 0.15)) * 7); FC.forEach((c, i) => { if (i === 1 && out) return; const x = bx + 3 + i * 7; rbox(x, by - 9 + up + (i % 2), 8, 14, c); rbox(x + 1, by - 12 + up + (i % 2), 5, 4, c); }); } if (o < 0.4) { rbox(bx - 1, by - 4, 36, 6, "#A9BDFB"); } rbox(bx, by, 34, 20, BLU); R(bx + 1, by + 1, 32, 1, "#A9BDFB"); rbox(bx + 9, by + 7, 16, 7, "#FFFFFF"); R(bx + 12, by + 10, 10, 1, GB); }
        /* the pile of tasks, the finished page */
        [0, 1, 2].forEach((i) => { rbox(PILE[0] - 9, PILE[1] - 2 - i * 2, 18, 11, "#A9BDFB"); }); R(PILE[0] - 6, PILE[1] - 3, 12, 5, "#DCE5FF");
        const p2 = t > T2 ? AWAY : t > T1 ? [pR[0] - 5, pR[1] + 1] : t > G1 ? [pL[0] + 5, pL[1] + 1] : t > G0 + 0.15 ? [aR[0] + 6, aR[1]] : [65, 97];
        const c1 = t > K2 ? [AWAY[0] - 1, AWAY[1] + 6] : t > K1 + 0.05 ? [pR[0] - 6, pR[1] + 2] : t > K0 + 0.1 ? [pL[0] - 8, pL[1] - 2] : t > C2 ? CARD : t > C0 ? [pL[0] - 8, pL[1] - 2] : null, c2 = t > D2 ? CARD : t > D1 ? [pL[0] - 8, pL[1] - 2] : null;
        if (t > W0 && t < G1 + 0.05) page(p2, t < W1 ? (t - W0) / (W1 - W0) : 1); if (t >= G1 + 0.05) page(p2); if (t > AG) { page([65, 97], 0); } if (c1) card(c1, "#FFCA54"); if (c2) card(c2, "#B69CFF");
        if (out) { const c = aR; rbox(c[0] - 1, c[1] - 11, 13, 14, FC[1]); rbox(c[0], c[1] - 14, 6, 4, FC[1]); R(c[0] + 2, c[1] - 7, 7, 1, "#FFF3CC"); }
        /* the arms on top */
        limbR(K, SK, [X - 9, F - 15], aL); limbR(K, SK, [X + 9, F - 15], aR); if (t > W0 && t < W1) { seg1(K, [aL[0], aL[1] - 1], [aL[0] + 3, aL[1] - 9], OUTL, 3); seg1(K, [aL[0], aL[1] - 1], [aL[0] + 3, aL[1] - 9], "#FFCA54", 1); }
        armW(K, N, [PX + 5, PY + 45], pL); armW(K, N, [PX + 31, PY + 45], pR);
      }, (g) => {
        const A = mpl(g, L.rules, { size: 17, fill: MNL }).g, B = mpl(g, L.files, { size: 17, fill: "#DCE5FF" }).g, C = mpl(g, L.chat, { size: 17, fill: PYL }).g;
        return (t) => { popPut(A, t, TP + 0.35, 134, 570); popPut(B, t, OP + 0.45, 364, 570); if (t < K0) popPut(C, t, C2 + 0.05, 572, 570); else if (t < D2) { const k = 1 - mov(t, K0, K0 + 0.25); see(C, k > 0.05 ? 1 : 0); put(C, 572, 570, k || 0.01, k || 0.01); } else popPut(C, t, D2 + 0.05, 572, 570); };
      });
    },
  };
  /* a yellow star */
  const star = (K, x, y, r) => { const p = [...Array(10)].map((_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.48 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }); poly(K, p, "#FFCA54"); };
  const QM = [".####.", "##..##", "....##", "...##.", "..##..", "..##..", "......", "..##..", "..##.."];
  SC.magician = {
    dur: 14.6, still: 13.9,
    build(svg, api) {
      const L = { q: "a question no file answers", no: "not known" };
      const N = "oscar", F = 104, X = 122, HX = 168, BX = 88, PX = 8, PY = 86, Q0 = 0.2, LK = 1.5, U0 = 2.7, U1 = 3.3, U2 = 4.7, U3 = 5.2, W0 = 5.6, E0 = 6, E1 = 6.5, RC = 6.9, RS = 7.3, PD = 8.3, PE = 8.9, L0 = 9.2, L1 = 9.9, CD = 10.4, PP = 11.1, CLP = 11.6, S0 = 12, S1 = 12.6;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 104, "#D9EDFC", "#EDF7FF", 6);
        /* the curtain, pale blue, with a wavy top */
        for (let x = 0; x < SW; x += 12) { R(x, 0, 5, 104, "#CBE3F7"); R(x + 5, 0, 1, 104, "#B4D5F0"); R(x + 9, 0, 2, 104, "#F6FBFF"); } ell(K, X, 58, 54, 48, "rgba(255,250,225,0.65)"); for (let x = -4; x < SW; x += 24) { pxDisc(K, x + 12, 5, 13, OUTL); } for (let x = -4; x < SW; x += 24) { pxDisc(K, x + 12, 5, 12, "#8FC3F7"); pxDisc(K, x + 9, 3, 6, "#B9DBFB"); } R(0, 0, SW, 7, "#8FC3F7"); R(0, 6, SW, 2, "#FFCA54"); R(0, 8, SW, 1, OUTL);
        /* the stage and the hall in front of it */
        box(-2, 104, 204, 23, "#EBCFA3"); R(0, 105, SW, 3, "#F8E6C8"); for (let x = 16; x < SW; x += 26) R(x, 109, 1, 17, "#D3B483"); R(0, 127, SW, 23, "#EAF1F8"); R(0, 127, SW, 1, "#C9D6E4"); R(0, 138, SW, 1, "#D5E0EC");
        /* the file box, looked into, turned over, put back */
        const lift = mov(t, U0, U1) * (1 - mov(t, U2, U3)), fl = mov(t, U1 - 0.2, U1 + 0.3) * (1 - mov(t, U2 - 0.3, U2 + 0.1)), shake = t > U1 + 0.3 && t < U2 - 0.4 ? Math.round(Math.sin(t * 24) * 1.4) : 0, bc = [BX + 1, F - 11 - lift * 42 + shake];
        /* the hat, with ears that come and go */
        const wb = t > W0 && t < RC ? Math.round(Math.sin(t * 20)) : 0, ear = mov(t, E0, E1) * (1 - mov(t, PD, PE)), hx = HX + wb, hy = 72; ell(K, HX, F, 18, 2, SHD); /* the wand leans on it */ seg1(K, [HX + 27, F - 2], [HX + 15, F - 27], OUTL, 5); seg1(K, [HX + 27, F - 2], [HX + 15, F - 27], "#474A5E", 3); seg1(K, [HX + 27, F - 2], [HX + 25, F - 6], "#FFFFFF", 3); seg1(K, [HX + 17, F - 23], [HX + 15, F - 27], "#FFFFFF", 3); poly(K, [[hx - 12, hy], [hx + 12, hy], [hx + 11, hy + 12], [hx + 13, F], [hx - 13, F], [hx - 11, hy + 12]], "#4F5A9C"); R(hx - 10, hy + 13, 2, 16, "#8A94D2"); R(hx - 11, hy + 5, 23, 6, "#FFCA54"); R(hx - 11, hy + 5, 23, 1, "#FFE08C"); ell(K, hx, hy, 19, 3, OUTL); ell(K, hx, hy, 18, 2, "#7480C4"); ell(K, hx, hy, 12, 1, OUTL);
        if (ear > 0.02) { const Q = clip(K, 0, 0, SW, hy + 1), h = Math.round(20 * ear), tw = Math.round(Math.sin(t * 9) * (t < RC ? 1 : 0)); [[-8, tw], [2, -tw]].forEach(([d, s]) => { rbox2(Q, hx + d + s, hy + 1 - h, 7, 24, "#FFFFFF"); Q.R(hx + d + s + 3, hy + 5 - h, 2, 15, "#F8CBD6"); }); }
        /* the agent */
        const sh = t > RS && t < PD, push = t >= PD && t < L0 - 0.15, eh = [HX - 6, lerp(hy - 18, hy - 1, mov(t, PD, PE))], rest = [X + 14, F - 9];
        let aR = rest, aL; if (t > RC && t < RS) { const k = mov(t, RC, RS); aR = [lerp(rest[0], HX - 19, k), lerp(rest[1], hy - 12, k)]; } else if (sh) aR = [HX - 19, hy - 12 + (Math.floor(t * 5) % 2 && t < RS + 0.5 ? 1 : 0)]; else if (push) { const k = mov(t, PD - 0.01, PD + 0.2); aR = [lerp(HX - 19, eh[0], k), lerp(hy - 12, eh[1] - 1, k)]; } 
        const lid = t > L0, lk = mov(t, L0, L1), lc = lid ? [lerp(X + 16, HX, lk), lerp(F - 14, hy - 3, lk) - Math.sin(lk * Math.PI) * 14] : null; if (t >= L0 - 0.15 && t < CD - 0.1) { const k = mov(t, L1 + 0.1, CD - 0.1); aR = t < L0 ? [lerp(eh[0], X + 12, mov(t, L0 - 0.15, L0)), lerp(eh[1], F - 12, mov(t, L0 - 0.15, L0))] : t < L1 + 0.1 ? [lc[0] - 8 - 4 * lk, lc[1] - 3] : [lerp(HX - 12, rest[0], k), lerp(hy - 6, rest[1], k)]; }
        const cu = mov(t, CD - 0.1, CD + 0.3); if (t >= CD - 0.1) { aR = [lerp(rest[0], X + 21, cu), lerp(rest[1], F - 60, cu)]; aL = [lerp(X - 13, X - 21, cu), lerp(F - 8, F - 60, cu)]; }
        if (lift > 0) aL = [bc[0] + 10, bc[1] + 4]; else if (t > LK && t < U0) aL = [BX + 16, F - 21];
        const nod = t > S1 && t < S1 + 0.5 ? Math.round(Math.abs(Math.sin(((t - S1) / 0.5) * Math.PI * 2)) * 2) : 0;
        if (cu > 0.6) { rbox(X - 25, F - 77, 51, 19, "#FFF3CC"); R(X - 24, F - 76, 49, 1, "#FFFFFF"); }
        ell(K, X, F + 1, 14, 1, SHD); robo(K, X, F + nod, SK, { d: t < LK ? -3 : t < U3 ? -4 : t < L1 + 0.2 ? 4 : t > PP ? -2 : 0, up: t > U1 && t < U2 ? 2 : t > LK && t < U0 ? -2 : t > RC && t < L1 ? 1 : 0, unsure: t > U1 + 0.7 && t < U2 || t > RS && t < PD, happy: t > S1 ? 1 : 0, aL, aR });
        /* the box on top, so that the hand holds its side */
        { ell(K, BX + 1, F, 15, 1, SHD); const x = Math.round(bc[0]), y = Math.round(bc[1]), dn = fl > 0.5, sq = Math.abs(Math.cos(fl * Math.PI)), h = Math.max(4, Math.round(22 * sq)), y0 = y - Math.round(h / 2); rbox(x - 14, y0, 29, h, BLU); if (h > 12) { if (dn) { R(x - 12, y0 + h - 4, 25, 3, "#3E57B0"); rbox(x - 7, y0 + 5, 15, 7, "#FFFFFF"); R(x - 4, y0 + 8, 9, 1, GB); } else { R(x - 12, y0 + 1, 25, 3, "#3E57B0"); rbox(x - 7, y0 + 9, 15, 7, "#FFFFFF"); R(x - 4, y0 + 12, 9, 1, GB); } } if (aL && (lift > 0 || (t > LK && t < U0))) { const q = aL.map(Math.round); pxDisc(K, q[0], q[1], 3, OUTL); pxDisc(K, q[0], q[1], 2, SK.l); }
          if (t > U1 + 0.4 && t < U2) [[-7, 0], [5, 2], [0, 5]].forEach(([a, b], i) => { const q = ((t - U1 - 0.4) * 0.9 + i * 0.3) % 1; R(x + a + Math.round(Math.sin(q * 6 + i) * 2), y + 14 + Math.round(q * 14) + b, 1, 1, "#9FB4CC"); }); }
        if (lid) { const [x, y] = lc.map(Math.round); ell(K, x, y, 18, 3, OUTL); ell(K, x, y, 17, 2, MNT); R(x - 12, y - 1, 16, 1, "#D3F6E5"); pxDisc(K, x, y - 4, 3, OUTL); pxDisc(K, x, y - 4, 2, "#FFCA54"); if (t < L1 + 0.1) { const q = aR.map(Math.round); pxDisc(K, q[0], q[1], 3, OUTL); pxDisc(K, q[0], q[1], 2, SK.l); } }
        if (push) { const q = aR.map(Math.round); pxDisc(K, q[0], q[1], 3, OUTL); pxDisc(K, q[0], q[1], 2, SK.l); }
        /* the star */
        if (t > S0) { const k = mov(t, S0, S1); star(K, lerp(PX + 24, X, k), lerp(PY + 40, F - 12 + nod, k) - Math.sin(k * Math.PI) * 26, 6); }
        /* the person in the front row */
        const up = mov(t, Q0, Q0 + 0.4) * (1 - mov(t, PP, PP + 0.35)), cp = t > CLP, y = PY + (cp && Math.floor(t * 5) % 2 && t < S1 + 0.4 ? -1 : 0); fig(K, N, PX, y, 1, t > CD ? 1 : 0); if (cp || t < U0) smile(K, N, PX, y);
        const qp = [lerp(52, 55, 1 - up), lerp(116, 97, up)], qk = t > PP + 0.35; { const x = qk ? 57 : Math.round(qp[0]), yy = qk ? 116 : Math.round(qp[1]); if (t > Q0) { rbox(x - 9, yy - 11, 19, 22, "#FFFFFF"); QM.forEach((r, j) => { for (let i = 0; i < 6; i++) if (r[i] === "#") P(x - 3 + i, yy - 5 + j, BLU); }); } if (!qk && t > Q0) armW(K, N, [PX + 31, y + 45], [x - 5, yy + 13]); }
        if (!cp) armW(K, N, [PX + 5, y + 45], [PX + 3, y + 55]); else { const o = t < S1 + 0.6 && Math.floor(t * 5) % 2 ? 4 : 0; armW(K, N, [PX + 5, y + 45], [PX + 14 - o, y + 53]); armW(K, N, [PX + 31, y + 45], [PX + 22 + o, y + 53]); if (o) [[8, 46], [28, 46], [18, 43]].forEach(([a, b]) => R(PX + a, y + b, 1, 2, "#FFCA54")); } if (qk && !cp) armW(K, N, [PX + 31, y + 45], [PX + 35, y + 54]);
      }, (g) => {
        const A = mpl(g, L.q, { size: 17, fill: PYL }).g, B = mpl(g, L.no, { size: 25, fill: "#FFFFFF" }).g;
        return (t) => { popPut(A, t, Q0 + 0.5, 146, 306); popPut(B, t, CD + 0.2, X * 4 + 2, (F - 67.5) * 4); };
      });
    },
  };
  const rbox2 = (K, x, y, w, h, c) => { K.R(x + 2, y, w - 4, h, OUTL); K.R(x + 1, y + 1, w - 2, h - 1, OUTL); K.R(x, y + 3, w, h - 3, OUTL); K.R(x + 2, y + 1, w - 4, h - 1, c); K.R(x + 1, y + 3, w - 2, h - 3, c); };
  SC.choir = {
    dur: 14.2, still: 6.7,
    build(svg, api) {
      const L = { old: "old price list", neu: "new price list", rep: "replace the old file" };
      const N = "pam", F = 112, A1 = 34, A2 = 80, PY = 77, PX = 112, E0 = 2.6, E1 = 4.6, G0 = 5.2, G1 = 5.7, T0 = 7, T1 = 7.7, B1 = 8.3, H0 = 8.7, H1 = 9.3, SG = 9.8, SE = 11.4;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 122, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        /* the open window */
        box(150, 8, 46, 46, "#C29468"); K.vgrad(153, 11, 40, 40, "#BFE6FB", "#F3FBFF", 6); pxDisc(K, 162, 19, 4, "#FFE9A0"); box(146, 54, 54, 4, "#DDB98D"); poly(K, [[153, 10], [146, 5], [146, 58], [153, 52]], "#EAF6FF");
        /* the plant: it bends away from the noise */
        const noisy = t < T0, bend = noisy ? mov(t, 0.8, 1.6) * (1 + 0.12 * Math.sin(t * 9)) : 1 - mov(t, SG + 0.2, SE), pt = (k) => [176 + bend * 13 * k * k, 126 - 36 * k + bend * 9 * k * k]; ell(K, 176, 143, 11, 2, SHD);
        for (let q = 0; q < 2; q++) for (let i = 0; i < 14; i++) seg1(K, pt(i / 14), pt((i + 1) / 14), q ? "#5FC296" : OUTL, q ? 2 : 4); [[0.45, -7], [0.55, 6], [0.75, -7], [0.85, 6], [1, 0]].forEach(([k, d], i) => { const c = pt(k); ell(K, Math.round(c[0] + d), Math.round(c[1] - (i === 4 ? 4 : 1)), i === 4 ? 6 : 6, i === 4 ? 7 : 4, OUTL); }); [[0.45, -7], [0.55, 6], [0.75, -7], [0.85, 6], [1, 0]].forEach(([k, d], i) => { const c = pt(k), x = Math.round(c[0] + d), y = Math.round(c[1] - (i === 4 ? 4 : 1)); ell(K, x, y, 5, i === 4 ? 6 : 3, i % 2 ? "#7FD8AE" : "#8FDDB8"); R(x - 2, y - 1, 3, 1, "#D3F6E5"); });
        poly(K, [[167, 125], [185, 125], [182, 142], [170, 142]], "#A9BDFB"); box(165, 122, 23, 5, "#DCE5FF");
        /* the step */
        ell(K, 57, 134, 56, 2, SHD); box(4, F, 106, 21, "#DDB98D"); R(5, F + 1, 104, 2, "#F2DDBD");
        /* sheets */
        const sheet = (c, neu) => { const x = Math.round(c[0]), y = Math.round(c[1]); rbox(x - 10, y - 8, 21, 17, neu ? "#FFFFFF" : "#F2E7C9"); R(x - 9, y - 7, 19, 3, neu ? "#7FD8AE" : "#B9BECA"); [0, 1, 2].forEach((i) => { R(x - 7, y - 2 + i * 3, 8, 1, neu ? GB : "#C9B98C"); R(x + 4, y - 2 + i * 3, 4, 1, neu ? "#5FC296" : "#A9A08A"); }); if (!neu) poly(K, [[x + 5, y + 8], [x + 10, y + 3], [x + 10, y + 8]], "#D8CBA4"); };
        const sing = (t > 0.4 && t < G1 + 0.6) || t > SG, beat = Math.floor(t * 4) % 2, sway = t > SG ? Math.round(Math.sin((t - SG) * 3) * 1) : 0, own = t < T0 ? 0 : t < H1 ? null : 1;
        const face = (cx, o) => { robo(K, cx, F, o.C, { d: o.d || 0, happy: o.h, aL: [cx - 12, F - 11], aR: [cx + 12, F - 11] }); if (sing) { R(cx - 4 + (o.d || 0), F - 28, 9, 4, "#FFFFFF"); rbox(cx - 3 + (o.d || 0), F - 29 + (beat ^ o.i ? 1 : 0), 7, beat ^ o.i ? 5 : 7, "#4A3B52"); R(cx - 1 + (o.d || 0), F - 25, 3, 1, "#F4B6C6"); } };
        const calm = t > SG; face(A1 + sway, { C: SK, h: calm || (sing && !calm), i: 0 }); face(A2 + sway, { C: LI, h: calm || (sing && !calm), d: !sing ? 3 : 0, i: 1 }); sheet([A1 + sway, F - 11], 1); if (own === 1) sheet([A2 + sway, F - 11], 1); if (own === 0) sheet([A2, F - 11], 0);
        [A1 + sway, A2 + sway].forEach((x, i) => { const C = i ? LI : SK; [-12, 12].forEach((d) => { if (i && own === null && d) { } pxDisc(K, x + d, F - 11, 3, OUTL); pxDisc(K, x + d, F - 11, 2, C.l); }); });
        /* the voices */
        const wire = (pts, c, k0, k1, w = 2) => { const a = Math.floor(pts.length * k0), b = Math.floor(pts.length * k1); for (let i = a; i < b; i++) R(Math.round(pts[i][0]) - 1, Math.round(pts[i][1]) - 1, w + 2, w + 2, OUTL); for (let i = a; i < b; i++) R(Math.round(pts[i][0]), Math.round(pts[i][1]), w, w, c); };
        const calm2 = t > SG, wav = (pts, amp, f, ph) => pts.map((p, i) => { const q = pts[Math.min(pts.length - 1, i + 2)], o = pts[Math.max(0, i - 2)], dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1, s = Math.sin(i * f - t * 7 + ph) * amp * cl(i / 14) * (calm2 ? 1 : 1 - 0.8 * cl((i / pts.length - 0.35) * 5)); return [p[0] - (dy / l) * s, p[1] + (dx / l) * s]; });
        const m1 = [A1 + 4, F - 26], m2 = [A2 + 4, F - 26];
        if (t < T0 + 0.7) { const KC = [122, 35], knot = (a0, r1, r2, ph, n) => [...Array(n)].map((_, i) => { const a = a0 + (i / n) * Math.PI * 2.6; return [KC[0] + Math.sin(a * 1.5 + ph) * r1, KC[1] + Math.sin(a * 2 + ph) * r2]; }), n1 = knot(3.6, 20, 17, 0.2, 12), n2 = knot(3.2, 18, 19, 1.9, 12);
          const g1 = spline([m1, [52, F - 28], [57, 72], [62, 46], [84, 26], [104, 44], ...n1]), g2 = spline([m2, [98, F - 28], [103, 72], [98, 54], [90, 40], [102, 24], ...n2]); const k1 = mov(t, 0.4, 2.2), k0 = t > T0 ? mov(t, T0, T0 + 0.7) : 0, live = t < G1 + 0.6 ? 1.6 : 0.8; const a = wav(g1, live, 0.35, 0), b = wav(g2, live, 0.3, 2), cut = (p, c, z) => wire(p, c, z[0], z[1]);
          [[0, 0.25], [0.25, 0.5], [0.5, 0.75], [0.75, 1]].forEach(([u, v], i) => { const z = [Math.max(u, k0), Math.min(v, k1)]; if (z[1] > z[0]) { if (i % 2) { cut(a, "#FFCA54", z); cut(b, "#B8C0CE", z); } else { cut(b, "#B8C0CE", z); cut(a, "#FFCA54", z); } } }); if (k1 >= 1 && t < G1 + 0.6 && beat) [[104, 16], [154, 24], [150, 58], [106, 60]].forEach(([x, y]) => { R(x, y, 2, 2, "#FFCA54"); }); }
        if (t > SG) { const s1 = spline([m1, [52, F - 28], [58, 70], [70, 46], [96, 32], [140, 27], [191, 26]]), s2 = spline([m2, [98, F - 28], [103, 70], [109, 54], [130, 41], [168, 37], [191, 37]]), k = mov(t, SG, SE); wire(wav(s1, 1.2, 0.12, 0), "#7FD8AE", 0, k, 3); wire(wav(s2, 1.2, 0.12, 0), "#7FD8AE", 0, k, 3); }
        /* the person */
        const wk = t > E0 && t < E1, px = Math.round(t < E0 ? 210 : lerp(210, PX, mov(t, E0, E1))), y = PY + (wk && Math.floor(t * 7) % 2 ? -1 : 0), le = 1 - mov(t, G0, G1), re = 1 - mov(t, T0 + 0.1, T0 + 0.5);
        
        if (t > E0) { ell(K, px + 18, 141, 16, 2, SHD); const lr = [px + 2, y + 55], rr0 = [px + 34, y + 55]; fig(K, N, px, y, t < T0 ? -1 : t < B1 ? 1 : t < SG ? -1 : 1, t > SG ? 1 : 0); if (t > H1) smile(K, N, px, y); else if (t < G0) { R(px + 10, y + 25, 16, 7, tint(N, 8, 10)); R(px + 13, y + 28, 10, 2, "#9E5650"); }
          const el0 = [px - 1, y + 20], er0 = [px + 36, y + 20], S = [A2 + 12, F - 9];
          /* right arm: over the ear, then it takes the old sheet and drops it behind */
          const oldAt = t >= T0 && t < B1 ? [lerp(A2, PX + 28, mov(t, T0, T1)) + 0, lerp(F - 11, 126, mov(t, T0, T1))] : null;
          if (re > 0.02) arm2(K, N, [px + 31, y + 45], [lerp(px + 36, px + 42, re), lerp(y + 50, y + 34, re)], [lerp(rr0[0], er0[0], re), lerp(rr0[1], er0[1], re)]); else armW(K, N, [px + 31, y + 45], rr0);
          if (oldAt && t > T1) { const k = mov(t, T1, T1 + 0.3); if (t < T1 + 0.35) sheet([lerp(oldAt[0], PX + 38, k), lerp(126, 130, k)], 0); } if (t >= T1 + 0.35) { const c = [px + 39, y + 57 + (t < B1 ? Math.floor(t * 12) % 2 : 0)], q = Math.round(lerp(8, 5, mov(t, T1 + 0.35, B1))); pxDisc(K, c[0], c[1], q + 1, OUTL); pxDisc(K, c[0], c[1], q, "#F2E7C9"); [[-2, -2, 3], [0, 1, 4], [-3, 2, 2], [2, -1, 2]].forEach(([a, b, w]) => R(c[0] + a, c[1] + b, w, 1, "#C9B98C")); hand(K, N, [px + 35, y + 53]); } 
          let lh = lr; if (le > 0.02) lh = [lerp(S[0], el0[0], le), lerp(S[1], el0[1], le)]; else if (t < T0) lh = S; else if (t < T1) lh = [oldAt[0] + 10, oldAt[1] + 1]; else if (t < T1 + 0.3) lh = [lerp(PX + 24, lr[0], mov(t, T1, T1 + 0.3)), 127]; else if (t > H0 - 0.3 && t < H1 + 0.3) { const k = mov(t, H0, H1), z = mov(t, H1, H1 + 0.3); lh = [lerp(lerp(px + 6, S[0] + 1, k), lr[0], z), lerp(lerp(y + 53, S[1], k), lr[1], z)]; if (t > H0 - 0.05 && t < H1) sheet([lh[0] - 10, lh[1] - 1], 1); }
          if (oldAt && t <= T1) sheet(oldAt, 0);
          if (le > 0.02) arm2(K, N, [px + 5, y + 45], [lerp(px - 2, px - 6, le), lerp(y + 48, y + 34, le)], lh); else armW(K, N, [px + 5, y + 45], lh); }
        if (own === null && t > H0) { [-12, 12].forEach((d) => { pxDisc(K, A2 + d, F - 11, 3, OUTL); pxDisc(K, A2 + d, F - 11, 2, LI.l); }); }
      }, (g) => {
        const A = mpl(g, L.neu, { size: 17, fill: MNL }).g, B = mpl(g, L.old, { size: 17, fill: "#E8EBF2" }).g, C = mpl(g, L.rep, { size: 18, fill: PYL }).g;
        return (t) => { const ax = lerp(A1 * 4, ((A1 + A2) / 2) * 4, mov(t, H1, H1 + 0.5)); popPut(A, t, 0.7, ax, 492); if (t < T0) popPut(B, t, 0.9, A2 * 4, 492); else { const k = 1 - mov(t, T0, T0 + 0.25); see(B, k > 0.05 ? 1 : 0); put(B, A2 * 4, 492, k || 0.01, k || 0.01); } popPut(C, t, G1, 562, 270); };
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
