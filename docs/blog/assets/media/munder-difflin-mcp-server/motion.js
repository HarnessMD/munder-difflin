/* Bright coded scenes for "Your office, from your coding tool". Vanilla JS, no library.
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
  const paw1 = (K, h, s, C = SK) => { const q = Math.max(2, Math.round(3 * s)); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), q - 1, C.l); };
  const armB = (K, cx, f, s, k, e, h, C = SK) => { const r = (v) => Math.round(v * s), w1 = Math.max(1, r(3)), q = [Math.round(cx) + k * r(9), Math.round(f) - r(15)]; [[OUTL, w1 + 2], [C.c, w1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); paw1(K, h, s, C); };
  const popQ = (g, t, a, x, y, off = 1e9) => { const k = t < off ? pop(t, a) : 1 - cl((t - off) / 0.25); see(g, k > 0.25 ? 1 : 0); put(g, x * 4, y * 4, k || 0.01, k || 0.01); };
  const ring = (K, cx, cy, r, w, c) => { for (let y = -r; y <= r; y++) { const a = Math.round(Math.sqrt(Math.max(0, (r + 0.4) ** 2 - y * y))), q = r - w, b = Math.abs(y) > q ? -1 : Math.round(Math.sqrt(Math.max(0, (q + 0.4) ** 2 - y * y))); if (b < 0) K.R(cx - a, cy + y, a * 2 + 1, 1, c); else { K.R(cx - a, cy + y, a - b, 1, c); K.R(cx + b + 1, cy + y, a - b, 1, c); } } };
  const kfE = (t, q) => { if (t <= q[0][0]) return q[0].slice(1); for (let i = 0; i + 1 < q.length; i++) if (t < q[i + 1][0]) { const u = io(run1(t, q[i][0], q[i + 1][0])); return q[i].slice(1).map((v, j) => lerp(v, q[i + 1][j + 1], u)); } return q[q.length - 1].slice(1); };
  const goesK = (t, q) => { for (let i = 0; i + 1 < q.length; i++) if (t >= q[i][0] && t < q[i + 1][0]) return Math.abs(q[i][1] - q[i + 1][1]) + Math.abs(q[i][2] - q[i + 1][2]) > 3 ? 1 : 0; return 0; };
  const arcP = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * h];
  const kf1 = (t, a) => kfE(t, a)[0];
  const treeP = (K, x, f, h, c = "#CDB8FF") => { K.rbox(x - 2, f - h, 5, h - 8, "#C9A97C"); [[-13, 4, 10, 6], [13, 3, 10, 6], [-7, -8, 9, 7], [8, -9, 9, 7], [0, 1, 11, 7]].forEach(([a, b, p, q]) => ell(K, x + a, f - h + b, p + 1, q + 1, OUTL)); [[-13, 4, 10, 6], [13, 3, 10, 6], [-7, -8, 9, 7], [8, -9, 9, 7], [0, 1, 11, 7]].forEach(([a, b, p, q]) => { ell(K, x + a, f - h + b, p, q, "#7FD8AE"); K.R(x + a - 4, f - h + b - 3, 5, 1, "#BFF0D8"); K.R(x + a, f - h + b + 2, 4, 1, "#5FC296"); }); poly(K, [[x - 10, f - 13], [x + 10, f - 13], [x + 7, f], [x - 7, f]], c); K.rbox(x - 11, f - 16, 23, 5, c); K.R(x - 10, f - 15, 21, 1, "#FFFFFF"); };
  const clipD = (K, cx, cy, r) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = Math.round(y); j < Math.round(y) + h; j++) { const d = r * r + r - (j - cy) ** 2; if (d < 0) continue; const q = Math.floor(Math.sqrt(d)), a = Math.max(Math.round(x), cx - q), b = Math.min(Math.round(x) + w, cx + q + 1); if (b > a) K.R(a, j, b - a, 1, this.fillStyle); } } });
  const lawn = (K, W, H, h, sx = 40) => { K.vgrad(0, 0, W, h, "#C6E9FF", "#F6FCFF", 6); sunC(K, sx, 18, 9); [[W * 0.2, 60, 12], [W * 0.62, 80, 15], [W * 0.95, 50, 11]].forEach(([x, a, b]) => ell(K, Math.round(x), h + 3, a, b, "#D5F2DF")); K.R(0, h, W, H - h, "#C6EED2"); K.R(0, h, W, 1, "#A9DDBB"); for (let i = 0; i < W * (H - h) / 420; i++) { const x = (i * 67 + 13) % W, y = h + 6 + ((i * 37) % Math.max(1, H - h - 8)); K.R(x, y, 1, 2, "#A3DAB6"); K.R(x + 2, y - 1, 1, 3, "#A3DAB6"); } };
  const smP = (K, n, x, f, o = {}) => { x = Math.round(x); f = Math.round(f); const y = f - 36, X = x - 9, dy = Math.round(o.dy || 0); if (!o.noLegs) [[-5, 1], [1, 2]].forEach(([a, i]) => { const l = o.step === i ? 2 : 0; K.rbox(x + a, f - 8, 5, 6 - l, "#363846"); K.rbox(x + a - 1, f - 3 - l, 6, 4, "#6C8EF5"); }); const H = slide(K, 0, dy); [[0, y + 18, 400, 400], [0, 0, X - 1, y + 18], [X + 19, 0, 400, y + 18]].forEach((q) => small(clip(K, ...q), n, X, y, { aL: o.aL, aR: o.aR })); { const D = clip(H, X - 2, y - 2, X + 21, y + 19), c0 = CAST[n]; for (let j = 0; j < 19; j++) for (let i = 0; i < 18; i++) { const c = c0.r[j] && c0.r[j][i]; if (c && c !== ".") D.P(X + i, y + j, tint(n, i, j)); } if (o.d || o.up) look(D, X, y, o.d || 0, 1, o.up || 0); } return y; };
  const armS = (K, n, q, h, e) => { const sl = tint(n, 6, 21), sk = tint(n, 8, 10), m = e || q; [[OUTL, 4], [sl, 2]].forEach(([c, w]) => { seg1(K, q, m, c, w); seg1(K, m, h, c, w); }); K.R(Math.round(h[0]) - 2, Math.round(h[1]) - 2, 5, 5, OUTL); K.R(Math.round(h[0]) - 1, Math.round(h[1]) - 1, 3, 3, sk); };
  const bunting = (K, x0, x1, y, sag) => { const C = ["#7FD8AE", "#CDB8FF", "#8FC3F7", "#FFE27A"], n = Math.round((x1 - x0) / 13); for (let x = x0; x < x1; x++) K.R(x, Math.round(y + sag * 4 * ((x - x0) / (x1 - x0)) * (1 - (x - x0) / (x1 - x0))), 1, 1, "#8E9BB3"); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = Math.round(x0 + (x1 - x0) * u), b = Math.round(y + sag * 4 * u * (1 - u)); poly(K, [[x - 4, b + 1], [x + 4, b + 1], [x, b + 9]], C[i % 4]); } };
  const treeV = (K, x, f, h, s = 1) => { K.rbox(x - 2, f - h * 0.5, 5, Math.round(h * 0.5), "#C9A777"); const E = [[-9, 3, 7, 6], [9, 3, 7, 6], [-5, -5, 7, 6], [6, -6, 7, 6], [0, 0, 9, 7]].map(([a, b, p, q]) => [x + a * s, f - h * 0.62 + b * s, Math.round(p * s), Math.round(q * s)]); lump(K, E, "#7FD8AE"); E.slice(2, 4).forEach(([a, b]) => K.R(Math.round(a) - 3, Math.round(b) - 3, 4, 1, "#BFF0D8")); };
  const bodyR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 30, y, x + 30, y + 60), x, y + Math.round(21 * s), s, C, { na: 1, ...o })); };
  const headR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 40, y - 60, x + 40, y + Math.round(2 * s)), x, y + Math.round(20 * s), s, C, { na: 1, ...o })); };
  const limR = (K, q, e, h, s, C) => { [[OUTL, 5], [C.c, 3]].forEach(([c, z]) => { seg1(K, q, e, c, z); seg1(K, e, h, c, z); }); paw1(K, h, s, C); };
  const beam = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.R(x + 11, y + 25, 14, 1, "#9E5650"); K.R(x + 12, y + 26, 12, 2, "#FFFFFF"); K.R(x + 12, y + 28, 12, 1, "#9E5650"); K.R(x + 14, y + 29, 8, 1, "#9E5650"); K.R(x + 9, y + 24, 2, 1, "#9E5650"); K.R(x + 25, y + 24, 2, 1, "#9E5650"); };
  const canW = (K, x, f, c, a = 0) => { x = Math.round(x); f = Math.round(f); const D = (Q) => { seg1(Q, [x + 7, f - 5], [x + 15, f - 13], OUTL, 4); seg1(Q, [x + 7, f - 5], [x + 15, f - 13], c, 2); Q.rbox(x + 13, f - 17, 6, 5, c); ring(Q, x - 8, f - 8, 5, 3, OUTL); ring(Q, x - 8, f - 8, 4, 1, c); Q.rbox(x - 7, f - 14, 15, 14, c); Q.R(x - 5, f - 12, 2, 9, "#FFFFFF"); seg1(Q, [x - 5, f - 15], [x, f - 20], OUTL, 3); seg1(Q, [x, f - 20], [x + 5, f - 15], OUTL, 3); }; a ? spinB(K, x, f - 18, a, D) : D(K); };
  const lensM = (K, m, g) => { seg1(K, g, m, OUTL, 4); seg1(K, g, m, "#CDB8FF", 2); const x = Math.round(m[0]), y = Math.round(m[1]); pxDisc(K, x, y, 9, OUTL); pxDisc(K, x, y, 8, "#CDB8FF"); pxDisc(K, x, y, 6, OUTL); pxDisc(K, x, y, 5, "#EAF8FF"); K.R(x - 3, y - 3, 3, 1, "#FFFFFF"); K.R(x - 4, y - 2, 1, 3, "#FFFFFF"); };
  const snailB = (K, x, f, k) => { x = Math.round(x); f = Math.round(f); const c = "#FFE9B0"; ell(K, x, f + 1, 18, 1, SHD); K.rbox(x - 15, f - 4, 31, 5, c); K.rbox(x + 10, f - 14, 8, 14, c); K.R(x + 9, f - 3, 6, 3, c); [0, 5].forEach((a) => { seg1(K, [x + 11 + a, f - 14], [x + 11 + a + k * 3, f - 21], OUTL, 1); pxDisc(K, x + 11 + a + k * 3, f - 22, 2, OUTL); pxDisc(K, x + 11 + a + k * 3, f - 22, 1, "#FFFFFF"); K.P(x + 11 + a + k * 4, f - 22, OUTL); }); K.R(x + 13 + k * 2, f - 9, 3, 1, OUTL); pxDisc(K, x - 1, f - 11, 10, OUTL); pxDisc(K, x - 1, f - 11, 9, "#CDB8FF"); pxDisc(K, x - 1, f - 11, 6, "#8F72E8"); pxDisc(K, x - 1, f - 11, 5, "#E6DEFF"); pxDisc(K, x - 1, f - 11, 2, "#8F72E8"); K.R(x - 6, f - 18, 4, 1, "#F1EBFF"); };
  wear("kelY", "kelly", { 14: "#FFDF7A", 15: "#FFF0B8", 16: "#DDBF3A" });
  wear("angB", "angela", { 12: "#8FC3F7", 13: "#CFE4FF", 14: "#6FA3DC", 15: "#8FC3F7" });
  wear("oscY", "oscar", { 11: "#FFDF7A", 12: "#DDBF3A" });
  /* a leg with a knee and a blue shoe; k is where the toe points */
  const legJ = (K, a, e, b, w, c, k, shoe = "#6C8EF5") => { [[OUTL, w + 2], [c, w]].forEach(([q, z]) => { seg1(K, a, e, q, z); seg1(K, e, b, q, z); }); const x = Math.round(b[0]), y = Math.round(b[1]); K.rbox(x - 6 + k * 2, y - 2, 13, 6, shoe); K.R(x - 4 + k * 2, y - 1, 5, 1, "#A9BDFA"); };
  /* a duck: k is the way it looks, up lifts its head, sit folds the legs away */
  const duckW = (K, x, f, k, o = {}) => { x = Math.round(x); f = Math.round(f); const { step = 0, up = 0, sit = 0, happy = 0, t = 0 } = o, by = f - (sit ? 5 : 9), W = "#FFFFFF"; if (!sit) [[-2, 1], [3, 2]].forEach(([a, i]) => { const u = step === i ? 2 : 0; K.R(x + a, f - 5, 1, 5 - u, OUTL); K.R(x + a - (k < 0 ? 3 : 0), f - 1 - u, 4, 1, YLD); });
    const tl = sit && happy ? Math.round(Math.sin(t * 9)) : 0, hx = x + k * (up ? 7 : 8), hy = by - (up ? 13 : 11); poly(K, [[x - k * 6, by - 3], [x - k * 14, by - 7 + tl], [x - k * 9, by + 2]], W); lump(K, [[x, by, 9, 5], [x + k * 6, by - 5, 3, 5], [hx, hy, 4, 4]], W); K.R(x + k * 6 - 2, by - 4, 5, 2, "#CDB8FF"); K.R(x - 5, by - 1, 8, 1, "#C9CFDC"); K.R(x - 4, by + 1, 6, 1, "#C9CFDC");
    if (up) poly(K, [[hx + k * 3, hy - 3], [hx + k * 8, hy - 7], [hx + k * 5, hy + 1]], YLW); else poly(K, [[hx + k * 4, hy - 1], [hx + k * 10, hy + 1], [hx + k * 4, hy + 3]], YLW); const ex = hx + k; if (happy) { K.R(ex - 1, hy - 1, 3, 1, OUTL); K.P(ex - 2, hy, OUTL); K.P(ex + 2, hy, OUTL); } else K.R(ex - (k < 0 ? 1 : 0), hy - 2, 2, 2, OUTL); };
  /* a tea cup on a saucer */
  const teaC = (K, x, y, c = "#8FC3F7") => { x = Math.round(x); y = Math.round(y); K.rbox(x - 5, y, 11, 3, "#FFFFFF"); K.rbox(x + 2, y - 4, 4, 4, c); K.rbox(x - 3, y - 5, 7, 6, c); K.R(x - 2, y - 4, 5, 1, "#FFFFFF"); };
  /* a small leaf from a tree */
  const leafT = (K, x, y, c, k = 1, s = 1) => { x = Math.round(x); y = Math.round(y); const D = c ? ["#FFE27A", "#B08F26"] : ["#7FD8AE", "#3F9A72"], q = (a, b) => [x + k * a * s, y + b * s]; seg1(K, q(-6, 4), q(-3, 1), D[1], 1); poly(K, [q(-4, 2), q(-3, -2), q(0, -4), q(5, -4), q(4, 0), q(1, 3)], D[0], D[1]); seg1(K, q(-4, 2), q(2, -2), D[1], 1); };
  /* a rake: a is the end of the handle, b the head on the ground, k the side its teeth point to */
  const rakeT = (K, a, b, c = "#8FAAF8", v = 1) => { seg1(K, a, b, OUTL, 4); seg1(K, a, b, "#EBCFA3", 2); const x = Math.round(b[0]), y = Math.round(b[1]); [-8, -4, 0, 4, 8].forEach((q) => { seg1(K, [x, y], [x + q, y + 8 * v], OUTL, 3); }); [-8, -4, 0, 4, 8].forEach((q) => { seg1(K, [x, y], [x + q, y + 8 * v], c, 1); }); K.rbox(x - 7, y + (v > 0 ? 2 : -5), 15, 4, c); };
  /* small sound lines round a point */
  const burst1 = (K, x, y, r, c = "#6C8EF5", D = [[-1, -0.7], [1, -0.7], [-1, 0.6], [1, 0.6]]) => D.forEach(([a, b]) => seg1(K, [x + a * r, y + b * r], [x + a * (r + 3), y + b * (r + 3)], c, 2));
  /* a small snail on its way to the right; k moves its eyes */
  const snailR = (K, x, f, k) => { x = Math.round(x); f = Math.round(f); const c = "#FFE9B0"; K.R(x - 11, f, 24, 1, "#A3DAB6"); K.R(x - 11, f - 4, 21, 4, OUTL); K.R(x - 10, f - 3, 20, 2, c); K.rbox(x + 6, f - 10, 6, 10, c); K.R(x + 4, f - 3, 5, 2, c); [[7, 5], [10, 13]].forEach(([a, b]) => { const e = [x + b + Math.round(k), f - 15]; seg1(K, [x + a, f - 10], e, OUTL, 1); K.R(e[0] - 1, e[1] - 1, 2, 2, OUTL); }); K.R(x + 9, f - 7, 1, 1, OUTL); K.R(x + 9, f - 5, 2, 1, OUTL); pxDisc(K, x - 2, f - 7, 7, OUTL); pxDisc(K, x - 2, f - 7, 6, "#CDB8FF"); pxDisc(K, x - 2, f - 7, 4, "#8F72E8"); pxDisc(K, x - 2, f - 7, 3, "#E6DEFF"); pxDisc(K, x - 2, f - 7, 1, "#8F72E8"); };
  /* a fist with the thumb up; h is the wrist, on its left */
  const thumbU = (K, n, h) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10), d = "#8C5A3C"; K.rbox(x, y - 11, 5, 9, c); K.rbox(x - 1, y - 5, 12, 11, c); K.R(x + 1, y - 7, 3, 5, c); [-2, 1, 4].forEach((q, i) => i < 3 && K.R(x + 5, y + q - 1, 5, 1, d)); K.R(x + 4, y - 3, 1, 7, d); };
  wear("pamU", "pam", { 14: "#CDB8FF", 15: "#A58BEF" });
  /* a new backpack, a little too big: x is its middle, f its bottom */
  const bagN = (K, x, f, c, l, t = 0) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 4, f - 27, 9, 5, c); K.rbox(x - 10, f - 25, 20, 25, c); K.R(x - 9, f - 24, 18, 1, "#FFFFFF"); K.R(x - 8, f - 21, 2, 9, l); K.rbox(x - 8, f - 11, 14, 9, l); K.R(x - 3, f - 9, 5, 1, OUTL); { const y = f - 19; seg1(K, [x - 9, y], [x - 13, y + 3], OUTL, 1); K.rbox(x - 17 + Math.round(t), y + 3, 6, 5, "#FFFFFF"); } };
  /* a flat open hand that says stop */
  const palmU = (K, n, h) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10); K.rbox(x - 6, y - 7, 12, 11, c); [-6, -3, 0, 3].forEach((a) => K.rbox(x + a, y - 14, 4, 9, c)); K.R(x - 4, y - 7, 9, 4, c); K.rbox(x + 5, y - 6, 5, 4, c); K.R(x + 4, y - 5, 2, 2, c); };
  const bellB = (K, x, y, s = 1) => { x = Math.round(x); y = Math.round(y); const w = Math.round(6 * s), h = Math.round(7 * s), D = clip(K, 0, 0, 400, y); ell(D, x, y, w + 1, h + 1, OUTL); ell(D, x, y, w, h, "#FFDF45"); K.R(x - w - 1, y, w * 2 + 3, 1, OUTL); K.R(x - Math.round(3 * s), y - Math.round(5 * s), Math.max(1, Math.round(2 * s)), Math.max(1, Math.round(2 * s)), "#FFFFFF"); if (s > 0.7) { K.R(x - 1, y - h - 2, 3, 2, OUTL); K.rbox(x + w, y - 3, 5, 3, YLW); K.R(x - 1, y + 1, 3, 2, OUTL); } else K.R(x + w + 1, y - 1, 2, 1, OUTL); };
  /* eyebrows that go up, over a bust at (x, y) */
  const browU = (K, n, x, y, up) => { [10, 20].forEach((a, i) => { K.R(x + a, y + 14 - up, 5, 1, "#6B4A2A"); K.R(x + a + (i ? 0 : 1), y + 13 - up, 4, 1, "#6B4A2A"); }); };
  /* a small mouth that blows */
  const blowM = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.rbox(x + 12, y + 25, 6, 5, "#9E5650"); };
  /* a fist with the first finger up: wait */
  const waitF = (K, n, h) => { const x = Math.round(h[0]), y = Math.round(h[1]), c = tint(n, 8, 10); K.rbox(x - 5, y - 13, 5, 11, c); K.rbox(x - 5, y - 4, 12, 9, c); K.R(x - 4, y - 5, 3, 3, c); [2, 4].forEach((a) => K.R(x + a, y - 3, 1, 4, OUTL)); K.rbox(x - 7, y, 8, 4, c); };
  /* a striped sailor shirt: the body gets even stripes, the sleeve is striped along its length */
  const STB = "#6C8EF5", STW = "#FFFFFE"; wear("oscS", "oscar", { 11: "#FFFFFE", 12: "#FFFFFD" });
  const stripeP = (K) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const c = this.fillStyle; if (c !== "#FFFFFE" && c !== "#FFFFFD") { K.R(x, y, w, h, c); return; } for (let j = 0; j < h; j++) K.R(x, y + j, w, 1, (Math.round(y + j) + 600) % 6 < 3 ? STB : c === "#FFFFFD" ? "#E3E9F7" : STW); } });
  const stArm = (K, pts, w, off = 0) => { const q = spline(pts), a = Math.floor(w / 2); q.forEach(([x, y]) => pxDisc(K, Math.round(x), Math.round(y), a + 1, OUTL)); let L = off; q.forEach(([x, y], i) => { if (i) L += Math.hypot(x - q[i - 1][0], y - q[i - 1][1]); pxDisc(K, Math.round(x), Math.round(y), a, Math.floor(L / 5) % 2 ? STW : STB); }); return L; };
  /* the three coding tools as small robots: 0 round, 1 square, 2 flat and folding. fold 0 to 1 opens the flat one, sock dresses the feet, boot gives the right foot a boot */
  const PK = { c: "#F4B3D0", l: "#FFEAF3" }, RC = [PK, YE, LI];
  const faceK = (K, x, y, s, o) => { const r = (v) => Math.max(1, Math.round(v * s)), { d = 0, up = 0, happy = 0, oh = 0 } = o, e = Math.round(4 * s); [-1, 1].forEach((k) => { const a = x + k * e + d - 1; if (happy) { K.R(a, y - 1 - up, r(2), 1, OUTL); K.P(a - 1, y - up, OUTL); K.P(a + r(2), y - up, OUTL); } else { K.R(a, y - 2 - up, r(2), r(4), OUTL); K.P(a, y - 2 - up, "#FFFFFF"); } K.R(x + k * Math.round(7 * s) + d - 1, y + r(2), r(2), 1, "#F2A9BC"); }); if (oh) K.rbox(x - 1 + d, y + r(2), 3, 4, "#9E5650"); else { K.R(x - 1 + d, y + r(3), 3, 1, OUTL); K.P(x - 2 + d, y + r(3) - 1, OUTL); K.P(x + 2 + d, y + r(3) - 1, OUTL); } };
  const robK = (K, k, x, f, s, o = {}) => { x = Math.round(x); f = Math.round(f); const { R, rbox } = K, r = (v) => Math.round(v * s), C = o.C || RC[k], { step = 0, aL, aR, eL, eR, sock = 0, sit = 0, fold = 1, na = 0, nl = 0 } = o, cy = k === 2 ? f - r(9 + 16 * fold) : k ? f - r(17) : f - r(sit ? 11 : 16), hw = [10, 10, 12][k];
    const arm = (m, e, h) => { const q = [x + m * r(hw), k === 2 ? cy + r(2) : cy + r(3)]; h = h || [x + m * r(hw + 4), cy + r(9)]; e = e || [(q[0] + h[0]) / 2, (q[1] + h[1]) / 2]; [[OUTL, 3], [C.c, 1]].forEach(([c, w]) => { seg1(K, q, e, c, w); seg1(K, e, h, c, w); }); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(2, r(2)), OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), Math.max(1, r(2) - 1), C.l); };
    if (!na) { if (k !== 2 || fold > 0.8) { arm(-1, eL, aL); arm(1, eR, aR); } }
    if (k !== 2 && !nl) { if (sit) [-6, 6].forEach((a) => { pxDisc(K, x + r(a), f - 2, 3, OUTL); pxDisc(K, x + r(a), f - 2, 2, C.l); }); else [-5, 5].forEach((a, i) => { const u = step === i + 1 ? r(2) : 0, q = x + r(a); if (o.bootOn && i) return; rbox(q - 1, f - r(8) - u, 4, r(8), sock ? "#FFFFFF" : C.c); if (sock) { for (let j = 0; j < 2; j++) R(q, f - r(6) - u + j * 3, 2, 1, "#8F72E8"); rbox(q - 2, f - r(3) - u, r(6), r(3) + 1, "#CDB8FF"); } else rbox(q - 2, f - 3 - u, r(6), 4, C.c); }); }
    if (k === 0) { R(x, cy - r(14), 1, 5, OUTL); pxDisc(K, x, cy - r(14), 2, OUTL); pxDisc(K, x, cy - r(14), 1, YLW); pxDisc(K, x, cy, r(10) + 1, OUTL); pxDisc(K, x, cy, r(10), C.c); pxDisc(K, x, cy, r(8), C.l); R(x - r(6), cy - r(8), r(5), 1, "#FFFFFF"); faceK(K, x, cy, s, o); }
    if (k === 1) { [-4, 4].forEach((a) => { R(x + r(a), cy - r(14), 1, r(4), OUTL); R(x + r(a) - 1, cy - r(15), 3, 2, OUTL); }); rbox(x - r(10), cy - r(10), r(10) * 2 + 1, r(20), C.c); R(x - r(10) + 1, cy - r(10) + 1, r(10) * 2 - 1, 1, C.l); rbox(x - r(8), cy - r(7), r(8) * 2 + 1, r(12), "#FFFFFF", "#FFFFFF"); faceK(K, x, cy - 1, s, o); [-3, 0, 3].forEach((a) => R(x + r(a), cy + r(7), 1, 1, OUTL)); }
    if (k === 2) { const n = 4, h = 16 * fold * s; for (let i = 0; i < n; i++) { const w = i % 2 ? r(7) : r(10), y = Math.round(f - (h * (i + 1)) / n), z = Math.max(2, Math.ceil(h / n) + 1); rbox(x - w, y, w * 2 + 1, z, i % 2 ? C.c : C.l); } rbox(x - r(13), cy - r(6), r(13) * 2 + 1, r(12), C.c); R(x - r(13) + 1, cy - r(6) + 1, r(13) * 2 - 1, 1, C.l); rbox(x - r(11), cy - r(4), r(11) * 2 + 1, r(9), "#FFFFFF", "#FFFFFF"); faceK(K, x, cy - 1, s, o); [-1, 1].forEach((m) => { seg1(K, [x + m * r(6), cy - r(6)], [x + m * r(9), cy - r(10)], OUTL, 1); R(x + m * r(9) - 1, cy - r(11), 2, 2, OUTL); }); }
    return cy; };
  /* a mint key ring with one key */
  const keyR = (K, x, y) => { x = Math.round(x); y = Math.round(y); ring(K, x, y, 5, 4, OUTL); ring(K, x, y, 4, 2, MNT); K.R(x - 1, y - 4, 2, 1, "#DDF7EA"); K.rbox(x - 1, y + 5, 4, 9, MNT); K.rbox(x + 2, y + 9, 4, 4, MNT); K.R(x, y + 6, 1, 6, "#DDF7EA"); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "Your office, from your coding tool", (K, t) => {
        const { R, rbox } = K, w = (2 * Math.PI * t) / 4, sw = Math.sin(w), LN = "#B9C3D6", n = "oscS", Z = stripeP(K);
        /* a sunny day, hills far away */
        K.vgrad(0, 0, 320, 120, "#BFE6FF", "#F8FDFF", 7); sunC(K, 134, 22, 11); cloudS(K, 92 + Math.round(sw), 20); cloudS(K, 158 - Math.round(sw), 50);
        ell(K, 120, 128, 70, 26, "#D5F2DF"); ell(K, 190, 134, 80, 24, "#C6EED2"); ell(K, 300, 134, 60, 20, "#D5F2DF"); [[142, 112], [150, 110], [160, 113]].forEach(([x, y]) => { rbox(x - 4, y - 8, 8, 9, "#FFFFFF", LN); poly(K, [[x - 5, y - 8], [x, y - 13], [x + 5, y - 8]], "#D9CCFF", LN); });
        R(0, 128, 320, 60, "#C6EED2");
        /* the balcony */
        for (let i = 0; i < 6; i++) poly(K, [[i * 13 - 2, 0], [i * 13 + 11, 0], [i * 13 + 11, 9], [i * 13 + 4, 13], [i * 13 - 2, 9]], i % 2 ? "#FFFFFF" : MNL, LN);
        R(0, 101, 142, 32, "rgba(255,255,255,0.55)"); for (let x = 3; x < 140; x += 9) rbox(x, 99, 3, 34, "#FFFFFF", LN); rbox(-2, 95, 146, 6, "#FFFFFF", LN); rbox(139, 92, 7, 42, "#FFFFFF", LN);
        poly(K, [[-2, 131], [146, 131], [156, 146], [156, 182], [-2, 182]], "#EBD9BC", "#CDB98F"); for (let i = 1; i < 4; i++) R(0, 131 + i * 5, 150 + i * 3, 1, "#DDC8A4");
        treeV(K, 131, 134, 26, 0.62); poly(K, [[124, 126], [138, 126], [136, 137], [126, 137]], "#CDB8FF");
        /* the person at the small table */
        const X = 22, Y = 41; ell(K, X + 18, 143, 20, 2, "#CDB98F"); rbox(X + 1, 103, 34, 5, "#8FC3F7"); [X + 3, X + 30].forEach((x) => rbox(x, 107, 3, 35, "#FFFFFF"));
        /* the table and the laptop */
        const Q0 = slide(K, -10), tb = (K) => { const { R, rbox } = K; rbox(56, 104, 72, 5, "#FFFFFF"); R(57, 105, 70, 1, "#EEF2F8"); rbox(91, 108, 5, 30, "#FFFFFF"); rbox(80, 137, 27, 4, "#FFFFFF");
        poly(K, [[62, 98], [114, 98], [120, 104], [56, 104]], "#DCE4F2"); for (let i = 0; i < 9; i++) R(66 + i * 5, 100, 3, 1, "#A9B4C8"); rbox(61, 52, 55, 47, "#DCE4F2"); R(62, 53, 53, 1, "#FFFFFF"); R(65, 56, 47, 39, "#DDF7EA"); [[62, 30], [68, 34], [86, 24]].forEach(([y, a], i) => R(88 + (i === 2 ? 4 : 0), y, Math.min(a - (i === 2 ? 6 : 8), 20), 2, "#A9AFBF"));
        const hx = 76, hy = 82; [[13, 11, "#BFF0D8"], [10, 9, "#FFFFFF"], [8, 7, "#7FD8AE"]].forEach(([a, b, c], i) => { const q = i === 0 ? Math.round(sw) : 0; ell(clip(K, 65, 56, 112, 95), hx, hy, a + q, b + q, c); }); ell(K, hx, hy, 6, 6, "#3F9A72"); };
        tb(Q0);
        [X + 5, X + 20].forEach((x) => { rbox(x, 102, 11, 34, "#363846"); rbox(x - 1, 135, 14, 7, YLW); });
        bust(clip(Z, 0, 0, 400, 107), n, X, Y, { d: 1 }); beam(K, n, X, Y);
        stArm(clip(K, 0, 0, 67, 200), [[X + 30, Y + 48], [X + 37, Y + 46], [72, 81]], 9, 3);
        /* the mug in the other hand */
        { const h = [X - 6, Y + 44 + Math.round(sw * 0.6)]; rbox(h[0] - 1, h[1] - 9, 5, 7, "#FFFFFF"); rbox(h[0] - 10, h[1] - 12, 11, 13, "#CDB8FF"); R(h[0] - 9, h[1] - 11, 9, 1, "#FFFFFF"); R(h[0] - 8, h[1] - 9, 2, 6, "#EFE9FF"); [0, 1].forEach((i) => { const p = (t / 2 + i / 2) % 1; R(Math.round(h[0] - 8 + i * 4 + Math.sin(p * 6) * 1.5), Math.round(h[1] - 17 - p * 9), 2, 3, "#FFFFFF"); }); stArm(K, [[X + 5, Y + 48], [X - 4, Y + 58], [h[0] - 1, h[1] + 5]], 7); K.rbox(h[0] - 7, h[1] - 4, 9, 8, tint(n, 8, 10)); K.R(h[0] - 4, h[1] - 3, 1, 5, tint(n, 9, 13)); K.R(h[0] - 1, h[1] - 3, 1, 5, tint(n, 9, 13)); }
        /* the office far away, cut open */
        const L = 182, W = 132, T = 26, F = 140; rbox(L - 6, T - 7, W + 12, 8, "#FFFFFF"); R(L - 4, T - 5, W + 8, 1, "#EEF2F8"); rbox(L, T, W, F - T + 6, "#FFFFFF"); R(L + 4, T + 3, W - 8, F - T - 2, "#FFF6DC"); for (let x = L + 12; x < L + W - 6; x += 12) R(x, T + 3, 1, 88, "#F6EAC6"); R(L + 4, 118, W - 8, 3, "#FFFFFF"); R(L + 4, 121, W - 8, F - 120, "#EBD9BC"); R(L + 4, 121, W - 8, 1, "#D8C7A4"); R(L + 4, 130, W - 8, 1, "#DDC8A4");
        winS(K, L + 84, T + 9, 38, 28); rbox(L + 12, T + 12, 20, 15, "#FFFFFF", LN); R(L + 14, T + 20, 16, 5, "#BFEBCB"); pxDisc(K, L + 26, T + 17, 2, YLW);
        /* the desk with the open drawer */
        const DX = 188; ell(K, DX + 26, 139, 28, 2, "#D3BF98"); rbox(DX + 32, 84, 16, 14, "#DCE4F2"); R(DX + 34, 86, 12, 9, "#CFE8FF"); R(DX + 39, 97, 2, 4, OUTL); rbox(DX - 2, 100, 54, 5, "#EBCFA3"); R(DX - 1, 101, 52, 1, "#F8E6C6"); rbox(DX, 104, 50, 34, "#DDB98D"); rbox(DX + 32, 107, 15, 12, "#EBCFA3"); R(DX + 37, 112, 5, 2, OUTL); rbox(DX + 32, 121, 15, 14, "#EBCFA3"); R(DX + 37, 127, 5, 2, OUTL);
        rbox(DX + 3, 107, 27, 9, "#6B5A7A"); 
        const bob = Math.round(sw * 1), H = [262, 86 + bob];
        const len = stArm(K, [[DX + 16, 118], [DX + 15, 100], [DX + 18, 78], [DX + 32, 62], [DX + 50, 64], [H[0] - 11, H[1] - 6]], 9);
        rbox(DX + 1, 114, 31, 15, "#F8E6C6"); R(DX + 2, 115, 29, 1, "#FFFFFF"); R(DX + 12, 120, 9, 3, OUTL);
        /* the second agent shakes the little finger */
        const sh = Math.sin(w * 4) * 1.5, FX = [H[0] + 8, H[1] + 13 + sh], AX = 246; ell(K, AX, 140, 14, 2, "#D3BF98"); botS(K, AX, 139, 0.86, MA, { d: 2, up: 1, happy: 1, aR: [FX[0], FX[1] + 5], eR: [AX + 15, 122] });
        /* the first agent lays the folder down */
        const BX = 298; rbox(BX - 13, 128, 27, 6, "#CDB8FF"); rbox(BX - 12, 133, 25, 7, "#8FC3F7"); botS(K, BX, 128, 0.86, SK, { d: -2, up: -1, happy: 0, na: 1 });
        /* the open hand */
        const sk = tint(n, 8, 10), sd = tint(n, 9, 13), fin = (a, b, z = 4) => { seg1(K, a, b, OUTL, z + 2); seg1(K, a, b, sk, z); }; const [px, py] = H;
        fin([px - 2, py + 3], FX, 3); ell(K, px, py, 11, 7, OUTL); fin([px + 4, py + 2], [px + 20, py + 6]); fin([px + 5, py], [px + 23, py + 2]); fin([px + 5, py - 2], [px + 22, py - 2]); ell(K, px, py, 10, 6, sk); R(px - 2, py + 2, 7, 1, sd);
        /* the yellow folder in the hand */
        const fy = py - 9; poly(K, [[px - 1, fy - 12], [px + 9, fy - 12], [px + 11, fy - 9], [px + 28, fy - 9], [px + 28, fy + 5], [px - 1, fy + 5]], "#FFD84A"); R(px, fy - 8, 28, 1, "#FFF3B8"); rbox(px + 2, fy - 6, 25, 11, "#FFE88A", "#DDBF3A");
        fin([px - 5, py - 2], [px + 2, py - 11]);
        armB(K, BX, 128, 0.86, -1, [BX - 12, 108], [px + 27, fy + 2], SK);
        paw1(K, [FX[0], FX[1] + 4], 0.86, MA);
      }, () => () => {});
    },
  };
  SC.hideandseek = {
    dur: 26.4, still: 25.2,
    build(svg, api) {
      const AS = 1.1, F = 143, CNT = 2.3, GR = 2.7, CU = 5.1, T1 = 5.9, JP = 8.1, T2 = 8.8, LI = 11, UN = 11.5, T3 = 12.5, C1 = 15.1, C2 = 16, SH = 17.1, LK = 20.2, UP = 21.1, NF = 22, PT = 22.9;
      const P0 = [30, 123], P1 = [89, 125], P2 = [131, 82], LAMP = [74, 24];
      const torch = (K, h, a, on) => { const c = Math.cos(a), s = Math.sin(a), q = (l, w) => [h[0] + c * l - s * w, h[1] + s * l + c * w]; if (on) poly(K, [q(9, -4), q(on, -on * 0.42), q(on, on * 0.42), q(9, 4)], "rgba(255,236,130,0.42)", null); seg1(K, h, q(6, 0), OUTL, 5); seg1(K, h, q(6, 0), "#8F72E8", 3); poly(K, [q(5, -3), q(10, -5), q(10, 5), q(5, 3)], "#CDB8FF"); if (on) seg1(K, q(10, -3), q(10, 3), "#FFFBE0", 2); };
      const basket = (K, x, f, v = 1) => { const y0 = v > 0 ? f - 24 : f, y1 = v > 0 ? f : f - 24; poly(K, [[x - 14, y0], [x + 14, y0], [x + 11, y1], [x - 11, y1]], "#F6E7C6"); for (let i = 1; i < 6; i++) { const y = lerp(y0, y1, i / 6); for (let j = -10; j < 10; j += 4) K.R(Math.round(x + j + (i % 2) * 2), Math.round(y), 2, 1, "#CDB083"); } K.rbox(x - 16, y0 - 2, 33, 5, "#FFFFFF"); if (v < 0) ell(K, x, y0 + 1, 13, 1, "#A98F66"); };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, LN = "#B9C3D6";
        /* the sunny living room */
        K.vgrad(0, 0, 200, 112, "#EEF7FF", "#FFFDF4", 5); for (let x = 60; x < 200; x += 16) R(x, 0, 1, 110, "#E4EFFA"); R(0, 109, 200, 4, "#FFFFFF"); R(0, 113, 200, 1, "#D8C7A4"); R(0, 114, 200, 40, "#EBD9BC"); [123, 132, 141].forEach((y) => R(0, y, 200, 1, "#DDC8A4")); ell(K, 104, 141, 74, 9, "#CDE6FB"); ell(K, 104, 141, 70, 7, "#E3F1FF");
        /* the window down to the floor */
        rbox(3, 14, 54, 101, "#FFFFFF"); K.vgrad(6, 17, 48, 94, "#BFE3FA", "#F4FBFF", 6); { const D = clip(K, 6, 17, 54, 112); pxDisc(D, 42, 32, 8, YLL); pxDisc(D, 42, 32, 6, YLW); ell(D, 20, 112, 30, 16, "#BFEBCB"); ell(D, 50, 112, 22, 11, "#D5F2DF"); } R(29, 15, 2, 98, "#FFFFFF"); R(5, 64, 50, 2, "#FFFFFF");
        poly(K, [[8, 116], [54, 116], [80, 134], [26, 134]], "rgba(255,247,200,0.55)", null);
        /* the lamp */
        { const sw = t > PT ? Math.sin((t - PT) * 4) * Math.max(0, 1.6 - (t - PT) * 0.5) : 0, x = LAMP[0] + Math.round(sw); seg1(K, [LAMP[0], 0], [x, 10], OUTL, 1); poly(K, [[x - 5, 9], [x + 5, 9], [x + 15, 22], [x - 15, 22]], "#FFE88A"); R(x - 4, 11, 3, 1, "#FFFFFF"); R(x - 13, 21, 27, 1, "#DDBF3A"); pxDisc(K, x, 24, 3, OUTL); pxDisc(K, x, 24, 2, "#FFFFFF"); }
        rbox(170, 34, 22, 17, "#FFFFFF", LN); R(172, 43, 18, 6, "#BFEBCB"); pxDisc(K, 185, 39, 2, YLW);
        /* robot one behind the curtain */
        const op = mov(t, CU, T1 - 0.1), gig = (a, b) => (t > a && t < b ? Math.round(Math.abs(Math.sin(t * 11)) * 1.5) : 0), pt = mov(t, PT, PT + 0.4), k1 = t > C1, k2 = t > C2;
        const aim = (s, r) => [s[0] + (LAMP[0] - s[0]) * r, s[1] + (LAMP[1] + 6 - s[1]) * r];
        { const o = { sit: 1, happy: t < T1 + 1.6 || (t > C1 && t < C1 + 1.4) ? 1 : 0, d: t > PT ? 1 : t > T1 ? 1 : 0, up: t > PT ? 2 : 0 }, x = P0[0], y = P0[1] - gig(T1 - 0.2, T1 + 1.5); if (t < T1 + 1.5 && t > CU) { o.aR = [x + 4, y - 7]; o.aL = [x - 4, y - 7]; } if (t > C1 - 0.6 && pt < 0.05) o.aR = [x + 15, y - 14]; if (k1) o.aL = [x - 14, y - 13]; if (pt > 0.05) o.aR = [lerp(x + 15, x + 17, pt), lerp(y - 14, y - 34, pt)]; robK(K, 0, x, y, 1, o); if (k1) keyR(K, x - 14, y - 11); if (t < T1 + 1.5 && t > CU) { pxDisc(K, x - 3, y - 7, 2, OUTL); pxDisc(K, x + 3, y - 7, 2, OUTL); pxDisc(K, x - 3, y - 7, 1, PK.l); pxDisc(K, x + 3, y - 7, 1, PK.l); } }
        { const x1 = Math.round(lerp(56, 13, op)), wv = t < CU ? Math.round(Math.sin(t * 2.4)) : 0; poly(K, [[2, 12], [lerp(56, 15, op), 12], [x1 + wv, 119], [2, 119]], "#E6DEFF"); for (let i = 1; i < 6; i++) { const a = 2 + ((x1 - 2) * i) / 6; seg1(K, [2 + ((lerp(56, 15, op) - 2) * i) / 6, 14], [a, 118], i % 2 ? "#CDB8FF" : "#F6F2FF", op > 0.6 ? 1 : 2); } rbox(-2, 8, 64, 5, "#EBCFA3"); pxDisc(K, 63, 10, 3, OUTL); pxDisc(K, 63, 10, 2, YLW); if (t < CU) { [[24, 0], [34, 1]].forEach(([a]) => { rbox(a, 118, 7, 5, PK.l); }); } }
        /* the piano, robot three inside */
        const lid = mov(t, LI, LI + 0.4), un = t < UN ? 0 : Math.min(1.06, pop(t, UN) * 1), peep = t < LI && t > 1 ? Math.max(0, Math.sin(t * 1.7)) ** 8 * 2 : 0, lh = Math.round(3 + 15 * lid);
        if (lid > 0) rbox(107, 82 - lh, 49, lh + 2, "#BFF0D8"), R(108, 83 - lh, 47, 1, "#FFFFFF");
        if (t > UN - 0.1) { const x = P2[0], y = P2[1] + 2, has = t > SH, up = mov(t, SH, SH + 0.4), o = { fold: Math.max(0.05, un), happy: t < T3 + 0.8 || t > SH ? (t > PT ? 0 : 1) : 0, d: t > PT ? -2 : t > SH ? 1 : t > T3 + 0.8 ? -1 : 0, up: t > PT ? 1 : 0 }; if (has) { o.aR = [x + 19, y - 20 - up * 4]; o.eR = [x + 18, y - 14]; } if (t < SH && t > T3) { const wv = t < T3 + 1.2 ? Math.sin(t * 10) * 2 : 0; o.aL = [x - 17, y - (t < T3 + 1.2 ? 33 : 16) + wv]; } if (pt > 0.05) { o.aL = [lerp(x - 16, x - 21, pt), lerp(y - 16, y - 41, pt)]; o.eL = [x - 17, y - 24]; } const D = clip(K, 0, 0, 200, 84); robK(D, 2, x, y, 1, o); if (has) { keyR(D, x + 20, y - 26 - up * 4); if (t < SH + 1.6) burst1(K, x + 21, y - 26, 9, "#5FC296", [[1, -0.6], [1, 0.2], [0.4, -1.1]]); } }
        rbox(106, 80 - Math.round(peep), 51, 5, lid > 0 ? "#E6F8EF" : "#BFF0D8"); if (lid > 0) R(109, 81, 45, 3, "#6B5A7A"); else R(108, 81 - Math.round(peep), 47, 1, "#FFFFFF"); if (peep > 1) R(110, 84, 43, 1, OUTL);
        rbox(108, 84, 47, 42, "#BFF0D8"); R(110, 86, 43, 1, "#FFFFFF"); rbox(111, 111, 41, 13, "#DDF7EA", "#7FD8AE"); [127, 134].forEach((x) => rbox(x, 121, 4, 5, YLW)); rbox(104, 100, 55, 8, "#FFFFFF"); { const p = t > UN && t < UN + 0.9 ? Math.floor(t * 14) % 9 : -1; for (let i = 0; i < 10; i++) { R(109 + i * 5, 101, 1, 6, "#C9CFDC"); if (i % 7 !== 2 && i % 7 !== 6) R(108 + i * 5, 101, 3, 3, OUTL); if (i === p) R(105 + i * 5, 105, 4, 2, "#CDB8FF"); } }
        /* robot two behind the plant */
        const j = mov(t, JP, JP + 0.55), out = t > JP; const drawTwo = () => { const x = lerp(66, P1[0], j), y = lerp(119, P1[1], j) - Math.sin(j * Math.PI) * 15 - gig(T2, T2 + 1), o = { na: t < JP ? 1 : 0, happy: (t > JP && t < T2 + 1.2) || (t > C2 && t < C2 + 1.2) ? 1 : 0, d: t > PT ? -1 : t > T2 + 1.2 ? -1 : 0, up: t > PT ? 2 : 0, step: j > 0 && j < 1 ? 1 : 0 }; if (t > JP && t < T2 + 1.1) { o.aL = [x - 15, y - 28]; o.aR = [x + 15, y - 28]; } if (k2) o.aR = [x + 13, y - 9]; if (t > C2 - 0.6 && pt < 0.05) o.aL = [x - 14, y - 12]; if (pt > 0.05) o.aL = [lerp(x - 14, x - 15, pt), lerp(y - 12, y - 42, pt)]; robK(K, 1, x, y, 1, o); if (k2) keyR(K, x + 13, y - 5); };
        if (j < 0.5) drawTwo();
        { const sh = t > JP - 0.5 && t < JP + 0.3 ? Math.sin(t * 26) * 1.4 : Math.sin(t * 1.3) * 0.4, x = 65; [[-10, 74], [0, 66], [11, 75], [-4, 86], [7, 88]].forEach(([a, y], i) => seg1(K, [x, 104], [x + a + sh, y], "#3F9A72", 2)); const E = [[-12, 78, 8, 6], [12, 79, 8, 6], [-8, 68, 8, 7], [8, 68, 8, 7], [0, 60, 8, 7], [-6, 88, 9, 7], [7, 89, 9, 7], [0, 77, 9, 8]].map(([a, y, p, q]) => [x + a + sh * (y < 75 ? 1.6 : 1), y, p, q]); lump(K, E, "#7FD8AE"); E.forEach(([a, b]) => { R(Math.round(a) - 4, Math.round(b) - 3, 5, 1, "#BFF0D8"); R(Math.round(a), Math.round(b) + 3, 4, 1, "#5FC296"); });
          if (!out) { const bl = Math.floor(t * 12) % 31 < 2, l = t < 4 ? 1 : 0; [60, 68].forEach((a) => { ell(K, a, 90, 3, 3, OUTL); if (!bl) { ell(K, a, 90, 2, 2, "#FFFFFF"); R(a - 1 + l, 90, 2, 2, OUTL); } }); }
          poly(K, [[50, 98], [80, 98], [77, 125], [53, 125]], "#8FC3F7"); rbox(48, 96, 35, 6, "#A9D2FA"); R(49, 97, 33, 1, "#FFFFFF"); R(56, 105, 3, 14, "#CFE6FD"); }
        if (j >= 0.5) drawTwo();
        /* the seeker */
        const ax = kfE(t, [[0, 158], [3.2, 158], [4.8, 68], [6.9, 68], [7.6, 116], [9.7, 116], [10.5, 172], [13.3, 172], [14.7, 60], [18.5, 60], [19.8, 146]])[0], W = [[3.2, 4.8, -1], [6.9, 7.6, 1], [9.7, 10.5, 1], [13.3, 14.7, -1], [18.5, 19.8, 1]].find(([a, b]) => t > a && t < b), nod = t < CNT ? Math.round(Math.max(0, Math.sin(t * 5.2)) * 2) : t > SH + 0.6 && t < SH + 1.3 ? Math.round(Math.abs(Math.sin((t - SH) * 8)) * 2) : 0, af = F - (W ? Math.round(Math.abs(Math.sin(t * 12)) * 2) : 0);
        const ku = mov(t, UP, UP + 0.6), shk = t > UP + 0.6 && t < PT ? Math.sin(t * 24) * 2.2 : 0, bk = [182, 129];
        const drawB = () => { if (ku <= 0) basket(K, bk[0], bk[1]); else { const x = lerp(bk[0], 183, ku), y = lerp(bk[1], 118, ku) - Math.sin(ku * Math.PI) * 10 + shk; if (ku < 0.5) basket(K, x, y); else basket(K, x, y, -1); } };
        if (ku <= 0) { ell(K, bk[0], 130, 15, 2, SHD); drawB(); }
        ell(K, ax, F + 1, 15, 2, SHD);
        const o = { step: W ? ft(t, 1, 9) : 0, dy: nod, d: W ? W[2] * 2 : 0, happy: 0 }, S1 = (k, a, b) => [ax + k * a, af - b]; let tor = null;
        if (t < GR) { const u = mov(t, CNT, GR); o.aL = [lerp(ax - 6, ax - 16, u), lerp(af - 33 + nod, af - 10, u)]; o.aR = [lerp(ax + 6, ax + 16, u), lerp(af - 33 + nod, af - 10, u)]; o.eL = [ax - 19, af - 20]; o.eR = [ax + 19, af - 20]; o.happy = u > 0.5 ? 1 : 0; }
        if (t < 2.95) torch(K, [138, 143], -Math.PI / 2, 0); else if (t < 13.2) { const left = t < 6.9 || (t > 7.6 && t < 9.7) || t > 10.4, h = left ? S1(-1, 20, 17) : S1(1, 20, 17); if (t > 10.4) { h[0] = ax - 20; h[1] = af - 40; o.eL = [ax - 20, af - 24]; } const tg = t < 6.9 ? P0 : t < 9.7 ? P1 : [131, 74], on = W ? 26 : t < 6.9 ? 40 : t < 9.7 ? 26 : 34; tor = [h, W ? (W[2] < 0 ? Math.PI - 0.1 : 0.1) : Math.atan2(tg[1] - 12 - h[1], tg[0] - h[0]), on]; o[left ? "aL" : "aR"] = h; if (!W) o.d = -2; }
        if (t > CU - 0.3 && t < T1 + 0.6) { const u = mov(t, CU, T1 - 0.1), v = mov(t, T1 + 0.1, T1 + 0.6); const h = [lerp(Math.max(38, lerp(55, 13, u)), ax - 20, v), lerp(100, af - 17, v)]; tor = [S1(1, 17, 18), Math.PI + 0.12, 0]; o.aL = h; o.eL = [ax - 16, af - 26]; o.aR = tor[0]; }
        if (t > T1 + 0.6 && t < 6.9) { o.happy = 1; } if (t > T2 && t < 9.6) o.happy = 1; if (t > T3 && t < 13.2) o.happy = 1;
        if (t > LI - 0.4 && t < UN + 0.1) { o.aR = undefined; const h = [154, lerp(84, 70, lid)]; o.aL = h; o.eL = [ax - 14, af - 32]; tor = null; }
        let rings = [];
        if (t > 14.4 && t < C2 + 0.1) { const a1 = mov(t, C1 - 0.5, C1), a2 = mov(t, C2 - 0.5, C2); if (t < C1) { const h = [lerp(ax - 16, 20, a1), lerp(af - 20, 116, a1)]; o.aL = h; o.eL = [ax - 22, af - 22]; rings.push([h, 0]); } if (t < C2) { const h = [lerp(ax + 16, 100, a2), lerp(af - 20, 118, a2)]; o.aR = h; o.eR = [ax + 24, af - 14]; rings.push([h, 0]); } o.d = t < C1 + 0.2 ? -2 : 2; o.happy = t > C1 && t < C1 + 0.4 ? 1 : 0; }
        if (t > C2 && t < 18.5) { o.d = 2; o.up = t > SH ? 1 : 0; o.happy = t > SH + 0.6 && t < SH + 1.4 ? 1 : 0; }
        if (t > 19.8 && t < UP) { const u = mov(t, 19.8, LK); o.d = 2; o.up = -2; o.hx = u * 6; o.dy = u * 5; o.aR = [bk[0] - 13, bk[1] - 23]; o.eR = [ax + 14, af - 20]; }
        if (t >= UP) { const y = lerp(bk[1] - 20, 108, ku) + shk; o.aR = [169, y + 2]; o.eR = [ax + 17, af - 16]; o.d = t > PT + 0.5 ? -2 : 2; o.up = t > PT + 0.5 ? 2 : 0; o.unsure = t > UP + 0.6 && t < PT + 0.4 ? 1 : 0; }
        if (tor && tor[2]) torch(K, tor[0], tor[1], tor[2]); botS(K, ax, af, AS, SK, o); if (t < GR) { const u = mov(t, CNT, GR); [[-1, "L"], [1, "R"]].forEach(([k, q]) => { const h = o["a" + q]; armB(K, ax, af, AS, k, o["e" + q], h, SK); if (u < 0.5) { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 5, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 4, SK.l); } }); } if (tor) { torch(K, tor[0], tor[1], 0); paw1(K, tor[0], AS, SK); } rings.forEach(([h]) => { keyR(K, h[0], h[1] + 4); paw1(K, h, AS, SK); });
        if (ku > 0) { ell(K, 182, 130, 14, 2, SHD); drawB(); paw1(K, o.aR, AS, SK); }
      }, (g) => { const Q = (s) => mpl(g, s, { size: 18, fill: "#FFFFFF" }).g, a = Q("Claude Code"), b = Q("Codex"), c = Q("VS Code"), d = Q("Already there"), e = Q("Not found"); return (t) => { popQ(a, t, T1 + 0.2, 26, 133); popQ(b, t, T2, 97, 89); popQ(c, t, T3, 131, 92); popQ(d, t, SH + 0.4, 146, 40); popQ(e, t, NF, 179, 76); }; });
    },
  };
  SC.cobbler = {
    dur: 27, still: 26,
    build(svg, api) {
      const F = 139, CT = 101, BX = 122, RS = 1.2, AF = 109, AS = 1.1;
      const L1 = 0.7, BD = 3.6, BD1 = 6.4, FL = 7, L2 = 7.7, GO = 8.3, BK = 10, AT = 11.6, UP = 12.5, TK = 12.8, DN = 13.6, HK = 15.3, HM = 16.6, HE = 19, PF = 17.6, SL = 19.4, RL = 20.1, TA = 21.2, ON = 22, ST = 22.7, JU = 23.2, LA = 24;
      const LX = 36, LY = 22;
      /* small quiet shoes on the shelves */
      const shoeW = (K, x, y, k, c) => { const L = "#B9C3D6", { R, rbox } = K; if (k === 0) { poly(K, [[x - 6, y - 7], [x - 1, y - 7], [x + 2, y - 4], [x + 6, y - 3], [x + 6, y - 1], [x - 6, y - 1]], c, L); R(x - 6, y - 1, 13, 2, "#FFFFFF"); R(x - 6, y + 1, 13, 1, L); } if (k === 1) { poly(K, [[x - 5, y - 13], [x, y - 13], [x + 1, y - 5], [x + 6, y - 3], [x + 6, y], [x - 5, y]], c, L); R(x - 4, y - 11, 4, 1, "#FFFFFF"); } if (k === 2) { poly(K, [[x - 6, y - 6], [x - 2, y - 5], [x + 6, y - 1], [x + 6, y], [x - 1, y], [x - 4, y - 3], [x - 5, y], [x - 6, y]], c, L); } if (k === 3) { ell(K, x, y - 3, 7, 3, L); ell(K, x, y - 3, 6, 2, c); ell(K, x - 2, y - 4, 3, 1, "#FFFFFF"); } };
      /* the boot: heel at the left, toe at the right. open lifts the upper from the sole like a mouth, ok makes it new */
      const bootC = (K, x, f, open, ok, o = {}) => { x = Math.round(x); f = Math.round(f); const C = o.C || (ok ? ["#B69CFF", "#E6DEFF", "#8F72E8"]   : ["#C9C4D4", "#E3E0EA", "#A29CB4"]), h = ok ? 7 : 4, y = f - h, up = (Q) => { poly(Q, [[x - 11, y - 25 + (ok ? 0 : 2)], [x + 2, y - 26], [x + 3, y - 14], [x + 11, y - 11], [x + 15, y - 6], [x + 15, y - 1], [x - 11, y - 1]], C[0]); Q.R(x - 9, y - 22, 3, 14, C[1]); Q.rbox(x - 12, y - 28 + (ok ? 0 : 2), 16, 5, C[1]); if (ok) { Q.R(x + 5, y - 9, 6, 2, "#FFFFFF"); Q.R(x - 8, y - 21, 2, 8, "#FFFFFF"); } else { Q.rbox(x - 6, y - 12, 8, 7, "#DCEEFF"); Q.R(x + 6, y - 8, 4, 1, C[2]); } [-19, -15, -11].forEach((a) => Q.R(x - 1, y + a, 5, 1, ok ? "#FFFFFF" : C[2])); };
        if (!ok) { const e = open * 0.42; poly(K, [[x - 9, y], [x + 15, y], [x + 15 * Math.cos(e) - 1, y - 24 * Math.sin(e) - 1]], "#6B5A7A", null); K.rbox(x - 11, y, 28, h, "#A98F66"); [2, 7, 12].forEach((a) => { const g = (a + 11) * Math.tan(e); if (g > 5) { K.R(x + a, y - 3, 2, 3, "#FFFFFF"); K.R(x + a - 1, Math.round(y - g), 2, 3, "#FFFFFF"); } }); spinB(K, x - 11, y, -e, up); } else { up(K); K.rbox(x - 12, y - 1, 30, h + 1, o.C ? "#FFFFFF" : MNT); if (!o.C) { K.R(x - 11, y, 28, 1, "#DDF7EA"); [-7, -1, 5, 11].forEach((a) => K.R(x + a, f - 3, 3, 2, MND)); } } };
      const bootS = (K, x, f) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 4, f - 15, 8, 11, "#B69CFF"); K.rbox(x - 4, f - 9, 14, 6, "#B69CFF"); K.R(x - 3, f - 13, 6, 6, "#B69CFF"); K.R(x - 2, f - 12, 1, 7, "#E6DEFF"); K.R(x + 4, f - 7, 3, 1, "#FFFFFF"); K.rbox(x - 5, f - 17, 10, 4, "#E6DEFF"); K.rbox(x - 5, f - 4, 16, 5, MNT); K.R(x - 4, f - 3, 14, 1, "#DDF7EA"); };
      const star = (K, x, y, s, c = YLW) => { x = Math.round(x); y = Math.round(y); K.R(x - s - 1, y - 1, s * 2 + 3, 3, OUTL); K.R(x - 1, y - s - 1, 3, s * 2 + 3, OUTL); K.R(x - s, y, s * 2 + 1, 1, c); K.R(x, y - s, 1, s * 2 + 1, c); K.R(x - 1, y - 1, 3, 3, c); };
      const cardT = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.rbox(x - 16, y - 8, 32, 16, "#FFF3B8"); };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K;
        /* the bright shop */
        K.vgrad(0, 0, 200, 116, "#FFFDF4", "#FFF6DF", 4); R(0, 112, 200, 4, "#FFFFFF"); R(0, 116, 200, 1, "#D8C7A4"); R(0, 117, 200, 40, "#EBD9BC"); [126, 135, 144].forEach((y) => R(0, y, 200, 1, "#DDC8A4")); poly(K, [[8, 117], [70, 117], [96, 150], [22, 150]], "rgba(255,250,220,0.55)", null);
        const SC0 = ["#DCEEFF", "#EFE9FF", "#DDF7EA", "#FFF3C4", "#FFEAF3"]; [[48, [0, 2, 1, 3, 0]], [70, [3, 0, 2, 0, 1]], [92, [1, 0, 3, 2, 0]]].forEach(([y, k], j) => { k.forEach((q, i) => shoeW(K, 10 + i * 19, y, q, SC0[(i + j * 2) % 5])); rbox(-2, y + 1, 100, 4, "#F3E3C3", "#CDB98F"); });
        winS(K, 146, 34, 44, 30);
        /* the lamp */
        const hang = t > LA ? Math.sin((t - LA) * 4.4) * 3 * Math.max(0.25, 1 - (t - LA) * 0.35) : 0, lx = LX + Math.round(hang); seg1(K, [LX, 0], [lx, 8], OUTL, 1); poly(K, [[lx - 5, 7], [lx + 5, 7], [lx + 14, LY - 3], [lx - 14, LY - 3]], "#BFF0D8"); R(lx - 4, 9, 3, 1, "#FFFFFF"); pxDisc(K, lx, LY - 1, 3, OUTL); pxDisc(K, lx, LY - 1, 2, YLW);
        /* the sign with two pages */
        const fp = run1(t, FL, FL + 0.7); [76, 134].forEach((x) => R(x, 0, 1, 8, OUTL)); rbox(68, 6, 75, 22, "#A9D2FA"); R(69, 7, 73, 1, "#FFFFFF"); rbox(71, 9, 69, 16, "#EAF5FF"); if (fp < 1) { if (fp > 0) { const u = Math.cos(fp * Math.PI), h = Math.round(16 * Math.abs(u)); if (u > 0) rbox(71, 9, 69, Math.max(2, h), "#FFFFFF"); else rbox(71, 9 - h, 69, Math.max(2, h), "#E3E9F4"); } else rbox(71, 9, 69, 16, "#FFFFFF"); } [82, 128].forEach((x) => ring(K, x, 8, 2, 1, "#8E9BB3"));
        /* the low stand with the boot it reads about */
        rbox(4, 126, 27, 13, "#CDB8FF"); R(5, 127, 25, 1, "#F3EEFF"); bootC(flip(zoomP(K, 18, 126, 0.86), 18), 18, 126, 0, 1, { C: ["#8FC3F7", "#DCEEFF", "#6FA3DC"] });
        const near = t > BD && t < BD1 + 0.3, tg = [37 + (near ? Math.sin(t * 2.2) * 1 : 0), 114]; seg1(K, [27, 105], [tg[0], tg[1] - 6], OUTL, 1); rbox(tg[0] - 7, tg[1] - 6, 14, 11, "#FFFFFF"); waves(K, tg[0] - 5, tg[1] - 4, 10, "#8E9BB3"); waves(K, tg[0] - 5, tg[1], 7, "#8E9BB3");
        /* the shoemaker behind the counter */
        const work = t > HM && t < HE, dent = t > DN && t < HK - 0.2, ax = kfE(t, [[0, 166], [DN - 0.3, 166], [DN + 0.3, 163], [HK - 0.2, 163], [HK + 0.4, 170], [HM - 0.5, 170], [HM, 157], [SL, 157], [SL + 0.6, 166]])[0], af = AF + (work ? Math.round(Math.abs(Math.sin(t * 18)) * 1.5) : 0), hm = Math.floor(t * 12) % 2;
        const o = { d: dent || work ? -2 : t > GO && t < DN ? -2 : t > SL ? -2 : t < FL ? -1 : 0, up: t > FL - 0.1 && t < FL + 1.2 ? 2 : t > LA - 0.3 ? 2 : 0, happy: (t > SL && t < TA) || t > LA + 0.8 ? 1 : 0, wide: 0, hx: dent ? -3 : 0, dy: dent ? 3 : 0, na: 1 };
        botS(K, ax, af, AS, SK, o); { const a = Math.round(ax); rbox(a - 8, af - 22, 17, 17, "#FFFFFF"); R(a - 4, af - 18, 9, 1, "#CFE1F7"); [-8, 8].forEach((q) => R(a + q, af - 23, 1, 3, "#FFFFFF")); }
        /* the counter */
        rbox(106, CT, 98, 5, "#EBCFA3"); R(107, CT + 1, 96, 1, "#F8E6C6"); rbox(109, CT + 5, 95, 46, "#DDF7EA"); for (let x = 113; x < 200; x += 12) R(x, CT + 7, 6, 43, "#FFFFFF"); R(110, CT + 6, 94, 1, "#A6DEC4");
        /* the card, then the hook on the wall where it hangs */
        const HX = 180, HY = 17, cu = mov(t, HK - 0.5, HK + 0.4), C0 = [104, 62], cd = t < UP ? null : [lerp(C0[0], HX, cu), lerp(C0[1], HY, cu) - Math.sin(cu * Math.PI) * 10]; pxDisc(K, HX, HY - 9, 1, OUTL);
        if (cd && t < HK - 0.4) seg1(K, [cd[0] + 5, cd[1] + 7], [BX - 6, 78], OUTL, 1);
        /* the small square robot and its boot */
        const ok = t > PF, wear1 = t > ON, jump = run1(t, JU, LA), hop1 = t > ST && t < JU ? Math.sin(run1(t, ST, JU) * Math.PI) * 5 : 0;
        const rx = t < LA ? kfE(t, [[0, 90], [0.3, 90], [BD - 0.2, 59], [GO, 59], [GO + 1, -24], [BK, -24], [AT, 88], [ST, 88], [JU, 70]])[0] + (LX - 70) * jump : LX + hang * 1.4, rf0 = LY + 32 + 5, rf = t < JU ? F - hop1 - (wear1 ? 5 : 0) : t < LA ? lerp(F - 5, rf0 + 1, jump) - Math.sin(jump * Math.PI) * 14 : rf0 + 1;
        const walk = (t > 0.3 && t < BD - 0.2) || (t > GO && t < GO + 1) || (t > BK && t < AT), bob = walk ? Math.round(Math.abs(Math.sin(t * 9)) * 1.5) : 0, bend = mov(t, BD, BD + 0.5) * (1 - mov(t, BD1, BD1 + 0.5)), carry = t > BK && t < TK;
        const bo = t < BK ? null : t < AT ? [rx + 1, rf - 34 - bob] : t < TK ? (() => { const u = mov(t, AT, UP); return [lerp(rx + 1, BX, u), lerp(rf - 34, CT + 1, u) - Math.sin(u * Math.PI) * 8]; })() : t < TA ? [lerp(BX, 118, mov(t, SL, SL + 0.7)), CT + 1] : t < ON ? (() => { const u = mov(t, TA, ON); return [lerp(118, rx + 6, u), lerp(CT + 1, F + 1, u) - Math.sin(u * Math.PI) * 6]; })() : [rx + 6, rf + 5];
        const rob = () => { if (rf > 120) ell(K, rx, F + 1, 13, 2, SHD); const y = rf - bob, q = { sock: 1, C: YE, step: walk ? ft(t, 1, 8) : 0, d: t < BD ? (Math.floor(t / 0.9) % 2 ? -2 : -1) : bend > 0.2 ? -2 : t > FL && t < GO ? 1 : carry ? 1 : t > DN && t < TA ? 2 : t > ON && t < ST ? 1 : 0, up: t < BD ? 2 : t > FL && t < GO ? 2 : t > DN && t < SL ? 1 : t > ON && t < ST ? -2 : 0, happy: (t > GO - 0.5 && t < GO) || (t > RL && t < ON) || t > ST ? 1 : 0, oh: work && t > HM + 0.4 ? 1 : 0, bootOn: wear1 ? 1 : 0 };
          if (t < GO) { q.aL = [rx - 7, y - 9]; q.aR = [rx + 7, y - 9]; q.eL = [rx - 15, y - 12]; q.eR = [rx + 15, y - 12]; } if (carry && bo) { const g = t > UP ? mov(t, UP, TK) : 0; q.aL = [lerp(bo[0] - 11, rx - 15, g), lerp(bo[1] - 3, y - 10, g)]; q.aR = [lerp(bo[0] + (t > AT + 0.5 ? -9 : 11), rx + 15, g), lerp(bo[1] - 3, y - 10, g)]; q.eL = [rx - 16, y - 22]; q.eR = [rx + 16, y - 22]; } if (t > TA && t < ON) { const e = mov(t, TA - 0.1, TA + 0.1); q.aR = [bo[0] - 9, bo[1] - 16]; q.eR = [rx + 16, y - 18]; } if (t > RL && t < TA) { const e = mov(t, TA - 0.4, TA); q.aR = [lerp(rx + 15, 111, e), lerp(y - 20, CT - 12, e)]; }
          if (t > ST && t < LA) { q.aL = [rx - 17, y - 32]; q.aR = [rx + 17, y - 32]; } if (t >= LA) { q.aL = [lx - 13, LY - 1]; q.aR = [lx + 13, LY - 1]; q.eL = [rx - 17, y - 24]; q.eR = [rx + 17, y - 24]; }
          if (bend > 0.02) { spinB(K, rx, y - 4, -bend * 0.34, (Q) => robK(Q, 1, rx, y, RS, q)); } else robK(K, 1, rx, y, RS, q);
        };
        const boot = () => { if (!bo) return; const op = t < BK ? 0 : t < DN ? 0.75 + (t < AT ? Math.sin(t * 9) * 0.2 : 0) : t < HK ? 0.75 + 0.35 * mov(t, DN + 0.4, DN + 0.9) : Math.max(0, 0.9 - run1(t, HM, PF) * 0.9), sq = work ? hm : 0; if (wear1) { bootS(K, bo[0], bo[1]); } else if (t > TA) { const z = lerp(1, 0.55, mov(t, TA, ON)); bootC(zoomP(K, bo[0], bo[1], z), bo[0], bo[1], 0, 1); } else bootC(K, bo[0], bo[1] + sq, op, ok); };
        if (t < TA) { rob(); boot(); if (carry && t < UP) { const y = rf - bob; [bo[0] - 11, bo[0] + (t > AT + 0.5 ? -9 : 11)].forEach((x) => { pxDisc(K, Math.round(x), Math.round(bo[1] - 3), 3, OUTL); pxDisc(K, Math.round(x), Math.round(bo[1] - 3), 2, YE.l); }); } } else { rob(); boot(); }
        /* the card on its string or on the hook */
        if (cd) cardT(K, cd[0], cd[1]);
        /* the hands of the shoemaker */
        const A = (k, e, h) => armB(K, ax, af, AS, k, e, h, SK);
        if (dent) { const m = [140 + Math.sin(t * 3) * 1.5, 91 + Math.sin(t * 4)]; seg1(K, [m[0] + 10, m[1] + 2], m, OUTL, 3); seg1(K, [m[0] + 10, m[1] + 2], m, "#C9CFDC", 1); pxDisc(K, Math.round(m[0]) - 2, Math.round(m[1]), 4, OUTL); pxDisc(K, Math.round(m[0]) - 2, Math.round(m[1]), 3, "#DDF0FD"); R(m[0] - 3, m[1] - 2, 2, 1, "#FFFFFF"); A(-1, [ax - 12, CT - 2], [m[0] + 10, m[1] + 2]); A(1, [ax + 14, CT - 6], [ax + 12, CT]); }
        else if (cu > 0 && cu < 1) { const w = Math.min(1, cu * 2), v = mov(t, HK, HK + 0.4); A(-1, [ax - 21, 80], [lerp(lerp(126, 150, w), ax - 12, v), lerp(lerp(74, 48, w), CT, v)]); A(1, [ax + 13, CT - 5], [ax + 11, CT]); }
        else if (work) { const h = hm ? [142, 82] : [142, 62], hd = hm ? [133, 86] : [133, 53]; seg1(K, h, hd, OUTL, 4); seg1(K, h, hd, "#EBCFA3", 2); const g = hm ? Math.PI / 2 : 0.5; spinB(K, Math.round(hd[0]), Math.round(hd[1]), hm ? -0.1 : 0.6, (Q) => { Q.rbox(hd[0] - 4, hd[1] - 6, 7, 12, "#8E9BB3"); Q.R(hd[0] - 3, hd[1] - 5, 1, 10, "#DDE4EE"); }); A(-1, [ax - 17, hm ? 88 : 80], h); A(1, [ax + 13, CT - 5], [ax + 11, CT]);
          for (let i = 0; i < 6; i++) { const p = (t * 1.9 + i / 6) % 1, a = -Math.PI * (0.52 + 0.44 * ((i * 0.37) % 1)); star(K, 124 + Math.cos(a) * (10 + p * 32), 88 + Math.sin(a) * (8 + p * 30), p < 0.6 ? 3 : 2, i % 2 ? YLW : "#FFFFFF"); } if (Math.abs(t - PF) < 0.45) { const k = 1 - Math.abs(t - PF) / 0.45; [[-12, -4], [2, -10], [14, -4], [-4, -20], [8, -20]].forEach(([a, b]) => puff(K, BX + a, CT + b, 3 + k * 8)); } }
        else { const p = t > SL && t < SL + 0.9 ? [lerp(146, 137, mov(t, SL, SL + 0.7)), CT - 8] : null; if (t > LA + 0.8) { A(-1, [ax - 18, CT - 12], [ax - 19, af - 44 + Math.sin(t * 8) * 2]); A(1, [ax + 14, CT - 5], [ax + 12, CT]); } else { A(-1, p ? [ax - 15, CT - 6] : [ax - 13, CT - 5], p || [ax - 11, CT]); A(1, [ax + 13, CT - 5], [ax + 11, CT]); } }
        if (ok && t > HE - 0.1 && t < TA) [[-16, -30], [18, -24], [12, -36]].forEach(([a, b], i) => { if (Math.floor(t * 4 + i) % 3) plus(K, bo[0] + a, bo[1] + b, "#8F72E8"); });
      }, (g) => { const Q = (s, f = "#FFFFFF") => mpl(g, s, { size: 18, fill: f }).g, a = Q("Search and read"), b = Q("Read and hand off work"), c = Q("task"), d = Q("result"); return (t) => { popQ(a, t, L1, 105.5, 17, FL); popQ(b, t, L2, 105.5, 17); const cu = mov(t, HK - 0.5, HK + 0.4); popQ(c, t, UP + 0.3, lerp(104, 180, cu), lerp(62, 17, cu) - Math.sin(cu * Math.PI) * 10); const w = mov(t, TA, ON), j = mov(t, JU, LA); popQ(d, t, RL, lerp(lerp(118, 122, w), 68, j), lerp(lerp(63, 92, w), 60, j)); }; });
    },
  };
  SC.slingshot = {
    dur: 19.2, still: 10.9,
    build(svg, api) {
      const N = "angB", F = 139, PL = 1.1, L1 = 1.5, IN = 2.2, CD = 3, L2 = 3.5, TU = 5.2, BA = 7.4, BA1 = 8, SF = 8.3, PO = 9.6, L3 = 9.9, PR = 11.6, GO = 12.1, LD = 14.7, RO = 12.2, RO1 = 13.5, TH = 14.1;
      const X = 58, Y = 39, FL = [103, 67], FR = [122, 67], BT = [78, 113], TR = [186, 113];
      const FP = (u) => { const v = 1 - u, b = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u], Q = [[47, 97], [8, -15], [187, -15], [TR[0], TR[1] - 9]]; return [0, 1].map((k) => Q.reduce((n, q, i) => n + q[k] * b[i], 0)); };
      const parcel = (K, x, y, a = 0) => { const D = (Q) => { x = Math.round(x); y = Math.round(y); Q.rbox(x - 9, y - 8, 19, 16, "#FFDF45"); Q.R(x - 8, y - 7, 17, 1, "#FFF6BF"); Q.R(x - 1, y - 7, 3, 14, "#B69CFF"); Q.R(x - 8, y - 1, 17, 2, "#B69CFF"); }; a ? spinB(K, Math.round(x), Math.round(y), a, D) : D(K); };
      const mini2 = (K, x, f, C, t, i) => { mini(K, x, f, C, { d: 0, aL: [x - 5, f - 10 + (Math.floor(t * 5 + i) % 2)], aR: [x + 5, f - 10 + (Math.floor(t * 5 + i + 1) % 2)] }); };
      const wood = "#EBCFA3";
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, LN = "#B9C3D6";
        /* the sunny office */
        K.vgrad(0, 0, 200, 88, "#F1FAF5", "#FFFEF6", 4); for (let x = 7; x < 200; x += 16) R(x, 0, 1, 86, "#E1F1E8"); R(0, 86, 200, 4, "#FFFFFF"); R(0, 90, 200, 1, "#D8C7A4"); R(0, 91, 200, 62, "#EBD9BC"); [101, 112, 124, 137].forEach((y) => R(0, y, 200, 1, "#DDC8A4")); winS(K, 136, 8, 46, 32); rbox(8, 14, 22, 17, "#FFFFFF", LN); R(10, 23, 18, 6, "#BFEBCB"); pxDisc(K, 23, 19, 2, YLW);
        /* three desks at the back, everybody works */
        [[136, MA], [156, YE], [176, SK]].forEach(([x, C], i) => { ell(K, x, 98, 10, 2, "#D3BF98"); mini2(K, x, 88, C, t, i); rbox(x - 9, 79, 19, 4, "#FFFFFF"); rbox(x - 8, 82, 17, 15, ["#DCEEFF", "#EFE9FF", "#DDF7EA"][i]); rbox(x + 1, 74, 8, 6, "#DCE4F2"); });
        /* time marks */
        const rel = t > GO, slip = mov(t, SF, SF + 1.1) * 3, tr = !rel && t > PL ? (Math.floor(t * 12) % 2 ? 0.7 : -0.3) * (t > SF - 0.4 ? 1.3 : 0.8) : 0, pull = mov(t, 0.2, PL);
        const PP = rel ? null : [lerp(62, 45, pull) + tr * 0.6, 97 + tr * 0.4];
        /* the plant that already leans away */
        const ln = 0.26 + 0.24 * mov(t, SF, SF + 0.6) - (rel ? 0.46 * mov(t, GO + 0.3, GO + 1) : 0) + Math.sin(t * 1.7) * 0.01; { const f = 134, x = 131, D = leanP(K, f - 12, ln); ell(K, x, f + 1, 9, 2, "#D3BF98"); lump(D, [[x - 5, f - 24, 4, 6], [x + 5, f - 24, 4, 6], [x, f - 32, 5, 7]], "#7FD8AE"); D.R(x - 2, f - 36, 3, 1, "#BFF0D8"); D.R(x - 7, f - 27, 3, 1, "#BFF0D8"); D.R(x, f - 18, 2, 7, "#3F9A72"); poly(K, [[x - 7, f - 13], [x + 8, f - 13], [x + 6, f], [x - 5, f]], "#CDB8FF"); R(x - 5, f - 11, 11, 1, "#F3EEFF"); }
        /* the right agent at its desk, with a tray */
        { const ax = 157, w = Math.floor(t * 4) % 2; botS(K, ax, 126, 1, LI, { d: -1, up: -2, aL: [ax - 6 + w * 2, 112], eL: [ax - 14, 117], aR: [ax + 12, 112] }); ell(K, 171, 144, 36, 2, "#D3BF98"); rbox(138, 114, 68, 5, "#FFFFFF"); R(139, 115, 66, 1, "#EEF2F8"); rbox(141, 118, 63, 25, "#CFE6FD"); R(143, 120, 59, 1, "#FFFFFF"); rbox(156, 124, 34, 14, "#E6F2FE", "#8FC3F7"); poly(K, [[145, 111], [165, 111], [168, 115], [142, 115]], "#FFFFFF"); waves(K, 153, 112, 10, "#8E9BB3"); if (t > 0) { const p = [ax - 6 + w * 2, 112]; pencil(K, [p[0] + 11, p[1] - 2], [p[0] - 2, p[1] + 2]); paw1(K, p, 1, LI); } }
        const trayB = () => { R(TR[0] - 11, TR[1] - 6, 23, 3, OUTL); R(TR[0] - 10, TR[1] - 5, 21, 1, "#A9B4C8"); }, trayF = () => { poly(K, [[TR[0] - 11, TR[1] - 4], [TR[0] + 11, TR[1] - 4], [TR[0] + 9, TR[1] + 2], [TR[0] - 9, TR[1] + 2]], "#8FC3F7"); R(TR[0] - 9, TR[1] - 2, 18, 1, "#DCEEFF"); };
        trayB(); const land = t > LD; if (land) { const q = t < LD + 0.5 ? Math.round(Math.abs(Math.sin((t - LD) * 9)) * 2 * (1 - (t - LD) * 2)) : 0; parcel(K, TR[0], TR[1] - 9 - q); } trayF();
        /* the back band and the slingshot */
        ell(K, 113, F + 2, 14, 2, "#D3BF98");
        const wob = rel ? Math.sin((t - GO) * 26) * 9 * Math.exp(-(t - GO) * 3) : 0, bandE = PP ? [PP[0] - 8, PP[1]] : [112 + wob, 78 + Math.abs(wob) * 0.4], band = (a, b) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, "#B69CFF", 3); };
        const backBand = () => { if (PP) band(FR, [PP[0] - 3, PP[1] - 3]); else { band(FR, bandE); } };
        /* the person on a stool */
        const press = mov(t, PR - 0.12, PR) * (1 - mov(t, PR + 0.35, PR + 0.6)), hold = mov(t, CD, CD + 0.5) * (1 - mov(t, BA, BA1)), po = mov(t, PO, PO + 0.6) * (1 - mov(t, PR + 0.8, PR + 1.5)), sip = t < IN ? Math.max(0, Math.sin((t - 0.2) * 1.6)) : 0;
        ell(K, X + 18, F + 2, 21, 2, "#D3BF98"); rbox(X + 3, 101, 30, 5, "#8FC3F7"); [X + 5, X + 27].forEach((x) => rbox(x, 105, 4, 35, "#FFFFFF")); [X + 5, X + 20].forEach((x) => { rbox(x, 100, 11, 33, "#363846"); rbox(x - 1, 132, 14, 7, "#6C8EF5"); });
        const ev = t > CD + 0.4 && t < BA ? (Math.floor(t / 0.55) % 2 ? 0 : 1) : 0, look1 = t < IN ? 0 : t < CD + 0.4 ? -1 : t < BA ? (ev ? -1 : 1) : t < PO ? -1 : t < GO ? -1 : 1;
        bust(clip(K, 0, 0, 400, 105), N, X, Y, { d: look1, up: t > CD + 0.4 && t < BA ? -1 : t > PO && t < GO ? -1 : rel && t < LD - 0.6 ? 1 : 0, smile: t > PR ? 1 : 0 }); if (t > TH - 0.3) beam(K, N, X, Y);
        backBand();
        poly(K, [[108, F + 1], [117, F + 1], [117, 101], [126, 87], [126, 64], [119, 64], [119, 84], [113, 91], [106, 84], [106, 64], [99, 64], [99, 87], [108, 101]], wood); R(109, 102, 2, 36, "#F8E6C6"); R(101, 66, 1, 20, "#F8E6C6"); R(121, 66, 1, 18, "#F8E6C6"); R(113, 106, 1, 9, "#C9A56F"); R(115, 120, 1, 11, "#C9A56F"); [[98, 65], [118, 65]].forEach(([x, y]) => rbox(x, y, 9, 6, "#8F72E8"));
        /* the button on its post */
        ell(K, BT[0], F + 1, 9, 2, "#D3BF98"); 
        /* the tea in the other hand */
        const tea = [X + 40, lerp(Y + 47, Y + 32, sip * 0.6)]; arm2(K, N, [X + 31, Y + 46], [X + 41, Y + 57], [tea[0] - 1, tea[1] + 6]); teaC(K, tea[0] - 2, tea[1], "#7FD8AE"); K.rbox(tea[0] - 5, tea[1] + 2, 7, 6, tint(N, 8, 10)); for (let i = 0; i < 2; i++) { const p = (t * 0.6 + i / 2) % 1; if (p < 0.8) R(Math.round(tea[0] - 3 + i * 3 + Math.sin(p * 6)), Math.round(tea[1] - 8 - p * 8), 1, 2, "#C3CCDA"); }
        /* the agent that holds the band */
        const beanB = () => { ell(K, 19, F + 2, 20, 2, "#D3BF98"); lump(K, [[19, 131, 18, 8], [15, 124, 13, 8]], "#CDB8FF"); ell(K, 14, 119, 7, 2, "#E9E0FF"); R(6, 133, 25, 1, "#B69CFF"); };
        beanB(); const s = 1;
        if (t < RO) { const a = -0.44 * pull - 0.03, nk = [27 + slip * 0.6 + tr, 119 + tr * 0.3]; const fx = nk[0] - Math.sin(a) * 20; ell(K, fx + 1, F + 1, 11, 1, "#D3BF98"); bodyR(K, nk, a, s, SK); const h1 = PP ? [PP[0] - 8, PP[1] - 3] : [38, 96], h2 = PP ? [PP[0] - 7, PP[1] + 5] : [40, 103], sh = [nk[0] - 5, nk[1] + 5], sh2 = [nk[0] + 8, nk[1] + 6];
          headR(K, nk, a, s, SK, { d: t > SF && t < SF + 1 ? 2 : 1, strain: rel ? 0 : 1, happy: 0, oh: rel ? 1 : 0 }); limR(K, sh2, [nk[0] + 14, nk[1] - 4], h2, s, SK); limR(K, sh, [nk[0] + 3, nk[1] - 3], h1, s, SK);
          if (t > SF && t < SF + 1.2) for (let i = 0; i < 2; i++) { const p = ((t - SF) * 1.6 + i / 2) % 1; puff(K, fx - 9 - p * 8, F - 2 - p * 4, 2 + p * 2); }
          if (t > PL && !rel) [[-9, 5]].forEach(([a1, b1], i) => { const p = (t * 1.3 + i / 2) % 1; if (p < 0.6) { const x = nk[0] - 12 + a1, y = nk[1] - 24 + b1 - p * 4; ell(K, Math.round(x + 4), Math.round(y), 2, 3, OUTL); ell(K, Math.round(x + 4), Math.round(y), 1, 2, "#BFE3FA"); } }); }
        else if (t < RO1) { const u = run1(t, RO, RO1), a = -Math.PI * 2 * io(u), c = [lerp(30, 21, u), lerp(120, 113, u) - Math.sin(u * Math.PI) * 10]; spinB(K, Math.round(c[0]), Math.round(c[1]), a, (Q) => botS(Q, Math.round(c[0]), Math.round(c[1]) + 20, s, SK, { oh: 1, wide: 1, aL: [c[0] - 16, c[1] - 6], aR: [c[0] + 16, c[1] - 6] })); }
        else { const bo = Math.round(Math.max(0, 1 - (t - RO1) * 2) * Math.sin(t * 20) * 2), f = 131 + bo, th = mov(t, TH, TH + 0.4), h = [lerp(36, 40, th), lerp(121, 97, th)]; botS(K, 21, f, s, SK, { sit: 1, happy: t > TH - 0.2 ? 1 : 0, d: 1, aL: [7, f - 8] }); armB(K, 21, f, s, 1, [38, f - 12], h, SK); if (th > 0.7) { const x = Math.round(h[0]), y = Math.round(h[1]); rbox(x - 2, y - 11, 5, 8, SK.l); rbox(x - 4, y - 5, 10, 9, SK.l); R(x - 1, y - 6, 3, 3, SK.l); [-2, 1].forEach((q) => R(x + 1, y + q, 4, 1, "#6FA3DC")); } }
        /* the parcel in its pouch, the near band, the card */
        if (PP) { parcel(K, PP[0], PP[1]); band(FL, [PP[0] + 2, PP[1] + 1]); rbox(PP[0] - 10, PP[1] - 5, 7, 12, "#8F72E8"); R(PP[0] - 8, PP[1] - 3, 1, 8, "#CDB8FF"); limb1(K, [PP[0] - 9, PP[1] - 3]); limb1(K, [PP[0] - 8, PP[1] + 5]); } else { band(FL, [bandE[0] - 1, bandE[1] + 1]); rbox(bandE[0] - 4, bandE[1] - 3, 8, 8, "#8F72E8"); }
        const lh = [X - 2, Y + 58]; let hl = lh, el = [X - 1, Y + 52];
        if (t > IN && t < BA1 + 0.3) { const r = mov(t, IN, CD) * (1 - mov(t, BA1, BA1 + 0.3)), c = [lerp(PP[0] + 8, 73, hold), lerp(104, 88, hold)], fl = run1(t, TU, TU + 0.5), w = Math.max(2, Math.round(lerp(5, 12, hold) * Math.abs(Math.cos(fl * Math.PI)))), hh = Math.round(lerp(4, 8, hold)); if (hold > 0) hl = [c[0] + lerp(w - 1, 1 - w, hold), c[1] + hh - 2]; else hl = [lerp(lh[0], c[0] + 4, r), lerp(lh[1], c[1] + 2, r)]; if (t > BA1) hl = [lerp(lh[0], c[0] + 4, r), lerp(lh[1], c[1] + 2, r)]; el = [X - 2, Y + 58]; seg1(K, [PP[0] + 8, PP[1] + 2], [c[0] - w, c[1] - 6], OUTL, 1); const back = fl > 0.5; rbox(Math.round(c[0]) - w, Math.round(c[1]) - hh, w * 2 + 1, hh * 2 + 1, back ? "#EFE9FF" : "#FFFFFF"); if (w > 6 && hold > 0.8) for (let i = 0; i < (back ? 2 : 3); i++) waves(K, c[0] - w + 3, c[1] - 5 + i * 4, (i === (back ? 1 : 2) ? w : w * 2 - 5), "#8E9BB3"); }
        else if (PP) { const c = [PP[0] + 8, 108]; seg1(K, [PP[0] + 6, PP[1] + 7], [c[0], c[1] - 3], OUTL, 1); rbox(c[0] - 5, c[1] - 3, 11, 9, "#FFFFFF"); waves(K, c[0] - 3, c[1], 7, "#8E9BB3"); }
        /* the big round button */
        rbox(BT[0] - 5, BT[1] + 3, 11, F - BT[1] - 3, "#FFFFFF"); rbox(BT[0] - 9, F - 3, 19, 5, "#DCE4F2"); { const d = Math.round(press * 3); ell(K, BT[0], BT[1] + 3, 16, 5, OUTL); ell(K, BT[0], BT[1] + 3, 15, 4, "#DCE4F2"); ell(K, BT[0], BT[1] - 2 + d, 13, 5, OUTL); ell(K, BT[0], BT[1] - 2 + d, 12, 4, "#5FC296"); ell(K, BT[0], BT[1] - 4 + d, 13, 5, OUTL); ell(K, BT[0], BT[1] - 4 + d, 12, 4, press > 0.5 || t > PR ? "#A6ECC9" : "#7FD8AE"); R(BT[0] - 7, BT[1] - 7 + d, 8, 1, "#DDF7EA"); }
        if (po > 0) { hl = [lerp(lh[0], BT[0] - 3, po), lerp(lh[1], BT[1] - 14 + press * 7, po)]; el = [X - 2, Y + 60]; }
        arm2(K, N, [X + 5, Y + 46], el, hl);
        /* the parcel on its way */
        if (rel && !land) { const u = run1(t, GO, LD), p = FP(u); for (let i = 1; i < 6; i++) { const q = u - i * 0.035; if (q > 0) puff(K, ...FP(q), 3.4 - i * 0.5); } parcel(K, p[0], p[1], u * Math.PI * 2); }
      }, (g) => { const Q = (s, f = "#FFFFFF") => mpl(g, s, { size: 18, fill: f }).g, a = Q("hand off"), b = Q("Waiting for your approval"), c = Q("Approve"); return (t) => { popQ(a, t, L1, 38, 80, GO); popQ(b, t, L2, 76, 27, PR + 0.3); popQ(c, t, L3, 78, 127); }; });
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
