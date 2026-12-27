/* Bright coded scenes for "What is Copilot Cowork?". Vanilla JS, no library.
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

  /* agents are small robots, people are cast figures */
  const FR = "jim", LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F5E4" }, SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2); };
  const kind = (K, n, x, y) => ({ dwight: [7, 11], kevin: [6, 11], ryan: [6, 11] }[n] || []).forEach((c) => K.P(x + c, y + 13, tint(n, 9, 14)));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10)); };
  const laugh = (K, n, x, y) => { const s = tint(n, 8, 10), m = tint(n, 8, 14); [5, 10].forEach((c) => { K.R(x + c * 2 - 1, y + 16, 6, 4, s); K.R(x + c * 2, y + 18, 1, 1, OUTL); K.R(x + c * 2 + 1, y + 17, 2, 1, OUTL); K.R(x + c * 2 + 3, y + 18, 1, 1, OUTL); }); K.R(x + 12, y + 26, 12, 1, m); K.R(x + 12, y + 27, 12, 2, "#FFFFFF"); K.R(x + 13, y + 29, 10, 2, m); K.R(x + 15, y + 31, 6, 1, m); };
  /* a small robot: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold */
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
  /* a cast member at three times the size, corners smoothed; rows 0 to n */
  const huge = (K, n, x, y, rowsN = 32) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < rowsN; j++) for (let i = 0; i < 18; i++) {
      const A = C(i - 1, j - 1), B = C(i, j - 1), Q = C(i + 1, j - 1), D = C(i - 1, j), E = C(i, j), F = C(i + 1, j), G = C(i - 1, j + 1), H = C(i, j + 1), I = C(i + 1, j + 1);
      const a = D === B && D !== H && B !== F, b = B === F && B !== D && F !== H, c = H === D && H !== F && D !== B, d = F === H && F !== B && H !== D;
      [a ? D : E, (a && E !== Q) || (b && E !== A) ? B : E, b ? F : E, (c && E !== A) || (a && E !== G) ? D : E, E, (b && E !== I) || (d && E !== Q) ? F : E, c ? D : E, (d && E !== G) || (c && E !== I) ? H : E, d ? F : E].forEach((v, k) => { if (v) K.P(x + i * 3 + (k % 3), y + j * 3 + Math.floor(k / 3), v); });
    }
  };
  const harm = (K, n, a, b) => { seg1(K, a, b, OUTL, 13); seg1(K, a, b, tint(n, 6, 21), 11); K.rbox(Math.round(b[0]) - 7, Math.round(b[1]) - 6, 14, 12, tint(n, 8, 10)); };
  /* a soft patch of light */
  const beam = (K, pts, c = "rgba(255,226,120,0.38)") => poly(K, pts, c, null);
  /* a value that follows a list of [time, value] stops */
  const track = (t, L) => { for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const [a, b] = [L[i - 1], L[i]]; return lerp(a[1], b[1], io(cl((t - a[0]) / (b[0] - a[0])))); } return L[L.length - 1][1]; };
  /* a cone of soft light from a point to a round patch, one even tone */
  const cone = (K, a, b, rx, ry, c) => { const M = new Map(); for (let i = 0; i <= 40; i++) { const s = i / 40, x = lerp(a[0], b[0], s), y = lerp(a[1], b[1], s), q = Math.max(1, ry * s), z = Math.max(1, rx * s); for (let d = -Math.round(q); d <= q; d++) { const w = z * Math.sqrt(Math.max(0, 1 - (d * d) / ((q + 0.4) * (q + 0.4)))), Y = Math.round(y + d), m = M.get(Y) || [999, -999]; M.set(Y, [Math.min(m[0], x - w), Math.max(m[1], x + w)]); } } M.forEach(([l, r], y) => K.R(Math.round(l), y, Math.round(r) - Math.round(l) + 1, 1, c)); };
  /* a small smile over the big face */
  const laughS = (K, n, x, y) => { const m = tint(n, 8, 14); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* the big robot  */
  const bigB = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0 } = o; const limb = (k, to) => { const a = [cx + k * 15, foot - 29], b = to || [cx + k * 21, foot - 15]; seg1(K, a, b, OUTL, 8); seg1(K, a, b, C.c, 6); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 5, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 4, C.l); };
    R(cx - 20, foot - 1, 41, 2, "rgba(38,34,46,0.2)"); [cx - 14, cx + 4].forEach((x) => rbox(x, foot - 11, 11, 11, C.c)); if (!aL) limb(-1); if (!aR) limb(1); rbox(cx - 17, foot - 37, 35, 29, C.c); R(cx - 16, foot - 36, 33, 1, C.l); rbox(cx - 7, foot - 28, 15, 10, C.l, "#8C70E0");
    R(cx, foot - 79, 1, 7, OUTL); pxDisc(K, cx, foot - 80, 3, OUTL); pxDisc(K, cx, foot - 80, 2, "#FFCA54"); [cx - 25, cx + 22].forEach((x) => rbox(x, foot - 61, 4, 13, "#FFCA54")); rbox(cx - 22, foot - 73, 45, 37, C.c); R(cx - 21, foot - 72, 43, 2, C.l); rbox(cx - 18, foot - 68, 37, 27, "#FFFFFF", "#FFFFFF");
    [cx - 10 + d, cx + 6 + d].forEach((x) => { if (happy) { [[0, 2], [1, 1], [2, 0], [3, 1], [4, 2]].forEach(([a, b]) => R(x + a, foot - 60 + b, 1, 2, OUTL)); } else { R(x, foot - 62, 5, 7, OUTL); R(x, foot - 62, 2, 2, "#FFFFFF"); } });
    R(cx - 4 + d, foot - 48, 9, 1, OUTL); [cx - 5 + d, cx + 5 + d].forEach((x) => P(x, foot - 49, OUTL)); [cx - 16, cx + 13].forEach((x) => R(x, foot - 52, 4, 2, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  const CP = { c: "#8FC3F7", l: "#DCEEFF" };
  /* a sheet with lines, upright */
  const page = (K, cx, cy, w, h, n = 3, c = "#FFFFFF") => { const x = Math.round(cx - w / 2), y = Math.round(cy - h / 2); K.box(x, y, w, h, c); for (let i = 0; i < n; i++) K.R(x + 3, y + 4 + i * 4, w - 6 - (i % 2 ? 3 : 0), 2, i ? "#B8BEC6" : "#6C8EF5"); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What is Copilot Cowork?", (K, t) => {
        const { R, P, box, rbox } = K, V = "phyllis"; K.vgrad(0, 0, AW, 112, "#FFF6DC", "#FFFDF4", 8); for (let x = 9; x < AW; x += 16) R(x, 0, 1, 108, "#FBEBC0"); R(0, 108, AW, 5, "#FFFFFF"); R(0, 113, AW, 1, "#D8C7A4"); R(0, 114, AW, AH - 114, "#EBD9BC"); for (let y = 123; y < AH; y += 9) { R(0, y, AW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < AW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        /* the door the visitor came through, bright */
        box(122, 8, 76, 105, "#C29468"); K.vgrad(126, 12, 68, 101, "#BFE0F7", "#FFF9E2", 8); R(159, 12, 2, 101, "#C29468"); R(126, 62, 68, 2, "#C29468");
        /* left: a tidy company desk */
        box(4, 60, 26, 54, "#C9CFD6"); [63, 80, 97].forEach((y) => { box(7, y, 20, 14, "#E6EAF0", "#8E949E"); R(14, y + 5, 6, 2, "#5F6570"); });
        box(4, 14, 34, 34, "#FFFFFF"); R(5, 15, 32, 7, "#6C8EF5"); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) R(8 + i * 7, 25 + j * 7, 5, 5, i === 2 && j === 1 ? "#7FD8AE" : "#E4E8EF");
        /* right: a desk on its own small rug */
        ell(K, 256, 141, 63, 9, "#8C70E0"); ell(K, 256, 141, 60, 8, "#D6C8FF"); pxPlant(K, 309, 113); box(284, 16, 30, 24, "#A37853"); R(286, 18, 26, 20, "#D3F5E4"); pxDisc(K, 306, 24, 3, "#FFCA54"); for (let i = 0; i < 6; i++) R(296 - i, 32 + i, 2 + i * 2, 1, "#7FD8AE");
        const w = Math.floor(t * 4) % 2, side = Math.floor(t / 1) % 2 ? 1 : -1;
        bigB(K, 68, 111, CP, { d: 3, happy: 1, aR: [113, 42 - w * 3] }); bigB(K, 252, 111, LI, { d: -3, happy: 1, aL: [207, 42 - (1 - w) * 3] });
        /* lanyards for the badges */
        [[68, "#6C8EF5"], [252, "#8C70E0"]].forEach(([x, c]) => { seg1(K, [x - 11, 75], [x - 5, 81], c, 2); seg1(K, [x + 11, 75], [x + 5, 81], c, 2); });
        const desk = (x, wd, c, l) => { box(x, 100, wd, 6, "#DDB98D"); R(x + 1, 101, wd - 2, 1, "#EED3AC"); box(x + 3, 105, wd - 6, 36, c); R(x + 4, 106, wd - 8, 1, l); box(x + 9, 112, wd - 18, 22, l, c); };
        R(16, 141, 106, 2, "rgba(38,34,46,0.18)"); desk(14, 104, "#8FA9F8", "#C9D7FF"); desk(206, 98, "#B69CFF", "#E6DEFF");
        box(20, 93, 30, 4, "#8E949E"); box(20, 88, 30, 4, "#8E949E"); R(23, 86, 24, 2, "#FFFFFF"); R(23, 91, 22, 2, "#FFFFFF"); R(20, 97, 30, 3, "#6E7480"); rbox(96, 91, 10, 9, "#FFFFFF"); seg1(K, [99, 90], [97, 83], "#6C8EF5", 2); seg1(K, [102, 90], [104, 84], "#FFCA54", 2);
        poly(K, [[208, 82], [212, 79], [232, 79], [232, 99], [208, 99]], "#DDB98D"); page(K, 221, 81, 14, 16, 3); poly(K, [[206, 86], [229, 86], [232, 99], [208, 99]], "#EED3AC"); rbox(275, 81, 24, 17, "#4B4F5E"); R(277, 83, 20, 13, "#DCEEFF"); [0, 1, 2].forEach((i) => R(279, 85 + i * 3, 6 + ((Math.floor(t * 4) + i * 4) % 10), 1, "#6C8EF5")); box(272, 97, 30, 3, "#C9CFD6");
        /* the visitor with the parcel in the air */
        const VX = 133, VY = 48, b = Math.floor(t * 2) % 2; R(VX + 4, 143, 46, 3, "rgba(38,34,46,0.2)"); huge(K, V, VX, VY); [5, 10].forEach((c) => { R(VX + c * 3, VY + 27, 3, 3, side > 0 ? "#FAF8F4" : OUTL); R(VX + c * 3 + 3, VY + 27, 3, 3, side > 0 ? OUTL : "#FAF8F4"); });
        box(VX + 5, VY + 58 - b, 44, 32, "#DDB98D"); R(VX + 6, VY + 59 - b, 42, 1, "#EED3AC"); R(VX + 24, VY + 59 - b, 6, 30, "#7FD8AE"); R(VX + 6, VY + 71 - b, 42, 5, "#7FD8AE"); R(VX + 24, VY + 71 - b, 6, 5, "#BFF0D8"); harm(K, V, [VX + 2, VY + 63], [VX + 3, VY + 80 - b]); harm(K, V, [VX + 52, VY + 63], [VX + 51, VY + 80 - b]);
      }, (g) => { [[68, "#DCEEFF"], [252, "#E6DEFF"]].forEach(([x]) => pl(g, x * 3 + 1, 267, "Cowork", { size: 25, fill: "#FFFFFF" })); });
    },
  };

  SC.relay = {
    dur: 13.4, still: 12.9,
    build(svg, api) {
      const A = "jim", B = "pam", H0 = 0.4, H1 = 1.2, C0 = 1.7, C1 = 2.3, LV = 50, FT = 147, S = [64, 101, 135, 174], AR = [3.2, 4.9, 6.4, 8.8], GO = [2.7, 4.4, 5.9, 8.3], DO = [3.7, 5.4, 8, 9.3], TH = 7, BK = 9.8, BK2 = 11, DN = 11.4;
      const Q = [64, 91, 126, 165], rx = (t) => track(t, [[0, 64], [GO[0], 64], [AR[0], Q[0]], [GO[1], Q[0]], [AR[1], Q[1]], [GO[2], Q[1]], [AR[2], Q[2]], [GO[3], Q[2]], [AR[3], Q[3]], [BK, Q[3]], [BK2, 64], [20, 64]]);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K;
        /* top lane: chat */
        R(0, 0, SW, LV, "#EFFAF4"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, LV, "#DDF1E6"); const h = io(cl((t - H0) / (H1 - H0))), sx = lerp(88, 103, h), sy = 30; museB(K, 66, 52, MI, { d: 1, happy: h >= 1 ? 1 : 0, aR: [h < 1 ? sx - 9 : lerp(94, 84, io(cl((t - H1) / 0.3))), 33] });
        fig(K, A, 112, 1, h >= 1 ? 0 : -1); if (h >= 1) laughS(K, A, 112, 1); page(K, sx, sy, 17, 21, 4); if (h < 1) { pxDisc(K, Math.round(sx - 9), 33, 3, OUTL); pxDisc(K, Math.round(sx - 9), 33, 2, MI.l); } const g1 = io(cl((t - H0) / 0.4)); armW(K, A, [117, 43], h >= 1 || g1 > 0.9 ? [sx + 8, 36] : [lerp(116, sx + 8, g1), lerp(43, 36, g1)]);
        box(0, 41, SW, 10, "#DDB98D"); R(0, 42, SW, 1, "#EED3AC");
        /* the line between the lanes, then the corridor */
        R(0, 50, SW, 3, OUTL); K.vgrad(0, 53, SW, 79, "#EAF3FF", "#F8FBFF", 6); for (let x = 8; x < SW; x += 14) R(x, 53, 1, 74, "#D8E6FA"); R(0, 127, SW, 5, "#FFFFFF"); R(0, 132, SW, 1, "#B9976F"); R(0, 133, SW, 17, "#D9B486"); R(0, 140, SW, 1, "#C9A57A");
        /* station 1: a folder on a shelf */
        const d = DO.map((a) => t > a); box(S[0] - 14, 96, 30, 4, "#C29468"); poly(K, [[S[0] - 11, 78], [S[0] - 3, 78], [S[0] - 1, 81], [S[0] + 12, 81], [S[0] + 12, 95], [S[0] - 11, 95]], "#FFCA54"); if (d[0]) page(K, S[0] + 1, 83, 17, 14, 2); poly(K, [[S[0] - 13, 86], [S[0] + 10, 86], [S[0] + 12, 95], [S[0] - 11, 95]], "#FFE08C");
        /* station 2: a wall calendar */
        box(S[1] - 13, 74, 27, 26, "#FFFFFF"); R(S[1] - 12, 75, 25, 5, "#6C8EF5"); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) R(S[1] - 10 + i * 6, 82 + j * 6, 4, 4, "#E4E8EF"); if (d[1]) { box(S[1] + 1, 86, 7, 7, MNT); }
        /* station 3: a letter box on the wall */
        rbox(S[2] - 11, 76, 23, 25, "#6C8EF5"); R(S[2] - 10, 77, 21, 2, "#A9BEFF"); R(S[2] - 8, 83, 17, 3, OUTL); if (d[2]) okS(K, S[2], 93, pop(t, DO[2]));
        /* station 4: a notice board */
        box(S[3] - 18, 74, 37, 27, "#A37853"); R(S[3] - 16, 76, 33, 23, "#EED3AC"); [[-13, 79, "#FFFFFF"], [5, 78, "#DCEEFF"]].forEach(([x, y, c]) => { box(S[3] + x, y, 10, 9, c); R(S[3] + x + 4, y - 1, 2, 2, "#6C8EF5"); }); if (d[3]) { box(S[3] - 6, 87, 13, 11, "#FFE08C"); R(S[3] - 3, 91, 7, 1, "#8E949E"); R(S[3] - 3, 94, 5, 1, "#8E949E"); R(S[3], 86, 2, 2, "#3F8F5E"); }
        /* the person at the desk */
        const th = t > TH && t < DO[2] + 0.2, u = io(cl((t - TH) / 0.3)) * (1 - io(cl((t - DO[2] - 0.1) / 0.3))), PX = 3, PY = 72, give = io(cl((t - C0) / 0.3)) * (1 - io(cl((t - C1) / 0.3))); fig(K, B, PX, PY, 1); if (th || t > DN) laughS(K, B, PX, PY);
        armW(K, B, [PX + 5, PY + 42], [PX + 8, 119]);
        /* the agent */
        const x = rx(t), walk = [[GO[0], AR[0]], [GO[1], AR[1]], [GO[2], AR[2]], [GO[3], AR[3]], [BK, BK2]].some(([a, b]) => t > a && t < b), F = FT - (walk ? Math.floor(t * 8) % 2 : 0), cx = Math.round(x), left = t > BK; R(cx - 12, FT, 25, 2, "rgba(38,34,46,0.2)");
        let aR = null, aL = null, held = null; const reach = (i, to) => { const k = io(cl((t - AR[i]) / (DO[i] - AR[i]))); return [lerp(cx + 14, to[0], k), lerp(F - 20, to[1], k)]; };
        [[S[0] + 22, 98], [S[1] + 15, 97], null, [S[3] + 14, 101]].forEach((to, i) => { if (to && t > AR[i] - 0.4 && t < DO[i]) { const q = t > AR[i] ? reach(i, to) : [cx + 14, F - 20]; aR = q; held = [i, q[0], q[1]]; } });
        const eu = io(cl((t - AR[2] + 0.1) / 0.4)); if (t > GO[2] + 0.1 && t < DO[2]) { const k = io(cl((t - TH - 0.55) / 0.35)); aR = [lerp(cx + 14, S[2] + lerp(15, 13, k), eu), lerp(F - 20, lerp(98, 92, k), eu)]; held = [2, aR[0], aR[1]]; }
        if (t < C1 + 0.1 && t > C0) aL = [lerp(cx - 13, cx - 17, io(cl((t - C0) / 0.4))), lerp(F - 8, 117, io(cl((t - C0) / 0.4)))]; const res = t > BK && t < DN; if (res) aL = [lerp(cx - 14, 45, io(cl((t - BK2) / 0.4))), lerp(F - 22, 117, io(cl((t - BK2) / 0.4)))];
        museB(K, cx, F, CP, { d: left ? -1 : t < GO[0] ? -1 : (t > AR[2] && t < TH + 0.5) ? -1 : 1, happy: t > DN || d[0] && t < GO[1] ? 1 : 0, aR, aL });
        if (t > C1 + 0.3 && t < BK) { box(cx - 6, F - 17, 13, 9, "#FFE08C"); R(cx - 3, F - 13, 7, 1, "#8E949E"); } if (held) { const [i, a, b] = held; if (i === 0) page(K, a - 2, b - 9, 15, 17, 3); if (i === 1) box(Math.round(a) - 3, Math.round(b) - 9, 7, 7, MNT); if (i === 2) env(K, a - 9, b - 15, 19, 12); if (i === 3) { box(Math.round(a) - 7, Math.round(b) - 13, 13, 11, "#FFE08C"); R(a - 4, b - 9, 7, 1, "#8E949E"); R(a - 4, b - 6, 5, 1, "#8E949E"); } pxDisc(K, Math.round(a), Math.round(b), 3, OUTL); pxDisc(K, Math.round(a), Math.round(b), 2, CP.l); }
        /* the card: over at the start, back with a tick at the end */
        const c0 = io(cl((t - C0) / (C1 - C0))); if (t < C1 + 0.35) { const k = t < C0 ? 0 : c0; box(Math.round(lerp(25, 36, k)), Math.round(lerp(106, 112, k)), 13, 10, "#FFE08C"); R(lerp(28, 39, k), lerp(110, 116, k), 7, 1, "#8E949E"); } armW(K, B, [PX + 31, PY + 42], u > 0 ? [lerp(PX + 28, PX + 42, u), lerp(119, 101, u)] : [lerp(PX + 28, PX + 34, Math.max(give, t < C0 ? 0.6 : 0)), 119]); if (u > 0.8) { rbox(PX + 38, 93, 5, 8, tint(B, 8, 10)); R(PX + 39, 97, 3, 5, tint(B, 8, 10)); }
        const card = (a, b) => { a = Math.round(a); b = Math.round(b); box(a, b, 19, 15, "#FFFFFF"); okS(K, a + 9, b + 7, 1); }; if (res) { card(aL[0] - 14, aL[1] - 13); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 3, OUTL); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 2, CP.l); }
        box(0, 121, 47, 5, "#DDB98D"); R(1, 122, 45, 1, "#EED3AC"); box(0, 125, 45, 24, "#A37853"); R(1, 126, 43, 1, "#C29468"); if (t >= DN) card(27, 107);
      }, (g) => {
        pl(g, 86, 146, "Copilot Chat", { size: 20 }); pl(g, 64, 242, "Cowork", { size: 22, fill: "#C9D7FF" }); const L = [["a draft for you", H1 + 0.1, 692, 92, "#FFE08C"], ["one request", C1, 90, 549, "#FFE08C"], ["document", DO[0], S[0] * 4 + 22, 264, "#BFF0D8"], ["meeting", DO[1], S[1] * 4 + 14, 264, "#BFF0D8"], ["email", DO[2], S[2] * 4 + 4, 264, "#BFF0D8"], ["Teams post", DO[3], S[3] * 4 + 4, 264, "#BFF0D8"]].map(([s, a, x, y, f]) => ({ g: mpl(g, s, { size: 20, fill: f }).g, a, x, y })); return (t) => L.forEach((l) => popPut(l.g, t, l.a, l.x, l.y));
      });
    },
  };

  SC.cab = {
    dur: 12.8, still: 12.3,
    build(svg, api) {
      const B = "kevin", IN = 1.1, UP = 1.4, NOD = 1.7, FLY = 2.3, FL2 = 2.9, WK = 2.4, SIT = 3.1, GO = 4, ST = 8.7, SLIP = 9, SL2 = 9.7, LB = 9.8, X1 = 92, SG = [82, 110, 137, 163], MX = 63, FT = 128, YR = 50;
      const xc = (t) => 2 + (X1 - 2) * (t < GO ? 0 : t < ST ? (() => { const u = (t - GO) / (ST - GO); return u < 0.1 ? u * u * 5.5 : u > 0.9 ? 1 - (1 - u) * (1 - u) * 5.5 : 0.055 + (u - 0.1) * (0.89 / 0.8); })() : 1);
      const pass = SG.map((s) => { for (let t = GO; t < ST + 1; t += 1 / 24) if (xc(t) + MX >= s - 9) return t; return ST; });
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, x = Math.round(xc(t)), mv = t > GO && t < ST, bob = mv && Math.floor(t * 7) % 2 ? 1 : 0, y = -bob;
        pxRoom(K, 117); R(0, 0, SW, 112, "#FFF8E6"); for (let a = 8; a < SW; a += 14) R(a, 0, 1, 112, "#F8EBC9"); R(0, 0, SW, 2, "#C9CFD6"); SG.forEach((s) => [-7, 7].forEach((d) => R(s + d, 2, 1, 3, "#8E949E"))); [[6, 50, 30, 36], [44, 50, 30, 36]].forEach(([a, b, w, h]) => { box(a, b, w, h, "#C29468"); K.vgrad(a + 2, b + 2, w - 4, h - 4, "#BFE0F7", "#FFF9E2", 5); R(a + w / 2 - 1, b + 2, 2, h - 4, "#C29468"); });
        /* the desk at the end, with a till */
        R(178, 137, 22, 2, "rgba(38,34,46,0.2)"); box(177, 100, 30, 6, "#DDB98D"); box(179, 105, 28, 33, "#A37853"); R(180, 106, 26, 1, "#C29468");
        /* the person with the pass */
        const px = t < IN ? lerp(206, 92, oc(cl(t / IN))) : 92, w1 = t < IN ? Math.floor(t * 8) % 2 : 0; if (t < WK) { R(px + 4, FT + 7, 30, 2, "rgba(38,34,46,0.2)"); fig(K, B, Math.round(px), FT - 56 - w1, -1); const u = io(cl((t - UP) / 0.3)), h = [Math.round(px) - 6, Math.round(px) + 42], hy = lerp(FT - 5, FT - 16, u); armW(K, B, [px + 5, FT - 15], [lerp(px + 6, h[0], u), hy]); armW(K, B, [px + 31, FT - 15], [lerp(px + 30, h[1], u), hy]); } else if (t < WK + 0.35) { fig(K, B, Math.round(lerp(92, 60, io(cl((t - WK) / 0.35)))), FT - 56, -1); }
        /* the cab: inside first */
        R(x - 2, FT + 7, 82, 3, "rgba(38,34,46,0.2)"); R(x + 3, YR + 5 + y, 71, 36, "#EAF6FF"); R(x + 3, YR + 34 + y, 71, 8, "#C9EFDD");
        { const F0 = YR + 53 + y, nod = t > NOD && t < NOD + 0.5 ? Math.round(Math.abs(Math.sin((t - NOD) * 12.5))) : 0; seg1(K, [x + 73, YR + 41 + y], [x + 68, YR + 25 + y], OUTL, 3); museB(K, x + 54, F0 + nod, CP, { d: t < WK ? 1 : mv ? 1 : t > ST ? 1 : 0, happy: t > SIT + 0.3 && t < GO ? 1 : 0, aR: [x + 69, YR + 32 + y] }); }
        const s = io(cl((t - SIT) / 0.4)); if (s > 0) { const hy = Math.round(lerp(YR + 40, YR + 7, s)) + y; for (let j = 0; j < 1; j++) fig(K, B, x + 2, hy, 1); if (t > SIT + 0.3) laughS(K, B, x + 2, hy); }
        /* body, roof, pillars */
        R(x, YR + 41 + y, 78, 30, OUTL); R(x + 1, YR + 42 + y, 76, 28, "#7FD8AE"); R(x + 1, YR + 42 + y, 76, 2, "#D3F5E4"); R(x + 1, YR + 65 + y, 76, 5, "#5FBF93"); [[x, 3], [x + 38, 3], [x + 74, 3]].forEach(([a, w]) => { R(a - (a === x ? 0 : 1), YR + 4 + y, w + 2, 38, OUTL); R(a + (a === x ? 1 : 0), YR + 4 + y, w, 38, "#7FD8AE"); }); rbox(x - 3, YR - 1 + y, 84, 7, "#7FD8AE"); R(x - 1, YR + y, 80, 1, "#D3F5E4"); rbox(x + 75, YR + 48 + y, 5, 7, "#FFE08C"); rbox(x - 3, YR + 62 + y, 5, 6, "#C9CFD6"); rbox(x + 76, YR + 62 + y, 5, 6, "#C9CFD6");
        [x + 14, x + 63].forEach((a) => { pxDisc(K, a, FT, 9, OUTL); pxDisc(K, a, FT, 7, "#4B4F5E"); pxDisc(K, a, FT, 4, "#C9CFD6"); const r = xc(t) / 8; P(Math.round(a + Math.cos(r) * 3), Math.round(FT + Math.sin(r) * 3), OUTL); P(Math.round(a - Math.cos(r) * 3), Math.round(FT - Math.sin(r) * 3), OUTL); });
        /* the meter: a dial with four fields */
        const n = pass.filter((a) => t >= a).length, last = n ? pass[n - 1] : -9, k = t - last < 0.35 ? 1 : 0, cx = x + MX, cy = YR - 14 + y - k; rbox(cx - 5, YR - 4 + y, 11, 4, "#8E949E"); pxDisc(K, cx, cy, 13, OUTL); pxDisc(K, cx, cy, 12, k ? "#FFE08C" : "#FFCA54"); pxDisc(K, cx, cy, 10, OUTL); pxDisc(K, cx, cy, 9, "#FFFFFF");
        for (let i = 0; i < 4; i++) { const on = i < n; for (let a = i * 45 + 3; a < (i + 1) * 45 - 3; a += 2) { const q = Math.PI + (a * Math.PI) / 180; [6, 7, 8].forEach((r) => P(Math.round(cx + Math.cos(q) * r), Math.round(cy + 2 + Math.sin(q) * r), on ? "#3FAF82" : "#DDE2E8")); } } const nd = io(cl((t - last) / 0.25)), an = Math.PI + ((Math.max(0, n - 1 + nd) * 45) * Math.PI) / 180; seg1(K, [cx, cy + 3], [cx + Math.cos(an) * 6, cy + 3 + Math.sin(an) * 6], OUTL, 2); pxDisc(K, cx, cy + 3, 1, OUTL);
        if (k) [[-17, -6], [17, -6], [-16, 6], [16, 6]].forEach(([a, b]) => R(cx + a, cy + b, 2, 2, "#C99A2E"));
        /* the slip */
        const q = io(cl((t - SLIP) / (SL2 - SLIP))); if (q > 0) { const h = Math.round(30 * q), sx = 181, sy = 89 - h; box(sx, sy, 16, h + 2, "#FFFFFF"); if (h > 20) okS(K, sx + 8, sy + 10, pop(t, SL2 - 0.15)); } rbox(178, 88, 22, 13, "#8E949E"); R(179, 89, 20, 1, "#C9CFD6"); R(180, 90, 18, 2, OUTL);
      }, (g) => {
        const S = [["model", "use"], ["context", "retrieval"], ["tool", "calls"], ["runtime"]].map((L, i) => { const w = [84, 116, 76, 104][i], a = cardN(g, L, 19, w, 58), b = cardN(g, L, 19, w, 58, "#FFE08C"); [a, b].forEach((e) => put(e, SG[i] * 4 + 2, 47)); return b; });
        const C = mpl(g, "Copilot Credits", { size: 20, fill: "#FFFFFF" }).g, L = mpl(g, "Copilot licence", { size: 20, fill: "#BFF0D8" }).g, W = mpl(g, "pay for what it used", { size: 20, fill: "#BFF0D8" }).g;
        return (t) => {
          S.forEach((e, i) => see(e, t >= pass[i] ? 1 : 0)); const mv = t > GO && t < ST, bob = mv && Math.floor(t * 7) % 2 ? 4 : 0, x = Math.round(xc(t)) * 4; const c = pop(t, SIT + 0.45); see(C, c > 0 ? 1 : 0); put(C, x + 92, 177 - bob, c || 0.01, c || 0.01);
          const px = t < IN ? lerp(206, 92, oc(cl(t / IN))) : 92, u = io(cl((t - UP) / 0.3)), f = io(cl((t - FLY) / (FL2 - FLY))), a = [(px + 18) * 4, lerp(FT * 4 - 24, FT * 4 - 40, u)], b = [x + 156, (YR + 55) * 4 - bob]; see(L, t > UP - 0.05 ? 1 : 0); const s = t < FLY ? Math.max(0.2, u) : 1, p = f > 0 ? qb(a, [300, 470], b, f) : a; put(L, p[0], p[1], s, s); popPut(W, t, LB, 660, 577);
        };
      });
    },
  };

  SC.keys = {
    dur: 13.2, still: 12.7,
    build(svg, api) {
      const B = "pam", K0 = 0.4, K1 = 0.9, K2 = 1.5, CX = [82, 126, 172], ST = [64, 107, 153], AR = [2.6, 4.7, 6.6], GO = [1.8, 4, 5.9], OP = [3, 5.1], TR = 6.9, SH = 7.5, BK = 8.3, BK2 = 9.5, BL = 9.7, ASK = 9.9, PR = 10.7, DR = 10.95, DR2 = 11.4, FT = 144, PX = 4, PY = 66, DT = 113, HX = 70;
      const rx = (t) => track(t, [[0, HX], [GO[0], HX], [AR[0], ST[0]], [GO[1], ST[0]], [AR[1], ST[1]], [GO[2], ST[1]], [AR[2], ST[2]], [BK, ST[2]], [BK2, HX], [20, HX]]);
      /* a ring with three keys */
      const ring = (K, x, y, c, sw = 0) => { x = Math.round(x); y = Math.round(y); [[-4, 0], [0, 2], [4, 0]].forEach(([d, e], i) => { const X = x + d + sw, Y = y + 3 + e; K.R(X - 1, Y, 3, 9, OUTL); K.R(X, Y, 1, 8, c[i]); K.R(X + 1, Y + 5, 2, 1, OUTL); K.R(X + 1, Y + 7, 2, 1, OUTL); }); band(K, x, y, 5, 1, OUTL); band(K, x, y, 4, 2, "#FFCA54"); };
      const KC = ["#8FC3F7", "#B69CFF", "#FFCA54"];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 118); R(0, 0, SW, 113, "#EFFAF4"); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 113, "#DDF1E6"); box(8, 8, 32, 32, "#C29468"); K.vgrad(10, 10, 28, 28, "#BFE0F7", "#FFF9E2", 5); R(23, 10, 2, 28, "#C29468");
        /* three cabinets */
        const C = [["#8FC3F7", "#DCEEFF", "#6FA6DB"], ["#B69CFF", "#E6DEFF", "#8C70E0"], ["#C9CFD6", "#EEF0F4", "#8E949E"]]; R(62, 121, 136, 3, "rgba(38,34,46,0.2)");
        CX.forEach((c, i) => {
          const x = c - 19, w = 38, y = 33, h = 86, o = i < 2 ? io(cl((t - OP[i]) / 0.5)) : 0, [a, l, dk] = C[i], jig = i === 2 && t > TR && t < SH && Math.floor(t * 12) % 3 === 0 ? 1 : 0; [x + 3, x + w - 8].forEach((q) => box(q, y + h - 1, 5, 5, dk)); box(x - 1, y - 3, w + 2, 5, a); box(x, y, w, h, a); R(x + 1, y + 1, w - 2, 2, l);
          if (o > 0) { K.vgrad(x + 3, y + 5, w - 6, h - 9, "#FFFDF2", "#FFEDB0", 5); [y + 34, y + 62].forEach((q) => { R(x + 3, q, w - 6, 2, dk); }); [[5, 48, 6, 14], [12, 52, 7, 10], [20, 47, 6, 15], [6, 78, 9, 7], [18, 76, 10, 9]].forEach(([p, q, r, s], j) => box(x + p, y + q, r, s, ["#FFFFFF", l, "#FFCA54", MNT, "#FFFFFF"][j])); }
          const dw = Math.round((w - 6) * (1 - o * 0.82)); if (o < 1 || dw > 4) { if (o > 0) { const e = Math.round(o * 5); poly(K, [[x + 3, y + 5], [x + 3 + dw, y + 5 + e], [x + 3 + dw, y + h - 5 + e], [x + 3, y + h - 5]], l); } else { box(x + 3 + jig, y + 5, w - 6, h - 9, l, dk); [11, 16, 21, 66, 71, 76].forEach((q) => { R(x + 10 + jig, y + q, w - 20, 2, dk); R(x + 10 + jig, y + q + 2, w - 20, 1, "#FFFFFF"); }); pxDisc(K, x + w - 9 + jig, y + 38, 4, OUTL); pxDisc(K, x + w - 9 + jig, y + 38, 3, "#FFCA54"); R(x + w - 9 + jig, y + 37, 1, 3, OUTL); } }
          if (i < 2) { const p = io(cl((t - OP[i] - 0.4) / 0.6)); if (p > 0) { const fl = p >= 1 ? Math.round(Math.sin(t * 2.4 + i * 2) * 1.4) : 0; page(K, c + 4, lerp(86, 55, p) + fl, lerp(10, 21, p), lerp(12, 25, p), Math.round(lerp(2, 5, p))); } }
          if (i === 2) { R(x + 9, y + 78, 0, 0, a); }
        });
        /* the person */
        const ask = t > ASK - 0.2 && t < DR2, press = io(cl((t - PR + 0.35) / 0.3)) * (1 - io(cl((t - PR - 0.25) / 0.3))); fig(K, B, PX, PY, t > BK2 - 0.2 || t < 2.2 || t > 4 ? 1 : 1); if (t > DR2 || t < K1) laughS(K, B, PX, PY);
        /* the agent */
        const x = rx(t), walk = [[GO[0], AR[0]], [GO[1], AR[1]], [GO[2], AR[2]], [BK, BK2]].some(([a, b]) => t > a && t < b), F = FT - (walk ? Math.floor(t * 8) % 2 : 0), cx = Math.round(x), back = t > BK, shr = io(cl((t - SH) / 0.25)) * (1 - io(cl((t - BK + 0.2) / 0.2))); R(cx - 12, FT, 25, 2, "rgba(38,34,46,0.2)");
        let aR = back ? [cx + 15, F - 19] : null, aL = null; const kx = [CX[0] + 10, CX[1] + 10, CX[2] + 10], T0 = [OP[0], OP[1], TR]; [0, 1, 2].forEach((i) => { const e = i < 2 ? OP[i] + 0.25 : SH; if (t > AR[i] - 0.2 && t < e) { const k = io(cl((t - AR[i] + 0.2) / 0.35)); aR = [lerp(cx + 14, kx[i] - 3, k), lerp(F - 12, 78, k)]; } });
        const got = t > K2; if (t < GO[0]) aL = [lerp(cx - 13, cx - 15, io(cl((t - K1) / 0.4))), lerp(F - 8, F - 34, io(cl((t - K1) / 0.4)))]; else if (!back && !aR) aR = [cx + 16, F - 22]; if (shr > 0) { aL = [lerp(cx - 13, cx - 19, shr), lerp(F - 8, F - 24, shr)]; aR = [lerp(cx + 13, cx + 19, shr), lerp(F - 8, F - 24, shr)]; }
        const bell = t > BL && t < BL + 0.5, env1 = t > BK && t < DR2; if (back && t < DR2) { aL = bell ? [48, 102 - (Math.floor(t * 8) % 2) * 3] : [cx - 15, F - 13]; }
        if (t > BK2 - 0.3 && !bell && t < DR2) { const k = io(cl((t - ASK) / 0.3)), d = io(cl((t - DR) / 0.35)); aL = [lerp(cx - 15, 46, d) , lerp(F - 13, 131, Math.max(k * 0.7, d))]; }
        const keyAt = (a, b) => { ring(K, a, b, KC, walk ? (Math.floor(t * 8) % 2 ? 1 : -1) : 0); };
        const lk = back ? -1 : t < GO[0] ? -1 : 1; if (got && back) { ring(K, cx + 16, F - 16, KC); }
        museB(K, cx, F, CP, { d: lk, happy: (t > OP[0] + 0.5 && t < GO[1]) || (t > OP[1] + 0.5 && t < GO[2]) || t > DR2 ? 1 : 0, aR, aL });
        /* the key ring in the hand: a copy leaves the first one */
        const cp = io(cl((t - K1) / (K2 - K1))), own = [45, 82]; if (t < 2.1) { ring(K, own[0], own[1], KC); armW(K, B, [PX + 31, PY + 42], [own[0] - 5, own[1] + 2]); if (t > K0) { const a = t < K1 ? [own[0] + 2 * cl((t - K0) / 0.3), own[1] - 3 * cl((t - K0) / 0.3)] : qb([own[0] + 2, own[1] - 3], [60, 80], [cx - 16, F - 30], cp); if (t < GO[0]) { ring(K, a[0], a[1], KC); if (t < K1 + 0.3) [[-9, -4], [8, -6], [9, 5]].forEach(([p, q], i) => { if ((Math.floor(t * 8) + i) % 2) R(a[0] + p, a[1] + q, 2, 2, "#3F8F5E"); }); } } }
        if (t >= GO[0] && !back) { const h = shr > 0 ? aR : aR; if (t > AR[0] - 0.2 && aR && (t < OP[0] + 0.25 || (t > AR[1] - 0.2 && t < OP[1] + 0.25) || (t > AR[2] - 0.2 && t < SH))) { const i = t < GO[1] ? 0 : t < GO[2] ? 1 : 2, tw = i === 2 && t > TR ? (Math.floor(t * 12) % 2 ? 1 : 0) : 0; R(h[0] + 1, h[1] - 9 + tw, 5, 2, KC[i]); box(Math.round(h[0]) - 1, Math.round(h[1]) - 10 + tw, 4, 4, KC[i]); ring(K, h[0], h[1] + 4, KC); } else keyAt(h[0], h[1] + 5); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, CP.l); }
        /* the desk with a bell, a button and a letter slot */
        R(1, 147, 52, 2, "rgba(38,34,46,0.2)"); box(-1, DT, 52, 6, "#DDB98D"); R(0, DT + 1, 50, 1, "#EED3AC"); box(-1, DT + 5, 50, 30, "#A37853"); R(0, DT + 6, 48, 1, "#C29468"); if (t >= 2.1) { R(11, DT + 7, 3, 4, OUTL); ring(K, 12, DT + 13, KC); } box(26, DT + 14, 21, 7, "#C29468"); R(28, DT + 16, 17, 3, OUTL);
        const rg = bell ? (Math.floor(t * 12) % 2 ? 1 : 0) : 0; ell(K, 43, 111, 6, 0, OUTL); R(37, 111, 13, 2, OUTL); for (let i = 0; i < 5; i++) { const w = [2, 4, 5, 6, 6][i]; R(43 - w + rg, 106 + i, w * 2 + 1, 1, OUTL); if (i) R(43 - w + 1 + rg, 106 + i, w * 2 - 1, 1, "#FFCA54"); } R(42 + rg, 103, 3, 3, OUTL); if (bell) [[-10, -6], [9, -7], [0, -11]].forEach(([a, b]) => R(43 + a, 106 + b, 2, 2, "#C99A2E"));
        const pd = press > 0.85 ? 1 : 0; rbox(15, 109, 13, 5, "#5F6570"); rbox(17, 106 + pd, 9, 4, ask || t > PR ? MNT : "#BFF0D8"); if (ask && !pd && Math.floor(t * 4) % 2) { R(12, 105, 2, 2, "#3F8F5E"); R(29, 105, 2, 2, "#3F8F5E"); }
        if (t >= 2.1) armW(K, B, [PX + 31, PY + 42], press > 0 ? [lerp(PX + 29, 22, press), lerp(110, 104 + pd, press)] : [PX + 29, 110]); armW(K, B, [PX + 5, PY + 42], [PX + 3, 110]);
        /* the envelope */
        if (env1 && aL) { const d = io(cl((t - DR) / (DR2 - DR))), ex = bell || t < BL ? cx - 5 : aL[0] - 14, ey = bell || t < BL ? F - 19 : aL[1] - 8; if (bell || t < BL) { env(K, cx - 10, F - 18, 19, 12); } else { const sx = lerp(aL[0] - 3, 27, d), sy = lerp(aL[1] - 10, 126, d); if (d < 0.95) { env(K, lerp(ex + 8, 27, d), sy, 19, 12); if (d > 0.5) { R(26, DT + 19, 21, 12, "#A37853"); R(26, DT + 20, 21, 1, OUTL); } } } pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 3, OUTL); pxDisc(K, Math.round(aL[0]), Math.round(aL[1]), 2, CP.l); }
        if (t > DR2 - 0.1) okS(K, 37, DT + 26, pop(t, DR2 - 0.1));
      }, (g) => {
        pl(g, CX[0] * 4, 98, "OneDrive", { size: 20 }); pl(g, CX[1] * 4 - 2, 98, "SharePoint", { size: 20 }); const A = mpl(g, "your permissions", { size: 20, fill: "#FFE08C" }).g, D = cardN(g, ["closed to you,", "closed to Cowork"], 18, 184, 58, "#FFE08C"), E = mpl(g, "asks before it sends", { size: 20, fill: "#BFF0D8" }).g; return (t) => { popPut(A, t, K1, 112, 212); popPut(D, t, SH + 0.1, 702, 84); popPut(E, t, ASK, 510, 562); };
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
