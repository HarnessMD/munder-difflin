/* Bright coded scenes for "Muse Glimmer 1.5: will it run on yours?". Vanilla JS, no library.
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
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, MNL); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  /* the same painter, cut to a rectangle */
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  /* a label of two lines in a box of a fixed size */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.2 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };
  /* the model: a small round lamp robot, mint body, a face that gives light. aL and aR are the points its hands hold */
  const glim = (K, cx, cy, r, o = {}) => {
    const { d = 0, up = 0, happy = 0, aL, aR, lit = 1, feet = 1, halo = 1 } = o, { R, P, rbox } = K; cx = Math.round(cx); cy = Math.round(cy);
    if (lit && halo) [2, 1.65, 1.3].forEach((q) => pxDisc(K, cx, cy, Math.round(r * q), "rgba(255,222,120," + 0.17 * lit + ")"));
    const lw = Math.max(3, Math.round(r * 0.24)), hr = Math.max(2, Math.round(r * 0.18)), fw = Math.max(5, Math.round(r * 0.5)), fh = Math.max(4, Math.round(r * 0.24)); if (feet) [-1, 1].forEach((k) => rbox(cx + k * Math.round(r * 0.45) - (fw >> 1), cy + r - 2, fw, fh + 1, MNT));
    const limb = (k, to) => { const a = [cx + k * (r - 1), cy + Math.round(r * 0.35)], b = to || [cx + k * (r + Math.round(r * 0.28)), cy + Math.round(r * 0.75)]; if (lw > 6) { const run = (c, z) => { for (let i = 0; i <= 40; i++) pxDisc(K, Math.round(lerp(a[0], b[0], i / 40)), Math.round(lerp(a[1], b[1], i / 40)), z, c); }; run(OUTL, (lw >> 1) + 1); run(MNT, lw >> 1); } else { seg1(K, a, b, OUTL, lw + 2); seg1(K, a, b, MNT, lw); } pxDisc(K, Math.round(b[0]), Math.round(b[1]), hr + 1, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), hr, MNL); };
    if (!aL) limb(-1); if (!aR || r > 30) limb(1, aR);
    const bw = Math.max(2, Math.round(r * 0.17)); R(cx - (r > 30 ? 2 : 0), cy - r - bw - 1, r > 30 ? 5 : 1, bw + 2, OUTL); pxDisc(K, cx, cy - r - bw - 2, bw + 1, OUTL); pxDisc(K, cx, cy - r - bw - 2, bw, lit ? "#FFE08C" : "#E4E4DC");
    pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, MND); pxDisc(K, cx - Math.round(r * 0.05), cy - Math.round(r * 0.07), Math.round(r * 0.93), MNT);
    const f = Math.round(r * 0.72); pxDisc(K, cx, cy, f + 1, OUTL); pxDisc(K, cx, cy, f, lit ? "#FFE9A0" : "#ECEBE2"); pxDisc(K, cx, cy, Math.round(f * 0.82), lit ? "#FFF6D0" : "#F6F5EE");
    const ex = Math.round(r * 0.28), ew = Math.max(2, Math.round(r * 0.13)), eh = Math.max(3, Math.round(r * 0.26)), dx = Math.round(d * r * 0.14), dy = -Math.round(up * r * 0.16); [-1, 1].forEach((k) => { const x = cx + k * ex + dx - (ew >> 1), y = cy - Math.round(r * 0.22) + dy; if (happy) { const w = Math.max(3, ew); for (let i = 0; i < w; i++) R(x + i, y + Math.round(Math.abs(i - (w - 1) / 2) * 0.9), 1, Math.max(1, Math.round(r / 22)) + (r > 30 ? 1 : 0), OUTL); } else { rbox(x, y, ew, eh, OUTL); R(x, y, ew, eh, OUTL); R(x, y, Math.max(1, ew >> 1), Math.max(1, ew >> 1), "#FFFFFF"); } });
    const m = Math.max(2, Math.round(r * 0.2)), th = Math.max(1, Math.round(r / 20)), my = cy + Math.round(r * 0.24) + dy; for (let i = -m; i <= m; i++) R(cx + dx + i, my + Math.round((1 - (i * i) / (m * m)) * Math.max(1, m * 0.55)), 1, th, OUTL);
    if (aL) limb(-1, aL); if (aR && r <= 30) limb(1, aR);
  };
  /* the eyes on a computer's screen */
  const eyes = (K, x, y, d = 0, up = 0) => [-5, 4].forEach((a) => { K.R(x + a, y, 3, 4, OUTL); K.P(x + a + (d > 0 ? 2 : 0), y + (up ? 0 : 1), "#FFFFFF"); });
  /* a laptop on two legs. top of the lid to the floor is h */
  const lapt = (K, cx, foot, w, sh, h, o = {}) => { const { step = 0, d = 1, up = 0, sit = 0, smile = 1 } = o, { R, box, rbox } = K; cx = Math.round(cx); const top = foot - h, by = top + sh, lh = h - sh - 7; if (!sit) [-1, 1].forEach((k) => { const l = step && (step === 1) === (k > 0) ? 2 : 0; R(cx + k * Math.round(w * 0.25) - 2, by + 6, 4, lh - 1 - l, OUTL); R(cx + k * Math.round(w * 0.25) - 1, by + 6, 2, lh - 2 - l, "#8E949E"); R(cx + k * Math.round(w * 0.25) - 3, foot - 2 - l, 7, 3, OUTL); });
    rbox(cx - (w >> 1), top, w, sh + 1, "#8E949E"); R(cx - (w >> 1) + 1, top + 1, w - 2, 1, "#C9CFD6"); R(cx - (w >> 1) + 3, top + 3, w - 6, sh - 5, "#F4F8FF"); poly(K, [[cx - (w >> 1), by], [cx + (w >> 1) - 1, by], [cx + (w >> 1) + 2, by + 6], [cx - (w >> 1) - 3, by + 6]], "#C9CFD6"); for (let x = -(w >> 1) + 4; x < (w >> 1) - 5; x += 4) R(cx + x, by + 3, 2, 1, "#6E7480");
    const ey = top + Math.round(sh * 0.32); eyes(K, cx + d * 2, ey, d, up); const my = ey + 7; if (smile) { R(cx + d * 2 - 2, my + 1, 5, 1, OUTL); R(cx + d * 2 - 3, my, 1, 1, OUTL); R(cx + d * 2 + 3, my, 1, 1, OUTL); } else R(cx + d * 2 - 2, my, 5, 1, OUTL); };
  /* a graphics card on two feet: two fans, a bracket down one side */
  const gpuC = (K, cx, foot, h, o = {}) => { const { step = 0, d = 1, t = 0 } = o, { R, rbox, box } = K; cx = Math.round(cx); const top = foot - h, bh = h - 9; [-1, 1].forEach((k) => { const l = step && (step === 1) === (k > 0) ? 2 : 0; R(cx + k * 7 - 2, top + bh - 1, 4, 9 - l, OUTL); R(cx + k * 7 - 1, top + bh, 2, 7 - l, "#8E949E"); R(cx + k * 7 - 3, foot - 2 - l, 7, 3, OUTL); }); box(cx - 19, top + 2, 4, bh - 4, "#C9CFD6"); rbox(cx - 16, top, 32, bh, "#6E7BA8"); R(cx - 15, top + 1, 30, 1, "#A9B4D8"); for (let y = top + 16; y < top + bh - 6; y += 3) R(cx + 15, y, 3, 2, "#FFE08C"); rbox(cx - 11, top + 3, 22, 11, "#F4F8FF"); eyes(K, cx + d, top + 5, d); R(cx + d - 1, top + 11, 3, 1, OUTL); K.P(cx + d - 2, top + 10, OUTL); K.P(cx + d + 2, top + 10, OUTL);
    [top + 23, top + 41].forEach((y) => { pxDisc(K, cx, y, 9, OUTL); pxDisc(K, cx, y, 8, "#39405E"); for (let i = 0; i < 4; i++) { const a = t * 5 + (i * Math.PI) / 2; seg1(K, [cx + Math.cos(a) * 2, y + Math.sin(a) * 2], [cx + Math.cos(a + 0.5) * 6, y + Math.sin(a + 0.5) * 6], "#A9B4D8", 2); } pxDisc(K, cx, y, 2, "#FFFFFF"); }); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Muse Glimmer 1.5: will it run on yours?", (K, t) => {
        const { R, P, box, rbox } = K, FL = 124;
        K.vgrad(0, 0, AW, FL, "#EAF4FF", "#FBFDFF", 8); for (let x = 9; x < AW; x += 16) R(x, 0, 1, FL - 5, "#DCEAF8"); R(0, FL - 5, AW, 5, "#FFFFFF"); R(0, FL, AW, 1, "#D8C7A4"); R(0, FL + 1, AW, AH - FL, "#EBD9BC"); for (let y = FL + 9; y < AH; y += 9) { R(0, y, AW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < AW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        const cx = 114, cy = 92 + Math.round(Math.sin(t * 2.4)), r = 53;
        /* its light fills the room */
        [170, 135, 102, 76].forEach((q) => pxDisc(K, cx, cy, q, "rgba(255,226,130,0.17)"));
        /* the door: the garden outside, then the frame */
        const X0 = 72, X1 = 140, Y0 = 18; box(X0 - 7, Y0 - 7, X1 - X0 + 14, FL - Y0 + 8, "#C29468"); K.vgrad(X0, Y0, X1 - X0, 74, "#BFE3FA", "#EAF7FF", 6); R(X0, 88, X1 - X0, 20, "#B9E3C6"); R(X0, 108, X1 - X0, FL - 108, "#E6D3B3"); R(X0 - 1, Y0 - 1, X1 - X0 + 2, 1, OUTL); R(X0 - 1, Y0, 1, FL - Y0, OUTL); R(X1, Y0, 1, FL - Y0, OUTL);
        /* the guest: one shoulder is in, the other still behind the frame */
        const C = clip(K, X0, 0, AW, AH); R(X0 + 8, 146, 88, 3, "rgba(38,34,46,0.16)"); const wv = Math.round(Math.sin(t * 5) * 2); glim(C, cx, cy, r, { d: 1, halo: 0, aR: [186, 74 + wv], feet: 1 });
        R(X0 - 6, Y0 - 6, 5, FL - Y0 + 6, "#C29468"); R(X0 - 6, Y0 - 6, 1, FL - Y0 + 6, "#E0BD92"); R(X0 - 1, Y0, 1, FL - Y0, OUTL); [[X0 - 13, 40], [X0 - 15, 60], [X0 - 13, 80]].forEach(([x, y], i) => R(x, y, 4, 1, "#8E949E"));
        /* a picture, a shelf */
        box(262, 14, 40, 28, "#C29468"); K.vgrad(265, 17, 34, 22, "#D9E8FF", "#E6F8EE", 4); poly(K, [[268, 38], [280, 26], [292, 38]], MNT, 0); pxDisc(K, 290, 23, 3, "#FFE08C"); pxPlant(K, 306, 100);
        /* the desk, and the laptop made up as a bed */
        R(206, 150, 112, 2, "rgba(38,34,46,0.16)"); [212, 304].forEach((x) => box(x, 110, 7, 40, "#A37853")); box(204, 98, 118, 12, "#DDB98D"); R(205, 99, 116, 1, "#F2DDBD"); R(205, 106, 116, 3, "#C29468");
        rbox(222, 42, 62, 42, "#8E949E"); R(223, 43, 60, 1, "#C9CFD6"); R(225, 45, 56, 36, "#F4F8FF"); R(228, 48, 16, 1, "#FFFFFF"); poly(K, [[222, 83], [283, 83], [292, 107], [213, 107]], "#C9CFD6"); for (let x = 225; x < 282; x += 5) R(x, 85, 3, 1, "#6E7480");
        rbox(230, 67, 46, 21, "#FFE9A0"); rbox(227, 65, 7, 6, "#FFE9A0"); rbox(272, 65, 7, 6, "#FFE9A0"); R(231, 68, 44, 19, "#FFE9A0"); R(233, 69, 38, 2, "#FFF7D8"); R(233, 85, 40, 2, "#F2D27A"); R(246, 77, 14, 1, "#E3C26A"); R(249, 79, 8, 1, "#E3C26A");
        poly(K, [[215, 92], [290, 92], [298, 118], [207, 118]], "#B69CFF"); poly(K, [[217, 88], [288, 88], [291, 96], [214, 96]], "#FFFFFF"); R(217, 94, 72, 1, "#D9DCE4"); for (let a = 0; a < 3; a++) for (let i = 0; i < 9 + a; i++) R(218 - a * 3 + i * 8, 100 + a * 6, 3, 3, a % 2 ? "#FFFFFF" : "#E6DEFF");
        /* the one with the tape measure */
        const px = 12, py = 82; box(60, Y0 - 4, 6, 132, "#FFE08C"); for (let y = Y0; y < 146; y += 4) R(61, y, y % 12 === Y0 % 12 ? 4 : 2, 1, OUTL); rbox(56, 140, 13, 11, "#6C8EF5"); R(59, 143, 5, 4, "#C9D7FF");
        R(px + 2, py + 63, 34, 3, "rgba(38,34,46,0.16)"); fig(K, "jim", px, py, 1, t % 4 < 2.6 ? 1 : 0); armW(K, "jim", [px + 31, py + 45], [62, 104]);
      });
    },
  };

  SC.ride = {
    dur: 13.4, still: 12.8,
    build(svg, api) {
      /* one scale for all: G pixels to a gigabyte, from the ground up. The line is 17.4 + 1.9 = 19.3 */
      const G = 2.6, FT = 130, LINE = FT - Math.round(19.3 * G), H16 = Math.round(16 * G), H24 = Math.round(24 * G), H32 = Math.round(32 * G), BX = 56, BD = 80;
      const wk = (t, a, b) => (t > a && t < b ? 1 + (Math.floor(t * 7) % 2) : 0), go = (t, a, b, x, y) => lerp(x, y, cl((t - a) / (b - a)));
      const X1 = (t) => (t < 2.8 ? go(t, 0.1, 1.3, -24, BX) : go(t, 2.8, 3.7, BX, 21)), X2 = (t) => (t < 6 ? go(t, 3.7, 4.9, -30, BX) : go(t, 6, 7.1, BX, 114)), X3 = (t) => (t < 9.2 ? go(t, 7, 8.2, -34, BX) : go(t, 9.2, 10.5, BX, 153)), OP = 5.5, SIT = 10.6, LIT = 11.1;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 104, "#CFE9FB", "#F7FCFF", 9); [[24, 40, 6], [31, 37, 8], [40, 41, 6], [120, 28, 5], [127, 26, 7], [135, 29, 5]].forEach(([x, y, r]) => pxDisc(K, x, y, r, "#FFFFFF"));
        for (let x = 0; x < SW; x++) { const h = Math.round(98 + Math.sin(x / 19) * 4); R(x, h, 1, 112 - h, "#C6EBD2"); }
        /* the ride behind the gate */
        const tr = (x) => 122 - Math.max(0, Math.sin(((x - 112) / 60) * Math.PI)) * 78 * (x < 172 ? 1 : 0) - (x >= 172 ? Math.sin(((x - 172) / 50) * Math.PI) * 40 : 0); for (let x = 118; x < SW; x += 10) { const y = Math.round(tr(x)); R(x, y, 2, 122 - y, "#C9BDF2"); } for (let x = 112; x < SW; x++) { const y = Math.round(tr(x)), y2 = Math.round(tr(x + 1)); R(x, Math.min(y, y2) - 1, 1, Math.abs(y2 - y) + 4, "#9C86E8"); }
        R(0, 112, SW, 38, "#E9DFC6"); R(0, 112, SW, 1, "#CDBE9C"); for (let i = 0; i < 26; i++) R((i * 37) % 200, 116 + ((i * 13) % 32), 3, 1, "#D9CCAC");
        /* flags on a string */
        for (let x = 0; x < SW; x++) P(x, 3 + Math.round(Math.sin((x % 50) / 50 * Math.PI) * 4), "#8E949E"); for (let i = 0; i < 16; i++) { const x = 5 + i * 12.6, y = 4 + Math.round(Math.sin((x % 50) / 50 * Math.PI) * 4); for (let j = 0; j < 5; j++) R(x - 3 + Math.floor(j / 1.6), y + j, 7 - 2 * Math.floor(j / 1.6), 1, [MNT, "#FFE08C", "#B69CFF", "#8FC3F7"][i % 4]); }
        /* the bench */
        R(4, 131, 36, 2, "rgba(38,34,46,0.15)"); [6, 33].forEach((x) => box(x, 121, 4, 11, "#83603F")); box(2, 117, 39, 5, "#DDB98D"); R(3, 118, 37, 1, "#F2DDBD");
        /* the height board and its line */
        R(BD - 6, 131, 18, 2, "rgba(38,34,46,0.15)"); box(BD - 5, 27, 11, FT - 25, "#FFFFFF"); for (let m = 4; m <= 36; m += 4) R(BD - 4, FT - Math.round(m * G), m % 8 ? 3 : 5, 1, "#8E949E"); R(BD - 4, LINE + 2, 9, FT - LINE - 1, "#E6DEFF"); for (let m = 4; m < 19; m += 4) R(BD - 4, FT - Math.round(m * G), m % 8 ? 3 : 5, 1, "#8E949E");
        /* far gate post and the open leaf */
        const k = io(cl((t - OP) / 0.5)), leaf = (x0, y0, x1, y1) => { poly(K, [[x0, y0], [x1, y1], [x1, y1 + 38], [x0, y0 + 38]], "#D9F5E6"); for (let i = 1; i < 4; i++) { const q = i / 4; seg1(K, [lerp(x0, x1, q), lerp(y0, y1, q) + 2], [lerp(x0, x1, q), lerp(y0, y1, q) + 36], MND); } seg1(K, [x0, y0 + 19], [x1, y1 + 19], OUTL); };
        box(96, 76, 5, 44, "#6C8EF5"); pxDisc(K, 98, 74, 3, OUTL); pxDisc(K, 98, 74, 2, "#FFE08C"); if (k > 0.5) leaf(100, 78, Math.round(lerp(100, 122, (k - 0.5) * 2)), 78);
        /* the ride car is the robot */
        const lt = t > LIT ? 1 : 0, bob = lt ? Math.round(Math.sin(t * 5)) : 0, cy = 103; R(122, 124, 78, 2, "#6E7480"); R(122, 127, 78, 2, "#6E7480"); for (let x = 124; x < SW; x += 7) R(x, 126, 3, 1, "#8E949E");
        const inCar = t > SIT, mac = () => { const s = wk(t, 7, 8.2) || wk(t, 9.2, 10.5), hop = t > 10.5 && t < SIT + 0.3 ? Math.sin(cl((t - 10.5) / 0.4) * Math.PI) * 6 : 0; if (inCar) lapt(K, 153, 122 + bob - hop + 6, 44, 36, 50, { sit: 1, d: 1 }); else { lapt(K, X3(t), FT, 44, 36, H32, { step: s, d: 1 }); } };
        if (inCar) mac(); poly(K, [[126, 104 + bob], [178, 104 + bob], [174, 121 + bob], [131, 121 + bob]], MNT); R(128, 105 + bob, 48, 2, MNL); [138, 166].forEach((x) => { pxDisc(K, x, 122, 4, OUTL); pxDisc(K, x, 122, 3, "#C9CFD6"); P(x, 122, OUTL); }); glim(K, 184, cy + bob, 14, { d: -1, lit: lt, feet: 0, happy: lt && t > LIT + 0.4, halo: lt });
        /* the yellow line */
        R(33, LINE - 1, BD - 28, 4, OUTL); R(34, LINE, BD - 30, 2, "#FFCA54");
        /* the three who want to ride */
        const st = t > 1.4 && t < 2.5 ? Math.round(Math.abs(Math.sin((t - 1.4) * 5)) * 4) : 0, sat = t > 3.7;
        if (sat) lapt(K, 21, 123, 34, 24, 31, { sit: 1, d: 1, smile: 1 }); else lapt(K, X1(t), FT, 34, 24, H16 + st, { step: wk(t, 0.1, 1.3) || wk(t, 2.8, 3.7), d: t > 2.8 ? -1 : 1, up: st > 0, smile: t < 1.4 || t > 2.6 });
        if (t > 3.7) { gpuC(K, X2(t), FT, H24, { step: wk(t, 3.7, 4.9) || wk(t, 6, 7.1), d: 1, t }); done(K, Math.round(X2(t)), FT - H24 - 11, cl((t - 5.2) / 0.25), 8); }
        if (t > 7 && !inCar) mac(); if (t > 8.4) done(K, inCar ? 153 : Math.round(X3(t)), inCar ? 68 + bob : FT - H32 - 11, cl((t - 8.5) / 0.25), 8);
        /* near gate post, and the leaf while it is shut */
        if (k <= 0.5) leaf(98, 78, Math.round(lerp(92, 99, k * 2)), Math.round(lerp(92, 80, k * 2))); box(89, 86, 6, 50, "#6C8EF5"); R(90, 87, 1, 48, "#A9BEFF"); pxDisc(K, 91, 84, 4, OUTL); pxDisc(K, 91, 84, 3, "#FFE08C");
      }, (g) => {
        pl(g, BD * 4 + 2, 84, "17.4 GB + 1.9 GB", { size: 20 }); const A = mpl(g, "16 GB", { size: 20 }).g, B = mpl(g, "24 GB graphics card", { size: 20 }).g, C = mpl(g, "32 GB Mac", { size: 20 }).g;
        return (t) => { const Y = 566, pp = (n, k, x) => { see(n, k > 0 ? 1 : 0); put(n, x * 4, Y, k || 0.01, k || 0.01); }; pp(A, pop(t, 1.3), X1(t) - 1); pp(B, pop(t, 4.9), t > 6 ? go(t, 6, 7.1, BX + 6, 102) : BX + 6); pp(C, t > 9.2 ? pop(t, 10.9) : pop(t, 8.2), t > 9.2 ? 168 : BX - 1); };
      });
    },
  };

  SC.snail = {
    dur: 14.8, still: 14.2,
    build(svg, api) {
      /* both leave at S0. The bicycle needs 6 months, the snail 28, at one clock: MO seconds to a month */
      const S0 = 0.5, MO = 0.35, B1 = S0 + 6 * MO, S1 = S0 + 28 * MO, XA = 34, XB = 122, FLB = 102, FLS = 140;
      const pos = (t, b) => lerp(XA, XB, cl((t - S0) / (b - S0)));
      const parc = (K, x, y, w, c) => { const { R, box } = K; x = Math.round(x); y = Math.round(y); box(x, y, w, 16, c); R(x + 1, y + 1, w - 2, 1, "#FFFFFF"); };
      const P1 = (t) => { const k = cl((t - B1 - 0.1) / 0.6); if (k <= 0) return [pos(t, B1) - 47, 74]; const q = qb([XB - 47, 74], [112, 4], [153, 64], io(k)); return q; }, P2 = (t) => { const k = io(cl((t - S1 - 0.15) / 0.7)); return [lerp(pos(t, S1) - 51, 151, k), lerp(101, 104, k)]; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 84); K.vgrad(0, 0, SW, 79, "#F1FAF4", "#FBFEFC", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 79, "#E0F2E7");
        R(0, 85, SW, 65, "#EBD9BC"); for (let y = 94; y < SH; y += 9) { R(0, y, SW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < SW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        /* 28 months on the wall, one sheet each */
        const mon = Math.floor((t - S0) / MO + 0.001); box(38, 6, 117, 29, "#C29468"); R(39, 7, 115, 27, "#FFF9EA"); for (let i = 0; i < 28; i++) { const x = 41 + (i % 14) * 8, y = 9 + Math.floor(i / 14) * 13, on = i < mon, fl = i === mon && t > S0 && t < S1, f = fl ? ((t - S0) / MO) % 1 : 0; box(x, y, 8, 11, on ? (i < 6 ? "#8FC3F7" : MNT) : "#FFFFFF", "#A9A4B4"); R(x + 1, y + 1, 6, 2, "#6C8EF5"); if (fl) { const h = Math.max(1, Math.round((1 - f) * 7)); R(x + 1, y + 3, 6, 7, i < 6 ? "#8FC3F7" : MNT); R(x + 1, y + 3, 6, h, "#FFFFFF"); R(x + 1, y + 3 + h - 1, 6, 1, OUTL); } }
        /* a plant that has time to grow */
        box(50, 70, 34, 4, "#DDB98D"); { const g = cl((t - S0) / (S1 - S0)); box(61, 60, 12, 10, "#B69CFF"); R(62, 61, 10, 1, "#D6C8FF"); const h = 5 + Math.round(g * 9); R(66, 60 - h, 2, h, "#5E9A2E"); [[0, -1], [0.05, 1], [0.35, -1], [0.62, 1], [0.86, -1]].forEach(([a, s], i) => { const q = cl((g - a) / 0.14); if (q <= 0 && i > 1) return; const y = 57 - Math.min(h - 1, i * 3), w = Math.round((i < 2 ? 1 : q) * 5); for (let j = 0; j < w; j++) R(67 + s * (j + 1) + (s < 0 ? -1 : 0), y - (j >> 1), 1, j > 0 && j < w - 1 ? 3 : 2, "#7DB548"); }); }
        /* the desk with two trays, one above the other */
        R(148, 145, 52, 2, "rgba(38,34,46,0.18)"); box(150, 84, 52, 62, "#A37853"); R(151, 85, 49, 1, "#C29468"); box(152, 88, 50, 34, "#FFF4DC"); box(148, 80, 54, 5, "#DDB98D"); R(149, 81, 52, 1, "#F2DDBD"); box(148, 120, 54, 5, "#DDB98D"); R(149, 121, 52, 1, "#F2DDBD"); const tray = (y) => { box(150, y, 50, 5, "#8E949E"); R(151, y + 1, 48, 1, "#B8BEC6"); };
        /* the bicycle, there and back */
        const bk0 = t > B1 + 0.9, bx = bk0 ? lerp(XB, -20, cl((t - B1 - 0.9) / 1.9)) : pos(t, B1), mv = t > S0 && (t < B1 || bk0) && bx > -10, m = bk0 ? -1 : 1;
        if (t > S0 && bx > -12) { const c = bx - 40, q = (x) => Math.round(c + m * x), a = mv ? t * 9 : 0.4; [-31, 31].forEach((w) => { const x = q(w); pxDisc(K, x, FLB - 8, 8, OUTL); pxDisc(K, x, FLB - 8, 6, "#F4F8FF"); for (let i = 0; i < 3; i++) { const b = a * m + (i * Math.PI) / 3; seg1(K, [x - Math.cos(b) * 5, FLB - 8 - Math.sin(b) * 5], [x + Math.cos(b) * 5, FLB - 8 + Math.sin(b) * 5], "#B8BEC6"); } P(x, FLB - 8, OUTL); });
          const f = (p, z) => { seg1(K, [q(p[0]), p[1]], [q(z[0]), z[1]], OUTL, 4); seg1(K, [q(p[0]), p[1]], [q(z[0]), z[1]], MNT, 2); }; f([-31, FLB - 8], [-22, FLB - 18]); f([-22, FLB - 18], [-8, FLB - 10]); f([-31, FLB - 8], [-18, FLB - 8]); f([-18, FLB - 8], [-8, FLB - 10]); f([-8, FLB - 10], [31, FLB - 10]); f([-8, FLB - 10], [-11, FLB - 26]); R(Math.min(q(-14), q(-7)), FLB - 28, 8, 2, OUTL); R(q(-22) - 5, FLB - 21, 10, 3, OUTL);
          R(Math.min(q(-8), q(39)), FLB - 13, 48, 4, OUTL); R(Math.min(q(-8), q(39)) + 1, FLB - 12, 46, 2, "#DDB98D");
          const Y = FLB - 48, X = q(-22) - 9; K.agent("dwight", X, Y, 27); look(K, X, Y, m); const p = Math.round(Math.sin(a) * 3); seg1(K, [q(-21), FLB - 21], [q(-16), FLB - 14 + p], OUTL, 3); seg1(K, [q(-16), FLB - 14 + p], [q(-18), FLB - 7 + p], OUTL, 3); seg1(K, [q(-18), FLB - 28], [q(-11), FLB - 27], OUTL, 3); seg1(K, [q(-18), FLB - 28], [q(-12), FLB - 27], tint("dwight", 6, 21), 1); }
        /* the robot */
        const pat = io(cl((t - S1 - 1) / 0.6)), gx = lerp(136, 128, pat), gy = lerp(80, 95, pat), up1 = io(cl((t - B1 - 0.1) / 0.3)) * (1 - io(cl((t - B1 - 0.8) / 0.3))); glim(K, gx, gy, 12, { d: t > B1 + 0.8 && t < S1 - 2 ? 0 : -1, happy: pat > 0.5 || (t > B1 + 0.3 && t < B1 + 1.4), aR: up1 > 0 ? [gx + 13, gy + lerp(9, -10, up1)] : undefined, aL: pat > 0 ? [lerp(gx - 15, 104, pat), lerp(gy + 9, 114 + (t > S1 + 1.6 ? Math.round(Math.abs(Math.sin(t * 6)) * -3) : 0), pat)] : undefined });
        /* the parcels in the trays */
        const a = P1(t), b = P2(t); if (t > S0) parc(K, a[0], a[1], 45, "#CFE4FB"); tray(78);
        /* the snail */
        if (t > S0) { const x = Math.round(pos(t, S1)), w = Math.floor(t * 3) % 2 && t < S1 ? 1 : 0; R(x - 40, FLS, 42, 2, "rgba(38,34,46,0.18)"); rbox(x - 38 - w, FLS - 6, 34 + w, 7, "#FFE9A0"); poly(K, [[x - 10, FLS - 4], [x - 9, FLS - 16], [x - 1, FLS - 17], [x + 1, FLS - 11], [x - 2, FLS]], "#FFE9A0"); R(x - 9, FLS - 5, 6, 4, "#FFE9A0"); [[-7, -22], [-2, -23]].forEach(([p, q]) => { seg1(K, [x + p, FLS - 16], [x + p, FLS + q], OUTL); pxDisc(K, x + p, FLS + q, 1, OUTL); }); R(x - 5, FLS - 14, 2, 3, OUTL); P(x - 5, FLS - 14, "#FFFFFF"); R(x - 3, FLS - 8, 3, 1, OUTL); P(x, FLS - 9, OUTL);
          pxDisc(K, x - 23, FLS - 13, 11, OUTL); pxDisc(K, x - 23, FLS - 13, 10, "#B69CFF"); for (let i = 0; i < 60; i++) { const q = i / 60, z = q * 11.5, rr = 1 + q * 7; P(Math.round(x - 23 + Math.cos(z) * rr), Math.round(FLS - 13 + Math.sin(z) * rr), "#6F55C9"); }
          if (t < S1 + 0.15) { [x - 33, x - 14].forEach((q) => R(q, FLS - 24, 2, 6, OUTL)); } }
        if (t > S0) parc(K, b[0], b[1], 48, "#E6DEFF"); tray(118);
        /* the door they leave from */
        R(0, 144, 40, 3, "rgba(38,34,46,0.18)"); box(-2, 46, 39, 99, "#C9D7FF"); R(0, 47, 36, 2, "#E4ECFF"); poly(K, [[-2, 34], [36, 34], [40, 48], [-2, 48]], "#6C8EF5"); box(6, 68, 24, 77, "#8FA9F8"); R(7, 69, 22, 1, "#C9D7FF"); box(10, 73, 16, 24, "#FFF4C8"); box(10, 104, 16, 30, "#7B97F2"); pxDisc(K, 26, 101, 2, OUTL); P(26, 101, "#FFE08C");
      }, (g) => {
        const p1 = word1(g, "coding and STEM", 17), p2 = word1(g, "facts from memory", 17), A = mpl(g, "five to seven months", { size: 19, fill: "#DCEEFF" }).g, B = mpl(g, "about 28 months", { size: 19, fill: MNL }).g; const D = pl(g, 74, 228, "best models", { size: 18, pad: 7 });
        return (t) => { const a = P1(t), b = P2(t), sh = (n, x) => see(n, x); put(p1, (Math.round(a[0]) + 22.5) * 4, (Math.round(a[1]) + 8.5) * 4); put(p2, (Math.round(b[0]) + 24) * 4, (Math.round(b[1]) + 8.5) * 4); sh(p1, a[0] + 2 > 36 ? 1 : 0); sh(p2, b[0] + 2 > 36 ? 1 : 0); popPut(A, t, B1 + 0.9, 676, 224); popPut(B, t, S1 + 0.95, 698, 382); };
      });
    },
  };
  function word1(p, s, size) { const g = el("g", {}, p); txt(g, 0, size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL }); return g; }

  SC.openbook = {
    dur: 13.4, still: 12.8,
    build(svg, api) {
      const DY = 102, FY = 74, TH = 1.2, PL = 2.6, QM = 3.2, LY = 4.6, LB = 5.4, GL = 6.2, PT = 6.6, CK = 7.9, TK = 8.8, WA = 10, WB = 10.9;
      const Q = [".####.", "##..##", "....##", "...##.", "..##..", "..##..", "......", "..##..", "..##.."];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 124); K.vgrad(0, 0, SW, 119, "#FFF8E6", "#FFFDF6", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 119, "#F8EBC9"); [[6, 32], [162, 32]].forEach(([x, w]) => { box(x, 26, w, 26, "#C29468"); K.vgrad(x + 2, 28, w - 4, 22, "#BFE0F7", "#FFF9E2", 5); R(x + w / 2 - 1, 28, 2, 22, "#C29468"); }); R(100, 0, 1, 119, "#E2CBA3");
        /* two desks, the same */
        const desk = (x) => { R(x, 143, 60, 2, "rgba(38,34,46,0.18)"); box(x + 3, DY + 7, 52, 34, "#A37853"); R(x + 4, DY + 8, 50, 1, "#C29468"); box(x, DY, 58, 8, "#DDB98D"); R(x + 1, DY + 1, 56, 1, "#F2DDBD"); };
        /* left: from memory */
        const wo = t > TH && t < QM + 0.6, fk = wo ? [1, 0.25, 0.9, 0, 0.6, 0.15][Math.floor(t * 6) % 6] : t >= QM + 0.6 ? 0.55 : 1, pu = io(cl((t - PL) / 0.5)), dn = io(cl((t - WA) / 0.5));
        const cy = lerp(lerp(104, 72, pu), 104, dn), cd = (y) => { rbox(33, y, 17, 20, "#FFFFFF"); K.rows(39, y + 6, Q, "#7F63DB"); };
        desk(1); glim(K, 19, DY - 15, 13, { d: wo ? 0 : 1, up: wo ? 1.4 : 0, lit: fk, halo: fk > 0.5 ? 1 : 0, aR: pu > 0 && dn < 1 ? [35, cy + 14] : undefined });
        if (pu > 0 && dn < 1) { cd(Math.round(cy) - 4); pxDisc(K, 34, Math.round(cy + 12), 3, OUTL); pxDisc(K, 34, Math.round(cy + 12), 2, MNL); }
        rbox(30, 97, 24, 4, "#6F55C9"); box(33, 88 + 11, 18, 5, "#6F55C9"); rbox(32, 90, 20, 12, "#8F74E6"); R(33, 91, 18, 2, "#4F3AA0"); R(33, 97, 18, 2, "#FFE08C"); rbox(29, 88, 26, 4, "#8F74E6"); R(31, 89, 22, 1, "#4F3AA0");
        /* right: from your file */
        desk(141); const lay = io(cl((t - LY) / (LB - LY))), fx = lerp(128, 146, lay), fy = lerp(100, 76, lay), gl = cl((t - GL) / 0.3);
        const lean = io(cl((t - LB) / 0.5)); glim(K, 181 - lean * 2, DY - 15 + lean, 13, { d: t > LY ? -1 : 0, lit: 1 });
        const LYN = 88;
        if (lay > 0) { const x = Math.round(fx), y = Math.round(fy), w = 24, h = 27; box(x - 2, y - 2, w + 4, h + 1, "#8FC3F7"); R(x - 1, y - 1, w + 2, 1, "#DCEEFF"); box(x, y, w, h - 2, "#FFFFFF"); [4, 8, 12, 16, 20].forEach((q, i) => { const hot = i === 2 && gl > 0; if (hot) { R(x + 1, y + q - 1, w - 2, 4, "#FFD24A"); } R(x + 3, y + q, i === 4 ? 10 : i === 2 ? 14 : 17, 2, hot ? OUTL : i ? "#B8BEC6" : "#6C8EF5"); }); }
        /* its light falls on the page */
        if (lean > 0) { const a = 0.2 * lean; for (let x = 147; x < 173; x++) { const q = (x - 147) / 26, y0 = lerp(77, 82, q), y1 = lerp(100, 92, q); R(x, y0, 1, y1 - y0, "rgba(255,224,110," + a + ")"); } }
        const pt = io(cl((t - PT) / 0.5)); if (pt > 0) { const e = [lerp(171, 169, pt), lerp(97, LYN + 2, pt)], s = [173, 93]; seg1(K, s, e, OUTL, 5); seg1(K, s, e, MNT, 3); pxDisc(K, Math.round(e[0]), Math.round(e[1]), 3, OUTL); pxDisc(K, Math.round(e[0]), Math.round(e[1]), 2, MNL); }
        /* the two people */
        const A = "kevin", B = "pam", w = cl((t - WA - 0.3) / (WB - WA)), wk = w > 0 && w < 1, ax = Math.round(lerp(60, 67, w)), ay = FY - (wk ? Math.floor(t * 8) % 2 : 0), turnd = t > WA - 0.1;
        R(ax + 2, 138, 34, 2, "rgba(38,34,46,0.2)"); fig(K, A, ax, ay, turnd ? 1 : -1); const scr = io(cl((t - QM - 0.3) / 0.35)) * (1 - io(cl((t - WA + 0.2) / 0.3))), sx = scr > 0.9 ? Math.round(Math.sin(t * 9)) : 0; if (scr > 0) { const e = [ax - 7, ay + 28], h = [lerp(ax - 2, ax + 5 + sx, scr), lerp(ay + 50, ay + 4, scr)]; armW(K, A, [ax + 5, ay + 45], e); seg1(K, e, h, OUTL, 7); seg1(K, [ax + 3, ay + 43], e, tint(A, 6, 21), 5); seg1(K, e, h, tint(A, 6, 21), 5); hand(K, A, h); }
        if (t > WB) { const m = tint(A, 8, 14); R(ax + 13, ay + 27, 10, 2, m); R(ax + 11, ay + 25, 2, 2, m); R(ax + 23, ay + 25, 2, 2, m); }
        if (turnd) { const q = io(cl((t - WA + 0.1) / 0.4)), y = Math.round(lerp(126, 116, q)); box(ax + 9, y - 2, 20, 16, "#8FC3F7"); R(ax + 10, y - 1, 18, 1, "#DCEEFF"); box(ax + 11, y, 16, 12, "#FFFFFF"); [3, 6, 9].forEach((v) => R(ax + 13, y + v, 11, 1, "#B8BEC6")); armW(K, A, [ax + 5, ay + 45], [ax + 9, y + 9]); armW(K, A, [ax + 31, ay + 45], [ax + 29, y + 9]); }
        const bx = 104; R(bx + 2, 138, 34, 2, "rgba(38,34,46,0.2)"); fig(K, B, bx, FY, 1); const ck = io(cl((t - CK) / 0.5)) * (1 - io(cl((t - TK - 0.7) / 0.5)));
        if (t < LB + 0.2) { armW(K, B, [bx + 31, FY + 45], [lerp(bx + 28, 144, lay), lerp(118, 98, lay)]); if (lay === 0) { const x = 114, y = 110; box(x - 2, y - 2, 26, 22, "#8FC3F7"); R(x - 1, y - 1, 24, 1, "#DCEEFF"); armW(K, B, [bx + 31, FY + 45], [bx + 33, 122]); armW(K, B, [bx + 5, FY + 45], [bx + 9, 122]); } } else if (ck > 0) { armW(K, B, [bx + 31, FY + 45], [lerp(bx + 35, 143, ck), lerp(FY + 58, LYN + 4, ck)]); rbox(Math.round(lerp(bx + 38, 146, ck)), Math.round(lerp(FY + 57, LYN + 1, ck)), 5, 3, tint(B, 8, 10)); }
        if (t > TK) done(K, 160, 72, cl((t - TK) / 0.25), 7);
      }, (g) => {
        pl(g, 200, 52, "from memory", { size: 21 }); pl(g, 600, 52, "from your file", { size: 21 }); const C = mpl(g, "you can check it", { size: 20, fill: MNL }).g;
        return (t) => popPut(C, t, TK + 0.3, 684, 500);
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
