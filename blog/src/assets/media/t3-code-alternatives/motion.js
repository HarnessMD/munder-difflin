/* Bright coded scenes for "T3 Code Alternatives". Vanilla JS, no library.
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
  const lawn = (K, W, H, h, sx = 40) => { K.vgrad(0, 0, W, h, "#C6E9FF", "#F6FCFF", 6); sunC(K, sx, 18, 9); [[W * 0.2, 60, 12], [W * 0.62, 80, 15], [W * 0.95, 50, 11]].forEach(([x, a, b]) => ell(K, Math.round(x), h + 3, a, b, "#D5F2DF")); K.R(0, h, W, H - h, "#C6EED2"); K.R(0, h, W, 1, "#A9DDBB"); for (let i = 0; i < W * (H - h) / 420; i++) { const x = (i * 67 + 13) % W, y = h + 6 + ((i * 37) % Math.max(1, H - h - 8)); K.R(x, y, 1, 2, "#A3DAB6"); K.R(x + 2, y - 1, 1, 3, "#A3DAB6"); } };
  /* the office cat, walking. x is the middle of its body, k the way it goes, s the step */
  const catW = (K, x, f, k = 1, o = {}) => { x = Math.round(x); f = Math.round(f); const { s = 0, wide = 0, up = 0, d = 0, paw = 0 } = o, C = CATC, T = spline([[x - k * 10, f - 12], [x - k * 17, f - 14], [x - k * 18, f - 22], [x - k * 14, f - 26]]); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 5) % 3 === 2 ? C.s : C.b));
    [[-9, 0], [-4, 1], [4, 1], [9, 0]].forEach(([a, q], i) => { const l = s && Math.floor(s) % 2 === q ? 2 : paw && i === 3 ? paw : 0; K.rbox(x + k * a - 2, f - 7 - l, 5, 7, i % 3 ? C.s : C.b); K.R(x + k * a - 1, f - 3 - l, 3, 2, C.w); });
    lump(K, [[x, f - 11, 12, 5]], C.b); [-6, -1, 4].forEach((a) => K.R(x + a, f - 16, 2, 5, C.s)); const hx = x + k * 12, hy = f - 18 - up; [-1, 1].forEach((q) => poly(K, [[hx + q * 8, hy - 3], [hx + q * 7, hy - 12], [hx + q * 2, hy - 7]], C.b)); lump(K, [[hx, hy, 9, 7]], C.b); [-3, 0, 3].forEach((a) => K.R(hx + a, hy - 7, 1, 3, C.s)); ell(K, hx + d, hy + 4, 4, 2, C.w); K.R(hx - 1 + d, hy + 2, 2, 1, C.n); [-5, 3].forEach((a) => { if (wide) { K.R(hx + a + d - 1, hy - 3, 4, 4, "#FFFFFF"); K.R(hx + a + d, hy - 2, 2, 3, OUTL); } else { K.R(hx + a + d - 1, hy - 1, 4, 1, OUTL); K.R(hx + a + d, hy, 2, 2, OUTL); } }); };
  /* an agent of any size, with lines as thin as everywhere: s 1 is 27 wide and 47 high */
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
  /* one hand of such an agent, on top of what it holds */
  const paw1 = (K, h, s, C = SK) => { const q = Math.max(2, Math.round(3 * s)); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q - 1, C.l); };
  /* one arm of such an agent, drawn by hand */
  const armB = (K, cx, f, s, k, e, h, C = SK) => { const r = (v) => Math.round(v * s), w1 = Math.max(1, r(3)), q = [Math.round(cx) + k * r(9), Math.round(f) - r(15)]; [[OUTL, w1 + 2], [C.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); paw1(K, h, s, C); };
  /* a label that pops up, hidden while it is still a dot; off lets it go again */
  const popQ = (g, t, a, x, y, off = 1e9) => { const k = t < off ? pop(t, a) : 1 - cl((t - off) / 0.25); see(g, k > 0.25 ? 1 : 0); put(g, x * 4, y * 4, k || 0.01, k || 0.01); };
  wear("phyM", "phyllis", { 13: "#A9C6F0", 14: "#DCEEFF", 15: "#7FA6E0" });
  /* the apron of the shop owner, over the clothes */
  const apron = (K, x, y, c = "#FFFFFF") => { x = Math.round(x); y = Math.round(y); seg1(K, [x + 12, y + 41], [x + 12, y + 47], OUTL, 3); seg1(K, [x + 24, y + 41], [x + 24, y + 47], OUTL, 3); seg1(K, [x + 12, y + 41], [x + 12, y + 47], c, 1); seg1(K, [x + 24, y + 41], [x + 24, y + 47], c, 1); K.rbox(x + 8, y + 46, 21, 20, c); K.R(x + 9, y + 47, 19, 1, "#FFFFFF"); K.rbox(x + 12, y + 55, 13, 6, "#7FD8AE"); };
  /* a little shop front on wheels: (x, f) is the lower left corner of the wall, w wide and h high, all in lines and flat colors */
  const stripes = (K, x, y, w, h, a, b, n) => { const s = w / n; for (let i = 0; i < n; i++) K.rbox(Math.round(x + i * s), y, Math.round(x + (i + 1) * s) - Math.round(x + i * s) + 1, h, i % 2 ? b : a); for (let i = 0; i < n; i++) ell(K, Math.round(x + (i + 0.5) * s), y + h - 1, Math.round(s / 2) - 1, 2, i % 2 ? b : a); };
  const ring = (K, cx, cy, r, w, c) => { for (let y = -r; y <= r; y++) { const a = Math.round(Math.sqrt(Math.max(0, (r + 0.4) ** 2 - y * y))), q = r - w, b = Math.abs(y) > q ? -1 : Math.round(Math.sqrt(Math.max(0, (q + 0.4) ** 2 - y * y))); if (b < 0) K.R(cx - a, cy + y, a * 2 + 1, 1, c); else { K.R(cx - a, cy + y, a - b, 1, c); K.R(cx + b + 1, cy + y, a - b, 1, c); } } };
  /* a path of key times: [time, a, b, ..], eased between them */
  const kfE = (t, q) => { if (t <= q[0][0]) return q[0].slice(1); for (let i = 0; i + 1 < q.length; i++) if (t < q[i + 1][0]) { const u = io(run1(t, q[i][0], q[i + 1][0])); return q[i].slice(1).map((v, j) => lerp(v, q[i + 1][j + 1], u)); } return q[q.length - 1].slice(1); };
  const goesK = (t, q) => { for (let i = 0; i + 1 < q.length; i++) if (t >= q[i][0] && t < q[i + 1][0]) return Math.abs(q[i][1] - q[i + 1][1]) + Math.abs(q[i][2] - q[i + 1][2]) > 3 ? 1 : 0; return 0; };
  /* an open hand, palm up, that offers or shows: k is the side it points to */
  const openH = (K, n, h, k = 1) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10), a = (u, w) => (k > 0 ? x + u : x - u - w + 1); K.rbox(a(-1, 4), y - 9, 4, 6, c); [[-6, 8], [-3, 10], [0, 9], [3, 7]].forEach(([v, w]) => K.rbox(a(2, w), y + v, w, 4, c)); K.rbox(a(-4, 9), y - 5, 9, 11, c); K.R(k > 0 ? x + 3 : x - 4, y - 4, 2, 9, c); };
  const YB = { c: "#FFE380", l: "#FFF6CF" };
  /* a slice of bread, q is how brown it is */
  const bread = (K, x, y, q = 0) => { x = Math.round(x); y = Math.round(y); lump(K, [[x - 2, y - 3, 3, 2], [x + 2, y - 3, 3, 2]], "#C29468"); K.rbox(x - 4, y - 3, 9, 9, "#C29468"); K.R(x - 3, y - 3, 7, 7, q > 0.6 ? "#F2D28C" : q > 0.3 ? "#F8E2AE" : "#FFF3D6"); K.R(x - 2, y - 4, 2, 1, "#FFF3D6"); K.R(x + 2, y - 4, 2, 1, "#FFF3D6"); };
  /* a chair from the side, feet at f */
  const chairS = (K, x, f, c) => { x = Math.round(x); f = Math.round(f); [x - 4, x + 3].forEach((a) => { K.R(a - 1, f - 7, 3, 7, OUTL); K.R(a, f - 7, 1, 6, c); }); K.rbox(x - 6, f - 17, 4, 11, c); K.rbox(x - 6, f - 10, 12, 4, c); K.R(x - 4, f - 9, 8, 1, "#FFFFFF"); };
  const suit = (K, x, f, c, tag = 0) => { x = Math.round(x); f = Math.round(f); K.R(x - 2, f - 9, 5, 1, OUTL); K.R(x - 2, f - 8, 1, 2, OUTL); K.R(x + 2, f - 8, 1, 2, OUTL); K.rbox(x - 5, f - 7, 11, 8, c); K.R(x - 3, f - 6, 1, 6, "#FFFFFF"); K.R(x + 3, f - 6, 1, 6, "#FFFFFF"); if (tag) { K.rbox(x - 11, f - 5, 6, 5, "#FFFFFF"); K.R(x - 9, f - 3, 3, 1, "#A9AFBF"); } };
  /* a bird from the side: s is its size, k the way it looks, fly the beat of its wings, hd moves the head */
  const birdK = (K, x, f, s, c, w, k = 1, o = {}) => { x = Math.round(x); f = Math.round(f); const r = (v) => Math.round(v * s), { fly, happy = 0, up = 0, hd = [0, 0], hop = 0, tw = 0 } = o, by = f - r(10) - hop, hx = x + k * r(7) + Math.round(hd[0]), hy = f - r(17) - hop + Math.round(hd[1]);
    if (fly === undefined) [-2, 3].forEach((a) => { const q = x + r(a); K.R(q - 1, f - r(5) - hop, Math.max(1, r(1)) + 1, r(5), "#C9A24B"); K.R(q - 1 + (k < 0 ? -Math.max(1, r(2)) : 0), f - 1 - hop, Math.max(1, r(1)) + 1 + Math.max(1, r(2)), Math.max(1, r(0.7)), "#C9A24B"); });
    poly(K, [[x - k * r(5), by - r(3)], [x - k * r(15), by - r(6 + tw)], [x - k * r(16), by - r(2 + tw)], [x - k * r(5), by + r(3)]], w);
    const far = Math.hypot(hd[0], hd[1]) > 3, nk = far ? [[x + k * r(6), by - r(2)], [hx - k * r(1), hy + r(1)]] : null; if (nk) seg1(K, nk[0], nk[1], OUTL, r(6) + 2);
    lump(K, [[x, by, r(8), r(6)], [hx, hy, r(5), r(5)]], c); if (nk) seg1(K, nk[0], nk[1], c, r(6)); else ell(K, x + k * r(5), by - r(4), r(4), r(4), c); ell(K, x + k * r(2), by + r(3), r(5), Math.max(1, r(2)), "#FFFFFF");
    if (fly !== undefined) poly(K, [[x + k * r(4), by - r(2)], [x + k * r(1), by - r(2) - r(11) * fly], [x - k * r(8), by - r(2) - r(14) * fly], [x - k * r(6), by - r(1)]], w); else lump(K, [[x - k * r(2), by - r(1), r(5), r(3)]], w);
    poly(K, [[hx + k * r(4), hy - r(1.4)], [hx + k * r(9), hy + r(1)], [hx + k * r(4), hy + r(2.4)]], YLW);
    const ex = hx + k * r(1.6), ew = Math.max(2, r(1.6)); if (happy) { K.R(ex - r(1), hy - r(1), ew + 1, 1, OUTL); K.P(ex - r(1) - 1, hy - r(1) + 1, OUTL); K.P(ex - r(1) + ew + 1, hy - r(1) + 1, OUTL); } else { K.R(ex - (k < 0 ? 1 : 0), hy - r(1.4) - up, ew, ew + (s > 1 ? 1 : 0), OUTL); if (s > 1) K.P(ex, hy - r(1.4) - up, "#FFFFFF"); } };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "T3 Code Alternatives", (K, t) => {
        const { R, P, rbox } = K, w4 = (Math.PI * 2 * t) / 4, sw = Math.sin(w4), sw2 = Math.sin(w4 * 2);
        hall(K, AW, 180, 124, "#EAF6FF", "#FAFDFF", "#D9EDFC"); winS(K, 6, 10, 48, 54);
        /* the shelf and its six new shells */
        const SF = 60; rbox(64, SF, 254, 6, "#F6E3BC"); R(65, SF + 1, 252, 1, "#FFFFFF"); [78, 190, 302].forEach((x) => poly(K, [[x - 2, SF + 6], [x + 4, SF + 6], [x - 2, SF + 13]], "#EBCFA3"));
        { const x = 94, f = SF, B = "#8FC3F7"; ring(K, x - 17, f - 13, 7, 3, OUTL); ring(K, x - 17, f - 13, 6, 1, B); poly(K, [[x + 9, f - 8], [x + 21, f - 21], [x + 25, f - 20], [x + 13, f - 3]], B); ell(K, x, f - 22, 11, 3, OUTL); ell(K, x, f - 22, 10, 2, "#4F7BEF"); const D = clip(K, 0, 0, x + 14, f - 20); cat(D, x, f - 6, 0.68, { eyes: t > 2.4 && t < 2.55 ? 0 : 1, d: t < 1.8 ? 1 : 0, tail: 0 }); lump(K, [[x, f - 11, 14, 9]], B); R(x - 10, f - 20, 21, 1, "#DCEEFF"); [[-9, -12], [0, -9], [9, -12], [-4, -15], [5, -15]].forEach(([a, b]) => R(x + a - 1, f + b, 3, 3, "#FFFFFF")); [-7, 7].forEach((a) => { pxDisc(K, x + a, f - 21, 3, OUTL); pxDisc(K, x + a, f - 21, 2, "#FFFFFF"); }); }
        { const x = 140, f = SF, A = "#E6DEFF", B = "#CDB8FF"; rbox(x - 9, f - 21, 19, 21, A); [-9, -3, 3].forEach((a) => rbox(x + a, f - 25, 6, 5, A)); [-1, 1].forEach((k) => { const q = x + k * 11; rbox(q - 5, f - 30, 11, 30, B); poly(K, [[q - 6, f - 30], [q, f - 41], [q + 6, f - 30]], "#6C8EF5"); R(q - 1, f - 24, 3, 5, OUTL); }); rbox(x - 4, f - 11, 9, 11, "#6F5CA8"); R(x - 3, f - 12, 7, 1, OUTL); R(x + 11, f - 47, 1, 6, OUTL); poly(K, [[x + 12, f - 47], [x + 18 + (sw2 > 0 ? 1 : 0), f - 45], [x + 12, f - 43]], YLW); }
        { const x = 181, f = SF; seg1(K, [x, f - 16], [x + 1, f - 30], "#3F9E74", 2); lump(K, [[x - 5, f - 21, 4, 2], [x + 6, f - 23, 4, 2]], "#7FD8AE"); const c = [x + 1 + Math.round(sw), f - 36]; for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; pxDisc(K, Math.round(c[0] + Math.cos(a) * 5), Math.round(c[1] + Math.sin(a) * 5), 3, OUTL); } for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; pxDisc(K, Math.round(c[0] + Math.cos(a) * 5), Math.round(c[1] + Math.sin(a) * 5), 2, "#FFFFFF"); } pxDisc(K, c[0], c[1], 3, YLW); poly(K, [[x - 9, f - 14], [x + 9, f - 14], [x + 6, f], [x - 6, f]], "#A6E6C8"); rbox(x - 11, f - 18, 23, 6, "#A6E6C8"); R(x - 9, f - 17, 19, 1, "#E3F7EE"); }
        { const x = 220, f = SF; ell(K, x, f - 4, 20, 4, OUTL); ell(K, x, f - 4, 19, 3, "#FFE9A8"); { const D = clip(K, 0, 0, 320, f - 4); lump(D, [[x, f - 7, 11, 13]], "#FFE9A8"); } R(x - 11, f - 9, 23, 5, "#6C8EF5"); R(x - 11, f - 9, 23, 1, "#A9C1FF"); for (let i = 0; i < 6; i++) { R(x - 15 + i * 6, f - 3, 3, 1, "#DDBF3A"); if (i < 4) R(x - 7 + i * 4, f - 13 - (i % 2) * 3, 3, 1, "#DDBF3A"); } }
        { const x = 260, f = SF; lump(K, [[x - 1, f - 16, 16, 10]], "#7FD8AE"); rbox(x - 18, f - 17, 35, 12, "#7FD8AE"); R(x - 15, f - 19, 29, 5, "#7FD8AE"); R(x - 17, f - 10, 33, 4, "#FFFFFF"); rbox(x - 13, f - 22, 14, 9, "#DCEEFF"); R(x - 11, f - 20, 4, 1, "#FFFFFF"); rbox(x + 4, f - 22, 8, 17, "#BFF0D8"); R(x + 6, f - 13, 1, 2, OUTL); rbox(x + 15, f - 7, 6, 3, "#A9B4C8"); pxDisc(K, x - 7, f - 4, 5, OUTL); pxDisc(K, x - 7, f - 4, 3, "#EEF2F8"); }
        { const x = 299, f = SF, c = "#F0CF7A"; lump(K, [[x - 13, f - 4, 3, 3], [x + 13, f - 4, 3, 3], [x - 10, f - 8, 5, 5], [x + 10, f - 8, 5, 5], [x, f - 13, 7, 6]], c); [[-13, -8, -9, -4], [-7, -14, -4, -7], [7, -14, 4, -7], [13, -8, 9, -4]].forEach(([a, b, d, e]) => seg1(K, [x + a, f + b], [x + d, f + e], "#C9A24B", 1)); R(x - 4, f - 17, 7, 1, "#FFF0C0"); [[-13, -10], [9, -11]].forEach(([a, b]) => R(x + a, f + b, 3, 1, "#FFF0C0")); }
        /* the old shell waits on a chair */
        { const x = 84, f = 143; ell(K, x, f, 20, 1, SHD); rbox(x - 18, 86, 5, 57, "#D9B98A"); rbox(x + 12, 116, 5, 27, "#D9B98A"); rbox(x - 18, 112, 36, 6, "#EBCFA3"); rbox(x - 16, 90, 3, 14, "#EBCFA3"); lump(K, [[x + 2, 98, 13, 12]], "#CDB8FF"); ring(K, x + 2, 98, 10, 1, "#8E74DE"); ring(K, x + 4, 99, 6, 1, "#8E74DE"); pxDisc(K, x + 5, 100, 2, "#8E74DE"); R(x - 5, 89, 7, 1, "#F1ECFF"); R(x - 10, 109, 20, 2, "#E6DEFF"); }
        /* boxes, like in a shoe shop */
        [[276, 125, 38, 18, "#CFE3FA", "#A9C6F0"], [282, 110, 32, 16, "#D3F6E5", "#A6E6C8"], [279, 97, 34, 14, "#FFF0B8", "#FFE08C"]].forEach(([x, y, w, h, a, b]) => { rbox(x, y, w, h, a); rbox(x - 1, y, w + 2, 6, b); });
        /* the snail on its low stool, a towel round the middle */
        { const x = 172, f = 127, C = "#F6E2B4", L = "#FFF6DF"; ell(K, x + 4, 143, 36, 1, SHD); [x - 24, x + 26].forEach((a) => rbox(a, f + 5, 5, 11, "#D9B98A")); rbox(x - 32, f, 72, 6, "#8FC3F7"); R(x - 31, f + 1, 70, 1, "#DCEEFF");
          const D = clip(K, 0, 0, 320, f + 1), hx = x - 25 + Math.round(sw * 1), hy = f - 34, S0 = spline([[x + 36, f], [x + 22, f - 5], [x + 6, f - 8], [x - 10, f - 9], [x - 21, f - 18], [hx, hy]]), N = S0.length - 1, rad = (i) => { const u = i / N; return Math.round(u < 0.45 ? 2 + u * 17 : 9.6 - (u - 0.45) * 5); };
          /* eyes on stalks: one looks at the shelf, one at the old shell */
          const e = [[hx - 9, hy - 17 + Math.round(sw2)], [hx + 8, hy - 19 - Math.round(sw2)]]; [[hx - 4, 0], [hx + 4, 1]].forEach(([a, i]) => { seg1(K, [a, hy - 4], e[i], OUTL, 5); }); S0.forEach((p, i) => pxDisc(D, Math.round(p[0]), Math.round(p[1]), rad(i) + 1, OUTL)); lump(K, [[hx - 1, hy, 11, 9]], C); S0.forEach((p, i) => pxDisc(D, Math.round(p[0]), Math.round(p[1]), rad(i), C)); [[hx - 4, 0], [hx + 4, 1]].forEach(([a, i]) => { seg1(K, [a, hy - 4], e[i], C, 3); }); e.forEach((q) => { pxDisc(K, q[0], q[1], 6, OUTL); pxDisc(K, q[0], q[1], 5, "#FFFFFF"); }); { const u = t < 2 ? 0 : 1, a = [[-2, 2], [1, -2]], b = [[2, 1], [2, 2]]; e.forEach((q, i) => { const z = (u ? b : a)[i]; pxDisc(K, q[0] + z[0], q[1] + z[1], 2, OUTL); P(q[0] + z[0] - 1, q[1] + z[1] - 1, "#FFFFFF"); }); }
          R(hx - 8, hy + 1, 2, 2, OUTL); R(hx + 4, hy + 1, 2, 2, OUTL); R(hx - 6, hy + 3, 10, 1, OUTL); R(hx - 5, hy + 4, 8, 2, "#9E5650"); R(hx - 11, hy + 3, 2, 2, "#F2B8C6"); R(hx + 7, hy + 3, 2, 2, "#F2B8C6"); for (let i = 0; i < 9; i++) R(x - 16 + i * 6, f - 1, 3, 1, "#D9BC7C"); R(x + 10, f - 14, 8, 1, L); R(hx - 3, hy + 13, 2, 9, L);
          rbox(x - 9, f - 19, 18, 20, "#FFFFFF"); R(x - 8, f - 5, 16, 2, "#6C8EF5"); R(x - 8, f - 1, 16, 1, "#A9C1FF"); R(x - 8, f - 15, 16, 2, "#6C8EF5"); poly(K, [[x - 6, f - 20], [x - 1, f - 24], [x + 3, f - 20], [x - 1, f - 16]], "#FFFFFF"); }
        /* the small shop assistant kneels and measures, very professional */
        { const c = 232, f = 148, s = 1.25, nod = t > 2.6 && t < 3.4 ? 1 : 0, a = [192, 104 + Math.round(sw)], b = [193, 125]; ell(K, c, 143, 24, 1, SHD); rbox(c - 4, 134, 20, 9, "#6FA3DC"); rbox(c + 12, 137, 9, 6, "#8FC3F7"); const D = clip(K, 0, 0, 320, 140); armB(K, c, f, s, -1, [c - 22, 122], a); botS(D, c, f, s, SK, { d: -2, up: 0, na: 1, dy: nod }); rbox(c - 21, 135, 20, 8, SK.c); R(c - 20, 136, 18, 1, SK.l); poly(K, [[c - 6, 124], [c, 126], [c + 6, 124], [c + 6, 129], [c, 127], [c - 6, 129]], "#A58BEF");
          /* the tape */
          rbox(150, 138, 45, 6, YLW); for (let x = 153; x < 193; x += 3) R(x, 139, 1, (x - 153) % 6 ? 2 : 3, OUTL); rbox(148, 137, 4, 8, "#C9CFDC"); rbox(190, a[1], 6, 144 - a[1], YLW); for (let y = a[1] + 3; y < 142; y += 3) R(191, y, (y - a[1]) % 6 ? 2 : 3, 1, OUTL);
          armB(K, c, f, s, 1, [c - 12, 135], b); paw1(K, a, s); }
      }, () => () => {});
    },
  };
  SC.lightdesk = {
    dur: 20.4, still: 17.4,
    build(svg, api) {
      const n = "angM", F = 74, AX = [23, 53, 114, 157], SX = [30, 44, 88, 102], S = [2.2, 4.9, 7.6, 11.7], CX = 66, X = CX - 18, Y = 79, LA = 0.7, LB = 1.2, AP = 13.4, LEAN = 15.8, N = 5, CH = ["#8FC3F7", "#CDB8FF", "#FFE08C", "#7FD8AE", "#A9C6F0"], C0 = S[2] + 0.7;
      const note = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); K.R(x + 2, y - 6, 1, 6, c); K.R(x + 2, y - 6, 4, 2, c); ell(K, x, y, 2, 1, c); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K, on = S.map((a) => mov(t, a, a + 0.7));
        /* a bright stage in daylight */
        K.vgrad(0, 0, SW, F, "#EAF6FF", "#FFFFFF", 5); for (let x = 12; x < 190; x += 13) R(x, 0, 1, 62, "#D9EDFC"); winS(K, 145, 16, 43, 27); rbox(-2, 62, 204, 18, "#F6E3BC"); R(0, 63, 200, 1, "#FFFFFF"); for (let x = 8; x < 200; x += 22) seg1(K, [x, 64], [x - 4, 78], "#E6D0A4", 1); rbox(-2, 79, 204, 12, "#EBCFA3"); R(0, 80, 200, 1, "#FFF3D6"); R(0, 91, 200, 60, "#E3F1FF"); for (let y = 100; y < 150; y += 11) R(0, y, 200, 1, "#CFE3FA");
        [[-3, 13], [190, 13]].forEach(([x, w]) => { rbox(x, -2, w, 82, "#A6E6C8"); [3, 7].forEach((a) => R(x + a + 1, 0, 1, 78, "#5FC296")); rbox(x, 46, w, 4, YLW); }); rbox(-2, 6, 204, 4, "#C9CFDC");
        /* four lamps; their light falls soft and yellow */
        const LX = [23, 58, 118, 163]; LX.forEach((x, i) => { const k = on[i]; if (k > 0.05) { for (let y = 17; y < F + 1; y++) { const w = Math.round(lerp(4, 19, (y - 17) / (F - 17))); R(x - w, y, w * 2 + 1, 1, "rgba(255,232,110," + (0.36 * k).toFixed(3) + ")"); } ell(K, x, F + 1, 20, 3, "rgba(255,223,69," + (0.55 * k).toFixed(3) + ")"); } });
        LX.forEach((x, i) => { rbox(x - 1, 8, 3, 4, "#8E9BB3"); rbox(x - 5, 10, 11, 7, "#B9C4D6"); R(x - 4, 16, 9, 1, on[i] > 0.3 ? YLW : "#EEF2F8"); });
        /* one sings */
        { const a = on[0] > 0.6, m = Math.floor(t * 4) % 3; ell(K, AX[0], F + 1, 11, 1, SHD); botS(K, AX[0], F, 0.8, SK, { oh: a && m ? 1 : 0, shut: a && Math.floor(t * 0.7) % 3 === 0 ? 1 : 0, dy: a ? -Math.floor(t * 4) % 2 : 0, aL: a ? [AX[0] - 13, F - 17 - Math.sin(t * 3) * 3] : undefined, aR: a ? [AX[0] + 13, F - 17 + Math.sin(t * 3) * 3] : undefined }); if (a) [0, 1, 2].forEach((i) => { const u = (t * 0.55 + i / 3) % 1; if (t - S[0] > 0.7 + i * 0.5) note(K, AX[0] + 11 + Math.sin(u * 6 + i) * 2 + i * 1, F - 34 - u * 20, ["#4F7BEF", "#8E74DE", "#3F9E74"][i]); }); }
        /* one paints a picture */
        { const a = on[1] > 0.6, c = AX[1], u = run1(t, S[1] + 0.8, S[1] + 4.4), W = zoomP(K, c, F, 1.12, 1); ell(K, c, F + 1, 13, 1, SHD); seg1(K, [72, F - 32], [67, F], OUTL, 1); seg1(K, [76, F - 32], [81, F], OUTL, 1); rbox(66, F - 15, 17, 3, "#EBCFA3"); rbox(65, F - 32, 19, 18, "#FFFFFF"); { const D = clip(K, 66, F - 31, 83, F - 15); if (u > 0) { D.R(66, F - 31, Math.round(17 * cl(u * 3)), 16, "#DCEEFF"); if (u > 0.4) ell(D, 74, F - 15, 11, 5, "#7FD8AE"); if (u > 0.6) pxDisc(D, 71, F - 27, 2, YLW); if (u > 0.75) { D.R(77, F - 25, 1, 7, "#3F9E74"); pxDisc(D, 77, F - 26, 2, "#A58BEF"); D.P(77, F - 26, YLW); } } }
          const w = a && u < 1 ? [Math.round(Math.sin(t * 7) * 3), Math.round(Math.sin(t * 4.3) * 4)] : [0, 0], h = a ? [73 + w[0], F - 19 + w[1]] : undefined; botS(W, c, F, 0.74, LI, { d: a ? 2 : 0, happy: u >= 1 ? 1 : 0, na: 1 }); armB(K, c - 1, F, 0.8, -1, [c - 11, F - 9], [c - 12, F - 6], LI); if (a) { seg1(K, [h[0] - 3, h[1] + 2], [h[0] + 5, h[1] - 3], OUTL, 2); K.rbox(h[0] + 4, h[1] - 5, 3, 3, "#4F7BEF"); armB(K, c + 1, F, 0.8, 1, [c + 11, F - 9], [h[0] - 3, h[1] + 2], LI); } else armB(K, c + 1, F, 0.8, 1, [c + 11, F - 9], [c + 12, F - 6], LI); }
        /* one stacks chairs, very high */
        { const c = AX[2], a = on[2] > 0.6, q = cl((t - C0) / 3.2) * N, i = Math.min(N, Math.floor(q)), u = q - i, T = zoomP(K, c, F, 0.94, 1.1), wob = t > C0 ? Math.sin(t * 4.2) * 0.055 : 0; ell(K, 95, F + 1, 8, 1, SHD); if (i > 0 || u > 0.6) ell(K, 135, F + 1, 9, 1, SHD); for (let j = 0; j < N - i - (u > 0 ? 1 : 0); j++) chairS(K, 95, F - j * 3, CH[N - 1 - j]); { const W = leanP(K, F, wob); for (let j = 0; j < i; j++) chairS(W, 135, F - j * 9, CH[j]); }
          ell(K, c, F + 1, 11, 1, SHD); let hl, hr; if (u > 0 && i < N) { const top = F - i * 9, y0 = F - (N - 1 - i) * 3, z = io(u), px = lerp(95, 135, io(cl((u - 0.28) / 0.44))), py = u < 0.5 ? lerp(y0, F - 43, io(cl(u / 0.3))) : lerp(F - 43, top, io(cl((u - 0.7) / 0.3))); chairS(K, px, Math.min(py, 999), CH[i]); const ts = (a, b) => [c + (a - c) / 0.94, F + (b - F) / 1.1], mix = (a, b, q) => [lerp(a[0], b[0], q), lerp(a[1], b[1], q)]; hl = mix(ts(px + lerp(6, -5, cl((px - 95) / 20)), py - 6), [c - 13, F - 9], cl((u - 0.62) / 0.15)); hr = mix([c + 13, F - 9], ts(px + lerp(5, -6, cl((px - 115) / 20)), py - 6), cl((u - 0.28) / 0.15)); } botS(T, c, F, 0.78, MA, { d: a ? (i >= N ? 2 : u < 0.4 ? -1 : 2) : 0, up: a ? 1 : 0, happy: i >= N && t > 12 ? 1 : 0, aL: hl, aR: i >= N ? [c + 13, F - 20 + Math.sin(t * 4.2) * 2] : hr }); }
        /* one waters a cactus, one drop at a time, with great care */
        { const c = AX[3], a = on[3] > 0.6, px = 179, per = 1.1, u = ((t - S[3] - 1) % per) / per, go = t > S[3] + 1; ell(K, px, F + 1, 8, 1, SHD); poly(K, [[px - 6, F - 9], [px + 6, F - 9], [px + 4, F], [px - 4, F]], "#CDB8FF"); rbox(px - 7, F - 11, 15, 4, "#CDB8FF"); lump(K, [[px, F - 15, 4, 5], [px - 6, F - 15, 1, 2], [px + 6, F - 16, 1, 2]], "#7FD8AE"); R(px - 5, F - 14, 10, 2, "#7FD8AE"); [[-1, -18], [1, -14], [-2, -13], [2, -18]].forEach(([p, q]) => P(px + p, F + q, "#FFFFFF")); const b = mov(t, 13, 13.6); if (b > 0.3) { [[-2, 0], [2, 0], [0, -2], [0, 1]].forEach(([p, q]) => pxDisc(K, px + p, F - 22 + q, b > 0.7 ? 2 : 1, OUTL)); [[-2, 0], [2, 0], [0, -2], [0, 1]].forEach(([p, q]) => pxDisc(K, px + p, F - 22 + q, 1, "#F1ECFF")); P(px, F - 22, YLW); }
          ell(K, c, F + 1, 10, 1, SHD); const h = [c + 11, a ? F - 32 : F - 9]; botS(K, c, F, 0.7, YB, { d: a ? 2 : 0, aL: a ? [c - 9, F - 8] : undefined, na: 1, shut: 0, oh: 0 }); armB(K, c, F, 0.7, -1, [c - 9, F - 8], [c - 9, F - 5], YB); { const w = [h[0] + 2, h[1] - 2]; seg1(K, [w[0] + 3, w[1] + 1], [w[0] + 8, w[1] - 4 + (a ? 5 : 0)], OUTL, 3); seg1(K, [w[0] + 3, w[1] + 1], [w[0] + 8, w[1] - 4 + (a ? 5 : 0)], "#6C8EF5", 1); rbox(w[0] - 4, w[1] - 4, 8, 8, "#6C8EF5"); R(w[0] - 3, w[1] - 3, 6, 1, "#A9C1FF"); if (go) { const y = lerp(w[1] + 4, F - (b > 0.3 ? 27 : 22), Math.max(0, u - 0.35) / 0.65); R(w[0] + 9, y - 1, 1, 1, "#4F7BEF"); R(w[0] + 8, y, 3, 2, "#4F7BEF"); } } armB(K, c, F, 0.7, 1, [c + 11, F - 12], h, YB); }
        /* the cat in the front row */
        { const x = 164, f = 147, cl1 = t > AP, g = cl1 ? (Math.floor(t * 8) % 2 ? 2 : 8) : 0; rbox(x - 25, 108, 50, 50, "#CDB8FF"); R(x - 24, 109, 48, 1, "#F1ECFF"); rbox(x - 20, 113, 40, 30, "#DCCDFF"); cat(K, x, f, 0.88, { eyes: t > S[3] + 1 && t < AP + 0.5 ? 2 : 1, d: t < 4.4 ? -2 : t < 7.4 ? -1 : t < 11.6 ? 0 : t < AP + 0.3 ? 1 : 0, tail: Math.round(Math.sin(t * 2) * 2) }); [-31, 26].forEach((a) => rbox(x + a, 126, 6, 26, "#B69CFF")); if (cl1) { [-1, 1].forEach((k) => { seg1(K, [x + k * 14, f - 14], [x + k * g, f - 12], OUTL, 7); seg1(K, [x + k * 14, f - 14], [x + k * g, f - 12], CATC.b, 5); }); [-1, 1].forEach((k) => { pxDisc(K, x + k * (g + 1), f - 12, 4, OUTL); pxDisc(K, x + k * (g + 1), f - 12, 3, "#FFFFFF"); }); if (g < 4) [[-9, -17, -12, -20], [9, -17, 12, -20]].forEach(([p, q, r, s]) => seg1(K, [x + p, f + q], [x + r, f + s], "#4F7BEF", 1)); } }
        /* the person at the desk */
        const lb = mov(t, LEAN, LEAN + 0.5), kn = SX.map((x, i) => lerp(145, 134, on[i])), foc = S.findIndex((a) => t > a - 0.5 && t < a + 0.8), Yp = Y + Math.round(lb * 2); if (lb > 0.5) { [[-1, X + 5], [1, X + 31]].forEach(([k, a]) => { const e = [a + k * 15, Yp + 36], h = [a + k * 2, Yp + 24]; seg1(K, [a, Yp + 48], e, OUTL, 7); seg1(K, e, h, OUTL, 7); seg1(K, [a, Yp + 48], e, tint(n, 6, 21), 5); seg1(K, e, h, tint(n, 6, 21), 5); }); }
        bust(clip(K, 0, 0, 200, 140), n, X, Yp, { smile: 1, d: foc >= 0 ? (foc < 2 ? -1 : 1) : t < 4.4 ? -1 : t < 7.2 ? -1 : 1, up: foc >= 0 && t < S[foc] + 0.4 ? -1 : 1, shut: lb > 0.9 && t > 18.6 && t < 18.8 ? 1 : 0 });
        poly(K, [[16, 129], [116, 129], [122, 152], [10, 152]], "#EEF2F8"); R(17, 130, 98, 1, "#FFFFFF"); SX.forEach((x, i) => { rbox(x - 2, 131, 5, 18, "#8E9BB3"); R(x - 1, 132, 1, 16, "#5F6B82"); rbox(x - 5, kn[i] - 2, 11, 5, on[i] > 0.5 ? YLW : "#CDB8FF"); });
        if (lb <= 0.5) { const l0 = kfE(t, [[S[0] + 0.8, 30, 0], [S[1] - 0.4, 44, 0]])[0], r0 = kfE(t, [[S[2] + 0.8, 88, 0], [S[3] - 0.4, 102, 0]])[0], hl = [l0, lerp(l0 < 37 ? kn[0] : kn[1], 134, 0)], hr = [r0, r0 < 95 ? kn[2] : kn[3]]; const drop = lb / 0.5; arm2(K, n, [X + 5, Yp + 46], [X - 6, Yp + 47], [lerp(hl[0], X, drop), lerp(hl[1], 128, drop)]); arm2(K, n, [X + 31, Yp + 46], [X + 41, Yp + 47], [lerp(hr[0], X + 36, drop), lerp(hr[1], 128, drop)]); }
      }, (g) => { const A = mpl(g, "T3 Code", { size: 16, fill: "#FFF6CF" }).g, B = mpl(g, "agents you have", { size: 15, fill: "#FFFFFF" }).g; return (t) => { popQ(A, t, LA, 66, 142); popQ(B, t, LB, 68, 25); }; });
    },
  };
  SC.campfire = {
    dur: 21.6, still: 18.6,
    build(svg, api) {
      const LA = 0.9, LB = 3.1, WV = 3.3, UPJ = 5, WK = 5.8, CI = 8.6, CR = 10.2, CR1 = 12.3, DV = 12.5, DV1 = 13, HG = 13.6, DN = 15.1, DN1 = 15.6, BKS = 15.4, BKS1 = 16.2, TH = 16.8, BTN = [113, 119], n = "oscB", s = 0.88, BX = 147;
      const lap = (K, t) => { const { R, rbox } = K, q = Math.sin(t * 3), r = Math.round(q); [[46, 34, 0.1], [36, 27, 0.16], [30, 22, 0.24]].forEach(([a, b, o]) => ell(K, 88, 99, a + r, b + r, "rgba(255,228,90," + o + ")")); rbox(65, 82, 46, 33, "#C9CFDC"); rbox(68, 85, 40, 27, "#FFF6BF", "#A9B4C8"); const D = clip(K, 69, 86, 107, 111); [[0, 17, 13, "#FFEE9C"], [0, 12, 8, YLW], [0, 7, 4, "#FFFBE0"]].forEach(([a, w, h, c], i) => { ell(D, 88 + a, 110, w + (i ? 0 : r), h + 4 + r, c); }); [[-9, 6, 0], [1, 8, 2], [9, 5, 4]].forEach(([a, h, p], i) => { const y = h + Math.sin(t * 5 + p) * 3; poly(D, [[88 + a - 5, 111], [88 + a + Math.sin(t * 4 + p) * 2, 103 - y], [88 + a + 5, 111]], i === 1 ? "#FFFBE0" : "#FFE765", null); }); poly(K, [[63, 114], [113, 114], [121, 125], [55, 125]], "#EEF2F8"); for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) R(67 + i * 4 - j, 116 + j * 3, 3, 2, "#B9C4D6"); pxDisc(K, BTN[0] - 3, BTN[1], 4, OUTL); pxDisc(K, BTN[0] - 3, BTN[1], 3, "#7FD8AE"); R(BTN[0] - 3, BTN[1] - 2, 1, 3, "#FFFFFF"); };
      const logK = (K, x, y, w) => { x = Math.round(x); K.rbox(x - w, y, w * 2, 9, "#D9B98A"); K.R(x - w + 1, y + 1, w * 2 - 6, 1, "#F0DDB8"); K.R(x - w + 4, y + 5, 7, 1, "#B8925E"); K.R(x, y + 4, 6, 1, "#B8925E"); lump(K, [[x + w - 2, y + 4, 3, 4]], "#F6E3BC"); K.R(x + w - 3, y + 3, 2, 3, "#B8925E"); };
      const stick = (K, a, b, q) => { seg1(K, a, b, OUTL, 3); seg1(K, a, b, "#C29468", 1); bread(K, b[0], b[1], q); };
      /* the cat over an arm, like a towel */
      const drape = (K, x, y, w) => { x = Math.round(x); y = Math.round(y); const C = CATC; { const T = spline([[x + 9, y + 18], [x + 12 + w, y + 25], [x + 10 + w, y + 31]]); T.forEach((p) => K.R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 5, 5, OUTL)); T.forEach((p, i) => K.R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, Math.floor(i / 4) % 2 ? C.s : C.b)); } [x + 4, x + 9].forEach((a) => { K.rbox(a - 1, y + 14, 5, 11, C.b); K.R(a, y + 21, 3, 3, C.w); }); [x - 14, x - 5].forEach((a) => { K.rbox(a, y + 6, 5, 16, C.b); K.R(a + 1, y + 18, 3, 3, C.w); }); lump(K, [[x, y, 9, 5], [x - 7, y + 5, 5, 6], [x + 7, y + 8, 5, 9]], C.b); [-3, 1, 5].forEach((a) => K.R(x + a, y - 5, 2, 4, C.s)); [5, 10].forEach((a) => K.R(x + 8, y + a, 4, 2, C.s)); const hx = x - 8, hy = y + 9; [-1, 1].forEach((q) => poly(K, [[hx + q * 8, hy - 3], [hx + q * 7, hy - 11], [hx + q * 2, hy - 7]], C.b)); lump(K, [[hx, hy, 9, 7]], C.b); [-3, 0, 3].forEach((a) => K.R(hx + a, hy - 7, 1, 3, C.s)); ell(K, hx, hy + 4, 4, 2, C.w); K.R(hx - 1, hy + 2, 2, 1, C.n); [-6, 3].forEach((a) => { K.R(hx + a, hy, 4, 1, OUTL); K.R(hx + a + 1, hy + 1, 2, 1, OUTL); }); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K, work = t > UPJ && t < BKS1 - 0.2, br = t < UPJ ? cl(t / 4.5) : cl((t - BKS1) / 3);
        /* a sunny meadow and a hill far away */
        K.vgrad(0, 0, SW, 92, "#C6E9FF", "#F6FCFF", 6); sunC(K, 24, 19, 9); cloudS(K, 66, 18); cloudS(K, 92, 34); ell(K, 30, 92, 60, 14, "#D5F2DF"); ell(K, 168, 95, 64, 34, "#BFEBCB"); ell(K, 164, 63, 14, 1, "#A9DDBB"); R(0, 88, SW, 62, "#C6EED2"); for (let i = 0; i < 46; i++) { const x = (i * 67 + 13) % 200, y = 92 + ((i * 37) % 54); R(x, y, 1, 2, "#A3DAB6"); R(x + 2, y - 1, 1, 3, "#A3DAB6"); } [[8, 143], [60, 146], [192, 100], [128, 92]].forEach(([x, y], i) => { [[-2, 0], [2, 0], [0, -2], [0, 2]].forEach(([a, b]) => R(x + a, y + b, 1, 1, "#FFFFFF")); P(x, y, YLW); void i; });
        /* the person with backpack and phone */
        { const X = 156, f = 65, y = f - 36, w = t > WV && t < WV + 2.6, th = mov(t, TH, TH + 0.3), h = th > 0 ? [lerp(X + 17, X + 22, th), lerp(y + 28, y + 14, th)] : w ? [X + 23 + Math.sin(t * 9) * 3, y + 8] : [X + 16, y + 28]; rbox(X - 3, y + 18, 9, 14, "#A58BEF"); rbox(X - 2, y + 15, 7, 5, "#CDB8FF"); [X + 4, X + 10].forEach((a) => { rbox(a - 1, y + 30, 5, 5, "#363846"); rbox(a - 1, y + 33, 6, 4, "#6C8EF5"); }); small(K, n, X, y, { aL: [X - 4, y + 21], aR: h }); R(X + 4, y + 21, 1, 7, "#A58BEF"); R(X + 13, y + 21, 1, 7, "#A58BEF"); rbox(X - 9, y + 13, 6, 10, OUTL); R(X - 8, y + 14, 4, 7, "#DCEEFF"); if (th > 0.6) { R(h[0] - 3, h[1] - 6, 4, 5, OUTL); R(h[0] - 2, h[1] - 5, 2, 4, tint(n, 8, 10)); } }
        lap(K, t); [[58, 128], [66, 130], [110, 130], [118, 128]].forEach(([x, y]) => lump(K, [[x, y, 3, 2]], "#DDE4EE"));
        /* two on the left: they toast, then they sort papers */
        const j = (a) => bump(t, UPJ + a, 7, 0.32); logK(K, 40, 106, 16); logK(K, 17, 130, 17);
        { const c = 41, f = 110, st = [55, 96]; if (!work) { botS(K, c, f, s, MA, { sit: 1, d: 2, na: 1, happy: t > TH ? 1 : 0, up: t > WV && t < UPJ ? 1 : 0 }); stick(K, st, [70, 95], br); armB(K, c, f, s, -1, [c - 11, f - 10], [c - 10, f - 5], MA); armB(K, c, f, s, 1, [c + 12, f - 9], st, MA); } else { const q = (t - WK) * 1.1, u = q % 1, g = Math.floor(q) % 2; botS(K, c, f - j(0.1), s, MA, { d: -1, na: 1 }); if (t > WK) { rbox(c + 10, f - 1, 13, 3, "#FFFFFF"); for (let i = 0; i < Math.min(4, Math.floor(q)); i++) rbox(c + 10 + (i % 2), f - 3 - i * 2, 13, 3, i % 2 ? "#E3F1FF" : "#FFFFFF"); paper(K, lerp(c - 16, c + 11, u), f - 13 - Math.max(0, u - 0.75) * 4 * Math.min(4, q) * 2, 12, 10, g ? "#E3F1FF" : "#FFFFFF"); } armB(K, c, f - j(0.1), s, -1, [c - 12, f - 9], [c - 11, f - 9 + (t > WK ? Math.sin(t * 7) * 2 : 0)], MA); armB(K, c, f - j(0.1), s, 1, [c + 12, f - 8], [c + 12 + (t > WK ? Math.sin(t * 7) * 2 : 0), f - 9], MA); } }
        { const c = 17, f = 134, st = [32, 122]; if (!work) { botS(K, c, f, s, SK, { sit: 1, d: 2, na: 1, happy: t > TH ? 1 : 0, up: t > WV && t < UPJ ? 1 : 0 }); stick(K, st, [64, 108], br); armB(K, c, f, s, -1, [c - 11, f - 10], [c - 10, f - 5]); armB(K, c, f, s, 1, [c + 12, f - 8], st); } else { const h = [c + 18 + Math.sin(t * 8) * 4, f - 18 + Math.sin(t * 3) * 4]; if (t > WK - 0.2) { seg1(K, [40, 118], [37, 142], OUTL, 1); seg1(K, [50, 118], [53, 142], OUTL, 1); rbox(33, 108, 26, 20, "#FFFFFF"); R(34, 109, 24, 1, "#E3F1FF"); const u = cl((t - WK) / 6); for (let i = 0; i < 4; i++) { const w = Math.round(18 * cl(u * 4 - i)); if (w > 0) waves(K, 37, 112 + i * 4, w, ["#4F7BEF", "#8E74DE", "#3F9E74", "#4F7BEF"][i]); } } botS(K, c, f + 2 - j(0), s, SK, { d: 2, na: 1 }); armB(K, c, f + 2 - j(0), s, -1, [c - 11, f - 8], [c - 11, f - 4]); if (t > WK) { const u = cl((t - WK) / 6), i = Math.min(3, Math.floor(u * 4)), p = [37 + 18 * cl(u * 4 - i), 113 + i * 4]; const hh = [Math.min(p[0] - 5, c + 26), p[1] + 5]; seg1(K, [hh[0], hh[1]], p, OUTL, 3); seg1(K, [hh[0], hh[1]], p, YLW, 1); armB(K, c, f + 2, s, 1, [c + 13, f - 5], hh); void h; } else armB(K, c, f + 2 - j(0), s, 1, [c + 13, f - 10], [c + 12, f - 16]); } }
        /* one on the right: it writes on a board, then it dives */
        logK(K, BX, 126, 17); if (t > WK - 0.2) { rbox(182, 122, 3, 22, "#D9B98A"); rbox(168, 100, 30, 24, "#FFFFFF"); R(169, 101, 28, 1, "#E3F1FF"); const u = cl((t - WK) / 5.5); [[172, 105, "#8E74DE"], [172, 111, "#4F7BEF"], [172, 117, "#3F9E74"]].forEach(([x, y, c], i) => { const w = Math.round(21 * cl(u * 3 - i)); if (w > 0) waves(K, x, y, w, c); }); }
        /* the cat is happy with a slice of toast */
        if (t > DN + 0.35) { const e = t > 16.6, m = e && Math.floor(t * 5) % 2; cat(K, 126, 147, 0.62, { eyes: e ? 0 : 1, d: e ? 0 : 2, tail: Math.round(Math.sin(t * 3) * 2) }); if (e) { bread(K, 126, 139 + (m ? 1 : 0), 1); [-6, 6].forEach((a) => { pxDisc(K, 126 + a, 140 + (m ? 1 : 0), 3, OUTL); pxDisc(K, 126 + a, 140 + (m ? 1 : 0), 2, "#FFFFFF"); }); } }
        const catAt = () => { if (t < CI) return; if (t < CR) { const u = run1(t, CI, CR), x = lerp(132, 113, u), f = lerp(74, 127, u); catW(zoomP(K, Math.round(x), Math.round(f), lerp(0.5, 1, u)), x, f, -1, { s: t * 8 }); } else if (t < CR1) { const a = ((t - CR) / (CR1 - CR)) * Math.PI * 6; catW(K, 107 + Math.cos(a) * 6, 127 + Math.sin(a) * 3, Math.sin(a) > 0 ? -1 : 1, { s: t * 10 }); } else if (t < DV1) { const u = mov(t, CR1, CR1 + 0.3); catNap(K, lerp(112, 116, u), lerp(127, t < DV + 0.25 ? 123 : 117, u), {}); } };
        if (t < UPJ) { const st = [BX - 15, 118]; botS(K, BX, 130, s, YB, { sit: 1, d: -2, na: 1, up: t > WV ? 1 : 0 }); stick(K, st, [112, 104], br); armB(K, BX, 130, s, 1, [BX + 11, 120], [BX + 10, 125], YB); armB(K, BX, 130, s, -1, [BX - 12, 122], st, YB); }
        else if (t < DV) { const f = 142 - j(0.2) * 1, c = lerp(BX, 157, mov(t, UPJ + 0.5, WK)), u = cl((t - WK) / 5.5), i = Math.min(2, Math.floor(u * 3)), p = [172 + 21 * cl(u * 3 - i), 106 + i * 6], al = t > CR1 - 0.3; ell(K, c, 143, 12, 1, SHD); botS(K, c, f, s, YB, { d: t > CR1 - 0.8 ? -2 : 2, na: 1, wide: al ? 1 : 0 }); armB(K, c, f, s, -1, [c - 12, f - 9], al ? [c - 15, f - 20] : [c - 11, f - 6], YB); if (t > WK && !al) { const h = [Math.min(p[0] - 5, c + 26), p[1] + 5]; seg1(K, h, p, OUTL, 3); seg1(K, h, p, "#6C8EF5", 1); armB(K, c, f, s, 1, [c + 13, f - 14], h, YB); } else armB(K, c, f, s, 1, [c + 12, f - 9], [c + 11, f - 6], YB); catAt(); }
        else if (t < DV1) { const u = mov(t, DV, DV + 0.3), c = lerp(157, 149, u), fy = lerp(142, 138, u); catAt(); spinB(K, c, fy - 18, -1.25 * u, (D) => { const z = cl(u * 2.5); botS(D, c, fy, s, YB, { d: 0, na: 1, wide: 1 }); [-1, 1].forEach((q) => armB(D, c, fy, s, q, [c + q * 18, fy - lerp(18, 27, z)], [c + q * lerp(19, 13, z), fy - lerp(28, 48, z)], YB)); }); }
        else { const u = mov(t, DV1, HG), dn = mov(t, DN, DN1), back = mov(t, BKS, BKS1), up1 = mov(t, BKS1 - 0.4, BKS1 - 0.2), c = lerp(149, BX, u) + mov(t, DN, DN1) * 6 * (1 - up1), sit = t > BKS1 - 0.2, f = lerp(142, 130, up1); if (!sit) ell(K, c, 143, 12, 1, SHD); if (t < DN1) { const cy = lerp(116, 112, u) + dn * 8, w = Math.sin(t * 5) * 2 * (1 - dn); botS(K, c, f, s, YB, { d: -1, na: 1, happy: u > 0.9 ? 1 : 0 }); if (t < DN + 0.35) { armB(K, c, f, s, 1, [c + 2, f - 9], [c - 20, cy + 6], YB); drape(K, 118, cy, Math.round(w)); armB(K, c, f, s, -1, [c - 14, f - 12], [c - 19, cy + 3], YB); } else { armB(K, c, f, s, 1, [c + 12, f - 9], [c + 11, f - 6], YB); armB(K, c, f, s, -1, [c - 13, f - 10], [c - 16, f - 8], YB); } }
          else { const g = t < BKS1 + 0.9; botS(K, c, f, s, YB, { sit: sit ? 1 : 0, d: -2, na: 1, happy: t > TH ? 1 : 0 }); armB(K, c, f, s, 1, [c + 11, f - 10], [c + 10, f - 5], YB); if (g && t < 16.6) { const p = kfE(t, [[16, 141, 134], [16.3, 137, 141], [16.6, 128, 141]]); bread(K, p[0], p[1], 1); armB(K, c, f, s, -1, [c - 7, f], [p[0] + 6, p[1] + 1], YB); } else if (t > BKS1 + 0.6) { stick(K, [c - 15, f - 12], [113, 103], br); armB(K, c, f, s, -1, [c - 12, f - 8], [c - 15, f - 12], YB); } else armB(K, c, f, s, -1, [c - 11, f - 9], [c - 11, f - 5], YB); } void back; }
      }, (g) => { const A = mpl(g, "must stay on", { size: 15, fill: "#FFF6CF" }).g, B = mpl(g, "your phone", { size: 15, fill: "#E3F1FF" }).g; return (t) => { popQ(A, t, LA, 84, 140); popQ(B, t, LB, 129, 47); }; });
    },
  };
  SC.birdhouses = {
    dur: 22, still: 19,
    build(svg, api) {
      const G = 138, D1 = "#5F4E93", H = { a: [59, 56], b: [92, 47], c: [126, 58], d: [62, 83], e: [168, 33] }, B1 = { c: "#FFFFFF", w: "#8FC3F7" }, B2 = { c: "#CDB8FF", w: "#A58BEF" }, B3 = { c: "#FFE08C", w: "#DDBF3A" }, B4 = { c: "#8FC3F7", w: "#6C8EF5" }, SM = 0.72, P1 = 2.6, P2 = 4.3, P3 = 5.9, IN1 = 6.5, L2 = 6.9, F2 = 7.8, A2 = 8.7, L3 = 10, F3 = 11, A3 = 12.4, L4 = 12.9, ST4 = 14.1, ST5 = 14.9, HP = 15.3, CI = 16.2, CI1 = 17.8;
      const house = (K, x, f, w, h, c, r, door, rh = Math.round(w * 0.36)) => { const q = Math.floor(w / 2); K.rbox(x - q, f - h, w, h, c); K.R(x - q + 1, f - h + 1, 1, h - 2, "#FFFFFF"); poly(K, [[x - q - 4, f - h + 1], [x, f - h - rh - 2], [x + q + 3, f - h + 1]], r); K.R(x - 1, f - h - rh + 2, 3, 1, "#FFFFFF"); K.rbox(x - q - 3, f - 1, w + 6, 3, "#F6E3BC"); if (door) door(K, x, f - 2); };
      const doors = { dot: (K, x, f) => { pxDisc(K, x, f - 8, 3, OUTL); pxDisc(K, x, f - 8, 2, D1); }, slit: (K, x, f) => { K.rbox(x - 2, f - 14, 5, 14, D1); }, arch: (K, x, f) => { pxDisc(K, x, f - 7, 5, OUTL); K.R(x - 5, f - 7, 11, 7, OUTL); pxDisc(K, x, f - 7, 4, D1); K.R(x - 4, f - 7, 9, 7, D1); }, wide: (K, x, f) => { K.rbox(x - 14, f - 10, 29, 10, D1); }, sq: (K, x, f) => { poly(K, [[x, f - 14], [x + 6, f - 7], [x, f], [x - 6, f - 7]], D1); } };
      /* somebody at home looks out */
      const peek = (K, x, y, r, c, t, bk1 = 1) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, r + 1, OUTL); pxDisc(K, x, y, r, c); const b = Math.floor(t * 1.3 + x) % 5 === 0; [-Math.max(1, r - 2), Math.max(1, r - 2)].forEach((a) => K.R(x + a, y - 1, 1, b ? 1 : 2, OUTL)); if (bk1) { K.R(x - 1, y + 1, 3, 1, "#C9A24B"); K.P(x, y + 2, "#C9A24B"); } };
      const fl = (t, p = 0) => [1, 0.55, -0.7, 0.55][Math.floor(t * 11 + p) % 4];
      /* a bird on its way with its suitcase */
      const trav = (K, p, sz, C, k, t, sc, ph = 0) => { const y = p[1]; suit(K, p[0], y + 9, sc); K.R(Math.round(p[0]), Math.round(y) - 3, 1, 4, OUTL); birdK(K, p[0], y, sz, C.c, C.w, k, { fly: fl(t, ph) }); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, rbox } = K; K.vgrad(0, 0, SW, 112, "#C6E9FF", "#F6FCFF", 6); sunC(K, 18, 18, 9); cloudS(K, 26, 56); cloudS(K, 190, 78); ell(K, 34, 116, 58, 14, "#D5F2DF"); ell(K, 170, 117, 60, 12, "#D5F2DF"); R(0, 112, SW, 38, "#C6EED2"); R(0, 112, SW, 1, "#A9DDBB"); for (let i = 0; i < 34; i++) { const x = (i * 67 + 13) % 200, y = 117 + ((i * 37) % 30); R(x, y, 1, 2, "#A3DAB6"); R(x + 2, y - 1, 1, 3, "#A3DAB6"); }
        /* the big mint tree */
        poly(K, [[84, 80], [101, 80], [102, 112], [109, 124], [76, 124], [84, 112]], "#D9B98A"); R(88, 90, 1, 26, "#B8925E"); R(95, 86, 1, 20, "#B8925E"); const wv = Math.round(Math.sin(t * 1.3)); lump(K, [[92, 60, 48, 24], [58, 66, 26, 19], [128, 66, 25, 18], [92, 38, 34, 18]], "#9FE3C4"); [[92, 58, 44, 21], [60, 64, 22, 15], [126, 64, 21, 14], [90, 36, 29, 14]].forEach(([x, y, a, b]) => ell(K, x, y, a, b, "#B5ECD2")); for (let i = 0; i < 40; i++) { const a = i * 2.4, r = 0.25 + ((i * 37) % 60) / 90, x = 92 + Math.cos(a) * 54 * r, y = 58 + Math.sin(a) * 27 * r; R(Math.round(x) + wv, Math.round(y), 3, 1, i % 2 ? "#7FD8AE" : "#D3F6E5"); }
        /* six houses, each with another door */
        const shA = t > P1 + 0.2 && t < P1 + 0.9, shB = t > P2 + 0.2 && t < P2 + 0.9; void shA; void shB; house(K, H.a[0], H.a[1], 17, 17, "#FFF0B8", "#8FC3F7", doors.dot); house(K, H.b[0], H.b[1], 17, 19, "#E3F1FF", "#CDB8FF", doors.slit); house(K, H.c[0], H.c[1], 19, 17, "#F1ECFF", "#6C8EF5", doors.arch); house(K, H.d[0], H.d[1], 36, 14, "#FFFFFF", "#FFE08C", doors.wide, 7);
        { const x = H.e[0], y = H.e[1] + 5 + Math.round(Math.sin(t * 1.6)); lump(K, [[x - 10, y + 2, 9, 4], [x + 10, y + 2, 9, 4], [x, y, 12, 5]], "#FFFFFF"); R(x - 14, y + 5, 28, 1, "#DCEEFF"); house(K, x, y - 4, 17, 17, "#D3F6E5", "#A58BEF", doors.sq); if (t > A3 + 0.4) { peek(K, x, y - 13, 3, B3.c, t); suit(K, x + 12, y - 2, "#A6E6C8"); } }
        /* the house on the ground, with a door at the side and a round window */
        const HX = 178, hin = mov(t, ST4 - 0.1, ST5), hdn = mov(t, ST4 - 0.75, ST4 - 0.15), rock = t > ST5 && t < ST5 + 0.5 ? Math.round(Math.sin(t * 24)) : 0;
        /* the family in the wide house */
        const kids = [[32, 0.0], [40, 0.35], [48, 0.7]]; { const y = H.d[1] - 6; if (t > A2 + 0.5) peek(K, H.d[0] - 9, y, 3, B2.c, t); kids.forEach(([x, d], i) => { void x; if (t > A2 + 0.6 + d) peek(K, H.d[0] - 1 + i * 6, y + 1, 2, "#E6DEFF", t + i, 0); }); if (t > A2) suit(K, H.d[0] - 20, H.d[1], "#FFE08C"); }
        if (t > IN1 + 0.2) peek(K, H.c[0], H.c[1] - 9, 3, "#FFFFFF", t); if (t > P3) suit(K, H.c[0] + 13, H.c[1], "#CDB8FF");
        /* the first bird looks into two houses and takes the third */
        { const q = [[0.3, -20, 20], [1.5, 30, 60], [P1, H.a[0] - 9, H.a[1] - 2], [P1 + 1.1, H.a[0] - 9, H.a[1] - 2], [P2, H.b[0] - 10, H.b[1] - 1], [P2 + 1.1, H.b[0] - 10, H.b[1] - 1], [P3, H.c[0] - 12, H.c[1] - 2]], p = kfE(t, q); if (t > 0.3 && t < P3) { const at = (t > P1 && t < P1 + 1.1) || (t > P2 && t < P2 + 1.1), sh = (t > P1 + 0.5 && t < P1 + 1) || (t > P2 + 0.5 && t < P2 + 1); if (at) { birdK(K, p[0], p[1], SM, B1.c, B1.w, 1, { hd: [sh ? Math.round(Math.sin(t * 26) * 2) : 2, 0], tw: 1 }); suit(K, p[0] - 6, p[1] + 10, "#CDB8FF"); } else trav(K, p, SM, B1, 1, t, "#CDB8FF"); } else if (t >= P3 && t < IN1) { const u = mov(t, P3, IN1), D = clip(K, 0, 0, lerp(200, H.c[0] + 4, u), 200); birdK(D, lerp(H.c[0] - 12, H.c[0] + 2, u), H.c[1] - 2 - u * 1, lerp(SM, 0.4, u), B1.c, B1.w, 1, {}); } }
        /* the second brings its whole family */
        { const at = (x0, a, tx, ty, ph) => kfE(t, [[0.5 + a * 0.3, x0 - 70, 60], [1.9 + a * 0.3, x0, G], [F2 + a, x0, G], [F2 + 0.45 + a, 27, 102 + ph], [A2 - 0.12 + a, 35, 81], [A2 + a, tx, ty]]); [[18, 0, SM, B2, 0], ...kids.map(([x, d], i) => [x, d, 0.46, { c: "#E6DEFF", w: "#CDB8FF" }, i + 1])].forEach(([x, d, z, C, i]) => { const tx = i ? H.d[0] - 1 + (i - 1) * 6 : H.d[0] - 9, p = at(x, d, tx, H.d[1] - 2, i * 2), wait = t > 1.9 + d * 0.3 && t < F2 + d, end = A2 + d; if (t > end + 0.25) return; if (wait) { birdK(K, x, G + (i ? 1 : 0), z, C.c, C.w, 1, { hop: bump(t, L2 + d * 0.6, 4, 0.25), up: t > L2 ? 1 : 0 }); } else if (t > end) birdK(clip(K, H.d[0] - 14, H.d[1] - 13, H.d[0] + 15, H.d[1] - 2), tx, H.d[1] - 1, z * 0.7, C.c, C.w, 1, {}); else if (i) birdK(K, p[0], p[1], z, C.c, C.w, 1, { fly: fl(t, i) }); else trav(K, p, z, C, 1, t, "#FFE08C"); }); if (t > 1.9 && t < F2) suit(K, 7, G + 1, "#FFE08C"); }
        /* the third flies up to the cloud */
        { const q = [[1.5, -30, 84], [3, 64, G - 1], [F3, 64, G - 1], [F3 + 0.4, 112, 100], [F3 + 0.8, 160, 76], [F3 + 1.1, 187, 54], [A3, 184, 33]], p = kfE(t, q); if (t < A3) { if (t > 3 && t < F3) { birdK(K, 64, G - 1, SM, B3.c, B3.w, 1, { up: t > L3 ? 1 : 0, hop: bump(t, L3, 4, 0.25) }); suit(K, 79, G + 1, "#A6E6C8"); } else trav(K, p, SM, B3, t > F3 + 1 ? -1 : 1, t, "#A6E6C8", 2); } else if (t < A3 + 0.4) { const u = mov(t, A3, A3 + 0.4); birdK(K, lerp(184, H.e[0], u), lerp(33, 31, u), lerp(SM, 0.35, u), B3.c, B3.w, -1, {}); } }
        /* the last one is huge */
        { const S4 = 1.9, wq = [[ST4 - 0.7, 126, 0], [ST4, 146, 0]], X4 = Math.round(kfE(t, wq)[0]), p = kfE(t, [[2.2, 250, 40], [3.8, 126, G + 2]]), look = t > L4 + 0.3 && t < L4 + 0.9; if (t > 2.2 && t < 3.8) { birdK(K, p[0], p[1], S4, B4.c, B4.w, -1, { fly: fl(t, 1) }); suit(K, lerp(p[0] - 4, 160, mov(t, 3.4, 3.8)), Math.min(p[1] + 9, G + 8), "#CFE3FA"); } else if (t >= 3.8) { const hop = t > HP && t < 21 ? bump((t - HP) % 1.6, 0.1, 3, 0.25) : bump(t, L4, 4, 0.3) + (goesK(t, wq) ? (Math.floor(t * 7) % 2) * 2 : 0); ell(K, X4, G + 2, 20, 1, SHD); birdK(K, X4, G + 2, S4, B4.c, B4.w, look && t < L4 + 0.6 ? 1 : 1, { up: look || t % 3 < 1.1 ? 1 : 0, hop, hd: [hin * 16, hdn * 10 + hop], tw: hin > 0.9 ? Math.round(Math.sin(t * 9) * 2) : 0 }); } }
        /* the ground house goes over the head of the last bird, its window shows the face */
        { const f = G + 3, x = HX + rock; ell(K, x, f, 20, 1, SHD); house(K, x, f, 32, 32, "#FFF6DF", "#7FD8AE", null); rbox(x - 16, f - 27, 3, 20, D1); const wy = f - 20; pxDisc(K, x, wy, 10, OUTL); pxDisc(K, x, wy, 9, "#FFFFFF"); pxDisc(K, x, wy, 8, hin > 0.75 ? "#FFF6BF" : D1); if (hin > 0.75) { const D = pxPaint({ fillStyle: "", fillRect(a, b, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((a + i - x) ** 2 + (b + j - wy) ** 2 < 70) K.R(a + i, b + j, 1, 1, this.fillStyle); } }), z = lerp(-8, -3, mov(t, ST5 - 0.2, ST5 + 0.1)); pxDisc(D, x + z, wy + 1, 8, OUTL); D.R(x + z - 12, wy - 5, 12, 13, OUTL); pxDisc(D, x + z, wy + 1, 7, B4.c); D.R(x + z - 12, wy - 4, 12, 11, B4.c); poly(D, [[x + z + 5, wy - 1], [x + z + 11, wy + 2], [x + z + 5, wy + 4]], YLW); const e = x + z; if (t > HP) { D.R(e, wy - 3, 4, 1, OUTL); D.P(e - 1, wy - 2, OUTL); D.P(e + 4, wy - 2, OUTL); D.R(e - 1, wy + 3, 2, 2, "#F2B8C6"); } else { D.R(e + 1, wy - 3, 3, 3, OUTL); D.P(e + 1, wy - 3, "#FFFFFF"); } } }
        if (t > 3.8) suit(K, 160, G + 8, "#CFE3FA", 1);
        /* the cat reads the tag on the last suitcase */
        if (t > CI) { const u = run1(t, CI, CI1), x = lerp(-24, 126, u), at = u >= 1; catW(K, x, G + 9, 1, { s: at ? 0 : t * 9, wide: at ? 1 : 0, d: at ? 2 : 0, up: at ? -5 - (Math.floor(t * 1.6) % 2) : 0 }); }
      }, (g) => { const A = mpl(g, "one maker's agent", { size: 15, fill: "#FFFFFF" }).g, B = mpl(g, "many agents", { size: 15, fill: "#F1ECFF" }).g, C = mpl(g, "cloud work", { size: 15, fill: "#FFF6CF" }).g, D = mpl(g, "local models", { size: 15, fill: "#E3F1FF" }).g; return (t) => { const a = kfE(t, [[1.6, 56, 27], [P1 + 1.1, 56, 27], [P2, 92, 14], [P2 + 1.1, 92, 14], [P3, 128, 27]]), b = kfE(t, [[L2 + 0.4, 34, 116], [L2 + 0.9, 62, 96]]), c = kfE(t, [[F3 + 0.3, 37, 111], [F3 + 0.9, 110, 100], [F3 + 1.6, 168, 57]]); popQ(A, t, 2.4, a[0], a[1]); popQ(B, t, L2, b[0], b[1]); popQ(C, t, L3, c[0], c[1]); popQ(D, t, L4, 142, 90); }; });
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
