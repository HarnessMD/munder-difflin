/* Bright coded scenes for "Automate Your Content With Muse". Vanilla JS, no library.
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
  /* the person of this page is always this one; everybody else is an agent */
  const YOU = "jim", MNT = "#7FD8AE";
  const mix = (a, b, k) => { const h = (s, i) => parseInt(s.slice(i, i + 2), 16); return "#" + [1, 3, 5].map((i) => Math.round(lerp(h(a, i), h(b, i), cl(k))).toString(16).padStart(2, "0")).join(""); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, "#BFF0D8"); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  /* a toy railway seen from above at an angle: a round bed, sleepers, two rails */
  const railway = (K, cx, cy, rx, ry, g = 5, n = 60) => {
    const q = ry / rx, at2 = (a, d) => [cx + Math.cos(a) * (rx + d), cy + Math.sin(a) * (ry + d * Math.max(q, 0.55))];
    for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * Math.PI * 2; seg1(K, at2(a, -g - 3), at2(a, g + 3), "#A37853", 3); }
    [-g, g].forEach((d) => { const L = []; for (let a = 0; a < Math.PI * 2; a += 0.004) { const p = at2(a, d); L.push([Math.round(p[0]), Math.round(p[1])]); } L.forEach(([x, y]) => K.R(x - 1, y, 2, 3, OUTL)); L.forEach(([x, y]) => K.R(x - 1, y, 2, 1, "#C9CFD6")); });
  };
  /* a flat film can: the top is a round lid with a hub */
  const can = (K, x, y, w = 18, h = 7) => { const { R, rbox } = K; rbox(x, y, w, h, "#8E949E"); R(x + 1, y + 1, w - 2, 2, "#E9EDF2"); R(x + Math.floor(w / 2) - 2, y + 1, 4, 1, "#8E949E"); R(x + 1, y + h - 2, w - 2, 1, "#6E7480"); };
  /* a framed picture, hills and a sun */
  const pic = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#FFCA54"); box(x + 2, y + 2, w - 4, h - 4, "#CFE6FA"); const X = x + 3, Y = y + 3, W = w - 6, H = h - 6; R(X + W - 5, Y + 1, 3, 3, "#FFF3C9"); for (let i = 0; i < W; i++) { const a = Math.max(1, Math.round(H * 0.3 + Math.sin(i / W * Math.PI * 1.5) * H * 0.25)); R(X + i, Y + H - a, 1, a, "#7FD8AE"); } };
  /* a film camera from the side, lens to the left, on a tripod */
  const cam = (K, x, y, foot, on) => {
    const { R, box, rbox } = K; [[x + 14, x + 1], [x + 15, x + 15], [x + 16, x + 29]].forEach(([a, b], i) => { seg1(K, [a, y + 18], [b, i === 1 ? foot + 1 : foot - 1], OUTL, 4); seg1(K, [a, y + 18], [b, i === 1 ? foot : foot - 2], "#C29468", 2); });
    [[x + 9, y - 6], [x + 23, y - 6]].forEach(([a, b]) => { pxDisc(K, a, b, 8, OUTL); pxDisc(K, a, b, 7, "#8FA9F8"); pxDisc(K, a, b, 2, OUTL); [[0, -4], [4, 0], [0, 4], [-4, 0]].forEach(([c, d]) => R(a + c, b + d, 1, 1, OUTL)); });
    rbox(x, y, 32, 18, "#4B4F5E"); R(x + 1, y + 1, 30, 2, "#6E7480"); box(x - 7, y + 4, 8, 10, "#6E7480"); poly(K, [[x - 13, y + 1], [x - 7, y + 4], [x - 7, y + 13], [x - 13, y + 16]], "#3A3843"); R(x - 13, y + 5, 1, 8, "#CFE6FA"); rbox(x + 22, y + 6, 6, 6, on ? MNT : "#8E949E"); R(x + 5, y + 8, 12, 1, "#8E949E"); R(x + 5, y + 11, 9, 1, "#8E949E");
  };
  /* somebody on a stool: the upper part of a cast member, then two legs down to the bar */
  const seated = (K, n, x, foot, o = {}) => {
    const { R, box, rbox } = K, y = foot - 41; seg1(K, [x + 4, foot - 13], [x + 1, foot], OUTL, 3); seg1(K, [x + 14, foot - 13], [x + 17, foot], OUTL, 3); R(x + 2, foot - 5, 15, 2, "#83603F"); K.agent(n, x, y, 28); rbox(x - 1, foot - 14, 20, 5, "#FFCA54"); R(x + 1, foot - 13, 16, 1, "#FFE9A8");
    [3, 10].forEach((d) => { box(x + d, foot - 16, 5, 11, "#3A3843"); rbox(x + d - 1, foot - 6, 7, 4, "#5E4430"); }); if (o.look) look(K, x, y, o.look); return y;
  };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 2.5,
    build(svg) {
      const CX = 160, CY = 92, RX = 141, RY = 42, tr = (x) => CY + RY * Math.sqrt(1 - ((x - CX) / RX) ** 2);
      const wheels = (K, x, y, L) => L.forEach((d) => { pxDisc(K, x + d, y - 4, 4, OUTL); pxDisc(K, x + d, y - 4, 3, "#FFCA54"); K.P(x + d, y - 4, OUTL); });
      const wagon = (K, x, col) => { const { R, box, rbox } = K, y = Math.round(tr(x)), a = x - 18; R(a, y + 1, 37, 2, "rgba(38,34,46,0.3)"); return { a, y, body() { rbox(a, y - 17, 36, 13, col); R(a + 2, y - 16, 32, 1, "rgba(255,255,255,0.6)"); R(a + 2, y - 7, 32, 1, "rgba(38,34,46,0.25)"); wheels(K, a, y, [8, 27]); } }; };
      return pxHero16(svg, "Your content, on a loop", (K, t) => {
        const { R, P, box, rbox, vgrad } = K, st = Math.floor(t * 3) % 2;
        /* the room: mint above, cream below, one big window */
        vgrad(0, 0, AW, 26, "#D9F3E6", "#E8F8EF", 5); for (let x = 9; x < AW; x += 18) R(x, 0, 1, 26, "#CBEADB"); R(0, 24, AW, 14, "#FFF6E0"); R(0, 24, AW, 2, "#FFFFFF"); R(0, 26, AW, 1, "#E9D9B6"); for (let x = 9; x < AW; x += 18) R(x, 28, 1, 7, "#F2E4C4"); R(0, 35, AW, 3, "#E2CBA3"); R(0, 38, AW, 1, "#B9976F");
        R(0, 39, AW, 141, "#E8CBA0"); for (let y = 47, k = 0; y < AH; y += 9, k++) { R(0, y, AW, 1, "#DDBB8C"); for (let x = (k % 2) * 22 + 8; x < AW; x += 44) R(x, y - 8, 1, 8, "#DDBB8C"); }
        box(128, 1, 84, 28, "#A37853"); vgrad(131, 4, 78, 22, "#BFE0F7", "#FFF7DC", 6); pxDisc(K, 195, 12, 6, "#FFF9E2"); pxDisc(K, 195, 12, 4, "#FFE08C"); [[137, 17], [162, 13]].forEach(([x, y]) => { pxDisc(K, x, y, 3, "#FFFFFF"); pxDisc(K, x + 5, y - 2, 4, "#FFFFFF"); pxDisc(K, x + 10, y, 3, "#FFFFFF"); }); [155, 183].forEach((x) => R(x, 3, 2, 24, "#A37853")); box(124, 27, 92, 4, "#C29468");
        /* the pool of daylight */
        poly(K, [[131, 31], [209, 31], [232, 86], [92, 86]], "rgba(255,250,214,0.45)", null); ell(K, 162, 86, 72, 18, "#FFF3C4"); ell(K, 162, 86, 62, 14, "#FFFBE6");
        railway(K, CX, CY, RX, RY, 5, 74);
        /* agents along the far side, each with a load ready */
        [["pam", 14, 0], ["dwight", 88, 1], ["oscar", 236, 2], ["phyllis", 288, 0]].forEach(([n, x, k], i) => {
          const y = [36, 12, 13, 36][i], b = Math.floor(t * 2 + i * 0.7) % 4 === 0 ? 1 : 0, d = x < 160 ? 1 : -1; R(x + 1, y + 32, 17, 2, "rgba(38,34,46,0.25)"); K.agent(n, x, y, 32); look(K, x, y, d); const hx = d > 0 ? x + 25 : x - 7, hy = y + 15 - b;
          if (k === 0) sheet(K, hx + d * 3, hy - 3, 13, 16, d * 8, 3); if (k === 1) pic(K, hx - 5, hy - 13, 18, 15); if (k === 2) can(K, hx - 12, hy - 7, 17, 7);
          arm(K, n, [x + (d > 0 ? 13 : 4), y + 22], [hx, hy + 2]);
        });
        /* the phone as the station sign */
        ell(K, 75, 106, 17, 4, OUTL); ell(K, 75, 105, 16, 3, "#C9CFD6"); R(72, 95, 7, 11, OUTL); R(73, 95, 5, 10, "#8E949E"); museph(K, 58, 46, 34, 53, { bz: 11 });
        /* the one seat for a person, before the camera */
        R(118, 91, 24, 2, "rgba(38,34,46,0.25)"); R(176, 91, 34, 2, "rgba(38,34,46,0.25)"); seated(K, YOU, 121, 91, { look: 1 }); cam(K, 176, 56, 91, 1);
        /* the train has stopped in front */
        const w1 = wagon(K, 160, "#B69CFF"), w2 = wagon(K, 202, "#8FA9F8"), w3 = wagon(K, 244, MNT); [[139, 0], [181, 0], [223, 0]].forEach(([x]) => { const y = Math.round(tr(x)) - 8; R(x - 5, y, 10, 3, OUTL); });
        [[-11, -5], [-4, 3], [4, -3], [10, 5]].forEach(([d, r], i) => sheet(K, 160 + d, w1.y - 21 - (i % 2) * 2, 13, 17, r, 3)); w1.body(); pic(K, 188, w2.y - 36, 28, 21); w2.body(); can(K, 229, w3.y - 23, 19, 7); w3.body();
        { const x = 97, y = Math.round(tr(118)); R(x, y + 1, 43, 2, "rgba(38,34,46,0.3)"); poly(K, [[x - 4, y - 2], [x + 4, y - 9], [x + 4, y - 2]], "#8E949E"); box(x + 6, y - 32, 7, 11, "#4B4F5E"); rbox(x + 4, y - 35, 11, 4, "#4B4F5E"); rbox(x + 1, y - 22, 28, 15, "#6C8EF5"); R(x + 3, y - 21, 24, 2, "#A9BEFF"); R(x + 18, y - 21, 2, 13, "#FFCA54"); R(x + 7, y - 21, 2, 13, "#FFCA54"); rbox(x - 1, y - 20, 4, 11, "#FFCA54"); box(x + 25, y - 32, 17, 25, "#6C8EF5"); box(x + 29, y - 28, 9, 9, "#DFF2FF"); rbox(x + 22, y - 36, 23, 5, "#B69CFF"); R(x + 1, y - 9, 41, 3, "#4B68C4"); wheels(K, x, y, [8, 18, 34]);
          const u = (t * 0.5) % 1; [[0, 2, 3], [4, -5, 4]].forEach(([a, b, r], i) => { const yy = y - 41 + b - Math.round(u * 3); pxDisc(K, x + 9 + a + i, yy, r + 1, "#C9D6E4"); pxDisc(K, x + 9 + a + i, yy, r, "#FFFFFF"); }); }
        /* two more in front: the last can goes in, the next sheet waits */
        { const x = 275, y = 108; R(x + 1, 139, 17, 2, "rgba(38,34,46,0.25)"); K.agent("angela", x, y, 32); look(K, x, y, -1); can(K, 248, 105 - st * 2, 19, 7); arm(K, "angela", [x + 4, y + 22], [264, 113 - st * 2]); }
        { const x = 26, y = 114; R(x + 1, 145, 17, 2, "rgba(38,34,46,0.25)"); K.agent("kevin", x, y, 32); look(K, x, y, 1); sheet(K, 55, 124, 14, 17, 6, 3); arm(K, "kevin", [x + 13, y + 22], [51, 131]); }
      }, (g) => { txt(g, 225, 165, "Muse", { "text-anchor": "middle", "font-size": 21, "font-weight": 700, fill: "#FFFFFF" }); });
    },
  };

  SC.loop = {
    dur: 12.8, still: 12,
    build(svg, api) {
      const CX = 100, CY = 82, RX = 62, RY = 46, N = ["sense", "decide", "produce", "record", "publish", "measure", "learn"], A = N.map((_, i) => -Math.PI / 2 + (i * Math.PI * 2) / 7), P0 = (a) => [CX + Math.cos(a) * RX, CY + Math.sin(a) * RY];
      /* leave, arrive for each of the seven runs */
      const RUN = [[2.1, 2.7], [3.7, 4.3], [5, 5.6], [7, 7.6], [8.7, 9.3], [9.7, 10.2], [10.6, 11.1]], WAIT = { 1: 2.8, 3: 5.7, 4: 7.7 }, D2 = 11.1;
      const pos = (t) => { let p = 0; RUN.forEach(([a, b]) => (p += io(cl((t - a) / (b - a))))); return p; };
      const LAB = [[127, 18], [176, 24], [186, 85], [130, 142], [70, 142], [14.5, 85], [30, 32]], WL = { 1: [176, 33.5], 3: [160, 142], 4: [40, 142] };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, p = pos(t), i0 = Math.floor(p + 0.001), a = -Math.PI / 2 + (p * Math.PI * 2) / 7, c = P0(a), cx = Math.round(c[0]), cy = Math.round(c[1]);
        /* a bright floor seen from above */
        K.vgrad(0, 0, SW, SH, "#F3FBF5", "#FFF4DC", 8); for (let y = 10; y < SH; y += 14) for (let x = (y / 14) % 2 ? 6 : 13; x < SW; x += 14) P(x, y, "#E6E2CC"); ell(K, CX, CY, RX - 8, RY - 7, "#FFFFFF"); ell(K, CX, CY, RX - 10, RY - 9, "#FFF9E6");
        railway(K, CX, CY, RX, RY, 4, 46);
        const AR = [0, ["...#...", "..##...", ".######", "#######", ".######", "..##...", "...#..."], ["...#...", "..###..", ".#####.", "#######", "..###..", "..###..", "..###.."]];
        if (t > 1.2) [[0, 0], [3, 1], [5, 2]].forEach(([i, k]) => { const m = A[i] + Math.PI / 7, [x, y] = P0(m).map(Math.round); pxDisc(K, x, y, 7, OUTL); pxDisc(K, x, y, 6, "#FFFFFF"); K.rows(x - 3, y - 3, k ? AR[k] : ["##.....", "###...#", ".###..#", "..###.#", "...####", "....###", ".######"], "#4B68C4"); });
        /* seven stations: a small platform with a lamp, yellow where a person is needed */
        A.forEach((q, i) => { if (t < 0.1 + i * 0.17) return; const [x, y] = [CX + Math.cos(q) * (RX + 11), CY + Math.sin(q) * (RY + 8)].map(Math.round), here = Math.abs(((p % 7) - i + 7) % 7) < 0.05, you = i === 1 || i === 3 || i === 4; pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, here ? MNT : you ? "#FFCA54" : "#C9D7FF"); });
        /* the phone, inside the circle on the left */
        const lit = t > 9.2; R(52, 104, 28, 2, "rgba(38,34,46,0.22)"); if (lit) { K.rbox(49, 53, 35, 57, "#FFF0BC", "#FFF0BC"); K.rbox(51, 55, 31, 53, "#FFE08C", "#FFE08C"); }
        /* a sheet comes out of the top of the phone and drops into the cart at the top */
        const out = (t0, flat) => { const u = oc(cl((t - t0) / 0.4)), f = io(cl((t - flat) / 0.45)); if (u <= 0 || f >= 1) return; const h = [66, lerp(69, 49, u)], q = f > 0 ? qb(h, [82, 2], [99, 26], f) : h; sheet(K, q[0], q[1], 14, 17, f * 8, 3); };
        if (t < 2) out(1.25, 1.6); else out(9.95, D2);
        museph(K, 53, 57, 27, 49, lit ? { a: "#FFE08C", b: "#FFF8DF", bz: 9 } : { bz: 9 });
        /* the person: at decide, on the stool, at publish, back on the stool */
        const m1 = io(cl((t - 3.7) / 0.9)), m2 = io(cl((t - 7) / 0.6)), m3 = io(cl((t - 9) / 0.7)), sit = (t > 4.6 && t < 7) || t > 9.7; cam(K, 117, 76, 109, t > 5.8 && t < 6.9);
        const px = Math.round(t < 7 ? lerp(106, 83, m1) : t < 9 ? lerp(83, 90, m2) : lerp(90, 83, m3)), py = Math.round(t < 7 ? lerp(41, 70, m1) : lerp(76, 74, m3)), wk = (m1 > 0 && m1 < 1) || (m2 > 0 && m2 < 1) || (m3 > 0 && m3 < 1) ? Math.floor(t * 8) % 2 : 0;
        if (!sit) { seg1(K, [87, 96], [84, 109], OUTL, 3); seg1(K, [97, 96], [100, 109], OUTL, 3); R(85, 104, 15, 2, "#83603F"); rbox(82, 95, 20, 5, "#FFCA54"); }
        if (sit) seated(K, YOU, 83, 109, { look: 1 }); else { R(px + 1, py + 32, 17, 2, "rgba(38,34,46,0.22)"); K.agent(YOU, px, py - wk, 32); if (t < 3.8) look(K, px, py, 1); }
        /* two agents beside produce */
        const b1 = t > 4.2 && t < 5; K.agent("pam", 179, 45, 32); K.agent("dwight", 179, 93, 32); look(K, 179, 45, -1); look(K, 179, 93, -1);
        /* the cart and its load */
        const has = (t > 2 && t < 10.2), pk = pop(t, 4.3), tk = pop(t, 4.65), ck = t > 6.5 && t < 10.2, sk = pop(t, 8.2) > 0 && t < 10.2, y0 = cy - 11, sink = Math.round(io(cl((t - 9.75) / 0.4)) * 16), fresh = t >= D2 + 0.45;
        ell(K, cx, cy + 3, 13, 3, "rgba(38,34,46,0.25)");
        if (has && sink < 16) { sheet(K, cx - 1, y0 - 7 + sink / 2, 17, Math.max(5, 20 - sink), 0, pk > 0 ? 0 : 4); if (sink < 3) { if (pk > 0) { box(cx - 8, y0 - 15 + sink, 13, 9, "#CFE6FA"); R(cx - 7, y0 - 10 + sink, 11, 3, MNT); R(cx + 1, y0 - 14 + sink, 2, 2, "#FFCA54"); } if (tk > 0.6 && !sk) K.rows(cx - 1, y0 - 5 + sink, ["......#", ".....##", "#...##.", "##.##..", ".###...", "..#...."], GRN); } }
        if (fresh) sheet(K, cx - 1, y0 - 7, 17, 20, 0, 4);
        rbox(cx - 12, y0, 24, 12, "#6C8EF5"); R(cx - 10, y0 + 1, 20, 1, "#A9BEFF"); if (ck && sink < 3) can(K, cx - 9, y0 + 3, 18, 7); [-7, 7].forEach((d) => { pxDisc(K, cx + d, cy + 2, 3, OUTL); pxDisc(K, cx + d, cy + 2, 2, "#FFCA54"); }); if (sk && sink < 3) done(K, cx + 9, y0 - 12, pop(t, 8.2), 7);
        /* hands: the point, the picture and the tick, the can, the stamp */
        if (t > 2.8 && t < 3.7) { const k = io(cl((t - 2.8) / 0.3)) - io(cl((t - 3.4) / 0.25)); if (k > 0) arm(K, YOU, [px + 13, py + 22], [px + 13 + 13 * k, py + 22 - 13 * k]); }
        if (t > 4.05 && t < 4.6) arm(K, "pam", [183, 67], [168, 76]); if (t > 4.45 && t < 5) arm(K, "dwight", [183, 115], [170, 93]);
        const f = io(cl((t - 6) / 0.5)); if (t > 5.9 && t < 6.5) { const q = qb([134, 86], [156, 88], [127, 114], f); can(K, Math.round(q[0]) - 9, Math.round(q[1]) - 3, 18, 7); }
        if (t > 7.7 && t < 8.6) { const k = Math.sin(cl((t - 7.75) / 0.8) * Math.PI), sx = cx + 9, sy = Math.round(lerp(90, 97, k)); box(sx - 6, sy, 13, 5, MNT); box(sx - 2, sy - 5, 5, 6, "#A37853"); arm(K, YOU, [px + 4, py + 22], [sx + 1, sy - 5]); }
      }, (g) => {
        const L = N.map((s, i) => mpl(g, s, { size: 19, h: 33, pad: 8, fill: "#FFFFFF" })), W = Object.keys(WAIT).map((i) => [mpl(g, "waits for you", { size: 16.5, h: 29, pad: 7, fill: "#FFE08C" }).g, WAIT[i], WL[i]]);
        txt(g, 266, 256, "Muse", { "text-anchor": "middle", "font-size": 19, "font-weight": 700, fill: "#FFFFFF" });
        return (t) => { const n = ((Math.round(pos(t)) % 7) + 7) % 7, still = RUN.every(([a, b]) => t <= a || t >= b); L.forEach((c, i) => { popPut(c.g, t, 0.1 + i * 0.17, LAB[i][0] * 4, LAB[i][1] * 4); c.c.r.setAttribute("fill", t > 1.4 && still && n === i ? "#BFF0D8" : "#FFFFFF"); }); W.forEach(([q, a, [x, y]]) => popPut(q, t, a, x * 4, y * 4)); };
      });
    },
  };

  SC.hooks = {
    dur: 9.8, still: 9.2,
    build(svg, api) {
      const C = [39, 101, 163], COL = ["#B69CFF", "#FFCA54", "#8FA9F8"], DT = 116, BW = 35, BH = 23, Y0 = 56, IN = [1.7, 4, 6.1], OUT = [2.4, 4.7, 6.8], OK = 7.8;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 132);
        const bal = C.map((c, i) => { const k = io(cl((t - OUT[i]) / 0.75)), sw = (1 - k) * Math.sin(t * 1.7 + i * 2) * 1.2; return { k, x: Math.round(c + sw), y: Math.round(lerp(Y0, DT - BH, k)), rx: Math.round(lerp(29, 17, k)), ry: Math.round(lerp(21, 17, k)) }; });
        /* the agent walks along behind the boxes */
        const X = (i) => C[i] - 37, w0 = oc(cl((t - 0.9) / 0.7)), w1 = io(cl((t - 3.2) / 0.7)), w2 = io(cl((t - 5.35) / 0.7)), ax = Math.round(lerp(-22, X(0), w0) + (X(1) - X(0)) * w1 + (X(2) - X(1)) * w2), wk = [w0, w1, w2].some((k) => k > 0 && k < 1) ? Math.floor(t * 8) % 2 : 0, ay = DT - 31;
        const n = t < 3.2 ? 0 : t < 5.35 ? 1 : 2;
        K.agent("oscar", ax, ay - wk, 32); look(K, ax, ay - wk, 1);
        /* each box: the back edge, the page of the source inside, then its front */
        C.forEach((c, i) => { const x = c - 17, y = DT - BH, b = bal[i]; box(x, y - 5, BW, 8, "#83603F"); R(x + 2, y - 3, BW - 4, 5, "#5E4430"); if (b.k < 0.95) { box(x + 7, y - 9, 20, 14, "#FFFFFF"); R(x + 10, y - 6, 14, 1, "#6C8EF5"); R(x + 10, y - 3, 10, 1, "#B8BEC6"); } });
        /* where the big balloon was, dotted */
        bal.forEach((b, i) => { if (b.k > 0.6) for (let j = 0; j < 34; j++) { const a = (j / 34) * Math.PI * 2; R(Math.round(C[i] + Math.cos(a) * 28), Math.round(Y0 + Math.sin(a) * 20), 2, 1, "#C9B48C"); } });
        /* the string, the balloon, two dotted lines that carry the width of the box up */
        bal.forEach((b, i) => { const { x, y, rx, ry, k } = b; if (k < 0.8) { seg1(K, [x, y + ry + 3], [C[i], DT - BH + 1], OUTL, 1); poly(K, [[x, y + ry - 1], [x + 3, y + ry + 4], [x - 3, y + ry + 4]], COL[i]); } ell(K, x, y, rx, ry, OUTL); ell(K, x, y, rx - 1, ry - 1, COL[i]); ell(K, x - Math.round(rx * 0.45), y - Math.round(ry * 0.6), Math.max(2, Math.round(rx * 0.17)), 2, "rgba(255,255,255,0.75)"); });
        bal.forEach((b, i) => { const c = C[i], a = 1 - cl(b.k * 1.4); if (a <= 0 || t < 0.5) return; [c - 17, c + 17].forEach((x) => { for (let y = 34; y < DT - BH - 7; y += 5) R(x, y, 1, 3, `rgba(38,34,46,${(0.6 * a).toFixed(2)})`); }); });
        R(0, DT, SW, 7, OUTL); R(0, DT + 1, SW, 5, "#DDB98D"); R(0, DT + 1, SW, 1, "#EED3AC"); R(0, DT + 7, SW, 27, "#A37853"); for (let x = 2; x < SW; x += 40) { box(x + 2, DT + 11, 34, 18, "#B98A5E"); R(x + 15, DT + 19, 8, 2, "#5E4430"); }
        C.forEach((c) => { const x = c - 17, y = DT - BH; box(x, y, BW, BH + 1, "#DDB98D"); R(x + 1, y + 1, BW - 2, 1, "#F2E0C2"); });
        /* the glass over the box, then the hand at the knot and the air going out */
        const lk = t > IN[n] - 0.1 && t < OUT[n] - 0.05 ? io(cl((t - IN[n] + 0.1) / 0.2)) : 0, c = C[n], b = bal[n];
        if (lk > 0) { const gx = c - 3, gy = DT - 27; arm(K, "oscar", [ax + 13, ay + 22], [ax + 23, ay + 13]); seg1(K, [ax + 24, ay + 13], [gx - 6, gy + 4], OUTL, 4); seg1(K, [ax + 24, ay + 13], [gx - 6, gy + 4], "#C29468", 2); band(K, gx, gy, 11, 8, OUTL); band(K, gx, gy, 10, 9, "#C9CFD6"); pxDisc(K, gx, gy, 8, "#EAF6FF"); R(gx - 5, gy - 4, 10, 2, "#6C8EF5"); R(gx - 6, gy, 12, 1, "#8E949E"); R(gx - 5, gy + 3, 8, 1, "#8E949E"); }
        if (t > OUT[n] - 0.05 && t < OUT[n] + 0.8) { const lid = b.k > 0.75, hx = lid ? b.x - b.rx + 2 : b.x - 4, hy = lid ? Math.min(b.y - 6, DT - BH - 6) : b.y + b.ry + 3; arm(K, "oscar", [ax + 13, ay + 22], [hx, hy]); const q = Math.floor(t * 12) % 3; if (!lid) [[8, 2], [11, -2], [10, 6]].forEach(([d, e], j) => R(b.x + d + q * 2, b.y + b.ry + 4 + e, 5, 1, j ? "#8E949E" : OUTL)); }
        if (t > OK) C.forEach((c, i) => done(K, c + 20, DT - 42, pop(t, OK + i * 0.18), 8));
      }, (g) => {
        C.forEach((c) => word(g, c * 4, (DT - 10.5) * 4, "source", 22)); const H = C.map(() => { const q = el("g", {}, g); txt(q, 0, 8, "hook", { "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: OUTL }); return q; });
        const A = mpl(g, "says more than the source", { size: 28, fill: "#FFFFFF" }).g, B = mpl(g, "says what the source says", { size: 28, fill: "#BFF0D8" }).g;
        return (t) => { C.forEach((c, i) => { const k = io(cl((t - OUT[i]) / 0.75)), sw = (1 - k) * Math.sin(t * 1.7 + i * 2) * 1.2; put(H[i], Math.round(c + sw) * 4, Math.round(lerp(Y0, DT - BH - 6, k)) * 4); }); see(A, t < OK ? 1 : 0); put(A, 400, 52); popPut(B, t, OK, 400, 52); };
      });
    },
  };

  SC.score = {
    dur: 11, still: 10.4,
    build(svg, api) {
      const SK = ["#F2C9A5", "#E0A97C", "#A87148", "#7A4E32", "#F7D9BE"], HR = ["#5E4430", "#26222E", "#C29468", "#83603F", "#E3C596", "#8E949E"], SH0 = ["#6C8EF5", "#B69CFF", "#7FD8AE", "#FFCA54", "#8FA9F8", "#5E9A2E", "#4F9FD9", "#D6C8FF"], GR = "#D5D8E0", FADE = 8.7;
      const IN = [["pam", 1.9, 100], ["stanley", 2.5, 181], ["kelly", 3.1, 121], ["kevin", 3.7, 161], ["phyllis", 4.3, 141]], T0 = 5.6;
      /* a cast member at a size below one, feet on y, for somebody still far away */
      const mini = (K, n, cx, foot, s) => { if (s > 0.96) { K.agent(n, Math.round(cx) - 9, Math.round(foot) - 32, 32); return; } const w = Math.round(18 * s), h = Math.round(32 * s), c = CAST[n]; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = Math.min(17, Math.floor((i + 0.5) / s)), b = Math.min(31, Math.floor((j + 0.5) / s)), q = c.r[b] && c.r[b][a]; if (q && q !== ".") K.P(Math.round(cx - w / 2) + i, Math.round(foot) - h + j, tint(n, a, b)); } };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, gk = io(cl((t - FADE) / 0.8)), DX = 146, DW = 38, FL = 90, open = oc(cl((t - 1.4) / 0.4));
        pxRoom(K, FL);
        /* the street outside, then the crowd, wide as the picture */
        K.vgrad(2, 22, 196, 62, "#DCEFFB", "#F6F3E6", 6); R(2, 76, 196, 9, "#E6E3EC");
        for (let j = 0; j < 8; j++) { const y = 21 + j * 7, sp = 7.2 + j * 0.15, v = 13 + (j % 3) * 4, n = Math.ceil(210 / sp) + 2, W = n * sp; for (let i = 0; i < n; i++) { const h = (i * 31 + j * 57 + ((i * j) % 7) * 11) % 997, x = Math.round(((i * sp + v * t + (h % 3) * 0.7) % W) - 10), b = Math.floor(t * 6 + h) % 2, f = (c) => mix(c, GR, gk * 0.92); if (x < -5 || x > 199) continue; const o = mix("#4B4F5E", "#B8BEC6", gk);
          R(x, y - 1 + b, 6, 1, o); R(x - 1, y + b, 8, 10, o); R(x, y + b, 6, 2, f(HR[h % 6])); R(x, y + 2 + b, 6, 3, f(SK[h % 5])); if (h % 4 === 0) { R(x, y + 2 + b, 1, 3, f(HR[h % 6])); R(x + 5, y + 2 + b, 1, 3, f(HR[h % 6])); } P(x + 2, y + 3 + b, o); P(x + 5, y + 3 + b, o); R(x, y + 5 + b, 6, 5, f(SH0[h % 8])); } }
        /* the front wall around the glass: a window and a door */
        [[0, 0, SW, 21], [0, 81, DX - 1, 5], [0, 21, 3, 64], [DX - 9, 21, 9, 64], [DX + DW, 21, 20, 64]].forEach(([x, y, w, h]) => R(x, y, w, h, "#F8EEDB")); for (let x = 7; x < SW; x += 14) R(x, 0, 1, x > DX + DW ? 85 : 19, "#EFE2C6"); R(0, 85, DX, 5, "#E2CBA3"); R(DX + DW, 85, 20, 5, "#E2CBA3"); R(0, 90, SW, 1, "#B9976F");
        const fr = (x, y, w, h) => { R(x, y, w, 3, "#A37853"); R(x, y + h - 3, w, 3, "#A37853"); R(x, y, 3, h, "#A37853"); R(x + w - 3, y, 3, h, "#A37853"); R(x, y, w, 1, OUTL); R(x, y + h - 1, w, 1, OUTL); R(x, y, 1, h, OUTL); R(x + w - 1, y, 1, h, OUTL); R(x + 3, y + 3, w - 6, 1, OUTL); R(x + 3, y + h - 4, w - 6, 1, OUTL); R(x + 3, y + 3, 1, h - 6, OUTL); R(x + w - 4, y + 3, 1, h - 6, OUTL); };
        fr(2, 19, DX - 10, 64); box(0, 81, DX - 6, 5, "#DDB98D");
        /* the doorway and the open door */
        R(DX, 19, DW, 4, "#A37853"); R(DX, 19, DW, 1, OUTL); R(DX, 22, DW, 1, OUTL); [DX, DX + DW - 4].forEach((x) => { R(x, 19, 4, 72, "#A37853"); R(x, 19, 1, 72, OUTL); R(x, 19, 4, 1, OUTL); R(x + 3, x > DX ? 19 : 22, 1, x > DX ? 72 : 69, OUTL); }); R(DX + 4, 84, DW - 8, 7, "#EADFC8");
        { const w = Math.round(lerp(DW - 8, 9, open)), x = DX + DW - 4 - w; if (open < 1) { R(x, 23, w, 67, "rgba(223,242,255,0.35)"); } R(x, 23, w, 3, "#C29468"); R(x, 60, w, 30, "#C29468"); R(x, 23, 2, 67, OUTL); R(x + w - 2, 23, 2, 67, "#A37853"); R(x + 3, 58, 2, 4, "#FFCA54"); }
        R(DX + 18, 23, 1, 4, OUTL); rbox(DX + 15, 26, 7, 5, "#FFCA54");
        /* a light carpet from the door */
        poly(K, [[DX + 4, 91], [DX + DW - 4, 91], [198, 150], [92, 150]], "#FFF3C4", null);
        /* those who come in: small and far at the door, life size in here */
        IN.map(([n, a, x]) => { const k = io(cl((t - a) / 1.3)), s = lerp(0.5, 1, k); return { n, k, a, x: lerp(DX + 17, x, k), y: lerp(88, 141 - ((x * 7) % 5), k), s }; }).filter((q) => t > q.a).sort((a, b) => a.y - b.y).forEach((q) => { R(Math.round(q.x - 9 * q.s), Math.round(q.y), Math.round(18 * q.s), 2, "rgba(38,34,46,0.25)"); mini(K, q.n, q.x, q.y - (q.k < 1 ? Math.floor(t * 8) % 2 : 0), q.s); });
        /* the shop desk, the person, the board */
        const tn = cl((t - T0) / 0.7), sq = Math.abs(Math.cos(tn * Math.PI)), BX = 32, bw = Math.max(4, Math.round(56 * sq)); K.agent(YOU, 65, 97, 32); look(K, 65, 97, t > 4 && t < T0 ? 1 : t > T0 - 0.2 ? -1 : 1);
        box(BX - bw / 2, 79, bw, 41, "#A37853"); if (bw > 12) { box(BX - bw / 2 + 2, 81, bw - 4, 37, "#C29468"); if (sq > 0.9) [93, 105].forEach((y) => R(BX - bw / 2 + 3, y, bw - 6, 1, "#A37853")); } rbox(BX - 10, 119, 20, 4, "#83603F");
        box(1, 122, 86, 6, "#DDB98D"); R(2, 123, 84, 1, "#EED3AC"); box(4, 127, 80, 24, "#A37853"); R(5, 128, 78, 1, "#C29468"); R(5, 139, 78, 1, "#83603F");
        const e = BX + bw / 2 - 1; if (t > T0 - 0.3 && t < T0 + 0.9) arm(K, YOU, [69, 119], [Math.min(62, e), 107]);
      }, (g) => {
        pl(g, 268, 44, "244,000 views", { size: 26, fill: "#FFFFFF" }); const F = mpl(g, "58 follows", { size: 22, fill: "#BFF0D8" }).g;
        const row = (s, f, c = OUTL) => { const q = el("g", {}, g), r = el("rect", { x: -100, y: -21, width: 200, height: 42, rx: 4, fill: f, stroke: OUTL, "stroke-width": 2 }, q), T = txt(q, 0, 6.5, s, { "text-anchor": "middle", "font-size": 19.5, "font-weight": 700, fill: c }); return { q, r, T }; };
        const V = row("views", "#FFCA54"), A = row("keyword comments", MNT), B = row("follows", MNT), Y = [87, 99, 111.5].map((y) => y * 4);
        return (t) => { const tn = cl((t - T0) / 0.7), sq = Math.abs(Math.cos(tn * Math.PI)), dn = io(cl((t - T0 - 0.8) / 0.5)); popPut(F, t, 2, 660, 44); put(V.q, 128, lerp(Y[0], Y[2], dn), Math.max(0.01, sq), 1); see(V.q, sq > 0.15 ? 1 : 0); V.r.setAttribute("fill", mix("#FFCA54", "#EFE9E0", dn)); V.T.setAttribute("fill", mix(OUTL, "#77737F", dn)); [[A, 1.3, 0], [B, 1.6, 1]].forEach(([c, a, i]) => { const k = oc(cl((t - T0 - a) / 0.45)); see(c.q, k > 0 ? 1 : 0); put(c.q, 128, lerp(Y[2], Y[i], k), lerp(0.6, 1, k), 1); }); };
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
