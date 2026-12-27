/* Bright coded scenes for "What is WebMCP?". Vanilla JS, no library.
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
  const tint = (n, i, j) => { const k = CAST[n].r[j].charCodeAt(i); return CAST[n].p[k >= 97 ? k - 97 : k - 65 + 26]; };
  const pop = (t, a) => { const k = cl((t - a) / 0.35); return k <= 0 ? 0 : bk(k); };
  const gto = (t, a, b) => io(cl((t - a) / (b - a)));
  /* a cast member at twice the size, corners smoothed, so the pixels stay as small as the rest */
  const giant = (K, n, x, y) => {
    const s = CAST[n], C = (i, j) => { const c = s.r[j] && s.r[j][i]; return !c || c === "." ? "" : tint(n, i, j); }; x = Math.round(x); y = Math.round(y);
    for (let j = 0; j < 32; j++) for (let i = 0; i < 18; i++) {
      const p = C(i, j), a = C(i, j - 1), b = C(i + 1, j), c = C(i - 1, j), d = C(i, j + 1);
      const q = [c === a && c !== d && a !== b ? a : p, a === b && a !== c && b !== d ? b : p, d === c && d !== b && c !== a ? c : p, b === d && b !== a && d !== c ? d : p];
      q.forEach((v, k) => { if (v) K.P(x + i * 2 + (k % 2), y + j * 2 + (k > 1 ? 1 : 0), v); });
    }
  };
  /* the eyes: d turns them left or right, up lifts the pupils (down when negative) */
  const look = (K, x, y, d, s = 1, up = 0) => [5, 10].forEach((c) => { x = Math.round(x); y = Math.round(y); K.R(x + c * s, y + 9 * s, 2 * s, s, "#FAF8F4"); K.R(x + (d > 0 ? c + 1 : c) * s, y + 9 * s - up, s, s, OUTL); });
  const fig = (K, n, x, y, d = 0, up = 0) => { giant(K, n, x, y); if (d) look(K, x, y, d, 2, up); };
  const hand = (K, n, b) => K.rbox(Math.round(b[0]) - 4, Math.round(b[1]) - 3, 8, 7, tint(n, 8, 10));
  const armW = (K, n, a, b, w = 7, c = "") => { const m = c || tint(n, 4, 21); seg1(K, a, b, OUTL, w); seg1(K, a, b, m, w - 2); hand(K, n, b); };
  const popPut = (g, t, a, x, y) => { const k = pop(t, a); see(g, k > 0 ? 1 : 0); put(g, x, y, k || 0.01, k || 0.01); };
  const ell = (K, cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4))))); K.R(cx - w, cy + y, w * 2 + 1, 1, c); } };
  /* a label of two lines in a box of a fixed size, drawn round 0 0 */
  const cardN = (p, L, size, w, h, fill = "#FFFFFF") => { const g = el("g", {}, p); el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, fill, stroke: OUTL, "stroke-width": 2.5, rx: 6 }, g); L.forEach((s, i) => txt(g, 0, (i - (L.length - 1) / 2) * size * 1.24 + size * 0.35, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: OUTL })); return g; };
  const MNT = "#7FD8AE", MNL = "#BFF0D8", MND = "#5FC296", YL = "#FFE08C";
  const LI = { c: "#B69CFF", l: "#E6DEFF" }, SK = { c: "#8FC3F7", l: "#DCEEFF" };
  const done = (K, cx, cy, k, r0 = 8) => { if (k <= 0) return; const r = Math.round(r0 * k); pxDisc(K, cx, cy, r + 1, OUTL); pxDisc(K, cx, cy, r, MNL); if (r >= r0 - 1) pxTick(K, cx - 6, cy - 4); };
  /* the small robot: 27 wide, 47 high with its aerial. aL and aR are the points its hands hold; no = that arm is behind its back; sit = legs hang over an edge at foot */
  const rob = (K, cx, foot, C, o = {}) => {
    const { R, P, rbox } = K, { d = 0, aL, aR, happy = 0, no = 0, sit = 0, up = 0, sw = 0 } = o; cx = Math.round(cx); foot = Math.round(foot);
    const limb = (k, to) => { const a = [cx + k * 9, foot - 15], b = to || [cx + k * 13, foot - 8]; seg1(K, a, b, OUTL, 5); seg1(K, a, b, C.c, 3); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 3, OUTL); pxDisc(K, Math.round(b[0]), Math.round(b[1]), 2, C.l); };
    [cx - 8, cx + 2].forEach((x, i) => (sit ? rbox(x + (i ? sw : -sw), foot - 6, 7, 12, C.c) : rbox(x, foot - 7, 7, 7, C.c))); if (!aL && !no) limb(-1); if (!aR && !no) limb(1);
    rbox(cx - 10, foot - 21, 21, 16, C.c); R(cx - 9, foot - 20, 19, 1, C.l); R(cx, foot - 45, 1, 5, OUTL); pxDisc(K, cx, foot - 46, 2, OUTL); R(cx - 1, foot - 47, 3, 3, "#FFCA54");
    [cx - 15, cx + 13].forEach((x) => rbox(x, foot - 34, 3, 8, "#FFCA54")); rbox(cx - 13, foot - 41, 27, 22, C.c); R(cx - 12, foot - 40, 25, 1, C.l); rbox(cx - 11, foot - 38, 23, 16, "#FFFFFF", "#FFFFFF");
    [cx - 6 + d, cx + 4 + d].forEach((x) => { if (happy) { P(x, foot - 32, OUTL); R(x + 1, foot - 33, 1, 1, OUTL); P(x + 2, foot - 32, OUTL); } else { R(x, foot - 34 - up, 3, 4, OUTL); P(x, foot - 34 - up, "#FFFFFF"); } });
    if (o.flat) R(cx - 3 + d, foot - 26, 7, 1, OUTL); else { R(cx - 2 + d, foot - 26, 5, 1, OUTL); P(cx - 3 + d, foot - 27, OUTL); P(cx + 3 + d, foot - 27, OUTL); } [cx - 9, cx + 8].forEach((x) => R(x, foot - 28, 2, 1, C.l)); if (aL) limb(-1, aL); if (aR) limb(1, aR);
  };
  /* this page: the same corner shop, its keeper, one customer and one small lilac robot with a basket in every picture */
  const KP = "phyllis", CU = "jim", CREAM = "#FFF6DF";
  const pot = (K, x, foot, c = "#8FA9F8", s = 0) => { const { R, box } = K; x = Math.round(x); foot = Math.round(foot); box(x - 4, foot - 6, 9, 6, c); R(x - 3, foot - 5, 7, 1, "#FFFFFF"); if (s === 1) { [[-3, -11], [0, -14], [3, -11]].forEach(([a, b]) => { R(x + a - 1, foot + b, 3, 6 - (b < -12 ? -2 : 0), OUTL); R(x + a, foot + b + 1, 1, 5 - (b < -12 ? -2 : 0), "#5E9A2E"); }); } else if (s === 2) { pxDisc(K, x, foot - 10, 5, OUTL); pxDisc(K, x, foot - 10, 4, "#5E9A2E"); pxDisc(K, x - 1, foot - 11, 1, "#7DB548"); } else { [[-3, -9], [3, -9], [0, -12]].forEach(([a, b]) => pxDisc(K, x + a, foot + b, 3, OUTL)); [[-3, -9], [3, -9], [0, -12]].forEach(([a, b]) => pxDisc(K, x + a, foot + b, 2, "#5E9A2E")); } };
  const mug = (K, x, foot, c = "#FFFFFF") => { const { R, rbox } = K; rbox(x - 4, foot - 7, 7, 7, c); R(x + 3, foot - 6, 2, 1, OUTL); R(x + 4, foot - 5, 1, 3, OUTL); R(x + 3, foot - 2, 2, 1, OUTL); };
  /* mint and white stripes with a scalloped edge */
  const awn = (K, x, y, w, h, s = 8) => { const { R } = K; R(x, y, w, h, OUTL); for (let a = 0, i = 0; a < w - 2; a += s, i++) { const q = Math.min(s, w - 2 - a), c = i % 2 ? "#FFFFFF" : MNT; R(x + 1 + a, y + 1, q, h - 2, c); R(x + 1 + a, y + h - 1, q, 1, c); R(x + 1 + a, y + h, q, 1, OUTL); R(x + 2 + a, y + h, Math.max(1, q - 2), 1, c); R(x + 2 + a, y + h + 1, Math.max(1, q - 2), 1, OUTL); } R(x + 1, y + 1, w - 2, 1, "#E9FBF2"); R(x, y + h - 1, 1, 2, OUTL); };
  /* the board over the awning: a plant and a mug, no words */
  const sign = (K, x, y, w, h) => { const { R, rbox } = K; rbox(x, y, w, h, "#FFFFFF"); R(x + 1, y + 1, w - 2, 1, "#E6DEFF"); const c = Math.round(x + w / 2), f = y + h - 3; pot(K, c - 9, f, "#8FA9F8", 2); mug(K, c + 9, f, YL); };
  const bask = (K, x, y, n = 0) => { const { R } = K; x = Math.round(x); y = Math.round(y); if (n) pot(K, x, y + 4, "#8FA9F8", 2); poly(K, [[x - 9, y], [x + 9, y], [x + 7, y + 10], [x - 7, y + 10]], "#E9C98F"); R(x - 7, y + 3, 15, 1, "#C29468"); R(x - 6, y + 6, 13, 1, "#C29468"); [-4, 0, 4].forEach((d) => R(x + d, y + 1, 1, 9, "#C29468")); R(x - 10, y - 1, 21, 2, OUTL); };
  const hdl = (K, x, y, h = 8) => { seg1(K, [x - 8, y - 1], [x - 5, y - h], OUTL, 1); seg1(K, [x - 5, y - h], [x + 5, y - h], OUTL, 1); seg1(K, [x + 5, y - h], [x + 8, y - 1], OUTL, 1); };
  /* the keeper: a cast figure with a mint apron */
  const keep = (K, x, y, d, up = 0) => { fig(K, KP, x, y, d, up); x = Math.round(x); y = Math.round(y); K.R(x + 10, y + 44, 16, 12, OUTL); K.R(x + 11, y + 44, 14, 11, MNT); K.R(x + 13, y + 40, 1, 4, OUTL); K.R(x + 22, y + 40, 1, 4, OUTL); K.R(x + 15, y + 49, 6, 1, MND); };

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "What is WebMCP?", (K, t) => {
        const { R, P, box, rbox } = K, b = Math.round(Math.sin(t * 2.4));
        /* morning */
        K.vgrad(0, 0, AW, 128, "#CBE8FB", "#FFF6DC", 9); pxDisc(K, 26, 30, 16, "#FFF3C4"); pxDisc(K, 26, 30, 12, YL); [[74, 18, 30], [150, 12, 24]].forEach(([x, y, w]) => { R(x - w / 2, y, w, 5, "#FFFFFF"); R(x - w / 3, y - 3, w / 2, 3, "#FFFFFF"); });
        [[0, 70, 34, "#DDE6F6"], [34, 84, 26, "#E8E2F4"], [60, 62, 30, "#DDE6F6"], [90, 80, 40, "#E8E2F4"], [130, 66, 30, "#DDE6F6"], [160, 78, 30, "#E8E2F4"]].forEach(([x, y, w, c]) => { R(x, y, w, 60, c); for (let a = y + 6; a < 118; a += 10) for (let q = x + 5; q < x + w - 5; q += 9) R(q, a, 4, 5, "#FFFFFF"); });
        R(0, 127, AW, 1, OUTL); R(0, 128, AW, AH - 128, "#E6E3EC"); for (let y = 137; y < AH; y += 10) { R(0, y, AW, 1, "#D3CFDC"); for (let x = (y * 7) % 34; x < AW; x += 34) R(x, y - 9, 1, 9, "#D3CFDC"); }
        /* the corner shop */
        const X = 188, W = 128; R(X - 4, 142, W + 8, 3, "rgba(38,34,46,0.16)"); box(X, 14, W, 128, CREAM); for (let y = 24; y < 140; y += 8) R(X + 1, y, W - 2, 1, "#F4E6C4"); box(X - 4, 9, W + 8, 7, "#C29468"); R(X - 3, 10, W + 6, 1, "#E0BD92"); sign(K, X + 36, 19, 56, 21);
        box(X + 7, 52, W - 14, 54, "#FFFBEF"); R(X + 8, 53, W - 16, 6, "#EFE3C6"); box(X + 50, 76, W - 58, 4, "#C29468"); [["#B69CFF", 0, 60], ["#8FA9F8", 1, 74], ["#FFCA54", 2, 88], ["#8FC3F7", 1, 104]].forEach(([c, s, x]) => pot(K, X + x, 76, c, s)); [["#FFFFFF", 58], [MNL, 70], [YL, 82], ["#E6DEFF", 94], ["#FFFFFF", 106]].forEach(([c, x]) => mug(K, X + x, 105, c));
        keep(K, X + 8, 55, -1, 1);
        awn(K, X - 6, 42, W + 12, 14, 10);
        /* the counter runs out in front of the shop, the bell stands on it */
        const cx = 122; R(66, 143, 252, 3, "rgba(38,34,46,0.16)"); box(70, 112, W + X - 72, 31, "#A9BEFF"); [76, 126, 176, 226].forEach((x) => box(x, 119, 44, 18, "#C9D7FF", "#6C8EF5")); box(64, 105, W + X - 62, 8, "#DDB98D"); R(65, 106, W + X - 64, 1, "#F2DDBD");
        /* the brass bell, as big as the shop */
        rbox(cx - 52, 97, 105, 9, "#8E949E"); R(cx - 51, 98, 103, 2, "#C9CFD6"); for (let y = 0; y <= 58; y++) { const w = Math.round(47 * Math.sqrt(1 - Math.pow((58 - y) / 59, 2))); R(cx - w - 1, 39 + y, w * 2 + 3, 1, OUTL); R(cx - w, 39 + y, w * 2 + 1, 1, "#FFCA54"); if (w > 6) { R(cx + Math.round(w * 0.62), 39 + y, Math.round(w * 0.38), 1, "#E8B84A"); R(cx - Math.round(w * 0.78), 39 + y, Math.round(w * 0.2), 1, "#FFF0B8"); } } R(cx - 46, 90, 93, 2, "#E8B84A"); R(cx - 47, 97, 95, 1, OUTL); R(cx - 6, 38, 13, 2, OUTL); box(cx - 3, 31, 7, 9, "#C9CFD6"); rbox(cx - 10, 25, 21, 8, "#8E949E"); R(cx - 9, 26, 19, 2, "#EEF0F4");
        /* the stepladder and the robot on it, one arm up */
        const lx = 66, ly = 62; seg1(K, [lx - 12, ly], [lx - 22, 143], OUTL, 4); seg1(K, [lx - 12, ly], [lx - 22, 143], "#DDB98D", 2); seg1(K, [lx + 10, ly], [lx + 2, 143], OUTL, 4); seg1(K, [lx + 10, ly], [lx + 2, 143], "#DDB98D", 2); [76, 90, 104, 118, 131].forEach((y) => { const d = Math.round((y - ly) * 0.12); box(lx - 14 - d, y, 24, 4, "#C29468"); }); box(lx - 16, ly - 1, 30, 5, "#C29468");
        rob(K, lx, ly - 1, LI, { d: 2, aL: [lx - 17, ly - 13], aR: [lx + 45, 19 + b], happy: 1 }); hdl(K, lx - 19, ly - 2, 9); bask(K, lx - 19, ly - 2);
        /* the customer waits with a coffee */
        const px = 2, py = 79; R(px + 2, 143, 34, 2, "rgba(38,34,46,0.16)"); fig(K, CU, px, py, 1, 1); { const h = [px + 34, py + 45]; rbox(px + 31, py + 32, 9, 13, "#FFFFFF"); R(px + 32, py + 37, 7, 4, MNT); rbox(px + 30, py + 30, 11, 3, "#8E949E"); armW(K, CU, [px + 30, py + 50], [h[0] + 1, h[1]]); }
      });
    },
  };

  SC.bells = {
    dur: 14, still: 13.6,
    build(svg, api) {
      const PX = 40, PW = 118, PY = 30, PH = 86, CX = PX + PW / 2, C = [62, 99, 136], FT = 134;
      const B1 = 1.1, B2 = 2.1, K0 = 2.7, K1 = 3.3, PU = 3.5, T0 = 3.8, T1 = 4.7, KL = 5.1, S = [6, 7.4, 9.2], CA = 7.8, CA2 = 8.5, TI = 9.6, TI2 = 10.2, U0 = 10.2, U1 = 11, PR = 11.3;
      const face = (t) => { const k = cl((t - T0) / (T1 - T0)); return Math.cos(io(k) * Math.PI); };
      const rx = (t) => { let x = -20; [[0.1, 0.8, -20, 31], [B1 + 0.5, B2 - 0.15, 31, 35], [S[0] - 0.6, S[0] - 0.1, 35, 46], [S[1] - 0.6, S[1] - 0.1, 46, 83], [S[2] - 0.7, S[2] - 0.15, 83, 120], [S[2] + 0.45, S[2] + 0.8, 120, 112]].forEach(([a, b, u, v]) => { if (t > a) x = lerp(u, v, cl((t - a) / (b - a))); }); return x; };
      return pxStage(svg, api, (K0a, t) => {
        const K = K0a, { R, P, box, rbox } = K;
        K.vgrad(0, 0, SW, 122, "#D9EEFC", "#FFF9E8", 8); [[20, 24, 24], [182, 22, 26]].forEach(([x, y, w]) => { R(x - w / 2, y, w, 4, "#FFFFFF"); R(x - w / 3, y - 2, w / 2, 2, "#FFFFFF"); }); R(0, 121, SW, 1, OUTL); R(0, 122, SW, SH - 122, "#E6E3EC"); for (let y = 131; y < SH; y += 9) { R(0, y, SW, 1, "#D3CFDC"); for (let x = (y * 7) % 34; x < SW; x += 34) R(x, y - 8, 1, 8, "#D3CFDC"); }
        /* the shop round the wall */
        box(PX - 8, 18, PW + 16, 105, CREAM); for (let y = 36; y < 120; y += 8) R(PX - 7, y, PW + 14, 1, "#F4E6C4"); R(PX, PY, PW, PH, "#C9BFA6");
        /* the wall itself: it turns round like a stage set */
        const f = face(t), k = Math.abs(f), W = Math.max(3, Math.round(PW * k)), sx = (x) => CX + (x - CX) * k, T = pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const a = Math.round(sx(x)), b = Math.round(sx(x + w)); K.R(a, y, Math.max(b - a, k > 0.2 ? 1 : 0), h, this.fillStyle); } });
        if (f > 0) { T.box(PX, PY, PW, PH, "#FFFFFF"); for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const x = PX + 7 + i * 13.4, y = PY + 8 + j * 12.6, on = (t > B1 && i === 0 && j === 5) || (t > B2 && i === 1 && j === 3); T.rbox(Math.round(x), Math.round(y), 9, 8, on ? "#C9D7FF" : "#EEF0F4"); T.R(Math.round(x) + 1, Math.round(y) + 1, 7, 1, "#FFFFFF"); } }
        else { T.box(PX, PY, PW, PH, "#F3EEFF"); T.R(PX + 1, PY + 1, PW - 2, 2, "#FFFFFF"); T.box(PX + 4, PY + 26, PW - 8, 2, "#C9BFE6"); C.forEach((c, i) => { const dn = t > S[i] && t < S[i] + 0.4 ? 4 : 0, y = 70 + dn; T.R(c, 57, 1, y - 55, OUTL); for (let q = 0; q < 9; q++) { const w = [2, 4, 5, 6, 6, 7, 7, 8, 9][q]; T.R(c - w - 1, y + q, w * 2 + 3, 1, OUTL); T.R(c - w, y + q, w * 2 + 1, 1, q === 7 ? "#E8B84A" : "#FFCA54"); } T.R(c - 10, y + 9, 21, 1, OUTL); T.R(c - 3, y + 2, 1, 4, "#FFF0B8"); T.R(c, y + 9, 1, 6, OUTL); T.rbox(c - 3, y + 14, 7, 5, "#8E949E"); }); }
        /* two mistakes: a second awning, a lamp */
        if (f > 0) { const a = pop(t, B1 + 0.12), m = Math.round(16 * Math.min(1.1, a) * k); if (a > 0 && k > 0.5) awn(T, PX + 58, PY + 34, 50, Math.max(5, m), 7); const l = t > B2 + 0.12; if (l && k > 0.5) { const x = PX + PW - 14; if (k > 0.98) pxDisc(K, x, PY + 22, 13, "rgba(255,224,140,0.45)"); T.R(x, PY + 1, 1, 10, OUTL); poly(T, [[x - 3, PY + 11], [x + 4, PY + 11], [x + 8, PY + 18], [x - 7, PY + 18]], "#6C8EF5"); pxDisc(T, x, PY + 21, 4, OUTL); pxDisc(T, x, PY + 21, 3, YL); } }
        awn(K, PX - 12, 17, PW + 24, 12, 9);
        /* search: three pots slide out on a shelf. cart: one of them hops into the basket */
        const sh = gto(t, S[0] + 0.2, S[0] + 0.6), cp = gto(t, CA, CA2); if (sh > 0) { const w = Math.round(60 * sh), x0 = 69; box(x0, 51, w, 4, "#C29468"); R(x0 + 1, 52, w - 2, 1, "#E0BD92"); [[0, "#8FA9F8", 2], [1, "#B69CFF", 0], [2, "#FFCA54", 1]].forEach(([i, c, s]) => { const x = x0 + 10 + i * 20; if (x < x0 + w - 3 && !(i === 0 && t > CA)) pot(K, x, 51, c, s); }); }
        /* the cord and the keeper who pulls it */
        const co = gto(t, 2.2, 2.6) * (1 - gto(t, KL, KL + 0.4)), pull = gto(t, PU, PU + 0.15) * (1 - gto(t, PU + 0.4, PU + 0.7)); if (co > 0) { const y = Math.round(lerp(20, 76, co) + pull * 9); R(168, 12, 1, y - 12, OUTL); pxDisc(K, 168, y, 3, OUTL); pxDisc(K, 168, y, 2, MNT); if (t > K0 && t < KL + 0.7) { const a = gto(t, K0, K1), b = gto(t, KL, KL + 0.7), X = lerp(lerp(206, 164, a), 206, b), wk = (a < 1 || b > 0) ? Math.floor(t * 9) % 2 : 0, Y = FT - 64 - wk; R(X + 2, FT - 1, 34, 2, "rgba(38,34,46,0.16)"); keep(K, X, Y, -1); armW(K, KP, [X + 5, Y + 46], a < 1 || t > PU + 0.8 ? [X - 1, Y + 58] : [168, y + 5]); } } else if (t > K0 && t < KL + 0.7) { const b = gto(t, KL, KL + 0.7), X = lerp(164, 206, b); keep(K, X, FT - 64 - (Math.floor(t * 9) % 2), 1); }
        /* the till rolls out */
        const ti = gto(t, TI, TI2); if (ti > 0) { const x = Math.round(lerp(212, 146, ti)); R(x - 13, FT - 1, 28, 2, "rgba(38,34,46,0.16)"); [x - 8, x + 9].forEach((a) => { pxDisc(K, a, FT - 3, 3, OUTL); pxDisc(K, a, FT - 3, 1, "#C9CFD6"); }); box(x - 12, 108, 26, 21, "#A9BEFF"); R(x - 11, 109, 24, 1, "#DCE6FF"); rbox(x - 13, 97, 28, 12, "#8E949E"); R(x - 12, 98, 26, 1, "#C9CFD6"); rbox(x - 11, 88, 16, 10, "#3A3843"); R(x - 9, 90, 12, 6, t > PR ? MNL : "#EAF6FF"); const dn = t > PR && t < PR + 0.3 ? 1 : 0; rbox(x + 4, 89 + dn, 13, 9 - dn, t > PR ? MND : MNT); R(x + 5, 90 + dn, 11, 2, MNL); if (t > PR + 0.3) done(K, x, 119, cl((t - PR - 0.3) / 0.2), 7); }
        /* the robot */
        const x = rx(t), mv = [[0.1, 0.8], [B1 + 0.5, B2 - 0.15], [S[0] - 0.6, S[0] - 0.1], [S[1] - 0.6, S[1] - 0.1], [S[2] - 0.7, S[2] - 0.15], [S[2] + 0.45, S[2] + 0.8]].some(([a, b]) => t > a && t < b), y = FT - (mv ? Math.floor(t * 9) % 2 : 0), back = t > S[2] + 0.45;
        let aR; const reach = (at, p) => { const u = gto(t, at - 0.2, at) * (1 - gto(t, at + 0.35, at + 0.55)); if (u > 0) aR = [lerp(x + 13, p[0], u), lerp(y - 8, p[1], u)]; }; reach(B1, [PX + 9, PY + 74]); reach(B2, [PX + 23, PY + 49]); if (f < 0) C.forEach((c, i) => reach(S[i], [c + 2, 86 + 4]));
        const wrong = (t > B1 + 0.2 && t < B1 + 0.9) || (t > B2 + 0.2 && t < B2 + 0.9); R(x - 13, FT - 1, 27, 2, "rgba(38,34,46,0.16)"); const bx = back ? 88 : x - 21, by = back ? 122 : y - 9; if (back) { hdl(K, bx, by); bask(K, bx, by, 1); }
        rob(K, x, y, LI, { d: 2, up: t < 6 ? 0 : 1, flat: wrong, happy: t > PR + 0.3, aR, aL: back ? undefined : [x - 14, y - 14], no: back }); if (!back) { hdl(K, bx, by, 7); bask(K, bx, by, cp >= 1); }
        if (t > CA && cp < 1) { const p = qb([79, 51], [40, 40], [bx, 126], cp); pot(K, p[0], p[1], "#8FA9F8", 2); }
        /* the customer has the last word */
        if (t > U0) { const a = gto(t, U0, U1), X = Math.round(lerp(206, 163, a)), Y = FT - 64 - (a < 1 ? Math.floor(t * 9) % 2 : 0); R(X + 2, FT - 1, 34, 2, "rgba(38,34,46,0.16)"); fig(K, CU, X, Y, -1); const u = gto(t, PR - 0.3, PR) * (1 - gto(t, PR + 0.35, PR + 0.65)); armW(K, CU, [X + 5, Y + 46], [lerp(X - 1, 160, u), lerp(Y + 58, 89, u)]); }
      }, (g) => {
        const A = mpl(g, "the agent guesses", { size: 20, fill: YL }).g, B = mpl(g, "the shop names its tools", { size: 20, fill: YL }).g, T3 = ["search", "cart", "checkout"].map((s) => mpl(g, s, { size: 20 }).g), D = mpl(g, "the customer confirms", { size: 20, fill: MNL }).g;
        return (t) => { if (t < T0 + 0.45) popPut(A, t, 0.6, CX * 4, 33); else see(A, 0); popPut(B, t, T0 + 0.45, CX * 4, 33); T3.forEach((q, i) => popPut(q, t, T1 + 0.05 + i * 0.12, C[i] * 4 + 2, 250)); popPut(D, t, PR + 0.2, 644, 572); };
      });
    },
  };

  SC.bridge = {
    dur: 13.4, still: 12.9,
    build(svg, api) {
      const DK = 96, A0 = 0.5, A1 = 1.1, FA = 1.3, B0 = 2.5, B1 = 3.1, FB = 3.4, RA = 4.1, RB = 5.5, C0 = 5.9, C1 = 7.1, FC = 7.2, DR = 8.3, DR2 = 9, FD = 9.1, ST = 9.8, ST2 = 10.3, CX = 107;
      const plank = (K, x, y, w, c, l, clamp) => { const { R, box } = K; x = Math.round(x); y = Math.round(y); box(x, y, w, 6, c); R(x + 1, y + 1, w - 2, 1, l); [0.33, 0.66].forEach((q) => R(x + Math.round(w * q), y + 2, 1, 3, "rgba(38,34,46,0.25)")); if (clamp) [x + 3, x + w - 8].forEach((a) => { box(a, y - 2, 5, 10, "#8E949E"); R(a + 1, y - 1, 1, 8, "#EEF0F4"); R(a + 2, y + 8, 1, 3, OUTL); R(a, y + 10, 5, 1, OUTL); }); };
      const hat = (K, x, y) => { const { R } = K; R(x + 3, y - 3, 12, 1, OUTL); R(x + 2, y - 2, 14, 5, OUTL); R(x + 3, y - 2, 12, 4, MNT); R(x + 5, y - 2, 3, 1, MNL); R(x + 1, y + 2, 17, 2, OUTL); R(x + 2, y + 2, 15, 1, MNL); };
      const small = (K, n, x, foot, d, up = 0) => { x = Math.round(x); foot = Math.round(foot); K.agent(n, x, foot - 32, 32); look(K, x, foot - 32, d, 1, up); };
      const sarm = (K, n, a, b) => { const c = tint(n, 4, 21), s = tint(n, 8, 10); seg1(K, a, b, OUTL, 5); seg1(K, a, b, c, 3); K.R(Math.round(b[0]) - 2, Math.round(b[1]) - 2, 5, 5, OUTL); K.R(Math.round(b[0]) - 1, Math.round(b[1]) - 1, 3, 3, s); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K;
        K.vgrad(0, 0, SW, DK, "#CFEAFB", "#FFF9E6", 9); [[26, 16, 26], [64, 28, 18]].forEach(([x, y, w]) => { R(x - w / 2, y, w, 4, "#FFFFFF"); R(x - w / 3, y - 3, w / 2, 3, "#FFFFFF"); }); for (let x = 0; x < SW; x++) { const h = Math.round(74 - Math.sin((x + 10) / 24) * 6); R(x, h, 1, 112 - h, "#D3EEDB"); } R(0, 106, SW, 6, "#B7DFC0");
        /* the canal */
        R(0, 112, SW, 38, "#BFE3FA"); R(0, 112, SW, 1, "#8FC3F7"); for (let y = 118, i = 0; y < SH; y += 6, i++) for (let x = (i * 13 + Math.floor(t * 3) * 2) % 22 - 20; x < SW; x += 22) R(x, y, 9, 1, "#E4F4FE");
        /* the crane on the far bank */
        const hang = gto(t, C0, C0 + 0.6), low = gto(t, C0 + 0.5, C1), swy = t > C1 - 0.4 ? Math.sin((t - C1) * 2.1) * 2.2 : 0, px = lerp(186, CX, hang) + swy, py = lerp(40, 66, low); if (t > 0) { box(173, 12, 7, 90, YL); for (let y = 16; y < 98; y += 7) seg1(K, [174, y], [178, y + 5], "#C9A845"); box(90, 9, 106, 6, YL); for (let x = 94; x < 192; x += 7) R(x, 11, 3, 2, "#C9A845"); box(186, 14, 11, 9, "#8E949E"); }
        /* the banks */
        [[-2, 38], [120, 82]].forEach(([x, w]) => { box(x, DK, w, 56, "#D8D3E2"); for (let y = DK + 13; y < SH; y += 10) { R(x + 1, y, w - 2, 1, "#C3BDD1"); for (let a = x + ((y * 3) % 18); a < x + w - 2; a += 18) if (a > x) R(a, y - 9, 1, 9, "#C3BDD1"); } box(x, DK, w, 6, "#B7DFC0"); R(x + 1, DK + 1, w - 2, 1, "#DDF3E2"); });
        /* the corner shop on the far bank */
        box(162, 52, 36, 45, CREAM); for (let y = 58; y < 94; y += 6) R(163, y, 34, 1, "#F4E6C4"); box(160, 48, 40, 5, "#C29468"); box(166, 70, 14, 15, "#EAF6FF"); pot(K, 173, 84, "#B69CFF", 2); box(184, 72, 11, 25, "#A9BEFF"); P(192, 85, OUTL); awn(K, 159, 60, 41, 9, 5);
        /* planks */
        const a = gto(t, A0, A1), b = gto(t, B0, B1), rp = (() => { let x = -26; if (t > RA - 0.5) x = lerp(-26, 77, cl((t - RA + 0.5) / (RB - RA + 0.5))); return x; })(), on = rp > 63 ? 1 : 0; box(48, 101, 4, 40, "#A37853"); box(62, 101, 4, 40, "#A37853"); box(87, 101, 4, 40, "#C9B08A");
        if (t > A0) plank(K, 35, lerp(20, DK, a), 30, "#C29468", "#E0BD92"); if (t > B0) plank(K, lerp(35, 63, b), lerp(80, DK, b) + on * 2 - (on && t < RB + 0.3 ? 0 : 0), 28, "#EAD9B4", "#FFF6DF", 1);
        /* the third one hangs from the crane */
        if (t > C0) { const x = Math.round(px), y = Math.round(py); R(x, 15, 1, y - 25, OUTL); rbox(x - 3, 12, 7, 5, "#8E949E"); seg1(K, [x, y - 10], [x - 11, y], OUTL); seg1(K, [x, y - 10], [x + 11, y], OUTL); pxDisc(K, x, y - 10, 2, OUTL); plank(K, x - 13, y, 27, "#C29468", "#E0BD92"); }
        /* flags */
        const fl = (x, y0, at) => { const h = Math.round((y0 - 48) * gto(t, at - 0.2, at)); if (h > 2) { R(x, y0 - h, 2, h, OUTL); } }; fl(40, DK, FA); fl(70, DK + on * 2, FB);
        /* two builders in mint hard hats: one on the bank, one in a boat */
        { const w = gto(t, B1 + 0.2, B1 + 0.9), x = t < B0 - 0.6 ? 18 : lerp(18, 40, gto(t, B0 - 0.6, B0 - 0.1)) - 38 * w, mv = (t > B0 - 0.6 && t < B0 - 0.1) || (w > 0 && w < 1), y = DK - (mv ? Math.floor(t * 9) % 2 : 0); small(K, "dwight", x, y, w >= 1 || t < B1 + 0.2 ? 1 : -1); hat(K, Math.round(x), y - 32); const up = t < A1 ? 1 - gto(t, A1, A1 + 0.3) : t > B0 - 0.1 && t < B1 + 0.2 ? 1 : 0; if (up) sarm(K, "dwight", [x + 15, y - 9], [x + 21, y - 17]); }
        { const x = lerp(56, 94, gto(t, 5.8, 6.8)), bb = Math.round(Math.sin(t * 2) * 0.8), y = 139 + bb; small(K, "kevin", x, y, 1, t > 5.8 ? 1 : 0); hat(K, Math.round(x), y - 32); if (t > C1) sarm(K, "kevin", [x + 15, y - 9], [x + 20, y - 24]); else if (t > B0 && t < B1 + 0.4) sarm(K, "kevin", [x + 15, y - 9], [x + 20, y - 26]); poly(K, [[x - 8, y - 5], [x + 27, y - 5], [x + 22, y + 6], [x - 3, y + 6]], "#A9BEFF"); R(Math.round(x) - 6, y - 4, 31, 1, "#DCE6FF"); R(Math.round(x) - 8, y + 7, 34, 1, "#8FC3F7"); }
        /* the easel and the drawing of the finished bridge */
        { const x = 124, y = 66, k = gto(t, DR, DR2); seg1(K, [x + 3, y + 20], [x - 1, DK], OUTL, 2); seg1(K, [x + 19, y + 20], [x + 23, DK], OUTL, 2); box(x, y, 23, 21, "#FFFFFF"); box(x - 1, y + 20, 25, 3, "#C29468"); if (k > 0) { const q = Math.round(19 * k); R(x + 2, y + 2, 19, Math.round(17 * Math.min(1, k * 2)), "#EEF4FF"); for (let i = 0; i < q; i++) { const u = i / 18; P(x + 2 + i, Math.round(y + 14 - Math.sin(u * Math.PI) * 6), "#3F6BE8"); P(x + 2 + i, y + 15, "#3F6BE8"); if (i % 4 === 1) R(x + 2 + i, Math.round(y + 14 - Math.sin(u * Math.PI) * 6), 1, Math.max(1, Math.round(Math.sin(u * Math.PI) * 6) + 1), "#8FA9F8"); } if (k >= 1) P(x + 11, y + 3, "#FFCA54"); }
          const ax = lerp(206, 145, gto(t, DR - 0.9, DR - 0.1)), mv = t > DR - 0.9 && t < DR - 0.1; if (t > DR - 0.9) { const yy = DK - (mv ? Math.floor(t * 9) % 2 : 0); small(K, "pam", ax, yy, -1); if (t > DR - 0.1 && t < DR2 + 0.3) sarm(K, "pam", [ax + 2, yy - 9], [x + 2 + 19 * k, y + 13]); } }
        /* the robot tries it, then sits down and waits */
        { const s = gto(t, ST, ST2), wk = t > RA - 0.5 && t < RB ? Math.floor(t * 9) % 2 : 0, x = rp, f = DK + (on ? 2 : 0) - wk; if (s < 1) { const y = lerp(f, DK + 7, s); if (t < RA - 0.2 || t > B1) { hdl(K, x - 17, y - 9, 7); rob(K, x, y, LI, { d: 2, aL: [x - 13, y - 14] }); bask(K, x - 17, y - 9); } else { hdl(K, x - 17, y - 9, 7); rob(K, x, y, LI, { d: 2, aL: [x - 13, y - 14] }); bask(K, x - 17, y - 9); } } else { const w = Math.floor(t * 2.4) % 2; rob(K, x, DK + 7, LI, { d: 2, up: 1, sit: 1, sw: w, aL: [x - 13, DK - 1], aR: [x + 13, DK - 1] }); hdl(K, x - 22, DK - 10, 6); bask(K, x - 22, DK - 10); } }
      }, (g) => {
        const A = mpl(g, "draft", { size: 20 }).g, B = mpl(g, "origin trial", { size: 20 }).g, C = cardN(g, ["Chrome 162,", "planned"], 19, 138, 58), D = mpl(g, "standard: not yet", { size: 20, fill: YL }).g;
        return (t) => { const hang = gto(t, C0, C0 + 0.6), swy = t > C1 - 0.4 ? Math.sin((t - C1) * 2.1) * 2.2 : 0, a = gto(t, B0 - 0.1, B0 + 0.2); popPut(A, t, FA, 160, 176); popPut(B, t, FB, 300, 176); popPut(C, t, FC, (lerp(186, CX, hang) + swy * 0.6) * 4, 118); popPut(D, t, FD, 640, 432); };
      });
    },
  };

  SC.shutter = {
    dur: 13.2, still: 12.7,
    build(svg, api) {
      const SX = 32, SR = 112, TP = 44, FT = 130, OT = 62, OB = 98, GV = 1.2, GV2 = 1.9, S2 = 2.4, H1 = 3, H2 = 3.7, WV = 4.4, LV = 5.2, LV2 = 6.6, SH0 = 5.8, SH1 = 6.8, RO = 7.3, RO2 = 8.6, EV = 7.4, EV2 = 9.2, H3 = 9.7, H4 = 10.4;
      const parcel = (K, x, y) => { x = Math.round(x); y = Math.round(y); K.box(x - 7, y - 11, 14, 11, "#DDB98D"); K.R(x - 6, y - 10, 12, 1, "#F2DDBD"); K.R(x - 1, y - 10, 2, 9, MNT); K.R(x - 6, y - 6, 12, 2, MNT); };
      const mix = (a, b, k) => "#" + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, "0")).join("");
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K, e = gto(t, EV, EV2), m = (a, b) => mix(a, b, e);
        K.vgrad(0, 0, SW, 118, m("#CBE8FB", "#BCCDF4"), m("#FFF7E0", "#E6E6FB"), 9); { const y = Math.round(lerp(18, 118, e)); if (e < 0.9) { pxDisc(K, 12, y, 9, "#FFF3C4"); pxDisc(K, 12, y, 7, YL); } } if (e > 0.6) { pxDisc(K, 105, 18, 7, "#FFFFFF"); pxDisc(K, 102, 16, 6, m("#CBE8FB", "#C3D2F5")); [[14, 16], [60, 8], [193, 12]].forEach(([x, y]) => { R(x, y - 1, 1, 3, "#FFFFFF"); R(x - 1, y, 3, 1, "#FFFFFF"); }); }
        R(0, 117, SW, 1, OUTL); R(0, 118, SW, SH - 118, m("#E6E3EC", "#D5D8EE")); for (let y = 127; y < SH; y += 9) { R(0, y, SW, 1, m("#D3CFDC", "#C2C6E2")); for (let x = (y * 7) % 34; x < SW; x += 34) R(x, y - 8, 1, 8, m("#D3CFDC", "#C2C6E2")); }
        /* the side wall, going back */
        const sd = m("#F0E2C0", "#DAD9EC"), sl = m("#E2D0A6", "#C8C8E2"), top = (x) => TP + ((x - SR) / 54) * 8, bot2 = (x) => FT - ((x - SR) / 54) * 12; poly(K, [[SR, TP], [SR + 54, TP + 8], [SR + 54, FT - 12], [SR, FT]], sd); for (let i = 1; i < 10; i++) { const u = i / 10; seg1(K, [SR + 1, lerp(TP, FT, u)], [SR + 53, lerp(TP + 8, FT - 12, u)], sl); } poly(K, [[SR - 1, TP - 5], [SR + 57, TP + 4], [SR + 57, TP + 9], [SR - 1, TP + 1]], m("#C29468", "#A98BA0"));
        /* the hatch, always lit */
        const hx = SR + 16, hy = 66; if (e > 0) { pxDisc(K, hx + 12, hy + 12, 22, `rgba(255,236,170,${(0.5 * e).toFixed(2)})`); } box(hx, hy, 25, 25, "#C29468"); R(hx + 2, hy + 2, 21, 21, "#FFF0B8"); R(hx + 2, hy + 2, 21, 3, YL); box(hx + 4, hy + 11, 17, 3, "#C29468"); mug(K, hx + 8, hy + 11, "#FFFFFF"); mug(K, hx + 16, hy + 11, MNL); poly(K, [[hx - 2, hy + 24], [hx + 27, hy + 24], [hx + 30, hy + 28], [hx - 2, hy + 28]], "#DDB98D");
        /* the front */
        const fr = m(CREAM, "#E9E8F8"); box(SX, TP, SR - SX + 1, FT - TP, fr); for (let y = TP + 6; y < FT; y += 8) R(SX + 1, y, SR - SX - 1, 1, m("#F4E6C4", "#D8D8EE")); box(SX - 4, TP - 5, SR - SX + 6, 6, m("#C29468", "#A98BA0"));
        const cl2 = gto(t, SH0, SH1); box(SX + 7, OT, 67, OB - OT + 2, "#FFFBEF"); R(SX + 8, OT + 1, 65, 5, "#EFE3C6"); box(SX + 10, OT + 21, 24, 3, "#C29468"); pot(K, SX + 16, OT + 21, "#8FA9F8", 2); pot(K, SX + 28, OT + 21, "#FFCA54", 1);
        /* the keeper takes the basket */
        const g1 = gto(t, GV, GV2), KX = SX + 40, KY = OT - 1 + 2; { const kd = K; const clip = pxPaint({ fillStyle: "", fillRect(x, y, w, h) { const y2 = Math.min(y + h, OB); if (y2 > y) kd.R(x, y, w, y2 - y, this.fillStyle); } }); if (cl2 < 1) { keep(clip, KX, KY, -1); } }
        if (cl2 > 0) { const h = Math.round((OB - OT) * cl2); R(SX + 8, OT + 1, 65, h, "#A9BEFF"); for (let y = OT + h - 2; y > OT + 1; y -= 5) R(SX + 8, y, 65, 1, "#7F96E8"); R(SX + 7, OT + h, 67, 2, OUTL); if (cl2 >= 1) R(SX + 38, OB - 4, 6, 2, OUTL); }
        awn(K, SX - 6, 51, SR - SX + 13, 12, 8); box(SX - 2, OB + 1, SR - SX + 4, 6, m("#DDB98D", "#C6B0BC")); R(SX - 1, OB + 2, SR - SX + 2, 1, m("#F2DDBD", "#E2D3DC")); if (t > GV2 && t < SH0 + 0.7) { const u = lerp(70, 64, gto(t, GV2, GV2 + 0.35)); hdl(K, u, OB - 9, 6); bask(K, u, OB - 9, 1); }
        /* the customer and the robot at the counter */
        { const w = cl((t - LV) / (LV2 - LV)), X = lerp(-1, -44, w), wk = w > 0 && w < 1 ? Math.floor(t * 9) % 2 : 0, Y = 78 - wk, wv = t > WV && t < LV + 0.9; if (w < 1) { R(X + 2, 141, 34, 2, "rgba(38,34,46,0.16)"); fig(K, CU, X, Y, w > 0 ? -1 : 1); if (wv) armW(K, CU, [X + 31, Y + 46], [X + 38 + (Math.floor(t * 6) % 2) * 4, Y + 15]); } }
        { const w = cl((t - RO) / (RO2 - RO)), x = lerp(48, -20, w), wk = w > 0 && w < 1 ? Math.floor(t * 9) % 2 : 0, y = 143 - wk; if (w < 1) { R(x - 13, 142, 27, 2, "rgba(38,34,46,0.16)"); const hold = g1 < 1, bx = 70, by = lerp(122, OB - 9, g1), look2 = t > SH1 - 0.2; rob(K, x, y, LI, { d: w > 0 ? -2 : 2, up: look2 && !w ? 1 : 0, flat: look2, aR: hold ? [bx - 1, by + 12] : look2 && !w ? [x + 18, y - 21] : undefined }); if (t < GV2) { hdl(K, bx, by, 6); bask(K, bx, by, 1); pxDisc(K, bx - 1, Math.round(by + 12), 3, OUTL); pxDisc(K, bx - 1, Math.round(by + 12), 2, LI.l); } } }
        /* the second robot at the hatch */
        { const x = 172, y = 143, p1 = gto(t, H1, H2), p2 = gto(t, H3, H4), P0 = [hx + 14, hy + 24]; R(x - 13, 142, 27, 2, "rgba(38,34,46,0.16)"); const tk = (t > H1 - 0.2 && p1 < 1) || (t > H3 - 0.2 && p2 < 1), q = (p, y1) => qb(P0, [hx + 18, 104], [147, y1], p), a = p1 < 1 ? q(p1, 143) : q(p2, 132); const got = p1 >= 1 ? 1 : 0; if (got) parcel(K, 147, 143); if (p2 >= 1) parcel(K, 147, 132); 
          const slide = (h0) => gto(t, h0 - 0.6, h0 - 0.2); if (p1 <= 0 && slide(H1) > 0.3) parcel(K, P0[0], P0[1]); if (got && p2 <= 0 && slide(H3) > 0.3) parcel(K, P0[0], P0[1]);
          rob(K, x, y, SK, { d: tk ? -2 : t < H1 ? -2 : 0, happy: p1 >= 1 && !tk, aL: tk ? [Math.max(a[0] + 6, hx + 20), a[1] - 6] : undefined }); if (tk && ((p1 > 0 && p1 < 1) || (p2 > 0 && p2 < 1))) { parcel(K, a[0], a[1]); pxDisc(K, Math.round(a[0] + 7), Math.round(a[1] - 6), 3, OUTL); pxDisc(K, Math.round(a[0] + 7), Math.round(a[1] - 6), 2, SK.l); }  }
      }, (g) => {
        const A = cardN(g, ["WebMCP: while the", "page is open"], 20, 208, 60, YL), B = cardN(g, ["MCP server: while the", "server is up"], 20, 246, 60, MNL);
        return (t) => { popPut(A, t, 0.4, 232, 96); popPut(B, t, S2, 624, 96); };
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
