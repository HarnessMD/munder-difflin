/* Bright coded scenes for "What is Strata?". Vanilla JS, no library.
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
  const path1 = (K, Q, c, w) => { for (let i = 1; i < Q.length; i++) seg1(K, Q[i - 1], Q[i], c, w); };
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
  /* a cast member at twice the size, corners smoothed. nod lowers the head by a few pixels */
  const giant = (K, n, x, y, nod = 0) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    const part = (j0, j1, dy) => { for (let j = j0; j < j1; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + dy + j * 2 + (k > 1 ? 1 : 0), v); });
    } };
    part(nod ? 17 : 0, 32, 0); if (nod) part(0, 18, nod);
  };
  /* the eyes: d turns them left or right, up lifts the pupils */
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const fig = (K, n, x, y, d = 0, up = 0, nod = 0) => { giant(K, n, x, y, nod); if (d) look(K, x, y + nod, d, 2, up); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const smile = (K, n, x, y) => { const m = "#9E5650"; K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, m); K.R(x + 11, y + 25, 2, 2, m); K.R(x + 23, y + 25, 2, 2, m); };
  const gasp = (K, n, x, y) => { K.R(x + 10, y + 25, 16, 7, tint(n, 8, 10)); ell(K, x + 18, y + 28, 4, 3, "#4A2E34"); K.R(x + 16, y + 30, 5, 1, "#B9838A"); };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", PYL = "#FFE08C", BLU = "#6C8EF5", BLL = "#C9D7FF", LIL2 = "#B69CFF", LLL = "#E6DEFF", SHD = "rgba(38,34,46,0.16)";
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, MI = { c: "#7FD8AE", l: "#D3F6E5" }, YE = { c: "#FFD978", l: "#FFF3CC" };
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  /* along a list of points, each reached at its own time */
  const trip = (t, Q) => { if (t <= Q[0][0]) return Q[0].slice(1); for (let i = 1; i < Q.length; i++) if (t < Q[i][0]) return mix(Q[i - 1].slice(1), Q[i].slice(1), mov(t, Q[i - 1][0], Q[i][0])); return Q[Q.length - 1].slice(1); };
  const dot2 = (K, p, c) => { pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, c); };
  /* the agent of this page: 27 wide, 41 high, 47 with its aerial. aL and aR are the points its hands hold; a hand held high goes up behind the head */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0, oh = 0, ae = 1, legs = 1 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); dot2(K, b, C.l); }, hi = (q) => q && q[1] < foot - 28;
    if (legs) [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (ae) { R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); R(cx - 1, foot - 47, 3, 3, "#FFCA54"); }
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, ae ? "#FFCA54" : C.l)); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (oh) { R(cx - 1 + d, foot - 28, 3, 4, OUTL); P(cx + d, foot - 26, "#8E949E"); } else if (unsure) { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); R(cx - 7 + d, foot - 37, 4, 1, OUTL); R(cx + 4 + d, foot - 36, 4, 1, OUTL); } else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); }
    [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  /* a bright room with its own wall and floor */
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  /* a rectangle with round corners and a dark line */
  const rrect = (K, x, y, w, h, r, fill, line = OUTL) => { const one = (x, y, w, h, r, c) => { for (let j = 0; j < h; j++) { const q = j < r ? r - j - 0.5 : j >= h - r ? j - (h - r) + 0.5 : 0, d = q ? Math.round(r - Math.sqrt(Math.max(0, r * r - q * q))) : 0; K.R(x + d, y + j, w - d * 2, 1, c); } }; one(x, y, w, h, r, line); if (fill) one(x + 1, y + 1, w - 2, h - 2, Math.max(0, r - 1), fill); };
  const cloud = (K, x, y, c = "#FFFFFF") => [[0, 0, 4], [7, -3, 6], [15, 0, 4]].forEach(([a, b, r]) => pxDisc(K, Math.round(x + a), Math.round(y + b), r, c));
  /* the robot's shoe: x, y its heel on the ground */
  const shoe = (K, x, y) => { const { R, rbox } = K; rbox(x, y - 9, 9, 8, BLU); rbox(x + 5, y - 6, 13, 5, BLU); R(x + 1, y - 5, 12, 3, BLU); R(x + 2, y - 9, 5, 2, "#3A3843"); R(x + 7, y - 6, 2, 1, "#FFFFFF"); R(x + 10, y - 5, 2, 1, "#FFFFFF"); rbox(x - 1, y - 3, 20, 3, "#FFFFFF"); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What is Strata?", (K, t) => {
        const { R, P, box, rbox } = K; hall(K, AW, AH, 112, "#EAF4FF", "#FFFDF6", "#DCEAF8"); pane(K, 262, 10, 44, 40); R(258, 50, 52, 3, "#DDB98D"); pane(K, 22, 14, 38, 34); R(18, 48, 46, 3, "#DDB98D");
        /* the desk */
        const DT = 116; box(84, DT + 5, 226, 60, "#C29468"); [140, 197, 254].forEach((x) => R(x, DT + 6, 1, 58, "#A37853")); box(76, DT, 242, 6, "#DDB98D"); R(77, DT + 1, 240, 1, "#F2DDBD");
        /* the open case with three floors */
        const X0 = 106, X1 = 214; R(98, DT - 2, 12, 2, OUTL); R(204, DT - 2, 12, 2, OUTL); rrect(K, 92, 2, 127, 113, 4, "#C6CCD8"); R(96, 3, 118, 1, "#EEF1F6"); pxDisc(K, 99, 12, 3, OUTL); pxDisc(K, 99, 12, 2, Math.sin(t * 3) > -0.3 ? "#A6F0CC" : MNT); for (let y = 24; y < 104; y += 5) R(96, y, 7, 2, "#A7AEBB");
        box(X0 - 1, 5, X1 - X0 + 2, 107, "#F6F9FE"); K.vgrad(X0, 6, X1 - X0, 34, "#FFF8E0", "#FFFDF4", 4); K.vgrad(X0, 44, X1 - X0, 34, "#EFF7FF", "#FAFDFF", 4); K.vgrad(X0, 82, X1 - X0, 29, "#EFEBFF", "#FBFAFF", 4);
        /* the way out of the cellar */
        R(X1, 84, 5, 27, "#E4DEF8"); R(X1, 83, 5, 1, OUTL); R(X1, 111, 5, 1, OUTL);
        /* top floor: a card with two fans */
        [[123, 22], [197, 22]].forEach(([x, y], i) => { pxDisc(K, x, y, 15, OUTL); pxDisc(K, x, y, 14, "#A7B4D6"); pxDisc(K, x, y, 12, "#E3EAF8"); for (let b = 0; b < 5; b++) { const a = t * 7 * (i ? -1 : 1) + (b * Math.PI * 2) / 5; for (let s = 3; s < 11; s++) { const q = a + s * 0.07; R(Math.round(x + Math.cos(q) * s) - 1, Math.round(y + Math.sin(q) * s) - 1, 3, 3, "#8FA3D8"); } } pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, "#FFFFFF"); });
        const T = clip(K, X0, 6, X1, 40), gl = 0.3 + 0.1 * Math.sin(t * 3); ell(T, 160, 24, 44, 26, `rgba(255,214,96,${gl.toFixed(2)})`); ell(T, 160, 24, 34, 22, `rgba(255,226,140,${gl.toFixed(2)})`);
        /* the floors: green boards with gold feet */
        [40, 78].forEach((y) => { box(X0 - 1, y, X1 - X0 + 2, 5, MNT); R(X0, y + 1, X1 - X0, 1, MNL); for (let x = X0 + 3; x < X1 - 3; x += 6) R(x, y + 3, 3, 1, "#FFE9A8"); });
        /* middle floor: memory sticks as books on shelves */
        const stick = (x, y, h, c) => { box(x, y - h, 5, h, c); R(x + 1, y - h + 1, 1, h - 2, "rgba(255,255,255,0.5)"); [4, 9, 14].forEach((k) => { if (k < h - 5) R(x + 2, y - h + k, 2, 3, OUTL); }); R(x + 1, y - 3, 3, 2, "#FFCA54"); };
        [[X0, 0], [X1 - 21, 1]].forEach(([x, k]) => { box(x - (k ? 0 : 1), 75, 22, 3, "#DDB98D"); [0, 1, 2, 3].forEach((i) => stick(x + i * 5, 75, [24, 27, 22, 26][(i + k * 2) % 4], [MND, "#8FC3F7", MND, LIL2][(i + k) % 4])); });
        /* the body, folded so that it fits */
        const br = Math.round(Math.sin(t * 2) * 0.6); rbox(153, 36, 15, 12, "#D9DEEA"); [39, 42, 45].forEach((y) => R(154, y, 13, 1, "#A7AEBB"));
        rrect(K, 130, 46 - br, 61, 32 + br, 9, "#8FC3F7"); R(138, 47 - br, 45, 1, "#DCEEFF"); seg1(K, [132, 66], [150, 60], "#5E93D6", 1); seg1(K, [150, 60], [171, 60], "#5E93D6", 1); seg1(K, [171, 60], [189, 66], "#5E93D6", 1); seg1(K, [134, 72], [152, 68], "#5E93D6", 1); seg1(K, [152, 68], [169, 68], "#5E93D6", 1); seg1(K, [169, 68], [187, 72], "#5E93D6", 1);
        rbox(149, 50 - br, 23, 9, "#FFFFFF"); [0, 1, 2].forEach((i) => R(152 + i * 6, 53 - br, 4, 3, i === Math.floor(t * 2) % 3 ? "#FFCA54" : ["#8FC3F7", MNT, LIL2][i])); rbox(150, 76, 21, 9, "#D9DEEA"); [79, 82].forEach((y) => R(151, y, 19, 1, "#A7AEBB"));
        /* the head and the arms, in the light */
        const bl = t % 4 > 2.6 && t % 4 < 2.75, dx = t % 4 > 1.8 && t % 4 < 3.4 ? -2 : 0; [[-1, 147, 128, 119], [1, 173, 192, 201]].forEach(([s, a, e, h]) => { const Q = [[a, 38], [e, 32], [h, 41]]; path1(K, Q, OUTL, 9); path1(K, Q, "#FFD978", 7); path1(K, Q.map((q) => [q[0], q[1] - 2]), "#FFF3CC", 1); rbox(h - 5, 37, 11, 10, "#FFF3CC"); [-2, 1].forEach((k) => R(h + k, 43, 1, 3, OUTL)); });
        rrect(K, 136, 8, 49, 31, 7, "#FFD978"); R(143, 9, 35, 1, "#FFF3CC"); [131, 184].forEach((x) => rbox(x, 18, 6, 11, "#FFCA54")); rrect(K, 141, 13, 39, 22, 5, "#FFFFFF", "#FFFFFF"); [150, 167].forEach((x) => { if (bl) R(x + dx, 22, 5, 1, OUTL); else { R(x + dx, 18, 5, 7, OUTL); R(x + dx, 18, 2, 2, "#FFFFFF"); } }); R(156 + dx, 29, 10, 2, OUTL); R(154 + dx, 27, 2, 2, OUTL); R(166 + dx, 27, 2, 2, OUTL); [145, 172].forEach((x) => R(x, 27, 4, 2, "#FFE59A"));
        /* the cellar: a drive with drawers */
        box(X0 + 2, 86, 38, 25, "#D8D0F5"); R(X0 + 3, 87, 36, 1, "#FFFFFF"); for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { box(X0 + 4 + c * 18, 89 + r * 7, 17, 6, "#F4F0FF"); R(X0 + 10 + c * 18, 91 + r * 7, 5, 2, "#8E7BC9"); }
        /* the legs go out of the cellar and over the desk */
        const wg = Math.round(Math.sin(t * 5) * 1), leg = (Q, w) => { path1(K, Q, OUTL, w + 2); path1(K, Q, "#8FC3F7", w); path1(K, Q.map((q) => [q[0], q[1] - 2]), "#DCEEFF", 1); };
        leg([[166, 106], [286, 109]], 9); pxDisc(K, 226, 108, 6, OUTL); pxDisc(K, 226, 108, 5, "#FFFFFF"); pxDisc(K, 226, 108, 2, "#A7B4D6");
        rrect(K, 148, 84, 26, 16, 5, "#8FC3F7"); leg([[168, 92], [224, 90], [246, 64], [258, 104]], 9); pxDisc(K, 246, 65, 7, OUTL); pxDisc(K, 246, 65, 6, "#FFFFFF"); pxDisc(K, 246, 65, 3, "#A7B4D6"); shoe(K, 253, DT + 2);
        /* the bare foot, toes up, and its shoe beside it */
        rbox(284, 92, 10, 23, "#DCEEFF"); [0, 1, 2].forEach((i) => rbox(283 + i * 4 + (i === 1 ? 0 : 0), 87 - (i === 1 ? wg : 0) + (i === 2 ? 1 : 0), 5, 7, "#DCEEFF")); R(286, 93, 6, 2, "#DCEEFF"); shoe(K, 298, DT);
        /* the person with the screwdriver */
        const px = 26, py = 80; R(px + 2, 143, 32, 2, SHD); fig(K, "kevin", px, py, 1, t % 4 > 2 ? 1 : 0); gasp(K, "kevin", px, py); armW(K, "kevin", [px + 5, py + 45], [px, py + 57]); const h = [69, 102 + Math.round(Math.sin(t * 4))], q = [h[0] + 6, h[1] - 22]; seg1(K, h, q, OUTL, 3); seg1(K, h, q, "#EEF1F6", 1); rbox(q[0] - 2, q[1] - 3, 5, 5, "#D5DAE3"); armW(K, "kevin", [px + 31, py + 45], h); seg1(K, [h[0] - 3, h[1] + 10], [h[0] + 2, h[1] - 8], OUTL, 8); seg1(K, [h[0] - 3, h[1] + 10], [h[0] + 2, h[1] - 8], "#FFCA54", 6); seg1(K, [h[0] - 4, h[1] + 9], [h[0] + 1, h[1] - 8], "#FFE9A8", 1); hand(K, "kevin", h);
      });
    },
  };

  /* nine small hats, x their middle, y the row they stand on */
  const CAPS = [
    (Q, x, y) => { Q.rbox(x - 4, y - 7, 9, 8, "#4B4F5E"); Q.R(x - 3, y - 2, 7, 1, "#FFCA54"); Q.R(x - 6, y, 13, 1, OUTL); },
    (Q, x, y) => { poly(Q, [[x, y - 8], [x + 5, y], [x - 5, y]], MNT); Q.R(x - 1, y - 9, 3, 2, "#FFCA54"); Q.R(x - 2, y - 3, 4, 1, "#FFFFFF"); },
    (Q, x, y) => { ell(Q, x - 1, y - 2, 7, 3, OUTL); ell(Q, x - 1, y - 2, 6, 2, BLU); Q.R(x - 1, y - 6, 2, 2, OUTL); },
    (Q, x, y) => { [[-3, -5], [3, -5], [0, -7]].forEach(([a, b]) => pxDisc(Q, x + a, y + b, 3, OUTL)); [[-3, -5], [3, -5], [0, -7]].forEach(([a, b]) => pxDisc(Q, x + a, y + b, 2, "#FFFFFF")); Q.box(x - 4, y - 4, 9, 5, "#FFFFFF"); },
    (Q, x, y) => { ell(Q, x, y - 1, 5, 5, OUTL); ell(Q, x, y - 1, 4, 4, "#A37853"); Q.R(x - 4, y - 1, 9, 1, "#5E4430"); Q.R(x - 7, y, 15, 1, OUTL); },
    (Q, x, y) => { ell(Q, x, y - 1, 6, 4, OUTL); ell(Q, x, y - 1, 5, 3, LIL2); Q.R(x - 5, y, 11, 1, LLL); Q.rbox(x - 1, y - 7, 3, 3, "#FFFFFF"); },
    (Q, x, y) => { Q.box(x - 5, y - 4, 11, 5, "#FFCA54"); [-5, 0, 5].forEach((a) => { Q.R(x + a - 1, y - 7, 3, 3, OUTL); Q.P(x + a, y - 6, "#FFE9A8"); Q.P(x + a, y - 5, "#FFCA54"); }); },
    (Q, x, y) => { ell(Q, x, y - 1, 6, 4, OUTL); ell(Q, x, y - 1, 5, 3, "#5FA651"); Q.R(x - 1, y - 1, 9, 2, OUTL); Q.R(x + 1, y - 1, 6, 1, "#A4DB90"); },
    (Q, x, y) => { ell(Q, x, y - 2, 4, 4, OUTL); ell(Q, x, y - 2, 3, 3, "#FFF0B8"); Q.R(x - 3, y - 2, 7, 1, "#8FC3F7"); Q.rbox(x - 8, y - 1, 17, 3, "#FFF0B8"); },
  ];
  /* a tiny actor: 13 wide, 15 high without its hat */
  const actor = (K, x, f, C, cap, o = {}) => { const { oh = 0, d = 0, happy = 0 } = o; x = Math.round(x); f = Math.round(f); K.R(x - 3, f - 1, 3, 1, OUTL); K.R(x + 1, f - 1, 3, 1, OUTL); K.rbox(x - 4, f - 6, 9, 5, C.c); K.rbox(x - 6, f - 15, 13, 10, C.c); K.R(x - 5, f - 13, 11, 7, "#FFFFFF"); [-3, 3].forEach((a) => { if (happy) K.R(x + a - 1 + d, f - 11, 3, 1, OUTL); else K.R(x + a + d, f - 12, 1, 3, OUTL); }); if (oh) K.R(x - 1 + d, f - 9, 3, 3, OUTL); else K.R(x - 1 + d, f - 8, 3, 1, OUTL); CAPS[cap](K, x, f - 15); };
  /* a note, x y its middle */
  const note1 = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); K.R(x + 1, y - 6, 3, 11, OUTL); K.R(x + 1, y - 6, 7, 4, OUTL); K.R(x + 5, y - 4, 3, 5, OUTL); ell(K, x - 1, y + 4, 4, 3, OUTL); ell(K, x - 1, y + 4, 3, 2, c); K.R(x + 2, y - 5, 1, 9, c); K.R(x + 2, y - 5, 5, 2, c); K.R(x + 6, y - 4, 1, 4, c); };
  const slip1 = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); K.box(x - 5, y - 6, 11, 13, c); [-3, 0, 3].forEach((a, i) => K.R(x - 3, y + a, i === 2 ? 4 : 7, 1, "#7E97CF")); };
  /* a mouse, x its middle, f its foot, h the points its paws hold */
  const mouse = (K, x, f, h1, h2, up = 0) => { const G = "#C3C8D3", D = "#A7AEBB"; path1(K, [[x + 5, f - 2], [x + 11, f - 3], [x + 14, f - 8]], OUTL, 2); ell(K, x, f - 6, 6, 6, OUTL); ell(K, x, f - 6, 5, 5, G); ell(K, x, f - 5, 3, 3, "#EEF1F6"); [h1, h2].forEach((h, i) => { if (!h) return; const a = [x + (i ? 4 : -4), f - 8], Q = h[1] < f - 20 ? [a, [x + (i ? 11 : -11), f - 15], h] : [a, h]; path1(K, Q, OUTL, 4); path1(K, Q, G, 2); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 1, "#FFFFFF"); }); [-5, 5].forEach((a) => { pxDisc(K, x + a, f - 20, 4, OUTL); pxDisc(K, x + a, f - 20, 3, G); pxDisc(K, x + a, f - 20, 1, "#F3C9D6"); }); ell(K, x, f - 15, 7, 5, OUTL); ell(K, x, f - 15, 6, 4, G); [-3, 2].forEach((a) => K.R(x + a, f - 17 - up, 2, 2, OUTL)); K.R(x - 1, f - 13, 3, 2, "#F3C9D6"); K.R(x - 5, f - 1, 4, 1, D); K.R(x + 2, f - 1, 4, 1, D); };

  SC.stage = {
    dur: 12.4, still: 11.8,
    build(svg, api) {
      const L = { card: "graphics card", ram: "RAM", ssd: "SSD" };
      const LA = 0.5, LR = 1.3, LS = 2.1, T1 = 3, N1 = 3.3, UP = 4.3, N2 = 4.6, PG = 5.4, PG2 = 6.1, SL = 6.2, SL2 = 6.6, FL = 7.2, FL2 = 8.1, T2 = 9.1, N3 = 9.4;
      const SX = [58, 74, 90, 106, 122], F1 = 54, YN = "#FFCA54", LN = "#B69CFF", SLOT = [[149, 21], [161, 21], [173, 21], [189, 21]], BC = ["sing", "sing", "sing", "slip"], CO = [SK, MI, YE, LI];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 66, "#CFE9FB", "#F6FBFF", 6); cloud(K, 10 + Math.sin(t * 0.6) * 2, 12); 
        /* the house: a frame, the waiting room, the cellar */
        box(1, 64, 198, 86, "#DDB98D"); R(2, 65, 196, 1, "#F2DDBD"); box(4, 68, 192, 37, "#FFF3D6"); for (let x = 10; x < 194; x += 10) R(x, 69, 1, 30, "#F8E5B8"); R(5, 99, 190, 5, "#EBCFA3");
        box(4, 108, 192, 41, "#EAEDF9"); for (let y = 114, k = 0; y < 146; y += 6, k++) { R(5, y, 190, 1, "#DCE1F2"); for (let x = 12 + (k % 2) * 8; x < 195; x += 16) R(x, y - 5, 1, 5, "#DCE1F2"); } R(5, 144, 190, 4, "#CFD5EA");
        /* the little stage */
        box(45, 6, 90, 60, "#C29468"); R(46, 7, 88, 1, "#DDB98D"); box(49, 11, 82, 47, "#F7FBFF"); K.vgrad(50, 12, 80, 38, "#DFF0FF", "#FFFCEE", 5); R(50, 49, 80, 8, "#EBCFA3"); R(50, 49, 80, 1, "#DDB98D");
        SX.forEach((x) => { for (let y = 16; y < 55; y++) { const w = Math.round(3 + (y - 16) * 0.13); R(x - w, y, w * 2 + 1, 1, "rgba(255,226,140,0.30)"); } });
        SX.forEach((x) => { rbox(x - 3, 12, 7, 4, "#6E7480"); R(x - 2, 15, 5, 1, "#FFE08C"); });
        [[50, 1], [124, -1]].forEach(([x, k]) => { R(x, 12, 6, 45, LIL2); [1, 4].forEach((a) => R(x + a, 12, 1, 45, "#9A7DEB")); R(k > 0 ? x + 6 : x - 1, 12, 1, 45, OUTL); });
        /* the conductor on a small stand, and the stick */
        const tap = (a) => (t > a - 0.3 && t < a + 0.35 ? Math.sin(cl((t - a + 0.3) / 0.65) * Math.PI * 2) : 0), kk = tap(T1) + tap(T2), sw = t > T1 && t < 8.2 ? Math.sin(t * 5) * 2 : t > T2 ? Math.sin(t * 5) * 2 : 0;
        box(9, 58, 27, 8, "#A37853"); R(10, 59, 25, 1, "#C29468"); R(13, 57, 19, 1, SHD); K.agent("phyllis", 13, 26, 32); { const s = [28, 47], h = [36, 42 + kk * -7 + sw]; seg1(K, s, h, OUTL, 4); seg1(K, s, h, tint("phyllis", 6, 21), 2); K.rbox(Math.round(h[0]) - 1, Math.round(h[1]) - 2, 5, 5, tint("phyllis", 8, 10)); seg1(K, [h[0] + 1, h[1] - 1], [h[0] + 5, h[1] - 11], OUTL, 2); R(Math.round(h[0] + 4), Math.round(h[1] - 13), 3, 3, "#FFFFFF"); }
        /* the actors on the stage */
        const on = (i) => (t > N1 - 0.1 && t < FL && (i === 1 || i === 3)) || (t > N3 - 0.1 && (i === 0 || i === 4));
        SX.forEach((x, i) => actor(K, x, F1 - (on(i) && Math.floor(t * 5) % 2 ? 1 : 0), CO[(i + 1) % 4], [0, 1, 6, 3, 2][i], { oh: on(i), d: t < 3 || on(i) ? 0 : t < 5.5 ? 1 : 0 }));
        /* the waiting room: two rows on long sofas, with tea and papers */
        const cup = (x, y) => { rbox(x - 3, y - 2, 6, 5, "#FFFFFF"); R(x - 2, y, 4, 1, BLU); R(x + 3, y - 1, 1, 2, OUTL); if (Math.floor(t * 2 + x) % 3) P(x - 1, y - 5, "#A9B4C8"); }, news = (x, y, c) => { box(x - 5, y - 2, 11, 6, "#FFFFFF"); R(x, y - 1, 1, 4, OUTL); R(x - 4, y, 3, 1, c); R(x + 2, y, 3, 1, c); };
        rbox(34, 80, 126, 12, "#C9B6FF"); [44, 62, 80, 98, 116, 134, 152].forEach((x, i) => { actor(K, x, 93, CO[(i * 3 + 1) % 4], [4, 8, 2, 5, 7, 1, 3][i], { d: t > UP && t < FL ? 1 : i % 2 ? 1 : -1 }); if (i % 3 === 0) cup(x + 4, 87); if (i % 3 === 1) news(x, 88, "#A9BEE8"); });
        rbox(34, 91, 126, 11, LIL2); R(36, 92, 122, 1, LLL); [53, 71, 89, 107, 125, 143].forEach((x, i) => { actor(K, x, 104, CO[(i + 2) % 4], [6, 5, 0, 8, 3, 7][i], { d: t > UP && t < FL ? 1 : i % 2 ? -1 : 0 }); if (i % 3 === 1) cup(x + 4, 99); if (i % 3 === 0) news(x, 100, "#B7DCC8"); });
        /* the one that sings from its own chair */
        const st = mov(t, UP, UP + 0.3) - mov(t, FL2, FL2 + 0.3), sg = t > N2 - 0.1 && t < FL; rbox(166, 90, 19, 13, "#7FD8AE"); R(168, 91, 15, 1, MNL); actor(K, 175, 104 - st * 5 - (sg && Math.floor(t * 5) % 2 ? 1 : 0), LI, 4, { oh: sg, happy: t > FL2 }); if (st > 0.5) R(171, 103, 9, 0, OUTL); rbox(188, 95, 6, 8, "#C29468"); cup(191, 92);
        /* the cellar: one huge open book on its stand */
        poly(K, [[84, 140], [116, 140], [124, 147], [76, 147]], "#A37853"); poly(K, [[52, 115], [148, 115], [152, 142], [48, 142]], BLU); const pageL = [[100, 119], [92, 115], [74, 113], [56, 115], [52, 138], [72, 136], [92, 138], [100, 141]], flip = (Q, k) => Q.map(([x, y]) => [100 + (100 - x) * k, y]); poly(K, pageL, "#FFFFFF"); poly(K, flip(pageL, 1), "#FFFFFF"); const lines = (k) => { for (let r = 0; r < 6; r++) { const y = 118 + r * 3; for (let i = 0; i < 8; i++) if (!(r === 5 && i > 4)) R(100 + k * (8 + i * 5) - (k < 0 ? 4 : 0), y + Math.round(Math.abs(i - 3.5) * 0.4), 4, 1, r === 0 ? "#6C8EF5" : "#B9C4DE"); } }; lines(-1); lines(1); seg1(K, [100, 119], [100, 141], "#8E9AB8", 1);
        const pg = mov(t, PG, PG2), done = t > PG2; if (pg > 0 && pg < 1) { const c = Math.cos(pg * Math.PI), s = Math.sin(pg * Math.PI) * 13; poly(K, [[100, 119], [100 + 46 * c, 115 - s], [100 + 48 * c, 138 - s], [100, 141]], "#F3F7FF"); }
        const MX = 172, up = mov(t, SL, SL2), gone = t >= FL, corner = pg < 0.35 ? [100 + 47 * Math.cos(pg * Math.PI) + 3, 128 - Math.sin(pg * Math.PI) * 13] : [lerp(147, 164, cl((pg - 0.35) / 0.5)), 132], hp = [MX, lerp(132, 118, up)]; 
        mouse(K, MX, 146, t < SL ? (t > PG - 0.5 ? mix([163, 139], corner, mov(t, PG - 0.5, PG)) : [163, 139]) : gone ? [163, 139] : [hp[0] - 7, hp[1] + 1], t > SL && !gone ? [hp[0] + 7, hp[1] + 1] : [181, 139], t > SL ? 1 : 0);
        /* the bubble that joins the four pieces */
        const all = t >= FL2; rrect(K, 142, 8, 56, 27, 6, "#FFFFFF"); poly(K, [[148, 33], [139, 42], [156, 33]], "#FFFFFF"); R(149, 32, 7, 2, "#FFFFFF"); SLOT.forEach(([x, y], i) => { if (!all) { if (i < 3) { ell(K, x - 1, y + 4, 3, 2, "#E3E8F2"); R(x + 2, y - 5, 1, 9, "#E3E8F2"); R(x + 2, y - 5, 5, 2, "#E3E8F2"); } else R(x - 4, y - 5, 9, 11, "#E9EDF5"); } });
        /* the pieces: they wait where they were made, then fly up together */
        const C = [YN, YN, LN, "#DCE8FF"], AT = [[SX[1] + 1, 27], [SX[3] + 1, 27], [176, 71], [hp[0], hp[1] - 1]], B = [N1, N1 + 0.15, N2, SL];
        [0, 1, 2, 3].forEach((i) => { const k = pop(t, B[i]); if (k <= 0) return; const f = mov(t, FL + i * 0.05, FL2), bob = f > 0 ? 0 : i < 3 ? Math.round(Math.sin(t * 6 + i)) : 0, p = qb([AT[i][0], AT[i][1] + bob], [i < 2 ? lerp(AT[i][0], SLOT[i][0], 0.6) : i < 3 ? 176 : 206, i < 2 ? 4 : i < 3 ? 40 : 74], SLOT[i], f); if (i < 3) note1(K, p[0], p[1], C[i]); else slip1(K, p[0], p[1], C[i]); });
        if (all && t < FL2 + 0.5) [[140, 5], [199, 5], [170, 3], [196, 40]].forEach(([x, y]) => R(x - 1, y, 2, 2, YN));
        if (t > N3) [0, 4].forEach((i) => note1(K, SX[i] + 1, 27 + Math.round(Math.sin(t * 6 + i)), YN));
        [[T1, 0], [T2, 0]].forEach(([a]) => { if (t > a && t < a + 0.3) [[42, 28], [45, 33], [37, 26]].forEach(([x, y]) => R(x - 1, y, 2, 2, YN)); });
      }, (g) => {
        const A = mpl(g, L.card, { size: 19, fill: PYL }).g, B = mpl(g, L.ram, { size: 19, fill: LLL }).g, C = mpl(g, L.ssd, { size: 19, fill: "#DCE8FF" }).g;
        return (t) => { popPut(A, t, LA, 360, 247); popPut(B, t, LR, 72, 344); popPut(C, t, LS, 72, 512); };
      });
    },
  };

  /* a parrot of any size. x, y is the perch under its feet, k the side it faces, s the scale, open the beak, proud a puffed chest and closed eyes */
  const parrot = (K, x, y, s, k, o = {}) => {
    const { open = 0, proud = 0, up = 0, lean: ln = 0 } = o, X = (a) => x + Math.round((a + ln) * s) * k, Y = (b) => y + Math.round((b - up) * s), Q = (L) => L.map(([a, b]) => [X(a), Y(b)]), r = (v) => Math.max(1, Math.round(v * s)), pf = proud ? 2 : 0;
    poly(K, Q([[-9, -14], [-21, 11], [-13, 17], [-3, 14], [3, -8]]), BLU); if (s > 0.7) { seg1(K, [X(-8), Y(-6)], [X(-13), Y(12)], BLL, 1); seg1(K, [X(-3), Y(-6)], [X(-6), Y(11)], BLL, 1); }
    /* the crest */
    [[[0, -64], [-9, -76], [-15, -72], [-6, -54], BLU], [[6, -64], [2, -80], [-6, -80], [-1, -62], LIL2], [[12, -63], [13, -77], [6, -80], [4, -64], BLU]].forEach(([a, b, c, d, f]) => poly(K, Q([a, b, c, d]), f));
    ell(K, X(0), Y(-26), r(17 + pf) + 1, r(23) + 1, OUTL); ell(K, X(0), Y(-26), r(17 + pf), r(23), MNT); ell(K, X(5), Y(-54), r(14) + 1, r(14) + 1, OUTL); ell(K, X(5), Y(-54), r(14), r(14), MNT); ell(K, X(2), Y(-40), r(12), r(6), MNT); ell(K, X(7 + pf / 2), Y(-25), r(9 + pf), r(16), MNL);
    if (s > 0.7) [[4, -34], [11, -32], [7, -26], [13, -24], [5, -19], [11, -16]].forEach(([a, b]) => K.R(X(a) - 1, Y(b), 3, 1, MND));
    poly(K, Q([[-15, -41], [-5, -38], [-1, -22], [-7, -8], [-18, 2], [-20, -20]]), BLU); if (s > 0.7) { seg1(K, [X(-14), Y(-34)], [X(-15), Y(-6)], BLL, 1); seg1(K, [X(-9), Y(-33)], [X(-9), Y(-13)], BLL, 1); seg1(K, [X(-17), Y(-22)], [X(-4), Y(-20)], LIL2, 1); }
    ell(K, X(10), Y(-56), r(6), r(6), "#FFFFFF"); if (proud) { const w = r(3); seg1(K, [X(10) - w, Y(-55)], [X(10), Y(-55) - Math.max(1, r(2))], OUTL, s > 0.7 ? 2 : 1); seg1(K, [X(10), Y(-55) - Math.max(1, r(2))], [X(10) + w, Y(-55)], OUTL, s > 0.7 ? 2 : 1); } else if (s > 0.7) { ell(K, X(11), Y(-56), 3, 3, OUTL); K.R(X(11) - 1, Y(-58), 2, 2, "#FFFFFF"); } else K.R(X(10) - 1, Y(-57), 2, 3, OUTL);
    if (s > 0.7) K.R(X(4) - 2, Y(-48), 5, 2, "#A9E8CB");
    poly(K, Q([[17, -49], [24, -47 + open * 5], [18, -43 + open * 5], [14, -46]]), "#E3B84E"); poly(K, Q([[16, -62], [24, -60], [29, -53], [27, -45], [23, -50], [16, -50]]), "#FFCA54");
    [-5, 4].forEach((a) => { const w = r(6); K.R(X(a) - (w >> 1), y - 1, w, r(4) + 1, OUTL); if (s > 0.7) K.R(X(a) - (w >> 1) + 1, y, w - 2, r(4) - 1, "#FFCA54"); });
  };
  /* what a parrot says: pictures only, 20 by 16 */
  const PIC = {
    fish: (K, x, y) => { poly(K, [[x + 4, y], [x + 10, y - 6], [x + 10, y + 6]], LIL2); ell(K, x - 2, y, 8, 5, OUTL); ell(K, x - 2, y, 7, 4, "#8FC3F7"); ell(K, x - 2, y + 2, 5, 1, "#DCEEFF"); K.R(x - 7, y - 2, 2, 2, OUTL); seg1(K, [x - 2, y - 3], [x - 2, y + 2], BLU, 1); K.R(x + 1, y - 2, 1, 4, BLU); },
    sun: (K, x, y) => { for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; seg1(K, [x + Math.cos(a) * 7, y + Math.sin(a) * 7], [x + Math.cos(a) * 9, y + Math.sin(a) * 9], "#E3B84E", 2); } pxDisc(K, x, y, 5, OUTL); pxDisc(K, x, y, 4, "#FFD95E"); K.R(x - 2, y - 2, 2, 2, "#FFF3CC"); },
    cup: (K, x, y) => { K.rbox(x + 4, y - 2, 6, 6, "#FFFFFF"); K.R(x + 5, y, 3, 2, "#FFFFFF"); K.rbox(x - 7, y - 4, 13, 11, MNT); K.R(x - 6, y - 3, 11, 2, "#A37853"); K.R(x - 5, y, 2, 5, MNL); [[-4, -8], [0, -9], [4, -8]].forEach(([a, b]) => K.R(x + a - 1, y + b, 1, 3, "#A9B4C8")); },
    cake: (K, x, y) => { poly(K, [[x - 9, y - 1], [x + 8, y - 6], [x + 8, y + 7], [x - 9, y + 7]], "#FFF0B8"); poly(K, [[x - 9, y - 1], [x + 8, y - 6], [x + 8, y - 2], [x - 9, y + 1]], LIL2); K.R(x - 8, y + 3, 16, 2, "#FFFFFF"); pxDisc(K, x + 3, y - 7, 2, OUTL); pxDisc(K, x + 3, y - 7, 1, BLU); },
    boot: (K, x, y) => { K.rbox(x - 6, y - 8, 9, 14, BLU); K.rbox(x - 6, y, 16, 7, BLU); K.R(x - 5, y + 1, 7, 5, BLU); K.R(x - 5, y - 7, 7, 2, "#FFFFFF"); K.R(x - 4, y - 4, 1, 7, BLL); K.R(x - 7, y + 6, 18, 2, OUTL); K.R(x - 7, y + 7, 6, 2, OUTL); },
  };

  SC.parrots = {
    dur: 11.6, still: 11,
    build(svg, api) {
      const L = { same: "same next word 89.3% of the time", big: "the original", tiny: "the Compact pack" };
      const LA = 0.4, LB = 0.9, RD = [1.6, 3.25, 4.9, 6.55], SAY = 0.5, ARM = 0.85, TK = 1.1, OFF = 1.45, TURN = 7.7, BROW = 8.1, LS = 8.8, BX = 38, TX = 99, PY = 104, A = ["fish", "sun", "cup", "cake"], B = ["fish", "sun", "cup", "boot"], ROW = [56, 69, 82, 95];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, SH, 114, "#FFF9E6", "#FFFEF8", "#F8EDCF"); pane(K, 6, 8, 26, 30); R(3, 38, 32, 3, "#DDB98D");
        /* the rug, the two perches */
        ell(K, 68, 131, 64, 9, "#E6DEFF"); ell(K, 68, 131, 58, 7, "#F1ECFF");
        [[BX, 25, 5, 15], [TX, 12, 3, 9]].forEach(([x, w, p, b]) => { R(x - b, 123, b * 2 + 1, 2, SHD); box(x - (p >> 1), PY + 4, p, 16, "#C29468"); box(x - b, 119, b * 2 + 1, 5, "#A37853"); R(x - b + 1, 120, b * 2 - 1, 1, "#C29468"); });
        const on = (i, a) => t > RD[i] + a && (i === 3 || t < RD[i] + OFF), rd = RD.reduce((n, a, i) => (t >= a ? i : n), -1), talk = (a) => (rd >= 0 && t > RD[rd] + a && t < RD[rd] + a + 0.45 ? (Math.floor((t - RD[rd] - a) * 9) % 2 ? 0.5 : 1) : 0), turn = t > TURN;
        parrot(K, BX, PY, 1, 1, { open: talk(0), up: Math.sin(t * 2.4) > 0.4 ? 1 : 0, lean: 3 * mov(t, TURN, TURN + 0.4) }); parrot(K, TX, PY, 0.46, turn ? -1 : 1, { open: talk(SAY) * 1.6, proud: turn, up: turn ? 1 : 0 });
        [[BX, 25], [TX, 12]].forEach(([x, w]) => { box(x - w, PY + 1, w * 2 + 1, 4, "#DDB98D"); R(x - w + 1, PY + 2, w * 2 - 1, 1, "#F2DDBD"); }); [-5, 4].forEach((a) => { rbox(BX + a - 3, PY - 1, 7, 5, "#FFCA54"); }); [-3, 2].forEach((a) => R(TX + a * (turn ? -1 : 1) - 1, PY, 3, 3, "#FFCA54"));
        /* the pad on its stand */
        [[166, 108, 160, 144], [190, 108, 196, 144]].forEach(([a, b, c, d]) => { seg1(K, [a, b], [c, d], OUTL, 4); seg1(K, [a, b], [c, d], "#C29468", 2); }); box(158, 38, 39, 72, "#C29468"); box(160, 42, 35, 65, "#FFFFFF"); box(160, 40, 35, 6, LIL2); [165, 173, 181, 189].forEach((x) => R(x, 38, 2, 5, OUTL));
        ROW.forEach((y, i) => { box(163, y - 5, 11, 10, "#F7F9FE"); R(178, y - 2, 13, 2, "#C9D3E8"); R(178, y + 1, 8, 2, "#DCE3F1"); if (i < 3 && t > RD[i] + TK) { const k = cl((t - RD[i] - TK) / 0.2); seg1(K, [165, y], [168, y + 3], GRN, 2); if (k > 0.5) seg1(K, [168, y + 3], [175, y - 6], GRN, 2); } });
        /* the person on the stool */
        const px = 122, py = 62, act = rd >= 0 && rd < 3 && t > RD[rd] + ARM && t < RD[rd] + OFF, brow = t > BROW, rest = [161, 116], at = (i) => [169, ROW[i] + 4];
        let h = rest; if (rd >= 0 && rd < 3) h = mix(rest, at(rd), mov(t, RD[rd] + ARM, RD[rd] + TK) - mov(t, RD[rd] + OFF, RD[rd] + OFF + 0.3));
        [px + 6, px + 25].forEach((q) => box(q, 126, 4, 18, "#C29468")); box(px + 9, 135, 17, 3, "#C29468"); R(px + 4, 144, 28, 1, SHD);
        fig(K, "jim", px, py, act ? 1 : -1, 0); box(px + 3, 123, 30, 5, "#DDB98D"); R(px + 4, 124, 28, 1, "#F2DDBD");
        if (brow) { const hr = tint("jim", 8, 2), sk = tint("jim", 8, 10); R(px + 9, py + 14, 18, 3, sk); R(px + 9, py + 15, 6, 2, hr); R(px + 20, py + 12, 6, 2, hr); }
        armW(K, "jim", [px + 5, py + 45], [px + 3, py + 58]); { const g = [h[0] + 1, h[1] - 2]; seg1(K, g, [g[0] + 3, g[1] - 6], OUTL, 4); seg1(K, g, [g[0] + 3, g[1] - 6], "#FFCA54", 2); armW(K, "jim", [px + 31, py + 45], h); }
        /* the bubbles */
        const bub = (x, y, tail, kind, a) => { const k = pop(t, a); if (k < 0.5) return; const w = Math.round(32 * Math.min(k, 1.06)), e = Math.round(26 * Math.min(k, 1.06)); rrect(K, x - (w >> 1), y - (e >> 1), w, e, 6, "#FFFFFF"); if (k < 0.95) return; poly(K, [[x + tail[0], y + 12], tail.slice(2), [x + tail[1], y + 12]], "#FFFFFF"); R(x + Math.min(tail[0], tail[1]) + 1, y + 10, Math.abs(tail[1] - tail[0]) - 1, 3, "#FFFFFF"); PIC[kind](K, x, y); };
        RD.forEach((a, i) => { if (on(i, 0)) bub(77, 21, [-10, -3, 67, 42], A[i], a); if (on(i, SAY)) bub(107, 47, [-9, -2, turn ? 97 : 102, 66], B[i], a + SAY); });
      }, (g) => {
        const S = mpl(g, L.same, { size: 20, fill: PYL }).g, O = mpl(g, L.big, { size: 19, fill: MNL }).g, C = mpl(g, L.tiny, { size: 19, fill: BLL }).g;
        return (t) => { popPut(O, t, LA, 152, 542); popPut(C, t, LB, 392, 542); popPut(S, t, LS, 594, 100); };
      });
    },
  };

  /* a piece of a sofa: x its left side, f its foot. aL and aR say which side has an arm */
  const couch = (K, x, f, w, C, aL, aR, D) => { const { R, rbox } = K; x = Math.round(x); f = Math.round(f); [x + 2, x + w - 5].forEach((a) => R(a, f - 2, 3, 2, OUTL)); rbox(x, f - 20, w, 17, C.c); R(x + 2, f - 19, w - 4, 1, C.l); const n = Math.round(w / 14); for (let i = 1; i < n; i++) R(x + Math.round((w * i) / n), f - 18, 1, 9, D); rbox(x + (aL ? 3 : 0), f - 10, w - (aL ? 3 : 0) - (aR ? 3 : 0), 7, C.l); for (let i = 1; i < n; i++) R(x + Math.round((w * i) / n), f - 9, 1, 5, D); R(x + 1, f - 5, w - 2, 2, C.c); R(x + 1, f - 5, w - 2, 1, D); [[aL, x - 1], [aR, x + w - 5]].forEach(([on, a]) => { if (on) { rbox(a, f - 14, 6, 12, C.c); R(a + 1, f - 13, 4, 1, C.l); } }); };
  /* two feet on a low stool, seen from the front */
  const feetUp = (K, x, f, C, k) => { if (k <= 0) return; const { R, rbox } = K, y = Math.round(lerp(f - 1, f - 7, k)); rbox(x - 10, f - 7, 21, 5, "#F6F1E4"); R(x - 8, f - 2, 2, 2, OUTL); R(x + 7, f - 2, 2, 2, OUTL); [x - 9, x + 1].forEach((a) => { rbox(a, y - 8, 9, 9, C.c); R(a + 2, y - 6, 5, 5, C.l); }); };
  /* a cat that looks to the side d; st is the leg that is up, sit folds the hind legs */
  const cat = (K, x, f, d, st, sit, wag) => { const { R, P } = K, G = "#6E7480", W = "#FFFFFF"; x = Math.round(x); f = Math.round(f); const X = (a, w = 1) => (d > 0 ? x + a : x - a - w + 1); const B = (a, y, w, h, c) => R(X(a, w), y, w, h, c);
    if (sit) { path1(K, [[X(-5), f - 2], [X(-9), f - 3], [X(-10) , f - 7 - wag]], OUTL, 3); path1(K, [[X(-5), f - 2], [X(-9), f - 3], [X(-10), f - 7 - wag]], G, 1); B(-5, f - 9, 10, 10, OUTL); B(-4, f - 8, 8, 8, G); B(1, f - 6, 2, 5, W); B(1, f - 1, 5, 2, OUTL); B(2, f - 1, 3, 1, W); }
    else { path1(K, [[X(-7), f - 6], [X(-10), f - 9], [X(-10), f - 13 - wag]], OUTL, 3); path1(K, [[X(-7), f - 6], [X(-10), f - 9], [X(-10), f - 13 - wag]], G, 1); B(-8, f - 8, 14, 6, OUTL); [-7, -3, 1, 4].forEach((a, i) => { const u = (i + st) % 2 ? 1 : 0; B(a - 1, f - 3, 3, 4 - u, OUTL); B(a, f - 3, 1, 3 - u, i > 1 ? W : G); }); B(-7, f - 7, 12, 4, G); }
    const hy = sit ? f - 15 : f - 13; B(2, hy, 10, 8, OUTL); B(3, hy - 2, 3, 3, OUTL); B(8, hy - 2, 3, 3, OUTL); B(4, hy - 1, 1, 2, G); B(9, hy - 1, 1, 2, G); B(3, hy + 1, 8, 6, G); B(6, hy + 4, 5, 3, W); B(5, hy + 2, 1, 2, "#FFE08C"); B(9, hy + 2, 1, 2, "#FFE08C"); B(8, hy + 4, 1, 1, OUTL); };

  SC.sofa = {
    dur: 14.6, still: 12.6,
    build(svg, api) {
      const L = { fits: "fits your card", big: "bigger than your card" };
      const A0 = 0.4, A1 = 1.3, A2 = 2.3, A3 = 2.8, A4 = 3.2, LF = 3.4, M0 = 3.9, M1 = 4.5, HD = 4.9, HD2 = 5.9, DN = 6, DN2 = 6.7, DN3 = 7.1, C1 = 7.4, C2 = 7.9, P0 = 8.5, PD = 0.6, UP = 10.2, UP2 = 10.8, ST = 11.1, LB = 10.3, K0 = 10.5;
      const X1 = 2, X2 = 102, FG = 64, FC = 106, GR = "#5FC296", W1 = 28, W2 = 36, W3 = 26;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 70, "#CFE9FB", "#F6FBFF", 6); cloud(K, 92 + Math.sin(t * 0.5) * 2, 9); 
        /* the pavement in front */
        R(0, 109, SW, 41, "#ECE6DA"); R(0, 109, SW, 1, OUTL); for (let y = 121; y < 150; y += 10) R(0, y, SW, 1, "#DAD2C1"); for (let y = 110, k = 0; y < 150; y += 10, k++) for (let x = 14 + (k % 2) * 16; x < SW; x += 32) R(x, y, 1, 10, "#DAD2C1");
        const room = (x0) => {
          box(x0, 18, 96, 91, "#F6EBD3"); poly(K, [[x0 + 4, 11], [x0 + 91, 11], [x0 + 96, 19], [x0 - 1, 19]], "#9A8FD0"); R(x0 + 5, 14, 86, 1, "#C3BAEC");
          /* living room and hall, one door way between them */
          K.vgrad(x0 + 3, 21, 90, 43, "#FFF4CF", "#FFFCEF", 4); R(x0 + 45, 21, 48, 43, "#E6F3FF"); for (let x = x0 + 8; x < x0 + 42; x += 7) R(x, 21, 1, 43, "#FBE9B4"); for (let x = x0 + 51; x < x0 + 92; x += 7) R(x, 21, 1, 43, "#D7E9F9");
          box(x0 + 6, 24, 15, 17, "#FFFFFF"); K.vgrad(x0 + 8, 26, 11, 13, "#A8DAF8", "#E8F7FF", 3); pxDisc(K, x0 + 15, 30, 2, "#FFE08C"); R(x0 + 13, 25, 1, 15, "#FFFFFF");
          box(x0 + 42, 20, 3, 14, "#F6EBD3"); box(x0 + 52, 25, 12, 12, "#FFFFFF"); R(x0 + 54, 27, 8, 8, "#CFE9D9"); poly(K, [[x0 + 54, 34], [x0 + 58, 29], [x0 + 61, 34]], MND, null); R(x0 + 72, 27, 14, 2, "#A37853"); [74, 79, 84].forEach((a) => R(x0 + a, 29, 1, 3, OUTL)); 
          /* the floor and the cellar below */
          box(x0 + 1, FG, 94, 4, "#C29468"); R(x0 + 2, FG + 1, 92, 1, "#DDB98D"); box(x0 + 2, 67, 92, FC - 66, "#E9ECF8"); for (let y = 73, k = 0; y < FC; y += 6, k++) { R(x0 + 3, y, 90, 1, "#DADFF0"); for (let x = x0 + 8 + (k % 2) * 7; x < x0 + 92; x += 14) R(x, y - 5, 1, 5, "#DADFF0"); } R(x0 + 3, FC - 3, 90, 3, "#CFD5EA"); R(x0 + 60, 68, 1, 5, OUTL); rbox(x0 + 57, 73, 7, 4, "#FFE08C");
          /* a way down at the end of the hall */
          R(x0 + 84, FG, 9, 4, "#E9ECF8"); R(x0 + 84, FG, 1, 4, OUTL); R(x0 + 92, FG, 1, 4, OUTL); };
        room(X1); room(X2); [X1 + 49, X2 + 49].forEach((x) => pxPlant(K, x, 119));
        const steps = (x0) => { for (let i = 0; i < 8; i++) { const w = 26 + i, y = FG + 3 + i * 6; box(x0 + 22 - Math.round(w / 2), y, w + 1, 7, "#E3DACB"); R(x0 + 23 - Math.round(w / 2), y + 1, w - 1, 2, "#FBF7EE"); } };
        /* the pieces of the long sofa, once they are inside */
        const PC = [[105, 146], [105 + W1, 146], [105 + W1 + W2, 146]], TO = [[X2 + 8, FG], [X2 + 47, FG], [X2 + 65, FC]], sp = [t > C1 ? -3 : 0, 0, t > C2 ? 3 : 0], wob = (i) => (i === 0 && t > C1 && t < C1 + 0.2 ? -1 : i === 2 && t > C2 && t < C2 + 0.2 ? 1 : 0);
        const pk = [0, 1, 2].map((i) => mov(t, P0 + i * PD, P0 + i * PD + 0.5)), W = [W1, W2, W3], one = (i) => { const a = [PC[i][0] + sp[i] + wob(i), PC[i][1]], k = pk[i], p = k <= 0 ? a : k >= 1 ? TO[i] : qb(a, [lerp(a[0], TO[i][0], 0.5), (i === 2 ? 74 : 26)], TO[i], k), q = t > P0 + i * PD + 0.5 && t < P0 + i * PD + 0.62 ? 1 : 0; couch(K, p[0], p[1] + q, W[i], MI, i === 0, i === 2, GR); };
        [0, 1, 2].forEach((i) => { if (pk[i] >= 1) one(i); });
        steps(X1); steps(X2);
        /* left: in at the door with the chair, down with it, feet up */
        const cx = X1 + 22, pos = trip(t, [[A0, 78, 143], [A1, cx, 143], [A2, cx, FG]]), wk = t > A0 && t < A2, sit = t >= A3, bobs = wk ? ft(t, 1) - 1 : 0;
        if (!sit) { robo(K, pos[0], pos[1] - bobs, SK, { ae: 0, step: ft(t, wk), d: t < A1 ? -2 : 0 }); const cf = t < A2 ? pos[1] - 3 - bobs : lerp(FG - 3, FG, mov(t, A2, A2 + 0.2)); couch(K, pos[0] - 13, cf, 27, YE, 1, 1, "#E3B84E"); [-1, 1].forEach((k) => dot2(K, [pos[0] + k * 14, cf - 6], SK.l)); }
        else { couch(K, cx - 13, FG, 27, YE, 1, 1, "#E3B84E"); const hop = t < A4 ? Math.sin(((t - A3) / (A4 - A3)) * Math.PI) * 2 : 0; robo(K, cx, FG - 1 - hop, SK, { ae: 0, legs: 0, happy: t > A4, aL: [cx - 13, FG - 13], aR: [cx + 13, FG - 13] }); feetUp(K, cx, FG + 1, SK, mov(t, A4, A4 + 0.3)); }
        /* the long sofa on the pavement, and the agent of the right flat */
        const c2 = X2 + 22, rp = trip(t, [[DN, c2, FG], [DN2, c2, 122], [DN3, 150, 128], [UP - 0.5, 150, 128], [UP - 0.1, c2, 122], [UP2, c2, FG]]), rw = (t > DN && t < DN3) || (t > UP - 0.5 && t < UP2), rs = t >= ST, tape = t < DN;
        if (rs) { const hop = t < ST + 0.35 ? Math.sin(((t - ST) / 0.35) * Math.PI) * 2 : 0; robo(K, c2, FG - 1 - hop, LI, { ae: 0, legs: 0, happy: 1, aL: [c2 - 12, FG - 12], aR: [c2 + 12, FG - 12] }); feetUp(K, c2, FG + 1, LI, mov(t, ST + 0.35, ST + 0.65)); }
        else { const mw = lerp(6, 17, mov(t, M0, M1)), sc = t > HD && t < HD2, puzz = t > M1 + 0.2 && t < DN2, y0 = FG - 15; let aL, aR; if (tape) { aL = [c2 - mw, y0]; aR = sc ? [c2 + 15, FG - 38 + Math.round(Math.sin(t * 14))] : [c2 + mw, y0]; } else if (t > DN3 && t < P0) { aL = [150 - 13, 122 + (t > C1 && t < C1 + 0.15 ? 2 : 0)]; aR = [150 + 13, 122 + (t > C2 && t < C2 + 0.15 ? 2 : 0)]; } else if (t >= P0 && t < UP - 0.5) { const i = Math.min(2, Math.floor((t - P0) / PD)); aL = i < 2 ? [134, 98] : undefined; aR = i > 1 ? [168, 102] : undefined; }
          robo(K, rp[0], rp[1], LI, { ae: 0, step: ft(t, rw), unsure: puzz, d: sc ? 0 : t > DN3 && t < P0 ? (t < C2 - 0.2 ? -2 : 2) : 0, happy: t > P0 && t < UP - 0.4, aL, aR });
          if (tape) { const xa = Math.round(c2 - mw), xb = Math.round(c2 + mw); if (sc) { R(xa - 2, y0, 5, 13, OUTL); R(xa - 1, y0, 3, 12, "#FFE08C"); [3, 6, 9].forEach((a) => R(xa - 1, y0 + a, 1, 1, OUTL)); dot2(K, [xa, y0], LI.l); } else { R(xa, y0 - 2, xb - xa + 1, 5, OUTL); R(xa + 1, y0 - 1, xb - xa - 1, 3, "#FFE08C"); for (let x = xa + 4; x < xb - 3; x += 3) R(x, y0 - 1, 1, (x - xa) % 2 ? 1 : 2, OUTL); [xa, xb].forEach((x) => dot2(K, [x, y0], LI.l)); } } }
        [2, 1, 0].forEach((i) => { if (pk[i] < 1) one(i); });
        [[C1, 105 + W1 - 1], [C2, 105 + W1 + W2 + 1]].forEach(([a, x]) => { if (t > a && t < a + 0.35) { const k = (t - a) * 14; [[-1, -1], [1, -1], [0, -1.6]].forEach(([p, q]) => R(Math.round(x + p * (3 + k)) - 1, Math.round(124 + q * (2 + k)), 3, 3, "#FFCA54")); } });
        /* the cat takes all three pieces for one sofa */
        if (t > K0) { const S = FG - 9, Q = [[K0, 206, 146], [K0 + 0.7, 136, 146]], walk = trip(t, [[K0, 212, 147], [K0 + 0.75, 128, 147], [K0 + 1.0, 116, S], [K0 + 1.5, 136, S], [K0 + 2.35, X2 + 80, S], [K0 + 2.7, X2 + 84, FC - 9], [K0 + 3, X2 + 80, FC - 9]]), sitc = t > K0 + 3, d = t < K0 + 0.8 ? -1 : t < K0 + 2.6 ? 1 : -1; cat(K, walk[0], walk[1], d, Math.floor(t * 9) % 2, sitc, Math.sin(t * 5) > 0 ? 1 : 0); }
      }, (g) => {
        const A = mpl(g, L.fits, { size: 19, fill: PYL }).g, B = mpl(g, L.big, { size: 19, fill: MNL }).g;
        return (t) => { popPut(A, t, LF, 200, 24); popPut(B, t, LB, 600, 24); };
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
