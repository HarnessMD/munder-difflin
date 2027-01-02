/* Bright coded scenes for "Prompt chaining". Vanilla JS, no library.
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
  const YLW = "#FFDF45", YLD = "#D9B93A";
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, back puts both hands behind it, step lifts one foot, d turns the eyes */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, strain = 0, step = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28;
    if (o.back) [-1, 1].forEach((k) => [[OUTL, 5], [C.c, 3]].forEach(([c, w]) => { seg1(K, [cx + k * 9, foot - 16], [cx + k * 13, foot - 12], c, w); seg1(K, [cx + k * 13, foot - 12], [cx + k * 7, foot - 8], c, w); })); else { if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR); }
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (o.apr) { R(cx - 7, foot - 18, 15, 12, "#FFFFFF"); R(cx - 7, foot - 7, 15, 1, "#D9DCE4"); R(cx - 4, foot - 12, 9, 1, "#D9DCE4"); } R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); R(cx - 1, foot - 47, 3, 3, YLW);
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, YLW)); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x, i) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else if (strain) { [[0, -34], [1, -33], [2, -32], [1, -31], [0, -30]].forEach(([a, b]) => R(i ? x + 2 - a : x + a, foot + b, 1, 1, OUTL)); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else if (strain) { rbox(cx - 3 + d, foot - 28, 7, 4, "#FFFFFF"); R(cx + d, foot - 28, 1, 4, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); }
    [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (!o.back) { if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR); }
  };
  const MI = { c: "#7FD8AE", l: "#DDF7EA" };
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  /* how far along a move is, eased; and which foot is up while walking */
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  /* an arm with a bent elbow, so it goes round a face or a chin */
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* the same painter, moved */
  const shft = (K, dx, dy) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x + dx, y + dy, w, h, this.fillStyle); } });
  /* the same painter, leaning: rows above y0 slide sideways, k to the right for each row */
  const lean = (K, y0, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round(Math.max(0, y0 - y - j) * k), y + j, w, 1, this.fillStyle); } });
  /* the owner of this page: black hair, a lilac jumper, blue trousers */
  { const p = CAST.kelly.p.slice(); [[1, "#4A3A44"], [2, "#5C4A55"], [3, "#372A33"], [14, "#B69CFF"], [15, "#E6DEFF"], [16, "#8F78E0"], [17, "#55679A"], [18, "#43527E"], [19, "#FFFFFF"]].forEach(([i, c]) => (p[i] = c)); CAST.own = { r: CAST.kelly.r, p }; }
  const N = "own", SKN = CAST.own.p[5];
  /* a small plus star */
  const star = (K, x, y, c = YLW) => { x = Math.round(x); y = Math.round(y); K.R(x, y - 2, 1, 5, c); K.R(x - 2, y, 5, 1, c); };
  /* the mouth of the owner: 1 a smile, 2 a small round o, 3 closed and serious */
  const mouth = (K, x, y, m) => { x = Math.round(x); y = Math.round(y); if (m === 1) return smile(K, N, x, y); K.R(x + 10, y + 25, 16, 6, SKN); if (m === 2) K.rbox(x + 15, y + 25, 6, 6, "#7A4A5C"); else K.R(x + 13, y + 27, 10, 2, "#9E5650"); };
  const own = (K, x, y, o = {}) => { x = Math.round(x); y = Math.round(y); const { d = 0, up = 0, m = 1, rows = 32 } = o; giant(K, N, x, y, rows); if (d || up) look(K, x, y, d, 2, up); mouth(K, x, y, m); };
  /* a sheet with grey bars */
  const sheet = (K, x, y, w, h) => { x = Math.round(x); y = Math.round(y); K.rbox(x, y, w, h, "#FFFFFF"); for (let j = 0; j * 4 + 4 < h - 2; j++) K.R(x + 3, y + 3 + j * 4, w - 6 - (j % 3 === 2 ? 5 : j % 2 ? 2 : 0), 2, "#B4BDCB"); };
  /* one link of a chain: spans of a fat ring, its outline, a light upper rim and a darker lower one */
  const half = (rx, ry, y) => (Math.abs(y) > ry || rx <= 0 ? -1 : Math.round(rx * Math.pow(1 - Math.pow(Math.abs(y) / (ry + 0.5), 2.5), 1 / 2.5)));
  const spans = (K, cx, cy, rx, ry, w, c, y0 = -999, y1 = 999) => { for (let y = Math.max(-ry, y0); y <= Math.min(ry, y1); y++) { const o = half(rx, ry, y), i = half(rx - w, ry - w, y); if (o < 0) continue; if (i < 0) K.R(cx - o, cy + y, o * 2 + 1, 1, c); else { K.R(cx - o, cy + y, o - i, 1, c); K.R(cx + i + 1, cy + y, o - i, 1, c); } } };
  const link = (K, cx, cy, rx, ry, w, [c, l, d]) => { spans(K, cx, cy, rx + 1, ry + 1, w + 2, OUTL); spans(K, cx, cy, rx, ry, w, c); spans(K, cx, cy, rx - 2, ry - 2, 2, l, -999, -Math.round(ry * 0.2)); spans(K, cx, cy, rx, ry, 2, d, Math.round(ry * 0.35), 999); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Prompt chaining", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, FL = 112, CY = 66, RX = 52, RY = 51, W = 10, C1 = 79, C2 = 160, C3 = 241;
        const WH = ["#FFFFFF", "#FFFFFF", "#D3DCEA"], YL = [YLW, "#FFF3A6", "#E3C22F"], MT = [MNT, "#D3F6E5", MND];
        hall(K, AW, AH, FL, "#D6ECFF", "#F6FBFF", "#C9E2F7"); R(0, 0, AW, 3, "#FFFFFF"); R(0, 3, AW, 1, "#D5E3F0");
        /* sun on the wall and on the floor */
        [[20, 60], [120, 60], [220, 60]].forEach(([x, w]) => { poly(K, [[x, 117], [x + w, 117], [x + w - 14, 146], [x - 26, 146]], "rgba(255,240,160,0.40)", null); });
        /* a window that shows through the first link */
        rbox(C1 - 20, 36, 41, 46, "#C29468"); K.vgrad(C1 - 17, 39, 35, 40, "#A9D9FA", "#F4FBFF", 6); { const Z = clip(K, C1 - 17, 39, C1 + 18, 79); pxDisc(Z, C1 + 7, 50, 7, "#FFF6C9"); pxDisc(Z, C1 + 7, 50, 5, "#FFE97A"); for (let i = 0; i < 4; i++) ell(Z, C1 - 15 + i * 11, 79, 8, 5 + (i % 2) * 2, "#BFF0D8"); } R(C1 - 1, 37, 2, 44, "#C29468"); R(C1 - 23, 81, 47, 4, OUTL); R(C1 - 22, 82, 45, 2, "#DDB98D");
        /* the three links: each one goes in front of the next above and behind it below */
        [C1, C2, C3].forEach((x) => ell(K, x, 134, 34, 2, SHD));
        link(K, C1, CY, RX, RY, W, WH); link(K, C3, CY, RX, RY, W, MT); link(K, C2, CY, RX, RY, W, YL);
        link(clip(K, 100, 0, 140, CY), C1, CY, RX, RY, W, WH); link(clip(K, 180, CY, 220, 140), C3, CY, RX, RY, W, MT);
        /* the cat, asleep inside the third link */
        { const cx = 246, f = 106, b = Math.sin(w4) > 0 ? 1 : 0, G = "#8E98A8", D = "#6E7888"; ell(K, cx, f - 6 - b, 19, 7 + b, OUTL); ell(K, cx, f - 6 - b, 18, 6 + b, G); [-6, 0, 6].forEach((a) => R(cx + a + 4, f - 12 - b * 2, 2, 4, D)); pxDisc(K, cx - 13, f - 8, 7, OUTL); poly(K, [[cx - 20, f - 11], [cx - 19, f - 18], [cx - 14, f - 14]], G); poly(K, [[cx - 11, f - 14], [cx - 7, f - 18], [cx - 6, f - 11]], G); pxDisc(K, cx - 13, f - 8, 6, G); R(cx - 17, f - 9, 3, 1, OUTL); R(cx - 11, f - 9, 3, 1, OUTL); ell(K, cx - 13, f - 5, 3, 2, "#FFFFFF"); P(cx - 13, f - 6, "#EB9FC0"); }
        /* the owner on the middle link */
        { const x = 142, y = 47, sw = Math.round(Math.sin(w4 * 2) * 2); own(K, x, y, { rows: 25, d: 0, m: 1 });
          /* eyes on the page */
          [5, 10].forEach((c) => { R(x + c * 2, y + 17, 4, 2, SKN); R(x + c * 2, y + 19, 4, 2, "#FAF8F4"); R(x + c * 2 + 1, y + 20, 2, 2, OUTL); });
          seg1(K, [x + 27, y + 12], [x + 36, y + 21], OUTL, 4); seg1(K, [x + 27, y + 12], [x + 34, y + 19], YLW, 2); P(x + 35, y + 20, "#FFF1D2"); P(x + 36, y + 21, OUTL);
          [[x + 7, sw], [x + 19, -sw]].forEach(([a, s]) => { rbox(a, y + 48, 10, 13, "#55679A"); R(a + 1, y + 49, 8, 2, "#7285BC"); rbox(a + s, y + 60, 10, 14, "#55679A"); R(a + 1 + s, y + 59, 8, 3, "#55679A"); rbox(a - 1 + s, y + 73, 13, 6, "#FFFFFF"); });
          armW(K, N, [x + 4, y + 41], [x + 5, y + 51]); armW(K, N, [x + 31, y + 41], [x + 31, y + 51]); sheet(K, x + 6, y + 36, 24, 20); hand(K, N, [x + 5, y + 50]); hand(K, N, [x + 31, y + 50]); }
        /* two small agents that hold it all up and lean back */
        [[-1, 41, C1, SK], [1, 279, C3, LI]].forEach(([s, fx, C, col]) => { const f = 138, k = s * (0.36 + 0.03 * Math.sin(w4 * 2)), Q = lean(K, f, k), h1 = [C + s * 46, 88], h2 = [C + s * 33, 111], un = ([a, b]) => [a - Math.round((f - b) * k), b]; ell(K, fx, 139, 14, 1, SHD); robo(Q, fx, f, col, { d: -s * 2, strain: 1, [s < 0 ? "aR" : "aL"]: un(h1), [s < 0 ? "aL" : "aR"]: un(h2) }); });
      });
    },
  };

  /* a small flag on a thin pole: b the foot of the pole, p its top */
  const flagY = (K, b, p) => { seg1(K, b, p, OUTL, 2); const x = Math.round(p[0]), y = Math.round(p[1]); poly(K, [[x, y - 1], [x + 9, y + 3], [x, y + 7]], YLW); };
  /* a plaster tail: b its root, p its tip, a soft curve between them */
  const tailP = (K, b, p, u = 1) => { const m = [(b[0] + p[0]) / 2 + (p[1] - b[1]) * 0.28 * u, (b[1] + p[1]) / 2 - (p[0] - b[0]) * 0.28 * u]; [[OUTL, 3], ["#FFFFFF", 2]].forEach(([c, r]) => { for (let i = 0; i <= 24; i++) { const q = qb(b, m, p, i / 24); pxDisc(K, Math.round(q[0]), Math.round(q[1]), r, c); } }); };
  /* a plaster ear that stands up from its foot b */
  const earP = (K, b, k = 1) => { const x = Math.round(b[0]), y = Math.round(b[1]), h = Math.round(9 * k); if (h < 2) return; ell(K, x, y - h, 5, h + 1, OUTL); ell(K, x, y - h, 4, h, "#EEF3FA"); R0(K, x - 2, y - h - 3, 2, Math.min(5, h), "#FFFFFF"); };
  const R0 = (K, x, y, w, h, c) => K.R(x, y, w, h, c);
  /* the plaster dog without its loose parts: k says how much is built, 0 to 1 for legs, body, head, face, ears */
  const dogP = (K, f, k) => {
    const { R, rbox } = K, W = "#FFFFFF", S = "#DCE5F2", g = (i) => Math.max(0, Math.min(1, k * 5 - i));
    const lg = Math.round(14 * g(0)); if (lg > 1) [[50, S], [84, S], [58, W], [91, W]].forEach(([x, c]) => { rbox(x, f - lg, 9, lg, c); if (lg > 6) { rbox(x, f - 5, 11, 5, c); R(x + 1, f - 7, 7, 3, c); } });
    const bw = g(1); if (bw > 0) { const h = Math.round(10 * bw), w = Math.round(26 * bw); ell(K, 73, f - 18, w + 1, h + 1, OUTL); ell(K, 73, f - 18, w, h, S); ell(K, 73, f - 20, Math.max(1, w - 1), Math.max(1, h - 2), W); if (bw === 1) { R(58, f - 12, 8, 4, W); R(91, f - 14, 8, 6, W); } }
    const hd = g(2); if (hd > 0) { const a = Math.round(16 * hd), b = Math.round(14 * hd); ell(K, 98, f - 38, a + 1, b + 1, OUTL); ell(K, 98, f - 38, a, b, S); ell(K, 97, f - 39, Math.max(1, a - 1), Math.max(1, b - 2), W); }
    if (g(3) > 0.5) { ell(K, 98, f - 33, 9, 6, "#EEF3FA"); [91, 103].forEach((x) => { R(x, f - 43, 3, 4, OUTL); R(x, f - 43, 1, 1, W); }); R(98, f - 33, 1, 3, OUTL); R(94, f - 30, 4, 1, OUTL); R(99, f - 30, 4, 1, OUTL); R(93, f - 31, 1, 1, OUTL); R(103, f - 31, 1, 1, OUTL); ell(K, 98, f - 36, 4, 2, OUTL); ell(K, 98, f - 36, 3, 1, "#7B8496"); R(96, f - 37, 2, 1, "#DCE5F2"); }
    const e = g(4); if (e > 0) [[83, -1], [113, 1]].forEach(([x]) => { const h = Math.round(10 * e); ell(K, x, f - 45 + h, 5, h + 1, OUTL); ell(K, x, f - 45 + h, 4, h, "#EEF3FA"); R(x - 2, f - 45 + 3, 2, Math.max(1, h), W); });
  };
  /* a door in the back wall: op 0 shut to 1 open, inside() paints who stands in it */
  const doorB = (K, x, y, w, h, op, inside) => { const { R, rbox } = K; rbox(x - 3, y - 3, w + 6, h + 3, "#FFFFFF"); R(x - 1, y - 1, w + 2, h + 1, OUTL); K.vgrad(x, y, w, h, "#FFF6CF", "#FFFDF2", 5); const Z = clip(K, x, y, x + w, y + h); if (op > 0 && inside) inside(Z); const q = Math.round(w * (1 - op)); if (q > 0) { Z.R(x, y, q, h, "#CDB8FF"); if (q > 14) { [[5, 9], [5, 37]].forEach(([a, b]) => { Z.R(x + a, y + b, q - 10, 22, "#B69CFF"); Z.R(x + a + 1, y + b + 1, q - 12, 20, "#DCCBFF"); }); pxDisc(Z, x + q - 5, y + 36, 2, OUTL); Z.R(x + q - 5, y + 36, 1, 1, YLW); } R(x + q - 1, y, 1, h, OUTL); } };
  const bucket = (K, x, f) => { const { R } = K; poly(K, [[x - 8, f - 12], [x + 8, f - 12], [x + 6, f], [x - 6, f]], "#8FC3F7"); K.rbox(x - 9, f - 14, 19, 4, "#DCEEFF"); R(x - 5, f - 8, 2, 6, "#DCEEFF"); };
  SC.plaster = {
    dur: 16.8, still: 11.4,
    build(svg, api) {
      const L = { a: "draft", b: "problems only", c: "fix only these" }, FL = 118, F = 138, DF = 130;
      const D1 = 3.5, B0 = 3.8, B1 = 4.4, E0 = 4.8, E1 = 5.8, E2 = 6.8, E3 = 7.6, BK = 8.3, O0 = 8.1, O1 = 8.9, SH = 9.2, PU = 10, PV = 10.6, GO = 11.9, G1 = 12.5, TG = 12.8, TL = 13.6, EG = 14, EL = 14.4, EB = 15.1;
      /* the flags: foot and top of the pole, and when each one goes in and comes out */
      const FG = [{ b: [90, 67], p: [95, 46], in: E0, out: EG }, { b: [106, 73], p: [119, 60], in: E1, out: TG }, { b: [102, 95], p: [119, 85], in: E2, out: PU }];
      const pin = 0.55, BX = (t) => (t < E0 + pin + 0.1 ? 127 : t < E3 ? lerp(127, 140, mov(t, E0 + pin + 0.1, E1 - 0.02)) : lerp(140, 181, mov(t, E3, BK)));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, FL, "#DDF3EC", "#FAFFFD", "#CDEADF");
        pane(K, 58, 8, 42, 32); R(55, 40, 48, 3, "#DDB98D");
        /* a shelf with older work on it */
        rbox(5, 58, 38, 4, "#DDB98D"); pxDisc(K, 13, 52, 6, OUTL); pxDisc(K, 13, 52, 5, "#FFFFFF"); R(10, 49, 2, 2, "#DCE5F2"); rbox(24, 46, 11, 12, "#FFFFFF"); rbox(34, 49, 5, 6, "#FFFFFF"); R(25, 55, 9, 1, "#DCE5F2");
        const inB = t < B0 + 0.1, inO = t > D1 + 1 && t < O0 + 0.35, op = t < 6 ? mov(t, D1, D1 + 0.35) * (1 - mov(t, 5, 5.35)) : mov(t, O0 - 0.35, O0) ;
        const bAt = (Z) => robo(Z, 138, 120, MI, { d: -2, aR: [151, 98] }), oAt = (Z) => own(Z, 125, 54, { d: -1 });
        doorB(K, 118, 46, 42, 72, op, (Z) => { if (t < 6) { if (t < B0) bAt(Z); } else if (t < O0 + 0.2) oAt(Z); });
        ell(K, 79, 141, 42, 2, SHD);
        /* the first agent: builds behind the dog, steps back, comes again for the repair */
        const bd = t < 2.5, beh = t < 2.5 || (t > GO && t < EL + 0.1);
        const ax = t < 2.5 ? 66 + Math.round(Math.sin(t * 9) * 5) : t < GO ? lerp(66, 21, mov(t, 2.5, 3.1)) : t < EL ? lerp(21, 64, mov(t, GO, G1)) : lerp(64, 21, mov(t, EL, EB)), af = t < 2.5 ? 124 : t < GO ? lerp(124, F, mov(t, 2.5, 3.1)) : t < EL ? lerp(F, 124, mov(t, GO, G1)) : lerp(124, F, mov(t, EL, EB)), aw = (t > 2.5 && t < 3.1) || (t > GO && t < G1) || (t > EL && t < EB);
        /* the loose parts: the tail and the third ear, on the wrong place first */
        const grow = (a, b) => run1(t, a, b), T0 = [109, 59], R1 = [101, 80], TE = [39, 86], RE = [48, 106], mT = mov(t, TG, TL), tip = t < TG ? T0 : [lerp(T0[0], TE[0], mT), lerp(T0[1], TE[1], mT) - Math.sin(mT * Math.PI) * 26], off = t < TG ? [R1[0] - T0[0], R1[1] - T0[1]] : [lerp(R1[0] - T0[0], RE[0] - TE[0], mT), lerp(R1[1] - T0[1], RE[1] - TE[1], mT)];
        const wag = t > TL + 0.2 ? Math.sin((t - TL) * 13) * 5 : 0;
        const eF = [89, 82], ea = mov(t, EG, EL), eb = mov(t, EL, EB), earAt = t < EG ? eF : t < EL ? [lerp(eF[0], 84, ea), lerp(eF[1], 72, ea)] : [lerp(84, 38, eb), lerp(72, 126, eb) - Math.sin(eb * Math.PI) * 14], inBk = t > EB + 0.35;
        let aL, aR; if (bd) { const q = Math.floor(t * 10) % 4; const j = q % 2 ? 2 : -2, z = t < 0.45 ? [50, 114, 92, 114] : t < 0.85 ? [50, 104, 92, 104] : t < 1.7 ? [54, 102, 84, 92] : t < 2 ? [54, 102, 84, 72] : [54, 102, 94, 70]; aL = [z[0], z[1] + j]; aR = [z[2], z[3] - j]; }
        else if (t > 3.1 && t < GO) { if (t < 4.6) { aL = [ax - 14, 118]; aR = [ax + 15, 112]; } }
        else if (t >= G1 - 0.2 && t < TG) { const k = mov(t, G1 - 0.2, TG); aR = [lerp(77, T0[0], k), lerp(112, T0[1] + 2, k)]; }
        else if (t >= TG && t < TL + 0.15) { if (tip[0] > ax) aR = [tip[0], tip[1] + 1]; else aL = [tip[0], tip[1] + 1]; }
        else if (t >= TL + 0.15 && t < EG) { const k = mov(t, TL + 0.15, EG); aR = [lerp(77, eF[0], k), lerp(112, eF[1] - 14, k)]; }
        else if (t >= EG && t < EB + 0.2) aR = [earAt[0], earAt[1] - 13];
        else if (t >= EB + 0.2) { aR = [ax + 14, 122]; aL = [ax - 14, 114 + Math.round(Math.sin(t * 8) * 2)]; }
        robo(K, ax, af, SK, { d: t < 3.1 ? 2 : t < GO ? 2 : t < EL ? (tip[0] > ax ? 2 : -2) : 2, happy: (t > 3.1 && t < 4.4) || t > EB + 0.1, step: ft(t, aw, 8), apr: 1, aL, aR });
        /* the low table and the dog on it */
        rbox(38, DF, 82, 5, "#DDB98D"); R(39, DF + 1, 80, 1, "#F2DDBD"); [44, 108].forEach((x) => rbox(x, DF + 4, 7, 8, "#C29468"));
        const built = cl(t / 2); if (t > TL) tailP(K, RE, [TE[0] + wag, TE[1] + Math.abs(wag) * 0.3], 1);
        dogP(K, DF, built);
        if (t < EG && t > 1.7) earP(K, eF, grow(1.7, 2)); if (t > 2 && t <= TL) { const k = grow(2, 2.35), r = [tip[0] + off[0], tip[1] + off[1]]; tailP(K, r, [lerp(r[0], tip[0], k), lerp(r[1], tip[1], k)], t < TG ? 1 : 1); }
        if (t >= EG && !inBk) earP(K, earAt); if (t >= TG && t < TL + 0.15) { pxDisc(K, Math.round(tip[0]), Math.round(tip[1]) + 2, 3, OUTL); pxDisc(K, Math.round(tip[0]), Math.round(tip[1]) + 2, 2, SK.l); }
        if (bd && t > 0.15) [0, 1, 2, 3].forEach((i) => { const k = (t * 1.6 + i / 4) % 1; pxDisc(K, Math.round([46, 106, 60, 96][i] + Math.sin(i * 3) * k * 8), Math.round([112, 104, 96, 74][i] - k * 10), k > 0.6 ? 1 : 2, "#FFFFFF"); });
        /* the bucket for what is too much */
        if (inBk) earP(K, [38, 138]); bucket(K, 38, 148);
        /* the flags that stand in the plaster */
        FG.forEach((q, i) => { const a = t - q.in; if (a >= pin && t < q.out) flagY(K, q.b, q.p); if (i < 2 && t >= q.out && t < q.out + 0.55) { const k = (t - q.out) / 0.55, u = [k * (i ? 2 : 10), -Math.sin(k * Math.PI * 0.6) * 15]; if (k < 0.7) flagY(K, [q.b[0] + u[0], q.b[1] + u[1]], [q.p[0] + u[0], q.p[1] + u[1]]); else [[0, 0], [8, 5], [-6, 7]].forEach(([x, y]) => star(K, q.p[0] + u[0] + x, q.p[1] + u[1] + y)); } });
        /* the owner: looks, shakes the head, takes the flag at the nose out again */
        if (t >= O0 + 0.2) { const k = mov(t, O0 + 0.2, O1), f = lerp(118, F, k), x = Math.round(lerp(125, 127, k)) + (t > SH && t < SH + 0.7 ? Math.round(Math.sin((t - SH) * 18)) : 0), y = Math.round(f - 64), no = t > SH && t < SH + 0.7, q = FG[2], hp = [q.p[0] - 1, q.p[1] + 4], dn = [124, 121], g = mov(t, PU - 0.35, PU), pl = mov(t, PU, PV), rest = [x, y + 56];
          ell(K, x + 18, F + 2, 15, 1, SHD); own(K, x, y, { d: no ? (Math.floor((t - SH) * 6) % 2 ? 1 : -1) : -1, m: t < SH ? 3 : t < PV ? 3 : 1 });
          const h = t < PU ? [lerp(rest[0], hp[0], g), lerp(rest[1], hp[1], g)] : [lerp(hp[0], dn[0], pl), lerp(hp[1], dn[1], pl) - Math.sin(pl * Math.PI) * 6], fb = [lerp(q.b[0] - hp[0], -1, pl), lerp(q.b[1] - hp[1], 7, pl)], fp = [lerp(q.p[0] - hp[0], -7, pl), lerp(q.p[1] - hp[1], -15, pl)];
          armW(K, N, [x + 31, y + 45], [x + 33, y + 57]); if (t >= PU) flagY(K, [h[0] + fb[0], h[1] + fb[1]], [h[0] + fp[0], h[1] + fp[1]]); armW(K, N, [x + 5, y + 45], h); }
        /* the second agent: only plants flags, then keeps its hands behind its back */
        if (t >= B0) { const wk = (t < B1) || (t > E3 && t < BK), cur = FG.findIndex((q) => t >= q.in - 0.25 && t < q.in + pin + 0.2), q = FG[cur], bx = t < B1 ? lerp(138, 127, mov(t, B0, B1)) : BX(t); let hop = 0, h; const back = t > E3 - 0.1;
          if (q) { const a = mov(t, q.in - 0.25, q.in + 0.3), b = mov(t, q.in + pin, q.in + pin + 0.2), hp = [lerp(q.b[0], q.p[0], 0.78), lerp(q.b[1], q.p[1], 0.78)], r = [bx - 13, F - 14]; hop = cur < 2 ? Math.round(Math.sin(cl((t - q.in + 0.05) / 0.85) * Math.PI) * (cur ? 18 : 28)) : 0; h = [lerp(lerp(r[0], hp[0], a), r[0], b), lerp(lerp(r[1], hp[1], a), r[1], b)];
            const f = t < B1 ? lerp(120, F, mov(t, B0, B1)) : F; if (t < q.in + pin) { const o = [q.b[0] - hp[0], q.b[1] - hp[1]], v = [q.p[0] - hp[0], q.p[1] - hp[1]]; flagY(K, [h[0] + o[0], h[1] + o[1]], [h[0] + v[0], h[1] + v[1]]); }
          }
          const f = t < B1 ? lerp(120, F, mov(t, B0, B1)) : F; ell(K, bx, f + 1, 13, 1, SHD);
          robo(K, bx, f - hop, MI, back ? { d: -2, back: 1, step: ft(t, wk, 8) } : { d: -2, step: ft(t, wk, 8), aL: h, aR: [bx + 15, f - hop - 22] });
          /* its magnifier */
          if (!back) { const m = [bx + 15, f - hop - 22]; seg1(K, [m[0], m[1]], [m[0] + 1, m[1] - 8], OUTL, 3); pxDisc(K, Math.round(m[0]) + 1, Math.round(m[1]) - 13, 6, OUTL); pxDisc(K, Math.round(m[0]) + 1, Math.round(m[1]) - 13, 4, "#D8F0FF"); R(Math.round(m[0]) - 1, Math.round(m[1]) - 16, 2, 2, "#FFFFFF"); pxDisc(K, Math.round(m[0]), Math.round(m[1]), 2, MI.l); } }
      }, (g) => {
        const A = mpl(g, L.a, { size: 19, fill: "#FFFFFF" }).g, B = mpl(g, L.b, { size: 18, fill: MNL }).g, C = mpl(g, L.c, { size: 18, fill: "#E6DEFF" }).g;
        return (t) => { if (t < GO + 0.1) popPut(A, t, 3, 59 * 4, 90 * 4); else see(A, 0); if (t < EL + 0.3) { popPut(B, t, BK, 180 * 4, 83 * 4); popPut(C, t, PV, 151 * 4, 52 * 4); } else { see(B, 0); see(C, 0); } };
      });
    },
  };

  /* a blue trainer, its toe to the left: x its left end, y its sole */
  const shoe = (K, x, y) => { x = Math.round(x); y = Math.round(y); const { R, rbox } = K, c = "#6C8EF5"; rbox(x + 8, y - 12, 9, 10, c); rbox(x, y - 8, 14, 6, c); R(x + 9, y - 7, 6, 4, c); R(x + 1, y - 7, 5, 1, "#A9C0FF"); [[6, -9], [8, -10]].forEach(([a, b]) => R(x + a, y + b, 2, 1, "#FFFFFF")); R(x + 10, y - 11, 5, 1, "#3E5FD0"); rbox(x - 1, y - 3, 19, 3, "#FFFFFF"); };
  /* an engine from the side: x its front on the right, f the rail, s its size */
  const engine = (K, x, f, s, c, l) => { x = Math.round(x); const { R, rbox } = K, g = (v) => Math.round(v * s); rbox(x - g(20), f - g(15), g(10), g(12), c); R(x - g(20) + 3, f - g(15) + 3, g(10) - 6, g(5), "#EAF6FF"); rbox(x - g(21), f - g(17), g(12), g(3), l); rbox(x - g(7), f - g(15), g(4), g(7), l); rbox(x - g(12), f - g(10), g(11), g(7), c); R(x - g(12) + 1, f - g(10) + 1, g(11) - 2, 1, l); rbox(x - 3, f - g(8), 3, 4, YLW); rbox(x - g(20), f - g(4) - 1, g(20), 3, l); [[16, 3], [10, 2], [4, 2]].forEach(([a, r]) => { const q = g(r); pxDisc(K, x - g(a), f - q - 1, q, OUTL); pxDisc(K, x - g(a), f - q - 1, Math.max(1, q - 1), YLW); }); };
  const wheels = (K, a, b, f) => [a, b].forEach((x) => { pxDisc(K, x, f - 3, 3, OUTL); pxDisc(K, x, f - 3, 1, "#FFFFFF"); });
  /* the cake on its flat wagon: cx its middle, f the rail. off: how far the second layer sits to the right, up: how far its left side is lifted */
  const cakeW = (K, cx, f, done, off, up, sh) => { cx = Math.round(cx); const { R, rbox } = K, y = f - 10; R(cx - 25, f - 8, 3, 2, OUTL); wheels(K, cx - 15, cx + 15, f); rbox(cx - 22, y, 45, 4, "#8FC3F7"); R(cx - 21, y + 1, 43, 1, "#DCEEFF");
    rbox(cx - 18, y - 13, 37, 13, "#FFE08C"); R(cx - 17, y - 6, 35, 2, "#FFFFFF"); R(cx - 17, y - 12, 35, 2, "#FFFFFF"); for (let i = 0; i < 5; i++) R(cx - 14 + i * 7, y - 10, 3, 1 + (i % 2), "#FFFFFF");
    if (sh) shoe(K, cx - 26, y - 13); const a = cx - 15 + Math.round(off), b = a + 30, t = y - 25, m = y - 13; poly(K, [[a, t - up], [b, t], [b, m], [a, m - up]], "#F9C6DC"); seg1(K, [a + 1, t + 6 - up], [b - 1, t + 6], "#FFFFFF", 2);
    if (done) { R(cx - 14, t + 1, 29, 2, "#FFFFFF"); for (let i = 0; i < 4; i++) R(cx - 11 + i * 7, t + 3, 3, 1 + (i % 2), "#FFFFFF"); rbox(cx - 10, t - 11, 21, 12, "#D9CCFF"); R(cx - 9, t - 10, 19, 3, "#FFFFFF"); for (let i = 0; i < 3; i++) R(cx - 7 + i * 6, t - 7, 3, 1 + (i % 2), "#FFFFFF"); rbox(cx - 1, t - 19, 4, 9, MNT); R(cx, t - 23, 2, 4, YLW); [-7, 7].forEach((q) => { pxDisc(K, cx + q, t - 13, 2, OUTL); pxDisc(K, cx + q, t - 13, 1, "#6C8EF5"); }); } };
  SC.station = {
    dur: 17, still: 10.2,
    build(svg, api) {
      const L = { a: "short email: one prompt", b: "read the middle" }, FR = 133, HC = 94, HW = 58, HT = 16, AW2 = 45, AT = 42;
      const T1 = 2.9, EV = 3.3, E1 = 3.9, X0 = 4.5, X1 = 5.3, UP = 5.1, IN = 6.1, L0 = 5.6, L1 = 8, OP0 = 6, OP1 = 6.8, LB = 8.2, S0 = 9, S1 = 9.7, SW1 = 10.7, SW2 = 11.4, ST = 11.5, ST2 = 12.2, GO = 12.7, G2 = 14.4, DN = 14.6, DN2 = 15.1;
      const hw = (y) => { const k = (FR + 2 - y) / (FR + 2 - HT); return k > 1 ? -1 : k < 0 ? HW : Math.round(HW * Math.pow(1 - Math.pow(k, 3), 1 / 3)); };
      const aw = (y, o, e = 0) => { const H = (FR + 2 - AT) * o + e, k = (FR + 2 - y) / (H || 1), w = o < 0.03 || k > 1 ? -1 : Math.round((AW2 * o + e) * Math.pow(1 - Math.pow(Math.max(0, k), 5), 1 / 5)); return w < 3 ? -1 : w; };
      const f1 = (t) => (t < T1 ? lerp(38, 197, run1(t, 0.5, T1)) : lerp(197, 250, cl((t - X0) / (X1 - X0)) ** 2)), f2 = (t) => (t < GO ? lerp(-4, 185, 1 - (1 - run1(t, L0, L1)) ** 1.6) : lerp(185, 247, mov(t, GO, G2)));
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 126, "#BFE4FF", "#F6FCFF", 8);
        [[14, 24, 9], [170, 16, 10], [184, 44, 7]].forEach(([x, y, r]) => { ell(K, x, y, r + 5, 3, "#FFFFFF"); ell(K, x - 2, y - 3, r - 2, 4, "#FFFFFF"); });
        ell(K, 8, 122, 40, 20, "#D3F1DC"); ell(K, 184, 122, 46, 24, "#D3F1DC"); ell(K, 22, 128, 66, 62, "#CDEFD3"); ell(K, 24, 131, 62, 58, "#BDE8C6"); ell(K, 178, 128, 70, 74, "#CDEFD3"); ell(K, 178, 131, 66, 70, "#BDE8C6"); R(0, 120, SW, 30, "#A6E0B4"); R(0, 120, SW, 1, "#C9F0D2");
        const puff = (x, y, on) => { if (!on) return; for (let i = 0; i < 3; i++) { const k = (t * 1.1 + i / 3) % 1, r = 2 + Math.round(k * 2); pxDisc(K, Math.round(x - k * 14), Math.round(y - 4 - k * 14), r + 1, "#C3D3E6"); pxDisc(K, Math.round(x - k * 14), Math.round(y - 4 - k * 14), r, "#FFFFFF"); } };
        /* the two mouths of the tunnel */
        [[28, 33], [142, 142]].forEach(([a, b]) => { rbox(a, 98, 18, 37, "#D5DCE8"); [104, 112, 120, 128].forEach((y) => R(a + 1, y, 16, 1, "#B4BED0")); rbox(b, 103, 13, 32, "#3F3A58", "#3F3A58"); });
        /* the bench and the owner on it */
        rbox(161, 98, 38, 5, "#DDB98D"); [165, 192].forEach((x) => rbox(x, 102, 3, 24, "#C29468")); rbox(159, 114, 41, 4, "#DDB98D"); R(160, 115, 39, 1, "#F2DDBD");
        const a1 = f1(t), wx = a1 - 32, ev = mov(t, EV, E1);
        if (t < IN) { const up = mov(t, UP, UP + 0.35), wk = mov(t, UP + 0.3, IN), x = Math.round(lerp(162, 106, wk)), sit = up < 0.5, y = sit ? 67 : 62 - (ft(t, wk > 0 && wk < 1, 8) === 1 ? 1 : 0); ell(K, x + 18, 127, 15, 1, SHD);
          own(K, x, y, { rows: sit ? 25 : 32, d: -1, up: 0, m: t < E1 ? 3 : 1 }); if (sit) [[x + 7], [x + 19]].forEach(([a]) => { rbox(a, y + 47, 10, 12, "#55679A"); R(a + 1, y + 48, 8, 2, "#7285BC"); rbox(a - 1, y + 56, 12, 5, "#FFFFFF"); });
          const ep = [lerp(wx - 8, x + 10, ev), lerp(FR - 19, y + 37, ev)]; if (t >= EV - 0.35 && t < EV) { const k = mov(t, EV - 0.35, EV); armW(K, N, [x + 5, y + 43], [lerp(x + 4, wx - 5, k), lerp(y + 54, FR - 12, k)]); armW(K, N, [x + 31, y + 43], [x + 33, y + 53]); }
          else if (t >= EV) { armW(K, N, [x + 5, y + 43], [ep[0], ep[1] + 7]); armW(K, N, [x + 31, y + 43], [lerp(x + 33, x + 27, ev), lerp(y + 53, y + 44, ev)]); if (t >= E1 - 0.1) { pxEnv(K, Math.round(ep[0]), Math.round(ep[1])); hand(K, N, [ep[0], ep[1] + 7]); hand(K, N, [ep[0] + 17, ep[1] + 7]); } }
          else { armW(K, N, [x + 4, y + 43], [x + 8, y + 51]); armW(K, N, [x + 32, y + 43], [x + 28, y + 51]); } }
        /* the station inside the hill */
        const o = t < OP0 ? 0 : cl((t - OP0) / (OP1 - OP0)) < 1 ? cl(bk(cl((t - OP0) / (OP1 - OP0))), 0, 1.04) : 1;
        if (o > 0.03) { const Z = pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = y; j < y + h; j++) { const q = aw(j, o); if (q < 0 || j > FR + 1) continue; const a = Math.max(x, HC - q), b = Math.min(x + w, HC + q + 1); if (b > a) K.R(a, j, b - a, 1, this.fillStyle); } } });
          Z.vgrad(44, 36, 104, 80, "#FFF3B8", "#FFFDF0", 6); pxDisc(Z, 118, 68, 13, "#FFF0A0"); pxDisc(Z, 118, 68, 10, YLW); pxDisc(Z, 116, 65, 4, "#FFF3A6"); ell(Z, 64, 114, 26, 12, "#D3F1DC"); ell(Z, 122, 114, 30, 9, "#BFEBCB");
          for (let i = 0; i < 12; i++) { Z.R(44 + i * 9, 40, 9, 10, i % 2 ? "#FFFFFF" : MNT); Z.R(45 + i * 9, 50, 7, 2, i % 2 ? "#FFFFFF" : MNT); }
          Z.R(131, 74, 2, 42, OUTL); Z.rbox(128, 65, 8, 9, "#FFF9CF"); Z.R(130, 67, 4, 5, YLW); Z.rbox(127, 62, 10, 3, "#8FC3F7");
          Z.R(44, 114, 104, 7, "#F1F4F9"); Z.R(44, 114, 104, 1, OUTL); Z.R(44, 118, 104, 1, YLW); Z.R(44, 121, 104, 14, "#CDD6E4"); for (let i = 0; i < 8; i++) Z.R(50 + i * 13, 121, 1, 12, "#AEB9CC");
          if (t > 6.6) { const wk = run1(t, 6.6, 7.9), x = Math.round(lerp(132, 54, wk) + 17 * mov(t, DN2 + 0.1, DN2 + 0.5)), y = 54 - (ft(t, wk < 1, 8) === 1 ? 1 : 0), cc = f2(t) - 72; own(Z, x, y, { d: wk < 1 ? -1 : t > DN && t < DN2 + 0.1 ? -1 : 1, m: t < LB ? 3 : t < S1 ? 2 : 1 }); ell(Z, x + 18, 119, 14, 1, SHD);
            if (wk >= 1) { const sL = [x + 5, y + 45], sR = [x + 31, y + 45], r0 = [x + 34, y + 57], l0 = [x + 3, y + 57]; const g = mov(t, S0 - 0.35, S0), pl = mov(t, S0 + 0.1, S1), sw = mov(t, SW1, SW2 - 0.15), wv = t > ST2 + 0.2 && t < DN - 0.1;
              /* where the shoe is: in the cake, in the right hand, in the left hand, on the platform */
              const inn = [cc - 26, FR - 23], hiS = [92, 82], mdS = [63, 103], loS = [49, 109], gr = [51, 123], dn = mov(t, DN, DN2); let q = t < SW1 ? [lerp(inn[0], hiS[0], pl), lerp(inn[1], hiS[1], pl) - Math.sin(pl * Math.PI) * 3] : t < DN ? (sw < 0.55 ? [lerp(hiS[0], mdS[0], sw / 0.55), lerp(hiS[1], mdS[1], sw / 0.55)] : [lerp(mdS[0], loS[0], (sw - 0.55) / 0.45), lerp(mdS[1], loS[1], (sw - 0.55) / 0.45)]) : [lerp(loS[0], gr[0], dn), lerp(loS[1], gr[1], dn)];
              let hR = r0, hL = l0; if (t < S0) hR = [lerp(r0[0], inn[0] + 3, g), lerp(r0[1], inn[1] - 3, g)]; else if (t < SW1) hR = [q[0] + 9, q[1] + 1]; else if (t < SW2) { const k = cl((sw - 0.55) / 0.45); hR = k > 0 ? [lerp(mdS[0] + 15, r0[0], k), lerp(mdS[1], r0[1], k)] : [q[0] + 9 + 6 * (sw / 0.55), q[1] + 1]; hL = k > 0 ? [q[0] + 7, q[1] + 1] : [lerp(l0[0], mdS[0] + 5, cl(sw / 0.5)), lerp(l0[1], mdS[1] + 1, cl(sw / 0.5))]; }
              else { hL = t < DN ? [q[0] + 7, q[1] + 1] : t < DN2 ? [q[0] + 7, q[1] - 7] : [lerp(gr[0] + 7, l0[0], mov(t, DN2, DN2 + 0.3)), lerp(gr[1] - 7, l0[1], mov(t, DN2, DN2 + 0.3))]; const a = mov(t, ST, ST + 0.25), b = mov(t, ST2, ST2 + 0.3); const pt = [cc - 11 + lerp(6, 0, mov(t, ST + 0.25, ST2)), FR - 37]; hR = [lerp(r0[0], pt[0], a), lerp(r0[1], pt[1], a)]; if (b > 0) hR = [lerp(hR[0], 98, b), lerp(hR[1], 78, b)]; if (wv) hR = [98 + Math.round(Math.sin(t * 9) * 4), 77]; if (t >= DN - 0.1) { const c = mov(t, DN - 0.1, DN + 0.4); hR = [lerp(98, r0[0], c), lerp(77, r0[1], c)]; } }
              K.own2 = { Z, hR, sR, hL, sL, q }; } } }
        /* the trains */
        R(0, FR, SW, 2, "#8A93A6"); R(0, FR + 2, SW, 1, "#6F788C");
        if (a1 < 245) { puff(a1 - 5, FR - 15, a1 < 40); engine(K, a1, FR, 1, "#8FC3F7", "#DCEEFF"); const w = Math.round(wx); R(w + 9, FR - 6, 4, 2, OUTL); wheels(K, w - 6, w + 5, FR); rbox(w - 10, FR - 8, 20, 3, "#B69CFF"); if (t < E1 - 0.1) pxEnv(K, Math.round(lerp(w - 8, 172, t < EV ? 0 : ev)), Math.round(lerp(FR - 19, 104, t < EV ? 0 : ev))); }
        const a2 = f2(t), cc = Math.round(a2 - 72), J = K.own2; K.own2 = null;
        if (t > L0) { puff(a2 - 7, FR - 21, a2 < 40 || a2 > 172); engine(K, a2, FR, 1.4, "#B69CFF", "#E6DEFF"); const b = Math.round(a2 - 48); R(b + 17, FR - 8, 3, 2, OUTL); R(b - 3, FR - 8, 3, 2, OUTL); wheels(K, b + 4, b + 13, FR); rbox(b, FR - 20, 18, 15, MNT); R(b + 1, FR - 19, 16, 1, MNL); rbox(b + 4, FR - 16, 10, 7, "#FFFFFF"); pxDisc(K, b + 9, FR - 13, 2, YLW);
          const off = t < ST + 0.25 ? 6 : lerp(6, 0, mov(t, ST + 0.25, ST2)), u = t < S0 + 0.1 ? 5 : 5 * (1 - mov(t, S1 - 0.35, S1)); cakeW(clip(K, 0, 0, 146, 150), cc, FR, 0, off, u, t < S0 + 0.1); cakeW(clip(K, 146, 0, 200, 150), cc, FR, 1, 0, 0, 0); }
        if (J) { const { Z, hR, sR, hL, sL, q } = J, out = t >= S0 + 0.1; if (out && t < SW1) { armW(Z, N, sL, hL); shoe(Z, q[0], q[1]); armW(Z, N, sR, hR); } else if (out) { armW(Z, N, sR, hR); if (t < DN2 + 0.05) armW(Z, N, sL, hL); shoe(Z, q[0], q[1]); if (t < DN2 + 0.05) hand(Z, N, hL); else armW(Z, N, sL, hL); } else { armW(Z, N, sL, hL); armW(Z, N, sR, hR); } }
        /* the hill in front of it all */
        for (let y = HT; y <= FR + 2; y++) { const h = Math.max(0, hw(y)), h0 = Math.max(0, hw(y - 1)), ring = (lo, hi, c) => { if (hi <= lo) return; if (lo < 0) R(HC - hi, y, hi * 2 + 1, 1, c); else { R(HC - hi, y, hi - lo, 1, c); R(HC + lo + 1, y, hi - lo, 1, c); } }; if (y === HT) { const w = hw(HT + 1); R(HC - w, y, w * 2 + 1, 1, OUTL); continue; }
          const q = aw(y, o), q1 = o > 0.03 ? aw(y, o, 1) : -1, q3 = o > 0.03 ? aw(y, o, 4) : -1, q4 = o > 0.03 ? aw(y, o, 5) : -1; ring(q4, h, "#7FD08F"); ring(q3, q4, OUTL); ring(q1, q3, "#E4E9F2"); ring(q, q1, OUTL);
          const e = Math.max(1, h - h0); if (y > HT + 1) { R(HC - h, y, e, 1, OUTL); R(HC + h - e + 1, y, e, 1, OUTL); } else { R(HC - h, y, 1, 1, OUTL); R(HC + h, y, 1, 1, OUTL); } if (h - q4 > 8 || q4 < 0) R(HC - h + e + 1, y, y < 60 ? 4 : 2, 1, "#A9E4B3"); }
        /* two trees on top */
        [[69, 19, 5], [80, 17, 3]].forEach(([x, y, r]) => { rbox(x - 1, y - 4, 3, 6, "#C29468"); pxDisc(K, x, y - 3 - r, r + 1, OUTL); pxDisc(K, x, y - 3 - r, r, "#8FD79E"); pxDisc(K, x - 1, y - 4 - r, Math.max(1, r - 3), "#BFEBCB"); });
        [[62, 32], [127, 32], [116, 23]].forEach(([x, y], i) => { R(x - 1, y, 3, 1, "#FFFFFF"); R(x, y - 1, 1, 3, "#FFFFFF"); P(x, y, YLW); });
        if (o < 0.5) [[45, 86], [143, 98], [80, 70], [104, 90], [70, 108], [120, 60], [96, 50], [118, 116]].forEach(([x, y]) => { R(x - 1, y, 3, 1, "#FFFFFF"); R(x, y - 1, 1, 3, "#FFFFFF"); P(x, y, YLW); });
        R(0, FR + 3, SW, 14, "#8FD79E"); R(0, FR + 3, SW, 1, "#BFEBCB"); [[8, 144], [66, 146], [190, 146], [126, 145]].forEach(([x, y]) => { R(x - 1, y, 3, 1, "#FFFFFF"); R(x, y - 1, 1, 3, "#FFFFFF"); P(x, y, YLW); });
      }, (g) => {
        const A = mpl(g, L.a, { size: 18, fill: "#DCEEFF" }).g, B = mpl(g, L.b, { size: 19, fill: "#FFFFFF" }).g;
        return (t) => { if (t < X0 + 0.15) popPut(A, t, 0.3, cl(f1(t) - 20, 34, 165) * 4, 142.5 * 4); else see(A, 0); popPut(B, t, LB, 94 * 4, 30 * 4); };
      });
    },
  };

  SC.button = {
    dur: 16.8, still: 8.4,
    build(svg, api) {
      const L = { a: "step 1", b: "step 3", c: "check here first" }, CX = 104, S = 16, YB = [112, 96, 80, 64, 48], HEM = 122, TOP = 36, F = 139;
      const C1 = [1.2, 2.5, 3.7, 4.9], COL = 5.9, OPN = 8.9, C2 = [10.9, 12.5, 13.2, 13.9, 14.7];
      /* how far each button is into its hole, for the round that runs */
      const done1 = (t, i) => (i > 3 || t >= OPN ? 0 : mov(t, C1[i] - 0.45, C1[i])), done2 = (t, i) => mov(t, C2[i] - 0.4, C2[i]);
      const zip = (t) => { let z = HEM + 10; if (t < OPN) C1.forEach((c, i) => (z = lerp(z, YB[i + 1], mov(t, c - 0.45, c)))); else { z = lerp(YB[4], HEM + 10, mov(t, OPN, OPN + 0.35)); C2.forEach((c, i) => (z = lerp(z, i === 4 ? 26 : YB[i], mov(t, c - 0.4, c)))); } return z; };
      const back = (t) => 1 - cl(bk(cl((t - OPN) / 0.45)), 0, 1.15), num = (t) => [0, 1, 2, 3].reduce((q, i) => q + mov(t, C1[i] - 0.45, C1[i]), 0), hemS = (t) => S * (t < OPN ? mov(t, C1[0] - 0.45, C1[0]) : back(t)), colS = (t) => S * (t < OPN ? cl((num(t) - 1) / 3) : back(t));
      /* an open button hangs higher the nearer it is to the last closed one: the whole side is pulled up */
      const bpos = (t, i) => { const z = zip(t), gp = (y) => 11 * cl((z - y) / 20), up = t < OPN ? hemS(t) * (1 - 0.25 * Math.max(0, i - Math.max(1, num(t)))) : S * back(t), y = YB[i] - up, op = [CX + 5 + gp(y), y], d = t < OPN ? done1(t, i) : done2(t, i), to = [CX, t < OPN ? YB[i] - S : YB[i]]; return [lerp(op[0], to[0], d), lerp(op[1], to[1], d), d]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 126, "#FFF6DC", "#FFFEFA", "#F6E8C4"); pane(K, 164, 14, 30, 34); R(161, 47, 36, 3, "#DDB98D"); rbox(6, 40, 30, 4, "#DDB98D"); rbox(10, 28, 20, 12, "#D9CCFF"); R(11, 33, 18, 2, "#FFFFFF"); ell(K, CX, 142, 52, 5, "#CDE9FB"); ell(K, CX, 142, 48, 4, "#E1F3FE");
        /* the stand: a round wooden head with two ears, a pole, three feet */
        const WD = "#E3C08F", WL = "#F5DFBC"; [92, 116].forEach((x) => { pxDisc(K, x, 17, 5, OUTL); pxDisc(K, x, 17, 4, WD); pxDisc(K, x, 17, 2, WL); }); pxDisc(K, CX, 17, 12, OUTL); pxDisc(K, CX, 17, 11, WD); pxDisc(K, CX - 3, 13, 4, WL); rbox(CX - 4, 28, 9, 100, WD); R(CX - 3, 29, 2, 98, WL); rbox(CX - 20, 136, 41, 4, WD); rbox(CX - 4, 126, 9, 11, WD);
        /* the coat */
        const z = zip(t), gp = (y) => Math.round(11 * cl((z - y) / 20)), hs = Math.round(hemS(t)), cs = Math.round(colS(t)), CB = "#6C8EF5", CD = "#4F70D6", CLT = "#93ADFA", side = (y) => Math.round(lerp(22, 37, cl((y - TOP) / (HEM - TOP))));
        [[-1, 78], [1, 130]].forEach(([k, x]) => { [[OUTL, 17], [CB, 15]].forEach(([c, w]) => seg1(K, [x, 47], [x + k * 13, 96], c, w)); seg1(K, [x + k * 5, 48], [x + k * 17, 94], k < 0 ? CLT : CD, 2); rbox(x + k * 13 - 9, 98, 18, 8, "#FFFFFF"); });
        for (let y = TOP; y <= HEM; y++) { const s = side(y); R(CX - s, y, s * 2 + 1, 1, y > HEM - 2 ? OUTL : "#C9D6FF"); }
        /* the side with the buttons goes under the side with the holes */
        for (let y = TOP; y <= HEM - hs; y++) { const s = side(y), a = CX + gp(y) - 6, b = CX + s; R(a, y, b - a + 1, 1, CB); R(b - 5, y, 5, 1, CD); R(a, y, 1, 1, OUTL); R(b, y, 2, 1, OUTL); } { const y = HEM - hs, a = CX + gp(y) - 6, b = CX + side(y); rbox(a, y - 6, b - a + 2, 8, "#FFFFFF"); }
        for (let y = TOP; y <= HEM; y++) { const s = side(y), a = CX - s, b = CX - gp(y) + 7; R(a, y, b - a, 1, CB); R(a + 1, y, 4, 1, CLT); R(a - 1, y, 2, 1, OUTL); R(b, y, 1, 1, OUTL); R(b - 14, y, 1, 1, CD); } { const y = HEM, a = CX - side(y), b = CX - gp(y) + 7; rbox(a - 1, y - 6, b - a + 2, 8, "#FFFFFF"); }
        R(CX - 22, TOP, 45, 1, OUTL);
        /* the holes */
        YB.forEach((y) => { const x = CX - gp(y); rbox(x - 5, y - 3, 11, 7, "#DCE5FF"); R(x - 3, y - 1, 7, 3, OUTL); });
        /* the collar: two thick white halves */
        [[-1, 0], [1, cs]].forEach(([k, u]) => { const g = gp(TOP), x = CX + k * (12 + Math.round(g * 0.5)), y = 34 - u; [[OUTL, 1], ["#FFFFFF", 0]].forEach(([c, e]) => [-8, -3, 3, 8].forEach((q) => ell(K, x + q, y + Math.round(-k * q * -0.35), 6 + e, 6 + e, c))); [-6, 1, 7].forEach((q) => R(x + q, y + 2 + Math.round(k * q * 0.35), 3, 1, "#DCE3EE")); });
        /* the buttons */
        const BT = (x, y, c = 1) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, 6, OUTL); pxDisc(K, x, y, 5, YLW); pxDisc(K, x, y, 3, YLD); pxDisc(K, x, y, 2, YLW); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => P(x + a, y + b, OUTL)); R(x - 3, y - 4, 3, 1, "#FFF9CF"); };
        const B = YB.map((_, i) => bpos(t, i)); B.forEach(([x, y]) => BT(x, y));
        /* the ladder */
        const LX = 69; [LX - 13, LX + 11].forEach((x) => rbox(x, 74, 4, F - 73, "#DDB98D")); for (let y = 78; y < F; y += 10) rbox(LX - 11, y, 24, 4, "#F2DDBD");
        /* the agent */
        const fy = (b) => Math.min(F, b + 28), lv = t < OPN ? (() => { let f = F; [1, 2, 3].forEach((i) => (f = lerp(f, fy(YB[i] - S + 6), mov(t, C1[i - 1] + 0.1, C1[i] - 0.5)))); return lerp(f, 76, mov(t, C1[3] + 0.1, COL - 0.1)); })() : (() => { let f = lerp(76, F, mov(t, OPN + 0.1, OPN + 1)); [1, 2, 3, 4].forEach((i) => (f = lerp(f, Math.max(76, fy(YB[i])), mov(t, i === 1 ? C2[1] - 0.9 : C2[i - 1] + 0.05, C2[i] - 0.3)))); return f; })();
        const cur = t < OPN ? C1.findIndex((c, i) => t > c - 0.6 && t < c + 0.12) : C2.findIndex((c, i) => i && t > c - 0.5 && t < c + 0.12), mvg = t < COL ? [1, 2, 3].some((i) => t > C1[i - 1] + 0.1 && t < C1[i] - 0.5) : (t > OPN + 0.1 && t < OPN + 1), scr = t > COL + 0.1 && t < OPN;
        let aL, aR; if (cur >= 0) { const b = B[cur]; aR = [b[0] - 1, b[1] + 2]; } else if (scr) { aR = [B[4][0] - 6, B[4][1] + 2]; aL = [LX - 18, lv - 34 + Math.round(Math.sin(t * 10) * 1.5)]; } else if (mvg || (t > C1[3] && t < COL)) { const k = Math.floor(t * 6) % 2 ? 3 : -3; aL = [LX - 12, lv - 20 + k]; aR = [LX + 12, lv - 20 - k]; }
        robo(K, LX, lv, SK, { d: t > OPN + 0.9 && t < C2[1] - 0.9 ? 2 : 2, up: scr ? 1 : 0, unsure: scr ? 1 : 0, happy: t > C2[4] + 0.1 || (t > C2[0] && t < C2[1] - 0.9), step: ft(t, mvg, 7), aL, aR });
        /* the owner: comes in, kneels, does the first button again */
        if (t > 6.6) { const wk = mov(t, 6.6, 7.8), k1 = mov(t, OPN + 0.4, OPN + 1), kn = k1 > 0.5, x = Math.round(lerp(lerp(202, 154, wk), 131, k1)), y = kn ? 80 : F - 64 - (ft(t, wk < 1, 8) === 1 ? 1 : 0); ell(K, x + 18, F + 1, 16, 1, SHD); own(K, x, y, { rows: kn ? 25 : 32, d: -1, up: (!kn && t < OPN + 0.4) || t > C2[1] ? 1 : 0, m: t < C2[0] ? 3 : 1 }); if (kn) { rbox(x + 4, y + 49, 15, 10, "#55679A"); rbox(x + 16, y + 49, 16, 10, "#55679A"); R(x + 5, y + 50, 12, 2, "#7285BC"); rbox(x + 27, y + 53, 9, 6, "#FFFFFF"); }
          const b = B[0], r = [x + 8, y + 52]; let h = r; if (kn && t > OPN + 1) { const g = mov(t, OPN + 1, C2[0] - 0.4); h = [lerp(r[0], b[0] + 6, g), lerp(r[1], b[1] + 2, g)]; if (t > C2[0] + 0.2 && t < C2[0] + 1.3) h = [b[0] + 7 + Math.round(Math.abs(Math.sin((t - C2[0]) * 8)) * 4), b[1] + 2]; if (t > C2[0] + 1.6) { const q = mov(t, C2[0] + 1.6, C2[0] + 2); h = [lerp(b[0] + 7, r[0], q), lerp(b[1] + 2, r[1], q)]; } }
          armW(K, N, [x + 31, y + 45], [x + 33, y + 54]); armW(K, N, [x + 5, y + 45], h); }
        /* buttons jump out */
        if (t > OPN && t < OPN + 0.5) YB.slice(1).forEach((y, i) => star(K, CX - 14 + (i % 2) * 34, y - 4 - (t - OPN) * 14));
        if (t > C2[4] && t < C2[4] + 0.9) [[86, 30], [124, 28], [128, 60]].forEach(([x, y], i) => star(K, x, y - (t - C2[4]) * 5));
      }, (g) => {
        const A = mpl(g, L.a, { size: 19, fill: "#FFFFFF" }).g, B = mpl(g, L.b, { size: 19, fill: "#FFFFFF" }).g, C = mpl(g, L.c, { size: 19, fill: MNL }).g;
        return (t) => { if (t < OPN) { popPut(A, t, C1[0] + 0.1, 124 * 4, 96 * 4); popPut(B, t, COL + 0.2, 147 * 4, 24 * 4); } else { see(A, 0); see(B, 0); } popPut(C, t, C2[0] + 0.1, 109 * 4, 131 * 4); };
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
