/* Bright coded scenes for "Best Claude Code plugins, by job". Vanilla JS, no library.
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
  /* one cookie: brown with dark chips */
  const cookie = (K, x, y, b = 0) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, 5, OUTL); pxDisc(K, x, y, 4, "#D3A067"); K.R(x - 2, y - 3, 3, 1, "#EBC797"); [[-2, 0], [1, -1], [0, 2], [2, 2]].forEach(([a, c]) => K.R(x + a, y + c, 1, 1, "#6B4A33")); };
  /* a power strip turned by a: c its middle, w its length, n its sockets */
  const pstrip = (K, c, w, a, col, n) => { rr(K, c, w, 11, a, 3, col); const q = turn2(c, a); for (let i = 0; i < n; i++) { const p = q((i - (n - 1) / 2) * 9 - 3, 0).map(Math.round); pxDisc(K, p[0], p[1], 3, col === "#FFFFFF" ? "#D5DEEC" : "#FFFFFF"); K.R(p[0] - 1, p[1], 1, 1, OUTL); K.R(p[0] + 1, p[1], 1, 1, OUTL); } const e = q(w / 2 - 4, 0).map(Math.round); K.R(e[0] - 1, e[1] - 2, 3, 5, "#5FC296"); };
  /* a loose cable through some points */
  const cable = (K, pts, c) => { const p = spline(pts); p.forEach((q) => K.R(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, OUTL)); p.forEach((q) => K.R(Math.round(q[0]), Math.round(q[1]), 1, 1, c)); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Best Claude Code plugins, by job", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), FL = 116; hall(K, AW, AH, FL, "#FFF6DE", "#FFFDF6", "#F6E8C6"); pane(K, 8, 10, 38, 42); R(5, 52, 44, 3, "#DDB98D"); pane(K, 272, 6, 38, 30); R(269, 36, 44, 3, "#DDB98D");
        /* sunlight on the floor */
        poly(K, [[56, 128], [120, 128], [96, 147], [20, 147]], "rgba(255,246,214,0.55)", null);
        /* the shelves for the silly gadgets */
        box(50, 62, 62, 4, "#DDB98D"); R(51, 63, 60, 1, "#F2DDBD"); [56, 102].forEach((x) => box(x, 66, 4, 6, "#C29468")); box(260, 80, 58, 4, "#DDB98D"); R(261, 81, 56, 1, "#F2DDBD"); [266, 306].forEach((x) => box(x, 84, 4, 6, "#C29468"));
        /* the trunk of the palm: one line, with a strip across it every few steps */
        const sw = br * 1.6, T = spline([[134, 105], [152, 105], [157, 94], [154, 74], [158, 54], [169, 35], [190, 20]].map(([x, y]) => [x + sw * cl((100 - y) / 70), y])), len = T.length;
        /* the cables, hanging down like the leaves */
        const A0 = T[Math.floor(len * 0.86)], A1 = T[Math.floor(len * 0.7)], A2 = T[Math.floor(len * 0.52)], A3 = T[Math.floor(len * 0.36)], TP = T[len - 1];
        cable(K, [TP, [TP[0] + 22, 8], [262, 6], [292, 26], [300, 52]], "#6C8EF5"); cable(K, [A0, [A0[0] + 4, 14], [214, 10], [262, 44], [268, 70]], "#5FC296"); cable(K, [TP, [TP[0] - 14, 8], [152, 6], [130, 18], [128, 32]], "#B69CFF"); cable(K, [A1, [A1[0] - 20, 22], [118, 26], [106, 40], [97, 58]], "#5FC296"); cable(K, [A2, [A2[0] - 16, 44], [122, 50], [92, 74], [76, 64]], "#6C8EF5"); cable(K, [A2, [A2[0] + 18, 52], [190, 84], [204, 128], [236, 134], [266, 128]], "#E0B84A"); cable(K, [A3, [A3[0] + 22, 72], [182, 104], [176, 132], [214, 141], [262, 136]], "#B69CFF"); cable(K, [A3, [A3[0] - 14, 70], [128, 84], [122, 72], [112, 66]], "#E0B84A"); cable(K, [A1, [A1[0] + 16, 40], [196, 56], [186, 90], [168, 96], [154, 84]], "#6C8EF5"); cable(K, [T[Math.floor(len * 0.44)], [136, 74], [130, 96], [142, 114], [152, 96]], "#5FC296"); cable(K, [A0, [A0[0] - 6, 18], [152, 26], [140, 52], [150, 62]], "#E0B84A");
        /* the one poor socket in the wall */
        rbox(122, 96, 20, 16, "#FFFFFF"); R(123, 97, 18, 1, "#EAF4FF"); [127, 136].forEach((x) => { pxDisc(K, x, 104, 3, "#D9DCE4"); R(x - 1, 104, 1, 1, OUTL); R(x + 1, 104, 1, 1, OUTL); });
        /* the tower itself */
        T.forEach((p, i) => { if (i % 2 === 0) pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, OUTL); }); T.forEach((p) => pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, "#C9CFDC"));
        const ST = [["#FFFFFF", 157, 97, 0.03, 44], ["#8FC3F7", 153, 85, -0.07, 36], ["#FFE08C", 157, 73, 0.06, 46], ["#BFF0D8", 153, 61, -0.05, 36], ["#E6DEFF", 159, 49, 0.12, 46], ["#FFFFFF", 162, 37, 0.3, 36], ["#8FC3F7", 173, 27, 0.55, 42], ["#BFF0D8", 185, 18, 0.85, 32]]; ST.forEach(([c, x, y, a, w], i) => { const p = [x + sw * cl((100 - y) / 70), y], n = w > 40 ? 4 : 3, at = turn2(p, a); if (i % 3 === 1) { const e = at(w / 2 + 4, -1); rr(K, e, 9, 9, a, 2, "#FFFFFF"); } if (i % 3 === 2) { const e = at(-w / 2 - 4, 1); rr(K, e, 9, 9, a, 2, "#FFE08C"); } pstrip(K, p, w, a, c, n); }); rr(K, [137, 104], 11, 11, 0, 2, "#FFFFFF"); R(135, 103, 4, 2, "#C9CFDC"); seg1(K, [143, 105], [150, 104], OUTL, 5); seg1(K, [143, 105], [150, 104], "#C9CFDC", 3);
        /* a toaster and a fan on the left */
        { const x = 68, f = 61, j = Math.round(Math.max(0, Math.sin(w4 * 2)) * 4); rbox(x - 6, f - 18 - j, 12, 9, "#EBC797"); R(x - 4, f - 16 - j, 8, 6, "#F8E6C8"); rbox(x - 12, f - 13, 25, 13, "#B69CFF"); R(x - 10, f - 12, 21, 1, "#E6DEFF"); R(x - 8, f - 13, 17, 1, OUTL); rbox(x + 12, f - 9 + (j > 2 ? 0 : 2), 4, 3, "#FFFFFF"); R(x - 9, f, 4, 1, OUTL); R(x + 6, f, 4, 1, OUTL); }
        { const x = 97, y = 42, f = 61; box(x - 1, y + 9, 4, 8, "#C9CFDC"); rbox(x - 7, f - 4, 15, 5, MNT); pxDisc(K, x, y, 13, OUTL); pxDisc(K, x, y, 12, "#F3FBFF"); for (let b = 0; b < 4; b++) { const a = w4 * 3 + (b * Math.PI) / 2; for (let k = 3; k < 11; k++) pxDisc(K, Math.round(x + Math.cos(a + k * 0.05) * k), Math.round(y + Math.sin(a + k * 0.05) * k), k > 5 ? 2 : 1, MNT); } pxDisc(K, x, y, 2, OUTL); pxDisc(K, x, y, 1, "#FFFFFF"); }
        /* a disco ball on the longest leaf */
        { const x = 128, y = 42; rbox(x - 3, y - 14, 7, 5, "#C9CFDC"); pxDisc(K, x, y, 11, OUTL); const TL = ["#8FC3F7", "#E6DEFF", "#FFFFFF", "#BFF0D8", "#B69CFF"]; for (let j = -10; j <= 10; j++) { const v = Math.floor(Math.sqrt(10.5 * 10.5 - j * j)); for (let i = -v; i <= v; i++) { const u = Math.floor((i + 12 + (Math.floor(t * 4) % 4)) / 4), r = Math.floor((j + 12) / 4); K.P(x + i, y + j, (i + 12 + (Math.floor(t * 4) % 4)) % 4 === 0 || (j + 12) % 4 === 0 ? "#8E9AC6" : TL[(u * 2 + r * 3) % 5]); } } }
        /* a fish tank on the right shelf */
        { const x = 268, y = 52; box(x, y, 44, 28, "#EAF6FF"); R(x + 1, y + 6, 42, 21, "#A9DCF7"); R(x + 1, y + 6, 42, 1, "#FFFFFF"); R(x + 1, y + 23, 42, 4, "#FFE9A0"); [[x + 7, 3], [x + 11, 2]].forEach(([a, k]) => { for (let j = 0; j < 12; j++) R(a + (Math.sin(j * 0.8 + w4 * k) > 0 ? 1 : 0), y + 22 - j, 2, 1, "#5FC296"); }); const fx = Math.round(x + 25 + Math.sin(w4) * 7), d = Math.cos(w4) >= 0 ? 1 : -1; ell(K, fx, y + 14, 6, 3, OUTL); ell(K, fx, y + 14, 5, 2, "#FFCA54"); [0, 1, 2].forEach((k) => R(fx - d * (6 + k), y + 14 - k, 1, k * 2 + 1, "#FFCA54")); R(fx + d * 3, y + 13, 1, 1, OUTL); [0, 1].forEach((k) => { const by = (t * 0.5 + k * 0.5) % 1; P(x + 36 + k * 2, y + 21 - Math.round(by * 14), "#FFFFFF"); }); box(x - 1, y - 2, 46, 3, "#6C8EF5"); }
        /* a tiny piano */
        { const x = 262, y = 102, nt = Math.floor(t * 4) % 6; ell(K, x + 23, 143, 24, 2, SHD); box(x, y, 46, 40, "#EBCFA3"); R(x + 1, y + 1, 44, 2, "#F8E6C8"); box(x + 7, y + 5, 32, 9, "#FFFFFF"); [0, 1, 2].forEach((j) => R(x + 10, y + 7 + j * 2, 26, 1, "#C3CBD8")); box(x - 3, y + 17, 52, 9, "#FFFFFF"); for (let i = 0; i < 12; i++) R(x + 1 + i * 4, y + 18, 1, 7, "#A7AEBB"); [0, 1, 3, 4, 5, 7, 8, 10].forEach((i) => R(x + i * 4, y + 18, 3, 4, OUTL)); R(x + 2 + nt * 8, y + 22, 3, 3, "#BFF0D8"); box(x + 4, y + 29, 38, 8, "#DDB98D"); }
        /* the ladder and the agent on its toes */
        { const lx = 230; [[-10, -17], [10, 17]].forEach(([a, b]) => { seg1(K, [lx + a, 84], [lx + b, 143], OUTL, 5); seg1(K, [lx + a, 84], [lx + b, 143], "#C29468", 3); }); for (let i = 0; i < 5; i++) { const y = 94 + i * 11, w = 10 + (y - 84) * 0.12; R(Math.round(lx - w), y, Math.round(w * 2), 4, OUTL); R(Math.round(lx - w), y + 1, Math.round(w * 2), 2, "#EBCFA3"); } rbox(lx - 14, 82, 29, 5, "#EBCFA3");
          const wb = Math.round(br), h = [213 + wb, 36]; cable(K, [[h[0] - 1, h[1] + 4], [207, 62], [200, 96], [210, 122], [252, 138], [262, 132]], "#5FC296"); robo(K, lx + wb, 81, SK, { d: -3, up: 2, aL: h, aR: [lx + 17 + wb, 60] }); R(lx - 7 + wb, 81, 5, 1, OUTL); R(lx + 3 + wb, 81, 5, 1, OUTL); rbox(h[0] - 6, h[1] - 9, 10, 8, "#FFFFFF"); R(h[0] - 5, h[1] - 12, 2, 3, OUTL); R(h[0], h[1] - 12, 2, 3, OUTL); pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, SK.l); }
        /* the calm one: one neat cable, one lamp, one coffee */
        { const y = 139; R(30, 118, 3, 2, OUTL); [[[24, 122], [24, 138]], [[24, 138], [46, 138]]].forEach(() => 0); }
        { const c = "#6C8EF5", L = [[127, 104], [127, 120], [40, 120], [34, 120]]; for (let i = 0; i < 3; i++) seg1(K, L[i], L[i + 1], OUTL, 3); for (let i = 0; i < 3; i++) seg1(K, L[i], L[i + 1], c, 1); rbox(124, 101, 7, 7, c); }
        { const g = 0.5 + br * 0.04; for (let r = 0; r < 3; r++) ell(K, 27, 103, 27 - r * 6, 21 - r * 5, `rgba(255,232,150,${(0.28 * g * 2).toFixed(2)})`); ell(K, 24, 143, 18, 2, SHD); box(8, 119, 32, 24, "#DDB98D"); R(9, 120, 30, 1, "#F2DDBD"); box(12, 126, 24, 7, "#EBCFA3"); R(22, 129, 4, 1, "#83603F"); box(12, 136, 24, 5, "#EBCFA3"); rbox(17, 115, 15, 4, "#6C8EF5"); seg1(K, [24, 115], [19, 103], OUTL, 3); seg1(K, [24, 115], [19, 103], "#6C8EF5", 1); seg1(K, [19, 103], [27, 94], OUTL, 3); seg1(K, [19, 103], [27, 94], "#6C8EF5", 1); poly(K, [[24, 88], [33, 91], [41, 102], [22, 102]], "#6C8EF5"); R(25, 100, 15, 2, "#FFF3CC"); ell(K, 32, 104, 6, 2, "#FFE08C"); }
        { const n = "stanley", x = 58, yy = 78; ell(K, x + 18, 143, 30, 3, SHD); fig(clip(K, 0, 0, AW, yy + 52), n, x, yy, 0, 0); smile(K, n, x, yy); const pt = "#474A5E"; rbox(x - 7, 126, 50, 11, pt); R(x - 5, 127, 46, 1, "#5B6078"); rbox(x + 3, 131, 15, 9, "#83603F"); rbox(x + 18, 131, 15, 9, "#83603F"); R(x + 4, 132, 13, 1, "#A37853"); R(x + 19, 132, 13, 1, "#A37853"); armW(K, n, [x + 5, yy + 45], [x - 3, yy + 51]); const cy = 114 + Math.round(br * 0.6); [0, 1].forEach((i) => { const s = (t * 0.5 + i * 0.5) % 1; R(Math.round(x + 49 + i * 4 + Math.sin(s * 6)), Math.round(cy - 9 - s * 10), 1, 3, "#C9CFDC"); }); rbox(x + 46, cy - 7, 11, 11, "#FFFFFF"); R(x + 48, cy - 6, 7, 2, "#83603F"); R(x + 57, cy - 5, 3, 1, OUTL); R(x + 59, cy - 5, 1, 6, OUTL); R(x + 57, cy + 1, 3, 1, OUTL); arm2(K, n, [x + 31, yy + 45], [x + 41, yy + 49], [x + 46, cy + 3]); }
      });
    },
  };
  /* a kettle: x its middle, f its foot; the handle on the right, the button on the left */
  const kettle = (K, x, f, on, t) => {
    const { R, rbox } = K, j = on && Math.floor(t * 10) % 2 ? 1 : 0; tube(K, [[x + 9, f - 27], [x + 19, f - 26], [x + 19, f - 10], [x + 11, f - 8]], 3, BLU, null);
    poly(K, [[x - 10, f - 12], [x - 18, f - 21], [x - 13, f - 24], [x - 8, f - 20]], "#EAF4FF"); poly(K, [[x - 9, f - 28], [x + 8, f - 28], [x + 13, f - 5], [x - 14, f - 5]], "#FFFFFF"); R(x - 8, f - 25, 2, 18, "#DCEEFF"); R(x + 7, f - 22, 2, 16, "#DCE3EE"); R(x - 11, f - 13, 23, 3, "#8FC3F7");
    rbox(x - 9, f - 32 - j, 19, 5, "#8FC3F7"); R(x - 7, f - 31 - j, 15, 1, "#DCEEFF"); rbox(x - 2, f - 35 - j, 5, 4, "#FFCA54"); rbox(x - 16, f - 5, 32, 5, BLU); rbox(x - 15, f - 11, 7, 7, on ? MNT : "#FFE08C"); R(x - 13, f - 9, 2, 2, "#FFFFFF");
  };
  /* a round robot vacuum: x its middle, y the row where it touches the floor */
  const vac = (K, x, y, o = {}) => {
    const { R, rbox } = K, { d = 0, up = 0, happy = 0, t = 0, run = 0 } = o; x = Math.round(x); y = Math.round(y); if (run) [-15, 14].forEach((q, i) => { const s = Math.floor(t * 12 + i) % 2; R(x + q - s, y - 1, 3, 1, MND); R(x + q + 1, y - 2 + s, 1, 2, MND); });
    rbox(x - 14, y - 10, 29, 10, "#FFFFFF"); R(x - 13, y - 2, 27, 1, "#D9DCE4"); ell(K, x, y - 11, 13, 2, OUTL); ell(K, x, y - 11, 12, 1, MNT); R(x - 7, y - 12, 10, 1, "#D3F6E5"); rbox(x - 2, y - 14, 5, 3, "#FFCA54");
    [x - 6 + d, x + 4 + d].forEach((q) => { if (happy) { K.P(q, y - 5, OUTL); R(q + 1, y - 6, 1, 1, OUTL); K.P(q + 2, y - 5, OUTL); } else { R(q, y - 7 - up, 3, 4, OUTL); K.P(q, y - 7 - up, "#FFFFFF"); } }); R(x - 1 + d, y - 3, 3, 1, OUTL); K.P(x - 2 + d, y - 4, OUTL); K.P(x + 2 + d, y - 4, OUTL);
  };
  SC.vacuum = {
    dur: 14.4, still: 13.8,
    build(svg, api) {
      const L = { call: "runs when called", self: "runs by itself" };
      const W0 = 0.5, W1 = 1.7, PR = 2.2, BO = 2.5, N = "pam", Y = 40, KX = 63, CT = 92, AX = 111, AF = 110, HX = 177, HY = 124, SX = 94, SY = 134;
      /* each trip: f the crumb falls, o the vacuum starts, a it is there, b it turns, h it is home again */
      const T3 = [{ f: 5, o: 5.7, a: 6.3, b: 6.7, h: 7.4 }, { f: 8.1, o: 8.5, a: 8.95, b: 9.2, h: 9.65 }, { f: 9.9, o: 10.1, a: 10.45, b: 10.6, h: 10.95 }], UP = 11.3, WT = 11.45, WA = 11.75;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 114, "#FFF6DE", "#FFFDF6", "#F6E8C6"); pane(K, 120, 14, 42, 38); R(117, 52, 48, 3, "#DDB98D");
        /* cups on a board, over the sofa a small picture */
        box(6, 22, 34, 4, "#DDB98D"); [[9, MNT], [19, "#CDB8FF"], [29, "#FFE08C"]].forEach(([x, c]) => { rbox(x, 13, 8, 9, c); R(x + 1, 14, 1, 6, "#FFFFFF"); }); box(172, 56, 22, 18, "#C29468"); R(174, 58, 18, 14, "#EAF6FF"); R(174, 66, 18, 6, "#BFF0D8"); pxDisc(K, 186, 62, 2, "#FFE08C");
        /* the person comes past the counter */
        const bo = t > BO, k = mov(t, W0, W1), px = Math.round(lerp(-44, 5, k)), bob = t > W0 && t < W1 && Math.floor(t * 8) % 2 ? 1 : 0, py = Y - bob; fig(K, N, px, py, 1, 0); if (bo) smile(K, N, px, py);
        /* the thread of a very small spider, from the handle to the wall */
        const s0 = [KX + 18, CT - 24], s1 = [82, 38], sp = bo ? lerp(0.45, 0.93, mov(t, BO + 0.1, BO + 0.9)) : 0.45 + Math.sin(t * 1.5) * 0.02; seg1(K, s0, s1, "#A7AEBB", 1); [[-3, -4], [0, -5], [3, -4], [4, -1]].forEach(([a, b]) => seg1(K, s1, [s1[0] + a, s1[1] + b], "#C9CFDC", 1)); { const x = Math.round(lerp(s0[0], s1[0], sp)), y = Math.round(lerp(s0[1], s1[1], sp)); [[-4, -2], [-4, 1], [4, -2], [4, 1]].forEach(([a, b]) => seg1(K, [x, y], [x + a, y + b], OUTL, 1)); pxDisc(K, x, y, 2, "#5B6478"); R(x - 1, y - 1, 1, 1, "#FFFFFF"); R(x + 1, y - 1, 1, 1, "#FFFFFF"); }
        /* the counter and the kettle */
        box(-2, CT, 90, 5, "#DDB98D"); R(0, CT + 1, 87, 1, "#F2DDBD"); box(-2, CT + 4, 88, 32, "#F6E2C2"); [28, 57].forEach((x) => R(x, CT + 6, 1, 29, "#E0C79C")); R(-1, CT + 32, 86, 3, "#E6CDA2");
        kettle(K, KX, CT, bo, t); if (bo) for (let i = 0; i < 4; i++) { const s = (t * 0.7 + i * 0.25) % 1, x = KX - 16 - s * 3 + Math.sin(s * 7 + i) * 2, y = CT - 26 - s * 24; if (t - BO > i * 0.3) pxDisc(K, Math.round(x), Math.round(y), s < 0.3 ? 1 : s < 0.75 ? 2 : 1, "#C6D9EA"); }
        { const pk = mov(t, PR - 0.35, PR) * (1 - mov(t, BO + 0.5, BO + 0.9)), rest = [px + 38, CT - 1], h = [lerp(rest[0], KX - 16, pk), lerp(rest[1], CT - 7, pk)]; armW(K, N, [px + 5, py + 45], [px + 3, CT - 1]); armW(K, N, [px + 31, py + 45], h); }
        /* the sofa, with a dark gap under it where the vacuum lives */
        ell(K, 177, 126, 20, 2, SHD); [159, 191].forEach((x) => box(x, 109, 4, 17, "#C29468")); R(163, 111, 28, 14, "rgba(60,54,90,0.35)");
        const tr = T3.find((q) => t >= q.o && t < q.h); let v = 0, run = 0; if (tr) { v = t < tr.a ? io(cl((t - tr.o) / (tr.a - tr.o))) : t < tr.b ? 1 : 1 - io(cl((t - tr.b) / (tr.h - tr.b))); run = t < tr.a || t > tr.b ? 1 : 0; } else if (t > WT) { v = io(cl((t - WT) / (WA - WT))); run = t < WA ? 1 : 0; }
        const vx = lerp(HX, SX, v), vy = lerp(HY, SY, Math.min(1, v * 3)), out = v > 0.12, wait = t > WA, cl0 = (q) => vac(q, vx, vy, { t, run, d: out ? (tr && t > tr.b ? 2 : -1) : -2, up: wait ? 2 : 0, happy: tr && t > tr.a && t < tr.b + 0.2 ? 1 : 0 }); if (!out) cl0(K);
        rbox(159, 80, 36, 24, "#B69CFF"); R(161, 81, 32, 2, "#D9CCFF"); R(177, 84, 1, 14, "#9A7FE6"); rbox(161, 97, 32, 9, "#CDB8FF"); R(177, 98, 1, 7, "#9A7FE6"); [156, 190].forEach((x) => { rbox(x, 91, 8, 18, "#B69CFF"); R(x + 1, 92, 5, 1, "#E6DEFF"); }); rbox(159, 105, 36, 6, "#B69CFF"); rbox(180, 87, 10, 10, "#FFE08C"); R(182, 89, 6, 1, "#FFF6DC");
        /* the agent at its desk, a cookie in the left hand */
        ell(K, AX + 8, 127, 32, 2, SHD); stool(K, AX, AF, 126, 10); [120, 145].forEach((x) => box(x, 99, 4, 27, "#C29468")); R(124, 113, 21, 3, OUTL); R(124, 114, 21, 1, "#DDB98D");
        const bite = [4.6, 7.8, 9.6].find((a) => t >= a && t < a + 0.8), up = mov(t, UP, UP + 0.35), nb = t < UP - 0.35 ? (t > 4.8 ? 1 : 0) + (t > 8 ? 1 : 0) + (t > 9.8 ? 1 : 0) : 0, bk1 = bite ? Math.sin(cl((t - bite) / 0.8) * Math.PI) : 0, sw = mov(t, UP - 0.35, UP - 0.1), hd = [lerp(lerp(AX - 18, AX - 15, bk1), AX - 19, up), lerp(lerp(AF - 11, AF - 17, bk1), AF - 48, up)], ty = !bite && t < UP - 0.3 ? Math.floor(t * 9) % 2 : 0;
        robo(K, AX, AF, SK, { d: t > UP ? -3 : bite ? -2 : 2, up: t > UP ? -2 : 0, happy: bite && t > bite + 0.35 ? 1 : 0, aL: hd, aR: [AX + 18 + ty * 4, 93 + (ty ? 0 : 1)] });
        { const c = [hd[0] - 3, hd[1] - 4]; if (sw <= 0 || sw >= 1 || t > UP) { cookie(K, c[0], c[1]); for (let i = 0; i < nb; i++) pxDisc(K, Math.round(c[0]) + [4, 5, 1][i], Math.round(c[1]) + [-3, 1, -5][i], 2, "#FFFBEF"); } }
        box(117, 95, 35, 5, "#DDB98D"); R(118, 96, 33, 1, "#F2DDBD"); { const DT = 95; poly(K, [[137, DT - 18], [151, DT - 18], [148, DT - 1], [134, DT - 1]], "#A7AEBB"); poly(K, [[139, DT - 16], [149, DT - 16], [146, DT - 3], [136, DT - 3]], "#EAF4FF", null); R(140, DT - 13, 7, 1, "#8FC3F7"); R(139, DT - 9, 6, 1, "#C3CBD8"); box(121, DT - 3, 15, 3, "#C9CFDC"); }
        /* the crumbs */
        T3.forEach((q) => { const g = cl((t - q.f) / 0.4); if (t > q.f && t < q.a) { const y = lerp(AF - 20, SY - 1, g * g); R(Math.round(SX) - 2, Math.round(y) - 3, 4, 4, OUTL); R(Math.round(SX) - 1, Math.round(y) - 2, 2, 2, "#D3A067"); } });
        if (out) { ell(K, Math.round(vx), Math.round(vy), 14, 1, SHD); cl0(K); }
      }, (g) => {
        const A = mpl(g, L.call, { size: 20, fill: PYL }).g, B = mpl(g, L.self, { size: 20, fill: MNL }).g; return (t) => { popPut(A, t, BO + 0.3, 170, 448); popPut(B, t, T3[0].a, SX * 4, 572); };
      });
    },
  };
  /* one of the cast at half the size, 18 wide and 32 high; r how many rows; arms are thin */
  const small = (K, n, x, y, r = 32) => K.agent(n, Math.round(x), Math.round(y), r);
  const arm1 = (K, n, a, b) => { a = a.map(Math.round); b = b.map(Math.round); seg1(K, a, b, OUTL, 5); seg1(K, a, b, tint(n, 6, 21), 3); K.rbox(b[0] - 2, b[1] - 2, 5, 5, tint(n, 8, 10)); };
  /* a parasol from the side: x its pole, y its top, r half its width, k how far it is open */
  const para = (K, x, y, r, h, k, a, b) => { x = Math.round(x); y = Math.round(y); const w = Math.max(2, Math.round(r * k)), hh = Math.round(lerp(h * 1.7, h, k)); K.R(x - 1, y - 3, 3, 4, OUTL); K.R(x, y - 2, 1, 3, "#FFCA54"); for (let j = 0; j <= hh; j++) { const v = Math.round(w * Math.sqrt(1 - Math.pow(1 - j / hh, 2))); K.R(x - v - 1, y + j, v * 2 + 3, 1, OUTL); for (let i = -v; i <= v; i++) { const u = Math.floor(((i / Math.max(1, v)) * 0.999 + 1) * 2.5); K.P(x + i, y + j, u % 2 ? b : a); } } for (let i = -w - 1; i <= w + 1; i++) K.R(x + i, y + hh + 1, 1, 1, OUTL); if (k > 0.8 && r > 9) for (let q = 0; q < 5; q++) { const c = Math.round(x - w + (w * 2 * (q + 0.5)) / 5); K.R(c - 1, y + hh + 1, 3, 1, q % 2 ? b : a); K.R(c - 1, y + hh + 2, 3, 1, OUTL); } };
  SC.parasol = {
    dur: 15.2, still: 14.6,
    build(svg, api) {
      const L = { loc: "local: you, in this repository", pro: "project: everyone in this repository", usr: "user: you, in every project" };
      const FY = 104, O0 = 0.6, O1 = 1.2, C0 = 2.9, C1 = 4.6, PU = [5.2, 6, null, 6.8], ST = 8.4, HT = 8.7, ON = 9.3, X0 = 9.6, X1 = 10.3, X2 = 10.6, X3 = 13, N = "jim", ME = 7, MY = 64, SEAT = [53, 74, 95, 116], WHO = ["pam", "oscar", "phyllis", "stanley"], RY = 44, TY = 92, LX = 47, RX = 138;
      const hat = (K, x, y) => { const { R, rbox } = K; x = Math.round(x); y = Math.round(y); R(x - 1, y - 13, 3, 8, OUTL); R(x, y - 13, 1, 8, "#C29468"); rbox(x - 6, y - 6, 13, 7, "#FFE08C"); R(x - 5, y - 2, 11, 1, "#B69CFF"); rbox(x - 11, y, 23, 3, "#FFE08C"); R(x - 9, y + 1, 19, 1, "#FFF3CC"); para(K, x, y - 19, 10, 6, 1, "#B69CFF", "#FFFFFF"); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 100, "#BFE6FB", "#F7FDFF", 8); pxDisc(K, 186, 16, 10, "#FFF1C2"); pxDisc(K, 186, 16, 8, "#FFE08C"); [[128, 14]].forEach(([x, y]) => { [[0, 0, 4], [6, -3, 5], [13, 0, 4]].forEach(([a, b, r]) => pxDisc(K, x + a, y + b, r, "#FFFFFF")); R(x - 2, y + 1, 18, 4, "#FFFFFF"); });
        /* roofs far away, the rail, the terrace floor */
        [[0, 74, 20, "#E6DEFF"], [22, 66, 18, "#FFF1D2"], [44, 78, 26, "#DDF1EA"], [74, 70, 18, "#E6DEFF"], [96, 76, 24, "#FFF1D2"], [124, 68, 20, "#DDF1EA"]].forEach(([x, y, w, c]) => { R(x, y, w, 40, c); R(x, y, w, 2, "#CDB8E8"); for (let j = y + 6; j < 100; j += 8) for (let i = x + 3; i < x + w - 4; i += 7) R(i, j, 3, 4, "#BFE3FA"); });
        R(0, 86, 156, 2, "#FFFFFF"); R(0, 88, 156, 1, "#B9C3D4"); for (let x = 3; x < 156; x += 7) R(x, 88, 2, 15, "#FFFFFF"); R(0, FY - 2, SW, 48, "#F3E4C6"); R(0, FY - 2, SW, 1, "#D8C29A"); for (let y = FY + 7; y < 150; y += 9) R(0, y, SW, 1, "#E2CFA8"); for (let x = 12; x < SW; x += 30) R(x, FY - 1, 1, 47, "#E8D8B6");
        /* the house on the roof with two other doors */
        box(157, 48, 46, 66, "#FFF1D2"); box(154, 43, 50, 6, "#CDB8E8"); R(155, 44, 48, 1, "#E6DEFF"); [[161, MNT, "#D3F6E5"], [182, "#B69CFF", "#E6DEFF"]].forEach(([x, c, l]) => { box(x - 1, 73, 17, 41, "#C29468"); box(x + 1, 75, 13, 39, c); R(x + 2, 76, 11, 1, l); R(x + 3, 80, 9, 12, l); R(x + 11, 97, 2, 2, "#FFFFFF"); rbox(x + 2, 60, 11, 8, "#FFE08C"); R(x + 3, 58, 5, 3, OUTL); R(x + 4, 59, 3, 2, "#FFE08C"); });
        /* the end of the awning rolls out on a thin leg, behind everybody */
        const ro = io(cl((t - C0) / (C1 - C0))), ex = Math.round(lerp(RX - 4, LX, ro)); if (t > C0 - 0.2) { box(ex, RY + 2, 3, 71, "#C9CFDC"); pxDisc(K, ex + 1, 115, 2, OUTL); }
        /* sunlight on every seat that has no shade yet, shade on the others */
        SEAT.forEach((x, i) => { const o = PU[i] ? mov(t, PU[i] + 0.35, PU[i] + 0.7) : 0; if (o < 0.5) poly(K, [[x + 2, 54], [x + 16, 54], [x + 21, 112], [x - 3, 112]], "rgba(255,226,130,0.34)", null); else R(x - 2, 64, 21, 48, "rgba(70,90,150,0.10)"); });
        /* the four at the long table */
        const pull = (i) => (PU[i] ? mov(t, PU[i], PU[i] + 0.25) - mov(t, PU[i] + 0.55, PU[i] + 0.85) : 0); WHO.forEach((n, i) => { const x = SEAT[i]; box(x + 1, 82, 17, 30, "#EBCFA3"); small(K, n, x, 67, 27); arm1(K, n, [x + 2, 89], [x + 1, TY - 1]); });
        /* the small table: one chair, one parasol */
        { const op = bk(cl((t - O0) / (O1 - O0))) || 0; box(25, 40, 3, 74, "#EBCFA3"); if (t > O1) R(8, 56, 36, 56, "rgba(70,90,150,0.08)"); else poly(K, [[6, 40], [40, 40], [44, 112], [2, 112]], "rgba(255,226,130,0.3)", null); box(ME + 1, 82, 17, 30, "#EBCFA3"); const away = t > X0; if (!away) { const st = Math.round(mov(t, ST, ST + 0.3) * 4), y = MY - st + 3; small(K, N, ME, y, 30); if (t < O1 + 0.5) arm1(K, N, [ME + 15, y + 22], [26, lerp(86, 74, cl((t - O0 + 0.3) / 0.3))]); else if (t > HT - 0.3) { const g = mov(t, HT, HT + 0.4), g2 = mov(t, HT + 0.35, ON); arm1(K, N, [ME + 15, y + 22], [lerp(34, ME + 21, g2), lerp(88, y + 5, g)]); if (t > HT) hat(K, lerp(36, ME + 9, g2), lerp(89, y + 2, g)); } else arm1(K, N, [ME + 15, y + 22], [ME + 20, TY - 1]); }
          para(K, 26, 35, 20, 13, cl(op, 0.08, 1.08), "#8FC3F7", "#FFFFFF"); box(4, TY, 42, 5, "#DDB98D"); R(5, TY + 1, 40, 1, "#F2DDBD"); box(23, TY + 5, 5, 17, "#C29468"); box(17, 112, 17, 3, "#C29468"); if (t < HT) hat(K, 36, 89); rbox(12, TY - 5, 11, 6, "#C9CFDC"); R(13, TY - 4, 9, 1, "#FFFFFF"); }
        /* the long table */
        box(50, TY, 86, 5, "#DDB98D"); R(51, TY + 1, 84, 1, "#F2DDBD"); [53, 129].forEach((x) => box(x, TY + 5, 4, 17, "#C29468")); R(57, 104, 72, 3, OUTL); R(57, 105, 72, 1, "#DDB98D"); SEAT.forEach((x) => { rbox(x + 4, TY - 5, 11, 6, "#C9CFDC"); R(x + 5, TY - 4, 9, 1, "#FFFFFF"); });
        /* the crank, its post and the agent */
        box(RX, RY - 3, 5, 76, "#C9CFDC"); R(RX + 1, RY - 2, 1, 74, "#FFFFFF"); const tn = Math.PI + (t > C0 && t < C1 ? (t - C0) * 11 : 0), cc = [RX + 3, 100], hc = [cc[0] + Math.cos(tn) * 5, cc[1] + Math.sin(tn) * 5]; ell(K, 155, 124, 12, 2, SHD); mini(K, 155, 123, YE, { d: t > C1 && t < X2 ? -2 : -1, up: t > C1 && t < X2 ? 2 : 0, happy: t > C1 + 0.2 && t < ST ? 1 : 0, aL: t > C0 - 0.4 && t < C1 + 0.2 ? hc : [146, 117] }); pxDisc(K, cc[0], cc[1], 3, OUTL); pxDisc(K, cc[0], cc[1], 2, "#8E949E"); seg1(K, cc, hc.map(Math.round), OUTL, 2); if (t > C0 - 0.4 && t < C1 + 0.2) { pxDisc(K, Math.round(hc[0]), Math.round(hc[1]), 2, OUTL); R(Math.round(hc[0]) - 1, Math.round(hc[1]) - 1, 3, 3, YE.l); }
        /* the awning: a rail, and over each seat its own part, folded until its cord is pulled */
        if (t > C0 - 0.2) { SEAT.forEach((x, i) => { if (x - 1 < ex) return; const o = PU[i] ? bk(cl((t - PU[i] - 0.3) / 0.4)) : 0; if (o > 0.05) { const h = Math.round(16 * o); for (let j = 0; j < h; j++) { const e = Math.round((j / 16) * 1.5); for (let q = 0; q < 5; q++) R(x - 1 - e + q * 4 + (q ? e : 0), RY + 3 + j, 4 + (q === 0 || q === 4 ? e : 0), 1, q % 2 ? "#FFFFFF" : MNT); R(x - 2 - e, RY + 3 + j, 1, 1, OUTL); R(x + 19 + e, RY + 3 + j, 1, 1, OUTL); } R(x - 3, RY + 3 + h, 24, 1, OUTL); } else { rbox(x - 2, RY + 3, 22, 7, MNT); [3, 11].forEach((d) => R(x - 1 + d, RY + 4, 4, 5, "#FFFFFF")); R(x - 1, RY + 8, 20, 1, "rgba(38,34,46,0.18)"); } const p = pull(i), ky = Math.round(lerp(70, 80, p)); R(x + 20, RY + 6, 1, ky - RY - 6, "#8E7A3E"); pxDisc(K, x + 20, ky, 2, OUTL); R(x + 19, ky - 1, 3, 3, "#FFCA54"); });
          box(ex - 1, RY - 2, RX - ex + 3, 6, "#FFFFFF"); R(ex, RY - 1, RX - ex + 1, 1, "#EAF4FF"); for (let x = RX - 4; x > ex + 2; x -= 8) R(x - 3, RY, 4, 3, MNT); rbox(ex - 2, RY - 3, 6, 8, MND); }
        rbox(RX - 2, RY - 5, 9, 12, "#8FC3F7"); R(RX, RY - 3, 5, 1, "#DCEEFF");
        WHO.forEach((n, i) => { const x = SEAT[i], q = PU[i]; if (q && t > q - 0.3 && t < q + 1) { const ky = lerp(70, 80, pull(i)), g = mov(t, q - 0.3, q) - mov(t, q + 0.7, q + 1); arm1(K, n, [x + 15, 89], [lerp(x + 17, x + 20, g), lerp(TY - 1, ky, g)]); } else arm1(K, n, [x + 15, 89], [x + 17, TY - 1]); });
        /* the person with the hat walks past the other doors, along the front */
        if (t > X0) { const wk = t < X3, x = t < X1 ? lerp(ME, -24, io(cl((t - X0) / (X1 - X0)))) : lerp(-26, 172, cl((t - X2) / (X3 - X2))), fr = t > X1, f = fr ? 145 : 114, b = wk && Math.floor(t * 8) % 2 ? 1 : 0; if (fr) { ell(K, Math.round(x) + 9, f, 13, 2, SHD); small(K, N, x, f - 32 - b, 32); arm1(K, N, [x + 3, f - 10 - b], [x, f - 5 - b]); arm1(K, N, [x + 15, f - 10 - b], [x + 18, f - 5 - b]); hat(K, x + 9, f - 30 - b); } }
      }, (g) => {
        const o = { size: 17 }, A = mpl(g, L.loc, { ...o, fill: "#DCE5FF" }).g, B = mpl(g, L.pro, { ...o, fill: MNL }).g, C = mpl(g, L.usr, { ...o, fill: "#E6DEFF" }).g; return (t) => { popPut(A, t, O1 + 0.3, 168, 96); popPut(B, t, PU[0] + 0.7, 376, 150); popPut(C, t, X3 + 0.1, 500, 524); };
      });
    },
  };
  SC.backpack = {
    dur: 16, still: 15.4,
    build(svg, api) {
      const L = { every: "Every turn", inv: "When invoked" };
      /* the steps: left edge, right edge, height; and where the agent stands, when it hops and when it has landed */
      const ST = [[0, 39, 140], [39, 52, 131], [52, 65, 122], [65, 77, 113], [77, 130, 104], [130, 143, 95], [143, 163, 86], [163, 174, 77], [174, 202, 68]];
      const H = [[0.9, 1.25, 34, 46, 140, 131], [1.65, 2, 46, 59, 131, 122], [2.4, 2.75, 59, 71, 122, 113], [3.15, 3.5, 71, 84, 113, 104], [8.7, 9.4, 116, 133, 104, 95], [10, 10.7, 133, 147, 95, 86], [13.5, 13.85, 147, 163, 86, 77], [14.05, 14.4, 163, 183, 77, 68]];
      const OP = 3.9, TB = 4.4, RD = 5, PT = 6.4, PE = 7, W0 = 7.2, W1 = 8.5, CD = [11, 11.75, 12.5];
      const pos = (t) => { if (t < 0.7) return [lerp(-24, 34, t / 0.7), 140, 0, 1]; let x = 34, y = 140, b = 0, w = 0; for (const [a, e, x0, x1, y0, y1] of H) { if (t >= e) { x = x1; y = y1; b = t - e < 0.3 ? Math.round(Math.sin(((t - e) / 0.3) * Math.PI) * 2) : 0; } else if (t >= a) { const k = (t - a) / (e - a), hv = e - a > 0.5; x = lerp(x0, x1, io(k)); y = lerp(y0, y1, io(k)) - Math.sin(k * Math.PI) * (hv ? 2 : 6); b = hv ? Math.round((1 - k) * 2) : 0; w = 1; } } if (t > W0 && t < H[4][0]) { const k = cl((t - W0) / (W1 - W0)); x = lerp(84, 116, k); y = 104; w = k < 1 ? 2 : 0; } return [x, y, b, w]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 150, "#FFF6DE", "#FFFDF6", 8); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 150, "#F6E8C6"); pane(K, 14, 16, 40, 42); R(11, 58, 46, 3, "#DDB98D");
        /* the row of lockers on the landing */
        const dr = mov(t, OP, OP + 0.4) * (1 - mov(t, PT, PT + 0.4)), LK = [[102, "#8FC3F7"], [115, "#BFF0D8"], [128, "#E6DEFF"]]; LK.forEach(([x, c], i) => { box(x, 62, 14, 42, c); R(x + 1, 63, 12, 1, "#FFFFFF"); [68, 71, 74].forEach((y) => R(x + 4, y, 6, 1, "#6E7FA8")); R(x + 10, 84, 2, 4, "#FFFFFF"); if (i === 0 && dr > 0.03) { box(x, 62, 14, 42, "#5B6B9C"); R(x + 1, 74, 12, 1, "#8E9AC6"); R(x + 1, 90, 12, 1, "#8E9AC6"); if (t < TB + 0.1) { rbox(x + 2, 81, 11, 9, BLU); R(x + 3, 86, 9, 2, "#FFFFFF"); } [[2, 3, "#FFE08C"], [6, 3, MNT], [9, 3, "#B69CFF"]].forEach(([a, w, k]) => R(x + a, 66, w, 8, k)); } }); if (dr > 0.03) { const w = Math.round(12 * dr); poly(K, [[116, 62], [116 + w, 59], [116 + w, 107], [116, 104]], "#BFE0FB"); [69, 72, 75].forEach((y) => R(118, y, Math.max(1, w - 5), 1, "#6E7FA8")); }
        /* the steps */
        const now = pos(t); ST.forEach(([a, b, y], i) => { R(a, y, b - a, 150 - y, "#F6E2C2"); R(a, y, b - a + 1, 5, OUTL); R(a + (i ? 1 : 0), y + 1, b - a - 1 + (i ? 0 : 1), 3, "#DDB98D"); R(a + 1, y + 1, b - a - 1, 1, "#F2DDBD"); if (i) R(a, y, 1, ST[i - 1][2] - y + 1, OUTL); }); R(0, 146, SW, 4, "#EAD2A6");
        /* one small letter for every step; it turns mint when that message is sent */
        [[45, 141], [58, 132], [71, 123], [95, 114], [137, 105], [150, 96], [169, 87], [187, 78]].forEach(([x, y], i) => { const on = t > H[i][1]; if (i === 5) x = 148; rbox(x - 5, y - 3, 11, 8, on ? MNL : "#FFFFFF", on ? "#4E9C78" : "#B7A27C"); [[-3, 0], [-2, 1], [-1, 2], [0, 2], [1, 2], [2, 1], [3, 0]].forEach(([a, b]) => P(x + a, y - 2 + b, on ? "#4E9C78" : "#B7A27C")); });
        /* the chute in the front of the stairs, and the tray under it */
        poly(K, [[156, 91], [175, 91], [170, 99], [161, 99]], MNT); R(158, 92, 16, 1, "#D3F6E5"); tube(K, spline([[165, 100], [165, 114], [162, 124], [154, 131]]), 7, MNT, "#D3F6E5"); box(128, 137, 36, 7, "#8FC3F7"); R(129, 138, 34, 1, "#DCEEFF");
        const card = (x, y, c = 0) => { x = Math.round(x); y = Math.round(y); rbox(x - 4, y - 3, 9, 7, ["#FFFFFF", "#FFF3CC", "#EAF4FF"][c]); R(x - 2, y - 1, 2, 2, "#8FC3F7"); R(x + 1, y - 1, 2, 1, "#A7AEBB"); R(x + 1, y + 1, 2, 1, "#A7AEBB"); };
        CD.forEach((a, i) => { const q = t - a - 0.7; if (q > 0) { if (q > 0.45) { const k = cl((q - 0.45) / 0.35); card(lerp(151, 136 + i * 10, k), lerp(130, 134, k) - Math.sin(k * Math.PI) * 3, i); } } });
        poly(K, [[156, 93], [175, 93], [170, 99], [161, 99]], MNT); R(128, 137, 36, 1, OUTL); 
        /* the agent, its letter, its backpack */
        const [x0, y0, b, w] = now, x = Math.round(x0), y = Math.round(y0), book = t > PE, take = t > TB && t < RD, read = t >= RD && t < PT, put2 = t >= PT && t < PE, ci = CD.findIndex((a) => t >= a - 0.29 && t < a + 0.46), gone = CD.filter((a) => t > a).length, bend = b + (book && t < 13 && !w ? 1 : 0), fy = y; 
        if (t > 0.7 || x > 0) ell(K, x, fy, 13, 1, SHD);
        /* the pack hangs on its back, the cards stick out at the top */
        const px = x - 21, py = y - 22 + bend, CC = [[-6, -5, 0], [-2, -7, 1], [2, -5, 2], [5, -7, 0], [-4, -2, 1], [3, -2, 2]]; CC.slice(0, 6).forEach(([a, c, k], i) => { if (i < gone) return; card(px + a, py + c + (book ? 1 : 0), k); }); rbox(px - 8, py, 17, 20, "#B69CFF"); R(px - 6, py + 1, 13, 1, "#E6DEFF"); rbox(px - 8, py + 1, 17, 8, "#CDB8FF"); rbox(px - 2, py + 7, 5, 4, "#FFE08C"); R(px - 5, py + 13, 11, 1, "#9A7FE6");
        const bookAt = (c, open) => { const X = Math.round(c[0]), Y = Math.round(c[1]); if (open) { poly(K, [[X - 11, Y - 5], [X, Y - 3], [X, Y + 6], [X - 11, Y + 4]], "#FFFFFF"); poly(K, [[X, Y - 3], [X + 11, Y - 5], [X + 11, Y + 4], [X, Y + 6]], "#FFFFFF"); [0, 2, 4].forEach((d) => { R(X - 9, Y - 2 + d, 7, 1, "#A7AEBB"); R(X + 3, Y - 2 + d, 6, 1, "#A7AEBB"); }); R(X - 11, Y + 6, 23, 2, BLU); } else { rbox(X - 10, Y - 4, 21, 9, BLU); R(X - 9, Y + 1, 18, 2, "#FFFFFF"); R(X - 8, Y - 3, 16, 1, "#A9BEFB"); } }, TOP = [px, py - 9];
        if (book) bookAt(TOP, 0);
        const strain = book && t < H[6][0], pk = mov(t, CD[0] - 0.7, CD[0] - 0.4) * (1 - mov(t, CD[2] + 0.75, CD[2] + 0.95)), hl = ci >= 0 ? (() => { const a = CD[ci], e = mov(t, a - 0.29, a - 0.05) * (1 - mov(t, a + 0.2, a + 0.46)); return [lerp(x - 13, x - 15, e), lerp(y - 8, y - 27, e)]; })() : undefined;
        let aL = hl, aR = [x + lerp(15, 6, pk), y - 12 + bend], bk0 = null, op = 0; if (take) { const k = mov(t, TB, RD); bk0 = [lerp(109, x + 2, k), lerp(86, y - 10, k)]; aR = [bk0[0] + (k > 0.5 ? 9 : -4), bk0[1] + 2]; } else if (read) { op = t > RD + 0.2 && t < PT - 0.2 ? 1 : 0; bk0 = [x + 2, y - 10]; aL = [x - 9, y - 7]; aR = [x + 13, y - 7]; } else if (put2) { const k = mov(t, PT, PE); bk0 = [lerp(x + 2, TOP[0], k), lerp(y - 10, TOP[1], k) + Math.sin(k * Math.PI) * 2]; aL = [bk0[0] + 6, bk0[1] + 3]; } else if (t > OP - 0.4 && t < TB) aR = [102, 90]; const tp = mov(t, H[7][0], H[7][1]); if (t > H[7][0]) aR = [x + lerp(15, 6, tp), y - 11];
        const lk = read ? (Math.floor(t * 1.5) % 2 ? -1 : 2) : ci >= 0 ? (t < CD[ci] ? -3 : 3) : 2;
        if (put2) bookAt(bk0, 0);
        CD.forEach((a, i) => { const k = (t - a) / 0.7; if (k > 0 && k < 1) card(lerp(131, 165, k), lerp(60, 90, k) - Math.sin(k * Math.PI) * 46, i); }); /* a card flies over the head into the chute */
        robo(K, x, y + 0, SK, { d: lk, up: read ? -2 : ci >= 0 && t > CD[ci] ? -2 : 1, happy: t > H[7][1] ? 1 : 0, unsure: strain && (w || t < 11) ? 1 : 0, step: w === 2 ? 1 + (Math.floor(t * 3) % 2) : 0, aL: put2 ? undefined : aL, aR });
        if (put2) { const h = [bk0[0] + 8, bk0[1] + 3]; seg1(K, [x - 9, y - 14], h, OUTL, 5); seg1(K, [x - 9, y - 14], h, SK.c, 3); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.l); }
        R(x - 9, y - 19, 2, 9, "#9A7FE6"); 
        if (bk0 && !put2) { bookAt(bk0, op); if (read) [[x - 9, y - 6], [x + 14, y - 6]].forEach((h) => { pxDisc(K, h[0], h[1], 3, OUTL); pxDisc(K, h[0], h[1], 2, SK.l); }); }
        /* the letter in the free hand; it waits in the pocket while the book is read */
        if (!take && !read && !put2 && !(t > OP - 0.4 && t < TB)) { const lx = x + Math.round(lerp(19, 7, Math.max(tp, pk))), ly = y - 14 + bend; rbox(lx - 7, ly - 5, 14, 10, "#FFFFFF"); [[-5, -3], [-4, -2], [-3, -1], [-2, 0], [-1, 1], [0, 1], [1, 0], [2, -1], [3, -2], [4, -3]].forEach(([a, c]) => P(lx + a, ly + c, "#8FC3F7")); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]) + 2, 3, OUTL); pxDisc(K, Math.round(aR[0]), Math.round(aR[1]) + 2, 2, SK.l); }
        if (t > H[7][1] && t < H[7][1] + 0.9) [[-18, -52], [0, -58], [14, -52]].forEach(([a, c], i) => { if (Math.floor(t * 8 + i) % 2) { R(x + a, y + c, 1, 3, "#FFCA54"); R(x + a - 1, y + c + 1, 3, 1, "#FFCA54"); } });
      }, (g) => {
        const A = mpl(g, L.every, { size: 20, fill: "#E6DEFF" }).g, B = mpl(g, L.inv, { size: 20, fill: "#DCE5FF" }).g;
        return (t) => { const [x, y] = pos(t); popPut(A, t, 2.1, (x - 45) * 4, (y - 22) * 4); popPut(B, t, RD, 490, 468); /* left of the pack, below the lockers */ };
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
