/* Bright coded scenes for "What is Jev?". Vanilla JS, no library.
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
  const turn = (cx, cy, d) => { const a = (d * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return (x, y) => [cx + x * c - y * s, cy + x * s + y * c]; };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  const mv = (t, a, b) => io(cl((t - a) / (b - a)));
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
  const fig = (K, n, x, y, d = 0, up = 0) => { x = Math.round(x); y = Math.round(y); giant(K, n, x, y); if (d) look(K, x, y, d, 2, up); };
  const flatM = (K, n, x, y) => { K.R(x + 10, y + 25, 16, 5, tint(n, 8, 10)); K.R(x + 13, y + 27, 10, 2, "#9E5650"); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const word = (p, x, y, s, size) => txt(p, x, y + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL });
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", YLW = "#FFCA54", YLL = "#FFE08C", BLU = "#8FA9F8", LLC = "#B69CFF";
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, MNL); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  /* Jev, the same small mime on every picture: a white face under a blue beret, a striped shirt, big white gloves. z = size, aL and aR are where its gloves go, bow drops the head */
  const mime = (K, cx, foot, o = {}) => {
    const { R, P, rbox } = K, { z = 1, d = 0, aL, aR, happy = 0, bow = 0, gl = 1, tilt = 0 } = o, q = (v) => Math.round(v * z); cx = Math.round(cx); foot = Math.round(foot);
    const w5 = z > 1.2 ? 7 : 5, limb = (k, to) => { const a = [cx + k * q(9), foot - q(15)], b = to || [cx + k * q(13), foot - q(7)]; seg1(K, a, b, OUTL, w5); seg1(K, a, b, "#FFFFFF", w5 - 2); const n = Math.max(2, Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); for (let i = 1; i < n; i++) { const m = [Math.round(lerp(a[0], b[0], i / n)), Math.round(lerp(a[1], b[1], i / n))], e = (w5 - 3) / 2; if (Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1])) R(m[0], m[1] - e, z > 1.2 ? 2 : 1, w5 - 2, "#4A62B8"); else R(m[0] - e, m[1], w5 - 2, z > 1.2 ? 2 : 1, "#4A62B8"); } glove(K, b[0], b[1], z); };
    [-8, 2].forEach((x) => rbox(cx + q(x), foot - q(7), q(7), q(7), "#3B3D4C")); if (!aL) limb(-1); if (!aR) limb(1);
    const bx = cx - q(10), bw = q(10) * 2 + 1, by = foot - q(21), bh = q(16); rbox(bx, by, bw, bh, "#FFFFFF"); for (let y = by + 2; y < by + bh - 1; y += z > 1.2 ? 5 : 4) R(bx + 1, y, bw - 2, z > 1.2 ? 3 : 2, "#4A62B8");
    const hy = foot - q(41) + bow, hx = cx - q(13) + tilt, hw = q(13) * 2 + 1, hh = q(22); rbox(hx, hy, hw, hh, "#DCE3F2"); rbox(hx + 1, hy + 2, hw - 2, hh - 3, "#FFFFFF", "#FFFFFF");
    /* the beret */
    const bt = hy + 2; ell(K, hx + q(13) - 1, bt - q(3), q(16), q(5), OUTL); ell(K, hx + q(13) - 1, bt - q(3), q(16) - 1, q(5) - 1, "#4A62B8"); R(hx + q(5), bt - q(6), q(9), 1, "#8FA9F8"); R(hx + q(13), bt - q(3) - q(5) - 2, 2, 3, OUTL); R(hx + 1, bt + q(1), hw - 2, z > 1.2 ? 2 : 1, OUTL);
    const ex = hx + q(13), ey = hy + q(9); [-6, 4].forEach((x) => { const X = ex + q(x) + d, s = q(3); if (happy) { P(X, ey + q(2), OUTL); R(X + 1, ey + q(2) - 1, s - 2, 1, OUTL); P(X + s - 1, ey + q(2), OUTL); } else { R(X, ey, s, q(4), OUTL); R(X, ey, z > 1.2 ? 2 : 1, z > 1.2 ? 2 : 1, "#FFFFFF"); } });
    [-10, 8].forEach((x) => R(ex + q(x), ey + q(6), q(2) + 1, q(1), "#CFDBF7")); R(ex - q(2) + d, ey + q(8), q(5), z > 1.2 ? 2 : 1, OUTL); P(ex - q(2) - 1 + d, ey + q(8) - 1, OUTL); P(ex + q(3) + d, ey + q(8) - 1, OUTL);
    if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  const glove = (K, x, y, z = 1) => { x = Math.round(x); y = Math.round(y); const r = z > 1.2 ? 5 : 3; pxDisc(K, x, y, r + 1, OUTL); pxDisc(K, x, y, r, "#FFFFFF"); K.R(x - 1, y - 1, 1, 2, "#C9CFD6"); K.R(x + 1, y - 1, 1, 2, "#C9CFD6"); };
  const pbx = (K, x, y, w, h) => { const { R, box } = K; x = Math.round(x); y = Math.round(y); box(x, y, w, h, "#DDB98D"); R(x + 1, y + 1, w - 2, 1, "#F2DDBD"); R(x + Math.floor(w / 2) - 1, y + 1, 3, h - 2, MNL); R(x + 1, y + Math.floor(h / 2) - 1, w - 2, 2, MNL); };
  const room = (K, fy, a, b, c) => { pxRoom(K, fy); K.vgrad(0, 0, SW, fy - 5, a, b, 6); for (let x = 8; x < SW; x += 14) K.R(x, 0, 1, fy - 5, c); };
  const win = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE0F7", "#FFF9E2", 5); R(x + Math.floor(w / 2) - 1, y + 2, 2, h - 4, "#C29468"); R(x + 2, y + Math.floor(h / 2) - 1, w - 4, 2, "#C29468"); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What is Jev?", (K, t) => {
        const { R, P, box, rbox } = K;
        K.vgrad(0, 0, AW, 126, "#DDEEFC", "#F6FBFF", 8); for (let x = 9; x < AW; x += 16) R(x, 0, 1, 124, "#CFE3F5"); R(0, 122, AW, 6, "#FFFFFF"); R(0, 128, AW, 1, "#D8C7A4"); R(0, 129, AW, AH - 129, "#EBD9BC"); for (let y = 138; y < AH; y += 9) { R(0, y, AW, 1, "#DDC8A4"); for (let x = (y * 7) % 60; x < AW; x += 60) R(x, y - 8, 1, 8, "#DDC8A4"); }
        /* three doors, the middle one is the answer */
        const door = (x, on) => { if (on) { [[5, "#FFF3CF"], [3, "#FFE9A0"]].forEach(([g, c]) => R(x - g - 3, 25 - g, 54 + g * 2, 103 + g, c)); } box(x - 3, 25, 54, 103, "#FFFFFF"); box(x, 28, 48, 100, on ? "#8E7BD0" : LLC); R(x + 1, 29, 46, 1, "#E6DEFF"); box(x + 7, 36, 34, 30, on ? "#FFF3CF" : "#EAF3FF"); R(x + 23, 37, 2, 28, OUTL); box(x + 7, 74, 34, 42, on ? "#A08DE0" : "#CDB8FF"); pxDisc(K, x + 43, 76, 3, OUTL); pxDisc(K, x + 43, 76, 2, YLW); };
        door(6, 0); door(178, 1); door(266, 0);
        /* the giant foam hand */
        const b = Math.round(Math.sin(t * 3) * 1.5), F = (x) => x + b, C1 = "#7FD8AE"; const fg = (pts, c, l) => poly(K, pts.map(([x, y]) => [F(x), y]), c, l);
        fg([[92, 34], [98, 28], [130, 28], [134, 32], [162, 32], [169, 38], [169, 47], [162, 53], [137, 53], [140, 58], [140, 68], [138, 71], [140, 76], [140, 86], [137, 89], [138, 93], [137, 103], [131, 109], [98, 109], [88, 98], [86, 60]], C1); [[96, 32, 16, 2], [120, 32, 40, 2]].forEach(([x, y, w, h]) => R(F(x), y, w, h, MNL)); [[53, 112, 137], [71, 112, 138], [89, 112, 137]].forEach(([y, x0, x1]) => R(F(x0), y, x1 - x0, 1, OUTL)); [56, 74, 92].forEach((y) => R(F(118), y + 1, 16, 2, MNL)); fg([[96, 46], [102, 41], [112, 43], [127, 53], [130, 59], [127, 65], [120, 66], [108, 60], [97, 58]], C1); fg([[92, 44], [100, 44], [100, 57], [92, 57]], C1, 0); R(F(104), 44, 9, 2, MNL); R(F(90), 62, 2, 30, MND); R(F(100), 104, 30, 3, MND);
        /* Jev holds it */
        mime(K, 62, 143, { z: 1.55, d: 2, aR: [F(94), 103] });
        /* two of the cast look along the finger and set off */
        const w = Math.floor(t * 4) % 2; R(232, 142, 34, 2, "rgba(38,34,46,0.16)"); R(276, 142, 34, 2, "rgba(38,34,46,0.16)"); fig(K, "angela", 274, 79 - w, -1, 1); fig(K, "jim", 230, 78 + w, -1, 1); armW(K, "jim", [235, 123 + w], [229, 131 + w]); pbx(K, 249, 117, 30, 20); hand(K, "jim", [254, 134]); hand(K, "angela", [276, 132]);
      });
    },
  };

  SC.mime = {
    dur: 15, still: 14.4,
    build(svg, api) {
      /* four acts of the same length. Each prop is played next to Jev, then goes up on the shelf */
      const L = 2.9, A = [0.2, 0.2 + L, 0.2 + 2 * L, 0.2 + 3 * L], PX = [27, 76, 125, 174], AX = 150, AY = 122, SY = 54, END = 0.2 + 4 * L;
      const inn = (t, i) => cl((t - A[i]) / 0.35), up = (t, i) => mv(t, A[i] + 2.35, A[i] + 2.85), pos = (t, i) => { const u = up(t, i), d = inn(t, i); return [lerp(AX, PX[i], u), lerp(i === 3 ? AY : lerp(-6, AY, d * d), SY, u) - Math.sin(u * Math.PI) * 4, i === 3 ? (1 - io(d)) * 70 : 0]; };
      const act = (t, i, a, b) => mv(t, A[i] + a, A[i] + b);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; room(K, 126, "#FFF4D9", "#FFFDF6", "#F6E9C6");
        box(2, SY, 196, 5, "#DDB98D"); R(3, SY + 1, 194, 1, "#F2DDBD"); [12, 100, 186].forEach((x) => { box(x, SY + 4, 4, 5, "#A37853"); });
        /* the stage */
        ell(K, 101, 138, 36, 7, OUTL); ell(K, 101, 137, 35, 6, "#8E7BD0"); ell(K, 101, 134, 36, 6, OUTL); ell(K, 101, 134, 35, 5, "#CDB8FF"); ell(K, 101, 133, 28, 3, "#E6DEFF");
        /* a visitor with a question */
        const vi = mv(t, 0.2, 0.9), V = [lerp(-40, 14, vi), 72 - (vi > 0 && vi < 1 ? Math.floor(t * 8) % 2 : 0)]; R(V[0] + 3, 136, 32, 2, "rgba(38,34,46,0.2)"); fig(K, "pam", V[0], V[1], 1);
        const f0 = act(t, 0, 1.35, 1.85);
        /* the props, bottom centre at x y */
        const holes = (x, y) => { x = Math.round(x - 22); y = Math.round(y); box(x, y - 32, 45, 30, "#C29468"); R(x + 1, y - 31, 43, 1, "#E0BD92"); box(x + 3, y - 3, 5, 3, "#A37853"); box(x + 37, y - 3, 5, 3, "#A37853"); [0, 1, 2].forEach((i) => { const on = i === 1 && t > A[0] + 1; box(x + 3 + i * 13, y - 28, 13, 22, on ? MNT : "#8A6242"); if (on) { R(x + 4 + 13, y - 27, 11, 1, MNL); } }); if (f0 >= 1) pbx(K, x + 17, y - 15, 11, 9); };
        const ruler = (x, y, k) => { x = Math.round(x - 22); y = Math.round(y); [4, 36].forEach((a) => box(x + a, y - 14, 5, 14, "#A37853")); box(x - 1, y - 22, 47, 12, YLL); R(x, y - 21, 45, 1, "#FFF3CF"); [5, 22, 39].forEach((a) => { R(x + a, y - 22, 2, 8, OUTL); }); [9, 13, 17, 27, 31, 35].forEach((a) => R(x + a, y - 22, 1, 4, "#A37853")); const bx = Math.round(x + 5 + k * 9); R(bx, y - 27, 2, 8, OUTL); pxDisc(K, bx + 1, y - 29, 5, OUTL); pxDisc(K, bx + 1, y - 29, 4, YLW); R(bx - 1, y - 32, 2, 1, "#FFF3CF"); };
        const dial = (x, y, a) => { x = Math.round(x); y = Math.round(y); for (let d = 0; d <= 180; d += 3) { const c = (d * Math.PI) / 180, k = d > 150 ? MNT : d > 110 ? MNL : "#E4E8F0"; pxDisc(K, Math.round(x - Math.cos(c) * 19), Math.round(y - 6 - Math.sin(c) * 19), 3, OUTL); } for (let d = 0; d <= 180; d += 3) { const c = (d * Math.PI) / 180; pxDisc(K, Math.round(x - Math.cos(c) * 19), Math.round(y - 6 - Math.sin(c) * 19), 2, d > 140 ? MNT : d > 90 ? MNL : "#D9E3F5"); } box(x - 14, y - 5, 29, 5, "#8FC3F7"); const c = (a * Math.PI) / 180, e = [x - Math.cos(c) * 13, y - 7 - Math.sin(c) * 13]; seg1(K, [x, y - 7], e, OUTL, 5); seg1(K, [x, y - 7], e, "#4A62B8", 3); glove(K, e[0], e[1]); pxDisc(K, x, y - 6, 3, OUTL); pxDisc(K, x, y - 6, 2, YLW); };
        const photo = (x, y, k) => { x = Math.round(x - 24); y = Math.round(y - 34); box(x, y, 48, 34, "#FFFFFF"); box(x + 3, y + 3, 42, 28, "#DCEEFF"); R(x + 4, y + 23, 40, 7, "#D3D7DE"); R(x + 8, y + 7, 9, 2, "#FFFFFF"); poly(K, [[x + 12, y + 15], [x + 17, y + 8], [x + 29, y + 8], [x + 34, y + 15]], "#8FA9F8"); R(x + 18, y + 10, 5, 5, "#EAF6FF"); R(x + 25, y + 10, 5, 5, "#EAF6FF"); rbox(x + 6, y + 14, 36, 10, "#6C8EF5"); R(x + 7, y + 15, 34, 1, "#A9BEFF"); [13, 34].forEach((a) => { pxDisc(K, x + a, y + 24, 4, OUTL); pxDisc(K, x + a, y + 24, 2, "#C9CFD6"); }); R(x + 39, y + 17, 2, 2, YLL); /* the dent */ R(x + 21, y + 17, 7, 4, "#3E57B4"); R(x + 23, y + 18, 3, 2, OUTL); P(x + 20, y + 16, OUTL); P(x + 28, y + 21, OUTL); P(x + 28, y + 16, OUTL); P(x + 20, y + 21, OUTL); if (k >= 1) frame(x + 24, y + 19); };
        const frame = (x, y) => { x = Math.round(x); y = Math.round(y); [[0, OUTL, 3], [1, MNT, 1]].forEach(([i, c, w]) => { const X = x - 9 + i, Y = y - 8 + i, W = 19 - i * 2, H = 16 - i * 2; R(X, Y, W, w, c); R(X, Y + H - w, W, w, c); R(X, Y, w, H, c); R(X + W - w, Y, w, H, c); }); };
        const p = [0, 1, 2, 3].map((i) => pos(t, i)), on = [0, 1, 2, 3].map((i) => t > A[i]);
        const bead = lerp(0, 1, act(t, 1, 0.8, 1.7)), ang = lerp(6, 152, act(t, 2, 0.8, 2)), fr = act(t, 3, 1, 1.7);
        if (on[0]) holes(p[0][0], p[0][1]); if (on[1]) ruler(p[1][0], p[1][1], bead); if (on[2]) dial(p[2][0], p[2][1], ang); if (on[3]) photo(p[3][0] + p[3][2], p[3][1], fr);
        /* the parcel goes from the visitor to the lit hole */
        const h0 = [V[0] + 40, V[1] + 48]; if (f0 < 1) { const q = f0 > 0 ? qb([h0[0] - 2, h0[1] - 9], [100, 60], [AX - 5, AY - 15], f0) : [h0[0] - 2, h0[1] - 9]; pbx(K, q[0], q[1], 11, 9); }
        /* Jev */
        const o = { d: t < 0.9 ? -2 : 2 }; let i = t < A[1] ? 0 : t < A[2] ? 1 : t < A[3] ? 2 : t < END ? 3 : 4; const s = i < 4 ? t - A[i] : 0;
        if (i === 0 && s > 0.75 && s < 2.3) o.aR = [AX - 22, AY - 16]; if (i === 1 && s > 0.5 && s < 2) o.aR = [Math.min(AX - 20 + bead * 9, 140), AY - 27]; if (i === 2 && s > 0.5 && s < 2.2) o.aR = [AX - 20, AY - 4]; if (i === 3 && s > 0.4 && s < 1.95) { const q = act(t, 3, 0.4, 0.9); o.aR = [lerp(122, 141, fr), lerp(lerp(118, 98, q), AY - 15, fr)]; if (fr < 1) frame(o.aR[0] + 9, o.aR[1]); }
        const bw = i === 4 ? Math.sin(cl((t - END - 0.2) / 1.5) * Math.PI) : 0; if (i === 4) { o.d = 0; o.happy = 1; o.bow = Math.round(bw * 9); if (t < END + 1.7) { o.aL = [lerp(88, 82, bw), lerp(127, 131, bw)]; o.aR = [lerp(114, 120, bw), lerp(127, 131, bw)]; } } mime(K, 101, 134, o);
        if (i === 3 && s > 0.4 && fr < 1) { frame(o.aR[0] + 9, o.aR[1]); glove(K, ...o.aR); }
        armW(K, "pam", [V[0] + 31, V[1] + 45], f0 > 0 ? [V[0] + 33, V[1] + 56] : h0);
      }, (g) => {
        const W = ["choice", "score", "noul", "box"].map((s) => mpl(g, s, { size: 21, fill: MNL }).g), N = el("g", {}, g); word(N, -72, 0, "no", 18); word(N, 70, 0, "yes", 18);
        return (t) => { W.forEach((w, i) => { const u = up(t, i); popPut(w, t, A[i] + 1.9, lerp(AX, PX[i], u) * 4, lerp(AY + 8, SY + 11, u) * 4); }); const p = pos(t, 2); see(N, t > A[2] + 0.3 ? 1 : 0); put(N, p[0] * 4, (p[1] - 31) * 4 + 10); };
      });
    },
  };

  SC.vane = {
    dur: 13, still: 12.4,
    build(svg, api) {
      const DY = 98, VL = 27, VR = 146, MX = 104, HY = 36, ST = 2.9, C1 = 3.1, WA = 3.7, WB = 4.6, WC = 5.7, NB = 5.2, RG = 7, PI1 = 7.8, PI2 = 9, TK = 9.6;
      const aL = (t) => (t < 0.5 ? 200 : lerp(200, 540, oc(cl((t - 0.5) / (ST - 0.5))))), aR = (t) => { const k = t > TK ? lerp(1, 0.2, io(cl((t - TK) / 1.6))) : 1; return lerp(142 + Math.sin(t * 2.3) * 14, 92 + Math.sin(t * 2.3) * 74 + Math.sin(t * 3.9) * 14, (k - 0.2) / 0.8); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; room(K, 126, "#E4F4EE", "#F9FDFB", "#D6EBE2");
        /* the breeze */
        [[8, 7, 26], [90, 12, 22], [150, 6, 30]].forEach(([x, y, w], i) => { const q = Math.round((t * 16 + x + i * 40) % 250) - 40; R(q, y, w, 1, "#A9CFE8"); R(q + w, y - 1, 2, 1, "#A9CFE8"); R(q + w + 2, y - 2, 1, 1, "#A9CFE8"); }); R(99, 20, 1, 100, "#D6EBE2");
        const desk = (x, w) => { R(x - 2, 138, w + 4, 2, "rgba(38,34,46,0.18)"); box(x + 3, DY + 5, w - 6, 34, "#A37853"); R(x + 4, DY + 6, w - 8, 1, "#C29468"); box(x, DY, w, 6, "#DDB98D"); R(x + 1, DY + 1, w - 2, 1, "#F2DDBD"); };
        /* a weather vane: a pole and an arrow that turns round it. a = 0 points left, 180 points right */
        const vane = (x, a, l = 15) => { const c0 = -Math.cos((a * Math.PI) / 180), c = c0 < 0 ? Math.min(c0, -0.35) : Math.max(c0, 0.35), L = l * c, y = HY; rbox(x - 7, DY - 4, 15, 5, "#6E7480"); R(x - 1, HY + 2, 3, DY - HY - 4, OUTL); R(x, HY + 2, 1, DY - HY - 5, "#C9CFD6"); [[-9, 0], [9, 0]].forEach(([b]) => { R(Math.min(x, x + b), HY + 16, 10, 2, OUTL); pxDisc(K, x + b, HY + 17, 2, OUTL); pxDisc(K, x + b, HY + 17, 1, YLW); }); const t0 = [x - L, y], t1 = [x + L, y]; seg1(K, t0, t1, OUTL, 5); const k = L >= 0 ? 1 : -1, m = Math.abs(c); poly(K, [[t1[0] + k * 6 * m, y], [t1[0] - k * 3 * m, y - 8], [t1[0] - k * 3 * m, y + 8]], MNT); poly(K, [[t0[0], y], [t0[0] - k * 5 * m, y - 7], [t0[0] + k * 4 * m, y - 7], [t0[0] + k * 8 * m, y], [t0[0] + k * 4 * m, y + 7], [t0[0] - k * 5 * m, y + 7]], MNT); seg1(K, t0, t1, "#5FC296", 3); pxDisc(K, x, y, 4, OUTL); pxDisc(K, x, y, 3, YLW); R(x - 1, y - 2, 1, 1, "#FFFFFF"); };
        const ticket = (x, y) => { x = Math.round(x); y = Math.round(y); rbox(x, y, 15, 10, "#FFFFFF"); R(x + 2, y + 2, 8, 1, "#6C8EF5"); R(x + 2, y + 4, 11, 1, "#B8BEC6"); R(x + 2, y + 6, 9, 1, "#B8BEC6"); };
        /* left: a steady answer, somebody takes the ticket and goes */
        const w1 = mv(t, WB, WC), tk = mv(t, WA, WA + 0.4), X = lerp(52, -48, w1), go = t > WB, bob = w1 > 0 && w1 < 1 ? Math.floor(t * 8) % 2 : 0, Y = Math.round(lerp(73, 60, mv(t, WB, WB + 0.4))) - bob;
        const h = t < WA - 0.35 ? [X + 2, 130] : t < WA + 0.15 ? [lerp(X + 2, 48, mv(t, WA - 0.35, WA)), lerp(130, DY - 4, mv(t, WA - 0.35, WA))] : [lerp(48, X - 1, tk), lerp(DY - 4, Y + 33, tk)], man = () => { fig(K, "dwight", X, Y, -1); if (t >= WA + 0.15) ticket(h[0] - 13, h[1] - 9); armW(K, "dwight", [X + 5, Y + 45], h); };
        if (go && t < WC) man(); desk(3, 48); vane(VL, aL(t)); if (t < WA + 0.15) ticket(35, DY - 8); if (!go) { R(X + 3, 137, 32, 2, "rgba(38,34,46,0.2)"); man(); }
        /* right: a split answer */
        desk(122, 50); vane(VR, aR(t), 11); const ring = t > RG && t < RG + 0.9, by = DY - 7; box(125, DY - 2, 13, 3, "#4B4F5E"); poly(K, [[126, DY - 2], [127, by], [130, by - 2], [133, by - 2], [136, by], [137, DY - 2]], YLW); R(131, by - 4, 2, 3, OUTL); if (ring && Math.floor(t * 10) % 2) [[123, by - 4], [139, by - 4], [131, by - 9]].forEach(([x, y]) => R(x, y, 2, 2, GRN));
        const p1 = mv(t, PI1, PI2), PX = lerp(204, 162, p1), pb = p1 > 0 && p1 < 1 ? Math.floor(t * 8) % 2 : 0; if (t > PI1) { R(PX + 3, 137, 32, 2, "rgba(38,34,46,0.2)"); fig(K, "stanley", PX, 73 - pb, -1); }
        const hp = mv(t, PI2, PI2 + 0.4), tk2 = mv(t, TK, TK + 0.5), o = { d: t < 4.8 ? -2 : 2 };
        /* Jev keeps the ticket low in one glove, rings with the other, then holds the ticket out over the desk */
        const g1 = [lerp(MX + 14, 140, hp), lerp(128, 84, hp)], rg = t > RG - 0.3 && t < RG + 0.7, low = [MX - 11, 128]; if (rg) o.aR = [131, by - 7 + (Math.floor(t * 8) % 2 ? 2 : 0)]; else if (t >= PI2 && t < TK + 0.3) o.aR = g1; o.happy = t > TK + 0.5 ? 1 : 0;
        if (t < PI2) o.aL = low; mime(K, MX, 138, o); if (t < PI2) { ticket(low[0] - 11, low[1] - 6); glove(K, ...low); } else if (t < TK + 0.3) { ticket(g1[0] - 2, g1[1] - 9); glove(K, ...g1); }
        if (t > PI1) { const a = mv(t, TK - 0.4, TK), h = t < TK - 0.4 ? [PX + 2, 129] : t < TK + 0.3 ? [lerp(PX + 2, 154, a), lerp(129, 84, a)] : [lerp(154, 161, tk2), lerp(84, 112, tk2)]; if (t >= TK + 0.3) ticket(h[0] - 12, h[1] - 9); armW(K, "stanley", [PX + 5, 118 - pb], h); }
      }, (g) => {
        pl(g, 274, 144, "technical", { size: 20 }); pl(g, 470, 144, "calm", { size: 20 }); pl(g, 724, 144, "frustrated", { size: 20 });
        const N = mpl(g, "1.0", { size: 24, fill: MNL }).g, A = mpl(g, "act", { size: 22, fill: MNL }).g, a = mpl(g, "0.41", { size: 24, fill: YLL }).g, b = mpl(g, "0.59", { size: 24, fill: YLL }).g, Q = mpl(g, "ask a person", { size: 20, fill: YLL }).g;
        return (t) => { popPut(N, t, C1, 274, 192); popPut(A, t, WA + 0.3, 108, 514); popPut(a, t, NB, 470, 192); popPut(b, t, NB + 0.3, 724, 192); popPut(Q, t, RG + 0.4, 580, 514); };
      });
    },
  };

  SC.typewriter = {
    dur: 14, still: 13.4,
    build(svg, api) {
      const DY = 104, LY = 12, P1 = 0.3, U1 = 1.2, S1 = 1.8, S2 = 2.5, G1 = 2.6, TH = 3.6, H1 = 4.1, H2 = 4.7, P2 = 5.2, U2 = 6.1, S3 = 6.5, S4 = 7.2, SH = 7.4, PS = 8.6, PE = 9.3, TY = 9.6, TE = 11.6;
      const C0 = [98, 60], CL = [57, 103], TX = 124;
      const go2 = (a, b, k) => [lerp(a[0], b[0], io(cl(k * 2 - 1))), lerp(a[1], b[1], io(cl(k * 2)))];
      const pl1 = (t, a) => { const k = cl((t - a) / 0.8); return [lerp(206, C0[0], oc(k)), 34 + 26 * k - Math.sin(k * 3.14) * 10, 1 - k]; };
      /* every sheet keeps below the face of Jev: down first, then left. The stamped card goes left, straight up, then along the line */
      const q1 = (t) => { if (t < S1) return C0; if (t < H1) return go2(C0, CL, cl((t - S1) / (S2 - S1))); return [lerp(lerp(CL[0], 23, mv(t, H1, H1 + 0.25)), 74, mv(t, H2, H2 + 0.5)), lerp(CL[1], 26, mv(t, H1 + 0.25, H2))]; };
      const q2 = (t) => { if (t < S3) return C0; if (t < PS) return go2(C0, CL, cl((t - S3) / (S4 - S3))); const k = cl((t - PS) / (PE - PS)); return [lerp(CL[0], TX, io(k)), lerp(CL[1], 69, io(cl(k * 2 - 1)))]; };
      const LEN = 54, grow = (t) => Math.floor(lerp(0, LEN - 16, cl((t - TY) / (TE - TY)))), rise = (t) => mv(t, TE + 0.1, TE + 0.7);
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; room(K, 126, "#EFEAFF", "#FBFAFF", "#E2DAFA");
        /* the line on the wall */
        R(0, LY, SW, 1, OUTL); R(0, LY + 1, SW, 1, "#C9BDEB"); [2, 196].forEach((x) => { pxDisc(K, x, LY, 2, OUTL); });
        const peg = (x) => { box(x - 1, LY - 4, 4, 9, YLL); };
        /* the writer */
        fig(K, "angela", 148, 60, -1);
        /* the desks */
        const desk = (x, w) => { R(x - 2, 142, w + 4, 2, "rgba(38,34,46,0.18)"); box(x + 3, DY + 5, w - 6, 33, "#A37853"); R(x + 4, DY + 6, w - 8, 1, "#C29468"); box(x, DY, w, 6, "#DDB98D"); R(x + 1, DY + 1, w - 2, 1, "#F2DDBD"); };
        /* Jev stands behind its desk */
        const o = { d: t > S2 && t < H1 ? -1 : 2 }, st = t > G1 && t < H1, gk = mv(t, G1, G1 + 0.35), up1 = mv(t, G1 + 0.4, TH - 0.25), dn = cl((t - TH + 0.12) / 0.12) * (1 - mv(t, TH + 0.12, TH + 0.3)), bk1 = mv(t, TH + 0.3, H1 - 0.05); let sp = null;
        if (st) { const a = [29, DY - 17], b = [43, 84], c = [43, 97]; sp = up1 <= 0 ? [lerp(45, a[0], gk), lerp(98, a[1], gk)] : dn > 0 ? [b[0], lerp(b[1], c[1], dn)] : t < TH ? [lerp(a[0], b[0], up1), lerp(a[1], b[1], up1) - Math.sin(up1 * 3.14) * 4] : [lerp(b[0], a[0], bk1), lerp(b[1], a[1], bk1)]; o.aL = sp; }
        const sg = t > SH && t < PS - 0.1 ? Math.sin(cl((t - SH) / 0.3) * 1.57) : 0; if (sg) { o.aL = [42, 92 - sg * 8]; o.aR = [78, 92 - sg * 8]; } if (t >= PS - 0.1 && t < PE - 0.15) o.aR = [Math.min(q2(t)[0] + 4, 92), Math.min(q2(t)[1] - 6, 97)]; o.happy = t > TE ? 1 : 0;
        mime(K, 60, 108, o); desk(4, 84); desk(102, 96);
        /* the rack of stamps */
        box(6, DY - 8, 31, 9, "#C29468"); R(7, DY - 7, 29, 1, "#E0BD92"); const stamp = (x, y, c) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, c); R(x - 1, y + 3, 3, 4, OUTL); rbox(x - 4, y + 6, 9, 5, c); }; [[11, BLU], [20, YLW], [29, MNT]].forEach(([x, c], i) => { if (i === 2 && st && t > G1 + 0.35) return; stamp(x, DY - 17, c); R(x - 5, DY - 8, 11, 1, OUTL); });
        /* the typewriter: its page comes out at the top */
        const gr = grow(t), rs = rise(t), typ = t > TY && t < TE, shk = typ ? Math.floor(t * 12) % 2 : 0; const pgY = lerp(DY - 28 - 16 - gr, LY + 2, rs);
        if (t > PE - 0.02) { const h = Math.round(rs > 0 ? LEN : Math.min(LEN, 18 + gr)); const y = Math.round(pgY); box(TX - 20, y, 40, h, "#FFFFFF"); for (let k = 0; k < 9; k++) { const yy = y + 18 + k * 4; if (yy < y + h - 2) R(TX - 16, yy, k % 4 === 3 ? 20 : 32, 1, "#A9AFB9"); } if (rs >= 1) { peg(TX - 14); peg(TX + 13); } }
        rbox(TX - 17, DY - 29, 34, 6, "#4B4F5E"); pxDisc(K, TX - 19, DY - 26, 3, OUTL); pxDisc(K, TX + 19, DY - 26, 3, OUTL); poly(K, [[TX - 16, DY - 23], [TX + 16, DY - 23], [TX + 19, DY - 1], [TX - 19, DY - 1]], "#8FC3F7"); R(TX - 14, DY - 22, 28, 1, "#DCEEFF"); [0, 1, 2].forEach((j) => { for (let i = 0; i < 7; i++) { const dn1 = typ && (i * 3 + j * 5 + Math.floor(t * 12)) % 7 === 0; R(TX - 14 + i * 4, DY - 17 + j * 5 + (dn1 ? 1 : 0), 3, 3, OUTL); P(TX - 13 + i * 4, DY - 16 + j * 5 + (dn1 ? 1 : 0), "#FFFFFF"); } });
        /* a tall stack of paper */
        for (let i = 0; i < 9; i++) { const x = 182 - (i % 3 === 1 ? 1 : 0); R(x, DY - 3 - i * 3, 16, 3, "#FFFFFF"); R(x, DY - 1 - i * 3, 16, 1, "#B8BEC6"); R(x - 1, DY - 3 - i * 3, 1, 3, OUTL); } R(181, DY - 28, 18, 1, OUTL);
        /* the arms of the writer */
        const tw = typ ? Math.floor(t * 9) % 2 : 0; armW(K, "angela", [153, 105], [TX + 17, DY - 6 - tw * 3], 6); 
        /* the planes, then what was in them */
        const plane = (x, y) => { poly(K, [[x - 13, y + 2], [x + 11, y - 9], [x + 3, y + 7], [x - 1, y + 3]], "#FFFFFF"); poly(K, [[x - 1, y + 3], [x + 11, y - 9], [x + 1, y + 9]], "#D9E3F5"); }; if (t > P1 && t < U1) plane(...pl1(t, P1)); if (t > P2 && t < U2) plane(...pl1(t, P2));
        const card = (x, y, w, h, s) => { x = Math.round(x); y = Math.round(y); rbox(x - w / 2, y - h / 2, w, h, "#FFFFFF"); if (s) { pxDisc(K, x - 14, y + 5, 5, MND); pxDisc(K, x - 14, y + 5, 4, MNL); K.rows(x - 17, y + 3, ["......#", ".....##", "#...##.", "##.##..", ".###...", "..#...."], GRN); } };
        if (t >= U1) { const [x, y] = q1(t); card(x, y, 46, 24, t > TH); if (t > H2 - 0.02) { peg(Math.round(x) - 16); peg(Math.round(x) + 14); } } if (t >= U2 && t < PE) { const [x, y] = q2(t); card(x, y, 28, 14, 0); }
        if (sp) { if (t > G1 + 0.35) stamp(sp[0], sp[1], MNT); glove(K, sp[0], sp[1] - 1); } if (t > TH && t < TH + 0.35) [[33, 100], [54, 99], [32, 112], [55, 113]].forEach(([x, y]) => R(x, y, 2, 2, GRN));
      }, (g) => {
        pl(g, 184, 500, "Jev", { size: 22 }); pl(g, 600, 500, "a model that writes", { size: 20 }); const A = el("g", {}, g), B = el("g", {}, g); word(A, 0, 0, "which team?", 20); word(B, 0, 0, "why?", 20);
        return (t) => { const a = q1(t); see(A, t >= U1 ? 1 : 0); put(A, Math.round(a[0]) * 4, Math.round(a[1]) * 4 - 20); see(B, t >= U2 ? 1 : 0); if (t < PE) { const b = q2(t); put(B, Math.round(b[0]) * 4, Math.round(b[1]) * 4); } else { const gr = grow(t), y = Math.round(lerp(DY - 28 - 16 - gr, LY + 2, rise(t))); put(B, TX * 4, (y + 9) * 4); } };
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
