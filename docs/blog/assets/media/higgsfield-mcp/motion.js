/* Bright coded scenes for "Higgsfield MCP: who pays for the clip?". Vanilla JS, no library.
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
  const WHO = "pam";
  let AX = 0, BX = 0, PXY = [0, 0];

  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1.2,
    build(svg) {
      return pxHero16(svg, "Higgsfield MCP: who pays for the clip?", (K, t) => {
        const { R, P, box, rbox } = K, FL = 122, X0 = 80, X1 = 300, Y0 = 8, Y1 = 102; hall(K, AW, AH, FL, "#FFF9EA", "#FFFEF9", "#F8EBC9");
        /* the wide open window, and the street behind it */
        rbox(X0 - 5, Y0 - 5, X1 - X0 + 10, Y1 - Y0 + 8, "#DDB98D"); const W = clip(K, X0, Y0, X1, Y1), B = { ...W }; box(X0 - 1, Y0 - 1, X1 - X0 + 2, Y1 - Y0 + 2, "#BFE3FA"); W.vgrad(X0, Y0, X1 - X0, 50, "#A9DBFA", "#E4F5FF", 6);
        W.R(X0, 88, X1 - X0, 3, "#C9CFDC"); W.R(X0, 91, X1 - X0, 12, "#DDE2EC"); W.R(X0, 88, X1 - X0, 1, OUTL);
        /* the film studio: a strip of film for a roof, a gate as wide as the house */
        W.box(94, 22, 212, 67, "#E6DEFF"); for (let y = 30; y < 86; y += 8) W.R(95, y, 204, 1, "#D6CBF7"); W.box(90, 12, 216, 13, "#3F4A60"); { const o = Math.floor(t * 5) % 10; for (let x = 82 - o; x < 306; x += 10) { W.R(Math.max(92, x), 14, x < 92 ? Math.max(0, x + 5 - 92) : 5, 2, "#FFFFFF"); W.R(Math.max(92, x), 21, x < 92 ? Math.max(0, x + 5 - 92) : 5, 2, "#FFFFFF"); } W.R(91, 17, 212, 3, "#6C8EF5"); }
        const GX = 102, GY = 30, GW = 148, S = clip(K, GX, GY, GX + GW, 88); W.box(GX - 2, GY - 2, GW + 4, 61, "#FFFFFF"); S.vgrad(GX, GY, GW, 50, "#9CC4F5", "#D9ECFF", 7); S.R(GX, 78, GW, 10, "#F2DDBD"); S.R(GX, 78, GW, 1, "#C9A57A");
        /* everything is on: lamps, wind, snow, crane */
        const pod = [172, 72], bl = 0.32 + 0.08 * Math.sin(t * 3 * Math.PI); [[116, 44, 1], [229, 40, -1]].forEach(([x, y, d]) => { for (let i = 0; i < 44; i++) { const w = 4 + i * 0.36; S.R(x + d * (8 + i), y + i * 0.55 - w / 2 + 2, 1, w, `rgba(255,236,150,${bl})`); } });
        S.box(pod[0] - 13, 74, 27, 9, MNT); S.R(pod[0] - 12, 75, 25, 1, MNL); S.box(pod[0] - 16, 82, 33, 5, MND); spr(S, SHOE, SHP, pod[0], 73, 1.35, 1.35);
        [[116, 44, 1], [229, 40, -1]].forEach(([x, y, d]) => { seg1(S, [x, y + 6], [x, 82], OUTL, 3); seg1(S, [x, 74], [x - 7, 84], OUTL, 2); seg1(S, [x, 74], [x + 7, 84], OUTL, 2); poly(S, [[x - d * 7, y - 6], [x + d * 5, y - 9], [x + d * 9, y + 8], [x - d * 5, y + 5]], "#6E7480"); poly(S, [[x + d * 5, y - 9], [x + d * 9, y - 9], [x + d * 12, y + 8], [x + d * 8, y + 8]], "#FFE9A0"); });
        { const x = 138, y = 66, a = t * 4.5 * Math.PI; seg1(S, [x, y], [x, 84], OUTL, 4); S.box(x - 7, 83, 15, 4, "#8E949E"); pxDisc(S, x, y, 11, OUTL); pxDisc(S, x, y, 10, "#EAF4FF"); for (let i = 0; i < 3; i++) { const q = a + (i * Math.PI * 2) / 3; poly(S, [[x, y], [x + Math.cos(q) * 9, y + Math.sin(q) * 9], [x + Math.cos(q + 0.7) * 8, y + Math.sin(q + 0.7) * 8]], "#6C8EF5", null); } pxDisc(S, x, y, 2, "#FFCA54"); }
        { const s = Math.sin((t * Math.PI) / 2) * 3, e = [192, 42 + s], b = [234, 70]; S.box(228, 79, 14, 7, "#8E949E"); seg1(S, b, [b[0], 79], OUTL, 5); seg1(S, b, [b[0], 79], "#FFCA54", 3); const k = [b[0] + (b[0] - e[0]) * 0.18, b[1] + (b[1] - e[1]) * 0.18]; seg1(S, k, e, OUTL, 5); seg1(S, k, e, "#FFCA54", 3); S.box(k[0] - 4, k[1] - 2, 9, 7, "#6E7480"); const c = [Math.round(e[0] - 6), Math.round(e[1] + 2)]; seg1(S, e, [e[0], e[1] + 4], OUTL, 3); S.rbox(c[0] - 4, c[1], 17, 11, "#3F4A60"); S.box(c[0] - 9, c[1] + 2, 6, 7, "#C9D7FF"); pxDisc(S, c[0] + 1, c[1] - 3, 3, OUTL); pxDisc(S, c[0] + 9, c[1] - 3, 3, OUTL); pxDisc(S, c[0] + 1, c[1] - 3, 1, "#C9D7FF"); pxDisc(S, c[0] + 9, c[1] - 3, 1, "#C9D7FF"); }
        for (let i = 0; i < 34; i++) { const x = GX + ((i * 47 + t * 37) % GW), y = GY + ((i * 29 + t * 14 * (1 + (i % 2))) % 56); S.R(x, y, 2 + (i % 3 === 0 ? 1 : 0), 2, "#FFFFFF"); }
        /* the coin meter beside the gate, as big as a wardrobe */
        { const x = 256, y = 27, w = 40, h = 61, n = 44, q = (t * 0.5) % 1; W.rbox(x, y + 3, w, h - 3, MNT); W.R(x + 2, y + 5, 2, h - 8, "#D3F6E5"); W.R(x + w - 5, y + 5, 3, h - 8, MND); W.box(x + 13, y + 1, 14, 5, MND); W.R(x + 16, y + 3, 8, 1, OUTL); const cx = x + 20, cy = y + 22; pxDisc(W, cx, cy, 15, OUTL); pxDisc(W, cx, cy, 14, "#FFFFFF"); for (let i = 0; i < 12; i++) { const a = (Math.PI * i) / 6; W.R(Math.round(cx + Math.cos(a) * 12) - 0, Math.round(cy + Math.sin(a) * 12), 1, 1, "#6E7480"); } const a = Math.PI * (t / 2 - 0.9); seg1(W, [cx, cy], [cx + Math.cos(a) * 11, cy + Math.sin(a) * 11], OUTL, 3); pxDisc(W, cx, cy, 3, OUTL); pxDisc(W, cx, cy, 1, "#FFCA54"); W.box(x + 6, y + 41, 28, 17, "#EAF6FF"); for (let i = 0; i < 9; i++) coin(W, x + 10 + (i % 4) * 6 + (Math.floor(i / 4) % 2) * 3, y + 56 - Math.floor(i / 4) * 4); coin(W, x + 18, y - 8 + q * 10); }
        /* the wings of the window, and the sill */
        poly(K, [[X0 - 5, Y0 - 4], [X0 - 26, 1], [X0 - 26, 113], [X0 - 5, Y1 + 2]], "#FFFFFF"); poly(K, [[X0 - 9, Y0 + 1], [X0 - 22, 8], [X0 - 22, 51], [X0 - 9, 50]], "#CFE9FB"); poly(K, [[X0 - 9, 56], [X0 - 22, 57], [X0 - 22, 105], [X0 - 9, Y1 - 4]], "#CFE9FB");
        poly(K, [[X1 + 5, Y0 - 4], [X1 + 22, 1], [X1 + 22, 113], [X1 + 5, Y1 + 2]], "#FFFFFF"); poly(K, [[X1 + 9, Y0 + 1], [X1 + 22, 8], [X1 + 22, 51], [X1 + 9, 50]], "#CFE9FB"); poly(K, [[X1 + 9, 56], [X1 + 22, 57], [X1 + 22, 105], [X1 + 9, Y1 - 4]], "#CFE9FB");
        box(X0 - 9, Y1, X1 - X0 + 18, 6, "#EED3AC"); R(X0 - 8, Y1 + 1, X1 - X0 + 16, 1, "#FFF1D8"); pxPlant(K, 12, 128);
        /* the remote control, as big as a surfboard */
        const sw = Math.sin(t * Math.PI), A = [72, 141], Z = [170, 95 + sw], L = Math.hypot(Z[0] - A[0], Z[1] - A[1]), u = [(Z[0] - A[0]) / L, (Z[1] - A[1]) / L], v = [-u[1], u[0]], at2 = (a, b) => [A[0] + u[0] * a + v[0] * b, A[1] + u[1] * a + v[1] * b], hw = (a) => { const e = Math.min(a, L - a); return e >= 10 ? 12 : 12 * Math.sqrt(Math.max(0.12, 1 - Math.pow((10 - e) / 10, 2))); };
        const shape = (g) => { const p = []; const q = []; for (let i = 0; i <= 40; i++) q.push((L * i) / 40); q.forEach((a) => p.push(at2(a, -hw(a) - g))); q.reverse().forEach((a) => p.push(at2(a, hw(a) + g))); return p; }; poly(K, shape(0), "#4B5672"); poly(K, [at2(10, -9), at2(L - 10, -9), at2(L - 10, -8), at2(10, -8)], "#7C88A8", null);
        const bt = (a, b, r, c) => { const p = at2(a, b).map(Math.round); pxDisc(K, p[0], p[1], r + 1, OUTL); pxDisc(K, p[0], p[1], r, c); K.R(p[0] - 1, p[1] - r + 1, 2, 1, "#FFFFFF"); }; bt(L - 14, 0, 5, MNT); [[72, -4, "#FFCA54"], [72, 5, "#8FC3F7"], [60, -4, "#B69CFF"], [60, 5, "#FFFFFF"], [48, -4, "#8FC3F7"], [48, 5, "#FFCA54"], [36, -4, "#FFFFFF"], [36, 5, "#B69CFF"]].forEach(([a, b, c]) => bt(a, b, 3, c));
        { const p = at2(L + 1, 0).map(Math.round); pxDisc(K, p[0], p[1], 4, OUTL); pxDisc(K, p[0], p[1], 3, "#FFE08C"); [0, 1, 2].forEach((i) => { const r = 9 + i * 6, on = Math.floor(t * 6) % 4 >= i + 1 || Math.floor(t * 6) % 4 === 0; if (on) for (let z = -0.55; z <= 0.55; z += 0.06) { const q = [Math.round(p[0] + (u[0] * Math.cos(z) + v[0] * Math.sin(z)) * r), Math.round(p[1] + (u[1] * Math.cos(z) + v[1] * Math.sin(z)) * r)]; R(q[0], q[1], 2, 2, "#FFCA54"); } }); }
        /* the small agent holds it in both arms */
        R(38, 148, 34, 3, SHD); robo(K, 54, 149, SK, { d: 3, up: 1, aR: at2(22, 9).map(Math.round), aL: at2(8, -5).map(Math.round) });
        /* the founder sees the meter and keeps the purse shut */
        { const n = WHO, x = 206, y = 86, w = Math.floor(t * 3) % 6 === 0 ? 1 : 0; ell(K, x + 18, 149, 18, 2, SHD); fig(K, n, x, y, 1, 1); const c = [x + 18, y + 51 - w]; ell(K, c[0], c[1], 11, 8, OUTL); ell(K, c[0], c[1], 10, 7, "#FFCA54"); ell(K, c[0] - 2, c[1] - 2, 5, 3, "#FFE08C"); box(c[0] - 8, c[1] - 10, 17, 4, "#EBC25A"); pxDisc(K, c[0] - 1, c[1] - 11, 1, OUTL); pxDisc(K, c[0] + 2, c[1] - 11, 1, OUTL); armW(K, n, [x + 5, y + 45], [c[0] - 9, c[1] - 6]); armW(K, n, [x + 31, y + 45], [c[0] + 10, c[1] - 6]); }
      });
    },
  };

  SC.kitchen = {
    dur: 14.8, still: 14.2,
    build(svg, api) {
      const L = { order: "takes the order", clip: "makes the clip", pay: "your credits pay" };
      const BU = 0.4, W0 = 0.9, W1 = 2.3, M0 = 2.5, M1 = 3.2, N0 = 3.3, N1 = 3.8, BL = 4.1, C0 = 4.5, C1 = 7.3, O0 = 7.3, O1 = 7.9, H0 = 8.1, T0 = 8.3, T1 = 9.2, T2 = 9.6, OP = 9.8, OP2 = 10.2, S0 = 10.4, S1 = 11.2, J0 = 11.4, DK = 92, F = 138;
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 126, "#EFFBF5", "#FFFEF8", "#DDF2E6"); pane(K, 54, 4, 42, 22); R(51, 26, 48, 3, "#DDB98D");
        /* the kitchen hatch, the cook with the tall hat, the pan full of film */
        const cook = t > C0 && t < C1, HX = 126, HW = 68; box(HX - 4, 17, HW + 8, 77, "#DDB98D"); R(HX - 3, 18, HW + 6, 1, "#F2DDBD"); box(HX, 21, HW, 72, "#E4F1FC"); const G = clip(K, HX + 1, 22, HX + HW - 1, DK); for (let y = 30; y < 92; y += 9) { G.R(HX, y, HW, 1, "#CFE2F2"); for (let x = HX + ((y / 9) % 2 < 1 ? 5 : 12); x < HX + HW; x += 14) G.R(x, y - 9, 1, 9, "#CFE2F2"); }
        { const n = "kevin", x = 155, y = 42, nod = cook ? Math.round(Math.sin(t * 9)) : 0, out = t > S0; fig(G, n, x, y + nod, t < C0 ? -1 : -1, cook ? 1 : 0); smile(G, n, x, y + nod); G.rbox(x + 4, y + nod + 1, 28, 6, "#FFFFFF"); [[8, 0, 6], [18, -4, 8], [28, 0, 6]].forEach(([a, b, q]) => pxDisc(G, x + a, y + nod - 5 + b, q, OUTL)); [[8, 0, 5], [18, -4, 7], [28, 0, 5]].forEach(([a, b, q]) => pxDisc(G, x + a, y + nod - 5 + b, q, "#FFFFFF")); G.R(x + 6, y + nod - 4, 24, 8, "#FFFFFF"); G.R(x + 5, y + nod + 3, 26, 1, "#C9CFDC"); G.R(x + 11, y + 40, 14, 22, "#FFFFFF"); [44, 49].forEach((q) => [15, 20].forEach((a) => G.R(x + a, y + q, 1, 1, "#6E7480")));
          const sh = cook ? Math.abs(Math.sin((t - C0) * 4.5)) : 0, px = 139, py = 78 - Math.round(sh * 2); G.box(128, 84, 22, 9, "#B8BEC6"); if (t > C0 - 0.3 && t < C1 + 0.2) [132, 136, 140, 144].forEach((q, i) => { const h = 2 + ((Math.floor(t * 8) + i) % 2); G.R(q, 84 - h, 2, h, "#6C8EF5"); });
          if (!out) { seg1(G, [px + 8, py], [px + 17, py + 2], OUTL, 3); }
          if (cook) { const hh = 6 + sh * 26, w = 8 + sh * 3, pt = (q) => [px + Math.cos(Math.PI * (1 - q)) * w + Math.sin(t * 5) * 2 * sh, py - 2 - Math.sin(Math.PI * q) * hh]; for (let i = 0; i <= 40; i++) { const c = pt(i / 40); G.R(Math.round(c[0]) - 4, Math.round(c[1]) - 4, 9, 9, OUTL); } for (let i = 0; i <= 40; i++) { const c = pt(i / 40); G.R(Math.round(c[0]) - 3, Math.round(c[1]) - 3, 7, 7, "#3F4A60"); } for (let i = 1; i < 8; i++) { const c = pt(i / 8); G.R(Math.round(c[0]) - 2, Math.round(c[1]) - 2, 5, 4, [MNL, PYL, "#C9D7FF"][i % 3]); } }
          G.rbox(px - 10, py - 1, 21, 6, "#6E7480"); G.R(px - 8, py, 17, 1, "#A7AEBB");
          armW(G, n, [x + 31, y + 45], [x + 34, y + 55]); if (!out) armW(G, n, [x + 5, y + 45], [px + 18, py + 2]); }
        /* the rail with the bell and the note */
        const rg = t > BL && t < BL + 0.7 ? Math.round(Math.sin((t - BL) * 28) * 2) : 0; box(97, 46, 27, 3, "#8E949E"); R(98, 47, 25, 1, "#D9DCE4"); { const x = 103 + rg; R(103, 49, 1, 2, OUTL); poly(K, [[x - 1, 50], [x + 1, 50], [x + 4, 57], [x - 4, 57]], "#FFCA54"); box(x - 5, 57, 11, 3, "#EBC25A"); if (rg) [[-9, 53], [9, 53], [-10, 58], [10, 58]].forEach(([a, b]) => R(103 + a, b, 2, 2, "#FFCA54")); }
        const slip = (x, y) => { x = Math.round(x); y = Math.round(y); box(x - 5, y, 11, 12, "#FFFFFF"); R(x - 2, y + 4, 4, 4, "#6C8EF5"); R(x - 2, y + 7, 6, 1, "#6E7480"); };
        /* the person at the counter */
        const n = WHO, px = 5, py = 30; fig(K, n, px, py, t < M0 ? 1 : t < T1 ? 1 : t < J0 - 0.4 ? -1 : 1, 0); smile(K, n, px, py);
        /* the counter */
        box(-2, DK + 4, 204, 31, "#F6E2C2"); for (let x = 10; x < 200; x += 16) R(x, DK + 6, 1, 28, "#E6CDA2"); R(0, DK + 4, 200, 1, OUTL); box(-2, DK, 204, 5, "#DDB98D"); R(0, DK + 1, 200, 1, "#F2DDBD"); R(0, 127, 200, 2, SHD);
        /* the order: a sneaker in a speech bubble */
        const bu = pop(t, BU) * (1 - mov(t, M0 + 0.3, M0 + 0.6)); if (bu > 0.1) { const w = Math.round(20 * bu), h = Math.round(13 * bu), cx = 68, cy = 46; poly(K, [[43, 57], [52, 48], [58, 54]], "#FFFFFF"); rbox(cx - w, cy - h, w * 2 + 1, h * 2 + 1, "#FFFFFF"); poly(K, [[46, 56], [52, 49], [57, 53]], "#FFFFFF", null); if (bu > 0.8) spr(K, SHOE, SHP, cx, cy + 7, 1.5, 1.5); }
        /* the silver tray with the tiny screen */
        const out = mov(t, O0, O1), go1 = mov(t, T0, T1), go2 = mov(t, T1, T2), tx = lerp(lerp(lerp(146, 100, out), 58, go1), 25, go2), up = mov(t, O1, H0) * (1 - go2) * 2, op = mov(t, OP, OP2);
        if (t > O0) { const Q = t < O1 ? clip(K, 0, 0, 200, 150) : K, x = Math.round(tx), y = DK - 1 - Math.round(up); if (op > 0.4) { ell(Q, x, y - 13, 15, 11, OUTL); ell(Q, x, y - 13, 14, 10, "#D9DCE4"); ell(Q, x, y - 13, 11, 7, "#C6CCD8"); } if (op > 0.4) { rbox(x - 12, y - 19, 25, 17, "#3F4A60"); R(x - 10, y - 17, 21, 13, "#EAF6FF"); R(x - 10, y - 7, 21, 3, MNL); R(x - 3, y - 3, 7, 2, OUTL); const c = Math.cos(((t - 14.2) * Math.PI) / 1.3); spr(K, SHOE, SHP, x, y - 6, Math.abs(c) < 0.18 ? 0.18 * Math.sign(c || 1) : c, 1); } ell(Q, x, y, 17, 2, OUTL); ell(Q, x, y - 1, 16, 1, "#F1F4FA"); if (op <= 0.4) { const D = clip(Q, 0, 0, 200, y), q = 1 - op * 2; ell(D, x, y, 14, Math.round(16 * q), OUTL); ell(D, x, y, 13, Math.round(15 * q), "#D9DCE4"); ell(D, x - 5, y - 7, 3, 4, "#FFFFFF"); pxDisc(D, x, y - Math.round(17 * q), 2, OUTL); pxDisc(D, x, y - Math.round(17 * q), 1, "#FFFFFF"); } }
        /* the saucer comes out of the hatch on the cook's long wooden shovel, and the coins hop onto it */
        const sa = mov(t, S0, S1), sx = Math.round(lerp(158, 74, sa)); if (t > S0) { box(sx + 8, DK - 4, 166 - sx - 8, 4, "#C29468"); R(sx + 9, DK - 3, 166 - sx - 10, 1, "#DDB98D"); ell(K, sx, DK - 4, 15, 4, OUTL); ell(K, sx, DK - 4, 14, 3, "#FFFFFF"); ell(K, sx, DK - 3, 12, 1, "#C9D7FF"); ell(K, sx, DK - 5, 10, 1, "#EAF4FF"); armW(G, "kevin", [160, 87], [159, DK - 4]); }
        const pu = mov(t, S0, S0 + 0.5), ps = [47, lerp(96, 82, pu)];
        armW(K, n, [px + 5, py + 45], [px + 1, DK - 1]); if (t > S0) { const [a, b] = ps.map(Math.round); ell(K, a, b, 8, 7, OUTL); ell(K, a, b, 7, 6, "#CDB8FF"); ell(K, a - 2, b - 1, 3, 2, "#E6DEFF"); rbox(a - 6, b - 9, 13, 4, "#B69CFF"); R(a - 3, b - 8, 7, 2, OUTL); armW(K, n, [px + 31, py + 45], [a - 7, b + 4]); } else armW(K, n, [px + 31, py + 45], [px + 37, DK - 1]);
        const pile = [[-6, 0], [0, 0], [6, 0], [-3, 3], [3, 3], [0, 6]]; pile.forEach(([a, b], i) => { const k = cl((t - J0 - i * 0.22) / 0.4); if (k <= 0 || t < J0) return; coin(K, lerp(ps[0], sx + a, k), lerp(ps[1] - 8, DK - 8 - b, k) - Math.sin(k * Math.PI) * 6); });
        /* the agent in a waiter's apron */
        const ax = t < M0 ? 66 : t < T0 ? lerp(66, 100, mov(t, M0, M1)) : t < T2 ? lerp(100, 58, go1) : lerp(58, 100, mov(t, T2, T2 + 0.9)), wk = (t > M0 && t < M1) || (t > T0 && t < T1) || (t > T2 && t < T2 + 0.9), o = { apr: 1, step: ft(t, wk), d: -2 }; R(Math.round(ax) - 14, F - 1, 29, 3, SHD);
        const pad = [ax + 19, F - 20]; if (t < N1) { const k = mov(t, N0, N1); if (k <= 0) slip(pad[0], pad[1]); }
        if (t < M0) { const w = t > W0 && t < W1; o.d = w ? 3 : -2; o.up = w ? 0 : 1; o.aR = [pad[0] - 3, pad[1] + 9]; o.aL = w ? [pad[0] - 3 + Math.round(Math.sin(t * 16) * 2), pad[1] + 3] : undefined; } else if (t < N0) { o.d = 3; o.aR = [pad[0] - 3, pad[1] + 9]; } else if (t < O0 - 0.4) { const a = mov(t, N0, N1) * (1 - mov(t, BL + 0.5, BL + 1)), b = mov(t, N1, BL) * (1 - mov(t, BL + 0.5, BL + 1)); o.d = 3; o.up = 2; o.aR = [lerp(ax + 14, lerp(118, 109, b), a), lerp(F - 9, lerp(58, 57, b), a)]; }
        else if (t < T2 + 0.1) { const h = mov(t, O1 - 0.2, H0) * (1 - mov(t, T1 + 0.1, T2)); o.d = 0; o.up = h > 0.5 ? 1 : 0; if (h > 0) { o.aL = [lerp(ax - 13, tx - 14, h), lerp(F - 8, DK + 1 - up, h)]; o.aR = [lerp(ax + 13, tx + 14, h), lerp(F - 8, DK + 1 - up, h)]; } }
        else if (t > J0 - 0.2) { const h = mov(t, J0 + 0.7, J0 + 1.1), w = Math.round(Math.sin(t * 5) * h); o.d = 0; o.happy = h > 0.5; if (h > 0) { o.aL = [lerp(ax - 13, ax - 21, h), lerp(F - 8, F - 28 + w, h)]; o.aR = [lerp(ax + 13, ax + 21, h), lerp(F - 8, F - 28 - w, h)]; } }
        if (t >= N0) { const k = mov(t, N0, N1), a = [ax + 19, F - 20]; slip(k < 1 ? lerp(a[0], 117, k) : 117, k < 1 ? lerp(a[1], 49, k) : 49); if (k >= 1) R(116, 47, 3, 4, "#6C8EF5"); }
        robo(K, ax, F, SK, o); AX = ax;
      }, (g) => {
        const A = mpl(g, L.order, { size: 18, fill: PYL }).g, B = mpl(g, L.clip, { size: 19, fill: "#C9D7FF" }).g, C = mpl(g, L.pay, { size: 19, fill: MNL }).g;
        return (t) => { popPut(A, t, W0 + 0.1, AX * 4, 578); popPut(B, t, C0 + 0.2, 640, 40); popPut(C, t, J0 + 0.9, 372, 268); };
      });
    },
  };

  SC.jukebox = {
    dur: 14.2, still: 13.6,
    build(svg, api) {
      /* a changed price is one edit here: the label and the number of coins (one coin for ten credits) both follow from it */
      const COST = [70, 160, 280], L = { keys: ["720p", "1080p", "4K"], cost: COST.map((n) => `${n} credits`) }, N = COST.map((n) => Math.round(n / 10));
      const KX = [64, 86, 108], KY = 79, P1 = 0.9, C1 = 1.4, C2 = 1.9, C3 = 2.6, Q1 = 2.7, P2 = 4.7, D0 = 5, D1 = 5.6, D2 = 6.7, Q2 = 6.9, RA = 8.5, B0 = 8.3, B1 = 9.7, HO = 10, HO2 = 10.5, PO = 10.9, PO2 = 11.3, F = 143, TR = 126, LEN = (13.6 - Q2) / 3.5;
      const DOG = ["................ooo.....", "o..............obbbo....", "oo............obbbbboo..", "oco...........ohbbebbbno", ".oco..........ohhbbbbbbo", ".occo..oooooooohhbbbooo.", "..occoocccccccccmmmo....", "..occcccccccccccccco....", "...occccccccccccccco....", "...occcccccccccccco.....", "...occcccooooocccco....."];
      const JUMP = ["..occo.oo.....oo.occo...", ".occo.............occo..", "oww.................wwo.", "ooo.................ooo."], RUN = [["...occo.occo.occo.occo..", "...occo.occo.occo.occo..", "...owwo.owwo.owwo.owwo..", "...oooo.oooo.oooo.oooo.."], ["..occo..ooccoocoo.occo..", ".occo....occco....occo..", ".owo.....owwo......owo..", ".ooo.....oooo......ooo.."]], DP = { o: OUTL, b: "#E8C48A", c: "#E8C48A", h: "#8A6238", e: OUTL, n: OUTL, m: "#7FD8AE", w: "#FFFFFF" };
      /* the clip on the screen, asked for one point at a time, so the same clip can be drawn coarse or sharp */
      const clipAt = (i, j, u) => { const jx = Math.min(1, Math.max(0, (u - 0.28) / 0.44)), air = u > 0.28 && u < 0.72, cx = lerp(-20, 78, u), foot = 31 - (air ? Math.sin(jx * Math.PI) * 11 : 0), rs = air ? JUMP : RUN[Math.floor(u * 14) % 2], a = Math.floor((i - cx + 15) / 1.25), b = Math.floor((j - foot + 19) / 1.25); if (a >= 0 && a < 24 && b >= 0 && b < 15) { const r = b < 11 ? DOG[b] : rs[b - 11], c = DP[r[a]]; if (c) return c; }
        const q = ((i - 28) / 13) ** 2 + ((j - 32) / 2.6) ** 2; if (q < 0.55) return "#8FC3F7"; if (q < 1) return "#5B9BE0"; if (j > 27) return j > 28 ? "#A5DDA0" : "#7CC47E"; if ((i - 47) ** 2 + (j - 7) ** 2 < 20) return "#FFE08C"; if (((i - 11) / 7) ** 2 + ((j - 8) / 2.6) ** 2 < 1 || ((i - 14) / 4) ** 2 + ((j - 6) / 3) ** 2 < 1) return "#FFFFFF"; if (j > 27 - 8 * Math.exp(-(((i - 40) / 12) ** 2)) || j > 27 - 6 * Math.exp(-(((i - 8) / 10) ** 2))) return "#C9EBCB"; return j < 12 ? "#BFE3FA" : "#D9F0FF"; };
      const screen = (K, x, y, q, u) => { for (let j = 0; j < 36; j += q) { let from = 0, was = null; for (let i = 0; i < 56 + q; i += q) { const c = i < 56 ? clipAt(i + (q >> 1), j + (q >> 1), u) : null; if (c !== was) { if (was) K.R(x + from, y + j, i - from, q, was); from = i; was = c; } } } };
      const turn = (c, a, P0) => P0.map(([x, y]) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]);
      const cup = (K, c, a, n) => { const q = (P0) => turn(c, a, P0); if (n > 0 && Math.abs(a) < 0.5) heap(K, c[0], c[1] - 3, n, 3); [[OUTL, 4], ["#FFFFFF", 2]].forEach(([k, w]) => { const h = q([[-6, -2], [-10, -1], [-9, 3], [-5, 3]]); for (let i = 0; i < 3; i++) seg1(K, h[i], h[i + 1], k, w); }); poly(K, q([[-7, -4], [7, -4], [5, 5], [-5, 5]]), "#FFFFFF"); poly(K, q([[-5, 0], [5, 0], [5, 2], [-5, 2]]), "#6C8EF5", null); };
      const buck = (K, c, a, n) => { const q = (P0) => turn(c, a, P0); if (n > 0 && Math.abs(a) < 0.5) heap(K, c[0], c[1] - 5, n, 4); poly(K, q([[-10, -7], [10, -7], [7, 8], [-7, 8]]), "#CDB8FF"); poly(K, q([[-8, -2], [8, -2], [7, 0], [-7, 0]]), "#B69CFF", null); poly(K, q([[-11, -8], [11, -8], [11, -6], [-11, -6]]), "#E6DEFF"); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 116, "#FFF9EA", "#FFFEF9", "#F8EBC9"); pane(K, 6, 14, 32, 36); R(3, 50, 38, 3, "#DDB98D");
        /* the door the colleague comes through */
        box(155, 34, 45, 83, "#DDB98D"); R(156, 35, 43, 1, "#F2DDBD"); box(159, 38, 41, 79, "#E4F3FF"); R(160, 104, 40, 12, "#F2E4CB");
        /* the jukebox */
        const on = t > Q2 ? 2 : t > Q1 ? 1 : 0, JX = 48, JW = 76, cx = 86; R(JX - 2, 124, JW + 6, 3, SHD);
        [[38, OUTL], [37, "#B69CFF"], [33, OUTL], [32, "#FFE08C"], [29, OUTL], [28, "#EAF4FF"]].forEach(([q, c]) => ell(K, cx, 31, q, q - 12, c)); box(JX, 31, JW + 1, 94, "#B69CFF"); R(JX + 1, 29, JW - 1, 4, "#B69CFF"); R(JX + 1, 34, 1, 90, "#CDB8FF");
        { const w = t > Q1 ? Math.floor(t * 5) % 3 : -1; for (let i = 0; i < 7; i++) { const a = Math.PI * (1.26 + (i * 0.48) / 6); pxDisc(K, Math.round(cx + Math.cos(a) * 31), Math.round(31 + Math.sin(a) * 19), 1, i % 3 === w ? "#FFFFFF" : [MNT, "#8FC3F7", "#FFCA54"][i % 3]); } }
        rbox(cx - 30, 18, 61, 40, "#3F4A60"); if (on) screen(K, cx - 28, 20, on === 1 ? 2 : 1, ((t - (on === 1 ? Q1 : Q2)) / LEN) % 1); else { R(cx - 28, 20, 57, 36, "#DCEBFA"); for (let i = 0; i < 16; i++) R(cx - 14 + i, 48 - i, 4, 1, "#F1F8FF"); } R(cx + 28, 20, 1, 36, "#3F4A60");
        box(JX + 4, 59, JW - 7, 29, "#F1ECFF"); KX.forEach((x, i) => { const lit = (i === 0 && t > P1 && t < P2) || (i === 1 && t >= P2); pxDisc(K, x, KY + 1, 6, OUTL); pxDisc(K, x, KY + (lit ? 1 : 0), 5, OUTL); pxDisc(K, x, KY + (lit ? 1 : 0), 4, lit ? "#FFCA54" : "#FFFFFF"); if (!lit) R(x - 2, KY - 3, 3, 1, "#DCE6F6"); });
        box(JX + 8, 91, JW - 15, 30, "#FFF6DC"); for (let x = JX + 13; x < JX + JW - 9; x += 6) { box(x, 94, 3, 24, "#EBC25A", "#C9A24A"); }
        /* the long coin tray at its foot, and the heaps that were paid */
        R(44, F + 1, 82, 2, SHD); box(44, TR, 82, F - TR, "#DDB98D"); R(45, TR + 1, 80, 1, "#F2DDBD"); box(47, TR + 4, 76, 11, "#F6E2C2", "#C9A57A");
        const n1 = Math.floor(N[0] * cl((t - C2 - 0.15) / (C3 - C2 - 0.15))), n2 = Math.floor(N[1] * cl((t - D1 - 0.15) / (D2 - D1 - 0.15))); if (n1 > 0) heap(K, 64, TR, n1); if (n2 > 0) heap(K, 102, TR, n2);
        /* the agent wants the biggest one */
        const re = mov(t, RA, RA + 0.5) * (1 - mov(t, HO2, HO2 + 0.5)); R(125, 126, 30, 3, SHD); robo(K, 139, 127, SK, { d: t > B0 + 0.4 && t < RA ? 2 : t > HO2 ? -2 : t > RA - 0.3 ? -3 : -2, up: t < HO2 && t > RA - 0.3 ? 0 : 1, happy: t > Q2 && t < B0, aL: re > 0 ? [lerp(126, 116, re), lerp(119, 84, re)] : undefined });
        /* the colleague pushes a full wheelbarrow */
        const ba = mov(t, B0, B1), bx = Math.round(lerp(236, 161, ba)), wk = t > B0 && t < B1;
        if (t > B0) { const n = "dwight", x = bx + 3, y = 70 - (wk ? Math.floor(t * 7) % 2 : 0); fig(K, n, x, y, -1, 0); smile(K, n, x, y); }
        /* the person: one hand presses, pours and at the end covers 4K; the other points back at 720p */
        const n = WHO, x = 4, y = 79, SL = [x + 5, y + 46], SR = [x + 31, y + 46];
        /* the pointing arm comes from behind the back, so the two arms never cross */
        const pB = mov(t, PO, PO2), hB = [lerp(x + 20, KX[0] - 2, pB), lerp(y + 52, KY + 12, pB)]; if (pB > 0.05) arm2(K, n, [x + 24, y + 46], [lerp(x + 22, 46, pB), lerp(y + 52, 112, pB)], hB);
        fig(K, n, x, y, 1, t > HO ? 1 : 0); smile(K, n, x, y);
        const rest = [x - 1, y + 56], restR = [x + 38, y + 55], CU = [38, 141], BU = [17, 139];
        const cu = mov(t, C1 + 0.15, C2) * (1 - mov(t, C3 + 0.3, C3 + 0.8)), ct = mov(t, C2, C2 + 0.25) * (1 - mov(t, C3, C3 + 0.3)), bk = mov(t, D0 + 0.15, D1) * (1 - mov(t, D2 + 0.3, D2 + 0.8)), bt = mov(t, D1, D1 + 0.3) * (1 - mov(t, D2, D2 + 0.3));
        const cpos = [lerp(CU[0], 57, cu), lerp(CU[1], 109, cu)], bpos = [lerp(BU[0], 88, bk), lerp(BU[1], 104, bk)], pt = mov(t, PO, PO2), co = mov(t, HO, HO2);
        /* where the busy hand is: button, cup, button, bucket */
        const key = [[0, restR], [P1 - 0.45, restR], [P1, [KX[0] - 2, KY + 11]], [P1 + 0.2, [KX[0] - 2, KY + 11]], [C1 + 0.15, [CU[0] - 9, CU[1] + 1]]], key2 = [[C3 + 0.8, [CU[0] - 9, CU[1] + 1]], [C3 + 1.2, restR], [P2 - 0.45, restR], [P2, [KX[1] - 2, KY + 11]], [P2 + 0.1, [KX[1] - 2, KY + 11]], [D0 + 0.15, [BU[0] + 9, BU[1] - 6]]], key3 = [[D2 + 0.8, [BU[0] + 9, BU[1] - 6]], [D2 + 1.2, restR]];
        const way = (q) => { let i = 0; while (i < q.length - 1 && t >= q[i + 1][0]) i++; if (i === q.length - 1) return q[i][1]; const k = mov(t, q[i][0], q[i + 1][0]); return [lerp(q[i][1][0], q[i + 1][1][0], k), lerp(q[i][1][1], q[i + 1][1][1], k)]; };
        const finger = (h, k) => { if (k < 0.7) return; const f = [Math.round(h[0]), Math.round(h[1])]; box(f[0], f[1] - 8, 5, 7, tint(n, 8, 10)); R(f[0] + 1, f[1] - 3, 3, 3, tint(n, 8, 10)); }, press = (p) => mov(t, p - 0.45, p) * (1 - mov(t, p + 0.2, p + 0.4));
        if (bk <= 0) buck(K, BU, 0, t < D1 ? N[1] : 0); if (cu <= 0) cup(K, CU, 0, t < C2 ? N[0] : 0);
        const h = t < C1 + 0.15 ? way(key) : t < C3 + 0.8 ? [cpos[0] - 9, cpos[1] + 1] : t < D0 + 0.15 ? way(key2) : t < D2 + 0.8 ? [bpos[0] + lerp(9, -8, bk), bpos[1] - 6] : way(key3);
        if (cu > 0) cup(K, cpos, ct * 2, t < C2 + 0.15 ? N[0] : 0); if (bk > 0) buck(K, bpos, bt * 1.9, t < D1 + 0.15 ? N[1] : 0);
        if (co > 0) { const g2 = [lerp(restR[0], KX[2], co), lerp(restR[1], KY + 1, co)], e = [lerp(x + 35, 82, co), lerp(y + 51, 112, co)]; arm2(K, n, SR, e, g2); if (co > 0.6) { const a = Math.round(g2[0]), b = Math.round(g2[1]); rbox(a - 7, b - 7, 15, 15, tint(n, 8, 10)); rbox(a - 10, b + 1, 5, 6, tint(n, 8, 10)); R(a - 7, b + 2, 3, 4, tint(n, 8, 10)); [-4, 0, 4].forEach((q) => R(a + q, b - 6, 1, 7, "#A87052")); } }
        else { armW(K, n, SR, h); finger(h, Math.max(press(P1), press(P2))); }
        if (pt > 0.05) finger(hB, pt); else armW(K, n, SL, rest);
        /* coins on their way down */
        const fall = (a, b, fx, fy, m) => { if (t < a || t > b + 0.15) return; for (let i = 0; i < m; i++) { const k = ((t - a) * 3.2 + i / m) % 1; coin(K, fx + (i % 3) * 4 - 3 + k * 3, lerp(fy, TR - 8, k)); } }; fall(C2 + 0.15, C3 - 0.1, 63, 112, 3); fall(D1 + 0.1, D2 - 0.1, 98, 104, 5);
        /* the wheelbarrow in front */
        if (t > B0) { heap(K, bx, TR + 1, N[2]); R(bx - 22, 147, 56, 2, SHD); [[OUTL, 4], ["#C29468", 2]].forEach(([c, w]) => { seg1(K, [bx - 16, 141], [bx + 16, 132], c, w); seg1(K, [bx + 16, 132], [bx + 36, 124], c, w); }); box(bx + 13, 139, 4, 9, "#C29468"); poly(K, [[bx - 22, TR + 1], [bx + 22, TR + 1], [bx + 17, 142], [bx - 17, 142]], "#8FC3F7"); R(bx - 21, TR + 2, 42, 1, "#C9E3FB"); pxDisc(K, bx - 19, 143, 5, OUTL); pxDisc(K, bx - 19, 143, 3, "#D9DCE4"); pxDisc(K, bx - 19, 143, 1, OUTL); armW(K, "dwight", [bx + 34, 70 + 46], [bx + 35, 124]); }
        BX = bx;
      }, (g) => {
        KX.forEach((x, i) => put(mpl(g, L.keys[i], { size: 20, fill: "#FFFFFF" }).g, x * 4, 264));
        const [A, B, C] = L.cost.map((q, i) => mpl(g, q, { size: 20, fill: [MNL, PYL, "#FFFFFF"][i] }).g);
        return (t) => { popPut(A, t, C3, 254, 542); popPut(B, t, D2, 410, 542); popPut(C, t, B1, BX * 4, 542); };
      });
    },
  };

  SC.apprentice = {
    dur: 15, still: 14.4,
    build(svg, api) {
      const L = { photo: "your photo", ad: "your ad", train: "may be used to train" };
      const A0 = 0.2, A1 = 1.1, S0 = 2.4, S1 = 2.9, U0 = 2.9, U1 = 3.3, B0 = 3.5, B1 = 5.7, G0 = 6, G1 = 6.7, X0 = 7.8, X1 = 8.7, H0 = 8.6, H1 = 9.2, H2 = 10, T0 = 10.4, T1 = 12.2, R0 = 12.3, R1 = 13, DK = 96, F = 143, AX3 = [127, 155, 183];
      const photo = (K, x, y) => { x = Math.round(x); y = Math.round(y); box2(K, x - 10, y, 21, 17, "#FFFFFF"); K.R(x - 8, y + 2, 17, 12, "#D9ECFF"); K.R(x - 8, y + 12, 17, 2, "#F2DDBD"); teapot(K, x, y + 12, 0.42, 1); }, box2 = (K, x, y, w, h, c) => K.box(x, y, w, h, c);
      /* the ad: the teapot, big and bright, seen as far down as it is painted */
      const poster = (K, x, foot, k) => { x = Math.round(x); foot = Math.round(foot); K.box(x - 14, foot - 36, 29, 36, "#FFFFFF"); if (k <= 0) return; const Q = clip(K, x - 13, foot - 35, x + 14, foot - 35 + Math.round(34 * k)); Q.R(x - 13, foot - 35, 27, 34, "#FFE08C"); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, b = a + 0.26; poly(Q, [[x, foot - 17], [x + Math.cos(a) * 26, foot - 17 + Math.sin(a) * 26], [x + Math.cos(b) * 26, foot - 17 + Math.sin(b) * 26]], "#FFF3C9", null); } Q.R(x - 13, foot - 8, 27, 7, "#8FC3F7"); teapot(Q, x + 1, foot - 7, 0.82, 1); [[-9, -31], [9, -30], [-10, -13]].forEach(([a, b]) => { Q.R(x + a, foot + b - 1, 1, 3, "#FFFFFF"); Q.R(x + a - 1, foot + b, 3, 1, "#FFFFFF"); }); };
      return pxStage(svg, api, (K, t) => {
        const { R, P, box, rbox } = K; hall(K, SW, 150, 108, "#F4F0FF", "#FFFEFB", "#E6DEF9"); pane(K, 46, 8, 38, 30); R(43, 38, 44, 3, "#DDB98D");
        /* a line along the wall, where a photo can hang */
        R(100, 20, 100, 1, "#8E949E"); box(98, 17, 4, 6, "#8E949E");
        /* the three easels at the back, and what stands on them */
        const pk = AX3.map((_, i) => mov(t, T0 + i * 0.25, T1 - 0.4 + i * 0.2));
        AX3.forEach((x, i) => { seg1(K, [x - 7, 66], [x - 11, 120], OUTL, 3); seg1(K, [x + 7, 66], [x + 11, 120], OUTL, 3); seg1(K, [x - 7, 66], [x - 11, 120], "#C29468", 1); seg1(K, [x + 7, 66], [x + 11, 120], "#C29468", 1); box(x - 13, 47, 27, 25, "#FFFFFF"); box(x - 14, 72, 29, 3, "#C29468");
          if (pk[i] > 0) { const Q = clip(K, x - 12, 48, x + 13, 48 + Math.round(23 * pk[i])); if (i === 0) { ell(Q, x - 1, 62, 8, 6, OUTL); ell(Q, x - 1, 62, 7, 5, MNT); seg1(Q, [x + 5, 60], [x + 11, 61], OUTL, 3); seg1(Q, [x + 5, 60], [x + 10, 61], MNT, 1); Q.R(x - 4, 53, 5, 3, OUTL); Q.R(x - 3, 54, 3, 1, MNL); } else if (i === 1) { ell(Q, x, 62, 8, 6, OUTL); ell(Q, x, 62, 7, 5, MNT); seg1(Q, [x + 6, 63], [x + 11, 54], OUTL, 4); seg1(Q, [x + 6, 63], [x + 11, 55], MNT, 2); seg1(Q, [x - 7, 59], [x - 11, 61], OUTL, 2); seg1(Q, [x - 11, 61], [x - 7, 65], OUTL, 2); ell(Q, x, 56, 5, 2, OUTL); ell(Q, x, 56, 4, 1, MNL); Q.R(x + 1, 52, 2, 2, OUTL); } else { Q.R(x - 12, 48, 25, 23, "#EAF4FF"); Q.R(x - 12, 67, 25, 4, "#F2DDBD"); teapot(Q, x, 68, 0.62, 1); } } });
        AX3.forEach((x, i) => { const f = 107, look2 = t > H2 - 0.6 && t < T0, dr = t > T0 && t < T1 + i * 0.2, C = [YE, SK, LI][i]; R(x - 10, 121, 21, 2, SHD); [x - 8, x + 5].forEach((q) => box(q, f + 3, 4, 12, "#A37853")); box(x - 5, f + 8, 11, 3, "#C29468"); box(x - 10, f, 21, 4, "#DDB98D"); const b = dr ? [x + Math.round(Math.sin(t * 7 + i) * 7), Math.round(lerp(52, 68, pk[i])) + 6] : [x + 11, 88]; if (dr || t > T0) { const tip = [b[0], b[1] - 5]; seg1(K, b, tip, "#83603F", 2); R(tip[0] - 1, tip[1] - 2, 3, 3, MND); } mini(K, x, f, C, { d: t < H1 ? -2 : 0, up: look2 || dr ? 1 : 0, happy: t > T1 + 0.4, aR: dr || t > T0 ? b : undefined }); });
        /* the master painter behind the counter */
        const n = "phyllis", mx = 74, my = 46, look3 = t < S0 ? -1 : t < U0 ? 1 : t < X1 ? -1 : 1; fig(K, n, mx, my, look3, 0); smile(K, n, mx, my); ell(K, mx + 17, my + 1, 17, 5, OUTL); ell(K, mx + 17, my + 1, 16, 4, "#B69CFF"); ell(K, mx + 14, my - 1, 9, 2, "#CDB8FF"); R(mx + 20, my - 7, 2, 4, OUTL);
        /* the poster on its stand, then the counter in front */
        const gv = mov(t, G0, G1), px = t < X0 ? lerp(-42, 4, mov(t, A0, A1)) : t < R0 ? lerp(4, -56, mov(t, X0, X1)) : lerp(-50, 3, mov(t, R0, R1)), wk = (t > A0 && t < A1) || (t > X0 && t < X1) || (t > R0 && t < R1), hop = t > G1 && t < X0 ? Math.round(Math.abs(Math.sin((t - G1) * 6)) * 3) : 0, py = 79 - hop - (wk ? Math.floor(t * 7) % 2 : 0);
        const pk2 = mov(t, B0, B1), up = mov(t, U0, U1); if (t > U0 && gv <= 0) { const Q = clip(K, 0, 0, 200, DK); poster(Q, 58, lerp(DK + 38, DK, up), pk2); }
        R(42, F, 74, 2, SHD); box(42, DK + 4, 72, F - DK - 4, "#F6E2C2"); for (let x = 50; x < 114; x += 16) R(x, DK + 6, 1, F - DK - 7, "#E6CDA2"); box(38, DK, 80, 5, "#DDB98D"); R(39, DK + 1, 78, 1, "#F2DDBD"); [[81, MNT], [87, "#FFCA54"]].forEach(([x, c]) => { box(x - 3, DK - 6, 6, 7, c); });
        /* the photo: over the counter, to the painter's side, then along the line to the back */
        const inn = mov(t, A1, A1 + 0.4), sl = mov(t, S0, S1), li = mov(t, H0, H1), al = mov(t, H1 + 0.1, H2), ph = [lerp(lerp(lerp(lerp(px + 45, 58, inn), 107, sl), 116, li), 155, al), lerp(lerp(lerp(86, DK - 16, inn), DK - 16 + Math.sin(sl * Math.PI) * 6, sl), 22, li)]; if (t > A0) { if (li >= 1) box(ph[0] - 1, 18, 4, 6, "#6C8EF5"); photo(K, ph[0], ph[1]); } const lean = t > S0 && t < H0 - 0.4;
        /* the painter's hands */
        const SL = [mx + 5, my + 45], SR = [mx + 31, my + 45]; let hl = [mx - 1, DK - 1], hr = [mx + 20, DK - 1];
        if (t > B0 - 0.4 && t < G0) { const a = mov(t, B0 - 0.4, B0), c = [58 + Math.sin(t * 9) * 10, lerp(DK - 33, DK - 5, pk2)], z = mov(t, B1, B1 + 0.2); hl = [lerp(lerp(mx - 1, c[0] + 8, a), mx - 1, z), lerp(lerp(DK - 1, c[1] + 3, a), DK - 1, z)]; if (a > 0.3 && z <= 0) { seg1(K, [hl[0] - 2, hl[1]], [c[0], c[1]], "#83603F", 2); pxDisc(K, Math.round(c[0]), Math.round(c[1]), 2, OUTL); pxDisc(K, Math.round(c[0]), Math.round(c[1]), 1, MNT); } }
        armW(K, n, SL, hl); const up2 = mov(t, H0 - 0.4, H0) * (1 - mov(t, H1 + 0.1, H1 + 0.6)); if (t > S0 && t < S1 + 0.3) armW(K, n, SR, [lerp(mx + 20, ph[0] - 2, 1 - mov(t, S1, S1 + 0.3)), lerp(DK - 1, ph[1] + 13, 1 - mov(t, S1, S1 + 0.3))]); else if (up2 > 0) { const h = [lerp(mx + 20, ph[0] - (al > 0 ? ph[0] - 116 : 0), up2), lerp(DK - 1, ph[1] + 16, up2)]; arm2(K, n, SR, [lerp(mx + 31, 119, up2), lerp(DK - 4, 74, up2)], h); } else armW(K, n, SR, hr); if (lean) photo(K, ph[0], ph[1]);
        /* the person: brings the photo, gets the ad, leaves, looks round the door again */
        const x = Math.round(px), sur = t > R1; fig(K, WHO, x, py, 1, sur ? 1 : 0); if (!sur) smile(K, WHO, x, py); else { R(x + 11, py + 25, 14, 6, tint(WHO, 8, 10)); R(x + 15, py + 25, 6, 5, "#9E5650"); R(x + 16, py + 26, 4, 3, "#4B3238"); }
        const W2 = [x + 31, py + 45]; armW(K, WHO, [x + 5, py + 45], [x, py + 55]);
        if (gv > 0) { const c = [lerp(58, x + 28, gv), lerp(DK, py + 69, gv)]; poster(K, c[0], c[1], 1); armW(K, WHO, W2, [lerp(x + 40, c[0] + 12, gv), lerp(py + 52, c[1] - 24, gv)]); } else if (t < A1 + 0.5) { armW(K, WHO, W2, [lerp(ph[0] - 11, x + 37, mov(t, A1 + 0.4, A1 + 0.5)), ph[1] + 12]); } else armW(K, WHO, W2, [x + 37, py + 55]);
        /* the doorpost */
        box(-2, 40, 6, 106, "#DDB98D"); R(1, 41, 1, 104, "#F2DDBD"); PXY = [ph[0], sl];
      }, (g) => {
        const A = mpl(g, L.photo, { size: 18, fill: "#FFFFFF" }).g, B = mpl(g, L.ad, { size: 19, fill: PYL }).g, C = mpl(g, L.train, { size: 19, fill: "#E6DEFF" }).g;
        const out = (n, t, a, b, x, y) => { const k = pop(t, a) * (1 - mov(t, b, b + 0.25)); see(n, k > 0.05 ? 1 : 0); put(n, x, y, k || 0.01, k || 0.01); };
        return (t) => { if (t < 9.9) out(A, t, A1 + 0.5, H0 - 0.5, lerp(232, 392, PXY[1]), 436); else popPut(A, t, H2 + 0.05, 508, 122); if (t < R0) out(B, t, G1, X0 - 0.2, 246, 528); else popPut(B, t, R1 + 0.1, 246, 528); popPut(C, t, T0 + 0.3, 620, 34); };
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
