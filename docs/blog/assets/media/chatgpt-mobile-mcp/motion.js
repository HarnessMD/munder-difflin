/* Bright coded scenes for "ChatGPT mobile and MCP". Vanilla JS, no library.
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
  const treeV = (K, x, f, h, s = 1) => { K.rbox(x - 2, f - h * 0.5, 5, Math.round(h * 0.5), "#C9A777"); const E = [[-9, 3, 7, 6], [9, 3, 7, 6], [-5, -5, 7, 6], [6, -6, 7, 6], [0, 0, 9, 7]].map(([a, b, p, q]) => [x + a * s, f - h * 0.62 + b * s, Math.round(p * s), Math.round(q * s)]); lump(K, E, "#7FD8AE"); E.slice(2, 4).forEach(([a, b]) => K.R(Math.round(a) - 3, Math.round(b) - 3, 4, 1, "#BFF0D8")); };
  const ladder = (K, a, b, w = 6) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], v = [-u[1] * w, u[0] * w]; for (let i = 7; i < d - 3; i += 10) { const p = [a[0] + u[0] * i, a[1] + u[1] * i]; seg1(K, [p[0] - v[0], p[1] - v[1]], [p[0] + v[0], p[1] + v[1]], OUTL, 4); seg1(K, [p[0] - v[0], p[1] - v[1]], [p[0] + v[0], p[1] + v[1]], "#F6DFB8", 2); } [-1, 1].forEach((s) => { const p = [a[0] + v[0] * s, a[1] + v[1] * s], q = [b[0] + v[0] * s, b[1] + v[1] * s]; seg1(K, p, q, OUTL, 5); seg1(K, p, q, "#EBCFA3", 3); }); };
  const bodyR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 30, y, x + 30, y + 60), x, y + Math.round(21 * s), s, C, { na: 1, ...o })); };
  const headR = (K, n, a, s, C, o = {}) => { const x = Math.round(n[0]), y = Math.round(n[1]); spinB(K, x, y, a, (Q) => botS(clip(Q, x - 40, y - 60, x + 40, y + Math.round(2 * s)), x, y + Math.round(20 * s), s, C, { na: 1, ...o })); };
  const birdK = (K, x, f, s, c, w, k = 1, o = {}) => { x = Math.round(x); f = Math.round(f); const r = (v) => Math.round(v * s), { fly, happy = 0, up = 0, hd = [0, 0], hop = 0, tw = 0 } = o, by = f - r(10) - hop, hx = x + k * r(7) + Math.round(hd[0]), hy = f - r(17) - hop + Math.round(hd[1]);
    if (fly === undefined) [-2, 3].forEach((a) => { const q = x + r(a); K.R(q - 1, f - r(5) - hop, Math.max(1, r(1)) + 1, r(5), "#C9A24B"); K.R(q - 1 + (k < 0 ? -Math.max(1, r(2)) : 0), f - 1 - hop, Math.max(1, r(1)) + 1 + Math.max(1, r(2)), Math.max(1, r(0.7)), "#C9A24B"); });
    poly(K, [[x - k * r(5), by - r(3)], [x - k * r(15), by - r(6 + tw)], [x - k * r(16), by - r(2 + tw)], [x - k * r(5), by + r(3)]], w);
    const far = Math.hypot(hd[0], hd[1]) > 3, nk = far ? [[x + k * r(6), by - r(2)], [hx - k * r(1), hy + r(1)]] : null; if (nk) seg1(K, nk[0], nk[1], OUTL, r(6) + 2);
    lump(K, [[x, by, r(8), r(6)], [hx, hy, r(5), r(5)]], c); if (nk) seg1(K, nk[0], nk[1], c, r(6)); else ell(K, x + k * r(5), by - r(4), r(4), r(4), c); ell(K, x + k * r(2), by + r(3), r(5), Math.max(1, r(2)), "#FFFFFF");
    if (fly !== undefined) poly(K, [[x + k * r(4), by - r(2)], [x + k * r(1), by - r(2) - r(11) * fly], [x - k * r(8), by - r(2) - r(14) * fly], [x - k * r(6), by - r(1)]], w); else lump(K, [[x - k * r(2), by - r(1), r(5), r(3)]], w);
    poly(K, [[hx + k * r(4), hy - r(1.4)], [hx + k * r(9), hy + r(1)], [hx + k * r(4), hy + r(2.4)]], YLW);
    const ex = hx + k * r(1.6), ew = Math.max(2, r(1.6)); if (happy) { K.R(ex - r(1), hy - r(1), ew + 1, 1, OUTL); K.P(ex - r(1) - 1, hy - r(1) + 1, OUTL); K.P(ex - r(1) + ew + 1, hy - r(1) + 1, OUTL); } else { K.R(ex - (k < 0 ? 1 : 0), hy - r(1.4) - up, ew, ew + (s > 1 ? 1 : 0), OUTL); if (s > 1) K.P(ex, hy - r(1.4) - up, "#FFFFFF"); } };
  wear("kelY", "kelly", { 14: "#FFDF7A", 15: "#FFF0B8", 16: "#DDBF3A" });
  wear("oscL", "oscar", { 11: "#CDB8FF", 12: "#A58BEF" });
  /* a wheel; a its turn */
  const whee = (K, x, y, r, a, c = "#FFFFFF") => { x = Math.round(x); y = Math.round(y); pxDisc(K, x, y, r, OUTL); pxDisc(K, x, y, r - 2, "#C9CFDC"); pxDisc(K, x, y, Math.max(1, r - 4), c); for (let i = 0; i < 3; i++) { const z = a + (i * Math.PI * 2) / 3; K.P(Math.round(x + Math.cos(z) * (r - 3)), Math.round(y + Math.sin(z) * (r - 3)), OUTL); } };
  /* small sound lines round a point */
  const burst = (K, x, y, r, c = "#6C8EF5", D = [[-1, -1], [1, -1], [-1, 1], [1, 1]]) => D.forEach(([a, b]) => seg1(K, [x + a * r, y + b * r], [x + a * (r + 4), y + b * (r + 4)], c, 2));
  const phonP = (K, x, y, w = 14, h = 24) => { x = Math.round(x - w / 2); y = Math.round(y - h / 2); K.rbox(x, y, w, h, "#FFFFFF"); K.vgrad(x + 2, y + 3, w - 4, h - 7, "#CFE4FB", "#F4FBFF", 4); K.R(x + Math.floor(w / 2) - 1, y + h - 3, 3, 1, "#A9B4C8"); K.R(x + 3, y + 5, 2, 5, "#FFFFFF"); };
  const rowB = (K, x, y, part) => { x = Math.round(x); y = Math.round(y); if (!part) { poly(K, [[x - 28, y - 13], [x - 8, y - 16], [x + 14, y - 17], [x + 31, y - 20], [x + 16, y - 8], [x - 20, y - 6]], "#5FC296"); [[-20, 11], [3, 12]].forEach(([a, w]) => { K.rbox(x + a, y - 13, w, 4, "#EBCFA3"); }); seg1(K, [x - 12, y - 15], [x + 21, y - 10], OUTL, 3); seg1(K, [x - 12, y - 15], [x + 21, y - 10], "#D6B98A", 1); return; }
    poly(K, [[x - 28, y - 13], [x - 14, y - 9], [x + 10, y - 10], [x + 31, y - 20], [x + 26, y - 5], [x + 20, y + 3], [x - 20, y + 3], [x - 26, y - 4]], MNT); seg1(K, [x - 26, y - 10], [x - 14, y - 7], "#FFFFFF", 1); seg1(K, [x - 14, y - 7], [x + 10, y - 8], "#FFFFFF", 1); seg1(K, [x + 10, y - 8], [x + 28, y - 16], "#FFFFFF", 1); seg1(K, [x - 22, y - 2], [x + 22, y - 2], MND, 1); };
  const LNB = "#8E9BB3";
  const beam = (K, n, x, y) => { K.R(x + 10, y + 24, 16, 8, tint(n, 8, 10)); K.R(x + 11, y + 25, 14, 1, "#9E5650"); K.R(x + 12, y + 26, 12, 2, "#FFFFFF"); K.R(x + 12, y + 28, 12, 1, "#9E5650"); K.R(x + 14, y + 29, 8, 1, "#9E5650"); K.R(x + 9, y + 24, 2, 1, "#9E5650"); K.R(x + 25, y + 24, 2, 1, "#9E5650"); };
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 1,
    build(svg) {
      return pxHero16(svg, "ChatGPT mobile and MCP", (K, t) => {
        const { R, rbox } = K, w = (2 * Math.PI * t) / 4, sw = Math.sin(w), LN = "#B9C3D6";
        /* the sunny square */
        K.vgrad(0, 0, 320, 98, "#BFE6FF", "#F6FCFF", 7); sunC(K, 30, 24, 11); cloudS(K, 66 + Math.round(sw * 1.5), 40); cloudS(K, 226, 18); cloudS(K, 292 + Math.round(sw), 34);
        const front = (x, y, W, c, r, n) => { rbox(x, y, W, 101 - y, c, LN); poly(K, [[x - 4, y], [x + 7, y - 11], [x + W - 7, y - 11], [x + W + 4, y]], r, LN); for (let i = 0; i < n; i++) { const a = x + Math.round(((i + 0.5) * W) / n) - 6; rbox(a, y + 7, 13, 14, "#FFFFFF", LN); R(a + 2, y + 9, 9, 10, "#DDF0FD"); R(a + 6, y + 8, 1, 12, "#FFFFFF"); } };
        front(-8, 72, 52, "#EFEAFF", "#D9CCFF", 3); front(46, 76, 42, "#FFF8DC", "#FFEFB0", 2); front(178, 74, 46, "#FFF8DC", "#FFEFB0", 2); front(226, 70, 50, "#EFEAFF", "#D9CCFF", 3); front(278, 74, 50, "#E8F3FE", "#C6DFF8", 3);
        R(0, 101, 320, 80, "#F5EFE1"); R(0, 101, 320, 1, "#D8CDB4"); [108, 117, 128, 141, 156, 172].forEach((y, j) => { R(0, y, 320, 1, "#E9DFC9"); for (let x = (j % 2) * 16 - 8; x < 320; x += 26 + j * 5) R(x, y, 1, [9, 11, 13, 15, 16, 10][j], "#E9DFC9"); }); treeV(K, 14, 116, 40, 1.1);
        /* the phone, as tall as a house and smooth all round */
        { const x = 69, y = 5, W = 80, H = 137; ell(K, x + 42, y + H + 1, 54, 3, "#DDD2B8"); R(x + 4, y, W - 8, H, OUTL); R(x, y + 4, W, H - 8, OUTL); R(x + 1, y + 2, W - 2, H - 4, OUTL); R(x + 2, y + 1, W - 4, H - 2, OUTL); R(x + 4, y + 1, W - 8, H - 2, "#FFFFFF"); R(x + 1, y + 4, W - 2, H - 8, "#FFFFFF"); R(x + 2, y + 2, W - 4, H - 4, "#FFFFFF"); R(x + W - 4, y + 4, 2, H - 8, "#DDE4EE"); rbox(x + 6, y + 8, W - 13, H - 16, "#BFE0FB", LN); K.vgrad(x + 7, y + 9, W - 15, H - 18, "#A9D4F9", "#E8F5FF", 8); const D = clip(K, x + 7, y + 9, x + W - 8, y + H - 9); poly(D, [[x + 4, y + 62], [x + 44, y + 2], [x + 60, y + 2], [x + 4, y + 86]], "#D6ECFE", null); poly(D, [[x + 4, y + 96], [x + 66, y + 2], [x + 71, y + 2], [x + 4, y + 104]], "#D6ECFE", null); }
        /* the ladder it tried before */
        ladder(K, [41, 138], [67, 34], 7);
        /* the table with the laptop that has a letter slot */
        { const f = 112; [[254, 0], [306, 0]].forEach(([x]) => { seg1(K, [x, f], [x + (x < 280 ? -4 : 4), 142], OUTL, 4); seg1(K, [x, f], [x + (x < 280 ? -4 : 4), 142], "#FFFFFF", 2); }); rbox(236, f - 1, 92, 5, "#FFFFFF"); R(237, f, 90, 1, "#DDE4EE");
          const x = 264, y = 62; rbox(x, y, 48, 38, "#E3E9F4"); rbox(x + 3, y + 3, 42, 32, "#FFFFFF", LN); K.vgrad(x + 4, y + 4, 40, 30, "#DCEEFF", "#F7FBFF", 5); poly(K, [[x, y + 38], [x + 47, y + 38], [x + 54, y + 48], [x - 6, y + 48]], "#D5DCE9"); poly(K, [[x + 5, y + 40], [x + 43, y + 40], [x + 45, y + 44], [x + 3, y + 44]], "#FFFFFF", null); R(x - 6, y + 48, 61, 2, OUTL);
          const fl = Math.round(Math.sin(w) * 0.6); rbox(x + 7, y + 17, 34, 11, "#8E9BB3"); rbox(x + 10, y + 20, 28, 5, OUTL, OUTL); poly(K, [[x + 9, y + 19], [x + 39, y + 19], [x + 42, y + 8 + fl], [x + 6, y + 8 + fl]], "#FFE98F"); R(x + 9, y + 10 + fl, 30, 1, "#FFFFFF"); R(x + 21, y + 14, 7, 1, YLD);
          /* the cat holds the flap open */
          const cx = 250; cat(K, cx, f - 1, 0.62, { d: -1, eyes: 2, tail: Math.round(sw * 1.5) }); const h = [x + 8, y + 11 + fl]; seg1(K, [cx + 8, f - 14], h, OUTL, 7); seg1(K, [cx + 8, f - 14], h, CATC.b, 5); pxDisc(K, h[0], h[1], 4, OUTL); pxDisc(K, h[0], h[1], 3, CATC.w); }
        /* the agent on its bucket */
        { const s = 0.92, x = 162, f = 121, b = Math.round(Math.sin(w * 2) * 0.8), nk = [x, f - 20]; ell(K, x + 1, 142, 17, 2, "#DDD2B8"); poly(K, [[x - 9, 126], [x + 9, 126], [x + 13, 141], [x - 13, 141]], "#8FAAF8"); R(x - 9, 128, 19, 1, "#C9D6FF"); rbox(x - 10, 123, 21, 4, "#C9D6FF"); R(x - 11, 138, 23, 1, "#6C8EF5"); { const p = spline([[x - 12, 139], [x - 17, 133], [x - 12, 128]]); p.forEach((q) => R(Math.round(q[0]), Math.round(q[1]), 1, 1, OUTL)); }
          /* tiptoes */
          [-7, 3].forEach((a) => { rbox(x + a, 113, 6, 9, SK.c); rbox(x + a - 1, 120, 7, 3, SK.c); });
          bodyR(clip(K, 0, 0, 320, 117), nk, 0, s, SK, {});
          /* the parcel, three times its own size */
          { const c = [207, 64 + b], W = 54, H = 48, X = c[0] - 27, Y = c[1] - 24; rbox(X, Y, W, H, "#EBCFA3"); R(X + 1, Y + 1, W - 2, 2, "#FBE9C6"); R(X + W - 6, Y + 3, 5, H - 4, "#DDBD8C"); R(X + 23, Y + 1, 8, H - 2, "#CDB8FF"); R(X + 1, Y + 19, W - 2, 8, "#CDB8FF"); R(X + 23, Y + 19, 8, 8, "#B69CFF"); [[22, 1], [31, 1]].forEach(([a]) => R(X + a, Y + 1, 1, H - 2, "#8F72E0")); R(X + 1, Y + 18, W - 2, 1, "#8F72E0"); R(X + 1, Y + 27, W - 2, 1, "#8F72E0"); rbox(X + 5, Y + 32, 14, 10, "#FFFFFF"); barsT(K, X + 7, Y + 34, 10, 2); [-1, 1].forEach((k) => { ell(K, X + 27 + k * 7, Y - 3, 7, 4, OUTL); ell(K, X + 27 + k * 7, Y - 3, 6, 3, "#CDB8FF"); ell(K, X + 27 + k * 7, Y - 3, 2, 1, "#8F72E0"); }); rbox(X + 25, Y - 5, 5, 6, "#B69CFF"); const h = [X + 20, Y + H + 2]; armB(K, x, f, s, 1, [x + 21, f - 8], h, SK); }
          headR(K, nk, -0.16, s, SK, { d: -2, up: 1 });
          /* the cap */
          { const q = turn2([nk[0] - 3.6, nk[1] - 21.5], -0.16), P = (...l) => l.map(([a, c]) => q(a, c)); poly(K, P([-12, 1], [12, 1], [11, -7], [6, -10], [-6, -10], [-11, -7]), "#6C8EF5"); poly(K, P([-9, -7], [4, -8], [4, -6], [-9, -5]), "#A9BDFA", null); poly(K, P([-18, 3], [-10, 1], [8, 1], [8, 4], [-16, 5]), "#4E6FD0"); const m = q(-2, -3); pxDisc(K, Math.round(m[0]), Math.round(m[1]), 2, YLW); }
          /* the hand on the edge */
          armB(K, x, f, s, -1, [142, 96], [148, 66 + Math.round(sw * 4)], SK); }
      }, () => () => {});
    },
  };
  SC.towbar = {
    dur: 25.4, still: 22.8,
    build(svg, api) {
      const GR = 132, CO = SK, AZ = 0.82, CX = 42, AH = 101;
      const IN1 = 2.6, L1 = 3, L2 = 4.5, L3 = 6.1, L4 = 8, LC = 8.2, LC1 = 9.6, TI = 10, TI1 = 11.8, GO = 12.6, GO1 = 14.4, CR = 16.6, CR1 = 18.6, CK = 18.9, JP = 19.6, JP1 = 20.7, WV = 21;
      const TH = [88, 121], SC0 = 143, CAR = 144;
      const agent = (t) => kfE(t, [[0, -23, 138], [IN1, AH, 138], [L1, AH, 138], [L1 + 0.6, 119, 141], [L2, 119, 141], [L2 + 0.5, 140, 142], [L3, 140, 142], [L3 + 0.6, 178, 141], [L4, 178, 141], [LC, 178, 141], [LC1 - 0.5, 102, 114], [CR + 0.6, 102, 114], [CR + 1.1, 96, 114], [40, 96, 114]]);
      const sneak = (K, x, f, o = {}) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 4, f - 5, 9, 5, "#FFFFFF"); K.R(x - 3, f - 2, 7, 1, "#CDB8FF"); if (!o.no) { K.R(x - 1, f - 5, 2, 1, "#8F72E0"); K.R(x, f - 4, 2, 1, "#8F72E0"); } };
      const caravan = (K, x, f, t, o = {}) => { const { R, rbox } = K, on = o.on || Math.floor(t * 2.6) % 2; x = Math.round(x); f = Math.round(f); const c = x - 1, y = f - 34;
        seg1(K, [x + 32, f - 9], [x + 42, f - 11], OUTL, 4); seg1(K, [x + 32, f - 9], [x + 42, f - 11], "#C9CFDC", 2); pxDisc(K, x + 43, f - 11, 3, OUTL); pxDisc(K, x + 43, f - 11, 2, "#C9CFDC");
        R(c, f - 67, 2, 5, OUTL); if (on) { pxDisc(K, c + 1, f - 69, 6, "#DDF7EA"); } pxDisc(K, c + 1, f - 69, 4, OUTL); pxDisc(K, c + 1, f - 69, 3, on ? "#7FD8AE" : "#EEF2F8"); if (on) R(c, f - 71, 1, 2, "#FFFFFF");
        { const p = []; for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, c = Math.cos(a), n = Math.sin(a); p.push([x + 38.4 * Math.sign(c) * Math.pow(Math.abs(c), 0.74), y + 29.4 * Math.sign(n) * Math.pow(Math.abs(n), 0.74)]); } poly(K, p, "#FFFFFF"); } for (let j = -28; j <= 27; j++) { const u = Math.abs(j) / 29, q = Math.round(37 * Math.pow(Math.max(0, 1 - Math.pow(u, 2.7)), 1 / 2.7)); R(x - q, y + j, q * 2 + 1, 1, j > 6 && j < 21 ? "#FFFFFF" : j >= 21 ? "#E6DEFF" : "#FFFFFF"); if (j > -24 && j < 18) R(x - q + 2, y + j, 1, 1, "#E3E9F4"); } R(x - 34, y + 4, 69, 2, "#CDB8FF");
        rbox(x - 15, y - 21, 31, 21, o.open ? "#EAF6FF" : "#CFE9FD"); if (o.in) o.in(clip(K, x - 14, y - 20, x + 15, y - 1), x, y); poly(K, [[x - 14, y - 20], [x - 5, y - 20], [x - 11, y - 2], [x - 14, y - 2]], "#CDB8FF", null); poly(K, [[x + 14, y - 20], [x + 5, y - 20], [x + 11, y - 2], [x + 14, y - 2]], "#CDB8FF", null); [x - 14, x + 13].forEach((a) => R(a, y - 20, 2, 19, "#A58BEF")); R(x - 14, y - 20, 29, 2, "#E6DEFF"); rbox(x - 17, y - 1, 35, 3, "#FFFFFF");
        whee(K, x - 3, f - 7, 8, o.a || 0, "#FFFFFF"); };
      const scoot = (K, x, f, t, o = {}) => { const { R, rbox } = K, a = o.a || 0; x = Math.round(x); f = Math.round(f) - (o.hop || 0); const L = "#B69CFF", LL = "#E6DEFF", D = "#8F72E0"; whee(K, x - 17, f - 6, 7, a); whee(K, x + 18, f - 6, 7, a);
        seg1(K, [x + 18, f - 7], [x + 12, f - 32], OUTL, 5); seg1(K, [x + 18, f - 7], [x + 12, f - 32], "#C9CFDC", 3);
        poly(K, [[x - 26, f - 11], [x - 24, f - 21], [x - 6, f - 21], [x - 2, f - 10], [x + 8, f - 9], [x + 10, f - 5], [x - 8, f - 5], [x - 12, f - 12], [x - 22, f - 12]], L); R(x - 22, f - 20, 14, 1, LL); rbox(x - 25, f - 26, 21, 6, "#FFFFFF"); R(x - 24, f - 22, 19, 1, "#DDE4EE");
        poly(K, [[x + 8, f - 6], [x + 5, f - 24], [x + 9, f - 30], [x + 15, f - 29], [x + 14, f - 14]], L); R(x + 9, f - 28, 2, 12, LL); if (o.box) { rbox(x + 5, f - 25, 9, 9, "#4B4E60"); poly(K, [[x + 5, f - 16], [x + 14, f - 16], [x + 11, f - 11], [x + 1, f - 11]], LL); } else { rbox(x + 5, f - 25, 9, 9, D === "" ? D : "#CDB8FF"); R(x + 8, f - 23, 3, 1, "#FFFFFF"); }
        seg1(K, [x + 12, f - 33], [x + 5, f - 36], OUTL, 4); seg1(K, [x + 12, f - 33], [x + 5, f - 36], "#4B4E60", 2); pxDisc(K, x + 16, f - 33, 4, OUTL); pxDisc(K, x + 16, f - 33, 3, YLL); R(x + 11, f - 40, 1, 7, OUTL); lump(K, [[x + 10, f - 42, 4, 3]], "#DDF0FD"); R(x - 27, f - 16, 2, 3, "#F7C6DD"); return [x - 26, f - 14]; };
      const carT = (K, x, f, t, a) => { const { R, rbox } = K, M = "#8FDBB8", ML = "#DDF7EA"; x = Math.round(x); f = Math.round(f); seg1(K, [x - 36, f - 10], [x - 47, f - 10], OUTL, 4); seg1(K, [x - 36, f - 10], [x - 47, f - 10], "#8E9BB3", 2); pxDisc(K, x - 48, f - 12, 3, OUTL); pxDisc(K, x - 48, f - 12, 2, "#C9CFDC");
        poly(K, [[x - 24, f - 21], [x - 17, f - 38], [x - 13, f - 40], [x + 9, f - 40], [x + 14, f - 38], [x + 22, f - 21]], M); poly(K, [[x - 19, f - 22], [x - 14, f - 36], [x - 3, f - 36], [x - 3, f - 22]], "#DDF0FD"); poly(K, [[x + 1, f - 22], [x + 1, f - 36], [x + 9, f - 36], [x + 17, f - 22]], "#DDF0FD"); R(x - 11, f - 33, 2, 7, "#FFFFFF"); R(x + 4, f - 33, 2, 7, "#FFFFFF");
        for (let j = 0; j < 15; j++) { const q = [3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1][j]; R(x - 37 + q, f - 21 + j, 78 - q * 2, 1, OUTL); if (j && j < 14) R(x - 36 + q, f - 21 + j, 76 - q * 2, 1, j < 3 ? ML : M); } R(x - 1, f - 20, 1, 12, "#5FC296"); R(x + 4, f - 17, 5, 1, "#5FC296"); R(x - 14, f - 17, 5, 1, "#5FC296"); pxDisc(K, x + 38, f - 15, 3, OUTL); pxDisc(K, x + 38, f - 15, 2, YLL); rbox(x - 38, f - 18, 4, 6, "#F7C6DD"); rbox(x + 30, f - 9, 13, 4, "#FFFFFF"); rbox(x - 40, f - 9, 13, 4, "#FFFFFF"); whee(K, x - 21, f - 7, 8, a); whee(K, x + 22, f - 7, 8, a); };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K;
        /* country road */
        K.vgrad(0, 0, 200, 84, "#BFE6FF", "#F6FCFF", 7); sunC(K, 176, 20, 10); cloudS(K, 30 + Math.round(t * 0.4), 18); cloudS(K, 112 + Math.round(t * 0.4), 28); [[30, 70, 18], [120, 80, 13], [196, 50, 20]].forEach(([x, a, b]) => ell(K, x, 86, a, b, "#D5F2DF")); R(0, 84, 200, 66, "#C6EED2"); R(0, 84, 200, 1, "#A9DDBB"); treeV(K, 108, 98, 34, 0.9); treeV(K, 190, 96, 30, 0.8);
        for (let x = 4; x < 200; x += 18) { rbox(x, 92, 4, 13, "#FFFFFF", "#C3CCDA"); } R(0, 95, 200, 2, "#FFFFFF"); R(0, 97, 200, 1, "#C3CCDA"); R(0, 100, 200, 2, "#FFFFFF"); R(0, 102, 200, 1, "#C3CCDA");
        R(0, 119, 200, 31, "#E3E7EF"); R(0, 119, 200, 1, "#C3CCDA"); R(0, 120, 200, 2, "#F4F6FA"); for (let x = -6; x < 200; x += 26) R(x, 145, 14, 2, "#FFFFFF"); for (let i = 0; i < 14; i++) { const x = (i * 47 + 9) % 200, y = 107 + ((i * 5) % 9); R(x, y, 1, 3, "#A3DAB6"); if (i % 3 === 0) { R(x + 4, y, 1, 4, "#5FC296"); pxDisc(K, x + 4, y - 1, 1, i % 2 ? "#FFDF45" : "#FFFFFF"); } }
        const pull = mov(t, 0, IN1), CV = lerp(-82, CX, pull), hooked = t > CK, bump2 = t > CK && t < CK + 0.4 ? Math.round(Math.sin((t - CK) * 26) * 1.2) : 0;
        /* the shoelace */
        const lace = (p) => { const q = spline(p); q.forEach((v) => R(Math.round(v[0]) - 1, Math.round(v[1]) - 1, 3, 3, OUTL)); q.forEach((v) => R(Math.round(v[0]), Math.round(v[1]), 1, 1, "#EFE9FF")); }, bow = (x, y, z) => { x = Math.round(x); y = Math.round(y); [-1, 1].forEach((k) => { ell(K, x + k * 4 * z, y - 2, Math.round(4 * z), Math.round(2.6 * z), OUTL); ell(K, x + k * 4 * z, y - 2, Math.round(4 * z) - 1, Math.max(1, Math.round(2.6 * z) - 1), "#EFE9FF"); seg1(K, [x, y], [x + k * 4 * z, y + 5 * z], OUTL, 2); }); pxDisc(K, x, y - 1, 2, OUTL); K.P(x, y - 1, "#EFE9FF"); };
        /* the scooter, and later the car */
        const gone = t > GO, sx = SC0 + (gone ? 150 * Math.pow(run1(t, GO, GO1), 1.8) : 0), sa = (sx - SC0) / 7, hop = gone ? Math.round(Math.abs(Math.sin(t * 13)) * 2) : 0; let tail = [sx - 26, 118];
        const A = t < IN1 ? [lerp(-82, CX, pull) + 59, 138] : agent(t), seekB = t > L1 + 0.5 && t < L2, seekU = t > L2 + 0.4 && t < L3, seekG = t > L3 + 0.5 && t < L4 + 0.2, wk = goesK(t, [[0, -23, 138], [IN1, AH, 138], [L1, AH, 138], [L1 + 0.6, 119, 141], [L2, 119, 141], [L2 + 0.5, 140, 142], [L3, 140, 142], [L3 + 0.6, 178, 141], [L4, 178, 141], [LC, 178, 141], [LC1 - 0.5, 102, 114], [CR + 0.6, 102, 114], [CR + 1.1, 96, 114], [40, 96, 114]]);
        const inside = (D, x, y) => { if (t < JP1) return; const u = mov(t, JP1, JP1 + 0.35); mini(D, x - 2, y + 6 + Math.round((1 - u) * 16), CO, { legs: 0, happy: 1, aL: [x - 9, y + 4], aR: [x + 3, y + 4] }); };
        /* the agent: on the verge it is behind the coupling and the lace */
        const BK = t > LC1 - 0.7, walker = () => { const [x, f0] = A, mv = wk && t < LC1, f = f0 - (mv && Math.floor(t * 8) % 2 ? 1 : 0), k = t < LC ? 1 : t < LC1 ? -1 : 1, crouch = seekU ? 7 : 0, take = t > LC1 - 0.4 && t < TI, tie = t > TI && t < TI1, alone = t > GO + 0.4 && t < CR + 0.5, st = ft(t, mv, 8), sw = alone ? Math.sin(t * 7) : 0; ell(K, Math.round(x), Math.round(f0) + 1, 13, 1, "#C9D0DC");
          const d = seekB ? 2 : seekU ? (Math.sin(t * 5) > 0 ? 2 : -2) : seekG ? -2 : take ? 1 : t > GO && t < CR ? 2 : t > CR ? 2 : k * 2, nx = seekB ? 5 : 0; let aL = [x - 13, f - 8], aR = [x + 13, f - 8], eL, eR;
          if (t < IN1 + 0.1) { aL = [x - 15, f - 15]; aR = [x - 12, f - 14]; }
          if (seekB) aR = [x + 12, f - 18]; if (seekU) { aL = [x - 14, f - 3]; aR = [x + 14, f - 3]; } if (seekG) { const g = t > L3 + 1.1 && t < L4 - 0.2 ? 1 : 0; aL = [x - 24 - g * 2 + Math.sin(t * 9) * g * 2, f - 27]; eL = [x - 17, f - 12]; }
          if (take) { const u = run1(t, LC1 - 0.4, TI); aL = [x - 3, f - 5 - u * 16]; aR = [x + 12, f - 7]; } if (tie) { const u = Math.sin(t * 12) * 2; aL = [x - 7 + u, GR - 9]; aR = [x + 6 - u, GR - 9]; if (t < TI + 0.8) { aL = [x - 13, GR - 10]; aR = [x + 13, GR - 12]; } }
          const fy = f + crouch * 0, H = { na: 1, d, up: t > GO1 && t < CR ? 1 : 0, happy: (t > TI1 && t < GO + 0.2) || t > CR1 ? 1 : 0, unsure: (seekB && t > L2 - 0.5) || (seekU && t > L3 - 0.5) || (seekG && t > L4 - 0.7) || alone ? 1 : 0, wide: t > GO + 0.05 && t < GO + 0.6 ? 1 : 0, dy: crouch, hx: nx, step: st };
          botS(K, x, fy, AZ, CO, H); { const ls = st === 1 ? 2 : 0, rs = st === 2 ? 2 : 0; if (alone) { const c = [x - 6 + sw, f - 5]; sneak(K, x - 7 + sw * 1.5, f - 3 + Math.round(Math.abs(sw))); void c; } else sneak(K, x - 5, f - ls, { no: t > LC1 ? 1 : 0 }); sneak(K, x + 5, f - rs); }
          armB(K, x, f, AZ, -1, eL || [(x - 8 + aL[0]) / 2 - 2, (f - 12 + aL[1]) / 2 + 2], aL, CO); armB(K, x, f, AZ, 1, eR || [(x + 8 + aR[0]) / 2 + 2, (f - 12 + aR[1]) / 2 + 2], aR, CO); if (take) { const u = run1(t, LC1 - 0.4, TI); lace([[x - 5, f - 4], [x - 1, f - 4 - u * 8], aL]); } if (t > JP - 0.3) void 0; };
        if (t < JP && BK) walker();
        /* the agent jumps behind the caravan */
        if (t > JP && t < JP1) { const u = run1(t, JP, JP1), p = arcP([96, 114], [50, 118], u, 42); botS(K, p[0], p[1], AZ, CO, { happy: 1, aL: [p[0] - 14, p[1] - 28], aR: [p[0] + 14, p[1] - 28] }); }
        ell(K, Math.round(CV), GR + 1, 38, 2, "#C9D0DC"); caravan(K, CV, GR + bump2 * 0, t, { on: hooked ? 1 : 0, a: (CV - CX) / 8, in: inside, open: t > JP1 ? 1 : 0 });
        if (t > WV) { const a = Math.sin(t * 9) * 3, h = [CV + 20 + a, GR - 56], q = [CV + 6, GR - 39]; seg1(K, q, h, OUTL, 4); seg1(K, q, h, CO.c, 2); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 3, OUTL); pxDisc(K, Math.round(h[0]), Math.round(h[1]), 2, CO.l); }
        if (t < GO1) { ell(K, Math.round(sx), GR + 1, 28, 1, "#C9D0DC"); tail = scoot(K, sx, GR, t, { a: sa, hop, box: t > L3 + 1.1 && t < L4 - 0.1 ? 1 : 0 }); if (gone) [0, 1, 2].forEach((i) => R(Math.round(sx - 40 - i * 7 - (Math.floor(t * 12 + i) % 3) * 3), GR - 24 + i * 7, 9, 1, "#8E9BB3")); }
        if (t > CR - 0.1) { const x = lerp(250, CAR - 9, mov(t, CR, CR1)); ell(K, Math.round(x), GR + 1, 42, 2, "#C9D0DC"); carT(K, x, GR, t, (x - CAR) / 8); if (t > CK && t < CK + 0.5) burst(K, 87, GR - 11, 6, "#8F72E0"); }
        /* the shoelace, tied */
        const HK = [CX + 43, GR - 11];
        if (t > TI && t < GO + 0.05) { const u = mov(t, TI, TI + 0.8); lace([HK, [lerp(HK[0], 101, u), GR - 6], [lerp(HK[0], tail[0], u), lerp(HK[1], tail[1], u)]]); if (t > TI + 1.1) bow(101, GR - 8, Math.min(1, pop(t, TI + 1.1))); }
        if (gone && t < GO1) { const w = Math.sin(t * 17) * 4; lace([tail, [tail[0] - 9, tail[1] + 2 + w], [tail[0] - 18, tail[1] + 1 - w], [tail[0] - 28, tail[1] + 3 + w]]); }
        if (t < JP && !BK) walker();
      }, (g) => { const Q = (s, z = 19) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("your own server"), B = Q("phone app"), C = Q("web"); return (t) => { const cv = lerp(-82, CX, mov(t, 0, IN1)); popQ(A, t, 1.2, cv - 1, GR - 22); const sx = SC0 + (t > GO ? 150 * Math.pow(run1(t, GO, GO1), 1.8) : 0); popQ(B, t, 0.6, sx, 78, GO1 - 0.3); popQ(C, t, CR1 - 0.5, CAR - 14, 82); }; });
    },
  };
  SC.housesitter = {
    dur: 25, still: 14.6,
    build(svg, api) {
      const N = "kelY", X = 31, SQ = 112, F = 138, Y = SQ - 56, SP = 80, G = 142, DT = 106, CP = 105, AX = 143, CB = 163;
      const ASK = 1.2, RG = 2.1, HU = 3, WK = 4.5, WK1 = 6.6, OP = 6.9, OP1 = 7.5, TK = 7.9, TK1 = 8.6, BK = 9, BK1 = 11, RD = 11.3, RD1 = 15.6, PEN = 12.8, WR = 13.2, WR1 = 15.4, YA = 16, LD = 17.6, LD1 = 18.8, LOOK = 19.4, FAR = 21, SH = 22, SH1 = 23.2;
      const SL = "#F7C6DD", SLL = "#FCE6F0";
      const slip = (K, x, f, k = -1) => { x = Math.round(x); f = Math.round(f); K.rbox(x - 7, f - 6, 15, 6, SL); K.R(x - 6, f - 2, 13, 1, "#E6A5C4"); K.R(x + (k < 0 ? 1 : -5), f - 5, 5, 2, "#8E6A7C"); pxDisc(K, x + k * 4, f - 6, 3, OUTL); pxDisc(K, x + k * 4, f - 6, 2, "#FFFFFF"); };
      const handset = (K, x, y, a) => { const q = turn2([x, y], a), A = q(0, -7), B = q(0, 7), M = q(-3, 0); [[OUTL, 5], [MNT, 3]].forEach(([c, w]) => { seg1(K, A, M, c, w); seg1(K, M, B, c, w); }); [A, B].forEach((p) => { pxDisc(K, Math.round(p[0]), Math.round(p[1]), 3, OUTL); pxDisc(K, Math.round(p[0]), Math.round(p[1]), 2, MNT); }); return B; };
      const cord = (K, a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = 9, p = []; for (let i = 0; i <= n; i++) { const u = i / n, sg = Math.sin(u * Math.PI) * Math.max(3, 16 - L * 0.12); p.push([lerp(a[0], b[0], u) + (i && i < n ? (i % 2 ? 2 : -2) : 0), lerp(a[1], b[1], u) + sg]); } spline(p).forEach((v) => K.R(Math.round(v[0]), Math.round(v[1]), 1, 1, "#2F9C6E")); };
      const page = (K, x, y, w = 13, h = 16) => { x = Math.round(x - w / 2); y = Math.round(y - h / 2); K.rbox(x, y, w, h, "#FFFFFF"); K.R(x + 2, y + 2, w - 6, 2, "#6C8EF5"); for (let j = 6; j < h - 2; j += 3) K.R(x + 2, y + j, w - 4 - (j % 2) * 2, 1, "#A9B4C8"); };
      const bub = (K, x, y, w, h, tx, ty, z) => { if (z <= 0) return; const W = Math.max(3, Math.round(w * z)), H = Math.max(3, Math.round(h * z)); K.rbox(Math.round(x - W / 2), Math.round(y - H / 2), W, H, "#FFFFFF"); if (z > 0.8) { poly(K, [[x - 3, y + h / 2 - 1], [x + 3, y + h / 2 - 1], [tx, ty]], "#FFFFFF"); K.R(Math.round(x - 2), Math.round(y + h / 2 - 2), 5, 2, "#FFFFFF"); } };
      /* a round bird from the front; k is the shrug */
      const birdF = (K, x, f, k, d, up) => { x = Math.round(x); f = Math.round(f); const y = f - 11 - Math.round(k), B = "#8FC3F7", W = "#6FA3DC"; [-3, 2].forEach((a) => K.R(x + a, f - 4, 2, 4, "#C9A24B")); [-1, 1].forEach((s) => { if (k > 0.3) poly(K, [[x + s * 6, y + 1], [x + s * 13, y - 3 - k * 3], [x + s * 15, y + 1 - k * 2], [x + s * 7, y + 6]], W); else poly(K, [[x + s * 6, y - 3], [x + s * 10, y + 1], [x + s * 8, y + 7], [x + s * 5, y + 6]], W); }); lump(K, [[x, y, 8, 8]], B); ell(K, x, y + 4, 5, 3, "#FFFFFF"); const hy = y - 7 + Math.round(k * 1.4); lump(K, [[x, hy, 7, 6]], B); K.R(x - 6, hy + 4, 13, 2, B); [-3, 3].forEach((e) => { K.R(x + e - 1, hy - 3, 3, 3, "#FFFFFF"); K.R(x + e - 1 + (d > 0 ? 1 : d < 0 ? 0 : 1), hy - 3 + (up ? 0 : 1), 2, 2, OUTL); }); poly(K, [[x - 2, hy + 1], [x + 3, hy + 1], [x, hy + 5]], YLW); K.R(x - 1, hy - 8, 1, 3, OUTL); K.R(x + 1, hy - 8, 1, 2, OUTL); };
      const N2 = [[0, AX, 114], [WK, AX, 114], [WK + 0.5, 148, 141], [WK1, 147, 141], [BK, 147, 141], [BK1 - 0.6, 148, 141], [BK1, AX, 114], [40, AX, 114]];
      return pxStage(svg, api, (K, t) => {
        /* left: the park */
        { const L = clip(K, 0, 0, SP, 150); L.vgrad(0, 0, SP, 92, "#BFE6FF", "#F6FCFF", 7); sunC(L, 15, 17, 8); cloudS(L, 58, 14); ell(L, 12, 94, 40, 14, "#D5F2DF"); ell(L, 74, 94, 34, 18, "#D5F2DF"); L.R(0, 92, SP, 58, "#C6EED2"); L.R(0, 92, SP, 1, "#A9DDBB"); treeV(L, 8, 100, 42, 1); L.R(0, 134, SP, 16, "#F3E9D2"); L.R(0, 134, SP, 1, "#D8CDB4"); for (let i = 0; i < 8; i++) L.R((i * 23 + 5) % SP, 100 + ((i * 7) % 30), 1, 3, "#A3DAB6");
          /* the bench */
          ell(L, 40, 141, 38, 2, "#DDD2B8"); [6, 68].forEach((x) => { L.rbox(x, 96, 4, 44, "#D6B98A"); }); [96, 104].forEach((y) => { L.rbox(3, y, 74, 5, "#EBCFA3"); L.R(4, y + 1, 72, 1, "#FFF1D2"); }); L.rbox(1, SQ, 78, 5, "#EBCFA3"); L.R(2, SQ + 1, 76, 1, "#FFF1D2");
          /* the bird */
          const sk = t > SH && t < SH1 ? Math.sin(run1(t, SH, SH1) * Math.PI) * 2.4 : 0; birdF(L, 15, SQ, sk, t > LOOK || (t > ASK && t < 4) ? 1 : 0, t > FAR ? 0 : 1);
          /* the person */
          const talk = t > ASK && t < HU + 0.3, li = t > RD && t < WR1 + 0.3, nod = (t > HU && t < HU + 0.8) || (t > 12 && t < 12.8) || (t > WR1 - 0.2 && t < WR1 + 0.5) ? Math.round(Math.abs(Math.sin(t * 8)) * 2) : 0, lk = t > LOOK, fr = t > FAR, wr = t > PEN && t < WR1 + 0.3;
          sitP(L, N, X, Y, SQ, F, { d: fr ? -1 : lk ? 0 : wr ? 0 : 1, up: fr ? 1 : lk || wr ? -1 : 0, smile: t < YA + 1 ? 1 : 0, dy: nod, pants: "#4E6FD0" }); if (talk && Math.floor(t * 6) % 2) beam(L, N, X, Y);
          const LS = [X + 5, Y + 46], RS = [X + 31, Y + 46], EAR = [X + 37, Y + 25 + nod];
          if (!lk) { const u = mov(t, PEN, PEN + 0.4), p2 = [EAR[0], EAR[1]]; if (u <= 0) { rest(L, N, X, Y, -1); phonP(L, p2[0], p2[1], 8, 15); arm2(L, N, RS, [X + 43, Y + 47], [p2[0] + 2, p2[1] + 7]); } else { /* the phone is held between ear and shoulder */ spinB(L, X + 35, Y + 33 + nod, 0.5, (Q) => phonP(Q, X + 35, Y + 33 + nod, 8, 15)); if (wr) { const w = t > WR && t < WR1 ? [Math.round(Math.sin(t * 15) * 1.6), Math.round(Math.cos(t * 11))] : [0, 0], h = [X + 13, Y + 53]; arm2(L, N, LS, [X + 1, Y + 56], h); if (t > WR + 0.5) { L.R(h[0] - 2, h[1] - 1, 3, 1, "#4E6FD0"); L.R(h[0] - 2, h[1] + 1, 2, 1, "#4E6FD0"); } const e = [X + 22 + w[0], Y + 51 + w[1]]; seg1(L, [h[0] + 3 + w[0], h[1] - 1 + w[1]], [e[0] + 3, e[1] - 6], OUTL, 3); seg1(L, [h[0] + 3 + w[0], h[1] - 1 + w[1]], [e[0] + 3, e[1] - 6], "#8FAAF8", 1); arm2(L, N, RS, [X + 34, Y + 57], e); } else { rest(L, N, X, Y, -1); rest(L, N, X, Y, 1); } } }
          else { rest(L, N, X, Y, -1); const h = fr ? [X + 27, Y + 56] : [X + 21, Y + 52]; phonP(L, h[0] - 1, h[1] - 5, 9, 16); arm2(L, N, RS, [X + 37, Y + 57], [h[0] + 3, h[1] + 1]); }
          /* what the person asks for */
          const z = Math.min(1, pop(t, ASK)) * (1 - run1(t, 4.2, 4.5)); bub(L, 50, 32, 24, 23, 56, 52, z); if (z > 0.9) page(L, 50, 32, 12, 15); void li; }
        /* right: the home */
        { const H = clip(K, SP, 0, 200, 150), { R, rbox } = H; R(SP, 0, 120, 124, "#FFF9E6"); for (let x = SP + 6; x < 200; x += 14) R(x, 0, 5, 120, "#FFF4D6"); R(SP, 120, 120, 4, "#FFFFFF"); R(SP, 119, 120, 1, "#D8CDB4"); R(SP, 124, 120, 26, "#EAD9BC"); R(SP, 124, 120, 1, "#CDB98F"); [131, 140].forEach((y) => R(SP, y, 120, 1, "#DDC9A6")); ell(H, 128, 143, 42, 5, "#E6DEFF");
          /* window, picture */
          rbox(90, 12, 32, 34, "#FFFFFF"); H.vgrad(92, 14, 28, 30, "#BFE6FF", "#F1FAFF", 5); ell(clip(H, 92, 14, 120, 44), 102, 46, 15, 8, "#C6EED2"); R(92, 44, 28, 1, "#FFFFFF"); R(105, 14, 2, 30, "#FFFFFF"); R(92, 28, 28, 2, "#FFFFFF"); rbox(87, 45, 38, 3, "#FFFFFF"); rbox(136, 18, 22, 22, "#CDB8FF"); R(138, 20, 18, 18, "#FFFFFF"); { const M = clip(H, 138, 20, 156, 38); lump(M, [[147, 38, 7, 5]], CATC.b); lump(M, [[147, 30, 5, 4]], CATC.b); poly(M, [[142, 28], [143, 23], [146, 26]], CATC.b); poly(M, [[152, 28], [151, 23], [148, 26]], CATC.b); M.R(145, 29, 1, 2, OUTL); M.R(149, 29, 1, 2, OUTL); }
          /* the cupboard */
          const op = mov(t, OP, OP1), taken = t > TK + 0.35; ell(H, CB + 17, 137, 21, 2, "#CDB98F"); rbox(CB - 2, 56, 38, 14, "#8FDBB8"); R(CB - 1, 57, 36, 1, "#DDF7EA"); rbox(CB, 69, 34, 67, "#7FD8AE"); [CB + 2, CB + 27].forEach((x) => rbox(x, 134, 5, 5, "#5FC296"));
          if (op > 0.05) { rbox(CB + 3, 72, 28, 60, "#F2FBF6"); [91, 111].forEach((y) => rbox(CB + 3, y, 28, 3, "#5FC296")); [[72, 0], [94, 1], [114, 2]].forEach(([y, j]) => { for (let i = 0; i < 4; i++) { if (j === 1 && i === 0 && taken) continue; const x = CB + 5 + i * 6; rbox(x, y + 3, 6, 15, "#FFFFFF"); R(x + 2, y + 5, 2, 4, ["#6C8EF5", "#B69CFF", "#FFDF45", "#7FD8AE"][(i + j) % 4]); } }); }
          if (op < 1) { const w = Math.round(28 * (1 - op)), x = CB + 3 + 28 - w; if (w > 2) { rbox(x, 72, w, 60, "#8FDBB8"); if (w > 12) { R(x + 3, 76, w - 6, 1, "#DDF7EA"); R(x + 3, 127, w - 6, 1, "#5FC296"); pxDisc(H, x + 4, 101, 2, OUTL); pxDisc(H, x + 4, 101, 1, YLW); } } }
          /* the agent */
          const [ax, af0] = kfE(t, N2), out = t > WK + 0.08 && t < BK1 - 0.1, wk = (t > WK && t < WK1) || (t > BK && t < BK1), af = af0 - (wk && Math.floor(t * 6) % 2 ? 1 : 0), slp = mov(t, LD + 0.3, LD1), nod = t > HU + 0.4 && t < WK - 0.2 ? Math.round(Math.abs(Math.sin((t - HU) * 6)) * 2) : 0, got = t > TK + 0.35, rd = t > RD && t < RD1;
          const desk = () => { rbox(86, DT, 74, 5, "#FFFFFF"); R(87, DT + 3, 72, 1, "#DDE4EE"); [89, 153].forEach((x) => rbox(x, DT + 4, 4, 32, "#FFFFFF"));
            /* the computer with two big eyes */
            const op2 = 1 - mov(t, LD, LD1), h = Math.round(31 * op2), x0 = CP - 17, ya = t > YA && t < LD ? Math.sin(run1(t, YA, LD - 0.2) * Math.PI) : 0, y = DT - 3 - h; if (h > 3) { rbox(x0, y, 35, h + 1, "#8E9BB3"); if (h > 8) { rbox(x0 + 2, y + 2, 31, h - 4, "#E3F1FF", LNB); const S2 = clip(H, x0 + 3, y + 3, x0 + 32, y + h - 3), cy = y + Math.round(h * 0.4), lid = t > YA + 0.8 ? cl((t - YA - 0.8) / 1.1) : (t * 0.45) % 1 > 0.95 ? 1 : 0, dd = t < RG ? 0 : t < LD ? 1 : 0; [-7, 7].forEach((e) => { pxDisc(S2, CP + e, cy, 6, OUTL); pxDisc(S2, CP + e, cy, 5, "#FFFFFF"); if (lid < 0.95) pxDisc(S2, CP + e + dd * 2, cy + 1, 2, OUTL); if (lid > 0) { const q = Math.round(11 * lid); S2.R(CP + e - 5, cy - 5, 11, q, "#BFD9F2"); S2.R(CP + e - 5, cy - 6 + q, 11, 1, OUTL); } }); if (ya > 0.1) { ell(S2, CP, cy + 12, Math.round(3 + ya * 3), Math.round(1 + ya * 5), OUTL); ell(S2, CP, cy + 13, Math.round(1 + ya * 3), Math.round(ya * 3), "#F7C6DD"); } else { S2.R(CP - 3, cy + 10, 7, 1, OUTL); S2.P(CP - 4, cy + 9, OUTL); S2.P(CP + 4, cy + 9, OUTL); } } } rbox(x0 - 2, DT - 4, 39, 5, "#C3CCDA"); R(x0 - 1, DT - 3, 37, 1, "#EEF2F8"); };
          const HC = [CP + 19, DT - 3];
          const ag = () => { const x = ax, f = af, st = ft(t, wk && out, 5), dir = t < WK ? 0 : t < BK ? 2 : t < BK1 ? -1 : 0, dy = nod + Math.round(slp * 9);
            if (!out) { rbox(AX - 9, 113, 19, 5, "#EBCFA3"); [AX - 8, AX + 5].forEach((q) => rbox(q, 117, 4, 23, "#D6B98A")); rbox(AX - 7, 128, 15, 3, "#D6B98A"); } else ell(H, Math.round(x), 142, 15, 1, "#C9BEE6");
            const o = { na: 1, step: st, d: rd ? -1 : dir, up: rd ? -1 : 0, happy: t > HU + 0.4 && t < WK ? 1 : 0, shut: slp > 0.4 ? 1 : 0, dy };
            botS(H, x, f, 0.95, SK, o); [-1, 1].forEach((k) => { const l = st === (k < 0 ? 1 : 2) ? 2 : 0; slip(H, x + k * 8, f + (out ? 2 : 9) - l, dir > 0 ? 1 : -1); }); };
          const arms = () => { const x = ax, f = af, s = 0.95, up = mov(t, HU, HU + 0.4), hx = lerp(HC[0] + 4, x - 17, up), hy = lerp(HC[1] - 4, f - 24, up), rg = t > RG && t < HU ? Math.round(Math.sin(t * 40)) : 0; let HS = [hx + rg, hy], aR = [x + 14, f - 8], ha = lerp(0.9, 0.1, up);
            if (slp > 0) { HS = [lerp(x - 17, 130, slp), lerp(f - 24, DT - 3, slp)]; ha = lerp(0.1, 1.57, slp); }
            if (t > OP - 0.3 && t < TK1) { const r1 = t < TK ? [lerp(CB + 6, CB + 2, op), 101] : [lerp(CB + 2, CB + 8, Math.sin(run1(t, TK, TK1) * Math.PI)), 102]; aR = t < OP ? [lerp(x + 14, CB + 6, run1(t, OP - 0.3, OP)), lerp(f - 8, 101, run1(t, OP - 0.3, OP))] : r1; }
            let pg = null; if (got) { pg = [aR[0] + 2, aR[1] - 5]; if (t > TK1) { pg = [x + 18, f - 18]; const u = mov(t, RD - 0.3, RD) - mov(t, RD1, RD1 + 0.4); pg = [lerp(x + 18, x - 1, u), lerp(f - 18, DT + 2, u)]; if (t > RD1) pg = [lerp(x - 1, x + 2, mov(t, RD1, RD1 + 0.4)), lerp(DT + 2, DT + 10, slp)]; aR = [pg[0] + 6, pg[1] - 1]; if (slp > 0) aR = [lerp(aR[0], x + 14, slp), lerp(aR[1], DT - 1, slp)]; } }
            cord(H, HC, [HS[0], HS[1] + 6]); if (pg) page(H, pg[0], pg[1]); if (t < HU - 0.3) { if (t > RG) HS[1] -= Math.round(Math.abs(Math.sin(t * 13)) * 4); handset(H, HS[0], HS[1], ha); armB(H, x, f, s, -1, [x - 14, DT - 6], [x - 8, DT - 1], SK); armB(H, x, f, s, 1, [x + 14, DT - 6], [x + 8, DT - 1], SK); return; }
            handset(H, HS[0], HS[1], ha); const lh = [HS[0], HS[1] + 1]; armB(H, x, f, s, -1, [Math.min(x - 14, (x - 9 + lh[0]) / 2 - 3), (f - 14 + lh[1]) / 2 + 5], lh, SK); if (!pg && t < OP - 0.3) { if (!out) aR = [x + 8, DT - 1]; armB(H, x, f, s, 1, [x + 15, f - 12], aR, SK); } else armB(H, x, f, s, 1, [Math.max(x + 13, (x + 9 + aR[0]) / 2 + 2), (f - 14 + aR[1]) / 2 + 5], aR, SK);
            /* it reads out loud */
            if (rd) { const k = Math.floor(t * 4) % 3; for (let i = 0; i <= k; i++) { const r = 3 + i * 3; for (let a = -3; a <= 3; a++) H.P(Math.round(HS[0] - 4 - Math.cos(a * 0.28) * r), Math.round(HS[1] + 6 + Math.sin(a * 0.28) * r), "#4E6FD0"); } }
            /* and sleeps */
            if (slp > 0.9) { const r = 2 + Math.round((Math.sin(t * 2.2) + 1) * 2.2); pxDisc(H, Math.round(x + 11 + r), DT - 9 - r, r + 1, "#8FC3F7"); pxDisc(H, Math.round(x + 11 + r), DT - 9 - r, r, "#EAF6FF"); } };
          if (!out) { ag(); desk(); arms(); } else { rbox(AX - 9, 113, 19, 5, "#EBCFA3"); [AX - 8, AX + 5].forEach((q) => rbox(q, 117, 4, 23, "#D6B98A")); rbox(AX - 7, 128, 15, 3, "#D6B98A"); desk(); ag(); arms(); } }
        K.R(SP - 1, 0, 3, 150, "#FFFFFF"); K.R(SP, 0, 1, 150, OUTL);
      }, (g) => { const Q = (s, z = 19) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("awake"), B = Q("your server", 18); return (t) => { popQ(A, t, 0.6, CP, 62, LD + 0.25); popQ(B, t, 5.4, CB + 17, 63); }; });
    },
  };
  SC.riverbank = {
    dur: 25.8, still: 24.4,
    build(svg, api) {
      const N = "oscL", BY = 52, BE = 99, PX = 28, PF = 147, SW = 144, CX = 47, CF = 102, TOP = 66, SX = 82;
      const W0 = 0.5, W1 = 2.3, W2 = 3.6, W3 = 5, W4 = 6.2, B0 = 5.6, B1 = 6.9, C0 = 7.1, C1 = 7.8, S0 = 7.8, S1 = 9.2, H0 = 9.5, H1 = 10.1, HG = 10.4, SG = 10.7, SG1 = 12.2, DR = 12.3, DR1 = 12.75, CB0 = 13.1, CB1 = 14.3, G0 = 14.3, G1 = 15, T1 = 15.2, T2 = 17.6, X1 = 18.6, R1 = 21.2, TA = 21.6, BO = 22.2, BO1 = 23.4;
      const LB = (y) => lerp(66, 42, (y - 36) / 114), RB = (y) => lerp(134, 150, (y - 36) / 114);
      const note = (K, x, y, c = "#FFFFFF", w = 9, h = 7) => { x = Math.round(x - w / 2); y = Math.round(y - h / 2); K.rbox(x, y, w, h, c); K.R(x + 2, y + 2, w - 4, 1, "#6C8EF5"); K.R(x + 2, y + 4, w - 5, 1, "#6C8EF5"); };
      /* the swan: k the way it looks, b how far it bows; gives back the tip of its beak */
      const swanL = (K, x, y, k, b, t) => { x = Math.round(x); y = Math.round(y + Math.sin(t * 2.4) * 0.6); const W = "#FFFFFF", SHA = "#D5DCE9", V = (a, c) => [x + k * a, y + c]; ell(K, x, y + 1, 25, 3, "#8FCDF0"); ell(K, x - k * 2, y + 1, 19, 1, "#DDF3FD");
        poly(K, [V(-14, -9), V(-25, -17), V(-22, -9), V(-26, -8), V(-18, -2), V(-10, -1)], W); lump(K, [[x, y - 7, 19, 8], [x + k * 9, y - 7, 11, 7]], W); K.R(x - 20, y - 1, 41, 5, "#A6DBF6"); K.R(x - 18, y, 37, 1, "#DDF3FD"); K.R(x - 12, y + 2, 25, 1, "#8FCDF0");
        const nb = V(15, -8), n1 = V(lerp(21, 24, b), lerp(-19, -17, b)), n2 = V(lerp(12, 24, b), lerp(-28, -24, b)), h = V(lerp(18, 30, b), lerp(-34, -17, b)), p = spline([nb, n1, n2, h]); p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), 4, OUTL)); lump(K, [[Math.round(h[0]), Math.round(h[1]), 5, 4]], W); p.forEach((q) => pxDisc(K, Math.round(q[0]), Math.round(q[1]), 3, W)); ell(K, Math.round(h[0]), Math.round(h[1]), 5, 4, W);
        ell(K, x + k * 8, y - 7, 9, 5, W); lump(K, [[x - k * 4, y - 9, 14, 6]], W); [[-14, -6], [-10, -5], [-6, -4]].forEach(([a, c]) => K.R(x + k * a - 2, y + c, 5, 1, SHA));
        const bk = [h[0] + k * 12, h[1] + lerp(2, 5, b)]; poly(K, [[h[0] + k * 4, h[1] - 2], [bk[0], bk[1]], [h[0] + k * 4, h[1] + 3]], YLW); pxDisc(K, Math.round(h[0] + k * 5), Math.round(h[1] - 1), 1, OUTL); K.R(Math.round(h[0] + k * 1) - (k < 0 ? 1 : 0), Math.round(h[1]) - 1, 2, 2, OUTL); seg1(K, [h[0] - k * 1, h[1] - 3], [h[0] + k * 3, h[1] - 2], OUTL, 1); return bk; };
      return pxStage(svg, api, (K, t) => {
        const { R, rbox } = K;
        K.vgrad(0, 0, 200, 36, "#BFE6FF", "#F6FCFF", 6); sunC(K, 20, 13, 8); cloudS(K, 60 + Math.round(t * 0.3), 12); cloudS(K, 146 + Math.round(t * 0.3), 16); [[24, 60, 11], [168, 60, 13]].forEach(([x, a, b]) => ell(K, x, 38, a, b, "#D5F2DF")); R(0, 36, 200, 114, "#C6EED2"); R(0, 36, 200, 1, "#A9DDBB");
        /* the river */
        poly(K, [[LB(36), 36], [RB(36), 36], [RB(151), 151], [LB(151), 151]], "#A6DBF6", null); for (let y = 36; y < 150; y++) { const a = Math.round(LB(y)), b = Math.round(RB(y)); R(a - 3, y, 3, 1, "#F3E9D2"); R(b, y, 3, 1, "#F3E9D2"); R(a, y, 1, 1, "#6FB6DE"); R(b - 1, y, 1, 1, "#6FB6DE"); } for (let i = 0; i < 17; i++) { const y = 40 + ((i * 29 + t * 5) % 108), x = LB(y) + 5 + ((i * 37) % 70); R(Math.round(x), Math.round(y), 5 + (i % 3) * 2, 1, "#E4F6FE"); }
        treeV(K, 8, 56, 26, 0.7); treeV(K, 190, 128, 28, 0.8); for (let i = 0; i < 12; i++) { const x = (i * 53 + 6) % 200, y = 70 + ((i * 31) % 74); if (x < LB(y) - 8 || x > RB(y) + 6) { R(x, y, 1, 3, "#A3DAB6"); if (i % 3 === 0) { R(x + 3, y, 1, 3, "#5FC296"); pxDisc(K, x + 3, y - 1, 1, "#FFFFFF"); } } }
        /* the office */
        { const x = 156, y = 46, W = 42, H = 40, glad = t > DR1 && t < DR1 + 1.2; ell(K, x + 22, y + H + 1, 26, 2, "#A3DAB6"); rbox(x, y, W, H, "#FFFFFF"); poly(K, [[x - 4, y + 1], [x + 7, y - 12], [x + W - 7, y - 12], [x + W + 3, y + 1]], "#CDB8FF"); R(x + 7, y - 10, W - 14, 1, "#EFEAFF"); [[x + 4, SK], [x + 25, LI]].forEach(([a, C], i) => { rbox(a, y + 6, 13, 13, "#DDF0FD"); mini(clip(K, a + 1, y + 7, a + 12, y + 18), a + 6, y + 25, C, { legs: 0, d: i ? -1 : 0, happy: glad ? 1 : 0 }); rbox(a - 4, y + 6, 4, 13, "#8FC3F7"); rbox(a + 13, y + 6, 4, 13, "#8FC3F7"); }); rbox(x + 16, y + 23, 11, 18, "#8FAAF8"); pxDisc(K, x + 24, y + 32, 1, YLW); R(x + 14, y + H, 15, 2, "#D8CDB4"); }
        const DOOR = [178, 85], TR = [150, 101];
        /* the tray */
        { rbox(TR[0] - 1, TR[1] + 2, 3, 12, "#EBCFA3"); rbox(TR[0] - 8, TR[1] - 1, 17, 5, "#8FAAF8"); R(TR[0] - 7, TR[1], 15, 1, "#C9D6FF"); if (t > DR1) { note(K, TR[0], TR[1] - 4 + (t < DR1 + 0.15 ? 1 : 0)); if (t < DR1 + 0.5) burst(K, TR[0], TR[1] - 5, 7, "#8F72E0", [[-1, -0.6], [1, -0.6], [0, -1.1]]); } }
        /* the bridge that ends in the middle */
        { const x0 = LB(BY) - 8; [70, 92].forEach((x) => { rbox(x, BY + 3, 5, 20, "#E3E9F4"); ell(K, x + 2, BY + 23, 5, 1, "#E4F6FE"); }); R(Math.round(x0), BY - 1, Math.round(BE - x0), 7, OUTL); R(Math.round(x0) + 1, BY, Math.round(BE - x0) - 2, 5, "#FFFFFF"); R(Math.round(x0) + 1, BY + 3, Math.round(BE - x0) - 2, 1, "#D5DCE9"); }
        const rail = () => { for (let x = 62; x < BE; x += 9) { rbox(x, BY - 9, 3, 9, "#FFFFFF"); } R(60, BY - 11, BE - 60, 3, OUTL); R(61, BY - 10, BE - 62, 1, "#FFFFFF"); };
        /* the boat */
        if (t > B0) { const u = mov(t, B0, B1), x = lerp(96, 107, u), y = lerp(178, 104, u) + Math.round(Math.sin(t * 2) * 0.6), ro = t < B1 ? Math.sin(t * 9) : 0; ell(K, Math.round(x), Math.round(y) + 3, 30, 2, "#8FCDF0"); rowB(K, x, y, 0); mini(K, x - 2, y - 2, LI, { legs: 0, d: 1, happy: t > B1 && t < B1 + 1 ? 1 : 0, aL: [x - 11, y - 9 + ro * 2], aR: [x + 8, y - 9 - ro * 2] }); [[-11, -1], [8, 1]].forEach(([a, s]) => { const h = [x + a, y - 9 - s * ro * 2], e = [x + a + s * 17, y + 5 + s * ro * 3]; seg1(K, h, e, OUTL, 3); seg1(K, h, e, "#EBCFA3", 1); ell(K, Math.round(e[0]), Math.round(e[1]), 3, 2, OUTL); ell(K, Math.round(e[0]), Math.round(e[1]), 2, 1, "#EBCFA3"); }); rowB(K, x, y, 1); }
        /* where the person is */
        const Pth = [[0, 34, 60], [W0, 34, 60], [W1, BE - 9, BY], [W2, BE - 9, BY], [W3, 34, 60], [W4, PX, PF], [40, PX, PF]], [px, pf] = kfE(t, Pth), pw = goesK(t, Pth), onB = t > W0 && t < W3;
        /* the crane: q is where its arm points, left to right */
        const cr = t > C0 ? Math.min(1, run1(t, C0, C1)) : 0; let tip = null, hk = null; if (cr > 0) { const u = io(cr), q = t < H0 ? 60 : t < SG ? lerp(60, 11, mov(t, H0, H1)) : t < CB0 ? lerp(11, TR[0], mov(t, SG, SG1)) : lerp(TR[0], 64, mov(t, CB0, CB1)); const ty = lerp(CF - 22, TOP, u); tip = [lerp(CX, q, u), lerp(ty, 56 + (q < CX ? 6 : 0), u)]; const low = t > H1 && t < SG ? 1 : t > H0 && t <= H1 ? run1(t, H0, H1) : t >= SG && t < SG + 0.4 ? 1 - run1(t, SG, SG + 0.4) : t > SG1 - 0.3 && t < CB0 ? 0.35 * run1(t, SG1 - 0.3, SG1) : 0, sw = t > SG && t < SG1 + 0.2 ? -Math.sin(run1(t, SG, SG1 + 0.2) * Math.PI * 2) * 4 : t > CB0 && t < CB1 + 0.6 ? Math.sin((t - CB0) * 4) * 3 : 0; hk = [tip[0] + sw, tip[1] + 7 + low * (q < CX ? 42 : 24)];
          ell(K, CX, CF + 1, 17, 2, "#A3DAB6"); [-10, 0, 10].forEach((a) => { pxDisc(K, CX + a, CF - 3, 4, OUTL); pxDisc(K, CX + a, CF - 3, 3, "#8E9BB3"); pxDisc(K, CX + a, CF - 3, 1, "#FFFFFF"); }); rbox(CX - 15, CF - 16, 31, 12, YLW); R(CX - 14, CF - 15, 29, 1, YLL); rbox(CX - 9, CF - 30, 19, 15, YLW); R(CX - 8, CF - 29, 17, 1, YLL); rbox(CX - 7, CF - 27, 8, 8, "#DDF0FD"); seg1(K, [CX + 4, CF - 29], [CX + 1, ty], OUTL, 6); seg1(K, [CX + 4, CF - 29], [CX + 1, ty], YLW, 4); }
        const arm = () => { if (!tip) return; const a = [CX + 1, lerp(CF - 22, TOP, io(cr))]; seg1(K, a, tip, OUTL, 6); seg1(K, a, tip, YLW, 4); { const n = Math.max(2, Math.round(Math.abs(tip[0] - a[0]) / 8)); for (let i = 1; i < n; i++) { const u = i / n; pxDisc(K, Math.round(lerp(a[0], tip[0], u)), Math.round(lerp(a[1], tip[1], u)), 1, YLD); } } pxDisc(K, Math.round(a[0]), Math.round(a[1]), 4, OUTL); pxDisc(K, Math.round(a[0]), Math.round(a[1]), 3, YLL); pxDisc(K, Math.round(tip[0]), Math.round(tip[1]), 3, OUTL); pxDisc(K, Math.round(tip[0]), Math.round(tip[1]), 2, YLL); seg1(K, [tip[0], tip[1] + 2], hk, OUTL, 1); const x = Math.round(hk[0]), y = Math.round(hk[1]); if (t > HG && t < DR) note(K, x + 1, y + 11); rbox(x - 2, y - 1, 5, 4, "#C9CFDC"); [[OUTL, 4], ["#C9CFDC", 2]].forEach(([c, w]) => { seg1(K, [x, y + 3], [x, y + 6], c, w); seg1(K, [x, y + 6], [x + 4, y + 9], c, w); seg1(K, [x + 4, y + 9], [x + 5, y + 5], c, w); }); };
        if (t > DR && t < DR1) { const u = run1(t, DR, DR1); note(K, TR[0] + 1, lerp(tip[1] + 25, TR[1] - 4, u * u)); }
        /* the swan */
        let bk = null; const sx = t < S1 ? lerp(122, SX, mov(t, S0, S1)) : t < T1 ? SX : t < X1 ? lerp(SX, 124, mov(t, T1 + 0.1, T2)) : lerp(124, SX, mov(t, X1 + 0.1, R1)), sy = t < S1 ? lerp(190, SW, mov(t, S0, S1)) : SW, sk = t > T1 && t < X1 ? 1 : -1, bw = t > BO && t < BO1 ? Math.sin(run1(t, BO, BO1) * Math.PI) : (t > G0 && t < T1) || (t > T2 && t < X1) || (t > R1 && t < TA + 0.3) ? 0.45 : 0;
        /* the agent of the office brings the answer to the bank */
        const AP = [[0, 176, 86], [T2 - 1.6, 176, 86], [T2 - 0.2, 164, 128], [X1 + 0.2, 164, 128], [X1 + 1.6, 176, 86], [40, 176, 86]], [ax, ay] = kfE(t, AP), agO = t > T2 - 1.6 && t < X1 + 1.6;
        const own = t > TA, small1 = () => { if (!agO) return; const gv = t > T2 - 0.2 && t < X1 + 0.1, h = gv ? [ax - 11, ay - 7] : [ax - 7, ay - 5]; mini(K, ax, ay, YE, { d: t < X1 + 0.1 ? -1 : 0, step: ft(t, goesK(t, AP), 8), happy: gv ? 1 : 0, aL: h, aR: [ax + 7, ay - 5] }); if (t < T2 + 0.5) note(K, h[0] - 1, h[1] - 3, "#DDF7EA"); };
        /* the answer hangs on a thread that starts at the office */
        if (t > T2 + 0.5) { const qk = swanL(clip(K, 0, 0, 0, 0), sx, sy, sk, bw, t), e = own ? [PX + 19, PF - 17] : [qk[0], qk[1] + 2], q = sk > 0 ? [DOOR, [176, 104], [166, 118], e] : [DOOR, [175, 106], [160, 122], [lerp(e[0], 150, 0.62), 131], [lerp(e[0], 150, 0.24), 126], e]; [["#2F9C6E", 3], ["#7FD8AE", 1]].forEach(([c, w]) => spline(q).forEach((v) => R(Math.round(v[0]) - (w > 1 ? 1 : 0), Math.round(v[1]) - (w > 1 ? 1 : 0), w, w, c))); }
        small1();
        if (t > S0) bk = swanL(K, sx, sy, sk, bw, t);
        if (t > G1 - 0.1 && t < T2 + 0.5) note(K, bk[0] + sk, bk[1] + 2); 
        /* the person */
        { const bowP = t > BO && t < BO1 ? Math.round(Math.sin(run1(t, BO, BO1) * Math.PI) * 5) : 0, lk = t > W1 && t < W2, st = ft(t, pw, 8), o = { step: st, d: t < W1 ? 1 : lk ? 1 : t < W3 ? -1 : t < W4 ? 0 : 1, up: lk && t > W1 + 0.2 ? -1 : t > H0 && t < CB1 ? 1 : 0, dy: bowP }, gvH = t > H1 && t < HG + 0.25, gvS = t > G0 + 0.2 && t < G1 + 0.2, tk = t > TA - 0.4; let h = null; if (gvH) { o.aL = [hk[0] + 3, hk[1] + 14]; o.d = -1; o.up = 0; } else if (gvS) h = [bk[0] - 5, bk[1] + 3]; else if (tk && t < TA) h = [bk[0] - 4, bk[1] + 3]; else if (own) h = [px + 14, pf - 14 + bowP]; else if (t < H1 || (t > CB0 && t < G0 + 0.3)) h = [px + 11, pf - 12]; if (h) o.aR = h; ell(K, Math.round(px), Math.round(pf), 10, 1, onB ? "#D5DCE9" : "#A3DAB6"); smP(K, N, px, pf, o); if (h && !tk && !(t > HG && t < CB0) && !(t > G1 - 0.1)) note(K, h[0] + 2, h[1] - 3); if (gvH && t < HG) note(K, o.aL[0] - 2, o.aL[1] - 3); if (t > T2 + 0.5) { const e = own ? [h[0] + 4, h[1] - 1] : [bk[0], bk[1] + 2]; note(K, e[0] + (own ? 1 : 0), e[1] + (own ? -3 : 1), "#DDF7EA", 11, 9); } }
        rail(); arm();
      }, (g) => { const Q = (s, z = 18) => mpl(g, s, { size: z, fill: "#FFFFFF" }).g, A = Q("ChatGPT chat"), B = Q("another AI app"), C = Q("webhook"), D = Q("Slack"); return (t) => { popQ(A, t, 0.4, 80, BY - 5); const u = mov(t, B0, B1); popQ(B, t, B1 - 0.2, lerp(96, 107, u), lerp(178, 104, u) - 2); popQ(C, t, C1, CX, CF - 10); const sx = t < S1 ? lerp(122, SX, mov(t, S0, S1)) : t < T1 ? SX : t < X1 ? lerp(SX, 124, mov(t, T1 + 0.1, T2)) : lerp(124, SX, mov(t, X1 + 0.1, R1)); popQ(D, t, S1 - 0.2, sx, SW - 7); }; });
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
