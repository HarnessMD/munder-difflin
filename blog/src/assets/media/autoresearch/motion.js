/* Bright coded scenes for "Autoresearch: does the loop fit your job?". Vanilla JS, no library.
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
  const giant = (K, n, x, y, rows = 32) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); };
    for (let j = 0; j < rows; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); });
    }
  };
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const fig = (K, n, x, y, d = 0, up = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2, up); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); hand(K, n, b); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", GLS = "#EAF6FF";
  const clip = (K, x0, y0, x1, y1) => pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.max(x, x0), b = Math.max(y, y0), c = Math.min(x + w, x1), d = Math.min(y + h, y1); if (c > a && d > b) K.R(a, b, c - a, d - b, this.fillStyle); } });
  const SK = { c: "#8FC3F7", l: "#DCEEFF" }, LI = { c: "#B69CFF", l: "#E6DEFF" }, YE = { c: "#FFD978", l: "#FFF3CC" }, BLU = "#6C8EF5", PYL = "#FFE08C", SHD = "rgba(38,34,46,0.16)";
  const mov = (t, a, b) => io(cl((t - a) / (b - a))), run1 = (t, a, b) => cl((t - a) / (b - a)), ft = (t, on, s = 7) => (on ? 1 + (Math.floor(t * s) % 2) : 0);
  const hall = (K, W, H, fy, a, b, stripe, floor = ["#EBD9BC", "#DDC8A4"]) => { const { R } = K; K.vgrad(0, 0, W, fy - 5, a, b, 6); for (let x = 8; x < W; x += 14) R(x, 0, 1, fy - 5, stripe); R(0, fy - 5, W, 5, "#FFFFFF"); R(0, fy, W, 1, "#D8C7A4"); R(0, fy + 1, W, H - fy - 1, floor[0]); for (let y = fy + 9; y < H; y += 9) { R(0, y, W, 1, floor[1]); for (let x = (y * 7) % 60; x < W; x += 60) R(x, y - 8, 1, 8, floor[1]); } };
  const pane = (K, x, y, w, h) => { const { R, box } = K; box(x, y, w, h, "#C29468"); K.vgrad(x + 2, y + 2, w - 4, h - 4, "#BFE3FA", "#FFF6DC", 5); R(x + Math.floor(w / 2) - 1, y + 1, 2, h - 2, "#C29468"); };
  const spline = (p) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c, n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 1.3) + 1; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u3))); } } o.push(p[p.length - 1]); return o; };
  const arm2 = (K, n, a, e, b) => { [[OUTL, 7], [tint(n, 6, 21), 5]].forEach(([c, w]) => { seg1(K, a, e, c, w); seg1(K, e, b, c, w); }); hand(K, n, b); };
  /* the agent of this page: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold, step lifts one foot,
     both lets the two arms start on the right side, coat and cap are clothes */
  const robo = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, up = 0, aL, aR, eyes = "", mouth = "smile", step = 0, both = 0, wide = 0 } = o; cx = Math.round(cx); foot = Math.round(foot); const cc = o.coat ? "#FFFFFF" : C.c;
    const limb = (k, to) => { const a = both ? [cx + 8, foot - (k < 0 ? 10 : 16)] : [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, cc, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    const hi = (q) => q && q[1] < foot - 28; [cx - 8, cx + 2].forEach((x, i) => rbox(x, foot - 7 - (step === i + 1 ? 2 : 0), 7, 7, C.c)); if (!aL || hi(aL)) limb(-1, aL); if (!aR || hi(aR)) limb(1, aR);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); if (o.coat) { rbox(cx - 11, foot - 21, 23, 18, "#FFFFFF"); R(cx, foot - 18, 1, 14, "#B8C4D6"); R(cx - 8, foot - 9, 5, 1, "#B8C4D6"); R(cx + 4, foot - 9, 5, 1, "#B8C4D6"); [foot - 15, foot - 11].forEach((y) => P(cx + 2, y, OUTL)); }
    R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (eyes === "happy") { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else if (eyes === "shut") { R(x - 1, foot - 31, 4, 1, OUTL); P(x - 1, foot - 32, OUTL); P(x + 2, foot - 32, OUTL); } else if (eyes === "squint") { R(x - 1, foot - 32, 5, 2, OUTL); R(x - 1, foot - 35, 5, 1, OUTL); } else if (wide) { R(x - 1, foot - 35 - up, 5, 5, OUTL); R(x, foot - 34 - up, 2, 2, "#FFFFFF"); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (mouth === "flat") R(cx - 2 + d, foot - 26, 5, 1, OUTL); else if (mouth === "wavy") { R(cx - 3 + d, foot - 26, 3, 1, OUTL); R(cx + d, foot - 27, 3, 1, OUTL); } else if (mouth === "open") K.rbox(cx - 1 + d, foot - 28, 4, 4, "#8E6A9A"); else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); }
    if (o.cap) { rbox(cx - 12, foot - 45, 25, 7, BLU); R(cx - 11, foot - 44, 23, 1, "#A9BFFF"); rbox(cx - 14, foot - 39, 29, 3, "#4F6FD8"); }
    if (o.glasses) { [cx - 8 + d, cx + 2 + d].forEach((x) => { K.box(x, foot - 36, 7, 7, null, "#7C93B8"); R(x + 1, foot - 35, 5, 1, "#FFFFFF"); R(x + 1, foot - 35, 5, 5, "#EAF6FF"); R(x + 2, foot - 34, 3, 4, OUTL); P(x + 2, foot - 34, "#FFFFFF"); }); R(cx - 1 + d, foot - 34, 3, 1, "#7C93B8"); }
    if (aL && !hi(aL)) limb(-1, aL); if (aR && !hi(aR)) limb(1, aR);
  };
  const hsh = (n) => { const v = Math.sin(n * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
  /* one crumpled paper ball; the shade and the creases keep a heap of them from turning into one white patch */
  const wad = (K, x, y, r, s, line = "#6F80A3") => {
    const V = []; for (let i = 0; i < 9; i++) { const a = ((i + hsh(s + i) * 0.5) / 9) * Math.PI * 2, q = r * (0.84 + hsh(s * 3 + i) * 0.26); V.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
    poly(K, V, "#FFFFFF", null); const m = [x + (hsh(s + 20) - 0.5) * r * 0.7, y + (hsh(s + 21) - 0.6) * r * 0.6];
    poly(K, [m, V[0], V[1], V[2], V[3]], "#CFDAEC", null); poly(K, [m, V[3], V[4], V[5]], "#E8EEF8", null); [V[0], V[3], V[5], V[7]].forEach((q) => seg1(K, m, [lerp(m[0], q[0], 0.8), lerp(m[1], q[1], 0.8)], "#B7C4DA", 1));
    V.forEach((p, i) => seg1(K, p, V[(i + 1) % 9], line, 1));
  };
  /* a folded paper crane that looks left: x its middle, f its foot */
  const crane = (K, x, f) => {
    const q = (V) => V.map(([a, b]) => [x + a, f + b]), W = "#FFFFFF", S1 = "#DCE8F8", S2 = "#B9D0EE";
    /* tail, far wing, neck with its bent head, body, near wing */
    poly(K, q([[5, -8], [25, -19], [9, -3]]), S1); poly(K, q([[-1, -8], [15, -34], [11, -6]]), S2); poly(K, q([[-6, -8], [-22, -21], [-9, -3]]), W); poly(K, q([[-21, -22], [-28, -14], [-18, -17]]), W);
    poly(K, q([[-11, -7], [11, -7], [3, 0], [-3, 0]]), S1); poly(K, q([[-9, -6], [-5, -36], [9, -6]]), W); poly(K, q([[-1, -20], [8, -7], [0, -7]]), S1, null); seg1(K, [x - 5, f - 33], [x + 1, f - 7], "#B9CDE8", 1);
  };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      /* the hill: its left and right edge at each height */
      const TOP = 70, HL = (y) => 128 - 66 * Math.pow(cl((y - TOP) / 78), 0.85), HR = (y) => 212 + 92 * Math.pow(cl((y - TOP) / 78), 0.9), B = [];
      for (let y = TOP + 5, j = 0; y < 158; y += 10, j++) { const a = HL(y), b = HR(y), n = Math.round((b - a) / 15); for (let i = 0; i <= n; i++) { const s = j * 40 + i; B.push([a + ((b - a) * (i + (j % 2 ? 0.35 : 0))) / n + (hsh(s) - 0.5) * 5, y + (hsh(s + 9) - 0.5) * 4, 8.6 + hsh(s + 5) * 2, s]); } }
      [[69, 100, 4], [93, 99, 6], [300, 99, 5], [58, 146, 6], [312, 146, 6], [288, 100, 5]].forEach((q, i) => B.push([...q, 900 + i]));
      return pxHero16(svg, "Autoresearch: does the loop fit your job?", (K, t) => {
        const { R, P, box, rbox } = K, w4 = (Math.PI * 2 * t) / 4, br = Math.sin(w4), FL = 124; hall(K, AW, AH, FL, "#FFF4D6", "#FFFDF4", "#F6E8C6");
        /* the big window with the early sun behind the top of the hill */
        box(88, 3, 160, 84, "#C29468"); K.vgrad(91, 6, 154, 78, "#BFE3FA", "#FFEFC0", 9); pxDisc(K, 150, 46, 30, "#FFF3C4"); pxDisc(K, 150, 46, 24, "#FFE58F"); [[224, 24], [106, 18]].forEach(([x, y]) => { R(x - 7, y, 16, 3, "#FFFFFF"); R(x - 3, y - 2, 9, 2, "#FFFFFF"); }); [114, 218].forEach((x) => { R(x, 5, 2, 80, "#C29468"); }); R(84, 87, 168, 3, "#DDB98D");
        /* sunlight that falls into the room */
        poly(K, [[88, 40], [88, 86], [30, 143], [0, 143], [0, 122]], "rgba(255,236,170,0.35)", null); poly(K, [[248, 40], [248, 86], [300, 143], [320, 143], [320, 112]], "rgba(255,236,170,0.35)", null);
        /* the left desk with its lamp, half under the paper */
        box(62, 104, 66, 5, "#DDB98D"); R(63, 105, 64, 1, "#F2DDBD"); box(64, 108, 5, 36, "#C29468"); box(70, 109, 30, 16, "#EBCFA3"); R(80, 115, 8, 2, "#8A7A66"); rbox(74, 101, 11, 4, BLU); R(78, 88, 3, 13, OUTL); R(79, 88, 1, 13, "#8E949E"); poly(K, [[75, 77], [83, 77], [88, 88], [70, 88]], MNT); R(76, 78, 7, 1, "#D3F6E5");
        /* the floor lamp, lower than the hill */
        R(253, 88, 3, 56, OUTL); R(254, 88, 1, 56, "#8E949E"); poly(K, [[248, 74], [260, 74], [266, 89], [242, 89]], "#CDB8FF"); R(249, 76, 11, 1, "#E6DEFF");
        /* the right desk with a screen, and a plant behind it */
        pxDisc(K, 304, 70, 8, OUTL); pxDisc(K, 312, 80, 7, OUTL); pxDisc(K, 297, 81, 7, OUTL); pxDisc(K, 304, 70, 7, "#8FD9B0"); pxDisc(K, 312, 80, 6, "#7DCB9F"); pxDisc(K, 297, 81, 6, "#A6E3C6"); R(303, 78, 2, 20, "#83603F"); rbox(297, 93, 16, 12, "#6C8EF5");
        rbox(270, 80, 26, 19, "#5B6478"); R(272, 82, 22, 15, "#DDF1EA"); [85, 89, 93].forEach((y, i) => R(275, y, 15 - i * 4, 2, "#8FC3F7")); R(281, 98, 4, 6, OUTL); box(246, 104, 72, 5, "#DDB98D"); R(247, 105, 70, 1, "#F2DDBD"); box(310, 108, 5, 36, "#C29468");
        /* the hill of tries */
        B.forEach(([x, y, r, s]) => wad(K, x, y, r + 1, s, OUTL)); B.slice(0, B.length).forEach(([x, y, r, s]) => wad(K, x, y, r, s));
        /* on top: a mint cushion and the one perfect crane */
        { const x = 151, f = 71; rbox(x - 19, f - 9, 39, 10, MNT); R(x - 17, f - 8, 35, 2, MNL); R(x - 17, f - 1, 35, 1, MND); [x - 21, x + 18].forEach((q) => { rbox(q, f - 3, 4, 5, "#FFCA54"); }); crane(K, x + 1, f - 9); [[-30, -36], [30, -34], [-27, -12]].forEach(([a, b], i) => { if ((Math.floor(t * 3) + i) % 3) { R(x + a, f + b - 2, 1, 5, "#FFFFFF"); R(x + a - 2, f + b, 5, 1, "#FFFFFF"); } }); }
        /* the agent beside it folds the next sheet */
        { const cx = 195, f = 82, k = Math.floor(t * 2) % 2, sx = cx, sy = f - 12; robo(K, cx, f, SK, { d: -1, wide: 1, aL: [sx - 8, sy + 1 + k], aR: [sx + 8, sy + 1 + k] });
          poly(K, k ? [[sx - 7, sy - 4], [sx + 7, sy - 4], [sx, sy + 6]] : [[sx - 7, sy - 5], [sx + 7, sy - 5], [sx + 7, sy + 5], [sx - 7, sy + 5]], "#FFFFFF"); if (k) seg1(K, [sx, sy - 3], [sx, sy + 4], "#B7C4DA", 1); else seg1(K, [sx - 6, sy - 4], [sx + 6, sy + 4], "#B7C4DA", 1); [[180, 84, 6], [191, 86, 7], [203, 85, 7], [213, 86, 6]].forEach(([x, y, r], i) => { wad(K, x, y, r, 700 + i); }); }
        /* the founder: a coat over pyjamas, slippers, coffee */
        { const n = "pam", x = 12, y = 73, F = 146, CO = "#D9B27C", CD = "#BE9560"; ell(K, x + 18, F, 20, 2, SHD); [[x + 8], [x + 19]].forEach(([q]) => { box(q, y + 58, 10, 13, "#FFFFFF"); [2, 5, 8].forEach((d) => { if (d < 8) R(q + d, y + 59, 1, 11, "#8FC3F7"); }); rbox(q - 2, F - 5, 13, 6, "#CDB8FF"); R(q, F - 4, 8, 1, "#E6DEFF"); });
          poly(K, [[x + 5, y + 42], [x + 31, y + 42], [x + 36, y + 47], [x + 34, y + 64], [x + 2, y + 64], [x, y + 47]], CO); poly(K, [[x + 11, y + 42], [x + 25, y + 42], [x + 23, y + 63], [x + 13, y + 63]], "#FFFFFF", null); [13, 16, 19, 22].forEach((d) => R(x + d, y + 43, 1, 20, "#8FC3F7")); [48, 54, 60].forEach((d) => R(x + 18, y + d, 2, 2, BLU)); seg1(K, [x + 11, y + 42], [x + 13, y + 63], OUTL, 1); seg1(K, [x + 25, y + 42], [x + 23, y + 63], OUTL, 1); poly(K, [[x + 7, y + 41], [x + 12, y + 41], [x + 14, y + 53], [x + 8, y + 49]], CD); poly(K, [[x + 29, y + 41], [x + 24, y + 41], [x + 22, y + 53], [x + 28, y + 49]], CD);
          fig(clip(K, 0, 0, AW, y + 43), n, x, y, 1, 1);
          const cA = (a, b) => { seg1(K, a, b, OUTL, 7); seg1(K, a, b, CO, 5); hand(K, n, b); }; cA([x + 4, y + 47], [x + 1, y + 58]); const hx = x + 42, hy = y + 51; rbox(hx - 1, hy - 9, 10, 11, "#FFFFFF"); R(hx, hy - 6, 8, 3, MNT); R(hx + 9, hy - 7, 3, 1, OUTL); R(hx + 9, hy - 2, 3, 1, OUTL); R(hx + 12, hy - 6, 1, 4, OUTL); cA([x + 32, y + 47], [hx - 1, hy + 1]); [0, 1].forEach((i) => { const q = (t * 0.5 + i / 2) % 1; R(hx + 2 + i * 4 + Math.round(Math.sin(q * 6)), Math.round(hy - 12 - q * 9), 1, 3, "#A9B4C6"); }); }
      });
    },
  };
  /* a small blue marble */
  const marb = (K, x, y) => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, 3, OUTL); pxDisc(K, x, y, 2, BLU); K.P(x - 1, y - 1, "#FFFFFF"); };
  SC.marble = {
    dur: 17, still: 16.4,
    build(svg, api) {
      const L = { a: "one change", b: "one score", c: "keep or undo" };
      /* the four runs: start and seconds per rail. The clock hand turns with the time of the run, so the score is the real time */
      const N = 0.54, RUN = [[0.4, [N, N, N, N, N]], [4.6, [N, 1.34, N, N, N]], [9.8, [N, N, N, 0.25, 0.35]], [13.5, [N, N, N, 0.25, 0.35]]], LEN = RUN.map(([, q]) => q.reduce((a, b) => a + b, 0)), DEG = 95;
      const C = [30, 46, 62, 78, 94], GX = 42, G = 146, CK = [78, 126], A1 = 3.2, A2 = 3.6, U1 = 4.1, D1 = 4.1, D2 = 4.45, B1 = 8.6, B2 = 8.95, M1 = 9.35, E1 = 9.35, E2 = 9.7, PIN = 12.25, DN = 12.55, H1 = 13, H2 = 13.4, UP = 13.9;
      const drop = (i, t) => (i === 1 ? 6 - 6 * (mov(t, D1, D2) - mov(t, B1, B2)) : i === 3 ? 6 + 5 * mov(t, E1, E2) : 6);
      const ends = (i, t) => { const d = drop(i, t) / 2; return i % 2 ? [[70, C[i] - d], [174, C[i] + d]] : [[186, C[i] - d], [82, C[i] + d]]; };
      const pos = (t, s, q) => { let u = t - s; for (let i = 0; i < 5; i++) { if (u < q[i]) { const k = u / q[i], [a, b] = ends(i, t), nx = i < 4 ? ends(i + 1, t)[0] : [74, 103]; if (k < 0.84) { const v = Math.pow(k / 0.84, 1.25); return [lerp(a[0], b[0], v), lerp(a[1], b[1], v) - 5]; } const v = (k - 0.84) / 0.16; return [lerp(b[0], nx[0], v), lerp(b[1], nx[1], v * v) - 5]; } u -= q[i]; } return null; };
      const tick2 = (K, deg, c, o) => { const a = (deg * Math.PI) / 180, p = (r) => [CK[0] + Math.sin(a) * r, CK[1] - Math.cos(a) * r]; if (o) seg1(K, p(14), p(21), OUTL, 5); seg1(K, p(15), p(20), c, 3); return p; };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 132, "#E3F4FD", "#FBFEFF", "#D5EAF7", ["#EFE0C4", "#E2CFAC"]);
        /* the board of the run */
        rbox(60, 2, 137, 102, "#FFF8E6"); R(61, 3, 135, 1, "#FFFFFF"); for (let y = 12; y < 100; y += 11) for (let x = 66; x < 194; x += 11) P(x, y, "#EAD9B4");
        /* the glass with more marbles */
        poly(K, [[177, 5], [194, 5], [194, 12], [189, 18], [183, 18], [177, 12]], "#EAF6FF"); [[182, 9], [189, 9], [186, 13]].forEach(([x, y]) => { pxDisc(K, x, y, 2, BLU); P(x - 1, y - 1, "#FFFFFF"); });
        /* the ladder */
        [GX - 13, GX + 11].forEach((x) => box(x, 14, 4, 133, "#EBCFA3")); for (let y = 22; y < 144; y += 11) { box(GX - 11, y, 24, 4, "#DDB98D"); }
        /* five rails: the one on trial is yellow, the one that stays is mint */
        for (let i = 0; i < 5; i++) { const [a, b] = ends(i, t), tr = (i === 1 && t > D1 && t < B2) || (i === 3 && t > E1 && t < PIN), kp = i === 3 && t >= PIN, c = tr ? "#FFCA54" : kp ? MNT : "#D3A067", l = tr ? "#FFF0B8" : kp ? "#D3F6E5" : "#EBC797"; seg1(K, a, b, OUTL, 5); seg1(K, a, b, c, 3); seg1(K, [a[0], a[1] - 1], [b[0], b[1] - 1], l, 1); const e = i % 2 ? a[0] - 3 : a[0] + 1; box(e, Math.round(a[1]) - 6, 3, 9, c); const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2].map(Math.round); pxDisc(K, m[0], m[1], 2, OUTL); pxDisc(K, m[0], m[1], 1, "#FFFFFF"); }
        /* the clock: a run ends when the marble drops into the cup */
        let r = 0; RUN.forEach(([s], i) => { if (t >= s) r = i; }); const deg = t < RUN[0][0] ? 0 : DEG * Math.min(t - RUN[r][0], LEN[r]), run = t >= RUN[r][0] && t < RUN[r][0] + LEN[r];
        ell(K, CK[0], 147, 22, 2, SHD); [-13, 9].forEach((d) => box(CK[0] + d, 141, 5, 6, "#5B6478")); pxDisc(K, CK[0], CK[1], 20, OUTL); pxDisc(K, CK[0], CK[1], 19, BLU); pxDisc(K, CK[0], CK[1], 14, OUTL); pxDisc(K, CK[0], CK[1], 13, "#FFFFFF");
        for (let y = -13; y <= 13; y++) for (let x = -13; x <= 13; x++) if (x * x + y * y < 160) { const a = ((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360; if (a < deg) P(CK[0] + x, CK[1] + y, "#CFE6FB"); } for (let h = 0; h < 12; h++) { const a = (h * Math.PI) / 6; P(Math.round(CK[0] + Math.sin(a) * 12), Math.round(CK[1] - Math.cos(a) * 12), "#8494B2"); }
        /* the chalk mark: white on the blue ring; a faint rest stays where it was */
        const m1 = DEG * LEN[0], m3 = DEG * LEN[2]; if (t > A2 - 0.15) { if (t < H1 + 0.1) tick2(K, m1, "#FFFFFF", 1); else tick2(K, m1, "#90A9F8", 0); } if (t > H2 - 0.15) tick2(K, m3, "#FFFFFF", 1);
        { const a = (deg * Math.PI) / 180, e = [CK[0] + Math.sin(a) * 11, CK[1] - Math.cos(a) * 11]; seg1(K, CK, e, OUTL, 2); pxDisc(K, CK[0], CK[1], 2, OUTL); pxDisc(K, CK[0], CK[1], 1, "#FFCA54"); }
        /* the marbles, the cup on the clock */
        rbox(66, 98, 17, 9, "#EAF6FF"); const got = RUN.filter(([s], i) => t > s + LEN[i]).length; for (let i = 0; i < Math.min(3, got); i++) { pxDisc(K, 69 + i * 5, 103, 2, BLU); P(68 + i * 5, 102, "#FFFFFF"); } R(65, 97, 1, 10, OUTL); R(83, 97, 1, 10, OUTL);
        if (run) { const p = pos(t, RUN[r][0], RUN[r][1]); if (p) marb(K, p[0], p[1]); }
        const ck = RUN.findIndex(([s], i) => t > s + LEN[i] && t < s + LEN[i] + 0.4); if (ck >= 0) [[22, -18], [27, -11]].forEach(([a, b]) => { R(CK[0] + a - 1, CK[1] + b, 3, 1, "#FFCA54"); R(CK[0] + a, CK[1] + b - 1, 1, 3, "#FFCA54"); });
        /* the pin that keeps the rail, and the line to its label */
        if (t > UP + 0.1) seg1(K, [55, 90], [71, 76], OUTL, 1);
        if (t > PIN - 0.05) { const y = Math.round(C[3] - 5.5); pxDisc(K, 73, y, 4, OUTL); pxDisc(K, 73, y, 3, MND); R(71, y - 2, 2, 1, "#FFFFFF"); }
        /* the agent: on the floor for the chalk, on the ladder for the rails */
        const F1 = 68, F3 = 100, F2 = 84, foot = t < A2 + 0.1 ? G : t < B2 ? lerp(G, F1, mov(t, A2 + 0.1, U1)) : t < DN ? lerp(F1, F3, mov(t, B2, M1)) : t < H2 ? lerp(F3, G, mov(t, DN, H1)) : lerp(G, F2, mov(t, H2 + 0.05, UP)), mv = (t > A2 + 0.1 && t < U1) || (t > B2 && t < M1) || (t > DN && t < H1) || (t > H2 && t < UP);
        const ring = (dg) => { const a = (dg * Math.PI) / 180; return [CK[0] + Math.sin(a) * (dg > 240 ? 25 : 23), CK[1] - Math.cos(a) * (dg > 240 ? 25 : 21)]; }; let hR = [GX + 14, foot - 9], hL = mv ? [GX - 11, foot - 14 - (Math.floor(t * 8) % 2) * 3] : [GX - 12, foot - 18], chalk = 0;
        const reach = (q, a, b) => { const k = mov(t, a, b); return [lerp(GX + 14, q[0], k), lerp(foot - 9, q[1], k)]; };
        if (t > 3.1 && t < A2 + 0.1) { hR = reach(ring(m1), 3.1, 3.35); chalk = 1; } if (t > U1 - 0.05 && t < B2) { hR = [66, ends(1, t)[0][1] + 1]; if (t > D2 + 0.3 && t < B1 - 0.2) hR = [GX + 14, foot - 9]; } if (t > M1 - 0.05 && t < DN) { hR = [66, ends(3, t)[0][1] + 1]; if (t > E2 + 0.3 && t < PIN - 0.35) hR = [GX + 14, foot - 9]; } if (t > H1 && t < H2 + 0.05) { hR = reach(ring(m3), H1, H1 + 0.15); chalk = 1; } if (t > UP) hR = reach([79, ends(2, t)[1][1] + 1], UP, UP + 0.3);
        if (foot > 140) ell(K, GX, 147, 14, 1, SHD); if (chalk) { const q = t < 6 ? ring(m1) : ring(m3), c = [CK[0], CK[1]], k = 0.22; seg1(K, hR, [lerp(hR[0], c[0], k), lerp(hR[1], c[1], k)], OUTL, 4); seg1(K, hR, [lerp(hR[0], c[0], k), lerp(hR[1], c[1], k)], "#FFFFFF", 2); }
        const good = (t > 12 && t < 12.6) || t > RUN[3][0] + LEN[3] + 0.1, bad = t > RUN[1][0] + LEN[1] && t < B2; robo(K, GX, foot, SK, { d: 1, up: foot > 130 && run ? 1 : 0, aL: hL, aR: hR, eyes: good ? "happy" : "", mouth: bad ? "wavy" : "smile", step: ft(t, mv, 8) });
      }, (g) => {
        const A = mpl(g, L.a, { size: 21, fill: PYL }).g, B = mpl(g, L.b, { size: 21, fill: "#DCE5FF" }).g, D = mpl(g, L.c, { size: 21, fill: MNL }).g;
        return (t) => { popPut(A, t, D1 + 0.05, 480, 48); popPut(B, t, RUN[1][0] + LEN[1] + 0.1, 494, 520); popPut(D, t, UP, 146, 368); };
      });
    },
  };
  /* a paper dart that flies along a */
  const dart = (K, x, y, a, m = 1) => { const c = Math.cos(a), n = Math.sin(a), q = (V) => V.map(([u, v]) => [x + (u * c - v * n) * m, y + u * n + v * c]); poly(K, q([[9, 0], [-7, -5], [-4, 0]]), "#FFFFFF"); poly(K, q([[9, 0], [-4, 0], [-6, 5]]), "#BFD3F0"); };
  /* a letter with its flap */
  const letr = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.box(x - 6, y - 4, 13, 9, "#FFFFFF"); for (let i = 0; i < 6; i++) { K.P(x - 5 + i, y - 3 + Math.floor(i * 0.7), "#8FA6CC"); K.P(x + 5 - i, y - 3 + Math.floor(i * 0.7), "#8FA6CC"); } };
  SC.mailbox = {
    dur: 15.4, still: 14.5,
    build(svg, api) {
      const L = { a: "easy to undo", b: "reaches customers" };
      const F = 130, WX = 70, CP = 2.1, AX = 91, MX = 122, DR = [3, 3.6, 4.2, 4.8], RD = 5.5, FZ = 5.9, RO = 7.5, LO = 8, C0 = 8.6, C1 = 9.7, OP = 9.9, BG = 10.25, TK = 10.8, W0 = 11.1, W1 = 12.2, PU = 12.6, PE = 13.2;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K;
        /* right: a sunny street */
        K.vgrad(0, 0, SW, 108, "#BFE6FB", "#F7FDFF", 8); pxDisc(K, 181, 16, 9, "#FFE58F"); [[92, 14], [142, 26]].forEach(([x, y]) => { [[0, 0, 5], [7, -3, 6], [14, 0, 5]].forEach(([a, b, r]) => pxDisc(K, x + a, y + b, r, "#FFFFFF")); R(x - 3, y + 1, 21, 5, "#FFFFFF"); });
        [[74, 58, 32, "#FFF1D2"], [108, 46, 34, "#DDF1EA"], [144, 60, 26, "#E6DEFF"], [172, 50, 30, "#FFF1D2"]].forEach(([x, y, w, c]) => { R(x, y, w, 60, c); R(x - 1, y - 3, w + 2, 3, "#CDB8E8"); for (let j = y + 6; j < 104; j += 13) for (let i = x + 4; i < x + w - 5; i += 9) { R(i, j, 6, 8, "#FFFFFF"); R(i + 1, j + 1, 4, 6, "#BFE3FA"); } }); R(70, 112, 130, 38, "#EDE6DA"); R(70, 112, 130, 1, "#CFC5B2"); for (let x = 84; x < 200; x += 23) R(x, 113, 1, 37, "#DED5C4"); R(70, 131, 130, 1, "#DED5C4");
        /* the carrier: comes along, opens the back, takes the bag, walks off */
        const cx = t < C1 ? lerp(216, 160, cl((t - C0) / (C1 - C0))) : t < W0 ? 160 : lerp(160, 182, cl((t - W0) / (W1 - W0))), cw = (t > C0 && t < C1) || (t > W0 && t < W1), op = mov(t, OP, OP + 0.3) - mov(t, W0 + 0.2, W0 + 0.5), bk1 = mov(t, BG, TK), bx = t < W0 ? lerp(132, 148, bk1) : cx - 18, by = F - 20 + (cw && t > W0 && Math.floor(t * 8) % 2 ? 1 : 0);
        const bag = (Q, x, y) => { x = Math.round(x); y = Math.round(y); [[-6, -4], [-1, -6], [4, -4]].forEach(([a, b]) => { Q.box(x + a - 3, y + b - 3, 9, 9, "#FFFFFF"); Q.R(x + a - 1, y + b - 1, 5, 1, "#8FA6CC"); }); Q.rbox(x - 10, y, 21, 19, "#CDB8FF"); Q.R(x - 9, y + 1, 19, 2, "#E6DEFF"); Q.R(x - 6, y + 8, 13, 1, "#A58BE0"); Q.rbox(x - 2, y + 6, 5, 5, "#FFCA54"); };
        if (op > 0) { const w = Math.round(op * 7); box(MX + 17, F - 40, w + 1, 32, "#8FA9F0"); R(MX + 18, F - 39, w - 1, 1, "#C9D7FF"); }
        if (t > BG) { bag(t < TK ? clip(K, MX + 16, 0, SW, 150) : K, bx, by); }
        if (t > C0) { ell(K, Math.round(cx), F + 1, 13, 1, SHD); const h = t > BG - 0.15 ? [bx + 5, by + 5] : t > OP - 0.1 ? [cx - 18, F - 24] : null; robo(K, cx, F, { c: "#7FD8AE", l: "#D3F6E5" }, { d: -1, cap: 1, aL: h, eyes: t > W1 ? "happy" : "", step: ft(t, cw, 8) }); }
        /* the big blue mailbox: a round top, a slot, a small sheet with bars for the times */
        const jog = DR.some((a) => t > a + 0.3 && t < a + 0.45) ? 1 : 0, y0 = 60 + jog; ell(K, MX, F + 1, 21, 2, SHD); [-13, 9].forEach((d) => box(MX + d, F - 5, 5, 6, "#4F6FD8")); ell(K, MX, y0 + 11, 17, 11, OUTL); R(MX - 17, y0 + 11, 35, F - y0 - 15, OUTL); ell(K, MX, y0 + 11, 16, 10, BLU); R(MX - 16, y0 + 11, 33, F - y0 - 16, BLU); R(MX - 14, y0 + 10, 2, F - y0 - 20, "#A9BFFF"); ell(K, MX, y0 + 4, 8, 1, "#A9BFFF"); R(MX + 13, y0 + 11, 3, F - y0 - 16, "#5878E0");
        rbox(MX - 13, y0 + 15, 27, 8, "#4F6FD8"); R(MX - 11, y0 + 18, 23, 3, OUTL); R(MX - 12, y0 + 16, 25, 1, "#A9BFFF"); rbox(MX - 8, y0 + 31, 17, 21, "#FFFFFF"); [35, 39, 43, 47].forEach((d, i) => R(MX - 5, y0 + d, i % 2 ? 8 : 11, 2, "#BFCDEB"));
        /* the one who posts, stops, freezes and fishes */
        const n = DR.filter((a) => t > a + 0.3).length, dk = DR.findIndex((a) => t > a - 0.1 && t < a + 0.32), fr = t > FZ && t < RO - 0.2, SL = [MX - 6, y0 + 19], C = LI, o = { d: 1 }; ell(K, AX, F + 1, 13, 1, SHD);
        const rod = (a, b) => { seg1(K, a, b, OUTL, 3); seg1(K, a, b, "#EBCFA3", 1); };
        if (t < RO - 0.05) rod([79, F], [82, 70]);
        if (t < RD) { const k = dk >= 0 ? cl((t - DR[dk] + 0.1) / 0.42) : 0, h = [lerp(AX + 13, SL[0] - 6, Math.sin(k * Math.PI)), lerp(F - 12, SL[1], Math.sin(k * Math.PI))]; o.aR = h; o.aL = [AX - 6, F - 11]; if (n === 4) o.aR = null; robo(K, AX, F, C, o); if (n < 4) { for (let i = 0; i < 4 - n - (dk >= 0 && k > 0.1 && k < 0.6 ? 1 : 0); i++) box(AX - 10 + i, F - 15 - i * 2, 13, 9, "#FFFFFF"); pxDisc(K, AX - 7, F - 10, 3, OUTL); pxDisc(K, AX - 7, F - 10, 2, C.l); } if (dk >= 0 && k > 0.08 && k < 0.5) letr(K, h[0] + 6, h[1] - 1); if (dk >= 0 && k >= 0.5 && k < 0.75) letr(clip(K, 0, 0, SW, SL[1] + 1), SL[0] + 3, SL[1] - 2 + (k - 0.5) * 20); }
        else if (t < RO) { const rk = mov(t, RD, RD + 0.3), y = F - 6 - rk * 6; robo(K, AX, F, C, { d: 0, wide: fr, mouth: fr ? "open" : "flat", aL: t > RO - 0.35 ? [82, F - 26] : [AX - 8, y], aR: [AX + 8, y] }); box(AX - 7, y - 7, 15, 14, "#FFFFFF"); [0, 1, 2].forEach((i) => R(AX - 5, y - 5 + i * 4, i === 1 ? 10 : 7 + i, 2, i === 1 ? "#FFCA54" : "#BFCDEB")); [-8, 8].forEach((d) => { if (d < 0 && t > RO - 0.35) return; pxDisc(K, AX + d, Math.round(y) + 1, 3, OUTL); pxDisc(K, AX + d, Math.round(y) + 1, 2, C.l); }); if (fr) [[-17, -44], [18, -43], [21, -36]].forEach(([a, b]) => { R(AX + a, F + b, 2, 3, "#6C8EF5"); }); }
        else { const k = mov(t, RO, RO + 0.35), up = mov(t, PU, PE), tip = [lerp(98, MX + 1, k), lerp(60, 44, k) - up * 9 + (t > LO + 0.4 && t < PU && Math.floor(t * 3) % 2 ? 1 : 0)], hd = [AX + 14, F - 25]; robo(K, AX, F, C, { d: 1, up: t > PU ? 1 : 0, mouth: t > PU ? "wavy" : "flat", wide: t > PE, aL: [AX - 12, F - 9], aR: hd }); rod([hd[0] - 3, hd[1] + 8], tip); pxDisc(K, hd[0], hd[1], 3, OUTL); pxDisc(K, hd[0], hd[1], 2, C.l); pxDisc(K, hd[0] + 3, hd[1] + 1, 2, OUTL); pxDisc(K, hd[0] + 3, hd[1] + 1, 1, MNT);
          const lk = mov(t, LO, LO + 0.5), ye = lerp(tip[1] + 11, SL[1] + 1, lk * (1 - up)); R(Math.round(tip[0]), Math.round(tip[1]), 1, Math.round(ye - tip[1]), OUTL); if (ye < SL[1] - 1) { const hx = Math.round(tip[0]), hy = Math.round(ye), sw = up > 0.9 ? Math.round(Math.sin(t * 4)) : 0; [["#FFFFFF", 1], [OUTL, 0]].forEach(([c, e]) => [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 6], [2, 7], [3, 7], [4, 6], [5, 5], [5, 4]].forEach(([a, b]) => R(hx + a + sw - e, hy + b - e, 2 + e * 2, 2 + e * 2, c))); }; }
        /* left: a bright room with a hoop on a stand */
        const Q = clip(K, 0, 0, WX, 150); hall(Q, WX, 150, 116, "#FFF4D6", "#FFFDF4", "#F6E8C6"); pane(K, 12, 14, 38, 32); R(9, 46, 44, 3, "#DDB98D"); box(WX, -1, 6, 152, "#EED3AC"); R(WX + 1, 0, 1, 150, "#FFF1D8");
        const HX = 54, HY = 70; ell(K, HX, F + 1, 9, 1, SHD); box(HX - 1, HY + 11, 3, F - HY - 12, "#8E949E"); rbox(HX - 7, F - 3, 15, 4, "#5B6478");
        /* throw, miss, walk over, pick up, walk back */
        const cy = Math.floor(t / CP), u = t - cy * CP, MISS = [[60, 44], [59, 97], [44, 66]][cy % 3], VIA = [[43, 8], [50, 88], [40, 78]][cy % 3], px = 17, fx = [59, 59, 52][cy % 3], wx = fx - 21, walk = (u > 0.95 && u < 1.25) || (u > 1.5 && u < 1.8), ax = u < 0.95 ? px : u < 1.25 ? lerp(px, wx, (u - 0.95) / 0.3) : u < 1.5 ? wx : u < 1.8 ? lerp(wx, px, (u - 1.5) / 0.3) : px; let hR = [px + 20, F - 24], D = null;
        if (u < 0.3) { hR = [px + lerp(20, 17, Math.sin((u / 0.3) * Math.PI)), F - 24]; D = [hR[0] + 6, hR[1] - 3, -0.4]; } else if (u < 0.62) { const k = (u - 0.3) / 0.32, e = MISS; hR = [px + 20, F - 26]; const z = qb([px + 27, F - 28], VIA, e, k), z2 = qb([px + 27, F - 28], VIA, e, k + 0.05); D = [z[0], z[1], Math.atan2(z2[1] - z[1], z2[0] - z[0])]; } else if (u < 0.95) { const k = (u - 0.62) / 0.33; D = [lerp(MISS[0], fx, k), lerp(MISS[1], F - 4, k * k), lerp(0.9, 1.3, k)]; hR = [px + 14, F - 10]; if (k > 0.95) D[2] = 0.1; } else if (u < 1.4) { D = [fx, F - 3, 0.1]; hR = u > 1.22 ? [ax + 15, F - 5] : [ax + 14, F - 9]; } else { hR = [ax + lerp(15, 20, cl((u - 1.45) / 0.4)), lerp(F - 6, F - 24, cl((u - 1.45) / 0.4))]; D = [hR[0] + 5, hR[1] - 3, -0.4]; }
        const hoop = (h) => { for (let a = 0; a < 40; a++) { const g = (a / 40) * Math.PI * 2; if ((Math.cos(g) < 0) === h) { pxDisc(K, Math.round(HX + Math.cos(g) * 5), Math.round(HY + Math.sin(g) * 11), 1, OUTL); } } for (let a = 0; a < 60; a++) { const g = (a / 60) * Math.PI * 2; if ((Math.cos(g) < 0) === h) R(Math.round(HX + Math.cos(g) * 5), Math.round(HY + Math.sin(g) * 11), 1, 1, "#FFCA54"); } };
        hoop(false); if (D && u >= 0.3 && u < 0.95 && !(D[1] > F - 20)) dart(K, D[0], D[1], D[2]); hoop(true); ell(K, Math.round(ax), F + 1, 13, 1, SHD); robo(K, ax, F, SK, { d: 1, up: u > 0.3 && u < 0.7 ? 1 : 0, aL: [ax - 13, F - 9], aR: hR, eyes: u > 1.4 && u < 1.9 ? "happy" : "", step: ft(t, walk, 9) }); if (D && (u < 0.3 || u >= 0.95 || D[1] > F - 20)) { dart(K, D[0], D[1], D[2]); if (u < 0.3 || u > 1.4) { pxDisc(K, Math.round(hR[0]), Math.round(hR[1]), 3, OUTL); pxDisc(K, Math.round(hR[0]), Math.round(hR[1]), 2, SK.l); } }
      }, (g) => {
        const A = mpl(g, L.a, { size: 21, fill: MNL }).g, B = mpl(g, L.b, { size: 21, fill: PYL }).g;
        return (t) => { popPut(A, t, 1.5, 138, 566); popPut(B, t, W1 - 0.1, 662, 566); };
      });
    },
  };
  /* the four shapes of the chart, r is the half width */
  const SPR = {
    t5: [".....o.....", "....obo....", "....obo....", "oooobbboooo", "obbbbbbbbbo", ".obbbbbbbo.", "..obbbbbo..", "..obbbbbo..", ".obbbobbbo.", ".obbo.obbo.", ".ooo...ooo."],
    t8: ["........o........", ".......obo.......", ".......obo.......", "......obbbo......", "......obbbo......", ".....obbbbbo.....", "oooooobbbbboooooo", "obbbbbbbbbbbbbbbo", ".obbbbbbbbbbbbbo.", "..obbbbbbbbbbbo..", "...obbbbbbbbbo...", "...obbbbbbbbbo...", "...obbbbbbbbbo...", "..obbbbbobbbbbo..", "..obbboo.oobbbo..", ".obboo.....oobbo.", ".oo...........oo."],
    t7: [".......o.......", "......obo......", "......obo......", ".....obbbo.....", ".....obbbo.....", "ooooobbbbbooooo", "obbbbbbbbbbbbbo", ".obbbbbbbbbbbo.", "..obbbbbbbbbo..", "...obbbbbbbo...", "...obbbbbbbo...", "..obbbbbbbbbo..", "..obbbbobbbbo..", ".obbbo...obbbo.", ".oooo.....oooo."],
    s5: [".....o.....", ".o...o...o.", "..o.ooo.o..", "...oyyyo...", "..oyyyyyo..", "oooyyyyyooo", "..oyyyyyo..", "...oyyyo...", "..o.ooo.o..", ".o...o...o.", ".....o....."],
  }, INKS = { o: OUTL, b: BLU, y: "#FFCA54" };
  const sym = (K, k, x, y, r) => {
    x = Math.round(x); y = Math.round(y); if (SPR[k + r]) { SPR[k + r].forEach((w, j) => [...w].forEach((c, i) => { if (INKS[c]) K.P(x - r + i, y - r + j, INKS[c]); })); return; }
    if (k === "q") K.rbox(x - r, y - r, r * 2 + 1, r * 2 + 1, MNT);
    if (k === "o") { [[OUTL, r - 1], ["#B69CFF", r - 2]].forEach(([c, q], i) => { for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const ins = (e) => Math.hypot(a, b) <= r + 0.3 - e && Math.hypot(a - r * 0.55, b + r * 0.3) > r * 0.78 + e; if (ins(i)) K.P(x + a, y + b, c); } }); }
    if (k === "s") { for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, z = r + 0.4; seg1(K, [x, y], [x + Math.cos(a) * z, y + Math.sin(a) * z], OUTL, r > 6 ? 2 : 1); } pxDisc(K, x, y, Math.round(r * 0.62), OUTL); pxDisc(K, x, y, Math.round(r * 0.62) - 1, "#FFCA54"); }
    if (k === "t") { const V = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.5 : r + 0.6; V.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } poly(K, V, BLU); }
  };
  SC.eyechart = {
    dur: 15.6, still: 14.6,
    build(svg, api) {
      const L = { a: "leads it could see", b: "leads it never saw", lo: 50, hi: 69 };
      const F = 142, AX = 27, OX = 176, CX = 117, X0 = 86, Y0 = 24, CW = 62, CH = 82, OLD = ["to", "sqt", "osqt"], NEW = ["qs", "otq", "tqos"], ROWS = [[15, 8, 26], [37, 7, 19], [58, 5, 14], [73, 0, 0]], PA = 7.5, PB = 8.4, OE = 12.6, SQ = 13;
      /* the readings: [start, seconds for a row, row]; the last three belong to the new chart, and the old order is said again */
      const RD = [[1, 1.05, 0], [2.1, 1.05, 1], [3.2, 1.05, 2], [4.4, 0.55, 0], [4.95, 0.55, 1], [5.5, 0.55, 2], [6.2, 0.3, 0], [6.5, 0.3, 1], [6.8, 0.3, 2], [9, 0.95, 0], [10.1, 0.95, 1], [11.2, 0.95, 2]];
      /* the counter: up in the nine readings of the first chart, down in the three of the second, never under 50 */
      const num = (t) => { let k = 0; RD.slice(0, 9).forEach(([s, d]) => { k += cl((t - s) / d) / 9; }); let z = 0; RD.slice(9).forEach(([s, d]) => { z += cl((t - s) / d) / 3; }); return Math.max(L.lo, Math.min(L.hi, Math.round(L.lo + (L.hi - L.lo) * (k - z)))); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 128, "#E6F7EF", "#FBFFFD", "#D8EFE4", ["#E9E2D6", "#D9D0C0"]);
        pane(K, 8, 14, 40, 34); R(5, 48, 46, 3, "#DDB98D"); R(12, 143, 34, 1, "#B9A98C");
        /* a shelf with glasses under the counter */
        box(158, 74, 38, 4, "#DDB98D"); [164, 182].forEach((x) => { rbox(x, 66, 6, 6, "#EAF6FF"); rbox(x + 7, 66, 6, 6, "#EAF6FF"); R(x + 5, 68, 3, 1, OUTL); });
        /* the counter */
        rbox(157, 26, 40, 27, BLU); R(158, 27, 38, 1, "#A9BFFF"); rbox(160, 29, 34, 21, "#FFFFFF"); R(175, 53, 4, 4, OUTL);
        /* one chart: its rows, moved up by dy, cut at the roller and at its own lower edge */
        const chart = (rows, dy, fill) => { const y0 = Y0 - dy, Q = clip(K, 0, Y0, SW, 150); Q.box(X0, y0 - 2, CW, CH + 2, fill); Q.R(X0 + 1, y0 + CH - 3, CW - 2, 2, "#D5DEEC"); rows.forEach((r, j) => { const [yy, s, g] = ROWS[j]; [...r].forEach((k, i) => { sym(Q, k, CX + (i - (r.length - 1) / 2) * g, y0 + yy, s); }); }); for (let i = 0; i < 9; i++) Q.R(CX - 17 + i * 4, y0 + 72, 2, 2, "#8494B2"); Q.rbox(X0 - 2, y0 + CH - 1, CW + 4, 4, "#C29468"); };
        const up = mov(t, PA, PB); if (t > PA - 0.1) chart(NEW, 0, "#FFFDF2"); if (up < 1) chart(OLD, up * (CH + 3), "#FFFFFF");
        /* the row it reads now */
        let ri = -1; RD.forEach(([s], i) => { if (t >= s) ri = i; }); const r = ri >= 0 ? RD[ri] : null, sec = ri >= 9, show = r && !(t > PA - 0.15 && t < RD[9][0]);
        if (show) { const y = Y0 + ROWS[r[2]][0], h = ROWS[r[2]][1] + 3, c = sec ? "#FFCA54" : MND; [[X0 + 2, y - h, CW - 4, 2], [X0 + 2, y + h - 1, CW - 4, 2], [X0 + 2, y - h, 2, h * 2 + 1], [X0 + CW - 4, y - h, 2, h * 2 + 1]].forEach((q) => R(...q, c)); }
        rbox(X0 - 4, Y0 - 5, CW + 8, 7, "#DDB98D"); R(X0 - 3, Y0 - 4, CW + 6, 1, "#F2DDBD");
        /* the cord and the optician */
        const pl1 = Math.sin(cl((t - PA + 0.1) / (PB - PA + 0.4)) * Math.PI), ky = Math.round(118 + pl1 * 9), hold = t > PA - 0.5 && t < PB + 0.4; R(X0 + CW + 6, Y0, 1, ky - Y0, "#5B6478"); pxDisc(K, X0 + CW + 6, ky, 3, OUTL); pxDisc(K, X0 + CW + 6, ky, 2, "#FFCA54");
        ell(K, OX, F + 1, 14, 1, SHD); robo(K, OX, F, LI, { d: -1, coat: 1, glasses: 1, aL: hold ? [X0 + CW + 8, Math.max(ky + 1, F - 26)] : [OX - 13, F - 9], aR: [OX + 13, F - 9] });
        /* the agent, far away from the chart: both hands point, faster and faster */
        const fast = ri < 3 ? 2 : ri < 6 ? 4 : ri < 9 ? 7 : 3, bt = show && t < RD[11][0] + 1.1 ? Math.floor(t * fast * 2) % 2 : 0, shut = (t > 6 && t < OE) , sq = t > SQ, read = show && t < r[0] + r[1] + 0.05, lean = sq ? Math.round(mov(t, SQ, SQ + 0.4) * 3) : 0, pt = t > 0.7 && t < PA || t > 8.8, x = AX + lean;
        ell(K, x, F + 1, 14, 1, SHD); robo(K, x, F, SK, { d: 1, both: pt ? 1 : 0, aR: pt ? [x + 23, F - 21 + bt * 2] : [x + 13, F - 9], aL: pt ? [x + 20, F - 9 - bt * 2] : [x - 13, F - 9], eyes: sq ? "squint" : shut ? "shut" : "", wide: t >= OE && !sq ? 1 : 0, mouth: t >= OE ? "wavy" : read && Math.floor(t * 8) % 2 ? "open" : "smile" });
        /* what it says: the shapes of the old chart, in the old order */
        if (show) { const S0 = OLD[r[2]], k = Math.min(S0.length, 1 + Math.floor(((t - r[0]) / r[1]) * S0.length)), w = 60, bx = 5, by = 64; rbox(bx, by, w, 19, "#FFFFFF"); R(27, by + 18, 5, 1, "#FFFFFF"); [[26, 0], [27, 1], [28, 2], [29, 3]].forEach(([a, b]) => { P(a, by + 18 + b, OUTL); }); [[32, 0], [31, 1], [30, 2], [29, 3]].forEach(([a, b]) => P(a, by + 18 + b, OUTL)); R(28, by + 19, 3, 1, "#FFFFFF"); P(29, by + 20, "#FFFFFF"); for (let i = 0; i < k; i++) sym(K, S0[i], bx + w / 2 + (i - (S0.length - 1) / 2) * 14, by + 9, 5); }
      }, (g) => {
        const A = mpl(g, L.a, { size: 21, fill: MNL }).g, B = mpl(g, L.b, { size: 21, fill: PYL }).g, D = txt(g, 708, 174, "", { "text-anchor": "middle", "font-size": 46, "font-weight": 700, "font-family": MONO, fill: OUTL });
        return (t) => { if (t < PA) popPut(A, t, 0.4, 468, 42); else { see(A, 1 - cl((t - PA) / 0.2)); } popPut(B, t, PB + 0.05, 468, 42); D.textContent = num(t) + "%"; };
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
