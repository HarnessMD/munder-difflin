/* Bright coded scenes for "Claude usage limits: what to do now". Vanilla JS, no library.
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
  /* legs with shoes for a cast member at double size: f its foot line, on tiptoe when h is above 0 */
  const legs2 = (K, x, f, h = 0, a = 0, top = 10) => { [[7, a > 0 ? 1 : 0], [19, a < 0 ? 1 : 0]].forEach(([d, u]) => { const y = f - u * 2; K.box(x + d, f - top - 4, 11, top + 2 - h - u * 2, "#363846"); K.R(x + d + 1, f - top - 4, 9, 3, "#363846"); if (h) { poly(K, [[x + d + 1, y - 3 - h], [x + d + 9, y - 3 - h], [x + d + 9, y], [x + d - 3, y], [x + d - 3, y - 3]], "#5B6478"); } else K.rbox(x + d - 1, y - 3, 13, 4, "#5B6478"); }); };
  /* a round little mouth, and a pointing finger beside a fist held at the lips: quiet, please */
  const shh = (K, n, x, y) => { const sk = tint(n, 8, 10), dk = "#D49E7E"; K.R(x + 9, y + 25, 17, 7, sk); K.rbox(x + 15, y + 26, 5, 4, "#9E5650", "#9E5650"); arm2(K, n, [x + 31, y + 46], [x + 32, y + 51], [x + 26, y + 42]); K.rbox(x + 17, y + 37, 12, 9, sk); K.R(x + 21, y + 40, 6, 1, dk); K.R(x + 21, y + 42, 6, 1, dk); K.rbox(x + 16, y + 28, 5, 12, sk); K.R(x + 17, y + 36, 3, 4, sk); K.R(x + 18, y + 29, 1, 2, "#FFFFFF"); };
  /* a smooth line through some points */
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Claude usage limits: what to do now", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), FL = 104; hall(K, AW, AH, FL, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        pane(K, 18, 10, 44, 40); R(14, 50, 52, 3, "#DDB98D"); pane(K, 258, 10, 44, 40); R(254, 50, 52, 3, "#DDB98D");
        /* a soft glow round the sleeper */
        [[100, 66], [88, 57], [76, 48]].forEach(([a, b], i) => ell(K, 166, 84, a + Math.round(br * 2), b + Math.round(br), `rgba(255,228,130,${0.13 + i * 0.03})`));
        ell(K, 168, 146, 84, 4, SHD);
        /* two desks, pulled in by the weight */
        const dk = (x, d) => { const top = 98, f = 145, q = (a, b) => [x + a + d * ((f - b) / 47) * 9, b]; poly(K, [q(2, top + 5), q(32, top + 5), q(32, f), q(2, f)], "#C29468"); [[106, 118], [120, 132]].forEach(([a, b]) => { poly(K, [q(6, a), q(28, a), q(28, b), q(6, b)], "#DDB98D"); const m = q(17, (a + b) / 2); R(m[0] - 3, m[1], 7, 2, "#83603F"); }); const e = d * 3; poly(K, [[q(-2, top)[0], top - e], [q(36, top)[0], top + e], [q(36, top)[0], top + 5 + e], [q(-2, top)[0], top + 5 - e]], "#EBCFA3"); };
        dk(60, 1); dk(246, -1);
        /* things that slide on the leaning tops */
        { const x = 74; rbox(x, 88, 9, 10, "#6C8EF5"); R(x + 2, 90, 2, 6, "#A9BEFA"); seg1(K, [x + 2, 88], [x + 1, 82], OUTL, 1); seg1(K, [x + 5, 88], [x + 7, 81], "#FFCA54", 2); } { box(252, 90, 17, 3, "#FFFFFF"); box(250, 93, 19, 3, "#BFF0D8"); box(253, 96, 17, 3, "#CDB8FF"); }
        /* the hammock: where its edges run */
        const A = [100, 97], B = [240, 97], sw = br * 1, back = (x) => { const u = (x - 170) / 70; return 97 + 18 * (1 - u * u); }, front = (x) => { const u = (x - 170) / 70; return 97 + (27 + sw) * Math.sqrt(Math.max(0, 1 - u * u)) * (1 - 0.16 * u * u); }, bot = (x) => { const u = (x - 170) / 70; return 98 + (43 + sw) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u), 2.3))); };
        [[A, [101, 101]], [B, [239, 101]]].forEach(() => {}); for (let x = A[0]; x <= B[0]; x++) { const y0 = Math.round(back(x)), y1 = Math.round(bot(x)); if (y1 > y0) R(x, y0, 1, y1 - y0, Math.floor((x - 100) / 10) % 2 ? "#A98DF0" : "#D9CCFB"); P(x, y0 - 1, OUTL); }
        [[[94, 97], A], [[247, 97], B]].forEach(([a, b]) => { seg1(K, a, b, OUTL, 4); seg1(K, a, b, "#EBCFA3", 2); }); [[90, 99], [250, 99]].forEach(([x, y]) => { rbox(x - 3, y - 5, 7, 9, "#EBCFA3"); R(x - 2, y - 2, 5, 1, "#A37853"); R(x - 2, y + 1, 5, 1, "#A37853"); });
        /* the pillow */
        rr(K, [118, 82], 30, 40, -0.42, 9, "#FFFFFF"); rr(K, [119, 85], 22, 30, -0.42, 7, "#EAF4FF", null);
        /* the big robot: legs, body, arms, head */
        const C = "#8FC3F7", CL = "#DCEEFF", CD = "#6FA9E6", by = Math.round(br * 1.2);
        tube(K, [[190, 113], [214, 103], [234, 84]], 13, C, CL); rr(K, [237, 76], 13, 23, 0.5, 5, CD); 
        rr(K, [172, 105 - by * 0.5], 62, 42 + by, 0.05, 14, C); rr(K, [170, 98 - by * 0.6], 48, 20, 0.05, 9, "#A9D3F9", null); rr(K, [174, 105 - by * 0.5], 26, 16, 0.05, 4, "#FFFFFF"); [["#7FD8AE", -8], ["#FFCA54", 0], ["#CDB8FF", 8]].forEach(([c, d], i) => { const a = Math.floor(t * 1.5) % 3 === i ? c : "#E4EAF2"; rbox(172 + d, 103 - Math.round(by * 0.5), 5, 5, a); });
        /* neck and head on the pillow */
        const ha = -0.26, hc = [131, 80 + Math.round(br * 0.6)], q = turn2(hc, ha); tube(K, [[140, 96], [148, 100]], 9, "#A7AEBB"); 
        { const a0 = q(0, -21), a1 = q(-1, -29), a2 = [a1[0] - 6, a1[1] - 1]; seg1(K, a0, a1, OUTL, 2); seg1(K, a1, a2, OUTL, 2); const z = a2.map(Math.round); pxDisc(K, z[0] - 2, z[1], 5 + (br > 0 ? 1 : 0), "rgba(255,214,90,0.45)"); pxDisc(K, z[0] - 2, z[1], 4, OUTL); pxDisc(K, z[0] - 2, z[1], 3, "#FFCA54"); R(z[0] - 3, z[1] - 2, 2, 1, "#FFF3CC"); }
        rr(K, q(-27, 2), 7, 16, ha, 2, "#FFCA54"); rr(K, q(27, 2), 7, 16, ha, 2, "#FFCA54"); rr(K, hc, 51, 41, ha, 8, C); rr(K, q(0, -17), 38, 2, ha, 1, CL, null); rr(K, q(0, 1), 41, 29, ha, 5, "#FFFFFF");
        [-10, 10].forEach((ex) => { for (let i = -5; i <= 5; i++) { const p = q(ex + i, 1 + 3 * (1 - (i * i) / 25)); R(Math.round(p[0]), Math.round(p[1]), 2, 2, OUTL); } for (const [i, j] of [[-5, 4], [0, 6], [5, 4]]) { const p = q(ex + i, 1 + j - 1); P(Math.round(p[0]), Math.round(p[1]) + 1, OUTL); } }); [-15, 15].forEach((ex) => { const p = q(ex, 8).map(Math.round); R(p[0] - 2, p[1], 5, 2, "#CFE2FB"); });
        { const p = q(0, 9).map(Math.round), o = br > 0.1 ? 2 : 1; pxDisc(K, p[0], p[1], o + 1, OUTL); pxDisc(K, p[0], p[1], o - 1, "#CDB8FF"); }
        /* the front of the hammock holds it all */
        for (let x = A[0]; x <= B[0]; x++) { const y0 = Math.round(front(x)), y1 = Math.round(bot(x)); if (y1 > y0) R(x, y0, 1, y1 - y0, Math.floor((x - 100) / 10) % 2 ? "#B69CFF" : "#EFE8FF"); P(x, y0 - 1, OUTL); P(x, y0, "#FFFFFF"); P(x, y1, OUTL); P(x, y1 + 1, OUTL); }
        /* one arm on the belly, one leg out over the edge, the clock at its toe */
        tube(K, [[150, 104], [156, 116], [170, 114 - by]], 8, C, CL); pxDisc(K, 172, 114 - by, 6, OUTL); pxDisc(K, 172, 114 - by, 5, CL);
        tube(K, [[196, 112], [208, 110], [212, 117]], 12, C, CL); const ft2 = [220, 120]; rr(K, ft2, 25, 11, 0.12, 5, CD); rr(K, [221, 117], 17, 3, 0.12, 1, "#A9D3F9", null);
        { const s = Math.sin(w4) * 0.22, a = [230, 122], c = [Math.round(a[0] + Math.sin(s) * 17), Math.round(a[1] + Math.cos(s) * 17)]; seg1(K, a, [c[0], c[1] - 7], OUTL, 1); seg1(K, [a[0] + 1, a[1]], [c[0] + 1, c[1] - 7], "#A37853", 1); pxDisc(K, c[0], c[1], 8, OUTL); pxDisc(K, c[0], c[1], 7, "#7FD8AE"); pxDisc(K, c[0], c[1], 5, "#FFFFFF"); seg1(K, c, [c[0], c[1] - 4], OUTL, 1); seg1(K, c, [c[0] + 3, c[1] + 1], OUTL, 1); }
        /* two of the team tiptoe past, a finger on the lips */
        [["phyllis", 30, 84, 1], ["kevin", -3, 88, -1]].forEach(([n, x, y, s], i) => { const st = Math.floor(t * 2 + i) % 2, u = st ? 1 : 0; ell(K, x + 17, y + 63, 17, 2, SHD); const H = clip(K, 0, 0, AW, y + 54); legs2(K, x, y + 64, 3, st ? 1 : -1, 12); fig(H, n, x, y - 1 - u, 1, 0); armW(K, n, [x + 5, y + 45 - u], [x + 3, y + 54 - u]); shh(K, n, x, y - 1 - u); });
        /* the person with the half finished page looks at the clock */
        { const n = "jim", x = 274, y = 84; ell(K, x + 18, 148, 19, 2, SHD); legs2(K, x, 149, 0, 0, 12); fig(clip(K, 0, 0, AW, y + 54), n, x, y, -1, -1); const pg = [x - 9, y + 38]; armW(K, n, [x + 5, y + 45], [x - 3, y + 55]); box(pg[0] - 12, pg[1] - 6, 22, 27, "#FFFFFF"); [0, 1, 2, 3].forEach((i) => R(pg[0] - 9, pg[1] - 3 + i * 4, i === 3 ? 7 : 15, 1, "#A7AEBB")); hand(K, n, [x - 2, y + 57]); const h = [x + 40, y + 36]; arm2(K, n, [x + 31, y + 46], [x + 42, y + 47], h); seg1(K, [h[0], h[1] + 2], [h[0], h[1] - 13], OUTL, 4); seg1(K, [h[0], h[1] + 1], [h[0], h[1] - 10], "#FFCA54", 2); hand(K, n, h); }
      });
    },
  };
  /* a milk bottle: c the middle of its body, a its turn, lv how full it is */
  const btl = (K, c, a, lv, s = 1) => {
    const q0 = turn2(c, a), q = (x, y) => q0(x * s, y * s), body = [q(-4, 8), q(-4, -4), q(-2, -8), q(-2, -12), q(2, -12), q(2, -8), q(4, -4), q(4, 8)]; poly(K, body, "#CFE6F7"); const top = lerp(8, -5, lv);
    if (lv > 0.02) { poly(K, [q(-3, 7), q(-3, Math.max(-4, top)), q(3, Math.max(-4, top)), q(3, 7)], "#FFFFFF", null); if (lv > 0.9) poly(K, [q(-2, -4), q(-1, -8), q(1, -8), q(2, -4)], "#FFFFFF", null); }
    poly(K, body, null === 1 ? "" : "rgba(255,255,255,0)"); const cp = [q(-2, -14), q(2, -14), q(2, -11), q(-2, -11)]; poly(K, cp, "#6C8EF5"); const h = q(2, 2), h2 = q(2, 5); seg1(K, h, h2, "#B9DDF5", 1);
  };
  /* a crate of three bottles: x its middle, f its foot, lv how full each one is */
  const crate = (K, x, f, lv, c = "#B69CFF", l = "#E6DEFF") => { x = Math.round(x); f = Math.round(f); [-8, 0, 8].forEach((d, i) => { K.R(x + d - 2, f - 25, 5, 5, OUTL); K.R(x + d - 1, f - 24, 3, 3, "#6C8EF5"); K.R(x + d - 2, f - 21, 5, 3, OUTL); K.R(x + d - 1, f - 21, 3, 3, lv[i] > 0.9 ? "#FFFFFF" : "#CFE6F7"); K.rbox(x + d - 4, f - 18, 9, 13, "#CFE6F7"); const h = Math.round(11 * lv[i]); if (h > 0) K.R(x + d - 3, f - 6 - h, 7, h, "#FFFFFF"); }); K.box(x - 13, f - 11, 27, 11, c); K.R(x - 12, f - 10, 25, 1, l); K.R(x - 5, f - 7, 11, 3, OUTL); K.R(x - 4, f - 6, 9, 1, l); };
  SC.milkman = {
    dur: 14.8, still: 14.2,
    build(svg, api) {
      const L = { five: "five hours from your first message", week: "weekly: a fixed day and time" };
      const TY = 0.4, PL = 1.2, TM = 1.3, PO = [3, 4, 5], PD = 0.8, PUT = 6, RG = 6.9, NB = 7.3, CA = 8.4, F0 = 8.7, F1 = 9.9, C0 = 10.1, C1 = 10.9, F2 = 11.6, F3 = 12.8, W = "jim", X = 30, Y = 38, DK = 92, WX = 131, GX = [88, 95, 102], TX = 116, SPOT = 177;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 128, "#FFF6DE", "#FFFDF6", "#F6E8C6");
        /* a shelf with cups, and the calendar */
        for (let i = 0; i < 2; i++) { const x = 3; } box(2, 26, 24, 4, "#DDB98D"); [[5, MNT], [14, "#CDB8FF"]].forEach(([x, c]) => { rbox(x, 17, 8, 9, c); R(x + 1, 18, 1, 6, "#FFFFFF"); });
        { const x = 92, y = 12, k = run1(t, CA, CA + 0.5); box(x, y, 25, 28, "#FFFFFF"); R(x + 1, y + 1, 23, 6, "#6C8EF5"); [6, 18].forEach((d) => { R(x + d - 1, y - 2, 3, 5, OUTL); R(x + d, y - 1, 1, 3, "#D9DCE4"); }); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const on = (t > CA + 0.25 ? 2 : 1) === j && i === 3; R(x + 3 + i * 4, y + 10 + j * 4, 3, 2, on ? "#5FC296" : "#DDE2EC"); } if (k > 0 && k < 1) { const h = Math.round(20 * Math.cos(k * Math.PI)); if (h > 0) { box(x, y + 6, 25, h + 2, "#F4F7FF"); } else { poly(K, [[x, y + 6], [x + 24, y + 6], [x + 27, y + 6 + h * 0.7], [x + 3, y + 6 + h * 0.7]], "#EAF4FF"); } } }
        /* the person behind the counter */
        const ip = PO.findIndex((a) => t >= a - 0.25 && t < a + PD + 0.2), pouring = t > PO[0] - 0.4 && t < PUT, happy = t > NB, ty = t > TY && t < PL; fig(K, W, X, Y + (t > NB && t < NB + 0.5 ? -Math.round(Math.sin(((t - NB) / 0.5) * Math.PI) * 2) : 0), t < PL + 0.6 ? -1 : 1, t < PL + 0.6 && t > PL ? 1 : t > CA ? 0 : 0); if (t < PO[0] || happy) smile(K, W, X, Y);
        /* the counter */
        box(-2, DK + 4, 132, 35, "#F6E2C2"); for (let x = 12; x < 128; x += 17) R(x, DK + 6, 1, 32, "#E6CDA2"); box(-2, DK, 134, 5, "#DDB98D"); R(0, DK + 1, 131, 1, "#F2DDBD"); R(0, 131, 131, 2, SHD);
        /* the laptop, seen from behind, and the message that leaves as a paper plane */
        poly(K, [[1, DK - 17], [21, DK - 17], [24, DK - 2], [4, DK - 2]], "#A7AEBB"); poly(K, [[3, DK - 15], [20, DK - 15], [22, DK - 4], [5, DK - 4]], "#C9CFDC", null); pxDisc(K, 13, DK - 9, 2, "#EAF4FF"); box(3, DK - 3, 26, 3, "#8E949E");
        { const u = (t - PL) / 1.5; if (u > 0 && u < 1) { const p = qb([14, 70], [26, 40], [8, -12], io(u) * 0.5 + u * 0.5).map(Math.round), z = 1 + (u < 0.15 ? -0.4 : 0); poly(K, [[p[0] - 7 * z, p[1] + 5], [p[0] + 3, p[1] - 8], [p[0] + 6, p[1] + 6], [p[0] + 1, p[1] + 3]], "#FFFFFF"); seg1(K, [p[0] + 1, p[1] + 3], [p[0] + 3, p[1] - 7], "#A9BEFA", 1); } }
        /* three glasses, one after another */
        const lvB = 1 - PO.reduce((s, a) => s + cl((t - a - 0.15) / (PD - 0.25)), 0) / 3; GX.forEach((x, i) => { const v = cl((t - PO[i] - 0.15) / (PD - 0.25)); poly(K, [[x - 4, DK - 13], [x + 3, DK - 13], [x + 2, DK - 1], [x - 3, DK - 1]], "#DDF0FB"); const h = Math.round(9 * v); if (h > 0) R(x - 2, DK - 2 - h, 5, h, "#FFFFFF"); if (v > 0.9) R(x - 2, DK - 2 - h, 5, 1, "#EAF4FF"); });
        /* the bottle in the hand */
        const rest = [78, DK - 9], aside = [66, DK - 9]; let c = rest.slice(), a = 0; if (t < PUT) { if (ip >= 0) { const k = mov(t, PO[ip] - 0.25, PO[ip] + 0.1) * (ip === 2 ? 1 - mov(t, PO[2] + PD, PO[2] + PD + 0.3) : 1), prev = ip > 0 ? GX[ip - 1] : null, gx = prev && t < PO[ip] + 0.1 ? lerp(prev, GX[ip], mov(t, PO[ip] - 0.25, PO[ip] + 0.1)) : GX[ip]; const kk = ip > 0 && t < PO[ip] + PD ? 1 : k; c = [lerp(rest[0], gx - 13, kk), lerp(rest[1], 70, kk)]; a = 1.95 * kk * (ip > 0 && t < PO[ip] + 0.1 ? 0.75 + 0.25 * k : 1); } else if (t > PO[0] && t < PO[2]) { const i = PO.filter((q) => t > q).length - 1; c = [GX[i] - 13, 70]; a = 1.95 * 0.75; } } else { const k = mov(t, PUT, PUT + 0.4); c = [lerp(rest[0], aside[0], k), rest[1] - Math.sin(k * Math.PI) * 4]; }
        { const i = PO.findIndex((q) => t > q + 0.12 && t < q + PD - 0.08); if (i >= 0) { R(GX[i] - 2, 76, 4, DK - 79, "#B9DDF5"); R(GX[i] - 1, 76, 2, DK - 78, "#FFFFFF"); } }
        btl(K, c, a, Math.max(0, lvB));
        const nb = pop(t, NB); if (nb > 0.1) { btl(K, [79, DK - 1 - 8 * nb], 0, 1, Math.max(0.3, nb)); if (t < NB + 0.9) [[-10, -20], [10, -22], [0, -29], [-13, -9], [12, -10]].forEach(([x, y], i) => { if (Math.floor(t * 8 + i) % 2) { R(79 + x, DK - 6 + y, 1, 3, "#FFCA54"); R(78 + x, DK - 5 + y, 3, 1, "#FFCA54"); } }); }
        /* the arms */
        const aL = ty ? [23 + (Math.floor(t * 10) % 2), DK - 3 - (Math.floor(t * 10) % 2)] : [X - 1, DK - 1]; armW(K, W, [X + 5, Y + 45], aL); const hold = t > PO[0] - 0.6 && t < PUT + 0.55; const rr0 = [X + 40, DK - 1]; if (hold) { const k = mov(t, PO[0] - 0.6, PO[0] - 0.3) * (1 - mov(t, PUT + 0.4, PUT + 0.55)), h = [lerp(rr0[0], c[0] - (a > 0.3 ? 2 : 3), k), lerp(rr0[1], c[1] + (a > 0.3 ? 5 : 1), k)]; arm2(K, W, [X + 31, Y + 45], [lerp(X + 36, (X + 34 + h[0]) / 2 + 1, k), lerp(Y + 50, 86, k)], h); } else armW(K, W, [X + 31, Y + 45], rr0);
        /* the egg timer: the top half turns, a yellow pointer runs over the scale */
        { const on = t > TM && t < RG, hop = t > TM && t < TM + 0.45 ? Math.round(Math.sin(((t - TM) / 0.45) * Math.PI) * 6) : 0, rg = t > RG && t < RG + 0.9, x = TX + (rg ? (Math.floor(t * 24) % 2 ? 1 : -1) : 0), y = DK - 9 - hop, k = t < TM ? 1 : cl((t - TM) / (RG - TM)); ell(K, TX, DK - 1, 7, 1, SHD);
          for (let j = -14; j <= 8; j++) { const v = Math.round(j < 0 ? 8 * Math.sqrt(1 - (j * j) / 205) : 8 * Math.sqrt(1 - (j * j) / 92)); R(x - v - 1, y + j, v * 2 + 3, 1, OUTL); R(x - v, y + j, v * 2 + 1, 1, j < 0 ? MNT : "#FFE08C"); if (j < -1) R(x - v + 1, y + j, 2, 1, "#D3F6E5"); if (j > 0) R(x + v - 1, y + j, 2, 1, "#EBC25A"); } R(x - 4, y - 15, 9, 1, OUTL); R(x - 5, y + 8, 11, 1, OUTL);
          R(x - 8, y - 1, 17, 1, OUTL); R(x - 8, y, 17, 4, "#FFFFFF"); R(x - 8, y + 4, 17, 1, OUTL); for (let i = -6; i <= 6; i += 3) R(x + i, y + 1, 1, 2, "#6E7480"); const px = x + Math.round(lerp(-6, 6, k)); R(px - 1, y - 5, 3, 7, OUTL); R(px, y - 4, 1, 5, "#FFCA54");
          if (on && Math.floor(t * 4) % 2) [[-8, -17], [7, -17]].forEach(([a1, b1]) => R(x + a1, y + b1, 2, 2, "#6C8EF5")); if (rg) [[-9, -17], [-1, -21], [7, -17]].forEach(([a1, b1]) => R(TX + a1, y + b1, 2, 4, "#FFCA54")); }
        /* outside: the street, with the marked spot */
        const Q = clip(K, WX, 0, SW, 150); Q.vgrad(WX, 0, 70, 100, "#BFE6FB", "#F3FBFF", 7); pxDisc(Q, 184, 16, 7, "#FFE9A0"); [[WX + 2, 40, 20, "#FFF1D2"], [WX + 24, 50, 24, "#DDF1EA"], [WX + 49, 36, 22, "#E6DEFF"]].forEach(([x, y, w, c]) => { Q.R(x, y, w, 70, c); Q.R(x - 1, y - 3, w + 2, 3, "#CDB8E8"); for (let j = y + 6; j < 90; j += 11) for (let i = x + 4; i < x + w - 4; i += 9) { Q.R(i, j, 5, 7, "#FFFFFF"); Q.R(i + 1, j + 1, 3, 5, "#BFE3FA"); } });
        Q.R(WX, 96, 70, 20, "#C6CAD6"); Q.R(WX, 96, 70, 1, OUTL); Q.R(WX, 116, 70, 34, "#EDE6DA"); Q.R(WX, 116, 70, 2, "#FFFFFF"); Q.R(WX, 118, 70, 1, "#CFC5B2"); for (let y = 126; y < 150; y += 9) Q.R(WX, y, 70, 1, "#DDD3C1");
        ell(Q, SPOT, 132, 18, 3, "#8FDDB8"); ell(Q, SPOT, 132, 16, 2, "#D3F6E5");
        /* the electric float */
        const fx = t < F0 ? -80 : t < F2 ? lerp(-80, 0, mov(t, F0, F1)) : lerp(0, 90, Math.pow(cl((t - F2) / (F3 - F2)), 2)), mv = (t > F0 && t < F1) || t > F2, bob = mv && Math.floor(t * 9) % 2 ? 1 : 0; const hd = t < C1; if (t > F0 && t < F3 + 0.2) { const x = 130 + Math.round(fx), y = 110, u = bob; const S2 = Q; ell(S2, x + 30, 112, 32, 2, SHD); const n = "dwight", mx = x + 27, my = 42 - u; S2.box(x + 23, 34 - u, 44, 5, "#FFFFFF"); S2.R(x + 24, 37 - u, 42, 1, "#8FC3F7"); [x + 24, x + 63].forEach((q) => S2.box(q, 38 - u, 3, 54, "#FFFFFF")); S2.R(x + 27, 39 - u, 36, 50, "rgba(234,246,255,0.75)"); fig(S2, n, mx, my, 1, 0); smile(S2, n, mx, my); S2.rbox(mx + 6, my - 1, 26, 6, "#FFFFFF"); S2.R(mx + 7, my + 1, 24, 1, "#8FC3F7"); S2.box(mx + 20, my + 4, 15, 3, "#6C8EF5"); 
          [0, 9].forEach((d) => { S2.rbox(x + d + 2, 70 - u, 8, 15, "#FFFFFF"); S2.R(x + d + 4, 66 - u, 4, 4, OUTL); S2.R(x + d + 5, 67 - u, 2, 3, "#6C8EF5"); }); S2.box(x - 1, 78 - u, 24, 12, "#B69CFF"); S2.R(x, 79 - u, 22, 1, "#E6DEFF"); S2.rbox(x - 3, 88 - u, 71, 17, "#EAF6FF"); S2.R(x - 2, 89 - u, 69, 2, "#FFFFFF"); S2.R(x - 2, 95 - u, 69, 4, "#8FC3F7"); S2.box(x + 62, 91 - u, 5, 4, "#FFE08C"); [x + 9, x + 54].forEach((q) => { pxDisc(S2, q, 106, 7, OUTL); pxDisc(S2, q, 106, 5, "#8E949E"); pxDisc(S2, q, 106, 2, "#FFFFFF"); }); }
        /* the old crate stays where it is; the new one always lands on the same spot */
        crate(Q, 146, 130, [0, 1, 0], "#8FC3F7", "#DCEEFF"); const k = mov(t, C0, C1); if (t > C0) { const x = lerp(172, SPOT, k), y = lerp(104, 131, k); crate(Q, x, y, [1, 1, 1]); if (t < C1 + 0.5) { const b = 1 - mov(t, C1 + 0.15, C1 + 0.5), s1 = [130 + 27 + 31, 42 + 45], h = [lerp(s1[0] + 2, x + 9, b), lerp(s1[1] + 8, y - 12, b)]; armW(Q, "dwight", [s1[0] - 1, s1[1]], h); } if (t > C1 && t < C1 + 0.3) [[-17, 0], [17, 0]].forEach(([a1]) => Q.R(SPOT + a1 - 1, 128, 3, 2, "#FFFFFF")); }
        /* the cut wall between the kitchen and the street */
        box(WX - 4, -1, 6, 152, "#EED3AC"); R(WX - 3, 0, 1, 150, "#FFF1D8");
      }, (g) => {
        const A = mpl(g, L.five, { size: 17, fill: PYL }).g, B = mpl(g, L.week, { size: 16.5, pad: 9, fill: "#E6DEFF" }).g;
        return (t) => { popPut(A, t, TM + 0.4, 330, 452); popPut(B, t, C1 + 0.2, 655, 566); };
      });
    },
  };
  const MI = { c: "#7FD8AE", l: "#DDF7EA" };
  /* a tall stool: x its middle, s the height of its seat, f the floor */
  const stool = (K, x, s, f, w = 13, c = "#C29468") => { const { R, rbox } = K; [-1, 1].forEach((k) => { for (let i = 0; i < 2; i++) seg1(K, [x + k * (w - 4), s + 3], [x + k * (w - 1), f], i ? c : OUTL, i ? 2 : 4); }); for (let y = s + 16; y < f - 6; y += 18) { R(x - w + 2, y - 1, w * 2 - 3, 4, OUTL); R(x - w + 2, y, w * 2 - 3, 2, "#DDB98D"); } rbox(x - w, s, w * 2 + 1, 5, "#EBCFA3"); R(x - w + 1, s + 1, w * 2 - 1, 1, "#F8E6C8"); };
  SC.straws = {
    dur: 13.6, still: 13,
    build(svg, api) {
      const L = { one: "one limit", chat: "chat", code: "Claude Code", duet: "Claude Duet", file: "a long file" };
      const J = [0.7, 1, 1.3], S0 = [2, 2.35, 2.7], DR = 3.2, D0 = 5.9, D1 = 6.8, H0 = 6.9, H1 = 7.5, G0 = 7.7, G1 = 8.7, LK = 8.7, EY = 9.7, EY2 = 10.6, HD = 10.8, HD2 = 11.4, F = 140, GX = 94, GT = 24, GB = 132;
      const half = (y) => 21 - (6 * (y - GT)) / (GB - GT);
      const way = (p, n = 14) => { const L0 = [0]; for (let i = 1; i < p.length; i++) L0.push(L0[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return (u) => { let s = u * L0[L0.length - 1], i = 1; while (i < L0.length - 1 && L0[i] < s) i++; const k = cl((s - L0[i - 1]) / (L0[i] - L0[i - 1] || 1)); return [lerp(p[i - 1][0], p[i][0], k), lerp(p[i - 1][1], p[i][1], k)]; }; };
      const ST = [{ p: [[23, 50], [34, 49], [58, 6], [91, 6], [92, 118]], c: "#6C8EF5", l: "#A9BEFA" }, { p: [[58, 88], [67, 87], [69, 15], [79, 15], [84, 118]], c: "#FFCA54", l: "#FFE9A0" }, { p: [[127, 75], [119, 74], [118, 17], [108, 17], [104, 118]], c: "#B69CFF", l: "#DCD0FF" }];
      const HS = spline([[158, 122], [154, 112], [153, 90], [153, 50], [147, 22], [130, 10], [112, 12], [101, 28], [99, 70], [98, 120]]);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 116, "#EAF4FF", "#FFFFFF", "#DBEAFB"); pane(K, 160, 12, 34, 36); R(157, 48, 40, 3, "#DDB98D");
        const lv = t < DR ? 30 : t < G0 ? lerp(30, 56, run1(t, DR, G0)) : lerp(56, 125, mov(t, G0, G1)), hz = mov(t, H0, H1) * (1 - mov(t, HD, HD + 0.4));
        /* the stools and who stands on them */
        const A = [{ x: 17, s: 76, C: SK, i: 0 }, { x: 52, s: 114, C: YE, i: 1 }, { x: 134, s: 100, C: LI, i: 2 }]; A.forEach((a) => { ell(K, a.x, F + 1, 15, 2, SHD); stool(K, a.x, a.s, F + 1); });
        /* the glass, one for all */
        ell(K, GX, F + 1, 22, 3, SHD); for (let y = GT; y <= GB; y++) { const h = Math.round(half(y)); R(GX - h - 1, y, h * 2 + 3, 1, OUTL); R(GX - h, y, h * 2 + 1, 1, "#F1FAFF"); } R(GX - 22, GT - 2, 45, 3, OUTL); R(GX - 21, GT - 1, 43, 2, "#FFFFFF"); rbox(GX - 18, GB, 37, 5, "#DDF0FB"); rbox(GX - 14, GB + 5, 29, 4, "#C9E3F5");
        const wob = (x) => Math.round(Math.sin(x * 0.5 + t * 6) * (t > G0 && t < G1 + 0.3 ? 1.6 : 0.5)); for (let y = Math.round(lv); y < GB; y++) { const h = Math.round(half(y)) - 1; R(GX - h, y, h * 2 + 1, 1, "#8FE0BA"); R(GX - h, y, 3, 1, "#BFF0D8"); R(GX + h - 2, y, 3, 1, "#79CFA6"); } { const h = Math.round(half(lv)) - 1; for (let x = -h; x <= h; x++) R(GX + x, Math.round(lv) - 2 + wob(x), 1, 4, "#E4FBF0"); } for (let i = 0; i < 9; i++) { const y = lv + 8 + ((i * 23 + (t * 9) % 200) % 90); if (y < GB - 4) R(GX - 10 + ((i * 7) % 21), Math.round(GB + lv - y), 2, 2, "#BFF0D8"); }
        /* the straws and the hose: clear above the shake, pale in it */
        const line = (pts, w, c, l, k, from) => { const n = Math.round(pts.length * k); [[OUTL, w + 2], [c, w]].forEach(([q, z]) => { for (let i = 0; i < n; i++) { const p = pts[i], X = Math.round(p[0]), Y = Math.round(p[1]), o = Math.floor(z / 2), inn = i > from && Y > lv && Math.abs(X - GX) < 20; if (inn) { if (q !== OUTL) R(X - o, Y - o, z, z, l === "#BFF0D8" ? "#6CC79C" : l); } else R(X - o, Y - o, z, z, q); } }); };
        ST.forEach((s, i) => { const k = mov(t, S0[i], S0[i] + 0.5); if (k <= 0) return; const f = way(s.p), Q = []; for (let j = 0; j <= 260; j++) Q.push(f(j / 260)); line(Q, 3, s.c, s.l, k, 90); if (t > DR && t < G1) for (let q = 0; q < 3; q++) { const u = 1 - (((t - DR) * 0.55 + q / 3) % 1), p = f(u * 0.55); R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 2, 2, "#FFFFFF"); } });
        /* a hop onto the stool, then a long drink */
        const lookA = [0, 0, 0]; A.forEach((a) => { const k = cl((t - J[a.i]) / 0.55), fo = Math.round(lerp(F, a.s, k) - Math.sin(k * Math.PI) * 14), dir = a.x < GX ? 1 : -1, dr = t > S0[a.i] + 0.4, o = { d: dir * 3 }; if (k <= 0) o.d = dir * 2; if (dr && t < G0 + 0.2) { o.happy = Math.floor(t * 1.3 + a.i) % 3 === 0; } if (t > G0 + 0.2) { o.up = -2; } if (t > EY && t < EY2) { o.d = [3, -3, 3][a.i]; o.up = 0; } if (t >= EY2) { o.d = 3; o.up = [-1, 0, -1][a.i]; } if (t > G0 + 0.3) o.unsure = 1; if (k > 0 && k < 1) { o.aL = [a.x - 14, fo - 20]; o.aR = [a.x + 14, fo - 20]; }
          robo(K, a.x, fo, a.C, o); if (dr) { const q = ST[a.i].p, m = q[0], e = q[1]; [[OUTL, 5], [ST[a.i].c, 3]].forEach(([c, w]) => { seg1(K, [m[0] + dir * 2, m[1]], e, c, w); }); } });
        /* the fourth, with a garden hose and a huge pile of paper */
        if (t > D0) { const k = mov(t, D0, D1), x = Math.round(lerp(222, 170, k)), wk = t < D1, hid = mov(t, HD + 0.2, HD2), pile = (px, f) => { for (let i = 0; i < 17; i++) box(px + (i % 3 === 1 ? 1 : i % 3 === 2 ? -1 : 0), f - 3 - i * 3, 16, 4, i % 2 ? "#FFFFFF" : "#EAF0FA"); }; ell(K, x + 4, F + 1, 22, 2, SHD);
          if (hid > 0) [[-15, 0], [15, 0]].forEach(([d]) => { if (d > 0) return; const c = [x + d, F - 14]; for (let q = 0; q < 2; q++) { const r = 8 - q * 0, z = Math.round(r * hid); if (z > 1) { pxDisc(K, c[0], c[1], z + (q ? -1 : 0), q ? "#5FC296" : OUTL); if (q) { pxDisc(K, c[0], c[1], Math.max(0, z - 4), OUTL); pxDisc(K, c[0], c[1], Math.max(0, z - 5), "#EBD9BC"); } } } });
          if (hz > 0 && t < HD + 0.4) line(HS, 5, "#5FC296", "#BFF0D8", hz, HS.length * 0.6); if (t > G0 - 0.1 && t < G1) for (let q = 0; q < 3; q++) { const u = 1 - (((t - G0) * 1.6 + q / 3) % 1), p = HS[Math.floor(u * (HS.length * 0.62))]; if (p) { pxDisc(K, Math.round(p[0]), Math.round(p[1]), 5, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 4, "#7FD8AE"); R(Math.round(p[0]) - 2, Math.round(p[1]) - 2, 2, 2, "#DDF7EA"); } }
          pile(x + 12, F); const o = { d: t < EY ? -3 : t < EY2 ? -3 : t < HD2 ? -2 : -2, up: t > LK && t < EY ? 1 : 0, step: ft(t, wk), aR: [x + 18, F - 20], happy: t > G0 && t < G1, unsure: t > LK }; if (t > H0 - 0.3 && t < HD + 0.3) o.aL = [158 + (x - 170), 121]; else if (wk || t < H0) o.aL = [x - 14, F - 18]; else o.aL = [lerp(158, x - 10, hid), lerp(121, F - 12, hid)];
          if (t < H0) { for (let q = 0; q < 2; q++) for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2; R(Math.round(x - 14 + Math.cos(a) * 6) - (q ? 1 : 2), Math.round(F - 10 + Math.sin(a) * 6) - (q ? 1 : 2), q ? 3 : 5, q ? 3 : 5, q ? "#5FC296" : OUTL); } }
          robo(K, x, F, MI, o); }
        /* light on the glass */
        for (let y = GT + 4; y < GB - 6; y++) { const h = Math.round(half(y)); R(GX - h + 2, y, 2, 1, "rgba(255,255,255,0.75)"); }
      }, (g) => {
        const A = mpl(g, L.one, { size: 20, fill: "#FFFFFF" }).g, B = mpl(g, L.chat, { size: 18, fill: "#DCE5FF" }).g, C = mpl(g, L.code, { size: 17, pad: 9, fill: PYL }).g, D = mpl(g, L.duet, { size: 17, pad: 9, fill: "#E6DEFF" }).g, E = mpl(g, L.file, { size: 18, fill: MNL }).g;
        return (t) => { popPut(A, t, 0.3, GX * 4 + 2, 404); popPut(B, t, S0[0] + 0.4, 134, 88); popPut(C, t, S0[1] + 0.4, 206, 228); popPut(D, t, S0[2] + 0.4, 534, 176); popPut(E, t, H1 - 0.1, 704, 332); };
      });
    },
  };
  /* a wheel that turns with the road */
  const wheel = (K, x, y, r, a) => { pxDisc(K, x, y, r, OUTL); pxDisc(K, x, y, r - 2, "#8E949E"); pxDisc(K, x, y, Math.max(1, r - 5), "#FFFFFF"); for (let i = 0; i < 4; i++) { const z = a + i * (Math.PI / 2); K.R(Math.round(x + Math.cos(z) * (r - 3)), Math.round(y + Math.sin(z) * (r - 3)), 1, 1, "#FFFFFF"); } };
  SC.taxi = {
    dur: 15.6, still: 15,
    build(svg, api) {
      const L = { plan: "your plan", cred: "usage credits", cap: "set a cap first" };
      const B0 = 0.1, B1 = 1.4, W = [1.9, 2.5, 3.1], V = 78, B2 = 4.2, B3 = 5.3, T0 = 5, T1 = 6.2, FT = 6.7, SP = 6.9, A0 = 7.5, A1 = 8.2, H0 = 8.4, H1 = 8.8, C0 = 9.1, C1 = 9.4, G0 = 9.8, G1 = 10.2, ND = 10.2, IN0 = 10.8, IN1 = 11.2, D0 = 11.6, D1 = 13.6, RD = 118, JX = 20, PAN = 130, TX = 62;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; K.vgrad(0, 0, SW, 90, "#BFE6FB", "#F3FBFF", 8); pxDisc(K, 22, 18, 8, "#FFE9A0");
        const go3 = mov(t, D0, D1), cam = Math.round(go3 * PAN), H = [[-4, 34, 32, "#FFF1D2"], [32, 46, 30, "#DDF1EA"], [66, 30, 34, "#E6DEFF"], [104, 44, 30, "#FFF1D2"], [138, 34, 34, "#DDF1EA"], [176, 46, 30, "#E6DEFF"], [210, 34, 32, "#FFF1D2"], [246, 44, 30, "#DDF1EA"], [280, 32, 34, "#E6DEFF"]];
        H.forEach(([x0, y, w, c]) => { const x = x0 - Math.round(cam * 0.6); R(x, y, w, 84, c); R(x - 1, y - 3, w + 2, 3, "#CDB8E8"); for (let j = y + 7; j < 90; j += 13) for (let i = x + 4; i < x + w - 6; i += 10) { R(i, j, 6, 8, "#FFFFFF"); R(i + 1, j + 1, 4, 6, "#BFE3FA"); } });
        /* pavement, kerb, road */
        R(0, 100, SW, 18, "#EDE6DA"); R(0, 100, SW, 1, "#CFC5B2"); for (let i = 0; i < 9; i++) R(((i * 28 - cam) % 252 + 252) % 252 - 20, 101, 1, 16, "#DDD3C1"); R(0, RD, SW, 32, "#C6CAD6"); R(0, RD - 1, SW, 2, "#FFFFFF"); R(0, RD + 1, SW, 1, "#A7AEBB"); for (let i = 0; i < 9; i++) R(((i * 34 - cam) % 306 + 306) % 306 - 40, 146, 16, 2, "#FFFFFF");
        /* a free place to park, further on */
        { const a = TX - 7 + PAN - cam, b = TX + 126 + PAN - cam; if (a < SW) { R(a, 120, 2, 23, "#FFFFFF"); R(a, 141, 12, 2, "#FFFFFF"); R(b, 120, 2, 23, "#FFFFFF"); R(b - 10, 141, 12, 2, "#FFFFFF"); } }
        /* the last stop: the line on its board ends here */
        { const x = 188 - cam; rbox(x - 3, 113, 7, 4, "#8E949E"); R(x - 1, 62, 3, 52, OUTL); R(x, 62, 1, 52, "#D9DCE4"); box(x - 9, 44, 19, 26, "#FFFFFF"); R(x - 8, 45, 17, 6, MNT); R(x, 53, 1, 9, MND); [53, 58].forEach((y) => R(x - 1, y, 3, 3, MND)); R(x - 4, 63, 9, 4, OUTL); }
        const person = (n, x, y, d, wk, up = 0) => { ell(K, x + 18, y + 63, 16, 2, SHD); fig(K, n, x, y + (wk && Math.floor(t * 8) % 2 ? -1 : 0), d, up); armW(K, n, [x + 5, y + 45], [x + 2, y + 55]); };
        /* the bus with its door at the front */
        const bx = t < B2 ? Math.round(lerp(-150, 24, mov(t, B0, B1))) : Math.round(lerp(24, 230, Math.pow(cl((t - B2) / (B3 - B2)), 2))), bmv = (t > B0 && t < B1) || t > B2, bb = bmv && Math.floor(t * 9) % 2 ? 1 : 0, N = [["phyllis", 60], ["oscar", 30], ["jim", 0]];
        if (t < B3 + 0.1) { const x = bx, y = 42 - bb, dr = mov(t, B1 + 0.1, B1 + 0.4) * (1 - mov(t, B2 - 0.4, B2 - 0.1)); ell(K, x + 64, 139, 68, 3, SHD); rbox(x + 30, y - 13, 64, 14, MNL); rbox(x, y, 130, 88, MNT); R(x + 1, y + 1, 128, 3, "#D3F6E5"); R(x + 1, y + 82, 128, 5, MND); box(x + 4, y + 10, 92, 40, "#EAF6FF"); const Q = clip(K, Math.max(0, x + 5), y + 11, Math.min(SW, x + 95), y + 49); N.forEach(([n, dx], i) => { const k = mov(t, W[i] - 0.4, W[i]); if (t < W[i]) fig(Q, n, x + 4 + lerp(dx, 92, k), y + 13, 1, 0); }); [34, 64].forEach((d) => box(x + d, y + 10, 3, 40, MNT)); R(x + 6, y + 66, 86, 2, "#D3F6E5");
          box(x + 98, y + 10, 26, 74, "#FFF6DE"); const w = Math.round(13 * (1 - dr)); if (w > 1) [[x + 98, 0], [x + 124 - w, 1]].forEach(([a]) => { box(a, y + 10, w, 74, MNL); if (w > 6) box(a + 2, y + 14, w - 4, 40, "#EAF6FF"); }); box(x + 126, y + 62, 5, 6, PYL); wheel(K, x + 24, 131, 9, bx * 0.12); wheel(K, x + 82, 131, 9, bx * 0.12); }
        const inn = mov(t, IN0, IN1), tx = Math.round(lerp(-125, TX, mov(t, T0, T1))), dv = t > D0 && t < D1, u = (dv || (t > T0 && t < T1)) && Math.floor(t * 9) % 2 ? 1 : 0, hop = t > IN1 && t < IN1 + 0.2 ? 1 : 0, y0 = hop - u, roll = (tx + go3 * PAN) * 0.12;
        /* the meter: a wheel with a yellow peg; it may turn as far as the clip */
        const MX = tx + 60, MY = 40 + y0, CLA = -0.3, A9 = -2.6, stopA = CLA - 0.52, spin = t < SP ? A9 : t < C0 ? A9 + (t - SP) * 12 : t < C1 + 0.4 ? lerp(A9 + (C0 - SP) * 12, Math.ceil((A9 + (C0 - SP) * 12 - A9) / (Math.PI * 2)) * Math.PI * 2 + A9, mov(t, C0, C1 + 0.3)) : lerp(A9, stopA, cl((t - D0 - 0.1) / (D1 - D0 - 0.2))), cp = [MX + Math.cos(CLA) * 17, MY + Math.sin(CLA) * 17];
        const meter = () => { box(MX - 7, MY + 15, 15, 8, "#8E949E"); pxDisc(K, MX, MY, 18, OUTL); pxDisc(K, MX, MY, 17, "#FFFFFF"); if (t >= C1) for (let a = A9; a <= CLA; a += 0.04) for (let r = 13; r < 17; r++) R(Math.round(MX + Math.cos(a) * r), Math.round(MY + Math.sin(a) * r), 1, 1, "#BFF0D8"); for (let j = -12; j <= 12; j++) for (let i = -12; i <= 12; i++) { const d = Math.hypot(i, j); if (d > 12.4) continue; const a = Math.atan2(j, i) - spin, s = ((Math.floor(a / (Math.PI / 4) + 0.5) % 8) + 8) % 8; R(MX + i, MY + j, 1, 1, d > 11.4 ? OUTL : s % 2 ? "#FFFFFF" : "#CDB8FF"); } pxDisc(K, MX, MY, 3, OUTL); pxDisc(K, MX, MY, 2, "#FFFFFF"); const q = [Math.round(MX + Math.cos(spin) * 14), Math.round(MY + Math.sin(spin) * 14)]; pxDisc(K, q[0], q[1], 4, OUTL); pxDisc(K, q[0], q[1], 3, "#FFCA54"); R(q[0] - 1, q[1] - 2, 2, 1, "#FFF3CC"); if (t > SP && t < C0 && Math.floor(t * 10) % 2) [[-24, -10], [22, -14], [-1, -25]].forEach(([a, b]) => R(MX + a, MY + b, 2, 4, "#6C8EF5")); };
        const clipAt = (c, op) => { const [x, y] = c.map(Math.round); poly(K, [[x - 8, y - 4 - op], [x + 5, y - 2], [x + 5, y], [x - 8, y - 1 - op]], MNT); poly(K, [[x - 8, y + 4 + op], [x + 5, y + 2], [x + 5, y], [x - 8, y + 1 + op]], MNT); poly(K, [[x + 4, y - 2], [x + 13, y - 7 + op], [x + 13, y - 4 + op], [x + 6, y + 1]], MND); poly(K, [[x + 4, y + 2], [x + 13, y + 7 - op], [x + 13, y + 4 - op], [x + 6, y - 1]], MND); pxDisc(K, x + 4, y, 2, OUTL); R(x + 3, y - 1, 2, 2, "#FFFFFF"); };
        /* the small agent: along the pavement, up onto the bonnet, down again */
        const HX = TX + 110, agent = () => { const k = mov(t, A0, A1), j = cl((t - H0) / (H1 - H0)), g = cl((t - G0) / (G1 - G0)), nx = t < H0 ? lerp(216, 180, k) : t < G0 ? lerp(180, HX, io(j)) : lerp(HX, 171, io(g)) - cam, f = t < H0 ? 116 : t < G0 ? lerp(116, 97, io(j)) - Math.sin(j * Math.PI) * 9 : lerp(97, 116, io(g)) - Math.sin(g * Math.PI) * 9, X = Math.round(nx), Y = Math.round(f), up = mov(t, H0, H1), bk2 = mov(t, C1 + 0.1, C1 + 0.35), low = [X - 17, Y - 22], hi = [cp[0] + 14, cp[1] + 2], h = t < C1 + 0.1 ? [lerp(low[0], hi[0], up), lerp(low[1], hi[1], up)] : [lerp(hi[0], X - 16, bk2), lerp(hi[1], Y - 17, bk2)];
          ell(K, X, t < H0 + 0.1 || t > G1 - 0.1 ? 117 : -9, 14, 2, SHD); const bye = t > D0, wv = bye ? Math.round(Math.sin(t * 9) * 2) : 0; robo(K, X, Y, LI, { d: t > D0 + 0.8 ? 3 : -3, up: t > H1 && t < C1 + 0.2 ? 1 : 0, step: ft(t, k < 1), happy: (t > C1 + 0.1 && t < D0) || t > D1 + 0.3, aL: bye ? [X - 17, Y - 37 + wv] : h, aR: t > A1 - 0.2 && t < H0 ? [X + 16, Y - 38] : [X + 16, Y - 17] }); if (t < C0) clipAt([h[0] - 14, h[1] - 1], 3); };
        if (t >= G1 - 0.2 || (t > A0 && t < H1)) agent();
        if (t > T0) { const x = tx, y = y0; ell(K, x + 59, 139, 63, 3, SHD);
          /* the cab, the seats, the driver */
          poly(K, [[x + 21, 98 + y], [x + 26, 62 + y], [x + 95, 62 + y], [x + 99, 98 + y]], "#FFCA54"); R(x + 28, 63 + y, 65, 1, "#FFE9A0"); box(x + 30, 67 + y, 29, 31, "#EAF6FF"); box(x + 65, 67 + y, 29, 31, "#EAF6FF"); { const Q = clip(K, x + 66, 68 + y, x + 93, 97 + y); fig(Q, "stanley", x + 62, 65 + y, 1, 0); if (inn > 0.25) { const q = clip(K, x + 31, 68 + y, x + 58, 97 + y); fig(q, "jim", x + 26, Math.round(lerp(92, 65, cl((inn - 0.25) / 0.75))) + y, 1, t > IN1 && t < D0 ? 1 : 0); } }
          rbox(x, 97 + y, 120, 33, "#FFCA54"); R(x + 2, 98 + y, 116, 2, "#FFE9A0"); for (let i = 0; i < 28; i++) for (let j = 0; j < 2; j++) R(x + 3 + i * 4 + j * 2, 102 + y + j * 2, 2, 2, OUTL); R(x + 62, 98 + y, 1, 31, "#C9962B"); R(x + 1, 125 + y, 118, 4, "#E0A93A"); box(x + 115, 107 + y, 5, 6, "#FFFFFF"); box(x, 107 + y, 4, 6, "#CDB8FF");
          const op = Math.min(mov(t, T1 + 0.05, FT - 0.2), 1 - mov(t, IN1, IN1 + 0.25)); if (op > 0.05) { const w = Math.round(28 * op); box(x + 59 - w, 97 + y, w + 1, 31, "#FFF6DE"); if (w > 10) rbox(x + 60 - w, 112 + y, w - 1, 9, "#B69CFF"); R(x + 59 - w, 128 + y, w + 1, 1, OUTL); } wheel(K, x + 24, 130, 10, roll); wheel(K, x + 95, 130, 10, roll); 
          { const d = Math.round(26 * op); box(x + 30 - d, 97 + y, 29, 31, "#FFE08C"); if (op > 0.05) { R(x + 31 - d, 98 + y, 27, 1, "#FFF3CC"); } else { for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) R(x + 32 + i * 4 + j * 2, 102 + y + j * 2, 2, 2, OUTL); } R(x + 50 - d, 109 + y, 6, 2, OUTL); }
          meter(); }
        /* everybody gets off and walks away to the left; the person stays */
        N.forEach(([n], i) => { const o = W[i]; if (t < o || i === 2) return; const k = cl((t - o) / 0.25), wk = t > o + 0.25, x = 116 - (wk ? (t - o - 0.25) * V : 0); if (x > -42) person(n, Math.round(x), Math.round(lerp(68, 77, k)), wk ? -1 : 0, wk); });
        if (t >= W[2] && inn < 0.45) { const o = W[2], e = o + 0.25 + (116 - JX) / V, wk = t > o + 0.25 && t < e, st = mov(t, FT - 0.25, FT), k = inn, nod = t > ND && t < ND + 0.5 ? Math.round(Math.abs(Math.sin(((t - ND) / 0.5) * Math.PI * 2)) * 2) : 0, x = Math.round((wk ? 116 - (t - o - 0.25) * V : t < e ? 116 : JX) + st * 27 + k * 38), y = Math.round(lerp(68, 77, cl((t - o) / 0.25)) - st - k * 8);
          person("jim", x, y + nod, wk ? -1 : t < e ? 0 : t < T1 && t > T0 ? (tx + 60 < x ? -1 : 1) : 1, wk, t > SP && t < ND ? 1 : 0);
          if (st > 0) { const kn = [lerp(x + 24, x + 37, st), lerp(128, 118, st)], ft3 = [lerp(x + 24, x + 41, st), lerp(136, 125, st)]; [[OUTL, 11], ["#363846", 9]].forEach(([c, w]) => { seg1(K, [x + 25, y + 55], kn, c, w); seg1(K, kn, ft3, c, w); }); rbox(Math.round(ft3[0]) - 5, Math.round(ft3[1]) + 1, 15, 5, "#5B6478"); }
          armW(K, "jim", [x + 31, y + 45], st > 0.5 ? [x + 40, y + 43] : [x + 35, y + 54]); }
        if (t >= H1 && t < G1 - 0.2) agent();
        if (t >= C0) clipAt(cp, Math.round(3 * (1 - mov(t, C0, C0 + 0.2))));
      }, (g) => {
        const A = mpl(g, L.plan, { size: 21, fill: "#FFFFFF" }).g, B = mpl(g, L.cred, { size: 18, fill: "#FFFFFF" }).g, C = mpl(g, L.cap, { size: 21, fill: MNL }).g;
        return (t) => { if (t < B2 - 0.1) popPut(A, t, B1 - 0.05, 86 * 4, 142); else { const k = 1 - mov(t, B2 - 0.1, B2 + 0.1); see(A, k > 0.05 ? 1 : 0); put(A, 344, 142, k || 0.01, k || 0.01); } popPut(B, t, T1 + 0.2, 598, 462); popPut(C, t, C1 + 0.1, 640, 74); };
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
