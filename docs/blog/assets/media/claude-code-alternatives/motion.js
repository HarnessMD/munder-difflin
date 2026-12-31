/* Bright coded scenes for "Claude Code alternatives". Vanilla JS, no library.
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
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot, coat dresses it in white, sit puts it on the floor, strain screws up its eyes */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, happy = 0, unsure = 0, step = 0, coat = 0, sit = 0, strain = 0 } = o; cx = Math.round(cx); foot = Math.round(foot); const B = coat ? "#FFFFFF" : C.c;
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, B, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, coat ? C.c : C.l); };
    if (!sit) [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); const hi = (q) => q && q[1] < foot - 28; if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, B); R(cx - 9, foot - 20, 19, 1, coat ? "#FFFFFF" : C.l);
    if (coat) { R(cx, foot - 19, 1, 14, "#C3CCDA"); [[-4, 3], [3, 4]].forEach(([a, h]) => R(cx + a - 1, foot - 20, 3, h, C.c)); R(cx + 3, foot - 13, 5, 4, "#C3CCDA"); R(cx + 4, foot - 12, 3, 2, "#EEF2F8"); }
    if (sit) [cx - 6, cx + 6].forEach((x) => { pxDisc(K, x, foot - 4, 5, OUTL); pxDisc(K, x, foot - 4, 4, C.c); pxDisc(K, x, foot - 4, 2, C.l); });
    R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); K.R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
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
  /* a small picture made of rows, cx its middle, foot its last row, sx and sy its size */
  /* a painter that bends what it paints: k the lean to the side, f the ground, so a figure can bow from the hips */
  const bowP = (K, f, k) => (Math.abs(k) < 0.02 ? K : pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) { const u = Math.max(0, f - 12 - (y + j)); K.R(x + Math.round(u * k), y + j + Math.round(u * Math.abs(k) * 0.35), w, 1, this.fillStyle); } } }));
  const spr = (K, rs, pal, cx, foot, sx = 1, sy = 1) => { const n = rs[0].length, w = Math.max(1, Math.round(n * Math.abs(sx))), h = Math.max(1, Math.round(rs.length * sy)), x0 = Math.round(cx - w / 2), y0 = Math.round(foot) - h + 1; for (let j = 0; j < h; j++) { const r = rs[Math.min(rs.length - 1, Math.floor((j + 0.5) / sy))]; for (let i = 0; i < w; i++) { let q = Math.min(n - 1, Math.floor((i + 0.5) / Math.abs(sx))); if (sx < 0) q = n - 1 - q; const c = pal[r[q]]; if (c) K.P(x0 + i, y0 + j, c); } } };
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* round shapes that belong together, with one line round all of them: [x, y, rx, ry] */
  const lump = (K, E, c) => { E.forEach(([x, y, a, b]) => ell(K, Math.round(x), Math.round(y), a + 1, b + 1, OUTL)); E.forEach(([x, y, a, b]) => ell(K, Math.round(x), Math.round(y), a, b, c)); };
  const puff = (K, x, y, r, c = "#FFFFFF") => { if (r > 0) { pxDisc(K, Math.round(x), Math.round(y), Math.round(r) + 1, "#C9CFDC"); pxDisc(K, Math.round(x), Math.round(y), Math.round(r), c); } };
  const plus = (K, x, y, c = "#6C8EF5") => { x = Math.round(x); y = Math.round(y); K.R(x, y - 2, 1, 5, c); K.R(x - 2, y, 5, 1, c); K.P(x, y, "#FFFFFF"); };
  /* the paper mask: the agent's own face, always the same size, with the string at both sides */
  const mask = (K, x, y) => {
    const { R, P, rbox } = K; x = Math.round(x); y = Math.round(y); [x - 16, x + 13].forEach((q) => rbox(q, y - 4, 4, 9, "#FFCA54")); rbox(x - 14, y - 11, 29, 22, "#FFFFFF"); rbox(x - 13, y - 10, 27, 20, SK.c, "#FFFFFF"); R(x - 12, y - 9, 25, 18, SK.c); R(x - 12, y - 9, 25, 1, SK.l); rbox(x - 10, y - 7, 21, 14, "#FFFFFF", "#FFFFFF");
    [x - 6, x + 4].forEach((q) => { R(q, y - 5, 3, 5, OUTL); P(q, y - 5, "#FFFFFF"); }); R(x - 2, y + 4, 5, 1, OUTL); P(x - 3, y + 3, OUTL); P(x + 3, y + 3, OUTL); [x - 9, x + 8].forEach((q) => R(q, y + 2, 2, 1, SK.l)); [x - 12, x + 12].forEach((q) => P(q, y - 7, OUTL));
  };
  const cord = (K, pts) => { for (let i = 0; i + 1 < pts.length; i++) seg1(K, pts[i], pts[i + 1], "#4A6FE0"); };
  /* the same painter, moved to the side */
  const slide = (K, dx, dy = 0) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x + dx, y + dy, w, h, this.fillStyle); } });
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Claude Code alternatives", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), F = 102, b1 = Math.round(br * 0.6), b2 = Math.round(Math.sin(w4 + 2) * 0.6);
        /* the painted sky of the stage, a sun, a string of flags */
        K.vgrad(0, 0, AW, 94, "#C4E8FC", "#F8FDFF", 8); for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6 + 0.26, c = Math.cos(a), s = Math.sin(a), n = Math.round(br); for (let q = 25; q < 33 + (i % 2) * 3 + n; q++) R(Math.round(167 + c * q) - 1, Math.round(44 + s * q) - 1, 2, 2, "#FFEFA6"); } pxDisc(K, 167, 44, 21, "#FFEFA6"); pxDisc(K, 167, 44, 18, "#FFF8D2");
        [[70, 78, 26, 9], [112, 88, 30, 9], [168, 90, 34, 8], [222, 88, 32, 10], [262, 90, 20, 14], [16, 92, 22, 10], [314, 92, 18, 12]].forEach(([x, y, a, b]) => ell(K, x, y, a, b, "#C6EFD0"));
        { const y0 = (x) => 5 + Math.round(6 * Math.sin(((x - 60) / 98) * Math.PI) ** 2); for (let x = 58; x < AW; x++) P(x, y0(x), "#5B6478"); for (let x = 66, i = 0; x < AW - 4; x += 15, i++) { const y = y0(x + 4); poly(K, [[x, y], [x + 8, y], [x + 4, y + 9]], [MNT, "#CDB8FF", "#FFE58A", "#8FB4F9"][i % 4]); } }
        /* the boards */
        R(0, 93, AW, 1, "#C9A878"); R(0, 94, AW, 12, "#F0DAB4"); for (let x = 11; x < AW; x += 24) R(x, 94, 1, 12, "#DDC095"); R(0, 106, AW, 1, OUTL); R(0, 107, AW, 13, "#E0C092"); R(0, 107, AW, 1, "#F7E7CB"); for (let x = 20; x < AW; x += 40) R(x, 108, 1, 12, "#C9A878"); R(0, 120, AW, 1, OUTL);
        R(0, 121, AW, 60, "#EFE3FF"); R(0, 121, AW, 3, "#D9C8F5"); for (let y = 130, k = 0; y < AH; y += 9, k++) for (let x = (k % 2) * 9 + 4; x < AW; x += 18) R(x, y, 2, 2, "#DCCBFA");
        const sh = (x, w) => ell(K, x, F + 1, w, 1, SHD);
        /* giraffe */
        ((K) => { const { R, P, box, rbox } = K, c = "#FFE9A0", q = "#B98A5C", x = 30, y = b1; ell(K, 48, F + 1, 28, 1, SHD); tube(K, [[66, 70], [71, 76], [72, 84]], 1, q); lump(K, [[72, 86, 1, 3]], "#83603F"); [[33, 0], [42, 1], [55, 1], [62, 0]].forEach(([a, k]) => { box(a - 3, 76, 7, F - 75, k ? "#EFD27C" : c); R(a - 2, F - 5, 5, 4, "#83603F"); });
          poly(K, [[24, 28], [36, 28], [42, 66], [26, 74]], c); lump(K, [[48, 72, 19, 10]], c); poly(K, [[25, 32], [35, 32], [42, 72], [28, 74]], c, null); seg1(K, [24, 32], [26, 72], OUTL);
          [[29, 41, 2, 3], [34, 49, 2, 3], [30, 57, 2, 3], [37, 62, 2, 3], [33, 70, 3, 3], [44, 71, 4, 3], [55, 69, 4, 3], [50, 78, 3, 2], [62, 76, 2, 3]].forEach(([a, b, m, n]) => ell(K, a, b, m, n, q));
          [[-6, 0], [6, 0]].forEach(([a]) => { R(x + a - 1, 5 + y, 3, 7, OUTL); R(x + a, 5 + y, 1, 7, c); pxDisc(K, x + a, 4 + y, 3, OUTL); pxDisc(K, x + a, 4 + y, 2, "#83603F"); }); [-1, 1].forEach((k) => { lump(K, [[x + k * 18, 11 + y, 5, 2]], c); R(x + k * 18 - 2, 11 + y, 5, 1, "#E8C79A"); });
          lump(K, [[x, 19 + y, 12, 13], [x, 34 + y, 8, 5]], c); ell(K, x, 36 + y, 6, 2, "#FFF6D8"); [x - 4, x + 3].forEach((a) => R(a, 35 + y, 2, 2, "#83603F")); cord(K, [[x - 12, 14 + y], [x - 7, 9 + y], [x + 7, 9 + y], [x + 12, 14 + y]]); mask(K, x, 22 + y); })(slide(K, -3));
        /* duck */
        { const x = 91, w = "#FFFFFF", y = b2; sh(95, 17); [89, 100].forEach((a) => { R(a - 1, 93, 4, 8, OUTL); R(a, 93, 2, 8, "#FFDF45"); poly(K, [[a - 6, F], [a, F - 4], [a + 6, F]], "#FFDF45"); }); poly(K, [[103, 78], [112, 68], [114, 73], [113, 82], [110, 88]], w); tube(K, spline([[x - 1, 42 + y], [x - 2, 36 + y], [x + 3, 33 + y], [x + 6, 36 + y]]), 2, w); tube(K, spline([[x - 2, 42 + y], [x - 6, 38 + y], [x - 8, 34 + y]]), 2, w);
          lump(K, [[95, 83, 16, 12], [x, 66, 7, 10], [x, 53 + y, 13, 13]], w); ell(K, 99, 85, 9, 6, "#DCE5F2"); ell(K, 99, 83, 9, 5, "#F3F6FB"); cord(K, [[x - 13, 50 + y], [x - 8, 44 + y], [x - 3, 42 + y], [x + 3, 42 + y], [x + 8, 44 + y], [x + 13, 50 + y]]); mask(K, x, 57 + y); lump(K, [[x, 71 + y, 9, 3]], "#FFDF45"); R(x - 8, 71 + y, 17, 1, "#C9A52A"); R(x - 5, 69 + y, 11, 1, "#FFF3B0"); }
        /* hedgehog */
        { const x = 140, y = 78, Q = [], c = "#A58A72"; sh(x, 20); for (let i = 0; i <= 32; i++) { const a = Math.PI * (0.83 + (i / 32) * 1.34), r = i % 2 ? 19 : 25 + (Math.round(br + 1) && i % 4 === 0 ? 1 : 0); Q.push([Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r)]); } [x - 8, x + 8].forEach((a) => lump(K, [[a, F - 2, 5, 2]], "#EAD7BC")); poly(K, Q, c); for (let i = 0; i < 15; i++) { const a = Math.PI * (0.92 + (i / 14) * 1.16); seg1(K, [x + Math.cos(a) * 17, y + Math.sin(a) * 17], [x + Math.cos(a) * 21, y + Math.sin(a) * 21], "#D9C4AC"); }
          lump(K, [[x, 87, 14, 12]], "#F4E6CF"); [-1, 1].forEach((k) => lump(K, [[x + k * 14, 91, 3, 3]], "#EAD7BC")); [-1, 1].forEach((k) => cord(K, [[x + k * 14, 69 + b1], [x + k * 21, 64]])); mask(K, x, 75 + b1); }
        /* octopus */
        { const x = 198, c = "#B69CFF", l = "#E6DEFF"; sh(x, 26); const arm = (k, p) => { const s = spline(p.map(([a, b]) => [x + k * a, b])); tube(K, s, 5, c); return s; }; [-1, 1].forEach((k) => { const u = Math.round(Math.sin(w4 + k)); arm(k, [[12, 72], [21, 78], [27, 74 + u], [26, 68 + u], [22, 68 + u]]); arm(k, [[13, 78], [22, 88], [28, 90], [29, 84 - u], [25, 83 - u]]); arm(k, [[8, 80], [13, 92], [20, 99], [27, 98], [26, 94]]); });
          lump(K, [[x, 60 + b2, 20, 19], [x, 78, 15, 7]], c); [-1, 1].forEach((k) => { const s = arm(k, [[5, 80], [5, 92], [9, 99], [14, 99], [14, 95]]); [0.35, 0.55, 0.75].forEach((q) => { const z = s[Math.floor(s.length * q)]; pxDisc(K, Math.round(z[0]), Math.round(z[1]), 1, l); }); }); ell(K, x, 78, 14, 6, c); ell(K, x - 8, 46 + b2, 5, 3, l); [-1, 1].forEach((k) => cord(K, [[x + k * 14, 57 + b2], [x + k * 19, 54 + b2]])); mask(K, x, 63 + b2); }
        /* mouse */
        { const x = 243, c = "#C3CAD6"; sh(x, 9); tube(K, spline([[248, 98], [256, 101], [260, 95], [257, 90]]), 1, "#8E96A6"); [x - 4, x + 4].forEach((a) => lump(K, [[a, F - 1, 3, 1]], "#E6DEFF")); lump(K, [[x, 95, 7, 5]], c); [-1, 1].forEach((k) => { lump(K, [[x + k * 10, 70 + b1, 6, 6]], c); ell(K, x + k * 10, 70 + b1, 3, 3, "#E6DEFF"); }); cord(K, [[x - 12, 75 + b1], [x - 5, 69 + b1], [x + 5, 69 + b1], [x + 12, 75 + b1]]); mask(K, x, 82 + b1); [-1, 1].forEach((k) => lump(K, [[x + k * 6, 93 + b1, 2, 2]], c)); }
        /* bear */
        { const x = 290, c = "#C6A582", d = "#AD8B68", l = "#EFDDC2", y = b2; sh(x, 27); [-1, 1].forEach((k) => { lump(K, [[x + k * 13, 30 + y, 6, 6]], c); ell(K, x + k * 13, 30 + y, 3, 3, l); }); lump(K, [[x, 80, 24, 20], [x, 46 + y, 19, 18]], c); ell(K, x, 83, 15, 14, l); [-1, 1].forEach((k) => { lump(K, [[x + k * 14, 98, 9, 4]], c); ell(K, x + k * 14, 98, 4, 2, l); lump(K, [[x + k * 23, 78, 5, 12]], c); R(x + k * 23 - 3, 88, 2, 1, d); R(x + k * 23 + 1, 88, 2, 1, d); }); lump(K, [[x, 60 + y, 9, 5]], l); [-1, 1].forEach((k) => cord(K, [[x + k * 14, 42 + y], [x + k * 18, 38 + y]])); mask(K, x, 48 + y); R(x - 2, 61 + y, 5, 3, "#5E4430"); }
        /* the jury table, and the real agent with its back half turned */
        { const x = 162, f = 148, C = SK; ell(K, x, 146, 58, 3, "rgba(38,34,46,0.10)"); box(112, 129, 102, 6, "#DDB98D"); R(113, 130, 100, 1, "#F2DDBD"); box(116, 134, 94, 14, "#EBCFA3");
          rbox(196, 119, 9, 11, "#EAF6FF"); R(197, 123, 7, 6, "#BFE3FA"); 
          const limb = (a, e, b) => { [[OUTL, 5], [C.c, 3]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); }, H = (b) => { pxDisc(K, b[0], b[1], 3, OUTL); pxDisc(K, b[0], b[1], 2, C.l); };
          /* the empty score card */
          const sy = b1; rbox(113, 105 + sy, 33, 25, "#FFFFFF"); R(114, 128 + sy, 31, 1, "#D9DFEA"); for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) box(117 + i * 9, 109 + j * 9 + sy, 7, 7, "#EAF6FF", "#7F8CA6");
          rbox(x - 10, f - 21, 21, 22, C.c); R(x - 9, f - 20, 19, 1, C.l); limb([x - 8, f - 15], [149, 137], [143, 128 + sy]); H([143, 128 + sy]);
          R(x + 1, f - 46, 1, 6, OUTL); pxDisc(K, x + 1, f - 47, 2, OUTL); R(x, f - 48, 3, 3, "#FFCA54");
          rbox(x - 13, f - 41, 27, 22, C.c); R(x - 12, f - 40, 25, 1, C.l); R(x - 12, f - 38, 6, 16, "#FFFFFF"); R(x - 6, f - 39, 1, 18, "#6FA9E3"); R(x - 11, f - 35 - (t % 4 > 3.7 ? -2 : 0), 3, t % 4 > 3.7 ? 1 : 5, OUTL); R(x - 12, f - 26, 3, 1, OUTL); rbox(x - 4, f - 35, 6, 10, "#FFCA54"); R(x - 3, f - 34, 4, 1, "#FFE9A0"); rbox(x + 5, f - 34, 7, 8, "#A9D2FA", "#6FA9E3"); R(x + 7, f - 32, 3, 1, "#6FA9E3"); R(x + 7, f - 30, 3, 1, "#6FA9E3");
          /* the pencil, tapping at its head */
          const pq = Math.round(Math.abs(Math.sin(w4 * 2)) * 2); limb([x + 9, f - 15], [x + 20, f - 14], [x + 21 - pq, f - 26]); seg1(K, [x + 24 - pq, f - 23], [x + 16 - pq, f - 42], OUTL, 5); seg1(K, [x + 24 - pq, f - 23], [x + 16 - pq, f - 42], "#FFDF45", 3); R(x + 14 - pq, f - 45, 4, 3, OUTL); R(x + 15 - pq, f - 44, 2, 2, "#CDB8FF"); H([x + 22 - pq, f - 27]); }
      });
    },
  };
  /* the four things the person has with them; the same pictures, small, stand on the board */
  const purse = (K, x, y) => { K.rbox(x - 7, y - 5, 15, 12, MNT); K.R(x - 6, y - 4, 13, 1, "#D3F6E5"); K.rbox(x - 6, y - 8, 13, 5, MND); pxDisc(K, x, y - 4, 3, OUTL); pxDisc(K, x, y - 4, 2, "#FFDF45"); };
  const watch = (K, x, y, r = 7) => { pxDisc(K, x, y, r, OUTL); pxDisc(K, x, y, r - 1, BLU); pxDisc(K, x, y, r - 3, "#FFFFFF"); K.R(x, y - 3, 1, 4, OUTL); K.R(x, y, 3, 1, OUTL); };
  const lock = (K, x, y) => { K.rbox(x - 4, y - 8, 9, 10, OUTL); K.R(x - 3, y - 7, 7, 8, "#C9CFDC"); K.R(x - 2, y - 5, 5, 6, OUTL); K.rbox(x - 6, y - 2, 13, 10, "#FFDF45"); K.R(x - 5, y - 1, 11, 1, "#FFF3B0"); K.R(x, y + 1, 1, 4, OUTL); K.R(x - 1, y + 1, 3, 2, OUTL); };
  const lap = (K, x, y) => { const { R, rbox } = K; rbox(x - 14, y - 19, 29, 19, "#8E98AC"); R(x - 12, y - 17, 25, 15, "#D6ECFF"); rbox(x - 16, y - 1, 33, 5, "#C9CFDC"); R(x - 15, y, 31, 1, "#EEF2F8"); };
  const radio = (K, x, y) => { const { R, rbox } = K; rbox(x - 8, y - 10, 17, 5, null); R(x - 7, y - 9, 15, 4, "#CDB8FF"); rbox(x - 13, y - 7, 27, 15, BLU); R(x - 12, y - 6, 25, 1, "#A9BFFF"); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) R(x - 10 + i * 2, y - 4 + j * 2 + (i % 2), 1, 1, "#26222E"); pxDisc(K, x + 7, y + 1, 4, OUTL); pxDisc(K, x + 7, y + 1, 3, "#FFFFFF"); pxDisc(K, x + 7, y + 1, 1, "#CDB8FF"); };
  const icon = { purse(K, x, y) { K.rbox(x - 5, y - 2, 11, 7, MNT); K.rbox(x - 4, y - 4, 9, 4, MND); K.R(x - 1, y - 2, 3, 3, "#FFDF45"); }, watch(K, x, y) { K.R(x - 1, y - 5, 3, 11, OUTL); pxDisc(K, x, y, 4, OUTL); pxDisc(K, x, y, 3, "#FFFFFF"); K.R(x, y - 2, 1, 3, OUTL); K.R(x, y, 2, 1, OUTL); }, lock(K, x, y) { K.rbox(x - 3, y - 5, 7, 6, "#FFFFFF"); K.rbox(x - 4, y - 1, 9, 6, "#FFDF45"); K.R(x, y + 1, 1, 2, OUTL); }, radio(K, x, y) { K.rbox(x - 6, y - 3, 13, 8, BLU); K.R(x - 4, y - 1, 3, 3, "#A9BFFF"); K.R(x + 1, y - 1, 4, 4, OUTL); K.R(x + 2, y, 2, 2, "#FFFFFF"); } };
  SC.checkup = {
    dur: 16.2, still: 11,
    build(svg, api) {
      const L = { a: "cost", b: "limits", c: "licence", d: "models" }, SE = 88, CX = 100;
      const T1 = 1.1, T2 = 2.7, T3 = 5, T4 = 6.6, SW1 = 11.75;
      const AX = (t) => (t < 1.7 ? 38 : t < 3.3 ? lerp(38, 22, mov(t, 1.7, 2.1)) : t < 5.6 ? lerp(22, 170, mov(t, 3.3, 4.4)) : t < 8.1 ? lerp(170, 153, mov(t, 5.6, 6)) : t < 11 ? lerp(153, 28, mov(t, 8.1, 9.2)) : lerp(28, 58, mov(t, 13.3, 13.9)));
      /* the hop off the couch and back, the last hop down and the walk to the door */
      const body = (t) => { const h = run1(t, T4 + 0.08, T4 + 0.5), h2 = run1(t, T4 + 0.68, T4 + 1.15); let y = 0; if (h > 0 && h < 1) y = -9 * Math.sin(h * Math.PI) + 17 * h * h; else if (h >= 1 && h2 <= 0) y = 17; else if (h2 > 0 && h2 < 1) y = 17 * (1 - h2) - 10 * Math.sin(h2 * Math.PI); const e = run1(t, SW1, SW1 + 0.5); if (e > 0) y = e < 1 ? -12 * Math.sin(e * Math.PI) + 17 * e * e : 17; const w = mov(t, 12.4, 13.7), st = t > 12.4 && t < 13.7; if (w > 0) y = 17 - 3 * w - (st ? Math.abs(Math.sin((t - 12.4) * 9.7)) * 2 : 0); return { x: CX + w * 60, y: Math.round(y), w, st }; };
      const kick = (t, a) => { const u = t - a; return u < 0 || u > 1.1 ? 0 : 1.1 * Math.sin(Math.min(1, u / 0.18) * Math.PI / 2) * Math.max(0, 1 - Math.max(0, u - 0.3) / 0.8) * (u > 0.3 ? Math.cos((u - 0.3) * 3) : 1); };
      const guy = (K, n, t) => {
        const { R, rbox } = K, q = body(t), cx = Math.round(q.x), S = SE + q.y, x = cx - 18, y = S - 56, pc = tint(n, 5, 29), hop = q.y !== 0 && t < SW1, idle = t < SW1 ? Math.sin(t * 3.2) * 0.1 : 0, dw = Math.round(q.w * 12), up = Math.max(0, Math.min(run1(t, T3 + 0.05, T3 + 0.25), 1 - run1(t, T3 + 0.8, T3 + 1.05)));
        /* legs that hang, kick, and at last walk */
        const legs = [[-1, idle + kick(t, T2 + 0.06)], [1, idle * -1 + kick(t, T1 + 0.06)]]; legs.forEach(([k, a], i) => { const kx = cx + k * 8, ky = S + 5, st = q.st ? Math.max(0, Math.sin((t - 12.4) * 9.7 + i * Math.PI)) * 5 : 0, e = [kx + k * Math.sin(a) * 23, ky + Math.cos(a) * 23 - st]; seg1(K, [kx, ky], e, OUTL, 11); seg1(K, [kx, ky], e, pc, 9); const s = [e[0] + k * Math.sin(a) * 6, e[1] + Math.cos(a) * 6]; rr(K, s, 13, 8, -k * a, 3, "#6C5A4A"); });
        lap(K, cx + 33 - dw, S + 1); lock(K, cx + 35 - Math.round(dw * 0.7), S - 11);
        giant(K, n, x, y, 28); [-1, 1].forEach((k) => rbox(cx + k * 8 - 7 - (k < 0 ? 1 : 0), S - 4, 15, 13, pc)); 
        R(cx - 15, S - 6, 31, 3, OUTL); R(cx - 14, S - 5, 29, 1, "#C29468"); 
        const lk = t < T1 - 0.4 ? -1 : t < 3.4 ? -1 : t < T3 - 0.4 ? 0 : t < 8.4 ? 1 : t < 10.2 ? -1 : t < SW1 ? 0 : 1; if (lk) look(K, x, y, lk, 2, 0); if (t > 10.9) smile(K, n, x, y); if (up > 0.3) { R(cx - 6, y + 25, 14, 8, tint(n, 8, 10)); rbox(cx - 3, y + 26, 7, 6, "#7A4A44"); }
        purse(K, cx - 18, S + 3); radio(K, cx + 8, S + 2);
        /* the arm with the watch */
        const sL = [x + 5, y + 45], sR = [x + 31, y + 45], rd = mov(t, 12, 12.4);
        let hL = [cx - 48, S - 9 - (t < SW1 ? q.y : 0)], eL = [cx - 28, S - 4 - (t < SW1 ? q.y / 2 : 0)]; if (up > 0) { const ux = cl(up * 1.8), uy = cl((up - 0.2) / 0.8); hL = [lerp(hL[0], cx - 26, ux), lerp(hL[1], S - 43, uy)]; eL = [lerp(eL[0], cx - 26, ux), lerp(eL[1], S - 18, uy)]; } hL = [lerp(hL[0], cx - 34, rd), lerp(hL[1], S - 16, rd)]; eL = [lerp(eL[0], cx - 27, rd), lerp(eL[1], S - 2, rd)];
        arm2(K, n, sL, eL, hL); { const z = [lerp(eL[0], hL[0], 0.6), lerp(eL[1], hL[1], 0.6)]; watch(K, Math.round(z[0]), Math.round(z[1])); }
        /* the arm over the laptop */
        let hR = [cx + 23 - dw * 0.5, S], eR = [cx + 20, S - 6]; if (up > 0) { hR = [lerp(hR[0], cx + 37, up), lerp(hR[1], S - 44, up)]; eR = [lerp(eR[0], cx + 27, up), lerp(eR[1], S - 18, up)]; } arm2(K, n, sR, eR, hR);
        return { hL, S, cx, rd };
      };
      const hammer = (K, h, a) => { const c = Math.cos(a), s = Math.sin(a), e = [h[0] + c * 14, h[1] + s * 14]; seg1(K, h, e, OUTL, 4); seg1(K, h, e, "#DDB98D", 2); rr(K, e, 8, 15, a, 3, "#CDB8FF"); rr(K, e, 4, 11, a, 1, "#E6DEFF", null); };
      const slip = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.box(x - 6, y - 8, 13, 16, "#FFFFFF"); K.R(x - 4, y - 2, 9, 3, BLU); };
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K, n = "phyllis"; hall(K, SW, SH, 114, "#E9F7F0", "#FBFFFD", "#D6EFE3");
        /* the board with the four pictures */
        box(3, 5, 46, 53, "#C29468"); box(5, 7, 42, 49, "#FFFFFF"); ["purse", "watch", "lock", "radio"].forEach((k, i) => { icon[k](K, 14, 13 + i * 12); if (i) R(8, 7 + i * 12, 36, 1, "#E4EAF4"); });
        /* the door */
        { const o = mov(t, 12, 12.5); box(148, 34, 50, 81, "#FFFFFF"); box(151, 37, 44, 78, "#BFE6FB"); K.vgrad(152, 38, 42, 52, "#BFE6FB", "#F7FDFF", 6); R(152, 90, 42, 24, "#C9F0C6"); for (let i = 0; i < 7; i++) pxDisc(clip(K, 152, 38, 194, 114), 153 + i * 7, 90, 4, "#A5DDB4"); poly(K, [[164, 114], [180, 114], [176, 92], [170, 92]], "#F6E6BE", null); if (o < 1) { const w = Math.max(3, Math.round(43 * (1 - o))), x0 = 195 - w; box(x0, 37, w, 78, "#CDB8FF"); if (w > 24) { const D = clip(K, x0 + 1, 38, 194, 114); [[5, 44, 14, 26], [24, 44, 14, 26], [5, 78, 14, 28], [24, 78, 14, 28]].forEach(([a, y, w2, h], i) => { D.R(x0 + a, y, w2, h, "#B69CFF"); D.R(x0 + a + 1, y + 1, w2 - 1, h - 1, i < 2 ? "#EAF6FF" : "#DCCBFA"); }); pxDisc(D, x0 + 5, 75, 2, OUTL); pxDisc(D, x0 + 5, 75, 1, "#FFDF45"); } } }
        /* the high couch */
        ell(K, 100, 138, 44, 2, SHD); [66, 129].forEach((x) => { box(x, 100, 5, 38, "#C29468"); R(x + 1, 101, 1, 36, "#E3C193"); }); box(68, 122, 64, 3, "#C29468"); rbox(60, SE + 1, 80, 12, "#8FD9F0"); R(61, SE + 2, 78, 2, "#D3F2FB"); for (let x = 73; x < 138; x += 13) R(x, SE + 5, 1, 7, "#6FBCD6"); 
        const q = body(t); ell(K, Math.round(q.x), 138, q.y > 5 ? 17 : 10, 2, SHD);
        const g = guy(K, n, t);
        /* the slip, once it is in the person's hand */
        const give = mov(t, 9.6, 10), a = AX(t), f = 148, wk = (t > 1.7 && t < 2.1) || (t > 3.3 && t < 4.4) || (t > 5.6 && t < 6) || (t > 8.1 && t < 9.2) || (t > 13.3 && t < 13.9);
        if (t >= 10) { slip(K, g.hL[0] - 5 + g.rd * 4, g.hL[1] + lerp(9, -9, g.rd)); hand(K, n, g.hL); }
        /* the agent in the white coat */
        ell(K, Math.round(a), f, 14, 1, SHD); const nod = t > 7.75 && t < 8.1 ? 1 : 0;
        let o = { coat: 1, step: ft(t, wk, 9), d: t < 3.4 ? 3 : t < 4.4 ? 3 : t < 8.1 ? -3 : t < 9.2 ? -3 : 3, up: t > 0.3 && t < 7.6 ? 1 : t > 9.4 ? 1 : 0, happy: nod || t > 10.1 ? 1 : 0 }, ham = null;
        const hit = (T, rest, at, aim, tilt) => { const u = t - T; if (u < -0.5 || u > 0.45) return; const k = u < -0.12 ? cl((u + 0.5) / 0.3) : 1, s = u < -0.12 ? 1 : u < 0 ? 1 - (u + 0.12) / 0.12 : cl((u - 0.04) / 0.3); ham = { h: [lerp(rest[0], at[0], k), lerp(rest[1], at[1], k)], a: aim + tilt * s }; };
        const L0 = [a + 17, f - 15], R0 = [a - 17, f - 15]; hit(T1, L0, [61, 107], -0.72, -0.45); hit(T2, L0, [42, 96], -0.62, -0.8); hit(T3, R0, [154, 98], -2.35, 0.85); hit(T4, R0, [131, 109], -2.5, 0.9);
        const pad = t > 8.1 && t < 9.65, tr = mov(t, 9.25, 9.65), SP = [lerp(a - 1, a + 22, tr), lerp(f - 12, f - 22, tr)];
        if (!ham && t < 7.9) { const rt = t < 3.85; ham = { h: rt ? L0 : R0, a: rt ? -1.1 : -2.04, idle: 1 }; }
        const right = ham && ham.h[0] > a; if (ham) o[right ? "aR" : "aL"] = ham.h;
        const wr = pad && t < 9.2 ? Math.round(Math.sin(t * 22) * 2) : 0; if (pad) { o.aL = [a - 10, f - 10]; o.aR = t < 9.25 ? [a + 7 + wr, f - 14] : [SP[0] - 2, SP[1] + 8]; } if (t >= 9.65 && t < 10.35) o.aR = [lerp(a + 20, g.hL[0] - 8, give), lerp(f - 14, g.hL[1] + 20, give)]; if (t > 13.9) o.aR = [a + 17 + Math.round(Math.sin(t * 8) * 2), f - 34];
        robo(K, a, f + nod, SK, o);
        if (ham) { hammer(K, ham.h, ham.a); pxDisc(K, Math.round(ham.h[0]), Math.round(ham.h[1]), 3, OUTL); pxDisc(K, Math.round(ham.h[0]), Math.round(ham.h[1]), 2, SK.c); }
        if (pad) { const px = Math.round(a) - 1, py = f - 12; K.box(px - 8, py - 6, 16, 15, "#FFE58A"); if (t < 9.3) { K.box(px - 6, py - 8, 13, 16, "#FFFFFF"); K.R(px - 4, py - 2, Math.round(9 * run1(t, 8.3, 9.15)), 3, BLU); } else slip(K, SP[0], SP[1]); if (t < 9.25) { const h = [a + 7 + wr, f - 12]; seg1(K, [h[0] - 5, h[1] + 1], [h[0] + 4, h[1] - 8], OUTL, 3); seg1(K, [h[0] - 5, h[1] + 1], [h[0] + 4, h[1] - 8], "#FFDF45", 1); } [[a - 10, f - 10], o.aR].forEach((h) => { pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.c); }); }
        if (t >= 9.65 && t < 10) { const h = o.aR; slip(K, h[0] + 2, h[1] - 8); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, SK.c); }
        /* the soft taps */
        [[T1, 74, 90], [T2, 57, 74], [T3, 143, 84], [T4, 119, 96]].forEach(([T, x, y]) => { const u = t - T; if (u >= 0 && u < 0.4) [[-9, -7], [0, -12], [9, -7]].forEach(([b, c]) => plus(K, x + b * (1 + u), y + c * (1 + u))); });
      }, (g) => {
        const o = (fill) => ({ size: 18, fill }), P = [[L.a, "#BFF0D8", T1 + 0.5, 60, 101], [L.b, "#CFE0FF", T2 + 0.3, 54, 64], [L.c, "#FFEFA6", T3 + 1, 133, 59], [L.d, "#E6DEFF", T4 + 1.2, 126, 104]].map(([s, c, a, x, y], i) => [mpl(g, s, o(c)).g, mpl(g, s, o(c)).g, a, x, y, i]);
        return (t) => P.forEach(([A, B, a, x, y, i]) => { const s = SW1 + 0.1 + i * 0.12, k = 1 - cl((t - s) / 0.2); if (k >= 1) popPut(A, t, a, x * 4, y * 4); else { see(A, k > 0 ? 1 : 0); put(A, x * 4, y * 4, k || 0.01, k || 0.01); } popPut(B, t, s + 0.15, 33.5 * 4, (13 + i * 12) * 4); });
      });
    },
  };
  /* the hermit crab: cl and cr are the points its two claws hold, run moves its many legs, look turns its eyes, up lifts them */
  const CLAW = ["..oo...oo..", ".ollo.olbo.", ".olbo.obbo.", ".obbo.obbo.", ".obbbobbbo.", ".obbbbbbbo.", ".obbbbbbbo.", "..obbbbbo..", "...ooooo..."], CP = { o: OUTL, b: SK.c, l: SK.l };
  const crab = (K, x, f, o = {}) => {
    const { R, P } = K, { look: d = 0, up = 0, cl: A, cr: B, run = -1, happy = 0, sad = 0, tail = -1 } = o; x = Math.round(x); f = Math.round(f);
    if (tail) { lump(K, [[x + tail * 11, f - 9, 6, 5], [x + tail * 16, f - 8, 3, 3]], "#DCEEFF"); R(x + tail * 12, f - 12, 1, 7, "#A9D2FA"); }
    const pinch = (k, to) => { const a = [x + k * 10, f - 11], b = to || [x + k * 17, f - 15]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, SK.c, 3); spr(K, CLAW, CP, Math.round(b[0]), Math.round(b[1]) + 2, k); };
    [-1, 1].forEach((k) => [0, 1, 2].forEach((i) => { const u = run < 0 ? 0 : Math.round(Math.max(0, Math.sin(run * 30 + i * 2.1 + k)) * 3), kx = x + k * (10 + i * 3), a = [x + k * (6 + i), f - 6], b = [kx, f - 8 + i - u], c = [kx + k * 2, f - u]; [[OUTL, 3], [SK.c, 1]].forEach(([c0, w]) => { seg1(K, a, b, c0, w); seg1(K, b, c, c0, w); }); }));
    lump(K, [[x, f - 9, 12, 7]], SK.c); ell(K, x, f - 13, 8, 1, SK.l); [-1, 1].forEach((k) => { const ex = x + k * 5, ey = f - 23 - up; R(ex - 1, ey, 3, 9 + up, OUTL); R(ex, ey, 1, 9 + up, SK.c); pxDisc(K, ex, ey, 4, OUTL); pxDisc(K, ex, ey, 3, "#FFFFFF"); if (happy) { P(ex - 1, ey, OUTL); P(ex, ey - 1, OUTL); P(ex + 1, ey, OUTL); } else R(ex - 1 + d, ey - 1, 2, 3, OUTL); });
    if (sad) { R(x - 1, f - 9, 3, 1, OUTL); P(x - 2, f - 8, OUTL); P(x + 2, f - 8, OUTL); } else { R(x - 2, f - 8, 5, 1, OUTL); P(x - 3, f - 9, OUTL); P(x + 3, f - 9, OUTL); } [x - 8, x + 7].forEach((q) => R(q, f - 9, 2, 1, SK.l));
    pinch(-1, A); pinch(1, B);
  };
  /* its three things */
  const roll = (K, x, y) => { const { R, rbox } = K; x = Math.round(x); y = Math.round(y); K.box(x - 7, y - 6, 15, 13, "#FFFFFF"); [[-3, 9], [0, 11], [3, 7]].forEach(([a, w]) => R(x - 5, y + a, w, 1, "#6C8EF5")); [-9, 5].forEach((a) => { rbox(x - 9, y + a, 19, 5, "#EAF6FF"); R(x - 8, y + a + 3, 17, 1, "#C3D6EC"); }); };
  const tools = (K, x, y) => { const { R, rbox } = K; x = Math.round(x); y = Math.round(y); rbox(x - 4, y - 8, 9, 5, "#FFFFFF"); R(x - 2, y - 6, 5, 3, "#FFFFFF"); rbox(x - 9, y - 4, 19, 11, "#FFDF45"); R(x - 8, y - 3, 17, 1, "#FFF3B0"); R(x - 8, y + 0, 17, 1, OUTL); rbox(x - 2, y - 1, 5, 4, "#C9CFDC"); };
  const plugs = (K, x, y) => { const { R, rbox } = K; x = Math.round(x); y = Math.round(y); [[-7, "#B69CFF", -3], [7, BLU, -3], [0, MND, -5]].forEach(([a, c, b]) => { const P0 = spline([[x, y + 9], [x + a * 0.6, y + 5], [x + a, y + b + 3]]); [[OUTL, 4], [c, 2]].forEach(([k, w]) => P0.forEach((q, i) => { if (i) seg1(K, P0[i - 1], q, k, w); })); [-1, 1].forEach((k) => R(x + a + k, y + b - 5, 1, 4, OUTL)); rbox(x + a - 3, y + b - 2, 7, 6, c); R(x + a - 2, y + b - 1, 5, 1, "#FFFFFF"); }); rbox(x - 3, y + 6, 7, 4, "#FFFFFF"); };
  const THING = [roll, tools, plugs];
  const oldShell = (K, x, f) => { const { R } = K;
    ell(K, x, f, 23, 2, SHD); lump(K, [[x, f - 16, 20, 15], [x + 5, f - 10, 17, 9]], "#CDB8FF"); poly(K, [[x - 19, f - 22], [x - 21, f - 36], [x - 6, f - 30]], "#CDB8FF"); lump(K, [[x - 1, f - 17, 18, 14]], "#CDB8FF"); ell(K, x + 5, f - 9, 16, 7, "#CDB8FF"); R(x - 17, f - 25, 6, 8, "#CDB8FF"); ell(K, x - 5, f - 26, 6, 2, "#EFE8FF");
    [[-15, -29, -10, -32], [-18, -17, -5, -30], [-14, -7, 4, -29]].forEach(([a, b, c, d]) => seg1(K, [x + a, f + b], [x + c, f + d], "#9F84E8", 2)); ell(K, x + 13, f - 10, 9, 10, OUTL); ell(K, x + 13, f - 10, 8, 9, "#5C4B8A"); ell(K, x + 14, f - 8, 6, 7, "#46386E");
  };
  const NI = [[112, 85], [134, 74], [151, 91]], DX = 108, NF = 128;
  const newShell = (K, open, card, bar) => {
    const { R, box, rbox } = K, cx = 130, cy = 94; ell(K, cx - 2, NF, 38, 2, SHD); poly(K, [[cx + 10, cy - 30], [cx + 31, cy - 46], [cx + 26, cy - 18]], MNT); seg1(K, [cx + 20, cy - 36], [cx + 27, cy - 30], MND, 2); lump(K, [[cx, cy, 33, 33], [DX, 111, 17, 16], [cx + 4, 116, 26, 11]], MNT); ell(K, cx + 18, cy - 24, 5, 4, MNT);
    ell(K, cx + 3, 118, 24, 8, MND); ell(K, cx, cy, 31, 26, MNT); ell(K, DX, 110, 15, 14, MNT); { const S = []; for (let i = 0; i <= 40; i++) { const a = 0.5 - i * 0.24, r = 13 - i * 0.3; S.push([cx + 7 + Math.cos(a) * r * 1.1, 108 + Math.sin(a) * r]); } S.forEach((q, i) => { if (i) seg1(K, S[i - 1], q, MND, 2); }); seg1(K, S[0], [cx + 27, 104], MND, 2); } ell(K, cx - 16, cy - 24, 5, 1, "#D3F6E5");
    NI.forEach(([x, y]) => { pxDisc(K, x, y, 12, OUTL); pxDisc(K, x, y, 11, "#FFFFFF"); pxDisc(K, x, y, 10, "#EAF6FF"); });
    /* the door */
    const D = clip(K, DX - 9, 100, DX + 10, NF + 1); ell(K, DX, 109, 10, 10, OUTL); R(DX - 10, 109, 21, 20, OUTL); ell(K, DX, 109, 8, 8, "#FFF3CC"); R(DX - 8, 109, 17, 19, "#FFF3CC"); if (open > 0) { R(DX - 8, 122, 17, 6, "#FFE58A"); }
    if (open < 1) { const w = Math.max(3, Math.round(17 * (1 - open))), Q = clip(D, DX + 9 - w, 100, DX + 9, NF); ell(Q, DX, 109, 8, 8, "#FFFFFF"); Q.R(DX - 8, 109, 17, 19, "#FFFFFF"); Q.R(DX + 9 - w, 100, 1, 28, "#C3CCDA"); if (w > 10) { pxDisc(Q, DX - 3, 115, 4, OUTL); pxDisc(Q, DX - 3, 115, 3, "#FFDF45"); Q.R(DX - 3, 114, 1, 2, OUTL); Q.R(DX - 3, 115, 1, 3, OUTL); } }
    /* the card that slides out beside it */
    if (card > 0) { const w = Math.round(20 * card), x0 = DX - 11 - w; rbox(x0, 100, w + 1, 13, "#FFFFFF"); if (card >= 1) { R(x0 + 3, 109, 14, 1, "#A9B4C6"); if (bar > 0) R(x0 + 3, 104, Math.round(13 * bar), 4, BLU); } }
  };
  SC.crab = {
    dur: 16, still: 14.6,
    build(svg, api) {
      const L = ["instructions", "skills", "MCP servers", "sign in again"], F = 128, X0 = 58, X1 = 82, G0 = [1.9, 3.7, 5.5], KT = 7.6, WR = 10.3, OP = 11.9;
      /* each trip: reach into the old shell, run, lift, run back */
      const at = (t) => { if (t < 1.7) return lerp(34, X0, mov(t, 1, 1.6)); for (const g of G0) { if (t < g + 0.35) return X0; if (t < g + 0.75) return lerp(X0, X1, mov(t, g + 0.35, g + 0.75)); if (t < g + 1.3) return X1; if (g !== G0[2] && t < g + 1.75) return lerp(X1, X0, mov(t, g + 1.3, g + 1.75)); if (g !== G0[2] && t < g + 1.8) return X0; } if (t < KT + 0.4) return X1; if (t < 9.4) return X1; return lerp(X1, 62, mov(t, 9.5, 9.9)); };
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K; K.vgrad(0, 0, SW, 108, "#D9F1FD", "#FBFEFF", 7); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 104, "#CDE8F7"); pane(K, 12, 14, 46, 38); R(9, 52, 52, 3, "#DDB98D"); R(0, 103, SW, 5, "#FFFFFF"); R(0, 108, SW, 1, "#D8C7A4");
        /* the sand */
        R(0, 109, SW, 41, "#F8E8BE"); [[20, 109, 34], [96, 109, 40], [182, 109, 30]].forEach(([x, y, w]) => ell(K, x, y, w, 3, "#F8E8BE")); for (let i = 0; i < 70; i++) { const x = (i * 53) % 200, y = 112 + ((i * 29) % 37); R(x, y, 1 + (i % 2), 1, i % 3 ? "#EBD49A" : "#FFF8E0"); }
        /* a plant in a pot */
        R(184, 116, 3, 12, OUTL); R(185, 116, 1, 12, "#83603F"); box(179, 126, 14, 14, "#FFFFFF"); R(180, 128, 12, 2, "#CDB8FF"); [[185, 111, 6], [180, 116, 4], [191, 116, 4]].forEach(([x, y, a]) => pxDisc(K, x, y, a + 1, OUTL)); [[185, 111, 6], [180, 116, 4], [191, 116, 4]].forEach(([x, y, a]) => pxDisc(K, x, y, a, "#8FD46A")); ell(K, 185, 116, 4, 2, "#8FD46A"); pxDisc(K, 183, 109, 2, "#C9F0A8");
        const x = at(t), out = mov(t, 1, 1.5), op = mov(t, OP, OP + 0.4), cd = mov(t, 9.7, 10), bar = run1(t, WR, WR + 1.2);
        newShell(K, op, cd, bar); NI.forEach(([nx, ny], i) => { if (t >= G0[i] + 1.25) THING[i](K, nx, ny + (i === 1 ? 1 : 0)); });
        oldShell(K, 24, F);
        /* first it only looks out */
        if (t < 1) { const k = mov(t, 0.1, 0.4), Q = clip(K, 28, 96, 60, F - 1), d = t > 0.6 ? 1 : 0; [-1, 1].forEach((s) => { const ex = 38 + s * 5, ey = Math.round(lerp(F - 4, F - 18, k)); Q.R(ex - 1, ey, 3, 14, OUTL); Q.R(ex, ey, 1, 14, SK.c); pxDisc(Q, ex, ey, 4, OUTL); pxDisc(Q, ex, ey, 3, "#FFFFFF"); Q.R(ex - 1 + d, ey - 1, 2, 3, OUTL); }); if (k > 0.8) { lump(Q, [[38, F - 3, 9, 5]], SK.c); spr(K, CLAW, CP, 47, F - 2, 1); } return; }
        const carry = G0.findIndex((g) => t >= g && t < g + 1.25), g = carry < 0 ? 0 : G0[carry], back = G0.some((q, i) => i < 2 && t >= q + 1.3 && t < q + 1.75), going = G0.some((q) => t >= q + 0.35 && t < q + 0.75), moving = back || going || (t > 1 && t < 1.6) || (t > 9.5 && t < 9.9), hop = out < 1 ? -8 * Math.sin(out * Math.PI) : 0, y = F + hop, o = { run: moving ? t : -1, look: back ? -1 : 1, tail: -1 };
        let th = null;
        if (carry >= 0) { const up = mov(t, g + 0.02, g + 0.3), put1 = mov(t, g + 0.8, g + 1.22), c = [lerp(42, x, up), lerp(F - 12, F - 37, up)], n = NI[carry]; if (put1 > 0) { const b = [lerp(c[0], n[0], 0.4), 62]; th = qb([x, F - 37], b, [n[0], n[1] + (carry === 1 ? 1 : 0)], put1); } else th = c; o.cl = put1 > 0 ? [x - 13, F - 28] : [c[0] - 13, c[1] + 9]; o.cr = put1 > 0 ? [x + 15, F - 32] : [c[0] + 13, c[1] + 9]; if (up < 1) { o.cl = [lerp(x - 16, x - 13, up), lerp(F - 14, F - 28, up)]; o.look = up < 0.6 ? -1 : 1; } o.up = 0; if (put1 > 0) o.up = 2; }
        /* the old key: it goes in, it does not turn */
        const kin = mov(t, KT + 0.35, KT + 0.7), key = t > KT && t < 9.35, tw = t > KT + 0.75 && t < 8.95 ? Math.sin((t - KT) * 26) : 0;
        const drawKey = (h, a) => { const c = Math.cos(a), s = Math.sin(a), e = [h[0] + c * 13, h[1] + s * 13]; seg1(K, h, e, OUTL, 4); [[9, 4], [12, 4]].forEach(([m, n]) => seg1(K, [h[0] + c * m, h[1] + s * m], [h[0] + c * m - s * n, h[1] + s * m + c * n], OUTL, 3)); pxDisc(K, Math.round(h[0] - c * 3), Math.round(h[1] - s * 3), 5, OUTL); seg1(K, h, e, "#C9CFDC", 2); [[9, 4], [12, 4]].forEach(([m, n]) => seg1(K, [h[0] + c * m, h[1] + s * m], [h[0] + c * m - s * n, h[1] + s * m + c * n], "#C9CFDC", 1)); pxDisc(K, Math.round(h[0] - c * 3), Math.round(h[1] - s * 3), 4, "#C9CFDC"); pxDisc(K, Math.round(h[0] - c * 3), Math.round(h[1] - s * 3), 1, OUTL); };
        if (key) { const pull = mov(t, 8.95, 9.2); o.cr = t < KT + 0.35 ? [x + 13, F - 30] : [lerp(lerp(x + 13, 91, kin), x + 14, pull), lerp(lerp(F - 30, 118, kin), F - 24, pull) + Math.round(tw)]; o.look = 1; o.sad = t > 8.5 ? 1 : 0; }
        if (t >= 9 && t < 9.55) { const u = Math.sin(run1(t, 9, 9.55) * Math.PI) * 5; o.cl = [x - 17, F - 18 - u]; if (!key) o.cr = [x + 17, F - 18 - u]; o.look = 0; o.sad = 1; }
        if (t >= 9.9 && t < OP - 0.2) { const w = [80 + 13 * bar, 108]; o.cr = [w[0] - 3, w[1] + 7 + (bar > 0 && bar < 1 ? Math.round(Math.sin(t * 24)) : 0)]; o.look = 1; }
        if (t > OP + 0.1) { const u = mov(t, OP + 0.1, OP + 0.4), w = Math.round(Math.sin(t * 7) * 1.5 * u); o.cl = [x - 16, F - 16 - 10 * u - w]; o.cr = [x + 13, F - 16 - 10 * u + w]; o.look = 1; o.happy = t > OP + 0.5 ? 1 : 0; }
        ell(K, Math.round(x), F, 17, 1, SHD); crab(K, x, y, o);
        if (th) THING[carry](K, th[0], th[1]);
        if (key) { const h = o.cr, a = t < KT + 0.35 ? -1.2 : lerp(-1.2, 0, kin) + tw * 0.06 - 1.2 * mov(t, 8.95, 9.2); drawKey([h[0] + 2, h[1] - 3], a); }
        if (t >= 9.9 && t < OP - 0.2) { const h = o.cr; seg1(K, [h[0] - 2, h[1] + 1], [h[0] + 4, h[1] - 8], OUTL, 4); seg1(K, [h[0] - 2, h[1] + 1], [h[0] + 4, h[1] - 8], "#FFDF45", 2); }
        if (t > OP + 0.35 && t < OP + 1.1) { const u = (t - OP - 0.35) / 0.75; [[-15, -12], [0, -20], [14, -13]].forEach(([a, b]) => plus(K, DX + a * (0.8 + u * 0.4), 106 + b * (0.8 + u * 0.4), "#6C8EF5")); }
      }, (g) => {
        const P = [[L[0], "#CFE0FF", G0[0] + 1.4, 80, 76], [L[1], "#FFEFA6", G0[1] + 1.4, 128, 55], [L[2], "#E6DEFF", G0[2] + 1.4, 181.5, 91], [L[3], "#BFF0D8", OP + 0.5, 108, 138]].map(([s, c, a, x, y]) => [mpl(g, s, { size: 18, fill: c }).g, a, x, y]);
        return (t) => P.forEach(([A, a, x, y]) => popPut(A, t, a, x * 4, y * 4));
      });
    },
  };
  /* a round weight on two feet, its name goes on its belly */
  const weight = (K, x, f, c, l, o = {}) => {
    const { R, P, rbox } = K, { step = 0, d = 0, happy = 0 } = o; x = Math.round(x); f = Math.round(f); [x - 9, x + 3].forEach((q, i) => rbox(q, f - 4 - (step === i + 1 ? 2 : 0), 7, 5, c)); rbox(x - 7, f - 41, 15, 10, c); rbox(x - 4, f - 38, 9, 6, "#FFFFFF"); pxDisc(K, x, f - 19, 17, OUTL); pxDisc(K, x, f - 19, 16, c); ell(K, x - 6, f - 30, 5, 2, l);
    [x - 6 + d, x + 4 + d].forEach((q) => { if (happy) { P(q, f - 26, OUTL); P(q + 1, f - 27, OUTL); P(q + 2, f - 26, OUTL); } else { R(q, f - 28, 3, 4, OUTL); P(q, f - 28, "#FFFFFF"); } }); R(x - 1 + d, f - 7, 3, 1, OUTL); P(x - 2 + d, f - 8, OUTL); P(x + 2 + d, f - 8, OUTL);
  };
  /* a painter for one who leans back: the feet stay, the body slants, the head moves as one piece */
  const leanP = (K, f, k) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { for (let j = 0; j < h; j++) K.R(x + Math.round(cl((f - 7 - (y + j)) / 14) * k), y + j, w, 1, this.fillStyle); } });
  SC.tug = {
    dur: 16.4, still: 15,
    build(svg, api) {
      const L = { cc: "Claude Code", pi: "Pi", w: ["Fable 5", "Sonnet 4.6", "Opus 5.5"], r: ["Pi costs less", "Claude Code costs less", "about the same"] };
      const RY = 104, FT = 122, SHF = 46, LET = 12.8, CO = [["#B69CFF", "#E6DEFF"], ["#8FB4F9", "#DCE8FF"], ["#FFDF45", "#FFF6C4"]];
      const slideAt = (t) => t < 4.9 ? 27 * mov(t, 2.1, 3) * (1 - mov(t, 4.3, 4.8)) : t < 9.4 ? -27 * mov(t, 6.5, 7.4) * (1 - mov(t, 8.7, 9.2)) : 0;
      const drop = (t) => cl((t - LET) / 0.25) ** 2;
      /* where each weight is: walks in behind the pullers, hops on the rope, later up on its shelf */
      const IN = [0.3, 4.7, 9.1], UP = [4, 8.4, 99], SX = [172, 28];
      const wAt = (i, t) => { const a = IN[i], sd = i === 1 ? 1 : -1, x0 = 100 + sd * 122, u = t - a; if (u < 0) return null; if (u < 1.1) return { x: lerp(x0, 100 + sd * 16, u / 1.1), f: FT - 3, walk: 1, d: -sd * 2 }; const sag = 2, onr = RY + sag; if (u < 1.5) { const k = (u - 1.1) / 0.4; return { x: lerp(100 + sd * 16, 100, k), f: lerp(FT - 3, onr, k) - 16 * Math.sin(k * Math.PI), d: 0 }; } if (t < UP[i]) return { x: 100 + slideAt(t), f: onr + (i === 2 ? drop(t) * 18 : 0) + (u < 1.7 ? 2 : 0), d: 0, rope: 1 }; const k = cl((t - UP[i]) / 0.9), X = 100 + (i ? -27 : 27), kr = cl(k / 0.6), kx = cl((k - 0.58) / 0.42), XB = X + (i ? 11 : -11);
        /* up beside the result label first, then across onto the shelf, so it never passes behind the label */
        return { x: k < 0.58 ? lerp(X, XB, Math.sin(cl(k / 0.3) * Math.PI / 2)) : lerp(XB, SX[i], kx * kx * (3 - 2 * kx)), f: lerp(onr, SHF - 3, 1 - (1 - kr) ** 2) + 3 * cl((k - 0.86) / 0.14), shelf: k >= 1, d: 0, happy: k >= 1 }; };
      return pxStage(svg, api, (K, t) => {
        const { R, box, rbox } = K, s = Math.round(slideAt(t)), dr = drop(t), sit = mov(t, LET, LET + 0.35); hall(K, SW, SH, 112, "#EAF6FF", "#FDFEFF", "#D9EBF9");
        /* a shelf at each side */
        [[SX[1]], [SX[0]]].forEach(([x]) => { [x - 17, x + 14].forEach((q) => { box(q, SHF + 3, 4, 7, "#C29468"); }); box(x - 24, SHF, 49, 5, "#DDB98D"); R(x - 23, SHF + 1, 47, 1, "#F2DDBD"); });
        /* the mark in the middle of the floor */
        R(97, 113, 7, 37, "#8FB4F9"); R(98, 113, 5, 37, "#FFFFFF");
        const W = [0, 1, 2].map((i) => wAt(i, t)), on = W.findIndex((w) => w && w.rope), load = on >= 0 ? 2 : 0;
        const pull = (a, b) => mov(t, a, a + 0.25) * (1 - mov(t, b, b + 0.3)), hard = pull(10.8, LET - 0.05), p1 = pull(2, 3.1), p2 = pull(6.4, 7.5), tre = hard > 0.5 ? (Math.floor(t * 12) % 2 ? 0.6 : -0.6) : 0;
        const lx = 34 + Math.max(0, s), rx = 166 + Math.min(0, s), kl = -(2 + 4 * p2 - 3 * p1 + 5 * hard + tre) * (1 - sit), kr = (2 + 4 * p1 - 3 * p2 + 5 * hard - tre) * (1 - sit);
        W.forEach((w, i) => { if (w && !w.rope) { if (w.walk) ell(K, Math.round(w.x), FT - 3, 14, 1, SHD); weight(K, w.x, w.f, CO[i][0], CO[i][1], { step: ft(t, w.walk, 7), d: w.d, happy: w.happy }); } });
        /* the rope with its two loose ends */
        const ry = lerp(RY, FT + 1, dr), hl = [lx + 17, ry], hr = [rx - 17, ry], cord2 = (pts) => { [[OUTL, 5], [MNT, 3]].forEach(([c, w]) => { for (let i = 0; i + 1 < pts.length; i++) seg1(K, pts[i], pts[i + 1], c, w); }); for (let i = 0; i < pts.length; i += 4) R(Math.round(pts[i][0]), Math.round(pts[i][1]) - 1, 1, 3, MND); };
        const tail = (k, x, h, more) => cord2(spline([h, [x - k * 2, lerp(RY + 3, FT + 1, dr)], [x + k * 15, lerp(RY + 12, FT + 1, dr)], [x + k * 22, FT + 1], ...(more > 3 ? [[x + k * (22 - more * 0.5), FT + 4], [x + k * 24, FT + 6]] : [[x + k * 26, FT + 1]])])); ell(K, lx, FT, 15, 1, SHD); ell(K, rx, FT, 15, 1, SHD); tail(-1, lx, hl, -s); tail(1, rx, hr, s);
        const mid = [100 + s, ry + load * (1 - dr)]; cord2(spline([hl, [lerp(hl[0], mid[0], 0.6), lerp(ry, mid[1], 0.8)], mid, [lerp(hr[0], mid[0], 0.6), lerp(ry, mid[1], 0.8)], hr]));
        /* the ribbon in its middle */
        const rib = () => { const x = mid[0], y = Math.round(mid[1]); poly(K, [[x - 1, y], [x - 6, y + 12], [x - 2, y + 11], [x, y + 3]], BLU); poly(K, [[x + 1, y], [x + 6, y + 12], [x + 2, y + 11], [x, y + 3]], BLU); rbox(x - 3, y - 3, 7, 7, BLU); R(x - 1, y - 2, 2, 1, "#CFE0FF"); }; rib();
        W.forEach((w, i) => { if (w && w.rope) weight(K, w.x, w.f - 1, CO[i][0], CO[i][1], { d: 0 }); });
        /* the two who pull */
        const mv = (a, b) => t > a && t < b, feet = (loser) => ft(t, loser, 9), who = [[-1, lx, SK, kl, p1 > 0.3 && mv(2.1, 3) || mv(8.7, 9.2) && 0 || mv(4.3, 4.8), p2, 0], [1, rx, LI, kr, p2 > 0.3 && mv(6.5, 7.4) || mv(8.7, 9.2), p1, 1]];
        who.forEach(([k, x, C, lean, walk, win]) => { const st = hard > 0.3 || p1 > 0.3 || p2 > 0.3, f = FT + Math.round(sit * 4), B = leanP(K, f, lean), h1 = [x - k * 17, ry], h2 = [x - k * 11, ry + 1], res = mov(t, LET, LET + 0.3), sd = [x + k * 13, f - 7], fr = [x - k * 13, f - 7]; const A1 = [lerp(h1[0], fr[0], res), lerp(RY, fr[1], res)], A2 = [lerp(h2[0], sd[0], res), lerp(RY + 1, sd[1], res)];
          robo(B, x, f, C, { d: -k * 3, step: feet(walk), strain: st && t < LET ? 1 : 0, sit: sit > 0.6 ? 1 : 0, happy: 0, unsure: 0, [k < 0 ? "aR" : "aL"]: A1, [k < 0 ? "aL" : "aR"]: A2 });
          if (hard > 0.5) [0, 1].forEach((i) => { const u = (t * 1.6 + i * 0.5) % 1; puff(K, x - k * (13 + u * 7), FT - 1 - u * 4, 2.4 * (1 - u)); const v = (t * 1.1 + i * 0.5 + (k > 0 ? 0.25 : 0)) % 1, qx = Math.round(x + lean + k * (8 + v * 10)), qy = Math.round(FT - 45 - Math.sin(v * Math.PI) * 6 + v * 10); R(qx, qy - 1, 1, 1, "#4A9FE8"); R(qx - 1, qy, 3, 2, "#4A9FE8"); }); });
        if (dr >= 1 && t < LET + 0.8) { const u = (t - LET - 0.25) / 0.55; [-1, 1].forEach((k) => puff(K, 100 + k * (18 + u * 8), FT - u * 3, 4 * (1 - u))); }
        /* the stands for the two names */
        [[28, 9], [172, 3]].forEach(([x, w]) => { [x - w - 1, x + w - 1].forEach((q) => box(q, 138, 3, 11, "#C29468")); });
      }, (g) => {
        const S = (s, x, y, fill, size = 18) => { const q = mpl(g, s, { size, fill }).g; put(q, x * 4, y * 4); return q; }; S(L.cc, 28, 138, "#CFE6FD"); S(L.pi, 172, 138, "#E6DEFF");
        const N = L.w.map((s) => mpl(g, s, { size: 15, fill: "#FFFFFF" }).g), RS = [[172, 61.5, 3, "#E6DEFF"], [33, 61.5, 7.4, "#CFE6FD"], [100, 56, 12, "#FFEFA6"]].map(([x, y, a, c], i) => [mpl(g, L.r[i], { size: 17, fill: c }).g, x, y, a]);
        return (t) => { N.forEach((q, i) => { const w = wAt(i, t), k = pop(t, IN[i] + 1.45); see(q, w && k > 0 ? 1 : 0); if (w && k > 0) put(q, Math.round(w.x) * 4 + 2, (Math.round(w.f) - 16 - (w.rope ? 1 : 0)) * 4, k, k); }); RS.forEach(([q, x, y, a], i) => popPut(q, t, a, x * 4, (y + (i === 2 ? 18 * drop(t) : 0)) * 4)); };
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
