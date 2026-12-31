/* Bright coded scenes for "One person company". Vanilla JS, no library.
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
  wear("pamY", "pam", { 14: "#FFDF7A", 15: "#DDBF3A" });
  /* a wide, open smile for a large person */
  const beam = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.R(x + 11, y + 25, 14, 1, "#9E5650"); K.R(x + 12, y + 26, 12, 2, "#FFFFFF"); K.R(x + 12, y + 28, 12, 1, "#9E5650"); K.R(x + 14, y + 29, 8, 1, "#9E5650"); K.R(x + 9, y + 24, 2, 1, "#9E5650"); K.R(x + 25, y + 24, 2, 1, "#9E5650"); };
  /* a bow tie under the chin of a large person */
  const bowT = (K, x, y, c = "#7FD8AE") => { poly(K, [[x - 7, y - 3], [x, y], [x - 7, y + 3]], c); poly(K, [[x + 7, y - 3], [x, y], [x + 7, y + 3]], c); K.rbox(x - 2, y - 2, 4, 5, c); };
  /* a small shoe from the side, 8 wide; (x, y) is the middle of its sole, k the way the toe points */
  const shoeS = (K, x, y, c, k = 1) => { x = Math.round(x); y = Math.round(y); const a = k > 0 ? x - 4 : x; K.rbox(a, y - 5, 5, 5, c); K.rbox(x - 4, y - 3, 9, 4, c); K.R(a + 1, y - 4, 3, 2, c); K.R(x - 3, y - 1, 7, 1, "#FFFFFF"); };
  /* one tidy pair, toes to the front */
  const pairS = (K, x, y, c) => { x = Math.round(x); y = Math.round(y); [-6, 1].forEach((a) => { K.rbox(x + a, y - 7, 6, 8, c); K.R(x + a + 1, y - 2, 4, 1, "#FFFFFF"); K.R(x + a + 2, y - 6, 2, 2, OUTL); }); };
  /* a crystal chandelier, 50 wide and 50 high; (x, f) its lowest crystal */
  const chandE = (K, x, f, sw = 0) => { x = Math.round(x); f = Math.round(f); const G = YLW, C = "#D6EEFF", drop = (a, b, r = 2) => { a = Math.round(a); b = Math.round(b); poly(K, [[a, b], [a + r, b + r + 1], [a, b + r * 2 + 3], [a - r, b + r + 1]], C); K.P(a, b + r, "#FFFFFF"); };
    ring(K, x, f - 47, 4, 3, OUTL); ring(K, x, f - 47, 3, 1, G); K.rbox(x - 2, f - 43, 5, 32, G); lump(K, [[x, f - 36, 4, 3], [x, f - 20, 6, 4], [x, f - 12, 4, 3]], G);
    [[22, -18, -24], [12, -33, -38]].forEach(([w, a, b]) => [-1, 1].forEach((k) => { const p = spline([[x + k * 2, f + a], [x + k * w * 0.5, f + a + 5], [x + k * (w - 1), f + a + 2], [x + k * w, f + b]]); p.forEach((q) => K.R(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, OUTL)); p.forEach((q) => K.R(Math.round(q[0]), Math.round(q[1]), 1, 1, G)); const e = x + k * w; K.rbox(e - 3, f + b - 1, 7, 3, G); K.rbox(e - 1, f + b - 7, 3, 7, "#FFFFFF"); pxDisc(K, e, f + b - 9, 2, OUTL); K.R(e - 1, f + b - 10, 3, 3, YLL); drop(e + sw * k, f + a + 5); drop(x + k * w * 0.52 + sw, f + a + 8, 1); }));
    [[-6, -9], [6, -9]].forEach(([a, b]) => drop(x + a + sw, f + b, 1)); drop(x + sw, f - 9, 2); };
  /* a folding chair with cloth, from the front; (x, f) the middle of its feet */
  const foldC = (K, x, f, part = 0) => { x = Math.round(x); f = Math.round(f); if (part !== 2) { [-24, 21].forEach((a) => K.rbox(x + a, f - 42, 4, 42, "#A9B4C8")); K.rbox(x - 22, f - 41, 45, 20, "#CDB8FF"); K.R(x - 21, f - 40, 43, 1, "#F1EBFF"); K.rbox(x - 22, f - 18, 45, 5, "#CDB8FF"); seg1(K, [x - 20, f - 1], [x + 20, f - 13], OUTL, 4); seg1(K, [x - 20, f - 1], [x + 20, f - 13], "#A9B4C8", 2); seg1(K, [x + 20, f - 1], [x - 20, f - 13], OUTL, 4); seg1(K, [x + 20, f - 1], [x - 20, f - 13], "#A9B4C8", 2); } if (part !== 1) { seg1(K, [x - 15, f - 1], [x + 15, f - 15], OUTL, 4); seg1(K, [x - 15, f - 1], [x + 15, f - 15], "#A9B4C8", 2); seg1(K, [x + 15, f - 1], [x - 15, f - 15], OUTL, 4); seg1(K, [x + 15, f - 1], [x - 15, f - 15], "#A9B4C8", 2); K.rbox(x - 17, f - 18, 35, 5, "#CDB8FF"); } };
  /* a small car seen from the side, its back at x with an open or closed hatch; f the ground */
  const carB = (K, x, f, op = 0) => { const { R, rbox } = K, C = "#8FAAF8"; ell(K, x + 34, f + 1, 40, 2, "#A3D3B1"); 
    if (op > 0.05) { poly(K, [[x + 4, f - 22], [x + 9, f - 42], [x + 24, f - 42], [x + 24, f - 22]], "#4E5B8C"); } poly(K, [[op > 0.05 ? x + 14 : x + 3, f - 22], [op > 0.05 ? x + 16 : x + 9, f - 43], [x + 54, f - 43], [x + 64, f - 22]], C); poly(K, [[x + (op > 0.05 ? 20 : 11), f - 24], [x + (op > 0.05 ? 20 : 14), f - 39], [x + 33, f - 39], [x + 33, f - 24]], "#DDF1FF"); poly(K, [[x + 37, f - 24], [x + 37, f - 39], [x + 51, f - 39], [x + 58, f - 24]], "#DDF1FF"); 
    rbox(x, f - 24, 80, 18, C); R(x + 1, f - 23, 78, 1, "#C9D6FF"); rbox(x - 2, f - 10, 8, 4, "#DDE4EE"); rbox(x, f - 21, 4, 5, YLW); R(x + 35, f - 23, 1, 15, "#6C8EF5"); R(x + 28, f - 19, 5, 2, "#DDE4EE"); [x + 16, x + 62].forEach((a) => { pxDisc(K, a, f - 7, 8, OUTL); pxDisc(K, a, f - 7, 6, "#4E5164"); pxDisc(K, a, f - 7, 3, "#DDE4EE"); });
    if (op > 0.05) { const a = -1.15 * op, h = [x + 11, f - 43], e = [h[0] - Math.cos(a + 1.35) * 22, h[1] + Math.sin(a + 1.35) * 22]; seg1(K, h, e, OUTL, 6); seg1(K, h, e, C, 4); } };
  /* a hedgehog, 22 wide and 14 high; k the way it goes, up lifts its nose */
  const hedge = (K, x, f, k, o = {}) => { x = Math.round(x); f = Math.round(f); const { step = 0, up = 0 } = o, B = "#A3927A", D = "#7E6F5B", W = "#F8EBD0"; [[-5, 1], [4, 2]].forEach(([a, i]) => K.rbox(x + k * a - 1, f - 3 - (step === i ? 1 : 0), 4, 3, W));
    const p = []; for (let i = 0; i <= 10; i++) { const a = Math.PI + (i / 10) * Math.PI, r = i % 2 ? 1 : 1.28; p.push([x - k * 2 + Math.cos(a) * 9 * r, f - 3 + Math.sin(a) * 9 * r]); } p.push([x + 7 - k * 2, f - 2], [x - 7 - k * 2, f - 2]); poly(K, p, B); [[-5, -6], [0, -8], [-2, -4], [3, -5], [-7, -3]].forEach(([a, b]) => { K.R(x - k * 2 + a, f + b, 1, 2, D); }); const h = [x + k * 7, f - 5 - up]; lump(K, [[h[0], h[1], 4, 3]], W); K.R(h[0] + k * 5 - 1, h[1] - 1 - (up ? 1 : 0), 3, 2, OUTL); K.R(h[0] + k * 1, h[1] - 2, 1, 2, OUTL); };
  /* the coffee cart; x its middle, f the ground, n how many blows it has had, dr how far the newest part still has to fall, w turns the wheels */
  const cartC = (K, x, f, n, dr = 0, w = 0, inside) => { x = Math.round(x); f = Math.round(f); const L = (i) => (n === i ? slide(K, 0, -Math.round(dr)) : K);
    if (n > 2) { const Q = L(3); [-27, 24].forEach((a) => Q.rbox(x + a, f - 64, 4, 26, "#FFFFFF")); }
    if (inside) inside();
    if (n > 1) { const Q = L(2); Q.rbox(x - 28, f - 36, 57, 27, "#7FD8AE"); for (let a = -21; a < 28; a += 14) Q.R(x + a, f - 35, 7, 25, "#BFF0D8"); Q.R(x - 27, f - 35, 55, 1, "#FFFFFF"); Q.rbox(x - 32, f - 40, 65, 5, "#EBCFA3"); Q.R(x - 31, f - 39, 63, 1, "#FBE9C6"); Q.rbox(x - 12, f - 33, 25, 21, "#FFFFFF"); mugE(Q, x - 1, f - 21, "#8FC3F7"); [0, 1].forEach((i) => waves(Q, x - 8, f - 18 + i * 3, i ? 10 : 17)); }
    if (n > 0) { const Q = L(1); Q.rbox(x - 30, f - 12, 61, 4, "#C9B4FF"); [-19, 19].forEach((a) => { const c = [x + a, f - 9]; pxDisc(Q, c[0], c[1], 9, OUTL); pxDisc(Q, c[0], c[1], 8, YLW); pxDisc(Q, c[0], c[1], 5, "#FFFFFF"); [0, 1, 2].forEach((i) => { const q = w + (i * Math.PI) / 3; seg1(Q, [c[0] - Math.cos(q) * 6, c[1] - Math.sin(q) * 6], [c[0] + Math.cos(q) * 6, c[1] + Math.sin(q) * 6], YLD, 1); }); pxDisc(Q, c[0], c[1], 2, OUTL); }); }
    if (n > 2) { const Q = L(3); Q.rbox(x + 4, f - 54, 18, 15, "#DDE4EE"); Q.R(x + 5, f - 53, 16, 2, "#FFFFFF"); Q.R(x + 8, f - 47, 10, 1, "#A9B4C8"); Q.R(x + 12, f - 46, 2, 3, OUTL); { const D = clip(Q, -100, -100, 700, f - 40); ell(D, x - 26, f - 41, 5, 5, OUTL); ell(D, x - 26, f - 41, 4, 4, YLW); Q.R(x - 28, f - 44, 2, 1, "#FFFFFF"); Q.R(x - 27, f - 48, 3, 2, OUTL); }
      const a = f - 78; poly(Q, [[x - 28, a], [x + 28, a], [x + 36, a + 13], [x - 36, a + 13]], "#FFFFFF"); for (let i = 0; i < 9; i += 2) { const u = (q) => [lerp(x - 27, x + 28, q / 9), lerp(x - 35, x + 36, q / 9)]; poly(Q, [[u(i)[0], a + 1], [u(i + 1)[0], a + 1], [u(i + 1)[1], a + 12], [u(i)[1], a + 12]], "#CDB8FF", null); } for (let i = 0; i < 9; i++) { const q = Math.round(lerp(x - 32, x + 32, i / 8)); const D = clip(Q, -100, a + 13, 700, a + 30); ell(D, q, a + 13, 4, 4, OUTL); ell(D, q, a + 13, 3, 3, i % 2 ? "#FFFFFF" : "#CDB8FF"); } Q.R(x - 28, a, 57, 1, OUTL); Q.R(x - 36, a + 13, 73, 1, OUTL); } };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "One person company", (K, t) => {
        const { R, rbox } = K, w = (2 * Math.PI * t) / 4, sw = Math.sin(w);
        /* the sunny courtyard */
        K.vgrad(0, 0, 320, 40, "#BFE6FF", "#F6FCFF", 5); sunC(K, 34, 15, 9); cloudS(K, 92 + Math.round(sw * 1.5), 12); cloudS(K, 222 - Math.round(sw * 1.5), 9);
        R(0, 26, 320, 64, "#FFFBF0"); poly(K, [[-3, 27], [4, 20], [316, 20], [323, 27]], "#CDB8FF"); R(0, 29, 320, 2, "#EFE5CE"); for (let y = 40; y < 88; y += 9) for (let x = (y % 2) * 17; x < 320; x += 34) R(x, y, 12, 1, "#F5EDDA");
        [22, 74, 158, 210, 262].forEach((x) => { K.rbox(x, 37, 24, 34, "#FFFFFF"); K.vgrad(x + 3, 40, 18, 28, "#CFE9FF", "#F4FBFF", 4); R(x + 11, 38, 2, 32, "#FFFFFF"); R(x + 2, 52, 20, 2, "#FFFFFF"); [x - 8, x + 25].forEach((a) => { rbox(a, 37, 7, 34, "#A6E6C8"); for (let y = 41; y < 69; y += 4) R(a + 2, y, 3, 1, "#7FD8AE"); }); rbox(x - 2, 70, 28, 5, "#EBCFA3"); for (let i = 0; i < 5; i++) { pxDisc(K, x + 2 + i * 5, 69, 2, "#7FD8AE"); K.P(x + 2 + i * 5, 68, i % 2 ? "#FFE27A" : "#CDB8FF"); } });
        bunting(K, 0, 160, 21, 7); bunting(K, 160, 320, 21, 7);
        R(0, 89, 320, 91, "#F6EDD8"); R(0, 88, 320, 1, "#E1D3B2"); for (let y = 97; y < 180; y += 10) { R(0, y, 320, 1, "#EADEC2"); for (let x = (y * 3) % 38; x < 320; x += 38) R(x, y - 9, 1, 9, "#EADEC2"); }
        /* three long risers with sixty places */
        [[20, 224, 86], [14, 230, 105], [8, 236, 124]].forEach(([a, b, y], q) => { R(a + 3, y + 19, b - a + 5, 3, q === 2 ? "#DCCDAA" : "#D9BD8F"); rbox(a, y, b - a, 19, "#EBCFA3"); R(a + 1, y + 1, b - a - 2, 8, "#FBEFD6"); R(a + 1, y + 9, b - a - 2, 1, "#CDA96F"); R(a + 1, y + 14, b - a - 2, 1, "#DDBE8D"); for (let x = a + 40; x < b - 6; x += 41) R(x, y + 10, 1, 8, "#CDA96F");
          for (let i = 0; i < 20; i++) { const x = Math.round(a + 6 + ((b - a - 12) * i) / 19); ell(K, x, y + 5, 2, 1, "#8FC3F7"); } });
        /* the only one in the picture */
        { const st = t > 1.6 && t < 2 ? run1(t, 1.6, 2) : t > 3.5 ? 1 - run1(t, 3.5, 3.9) : t >= 2 && t <= 3.5 ? 1 : 0, X = 101 + Math.round(st * 5), f = 111, go = st > 0 && st < 1; ell(K, X + 18, f, 19, 1, "#DCC79C"); const Y = stand(K, "pamY", X, f, { step: go ? (t < 3 ? 2 : 1) : 0, d: 2 }); beam(K, "pamY", X, Y); bowT(K, X + 18, Y + 42); [-1, 1].forEach((k) => armW(K, "pamY", [X + (k < 0 ? 5 : 31), Y + 46], [X + (k < 0 ? 3 : 33), Y + 60])); }
        /* the huge old camera */
        { const Q = slide(K, -17, 0); ((K) => { const { R, rbox } = K;
        ell(K, 262, 143, 30, 2, "#DCCDAA"); [[[262, 102], [238, 143]], [[262, 102], [286, 143]], [[262, 102], [262, 142]]].forEach(([a, b]) => { seg1(K, a, b, OUTL, 5); seg1(K, a, b, "#EBCFA3", 3); }); seg1(K, [250, 124], [274, 124], OUTL, 2); rbox(247, 98, 31, 6, "#C9A777");
        rbox(264, 58, 26, 41, "#EBCFA3"); R(265, 59, 24, 1, "#FBE9C6"); R(267, 62, 1, 34, "#CDA96F");
        for (let i = 0; i < 6; i++) { const h = 15 + i * 2, x = 238 + i * 4; rbox(x, 79 - h, 6, h * 2, i % 2 ? "#6C8EF5" : "#8FAAF8"); R(x + 1, 80 - h, 4, 1, "#C9D6FF"); } rbox(231, 65, 9, 28, "#EBCFA3"); rbox(219, 69, 13, 20, YLW); R(221, 71, 9, 2, "#FFF6BF"); rbox(214, 66, 7, 26, YLW); R(216, 69, 2, 20, "#FFF6BF"); rbox(212, 70, 4, 18, "#BFE3FA");
        /* its cloth */
        poly(K, [[284, 54], [296, 58], [301, 74], [299, 102], [292, 100], [286, 103], [279, 99], [273, 102], [272, 56]], "#CDB8FF"); [[280, 60, 96], [288, 62, 97], [295, 68, 98]].forEach(([x, a, b]) => R(x, a, 1, b - a, "#A58BEF")); })(Q); }
        /* the small photographer on a box */
        { const x = 299, f = 125, s = 0.86, u = (1 + Math.sin(w * 2)) / 2, k = lerp(17, 8, u); ell(K, x, 144, 17, 2, "#DCCDAA"); rbox(x - 14, f, 29, 18, "#A6E6C8"); R(x - 13, f + 1, 27, 1, "#E4FAEF"); R(x - 13, f + 9, 27, 1, "#7FD8AE"); R(x - 5, f + 4, 11, 2, "#5FC296"); botS(K, x, f, s, SK, { na: 1, d: -2, oh: 1, dy: Math.round(u) }); [-1, 1].forEach((q) => armB(K, x, f, s, q, [x + q * 17, f - 27], [x + q * k, f - 47 - u * 2])); }
      }, () => () => {});
    },
  };
  SC.doormats = {
    dur: 22.4, still: 17,
    build(svg, api) {
      const DX = (i) => 16 + 19 * i, F = 146, s = 0.55, OP = 13.4, OP1 = 13.9, OUT = 14, PK = 14.7, PK1 = 15.3, WV = 15.5, BK = 18.4, CL = 18.9, CL1 = 19.4, RO = 3.6, RO1 = 5, n = "pamY", FL = [6.9, 8.2, 9.5, 10.8, 12.1];
      const COL = ["#7FD8AE", "#CDB8FF", "#8FC3F7", "#FFE27A", "#FFFFFF", "#F2B8C6", "#6C8EF5"], W = [[0, -14, F], [0.6, -14, F], [1.7, DX(1) - 4, F], [2.5, DX(1) - 4, F], [3.4, DX(3) - 2, F], [5.3, DX(3) - 2, F]]; FL.forEach((a, i) => { W.push([a - 0.5, DX(5 + i) - 6, F], [a + 0.35, DX(5 + i) - 6, F]); }); W.push([13.3, 150, F], [40, 150, F]);
      const HP = [[-4, 0], [4, 0], [0, -5], [-4, -9], [4, -9], [0, -14]];
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, cx = kfE(t, W)[0], go = goesK(t, W);
        /* the sunny street */
        K.vgrad(0, 0, 200, 44, "#BFE6FF", "#F6FCFF", 6); sunC(K, 172, 13, 8); cloudS(K, 112 + Math.round(t * 0.3), 14); cloudS(K, 140, 24);
        const WL = ["#FFF6DC", "#DDF7EA", "#EFE9FF", "#E2F2FF", "#FFFFFF"], RF = ["#CDB8FF", "#8FC3F7", "#A6E6C8", "#FFE9A6"], DC = ["#8FC3F7", "#B69CFF", "#FFD978", "#6FB6E8", "#C9B4FF"];
        [[-1], [10]].forEach(([i]) => { const x = DX(i); rbox(x - 10, 30, 20, 78, "#F6EDD8"); });
        for (let i = 0; i < 10; i++) { const x = DX(i), l = x - 9, k = i % 3, rf = RF[(i * 3) % 4];
          if (k === 0) poly(K, [[l - 1, 38], [x, 23], [l + 20, 38]], rf); else if (k === 1) { rbox(l - 1, 30, 21, 9, rf); [0, 1, 2].forEach((q) => R(l + 2, 32 + q * 2, 16, 1, "#FFFFFF")); } else { ell(K, x, 38, 10, 12, OUTL); ell(K, x, 38, 9, 11, rf); }
          R(l, 38, 19, 69, WL[i % 5]); R(l, 37, 19, 1, OUTL); R(l + 18, 38, 1, 67, "#C9CFDC"); rbox(x - 5, 42, 11, 13, "#CFE9FF"); R(x, 43, 1, 11, "#FFFFFF"); R(x - 4, 48, 9, 1, "#FFFFFF"); rbox(x - 7, 54, 15, 3, "#EBCFA3");
          R(x - 8, 70, 16, 36, "#FFFFFF"); R(x - 8, 69, 16, 1, "#C9CFDC"); if (i < 9 || t < OP || t > CL1) { rbox(x - 6, 73, 13, 33, DC[i % 5]); R(x - 5, 74, 11, 1, "#FFFFFF"); rbox(x - 3, 77, 7, 7, "#E9F6FF"); pxDisc(K, x + 4, 91, 1, YLW); } }
        /* the pavement and the road */
        R(0, 105, 200, 24, "#F6EDD8"); R(0, 105, 200, 1, "#D9CBA8"); for (let x = 8; x < 200; x += 24) R(x, 114, 1, 15, "#E8DBBD"); R(0, 121, 200, 1, "#E8DBBD"); R(0, 128, 200, 3, "#FFFFFF"); R(0, 131, 200, 1, "#C3CCDA"); R(0, 132, 200, 18, "#DDE6F2"); for (let x = 4; x < 200; x += 30) R(x, 146, 14, 1, "#FFFFFF");
        for (let i = 0; i < 10; i++) { const x = DX(i); rbox(x - 9, 104, 19, 5, "#FFFFFF"); poly(K, [[x - 7, 110], [x + 7, 110], [x + 8, 116], [x - 8, 116]], "#7FD8AE"); R(x - 5, 112, 11, 1, "#BFF0D8"); }
        /* the street sign */
        rbox(2, 8, 4, 122, "#A9B4C8"); R(3, 9, 1, 120, "#DDE4EE"); rbox(0, 126, 8, 4, "#A9B4C8"); rbox(5, 12, 12, 4, "#A9B4C8");
        /* heaps of shoes */
        for (let i = 0; i < 5; i++) { const x = DX(i); HP.forEach(([a, b], j) => { if (i === 3 && j === 5 && t > RO) return; shoeS(K, x + a + (b ? ((i * 3 + j) % 3) - 1 : 0), 115 + b, COL[(i * 3 + j * 2) % 7], (i + j) % 2 ? 1 : -1); }); }
        { const u = run1(t, RO, RO1), x0 = DX(3); let p; if (u < 0.35) p = arcP([x0 + 1, 95], [x0 + 9, 104], u / 0.35, 4); else if (u < 0.65) p = arcP([x0 + 9, 104], [x0 + 15, 116], (u - 0.35) / 0.3, 4); else p = arcP([x0 + 15, 116], [x0 + 21, 125], (u - 0.65) / 0.35, 3); if (t > RO) spinB(K, p[0], p[1], u * Math.PI * 2, (Q) => shoeS(Q, p[0], p[1] + 1, COL[(9 + 10) % 7], 1)); }
        /* the tidy pairs */
        for (let i = 5; i < 10; i++) if (i < 9 || t < PK1) pairS(K, DX(i), 114, COL[[2, 1, 0, 5, 6][i - 5]]);
        /* the flags */
        const flag = (x, y) => { rbox(Math.round(x) - 1, Math.round(y) - 25, 3, 25, "#FFFFFF"); const wv = Math.sin(t * 5 + x) * 0.8; poly(K, [[x - 1, y - 25], [x - 13, y - 20 + wv], [x - 1, y - 15]], YLW); };
        const flags = () => FL.forEach((a, i) => { if (t > a) flag(DX(5 + i) + 9, 119); });
        /* the last door */
        const op = t < CL ? mov(t, OP, OP1) : 1 - mov(t, CL, CL1), x9 = DX(9);
        if (op > 0.02) { rbox(x9 - 6, 73, 13, 33, "#FFF1C4"); R(x9 - 5, 96, 11, 9, "#EBD9BC"); }
        const w9 = Math.max(3, Math.round(lerp(13, 3, op))); if (op > 0.02) { rbox(x9 + 7 - w9, 73, w9, 33, DC[4]); flags(); }
        if (op <= 0.02) flags();
        const who = (Q) => { const o = t < BK ? mov(t, OUT, OUT + 0.6) : 1 - mov(t, BK, CL), f = Math.round(lerp(105, 109, o)), dn = t > PK && t < WV ? Math.sin(run1(t, PK, WV) * Math.PI) : 0, y = f - 36, sk = tint(n, 8, 10); void sk; const got = t > PK1 - 0.05, wv = t > WV && t < BK, hR = [x9 + 6 + dn, y + 27 + dn * 9], hL = wv ? [x9 - 13 + Math.sin(t * 10) * 2, y + 8] : [x9 - 7, y + 28];
          Q.rbox(x9 - 6, f - 5, 6, 5, "#FFFFFF"); Q.rbox(x9 + 1, f - 5, 6, 5, "#FFFFFF"); smP(Q, n, x9, f - 2, { d: -1, noLegs: 1, dy: dn * 2, aL: hL, aR: hR }); [-5, 1].forEach((a) => { Q.rbox(x9 + a - 1, f - 5, 6, 5, "#FFFFFF"); Q.R(x9 + a, f - 4, 4, 1, "#7FD8AE"); }); if (got) { pairS(Q, hR[0], hR[1] + 6, COL[6]); Q.R(Math.round(hR[0]) - 2, Math.round(hR[1]) - 1, 4, 2, tint(n, 8, 10)); } };
        if (op > 0.02) { if (t > OUT + 0.3 && t < BK + 0.2) who(K); else who(clip(K, x9 - 5, 74, x9 + 7, 108)); }
        /* the agent with its clipboard */
        { const nx = FL.findIndex((a) => t < a), a = nx < 0 ? 1e9 : FL[nx], near = t > a - 0.45, up = t > a - 0.45 && nx >= 0 ? mov(t, a - 0.45, a) : 0, lst = FL.some((q) => t >= q && t < q + 0.3), wv = t > WV + 0.3 && t < BK, base = [cx + 8, F - 8], tgt = [DX(5 + Math.max(0, nx)) + 9, 118], h = lst ? [cx + 13, 122] : near ? [lerp(base[0], tgt[0], up), lerp(base[1], tgt[1], up)] : wv ? [cx + 11, F - 24 + Math.sin(t * 10) * 1.5] : base; ell(K, cx, F, 9, 1, "#C3CFE0"); if (nx >= 0 && t > 5.6 && t < a) flag(h[0] + 1, h[1] + 2);
          botS(K, cx, F, s, SK, { na: 1, step: ft(t, go, 9), d: t > OP ? 2 : 1, up: t > 1.6 ? 1 : 0, wide: t > RO && t < RO1 + 0.1 ? 1 : 0, happy: wv ? 1 : 0 }); armB(K, cx, F, s, 1, [(cx + 5 + h[0]) / 2, (F - 8 + h[1]) / 2], h); const c = [cx - 9, F - 11]; rbox(Math.round(c[0]) - 5, c[1] - 6, 9, 12, "#EBCFA3"); R(Math.round(c[0]) - 4, c[1] - 4, 7, 9, "#FFFFFF"); [0, 1, 2].forEach((q) => R(Math.round(c[0]) - 3, c[1] - 2 + q * 2, 5, 1, "#A9AFBF")); R(Math.round(c[0]) - 2, c[1] - 6, 3, 2, "#A9B4C8"); armB(K, cx, F, s, -1, [cx - 7, F - 7], [c[0] + 1, c[1] + 4]); }
      }, (g) => { const A = mpl(g, "first six months", { size: 19, fill: "#FFFFFF" }).g, B = mpl(g, "one full time person", { size: 19, fill: "#FFFFFF" }).g; return (t) => { popQ(A, t, 0.4, 37, 14); popQ(B, t, FL[0] + 0.5, DX(7), 64); }; });
    },
  };
  SC.tentpegs = {
    dur: 24.6, still: 23,
    build(svg, api) {
      const n = "pamY", PG = [[14, 125], [35, 127], [73, 127], [94, 125]], PT = [4, 5.5, 7, 8.5], TX = 54, TF = 121, s = 0.62, UP = 0.5, UP1 = 2.4, WK = 2.7, WK1 = 3.7, RN = 9.7, RN1 = 10.7, OUT = 11, OUT1 = 11.7, DR = 13, LK = 13.3, LT = 14.1, NO = 14.9, NO1 = 16.1, BK = 16.4, BK1 = 17.6, IN = 17.7, IN1 = 18.2, HC = 18.4, CH = 19, CH1 = 20, ND = 20.1, SD = 20.7, SD1 = 21.1, GU = 21.4, GU1 = 22.8;
      const W = [[0, -14, 130], [2.6, -14, 130], [3.7, 26, 130], [4.9, 26, 130], [5.3, 47, 131], [6.4, 47, 131], [6.8, 85, 131], [7.9, 85, 131], [8.3, 106, 130], [RN, 106, 130], [RN1, 146, 112], [OUT1, 146, 112], [DR, 146, 142], [BK, 146, 142], [BK1, 146, 112], [HC, 146, 112], [CH, 152, 112], [CH1, 157, 130], [40, 157, 130]];
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K, [cx, cf] = kfE(t, W), go = goesK(t, W), gu = t > GU && t < GU1 ? Math.sin(run1(t, GU, GU1) * Math.PI) : 0;
        /* the lawn */
        lawn(K, 200, 150, 62, 22); cloudS(K, 74 + Math.round(t * 0.4 + gu * 4), 16); cloudS(K, 128 + Math.round(t * 0.3 + gu * 4), 28); [[8, 78], [30, 72], [112, 70], [126, 76]].forEach(([x, y], i) => { R(x + Math.round(gu * 2), y - 2, 1, 2, "#5FC296"); R(x, y, 1, 4, "#5FC296"); pxDisc(K, x + Math.round(gu * 2), y - 3, 2, ["#FFFFFF", "#CDB8FF", "#FFE27A", "#FFFFFF"][i]); K.P(x + Math.round(gu * 2), y - 3, YLW); });
        for (let i = 0; i < 9; i++) { const x = 6 + i * 23, y = 143 + (i % 3) * 2; R(x + Math.round(gu * 2), y - 3, 1, 3, "#8FCFA5"); R(x, y, 1, 3, "#8FCFA5"); }
        /* the gust */
        if (gu > 0) { const u = run1(t, GU, GU1); [[20, 0], [44, 0.16], [78, 0.05], [112, 0.22], [140, 0.1]].forEach(([y, o], i) => { const q = cl((u - o) / 0.75), a = lerp(-70, 215, q), l = 46; if (q > 0 && q < 1) { for (let j = 0; j < l; j++) R(Math.round(a + j), Math.round(y + Math.sin((a + j) / 14 + i) * 2.5), 1, j % 9 === 8 ? 0 : 2, "#FFFFFF"); if (i % 2 === 0) spinB(K, a + 60, y + 8, t * 8, (Q) => { ell(Q, Math.round(a + 60), y + 8, 4, 2, OUTL); ell(Q, Math.round(a + 60), y + 8, 3, 1, "#7FD8AE"); }); } }); }
        /* the car */
        const hatch = t < OUT - 0.2 ? mov(t, RN1 - 0.1, OUT - 0.1) : 1 - mov(t, IN1, HC); carB(K, 156, 100, hatch);
        /* the person, first behind the tent */
        const up = mov(t, UP, UP1), ay = lerp(110, 50, up) + (t > UP && t < UP1 ? Math.sin(t * 14) * 1.2 : 0), X = Math.round(kfE(t, [[WK, 36], [WK1, 104], [40, 104]])[0]), wk = t > WK && t < WK1, sit = mov(t, SD, SD1), behind = t < WK + 0.55, no = t > NO && t < NO1 ? Math.sin((t - NO) * 10.5) : 0, nod = t > ND && t < SD ? Math.abs(Math.sin((t - ND) * 10)) * 3 : 0;
        const person = () => { const d = t < 3.4 ? 0 : t < RN ? -2 : t < LT ? 2 : t < NO ? -2 : t < NO1 ? (no > 0.3 ? 2 : no < -0.3 ? -2 : 0) : t < ND ? 2 : t < SD1 ? 2 : -2, f = 122, dx = no * 2; ell(K, X + 18, f, 19, 1, "#A3D3B1");
          if (t < SD) { const Y = stand(K, n, X, f, { d, dx, dy: nod, step: ft(t, wk, 8) }); if (t > UP && t < WK) [-1, 1].forEach((k) => arm2(K, n, [X + (k < 0 ? 5 : 31), Y + 46], [X + (k < 0 ? 2 : 34), Math.min(Y + 58, (Y + 46 + ay) / 2 + 12)], [TX + k * 6, Math.max(ay + 5, Y + 12)])); else if (t > LK && t < LT) { rest(K, n, X, Y, -1); arm2(K, n, [X + 31, Y + 46], [X + 38, Y + 52], [X + 33, Y + 34]); } else { rest(K, n, X, Y, -1); rest(K, n, X, Y, 1); } }
          else { const Y = Math.round(lerp(51, 58, sit)); foldC(K, X + 18, 124, 1); sitP(K, n, X, Y, 108, 125, { d, smile: 1 }); const m = [X + 8, Y + 41]; if (sit > 0.9) { mugE(K, m[0] + 2, m[1] + 4, "#8FC3F7"); for (let i = 0; i < 3; i++) R(Math.round(m[0] + Math.sin(t * 4 + i) + gu * (3 - i) * 3), Math.round(m[1] - 8 - i * 3), 1, 2, "#FFFFFF"); } arm2(K, n, [X + 5, Y + 46], [X - 3, Y + 53], sit > 0.9 ? [m[0] - 3, m[1] + 1] : [X - 1, Y + 57]); arm2(K, n, [X + 31, Y + 46], [X + 37, Y + 52], [X + 34, Y + 57]); } };
        if (behind) person();
        /* the tent, just big enough for one */
        { const lean = gu * 0.06 * Math.sin(t * 16) + gu * 0.05, D = leanP(K, TF, lean), wd = lerp(30, 24, up), h = TF - ay, bl = gu * 3; ell(K, TX, TF + 1, 29, 2, "#A3D3B1");
          if (up > 0.4) { seg1(D, [TX - 4, ay + 6], [TX + 3, ay - 5], OUTL, 3); seg1(D, [TX + 4, ay + 6], [TX - 3, ay - 5], OUTL, 3); seg1(D, [TX - 4, ay + 6], [TX + 3, ay - 5], "#EBCFA3", 1); seg1(D, [TX + 4, ay + 6], [TX - 3, ay - 5], "#EBCFA3", 1); }
          poly(D, [[TX, ay], [TX + wd * 0.5 + bl, ay + h * 0.5], [TX + wd, TF], [TX - wd, TF], [TX - wd * 0.5 + bl * 0.6, ay + h * 0.5]], "#7FD8AE"); poly(D, [[TX, ay + 7], [TX - wd * 0.48 + 3 + bl * 0.6, ay + h * 0.52], [TX - wd + 4, TF - 2], [TX - wd * 0.5, TF - 2]], "#BFF0D8", null); [0.45, 0.75].forEach((q) => seg1(D, [TX + wd * q * 0.62, ay + h * q], [TX + wd * q * 0.9, ay + h * Math.min(0.98, q + 0.22)], "#5FC296", 1));
          if (up > 0.6) { const o = [TX, ay + h * 0.32]; poly(D, [o, [TX + 11, TF], [TX - 11, TF]], "#4E8F76"); poly(D, [o, [TX - 11, TF], [TX - 17, TF], [TX - 9, ay + h * 0.75]], "#DDF7EA"); poly(D, [o, [TX + 11, TF], [TX + 17, TF], [TX + 9, ay + h * 0.75]], "#DDF7EA"); D.rbox(TX - 7, TF - 5, 15, 4, "#CDB8FF"); }
          PG.forEach(([px, py], i) => { const a = PT[i], on = t > a - 0.3; if (!on) return; const k = i < 2 ? -1 : 1, from = i % 3 === 0 ? [TX + k * 3 + (gu ? lean * 60 : 0), ay + 9] : [TX + k * (wd - 4), TF - 3], tap = cl((t - a) / 0.75), y = py - lerp(5, 0, Math.floor(tap * 3) / 3), e = [px, y - 4]; const sg = tap < 1 ? 5 : gu * Math.sin(t * 22 + i) * 1.5; const m = [(from[0] + e[0]) / 2, (from[1] + e[1]) / 2 + sg]; seg1(K, from, m, "#8A7FB8", 1); seg1(K, m, e, "#8A7FB8", 1); seg1(K, [px + k * 2, y - 6], [px - k, y + 2], OUTL, 4); seg1(K, [px + k * 2, y - 6], [px - k, y + 1], YLW, 2); if (t > a && t < a + 0.9) { const h = ((t - a) % 0.3) / 0.3; if (h > 0.55) [[-6, -7], [0, -10], [6, -7]].forEach(([p, q]) => seg1(K, [px + p * 0.7, y + q * 0.8 - 2], [px + p, y + q - 2], OUTL, 1)); } }); }
        if (!behind) person();
        /* the chandelier */
        const ch = t > OUT && t < IN1, dr = t < BK ? mov(t, OUT1, DR) : 1 - mov(t, BK, BK1), oz = t < BK ? mov(t, OUT, OUT1) : 1 - mov(t, IN, IN1), chx = lerp(173, 174, dr), chf = lerp(104, 142, dr);
        if (ch && oz > 0.05) { const z = lerp(0.25, 1, oz), sw = go ? Math.sin(t * 13) : Math.sin(t * 5) * Math.max(0, 1 - run1(t, DR, DR + 1.5)); if (dr > 0.3) ell(K, chx, chf + 1, 20, 2, "#A3D3B1"); chandE(z < 0.98 ? zoomP(K, 168, 88, z) : K, chx, chf - Math.abs(go ? Math.sin(t * 13) * 1.5 : 0), sw); [[-18, -40, 0], [16, -20, 1.1], [2, -50, 2.2]].forEach(([a, b, o]) => { if (Math.floor(t * 2.5 + o) % 3 === 0 && z > 0.9) plus(K, chx + a, chf + b, "#8FC3F7"); }); }
        /* the agent */
        { const bang = PT.findIndex((a) => t > a - 0.45 && t < a + 0.95), ham = t < RN - 0.2, x = cx, f = cf, pull = t > OUT && t < IN1, hold = t > CH - 0.4 && t < SD, br = gu > 0.1; ell(K, x, f, 10, 1, "#A3D3B1"); const run = go && t > RN && t < RN1;
          const d = t < RN - 0.8 ? -2 : t < OUT ? 2 : t < DR ? -2 : t < NO ? -2 : t < BK1 ? (t > BK ? 2 : -2) : t < HC ? 2 : -2; botS(K, x, f, s, SK, { na: 1, d, step: ft(t, go, run ? 13 : 9), strain: pull && go ? 1 : br ? 1 : 0, up: t > DR && t < BK ? 1 : 0, unsure: t > NO + 0.4 && t < BK ? 1 : 0, happy: (t > SD1 && !br) || (t > RN - 0.7 && t < RN) ? 1 : 0 });
          const A = (k, h, b = 0) => armB(K, x, f, s, k, [(x + k * 6 + h[0]) / 2 + k * b, (f - 9 + h[1]) / 2 + 1], h);
          if (ham) { let a = 0.5; if (bang >= 0) { const q = t - PT[bang]; if (q > 0 && q < 0.9) { const u = (q % 0.3) / 0.3; a = u < 0.55 ? lerp(-0.35, 1, u / 0.55) : lerp(1, -0.35, (u - 0.55) / 0.45); } else a = 0.9; } const h = [x - 9 - (1 - a) * 1.5, f - 13 - a * 9], e = [h[0] - Math.cos(a * 1.25) * 9, h[1] - Math.sin(a * 1.25) * 9 + 3]; seg1(K, h, e, OUTL, 3); seg1(K, h, e, "#EBCFA3", 1); const q = [Math.sin(a * 1.25), -Math.cos(a * 1.25)]; seg1(K, [e[0] - q[0] * 3, e[1] - q[1] * 3], [e[0] + q[0] * 3, e[1] + q[1] * 3], OUTL, 6); seg1(K, [e[0] - q[0] * 3, e[1] - q[1] * 3], [e[0] + q[0] * 3, e[1] + q[1] * 3], "#A9B4C8", 4); A(-1, h, 1); A(1, [x + 8, f - 5]); }
          else if (pull) { const h = [lerp(x + 11, chx - 19, oz), lerp(f - 13, chf - 17, oz * 0.9 + 0.1)]; A(1, h, 1); A(-1, t > DR && t < BK ? [x - 9, f - 20 + Math.sin(t * 6)] : [x - 8, f - 5]); }
          else if (hold) { const c = [x - 12, f - 4]; rbox(Math.round(c[0]) - 2, Math.round(c[1]) - 27, 4, 29, "#A9B4C8"); rbox(Math.round(c[0]) - 5, Math.round(c[1]) - 28, 10, 25, "#CDB8FF"); R(Math.round(c[0]) - 4, Math.round(c[1]) - 27, 8, 1, "#F1EBFF"); A(-1, [c[0] + 3, c[1] - 9]); const m = [x + 10, f - 13]; mugE(K, m[0] + 3, m[1] + 3, "#8FC3F7"); A(1, m); }
          else { const w = br ? -4 : 0; A(-1, [x - 9, f - 6 + w]); A(1, [x + 9, f - 6 + w]); } }
      }, (g) => { const L = [["build", 14], ["run", 36], ["get paid", 65], ["talk to customers", 116]].map(([q, x]) => [mpl(g, q, { size: 18, fill: "#FFFFFF" }).g, x]), B = mpl(g, "later", { size: 18, fill: "#FFFFFF" }).g; return (t) => { L.forEach(([q, x], i) => popQ(q, t, PT[i] + 0.8, x, 138)); popQ(B, t, HC + 0.1, 180, 84); }; });
    },
  };
  SC.coffeecart = {
    dur: 25, still: 23.6,
    build(svg, api) {
      const n = "pamY", G = 122, s = 0.6, HC = 162, hy = (x) => G - 52 * Math.exp(-(((x - HC) / 27) ** 2)), BL = [1.3, 2.2, 3.1], IN = 3.2, IN1 = 4.3, RG = 4.7, RG1 = 6.1, H0 = 5.2, H1 = 7.2, H2 = 8.6, H3 = 10.6, TR = 9, WK = 9.6, WK1 = 13.4, GV = 13.8, GV1 = 14.4, LS = 14.6, LS1 = 17, WV = 17.1, PB = 17.4, PB1 = 18.1, C0 = 17.2, C1 = 20.6, SIP = 21.5, X1 = 257, PX = [308, 342, 376], PN = ["stanG", "kelL", "jimL"];
      const cam0 = (t) => kfE(t, [[10.2, 0], [13.6, 200], [PB, 200], [PB1, 96], [19, 100], [C1, 200], [40, 200]])[0], cartX = (t) => kfE(t, [[C0, 84], [19, 162], [C1, 229], [40, 229]])[0];
      return pxStage(svg, api, (K0, t) => {
        const cam = Math.round(cam0(t)), K = slide(K0, -cam, 0), { R, rbox } = K;
        /* sky and far hills move less than the meadow */
        K0.vgrad(0, 0, 200, 96, "#BFE6FF", "#F6FCFF", 6); sunC(K0, 192 - Math.round(cam * 0.1), 17, 9); [[30, 18], [110, 28], [230, 16], [300, 30]].forEach(([x, y]) => cloudS(K0, Math.round(x - cam * 0.35), y)); [[20, 60, 16], [140, 70, 20], [260, 66, 15]].forEach(([x, a, b]) => ell(K0, Math.round(x - cam * 0.4), 100, a, b, "#D5F2DF"));
        for (let x = cam; x < cam + 200; x++) { const y = Math.round(Math.min(98 + 3 * Math.sin(x / 40), hy(x) - 6)); R(x, y, 1, 150 - y, "#C6EED2"); const hi = y < 94; if (hi) K.R(x, y, 1, Math.max(1, 117 - Math.round(((x - HC) / 9) ** 2) - y), "#B7E7C6"); R(x, y, 1, 1, hi ? "#7CC596" : "#A9DDBB"); }
        for (let i = 0; i < 90; i++) { const x = (i * 53 + 9) % 410, y = 104 + ((i * 31) % 44); if (Math.abs(x - HC) < 50 && y < 118) continue; if (x > cam - 4 && x < cam + 204) { R(x, y, 1, 2, "#A3DAB6"); R(x + 2, y - 1, 1, 3, "#A3DAB6"); } }
        for (let i = 0; i < 9; i++) { const x = HC - 30 + i * 8, y = Math.round(hy(x)) + 6 + (i % 3) * 6; R(x, y, 1, 2, "#8FCFA5"); R(x + 2, y - 1, 1, 3, "#8FCFA5"); } [[16, 112, 0], [138, 134, 1], [168, 104, 2], [186, 116, 0], [158, 128, 1]].forEach(([x, y, c]) => { R(x, y, 1, 4, "#5FC296"); pxDisc(K, x, y - 1, 2, ["#FFFFFF", "#CDB8FF", "#FFE27A"][c]); K.P(x, y - 1, YLW); });
        /* the bus stop */
        { poly(K, [[282, 116], [420, 116], [420, 132], [274, 132]], "#F0F3F8", null); R(274, 132, 140, 2, "#C3CCDA"); R(256, 134, 160, 16, "#DDE6F2"); for (let x = 268; x < 410; x += 26) R(x, 146, 14, 1, "#FFFFFF"); K.rbox(330, 40, 90, 6, "#8FAAF8"); R(331, 41, 88, 1, "#C9D6FF"); rbox(334, 46, 4, 72, "#A9B4C8"); R(338, 47, 80, 60, "#E6F4FF"); [352, 376].forEach((x) => { R(x, 50, 6, 1, "#FFFFFF"); R(x - 2, 54, 4, 1, "#FFFFFF"); }); rbox(338, 106, 80, 4, "#EBCFA3");
          rbox(303, 34, 3, 84, "#A9B4C8"); rbox(296, 22, 18, 18, YLW); { const x = 300, y = 26; R(x, y, 10, 8, OUTL); R(x + 1, y + 1, 3, 3, "#DDF1FF"); R(x + 6, y + 1, 3, 3, "#DDF1FF"); R(x + 1, y + 8, 2, 1, OUTL); R(x + 7, y + 8, 2, 1, OUTL); R(x + 1, y + 6, 2, 1, YLW); R(x + 7, y + 6, 2, 1, YLW); } }
        /* the people in line */
        const got = t > GV1, sip = mov(t, SIP, SIP + 0.5);
        [2, 1, 0].forEach((i) => { const X = PX[i], f = 124, Y = f - 71, ph = (t + i * 1.1) % 3.3, ya = ph < 1.4 && !(i === 0 && t > GV - 0.2) && t < SIP - 0.3 + i, tk = i === 0 && t > LS && t < LS1, late = t > C1 - 1; ell(K, X + 18, f, 19, 1, "#CBD5E3"); const drink = i === 0 && sip > 0.9; stand(K, PN[i], X, f, { d: -2, ah: ya || (tk && Math.floor(t * 5) % 2) ? 1 : 0, shut: ya || drink ? 1 : 0, dy: i && late ? Math.round(Math.sin(t * 3 + i)) : 0, smile: !ya && !tk && (late || (i === 0 && got)) && !drink ? 1 : 0 });
          if (i === 0 && got) { const h = [lerp(X + 9, X + 10, sip), lerp(Y + 47, Y + 34, sip)]; cup(K, h[0] + 3, h[1] + 5); if (sip < 0.5) [0, 1].forEach((q) => R(Math.round(h[0] + 1 + q * 3), Math.round(h[1] - 12 + Math.sin(t * 4 + q)), 1, 3, "#A9C6DA")); arm2(K, PN[i], [X + 5, Y + 46], [X - 3, Y + 53], h); rest(K, PN[i], X, Y, 1); }
          else if (i === 0 && t > GV) { const u = mov(t, GV, GV1); arm2(K, PN[i], [X + 5, Y + 46], [X - 1, Y + 54], [lerp(X + 1, X - 6, u), lerp(Y + 57, Y + 50, u)]); rest(K, PN[i], X, Y, 1); }
          else if (ya && i === 1) { rest(K, PN[i], X, Y, 1); arm2(K, PN[i], [X + 5, Y + 46], [X - 1, Y + 52], [X + 10, Y + 36]); } else { rest(K, PN[i], X, Y, -1); rest(K, PN[i], X, Y, 1); } });
        /* the cart */
        const cx = cartX(t), roll = t > C0 && t < C1, nb = BL.filter((b) => t > b).length, lb = nb ? BL[nb - 1] : 0, a0 = Math.max(-0.3, Math.min(0.3, Math.atan2(hy(cx + 14) - hy(cx - 14), 28))), cf = t > C0 ? (hy(cx - 19) + hy(cx + 19)) / 2 : G, serve = t > C1 + 0.5;
        ell(K, cx, cf + 2, 36, 2, "#A3D3B1");
        if (!nb) { [0, 1, 2].forEach((i) => rbox(62 + i * 3, 116 - i * 4, 44 - i * 5, 5, i % 2 ? "#BFF0D8" : "#EBCFA3")); [58, 110].forEach((x) => { ell(K, x, 119, 9, 4, OUTL); ell(K, x, 119, 8, 3, YLW); ell(K, x, 119, 4, 1, "#FFFFFF"); }); poly(K, [[72, 104], [96, 104], [99, 108], [69, 108]], "#CDB8FF"); }
        const inside = () => { if (serve) { const u = mov(t, C1 + 0.5, C1 + 0.8); botS(clip(K, cx - 30, 0, cx + 30, G - 38), cx - 10, G - 24 + (1 - u) * 20, 0.68, LI, { d: 2, happy: 1, na: 1 }); } };
        const drawCart = (Q) => cartC(Q, cx, cf, nb, nb && t < lb + 0.16 ? (1 - (t - lb) / 0.16) * 12 : 0, cx / 9, inside); if (Math.abs(a0) > 0.07 && roll) spinB(K, cx, cf, a0, drawCart); else drawCart(K);
        BL.forEach((b) => { if (t > b && t < b + 0.7) { const u = (t - b) / 0.7; [[-34, 0], [34, 0], [-22, -10], [24, -12]].forEach(([p, q]) => puff(K, 84 + p * (1 + u * 0.3), G - 4 + q * (1 + u), 5 * (1 - u), "#FFFFFF")); } }); if (nb === 3 && (t < 9 || t > C1)) [[-24, -72, 0], [28, -58, 0.9], [-6, -44, 1.7], [22, -26, 2.4]].forEach(([p, q, o]) => { if (Math.floor(t * 2 + o * 2) % 4 === 0) plus(K, cx + p, cf + q, "#6C8EF5"); });
        /* the three agents */
        const bot = (i) => { const C = [SK, MA, LI][i], work = [[38, 128], [130, 128], [84, 141]][i]; let P, o = {}, H = 0;
          if (t < IN + 0.4) { P = work; const nx = BL.find((b) => t < b + 0.25), q = nx === undefined ? 1 : t < nx ? run1(t, nx - 0.5, nx) : 1; H = 1; o = { d: i === 0 ? 2 : i === 1 ? -2 : 0, sw: nx === undefined ? 0.3 : t < nx - 0.16 ? lerp(0.3, 1, io(cl((t - nx + 0.7) / 0.5))) : t < nx ? lerp(1, 0, run1(t, nx - 0.16, nx)) : 0 }; void q; }
          else if (t < C0) { const to = [[128, 0], [148, 0], [168, 0]][i], u = mov(t, IN + 0.4, IN + 1.5 + i * 0.1), x = lerp(work[0], to[0], u); P = [x, Math.max(lerp(work[1], hy(to[0]) + 4, u), i === 0 && u > 0 && u < 1 ? 140 - Math.abs(u - 0.5) * 24 : 0)]; o = { d: t < WK + 0.6 ? -2 : 2, go: u > 0 && u < 1, happy: t > IN + 1.6 && t < RG1 ? 1 : 0 }; }
          else if (t < C1 + 0.05) { const q2 = mov(t, 19.2, 20.2), x = cx + [-41, -56, lerp(47, 14, q2)][i]; P = [x, i === 2 ? lerp(hy(x) + 3, 141, q2) : hy(x) + (i === 1 ? 5 : 3)]; o = { d: 2, go: 1, push: i < 2 ? 1 : q2 > 0.15 ? 0 : 2, strain: a0 < -0.1 && i < 2 ? 1 : 0 }; const u = mov(t, C0, C0 + 0.5); const f0 = [128, 148, 168][i]; if (u < 1) P = [lerp(f0, x, u), Math.max(lerp(hy(f0) + 4, P[1], u), i < 2 ? 140 - Math.abs(u - 0.5) * 24 : 0)]; }
          else { if (i === 2 && serve) return; const u = mov(t, C1, C1 + 0.9), x0 = cx + [-41, -56, 14][i], x1 = [cx + 22, cx - 16, cx + 14][i]; P = [lerp(x0, x1, i === 2 ? mov(t, C1, C1 + 0.5) : u), lerp(i === 2 ? 141 : hy(x0) + 3, i === 2 ? 141 : 142, u)]; o = { d: 2, go: u < 1, happy: t > SIP ? 1 : 0, cheer: t > SIP + 0.4 ? 1 : 0 }; }
          const [x, f] = P; ell(K, x, f, 9, 1, "#A3D3B1"); botS(K, x, f, s, C, { na: 1, d: o.d, step: ft(t, o.go, 10), happy: o.happy || 0, strain: o.strain || 0 }); const A = (k, h) => armB(K, x, f, s, k, [(x + k * 6 + h[0]) / 2 + k, (f - 9 + h[1]) / 2 + 1], h, C);
          if (H) { const k = i === 1 ? -1 : 1, sw = o.sw, h = [x + k * (11 - sw * 3), f - 12 - sw * 14], a = lerp(0.1, 1.9, sw), e = [h[0] + k * Math.cos(a) * 11, h[1] - Math.sin(a) * 11]; seg1(K, h, e, OUTL, 3); seg1(K, h, e, "#EBCFA3", 1); const q = [Math.sin(a) * k, Math.cos(a)]; seg1(K, [e[0] - q[0] * 3, e[1] - q[1] * 3], [e[0] + q[0] * 3, e[1] + q[1] * 3], OUTL, 6); seg1(K, [e[0] - q[0] * 3, e[1] - q[1] * 3], [e[0] + q[0] * 3, e[1] + q[1] * 3], "#A9B4C8", 4); A(k, h); A(-k, [x - k * 9, f - 6]); }
          else if (o.push) { if (o.push === 1) { A(1, [x + 11, f - 13]); A(-1, i === 0 ? [x - 2, f - 6] : [x - 9, f - 7]); } else { const h = [x - 11, f - 12]; seg1(K, h, [cx + 31, cf - 14], "#8A7FB8", 1); A(-1, h); A(1, [x + 9, f - 7]); } }
          else if (o.cheer) { const b = Math.sin(t * 7 + i) * 1.5; A(-1, [x - 12, f - 27 + b]); A(1, [x + 12, f - 27 - b]); } else { A(-1, [x - 9, f - 6]); A(1, [x + 9, f - 6]); } };
        const inFront = t > C0 && t < C1 + 0.3; [0, 1, 2].forEach((i) => { if (!(inFront && i === 2)) bot(i); }); if (inFront) bot(2);
        /* the person with the bell and the tray */
        { const X = Math.round(kfE(t, [[IN, -44], [IN1, 12], [WK, 12], [WK1, X1], [40, X1]])[0]), wk = (t > IN && t < IN1) || (t > WK && t < WK1), f = Math.round(Math.min(125, hy(X + 18) + 3)), Y = f - 71, rg = t > RG && t < RG1, d = t < IN1 ? 2 : rg ? 2 : t < 7 ? (Math.floor(t * 1.6) % 2 ? 2 : -2) : t < H2 ? 2 : t < TR ? -2 : t < WV ? 2 : t < C1 ? -2 : 2, tray = t > TR, ear = t > LS && t < LS1, wv = t > WV && t < 19.4;
          if (t > IN) { ell(K, X + 18, f, 19, 1, "#A3D3B1"); stand(K, n, X, f, { d, up: t > H1 && t < H2 ? 0 : 0, step: ft(t, wk, 9), smile: t > WK1 - 0.4 || wv ? 1 : 0 });
            if (rg) { const dn = Math.abs(Math.sin((t - RG) * 9)) * 5; arm2(K, n, [X + 31, Y + 46], [X + 40, Y + 42], [X + 46, 76 - dn + 1]); rest(K, n, X, Y, -1); if (dn < 2.5) [[50, 68], [58, 64], [66, 68]].forEach(([p, q], i) => seg1(K, [p, q], [p + (i - 1) * 4, q - 4], OUTL, 1)); }
            else if (tray) { const u = mov(t, TR, TR + 0.4), h = [lerp(X + 36, X + 35, u), lerp(Y + 57, Y + 50, u)], one = t > GV + 0.1, gv = mov(t, GV, GV1), bk = mov(t, GV1 + 0.1, LS + 0.2);
              { const Q = [X + 41, Math.round(h[1]) - 3]; if (gv < 0.02 || bk > 0.9) {} const cp = one ? [Q[0] - 6] : [Q[0] - 6, Q[0] + 6]; if (t < GV + 0.1 || bk > 0.3) { cp.forEach((a, i) => { cup(K, a, Q[1]); [0].forEach((q) => R(a + q, Q[1] - 17 + Math.round(Math.sin(t * 4 + i)), 1, 3, "#A9C6DA")); }); rbox(Q[0] - 13, Q[1], 27, 4, "#8FC3F7"); arm2(K, n, [X + 31, Y + 46], [X + 37, Y + 55], [X + 38, h[1] + 3]); } else { rbox(X - 9, Y + 52, 24, 4, "#8FC3F7"); cup(K, X - 2, Y + 52); const e = [lerp(X + 40, PX[0] - 4, gv), Y + 47]; if (t < GV1) cup(K, e[0] + 3, e[1] + 4); arm2(K, n, [X + 31, Y + 46], [X + 33, Y + 54], [Math.min(e[0], X + 40), e[1] + 2]); arm2(K, n, [X + 5, Y + 46], [X - 1, Y + 53], [X + 4, Y + 56]); } }
              if (t < GV + 0.1 || bk > 0.3) { if (ear) arm2(K, n, [X + 5, Y + 46], [X - 5, Y + 38], [X, Y + 24]); else if (wv) arm2(K, n, [X + 5, Y + 46], [X - 5, Y + 36], [X - 9 + Math.sin(t * 9) * 4, Y + 16]); else rest(K, n, X, Y, -1); } }
            else { rest(K, n, X, Y, -1); rest(K, n, X, Y, 1); } } }
        /* the hedgehog */
        if (t > H0 && t < H3) { const x = kfE(t, [[H0, 206], [H1, 104], [H2, 104], [H3, -14]])[0], go = t < H1 || t > H2; ell(K, x, 143, 11, 1, "#A3D3B1"); hedge(K, x, 143, -1, { step: ft(t, go, 8), up: go ? 0 : 3 }); }
      }, (g) => { const A = mpl(g, "built", { size: 19, fill: "#FFFFFF" }).g, B = mpl(g, "ask people", { size: 19, fill: "#FFFFFF" }).g, C = el("g", {}, g); void C; return (t) => { const c = cam0(t); popQ(A, t < C1 ? t : t - C1 + 4, BL[2] + 0.4, Math.max(-60, cartX(t) - c), 34, t < C1 ? C0 : 1e9); popQ(B, t, LS + 0.1, 128 + 200 - c, 46 - 36 + 6); }; });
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
