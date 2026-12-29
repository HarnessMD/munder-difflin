/* Bright coded scenes for "Is PersonaPlex free for business calls?". Vanilla JS, no library.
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
  const YLW = "#FFCA54", YLL = "#FFE08C", SHD = "rgba(38,34,46,0.16)", VIO = "#B69CFF", VIL = "#E6DEFF", VID = "#9A7DF0", BLU = "#8FA9F8", NAV = "#39405E";
  /* the voice model: a lilac capsule with a dark visor, two lit eyes and a headset with a small microphone. r is half its width, h its height */
  const plex = (K, cx, foot, o = {}) => {
    const { r = 13, h = 36, d = 0, up = 0, happy = 0, on = 1, aL, aR, feet = 1, talk = 0 } = o, { R, P, rbox } = K; cx = Math.round(cx); foot = Math.round(foot); const top = foot - h - (feet ? 3 : 0), sh = [top + r + 12, foot - (feet ? 12 : 9)];
    if (on) [2, 1.6, 1.3].forEach((q) => ell(K, cx, top + (h >> 1), Math.round(r * q * 1.05), Math.round((h / 2) * q * 0.95), "rgba(200,180,255,0.20)"));
    const limb = (k, to) => { const a = [cx + k * (r - 1), sh[0]], b = to || [cx + k * (r + 4), sh[1]]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, VIO, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, VIL); };
    if (feet) [-1, 1].forEach((k) => rbox(cx + k * Math.round(r * 0.45) - 4, foot - 5, 8, 5, VID)); if (!aL) limb(-1); if (!aR) limb(1);
    const hw = (y, e) => { const q = r + e; return y < q ? Math.round(Math.sqrt(Math.max(0, q * q - (q - y - 0.5) * (q - y - 0.5)))) : y > h + 2 * e - 4 ? q - (y - (h + 2 * e - 4)) : q; };
    for (let y = 0; y < h + 2; y++) { const w = hw(y, 1); R(cx - w, top - 1 + y, w * 2 + 1, 1, OUTL); } for (let y = 0; y < h; y++) { const w = hw(y, 0); R(cx - w, top + y, w * 2 + 1, 1, VIO); R(cx + w - 2, top + y, 3, 1, VID); } for (let y = 4; y < h - 5; y++) { const w = hw(y, 0); R(cx - w + 2, top + y, 1, 1, "#D6C8FF"); }
    /* the belly light */
    const by = top + Math.round(r * 1.75); if (h - (by - top) > 8) { [-3, 0, 3].forEach((q, i) => { const z = talk ? 2 + ((Math.floor(talk * 9) + i * 2) % 3) * 2 : 2; R(cx + q - 1, by + 5 - (z >> 1), 2, z, on ? "#FFFFFF" : VID); }); }
    /* visor and face */
    const vw = Math.round(r * 1.5) | 1, vy = top + Math.round(r * 0.55), vh = Math.round(r * 1.0); rbox(cx - (vw >> 1) - 1, vy - 1, vw + 2, vh + 2, NAV, OUTL); R(cx - (vw >> 1) + 1, vy, vw - 4, 1, "#6E7BA8"); const E = on ? "#CFF4FF" : "#8E9BC8", ex = Math.round(r * 0.36), ey = vy + Math.round(vh * 0.24) - up;
    [-ex - 1, ex - 1].forEach((q) => { const x = cx + q + d; if (happy) { P(x, ey + 2, E); R(x + 1, ey + 1, 1, 1, E); P(x + 2, ey + 2, E); } else R(x, ey, 3, 4, E); }); R(cx - 2 + d, vy + vh - 3 - up, 5, 1, E); P(cx - 3 + d, vy + vh - 4 - up, E); P(cx + 3 + d, vy + vh - 4 - up, E);
    /* headset: band, two cups, the arm of the microphone */
    const q = r + 3; for (let a = 0.12; a <= Math.PI - 0.12; a += 0.02) R(Math.round(cx + Math.cos(a) * q) - 1, Math.round(top + r - Math.sin(a) * q) - 1, 3, 3, OUTL); for (let a = 0.12; a <= Math.PI - 0.12; a += 0.02) P(Math.round(cx + Math.cos(a) * q), Math.round(top + r - Math.sin(a) * q), "#FFFFFF");
    const cup = on ? YLW : "#C9CFD6"; [-1, 1].forEach((k) => { const x = k < 0 ? cx - r - 5 : cx + r - 1; rbox(x, top + r - 5, 7, 11, cup); R(x + 2, top + r - 3, 1, 6, on ? "#FFF3C4" : "#F1F3F6"); });
    const my = vy + vh + 3; seg1(K, [cx - r - 2, top + r + 5], [cx - r + 1, my + 1], OUTL, 2); seg1(K, [cx - r + 1, my + 1], [cx - 5, my + 1], OUTL, 2); rbox(cx - 6, my - 1, 6, 4, cup);
    if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  /* a plain desk phone, and a handset at an ear */
  const phone = (K, x, y, ring = 0, off = 0) => { const { R, rbox } = K, q = ring ? (Math.floor(ring * 14) % 2 ? 1 : -1) : 0; poly(K, [[x + 3, y - 9], [x + 15, y - 9], [x + 18, y - 1], [x, y - 1]], "#A9B4DE"); for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) R(x + 6 + i * 3, y - 6 + j * 3, 2, 1, "#FFFFFF"); if (!off) { rbox(x - 1 + q, y - 13, 20, 4, BLU); rbox(x - 1 + q, y - 13, 5, 6, BLU); rbox(x + 14 + q, y - 13, 5, 6, BLU); R(x + 2 + q, y - 12, 14, 1, "#D3DDFF"); } if (ring) [[-6, -14], [-4, -18], [22, -14], [20, -18]].forEach(([a, b]) => R(x + a, y + b, 2, 1, "#6C8EF5")); };
  const hset = (K, x, y) => { K.rbox(x, y, 5, 18, BLU); K.rbox(x - 2, y, 6, 6, BLU); K.rbox(x - 2, y + 12, 6, 6, BLU); K.R(x + 3, y + 2, 1, 14, "#D3DDFF"); };
  const bell = (K, x, y, k = 0) => { ell(K, x, y - 5, 6, 4, OUTL); K.R(x - 6, y - 5, 13, 4, OUTL); ell(K, x, y - 5, 5, 3, YLW); K.R(x - 5, y - 5, 11, 3, YLW); K.R(x - 3, y - 7, 2, 3, "#FFF3C4"); K.box(x - 7, y - 3, 15, 3, "#8E949E"); K.R(x - 1, y - 11 + (k > 0 ? 1 : 0), 3, 2, OUTL); };
  /* the machine: a plain cabinet with slots, vents and mint lights */
  const rack = (K, x, y, w, h, t, n, on = 1) => { const { R, box } = K; box(x, y, w, h, "#C3CDE6"); R(x + 1, y + 1, w - 2, 2, "#EEF2FC"); R(x + w - 4, y + 3, 3, h - 4, "#A3B0D2"); const sh = Math.floor((h - 8) / n); for (let i = 0; i < n; i++) { const yy = y + 5 + i * sh; box(x + 4, yy, w - 10, sh - 2, "#7F8DBB"); R(x + 5, yy + 1, w - 12, 1, "#A9B4DE"); for (let q = x + 8; q < x + w - 24; q += 4) R(q, yy + 3, 2, sh - 7, NAV); [0, 1, 2].forEach((j) => { const lit = on && (Math.floor(t * 4 + i * 1.7 + j * 2.3) % 4 !== 0); R(x + w - 20 + j * 4, yy + Math.floor(sh / 2) - 2, 3, 3, OUTL); R(x + w - 20 + j * 4, yy + Math.floor(sh / 2) - 2, 2, 2, lit ? "#8FF0C4" : "#A9B4DE"); }); } };
  const sun = (K, x, y, w, h) => { K.box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#CDEAFB", "#FFF8DC", 6); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Is PersonaPlex free for business calls?", (K, t) => {
        const { R, P, box, rbox } = K, FL = 73, CL = 98, CR = 219;
        /* upstairs: a small sunny reception */
        K.vgrad(0, 0, AW, FL, "#FFF9E8", "#FFFDF6", 6); for (let x = 8; x < AW; x += 16) R(x, 0, 1, FL - 4, "#F8EDCB"); R(0, FL - 4, AW, 4, "#FFFFFF");
        sun(K, 10, 6, 56, 44); R(37, 8, 2, 40, "#C29468"); pxDisc(K, 24, 20, 6, "#FFE08C"); poly(K, [[14, 50], [38, 50], [64, 69], [30, 69]], "rgba(255,226,130,0.35)", null); pxPlant(K, 80, FL); box(268, 10, 34, FL - 10, "#C29468"); R(271, 13, 28, FL - 13, "#8FA9F8"); box(275, 17, 20, 24, "#DCEEFF"); R(294, 46, 3, 3, YLL);
        /* downstairs, seen through the cut */
        K.vgrad(0, FL + 7, AW, AH - FL - 7, "#E4ECFF", "#F6F9FF", 5); for (let y = FL + 16; y < AH; y += 10) { R(0, y, AW, 1, "#D5DFF7"); for (let x = (y % 20) + 4; x < AW; x += 24) R(x, y - 9, 1, 9, "#D5DFF7"); }
        /* the machine. Its raised middle comes up to the floor and carries the desk */
        const hum = Math.floor(t * 12) % 2; R(40, 150, 242, 3, SHD); rack(K, 118, FL + 1, 90, 14, t, 1); [44, 122, 200].forEach((x, i) => rack(K, x, 84, 79, 68, t + i * 0.7, 4)); R(44, 84, 235, 1, OUTL);
        [[36, 96], [34, 108], [36, 120]].forEach(([x, y], i) => R(x + ((hum + i) % 2), y, 3, 1, "#6C8EF5")); [[284, 96], [286, 108], [284, 120]].forEach(([x, y], i) => R(x - ((hum + i) % 2), y, 3, 1, "#6C8EF5"));
        /* the floor, broken open round the desk */
        const slab = (x0, x1, e) => { R(x0, FL, x1 - x0, 7, OUTL); R(x0, FL + 1, x1 - x0, 2, "#EBD0A4"); R(x0, FL + 3, x1 - x0, 3, "#C29468"); const x = e > 0 ? x1 : x0; [[0, 3], [2, 5], [4, 2], [5, 4]].forEach(([y, w]) => { R(e > 0 ? x : x - w, FL + y, w, 2, OUTL); R(e > 0 ? x - 1 : x - w + 1, FL + y, w, 1, y < 3 ? "#EBD0A4" : "#C29468"); }); }; slab(0, CL, 1); slab(CR, AW, -1);
        /* thick cables from the machine up to the robot */
        const cb = (p, c, n) => { const q = (k) => (k < 0.45 ? [p[0][0], lerp(p[0][1], p[1][1], k / 0.45)] : qb(p[1], [p[1][0], p[2][1]], p[2], (k - 0.45) / 0.55)); for (let i = 0; i <= 90; i++) { const a = q(i / 90); pxDisc(K, Math.round(a[0]), Math.round(a[1]), 3, OUTL); } for (let i = 0; i <= 90; i++) { const a = q(i / 90); pxDisc(K, Math.round(a[0]), Math.round(a[1]), 2, c); } for (let i = 0; i < 3; i++) { const a = q((t * 0.5 + i / 3 + n) % 1); R(Math.round(a[0]) - 1, Math.round(a[1]) - 1, 3, 3, "#FFFFFF"); } };
        cb([[104, 86], [104, 40], [150, 22]], MNT, 0); cb([[112, 86], [112, 50], [152, 34]], BLU, 0.4);
        /* the receptionist and the desk */
        plex(K, 164, 56, { r: 14, h: 42, feet: 0, d: 0, aL: [146, 47], aR: [184, 36 + Math.round(Math.sin(t * 4) * 2)], happy: t % 4 > 3.7, talk: t });
        rbox(121, 48, 84, 5, "#DDB98D"); R(122, 49, 82, 1, "#F2DDBD"); box(125, 52, 76, FL - 51, "#A37853"); R(126, 53, 74, 1, "#C29468"); phone(K, 122, 48); bell(K, 193, 48);
        seg1(K, [164, 46], [164, 57], OUTL); poly(K, [[145, 57], [187, 57], [187, 70], [145, 70], [140, 63.5]], "#FFFFFF");
        /* the owner leans over the desk and looks down */
        const px = 222, py = 9, ln1 = (g) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K.R(x - Math.round(cl((py + 46 - y) / 46) * 9), y, w, h, this.fillStyle); } }), Q = ln1(); fig(Q, "stanley", px, py); [5, 10].forEach((c) => { const x = px + c * 2; Q.R(x, py + 18, 4, 2, "#FAF8F4"); Q.R(x, py + 19, 2, 1, OUTL); });
        armW(K, "stanley", [px + 5, py + 44], [204, 45]); armW(K, "stanley", [px + 31, py + 46], [px + 44, py + 40]); { const x = px + 42, y = py + 28; rbox(x, y, 9, 11, "#FFFFFF"); R(x + 1, y + 3, 7, 4, MNT); R(x - 1, y, 11, 2, OUTL); }
      }, (g) => { txt(g, 498, 199, "no charge", { "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: OUTL }); });
    },
  };

  SC.gift = {
    dur: 13.6, still: 13,
    build(svg, api) {
      const L = { a: "the model: no charge", b: "the machine: you pay" };
      const PULL = 0.9, UP = 1.6, CLP = 3.5, SHK = 4.6, C0 = 4.8, C1 = 6.6, C2 = 7.7, PLG = 8.7, LIT = 9.5, RD = 10.2, BX = 42, DT = 94, CX = 162, CW = 58, CH = 98, CF = 137, WX = 124, WT = 6, WB = 122, who = "stanley";
      return pxStage(svg, api, (K0, t) => {
        const qk = (t > SHK && t < C1) || (t > C2 && t < C2 + 0.35) ? (Math.floor(t * 12) % 2 ? 1 : 0) : 0, K = qk ? pxPaint({ fillStyle: "", fillRect(x, y, w, h) { K0.R(x, y + 1, w, h, this.fillStyle); } }) : K0; if (qk) K0.R(0, 0, SW, 2, "#FFF8E6");
        const { R, P, box, rbox } = K; pxRoom(K, 118); K.vgrad(0, 0, SW, 113, "#FFF8E6", "#FFFDF6", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 113, "#F8EBC9");
        /* the wide window, open to the street */
        box(WX - 3, WT - 3, SW - WX + 6, WB - WT + 6, "#C29468"); const V = clip(K, WX, WT, SW, WB); V.R(WX, WT, 80, 120, "#DDF0FC"); K.vgrad(WX, WT, SW - WX, WB - WT, "#CFE9FB", "#F5FBFF", 7); pxDisc(V, 142, 24, 5, "#FFFFFF"); pxDisc(V, 149, 21, 6, "#FFFFFF"); [[126, 90, 18], [146, 78, 20], [170, 94, 30]].forEach(([x, y, w]) => { V.R(x, y, w, 40, "#D9E1F4"); for (let j = y + 4; j < 118; j += 6) for (let i = x + 3; i < x + w - 3; i += 5) V.R(i, j, 2, 3, "#F1F5FF"); }); V.R(WX, 114, 80, 10, "#C6EBD2");
        /* the crane */
        V.box(188, 10, 7, 112, YLW); for (let y = 16; y < 112; y += 8) { seg1(V, [189, y], [193, y + 6], "#C99A2E"); } V.box(130, 12, 70, 6, YLW); for (let x = 134; x < 196; x += 8) seg1(V, [x, 13], [x + 4, 16], "#C99A2E");
        const cx = Math.round(lerp(244, CX, io(cl((t - C0) / (C1 - C0)))) + (t < C1 + 0.4 ? Math.sin(t * 4) * 1.2 * cl(C1 + 0.4 - t) : 0)), cy = t < C1 + 0.3 ? WB - 1 - CH : lerp(WB - 1 - CH, CF - CH, Math.pow(cl((t - C1 - 0.3) / (C2 - C1 - 0.3)), 1.6)), inn = t > C1 + 0.3, hook = t < C2 + 0.3 ? cy : lerp(cy, 26, io(cl((t - C2 - 0.3) / 0.9))), Q = inn ? K : V;
        if (t > C0) { V.R(cx - 1, 17, 3, Math.max(0, Math.round(hook) - 17), OUTL); if (inn && hook > WT) R(cx - 1, 17, 3, Math.max(0, Math.round(hook) - 17), OUTL); V.R(cx - 4, 15, 9, 4, OUTL); }
        R(WX - 3, WB, SW - WX + 3, 4, OUTL); R(WX - 2, WB + 1, SW - WX + 2, 2, "#E0BD92");
        if (t > C1 + 0.3) R(CX - 31, CF - 1, 64, 3, SHD);
        if (t > C0) { rack(Q, cx - (CW >> 1), Math.round(cy), CW, CH, t, 6, t > LIT ? 1 : 0); if (t > C2 + 0.3) { pxDisc(K, cx, Math.round(hook) + 1, 2, OUTL); } else Q.R(cx - 4, Math.round(cy) - 3, 9, 3, OUTL); }
        const pf = (t - C2) / 0.7; if (pf > 0 && pf < 1) [-1, 1].forEach((s) => [0, 1, 2].forEach((i) => { const r = Math.round((4 - i) * (1 - pf * 0.6)); pxDisc(K, Math.round(CX + s * (30 + pf * 14 - i * 3)), CF - 2 - i * 3 - Math.round(pf * 4), r + 1, "#B9AE96"); pxDisc(K, Math.round(CX + s * (30 + pf * 14 - i * 3)), CF - 2 - i * 3 - Math.round(pf * 4), r, "#FFFFFF"); }));
        /* the desk, a plant, the gift */
        R(4, 142, 80, 3, SHD); const wb = t > SHK && t < C1 + 0.2 ? Math.round(Math.sin(t * 22) * 2) : 0; pxPlant(clip(K, 0, 0, SW, SH), 13 + wb, DT);
        const pull = cl((t - PULL) / 0.6), pu = io(cl((t - UP - 0.22) / 0.4)), hp = t > UP + 0.22 && t < UP + 0.92 ? Math.sin(cl((t - UP - 0.22) / 0.7) * Math.PI) * 7 : 0, foot = lerp(112, 91, pu) - hp, wv = t > UP + 0.4 && t < CLP + 0.4, plug = io(cl((t - PLG) / 0.6)), lit = t > LIT;
        if (t > UP - 0.1) { const n = clip(K, 0, 0, SW, DT); rbox(BX - 18, DT - 21, 37, 8, "#8F74E6"); plex(n, BX, foot, { r: 13, h: 36, feet: 0, on: lit ? 1 : 0, d: t < CLP ? 1 : t < SHK ? 1 : 1, up: t > C0 && t < C2 ? 1 : 0, happy: (wv && t > UP + 0.6) || t > LIT + 0.3, aR: wv ? [BX + 22, foot - 26 + Math.round(Math.sin(t * 12) * 3)] : plug > 0 && plug < 1 ? [BX + 22, foot - 14] : undefined, aL: undefined }); }
        /* its cable, down behind the owner to the cabinet */
        if (plug > 0) { const a = [BX + 16, DT - 8], z = [CX - (CW >> 1) - 1, 112]; let last; for (let i = 0; i <= 60 * plug; i++) { const p = qb(a, [94, 158], z, i / 60); R(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 4, 4, OUTL); last = p; } for (let i = 0; i <= 60 * plug; i++) { const p = qb(a, [94, 158], z, i / 60); R(Math.round(p[0]), Math.round(p[1]), 2, 2, lit ? YLW : MNT); } if (last) { rbox(Math.round(last[0]) - 2, Math.round(last[1]) - 3, 7, 7, "#FFFFFF"); } if (lit) for (let i = 0; i < 3; i++) { const p = qb(a, [94, 158], z, 1 - ((t * 0.6 + i / 3) % 1)); R(Math.round(p[0]), Math.round(p[1]), 2, 2, "#FFFFFF"); } }
        box(4, DT, 78, 5, "#DDB98D"); R(5, DT + 1, 76, 1, "#F2DDBD"); box(7, DT + 4, 72, 144 - DT - 4, "#A37853"); R(8, DT + 5, 70, 1, "#C29468");
        box(BX - 17, DT - 20, 35, 21, "#CDB8FF"); R(BX - 16, DT - 19, 33, 1, "#EFE9FF"); R(BX - 3, DT - 19, 7, 19, MNT); if (t < UP) { const y = DT - 26; box(BX - 19, y, 39, 7, "#B69CFF"); R(BX - 3, y + 1, 7, 5, MNT); if (pull < 1) { const s = 1 - pull; [-1, 1].forEach((k) => { ell(K, BX + k * Math.round(8 * s + 1), y - 4, Math.round(7 * s) + 1, 4, OUTL); ell(K, BX + k * Math.round(8 * s + 1), y - 4, Math.round(7 * s), 3, MNL); }); rbox(BX - 3, y - 6, 7, 6, MND); } } else { const k = cl((t - UP) / 0.5), p = qb([BX, DT - 26], [-26, 34], [26, 137], k); box(p[0] - 19, p[1], 39, 7, "#B69CFF"); R(p[0] - 3, p[1] + 1, 7, 5, MNT); [-1, 1].forEach((s) => { ell(K, Math.round(p[0]) + s * 7, Math.round(p[1]) - 3, 6, 3, OUTL); ell(K, Math.round(p[0]) + s * 7, Math.round(p[1]) - 3, 5, 2, MNL); }); rbox(p[0] - 3, p[1] - 5, 7, 6, MND); }
        /* the owner */
        const ox = 87, oy = 78; R(ox + 2, 141, 34, 3, SHD); const rd = io(cl((t - RD) / 0.5)), clp = t > CLP && t < SHK + 0.4, eye = t < C0 + 0.3 ? -1 : 1; fig(K, who, ox, oy, eye, 0); if (rd > 0) [5, 10].forEach((c) => { R(ox + c * 2, oy + 18, 4, 2, "#FAF8F4"); R(ox + c * 2 + 1, oy + 19, 2, 1, OUTL); });
        const sl = [ox + 6, oy + 46], sr = [ox + 31, oy + 46]; if (rd > 0) { const h = Math.round(6 + 20 * cl((t - RD - 0.4) / 1)); box(ox + 7, 118, 23, h, "#FFFFFF"); for (let y = 121; y < 118 + h - 2; y += 3) R(ox + 10, y, (y % 9) ? 17 : 11, 1, "#A9B4DE"); if (h > 24) { rbox(ox + 5, 117 + h - 2, 27, 4, "#F1F3F6"); } armW(K, who, sl, [ox + 6, 120]); armW(K, who, sr, [ox + 31, 120]); }
        else if (t > PULL - 0.5 && t < UP + 0.3) { const k = io(cl((t - PULL + 0.5) / 0.5)), e = [lerp(ox, BX + 10, k) + pull * 15, lerp(132, DT - 29, k) - pull * 4]; if (pull > 0) { seg1(K, [e[0] - 4, e[1]], [e[0] - 12, e[1] + 6], OUTL, 4); seg1(K, [e[0] - 4, e[1]], [e[0] - 12, e[1] + 6], MNL, 2); } armW(K, who, sl, e); armW(K, who, sr, [ox + 34, oy + 56]); }
        else if (clp) { const c = Math.abs(Math.sin((t - CLP) * 9)) * 7; armW(K, who, sl, [ox + 14 - c, 124]); armW(K, who, sr, [ox + 23 + c, 124]); } else { armW(K, who, sl, [ox + 3, oy + 56]); armW(K, who, sr, [ox + 34, oy + 56]); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 18, fill: MNL }).g, B = mpl(g, L.b, { size: 18.5, fill: YLL }).g; return (t) => { popPut(A, t, UP + 0.7, 172, 484); popPut(B, t, C2 + 0.4, 648, 575); };
      });
    },
  };

  SC.cabinet = {
    dur: 14, still: 13.4,
    build(svg, api) {
      const L = { facts: "facts in the prompt", sys: "your order system", who: "a person takes over" };
      const RG = 0.3, PK = 1.2, RL = 1.6, NODT = 2.7, TK = 3, SWP = 4, TRN = 4.9, HIT = 5.7, HIT2 = 6.5, BKT = 7.2, BEL = 7.7, WA = 8.3, WB = 9.4, KEY = 9.6, OPN = 10.1, PH = 10.9, LAB = 11.2, GX = 121, GT = 22, GB = 134, DX = 158, RX = 78, DT = 103, FT = 143;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 120); K.vgrad(0, 0, SW, 115, "#EEF3FF", "#FBFCFF", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 115, "#DFE7FB");
        /* the caller, in a round window of their own */
        const sl = io(cl((t - SWP) / 0.6)), win = [4, 20, 44, 52], C = clip(K, win[0] + 2, win[1] + 2, win[0] + win[2] - 2, win[1] + win[3] - 2); rbox(...win, "#C29468"); C.R(6, 22, 40, 48, "#FFF4CF"); for (let y = 28; y < 70; y += 8) C.R(6, y, 40, 1, "#FBE9B4");
        const nd = t > NODT && t < NODT + 0.9 ? Math.round((Math.sin((t - NODT) * 14 - 1.5) + 1) * 1.2) : 0, cal = (n, x, y, slip) => { fig(C, n, x, y, 1); armW(C, n, [x + 6, y + 46], [x + 2, y + 34]); hset(C, x - 1, y + 15); if (slip) armW(C, n, [x + 31, y + 46], [x + 31, y + 40]); };
        if (sl < 1) cal("pam", 8 - Math.round(sl * 48), 31 + nd); if (sl > 0) cal("dwight", 8 + Math.round((1 - sl) * 48), 31, 1);
        if (sl >= 1) { const k = io(cl((t - SWP - 0.6) / 0.35)), y = Math.round(lerp(78, 56, k)); const n = clip(K, 0, 0, SW, win[1] + win[3] + 12); n.box(30, y, 23, 20, "#FFFFFF"); n.box(33, y + 5, 9, 9, "#DDB98D"); n.R(37, y + 6, 1, 7, MNT); n.R(34, y + 9, 7, 1, MNT); n.rows(45, y + 5, [".##.", "#..#", "...#", "..#.", ".#..", "....", ".#.."], "#7F63DB"); hand(K, "dwight", [34, y + 20]); }
        if (t > TK && t < SWP + 0.2) done(K, 48, 24, cl((t - TK) / 0.25), 7);
        /* the order system behind the glass */
        const opn = io(cl((t - OPN) / 0.6)); box(GX, GT, SW - GX + 2, GB - GT, "#DCE6FF"); R(GX + 3, GT + 3, SW, GB - GT - 12, "#EAF0FF"); R(GX + 3, GB - 9, SW, 8, "#E2CBA3"); const FX = 162, FW = 32, dr = io(cl((t - PH - 0.3) / 0.5)) * 7; R(FX - 1, GB - 5, FW + 3, 2, SHD); box(FX, 58, FW, 71, "#B8C6EA"); R(FX + 1, 59, FW - 2, 1, "#F1F5FF"); [0, 1, 2, 3].forEach((i) => { const y = 62 + i * 16; box(FX + 3, y, FW - 6, 14, "#8FA9F8"); R(FX + 4, y + 1, FW - 8, 1, "#D3DDFF"); rbox(FX + 12, y + 5, 9, 4, "#FFFFFF"); });
        if (dr > 0) { const y = 62; box(FX + 1, y + Math.round(dr) - 1, FW - 2, 16, "#8FA9F8"); R(FX + 2, y + Math.round(dr), FW - 4, 1, "#D3DDFF"); rbox(FX + 12, y + Math.round(dr) + 5, 9, 4, "#FFFFFF"); for (let i = 0; i < 4; i++) { box(FX + 4 + i * 6, y - 3 + Math.round(dr) - 3, 7, 6, i === 2 ? YLL : "#FFFFFF"); } }
        /* glass: a fixed pane, and a door over the cabinet */
        const pane = (x0, x1, a = 0.26) => { const w = x1 - x0; if (w < 3) { R(x0, GT, 3, GB - GT, OUTL); return; } R(x0, GT, w, GB - GT, "rgba(160,205,255," + a + ")"); R(x0, GT, w, 1, OUTL); R(x0, GB - 1, w, 1, OUTL); [[x0, 4], [x1 - 4, 4]].forEach(([x, q]) => { R(x, GT, q, GB - GT, OUTL); R(x + 1, GT + 1, q - 2, GB - GT - 2, "#A9B4DE"); }); R(x0 + 3, GT + 1, w - 6, 3, "#A9B4DE"); R(x0 + 3, GB - 4, w - 6, 3, "#A9B4DE"); if (w > 24) { seg1(K, [x0 + 8, GT + 30], [x0 + 22, GT + 8], "rgba(255,255,255,0.95)", 2); seg1(K, [x0 + 8, GT + 40], [x0 + 28, GT + 9], "rgba(255,255,255,0.95)", 1); } };
        pane(GX, DX); const dx1 = Math.round(lerp(DX - 1, SW - 7, opn)); if (opn < 0.75) { pane(dx1, SW); const y = 84; rbox(dx1 + 5, y, 5, 9, YLW); R(dx1 + 7, y + 3, 1, 3, OUTL); } else { R(SW - 8, GT, 8, GB - GT, OUTL); R(SW - 7, GT + 1, 7, GB - GT - 2, "#A9B4DE"); }
        /* the robot at the front desk */
        const tr = t > TRN && t < BKT + 0.2, r1 = io(cl((t - TRN - 0.2) / 0.6)) * (1 - 0.35 * Math.sin(cl((t - HIT - 0.3) / (HIT2 - HIT - 0.3)) * Math.PI)) * (1 - io(cl((t - BKT) / 0.35))), be = io(cl((t - BEL + 0.35) / 0.3)) * (1 - io(cl((t - BEL - 0.35) / 0.3))), rd = t > RL && t < NODT + 0.2;
        const hR = r1 > 0.02 ? [lerp(RX + 18, GX - 3, r1), lerp(96, 82, r1)] : be > 0.02 ? [lerp(RX + 18, 101, be), lerp(94, 88 + (t > BEL && t < BEL + 0.15 ? 2 : 0), be)] : undefined, hL = rd ? [RX - 14 + Math.round(cl((t - RL) / 1) * 10), 99] : undefined;
        R(39, FT, 73, 3, SHD); plex(K, RX, 112, { r: 14, h: 42, feet: 0, d: tr ? 2 : t > KEY - 1 ? 1 : t < SWP + 0.8 ? -1 : -1, happy: (t > TK && t < SWP) || t > LAB + 0.2, talk: rd ? t : 0, aL: hL, aR: hR });
        box(39, DT, 73, 5, "#DDB98D"); R(40, DT + 1, 71, 1, "#F2DDBD"); box(42, DT + 4, 67, FT - DT - 3, "#A37853"); R(43, DT + 5, 65, 1, "#C29468");
        /* the sheet of facts lies on the desk, one line lit while it is read */
        poly(K, [[63, 97], [88, 97], [91, 104], [60, 104]], "#FFFFFF"); R(65, 99, 21, 1, "#A9B4DE"); R(63, 102, 25, 1, "#A9B4DE"); if (t > RL) R(64, 100, 23, 2, YLW); if (hL) { pxDisc(K, Math.round(hL[0]), 99, 3, OUTL); pxDisc(K, Math.round(hL[0]), 99, 2, VIL); }
        phone(K, 39, DT + 1, t > RG && t < PK ? t : 0, t > PH); bell(K, 103, DT + 1, t > BEL && t < BEL + 0.15 ? 1 : 0); if (t > BEL && t < BEL + 0.8) [[-10, -12], [10, -12], [-7, -17], [7, -17], [0, -19]].forEach(([a, b]) => R(103 + a, DT + b, 2, 2, "#E3B93E")); if (be > 0.5 && hR) { pxDisc(K, Math.round(hR[0]), Math.round(hR[1]), 3, OUTL); pxDisc(K, Math.round(hR[0]), Math.round(hR[1]), 2, VIL); }
        /* where the hand meets the glass */
        [HIT, HIT2].forEach((h) => { const k = (t - h) / 0.6; if (k > 0 && k < 1) { const r = 4 + Math.round(k * 7); [-1, 0, 1].forEach((a) => R(GX - 1 - Math.round(Math.cos(a) * r * 0.5), 82 + Math.round(Math.sin(a) * (r + 3)), 2, 2, "#6C8EF5")); } });
        /* the member of staff, with a key */
        if (t > WA) { const who = "jim", wk = t < WB, x = Math.round(lerp(204, 122, io(cl((t - WA) / (WB - WA))))), y = 79 - (wk ? Math.floor(t * 9) % 2 : 0); if (x < SW) { R(x + 2, 142, 34, 3, SHD); fig(K, who, x, y, wk ? -1 : t < PH ? 1 : -1); const ky = io(cl((t - KEY + 0.2) / 0.3)) * (1 - io(cl((t - PH + 0.35) / 0.3))), dd = io(cl((t - PH) / 0.4));
          const e = ky > 0 ? [lerp(x + 34, Math.min(dx1 + 4, 176), ky), lerp(135, 90, ky)] : dd > 0 ? [lerp(x + 34, FX + 13, dd), lerp(135, 78 + dr, dd)] : [x + 34, y + 56]; armW(K, who, [x + 31, y + 46], e); if (t < OPN + 0.5) { const q = [Math.round(e[0]) + 3, Math.round(e[1]) - 1]; R(q[0], q[1], 7, 3, OUTL); R(q[0], q[1] + 1, 6, 1, YLW); R(q[0] - 3, q[1] - 2, 4, 6, OUTL); R(q[0] - 2, q[1] - 1, 2, 4, YLW); }
          if (t > PH) { const k = io(cl((t - PH) / 0.4)); armW(K, who, [x + 6, y + 46], [lerp(x + 2, x + 1, k), lerp(y + 56, y + 33, k)]); const fl = cl((t - PH) / 0.5), hp = qb([47, DT - 21], [84, -8], [x - 2, y + 14], fl); hset(K, Math.round(hp[0]), Math.round(hp[1])); } else armW(K, who, [x + 6, y + 46], [x + 2, y + 56]); } }
      }, (g) => {
        const A = pl(g, 302, 498, L.facts, { size: 18 }), S = pl(g, 640, 46, L.sys, { size: 19 }), B = mpl(g, L.who, { size: 18.5, fill: MNL }).g; return (t) => { popPut(B, t, LAB, 640, 578); };
      });
    },
  };

  SC.conveyor = {
    dur: 14, still: 13.4,
    build(svg, api) {
      const L = { win: "about the last 2.5 minutes", card: "your prompt stays", out: "early words drop out" };
      const BX0 = 48, BX1 = 164, BY = 109, V = 19, N0 = 1, NS = 1.3, FLY = 0.45, RUN = (BX1 - BX0 - 6) / V, FALL = 0.55, OFF = N0 + FLY + RUN, SCR = OFF + 1, LK = SCR + 1.9, OK = LK + 1.4, RX = 106, FT = 113, who = "phyllis";
      const born = (i) => N0 + i * NS;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; pxRoom(K, 120); K.vgrad(0, 0, SW, 115, "#EFFAF5", "#FBFEFC", 6); for (let x = 8; x < SW; x += 14) R(x, 0, 1, 115, "#DDF1E7");
        /* the board with the one card that never moves */
        box(82, 5, 48, 34, "#C29468"); box(85, 8, 42, 28, "#FFF9EA"); box(93, 11, 26, 22, MNL); R(94, 12, 24, 1, "#FFFFFF"); [17, 21, 25].forEach((y, i) => R(97, y, i === 2 ? 11 : 18, 1, MND)); pxDisc(K, 106, 11, 2, OUTL); pxDisc(K, 106, 11, 1, "#6C8EF5"); const gl = t > LK && t < OK + 0.2; if (gl) [[89, 12], [89, 30], [123, 12], [123, 30]].forEach(([x, y], i) => { if ((Math.floor(t * 5) + i) % 2) { R(x - 1, y, 3, 1, "#E3B93E"); R(x, y - 1, 1, 3, "#E3B93E"); } });
        /* the bracket: what is under it is all the robot still has of the talk */
        const br = (x, y, w, h, c) => R(x, y, w, h, c); [[OUTL, 0], [YLW, 1]].forEach(([c, i]) => { br(BX0 - 2 + i, 53 + i, BX1 - BX0 + 5 - 2 * i, 4 - 2 * i, c); [BX0 - 2, BX1 - 1].forEach((x) => br(x + i, 53 + i, 4 - 2 * i, 48 - 2 * i, c)); });
        /* the robot behind the belt */
        const sc = io(cl((t - SCR) / 0.4)) * (1 - io(cl((t - LK + 0.1) / 0.35))), up = t > LK && t < OK, look2 = t > OFF - 0.4 && t < LK, top = FT - 42; plex(clip(K, 0, 0, SW, BY + 1), RX, FT, { r: 14, h: 42, feet: 0, d: look2 ? 2 : up ? 0 : t > OK ? -1 : -2, up: up ? 2 : 0, happy: t > OK + 0.1, talk: !look2 && !up ? t : 0, aL: [RX - 20, BY - 3], aR: sc > 0.02 ? [lerp(RX + 20, RX + 19 + Math.sin(t * 11) * 1.5, sc), lerp(BY - 3, top + 4 + Math.sin(t * 11) * 2, sc)] : [RX + 20, BY - 3] });
        /* the belt */
        R(BX0 - 2, 143, BX1 - BX0 + 6, 3, SHD); [BX0 + 6, BX1 - 12].forEach((x) => { box(x, BY + 8, 6, 143 - BY - 7, "#8E949E"); R(x + 1, BY + 9, 1, 143 - BY - 9, "#C9CFD6"); }); rbox(BX0 - 4, BY, BX1 - BX0 + 8, 10, "#6E7BA8"); R(BX0 - 3, BY + 1, BX1 - BX0 + 6, 2, NAV); for (let i = 0; i < 17; i++) { const x = BX0 - 2 + ((i * 7 + Math.floor(t * V)) % (BX1 - BX0 + 3)); R(x, BY + 1, 1, 2, "#A9B4DE"); } for (let x = BX0 + 2; x < BX1; x += 11) { pxDisc(K, x, BY + 6, 2, OUTL); P(x, BY + 6, "#C9D7FF"); }
        /* the basket for what falls off */
        const bin = (f) => { const Q = [[171, 119], [197, 119], [194, 138], [174, 138]]; if (f) { poly(K, Q, "#DCE6FF"); for (let x = 175; x < 195; x += 4) R(x, 122, 1, 15, "#A9B4DE"); for (let y = 124; y < 137; y += 4) R(173 + Math.round((y - 119) * 0.15), y, 22 - Math.round((y - 119) * 0.3), 1, "#A9B4DE"); rbox(169, 117, 31, 4, "#8FA9F8"); } else { ell(K, 184, 118, 13, 2, "#6E7BA8"); } }; R(172, 138, 26, 2, SHD); bin(0);
        /* the notes: one for each thing the caller says. The first has a face */
        const note = (x, y, face, tilt = 0) => { x = Math.round(x); y = Math.round(y); if (tilt) { poly(K, [[x + 3, y], [x + 15, y + 3], [x + 12, y + 14], [x, y + 11]], "#FFE08C"); if (face) { R(x + 5, y + 5, 2, 2, OUTL); R(x + 10, y + 6, 2, 2, OUTL); R(x + 5, y + 10, 5, 1, OUTL); } return; } box(x, y, 15, 13, "#FFE08C"); R(x + 1, y + 1, 13, 1, "#FFF3C4"); if (face) { R(x + 4, y + 4, 2, 2, OUTL); R(x + 9, y + 4, 2, 2, OUTL); R(x + 5, y + 9, 5, 1, OUTL); P(x + 4, y + 8, OUTL); P(x + 10, y + 8, OUTL); } else [4, 7, 10].forEach((q, i) => R(x + 3, y + q, i === 2 ? 5 : 9, 1, "#C99A2E")); };
        let said = 0, full = 0; for (let i = 0; i < 12; i++) { const a = t - born(i); if (a <= 0) continue; if (a < 0.5) said = 1; if (a < FLY) { const p = qb([40, 98], [46, 80], [BX0, BY - 13], a / FLY); note(p[0], p[1], i === 0); } else if (a < FLY + RUN) note(BX0 + (a - FLY) * V, BY - 13, i === 0); else if (a < FLY + RUN + FALL) { const k = (a - FLY - RUN) / FALL, p = qb([BX1 - 6, BY - 13], [178, 88], [177, 120], k); note(p[0], p[1], i === 0, k > 0.25 ? 1 : 0); } else full++; }
        if (full > 1) note(183, 111, 0, 1); if (full > 2) note(170, 111, 0, 1); if (full) note(176, 105, 1, 1);
        bin(1);
        /* the caller */
        const cx = 5, cy = 79; R(cx + 2, 142, 34, 3, SHD); fig(K, who, cx, cy, 1); armW(K, who, [cx + 31, cy + 46], [cx + 34, cy + 56]); armW(K, who, [cx + 6, cy + 46], [cx + 2, cy + 34]); hset(K, cx - 2, cy + 15); if (said) { R(cx + 38, cy + 20, 3, 1, "#6C8EF5"); R(cx + 38, cy + 25, 4, 1, "#6C8EF5"); R(cx + 38, cy + 30, 3, 1, "#6C8EF5"); }
      }, (g) => {
        const A = mpl(g, L.win, { size: 19, fill: YLL }).g, B = mpl(g, L.card, { size: 19, fill: MNL }).g, C = mpl(g, L.out, { size: 17.5, fill: "#FFFFFF" }).g; return (t) => { popPut(A, t, 2, 424, 220); popPut(B, t, 3.6, 648, 88); popPut(C, t, OFF + 0.6, 682, 577); };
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
