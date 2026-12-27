/* Bright coded scenes for "Does Claude watermark text?". Vanilla JS, no library.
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

  /* this page: people are cast figures, a program is a small robot */
  const FR = "jim", MI = { c: "#7FD8AE", l: "#D3F5E4" }, SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const fig = (K, n, x, y, d = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2); };
  const kind = (K, n, x, y) => ({ dwight: [7, 11], kevin: [6, 11], ryan: [6, 11] }[n] || []).forEach((c) => K.P(x + c, y + 13, tint(n, 9, 14)));
  const armW = (K, n, a, b, w = 7) => { seg1(K, a, b, OUTL, w); seg1(K, a, b, tint(n, 6, 21), w - 2); K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10)); };
  const laugh = (K, n, x, y) => { const s = tint(n, 8, 10), m = tint(n, 8, 14); [5, 10].forEach((c) => { K.R(x + c * 2 - 1, y + 16, 6, 4, s); K.R(x + c * 2, y + 18, 1, 1, OUTL); K.R(x + c * 2 + 1, y + 17, 2, 1, OUTL); K.R(x + c * 2 + 3, y + 18, 1, 1, OUTL); }); K.R(x + 12, y + 26, 12, 1, m); K.R(x + 12, y + 27, 12, 2, "#FFFFFF"); K.R(x + 13, y + 29, 10, 2, m); K.R(x + 15, y + 31, 6, 1, m); };
  /* a Muse: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold */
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

  /* this page: Claude is one small robot in lilac. Words on a page are plain bars; a word that carries the mark glows pale mint. Nobody ever changes, hides or takes away a mark */
  const CL = { c: "#B69CFF", l: "#E6DCFF" }, GLOW = "#8FE3BC";
  const figK = (K, n, x, y, d = 0) => { fig(K, n, x, y, d); ({ dwight: [7, 11], kevin: [6, 11], ryan: [6, 11] }[n] || []).forEach((c) => K.R(x + c * 2, y + 26, 2, 2, tint(n, 9, 14))); };
  /* rows of word bars: f(row, word) gives 0 (grey) to 1 (glowing) */
  const bars = (K, x, y, w, rows, dy, h, f, seed = 0) => { for (let j = 0; j < rows; j++) { let a = 0, i = 0; const end = j === rows - 1 ? w * 0.55 : w - ((j * 5 + seed) % 4) * 2; while (a < end - 3) { const b = Math.min(end - a, (h > 2 ? 9 : 4) + ((i * 7 + j * 11 + seed) % (h > 2 ? 12 : 5))), k = f(j, i, x + a + b / 2, y + j * dy + h / 2); if (b < 3) break; if (k > 0) { K.R(x + a - 1, y + j * dy - 1, b + 2, h + 2, `rgba(168,240,205,${0.75 * k})`); } K.R(x + a, y + j * dy, b, h, k > 0 ? mix("#C3C8D2", GLOW, k) : "#C3C8D2"); a += b + (h > 2 ? 4 : 2); i++; } } };
  const lean = (K, n, x, y, top) => { const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); }, sh = (j) => Math.round((1 - cl(j / 58)) * top); for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) { const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1), q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p]; q.forEach((v, k) => { const yy = j * 2 + (k > 1 ? 1 : 0); if (v) K.P(x + i * 2 + (k % 2) + sh(yy), y + yy, v); }); } return sh; };
  const QM = ["..####..", ".######.", "##....##", "......##", ".....##.", "....##..", "...##...", "...##...", "........", "...##...", "...##..."];

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 2.5,
    build(svg) {
      const FY = 120, FT = 141, LX = 158, LY = 49, LR = 33;
      return pxHero16(svg, "Does Claude watermark text?", (K, t) => {
        const { R, P, box, rbox, vgrad } = K; R(0, 0, AW, AH, "#FFFAED"); for (let x = 7; x < AW; x += 14) R(x, 0, 1, FY - 5, "#F8EFD8"); R(0, FY - 5, AW, 5, "#EAD9B8"); R(0, FY - 5, AW, 1, "#FFF6E6"); R(0, FY, AW, 60, "#F3E6CC"); for (let y = FY + 8; y < AH; y += 8) R(0, y, AW, 1, "#E6D5B4"); for (let y = FY, k = 0; y < AH; y += 8, k++) for (let x = (k % 2) * 20 + 6; x < AW; x += 40) R(x, y + 1, 1, 7, "#E6D5B4");
        /* a morning window at the side, well away from the sheet */
        box(5, 8, 48, 54, "#C29468"); R(6, 9, 46, 1, "#E0BD92"); vgrad(8, 11, 42, 48, "#BFE0F7", "#FFF9E2", 8); R(14, 22, 16, 3, "#FFFFFF"); R(17, 20, 9, 2, "#FFFFFF"); [[14, 62, 12], [40, 64, 15]].forEach(([x, y, r]) => { for (let d = -r; d <= 0; d++) { const yy = y + d; if (yy > 58) break; const hw = Math.floor(Math.sqrt((r + 0.5) ** 2 - d * d)), a = Math.max(8, x - hw), b = Math.min(50, x + hw + 1); R(a, yy, b - a, 1, "#C6EBD2"); } }); R(28, 11, 2, 48, "#C29468"); box(2, 61, 54, 5, "#DDB98D");
        poly(K, [[2, 122], [56, 122], [92, 180], [18, 180]], "rgba(255,252,232,0.8)", null);
        /* the sheet, as tall as the room: plain grey on white */
        poly(K, [[62, FT], [204, FT], [214, FT + 5], [70, FT + 5]], "rgba(38,34,46,0.14)", null); poly(K, [[68, 6], [197, 6], [201, FT], [64, FT]], "#FFFFFF"); R(198, 40, 1, 98, "#E3E6EE");
        /* the round patch of light from the key, pale mint */
        const g = Math.floor(t * 2) % 2; pxDisc(K, LX, LY, LR + 1 + g, "#EFFCF6"); pxDisc(K, LX, LY, LR - 1, "#DDF8EA"); pxDisc(K, LX, LY, LR - 7, "#E8FBF2");
        bars(K, 76, 17, 116, 12, 10, 5, (j, i, x, y) => (Math.hypot(x - LX, y - LY) < LR - 1 && (i + j * 2) % 3 === 1 ? 0.88 + 0.12 * Math.sin(t * Math.PI + j + i) : 0), 3);
        poly(K, [[204, 33], [204, 47], [LX + 24, LY + 24], [LX + 24, LY - 24]], "rgba(191,240,216,0.35)", null);
        /* the ladder, and somebody on it who holds up the key */
        const up = 92; R(222, FT, 60, 2, "rgba(38,34,46,0.18)"); box(224, up, 54, 5, "#C29468"); R(225, up + 1, 52, 1, "#E0BD92"); [226, 271].forEach((x) => box(x, up + 4, 5, FT - up - 3, "#A37853")); [105, 117, 129].forEach((y) => { box(230, y, 42, 4, "#C29468"); R(231, y + 1, 40, 1, "#E0BD92"); }); box(276, 50, 4, 46, "#A37853"); box(274, 47, 8, 4, "#C29468");
        const b = Math.floor(t * 1.5) % 2, A = "pam", B = "kevin", ax = 234, ay = up - 64; fig(K, A, ax, ay, -1);
        /* the key: a lamp in its head, the bit at the lower end */
        const kx = 213, ky = 40; [[-90, 0], [-45, 1], [45, 1], [0, 0], [-135, 1]].forEach(([a, q]) => { const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180), r = 16 + ((g + q) % 2); seg1(K, [kx + c * r, ky + s * r], [kx + c * (r + 4), ky + s * (r + 4)], "#A9E8CB", 2); });
        rbox(kx - 3, ky + 11, 7, 38, "#7FD8AE"); R(kx - 1, ky + 12, 1, 35, "#D3F5E4"); [36, 43].forEach((d) => { box(kx - 11, ky + d, 9, 5, "#7FD8AE"); R(kx - 3, ky + d + 1, 2, 3, "#7FD8AE"); }); pxDisc(K, kx, ky, 13, OUTL); pxDisc(K, kx, ky, 12, "#7FD8AE"); pxDisc(K, kx, ky, 8, OUTL); pxDisc(K, kx, ky, 7, "#DDF8EA"); pxDisc(K, kx, ky, g ? 5 : 4, "#FFFFFF"); seg1(K, [kx - 9, ky - 5], [kx - 5, ky - 9], "#D3F5E4", 2);
        garm(K, A, [ax + 3, ay + 47], [kx + 4, ky + 25]); garm(K, A, [ax + 32, ay + 47], [ax + 36, ay + 57]);
        /* somebody below, head tilted, who sees an ordinary page */
        const bx = 22, by = FT - 64; R(bx - 2, FT, 42, 2, "rgba(38,34,46,0.18)"); const sh = lean(K, B, bx, by, 9 + b); look(K, bx + sh(18), by, 1, 2); garm(K, B, [bx + 3, by + 47], [bx - 1, by + 58]); garm(K, B, [bx + 32, by + 47], [bx + 35, by + 58]); pxPlant(K, 300, FT - 6);
      });
    },
  };

  SC.words = {
    dur: 13.2, still: 12.6,
    build(svg, api) {
      const W6 = ["The", "weather", "today", "was", "cold", "and"], T0 = 0.3, ST = 0.36, TWO = 2.7, KEY = 3.4, TURN = 3.9, HOP = 4.7, BACK = 5.5, ROLL = 6.1, SHR = 7.2, SW2 = 8.6, SW3 = 10.6, RY = 107, CY = 129, KX = 92, KY = 62, PX = 102, PY = 36, PW = 40, PH = 60, X = [], GAP = { x: 0, w: 0 };
      const gx = () => (GAP.x + GAP.w / 2) / 4, kpos = (t) => { const g = [gx(), 84]; if (t < BACK) return [g[0], lerp(-20, g[1], oc(cl((t - KEY) / 0.45)))]; if (t < SW2) return qb(g, [gx() - 20, 40], [KX, KY], io(cl((t - BACK) / 0.6))); if (t < SW3) { const u = cl((t - SW2) / (SW3 - SW2)), n = u * 3, i = Math.min(2, Math.floor(n)), f = n - i; return [i % 2 ? lerp(PX + PW - 5, PX + 5, f) : lerp(i ? PX + 5 : KX, PX + PW - 5, f), PY + 16 + i * 14 + f * 7]; } return qb([PX + PW - 5, PY + 51], [PX, PY + 74], [KX, KY], io(cl((t - SW3) / 0.7))); };
      const lit = [[0, 2], [1, 1], [2, 3], [3, 0], [4, 2], [6, 1], [7, 2]];
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K; pxRoom(K, 120); R(0, 0, SW, 115, "#FFFAED"); for (let x = 7; x < SW; x += 14) R(x, 0, 1, 115, "#F8EFD8");
        box(4, 4, 42, 34, "#C29468"); vgrad(6, 6, 38, 30, "#BFE0F7", "#FFF9E2", 6); R(12, 14, 14, 3, "#FFFFFF"); R(15, 12, 8, 2, "#FFFFFF"); R(24, 6, 2, 30, "#C29468"); box(1, 37, 48, 4, "#DDB98D");
        /* the reader at the end of the table */
        const s = t > SHR && t < SHR + 1.2 ? 1 : 0, rx = 156, ry = 38 - s * 2; figK(K, "jim", rx, ry, t > ROLL - 0.2 || (t > TWO && t < BACK) ? -1 : t < TWO ? -1 : 0);
        /* the agent walks along while it lays the words */
        const n = cl((t - T0) / (ST * 6)) * 6, i = Math.min(5, Math.floor(n)), tx = (k) => (X[k] ? X[k].c / 4 : 20), ax = t < T0 + ST * 6 ? lerp(i ? tx(i - 1) : 18, tx(i), io(cl((n - i) * 1.6))) : lerp(tx(5), 24, io(cl((t - T0 - ST * 6 - 0.1) / 0.8))), laying = t > T0 && t < T0 + ST * 6;
        /* a long table seen a little from above */
        const hop = laying || (t < T0 + ST * 6 + 0.9 && t > T0) ? Math.floor(t * 8) % 2 : 0; museB(K, clampX(ax, 18, 138), 106 - hop, CL, { d: laying ? 1 : t > ROLL ? 2 : 1, happy: t > ROLL + 0.8 });
        box(-2, 96, 204, 44, "#DDB98D"); R(-1, 97, 202, 1, "#F2E0C2"); R(-1, 118, 202, 1, "#D0AB7C"); box(2, 139, 196, 14, "#A37853"); R(3, 140, 194, 1, "#C29468");
        /* the empty space at the end of the row */
        if (t > T0 + ST * 6 && t < HOP + 0.4 && GAP.w) { const x = Math.round(GAP.x / 4), w = Math.round(GAP.w / 4), h = 10; const on = Math.floor(t * 3) % 2 && t < HOP; R(x, RY - 5, w, h, on ? "#FFF0C2" : "#EED3AC"); for (let a = 0; a < w; a += 4) { R(x + a, RY - 5, 2, 1, "#83603F"); R(x + a, RY + 4, 2, 1, "#83603F"); } for (let a = 0; a < h; a += 4) { R(x, RY - 5 + a, 1, 2, "#83603F"); R(x + w - 1, RY - 5 + a, 1, 2, "#83603F"); } }
        if (laying) { const c = clampX(ax, 18, 138), a = [c + 9, 91]; [[c - 9, -1], [c + 9, 1]].forEach(([x, k]) => { const b = [x + k * 2, 99]; seg1(K, [x, 91 - hop], b, OUTL, 5); seg1(K, [x, 91 - hop], b, CL.c, 3); pxDisc(K, Math.round(b[0]), 99, 3, OUTL); pxDisc(K, Math.round(b[0]), 99, 2, CL.l); }); }
        /* the reader's arms: hands on the table, or a shrug */
        if (s) { garm2(K, "jim", [rx + 3, ry + 48], [rx - 4, ry + 58], [rx - 6, ry + 44]); garm2(K, "jim", [rx + 32, ry + 48], [rx + 38, ry + 58], [rx + 39, ry + 44]); } else { armW(K, "jim", [rx + 4, ry + 47], [rx + 5, 97]); armW(K, "jim", [rx + 32, ry + 47], [rx + 32, 97]); }
        /* the finished page */
        const r = oc(cl((t - ROLL) / 0.7)); if (r > 0) { const h = Math.round(PH * r), y = PY + PH - h; R(PX + 2, PY + PH, PW, 2, "rgba(38,34,46,0.18)"); box(PX, y, PW, h, "#FFFFFF"); if (r < 1) { rbox(PX - 2, y - 3, PW + 4, 6, "#F1F3F8"); } if (h > 14) { const m = Math.floor((h - 8) / 6); bars(K, PX + 4, y + 6, PW - 8, Math.min(9, m), 6, 2, (j, k) => { const q = lit.findIndex(([a, b]) => a === j && b === k); return q < 0 ? 0 : cl((t - SW2 - 0.3 - q * 0.27) / 0.3); }, 1); } }
        /* the key: it drops, turns once, and the word is picked */
        const p = kpos(t); if (t > KEY) { const u = cl((t - TURN) / 0.6), c = Math.abs(Math.cos(u * Math.PI * 2)), x = Math.round(p[0]), y = Math.round(p[1]) - 12, hw = Math.max(1, Math.round(6 * c)); for (let d = -6; d <= 6; d++) { const w = Math.round(Math.sqrt(42 - d * d) * (hw / 6)); R(x - w - 1, y + d, w * 2 + 3, 1, OUTL); } R(x - 1, y - 7, 3, 1, OUTL); R(x - 1, y + 7, 3, 1, OUTL); for (let d = -5; d <= 5; d++) { const w = Math.round(Math.sqrt(30 - d * d) * (hw / 6)); R(x - w, y + d, w * 2 + 1, 1, "#7FD8AE"); } if (hw > 2) { const g = Math.round(hw / 3); R(x - g - 1, y - 3, g * 2 + 3, 5, OUTL); R(x - g, y - 2, g * 2 + 1, 3, t > SW2 && t < SW3 ? "#FFFFFF" : "#FFFAED"); } rbox(x - 2, y + 6, 5, 18, "#7FD8AE"); R(x - 1, y + 7, 1, 15, "#D3F5E4"); const k = Math.round(5 * Math.cos(u * Math.PI * 2)); [15, 20].forEach((d) => { if (k > 0) { box(x + 2, y + d, k + 1, 4, "#7FD8AE"); R(x + 2, y + d + 1, 1, 2, "#7FD8AE"); } else if (k < 0) { box(x - 2 + k, y + d, -k + 1, 4, "#7FD8AE"); } }); }
      }, (g) => {
        let x = 26; const T = W6.map((s) => { const m = mpl(g, s, { size: 21 }), w = m.c.w; X.push({ c: x + w / 2, w }); x += w + 6; return m.g; }), O = mpl(g, "overcast", { size: 21, fill: "#FFFFFF" }), G = mpl(g, "grey", { size: 21, fill: "#FFFFFF" }); GAP.x = x; GAP.w = O.c.w;
        const c = GAP.x + GAP.w / 2, ox = c - G.c.w / 2 - 8, ggx = c + O.c.w / 2 + 8, L = mpl(g, "a key settles the pick", { size: 20, fill: "#BFF0D8" }), S2 = mpl(g, "looks the same to you", { size: 20 });
        return (t) => {
          T.forEach((q, i) => { const k = cl((t - T0 - i * ST - 0.08) / 0.24); see(q, k > 0 ? 1 : 0); put(q, X[i].c, lerp(RY - 7, RY, oc(k)) * 4); });
          const a = oc(cl((t - TWO) / 0.4)), h = cl((t - HOP) / 0.45), p = qb([ox, CY * 4], [c, CY * 4], [c, RY * 4], io(h)); see(O.g, a); put(O.g, h > 0 ? p[0] : ox, h > 0 ? p[1] : lerp(CY + 10, CY, a) * 4); see(G.g, a); put(G.g, ggx, lerp(CY + 10, CY, a) * 4);
          const q = kpos(Math.min(t, SW2 - 0.01)), k = pop(t, KEY + 0.4), f = io(cl((t - BACK) / 0.6)); see(L.g, k > 0 ? 1 : 0); put(L.g, lerp(q[0] * 4 - 40 - L.c.w / 2, KX * 4 - 36 - L.c.w / 2, f), lerp(290, 206, f), k || 0.01, k || 0.01);
          popPut(S2.g, t, SHR + 0.1, 664, 104);
        };
      });
    },
  };

  SC.counter = {
    dur: 14.2, still: 13.6,
    build(svg, api) {
      const V1 = "jim", V2 = "phyllis", CLK = ["pam", "kelly"], RV = ["angela", "kevin", "dwight"], IN1 = 0.2, GIVE = 1.1, CHK = 1.6, NO = 2.4, RET = 3.2, OUT1 = 4, IN2 = 4.7, YES = 5.6, OPEN = 6, THR = 6.3, R0 = 7.2, RS = 1.75, VY = 66, CYT = 92, CL0 = 34;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K; pxRoom(K, 116); R(0, 0, 101, 111, "#F3EFFF"); R(101, 0, 99, 111, "#EAF8F1"); for (let x = 8; x < SW; x += 12) R(x, 0, 1, 111, x < 101 ? "#E6DFFB" : "#D8F0E4");
        [[4, 14], [168, 14]].forEach(([x, y]) => { box(x, y, 28, 36, "#FFFFFF"); box(x + 2, y + 2, 24, 32); vgrad(x + 3, y + 3, 22, 30, "#BFE0F7", "#FFF9E2", 6); R(x + 13, y + 3, 2, 30, "#FFFFFF"); }); box(98, -2, 6, 120, "#FFFFFF"); R(99, 0, 1, 116, "#E3E6EE");
        /* the clerks */
        const sh = t > NO && t < NO + 0.7 ? [0, -1, 0, 1][Math.floor((t - NO) * 9) % 4] : 0, nd = t > YES && t < YES + 0.5 ? [0, 2, 1][Math.floor((t - YES) * 8) % 3] : 0, ri = clampX(Math.floor((t - R0) / RS), 0, 2), ra = t - R0 - ri * RS, nr = t > R0 && ra > 0.85 && ra < 1.25 ? 1 : 0;
        fig(K, CLK[0], 60 + sh, 34 + nd, t > CHK && t < NO ? 1 : -1); fig(K, CLK[1], 106, 34 + nr, 1);
        /* two counters */
        [[56, "#C9D7FF", "#A9BEFF", "#DCE5FF"], [104, "#BFF0D8", "#8FDDB8", "#DDF8EA"]].forEach(([x, a, b, c]) => { R(x - 2, 128, 46, 3, "rgba(38,34,46,0.18)"); box(x, CYT + 4, 42, 33, a); R(x + 1, CYT + 8, 40, 1, c); box(x + 3, CYT + 26, 36, 8, b, b); box(x - 2, CYT, 46, 6, "#DDB98D"); R(x - 1, CYT + 1, 44, 1, "#F2E0C2"); });
        /* the list, on the counter on the left */
        box(82, 74, 14, 19, "#A37853"); R(84, 77, 10, 15, "#FFFFFF"); rbox(86, 72, 6, 4, "#C9CFD6"); [0, 1, 2, 3].forEach((i) => { R(85, 79 + i * 3, 1, 1, "#6C8EF5"); R(87, 79 + i * 3, [6, 5, 6, 4][i], 1, "#B8BEC6"); }); if (t > CHK && t < NO) R(84, 78 + (Math.floor((t - CHK) * 6) % 4) * 3, 10, 3, "rgba(255,202,84,0.5)"); if (t > YES + 0.1) R(85, 84, 9, 3, "rgba(127,216,174,0.6)");
        /* the gate between a visitor and the counter on the left */
        const op = io(cl((t - OPEN) / 0.35)), gc = op > 0.5 ? "#7FD8AE" : "#FFE08C"; [44, 52].forEach((x) => { box(x, 98, 4, 31, "#FFFFFF"); rbox(x - 1, 94, 6, 5, gc); });
        [106, 116].forEach((y) => { const w = Math.round(6 * (1 - op)); if (w > 1) box(47, y, w, 5, "#FFCA54"); });
        const page = (x, y) => { x = Math.round(x); y = Math.round(y); box(x - 8, y - 10, 16, 20, "#FFFFFF"); [0, 1, 2, 3, 4].forEach((i) => R(x - 5, y - 7 + i * 3, [7, 10, 9, 10, 6][i], 1, i ? "#B8BEC6" : "#6C8EF5")); };
        /* the first visitor: the page comes back with a smile */
        { const inn = io(cl((t - IN1) / 0.8)), out = io(cl((t - OUT1) / 0.7)), x = Math.round(lerp(-46, 5, inn) - out * 60), w = (inn > 0 && inn < 1) || (out > 0 && out < 1) ? Math.floor(t * 8) % 2 : 0; if (x > -46) { R(x + 2, VY + 63, 34, 2, "rgba(38,34,46,0.18)"); figK(K, V1, x, VY - w, t < RET || out > 0 ? 1 : 1);
          const h = [x + 33, VY + 60], g = t < GIVE ? 0 : t < RET ? io(cl((t - GIVE) / 0.4)) : 1 - io(cl((t - RET) / 0.4)), p = g <= 0 ? [h[0], h[1] - 6] : qb([h[0], h[1] - 6], [46, 78], [68, 82], g); armW(K, V1, [x + 4, VY + 47], [x + 3, VY + 57]); page(p[0], p[1]); armW(K, V1, [x + 32, VY + 47], g < 0.55 ? [p[0] - 5, p[1] + 9] : [x + 34, VY + 57]); if (g >= 0.55) armW(K, CLK[0], [63 + sh, 81], [p[0] - 2, p[1] + 9]); } }
        /* the second visitor: a badge, a nod, the gate opens */
        { const inn = io(cl((t - IN2) / 0.8)), x = Math.round(lerp(-46, 5, inn)), w = inn > 0 && inn < 1 ? Math.floor(t * 8) % 2 : 0; if (inn > 0) { R(x + 2, VY + 63, 34, 2, "rgba(38,34,46,0.18)"); figK(K, V2, x, VY - w, 1); const g = cl((t - THR) / 0.8), p0 = [x + 33, VY + 55], p = g < 0.5 ? [lerp(p0[0], 56, io(g * 2)), lerp(p0[1], 112, io(g * 2))] : qb([56, 112], [58, 84], [68, 82], io(g * 2 - 1)); seg1(K, [x + 10, VY + 36 - w], [x + 15, VY + 41 - w], "#6C8EF5"); seg1(K, [x + 25, VY + 36 - w], [x + 20, VY + 41 - w], "#6C8EF5"); armW(K, V2, [x + 4, VY + 49], [x + 3, VY + 60]); page(p[0], p[1]); armW(K, V2, [x + 32, VY + 49], g < 0.3 ? [p[0] - 4, p[1] + 9] : [x + 34, VY + 60]); if (g >= 1) { armW(K, CLK[0], [63, 81], [66, 91]); okS(K, 77, 74, pop(t, THR + 0.85)); } } }
        /* on the right: anyone, one after another */
        const pic = (x, y, i) => { x = Math.round(x); y = Math.round(y); box(x - 10, y - 9, 20, 18, "#C29468"); box(x - 8, y - 7, 16, 14, ["#BFE0F7", "#FFF0C2", "#DCE5FF"][i], "#83603F"); if (i === 0) { R(x - 7, y + 2, 14, 4, "#7FD8AE"); R(x + 2, y - 5, 3, 3, "#FFCA54"); } else if (i === 1) { R(x - 1, y, 1, 6, "#3F8F5E"); pxDisc(K, x, y - 2, 3, "#B69CFF"); P(x, y - 2, "#FFCA54"); } else { [[-5, 3], [-2, 6], [1, 5], [4, 9]].forEach(([a, h]) => R(x + a, y + 6 - h, 2, h, "#6C8EF5")); } };
        const on = t > R0 && ra > 0.85 && (ra < 1.35 || ri === 2); box(146, 68, 3, 25, "#8E949E"); if (on) pxDisc(K, 147, 63, 9 + (Math.floor(t * 4) % 2), "rgba(127,216,174,0.35)"); pxDisc(K, 147, 63, 6, OUTL); pxDisc(K, 147, 63, 5, on ? "#7FD8AE" : "#FFFFFF"); R(145, 60, 2, 2, "#FFFFFF");
        RV.forEach((n, i) => { const a = t - R0 - i * RS; if (a <= 0) return; const inn = io(cl(a / 0.5)), out = i < 2 ? io(cl((a - 1.4) / 0.5)) : 0, x = Math.round(lerp(204, 158, inn) + out * 48), w = (inn < 1) || (out > 0 && out < 1) ? Math.floor(t * 8) % 2 : 0; if (x > 202) return; R(x + 2, VY + 63, 34, 2, "rgba(38,34,46,0.18)"); figK(K, n, x, VY - w, out > 0 ? 1 : -1); const g = io(cl((a - 0.5) / 0.3)) * (i < 2 ? 1 - io(cl((a - 1.15) / 0.3)) : 1), p = qb([x + 2, VY + 52], [152, 82], [131, 83], g); armW(K, n, [x + 32, VY + 47], [x + 34, VY + 57]); pic(p[0], p[1], i); armW(K, n, [x + 4, VY + 47], g < 0.7 ? [p[0] + 6, p[1] + 9] : [x + 2, VY + 57]); if (g >= 0.7) armW(K, CLK[1], [138, 81 + nr], [140, 90]); });
      }, (g) => {
        pl(g, 312, 38, "text", { size: 22, fill: "#C9D7FF" }); pl(g, 500, 38, "image file", { size: 22, fill: "#BFF0D8" }); const A = mpl(g, "private preview", { size: 17, fill: "#FFE08C" }).g, B = mpl(g, "anyone can check", { size: 17, fill: "#FFFFFF" }).g, C = cardN(g, ["eligible", "organization"], 17, 132, 50, "#FFFFFF");
        return (t) => { popPut(A, t, NO + 0.5, 308, 452); popPut(B, t, R0 + 0.9, 498, 452); const inn = io(cl((t - IN2) / 0.8)), x = Math.round(lerp(-46, 5, inn)), w = inn > 0 && inn < 1 ? Math.floor(t * 8) % 2 : 0; see(C, inn > 0 ? 1 : 0); put(C, (x + 18) * 4, (VY + 47 - w) * 4); };
      });
    },
  };

  SC.drafts = {
    dur: 12.6, still: 12,
    build(svg, api) {
      const S0 = 0.3, SS = 0.9, SHUT = 3.1, REP = 3.3, CARD = 3.9, SL = 4.8, READ = 5.6, NOD = 6.5, OFF = 7.1, OPN = 7.4, Q = 8.2, PULL = 8.8, FAN = 9.1, OK = 9.9, A = "pam", B = "jim", AX = 12, BX = 152, Y = 34, TT = 92, rx = (t) => lerp(82, 124, io(cl((t - SL) / 0.7)));
      const draft = (K, cx, cy, i, d = 0) => { const T = turn(cx, cy, d), w = 9, h = 13; poly(K, [T(-w, -h), T(w, -h), T(w, h), T(-w, h)], ["#FFFFFF", "#FFFFFF", "#FFFFFF"][i]); const L = (x0, x1, y, c) => seg1(K, T(x0, y), T(x1, y), c); if (i === 0) { L(-6, 3, -9, "#8E949E"); L(-6, 5, -5, "#B8BEC6"); } else { L(-6, i > 1 ? 5 : 2, -9, "#6C8EF5"); for (let k = 0; k < (i > 1 ? 3 : 4); k++) L(-6, [6, 3, 6, 1][k], -5 + k * 3, "#B8BEC6"); if (i > 1) [[-5, 3], [-1, 6], [3, 5]].forEach(([x, a]) => { for (let k = 0; k < 3; k++) seg1(K, T(x + k, 10 - a), T(x + k, 10), "#7FD8AE"); }); } };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox, vgrad } = K; pxRoom(K, 118); R(0, 0, SW, 113, "#FFFAED"); for (let x = 7; x < SW; x += 14) R(x, 0, 1, 113, "#F8EFD8"); box(66, 6, 52, 34, "#C29468"); vgrad(68, 8, 48, 30, "#BFE0F7", "#FFF9E2", 6); R(76, 16, 14, 3, "#FFFFFF"); R(79, 14, 8, 2, "#FFFFFF"); R(91, 8, 2, 30, "#C29468"); box(63, 39, 58, 4, "#DDB98D");
        const nd = t > NOD && t < NOD + 0.6 ? [0, 2, 1][Math.floor((t - NOD) * 8) % 3] : 0; fig(K, A, AX, Y, t > REP && t < PULL ? 1 : t > OK ? 1 : 0); fig(K, B, BX, Y + nd, t > SL + 0.2 ? -1 : 0);
        box(-2, TT, 204, 17, "#DDB98D"); R(-1, TT + 1, 202, 1, "#F2E0C2"); box(2, TT + 16, 196, 44, "#A37853"); R(3, TT + 17, 194, 1, "#C29468");
        cup(K, 189, 85, t, "#FFE08C");
        /* the drawer: sheets go in one by one, later they fan out */
        const o = t < SHUT ? io(cl(t / 0.25)) * (1 - io(cl((t - SHUT + 0.3) / 0.3))) : io(cl((t - PULL) / 0.35)), dy = Math.round(o * 7), DX = 8, DW = 52, DT = 114; box(DX, DT - 1, DW, 26, "#83603F"); if (dy > 1) R(DX + 2, DT + 1, DW - 4, dy + 2, "#4B3626");
        [0, 1, 2].forEach((i) => { const k = io(cl((t - S0 - i * SS - 0.35) / 0.5)); if (t < S0 + i * SS || k >= 1) return; const p = qb([66, 78], [56, 84], [34, 136], k); draft(K, p[0], p[1], i); });
        const f = oc(cl((t - FAN) / 0.6)); if (f > 0) [0, 1, 2].forEach((i) => draft(K, Math.round(34 + (i - 1) * 16 * f), Math.round(lerp(136, 113 - i * 2, f)), i));
        box(DX - Math.round(dy / 3), DT + dy, DW + Math.round((dy * 2) / 3), 25, "#C29468"); R(DX + 1, DT + dy + 1, DW - 2, 1, "#E0BD92");
        /* the report with its card, then open in front of the client */
        const x = Math.round(rx(t)), u = io(cl((t - OPN) / 0.6)), RT = 48; if (t > REP) { const h = Math.round(44 * pop(t, REP)), y = TT - 1 - Math.min(44, h); if (u <= 0) { box(x - 17, y, 34, Math.min(44, h), "#C9D7FF"); if (h >= 40) { R(x - 16, y + 1, 3, 42, "#8FA9F8"); R(x - 8, y + 5, 18, 2, "#6C8EF5"); R(x - 8, y + 30, 20, 1, "#8FA9F8"); R(x - 8, y + 33, 14, 1, "#8FA9F8"); R(x - 8, y + 36, 18, 1, "#8FA9F8"); } } else { const c = Math.round(lerp(x - 17, 114, u)), w = Math.round(30 * u); box(c, RT - 1, 31, 45, "#FFFFFF"); R(c + 5, RT + 5, 16, 2, "#6C8EF5"); [0, 1, 2, 3].forEach((i) => R(c + 5, RT + 10 + i * 4, [21, 18, 21, 13][i], 1, "#B8BEC6")); [[0, 6], [6, 10], [12, 8], [18, 13]].forEach(([a, q]) => R(c + 5 + a, RT + 40 - q, 4, q, "#7FD8AE")); if (w > 2) { poly(K, [[c, RT - 1], [c - w, RT - 1 + Math.round((1 - u) * 4)], [c - w, TT - 2 + Math.round((1 - u) * 2)], [c, TT - 2]], "#FFFFFF"); if (u > 0.9) { R(c - w + 5, RT + 5, 12, 2, "#6C8EF5"); for (let i = 0; i < 8; i++) R(c - w + 5, RT + 10 + i * 4, [20, 17, 21, 19, 12, 20, 18, 9][i], 1, "#B8BEC6"); } } } }
        if (t > CARD + 0.45 && t < OFF) { const cx = x + 10; rbox(cx - 2, RT + 5, 5, 8, "#C9CFD6"); }
        /* arms */
        const s0 = [0, 1, 2].find((i) => t > S0 + i * SS && t < S0 + i * SS + 0.85), AR = [AX + 32, Y + 47]; armW(K, A, [AX + 4, Y + 47], [AX + 3, TT + 2]); if (s0 !== undefined) { const k = io(cl((t - S0 - s0 * SS - 0.35) / 0.5)), p = qb([66, 78], [56, 84], [34, 136], k); armW(K, A, AR, k < 0.6 ? [p[0] - 7, p[1] + 10] : [50, 100]); } else if (t > REP && t < SL + 0.3) armW(K, A, AR, [Math.min(x - 19, 72), 82]); else if (t > PULL - 0.3 && t < FAN) armW(K, A, AR, [62, 116 + Math.round(o * 5)]); else armW(K, A, AR, t > FAN ? [64, TT + 2] : [AX + 36, TT + 2]);
        armW(K, B, [BX + 32, Y + 47], [BX + 31, TT + 2]); armW(K, B, [BX + 4, Y + 47], t > SL + 0.7 ? [147, 86] : [BX + 3, TT + 2]);
        /* the question and its answer */
        const q = pop(t, Q), a = pop(t, OK); if (q > 0 && a <= 0) { const r = Math.round(11 * q); [[147, 41, 2], [151, 45, 1]].forEach(([x0, y0, z]) => { pxDisc(K, x0, y0, z + 1, OUTL); pxDisc(K, x0, y0, z, "#FFFFFF"); }); pxDisc(K, 137, 28, r + 1, OUTL); pxDisc(K, 137, 28, r, "#FFF0C2"); if (r > 9) K.rows(133, 23, QM, OUTL); } if (a > 0) { [[147, 41, 2], [151, 45, 1]].forEach(([x0, y0, z]) => { pxDisc(K, x0, y0, z + 1, OUTL); pxDisc(K, x0, y0, z, "#BFF0D8"); }); done(K, 137, 28, a, 11); }
      }, (g) => {
        const D = mpl(g, "my drafts", { size: 20 }).g; pl(g, 680, 512, "client", { size: 21, fill: "#C9D7FF" }); const C = mpl(g, "how AI helped", { size: 18, fill: "#FFE08C" }).g;
        return (t) => { const o = t < SHUT ? io(cl(t / 0.25)) * (1 - io(cl((t - SHUT + 0.3) / 0.3))) : io(cl((t - PULL) / 0.35)); put(D, 136, (127 + Math.round(o * 7)) * 4);
          const k = io(cl((t - CARD) / 0.45)), x = Math.round(rx(t)), z = io(cl((t - OFF) / 0.4)), p = t < CARD + 0.45 ? qb([60, 100], [62, 66], [x + 1, 65], k) : [x + 1, 65]; see(C, t > CARD ? 1 : 0); put(C, lerp(p[0], 116, z) * 4, lerp(p[1], 100.5, z) * 4); };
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
